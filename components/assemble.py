# SPDX-FileCopyrightText: 2026 博闻
# SPDX-License-Identifier: GPL-3.0-only
"""从可信本地源件按装订表复现单文件 HTML，核对全部列明的部件和声明。"""

import argparse
import base64
from collections import Counter
import hashlib
from html.parser import HTMLParser
import io
import json
import os
from pathlib import Path
import re
import stat
import sys
import unicodedata


class BindingError(ValueError):
    """结构、路径或内容与装订表不符。"""


def require(condition, message):
    if not condition:
        raise BindingError(message)


def sha(data):
    return hashlib.sha256(data).hexdigest()


def tag(data):
    return b"'sha256-" + base64.b64encode(hashlib.sha256(data).digest()) + b"'"


def _unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result, "装订表有重复键")
        result[key] = value
    return result


def _constant(_):
    raise BindingError("JSON 中含非有限数值")


def parse_manifest(data):
    """拒绝重复键，避免解析时悄悄用后一项覆盖前一项。"""
    return json.loads(data.decode("utf-8"), object_pairs_hook=_unique,
                      parse_constant=_constant)


def _safe(name):
    require(type(name) is str and bool(name), "缺少相对路径")
    for piece in name.split("/"):
        require(piece not in ("", ".", "..") and not piece.endswith((" ", "."))
                and not re.search(r'[\\:*?"<>|\x00-\x1f\x7f]', piece)
                and not re.fullmatch(r"(?i:con|prn|aux|nul|com[1-9]|lpt[1-9])",
                                     piece.split(".")[0].rstrip()),
                "装订表存在无效的本地路径")
    return name


def _hex(s):
    return type(s) is str and re.fullmatch("[0-9a-f]{64}", s) is not None


def _number(n):
    return type(n) is int and n >= 0


_TYPES = {
    "image/jpeg": ("img", ".jpg", (b"\xff\xd8\xff",)),
    "image/gif": ("gif", ".gif", (b"GIF89a", b"GIF87a")),
    "image/png": ("img", ".png", (b"\x89PNG\r\n\x1a\n",)),
    "image/webp": ("img", ".webp", (b"RIFF",)),
    "font/woff2": ("font", ".woff2", (b"wOF2",)),
    "font/ttf": ("font", ".ttf", (b"\0\1\0\0",)),
}

_CHILDREN = {
    "html": ("js", "css", "asset"),
    "js": ("json", "asset"),
    "css": ("asset",),
    "json": ("asset",),
    "asset": (),
}


def _check_manifest(m):
    require(type(m) is dict and set(m) == {
        "edition", "root", "parts", "counts", "notices", "csp", "files", "bytes", "reader"
    }, "装订表顶层字段不符")
    require(m["edition"] in ("YGS-MAP-63", "YGS-MAP-64", "YGS-MAP-65"), "版号不受支持")
    parts, counts, notices = m["parts"], m["counts"], m["notices"]
    require(type(parts) is dict and "0000" in parts and len(parts) <= 10000,
            "缺少根部件或部件过多")
    require(type(notices) is dict, "声明表无效")
    require(type(counts) is dict and set(counts) == {"css", "font", "gif", "img", "js"}
            and all(map(_number, counts.values())) and counts["js"] >= 1, "分类计数无效")
    require(_number(m["bytes"]) and _number(m["files"]) and _hex(m["reader"]),
            "成书摘要、大小或文件总数无效")

    # 锚点是模板原值，旧文稿与本次重排的脚本个数允许不同。
    anchor = m["csp"]
    require(type(anchor) is str and bool(anchor), "缺少网页策略锚点")
    for token in anchor.split(" "):
        require(re.fullmatch(r"'sha256-[A-Za-z0-9+/]{43}='", token),
                "脚本锚点只接受 SHA-256 列表")
        raw = token[8:-1]
        require(base64.b64encode(base64.b64decode(raw)).decode("ascii") == raw,
                "脚本锚点编码不规范")

    unique, edges, refs, actual = {}, Counter(), Counter(), Counter()
    for key, row in parts.items():
        require(type(key) is str and re.fullmatch("[0-9]{4}", key), "部件编号无效")
        require(type(row) is dict, "部件必须为对象 " + key)
        kind = row.get("kind")
        require(type(kind) is str and kind in _CHILDREN, "部件类型无效 " + key)
        fields = {"path", "kind", "children", "bytes", "sha256"}
        if kind == "asset":
            fields.add("mime")
        require(set(row) == fields and _hex(row["sha256"]) and _number(row["bytes"]),
                "部件字段无效 " + key)
        path = _safe(row["path"])
        children = row["children"]
        require(type(children) is list and all(type(c) is str and c in parts
                                                for c in children), "缺少子部件 " + key)
        require((key == "0000") == (kind == "html"), "仅根部件可为 HTML")
        if kind == "asset":
            mime = row["mime"]
            require(type(mime) is str and mime in _TYPES, "不支持的资源类型 " + key)
            group, ext, _ = _TYPES[mime]
            require(path.lower().endswith(ext), "资源后缀不符 " + key)
            actual[group] += 1
        elif kind in ("js", "css"):
            actual[kind] += 1
        if path in unique:
            require(kind == "asset" and row == unique[path], "同路径部件有歧义 " + key)
        unique[path] = row
        edges.update(children)
        refs[path] += 1

    require(parts["0000"]["path"] == m["root"], "模板路径不符")
    require(edges == Counter({k: 1 for k in parts if k != "0000"}), "部件重入或未引用")
    for key, row in parts.items():
        require(all(parts[c]["kind"] in _CHILDREN[row["kind"]] for c in row["children"]),
                "部件嵌套关系无效 " + key)
    require(all(actual[k] == n for k, n in counts.items()), "分类计数不符")
    require(len(unique) == m["files"], "去重文件数不符")
    for name, digest in notices.items():
        _safe(name)
        require(_hex(digest), "声明摘要无效")
    # 不允许大小写或规范化后落到同一文件，装订表本身也不得作为部件。
    aliases = set()
    for path in [*unique, *notices, "装订.json"]:
        alias = unicodedata.normalize("NFC", path).casefold()
        require(alias not in aliases, "文件或声明路径冲突")
        aliases.add(alias)
    return refs


