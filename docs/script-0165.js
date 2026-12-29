'use strict';
// Ink vignettes decorate buttons. They are not architectural reconstructions.
function cityCut(){
 const pillars=[21,31,43,57,69,79],tiles=[];
 for(const z of [0,1]){
   const h=20+z*19;
   for(let i=-4;i<=4;i++){
     const x=i*(5+z*2.3),rise=Math.abs(i)/4;
     tiles.push(`M${50+x} ${h-9-rise*1.9} q${x*.16} 6 ${x*.45} ${9-rise*3.8}`);
   }
 }
 return `<svg class="cityCut" aria-hidden="true" viewBox="0 0 100 73">
  <g fill="currentColor" stroke="currentColor" stroke-linejoin="round" stroke-width="1.1">
   <path d="M27 18h46v16H27z M16 35h68v20H16z"/>
   <path d="M4 70l4-18h84l4 18H60q0-13-10-13T40 70z M5 49h90v4H5z"/>
   <path d="M44 70v-5a6 6 0 0 1 12 0v5Z"/>
   <path d="M39 7H23l3 3Q32 11 19 16L10 14Q20 24 50 22T90 14L81 16Q68 11 74 10l3-3H61L50 4Z
    M18 25l5 3q-3 6-15 6l-7-3q6 11 49 10t49-10l-7 3q-12 0-15-6l5-3Q51 31 18 25Z"/>
   <path d="M50 8V0m-1 2h12l-3 2 3 1H50" stroke-width="1.8"/>
   <path d="M8 53l1-7h5v6h72v-6h5l1 7"/>
  </g>
  <g fill="none" stroke="#f9e4b6" stroke-linejoin="round">
   <path d="M29 9q21 3 42 0 M20 17q30 6 60 0 M12 35q36 7 76 0 M27 29q23 4 46 0 M8 53h84M9 56h26m30 0h26M12 64h18m40 0h18" stroke-width="1.15"/>
   <path d="${tiles.join(' ')}" opacity=".84"/>
   <path d="M24 43h52 M34 22h32 M41 70q0-12 9-12t9 12 ${pillars.map((x,i)=>'M'+x+' 41v8 '+(i>0&&i<5?'M'+x+' 22v6 ':'')).join('')}"/>
  </g>
 </svg>`;
}
const tokenTowers=cityCut();
const grainCraft=`<svg class="grainCraft" viewBox="0 0 90 60" aria-hidden="true">
 <path d="M45 5v43M41 44H5l10 9 53 1 15-11-19 3z" stroke="#663b25" stroke-width="2" fill="#9b4027"/>
 <path d="M18 39q9-17 23-29l1 29zm30-35q23 20 20 34l-19 2z" fill="#f4dab1" stroke="#693d24" stroke-width="1.6"/>
 <path d="M49 16h9M49 24h14M49 31h18M26 28h16m-19 6h19" stroke="#a87242"/>
 <path d="M0 57h86M8 55l7-2h54" fill="none" stroke="#246962" stroke-width="1.7"/>
 </svg>`;
