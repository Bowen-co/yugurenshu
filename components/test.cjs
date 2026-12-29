/* 与古人书 · 博闻 | SPDX-License-Identifier: GPL-3.0-only */
'use strict';
const c=require('./calendar.js'),create=require('./reader.js'),hours=require('./estimate.js');
const assert=require('node:assert/strict');
const test=async()=>{
  assert.equal(c.displayYear(1),'前1年');assert.equal(c.displayYear(0),'公元1年');
  assert.equal(c.fromDateCode('ad0'),null);assert.equal(c.fromDateCode('0'),null);
  assert.equal(c.fromDate(false,723),null);assert.equal(c.fromDate(true,1912),null);
  assert.equal(c.spanText(1,0),'前1–公元1年');
  for(const n of [0,1.5,c.ALL])assert.throws(()=>c.timeBox(0,n));
  for(const y of c.YEARS){
    assert.equal(c.fromDateCode(c.addressYear(y)),y);
    for(const span of [1,20,80,c.ALL-1]) {
      const box=c.timeBox(y,span),bias=c.timeOffset(box,y);
      assert(box.first>=y&&box.last<=y&&box.first<=c.FIRST&&box.last>=c.LAST);
      assert.equal(box.first-box.last,span);
      const live=c.freeTimeBox(y,span,bias);
      assert.deepEqual(c.roundTimeBox(y,live),box);
      assert.equal(c.freeTimeBox(y,span,bias).first,box.first);
    }
  }
  const held={id:4,pressed:true,pointer:'mouse'},move={button:0,buttons:0,pointerType:'mouse',pointerId:4,isPrimary:true};
  assert(!c.releasedOutside(held,move,{hasPointerCapture:()=>true}));
  assert(c.releasedOutside(held,move,{}));
  assert(c.replacesStroke(held,move,{}));assert(!c.replacesStroke(held,{...move,isPrimary:false},{}));
  // 人造行，含一个补充平面字符。域名保留作本地测试，绝不访问。
  const key='test',edition='0'.repeat(40);
  const row={title:'<标记>',source:'a.txt',edition,url:'https://example.invalid/blob/'+edition+'/a.txt',
    work:'试行',location:'第 2–4 行',sourceHash:'0'.repeat(64),by:'测试',gloss:'测试',changes:'试排',
    text:'甲𠀀，乙。……丙丁。',focus:'甲𠀀',units:[[2,0,2,'甲𠀀'],[3,2,3,'乙'],[4,9,11,'丙丁']],
    pair:['甲𠀀','丙丁'],terms:['第一处'],forms:[['甲','壹']],near:[['丁丙','丙丁','只查近句']],spelling:{},caution:'<校验>'};
  const z=create({test:row});
  assert.deepEqual(z.find('壹𠀀乙'),[key]);
  assert.deepEqual(z.find('乙丙'),[]);
  assert.equal(z.locate(key,'壹𠀀乙').focus,'甲𠀀，乙');
  assert.equal(z.hits('丁丙')[0].note,'只查近句');
  assert.equal(z.locate(key,'丁丙').focus,'丙丁');
  assert(!z.has('__proto__'));assert.equal(z.page('constructor'),'');
  const card=z.card(key,{text:true,note:'<隐>'});
  assert(!card.includes('<隐>'));assert(card.includes('&lt;校验&gt;'));
  assert(card.includes('第 10–11 字'));assert(card.includes('a.txt#L4'));
  for(const change of [{url:'http://example.invalid/blob/'+edition+'/a.txt'},{url:'https://guest@example.invalid/blob/'+edition+'/'},
    {text:'甲乙'},{sourceHash:'bad'},{units:[[2,0,3,'甲𠀀']]},{units:[[3,0,3,'甲𠀀乙'],[3,1,3,'丙丁']]},
    {focus:'庚'},{pair:['甲','辛']},{route:'#none hidden'}])assert.throws(()=>create({test:{...row,...change}}));
  const files=[{id:'a',years:2,segments:1,length:76},{id:'b',years:0,segments:2,length:17}];
  const uses=[{id:'p',url:'a',refs:['a','b'],annual:false},{id:'q',url:'a',refs:['a'],annual:true}];
  const model=[[1,2],[3,4],[2,6],[5,8]];
  const x=hours(files,uses,['a','b'],model);
  assert.deepEqual(x.units,[2,2,3,1]);assert.deepEqual(x.minutes,[19,38]);assert.equal(x.addresses,1);
  assert.throws(()=>hours(files,uses,['c'],model));assert.throws(()=>hours(files,uses,['a'],[[4,3],...model.slice(1)]));
  assert.deepEqual(hours(files,uses,[],model).minutes,[0,0]);
  console.log(c.YEARS.length+' 年边界与缩放，行位、近句、转义、计时去重和输入反例均通过。');
};
test().catch(e=>{console.error(e);process.exitCode=1});

