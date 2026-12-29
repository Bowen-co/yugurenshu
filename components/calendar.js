/* 与古人书 · 博闻 | SPDX-License-Identifier: GPL-3.0-only */
const YearPaper=(function(){
'use strict';
// J16 L1–14
'use strict';
// The ordinal is the distance, in whole years, backwards from AD 1.
// Older bookmarks remain stable. Convert in one place, including dates
// on either side of the era boundary. There is no civil year zero.
const FIRST=722,LAST=1-1911,ALL=FIRST-LAST+1;
const YEARS=Array.from({length:ALL},(_,i)=>FIRST-i);
const civil=y=>y>0?y:1-y;
const unitFor=y=>y>0?'公元前':'公元';
const shortYear=y=>(y>0?'前':'公元')+civil(y);
const displayYear=y=>shortYear(y)+'年';
const addressYear=y=>y>0?String(y):'ad'+civil(y);
const fromDate=(ad,n)=>Number.isInteger(n)&&n>0&&n<=(ad?civil(LAST):FIRST)?(ad?1-n:n):null;
const fromDateCode=s=>s?fromDate(s.startsWith('ad'),+s.replace(/^ad/,'')):null;
const spanText=(a,b)=>shortYear(a)+(a===b?'':'–'+((a>0)===(b>0)?civil(b):shortYear(b)))+'年';
// J22 L2–3
const $=id=>document.getElementById(id);
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
// J22 L5–5
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
// J29 L24–30
function timeBox(y,span,start=y+Math.round(span/2),early=FIRST,late=LAST){
 if(!Number.isInteger(y)||y>early||y<late||!Number.isInteger(span)||span<1||span>early-late)throw Error('时间范围');
 let first=clamp(start,late+span,early);
 if(y>first||y<first-span)first=clamp(y+Math.round(span/2),late+span,early);
 return {first,last:first-span,span};
}
const fullTime=timeBox(FIRST,FIRST-LAST,FIRST);
// J30 L1–306
'use strict';
/* 岁序. Coordinates increase to the right, ordinals decrease. Never infer
   years from pixels twice. Both preview and commit take the same ordinal.
   A page includes the dates at both ends and overlaps the last by 1/3. */
function pageStep(range){return Math.round(range.span*2/3)}
function freeTimeBox(year,span,bias){
 const first=clamp(year+bias,LAST+span,FIRST);
 return {first,last:first-span,span};
}
function roundTimeBox(value,range){
 return timeBox(Math.round(value),range.span,Math.round(range.first));
}
function timeOffset(loupe,y){
 const half=Math.round(loupe.span*.5);
 // Unwind a previous stroke that reached either end. Only reassign the
 // anchor if the clamped window will remain in exactly the same place.
 if(loupe.first===FIRST&&y+half>=FIRST||loupe.last===LAST&&y+half<=LAST+loupe.span)return half;
 return loupe.first-y;
}
function makePaperBand(rail,ticks,pins,words,dates,titles,rank){
 const carrier=$('paperBand');
 let ends=[];
 let w=0,origin=FIRST,span=FIRST-LAST,pitch=0,buffer=0;
 let labels=[],numbers=[],nodes=[],popular=new Set(),focus=null,home=null;
 let active=new Map(),picked=null,showing=null,normal=false,fs=14,caption=16;
 const at=y=>(origin-y)*pitch;
 // A label occupies real paper. Endpoints are aligned inwards, so that
 // overflow clipping never makes e.g. a four digit year into three.
 function labelAt(y,px,fs){
    const ce=y===0,bc=y>0;
    const word=(ce?'公元':bc?'前':'')+civil(y);
    const width=Math.ceil((word.length*.59+(ce?.88:bc?.44:0))*fs)+2;
    const share=y===FIRST?.04:y===LAST?.96:.5;
    const left=px-share*width;
    return {y,x:px,word,width,left,right:left+width,share};
 }
 function tickBand(first,last,fs,large){
    const ratio=large?w<420?48:68:w<440?70:86;
    const per=span/Math.max(2,w/ratio);
    let step=[1,2,5,10,20,25,50,100,200,250,500,1000].find(n=>n>=per)||1000;
    if(!large)step=w<370?500:w<540?400:w<705?250:w<1370?200:100;
    const sub=large?pitch<4?2:1:w<525?100:w<1120?50:25;
    const marks=new Map();
    function add(y){
       if(y>first||y<last)return;
       const p=labelAt(y,at(y),fs),margin=Math.max(7,fs*.75);
       for(const a of marks.values())if(a.left<p.right+margin&&p.left<a.right+margin)return;
       marks.set(y,p);
    }
    [FIRST,LAST,0].forEach(add);
    for(let y=first;y>=last;y--)if(!(civil(y)%step))add(y);
    let ink='';
    for(let y=first;y>=last;y--){
       const u=civil(y),label=marks.get(y);
       if(!label&&u%sub)continue;
       const line=label?'major':u%(large?10:100)===0?'tenth':u%(large?5:50)===0?'fifth':'';
       const tag=label?'<b data-at="'+y+'" style="transform:translateX(-'+Math.round(label.share*100)+'%)">'+label.word+'</b>':'';
       ink+='<i class="'+line+(y===0?' ce':'')+'" style="left:'+at(y).toFixed(3)+'px">'+tag+'</i>';
    }
    ticks.innerHTML=ink;
    numbers=Array.from(ticks.querySelectorAll('b'),el=>{
       const a=marks.get(+el.dataset.at);
       return {...a,el,x:(a.left+a.right)/2,gap:a.width*.5+fs*2+6,covered:false,visible:true};
    });
 }
 function spaced(list,room,size){
    const row=[];
    for(const p of list.slice().sort((a,b)=>rank(a.y)-rank(b.y)||b.y-a.y)){
       if(row.some(t=>t.left<p.right+room&&p.left<t.right+room))continue;
       row.push(p);
       if(row.length===size)break;
    }
    return row.sort((a,b)=>b.y-a.y);
 }
 function plan(fs,large){
    const launch=[];
    if(large&&span!==20){
       // A regular near view is a scale. Dots retain direct access to
       // every dated item. Additional captions appear at the closer step.
       labels=[];popular=new Set();home=null;
    }else if(large){
       // Pack the entire chronology at this scale once. A new date entering
       // the window must not push all the other names along the ruler.
       for(const y of dates){
         const txt=titles.get(y);
         if(!txt)continue;
         const width=Math.ceil(Array.from(txt).length*fs*1.08)+6;
         if(width>w*.64)continue;
         const center=clamp(at(y),at(FIRST)+width/2,at(LAST)-width/2);
         launch.push({y,txt,width,center,left:center-width/2,right:center+width/2});
       }
       const room=clamp(w*.158,64,155);
       labels=spaced(launch,room);
       home={launch,room,year:null};
       popular=new Set(labels.map(a=>a.y));
    }else{
       const room=clamp(w*.071,48,100);
       // Tiny marks are entrances, never a graph of the amount of evidence.
       for(const y of dates)if(at(y)>14&&at(y)<w-14)launch.push({y,left:at(y),right:at(y)});
       popular=new Set(spaced(launch,room).map(({y})=>y));
       labels=[];
    }
 }
 function punctuate(first,last){
    const list=dates.filter(y=>y<=first&&y>=last);
    pins.innerHTML=list.map((y,i)=>{
       const space=Math.min(i?list[i-1]-y:Infinity,i+1<list.length?y-list[i+1]:Infinity)*pitch;
       const scale=space<4?'line':space<8?'small':'round';
       return '<i data-year="'+y+'" data-grain="'+scale+'" class="'+(popular.has(y)?'bead':'')+'" style="left:'+at(y).toFixed(3)+'px"></i>';
    }).join('');
    active=new Map([...pins.children].map(el=>[+el.dataset.year,el]));
 }
 function visible(el,ok){
   if(ok===el.visible)return;
   el.visible=ok;
   if(!ok&&el.el===document.activeElement)$('slide').focus({preventScroll:true});
   el.el.hidden=!ok;
 }
 function engrave(y){
    const rows=labels.filter(a=>a.right>=-buffer*pitch-8&&a.left<=w+buffer*pitch+8);
    // A selected caption gets first claim on the paper, even if it is a
    // less frequent date. Keep it tied to its own notch when close to an end.
    if(y!=null){
       const candidates=home.launch.filter(a=>a.y===y);
       const here=candidates[0];
       home.year=y;
       const left=a=>a.left<0||a.right>w;
       if(here&&(!rows.includes(here)||left(here))){
          const cx=clamp(at(y),here.width/2,w-here.width/2);
          const place={...here,center:cx,left:cx-here.width/2,right:cx+here.width/2};
          for(let i=rows.length-1;i>=0;i--){
             if(rows[i].right+home.room>place.left&&rows[i].left<place.right+home.room)rows.splice(i,1);
          }
          rows.push(place);rows.sort((a,b)=>b.y-a.y);
       }
    }
    // On compact paper leave a place for a date, even when several
    // readings appear together at the closest magnification.
    if(w<346){
       const live=rows.filter(a=>a.left>=-2&&a.right<=w+2);
       if(live.length>1){
          const stay=live.find(a=>a.y===y)||live.sort((a,b)=>rank(a.y)-rank(b.y))[0];
          for(let i=rows.length-1;i>=0;i--)if(live.includes(rows[i])&&rows[i]!==stay)rows.splice(i,1);
       }
    }
    // A close reading still needs two legible dates. A short caption
    // costs only the numbers it would actually cover. Prefer the current
    // title, then the pair of dates furthest apart. The dot stays usable.
    if(y!=null){
       const live=rows.filter(a=>a.left>=-2&&a.right<=w+2);
       const ticks=numbers.filter(n=>n.left>=-4&&n.right<=w+4);
       const free=except=>ticks.filter(n=>!live.some(a=>a!==except&&a.right+11>n.left&&a.left-11<n.right));
       while(live.length>1&&free().length<2){
          let cost=Infinity,omit;
          for(const a of live){
             if(a.y===y)continue;
             const usable=free(a);
             const extent=usable.length>1?usable[0].y-usable.at(-1).y:0;
             const score=-Math.min(2,usable.length)*1e5-extent*100-rank(a.y);
             if(score<cost){cost=score;omit=a}
          }
          if(!omit)break;
          live.splice(live.indexOf(omit),1);
          rows.splice(rows.indexOf(omit),1);
       }
    }
    const old=words.contains(document.activeElement)?document.activeElement.dataset.ruler:null;
    words.innerHTML=rows.map(a=>'<button data-ruler="'+a.y+'" style="left:'+a.center.toFixed(3)+'px;width:'+a.width+'px" aria-label="'+displayYear(a.y)+'，'+esc(a.txt)+'，前往这年"><span>'+esc(a.txt)+'</span></button>').join('');
    nodes=rows.map((a,i)=>({...a,el:words.children[i],visible:true}));
    if(old)focus=+old;
 }
 function build(width,range,reset=true,resize=false){
    w=width;span=range.span;origin=range.first;pitch=w/span;
    const large=span<fullTime.span;
    buffer=large?Math.ceil(span*1.17)+3:0;
    const first=Math.min(FIRST,origin+buffer),last=Math.max(LAST,origin-span-buffer);
    if(reset){
       normal=false;
       rail.classList.remove('floating');
       rail.classList.toggle('detail',large);
    }
    picked=null;showing=null;nodes=[];
    carrier.style.transform='';
    // Renewal during a long coast is geometry only. Reading computed styles
    // here would synchronously lay out the new map beneath every handoff.
    if(reset||resize){
       fs=parseFloat(getComputedStyle(ticks).fontSize);
       caption=parseFloat(getComputedStyle(words).fontSize);
    }
    tickBand(first,last,fs,large);plan(caption,large);punctuate(first,last);
    if(!reset&&normal&&span===20)engrave();
    return numbers;
 }
 function setMode(isMap,y){
    const was=normal;
    normal=Boolean(isMap);
    rail.classList.toggle('nearbyYears',normal);
    rail.classList.toggle('intimate',span===20);
    if(!normal){nodes=[];layout(0,y);return}
    if(span!==20){
       if(words.childElementCount)words.replaceChildren();
       nodes=[];
       layout(0,y);
       return;
    }
    if(!was||!nodes.length||home.year!==y)engrave(y);
    layout(0,y);
    if(focus!=null){
       const a=nodes.find(v=>v.y===focus&&v.visible);
       (a?.el||$('slide')).focus({preventScroll:true});focus=null;
    }
 }
 // At the closest scale a few titles replace nearby year numerals. A
 // cross-reading can instead own captions, using exactly the same lane.
 function reserve(){
    for(const q of ends)q.el.parentElement.remove();
    ends=[];
    const texts=Array.from(words.children).filter(e=>!e.hidden).map(e=>({
       left:parseFloat(e.style.left)-parseFloat(e.style.width)/2,
       right:parseFloat(e.style.left)+parseFloat(e.style.width)/2
    }));
    const clear=[];
    for(const n of numbers){
        const masked=!normal&&texts.some(a=>a.left<n.right+9&&a.right>n.left-9);
        n.el.classList.toggle('spaced',masked);
        if(!masked&&n.visible)clear.push(n);
    }
    // A short window can end between numbered ticks. Give the reader
    // an exact endpoint when two printed dates would otherwise not fit.
    if(clear.length<2&&!rail.classList.contains('sounding')){
       for(const first of [true,false]){
          const y=first?origin:origin-span,x=first?0:w;
          const a=labelAt(y,x,fs);
          a.left=first?0:w-a.width;a.right=a.left+a.width;
          if(clear.some(n=>n.y===y)||[...texts,...clear].some(n=>n.left<a.right+7&&n.right>a.left-7))continue;
          const line=document.createElement('i'),num=document.createElement('b');
          line.className='major fence';line.style.left=x+'px';
          num.dataset.at=y;num.style.transform=first?'none':'translateX(-100%)';
          num.textContent=a.word;line.append(num);ticks.append(line);
          Object.assign(a,{visible:true,el:num,x:a.left+a.width/2});
          clear.push(a);ends.push(a);
          if(clear.length>=2)break;
       }
    }
 }
 function layout(dx,y){
    for(const a of nodes){
       visible(a,a.left+dx>=-2&&a.right+dx<=w+2);
       if(a.y===y||a.el.classList.contains('now')){
          a.el.classList.toggle('now',a.y===y);
          a.el.setAttribute('aria-current',String(a.y===y));
       }
    }
    for(const n of numbers){
        const blocked=normal&&nodes.some(a=>a.visible&&a.right+11>n.left&&a.left-11<n.right);
        visible(n,!blocked&&n.left+dx>=-4&&n.right+dx<=w+4);
        if(normal&&n.spaced!==false){n.el.classList.remove('spaced');n.spaced=false}
        if(!normal)n.spaced=true;
    }
    if(picked!==y){
       (active.get(picked)||pins.querySelector('i.now'))?.classList.remove('now');active.get(y)?.classList.add('now');
       picked=y;
    }
 }
 function move(range,value){
    const y=Math.round(value);
    if(span!==range.span||Math.abs(range.first-origin)>buffer-1){
       build(w,roundTimeBox(value,range),false);
    }
    if(showing==null)rail.classList.add('floating');
    const dx=(range.first-origin)*pitch;
    carrier.style.transform='translate3d('+dx.toFixed(3)+'px,0,0)';
    layout(dx,y);showing=dx;
 }
 function nearest(value,radius,now){
    // Only visible ink has a hit target. A closer date that is deliberately
    // unprinted at this scale must not steal a tap on a displayed mark.
    let best=null,delta=radius;
    for(const [y,el] of active){
       const distance=Math.abs(y-value)*pitch;
       if(distance>delta||el.hidden||y===now||y>origin||y<origin-span)continue;
       if(!buffer&&!popular.has(y)&&!el.matches('.dateAim,.answer,.related,.destination')&&(normal||!el.classList.contains('with')))continue;
       best=y;delta=distance;
    }
    return best;
 }
 return {build,move,mode:setMode,reserve,nearest,peekMarks:()=>numbers.concat(ends)};
}

'use strict';
// Do not interpret a missing mouse bit as a release on its own. WebKit
// can deliver a complete, captured stroke with buttons = 0 from the press
// through release. Only recover from a missed release outside the window
// after seeing the bit go from down to up AND the capture has gone away.
function releasedOutside(stroke,event,control){
 return stroke?.pressed&&event.pointerType==='mouse'&&!(event.buttons&1)&&
   !control.hasPointerCapture?.(event.pointerId);
}
// A fresh primary contact of the same kind replaces an unfinished
// stroke, even if the browser assigned the finger a different ID. Do
// not let a second finger or a simultaneously captured device steal it.
function replacesStroke(stroke,e,owner){
 return stroke?.id!=null&&e.isPrimary&&e.button===0&&
   (stroke.id===e.pointerId||stroke.pointer===e.pointerType||
    owner.hasPointerCapture?.(stroke.id)===false);
}
return Object.freeze({FIRST,LAST,ALL,YEARS,civil,displayYear,shortYear,addressYear,fromDate,fromDateCode,spanText,clamp,timeBox,fullTime,pageStep,freeTimeBox,roundTimeBox,timeOffset,makePaperBand,releasedOutside,replacesStroke});
})();
if(typeof module==='object'&&module.exports)module.exports=YearPaper;
