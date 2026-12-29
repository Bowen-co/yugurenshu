'use strict';
// One graphic at a time. The river sketch groups tactical alternatives;
// the regional map compares named places without inventing a route.
const fordGroups=[
 ['fei','block ask half break shout','兵阵示意'],
 ['hong','small again clash drum gain','兵阵示意'],
 ['land','hong watch','方位示意'],
 ['land','river whip fault memory','方位示意'],
 ['boats','boats night bow','水军示意'],
 ['will','begin last','书信示意']
].map(([name,list,credit])=>({name,keys:list.split(' '),credit}));
const fordGroupsByKey=new Map(fordGroups.flatMap(group=>group.keys.map(k=>[k,group])));
const fordGroup=k=>fordGroupsByKey.get(k);
const fordCredit=k=>fordGroup(k).credit;
const fordSlug=c=>(c.year<0?'前':'')+Math.abs(c.year)+'年';
const fordMapRefs=k=>fordCredit(k)==='方位示意'?['watch','water','prewar','both','prepare']:[];
const fordTally={
 block:['我众','彼寡','拦在岸边','过不去','more','water','秦军将领说'],
 ask:['守在水边','请让几步','苻融收到话','谢玄传话','water','ask','晋军求渡'],
 half:['准备出击','只过一半','准备用骑兵','一军分两处','trap','trap','苻坚的设想'],
 break:['退不住','渡水进攻','苻融想拦住','谢玄等过河','run','across','实际战况'],
 shout:['朱序喊败','原在对岸','阵后传来喊声','听见了吗？未载','shout','water','倒回刚退时'],
 small:['我寡','彼众','排好了阵','还没全过河','small','prewar','宋军司马说'],
 again:['又来请战','还没列阵','宋公说再等','刚刚渡完','twice','twice','第二次机会'],
 clash:['败了','排好了阵','宋公受伤','这时才交手','lose','lose','实际战况'],
 drum:['不击鼓','还没排好','宋公讲规矩','回看渡完时','drum','twice','战后回想'],
 gain:['正该打','挤在一处','子鱼说有利','地窄难排阵','gain','narrow','战后回想'],
 boats:['两万兵','乘大船','陶濬要的人','陶濬的办法','offer','offer','吴将的许诺'],
 night:['人逃散','等天明','只说人散了','原定明天出发','desert','desert','出发前夜'],
 bow:['吴主请降','晋军已到','孙皓','王濬','bow','entry','后来'],
 begin:['先前','往后','平燕、定蜀','未必事事顺利','conquer','begin','病中的奏疏'],
 last:['王猛','苻坚','临终嘱咐','来问后事','resist','nick','临终的答话']
};
// What the two texts actually let us put side by side. Changing the
// question changes the target, not just the wording on a static tab.
const fordMirrors=[
 {keys:['small','block'],titles:['彼众我寡','我众彼寡'],refs:['small','more'],
  clue:'两边都是站在岸上的人说“我”。宋军嫌自己人少，想趁早打。秦军将领觉得自己人多，想一直堵住。'},
 {keys:['drum','half'],titles:['等到列阵','等到半渡'],refs:['drum','trap','lose','run'],
  clue:'宋公肯等到对手摆好阵，苻坚只想等到敌军分在水两边。一位在战败后解释自己的规矩，一位在开战前盘算怎样赢。'},
 {keys:['clash','break'],titles:['等来了什么','退成了什么'],refs:['lose','run','across','twice','trap'],
  clue:'两边守在岸上的一方都输了。宋军等到对方排好才打。秦军照计划后退，却没有停住。单凭这两次结果，还判不出临水该怎样打。'}
];
const fordMirror=k=>fordMirrors.find(v=>v.keys.includes(k));
const fordElsewhere=key=>{
 const mirror=fordMirror(key);
 const record=fordCuts.get(key);
 return ['small','block'].map((first,i)=>{
    const local=(record.year>0)===(i===1);
    return [mirror?.keys[i]||(local?key:first),i?'383 · 淝水':'前638 · 泓水',
      mirror?.titles[i]||(local?record.tab:(i?'我众彼寡':'彼众我寡'))];
 });
};
const fordWordPair=key=>({
 fei:fordElsewhere(key),hong:fordElsewhere(key),
 land:key==='hong'?[['hong','前638年','泓水一带'],['watch','383年','寿阳城']]:
  [['river','382年','谈长江'],['watch','383年','登寿阳']],
 boats:[['boats','280年','吴亡'],['whip','382年','苻坚举例']],
 will:[['last','375年','王猛答话'],['memory','382年','苻融提醒']]
})[fordGroup(key).name];
if(fordGroupsByKey.size!==fordCuts.size||fordGroups.reduce((n,g)=>g.keys.length+n,0)!==fordCuts.size)throw Error('缺图解');
for(const c of fordCuts.values()){
 const a=fordTally[c.key];
 if(!fordGroup(c.key)||a&&[a[4],a[5]].some(k=>!c.refs.includes(k)))throw Error('缺原句 '+c.key);
}
function fordPair(c,s){
 const tag=fordGroup(c.key).name,field=tag==='fei'||tag==='hong';
 const byDate=fordWordPair(c.key);
 return `<div class="fordParallel${field?' fordPair':''}" role="group" aria-label="${field?'两战对读，编者比较':'换年对读'}">
  ${byDate.map(([k,era,words])=>{
    const year=fordCuts.get(k).y,on=year===c.y;
    // Within each family, switching back remembers the reader's place.
    const old=s.fordMemory?.[year];
    let wanted=old&&fordGroup(old)===fordGroup(k)&&fordAt(year,old)?old:k;
    if(field||k==='watch'&&c.key!=='watch')wanted=k;
    if(tag==='boats'&&k==='whip'||tag==='will'&&k==='memory')wanted=k;
    const title=field&&/^[彼我]/.test(words)?Array.from(words).map((v,i)=>`<b class="${words[i-i%2]==='我'?'red':'green'}">${v}</b>`).join(''):words;
    return `<button type="button" data-compare="${on?c.key:wanted}" aria-current="${on?'date':'false'}" aria-label="${era}，${words}${on?'，正在读':'，换到这一年'}"><small>${era}</small><strong>${title}</strong></button>`;
  }).join('')}
 </div>`;
}
function fordUnder(c){
 const link=facingByDate.get(c.y);
 const adjacent=link?`<button type="button" class="fordFacing" data-home-both="${link.id}">${icon('book')}${c.year<0?'六年后，晋军也让了一步':'并读 · 投鞭和退兵'}</button>`:'';
 const v=FORD_LEDGER.pieces[c.refs[0]],cond=c.key==='block'?'我衆彼寡':c.key==='small'?'彼眾我寡':'';
 const quote=cond?esc(c.quote).replace(cond,'<em>'+cond+'</em>'):esc(c.quote);
 return `<p class="atlasPlain">${esc(c.words)}</p>
 <button type="button" class="atlasPull" data-ford-proof="${c.refs[0]}" aria-haspopup="dialog" aria-label="查出处，${esc(v.by)}，${esc(c.quote)}">
    <span><small>${esc(v.by)}</small><b lang="zh-Hant">${quote}</b></span>${icon('book')}</button>
 <p class="atlasBridge">${esc(c.aside)} ${adjacent}</p>`;
}
function fordGround(k){
 const group=fordGroup(k);
 return group.name==='fei'||group.name==='hong'?'duel':group.name;
}
function fordHull(frame){
 const land=frame==='land',body=land?'':frame==='duel'?fordField():frame==='boats'?fordBoats():fordTestament();
 return `<div class="fordPicture" data-frame="${frame}">
   ${land?'':`<div class="fordCaption"><button type="button" class="fordSide red" data-shore="left" aria-haspopup="dialog"><span></span><strong></strong><small></small></button>
     <button type="button" class="fordStamp" data-ford-land></button>
     <button type="button" class="fordSide green" data-shore="right" aria-haspopup="dialog"><span></span><strong></strong><small></small></button></div>`}
   <div class="fordArt" ${land?'':'data-ford-swipe'}>${body}</div>
   <div class="fordTrack" role="group" aria-label="看图，按左右键或横拖换一幅"></div>
   ${land?'<p class="fordCompass">虚圈标泓水一带 · 城址只示方位</p>':''}
   <div class="fordColophon"><button type="button" data-ford-land></button><button type="button" class="fordView"></button></div>
 </div>`;
}
function fordPath(row){
 return `<span class="fordThread" aria-hidden="true"><i></i></span>`+
 row.keys.map(k=>`<button type="button" data-ink-step="${k}"><span>${fordCuts.get(k).tab}</span></button>`).join('');
}
function fordSketch(art,c,row){
 const frame=fordGround(c.key),key=c.key;
 if(frame==='land'){
   const here=({hong:'hong',watch:'shou'})[key]||'jiang';
   for(const el of art.querySelectorAll('.fordPlace')){
     const active=here===el.dataset.point;
     el.setAttribute('aria-pressed',String(active));
     const target=fordCuts.get(el.dataset.cross);
     el.setAttribute('aria-label',el.textContent.trim()+(active?'，查地名依据':'，'+target.line));
   }
   return;
 }
 const pair=fordTally[key];
 const txt=frame==='duel'?(c.year>0?['前秦','东晋']:['宋军','楚军']):['',''];
 art.querySelectorAll('[data-shore]').forEach((b,i)=>{
   b.querySelector('span').textContent=txt[i];
   b.querySelector('strong').textContent=pair[i];
   b.querySelector('small').textContent=pair[i+2];
   b.dataset.fordProof=pair[i+4];
   b.setAttribute('aria-label',[txt[i],pair[i],pair[i+2],'查原句'].filter(Boolean).join('，'));
 });
 art.querySelector('.fordStamp').textContent=pair[6];
 if(frame==='duel'){
   for(const flag of art.querySelectorAll('[data-flag]'))flag.textContent=(c.year<0?['宋','楚']:['秦','晋'])[+flag.dataset.flag];
   const poses=fordArray(row.name,key);
   const landed=row.name==='hong'&&key!=='small';
   for(const el of art.querySelectorAll('.fordPan'))el.style.transform=landed?'translateX(296px)':'none';
   for(const el of art.querySelectorAll('[data-file]')){
     const [x,y,alpha,a=0]=poses[el.dataset.file];
     el.style.transform=`translate(${x}px,${y}px) rotate(${a}deg)`;
     el.style.opacity=alpha;
   }
 }else if(frame==='will'){
   const chunks=key==='begin'?['善始者','不必善終']:['臣没之後','願勿以晉為圖'];
   art.querySelectorAll('.fordDiction text').forEach((el,i)=>el.textContent=chunks[i]);
 }
}

