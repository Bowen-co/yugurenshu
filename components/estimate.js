/* 与古人书 · 博闻 | SPDX-License-Identifier: GPL-3.0-only
 * 按所选文件和实际用途估算校订时间。只接受整数分钟。函数不读写文件。
 */
function workMinutes(records,uses,selection,model) {
  'use strict';
  const selected=new Set(selection),known=new Set(),pages=new Set(),locations=new Set();
  const check=x=>{if(!Number.isSafeInteger(x)||x<0)throw new Error('数量或分钟有误');return x};
  const units=[0,0,0,0];let letters=0;
  for(const row of records) {
    if(!row.id||known.has(row.id))throw new Error('重复的书目');
    known.add(row.id);
    if(!selected.has(row.id))continue;
    ++units[0];units[1]+=check(row.years);units[2]+=check(row.segments);
    letters+=check(row.length);
  }
  for(const k of selected)if(!known.has(k))throw new Error('未知书目');
  for(const p of uses){
    if(!p.id||!p.url||pages.has(p.id)||p.refs.some(k=>!known.has(k)))throw new Error('位置或挂接错误');
    if(!p.refs.some(k=>selected.has(k)))continue;
    pages.add(p.id);locations.add(p.url);
    if(!p.annual)++units[3];
  }
  if(model.length!==4||model.some(pair=>pair.length!==2||check(pair[0])>check(pair[1])))
    throw new Error('需要四组上下限');
  const minutes=[0,1].map(side=>check(units.reduce((out,n,i)=>out+check(n*model[i][side]),0)));
  return {units,letters:check(letters),pages:[...pages],addresses:locations.size,minutes};
}
if(typeof module==='object'&&module.exports)module.exports=workMinutes;
