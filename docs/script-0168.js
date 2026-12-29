'use strict';
// The five dates are excerpt selectors, never an alternative political
// timeline. The main annual scale remains available below the picture.
function homeYearsLine(c,s){
 const items=Array.from(homesteads,([y,row])=>{
   const pick=cutAt(y,s.hearthMemory?.[y])?.key||onStrip(y);
   return `<button type="button" data-house-year="${row.year}" data-village="${pick}" aria-current="${y===c.y?'date':'false'}" aria-label="${row.year}年，${row.tab}"><b>${row.year}</b><span>${row.tab}</span></button>`;
 });
 return `<div class="homeYears" role="group" data-home-pull="dates" aria-label="五则记载，等宽排版，左右滑动切换">${items.join('')}</div>`;
}
function homeUnder(c,s){
 const f=facingByDate.get(c.y),first=c.refs[0],v=HOMETEXT.pieces[first];
 const covered=c.key==='origin'?'居晉陵者':c.key==='resident'?'徐、兖、青三州':'';
 const note=covered?'《通鉴》原句 · 朱线标出刚才遮住的字':v.note?'胡三省注 · '+v.year+'年条':v.by;
 const fragment=covered||(c.key==='outcome'?'果':'');
 const lead=fragment?esc(c.quote).replace(fragment,'<em>'+fragment+'</em>'):esc(c.quote);
 const also=f?`<button type="button" data-home-both="${f.id}">并读${f.rows.map(t=>civil(t.y)).join('与')}年 ${icon('book')}</button>`:'';
 return `<p class="atlasPlain">${esc(c.words)}</p>
 <button type="button" class="atlasPull" data-leaf-proof="quote" aria-haspopup="dialog">
    <span><small>${esc(note)}</small><b lang="zh-Hant">${lead}</b></span>${icon('book')}</button>
 <p class="atlasBridge">${esc(c.aside)}</p>${replyInMargin(c,s)}
 ${also?'<div class="underNotes">'+also+'</div>':''}`;
}
function sceneByDate(c){
 if(c.year<=362)return riversAndTowns(c);
 if(c.year===364)return registerArt(c);
 if(c.year===389)return ageArt(c);
 return exemptionArt(c);
}
function homeRegion(c){
 if(c.year<=362){
    const note=c.year===356?'“江汉”指长江和汉水':'“江表”是中原人所说的江南';
    return sealCompass()+`<button id="plateGround" class="riverGloss" type="button" data-leaf-proof="land" aria-label="${note}，查看出处与方位"><span>${note} ${icon('book')}</span></button>`;
 }
 return `<button type="button" id="plateGround" data-leaf-proof="land" aria-label="查看读图依据与限制">${c.year===364?'登记示意':c.year===389?'奏议示意':'据文示意'} ${icon('book')}</button>`;
}
function readHomeland(c,s,{shift,fast,entering,top}){
 const pane=$('handscroll'),mast=$('atlasMast'),body=$('atlasSheet'),art=$('atlasDraw'),foot=$('atlasFoot'),scene=$('atlasScene');
 const old=art.dataset.home,prev=shift?null:homeCuts.get(old);
 if(shift){
   mast.innerHTML=`<div class="atlasKnot">
    <button type="button" id="foldRegion" title="回到这年的全图">${icon('map')}<b></b><i></i><span>回到全图</span></button>
    <button type="button" id="atlasExit" aria-label="合上图解，回到来处">${icon('x')}</button></div>
    <h1></h1>${homeYearsLine(c,s)}`;
 }
 mast.querySelector('#foldRegion b').textContent=c.year+'年';
 mast.querySelector('#foldRegion').setAttribute('aria-label',c.year+'年，回到这年的全图');
 mast.querySelector('h1').textContent=c.line;
 for(const n of mast.querySelectorAll('[data-house-year]')){
   const y=1-Number(n.dataset.houseYear);
   n.dataset.village=y===c.y?c.key:cutAt(y,s.hearthMemory?.[y])?.key||onStrip(y);
   const title=yearTab(y,n.dataset.village);
   n.querySelector('span').textContent=title;
   n.setAttribute('aria-label',n.dataset.houseYear+'年，'+title);
   n.setAttribute('aria-current',y===c.y?'date':'false');
 }
 if(shift||prev?.year!==c.year){
    $('atlasRegion').innerHTML=homeRegion(c);
 }
 if(shift||prev?.year!==c.year||c.year===389){
    scene.setAttribute('aria-label',c.key==='family'?'比较田地和墓地，点两边读范甯和孙绰的原话':c.year<=362?'点选洛阳或南方人家，看两地处境':c.year===364?'在两套登记办法之间切换':c.year===389?'试读不同年龄下的丁役':'分开或合看两处条件');
 }
 art.dataset.home=c.key;
 // Keep the terrain, house and the controls immobile while the reader
 // turns a page, changes the age or slides from one rule to the other.
 if(prev?.year===c.year&&c.year<=362){
   art.querySelectorAll('[data-village]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.village===c.key)));
 }else if(prev?.year===c.year&&c.year===364){
    const box=art.querySelector('.hearthBook');
    box.dataset.fold=c.key;
    box.querySelector('.extraLeaf').setAttribute('aria-hidden',String(c.key==='place'));
    box.querySelectorAll('[data-village]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.village===c.key)));
    box.querySelector('.hearthStatus').textContent=c.key==='separate'?'有的住在一起，却分开登记':'按住处登记，仍住在原地';
 }else if(prev?.age&&c.age){
    art.querySelector('.ageHead b').textContent=c.age+'岁';
    for(const k of ['now','ask']){
       const b=art.querySelector('[data-proof-home="'+k+'"]');
       b.dataset.duty=k==='now'?c.now:c.plan;
       b.querySelector('b').textContent=b.dataset.duty;
    }
    art.querySelectorAll('[data-village]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.village===c.key)));
 }else if(c.year===413&&prev?.year===413&&c.key!=='petition'&&prev.key!=='petition'){
    const tmp=document.createElement('template');tmp.innerHTML=exemptionArt(c);
    const next=tmp.content;
    for(const el of art.querySelectorAll('[data-clause]')){
       const other=next.querySelector('[data-clause="'+el.dataset.clause+'"]');
       el.setAttribute('aria-pressed',other.getAttribute('aria-pressed'));
       el.setAttribute('aria-label',other.getAttribute('aria-label'));
       el.querySelector('span').textContent=other.querySelector('span').textContent;
       el.lastElementChild.textContent=other.lastElementChild.textContent;
    }
    for(const name of ['.jlnDecision','.jlnTitle','.jlnHelp'])art.querySelector(name).replaceWith(next.querySelector(name));
 }else{
    art.innerHTML=sceneByDate(c);
    if(c.year<=362)art.querySelector('.rootChannel').append(riverGround());
    if(!prefersStill()&&!entering&&!fast)breathe(art.firstElementChild,[{opacity:.66},{opacity:1}],232);
 }
 if(c.year===362)turnPetition(art,c);
 body.innerHTML=homeUnder(c,s);attachReply(body,s);
 if(!fast)$('live').textContent=c.year+'年。'+c.line+'。'+c.words;
 foot.innerHTML=`<button type="button" data-root-read aria-haspopup="dialog">${icon('book')}展读这年</button>
   <button type="button" data-village="${c.act}">${esc(c.caption)}</button>`;
 if(!fast&&!prefersStill()){
   if(entering)breathe(pane,[{opacity:.28},{opacity:1}],220);
   else if(!prev?.age||!c.age)breathe(body,[{opacity:.65,transform:'translateY(2px)'},{opacity:1,transform:'none'}],150);
 }
 shapeScroll();body.scrollTop=top;atlasReadScroll();
}
function takeHouse(k,kb=false,where=''){
 const to=homeCuts.get(k);
 if(!to||!isHearth(current().y)||!current().studyMap)return;
 updateStudy(to.y,k,kb,where);
}
function readRootButton(b,kb,e,c){
 const d=b.dataset;
 if(d.leafProof)return atlasCite(d.leafProof);
 if(d.proofHome)return atlasCite('quote',d.proofHome);
 if('rootRead'in d)return reader.read(byKey('K'+c.year));
 if(d.homeBoth){
   const pair=facingByDate.get(c.y);
   if(!pair||pair.id!==d.homeBoth)return;
   showNext({...mapAt(current(),c.y),facing:pair.id,open:true});
   if(kb)focusFacing();return;
 }
 if(d.clause){
   // Tapping a visible clause covers just that one. Its own control
   // stays put so another tap can uncover the full wording.
   const other=d.clause==='origin'?'resident':'origin';
   takeHouse(c.key==='both'||c.key===d.clause?other:'both',kb,'[data-clause="'+d.clause+'"]');
   return;
 }
 if(d.village){
   if(!kb&&performance.now()<quietHearth&&b.closest('[data-home-pull]'))return;
   const k=d.village,where=b.classList.contains('hingeInk')?'.hingeInk':b.closest('#atlasFoot')?'#atlasFoot [data-village]':d.houseYear?'.homeYears [aria-current=date]':'#atlasDraw [data-village="'+k+'"]';
   takeHouse(k,kb,where);
 }
}
function homeArrow(dir,e,c){
 const inside=e.target.closest('#atlasDraw'),go=(array,at)=>array[(array.indexOf(at)+dir+array.length)%array.length];
 if(inside){
    const picks=Array.from(inside.querySelectorAll('button[data-village]'),v=>v.dataset.village);
    if(picks.length>1){
       const k=go(picks,c.key);
       takeHouse(k,true,'#atlasDraw [data-village="'+k+'"]');return;
    }
    if(e.target.closest('[data-clause]')){
       const choice=go(['origin','both','resident'],c.key);
       takeHouse(choice,true,'#atlasDraw [data-clause="'+(choice==='both'?e.target.closest('[data-clause]').dataset.clause:choice)+'"]');return;
    }
 }
 const tabs=[...$('atlasMast').querySelectorAll('[data-house-year]')],keys=tabs.map(b=>b.dataset.village);
 const next=go(keys,c.key);takeHouse(next,true);
}
let housePress=null,quietHearth=0;
function homeRelease(e,commit=false){
 const g=housePress;if(!g||e&&e.pointerId!==g.id)return;
 housePress=null;
 if(g.tray.isConnected){
   delete g.tray.dataset.hold;
   g.tray.querySelectorAll('.touchHere').forEach(b=>b.classList.remove('touchHere'));
 }
 if(!g.slid)return;
 quietHearth=performance.now()+340;
 if(commit&&g.tray.isConnected&&current()===g.s&&!scale.busy()&&!reader.open()){
    const target=g.buttons[insideHomePull(g,e.clientX)];
    if(target)takeHouse(target.dataset.village);
 }
}
function insideHomePull(g,x){
 const {bounds,buttons}=g;
 return clamp(Math.floor((x-bounds.left)*buttons.length/bounds.width),0,buttons.length-1);
}
function bindHomeland(el){
 el.addEventListener('pointerdown',e=>{
   const tray=e.target.closest('[data-home-pull]');
   if(!tray||el.dataset.type!=='roots'||e.button!==0||!e.isPrimary||scale.busy()||reader.open())return;
   quietHearth=0;
   const b=tray.getBoundingClientRect(),buttons=Array.from(tray.querySelectorAll('button'));
   housePress={tray,bounds:b,id:e.pointerId,pressed:e.buttons&1,x:e.clientX,y:e.clientY,buttons,slid:false,s:current()};
 });
 window.addEventListener('pointermove',e=>{
   const g=housePress;if(!g||e.pointerId!==g.id)return;
   if(!g.tray.isConnected||current()!==g.s||releasedOutside(g,e,g.tray)){homeRelease(e);return}
   if(!g.slid){
     if(Math.abs(e.clientX-g.x)<7)return;
     if(Math.abs(e.clientY-g.y)>Math.abs(e.clientX-g.x)*1.3){homeRelease(e);return}
     g.slid=true;g.tray.dataset.hold='true';
     try{g.tray.setPointerCapture(g.id)}catch{}
   }
   const i=insideHomePull(g,e.clientX);
   g.buttons.forEach((b,j)=>b.classList.toggle('touchHere',j===i));
 },true);
 window.addEventListener('pointerup',e=>homeRelease(e,true),true);
 window.addEventListener('pointercancel',e=>homeRelease(e),true);
 window.addEventListener('pointerdown',()=>homeRelease(),true);
 window.addEventListener('blur',()=>homeRelease());
 window.addEventListener('resize',()=>homeRelease());
 document.addEventListener('visibilitychange',()=>{if(document.hidden)homeRelease()});
 document.addEventListener('keydown',e=>{
   if(housePress){
     if(e.key==='Escape'){e.preventDefault();e.stopPropagation()}
     homeRelease();
   }
 },true);
}

function replyInMargin(c,s){
 if(c.key!=='outcome')return '';
 // Compare two separated excerpts, never an uninterrupted quotation.
 // Keep both the person making a prediction and the outcome on the page.
 return `<details class="replyLine"${s.openReply?' open':''}>
   <summary><span class="closedReply">看王述的判断</span><span class="openReply">收起王述的话</span></summary>
   <div>
     <p>朝廷正打算派人去拦桓温。扬州刺史王述却说，桓温只是想吓唬朝廷。只管答应他，自然没下文。</p>
     <button class="replyProof" type="button" data-proof-home="forecast" aria-haspopup="dialog">
       <span><small>王述说</small><b lang="zh-Hant">${esc(HOMETEXT.pieces.forecast.quote)}</b></span>${icon('book')}
     </button>
     <p>孙绰算的是搬家的代价，王述猜的是桓温的用意。结果合了王述的预料，可猜中了结果，就一定猜中了桓温的心思吗？</p>
   </div>
 </details>`;
}
function attachReply(body,s){
 const verse=body.querySelector('.replyLine');
 if(!verse)return;
 verse.addEventListener('toggle',()=>{
   if(!verse.isConnected||!verse.closest('#atlasSheet')||current()!==s)return;
   const justOpened=!s.openReply&&verse.open;
   s.openReply=verse.open;
   if(justOpened){
     const p=body.getBoundingClientRect(),block=verse.getBoundingClientRect();
     const reveal=Math.min(Math.max(0,block.top-p.top-2),Math.max(0,block.bottom-p.bottom+12));
     if(reveal>2)body.scrollBy({top:reveal,behavior:prefersStill()?'instant':'smooth'});
   }
   shapeScroll();atlasReadScroll();
 });
}
