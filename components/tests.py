# SPDX-FileCopyrightText: 2026 博闻
# SPDX-License-Identifier: GPL-3.0-only
"""独立合成“排印测试”。默认在本目录内临时运行，--demo 保留一个最小源件目录。"""

import base64
from collections import Counter
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

import assemble

HERE = Path(__file__).resolve().parent
ROOT = "书页.html.in"
JS = "程序/标题.js"
NOTICE = "声明/说明.txt"
PIC = "嵌入/标记.gif"
GIF = b"GIF89a"  # 仅作格式标识，不含像素或图像。
SINGLE = 'document.getElementById("sample").textContent = "排印测试";'.encode()
HEADER = ('<!doctype html>\n<html lang="zh"><head><meta charset="utf-8">'
          '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; '
          "script-src %s; img-src data:; style-src 'unsafe-inline'\">"
          '<title>排印测试</title>')
BODY = '</head><body><main id="sample">待排</main>'
TAIL = '</body></html>\n'


def checksum(data):
    return hashlib.sha256(data).hexdigest()


def policy(script):
    digest = hashlib.sha256(script).digest()
    return "'sha256-" + base64.standard_b64encode(digest).decode("ascii") + "'"


def fixture(version=65, rich=False):
    """参考输出按字面另写。测试不以调用被测装订器的返回值作为参考。"""
    table, files = {}, {NOTICE: "仅供本地排印测试。\n".encode()}

    def part(number, kind, path, data, children=(), **fields):
        table[number] = dict(kind=kind, path=path, bytes=len(data), sha256=checksum(data),
                             children=list(children), **fields)
        files[path] = data

    def sig(n):
        return "@@YGS%d-%04d@@" % (version, n)

    stale = policy(b"placeholder")
    counts = dict(js=1, css=0, gif=0, img=0, font=0)
    part("0001", "js", JS, SINGLE)
    if not rich:
        skeleton = (HEADER % stale + BODY + "<script>" + sig(1) + "</script>" + TAIL)
        part("0000", "html", ROOT, skeleton.encode(), ["0001"])
        expected = (HEADER % policy(SINGLE) + BODY + "<script>" + SINGLE.decode()
                    + "</script>" + TAIL).encode()
    else:
        # 五个不同装订签，重复引用一份 GIF 格式标识。
        image = "data:image/gif;base64," + base64.standard_b64encode(GIF).decode("ascii")
        for num in ("0002", "0003", "0004", "0005", "0009"):
            part(num, "asset", PIC, GIF, mime="image/gif")
        css = 'main { background-image: url("%s"); }'
        extra = 'const record = %s;\nconst icon = "%s";\n'
        data = '{"pic":"%s","label":"排印测试"}'
        part("0006", "css", "字样.css", (css % sig(2)).encode(), ["0002"])
        part("0007", "json", "字例.json", (data % sig(3)).encode(), ["0003"])
        part("0008", "js", "程序/数据.js", (extra % (sig(7), sig(9))).encode(), ["0007", "0009"])
        style = '<style data-cm-pages>%s</style>'
        sample = '<script type="application/octet-stream" id="sampleInk">%s</script>'
        skeleton = (HEADER % stale + style % sig(6) + BODY + sample % sig(4)
                    + '<img alt="" src="' + sig(5) + '"><script>' + sig(8)
                    + '</script><script>' + sig(1) + '</script>' + TAIL)
        part("0000", "html", ROOT, skeleton.encode(),
             ["0006", "0004", "0005", "0008", "0001"])
        counts.update(js=2, css=1, gif=5)
        first = 'const record = {"pic":"' + image + '","label":"排印测试"};\n'
        first += 'const icon = "' + image + '";\n'
        csp = policy(first.encode()) + " " + policy(SINGLE)
        expected = (HEADER % csp + '<style data-cm-pages>main { background-image: url("'
                    + image + '"); }</style>' + BODY
                    + '<script type="application/octet-stream" id="sampleInk">' + image
                    + '</script><img alt="" src="' + image + '"><script>' + first
                    + '</script><script>' + SINGLE.decode() + '</script>' + TAIL).encode()
    m = dict(edition="YGS-MAP-%d" % version, root=ROOT, parts=table, counts=counts,
             notices={NOTICE: checksum(files[NOTICE])}, csp=stale,
             files=len(files) - 1, reader=checksum(expected), bytes=len(expected))
    return m, files, expected