def _decode(data, label, html=False):
    require(not data.startswith(b"\xef\xbb\xbf") and b"\0" not in data and
            (html or b"\r" not in data), "源件编码或换行不合要求 " + label)
    try:
        return data.decode("utf-8")
    except UnicodeError as exc:
        raise BindingError("源件应为 UTF-8 " + label) from exc


class _Template(HTMLParser):
    """只解析小模板。所有可执行脚本和样式都必须来自对应的单个装订签。"""

    def __init__(self, parts, slot, anchor):
        super().__init__(convert_charrefs=False)
        self.parts, self.slot, self.anchor = parts, slot, anchor
        self.policy = False
        self.active = None
        self.body = []
        self.code = []

    def handle_startendtag(self, name, attrs):
        require(name not in ("script", "style"), "不接受自闭合脚本或样式")
        self.handle_starttag(name, attrs)

    def handle_starttag(self, name, attrs):
        if name not in ("meta", "script", "style"):
            return
        a = dict(attrs)
        require(len(a) == len(attrs), "模板有重复属性")
        if name == "meta":
            if (a.get("http-equiv") or "").strip().lower() != "content-security-policy":
                return
            require(not self.policy, "网页策略重复")
            rules = {}
            for part in (a.get("content") or "").split(";"):
                if not part.strip():
                    continue
                fields = part.strip().split(None, 1)
                directive = fields[0].lower()
                require(directive not in rules, "网页策略指令重复")
                rules[directive] = fields[1] if len(fields) == 2 else ""
            require(rules.get("default-src") == "'none'" and
                    rules.get("script-src") == self.anchor and
                    "script-src-elem" not in rules and
                    ("script-src " + self.anchor) in self.get_starttag_text(),
                    "模板网页策略与装订表不同")
            self.policy = True
            return

        require(self.active is None, "脚本或样式嵌套")
        if name == "script":
            require(self.policy, "网页策略应在脚本之前")
            if not attrs:
                role = "js"
            else:
                require(a.get("type") == "application/octet-stream"
                        and set(a) <= {"id", "type"}, "脚本标签只允许内联程序或资源")
                role = "asset"
        else:
            role = "css"
        self.active = (name, role)
        self.body = []

    def handle_data(self, data):
        if self.active:
            self.body.append(data)

    def handle_endtag(self, name):
        if name not in ("script", "style"):
            return
        require(self.active and self.active[0] == name, "脚本或样式没有成对出现")
        match = self.slot.fullmatch("".join(self.body).encode("utf-8"))
        require(match, "脚本或样式须由单个装订签完整提供")
        key = match[1].decode("ascii")
        role = self.active[1]
        require(key in self.parts and self.parts[key]["kind"] == role, "装订签用途不符 " + key)
        if role in ("js", "css"):
            self.code.append(key)
        self.active = None

    def inspect(self, text):
        self.feed(text)
        self.close()
        expected = [key for key in self.parts["0000"]["children"]
                    if self.parts[key]["kind"] in ("js", "css")]
        require(self.policy and self.active is None and self.code == expected,
                "脚本、样式或策略锚点缺失")


