'use strict';
// A word placed by bearing is not a point coordinate. Nothing in this object
// has a longitude, a polygon, or a modern equivalent for a li.
const PARISHES=Object.freeze({
 henan:{name:'河南',seat:'雒阳',where:'雒阳 · 里数起点',short:'雒阳起算',avoid:true,
  entry:'河南尹',basis:'luo',seatKey:'office',person:'定都　洛阳',note:'洛阳在河南。古书也写成雒阳。记其他三地有多远、在哪边，都从这里算起。'},
 hong:{name:'弘农',seat:'弘农',where:'西南 · 四百五十里',short:'西南 450 里',avoid:false,
  entry:'弘农郡',basis:'west',seatKey:'gate',note:'雒阳西南四百五十里。弘农郡下第一个县也叫弘农，书中说那里是故秦函谷关。'},
 ying:{name:'颍川',seat:'阳翟',where:'东南 · 五百里',short:'东南 500 里',avoid:false,
  entry:'颍川郡',basis:'east',seatKey:'yang',note:'雒阳东南五百里。郡里的长官在阳翟办公，所以郡下第一个县名就是阳翟。'},
 nan:{name:'南阳',seat:'宛',where:'南 · 七百里',short:'南 700 里',avoid:true,
  entry:'南阳郡',basis:'south',seatKey:'wan',person:'籍贯　蔡阳',note:'雒阳以南七百里。郡里的长官在宛办公。皇帝家乡蔡阳也在这个郡。'}
});
const idsOfPlaces=Object.keys(PARISHES);
const isLocal=s=>!!(s?.county&&(s.y===-38||s.y===-39)&&!s.open&&!s.roll&&!s.strand&&!s.pin);
function countyState(s={},y=-38,spot='',life=false,reply=false){
 const inherit=isLocal(s)||s.y===y&&!s.open&&!s.strand&&!s.roll&&!s.pin;
 return {...blank(y),...(inherit?cameraOf(s):{}),ready:true,county:true,spot,life:!!life&&y===-38,reply:!!reply&&y===-38,
   ...(s.loupe?{loupe:s.loupe}:{}),lensCam:s.lensCam?{...s.lensCam}:{zoom:1,x:0,y:0}};
}
function entryForField(h){
 if(!h||h==='#')return countyState();
 const m=/^#ad(39|40)\/fields(?:\/(henan|hong|ying|nan))?(\/(?:life|reply))?$/.exec(h);
 if(!m||m[1]==='40'&&m[3])return;
 return countyState({},1-Number(m[1]),m[2]||'',m[3]==='/life',m[3]==='/reply');
}
function addressOfField(s){return '#'+addressYear(s.y)+'/fields'+(s.spot?'/'+s.spot:'')+(s.reply?'/reply':s.life?'/life':'')}
function intoField(y=-38,spot='',life=false,kb=false){
 const s=current(),pair=s.foldedDistrict;
 reader.close();
 // The inset and its label are a step in scale. Re-entering this year
 // restores the very copy the reader just left, including its viewport.
 if(!spot&&!life&&pair?.y===y&&s.y===y&&!s.open&&!s.county&&!s.roll&&!s.pin){
   showNext(countyState({...s,lensCam:pair.lensCam},y,pair.spot,pair.life,pair.reply));
 }else showNext(countyState(s,y,spot,life));
 if(kb)focusOnAtlas();
}
function focusOnAtlas(){
 ($('four').querySelector('button[aria-pressed=true]:not([inert])')||$('four').querySelector('button:not([inert])')||$('dFit')).focus({preventScroll:true});
}
function turnFieldYear(dir){
 const s=current();if(s.y===-38&&dir>0||s.y===-39&&dir<0)showNext(countyState(s,s.y-dir,s.spot));
 else {const p=nextTurn(s,s.y)[dir<0?'older':'later'];if(p)look(p.year)}
}
function leaveField(kb=false){
 const s=current();
 const foldedDistrict={y:s.y,lensCam:{...s.lensCam},spot:s.spot,life:s.life,reply:s.reply};
 showNext({...blank(s.y),...cameraOf(s),ready:true,foldedDistrict,loupe:null});
 if(kb)($('bookmarks').querySelector('button')||$('slide')).focus({preventScroll:true});
}