function fordDate(c){
 const on=c.year<0?'泓水':'淝水';
 return c.key==='hong'?'前638年 · 泓水':c.key==='watch'?'383年 · 寿阳':c.year===382?'382年 · 长江':c.year===280?'280年 · 建业':c.year===375?'375年 · 王猛':fordSlug(c)+' · '+on;
}
function fordPaint(c,s,{preview=false,keep=false,shift=false}={}){
 const {key}=c,row=fordGroup(key),frame=fordGround(key);
 const draw=$('atlasDraw'),mast=$('atlasMast'),body=$('atlasSheet'),foot=$('atlasFoot');
 const before=draw.firstElementChild;
 const change=shift||!before||before.dataset.frame!==frame;
 if(change){
   draw.innerHTML=fordHull(frame);
   if(frame==='land')draw.querySelector('.fordArt').append(fordRegion());
 }
 const art=draw.firstElementChild,path=art.querySelector('.fordTrack');
 art.dataset.see=key;art.dataset.scene=row.name;
 art.classList.toggle('running',preview);
 if(path.dataset.series!==row.keys[0]){
   path.dataset.series=row.keys[0];
   path.style.setProperty('--slots',row.keys.length);path.innerHTML=fordPath(row);
 }
 const selected=row.keys.indexOf(key);
 if(!keep)path.style.setProperty('--at',selected);
 for(const b of path.querySelectorAll('button')){
   const rec=fordCuts.get(b.dataset.inkStep);
   b.setAttribute('aria-pressed',String(key===rec.key));
   b.setAttribute('aria-label',rec.tab+'，'+rec.author+'，'+rec.line);
 }
 fordSketch(art,c,row);
 const stamp=art.querySelector('.fordColophon [data-ford-land]'),where=art.querySelector('.fordView');
 stamp.innerHTML=`${row.credit} ${icon('book')}`;
 stamp.setAttribute('aria-label',row.credit+'，读图依据');
 const choice=frame==='duel'?c.year<0?['hong','泓水在哪里']:['watch','寿阳和长江']:
   frame==='land'?key==='watch'?['block','看淝水两军']:key==='hong'?['small','看泓水两军']:['watch','次年 · 登寿阳']:
   frame==='boats'?['whip','谁举了这个例子']:['memory','谁提起这番话'];
 where.dataset.cross=choice[0];
 where.innerHTML=icon(frame==='duel'?'map':'book')+' '+choice[1];
 $('foldRegion').setAttribute('aria-label',fordSlug(c)+'，回到这年的全图');
 $('foldRegion').querySelector('b').textContent=fordDate(c);
 mast.querySelector('h1').textContent=c.line;
 const pair=mast.querySelector('.fordParallel');
 if(!preview||!pair||pair.dataset.y!==key){
   const holder=document.createElement('template');holder.innerHTML=fordPair(c,s);
   const node=holder.content.firstElementChild;node.dataset.y=key;
   if(pair)pair.replaceWith(node);else mast.appendChild(node);
 }
 body.innerHTML=fordUnder(c);
 foot.innerHTML=`<button type="button" data-ford-read aria-haspopup="dialog">${icon('book')}展读这年</button>
    <button type="button" data-cross="${c.act}">${esc(c.caption)}</button>`;
 $('atlasScene').setAttribute('aria-label',fordDate(c)+'，'+c.author+'。'+c.line);
}
function readFord(c,s,{shift,fast,entering,top}){
 fordRelease();
 const pane=$('handscroll'),scene=$('atlasScene'),draw=$('atlasDraw'),body=$('atlasSheet');
 if(shift){
   scene.classList.remove('flat','tiny');
   $('atlasRegion').replaceChildren();
   draw.className='';draw.removeAttribute('data-home');
   $('atlasMast').innerHTML=`<div class="atlasKnot">
     <button type="button" id="foldRegion" title="回到这年的全图">${icon('map')}<b></b><i></i><span>回到全图</span></button>
     <button type="button" id="atlasExit" aria-label="合上图解，回到来处">${icon('x')}</button></div>
     <h1></h1>`;
 }
 fordPaint(c,s,{shift});
 if(!fast&&!prefersStill()){
    if(entering)breathe(pane,[{opacity:.36},{opacity:1}],210);
    else breathe(body,[{opacity:.64},{opacity:1}],139);
 }
 if(!fast)$('live').textContent=fordDate(c)+'。'+c.line+'。'+c.words;
 shapeScroll();body.scrollTop=top;atlasReadScroll();
}
function shapeFord(w,h){
 const draw=$('atlasDraw'),art=draw.firstElementChild;if(!art)return;
 const small=h<304||w<423;
 art.classList.toggle('compact',small);
 art.classList.toggle('minute',h<206);
 art.style.setProperty('--ford-type',clamp(Math.min(w/19,h/11.6),17,46)+'px');
 art.style.setProperty('--ford-line',clamp(Math.min(w/32.7,h/18.4),12,23)+'px');
 art.style.setProperty('--ford-band',clamp(Math.min(w/24,h/15.8),14,24)+'px');
 art.style.setProperty('--ford-space',clamp(h/27,2,19)+'px');
 const short=innerWidth<=479||innerHeight<=470||innerWidth<=649||innerWidth<=920&&innerHeight>=innerWidth;
 const title=$('atlasMast').querySelector('h1');
 $('atlasMast').classList.toggle('fordLong',short&&title.textContent.length>7);
 if(art.dataset.frame==='land')fordMeasure(fordTile);
}
function fordGo(k,kb=false,sel=''){
 const dest=fordCuts.get(k);
 if(!dest||!isFord(current().y)||!current().studyMap)return;
 updateStudy(dest.y,k,kb,sel);
}
function fordButton(b,kb,e,c){
 const d=b.dataset;
 if(!kb&&performance.now()<fordQuiet&&b.closest('.fordPicture'))return;
 if(d.homeBoth)return readRootButton(b,kb,e,c);
 if(d.fordProof)atlasCite('quote',d.fordProof);
 else if('fordLand'in d||d.point&&b.getAttribute('aria-pressed')==='true')atlasCite('land');
 else if('fordRead'in d)reader.read(byKey((c.year<0?'C':'K')+Math.abs(c.year)));
 else if(d.compare)fordGo(d.compare,kb,'.fordParallel [aria-current="date"]');
 else if(d.inkStep)fordGo(d.inkStep,kb);
 else if(d.cross)fordGo(d.cross,kb,d.point?'.fordPlace[aria-pressed="true"]':'');
}
function fordArrow(dir,e,c){
 if(e.target.closest('.fordParallel')){
    const pair=$('atlasMast').querySelector('.fordParallel [aria-current="false"]');
    if(pair)fordGo(pair.dataset.compare,true,'.fordParallel [aria-current="date"]');
    return;
 }
 const keys=fordGroup(c.key).keys,n=keys.indexOf(c.key)+dir;
 fordGo(keys[clamp(n,0,keys.length-1)],true);
}

