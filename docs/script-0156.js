'use strict';
// A map in an empty year is still that year's map. Neighbouring titles
// come from the full calendar used by the previous/next year controls.
// No nearest-year snapping and no alignment to a different dated plate.
const facingById=new Map(),facingByDate=new Map();
function witnessLine(l,quote){
 const found=[];
 for(const [block,text] of blocks(l.source).entries()){
   const start=text.indexOf(quote);
   if(start<0)continue;
   if(!quote||quote.includes('…')||start!==text.lastIndexOf(quote))throw Error('合读重句 '+l.key+' '+quote);
   const end=start+quote.length;
   // 'omit' means there is a break BEFORE this printed run. Keep the
   // entire line in a single run, never across such a break.
   const unit=contextRows(l).findIndex(t=>(t.block||0)===block&&t.start<=start&&end<=t.end);
   const pos={quote,start,end,block,unit};
   if(unit<0||!inPassage(l,pos)||!locationFor(l,pos))throw Error('合读缺行 '+l.key+' '+quote);
   found.push(pos);
 }
 if(found.length!==1)throw Error('合读缺句 '+l.key+' '+quote);
 return found[0];
}
for(const {id,title,pages,after} of witnessDrafts){
 const rows=pages.map(([k,caption,voice,quote,story,context])=>{
   const l=byKey(k);
   if(!l||l.year==null||facingByDate.has(l.year)||!l.names.length||!l.names.every(n=>reg(l.book).records[n]))throw Error('合读未定 '+k);
   const line=witnessLine(l,quote),links=context.map(t=>witnessLine(l,t));
   const [word,language]=readInPlace[k]||[],clause=story.split(word);
   if(!word||clause.length!==2)throw Error('合读白话 '+k);
   const phrase=witnessLine(l,language);
   if(![line,...links].some(q=>q.block===phrase.block&&q.start<=phrase.start&&q.end>=phrase.end))links.push(phrase);
   const print=facingGloss[k],ink=print?{key:k+'/facing',words:{},small:{},newer:l.year<=1-221}:null;
   for(const [n,[full,t,small=full]]of Object.entries(print||{})){
      if(!l.names.includes(n)||!isPresent(n,l.year)||[...full].length>8||[...small].length>6)throw Error('合读图题 '+k+n);
      const v=witnessLine(l,t);
      if(![line,...links].some(q=>q.block===v.block&&q.start<=v.start&&q.end>=v.end))links.push(v);
      ink.words[n]=full;ink.small[n]=small;
   }
   return {k,y:l.year,caption,voice,story,line,links,l,ink,word,clause,phrase};
 });
 if(facingById.has(id)||rows.length!==2||rows[0].y<=rows[1].y||rows[0].l.book.raw!==rows[1].l.book.raw)throw Error('合读年次 '+id);
 const pair={id,title,rows,after};
 const tail=closingProof[id];
 if(tail){
    const r=rows.find(t=>t.k===tail.k);
    const parts=after.split(tail.word);
    if(!r||parts.length!==2)throw Error('合读末句 '+id);
    const cue={...tail,parts};
    if(tail.note){
       const v=WITNESS.supplements[tail.note];
       if(!v?.note||v.text!==tail.quote||!r.l.source.river?.supplements?.includes(tail.note))throw Error('合读注文 '+id);
    }else{
       cue.target=r.links.find(t=>t.quote===tail.quote);
       if(!cue.target)throw Error('合读所据正文 '+id);
    }
    pair.cue=cue;
 }
 facingById.set(id,pair);
 for(const r of rows)facingByDate.set(r.y,pair);
}
const facingItem=s=>s.facing?facingById.get(s.facing)?.rows.find(r=>r.y===s.y):null;
function datesBeside(y){
 const {older,later}=atlasTurns({y},y);
 if(!older||!later)return null;
 const pair=facingByDate.get(older.year);
 if(pair&&pair===facingByDate.get(later.year))return {pair,rows:pair.rows};
 return {rows:[older,later].map(t=>({y:t.year,caption:t.leaf.tick}))};
}
function pairedDate(y){
 if(facingByDate.has(y))return facingByDate.get(y);
 if(supplement.includes(y)||yearsFor('').some(r=>r.year===y))return;
 return datesBeside(y)?.pair;
}
function openBoth(h){
 const v=h.match(/^#((?:ad)?[1-9]\d{0,3})\/facing\/([a-z]+)$/);
 if(!v)return;
 const y=fromDateCode(v[1]);
 if(y==null||pairedDate(y)?.id!==v[2])return;
 return {...blank(y),ready:true,open:true,facing:v[2]};
}
function normalBook(s){
 return !s.facing&&!s.open&&!s.roll&&!s.strand&&!s.span&&!s.pin&&!s.match&&!s.glance&&s.ready&&!scale.busy()&&!isLocal(s)&&!isBank(s);
}
function settleNear(){
 const tips=$('nearby'),one=$('bookmarks');
 tips.hidden=true;tips.replaceChildren();
 one.classList.remove('facingBar','invitePact','twoInks');
 one.setAttribute('aria-label','本年选文');
 $('hint').classList.remove('twoYears');
 clearOtherYear();
}
const briefYear=(y,rows)=>y<=0&&rows?.[0].y>0?displayYear(y):(y>0?'前':'')+civil(y)+'年';
function showDates(s,row){
 if(!normalBook(s))return;
 const one=$('bookmarks'),by=$('nearby');
 if(atlasBuds(s,one))return;
 if(s.y===1-229&&row&&one.childElementCount===1&&one.querySelector('[data-leaf="K229"]')){
    appendOath(one);return;
 }
 const pair=!!row&&facingByDate.get(s.y);
 const original=one.querySelector('[data-leaf]');
 if(row&&(!pair||!original||one.childElementCount!==1||original.dataset.leaf!==facingItem({facing:pair.id,y:s.y})?.k))return;
 if(!row&&(!one.hidden||supplement.includes(s.y)))return;
 const dateList=row?{pair,rows:pair.rows}:datesBeside(s.y);
 if(!dateList||!dateList.rows.every(r=>r.caption))return;
 const root=row?one:by;
 const {pair:group,rows}=dateList;
 root.classList.toggle('acrossEra',rows[0].y>0&&rows[1].y<=0);
 const empty='本年未收选文，';
 root.setAttribute('aria-label',group?(row?'':empty)+'两年合读，'+group.title:empty+'前后选文，点日期换图');
 const tiles=rows.map(r=>{
    const now=r.y===s.y,btn=now?original:document.createElement('button');
    const name=displayYear(r.y)+'，'+r.caption;
    btn.dataset.dateMap=r.y;
    btn.title=now?'展读'+displayYear(s.y)+' · '+editionHeadline(r.l):'换到'+displayYear(r.y)+'地图 · '+r.caption;
    if(!now){
      btn.setAttribute('aria-label','看'+displayYear(r.y)+'地图，'+r.caption);
      btn.setAttribute('aria-controls','map');
      btn.onclick=ev=>{
        if(!normalBook(view)||view.y!==s.y)return;
        look(r.y);
        if(!ev.detail)focusSlip();
      };
     }else{
      btn.setAttribute('aria-current','date');
      btn.setAttribute('aria-label','展读'+name+'，'+editionHeadline(r.l));
    }
    btn.innerHTML=`<span class="mapYear">${now?icon('book'):''}${briefYear(r.y,rows)}${now?'<small>展读</small>':''}</span><span class="slipTitle">${esc(r.caption)}</span>`;
    return btn;
 });
 const center=document.createElement(group?'button':'span');
 if(group){
    center.dataset.facing=group.id;
    center.setAttribute('aria-label','合读，'+group.title+'，'+rows.map(r=>displayYear(r.y)).join('与'));
    center.setAttribute('aria-controls','note');
    center.title='合读 · '+group.title;
    center.innerHTML='<b>合读</b>';
    center.onclick=e=>{
      if(!normalBook(view)||view.y!==s.y||pairedDate(view.y)!==group)return;
      showNext({...mapAt(view,view.y),facing:group.id,open:true});
      if(!e.detail)focusFacing();
    };
 }else{
    center.className='datesBreak';
    center.textContent='前后选文';
 }
 root.replaceChildren(tiles[0],center,tiles[1]);
 root.classList.add('facingBar');root.hidden=false;
 $('hint').classList.add('twoYears');
}
function focusSlip(){
 const btn=document.querySelector('#bookmarks:not([hidden]) [data-leaf],#nearby:not([hidden]) button')||
   document.querySelector('#bookmarks:not([hidden]) button')||$('slide');
 btn.focus({preventScroll:true});
}
let shadedSpeck=null;
function clearOtherYear(){
 shadedSpeck?.classList.remove('dateAim');shadedSpeck=null;
}
function glimpseYear(el){
 clearOtherYear();
 if(scale.busy()||view.open)return;
 const v=el.closest('[data-date-map]')?.dataset.dateMap;
 if(!v||Number(v)===view.y)return;
 shadedSpeck=$('specks').querySelector('[data-year="'+v+'"]');
 shadedSpeck?.classList.add('dateAim');
}

function faceFocus(r){
 if(!r)return '';
 // A name is a reading target, not a new point. In the two entries on
 // Jin, the old state itself is absent from both sheets.
 const n=({A403:'周',A376:'魏',K264:'洛阳'})[r.k];
 return n&&r.l.names.includes(n)&&isPresent(n,r.y)?n:r.l.names.find(t=>isPresent(t,r.y))||'';
}
function focusFacing(){
 const el=topNote.querySelector('[data-look][aria-pressed="true"]')||topNote.querySelector('[data-look]');
 el?.focus({preventScroll:true});
}
function readWitness(r,line=r.line){
 const pos=inPassage(r.l,line);
 if(pos)reader.read(r.l,r.l.sides.findIndex(t=>t.block===line.block&&t.start<=line.start&&line.end<=t.end)===1?1:0,pos);
}
function facingRegister(r){
 const {l,line,links,voice}=r;
 const card=(x,title,i)=>`<div class="register"><b>${esc(title)}</b>　${locationFor(l,x)}
   <p>${i===undefined?esc(x.quote):`<button class="checkAside" data-proof-for="${r.k}" data-aside-index="${i}">${esc(x.quote)} ${icon('book')}</button>`}</p><small>本地选段 ${esc(l.doc)} · 第 ${x.block+1} 段 [${x.start}, ${x.end})</small></div>`;
 return `<div class="facingRefs"><div class="by imprint"><span>${displayYear(r.y)}条 · ${l.book.raw?esc(l.book.origin):'本地纪年稿 · 现代转述'}</span><span>研究候选</span></div>
   ${card(line,voice)}
   <button class="under" data-check-witness="${r.k}">回到${l.book.raw?'原文':'纪年稿'}这一行 ${icon('book')}</button>
   <details><summary>白话还依据哪些句子</summary>${links.map((v,i)=>card(v,displayYear(r.y)+'条',i)).join('')}</details></div>`+citationFor(l);
}
function closeReading(group){
 if(group.id==='names'){
    const word='三幅原图',s=group.after.split(word);
    if(s.length!==2)throw Error('三图凭据');
    return `${esc(s[0])}<button class="wordClue" type="button" data-plates aria-label="核对前405、前404、前403年三幅原图与两条编年记载" title="看三幅原图和两条记载" aria-haspopup="dialog">${word}</button>${esc(s[1])}`;
 }
 const v=group.cue;
 if(!v)return esc(group.after);
 const name=v.note?'胡三省注':'原文';
 return `${esc(v.parts[0])}<button class="wordClue" type="button" data-tail="${v.k}" aria-label="${esc(v.word)}，查看${name}" title="查看${name}" aria-haspopup="dialog">${esc(v.word)}</button>${esc(v.parts[1])}`;
}
function printFacing(s){
 const group=facingById.get(s.facing),now=facingItem(s),gap=!now;
 const press=group.rows.map(r=>`<button data-look="${r.k}" aria-controls="map" aria-pressed="${s.y===r.y}"
   aria-label="${now===r?'图上是':'换到'}${displayYear(r.y)}，${r.caption}"><span>${briefYear(r.y,group.rows)}</span>${r.caption}</button>`).join('');
 const years=group.rows[0].y-group.rows[1].y;
 // The base plate is only one layer. In the transition around 404 BCE
 // a three-sheet overlay may even replace it entirely.
 const compared=group.rows.some(r=>seamDepth(r.y)>0);
 const shared=!compared&&plate(group.rows[0].y).id===plate(group.rows[1].y).id;
 const sheetLabel=shared?'同一时期底图':compared?(seamDepth(s.y)?'三图参看':'单幅分期图'):'';
 const meta=gap?displayYear(s.y)+' · 本年未收选文':(now.l.book.raw?'相隔'+years+'年':'纪年稿 · 转述')+(sheetLabel?'　·　'+sheetLabel:'');
 topNote.classList.toggle('onGap',gap);
 topNote.innerHTML=`<div class="bothTitle">
    <button type="button" id="why" title="查看地图时段与依据" aria-label="${displayYear(s.y)}，查看地图时段与依据">${icon('map')}${meta}</button>
    <button id="release" aria-label="合起对读，回到前页">${icon('x')}</button>
   </div>
   <h1>${esc(group.title)}</h1>
   ${gap?'<p class="noEntry">'+displayYear(s.y)+'未收选文，点年份切换地图</p>':''}
   <div class="mapTurns" role="group" aria-label="${!gap&&shared?'两年共用同一幅分期图，切换年份查看标注':'切换地图上的年份'}"><span>${gap?'选年':shared?'<i>同图</i>换年':'换图'}</span>${press}</div>`;
 $('release').onclick=goBack;
 $('why').onclick=()=>reader.geo(now?.l||null,faceFocus(now));
 inner.setAttribute('aria-label',group.title+'，合读两则');
 inner.innerHTML=group.rows.map(r=>{
    const raw=r.l.book.raw;
    const title=displayYear(r.y)+'，'+r.voice;
    return `<section class="testimony" data-testimony="${r.k}"${r===now?' aria-current="date"':''}>
     <div class="wordsOf"><strong>${briefYear(r.y,group.rows)}</strong><span>${esc(r.voice)}</span>
      <button data-refs="${r.k}" aria-label="核对出处，${esc(title)}" aria-haspopup="dialog">出处</button>
     </div>
     <p>${esc(r.clause[0])}<button type="button" class="wordClue" data-phrase="${r.k}" aria-label="${esc(r.word)}，核对${displayYear(r.y)}条${raw?'原句':'转述'}" title="点看${raw?'原文':'纪年稿'}依据" aria-haspopup="dialog">${esc(r.word)}</button>${esc(r.clause[1])}</p>
     <button class="lineInBook" data-read-line="${r.k}" aria-haspopup="dialog" aria-label="读${raw?'原文':'纪年转述'}上下文，${esc(title)}，${esc(r.line.quote)}">
       <b>${raw?'原文':'转述'}${icon('book')}</b><span>${esc(r.line.quote)}</span></button>
    </section>`;
 }).join('')+`<p class="secondLook">${closeReading(group)}</p>${group.id==='allies'?oathButton(229,'229 年，吴蜀怎样分天下'):''}`;
 footNote.replaceChildren();
}
function faceYear(r,key=false){
 if(scale.busy()||!view.facing)return;
 if(view.y!==r.y){
    const next=mapAt(view,r.y);
    showNext({...next,open:true,facing:view.facing,readTop:inner.scrollTop},{track:false});
 }
 revealTestimony(r);
 if(key||document.activeElement===document.body)focusFacing();
}
function revealTestimony(r){
 if(!r)return;
 const block=inner.querySelector('[data-testimony="'+r.k+'"]');
 const box=inner.getBoundingClientRect(),spot=block.getBoundingClientRect();
 const room=inner.clientHeight;
 if(spot.top<box.top-.5||spot.bottom>box.bottom+1){
    const dy=spot.top-box.top-(spot.height<room?Math.max(0,(room-spot.height)*.25):0);
    inner.scrollTop+=dy;
 }
}
function faceAction(b,ev){
 if(b.hasAttribute('data-plates')&&view.facing==='names'){chart.originals();return true}
 const {look,readLine,refs,phrase,tail}=b.dataset;
 const group=facingById.get(view.facing);
 const r=group?.rows.find(v=>v.k===(look||readLine||refs||phrase||tail));
 if(!r)return false;
 if(look)faceYear(r,!ev.detail);
 else if(tail&&group.cue?.k===tail){
    if(group.cue.note)reader.witness(r,group.cue.note);
    else readWitness(r,group.cue.target);
 }
 else if(phrase)readWitness(r,r.phrase);
 else if(refs)reader.witness(r);
 else readWitness(r);
 return true;
}
function mountFacing(){
 const hint=$('hint');
 hint.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')glimpseYear(e.target)});
 hint.addEventListener('pointerleave',clearOtherYear);
 hint.addEventListener('focusin',e=>glimpseYear(e.target));
 hint.addEventListener('focusout',clearOtherYear);
}

// An optional way back to a comparison. The main map has no topic menu.
// Keep editorial matches separate from the source-text concordance.
function findFacing(q){
 if(!q||q.length<2)return '';
 const all=q===token('合读');
 const hits=[];
 for(const g of facingById.values()){
   const rows=g.rows;
   const match=rows.find(r=>[r.caption,r.voice,r.story].some(t=>token(t).includes(q)));
   if(!all&&!match&&!token(g.title).includes(q))continue;
   hits.push({g,row:match||rows[0]});
 }
 if(!hits.length)return '';
 hits.sort((a,b)=>b.g.rows[0].y-a.g.rows[0].y);
 const print=({g,row})=>`<button class="pairIndex" data-find-facing="${g.id}" data-endpoint="${row.k}">
   <b>${esc(g.title)}</b><span>${g.rows.map(t=>briefYear(t.y,g.rows)).join(' · ')}</span></button>`;
 const label='合读　'+hits.length+' 组';
 if(!all&&hits.length>2)return `<details class="foundPairs"><summary>${label} · 在编者白话中</summary>${hits.map(print).join('')}</details>`;
 return `<section class="foundPairs"><h4>${label}<small>${all?'按第一则的年份排列':'在编者白话中'}</small></h4>${hits.map(print).join('')}</section>`;
}
function foundFacing(id,k){
 const group=facingById.get(id),r=group?.rows.find(r=>r.k===k);
 if(!r||scale.busy())return;
 const base=normalBook(view)?mapAt(view,r.y):{...blank(r.y),ready:true};
 reader.close();
 showNext({...base,facing:id,open:true});
 focusFacing();
}

// A place can be the first thing the reader presses. Offer that same
// comparison in the existing margin, never on top of a special reading.
function offerFromPlace(s,l){
 if(!l||!s.open||s.facing||s.pin||s.span||s.strand||s.roll||s.match||s.from||s.also||s.pact||
    isLocal(s)||onEssay(s)||listening(s)||inPort(s)||!footNote.querySelector('#book'))return;
 const pair=facingByDate.get(s.y);
 if(!pair||!pair.rows.some(r=>r.y===s.y&&r.k===l.key))return;
 const other=pair.rows.find(r=>r.y!==s.y),b=document.createElement('button');
 b.dataset.pairFrom=l.key;
 b.setAttribute('aria-controls','note');
 b.title='和'+displayYear(other.y)+'合读 · '+pair.title;
 b.setAttribute('aria-label',b.title);
 b.innerHTML=`<b>合读</b><span>${briefYear(other.y,pair.rows)}</span>`;
 footNote.append(b);
}
function fitOffer(){
 const b=footNote.querySelector('[data-pair-from]');
 if(!b)return;
 const year=b.lastElementChild;
 b.hidden=year.hidden=false;
 if(footNote.scrollWidth>footNote.clientWidth)year.hidden=true;
 if(footNote.scrollWidth>footNote.clientWidth)b.hidden=true;
}
function openFromPlace(key,ev){
 const pair=facingByDate.get(view.y);
 if(!view.open||view.k!==key||scale.busy()||!pair?.rows.some(r=>r.y===view.y&&r.k===key))return;
 view.readTop=inner.scrollTop;
 showNext({...mapAt(view,view.y),facing:pair.id,open:true});
 if(!ev.detail)focusFacing();
}
