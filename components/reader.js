/* 与古人书 · 博闻 | SPDX-License-Identifier: GPL-3.0-only
 * 逐段查字。输入由读本提供，模块不包含书稿、图层或外部依赖。
 * units 每行 [文件行号, 起字, 末字之后, 所取的字]，行从一计，列从零计。
 */
function createReaderNotes(entries) {
  'use strict';
  const own = key => Object.prototype.hasOwnProperty.call(entries,key);
  const letters = s => String(s).replace(/[^\p{L}\p{N}]/gu,'');
  const esc = value => String(value).replace(/[&<>"']/g,c=>({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[c]));
  function safeURL(v) {
    const u=new URL(v);
    if(u.protocol!=='https:' || u.username || u.password)throw new Error('仅接受公开 HTTPS 书目地址');
    return esc(u.href);
  }
  const link=(url,label)=>`<a href="${safeURL(url)}" rel="noreferrer noopener" target="_blank">${esc(label)}</a>`;
  function check(key,r) {
    if(!/^[\w-]+$/u.test(key)||!r || !r.text || !r.focus || !r.text.includes(r.focus) ||
       !r.units?.length || !/^[a-f\d]{64}$/.test(r.sourceHash) ||
       !/^[a-f\d]{40}$/.test(r.edition) || !r.url.includes('/'+r.edition+'/'))throw Error('书目或焦点有误 '+key);
    safeURL(r.url);
    let prev=0,end=0;
    for(const [n,a,b,t] of r.units){
      if(![n,a,b].every(Number.isSafeInteger) || n<1 || a<0 || b<=a || n<prev ||
         (n===prev && a<end) || Array.from(t).length!==b-a || letters(t)!==t)
        throw Error('行号或字位有误 '+key);
      prev=n;end=b;
    }
    if(r.units.map(t=>t[3]).join('')!==letters(r.text))throw Error('底字不合 '+key);
    if(r.pair.length && (r.pair.length!==2 || r.pair.some(q=>!q||!r.text.includes(q))))throw Error('对句不合 '+key);
    if(r.route&&!/^#[A-Za-z0-9!/_-]+$/.test(r.route))throw Error('页签有误 '+key);
  }
  const records = Object.entries(entries);
  records.forEach(([key,r])=>check(key,r));

  // 检索时只在当前一段里用别字和词组。侵入其他段落会抹掉真正的异文。
  const clean = s => letters(s.normalize('NFC')).toLowerCase();
  function fold(s,r){
    let text=clean(s);
    for(const [word,variant] of r.forms)text=text.split(clean(variant)).join(clean(word));
    return text;
  }
  // 仅投影到本段真实字位。两处节略不作连文，旧录异读另列，不算原文命中。
  function rangeIn(s,q,norm) {
    const want=norm(q);
    if(!want)return null;
    for(const part of s.split(/…+|\[\.{3,}\]/u)){
      const list=Array.from(part);let a=0;const index=[];
      for(const ch of list) {
        if(letters(ch))index.push({n:norm(ch),a,z:a+ch.length});
        a+=ch.length;
      }
      const pool=index.map(i=>i.n).join('');
      const pos=pool.indexOf(want);
      if(pos<0)continue;
      let start=-1,end=-1,cur=0;
      for(const e of index){
        if(cur===pos && e.n)start=e.a;
        cur+=e.n.length;
        if(cur===pos+want.length){end=e.z;break}
      }
      if(start>=0&&end>start)return part.slice(start,end);
    }
    return null;
  }
  function locate(key,input,normalize=clean){
    const term=clean(input.trim());
    if(!own(key)||!term||term.length>300)return null;
    const r=entries[key],q=fold(term,r);
    if(!q)return null;
    const alias=r.forms.some(pair=>pair.some(s=>clean(s)===term)) ||
      Object.entries(r.spelling).some(pair=>pair.includes(term));
    const single=Array.from(term).length===1;
    if(single&&!alias)return null;
    const norm=s=>clean(normalize(clean(s)));
    const exact=r.terms.some(s=>clean(s)===term);
    const literal=rangeIn(r.text,term,clean);
    const found=literal||rangeIn(r.text,q,norm);
    if(!found)for(const [from,to,note]of r.near||[]){
      const prior=norm(from);
      if(!norm(q).includes(prior))continue;
      const replacement=norm(q).split(prior).join(norm(to));
      const focus=rangeIn(r.text,replacement,norm);
      if(focus)return {key,rank:1,focus,note};
    }
    const fields=[r.title,r.work,...r.terms];
    const title=fields.some(s=>fold(s,r).includes(q));
    const approx=norm(q)&&fields.some(s=>norm(fold(s,r)).includes(norm(q)));
    if(!found&&!exact&&!alias&&!title&&!approx)return null;
    return {key,rank:(exact?5:0)+(alias?4:0)+(literal?3:0)+(found?2:0)+(title?1:0),
      focus:found||'',note:''};
  }
  function hits(input,normalize=clean){
    if(!clean(input.trim()))return [];
    return records.map(([k])=>locate(k,input,normalize)).filter(Boolean).sort((a,b)=>b.rank-a.rank);
  }
  const find=(input,normalize=clean)=>hits(input,normalize).map(h=>h.key);
  function mark(text,q) {
    const idx=q?text.indexOf(q):-1;
    if(idx<0)return esc(text);
    return esc(text.slice(0,idx))+'<mark>'+esc(q)+'</mark>'+esc(text.slice(idx+q.length));
  }
  const range=(a,b)=>a===b?String(a):a+'–'+b;
  function page(key){
    if(!own(key))return '';
    const r=entries[key];
    return link(r.url,r.location);
  }
  function lines(r,focus=''){
    const found=focus && r.text.includes(focus);
    const start=found?Array.from(letters(r.text.slice(0,r.text.indexOf(focus)))).length:-1;
    const through=found?start+Array.from(letters(focus)).length:-1;
    let pos=0;
    return r.units.map(([n,a,b,t])=>{
      const z=pos+b-a;
      const l=Math.max(0,start-pos),h=Math.min(b-a,through-pos);
      const chars=Array.from(t);pos=z;
      const txt=h>l?esc(chars.slice(0,l).join(''))+'<mark>'+esc(chars.slice(l,h).join(''))+'</mark>'+esc(chars.slice(h).join('')):esc(t);
      const url=r.url.split('#')[0]+'#L'+n;
      return `<div class="kxLine"><span>${link(url,'第 '+n+' 行')}<i>第 ${range(a+1,b)} 字</i></span><b lang="zh-Hant">${txt}</b></div>`;
    }).join('');
  }
  function source(r,focus){
    const rights=r.license==='CC BY-SA 4.0' ? link('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0') : '';
    return `<details class="kxSource">
      <summary>核对底字<span>${esc(r.location)}</span></summary>
      <div><p class="kxWork">${esc(r.work)}</p>
      <p>以下只列本书取用的字。每行从第 1 字算起，空格、标点和转录标记也占位。书中句读另加。点行号才联网。</p>
      <div class="kxRows">${lines(r,focus)}</div>
      <p>${esc(r.by)}<br>${esc(r.changes)} ${rights}</p>
      <details class="kxFile"><summary>查文件与版本</summary><p>${link(r.url,r.source)}</p>
        <small>固定提交</small><code>${esc(r.edition)}</code><small>原文件 SHA-256</small><code>${esc(r.sourceHash)}</code></details></div>
    </details>`;
  }
  function date(r){
    if(!r.date)return ''; 
    const [y,coords]=r.date;
    return `<p class="kxDate">前 ${esc(y)} 年沿用本书年轴，换算待核。原卷分见${coords.map(([term,n,a,b])=>`「${esc(term)}」（${link(r.url.split("#")[0]+"#L"+n,"第 "+n+" 行")}第 ${a+1}–${b} 字）`).join('、')}。问答的确切年月仍待考。</p>`;
  }
  function card(key,opt={}) {
    if(!own(key))return '';
    const r=entries[key];
    const focus=opt.focus && r.text.includes(opt.focus)?opt.focus:r.focus;
    const parallel=r.pair.map(v=>`<span>${esc(v)}</span>`).join('');
    const isExcerpt=!r.pair.length;
    return `<section class="kxNote" data-kx-note="${esc(key)}">
      ${opt.note?'<p class="kxNotice">'+esc(opt.note)+'</p>':''}
      ${opt.text?`<h4>${esc(r.work)}</h4><p lang="zh-Hant" class="kxText">${mark(r.text,focus)}</p>`:''}
      ${isExcerpt?'':`<div class="kxTitle">${esc(r.title)}</div><div class="kxParallel" lang="zh-Hant">${parallel}</div>`}
      <p class="kxGloss">${esc(r.gloss)}</p><p class="kxCaution">${esc(r.caution)}</p>
      ${date(r)}${source(r,focus)}
    </section>`;
  }
  return Object.freeze({has:own,find,page,card,hits,locate});
}
if(typeof module==='object'&&module.exports)module.exports=createReaderNotes;