def _asset(row, data):
    mime = row["mime"]
    require(data.startswith(_TYPES[mime][2]), "资源文件头不符 " + row["path"])
    if mime == "image/jpeg":
        require(data.find(b"\xff\xd9", 3) >= 3, "JPEG 缺少结束标记")
    if mime == "image/webp":
        require(data[8:12] == b"WEBP" and int.from_bytes(data[4:8], "little") + 8 == len(data),
                "WebP 文件头或容器大小不符")
    return b"data:" + mime.encode("ascii") + b";base64," + base64.b64encode(data)


def bind(m, read):
    """按装订表复现 HTML 字节。read(path) 仅向可信目录索取指定相对路径的原字节。"""
    refs = _check_manifest(m)
    parts = m["parts"]
    prefix = b"@@YGS" + m["edition"][-2:].encode("ascii") + b"-"
    slot = re.compile(prefix + rb"([0-9]{4})@@")
    seen, shared, scripts = set(), {}, []

    def checked(path, digest, size=None):
        data = read(path)
        require(type(data) is bytes, "加载器须返回 bytes " + path)
        require(size is None or len(data) == size, "部件字节数不符 " + path)
        require(sha(data) == digest, "摘要不符 " + path)
        return data

    def visit(key):
        require(key not in seen, "重复装入部件 " + key)
        seen.add(key)
        row = parts[key]
        path, kind = row["path"], row["kind"]
        if path in shared:
            return shared[path]
        data = checked(path, row["sha256"], row["bytes"])
        if kind == "asset":
            out = _asset(row, data)
            if refs[path] > 1:
                shared[path] = out
            return out

        text = _decode(data, path, html=kind == "html")
        children = [n.decode("ascii") for n in slot.findall(data)]
        require(children == row["children"] and len(children) == data.count(b"@@YGS"),
                "签号、版号或排列不符 " + path)
        if kind == "html":
            _Template(parts, slot, m["csp"]).inspect(text)
            return page(data)
        del text
        if children:
            data = slot.sub(lambda match: visit(match[1].decode("ascii")), data)
        require(b"@@YGS" not in data, "残留装订签 " + path)
        closing = b"</style" if kind == "css" else b"</script"
        require(not re.search(closing, data, re.I), "内联部件中出现结束标签 " + path)
        if kind == "json":
            json.loads(data, parse_constant=_constant)
        elif kind == "js":
            scripts.append(tag(data))
        return data

    def page(template):
        directive = b"script-src "
        original = m["csp"].encode("ascii")
        require(template.count(directive + original) == 1, "脚本策略锚点不唯一")
        start = template.index(directive + original) + len(directive)
        end = start + len(original)
        require(b"@@YGS" not in template[:end], "装订签不可位于策略锚点之前")
        # 在小模板的固定位置留足新列表的空间，避免为整本书再复制一次。
        width = (len(tag(b"")) + 1) * m["counts"]["js"] - 1
        buf = io.BytesIO()
        buf.write(template[:start])
        buf.write(b" " * width)
        cursor = end
        for match in slot.finditer(template, end):
            buf.write(template[cursor:match.start()])
            buf.write(visit(match[1].decode("ascii")))
            cursor = match.end()
        buf.write(template[cursor:])
        policy = b" ".join(scripts)
        require(len(policy) == width and len(scripts) == m["counts"]["js"], "脚本计数不符")
        buf.seek(start)
        buf.write(policy)
        return buf.getvalue()

    for path, digest in m["notices"].items():
        checked(path, digest)
    reader = visit("0000")
    require(seen == set(parts) and b"@@YGS" not in reader, "部件未装完")
    require(len(reader) == m["bytes"] and sha(reader) == m["reader"], "成书大小或摘要不符")
    return reader