function fieldCaption(s){
 const p=PARISHES[s.spot],late=s.y===-39;
 const label=late?'建武十六年':'建武十五年';
 let body='',fine='';
 const leaf=(k,content,cls='')=>`<button type="button" class="${cls} dUnderline" data-witness="${k}">${content}</button>`;
 const line=(name,text)=>`<button type="button" class="sealLine" data-place="${name}" aria-label="${text} 在图上读${PARISHES[name].name}">${text}</button>`;
 if(late){
   body=`<p class="smallEvent">去年说河南“不可问”。<br>今年，河南的长官却被查了。</p>
    <button data-witness="prison" class="dWords dDeath">河南尹　<em>张伋</em></button>`;
   fine=`<p class="dBy">他和十多位郡守因查田不实，入狱而死。</p>`;
 }else if(s.reply){
   body=`<p class="smallEvent"><span class="wideNote">十二岁的皇子猜出了缘故。<br>找别处作比较，得先挑对地方。</span><span class="shortNote">十二岁的皇子说了缘故。</span></p>
    <button data-witness="whom compare" class="dWords dRevealed"><span class="wideNote">河南帝城，多近臣。<br>南陽帝鄉，多近親。<br></span>田宅踰制，不可為凖。</button>`;
   fine=`<p class="dWhy"><span class="wideNote">河南有皇帝身边的大臣，南阳有皇亲。他们的田宅多过了头。别的郡怎么能照这两地来比？</span><span class="shortNote">皇亲、近臣占地太多。拿来比就不准了。</span></p>`;
 }else if(s.life){
   body=`<p class="smallEvent dBeginning">看看两处“不可问”的地方。<br>一处是皇帝的家乡，一处有首都。</p>
    <div class="dWords dPair">${line('nan','南陽蔡陽人。')}${line('henan','入洛陽……遂定都焉。')}</div>`;
   fine=`<p class="dBy">${leaf('capital land','帝纪开篇与建武元年　核原文')}</p>`;
 }else{
   body=`<p class="smallEvent dBeginning">光武帝要查各地有多少田。<br>陈留郡的官吏想找别处比一比。</p>
    <div class="dWords paperSlip">${line('ying','颍川')}、${line('hong','弘农')}<button data-witness="mansions" class="inkYes" aria-label="可问，核原文">可问。</button><br>${line('henan','河南')}、${line('nan','南阳')}<button data-witness="mansions" class="inkNo" aria-label="不可问，核原文">不可问。</button></div>`;
   fine=`<p class="dBy">${leaf('mansions','两处能打听，两处却要避开')}</p>`;
 }
 if(p){
   let where=p.note;
   if(late)where=s.spot==='henan'?'去年不拿河南来比。次年，河南尹张伋因查田不实入狱而死。':'郡守十余人，未一一记名。单凭这条，无法知道'+p.name+'的官员是否在内。';
   else if(s.reply)where={
    henan:'皇子说，首都洛阳有许多皇帝身边的大臣。他们的田宅超限，拿来比，准头就偏了。',
    nan:'这里是皇帝的家乡。皇子说，皇亲多，田宅超过了限度，用南阳作比较就不准。',
    hong:'官吏说弘农的田数可以打听。皇子没说弘农报的数有多准。',
    ying:'文书说颍川“可问”。这段没有附上当地的田数或核查记录。'
   }[s.spot];
   else if(s.life)where={
    henan:'建武元年，光武帝入洛阳，定都于此。帝纪写“洛”，志书写“雒”。',
    nan:'帝纪开篇说刘秀是南阳蔡阳人。蔡阳是籍贯，宛是郡治。',
    hong:'弘农在洛阳西南。讲皇帝家乡和定都的两段，都没提到弘农。',
    ying:'颍川在洛阳东南。讲皇帝家乡和定都的两段，都没提到颍川。'
   }[s.spot];
   const cite=late?'prison':s.reply?'mansions boy whom':s.life?({henan:'capital office',nan:'land cai wan convention',hong:'west capital land',ying:'east capital land'})[s.spot]:p.basis+' '+p.seatKey+(s.spot==='nan'?' cai':'')+' convention';
   const brief=late?'本纪 · 秋九月':s.reply?'《通鉴》问答':s.life?'本纪与郡国志':'郡国志 · '+p.entry;
   body=`<h2 class="dSpot">${p.name}<small>${late?'去年的文书':s.reply?'皇子的解释':s.life?'本纪':'郡治　'+p.seat}</small><button id="dFold" aria-label="收起地名，回看四地" title="收起地名">${icon('x')}</button></h2>
    <p class="smallEvent dDetail">${where}</p>`;
   fine=`<p class="dBy">${leaf(cite,brief+'　核原文')}</p>`;
 }
 const next=late?'去年的河南怎么了':s.reply?'读查田始末':'听皇子怎么说';
 const more=late||s.reply?'<button class="dFurther" data-hear="about"><i>沿年读</i>实情从哪来</button>':'<button class="dFurther" data-tract="pavilion">读查田始末</button>';
 return `<div class="dWhen"><span>东汉</span><b>${label}</b></div>
  <div class="dMain">${body}${fine}</div>
  <div class="dTrace"><button id="readSlip" ${late||s.reply?`data-tract="${late?'autumn':'pavilion'}" aria-haspopup="dialog"`:'aria-controls="four districtText"'}>${icon('book')}${next}</button>${more}</div>`;
}
function makeLocalMap(){
 const board=$('districts'),wrap=$('districtPan'),labels=$('four'),map=$('districtTerrain'),note=$('districtText'),locator=$('littleHan');
 const center=RIVER.places.find(p=>p.dynasty==='donghan'&&p.ancient==='洛阳').coord;
 const factor=Math.cos(34*Math.PI/180),basis=[(center[0]-107)*factor,37.75-center[1]];
 const size=[11*factor,7.5],north=$('districtNorth');
 north.innerHTML=$('north').innerHTML;
 const controls={},fingers=new Map();
 let ctx=null,box=null,previousStamp='',drag=null,frame=0,glide=0,rejectClick=false;
 let extent=null;
 function build(){
   const parts=plate(-38).features;
   let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
   const toPos=([x,y])=>[x*factor,-y];
   const patch=ring=>ring.map(line=>'M'+line.map(point=>{
     const [x,y]=toPos(point);
     left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);
     return x.toFixed(4)+' '+y.toFixed(4);
   }).join('L')+'Z').join('');
   const borders=parts.map(({geometry:g})=>g.type==='Polygon'?patch(g.coordinates):g.coordinates.map(patch).join('')).join('');
   const f=Math.min(142/(right-left),88/(bottom-top));
   const x0=74-(right+left)*f/2,y0=47-(top+bottom)*f/2;
   locator.innerHTML=`<g transform="translate(${x0} ${y0}) scale(${f})"><path d="${borders}" fill-rule="evenodd" fill="currentColor"/><rect vector-effect="non-scaling-stroke" rx=".08" stroke-width="1.35" fill="#fff5d8bd" stroke="#a83922"/></g>`;
   extent=locator.querySelector('rect');
   for(const [key,p] of Object.entries(PARISHES)){
     const b=document.createElement('button');b.type='button';
     b.dataset.place=key;b.className='parish '+(p.avoid?'closedSeal':'openSeal');
     b.innerHTML=`<span class="dName"><strong>${p.name}</strong><i>${p.avoid?'不可问':'可问'}</i></span>
      <small class="dMiles"><span>${p.where}</span><span>${p.short}</span></small>
      <span class="dStamp"></span>`;
     controls[key]=b;labels.append(b);
   }
 }
 build();
 // At every width we typeset the same directions and intentionally never
 // present the text, its halo, or its centre as a county seat pin.
 function measure(){
   const w=board.clientWidth,h=board.clientHeight;
   if(!w||!h)return;
   const narrow=w<635&&h>w*.88||w<922&&w<h*1.13,slim=!narrow&&h<485;
   board.classList.toggle('dStack',narrow);
   board.classList.toggle('dSlim',slim);
   board.classList.toggle('dLow',narrow&&h<560);
   const compact=narrow&&h<450,mid=!narrow&&!slim&&w<1160;
   board.classList.toggle('dCompact',compact);board.classList.toggle('dBetween',mid);
   const topHeight=$('home').closest('header').getBoundingClientRect().height;
   const bottom=board.querySelector('#districtFoot').clientHeight;
   const freeW=narrow?w-20:w*.632,validTop=narrow?topHeight+8:topHeight;
   const freeH=narrow?h-validTop-bottom-(h<560?145:Math.min(218,Math.max(194,h*.25))):h-validTop-bottom-(slim?2:50);
   const bw=Math.max(115,freeW),bh=Math.max(90,freeH);
   const xc=narrow?w*.5:mid?w*.628:slim&&w<=745?w*.625:w*.596,yc=validTop+bh*(compact?.17:narrow?(h<560?.225:.19):.205)+(slim||compact?0:6);
   const down=Math.min(bh*(narrow?.60:.595),bw*(narrow?.81:.59));
   const step=compact?Math.min(bw*.316,Math.max(bw*.291,down*.88)):Math.min(mid?w*.168:Infinity,bw*(narrow?.307:.30),Math.max(bw*(slim?(w<=745?.274:.253):.224),down*.83));
   const unit=Math.min(Math.max(down/1.67,step/1.64),Math.max(down/1.25,72));
   const f=clamp(Math.min(step*(narrow?.222:.19),down*.146),narrow?19:23,narrow?33:60);
   // Position as lettering, in a fan to the SW, SE and S of the reference.
   const offsets={henan:[0,0],hong:[-step,.375*down],ying:[step*.93,.43*down],nan:[0,down]};
   box={w,h,narrow,slim,topHeight,bottom,bw,bh,xc,yc,unit,f,offsets};
   board.style.setProperty('--scriptSize',f.toFixed(2)+'px');
   board.style.setProperty('--mapEnd',(validTop+bh)+'px');
   board.style.setProperty('--paperFoot',bottom+'px');
   board.style.setProperty('--tone',Math.min(1,h/(narrow?680:760)).toFixed(3));
   // Read actual letter and control extents here, once per layout. During
   // a pinch or wheel event only the stored boxes and camera are used.
   const origin=board.getBoundingClientRect();
   const rect=e=>{const r=e.getBoundingClientRect();return [r.left-origin.left,r.top-origin.top,r.right-origin.left,r.bottom-origin.top]};
   const blocks=[note,$('wholeHan'),north,$('districtZoom'),$('districtFoot'),...document.querySelectorAll('header button')];
   box.blocks=blocks.filter(el=>el.offsetWidth>0).map(rect);
   box.dims={};
   for(const [id,el] of Object.entries(controls)){
     const stamp=el.querySelector('.dStamp'),r=el.offsetHeight*.5;
     const wide=Math.max(...Array.from(el.children,part=>part.offsetWidth))*.52;
     box.dims[id]=[Math.max(wide,el.offsetWidth/2),stamp.hidden||compact?r:r*1.2+stamp.offsetHeight+2,r];
   }
   // Reserve room for the actual rendered place names. Shift the sheet
   // and all four labels together if a long name would cross the text.
   if(!narrow){
     const minX=rect(note)[2]+step+box.dims.hong[0]+Math.min(22,w*.015);
     const maxX=w-step*.93-box.dims.ying[0]-10;
     box.xc=Math.min(maxX,Math.max(xc,minX));
   }
 }
 function clearance(key,a,c){
   const b=box,[rw,up,down]=b.dims[key],l=a-rw,t=c-up,r=a+rw,d=c+down;
   let gap=Math.min(l,t,b.w-r,b.h-d,b.narrow?t-b.topHeight:Infinity);
   for(const zone of b.blocks){
     gap=Math.min(gap,Math.max(l-zone[2],zone[0]-r,t-zone[3],zone[1]-d));
   }
   return gap;
 }
 function initialStep(){
   // Bound the initial magnification by the available type area. All
   // four bearings keep their position on the ground while there is room.
   const b=box;
   for(let i=38;i>=12;i-=2){
     const z=1+i/100;
     if(idsOfPlaces.every(key=>{
       const [u,v]=b.offsets[key];
       return clearance(key,b.xc+z*u,b.yc+z*v+(1-z)*b.bh*.29)>6;
     }))return z;
   }
   return 1.27;
 }
 function constrain(cam){
   if(!box)return;
   const b=box,z=cam.zoom=clamp(cam.zoom,1,3.7);
   const dx=Math.max(0,(z-1)*b.bw*.43),dy=Math.max(0,(z-1)*b.bh*.64);
   cam.x=clamp(cam.x,-dx/b.unit,dx/b.unit);cam.y=clamp(cam.y,-dy/b.unit,dy/b.unit);
 }
 function project(){
   frame=0;if(!ctx||!box)return;
   const b=box,cam=ctx.lensCam;
   constrain(cam);
   const z=cam.zoom,k=b.unit*z,dx=b.unit*cam.x,dy=b.unit*cam.y;
   const x=b.xc+dx,y=b.yc+dy;
   const w=k*size[0],h=k*size[1];
   map.style.width=w+'px';map.style.height=h+'px';
   map.style.transform=`translate3d(${x-k*basis[0]}px,${y-k*basis[1]}px,0)`;
   for(const key of idsOfPlaces){
     const [u,v]=b.offsets[key],button=controls[key];
     const a=x+u*z,c=y+v*z;
     button.style.transform=`translate3d(${a.toFixed(2)}px,${c.toFixed(2)}px,0) translate(-50%,-50%)`;
     const gap=z<=1.001?Infinity:clearance(key,a,c);
     const opacity=clamp((gap-1)/Math.min(9,b.f*.3),0,1);
     button.classList.toggle('beyond',!opacity);
     if(opacity>0&&opacity<1)button.style.opacity=opacity.toFixed(3);
     else if(button.style.opacity)button.style.removeProperty('opacity');
     if(button.inert!==(opacity<.42))button.inert=opacity<.42;
   }
   $('dFit').disabled=z<=1.001;
   board.classList.toggle('dCropped',idsOfPlaces.some(k=>controls[k].inert));
   const hint=z<=1.001?'缩小到东汉全图':'缩小局部地图';
   if($('dOut').title!==hint){$('dOut').title=hint;$('dOut').setAttribute('aria-label',hint)}
   $('dIn').disabled=z>=3.699;
   board.classList.toggle('dNear',z>1.01);
   const [lc,tc]=[b.narrow?0:b.w*.28,b.topHeight*.66],rc=b.w,bc=b.narrow?b.h-b.bottom-128:b.h;
   for(const [name,q] of Object.entries({x:center[0]*factor+(lc-x)/k,y:-center[1]+(tc-y)/k,width:(rc-lc)/k,height:(bc-tc)/k}))extent.setAttribute(name,String(q));
 }
 function schedule(){
   if(!frame)frame=requestAnimationFrame(project);
 }
 function stop(){
   cancelAnimationFrame(glide);glide=0;
   cancelAnimationFrame(frame);frame=0;
   if(drag){fingers.clear();drag=null;wrap.classList.remove('moving')}
 }
 // For zoom buttons and keyboard focus. Translate the entire sheet just far
 // enough to keep an active place legible. Never move a single name away
 // from its reference on the terrain. Wheel and finger gestures stay free.
 function keepInSight(cam,spot){
   if(cam.zoom<=1.001)return;
   const b=box,z=cam.zoom;
   const test=key=>{
     const [u,v]=b.offsets[key];
     return clearance(key,b.xc+u*z+b.unit*cam.x,b.yc+v*z+b.unit*cam.y);
   };
   if(spot?test(spot)>=10:idsOfPlaces.some(key=>test(key)>=10))return;
   const min=(z-1)*b.bw*.43,max=(z-1)*b.bh*.64;
   let cost=Infinity,best=null;
   for(const key of (spot?[spot]:idsOfPlaces)){
     const [u,v]=b.offsets[key],[rw,up,down]=b.dims[key];
     const ax=b.xc+u*z,ay=b.yc+v*z;
     const px=ax+b.unit*cam.x,py=ay+b.unit*cam.y;
     const xs=[px,ax-min,ax+min],ys=[py,ay-max,ay+max];
     for(const [l,t,r,d] of [...b.blocks,[b.w,b.h,0,b.narrow?b.topHeight:0]]){
       xs.push(l-rw-11,r+rw+11);ys.push(t-down-11,d+up+11);
     }
     for(const x of xs)if(Math.abs(x-ax)<=min+.001){
       for(const y of ys)if(Math.abs(y-ay)<=max+.001){
         const gap=clearance(key,x,y);
         const penalty=Math.max(0,10-gap)*10000;
         const k=penalty+Math.hypot(px-x,py-y)+(controls[key].inert&&!spot?Math.min(115,b.f*2.3):0);
         if(k<cost){cost=k;best={x:(x-ax)/b.unit,y:(y-ay)/b.unit}}
       }
     }
   }
   if(best)Object.assign(cam,best);
 }
 function zoomTo(z,x0=box.xc,y0=box.yc,animate=false){
   if(!ctx||scale.busy())return;
   cancelAnimationFrame(glide);
   const cam=ctx.lensCam,from={...cam},r=clamp(z,1,3.7)/cam.zoom;
   const to={zoom:r*cam.zoom,x:r*cam.x+(1-r)*(x0-box.xc)/box.unit,y:r*cam.y+(1-r)*(y0-box.yc)/box.unit};
   constrain(to);
   if(animate)keepInSight(to,ctx.spot);
   if(!animate||prefersStill()){Object.assign(cam,to);schedule();return}
   const start=performance.now();
   function tick(now){
     const t=clamp((now-start)/235,0,1),k=1-(1-t)**3;
     for(const key of ['x','y','zoom'])cam[key]=from[key]+k*(to[key]-from[key]);
     project();
     if(t<1)glide=requestAnimationFrame(tick);
   }
   glide=requestAnimationFrame(tick);
 }
 function aboutSpot(id,keyboard){
   if(!ctx||scale.busy()||!Object.hasOwn(PARISHES,id))return;
   const spot=ctx.spot===id?'':id;
   const cam=spot&&controls[id].inert?{zoom:1,x:0,y:0}:{...ctx.lensCam};
   showNext({...ctx,spot,lensCam:cam});
   if(keyboard)controls[id]?.focus({preventScroll:true});
 }
 function emit(s){
  const late=s.y===-39,previous=ctx;
  reflect('');
  stop();ctx=s;
  board.hidden=false;
  board.classList.toggle('life',!!s.life);
  board.classList.toggle('replied',!!s.reply);
  board.classList.toggle('late',late);
  board.classList.toggle('hasSpot',!!s.spot);
  const key=addressOfField(s);
  if(key!==previousStamp){
   for(const [id,p] of Object.entries(PARISHES)){
    const b=controls[id],stamp=b.querySelector('.dStamp');
    const tag=(s.reply&&p.avoid?(id==='henan'?'都城 · 近臣多':'家乡 · 皇亲多'):s.life&&p.person?p.person:late&&id==='henan'?'河南尹　张伋':'');
    const change=tag!==stamp.textContent;
    stamp.textContent=tag;stamp.hidden=!tag;
    b.querySelector('i').textContent=(late?'去年·':'')+(p.avoid?'不可问':'可问');
    b.setAttribute('aria-pressed',String(s.spot===id));
    b.setAttribute('aria-label',p.name+'，'+(late?'去年文书上':'')+(p.avoid?'不可问':'可问')+'，'+p.where+(tag?'，'+tag:'')+'，查地名');
    if(change&&tag&&previous)breathe(stamp,[{opacity:0,clipPath:'inset(0 0 0 100%)'},{opacity:1,clipPath:'inset(0)'}],465);
   }
   const text=fieldCaption(s);
   if(note.innerHTML!==text)note.innerHTML=text;
   note.scrollTop=0;
   if(previous&&previousStamp)breathe(note.querySelector('.dMain'),[{opacity:.47,transform:'translateY(3px)'},{opacity:1,transform:'none'}],240);
   $('layPaper').querySelector('b').textContent=late?'回看去年':s.reply?'翻到次年九月':s.life?'再看四地':'找皇帝的家乡和都城';
   $('layPaper').setAttribute('aria-pressed',String(s.life));
   $('dGuide').textContent=late?'印上是去年的话':s.reply?'点地名，核原句':s.life?'点地名，看它和皇帝的关系':'点地名，看看它在哪里';
   previousStamp=key;
  }
  measure();project();
 }
 // An intentional change of scale at the same date. Register the two
 // views around a point inside the visible local terrain. No animated
 // polygons, interpolated borders, new place points or captured clicks.
 let passage=null;
 function halt(){
   if(!passage)return;
   const old=passage;
   passage=null;
   desk.classList.remove('toField','toNation');
   for(const a of old){a.onfinish=null;a.cancel()}
 }
 function cross(from,to){
   halt();
   const entering=isLocal(to),source=entering?to:from,other=entering?from:to;
   if(isLocal(from)===entering||from.y!==to.y||other.roll||other.strand||
      other.open||other.pin||!box||scale.busy()||!board.animate||prefersStill()||document.hidden)return;
   const b=box,cam=source.lensCam;
   const unit=b.unit*cam.zoom;
   const x0=b.xc+cam.x*b.unit,y0=b.yc+cam.y*b.unit;
   const x=b.xc,y=b.yc+.42*b.offsets.nan[1];
   const here=[center[0]+(x-x0)/(unit*factor),center[1]-(y-y0)/unit];
   const mat=$('world').getScreenCTM();
   if(!mat||!mat.a)return;
   const [u,v]=chart.project(here),r=$('stage').getBoundingClientRect();
   const px=mat.a*u+mat.c*v+mat.e-r.left,py=mat.b*u+mat.d*v+mat.f-r.top;
   if(px<0||py<0||px>b.w||py>b.h)return;
   const enlargement=clamp(Math.sqrt(unit/Math.abs(mat.a)),1,2.45);
   const contract=Math.max(.70,1/enlargement);
   const project=(a,c,z,X,Y)=>'translate3d('+(X-a*z)+'px,'+(Y-c*z)+'px,0) scale('+z+')';
   const one='translate3d(0px,0px,0) scale(1)';
   const duration=entering?435:375;
   const run=passage=[];
   function play(el,keys){
     const effect=el.animate(keys,{duration,easing:entering?'cubic-bezier(.23,.56,.18,1)':'cubic-bezier(.3,.44,.19,1)',direction:entering?'normal':'reverse',fill:'both'});
     run.push(effect);return effect;
   }
   desk.classList.add(entering?'toField':'toNation');
   play($('mapInk'),[{transform:one},{transform:project(px,py,enlargement,x,y)}]);
   play(wrap,[{transform:project(x,y,contract,px,py)},{transform:one}]);
   play(labels,[{opacity:0},{opacity:0,offset:.22},{opacity:1}]);
   play(note,[{opacity:0},{opacity:0,offset:.26},{opacity:1}]);
   if(!entering)play($('names'),[{opacity:1},{opacity:0,offset:.59},{opacity:0}]);
   const sheet=play(board,[{opacity:0},{opacity:.57,offset:.42},{opacity:1,offset:.87},{opacity:1}]);
   sheet.onfinish=()=>{if(run===passage)halt()};
 }
 for(const evt of ['pointerdown','wheel','keydown','resize','blur'])window.addEventListener(evt,halt,{capture:true,passive:true});
 document.addEventListener('visibilitychange',halt);
 function show(s,light=false){
   halt();
   const keep=isLocal(s);
   if(!keep&&board.hidden)return;
   desk.classList.toggle('inDistrict',keep);
   board.inert=!keep;
   $('map').inert=keep;
   $('hint').inert=keep;
   if(!keep){stop();ctx=null;board.hidden=true;previousStamp='';return}
   emit(s);
   if(!light) $('live').textContent=displayYear(s.y)+'。陈留吏牍中的四地。'+note.innerText+(s.life?'。本纪写到河南的洛阳和南阳的蔡阳。':'');
 }
 function resize(){
   if(!ctx)return;
   stop();measure();project();
 }
 // The four characters in each half of the slip and the matching ink
 // on the map answer each other. This is a reading aid, never a route.
 function reflect(ids){
   if(board.dataset.reflect===ids)return;
   board.dataset.reflect=ids;
   for(const b of board.querySelectorAll('[data-place]')){
     b.classList.toggle('lights',!!ids&&ids.split(' ').includes(b.dataset.place));
   }
 }
 function light(el){
   const b=el?.closest?.('button');
   const hit=b?.dataset.place||(b?.classList.contains('inkYes')?'ying hong':b?.classList.contains('inkNo')?'henan nan':'');
   reflect(hit);
 }
 board.addEventListener('pointerover',e=>{if(e.pointerType!=='touch'&&!drag)light(e.target)});
 board.addEventListener('pointerout',e=>{if(e.pointerType!=='touch')light(e.relatedTarget)});
 board.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))light(e.target)});
 board.addEventListener('focusout',()=>reflect(''));
 board.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b||!ctx||scale.busy())return;
   if(b.closest('#districtPan')&&rejectClick&&e.detail){e.preventDefault();return}
   const id=b.dataset.place;
   if(id)aboutSpot(id,!e.detail);
   if(b.id==='dFold')aboutSpot(ctx.spot,!e.detail);
   if(b.id==='wholeHan')leaveField(!e.detail);
   if(b.id==='readSlip'&&!b.dataset.tract){
     showNext({...ctx,life:false,reply:true,spot:'',lensCam:{...ctx.lensCam}});
     if(!e.detail)$('readSlip').focus({preventScroll:true});
   }
   if(b.id==='layPaper'){
     if(ctx.reply){showNext(countyState(ctx,-39,ctx.spot));return}
     if(ctx.y===-39){
       const prev=positions.at(-1);
       if(isLocal(prev)&&prev.y===-38&&prev.spot===ctx.spot)goBack();
       else showNext(countyState(ctx,-38,ctx.spot));
       return;
     }
     showNext({...ctx,life:!ctx.life,lensCam:{...ctx.lensCam}});
   }
   if(b.id==='dFit'||b.id==='dReturn'){
     zoomTo(1,undefined,undefined,true);
     if(!e.detail&&b.id==='dReturn')$('layPaper').focus({preventScroll:true});
   }
   if(b.id==='dIn'||b.id==='dOut'){
     if(b.id==='dOut'&&ctx.lensCam.zoom<=1.001){leaveField(!e.detail);return}
     const selected=controls[ctx.spot];
     const rect=board.getBoundingClientRect(),a=selected?.getBoundingClientRect();
     const near=a&&!selected.inert;
     const at=near?[a.left+a.width/2-rect.left,a.top+a.height/2-rect.top]:[box.xc,box.yc+.29*box.bh];
     const step=!near&&ctx.lensCam.zoom<=1.001?initialStep():1.39;
     zoomTo(ctx.lensCam.zoom*(b.id==='dIn'?step:1/1.39),...at,true);
   }
 });
 labels.onkeydown=e=>{
   if(!ctx||e.altKey||e.ctrlKey||e.metaKey)return;
   // Four directions, four titles. Read their positions on this sheet.
   // Tab follows document order. Arrow keys do not turn the year here.
   if(!box||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
   e.stopPropagation();e.preventDefault();
   if(fingers.size)return;
   const axis=e.key==='ArrowLeft'||e.key==='ArrowRight'?0:1;
   const sign=e.key==='ArrowRight'||e.key==='ArrowDown'?1:-1;
   const key=idsOfPlaces.reduce((a,b)=>sign*box.offsets[b][axis]>sign*box.offsets[a][axis]?b:a);
   const b=controls[key];
   stop();
   if(ctx.lensCam.zoom>1.001){
     keepInSight(ctx.lensCam,key);
     project();
     if(b.inert){Object.assign(ctx.lensCam,{zoom:1,x:0,y:0});project()}
   }
   b.focus({preventScroll:true});
 };
 wrap.addEventListener('wheel',e=>{
   if(!ctx||scale.busy()||fingers.size)return;
   e.preventDefault();
   const r=board.getBoundingClientRect();
   const velocity=clamp(e.deltaY*(e.deltaMode===1?19:1),-220,220);
   zoomTo(ctx.lensCam.zoom*Math.exp(-velocity*(e.ctrlKey?.007:.0022)),e.clientX-r.left,e.clientY-r.top);
 },{passive:false});
 function centroid(){
   const [a,b]=Array.from(fingers.values());
   return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,dist:Math.hypot(a.x-b.x,a.y-b.y)}:{...a,dist:0};
 }
 function touch(e){const r=board.getBoundingClientRect();fingers.set(e.pointerId,{x:e.clientX-r.left,y:e.clientY-r.top})}
 wrap.onpointerdown=e=>{
   if(!ctx||scale.busy()||e.button!==0||fingers.size>=2)return;
   cancelAnimationFrame(glide);
   if(!fingers.size)rejectClick=false;
   touch(e);
   if(fingers.size>1)rejectClick=true;
   drag={...centroid(),cam:{...ctx.lensCam}};
 };
 wrap.onpointermove=e=>{
   if(!ctx||!fingers.has(e.pointerId)||!drag)return;
   touch(e);const at=centroid();
   if(!rejectClick&&Math.hypot(at.x-drag.x,at.y-drag.y)<6)return;
   rejectClick=true;reflect('');wrap.classList.add('moving');
   if(!wrap.hasPointerCapture(e.pointerId))wrap.setPointerCapture(e.pointerId);
   const base=drag.cam,v=ctx.lensCam;
   v.zoom=clamp(base.zoom*(drag.dist&&at.dist?at.dist/drag.dist:1),1,3.7);
   const ratio=v.zoom/base.zoom;
   v.x=base.x*ratio+(at.x-box.xc-ratio*(drag.x-box.xc))/box.unit;
   v.y=base.y*ratio+(at.y-box.yc-ratio*(drag.y-box.yc))/box.unit;
   constrain(v);schedule();
 };
 wrap.onpointercancel=wrap.onpointerup=e=>{
   if(!fingers.delete(e.pointerId))return;
   if(fingers.size&&ctx)drag={...centroid(),cam:{...ctx.lensCam}};
   else {drag=null;wrap.classList.remove('moving')}
 };
 window.addEventListener('blur',()=>{if(ctx){stop();project()}});
 return {show,resize,stop,cross,fit:()=>{if(ctx&&ctx.lensCam.zoom>1.001)zoomTo(1,undefined,undefined,true)}};
}