function sealCompass(){
 return `<svg class="copperNeedle" viewBox="0 0 40 68" aria-label="北在上方">
  <text x="20" y="13" text-anchor="middle" font-size="14" font-weight="800" fill="currentColor">北</text>
  <g fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="20" cy="39" r="11"/><circle cx="20" cy="39" r="14" stroke-dasharray="1 2"/>
   <path d="M1 39h38M20 17l4 22-4 23-4-23Z"/><path d="M20 17v45l4-23z" fill="currentColor"/>
   <path d="M7 28l26 22M33 28L7 50" opacity=".46"/></g>
 </svg>`;
}
const compassWords={
 court:['背黄河','成皋','面伊洛','崤渑'],
 siege:['北','东','南','西'],tribute:['贡','贡','贡','贡'],
 shield:['守','东制','守','守']
};
function borderDial(key){
 if(!compassWords[key])return '';
 const crest=key==='court',bar=key==='shield',warning=key==='siege';
 const motif=[0,90,180,270].map((theta,index)=>{
   const river=crest&&index%2===0;
   const block=crest||bar&&index!==1;
   const stroke=river?'#266e70':block?'#2f5648':warning?'#ae3a24':'#92611d';
   const accent=bar&&index===1,flip=accent?'transform="translate(0 -133) scale(1 -1)"':'';
   const sign=river?
    '<path d="M-27-64q7-6 14-1t14-1 14 0 13 0M-24-57q6-6 14-2T3-59t12 0 10 0" stroke-width="2"/>':
    block?'<path d="M-33-57l15-12 9 7L3-75l13 14 6-5 12 10M-20-59L2-74l-6 11 8-3 2 6 7 1M22-65l-3 7" stroke-width="2"/><path d="M-35-53q33-4 69 0" stroke-width="1"/>':
    warning||accent?`<g ${flip}><path d="M0-82v32m-7-11 7 12 7-12M-13-74h26m-21 5h16" stroke-width="2.3"/><path d="m-18-77 18 25 18-25" stroke-width=".9" opacity=".72"/></g>`:
    '<g stroke-width="1.35"><path d="M-16-67h32v9q-1 5-16 5t-16-5Z" fill="#dfb16495"/><path d="M-18-67Q0-72 18-67v3q-18-4-36 0Z" fill="#ffe2a4"/><path d="M-5-69v15M5-69v15M-14-60q14 7 28 0M-2-70q-14-9-4-9 5 0 6 9 1-9 6-9 9 0-4 9M0-69v-10"/></g>';
   return `<g transform="rotate(${theta})"><g stroke="${stroke}" fill="none" stroke-linejoin="round" stroke-linecap="round">
   <path d="M-29-42Q0-60 29-42" stroke-width="${block?'3.2':'1'}" ${block?'':'stroke-dasharray="3 5"'} opacity=".74"/>${sign}</g></g>`;
 }).join('');
 const tags=compassWords[key].map((s,i)=>`<b class="compassCaption d${i}">${s}</b>`).join('');
 const ticks=Array.from({length:96},(_,i)=>'M0 -101v'+(i%6===0?'6':i%3===0?'4':'2'));
 return `<div class="hillDial ${key}"><svg viewBox="-106 -106 212 212" aria-hidden="true">
  <circle r="103" fill="none" stroke="#97713d" stroke-width=".8"/><circle r="95" fill="none" stroke-width=".58" stroke="currentColor" opacity=".4"/>
  <g opacity=".72" fill="none" stroke="#775f39" stroke-width=".94">${ticks.map((d,i)=>`<path transform="rotate(${i*3.75})" d="${d}"/>`).join('')}</g>
  ${motif}<g fill="none" stroke="#6d5932" opacity=".7">${[45,135,225,315].map(a=>`<path transform="rotate(${a})" d="M0-93v49m-4-22 4-8 4 8-4 8z"/>`).join('')}</g>
 </svg>${tags}</div>`;
}
const boatLabel=back=>back?'平时 · 逆水向西':'有变 · 顺水向东';
const boatHint='点船换向，也可左右拨船或点东、西';
function crestFlow(back){
 // The water runs east in both diagrams. Only the cargo changes direction.
 return `<button id="votive" type="button" title="${boatHint}" data-city-mode="${back?'war':'peace'}" class="${back?'westbound':'eastbound'}" aria-label="${boatLabel(back)}，${boatHint}">
 <span>${boatLabel(back)}</span><div class="sailBand">
 <svg viewBox="0 0 256 40" aria-hidden="true" preserveAspectRatio="none">
 <path class="streambed" d="M3 22q26-6 61 0t64 0 64 0 61 0 M3 27q26-6 61 0t64 0 64 0 61 0"/>
 <path class="stream" d="M3 17q26-6 61 0t64 0 64 0 61 0"/>
 <path d="m217 17 5 3-5 3m7-6 5 3-5 3" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>
 <i class="xWest" aria-hidden="true">西</i><i class="xEast" aria-hidden="true">东</i>${grainCraft}</div></button>`;
}
function turnCargo(el,back){
 el.classList.toggle('westbound',back);el.classList.toggle('eastbound',!back);
 el.dataset.cityMode=back?'war':'peace';
 el.setAttribute('aria-label',boatLabel(back)+'，'+boatHint);
 el.querySelector('span').textContent=boatLabel(back);
 el.closest('#atlasDraw').querySelector('.pin0 .stampCity').dataset.cityMode=back?'war':'shield';
 el.closest('#atlasDraw').querySelector('.pin0 .stampCity').setAttribute('aria-label','长安，换个角度看这座城，'+cityLens.get(back?'war':'shield').from);
}
function plotCity(c){
 const k=c.key,b=c.side,
  index=b==='west'||b==='time'||k==='order'||k==='people'?0:1;
 const kind=b==='time'||b==='east'||b==='later';
 const attach=b==='time'?[[k==='palace'?'车驾迁入':'议定西都','群臣原议'],['palace','court']]:
 b==='later'?[k==='people'?['车驾入城','宫庙民居遭焚']:['董卓欲迁','百姓所居'],['order','calm']]:
 b==='east'?[['高祖曾选','光武定都'],['decree','new']]:
 b==='west'?[['张良选这里','再看洛阳'],['shield','court']]:[['看张良选的城','群臣看中这里'],['shield','court']];
 let art='';
 for(const [n,i]of [['长安',0],['洛阳',1]]){
    const here=i===index;
    const active=c.key==='people'?false:here;
    const steps=citySides[b],j=steps.findIndex(a=>a[0]===k);
    const action=here?b==='east'?'new':steps[(j+1)%steps.length][0]:attach[1][i];
    const details=here&&k==='new'||k==='people';
    const label=(k==='peace'||k==='war')?'':!here||kind?attach[0][i]:'';
    const ref=details?(k==='new'?'capital':i?'fire':'cart'):'';
    const date=b==='east'?(i?'公元25年':'前202年'):'';
    art+=`<div class="measureCity pin${i} ${active?'lit':''}">
      ${here?borderDial(k):''}
      <button class="stampCity" ${details?'aria-haspopup="dialog"':here&&compassWords[k]?'title="点城楼，换个角度看"':''} ${details?(k==='people'?'data-people="':'data-cut-ref="')+ref+'"':'data-city-mode="'+action+'"'}
       aria-label="${n}，${details?(label?label+'，':'')+'核原文':here?'换个角度看这座城，'+cityLens.get(action).from:'看'+cityLens.get(action).from}">
       ${date?'<em class="datePad">'+date+'</em>':''}${tokenTowers}<i></i><b>${n}</b>${label?'<small>'+label+(k==='people'?icon('book'):'')+'</small>':''}</button>
    </div>`;
 }
 if(k==='peace'||k==='war')art+=crestFlow(k==='peace');
 if(k==='people')art+=`<div class="freeNames" role="group" aria-label="另两句的主语，点开核对">
   <button data-people="residents" aria-haspopup="dialog"><span><b>百姓</b> 被迫西行</span>${icon('book')}</button>
   <button data-people="camp" aria-haspopup="dialog"><span><b>董卓</b> 留屯毕圭苑</span>${icon('book')}</button>
   <small>两段未写各家落脚处</small></div>`;
 return art;
}

