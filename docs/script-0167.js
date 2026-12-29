'use strict';
// Woodcut vignettes, not architectural reconstructions. No figure, house,
// booklet or tomb is a map point. Only the city ring uses a JS-S source.
const rootTown=LATER_MAP.places.find(t=>t.dynasty==='dongjin'&&t.ancient==='洛阳');
const homeWaters=ATLAS.layers.find(t=>t.sourceId==='NE'&&t.id==='ne-rivers').features;
const homeLatitude=Math.cos(36*Math.PI/180);
const bookStreams=homeWaters.filter(t=>['Huang','Han','Chang Jiang','Yangtze'].includes(t.properties.name));
if(!rootTown||rootTown.line!==679||bookStreams.length!==4)throw Error('地名或水系版本不符');
function homeSource(){
 const [x,y]=rootTown.coord;
 return `洛阳概位，东经 ${x}°，北纬 ${y}°。${outside(atlasURL.replace('/tree/','/blob/')+'/js/map_data.js#L'+rootTown.line,'东晋图名第 '+rootTown.line+' 行')}，© 2026 DeanChensj，GPL-3.0。`;
}
function brushPines(x,y,h,flip=1){
 const s=h/88;
 return `<g transform="translate(${x} ${y}) scale(${flip*s} ${s})">
  <path d="M-5 0Q4-23-5-38Q-8-43-1-56L-4-84L2-59Q-1-45 2-38L5-20L2-4L8-1ZM-1-32L14-46L25-49M-4-42L-22-56L-27-69M1-56L12-68" stroke="#333b30" stroke-width="2.1" fill="#554830"/>
  <g fill="#254e46" stroke="#1a433e" stroke-linejoin="round" stroke-width="1.2">
    <path d="M-25-72q5-8 12-8q2-13 14-12l14 9l-3 2l11 7l-9-1l3 5l-18-4l-11 7l1-4Z"/>
    <path d="M-42-60l12-4q5-9 16-4l9 1l5 8l-8-1l2 3l-12-2l-6 3l-4-2l-12 1Z"/>
    <path d="M-7-49q7-9 13-9l12-3l6 4l5-2l12 10l-11-1l-1 3l-10-4l-3 4l-8-3l-6 4Z"/>
    <path d="M-42-31l8-7l8-1l5-6l12 3l6 6l-11 1l3 4l-11-2l-9 4l-1-4Z"/>
  </g>
  <g stroke="#8ba07e" stroke-width="1.6" opacity=".84" fill="none"><path d="M-14-79L-3-84L9-82M-27-63l10-2l9 2M8-55l10-2l9 3M-31-36l11-4l8 2"/></g>
 </g>`;
}
function hillsideArt(blue){
 const lines=Array.from({length:9},(_,i)=>{
   const x=8+i*46,y=138+(i%4)*3;
   return `<path d="M${x} ${y} q14 -1 38 1 M${x+15} ${y+5}h21"/>`;
 }).join('');
 return `<g fill="none" stroke-linecap="round" opacity=".58" stroke="${blue?'#257473':'#6d6744'}">${lines}</g>`;
}
function palaceRoof(x,y,k){
 const teeth=Array.from({length:10},(_,j)=>`M${-41+9*j} -7 L${-31+7*j} -19`).join('');
 return `<g transform="translate(${x} ${y}) scale(${k})">
 <path fill="#b67f4d" stroke="#573e26" d="M-42 16V-7H42V16Z"/><path fill="#243c3d" d="M-36 2h70v14h-70z"/>
 <path d="M-42-1H42 M-41 13H41M-40-4V18 M-20-4V18 M0-4V18 M20-4V18 M40-4V18" stroke="#dcaf6f" stroke-width="3.2"/>
 <path d="M-61-11Q-43-7-28-20L-33-26L-22-22H22L33-26L28-20Q44-7 61-11L49-4L25-1H-25L-49-4Z" fill="#244647" stroke="#183436" stroke-width="2.1" stroke-linejoin="round"/>
 <path d="${teeth}" fill="none" stroke="#92a187" stroke-width="1.4"/>
 <path d="M-32-25L-21-22H22L32-25M-56-9Q0 0 56-9" fill="none" stroke="#cdb77b" stroke-width="1.8"/>
 </g>`;
}
function rootCastle(){
 const merlons=Array.from({length:27},(_,i)=>`M${55+i*12} 92v-7h7v7`).join('');
 const stones=Array.from({length:12},(_,i)=>`M${74+24*i} 106h12m-7 8h23M${69+24*i} 121h13`).join('');
 const banners=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0v-48" stroke="#383529" stroke-width="2.5"/>
  <path d="M0-46q17-8 36 0l-6 4l6 8q-20-6-36 3Z" fill="#a2371e" stroke="#8d3019"/><path d="M4-43q7-3 19-1" stroke="#f9b875" stroke-width="1.6"/></g>`;
 return `<svg viewBox="0 0 426 156" class="woodblock rampart" aria-hidden="true" focusable="false">
  <path d="M18 134L61 113L113 101L219 84L355 106L395 130L419 135L372 144H52Z" fill="#829175" opacity=".65"/>
  ${hillsideArt(true)}
  <g opacity=".97">${brushPines(70,127,72)}${brushPines(47,134,50,-1)}${brushPines(365,129,86,-1)}${brushPines(393,139,52)}</g>
  ${palaceRoof(117,80,.67)}${palaceRoof(303,83,.68)}
  ${banners(134,86,.95)}${banners(285,84,1.1)}
  <path d="M48 133L56 91H372L379 133Z" fill="#938359" stroke="#454638" stroke-width="2"/>
  <path d="M58 96H368L372 128H52Z" fill="#b3ab7e"/>
  <path d="${stones}" stroke="#827651" stroke-width="2" fill="none"/><path d="M58 101H369M53 130H376" stroke="#554b30" stroke-width="2"/>
  <path d="${merlons}" stroke-width="1.6" fill="#6e7355" stroke="#454937"/>
  ${palaceRoof(212,47,.83)}${palaceRoof(212,75,1.2)}
  <path d="M146 134L156 90H268L279 134Z" fill="#cab079" stroke="#493d27" stroke-width="2"/>
  <path d="M184 134V115a28 22 0 0 1 56 0V134" fill="#583823" stroke="#eed397" stroke-width="3"/>
  <path d="M191 134V116a21 17 0 0 1 42 0V134" fill="#203534"/>
  <path d="M162 93h99M163 131h16m66 0h18M161 110h11m78 0h10M156 118h10m76 0h27" stroke="#8e6b3a" stroke-width="2" fill="none"/>
  <path d="M44 135H382M70 138H183M257 138H363" fill="none" stroke="#344a37" stroke-width="3"/>
 </svg>`;
}
function cottage(x,y,k){
 const roof=Array.from({length:10},(_,i)=>`M${-54+7*i} ${-39-i*.6}l-18 19`).join('');
 return `<g transform="translate(${x} ${y}) scale(${k})" stroke-width="1.9" stroke-linejoin="round">
   <path d="M-69-21l60-8l33-16l31 20V1l-58 7l-66-3Z" fill="#f2dfae" stroke="#534a30"/>
   <path d="M-3-25V7L-69 3V-21Z" fill="#d1b77c"/>
   <path d="M-82-21L-56-42L25-49L65-26L52-22L23-40L5-22L-5-19Z" fill="#30504b" stroke="#182f2f"/>
   <path d="${roof}" stroke="#849082" stroke-width="1"/>
   <path d="M-77-23L-4-21L24-46L61-26" fill="none" stroke="#c5bd87"/>
   <path d="M-3 6L-3-19L23-41L54-24V0M-67-19V3L-3 7L54 1M-35-20V4M-19-19V5" stroke="#55482f" fill="none"/>
   <path d="M13 5V-21H34V3ZM-52-13H-42V-4H-52ZM-32-14H-23V-6H-32Z" fill="#3d4334"/>
   <path d="M23 4V-19M-10 9L47 3" stroke="#d7a268"/>
 </g>`;
}
function wayfarer(x,y,k,cape=false){
 return `<g transform="translate(${x} ${y}) scale(${k})">
   <path d="M-3-8L-3 0h-4M2-8L7 0h-3" stroke="#313b28" stroke-width="3" fill="none"/>
   <path d="M-5-25L2-28L6-18L11-7L-8-4L-2-17Z" fill="${cape?'#b3562f':'#495f51'}" stroke="#3e412e" stroke-width="1.8"/>
   <path d="M-5-26L-8-11L-16-10M-8-17L3-13" fill="none" stroke="#70412a" stroke-width="2"/>
   <path d="M-6-36q8-4 8 3l-1 6l-5 2l-3-3Z" fill="#dab577" stroke="#4a4235" stroke-width="2"/>
   <path d="M-11-33L-4-40L8-35Z" fill="#263b31"/>
 </g>`;
}
function countryHome(kind='home'){
 const fields=kind!=='road';
 const graves=kind==='home'?`<path d="M320 109q12-21 25 0M345 111q13-22 25 0M368 112q11-17 21 0" fill="#8e9559" stroke="#555e43" stroke-width="2"/>
 <path d="M325 110v-9M350 112v-10M372 113v-8" stroke="#675b38" stroke-width="4"/>`:'';
 return `<svg class="woodblock farm" viewBox="0 0 426 156" aria-hidden="true" focusable="false">
   <path d="M18 126Q106 87 167 101T289 97Q357 88 408 122L385 138L51 141Z" fill="#819967" opacity=".58"/>
   <path d="M50 126Q144 85 218 120L143 140L65 137Z" fill="#cbb775" opacity=".94"/>
   ${fields?`<g fill="none" stroke="#785d2f" stroke-width="1.6">
    <path d="M47 131l120-22l48 15l-100 16M62 132l76 11m-50-18l69 13m-44-18l67 13m-37-19l54 15M35 137l143-22M69 142l132-20"/>
   </g>`:''}
   ${brushPines(122,109,98)}${brushPines(86,114,64,-1)}${brushPines(309,105,71,-1)}
   ${fields?cottage(224,107,1.22)+cottage(151,111,.74)+graves+wayfarer(260,124,.96,true)+wayfarer(281,130,.72):cottage(147,107,.83)+brushPines(354,114,82)+wayfarer(247,120,1.24,true)+wayfarer(279,125,.98)+wayfarer(308,120,.75,true)+`<g fill="#c49153" stroke="#533d2a" stroke-width="2.5"><path d="M150 102L197 96L195 113L157 117Z"/><circle cx="178" cy="121" r="11" fill="#e0c481"/><path d="M157 118L239 108M168 121h20m-10 10v-20M157 101Q165 83 175 97Q183 85 196 96" fill="none"/></g>`}
   <path d="M27 136L58 135M66 140l66 3M205 139l162-8l30 1M65 112L96 110M208 113l49-5" stroke="#586145" stroke-linecap="round" stroke-width="2.7" fill="none"/>
   ${hillsideArt(false)}
 </svg>`;
}

// Reuse one projected relief node. The image stays out of HTML parsing
// when reading different households or coming back to the same valley.
let riverPlate;
function riverGround(){
 if(riverPlate)return riverPlate;
 const [lon,lat]=rootTown.coord;
 const path=t=>t.geometry.coordinates.map(p=>'M'+p.map(([x,y])=>((x-lon)*homeLatitude*100).toFixed(2)+' '+((lat-y)*100).toFixed(2)).join('L')).join('');
 const paper=document.createElement('template');
 paper.innerHTML=`<div id="hearthLand" aria-hidden="true"><svg viewBox="-1800 -1800 3600 3600" focusable="false">
  <image preserveAspectRatio="none" x="${(92-lon)*100*homeLatitude}" y="${(lat-50)*100}" width="${4400*homeLatitude}" height="3100"/>
  <g fill="none" stroke-linejoin="round" stroke-linecap="round">
   ${bookStreams.map(t=>`<path data-river-name="${esc(t.properties.name)}" d="${path(t)}" vector-effect="non-scaling-stroke"/>`).join('')}
  </g></svg></div>`;
 riverPlate=paper.content.firstElementChild;
 riverPlate.querySelector('image').setAttribute('href',$('relief').getAttribute('href'));
 return riverPlate;
}
function homeTag(n,t,desc){
 return `<span class="homemark"><b>${n}</b><span>${t}</span><small>${desc}</small></span>`;
}
function riversAndTowns(c){
 const initial=c.year===356;
 const north=initial?'guard':'north',south=initial?'south':'home';
 return `<div class="townsInk" data-bank-year="${c.year}">
  <div class="rootChannel"></div>
  <span class="streamword riverHuang" aria-hidden="true">黄河</span>
  <span class="streamword riverYang" aria-hidden="true">长江</span>
  <span class="streamword riverHan" aria-hidden="true">汉水</span>
  <button type="button" class="rootArt gateInk" data-village="${north}" aria-pressed="${c.key===north}">
   <span class="raisedCity">${rootCastle()}<i id="gateDot" aria-hidden="true"></i></span>
   ${homeTag('洛阳',initial?'留两千人守城':'桓温请迁都',initial?'人留下，护皇陵':'想让南渡的人北迁')}
  </button>
  <button type="button" class="rootArt fieldsInk" data-village="${south}" aria-pressed="${c.key===south}">
   <span class="villagePlate">${countryHome(initial?'road':'home')}</span>
   ${homeTag(initial?'江汉之间':'江南',initial?'三千多户南迁':'孙绰请暂缓',initial?'迁的是投降的百姓':'田宅和祖坟都在这里')}
  </button>
  ${initial?'':`<button type="button" class="hingeInk" data-village="outcome" aria-pressed="false"><span class="sealGlyph">后文</span><strong>后来搬了吗</strong></button>`}
 </div>`;
}
// The request for a move is not itself a move. A second pass keeps the
// two places still, replacing the captions with independently linked verbs.
function turnPetition(art,c){
 const result=c.key==='outcome';
 const button=art.querySelector('.hingeInk');
 button.dataset.village=result?'north':'outcome';
 button.setAttribute('aria-pressed',String(result));
 button.querySelector('.sealGlyph').textContent=result?'议论':'后文';
 button.querySelector('strong').textContent=result?'再听两人说':'后来搬了吗';
 art.querySelector('.townsInk').classList.toggle('hasResult',result);
 for(const [sel,id,proof,place,title,line,done,half] of [
   ['.gateInk','north','rescue','洛阳','桓温请迁都','想让南渡的人北迁','已派水军增援','舟師三千人'],
   ['.fieldsInk','home','no','江南','孙绰请暂缓','田宅和祖坟都在这里','迁都没有办成','事果不行']
 ]){
    const b=art.querySelector(sel),tag=b.querySelector('.homemark');
    if(result){
       delete b.dataset.village;b.removeAttribute('aria-pressed');
       b.dataset.proofHome=proof;b.setAttribute('aria-haspopup','dialog');
       tag.innerHTML=`<b>${place}</b><span>${done}</span><small lang="zh-Hant">${half} ${icon('book')}</small>`;
    }else{
       delete b.dataset.proofHome;b.removeAttribute('aria-haspopup');b.dataset.village=id;
       b.setAttribute('aria-pressed',String(c.key===id));
       tag.innerHTML=`<b>${place}</b><span>${title}</span><small>${line}</small>`;
    }
 }
}
function riverMeasure(w,h){
 const land=$('hearthLand'),scene=$('atlasScene');
 const span=Math.min(w/10.8,h/13.1,Math.max(h/15,(h-47)/12.03)),x=w*.323,y=h*.218;
 const storePos=(el,px,py)=>{el.style.left=px+'px';el.style.top=py+'px'};
 // Anchor the relief and all three waterway labels to the same projection as
 // the main atlas. Relative typography can vary without moving the city ring.
 storePos(land,x,y);
 land.style.width=land.style.height=36*span+'px';
 storePos(scene.querySelector('#atlasDraw .gateInk'),x,y);
 const [lon,lat]=rootTown.coord;
 // Type is allowed to get out of the way. Do not move a waterway,
 // or a city ring, to accommodate a name. Use the original vertices.
 const frame=scene.getBoundingClientRect();
 const near=Array.from(scene.querySelectorAll('.rootArt,.copperNeedle,#plateGround,.hingeInk'),node=>{
    const r=node.getBoundingClientRect();
    return [r.left-frame.left,r.top-frame.top,r.right-frame.left,r.bottom-frame.top];
 });
 const slots=[['Yang','Chang Jiang',110.32],['Han','Han',110.55],['Huang','Huang',116.53]];
 const candidates=slots.map(([sel,name,nearest])=>{
    const node=scene.querySelector('.river'+sel);
    node.hidden=false;
    return {node,nearest,line:bookStreams.find(t=>t.properties.name===name).geometry.coordinates};
 });
 const labels=candidates.map(v=>({...v,rect:v.node.getBoundingClientRect()}));
 for(const {node,line,nearest,rect} of labels){
    const left=rect.width/2+3,top=rect.height/2+2;
    let best=null;
    if(rect.width>0)for(const path of line)for(const [lng,lt] of path){
       const px=x+(lng-lon)*homeLatitude*span,py=y+(lat-lt)*span;
       // The visible plate spans 36 degrees with a feathered ellipse
       // centered at 55%, 56%. Do not caption its vanishing fringe, a
       // vertex behind the woodcut, or a bend under the page furniture.
       const u=((lng-lon)*homeLatitude/36-.05)/.22,v=((lat-lt)/36-.06)/.21;
       if(u*u+v*v>.74*.74||py<h*.06||py>h*.565||
          near.some(([l,t,r,b])=>px>=l-2&&px<=r+2&&py>=t-2&&py<=b+2))continue;
       for(const off of [-1,1]){
          const ax=px,ay=py+off*(top+2);
          if(ax-left<5||ax+left>w-6||ay-top<6||ay+top>h*.652)continue;
          if(near.some(([l,t,r,b])=>ax+left+3>=l&&ax-left-3<=r&&ay+top+3>=t&&ay-top-3<=b))continue;
          const loss=Math.abs(lng-nearest)+Math.abs(off+1)*.21;
          if(!best||best.loss>loss)best={ax,ay,loss};
       }
    }
    node.hidden=!best;
    if(best){
       const {ax,ay}=best;
       storePos(node,ax,ay);near.push([ax-left,ay-top,ax+left,ay+top]);
    }
 }
}
function registerArt(c){
 const before=c.key==='separate';
 return `<div class="hearthBook" data-fold="${before?'separate':'place'}">
  <div class="roofsLine" aria-hidden="true">${countryHome('village')}</div>
  <div class="roofCaption"><b>住在江南</b><small>同在一地</small></div>
  <div class="hearthNames"><span>本地人家</span><span>南渡人家</span></div>
  <div class="registerLeaves">
    <div class="recordPaper firstLeaf"><span>本地郡县</span></div>
    <div class="recordPaper extraLeaf" aria-hidden="${!before}"><span>另设郡县</span></div>
    <i class="paperBand"></i>
  </div>
  <p class="hearthStatus" aria-live="polite">${before?'有的住在一起，却分开登记':'按住处登记，仍住在原地'}</p>
  <div class="rootSwitch" data-home-pull="register" role="group" aria-label="两种登记办法">
   <button type="button" data-village="separate" aria-pressed="${before}">原来分开管</button>
   <button type="button" data-village="place" aria-pressed="${!before}">照新令登记</button>
  </div>
 </div>`;
}
function roleCloak(){
 return `<svg viewBox="0 0 88 136" aria-hidden="true">
   <g stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.6">
    <path d="M28 107l-2 20l-9 3h19l4-20M50 109l1 21h19l-10-4l-1-18" fill="currentColor"/>
    <path d="M35 24Q33 36 27 39L41 56L55 37L51 24Z" fill="#d2a764"/>
    <path d="M30 14Q24 34 42 36Q55 36 56 16Z" fill="#ddb880"/>
    <path d="M27 20Q20 7 36 6Q44-3 50 6Q63 8 58 25L51 16L38 13Z" fill="currentColor"/>
    <path d="M31 37L42 44L52 35L66 42Q71 52 81 78L67 85L59 65L61 89L70 113L17 116L23 81L23 64L16 89L4 82L19 42Z" fill="currentColor"/>
    <path d="M28 38L42 50L55 37L29 68M21 72L61 69M19 109L66 107M50 82L55 106M35 80L30 104" stroke="#f1d290" fill="none"/>
   </g></svg>`;
}
function twoPetitions(){
 // Two drawings are already in the woodcut. One speaker points to a
 // livelihood and the other to a grave. The only relationship is editorial.
 const saying=(pick,who,plain,reason)=>{
   const v=HOMETEXT.pieces[pick];
   const line=v.quote.split('，').at(-1).replace(/。$/,'');
   return `<button type="button" class="farmSaying" data-proof-home="${pick}" aria-haspopup="dialog">
      <span class="farmBy">${v.year}年 · ${who} ${icon('book')}</span>
      <b lang="zh-Hant">${esc(line)}</b>
      <span class="farmRead">${plain}</span><strong>${reason}</strong>
    </button>`;
 };
 return `<div class="rootsFamily">
   <div class="sameRoof">${countryHome('home')}</div>
   ${saying('jobs','范甯','生计安稳了','按住处登记')}
   ${saying('kin','孙绰','坟墓已成行','搬家缓一缓')}
 </div>`;
}
function ageArt(c){
 if(c.key==='family')return twoPetitions();
 const entry=(method,v,which)=>`<button type="button" data-proof-home="${which}" aria-haspopup="dialog" class="oneRole" data-duty="${v}">
  <span class="roleIntro">${method} ${icon('book')}</span>
  <span class="personInk">${roleCloak()}</span><b>${v}</b></button>`;
 return `<div class="agePage">
   <div class="ageHead"><span>同样是</span><b>${c.age}岁</b></div>
   <div class="duoAges">${entry('范甯所说的旧例',c.now,'now')}${entry('范甯的提议',c.plan,'ask')}</div>
   <div class="ageBar" data-home-pull="ages" role="group" aria-label="切换年龄，可左右滑动">
   ${['thirteen','sixteen','twenty'].map(id=>`<button type="button" data-village="${id}" aria-pressed="${c.key===id}"><i></i><b>${homeCuts.get(id).age}岁</b></button>`).join('')}
   </div>
 </div>`;
}
function exemptionArt(c){
 const withOrigin=c.key!=='resident',withHome=c.key!=='origin',both=withOrigin&&withHome;
 if(c.key==='petition')return `<button type="button" class="oldPaper" data-village="both">
   <span>刘裕上表</span><b lang="zh-Hant">請申前制</b>
   <strong>364年旧令　·　413年再提</strong><small>再看这次执行的范围</small></button>`;
 const block=(part,n,line,included)=>`<button type="button" data-clause="${part}" aria-label="${n}，${included?line+(both?'，暂时遮住':'，换遮这一处'):'补上这一处'}" aria-pressed="${included}">
   <small>${n}</small><span lang="zh-Hant">${included?line:'　'}</span><b>${included?(both?'暂时遮住':'换遮此处'):'补上'}</b>
   </button>`;
 return `<div class="jlnBook">
 <div class="jlnTitle">${both?'这句话有两个条件':'只知道一件事'}</div>
 <div class="stripWords">${block('origin','从哪儿来','徐、兖、青三州',withOrigin)}${block('resident','住在哪儿','居晉陵者',withHome)}</div>
 <div class="jlnDecision" data-out="${both}"><span>${both?'不在此次规定之内':'还不能判断'}</span><b>${both?'例外':'待定'}</b></div>
 <div class="jlnHelp">${both?'轻点一处，试着少读半句':withOrigin?'还缺住处':'还缺来处'}</div>
 </div>`;
}
function shapeHomeland(w,h){
 const scene=$('atlasScene'),art=$('atlasDraw');
 scene.style.setProperty('--scene-h',h+'px');
 scene.style.setProperty('--scene-w',w+'px');
 scene.style.setProperty('--home-type',Math.max(12,Math.min(27,w*.043,h*.052))+'px');
 scene.classList.toggle('flat',h<330||w<401);
 scene.classList.toggle('tightBank',h<174);
 scene.classList.toggle('tiny',h<218||w<319);
 if(art.querySelector('#hearthLand'))riverMeasure(w,h);
}
