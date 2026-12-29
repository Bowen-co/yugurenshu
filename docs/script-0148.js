'use strict';
// One equirectangular frame for ordered passages. Its only moving marks illustrate
// a reading of two conditional clauses, never an actual shipment.
function makeReach(){
 const el=$('reach'),board=$('basin'),sheet=$('valley'),wake=$('lights'),names=$('shoreNames');
 const context=wake.getContext('2d'),axis=$('sequence'),needle=$('tideNeedle');
 const [west,north,span,cos]=[107,37.75,240,Math.cos(34*Math.PI/180)];
 const [end,south]=[118,30.25],limit=3.8;
 const curves=VISTA.channels.map(points=>{
   let len=0;
   const v=points.map(([lon,lat],i)=>{
     if(i)len+=Math.hypot((lon-points[i-1][0])*cos,lat-points[i-1][1]);
     return [lon,lat,len];
   });
   return {v,len,path:'M'+v.map(([x,y])=>((x-west)*span).toFixed(2)+','+((north-y)*span).toFixed(2)).join('L')};
 });
 $('beds').innerHTML=curves.map(({path},i)=>`<g class="r${i}" stroke-linejoin="round" stroke-linecap="round" fill="none"><path class="bark" d="${path}"/><path class="riverbed" d="${path}"/><path class="glisten" d="${path}"/></g>`).join('');
 function along(id,frac){
   const {v,len}=curves[id],target=len*clamp(frac,0,1);
   let i=1,j=v.length-1;
   while(i<j){const m=i+j>>1;if(v[m][2]<target)i=m+1;else j=m}
   const [x,y,a]=v[i-1],[u,t,b]=v[i],f=(target-a)/(b-a||1);
   return [x+(u-x)*f,y+(t-y)*f];
 }
 const marks=cities.map((name,i)=>{
   const b=document.createElement('button');
   b.dataset.city=i;
   b.innerHTML=`<span class="rivet"><i class="cityEye"></i><span class="placeWords"><b>${name}</b><em></em></span><span class="sideSlip" hidden><small></small><strong></strong></span></span>`;
   names.append(b);return b;
 });
 const sector=$('quotedBearing'),anyi=$('aboutAnyi');
 $('roseTicks').innerHTML=Array.from({length:31},(_,i)=>
   `<path transform="rotate(${i*3})" d="M-99 0 h${i%15===0?24:i%5===0?13:6}"/>`).join('');
 anyi.onclick=e=>{
   if(!visible()||slide)return;
   if(scene.bank==='stay'||scene.bank==='winter')readPassage('northWest');
   else letter('stay','',!e.detail);
 };
 // A reading of county order and bearing only. The compass follows the
 // reference at Luoyang. The radius is a screen distance for type, not li.
 function bearing(){
   const relevant=!scene.echo&&['outgate','backRice','stay','idea','winter'].includes(scene.bank);
   const [x,y]=xy(VISTA.places.donghan['洛阳']);
   const {w,h,head}=frame;
   const spare=y-head;
   const small=w<600||h<305;
   const flat=spare<105||h<260;
   const r=clamp(Math.min(w*.148,spare*.505),flat?33:47,162);
   sector.hidden=!relevant||marks[1].hidden||x<r+118||spare<62||x>w-44||y>h-46;
   const show=!sector.hidden;
   el.classList.toggle('hasRose',show);
   if(!show)return;
   sector.classList.toggle('flat',flat);
   sector.style.transform=`translate3d(${x}px,${y}px,0)`;
   sector.style.setProperty('--radius',r+'px');
   const caption=scene.bank==='stay'||scene.bank==='winter'?'河东郡治':scene.bank==='idea'?'本年所至':'本年稍后';
   if(anyi.firstElementChild.textContent!==caption){
     anyi.firstElementChild.textContent=caption;
     anyi.setAttribute('aria-label',caption+'，安邑。方位以洛阳为起点。查看依据');
     anyi.title=caption==='河东郡治'?'查安邑相对洛阳的方位':'看车驾去往安邑的记载';
   }
   // The type floats on the north-west quadrant like a compass legend.
   // Keep it clear of the title even on a short phone held sideways.
   if(frame.roseStamp!==scene.bank){
     const head=$('inscription').getBoundingClientRect(),a=board.getBoundingClientRect();
     frame.roseTitle={bottom:head.bottom-a.top,left:head.left-a.left,right:head.right-a.left};
     frame.roseStamp=scene.bank;
   }
   const aim=r*(flat?.57:.86)+(flat?1:small?10:15);
   const h1=frame.roseTitle;
   const dx=r*(flat?1.07:.91)+(small?23:27),width=small?31:48;
   const cross=x-dx<h1.right+width&&x-dx>h1.left-width;
   const dy=cross?Math.max(10,Math.min(aim,y-h1.bottom-(small?25:38))):aim;
   anyi.style.setProperty('--inset-x',-Math.max(dx,dy<aim?r+(small?26:44):dx)+'px');
   anyi.style.setProperty('--inset-y',-dy+'px');
 }
 const waters=[['渭水',0,.375],['黄河',2,.806],['黄河',1,.678]];
 const riverNames=waters.map(([s,c,f],i)=>{
   const e=document.createElement('span');e.className='hydronym s'+i;e.textContent=s;e.setAttribute('aria-hidden','true');$('crests').append(e);
   return [e,along(c,f)];
 });
 const boats=[[0,.84],[1,.194],[1,.81]].map(([id,f],i)=>{
   const e=document.createElement('button');e.className='barges b'+i;
   e.type='button';e.dataset.sail=i;e.innerHTML=boatArt+(i===1?'<span id="sailCue">点舟换向</span>':'');$('crests').append(e);
   return [e,id,f];
 });
 // A time cursor covers discrete records, not a linearly scaled interval.
 const slot=i=>i/(itinerary.length-1);
 const idx=s=>itinerary.indexOf(stopOf(s));
 const pct=i=>+(slot(i)*100).toFixed(4)+'%';
 $('stops').innerHTML=itinerary.map((b,i)=>`<span style="left:${pct(i)}" class="bankStop ${b.y==null?'openDate':''}" data-ordinal="${i}">
    <b>${b.short||((b.y>0?'前':'')+civil(b.y))}</b><i></i><small>${b.tick}</small></span>`).join('');
 const crops=makeLandmarks(el,board,k=>letter(k),()=>!!slide||!!gesture||reader.open());
 const ticks=Array.from(axis.querySelectorAll('.bankStop'));
 let frame=null,scene=null,signature='',lastGroup=null,cachedDir=0,motion=0,moment=0,lastTime=0;
 let gesture=null,smoother=0,drawJob=0,slide=null;
 let departure=0,turning=null,sailHand=null,lastSail=null;
 const showReachHint=()=>scene.bank==='in'&&!positions.length&&scene.riverCam.z===1;
 function boatPlace(i,dir){
   const [,id,f]=boats[i];
   const base=frame.w<705&&i===1?.153:f;
   const parts=curves[id].len*frame.sy*scene.riverCam.z;
   return xy(along(id,base+dir*clamp(frame.w*.028,8,47)/parts));
 }
 function anchorBoats(dir){
   for(const [i,[e]] of boats.entries()){
     if(e.hidden)continue;
     const [x,y]=boatPlace(i,dir);
     e.style.transform=`translate3d(${x}px,${y}px,0)`;
   }
 }
 function stopBoats(){
   if(departure)cancelAnimationFrame(departure);
   turning=null;departure=0;
 }
 function turnBoats(from,dir){
   stopBoats();
   if(!moving()||!from||!dir||from===dir){anchorBoats(dir);return}
   const start=performance.now();
   const drift=t=>{
      const u=clamp((t-start)/840,0,1),ease=u*u*(3-2*u);
      turning=from+(dir-from)*ease;
      anchorBoats(turning);
      if(u<1)departure=requestAnimationFrame(drift);
      else stopBoats();
   };
   drift(start);
 }
 function changeSail(b,dir,kb=false){
   if(!cachedDir||slide||b.hidden||!visible())return;
   const from=turning??cachedDir;
   const target=dir<0?'in':'out';
   if(scene.bank===target){stopBoats();anchorBoats(cachedDir);return}
   letter(target,'',false,'sail');
   turnBoats(from,dir);
   if(kb)focus(b);
 }
 for(const [b] of boats){
   b.addEventListener('pointerdown',e=>{
     if(e.button!==0||slide||sailHand||fingers.size||!cachedDir)return;
     b.setPointerCapture(e.pointerId);
     const initial=turning??cachedDir;
     stopBoats();
     lastSail=null;
     sailHand={b,x:e.clientX,id:e.pointerId,initial,dragged:false};
   });
   b.addEventListener('pointermove',e=>{
     if(!sailHand||sailHand.id!==e.pointerId||sailHand.b!==b)return;
     const dx=e.clientX-sailHand.x;
     if(Math.abs(dx)<6&&!sailHand.dragged)return;
     sailHand.dragged=true;
     const amount=clamp(sailHand.initial+dx/clamp(frame.w*.028,8,47),-1,1);
     anchorBoats(amount);turning=amount;
   });
   function last(e){
     if(!sailHand||sailHand.id!==e.pointerId||sailHand.b!==b)return;
     const dx=e.clientX-sailHand.x,dragged=sailHand.dragged||Math.abs(dx)>=9;
     sailHand=null;
     if(e.type==='pointerup'){
       const dir=!dragged?-cachedDir:Math.abs(dx)>=9?Math.sign(dx):cachedDir;
       lastSail=b;
       changeSail(b,dir);
     }else{stopBoats();anchorBoats(cachedDir)}
   }
   for(const t of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(t,last);
   b.addEventListener('click',e=>{
     if(e.detail&&lastSail===b){lastSail=null;return}
     changeSail(b,-cachedDir,!e.detail);
   });
 }

 const fingers=new Map();
 const moving=()=>!prefersStill()&&!document.hidden&&!reader.open();
 const visible=()=>scene&&!el.hidden;
 const nodeId=n=>n===document.activeElement;
 const focus=n=>n?.focus({preventScroll:true});
 function measure(){
   const w=board.clientWidth,h=board.clientHeight;
   const sx=w/(w<640?7.63:7.84),sy=sx/cos;
   const dpr=Math.min(2,window.devicePixelRatio||1,2600/Math.max(w,h));
   const head=$('home').getBoundingClientRect().bottom-board.getBoundingClientRect().top;
   const mid=Math.min(h*.65,Math.max(h*.49,head+(h-head)*.445));
   const cut=Math.min(4.7,Math.max(2.67,w/283));
   frame={w,h,head,mx:w*.5,my:mid,sx,sy,dpr,cut};
   wake.width=Math.max(1,Math.round(w*dpr));wake.height=Math.max(1,Math.round(h*dpr));
   context.setTransform(dpr,0,0,dpr,0,0);
   $('beds').style.setProperty('--nib',String((cut*span/sx).toFixed(3)));
 }
 function bound(cam){
   const {sx,sy,mx,my,w,h}=frame,z=clamp(cam.z,1,limit);
   if(z===1)return {lon:110.94,lat:34.53,z:1};
   // The cropped terrain can be shorter than the screen in portrait. Keep its
   // shaded margins around the place labels rather than stretching the map.
   const x0=Math.min(110.94,west+mx/(sx*z)),x1=Math.max(110.94,end-(w-mx)/(sx*z));
   const y0=Math.min(34.53,south+(h-my)/(sy*z)),y1=Math.max(34.53,north-my/(sy*z));
   return {lon:clamp(cam.lon,x0,x1),lat:clamp(cam.lat,y0,y1),z};
 }
 function xy(coord,cam=scene.riverCam){
   return [frame.mx+(coord[0]-cam.lon)*frame.sx*cam.z,frame.my+(cam.lat-coord[1])*frame.sy*cam.z];
 }
 function paint(t=moment){
   if(!visible())return;
   const ctx=context,{w,h,cut}=frame;
   ctx.clearRect(0,0,w,h);
   if(!cachedDir)return;
   const z=scene.riverCam.z;
   const dot=Math.min(2.2,cut*.36*Math.sqrt(z));
   ctx.lineCap='round';ctx.lineJoin='round';
   // Breaks at the ends of each modern river segment. No artificial bridge
   // between the end of Natural Earth's Wei and the first point of Huang.
   for(const id of [0,1]){
     const a=id===0?.55:.022,b=id===0?.983:.964;
     const dist=curves[id].len*frame.sy*z;
     const interval=Math.min(.25,clamp(w*.105,65,170)/dist);
     const offset=(((t*.00022*cachedDir)%1)+1)%1*interval;
     for(let f=a+offset;f<b;f+=interval){
       let [x,y]=xy(along(id,f));if(x< -26||x>w+26||y< -26||y>h+26)continue;
       const amp=clamp(Math.min(f-a,b-f)/interval*2.5,0,1);
       if(!amp)continue;
       for(let j=0;j<5;j++){
         const [x1,y1]=xy(along(id,f-interval*cachedDir*.06*(j+1)));
         ctx.strokeStyle='rgba(251,221,140,'+(.83-.159*j)*amp+')';
         ctx.lineWidth=dot*(1.72-.23*j);
         ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x1,y1);ctx.stroke();
         x=x1;y=y1;
       }
       const [ax,ay]=xy(along(id,f));
       ctx.fillStyle='rgba(255,250,194,'+amp+')';ctx.beginPath();ctx.arc(ax,ay,dot,0,Math.PI*2);ctx.fill();
     }
   }
 }
 function still(){if(motion)cancelAnimationFrame(motion);motion=0;lastTime=0}
 function resume(){
   if(motion||!visible()||!cachedDir||!moving()||slide||gesture||smoother)return;
   function flow(t){
     motion=0;
     if(!visible()||!cachedDir||!moving()||slide||gesture||smoother){lastTime=0;return}
     if(t-lastTime>31){
       moment+=lastTime?Math.min(t-lastTime,78):0;lastTime=t;
       paint();
     }
     motion=requestAnimationFrame(flow);
   }
   motion=requestAnimationFrame(flow);
 }
 // At a zoom, exclude the actual controls. Their positions differ between
 // portrait and landscape. Cache the measurements across a single pan.
 function fixedInk(z){
   if(z<=1.00001)return ()=>false;
   const stamp=scene.bank+'|'+scene.echo+'|'+$('bMinus').disabled;
   if(frame.obstacles?.stamp!==stamp){
     const boardRect=board.getBoundingClientRect();
     const boxes=['riverGlass','prettyNorth','inscription'].map(id=>$(id).getBoundingClientRect())
       .filter(r=>r.height>0&&r.width>0)
       .map(r=>[r.left-boardRect.left,r.top-boardRect.top,r.right-boardRect.left,r.bottom-boardRect.top]);
     frame.obstacles={stamp,boxes};
   }
   return (x,r,lo,hi)=>frame.obstacles.boxes.some(([a,b,c,d])=>x+r>a-3&&x-r<c+3&&hi>b-3&&lo<d+3);
 }
 function position(){
   if(!visible())return;
   const {w,h,sx,sy,mx,my,head}=frame;
   const c=scene.riverCam=bound(scene.riverCam),z=c.z,paper=(scene.y>0?'xihan':'donghan');
   const [x,y]=xy([west,north]);
   sheet.style.transform=`translate3d(${x}px,${y}px,0) scale(${sx*z/span},${sy*z/span})`;
   const thin=h<313,slim=w<705;
   $('bPlus').disabled=z>=limit-.0001;
   $('bMinus').disabled=z<=1.0001;
   const covered=fixedInk(z);
   if(sayings[scene.bank].crop){
     sector.hidden=true;paint();still();crops.place(scene,frame,xy,covered);
     return;
   }
   const total=scene.y===-195||scene.bank==='credit'?3:2,crossRead=!!sideReadings(scene)||scene.bank==='credit';
   const open=[];
   let cut=false;
   for(let i=0;i<total;i++){
     const b=marks[i];
     const [x,y]=xy(VISTA.places[paper][cities[i]]);
     const edge=slim?34:52,guard=thin?52:slim?72:87;
     const up=!crossRead&&(!scene.echo||i===2)&&y>h-guard&&y>head+guard+5;
     const join=crossRead||!!(scene.echo&&i<2);
     const yMin=y-(up?guard:join?(slim?63:76):15);
     const yMax=y+(up?14:guard);
     const off=z>1.00001&&(x<edge||x>w-edge||
       yMin<head-3||yMax>h+3||covered(x,slim?38:clamp(innerWidth*.04,50,83),yMin,yMax)||
       yMax>h-36&&(x<Math.min(w*.52,258)||x>w-147));
     b.hidden=off;b.inert=off;
     if(off){cut=true;if(nodeId(b))focus($('bFit'));continue}
     b.classList.toggle('reachUp',up);
     b.style.transform=`translate3d(${x}px,${y}px,0)`;
     open.push([x,y,up?yMin:y-(join?77:11),yMax]);
   }
   bearing();
   const bumps=(x,y,r)=>open.some(([u,,a,b])=>Math.abs(x-u)<r&&y>=a-12&&y<b+20);
   let first=true;
   const boatsOnScreen=[];
   for(const [i,[b]] of boats.entries()){
     const sparse=slim&&i!==1||w<940&&i===2||scene.echo&&w<307;
     const ends=cachedDir&&!sparse?[-1,0,1].map(dir=>boatPlace(i,dir)):[];
     b.hidden=!ends.length||ends.some(([x,y])=>x<23||x>w-23||y<head+19||y>h-9||
       (z>1.00001&&(bumps(x,y,slim?37:76)||covered(x,slim?28:59,y-(slim?34:67),y+14)||
         y>h-54&&(x<288||x>w-170))));
     if(!b.hidden)boatsOnScreen.push(...ends);
     if(!b.hidden){
       const label=cachedDir===-1?'改看诸侯有变，向东转运':'改看诸侯安定，向西供粮';
       b.setAttribute('aria-label','点舟换向，'+label);b.title=label;
       b.tabIndex=first?0:-1;first=false;
     }
   }
   $('sailCue').hidden=!showReachHint()||w<354||h<291;
   anchorBoats(turning??cachedDir);
   for(const [i,[b,point]] of riverNames.entries()){
     let [x,y]=xy(point);
     const small=w<720;
     if(i===0){x+=small?-23:5;y-=small?23:27}
     if(i===1)x-=small?22:28;
     if(i===2)y-=small?22:27;
     b.hidden=x<22||x>w-30||y<head+21||y>h-25||bumps(x,y,scene.echo||crossRead?small?52:88:small?29:66)||
       boatsOnScreen.some(([u,t])=>Math.abs(x-u)<(small?(i===1?29:42):clamp(innerWidth*.049,58,98))&&y>t-(small?45:65)&&y<t+13)||
       i===1&&(!sector.hidden||y<Math.max(head+82,h*.29)||small&&(scene.echo||crossRead))||i===2&&small||i===0&&(scene.echo||crossRead)&&w<525||x>w-85&&y<my+80||thin&&small&&w<340;
     if(!b.hidden)b.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
   }
   $('fitReach').hidden=!cut;
   if(cut)$('fitReach').textContent='看全'+(total===3?'三地':'两地');
   el.classList.toggle('offFrame',cut);
   paint();resume();
 }
 function schedule(){
   if(drawJob)return;
   drawJob=requestAnimationFrame(()=>{drawJob=0;position()});
 }
 function finishDrag(){
   for(const id of fingers.keys())if(board.hasPointerCapture(id))board.releasePointerCapture(id);
   fingers.clear();gesture=null;board.classList.remove('panning');
   if(smoother)cancelAnimationFrame(smoother);smoother=0;
 }
 function cancelPaint(){
   stopBoats();sailHand=null;finishDrag();still();if(drawJob)cancelAnimationFrame(drawJob);drawJob=0;
 }
 function focusPart(){
   if(sayings[scene.bank].crop){focus(crops.preferred()||$('fitReach'));return}
   const b=marks.find(m=>!m.hidden&&m.getAttribute('aria-pressed')==='true')||marks.find(m=>!m.hidden)||$('bFit');
   focus(b);
 }
 function keepInFrame(s){
   if(!frame||!s.riverCam||s.riverCam.z===1)return;
   const v=sayings[s.bank];
   if(v.crop)return;
   const required=sideReadings(s)||s.bank==='credit'?[0,1,2]:s.echo?[0,1]:[v.at].filter(i=>i>=0);
   if(required.some(i=>{
     const [x,y]=xy(VISTA.places.donghan[cities[i]],s.riverCam);
     return x<63||x>frame.w-83||y<frame.head+(s.echo||sideReadings(s)||s.bank==='credit'?84:18)||y>frame.h-86;
   }))s.riverCam=bound({z:1});
 }
 function moveZoom(z,x=frame.mx,y=frame.my,animate=false){
   if(!visible()||slide)return;
   finishDrag();
   const c={...scene.riverCam},to=clamp(z,1,limit);
   if(to===c.z)return;
   const scale=1/c.z-1/to;
   const target=bound({z:to,lon:c.lon+(x-frame.mx)/frame.sx*scale,lat:c.lat-(y-frame.my)/frame.sy*scale});
   if(!animate||!moving()){
     scene.riverCam=target;schedule();return;
   }
   const t0=performance.now();
   const tick=t=>{
    const p=Math.min(1,Math.max(0,(t-t0)/238)),u=1-(1-p)**3;
    if(!visible()){smoother=0;return}
    scene.riverCam=p===1?target:Object.fromEntries(Object.keys(target).map(k=>[k,c[k]+(target[k]-c[k])*u]));
    smoother=p!==1?requestAnimationFrame(tick):0;position();
   };
   smoother=requestAnimationFrame(tick);
 }
 function fit(){if(visible())moveZoom(1,frame.mx,frame.my,true)}
 $('bPlus').onclick=()=>moveZoom(scene.riverCam.z*1.36,frame.mx,frame.my,true);
 $('bMinus').onclick=()=>moveZoom(scene.riverCam.z/1.36,frame.mx,frame.my,true);
 $('bFit').onclick=$('fitReach').onclick=fit;
 function spot(e){
   const r=board.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];
 }
 function grasp(){
   const [a,b]=fingers.values();if(!b)return [...a,0];
   return [(a[0]+b[0])*.5,(a[1]+b[1])*.5,Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]))];
 }
 function beginPan(){
   const [x,y,d]=grasp(),{z,lon,lat}=scene.riverCam;
   gesture={x,y,d,z,lon:lon+(x-frame.mx)/(frame.sx*z),lat:lat-(y-frame.my)/(frame.sy*z)};
 }
 board.addEventListener('wheel',e=>{
   if(!visible()||e.target.closest('button:not([data-city],[data-crop])')||!e.deltaY)return;
   e.preventDefault();
   const delta=clamp(e.deltaY*(e.deltaMode?16:1)*(e.ctrlKey?.011:.0021),-.32,.32);
   moveZoom(scene.riverCam.z*Math.exp(-delta),...spot(e));
 },{passive:false});
 board.addEventListener('pointerdown',e=>{
   if(!visible()||slide||crops.busy()||e.button!==0||e.target.closest('button')||fingers.size>=2)return;
   if(smoother)finishDrag();
   board.setPointerCapture(e.pointerId);fingers.set(e.pointerId,spot(e));beginPan();
 });
 board.addEventListener('pointermove',e=>{
   if(!gesture||!fingers.has(e.pointerId))return;
   fingers.set(e.pointerId,spot(e));
   const [x,y,d]=grasp(),{d:initial,lon,lat}=gesture;
   const z=clamp(gesture.z*(d&&initial?d/initial:1),1,limit);
   if(z===1&&scene.riverCam.z===1)return;
   board.classList.add('panning');
   scene.riverCam=bound({z,lon:lon-(x-frame.mx)/(frame.sx*z),lat:lat+(y-frame.my)/(frame.sy*z)});
   schedule();
 });
 function released(e){
   if(!fingers.delete(e.pointerId))return;
   if(fingers.size)beginPan();else{finishDrag();resume()}
 }
 for(const name of ['pointerup','pointercancel','lostpointercapture'])board.addEventListener(name,released);
 board.addEventListener('dblclick',e=>{
    if(!e.target.closest('button'))moveZoom(scene.riverCam.z>1.9?1:2.04,...spot(e),true);
 });
 function letter(k,echo='',kb=false,keep='button'){
   if(slide||!Object.hasOwn(sayings,k))return;
   const before=current();
   const next=bankState(k,before,echo);
   if(before.bank===k&&before.echo===echo)return;
   if(keep!=='axis'&&keep!=='sail')keepInFrame(next);
   const from=turning??cachedDir;
   showNext(next);
   if(cachedDir&&from&&keep==='button'&&!echo)turnBoats(from,cachedDir);
   if(kb){
     if(keep==='city')focusPart();
     else if(keep==='axis')focus(axis);
     else focus($('modes').querySelector('[aria-pressed=true]')||$('verseAt'));
   }
 }
 function step(delta){
   if(!visible()||slide)return;
   const i=idx(scene)+delta;
   if(itinerary[i])letter(savedAt(scene,i),'',true,'axis');
 }
 function nudgeByX(e){
   const x=clamp((e.clientX-slide.left)/slide.width,0,1);
   let i=0;
   for(let j=1;j<itinerary.length;j++)if(x>(slot(j)+slot(j-1))/2)i=j;
   slide.f=x;slide.i=i;
   // Only the thumb has to match a very fast pointer sample immediately.
   // Update the ink only at stop crossings. An inactive WebKit view can
   // deliver real pointer events while requestAnimationFrame is suspended.
   needle.style.left=(x*100).toFixed(4)+'%';
 }
 function against(){
   if(!slide)return;
   const {i,origin}=slide;
   if(idx(scene)!==i){
     const preview=i===idx(origin)?origin:bankState(savedAt(origin,i),origin);
     renderHere(preview,true);
   }
 }
 function finishSlide(cancel=false,e=null){
   if(!slide||e&&e.pointerId!==slide.id)return false;
   if(e&&!cancel)nudgeByX(e);
   const {origin,i,id}=slide;
   slide=null;el.classList.remove('scrubbing');
   if(axis.hasPointerCapture(id))axis.releasePointerCapture(id);
   if(!cancel&&i!==idx(origin))letter(savedAt(origin,i),'',false,'axis');
   else renderHere(origin,false);
   return true;
 }
 axis.addEventListener('pointerdown',e=>{
   if(e.button!==0||!visible()||slide||crops.busy())return;
   const {width,left}=axis.getBoundingClientRect();if(!width)return;
   finishDrag();still();axis.classList.add('dragged');focus(axis);
   axis.setPointerCapture(e.pointerId);slide={width,left,id:e.pointerId,origin:current()};
   nudgeByX(e);el.classList.add('scrubbing');against();
 });
 axis.addEventListener('pointermove',e=>{
   if(!slide||slide.id!==e.pointerId)return;
   nudgeByX(e);
   against();
 });
 axis.addEventListener('pointerup',e=>finishSlide(false,e));
 for(const evt of ['lostpointercapture','pointercancel'])axis.addEventListener(evt,e=>finishSlide(true,e));
 axis.addEventListener('blur',()=>axis.classList.remove('dragged'));
 axis.addEventListener('keydown',e=>{
   axis.classList.remove('dragged');
   if(e.altKey||e.ctrlKey||e.metaKey||slide)return;
   const i=idx(scene),target={ArrowLeft:i-1,ArrowRight:i+1,ArrowUp:i+1,ArrowDown:i-1,Home:0,End:itinerary.length-1,PageUp:0,PageDown:itinerary.length-1}[e.key];
   if(target==null)return;
   e.preventDefault();
   if(itinerary[target]&&target!==i)letter(savedAt(scene,target),'',true,'axis');
 });
 const pinTo=(s,i)=>{
   const d=stopOf(s);
   const voices=sideReadings(s);
   if(voices)return voices[i];
   if(s.bank==='credit'&&i===2)return 'strategy';
   if(s.echo&&i<2)return readingsTogether[s.echo][i===0?'a':'b'];
   if(i===1&&['letter','answer','promise','strategy','moved','store'].includes(s.bank))return 'none';
   return d.place[i];
 };
 names.addEventListener('click',e=>{
   const pin=e.target.closest('button');if(!pin||slide)return;
   const i=+pin.dataset.city;
   const key=pinTo(scene,i);
   if(scene.bank==='winter'&&i===1||scene.bank==='stay'&&i===1)readPassage('northWest');
   else if(!key||key===scene.bank)readQuay(i);
   else letter(key,i<2?scene.echo:'',!e.detail,'city');
 });
 function groupKeys(g,selected){
   g.addEventListener('keydown',e=>{
     if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)||e.altKey||e.ctrlKey||e.metaKey)return;
     const a=[...g.querySelectorAll('button:not([hidden]):not([inert])')],i=a.indexOf(document.activeElement);
     if(i<0)return;
     e.preventDefault();
     const b=a[(i+a.length+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1))%a.length];
     focus(b);
     if(selected&&b.getAttribute('aria-pressed')!=='true')letter(b.dataset.voice,scene.echo,true);
   });
 }
 groupKeys($('fallows'),false);
 $('fallows').onclick=e=>{
   const t=e.target.closest('button[data-crop]');if(!t||slide)return;
   const key=t.dataset.crop;
   if(t.dataset.excerpt)readPassage(t.dataset.excerpt);
   else if(key==='survey')intoField(-38,'',false,!e.detail);
   else if(key===scene.bank)readBank(scene);
   else letter(key,'',!e.detail,'city');
 };
 groupKeys(names,false);groupKeys($('modes'),true);
 $('modes').onclick=e=>{
   const b=e.target.closest('[data-voice]');if(!b||slide)return;
   letter(b.dataset.voice,scene.echo,!e.detail);
 };
 $('yrDial').onclick=()=>{if(!slide)reader.years()};
 $('outside').onclick=e=>{
   if(slide)return;
   const s=current();
   const seat=s.y==null?s.atlasSeat||blank(HOME):s;
   showNext({...blank(seat.y),...cameraOf(seat),loupe:null,ready:true});
   if(!e.detail)focus($('bookmarks').querySelector('[data-bank]')||$('slide'));
 };
 $('verseAt').onclick=()=>{if(!slide)showWitness(sayings[scene.bank].quote)};
 $('unroll').onclick=()=>{if(!slide)readBank(scene)};
 $('concord').onclick=e=>{
   if(slide)return;
   const s=scene,k=s.bank,v=sayings[k],pair=readingsTogether[v.link];
   if(s.echo){letter(k,'',!e.detail);return}
   if(v.to==='survey'){intoField(-38,'',false,!e.detail);return}
   if(v.to==='salt'){jump('H081');return}
   if(v.to){letter(v.to,'',!e.detail);return}
   if(pair){letter(s.y===sayings[pair.a].y?pair.b:pair.a,v.link,!e.detail);return}
   if(v.link==='survey'){intoField(-38,'',false,!e.detail);return}
   const key=bankLinks[v.link]?.[0];
   if(key)letter(key,'',!e.detail);
 };
 function renderHere(s,quick){
   const d=stopOf(s),v=sayings[s.bank],pair=readingsTogether[s.echo],label=idx(s);
   const dir=s.bank==='in'?-1:s.bank==='out'?1:0;
   if(dir!==cachedDir){stopBoats();cachedDir=dir;still();moment=0}
   scene=s;
   if(!frame)measure();
   const stamp=addressOfBank(s)+'|'+itinerary.map((_,i)=>savedAt(s,i)).join('/');
   const chorus=sideReadings(s),margin=s.bank==='credit';
   if(signature!==stamp){
     const initial=!signature;
     const newNote=margin&&el.dataset.quote!=='credit';
     signature=stamp;
     el.dataset.flow=dir===-1?'up':dir===1?'down':'quiet';
     el.dataset.quote=s.bank;
     el.classList.toggle('together',!!pair||!!chorus||margin);
     el.classList.toggle('acrossThree',!!chorus||margin);
     const matches=pair?[pair.a,pair.b]:v.nav;
     const group=s.echo||v.nav[0];
     if(group!==lastGroup){
       $('modes').innerHTML=matches.map((t,i)=>`<button data-voice="${t}" aria-pressed="false">${pair?pair.stamp[i]+'年 · '+cities[i]:sayings[t].tab}</button>`).join('');
       lastGroup=group;
     }
     for(const b of $('modes').children)b.setAttribute('aria-pressed',b.dataset.voice===s.bank?'true':'false');
     el.classList.toggle('ripening',!!v.crop);
     crops.render(s,v,quick||initial);
     if(!v.crop)for(const [i,b] of marks.entries()){
       b.hidden=i===2&&s.y!==-195&&!margin;
       if(b.hidden){
         b.inert=true;b.title='';b.setAttribute('aria-pressed','false');b.removeAttribute('aria-label');
         b.querySelector('em').textContent='';
         const stale=b.querySelector('.sideSlip');
         stale.hidden=true;for(const part of stale.children)part.textContent='';
         continue;
       }
       const isPaired=pair&&i<2,here=v.at===i;
       const source=margin?marginVerses[i]:chorus?cityVerses[chorus[i]]:isPaired?[pair.stamp[i]+'年',pair.anchor[i],pair.note[i]]:null;
       const purpose=source?source[2]:v.roles[i]||'';
       b.classList.toggle('trace',!purpose);
       b.setAttribute('aria-pressed',here?'true':'false');
       const value=b.querySelector('em');
       value.textContent=purpose;value.hidden=!purpose;
       const slip=b.querySelector('.sideSlip');
       slip.hidden=!source;
       if(source){
         slip.querySelector('small').textContent=source[0];
         slip.querySelector('strong').textContent=source[1];
       }else if(slip.textContent){for(const part of slip.children)part.textContent=''} 
       const target=pinTo(s,i),next=target&&target!==s.bank&&purpose!=='方位起点';
       const hint=margin&&i===2?'到196年看董昭劝迁许':!purpose?'在别年找这处地名':next?'换读'+sayings[target].tab:'读这一处的原文';
       b.setAttribute('aria-label',cities[i]+(source?'，'+source[0]+'，'+source[1]:'')+(purpose?'，'+purpose:'')+'。'+hint);
       b.title=hint;
     }
     const caption=v.crop?cropCaption(s):margin?'小注追叙 · 今地势':s.bank==='counsel'?'献策处未定位 · 今地势':s.bank==='borrow'?'所欲往 · 今地势':dir?'今水系 · 舟影示运向':s.y===-193?'试粥处未定位 · 今地势':
       s.bank==='backRice'?'大阳未绘 · 今地势':!pair&&['outgate','idea','winter','stay'].includes(s.bank)?'扇面只示方位 · 今地势':s.bank==='promise'?'鲁阳未绘 · 今地势':'今地势 · 城名示方位';
     $('waterKey').innerHTML=`<i></i>${caption}`;
     $('waterKey').setAttribute('aria-label',caption+'，查看图据');
     $('inscription').children[0].textContent=v.crop?cropDate(s):margin?'192 年条 · 后人注':chorus?'两汉 · 相隔 397 年':pair?s.echo==='cargo'?'两处委输':'两次七月甲子':(s.y>0?'西汉':'东汉')+' · '+d.reign;
     $('inscription').children[1].textContent=v.speaker;
     const linked=readingsTogether[v.link];
     const line=v.line.replace(/(於河東|於河内|河東凶|河内倉|河南倉|餘有|不足|無罪嵗|不散|增其賈|減賈|轉穀|與民爭利|獨復|食粟|減榖食馬|持節|歸節|相救|過半|委輸|秋七月甲子|西給|順流|魯陽|幸許|大兵驅之|安之甚難|滿三盂|有兵有粮|屯田許下|奉天子|軍資|都許|屯田積穀|欲假塗)/g,'<em>$1</em>');
     $('verseAt').innerHTML=line;
     $('verseAt').setAttribute('aria-label',v.speaker+'，'+v.line+'。核对底本');
     $('glossAt').textContent=v.gloss;
     $('readCue').textContent='展读';
     $('unroll').title=longReads[s.echo==='days'?'twoDates':s.echo==='cargo'?'cargo':v.study].title;
     const action=v.crop?v.go:pair?'收起对读':linked?(v.link==='cargo'?(s.bank==='in'?'397 年后 · 洛阳':s.y===202?'397 年后再读委输':'397 年前的委输'):'另一个七月甲子'):bankLinks[v.link][1];
     $('concord').innerHTML=icon(pair?'back':linked?'twin':'map')+action;
     $('concord').title=pair?'只留当前年条':linked?'把两个年份的这句话放在图上':action;
     const undated=s.y==null;
     $('yrDetail').classList.toggle('undated',undated);
     $('yrBCE').textContent=undated?'':s.y>0?'公元前':'公元';
     $('yrNumber').textContent=undated?d.reign:civil(s.y);
     $('yrDial').lastElementChild.textContent=undated?'':'年';
     $('yrDial').setAttribute('aria-label',dateOfStop(s)+'，输入年份去全图');
     $('reign').textContent=undated?'年份未详':['again','aid'].includes(s.bank)?'罢仓之年':d.reign;
     const destination=undated?(s.atlasSeat?'回到先前的':'回到首页的')+displayYear(s.atlasSeat?.y??HOME)+'地图，本段年份未详':displayYear(s.y)+'天下图';
     $('outside').title=destination;
     $('outside').querySelector('small').textContent=undated?(s.atlasSeat?'回上次地图':'回首页地图'):'看同年天下图';
     $('outside').setAttribute('aria-label','回到完整年轴，'+destination);
     for(const [i,t] of ticks.entries()){
       const stored=stopTag(s,i);
       const ink=!!pair&&[pair.a,pair.b].some(k=>sayings[k].y===itinerary[i].y);
       const exact=ink?(s.echo==='cargo'?itinerary[i].y===202?'足以委输':'委输不至':itinerary[i].y===-194?'车驾东归':'车驾至洛'):stored;
       const text=t.querySelector('small');
       if(text.textContent!==exact)text.textContent=exact;
       text.dataset.brief=ink?(s.echo==='cargo'?(itinerary[i].y===202?'足以':'不至'):(itinerary[i].y===-194?'东归':'至洛')):briefLabels[savedAt(s,i)];
       t.classList.toggle('inkedLabel',stored!==itinerary[i].tick&&!ink);
       t.classList.toggle('current',i===label);
       t.classList.toggle('present',ink&&i!==label||margin&&itinerary[i].y===-195);
     }
     axis.setAttribute('aria-valuenow',label+1);
     axis.setAttribute('aria-valuetext',dateOfStop(s)+'，'+ticks[label].querySelector('small').textContent+'，第'+(label+1)+'处，共十二处');
     if(!quick&&!initial&&moving()){
       if(newNote){
         const note=marks[2].querySelector('.rivet');
         note.animate?.([{opacity:.12,transform:'scale(.955)'},{opacity:1,transform:'none'}],{duration:288,easing:'cubic-bezier(.16,.78,.2,1)'});
       }
       for(const node of [$('verseAt'),$('glossAt')]){
         node.getAnimations?.().filter(a=>a.id==='inkTouch').forEach(a=>a.cancel());
         node.animate?.([{opacity:.56,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0px)'}],{duration:217,id:'inkTouch',easing:'cubic-bezier(.18,.76,.25,1)'});
       }
     }
   }
   if(!slide)needle.style.left=pct(label);
   position();
   if(!quick){
     $('live').textContent=[dateOfStop(s),d.reign,v.speaker,v.line,v.gloss,margin?'许见于小注。图上另标196年的记载。':chorus?'另见三地年款，长安题在前202年，洛阳与许题在196年。':pair?'同时列出'+pair.stamp.join('年和')+'年。':''].join('。');
   }
 }
 function show(s){
   const on=isBank(s);
   if(!on&&!visible())return false;
   if(slide)finishSlide(true);
   if(on!==!el.hidden){
     desk.classList.toggle('onReach',on);
     for(const node of [$('stage'),desk.querySelector('footer'),$('rollPane'),$('quick')])node.inert=on;
     el.hidden=!on;
   }
   if(!on){cancelPaint();frame=scene=null;signature='';lastGroup=null;cachedDir=0;return false}
   finishDrag();
   desk.classList.remove('reading','following','common','leafing','weighing','inDistrict');
   $('back').hidden=positions.length===0&&!s.echo&&firstView===s.bank;
   $('memo').hidden=$('noticeText').hidden=true;
   renderHere(s,false);
   return true;
 }
 function resize(){
   if(!visible())return;
   if(slide)finishSlide(true);
   finishDrag();measure();position();
 }
 function rewind(){
   if(slide)return finishSlide(true);
   if(!visible())return false;
   if(scene.echo)showNext(bankState(scene.bank,scene),{track:false});
   else if(scene.bank!==stopOf(scene).first)showNext(bankState(stopOf(scene).first,scene),{track:false});
   else if(scene.bank!==firstView)showNext(bankState(),{track:false});
   else fit();
   return true;
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden){finishSlide(true);finishDrag();still()}else resume()});
 window.addEventListener('blur',()=>{finishSlide(true);finishDrag();resume()});
 new MutationObserver(()=>{if(reader.open())still();else resume()}).observe($('folio'),{attributes:true,attributeFilter:['open']});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',()=>{if(visible()){still();paint();resume()}});
 return {show,fit,focusPart,step,resize,rewind,busy:()=>!!slide||crops.busy(),choose:letter,cancel:()=>crops.cancel()||finishSlide(true)};
}