const d = require('./days.js'), lens = require('./lens.js'), demo = require('./sample.js');
const calendar = demo.calendar;
const expectedKeys = [1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 4, 4, 4, 4];
assert.equal(calendar.n, expectedKeys.length);
for (const [i, key] of expectedKeys.entries()) {
  const target = i < 7 ? '2088-02-' + (23 + i) : '2088-03-0' + (i - 6);
  const item = calendar.at(i);
  assert.equal(item.iso, target);
  assert.deepEqual(item, calendar.from(target));
  assert.deepEqual(item, calendar.byMonth(item.month.id, item.day));
  assert.equal(item.key, key);
  assert(item.first <= target && item.last >= target);
}
assert.equal(calendar.byMonth(-2, 1).iso, '2088-02-28');
assert.equal(calendar.byMonth(-2, 2).iso, '2088-02-29');
assert.equal(calendar.byMonth(2, 4).last, '2088-02-27');
assert.equal(d.date('2100-03-01') - d.date('2100-02-28'), 1);
assert.equal(d.date('2400-03-01') - d.date('2400-02-28'), 2);
for (const iso of ['0001-01-01', '2088-03-01', '9999-12-31']) assert.equal(d.iso(d.date(iso)), iso);
for (const bad of ['2088-02-30','2100-02-29','2088-2-23','2088-03-08','2088-02-22','']) {
  assert.throws(() => calendar.from(bad), RangeError);
}
for (const i of [1.1, 14, -1, Infinity, NaN]) assert.throws(() => calendar.at(i), RangeError);
for (const [m, k] of [[2,6],[-2,3],[0,1],[3,0],[1,1]]) assert.throws(() => calendar.byMonth(m,k),RangeError);
const valid = {start:'2088-02-29', end:'2088-03-01', months:[[1,2,[[1,1,1],[2,2,1]]]]};
for (const change of [
  {end:'2088-02-28'}, {end:'2088-03-02'}, {end:'2090-03-01'},
  ...[[], [[1,0,[]]], [[1,32,[]]], [[13,2,[[1,1,2]]]], [[1,2,[[1,1,1]]]],
      [[1,2,[[1,1,1],[2,1,1]]]], [[1,2,[[1,1,1],[2,3,1]]]], [[1,2,[[0,1,2]]]]].map(months => ({months}))
]) assert.throws(() => d.compile({...valid,...change}), RangeError);
assert.equal(d.compile(valid).byMonth(1, 2).key, 2);

let probes = 0, partitions = 0;
for (const sheet of demo.sheets) {
  for (const horizontal of [false, true]) {
    const m = demo.model(sheet, horizontal);
    assert.equal(m.n, 32);
    assert.equal(lens.pageAt(m.lines, -1), -1);
    assert.equal(lens.pageAt(m.lines, 32), -1);
    const [original, near, cross, gap] = sheet.tries;
    assert(demo.locate(sheet, m, original).literal);
    assert(demo.locate(sheet, m, near).near);
    assert.equal(demo.locate(sheet, m, cross).start, 7);
    assert.equal(demo.locate(sheet, m, gap), null);
    assert.equal(demo.locate(sheet, m, '无匹配'), null);
    for (let i = 0; i < 32; ++i) {
      const j = Math.floor(i / 8), index = i % 8, band = [0, 1, 2.45, 3.45][j];
      const x = horizontal ? 7.5 - index : 3.95 - band;
      const y = horizontal ? band + .5 : index + .5;
      const p = demo.position(m, i);
      assert.equal(p.j, j);
      assert.equal(p.k, index);
      assert(Math.abs(p.x - x) < 1e-9 && Math.abs(p.y - y) < 1e-9);
      for (const delta of [-.38, 0, .38]) {
        assert.equal(lens.frameHit(m, {x:x+delta,y:y-delta}), i);
        probes++;
      }
    }
    for (const span of [1, 2, 3, 4, 5, 8, 10]) {
      const groups = lens.groups(m, span, original);
      assert.deepEqual(groups.flatMap(g=>m.chain.slice(g.lo,g.hi)), m.chain);
      for (const g of groups) {
        assert(g.stop > g.start && g.stop-g.start <= span);
        assert.equal(g.j, lens.pageAt(m.lines, g.hi-1));
        assert.equal(g.j, lens.pageAt(m.lines, g.lo));
      }
      if(span >= 2) {
        const begin = lens.focus(m, original);
        assert(groups.some(g => g.lo <= begin && g.hi >= begin + 2));
      }
      partitions++;
    }
    assert.throws(() => lens.groups(m, 0), RangeError);
    assert.throws(() => lens.groups(m, 2.6), RangeError);
    assert.throws(() => demo.position(m, m.n), RangeError);
  }
}
// Deliberately unequal spacing, an astral code point and a real omission.
const lines = [
  {l:1, a:1, z:3, t:'纸𠀀签', xy:[25, 18, 30, 104], centers:[9, 43, 94], shift:[-1, 2]},
  {l:2, a:1, z:2, t:'灯芯', xy:[0, 30, 18, 90], breakBefore:true}
];
const irregular = lens.analyze({t:'纸𠀀签……灯芯。', ink:lines});
assert.equal(irregular.n, 5);
assert.equal(lens.focus(irregular, '𠀀签'), 1);
assert.equal(lens.focus(irregular, '签灯'), 0);
assert.equal(lens.focus(irregular, '灯芯'), 3);
assert.deepEqual(lens.crop(irregular.lines[0], 0, 3, {w:100,h:600}).points,[27,61,112]);
assert.equal(lens.frameHit(irregular,{x:40,y:96}),2);
assert.equal(lens.frameHit(irregular,{x:40,y:48}),1);
assert.equal(lens.frameHit(irregular,{x:9,y:108}),4);
assert.throws(() => lens.analyze({t:'纸签灯芯', ink:lines}));
assert.throws(() => lens.analyze({t:'纸𠀀签', ink:[{...lines[0],z:2}]}));
assert.throws(() => lens.analyze({t:'纸𠀀签', ink:[{...lines[0],xy:[10,10,0,10]}]}));
console.log('合成 14 日、闰日与区间反例、'+probes+' 次字位点查、'+partitions+' 组分段和跨断口检查通过。');