def _plain(st, directory=False):
    require(not (getattr(st, "st_file_attributes", 0) &
                 getattr(stat, "FILE_ATTRIBUTE_REPARSE_POINT", 0)),
            "不允许重解析路径")
    require(stat.S_ISDIR(st.st_mode) if directory else
            stat.S_ISREG(st.st_mode) and st.st_nlink == 1,
            "仅接受普通目录和无链接的常规文件")


def _dir(path):
    require(".." not in Path(path).parts, "目录路径不得包含上级跳转")
    p = Path(os.path.abspath(path))
    require(not str(p).startswith(("//", "\\\\")), "仅接受本机目录")
    current = Path(p.anchor)
    for name in p.parts[1:]:
        current /= name
        _plain(current.lstat(), directory=True)
    return p


def _spelling(file, root, parts):
    # macOS 常可按另一种大小写打开同一文件。直接核已打开句柄，不遍历目录。
    if sys.platform == "darwin":
        import fcntl
        data = fcntl.fcntl(file, fcntl.F_GETPATH, bytes(1024))
        actual = Path(os.fsdecode(data.split(b"\0", 1)[0]))
    elif os.name == "nt":
        actual = Path(os.path.realpath(root.joinpath(*parts)))
    else:
        return
    suffix = actual.parts[-len(parts):]
    require(len(suffix) == len(parts) and all(
        unicodedata.normalize("NFC", a) == unicodedata.normalize("NFC", b)
        for a, b in zip(suffix, parts)), "文件名大小写与清单不同")


def _open_file(root, rel, new=False):
    """在支持 openat 的平台逐层持有目录描述符。其它平台逐层查链接与重解析点。"""
    parts = _safe(rel).split("/")
    flags = (os.O_CREAT | os.O_EXCL | os.O_WRONLY if new else os.O_RDONLY)
    flags |= getattr(os, "O_BINARY", 0) | getattr(os, "O_NONBLOCK", 0)
    if (os.open in os.supports_dir_fd and hasattr(os, "O_NOFOLLOW")
            and hasattr(os, "O_DIRECTORY")):
        dirs = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW
        parent = os.open(root.anchor, dirs)
        try:
            for piece in (*root.parts[1:], *parts[:-1]):
                nxt = os.open(piece, dirs, dir_fd=parent)
                os.close(parent)
                parent = nxt
            file = os.open(parts[-1], flags | os.O_NOFOLLOW, 0o644, dir_fd=parent)
        finally:
            os.close(parent)
    else:
        parent = _dir(root.joinpath(*parts[:-1]))
        target = parent / parts[-1]
        if not new:
            _plain(target.lstat())
        file = os.open(target, flags, 0o644)
    try:
        _plain(os.fstat(file))
        _spelling(file, root, parts)
        return os.fdopen(file, "wb" if new else "rb")
    except BaseException:
        os.close(file)
        raise


def _output(root, arg):
    path = Path(arg)
    require(".." not in path.parts and path.name.lower().endswith(".html")
            and len(path.name) > len(".html"), "只允许新建 .html 文件")
    if path.parent != Path("."):
        require(Path(os.path.abspath(path.parent)) == root, "输出须在源件目录内")
    return _safe(path.name)


def main(args=None):
    cli = argparse.ArgumentParser(description=__doc__, allow_abbrev=False)
    cli.add_argument("source", help="包含装订.json 的本地源件目录")
    cli.add_argument("--output", help="可选，只在源件目录创建一个新的 .html 文件")
    options = cli.parse_args(args)
    try:
        require(sys.version_info >= (3, 9), "请使用 Python 3.9 或更高版本")
        directory = _dir(options.source)
        dest = _output(directory, options.output) if options.output is not None else None

        def load(rel):
            with _open_file(directory, rel) as f:
                return f.read()

        manifest = parse_manifest(load("装订.json"))
        result = bind(manifest, load)
        if dest:
            with _open_file(directory, dest, new=True) as f:
                require(f.write(result) == len(result), "未能写完文件")
            with _open_file(directory, dest) as f:
                size, verify = 0, hashlib.sha256()
                for block in iter(lambda: f.read(1024 * 1024), b""):
                    size += len(block)
                    verify.update(block)
                require(size == manifest["bytes"] and verify.hexdigest() == manifest["reader"],
                        "写后核对失败")
            print("已写入", dest)
        print(manifest["edition"], len(result), "bytes", "SHA-256", manifest["reader"])
    except (ValueError, OSError, RecursionError) as error:
        cli.exit(1, "装订未完成 · " + str(error) + "\n")


if __name__ == "__main__":
    main()
