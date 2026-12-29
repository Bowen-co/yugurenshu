'use strict';
// 岁序. The two scales always share the same ordinal coordinate.
// EPISODES and the map keep the original year-by-year names and plates.
function epochGroups(periods,groups){
 const out=[];
 for(const {name,first,last} of periods){
   if(first<last||out.length&&out.at(-1).last!==first+1)throw Error('年次区间不连续');
   const title=groups.get(name)||name;
   if(out.at(-1)?.name===title)out.at(-1).last=last;
   else out.push({name:title,first,last});
 }
 return out;
}
const horizonGroups=[
 ['先秦',['春秋','战国']],
 ['秦汉',['秦','楚汉','西汉','新','更始','东汉','汉魏']],
 ['魏晋南北朝',['三国','晋吴','西晋','东晋十六国','南北朝']],
 ['隋唐五代',['隋陈','隋','隋末','唐','武周','唐梁之际','五代十国']],
 ['宋辽夏金元',['北宋','南宋','宋元之际','元','元末']],
 ['明清',['洪武','建文','永乐','洪熙','宣德','正统','景泰','天顺','成化','弘治','正德','嘉靖','隆庆','万历','万历末','天启','崇祯','明清之际','顺治','康熙','雍正','乾隆','嘉庆','道光','咸丰','同治','光绪','宣统']]
];
const horizons=epochGroups(EPISODES,new Map(horizonGroups.flatMap(([band,parts])=>parts.map(p=>[p,band]))));
const inHorizon=y=>horizons.findIndex(p=>y<=p.first&&y>=p.last);
function timeBox(y,span,start=y+Math.round(span/2),early=FIRST,late=LAST){
 if(!Number.isInteger(y)||y>early||y<late||!Number.isInteger(span)||span<1||span>early-late)throw Error('时间范围');
 let first=clamp(start,late+span,early);
 if(y>first||y<first-span)first=clamp(y+Math.round(span/2),late+span,early);
 return {first,last:first-span,span};
}
const fullTime=timeBox(FIRST,FIRST-LAST,FIRST);
const timeOf=s=>s?.loupe||fullTime;
const withinTime=(s,y)=>y<=timeOf(s).first&&y>=timeOf(s).last;
const horizontalYear=(s,y)=>(timeOf(s).first-y)/timeOf(s).span;
function regularSpan(){
 return innerWidth<980?50:innerWidth<1510?80:100;
}
function initialYearRange(y,span=regularSpan()){
 return {...timeBox(y,span),automatic:true};
}
function magnified(s,prior){
 if(gSheet(s)){s.loupe={...timeBox(s.y,s.y===1-1070?30:35,s.y===1-1070?1-1055:1-1164),automatic:true,fromEast:true};return s}
 if(heSheet(s)){s.loupe={...timeBox(s.y,20,s.y===1-405?1-395:1-1086),automatic:true,fromEast:true};return s}
 if(duSheet(s)){s.loupe={...timeBox(s.y,6,1-763),automatic:true,fromEast:true};return s}
 if(s.loupe?.span===6)delete s.loupe;
 if(s.y==null){s.loupe=null;return s}
 const manual=Object.hasOwn(s,'loupe'),r=manual?s.loupe:prior?.loupe;
 if(!r||r.automatic){
    // A page turn should move the red year marker. Hold the other
    // dates still across the twenty leaves. A manual window takes precedence.
    if(s.su&&s.roll){s.loupe={...timeBox(s.y,30,1-1075),automatic:true,fromEast:true};return s}
    if(r?.fromEast){s.loupe=initialYearRange(s.y);return s}
    s.loupe=r&&s.y===prior?.y&&s.y<=r.first&&s.y>=r.last?r:initialYearRange(s.y);
    return s;
 }
 let edge=r.first;
 if(!manual&&prior?.loupe&&(s.y>edge||s.y<r.last)&&Math.abs(s.y-prior.y)<=r.span*.5)edge+=s.y-prior.y;
 s.loupe=timeBox(s.y,r.span,edge);
 return s;
}
function enlargement(s){
 return !s.loupe||s.loupe.automatic?'':'@'+addressYear(s.loupe.first)+'.'+s.loupe.span;
}
const viewURL=s=>urlFor(s)+(s.xw||s.gPage||s.cz?'':enlargement(s))+(s.csLife&&s.su?'!life':'');
function openAddress(address){
 const [h,zoom,...extra]=address.split('!')[0].split('@');
 const s=fromHash(h);
 if(address.endsWith('!life')&&Jiu.newScope(s))s.csLife=true;
 if(s.xw||s.gPage||s.cz)return s;if(gSheet(s)||heSheet(s)||duSheet(s))return magnified(s);
 const m=/^((?:ad)?[1-9]\d*)\.(20|30|50|60|80|100)$/.exec(zoom);
 if(s.y!=null&&!extra.length&&m){
   const first=fromDateCode(m[1]),span=+m[2];
   if(first!=null&&first-span>=LAST&&s.y<=first&&s.y>=first-span)return {...s,loupe:timeBox(s.y,span,first)};
 }
 return s.su&&s.roll?magnified(s):{...s,loupe:s.y==null?null:initialYearRange(s.y)};
}
function tickSpacing(n,room){
 const ideal=n/Math.max(1,room/71);
 const pow=10**Math.floor(Math.log10(Math.max(1,ideal)));
 return [1,2,5,10].find(a=>a*pow>=ideal)*pow;
}
// The full timeline is a common spatial index, including during local study.
// Names can be pressed directly. Drag events use the continuous rail underneath.
function makeTimeBrush(current,commit,busy,start,travel,finish){
 const bar=$('entire'),whole=$('whole'),box=$('spanBrush'),host=$('ruler'),btn=$('spanToggle'),row=$('summaryLine');
 const names=$('dynasties'),joint=$('joints');
 const norm=y=>(FIRST-y)/fullTime.span;
 const center=p=>(p.first+p.last)*.5;
 // Include later literary entries, which use a separate index. Land near
 // the middle on a dated map. At this scale prefer a period long enough
 // to contain a twenty-year window. Brief episodes stay fully selectable.
 const recorded=[...new Set([...yearsFor('').map(r=>r.year),...supplement])];
 const stops=horizons.map((p,i)=>{
    const a=i?norm(p.first+.5):0,b=i<horizons.length-1?norm(p.last-.5):1;
    const within=recorded.filter(y=>p.first>=y&&y>=p.last);
    within.sort((x,y)=>Math.abs(x-center(p))-Math.abs(y-center(p))||y-x);
    const dest=p.name==='明清'?1-1607:within.find(y=>era(y).first-era(y).last>=20)??within[0]??Math.round(center(p));
    const e=document.createElement('button');
    e.type='button';
    e.dataset.era=String(i);
    e.style.left=100*a+'%';e.style.width=100*(b-a)+'%';
    e.setAttribute('aria-controls','slide');
    e.innerHTML='<i></i><b>'+esc(p.name)+'</b><i></i>';
    e.title=p.name+' · '+dateRange(p)+'　点选前往'+displayYear(dest);
    e.setAttribute('aria-label',e.title);
    if(i){
       const j=document.createElement('i');
       j.style.left=100*a+'%';joint.append(j);
    }
    names.append(e);return {p,a,b,native:dest,dest,e,n:p.name.length};
 });
 bar.setAttribute('aria-valuemin',-FIRST);bar.setAttribute('aria-valuemax',civil(LAST));
 for(const [el,dest] of [[$('oldest'),FIRST],[$('latest'),LAST]]){
    el.textContent=dest===FIRST?shortYear(dest):civil(dest);
    el.title='前往'+displayYear(dest);el.setAttribute('aria-label',el.title);
    el.onclick=e=>{if(!e.detail)jump(dest)};
 }
 const pair=[$('earlierSlice'),$('laterSlice')];
 let down=null,ext=null,group=-1,prevWidth=0,previousY=null,previousFirst=null,previousSpan=0;
 function page(dir){
   const s=current();if(!s.loupe||down||busy()||$('folio').open)return;
   const y=clamp(s.y-dir*pageStep(s.loupe),LAST,FIRST);
   if(s.y===y)return;
   commit(timeBox(y,s.loupe.span,y+timeOffset(s.loupe,s.y)),y);
 }
 pair.forEach((button,i)=>button.onclick=()=>page(i?1:-1));
 function labelWidth(){
   const w=whole.clientWidth;
   if(!w||w===prevWidth)return;
   prevWidth=w;
   const font=parseFloat(getComputedStyle(names).fontSize);
   const split=stops.some(({a,b,n})=>(b-a)*w<font*(n+.18)*.91);
   const folds={'魏晋南北朝':['魏晋','南北朝'],'隋唐五代':['隋唐','五代'],'宋辽夏金元':['宋辽夏','金元']};
   names.classList.toggle('tight',w<font*32);
   names.classList.toggle('cmFold',split);
   for(const {e,p,a,b,n}of stops){
      // The ink, the tap target and the year ruler share the *same* boundaries.
      const words=split&&folds[p.name]||[p.name],m=Math.max(...words.map(v=>v.length));
      const room=(b-a)*w;
      const spacing=clamp((room/font-m-1.52)/(m+1),0,split?.065:n<3?.36:.11);
      const width=(m+spacing*(m+1))*font;
      const fit=Math.min(1,Math.max(.65,(room-2)/width));
      const type=e.querySelector('b');
      if(type.childElementCount!==words.length){
         type.replaceChildren(...words.map(v=>{const x=document.createElement('em');x.textContent=v;return x}));
      }
      e.style.setProperty('--kern',spacing.toFixed(3)+'em');
      e.style.setProperty('--fit',fit.toFixed(4));
      e.style.setProperty('--offset','0px');
      e.style.setProperty('--extent',width.toFixed(2)+'px');
      e.classList.toggle('spare',room>=width+4.5*font&&w>550);
   }
 }
 let shMode='';
 function paint(range,v){
   const at=current(),city=at?.stay&&!at.shLoose?at.stay:'';
   if(shMode!==city){
      shMode=city;
      const preferred=city==='洛阳'?[202,1-493,1-763]:city==='长安'?[202,1-417,1-757]:[];
      for(const item of stops){
         const {p,e}=item;
         item.dest=preferred.find(y=>p.first>=y&&y>=p.last)??item.native;
         e.title=p.name+' · '+dateRange(p)+'　点选前往'+displayYear(item.dest)+(city&&preferred.includes(item.dest)?'的'+city:'');
         e.setAttribute('aria-label',e.title);
      }
   }
   const y=Math.round(v);
   if(previousSpan!==range.span){
      box.style.width=100*range.span/fullTime.span+'%';previousSpan=range.span;
   }
   if(range.first!==previousFirst){
      box.style.left=100*norm(range.first)+'%';previousFirst=range.first;
   }
   box.firstElementChild.style.left=100*clamp((range.first-v)/range.span,0,1)+'%';
   if(y===previousY)return;
   previousY=y;
   const next=inHorizon(y);
   if(group!==next){
      stops[group]?.e.removeAttribute('aria-current');group=next;
      stops[group]?.e.setAttribute('aria-current','date');
   }
   bar.setAttribute('aria-valuenow',y>0?-y:civil(y));
   bar.setAttribute('aria-valuetext',displayYear(y)+'，'+horizons[group].name+'，'+era(y).name);
 }
 function sync(s){
   if(down)return;
   row.hidden=s.y==null||!s.loupe;
   if(row.hidden)return;
   labelWidth();
   const near=s.loupe.span===20;
   const title=near?'缩小年轴':'放大年轴';
   btn.setAttribute('aria-pressed',String(near));
   btn.querySelector('span').textContent=title;
   btn.setAttribute('aria-label',title);
   btn.title=title+' · 双击上轴或按 Z';
   paint(s.loupe,s.y);
   pair.forEach((button,i)=>{
     const dir=i?1:-1,y=clamp(s.y-dir*pageStep(s.loupe),LAST,FIRST);
     button.disabled=y===s.y;
     button.title=button.disabled?(i?'已到最后一年':'已到第一年'):(i?'往后':'往前')+Math.abs(y-s.y)+'年，'+displayYear(y);
     button.setAttribute('aria-label',button.title);
     button.setAttribute('aria-keyshortcuts',i?'PageDown':'PageUp');
   });
 }
 function toggle(){
   if(busy()||down||$('folio').open)return;
   const s=current(),r=s.loupe;
   if(!r)return;
   let range;
   if(r.span!==20){
      ext={y:s.y,range:r};
      range=timeBox(s.y,20,s.y+Math.round((r.first-s.y)*20/r.span));
   }else{
      const n=ext?.range?.span||regularSpan();
      range=ext&&ext.y===s.y?ext.range:timeBox(s.y,n,s.y+Math.round((r.first-s.y)*n/r.span));
      ext=null;
   }
   commit(range);
 }
 btn.onclick=toggle;
 function jump(y){
   const s=current();
   if(y==null||!s.loupe||busy()||down||$('folio').open)return;
   const area=timeBox(y,s.loupe.span);
   if(s.y!==y||s.loupe.first!==area.first)commit(area,y);
 }
 function update(x){
   const a=down;
   a.lastX=x;
   if(!a.active){
     if(Math.abs(a.start-x)<(a.pointer==='touch'?5:2))return;
     a.active=true;host.classList.add('relocating');whole.classList.add('moving');
     start();
   }
   const y=clamp(Math.round(a.base-(x-a.start)/a.width*fullTime.span),LAST,FIRST);
   if(a.now===y)return;
   a.now=y;
   a.range=timeBox(y,a.span,y+a.bias);
   paint(a.range,y);
   travel(y,a.range);
 }
 function end(undo=false,tap=false){
   if(!down)return false;
   const a=down;down=null;
   if(whole.hasPointerCapture(a.id))whole.releasePointerCapture(a.id);
   host.classList.remove('relocating');whole.classList.remove('moving');
   if(a.active)finish(undo,a.range);
   else if(tap&&!undo){
      if(a.era!=null)jump(stops[a.era]?.dest);
      else{
        // A tap on the existing fiducial shouldn't move it by a few rounded years.
        const delta=Math.abs(a.hover-current().y)*a.width/fullTime.span;
        const y=a.hover>=FIRST?FIRST:a.hover<=LAST?LAST:delta<1.05?current().y:clamp(Math.round(a.hover),LAST,FIRST);
        if(y!==current().y)commit(timeBox(y,a.span),y);
      }
   }
   return true;
 }
 function reflow(){
   labelWidth();
   if(!down)return;
   // A relayout must not turn an uncommitted press into a tap on the
   // label now under it. An active drag keeps its exact window and year.
   if(!down.active){end(true);return}
   const span=bar.getBoundingClientRect().width;
   if(!span)return;
   down.start=down.lastX;down.width=span;down.base=down.now??down.base;
   paint(down.range,down.now??current().y);
   return {range:down.range,y:down.now??current().y};
 }
 new ResizeObserver(labelWidth).observe(whole);
 window.addEventListener('pointerdown',e=>{
   if(replacesStroke(down,e,whole))end();
 },true);
 // The terminal year figures and the gaps either side of the rule
 // share the same continuous pointer stroke as the entire band.
 row.onpointerdown=e=>{
   if(!e.isPrimary||e.button||down||busy()||!current().loupe)return;
   const s=current(),r=bar.getBoundingClientRect(),range=s.loupe;
   const hover=FIRST-(e.clientX-r.left)*fullTime.span/r.width;
   const inside=hover<=range.first&&hover>=range.last;
   const era=e.target.closest('button[data-era]')?.dataset.era;
   down={id:e.pointerId,pointer:e.pointerType,pressed:e.buttons&1,base:inside?s.y:hover,hover,era,top:e.clientY,start:e.clientX,lastX:e.clientX,width:r.width,span:range.span,
     bias:inside?range.first-s.y:Math.round(range.span*.5),now:null,range,active:false};
   e.preventDefault();
   try{whole.setPointerCapture(e.pointerId)}
   catch(err){if(err.name!=='NotFoundError'&&err.name!=='InvalidStateError')throw err}
   whole.classList.remove('keys');
   bar.focus({preventScroll:true});
 };
 window.addEventListener('pointermove',e=>{
   if(down?.id!==e.pointerId)return;
   if(releasedOutside(down,e,whole)){end();return}
   update(e.clientX);
 },{passive:true,capture:true});
 window.addEventListener('pointerup',e=>{
    if(down?.id!==e.pointerId)return;
    update(e.clientX);end(false,Math.abs(e.clientY-down.top)<17);
 },true);
 window.addEventListener('pointercancel',e=>{if(down?.id===e.pointerId)end()},true);
 whole.onlostpointercapture=e=>{if(down?.id===e.pointerId&&releasedOutside(down,e,whole))end()};
 names.addEventListener('click',e=>{
    const label=e.target.closest('button[data-era]');
    if(label&&!e.detail)jump(stops[label.dataset.era]?.dest);
 });
 names.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    const el=e.target.closest('[data-era]');if(!el)return;
    e.preventDefault();e.stopPropagation();
    const to=e.key==='Home'?0:e.key==='End'?stops.length-1:clamp(+el.dataset.era+(e.key==='ArrowRight'?1:-1),0,stops.length-1);
    stops[to].e.focus({preventScroll:true});
 });
 bar.addEventListener('focus',()=>whole.classList.toggle('keys',!down));
 bar.onkeydown=e=>{
   whole.classList.add('keys');
   if(e.altKey||e.metaKey||e.ctrlKey||busy())return;
   const s=current();if(!s.loupe)return;
   const step=e.shiftKey?1:Math.round(s.loupe.span*.5);
   if(e.key==='PageUp'||e.key==='PageDown'){
      e.preventDefault();e.stopPropagation();page(e.key==='PageUp'?-1:1);return;
   }
   const dest={Home:FIRST,End:LAST,ArrowLeft:s.y+step,ArrowRight:s.y-step};
   if(!Object.hasOwn(dest,e.key))return;
   const y=clamp(dest[e.key],LAST,FIRST);
   e.preventDefault();e.stopPropagation();
   commit(timeBox(y,s.loupe.span),y);
 };
 window.addEventListener('blur',()=>end());
 document.addEventListener('visibilitychange',()=>{if(document.hidden)end()});
 return {toggle,sync,paint,page,end,reflow,extent:()=>Math.max(1,prevWidth),panning:()=>!!down};
}