function plotField(c){
 const last=c.y===-39,k=c.key,selected=k!=='all';
 // This stroke is the comparison on a document, not a land route.
 const years={
  henan:['从洛阳算起','近臣多','河南尹张伋'],
  ying:['东南五百里','田数未载','未列姓名'],
  hong:['西南四百五十里','田数未载','未列姓名'],
  nan:['南七百里','皇亲多','未列姓名']
 };
 let s=`<div class="parchmentFold" aria-hidden="true"></div>`;
 for(const id of acreageOrder){
   const group=PARISHES[id],text=years[id][last?2:selected?1:0];
   const mark=last?(id==='henan'?'点名':'未详'):group.avoid?'不可问':'可问';
   const dark=last?id==='henan':group.avoid;
   const seal=last?'':!selected?'':id==='henan'?'帝城':id==='nan'?'帝乡':'';
   s+=`<button data-slip-place="${id}" aria-pressed="${k===id}" class="fieldName ${id} ${dark?'verm':'jade'}" aria-label="${group.name}，${last?'今年九月，':''}${mark}，${text}">
    <span><strong>${group.name}</strong>${seal?`<i>${seal}</i>`:''}</span><em>${text}</em></button>`;
 }

 s+=`<button class="fieldCoin" data-rub-step="${last?'last':selected?'reset':'open'}" aria-label="${last?'查公元40年获罪的记载':selected?'再看四地原牍':'看皇子怎么解释'}">
   <span>${!last&&k==='all'?'皇子<br>解疑':last?'今年<br>九月':'再看<br>文书'}</span>
 </button>`;
 return s;
}
const atlasRiverInk=()=>VISTA.channels.map((v,i)=>`<path d="M${v.map(([x,y])=>((x-107)*240).toFixed(2)+','+((37.75-y)*240).toFixed(2)).join('L')}" vector-effect="non-scaling-stroke" stroke-width="${i?1.95:1.45}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`).join('');
function prepareRelief(){
 const node=$('atlasMount');
 if(node.firstChild)return;
 const img=$('rangeImg').cloneNode(false);img.removeAttribute('id');img.setAttribute('aria-hidden','true');
 // Reuse the two locally embedded terrain plates. The same bounds and
 // equirectangular correction are applied to the relief and its names.
 node.append(img);
 node.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 2640 1800" preserveAspectRatio="none" aria-hidden="true"><g>${atlasRiverInk()}</g></svg>`);
}
const atlasArtPosition=(node,x,y)=>{node.style.left=x+'px';node.style.top=y+'px'};
function shapeScroll(){
 const panel=$('handscroll'),scene=$('atlasScene'),draw=$('atlasDraw'),page=$('atlasPage');
 if(panel.hidden)return;
 const w=scene.clientWidth,h=scene.clientHeight;
 if(!w||!h)return;
 if(panel.dataset.type==='roots'||panel.dataset.type==='ford'){
    if(panel.dataset.type==='ford')shapeFord(w,h);else shapeHomeland(w,h);
    panel.classList.toggle('needMore',$('atlasSheet').scrollHeight>$('atlasSheet').clientHeight+3);
    atlasReadScroll();
    return;
 }
 const field=panel.dataset.type==='slip';
 const el=$('atlasMount');
 const {长安:a,洛阳:b}=VISTA.places[current().y>0?'xihan':'donghan'];
 const cos=Math.cos(34*Math.PI/180);
 const factor=field?Math.min(w/6.25,h*.19):w*.469/(b[0]-a[0]);
 const sx=factor,sy=sx/cos;
 const cx=field?w*.5:w*.492,cy=field?h*.226:h*.477;
 const mid=field?b:[(a[0]+b[0])*.5,(a[1]+b[1])*.5];
 const xy=([lng,lat])=>[cx+(lng-mid[0])*sx,cy+(mid[1]-lat)*sy];
 // Outer frame is for the paper margin only. The artwork never extends
 // the raster, or the geographical reference, beyond its available area.
 atlasArtPosition(el,...xy([107,37.75]));
 el.style.width=11*sx+'px';el.style.height=7.5*sy+'px';
 if(el.dataset.type!==panel.dataset.type){
   el.dataset.type=panel.dataset.type;
   const src=$(field?'shanchuan':'rangeImg').getAttribute('src');
   if(el.firstElementChild.getAttribute('src')!==src)el.firstElementChild.setAttribute('src',src);
 }
 const size=Math.min(w*.202,h*.354);
 scene.style.setProperty('--rose',size+'px');
 scene.style.setProperty('--inscription',Math.min(45,Math.max(18,Math.min(w*.059,h*.074)))+'px');
 scene.style.setProperty('--state-height',h+'px');
 scene.classList.toggle('flat',h<314||w<395);
 scene.classList.toggle('tiny',h<224||w<312);
 if(!field){
   for(const [p,i]of [[a,0],[b,1]])atlasArtPosition(draw.querySelector('.pin'+i),...xy(p));
 }else{
   const span=Math.min(w*.308,h*.483),height=Math.min(w*.64,h*.543);
   const points={henan:[0,0],hong:[-span,.455*height],ying:[span,.455*height],nan:[0,height]};
   for(const [k,[dx,dy]]of Object.entries(points)){
      const node=draw.querySelector('[data-slip-place="'+k+'"]');
      atlasArtPosition(node,cx+dx,cy+dy);
   }
   atlasArtPosition(draw.querySelector('.fieldCoin'),cx,cy+.464*height);
 }
 panel.classList.toggle('needMore',page.querySelector('#atlasSheet').scrollHeight>page.querySelector('#atlasSheet').clientHeight+3);
 atlasReadScroll();
}
