/* 与古人书 · 博闻 | SPDX-License-Identifier: GPL-3.0-only
 * All names, day slots, text, line positions and workloads are test inputs.
 * No document, map, font, image or external lookup is required.
 */
const SampleBook = (() => {
  'use strict';
  const node = typeof module === 'object' && module.exports;
  const lens = node ? require('./lens.js') : BZLens;
  const days = node ? require('./days.js') : BZDays;
  const makeNotes = node ? require('./reader.js') : createReaderNotes;
  const entries = [
    ['纸角', '一张试纸摊在窗下', '风把左角轻轻掀开', '压上一枚青色纽扣', '纸上的风还在走动',
      '窗下', '窗边', ['风', '風']],
    ['透光', '我把薄纸举到灯前', '背面的字先亮起来', '再把灯光移近一点', '两行字便叠成一行',
      '灯前', '灯下', ['灯', '燈']],
    ['穿线', '针尖先从纸背探出', '带来一段蓝色棉线', '留出一小圈给手指', '轻轻一拉纸页合拢',
      '针尖', '针头', ['针', '針']],
    ['末页', '末页还留着一片白', '小猫踩过刚干的墨', '合起书来听不见风', '翻到末页脚印还在',
      '小猫', '狸猫', ['猫', '貓']]
  ];
  const sheets = entries.map(([title, a, b, c, d, focus, near, alias], index) => {
    const lines = [a, b, c, d], key = String(index + 1);
    const units = lines.map((s, j) => [j + 1, 0, [...s].length, s]);
    const text = a + '，' + b + '。……' + c + '，' + d + '。';
    // The reader requires a source descriptor. The reserved address is only
    // an inert test string and is never attached to the document.
    const edition = key.repeat(40);
    const row = {title, text, units, focus, edition, work: '排字样张',
      sourceHash: key.repeat(64), url: 'https://example.invalid/' + edition + '/trial',
      pair: [], terms: [], spelling: {}, forms: [alias], near: [[near, focus, '近句']]};
    const notes = makeNotes({[key]: row});
    return {key, title, lines, text, focus, notes, units,
      tries: [focus, near, a.at(-1) + b[0], b.at(-1) + c[0]]};
  });

  // A deliberately short, invented cycle. A slot is not a calendar month.
  const calendar = days.compile({
    start: '2088-02-23', end: '2088-03-07',
    months: [[2, 5, [[1, 1, 3], [2, 4, 2]]], [-2, 2, [[2, 1, 2]]],
             [3, 7, [[3, 1, 3], [4, 4, 4]]]]
  });
  const slots = {2: '甲', '-2': '乙', 3: '丙'};
  // Local test cells in a notional typesetter's frame. A wider gap between
  // the middle lines marks an omission. Character indices run in reading order.
  function model(sheet, horizontal = false) {
    const ink = sheet.lines.map((t, j) => {
      const band = [0, 1, 2.45, 3.45][j];
      const xy = horizontal ? [0, band, 8, 1] : [3.45 - band, 0, 1, 8];
      return {l: j + 1, a: 1, z: 8, t, xy, breakBefore: j === 2,
        centers: Array.from({length: 8}, (_, i) => i + .5),
        horiz: horizontal ? 'rl' : undefined};
    });
    return {...lens.analyze({ink, t: sheet.text}), frame: horizontal ? {w: 8, h: 4.45} : {w: 4.45, h: 8}};
  }
  function position(book, index) {
    const j = lens.pageAt(book.lines, index), line = book.lines[j];
    if (!line) throw new RangeError('position');
    const k = index - line.left;
    const box = lens.crop(line, k, k + 1, book.frame);
    return {j, k, x: box.horiz ? box.points[0] : box.cx, y: box.horiz ? box.cy : box.points[0]};
  }
  // focus() also returns 0 on a miss. Use the reader's local match first
  // and verify the complete range, including the gap, before highlighting.
  function locate(sheet, book, term) {
    const result = sheet.notes.locate(sheet.key, term);
    if (!result?.focus) return null;
    const letters = [...result.focus].filter(c => /[\p{L}\p{N}]/u.test(c));
    const start = lens.focus(book, result.focus), stop = start + letters.length;
    if (!letters.length || book.chain.slice(start, stop).join('') !== letters.join('')) return null;
    if (book.lines.some(l => l.breakBefore && l.left > start && l.left < stop)) return null;
    return {start, stop, focus: result.focus, near: Boolean(result.note),
      literal: term.replace(/[^\p{L}\p{N}]/gu, '') === letters.join('')};
  }
  const records = sheets.map(s => ({id: s.key, length: 32, years: 1, segments: 2}));
  const uses = [
    {id: 'left', refs: ['1', '2'], url: 'left'},
    {id: 'right', refs: ['3', '4'], url: 'right'},
    {id: 'index', refs: ['1', '2', '3', '4'], url: 'index', annual: true}
  ];
  return Object.freeze({sheets, calendar, slots, model, position, locate, records, uses});
})();
if (typeof module === 'object' && module.exports) module.exports = SampleBook;