def save_demo(folder, rich=False):
    manifest, files, expected = fixture(rich=rich)
    folder.mkdir()
    files["装订.json"] = (json.dumps(manifest, ensure_ascii=False, indent=2) + "\n").encode()
    for name, data in files.items():
        path = folder / name
        path.parent.mkdir(exist_ok=True)
        with path.open("xb") as f:
            f.write(data)
    return expected


def change(m, files, key, data):
    row = m["parts"][key]
    row.update(sha256=checksum(data), bytes=len(data))
    files[row["path"]] = data


class BindTests(unittest.TestCase):
    def test_minimal_and_rich(self):
        for version in (63, 64, 65):
            for rich in (False, True):
                with self.subTest(version=version, rich=rich):
                    manifest, files, expected = fixture(version, rich)
                    used = Counter()

                    def pull(name):
                        used[name] += 1
                        return files[name]

                    before = json.dumps(manifest)
                    actual = assemble.bind(manifest, pull)
                    self.assertEqual(actual, expected)
                    self.assertEqual(used, Counter({k: 1 for k in files}))
                    self.assertEqual(before, json.dumps(manifest))
                    self.assertNotIn(b"@@YGS", actual)
                    self.assertNotIn(manifest["csp"].encode(), actual)

    def test_jpeg_marker_nested_in_json(self):
        # 只测试签、格式标识和嵌套，无可解码的图像。
        m, files, expected = fixture(rich=True)
        old = b"data:image/gif;base64," + base64.b64encode(GIF)
        payload = bytes.fromhex("ffd8fffe0002ffd9")
        new = b"data:image/jpeg;base64," + base64.b64encode(payload)
        expected = expected.replace(old, new)
        uri = new.decode()
        first = ('const record = {"pic":"' + uri + '","label":"排印测试"};\n'
                 + 'const icon = "' + uri + '";\n').encode()
        at = expected.index(b"script-src ") + len(b"script-src ")
        stop = expected.index(b";", at)
        expected = expected[:at] + (policy(first) + " " + policy(SINGLE)).encode() + expected[stop:]
        m.update(bytes=len(expected), reader=checksum(expected))
        m["counts"].update(img=5, gif=0)
        name = "样片/标记.jpg"
        files.pop(PIC)
        for row in m["parts"].values():
            if row["kind"] == "asset":
                row.update(path=name, mime="image/jpeg", bytes=len(payload), sha256=checksum(payload))
        files[name] = payload
        self.assertEqual(assemble.bind(m, files.__getitem__), expected)
        for damaged, detail in [(payload[:-2], "结束标记"), (b"bad", "文件头")]:
            for row in m["parts"].values():
                if row["kind"] == "asset":
                    row.update(bytes=len(damaged), sha256=checksum(damaged))
            files[name] = damaged
            with self.assertRaisesRegex(assemble.BindingError, detail):
                assemble.bind(m, files.__getitem__)

    def test_nested_slot_order(self):
        m, files, _ = fixture(rich=True)
        m["parts"]["0008"]["children"].reverse()
        with self.assertRaisesRegex(assemble.BindingError, "排列不符"):
            assemble.bind(m, files.__getitem__)

    def test_unicode_and_line_endings(self):
        m, files, expected = fixture(rich=True)
        before = "<title>排印测试</title>".encode()
        after = "<title>排印测试 · 𠮷 🖋</title>\r\n".encode()
        change(m, files, "0000", files[ROOT].replace(before, after))
        expected = expected.replace(before, after)
        m.update(reader=checksum(expected), bytes=len(expected))
        self.assertEqual(assemble.bind(m, files.__getitem__), expected)

    def test_case_and_normalization_aliases(self):
        for first, second in [("fold/Leaf.txt", "Fold/leaf.TXT"),
                              ("案例/É.txt", "案例/E\u0301.txt")]:
            m, _, _ = fixture()
            m["notices"][first] = m["notices"][second] = checksum(b"")
            with self.assertRaisesRegex(assemble.BindingError, "路径冲突"):
                assemble.bind(m, self.fail)

    def test_duplicate_manifest_keys(self):
        with self.assertRaises(assemble.BindingError):
            assemble.parse_manifest(b'{"x":{"a":1,"a":2}}')
        with self.assertRaises(assemble.BindingError):
            assemble.parse_manifest(b'{"x":NaN}')

    def test_bad_paths_not_read(self):
        for path in ("", "/" + "root.js", "../run.js", "a//run.js", "a/../run.js", "a/./x",
                     "C:" + "/"+ "run.js", "a\\run.js", "a\0x", "x\n", "aux.txt", NOTICE, "装订.json"):
            with self.subTest(path=repr(path)):
                m, _, _ = fixture()
                m["parts"]["0001"]["path"] = path
                with self.assertRaises(assemble.BindingError):
                    assemble.bind(m, self.fail)

    def test_manifest(self):
        bad = [
            (("reader",), "0" * 64), (("bytes",), 12), (("bytes",), True),
            (("csp",), policy(b"wrong")), (("csp",), "'unsafe-inline'"),
            (("files",), 1), (("edition",), "YGS-MAP-66"), (("edition",), "YGS-MAP-63"),
            (("root",), "missing"), (("notices", NOTICE), "0" * 64),
            (("counts", "js"), 0), (("counts", "img"), 4),
            (("parts", "0000", "children"), ["0001"]),
            (("parts", "0001", "children"), ["0001"]),
            (("parts", "0006", "children"), ["0003"]),
            (("parts", "0008", "children"), []), (("parts", "0007", "children"), ["0000"]),
            (("parts", "0001", "bytes"), len(SINGLE) + 1),
            (("parts", "0001", "sha256"), "a" * 64),
            (("parts", "0004", "sha256"), "0" * 64),
            (("parts", "0003", "mime"), "image/png"),
            (("parts", "0001", "kind"), "plain"),
        ]
        for path, wrong in bad:
            with self.subTest(path=path, wrong=wrong):
                m, files, _ = fixture(rich=True)
                place = m
                for key in path[:-1]:
                    place = place[key]
                place[path[-1]] = wrong
                with self.assertRaises(assemble.BindingError):
                    assemble.bind(m, files.__getitem__)

    def test_missing_file(self):
        for path in (ROOT, JS, PIC, NOTICE):
            m, files, _ = fixture(rich=True)
            del files[path]
            with self.assertRaises(KeyError):
                assemble.bind(m, files.__getitem__)

    def test_spoofed_assets(self):
        m, files, _ = fixture(rich=True)
        for key in ("0002", "0003", "0004", "0005", "0009"):
            change(m, files, key, b"not an image")
        with self.assertRaisesRegex(assemble.BindingError, "文件头"):
            assemble.bind(m, files.__getitem__)

    def test_unsafe_embedded_text(self):
        for key, data in (
            ("0001", b"\xef\xbb\xbfhello"), ("0001", b"abc\r\n"),
            ("0001", b"1;</sCRipt>"), ("0001", b"let s='@@YGS63-0000@@'"),
            ("0001", b"@@YGS65-abcd@@"), ("0007", b'"</script>@@YGS65-0003@@"'),
            ("0007", b'{"x":"@@YGS65-0003@@",}'), ("0006", b"</STYLE>@@YGS65-0002@@"),
        ):
            with self.subTest(key=key, data=data):
                m, files, _ = fixture(rich=True)
                change(m, files, key, data)
                with self.assertRaises(ValueError) as error:
                    assemble.bind(m, files.__getitem__)
                self.assertNotIn("成书大小", str(error.exception))

    def test_template_anchor_and_slots(self):
        for a, b in [
            (b"script-src ", b"script-src 'unsafe-inline' "),
            (b"default-src 'none'", b"default-src 'self'"),
            (b"script-src ", b"script-src 'none'; script-src "),
            (b"script-src ", b"script-src-elem 'unsafe-inline'; script-src "),
            (b"<script>", b'<script src="external.js">'),
            (b"<script>", b"<script>extra();"),
            (b"<script>", b"<!--<script>"),
            (b"</script>", b"</script><script></script>"),
            (b"@@YGS65-0001@@", b"@@YGS65-0001@@@@YGS65-0001@@"),
        ]:
            with self.subTest(a=a, b=b):
                m, files, _ = fixture()
                self.assertIn(a, files[ROOT])
                change(m, files, "0000", files[ROOT].replace(a, b))
                with self.assertRaises(assemble.BindingError) as error:
                    assemble.bind(m, files.__getitem__)
                self.assertNotIn("成书大小", str(error.exception))


class ToolTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory(prefix="排印测试-", dir=HERE)
        self.addCleanup(temp.cleanup)
        self.base = Path(temp.name)
        self.folder = self.base / "源件"
        self.expected = save_demo(self.folder)

    def run_cli(self, *args, folder=None, ok=False):
        result = subprocess.run([sys.executable, "-B", str(HERE / "assemble.py"),
                                 str(folder or self.folder), *map(str, args)],
                                capture_output=True, cwd=self.base, timeout=20)
        self.assertEqual(result.returncode, 0 if ok else 1, result.stderr)
        if ok:
            self.assertIn(checksum(self.expected).encode(), result.stdout)
        else:
            self.assertNotIn(b"Traceback", result.stderr)
        return result

    def test_read_only_then_new_html(self):
        self.run_cli(ok=True)
        dest = self.folder / "排印测试.html"
        self.assertFalse(dest.exists())
        self.run_cli("--output", dest.name, ok=True)
        self.assertEqual(dest.read_bytes(), self.expected)
        self.run_cli("--output", dest)
        self.assertEqual(dest.read_bytes(), self.expected)
        self.run_cli("--output", self.folder / "第二份.html", ok=True)
        self.assertEqual((self.folder / "第二份.html").read_bytes(), self.expected)

    def test_no_overwrite_or_escape(self):
        for target in ("../越界.html", "sample.txt", "排印/多余.html", self.base / "越界.html"):
            with self.subTest(target=target):
                self.run_cli("--output", target)
        self.assertFalse((self.base / "越界.html").exists())
        protected = self.folder / "旧页.html"
        protected.write_bytes(b"keep")
        self.run_cli("--output", protected.name)
        self.assertEqual(protected.read_bytes(), b"keep")

    def test_case_mismatch(self):
        path = self.folder / "装订.json"
        raw = json.loads(path.read_bytes())
        raw["parts"]["0001"]["path"] = JS[:-2] + "JS"
        path.write_text(json.dumps(raw), encoding="utf-8")
        self.run_cli("--output", "新页.html")
        self.assertFalse((self.folder / "新页.html").exists())

    def test_full_cli_nested(self):
        folder = self.base / "嵌套版"
        self.expected = save_demo(folder, rich=True)
        self.run_cli("--output", "排印测试.html", folder=folder, ok=True)
        self.assertEqual((folder / "排印测试.html").read_bytes(), self.expected)

    def test_bad_notice_no_output(self):
        (self.folder / NOTICE).write_bytes(b"changed")
        self.run_cli("--output", "新页.html")
        self.assertFalse((self.folder / "新页.html").exists())

    def test_symlinks(self):
        alias = self.base / "引用"
        try:
            alias.symlink_to(self.folder, target_is_directory=True)
        except (NotImplementedError, OSError) as exc:
            self.skipTest(str(exc))
        self.run_cli(folder=alias)
        target = self.folder / "新页.html"
        elsewhere = self.base / "越界.html"
        target.symlink_to(elsewhere)
        self.run_cli("--output", target.name)
        self.assertFalse(elsewhere.exists())
        parent = (self.folder / JS).parent
        moved = parent.rename(self.base / "移位")
        parent.symlink_to(moved, target_is_directory=True)
        self.run_cli()
        parent.unlink()
        moved.rename(parent)
        file = self.folder / JS
        outside = file.rename(self.base / "移位.js")
        file.symlink_to(outside)
        self.run_cli()

    def test_hardlink(self):
        try:
            os.link(self.folder / JS, self.base / "副本.js")
        except (NotImplementedError, OSError) as exc:
            self.skipTest(str(exc))
        self.run_cli()


if __name__ == "__main__":
    if sys.argv[1:] == ["--demo"]:
        demo = HERE / "排印测试"
        if demo.is_symlink() or demo.exists():
            raise SystemExit("排印测试目录已存在，未写入。")
        example = save_demo(demo)
        print(demo.name, len(example), "bytes", "SHA-256", checksum(example))
    else:
        unittest.main(verbosity=2)