// While the finger is down only this illustration previews. Cached views,
// the underlying map and the year scale stay untouched until a real lift.
let fordStroke=null,fordQuiet=0;
function fordChoose(g,x){
 const {box,keys,start,relative}=g;
 const n=keys.length;
 return clamp(relative?start+(x-g.x)*n/box.width:(x-box.left)*n/box.width-.5,0,n-1);
}
function fordPreview(g){
 if(fordStroke!==g||current()!==g.s||!g.path.isConnected)return;
 g.path.style.setProperty('--at',g.at);
 const k=g.keys[Math.round(g.at)];
 if(k===g.key)return;
 g.key=k;
 fordPaint(fordCuts.get(k),g.s,{preview:true,keep:true});
 $('atlasSheet').scrollTop=0;shapeScroll();
}
function fordRelease(e,commit=false,restore=false){
 const g=fordStroke;
 if(!g||e&&e.pointerId!==g.id)return false;
 fordStroke=null;
 if(g.el.hasPointerCapture?.(g.id))try{g.el.releasePointerCapture(g.id)}catch{}
 if(!g.live)return false;
 fordQuiet=performance.now()+470;
 g.art.classList.remove('running');
 if(!g.path.isConnected||g.s!==current()||(!commit&&!restore))return true;
 const choice=commit?g.keys[Math.round(fordChoose(g,e.clientX))]:g.s.studyMap;
 if(choice!==g.s.studyMap)fordGo(choice);
 else{
   fordPaint(fordCuts.get(g.s.studyMap),g.s);
   shapeScroll();$('atlasSheet').scrollTop=g.top;atlasReadScroll();
 }
 return true;
}
function fordCancel(e){return fordRelease(e,false,true)}
function bindFord(el){
 window.addEventListener('pointerdown',()=>{fordCancel();fordQuiet=0},true);
 el.addEventListener('pointerdown',e=>{
   const strip=e.target.closest('.fordTrack'),zone=strip||e.target.closest('[data-ford-swipe]');
   if(!zone||e.button!==0||!e.isPrimary||el.dataset.type!=='ford'||reader.open()||scale.busy())return;
   const s=current(),keys=fordGroup(s.studyMap).keys;
   // Changing year is a deliberate tap or a typed date, never a preview.
   if(keys.some(k=>fordCuts.get(k).y!==s.y))return;
   const art=zone.closest('.fordPicture'),path=art.querySelector('.fordTrack');
   fordStroke={s,keys,id:e.pointerId,pressed:e.buttons&1,x:e.clientX,y:e.clientY,box:zone.getBoundingClientRect(),
     start:keys.indexOf(s.studyMap),el:zone,path,art,relative:!strip,top:$('atlasSheet').scrollTop,key:s.studyMap};
 });
 window.addEventListener('pointermove',e=>{
   const g=fordStroke;
   if(!g||e.pointerId!==g.id)return;
   if(current()!==g.s||reader.open()||releasedOutside(g,e,g.el)){fordCancel();return}
   const dx=Math.abs(e.clientX-g.x),dy=Math.abs(e.clientY-g.y);
   if(!g.live){
     if(dx<5&&dy<7)return;
     if(dy>dx*1.25){fordCancel();return}
     g.live=true;g.art.classList.add('running');
     try{g.el.setPointerCapture(g.id)}catch{}
   }
   g.at=fordChoose(g,e.clientX);
   // Drive the thread from delivered pointer positions even if an
   // embedded WebKit view is throttling its animation frames. Only a
   // change of slot goes on to paint a new illustration.
   fordPreview(g);
 },true);
 window.addEventListener('pointerup',e=>fordRelease(e,true),true);
 window.addEventListener('pointercancel',e=>fordCancel(e),true);
 window.addEventListener('blur',()=>fordCancel());
 window.addEventListener('resize',()=>fordCancel());
 document.addEventListener('visibilitychange',()=>{if(document.hidden)fordCancel()});
 document.addEventListener('keydown',e=>{
   if(!fordStroke)return;
   const moved=fordCancel();
   if(moved&&e.key==='Escape'){e.preventDefault();e.stopPropagation()}
 },true);
}
