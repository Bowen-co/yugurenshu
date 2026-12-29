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
// Names live in a separate lane from years and articles. Their *ink*
// can borrow room from a neighbour. The dates and marks never do.
function engraveAges(host,epochs){
 const labels=epochs.map((p,i)=>{
    const mark=document.createElement('i'),word=document.createElement('button');
    mark.hidden=word.hidden=true;
    word.type='button';word.setAttribute('aria-controls','slide');
    word.innerHTML='<b>'+esc(p.name)+'</b>';
    mark.dataset.from=p.first;word.dataset.epoch=i;
    host.append(mark,word);
    return {p,word,mark};
 });
 let em=13,limit=0,at=-1,previous=null;
 return (range,value,width,resize=false)=>{
    if(!width||!range)return;
    const y=Math.round(value),s=range.first,d=width/range.span;
    if(resize||limit!==width){
      em=parseFloat(getComputedStyle(host).fontSize)||13;limit=width;
    }else if(previous&&previous.first===s&&previous.span===range.span&&epochs[at]?.first>=y&&epochs[at]?.last<=y)return;
    previous=range;
    const plan=[],marks=[];
    for(let i=0;i<labels.length;i++){
       const {p,word,mark}=labels[i];
       const a=(s-p.first-.5)*d,b=(s-p.last+.5)*d;
       const active=p.first>=y&&y>=p.last;
       if(active&&at!==i){
          if(at>=0){
             labels[at].word.removeAttribute('aria-current');
             labels[at].word.classList.remove('current');
          }
          host.dataset.era=p.name;at=i;
          word.setAttribute('aria-current','date');
       }
       const tick=a>1&&a<width-1;
       if(mark.hidden===tick)mark.hidden=!tick;
       if(tick){
          mark.style.left=a.toFixed(2)+'px';marks.push({mark,x:a});
       }
       const left=Math.max(0,a),right=Math.min(width,b);
       const len=(p.name.length*1.106+.26)*em;
       if(!active&&(right-left<len+.32*em||left>=right)){
           if(!word.hidden)word.hidden=true;
           continue;
       }
       plan.push({left,right,len,word,p,active,margin:right-left});
    }
    const placed=[];
    plan.sort((a,b)=>Number(b.active)-Number(a.active)||b.margin-a.margin);
    for(const {left,right,len,word,active,p}of plan){
       const mid=(left+right)*.5;
       let lo=len*.5,hi=width-len*.5;
       if(!active){
          lo=Math.max(lo,left+len*.5);hi=Math.min(hi,right-len*.5);
          for(const k of placed){
             const gap=(k.len+len)*.5+em*.62;
             if(k.mid<mid)lo=Math.max(lo,k.cx+gap);
             else hi=Math.min(hi,k.cx-gap);
          }
       }
       const show=hi>=lo;
       if(word.hidden===show)word.hidden=!show;
       if(!show)continue;
       const cx=clamp(mid,lo,hi);
       const dest=clamp(Math.round(s-cx/d),Math.max(p.last,Math.ceil(s-range.span)),Math.min(p.first,Math.floor(s)));
       if(+word.dataset.pick!==dest){
          word.dataset.pick=dest;
          word.setAttribute('aria-label',p.name+'，前往'+displayYear(dest));
          word.title=p.name+' · '+dateRange(p)+'　点选前往'+displayYear(dest);
       }
       placed.push({cx,len,mid});
       word.style.left=cx.toFixed(2)+'px';word.classList.toggle('current',active);
    }
    for(const {mark,x}of marks){
       const hair=placed.some(p=>Math.abs(p.cx-x)<p.len*.5+.18*em);
       mark.classList.toggle('hair',hair);
       mark.classList.toggle('twin',marks.some(k=>k.x!==x&&Math.abs(k.x-x)<em*.63));
    }
    host.classList.toggle('single',placed.length===1&&!marks.length);
 };
}
function makeRuler(current,change,begin,scrub,end,arrow){
 const rail=$('rail'),track=$('slide'),words=$('words'),pins=$('specks'),ticks=$('ticks'),cursor=$('cursor'),running=$('flyingYear'),number=$('number');
 let scope=fullTime,edge=FIRST,length=scope.span;
 const frac=y=>(edge-y)/length,pct=y=>(100*frac(y)).toFixed(4)+'%';
 const focusScale=makeCalendarLens();
 const periods=engraveAges($('ages'),EPISODES);
 const canSee=y=>y<=edge&&y>=edge-length;
 track.setAttribute('aria-valuemin',-FIRST);track.setAttribute('aria-valuemax',civil(LAST));
 let drawKey='',holding=null,over='',lettering='',lastBook='',width=0,numbers=[];
 const source=yearsFor(''),dates=source.map(r=>r.year),withExtra=dates.concat(supplement).sort((a,b)=>b-a);
 const notches=new Map(source.map(r=>[r.year,r.leaf.tick]));
 for(const k of supplement){
   const row=extraPictures.get(k)||banksAt.get(k);
   notches.set(k,row?.tick||(k===-39?'度田次年':'除诽谤罪'));
 }
 notches.set(-38,'光武度田');
 const glass=makeNarrowRule(rail,notches);
 const printDates=[1-1079,1-1607,1-1905,1-1509,1-1663,1-1397,1-1578,1-1867,1-1911,1-1644,1-1776,1-1839,1-1205,1-1313,1-1425,1-1329,1-1374,1-1064,1-1384,1-734,638,1-493,403,1-1070,1-229,1-819,202,1-605,1-953,1-1127,1-1279,1-1082,1-1004,1-1241,1-960,1-1046,1-383,522,81,1-589,1-763,1-907,1-690,1-845,1-618,1-904,1-628,1-792,1-880,1-417,1-311,1-362,1-439,1-534,1-485,1-582,1-208,1-73,127,314,167,1-9,1-25,221,722,684,597,481,350,260,336,307,655,500,546];
 const rank=y=>y===535?1.7:y===-38?2.5:printDates.includes(y)?printDates.indexOf(y):60;
 const atlasMarks=new Map(notches),editionDates=withExtra.slice();
 let paperPlace='';
 const paper=makePaperBand(rail,ticks,pins,words,editionDates,notches,rank);
 function applyPlace(s){
   const extra=CM.map(s);const next=s.stay||(extra?'cmAtlas':'');
   if(paperPlace===next)return;
   paperPlace=next;
   notches.clear();
   for(const [k,t]of s.stay?Guli.dates(s):atlasMarks)notches.set(k,t);
   if(extra)for(const [k,t]of CM.odds)notches.set(k,t);
   editionDates.splice(0,editionDates.length,...(extra?CM.pageYears:next?[...notches.keys()]:withExtra));
   drawKey='';lastBook='';lettering='';
 }
 function rebuild(width){
    numbers=paper.build(width,scope);
 }
 // Use the same physical rule for all periods and countries. Change only
 // the type above the marks. The ink under the finger stays put while dragging.
 // These are date labels, separate from the two physical notches. At
 // timeline scale, AD 9 and AD 12 may be only one pixel apart. In that case
 // print the dates as a group centred above the interval. A shared year
 // needs just one label. Moving between readings cannot rearrange them.
 function pairDates(pair,w,fs){
   const level=Math.max(13,Math.floor(fs*.92));
   const same=pair[0].y===pair[1].y;
   const slots=(same?[pair[0]]:pair).filter(v=>canSee(v.y)).map(({l,y},i)=>{
     const tag=displayYear(y),digits=String(civil(y)).length;
     const size=Math.ceil(level*(digits*.78+(tag.length-digits)*1.11)+7);
     const x=frac(y)*w;
     return {l,tag,y,n:'',level,size,cx:clamp(x,size/2,w-size/2),x,face:same?'both':String(i)};
   }).sort((a,b)=>b.y-a.y);
   if(slots.length===2){
     const [a,b]=slots,gap=Math.max(5,Math.round(level*.38));
     const total=a.size+b.size+gap;
     if(b.cx-a.cx<(a.size+b.size)/2+gap){
       const start=clamp((a.x+b.x-total)*.5,0,w-total);
       a.cx=start+a.size/2;b.cx=start+total-b.size/2;
     }
   }
   return slots;
 }
 // In a geographical index, a date replaces a nearby printed numeral.
 // A long string of close requests never moves the actual year marks.
 function shoreTicks(s,width,fs){
    const list=[],short=width<430;
    const level=clamp(Math.round(fs*.92),short?12:13,17);
    const gap=Math.max(8,Math.round(level*.73));
    const max=Math.max(2,Math.floor(width/(short?61:80)));
    const candidates=strandYears(s).filter(r=>canSee(r.year))
       .sort((a,b)=>Math.abs(a.year-s.y)-Math.abs(b.year-s.y)||b.year-a.year);
    for(const row of candidates){
       if(list.length>=max)break;
       const y=row.year,tag=(y>0?'前':y===0?'公元':'')+civil(y);
       const l=row.list.find(l=>l.key===(s.rollKey||s.k))||row.leaf;
       const size=Math.max(29,Math.ceil((tag.length-.40*String(civil(y)).length)*level+8));
       const x=frac(y)*width;
       const home=clamp(x,size*.5,width-size*.5);
       let cx=home;
       const space=c=>list.every(a=>Math.abs(a.cx-c)>=(a.size+size)*.5+gap);
       if(!space(cx)){
           const alt=[];
           for(const p of list)alt.push(p.cx+(p.y>y?1:-1)*((p.size+size)*.5+gap));
           cx=alt.filter(c=>c>=size*.5&&c<=width-size*.5&&Math.abs(c-x)<13&&space(c)).sort((a,b)=>Math.abs(a-x)-Math.abs(b-x))[0];
           if(cx==null)continue;
       }
       list.push({l,x,y,cx,size,level,tag});
    }
    return list.sort((a,b)=>a.x-b.x);
 }
 function labelRule(s,width){
 if(s.stay){
    rail.classList.remove('foldMarks','sounding','studying','signed','readingPair','lit');
    rail.classList.add('survey');
    track.setAttribute('aria-description','按'+s.stay+'选年。左右键逐年，上下键换选文，拖动只换地图。');
    for(const p of pins.children){p.hidden=false;p.classList.remove('answer','related','destination');p.classList.add('with')}
    paper.mode(true,s.y);lastBook=null;over=null;paper.reserve();return;
 }
   const study=s.roll&&s.issue||onEssay(s)&&!s.strand,heard=listening(s);
   const shore=strandName(s);
   const held=shore?null:decodeSide(s.pin);
   const joined=s.roll&&!held&&!shore&&!study;
   rail.classList.toggle('foldMarks',!!joined);
   rail.classList.toggle('survey',generalCalendar(s));
   for(const p of pins.querySelectorAll('i'))p.hidden=Folk.scope(s)?!Folk.dates.has(Number(p.dataset.year)):s.su?!duEpoch(s).has(Number(p.dataset.year)):supplement.includes(Number(p.dataset.year))&&!(generalCalendar(s)||s.roll&&!s.issue&&unrollIndex(s).some(l=>l.year===Number(p.dataset.year)));
   rail.classList.toggle('sounding',!!shore);
   rail.classList.toggle('studying',!!study);
   if(study)track.setAttribute('aria-description','刑罚的轻重，左右键逐年，上下键在题内换读。'+(s.roll?'点图名改按地方选文。':'拖动年轴回到地图。'));
   else if(heard)track.setAttribute('aria-description','实情从哪来。上下键沿着这个题目换读，拖动年轴回到地图。');
   else if(shore)track.setAttribute('aria-description','按'+shoreLabel(s)+'索引选文，左右键仍可逐年');
   else if(joined)track.setAttribute('aria-description','左右键逐年，上下键逐则，同一年可有多则');
   else if(generalCalendar(s))track.setAttribute('aria-description','拖动年轴换年。按住往上提，再左右移动可逐年细看。');
   else track.removeAttribute('aria-description');
   indicateHeld(s);
   const home=byKey(s.k),name=shore||s.n||home?.names[0];
   const near=shore?[]:s.span?s.span.map(k=>byKey(k).year):echoes(home).map(t=>t.there.l.year),marks=new Set(indexFor(name));
   // Held captions are keyed by the two texts. The active face changes the
   // cursor only. Use the same priorities on the way back and on reload.
   if(shore){marks.clear();for(const row of strandYears(s))marks.add(row.year)}
   const preferred=y=>held?2:s.open&&y===s.y?-1:near.includes(y)?0:marks.has(y)&&lens(name,y)?.names.includes(name)?1:2;
   const chosen=[],full=width>=1240;
   const rankHome=y=>width<415?[1-734,638,403,1-229,1-493,127].includes(y)?[1-734,638,403,1-229,1-493,127].indexOf(y):10+rank(y):rank(y);
   const fs=parseFloat(getComputedStyle(words).fontSize)||16;
   const pad=width<325?4:full?Math.min(21,width*.015):Math.max(8,width*.018);
   // When two dates belong to the reading on the map, give the labels
   // short parallel verbs. A label must always sit over its own notch.
   // Every date also has a direct target in the date picker.
   const personal=pairAt(s);
   const links=s.tide||held||shore||joined||study||heard?[]:inscriptions(s);
   const linked=links.every(t=>canSee(t.l.year))?links:[];
   const options=held?(personal||nearbyVerses(held)):[];
   const offers=new Map();
   for(const v of options)if(!offers.has(v.y)&&(v.y!==held.y||personal))offers.set(v.y,v);
   rail.classList.toggle('signed',!!held);
   rail.classList.toggle('readingPair',!!linked.length);
   // A proportional position is preserved even for densely clustered years.
   if(linked.length){
     const tags=linked.slice().sort((a,b)=>b.l.year-a.l.year);
     for(const level of [fs,Math.max(13,Math.round(fs*.88))]){
       const pair=tags.map(({l,tag})=>{
         const x=frac(l.year)*width,size=Math.ceil(tag.length*1.064*level)+(width<320?1:3);
         return {l,tag,x,y:l.year,size,cx:clamp(x,size/2-4,width-size/2+4),level,n:''};
       });
       const [a,b]=pair,space=width<320?6:Math.max(7,level*.59);
       let deficit=(a.size+b.size)*.5+space-(b.cx-a.cx);
       if(deficit>0){
         const moveA=Math.min(a.cx-a.size/2+4,a.cx-a.x+a.size/2-3);
         const moveB=Math.min(width+4-b.size/2-b.cx,b.x+b.size/2-3-b.cx);
         if(moveA+moveB<deficit)continue;
         const move=clamp(deficit*.5,Math.max(0,deficit-moveB),moveA);
         a.cx-=move;b.cx+=deficit-move;
       }
       chosen.push(a,b);break;
     }
   }
   if(personal)chosen.push(...pairDates(personal,width,fs));
   else if(held){
     for(const [y,v] of offers){
       if(!canSee(y))continue;
       const x=frac(y)*width;
       const title=trailTitle(held,v);
       const level=Math.max(13,Math.round(fs*(title.length>5?.83:.94)));
       const size=Math.ceil(title.length*1.08*level+5),cx=clamp(x,size*.5-4,width-size*.5+4);
       if(chosen.some(d=>Math.abs(d.cx-cx)<(size+d.size)*.5+pad))continue;
       chosen.push({l:v.l,y,cx,n:'',size,tag:title,level});
     }
   }
   if(study)chosen.push(...studyCaptions(s,width,fs,frac,canSee));
   if(shore)chosen.push(...shoreTicks(s,width,fs));
   if(joined)chosen.push(...tideRollStamps(s,width,fs,frac,canSee));
   if(heard)chosen.push(...hearingLabels(s,width,fs,frac,canSee));
   // Keep the same landmarks while scrubbing.
   const calendar=generalCalendar(s);
   // The upper scale reserves one shared row for numerals and captions.
   const free=(calendar||s.tide&&!s.roll&&!held&&!shore)&&!linked.length&&!study&&!heard&&
      (!s.tide||!s.loupe)&&!isLocal(s)&&!s.facing&&!s.studyMap&&!s.treaty;
   const fieldPriority=y=>calendar&&y===s.y?-6:preferred(y);
   if(free){
     track.setAttribute('aria-description','轻点选年，拖红菱逐年移动，左右拖动刻度翻看前后。双击'+
       (scope.span===20?'缩小':'放大')+'。完整年轴在下方。');
   }
   const poemPage=tideOf(s);
   if(poemPage&&canSee(s.y)){
      const word=poemPage.tick,sz=Math.ceil(word.length*fs*1.08+5);
      const x=frac(s.y)*width;
      chosen.push({l:{tick:word},y:s.y,cx:clamp(x,sz*.5-4,width-sz*.5+4),n:'',size:sz});
   }
   const selected=free||heard||study||shore||joined||linked.length||personal||poemPage?[]:
      (generalCalendar(s)||joined?withExtra:dates).filter(y=>canSee(y)&&!(joined&&(banksAt.has(y)||extraPictures.has(y))&&supplement.includes(y))).sort((a,b)=>fieldPriority(a)-fieldPriority(b)||rankHome(a)-rankHome(b)||b-a);
   for(const y of selected){
     if(!held&&chosen.length>=Math.max(1,Math.floor(width/169)))break;
     if(chosen.some(d=>d.y===y))continue;
     const l=generalCalendar(s)&&extraPictures.has(y)?extraPictures.get(y):generalCalendar(s)&&banksAt.has(y)&&supplement.includes(y)?{names:[],tick:banksAt.get(y).tick}:(generalCalendar(s)||joined)&&[-38,...supplement].includes(y)?{...heardAt(y),names:[],tick:y===-38?'光武度田':y===-39?'度田次年':'除诽谤罪'}:
       s.roll&&s.y===y&&leafInRoll(s)||(held?lens('',y):meeting(s,y).leaf);
     const tag=l.tick,n=!shore&&full&&l.names[0]?.length===1&&isPresent(l.names[0],y)&&!tag.includes(l.names[0])?l.names[0]:'';
     const size=Math.ceil((tag.length*1.06+(n?1.65:0))*fs+(width<325?2:5));
     const x=frac(y)*width,cx=clamp(x,size*.5-4,width-size*.5+4);
     if(chosen.some(d=>Math.abs(d.cx-cx)<(size+d.size)*.5+pad))continue;
     chosen.push({l,y,cx,n,size});
   }
   const html=study||shore||joined?chosen.map(dateStamp).join(''):chosen.sort((a,b)=>b.y-a.y).map(({l,y,cx,n,size,level,tag,face})=>
    `<button data-ruler="${y}"${face?' data-face="'+face+'"':''}${tag?' class="inked"':''} style="left:${cx.toFixed(2)}px;width:${size}px${level?';font-size:'+level+'px':''}" aria-label="${displayYear(y)}，${tag&&!face?esc(tag)+'，':''}${esc(face==='both'?'同年两处':l.tick)}，前往这年">${n?'<small>'+esc(n)+'</small>':''}<span>${esc(tag||l.tick)}</span></button>`).join('');
   const focus=words.contains(document.activeElement)?document.activeElement.dataset.ruler:null;
   paper.mode(Boolean(free),s.y);
   if(free)lastBook=null;
   else if(lastBook!==html){
     words.innerHTML=html;lastBook=html;
     if(focus)(words.querySelector('[data-ruler="'+focus+'"]')||track).focus({preventScroll:true});
   }
   for(const b of pins.children){
     const k=Number(b.dataset.year);
     b.classList.toggle('with',study?weightsAt.has(k):held?k===held.y:marks.has(k));
     b.classList.toggle('answer',study?false:held?offers.has(k)&&k!==held.y:near.includes(k)&&k!==s.y);
     b.classList.toggle('destination',linked[1]?.l.year===k);
   }
   paper.reserve();
   over=null;mark('');
 }
 function mark(n){
 if(current().stay)return;
   if(n===over)return;
   over=n;
   const ts=tidalPlaces.get(n);
   const set=n&&(hasCase(n)||ts)&&!current().strand?new Set([...indexFor(n),...(ts||[]).map(t=>1-t.d)]):n&&hasCase(n)?new Set(indexFor(n)):null;
   if(set&&current().strand){
     const v=current(),allowed=(possibleMate(v,n)||rollMate(v,n))?.grouped||strandYears(v);
     const years=new Set(allowed.map(r=>r.year));
     for(const y of set)if(!years.has(y))set.delete(y);
   }
   rail.classList.toggle('lit',!!set);
   for(const b of rail.querySelectorAll('[data-year],[data-ruler]')){
    b.classList.toggle('related',!!set&&set.has(Number(b.dataset.year||b.dataset.ruler)));
   }
 }

 // Separate the geometric position from the civil year. One year may span
 // a fraction of a pixel or several pixels. Avoid any read of layout in move.
 const route=YEARS.map(y=>({sheet:plate(y),era:era(y),band:inHorizon(y)}));
 let year=null,sheet=null,eraIndex=-1;
 function position(x){
   cursor.style.transform='translate3d('+x+'px,0,0)';
   running.style.setProperty('--shift',clamp(x,32,width-32)-x+'px');
   for(const n of numbers){
     const cover=scope===fullTime&&!!holding&&Math.abs(n.x-x)<n.gap;
     if(n.covered===cover)continue;
     n.covered=cover;
     n.el.style.visibility=cover?'hidden':'';
   }
 }
 function calendar(y,resize=false){
   const wj=y===current().y&&current().quay;
   const local=(isLocal(current())||!!current().studyMap||!!wj)&&y===current().y,prevLocal=$('period').dataset.district==='true';
   const folio=wj?wj.type==='river'?'粮道示意':'诗史并读':local&&isFord(y)&&current().studyMap?fordCredit(current().studyMap):'';
   if(y===year&&!resize&&local===prevLocal&&($('period').dataset.ford||'')===folio)return;
   if(folio)$('period').dataset.ford=folio;else delete $('period').dataset.ford;
   year=y;
   const entry=route[FIRST-y],ep=EPISODES.indexOf(entry.era);
   number.textContent=civil(y);
   if(number.classList.contains('thousand')!==(y<=1-1000))number.classList.toggle('thousand',y<=1-1000);
   running.textContent=shortYear(y);
   const prefix=unitFor(y);
   if($('prefix').textContent!==prefix)$('prefix').textContent=prefix;
   $('date').setAttribute('aria-label',prefix+civil(y)+'年，前往某年');
   rail.dataset.year=y;
   track.setAttribute('aria-valuenow',y>0?-y:civil(y));
   track.setAttribute('aria-valuetext',prefix+civil(y)+'年，'+entry.era.name);
   const cut=!!seamDepth(y);
   $('period').dataset.district=String(local);
   if(local)$('period').title='查看本页的图示或来处';
   if(local){
     $('period').classList.remove('joint','tideScale');
     const house=!!current().studyMap&&isHearth(y),rolls=house&&civil(y)>362;
     $('range').textContent=rolls?'选文':'今地形';
     $('rangeMode').textContent=rolls?'登记示意':'方位示意';
     $('period').setAttribute('aria-label',rolls?'登记办法示意。查看读图依据':current().studyMap?'局部图解，地形水系取今。查看方位依据':'今地形与今水系，四地方位示意。查底图与里数的出处');
     $('desk').dataset.source=rolls?'WYG':'NCEI';
     if(wj){
       $('range').textContent=wj.type==='poem'?'年条与诗':'写意图解';
       $('rangeMode').textContent='回到舆图';
       $('period').setAttribute('aria-label',wj.type==='poem'?'年轴标史书，《御定全唐诗》本条未署年。回到舆图':'图解示意，回到这一年舆图');
       $('desk').dataset.source='WYG';
     }else if(folio){
       const geo=folio==='方位示意';
       $('range').textContent=geo?'今地形':'据文';
       $('rangeMode').textContent=folio;
       $('period').setAttribute('aria-label',(geo?'今地形与今水系，':'据选文绘制，')+folio+'。查看读图依据');
       $('desk').dataset.source=geo?'NE':y===638?'KR1e0001':'WYG';
     }
   }else if(prevLocal||sheet!==entry.sheet||$('period').classList.contains('joint')!==cut){
     sheet=entry.sheet;
     const label=plateName(sheet);
     $('period').classList.toggle('joint',cut);
     $('range').textContent=cut?label:(sheet.tide?label.replace('公元',''):label)+'图';
     $('period').classList.toggle('tideScale',!!sheet.tide);
     const towns=sheet.id==='s_tang_d2';
     $('banner').querySelector('i').textContent=towns?'分镇':'舆图';
     const mode=cut?'参看':sheet.id==='s_yuan_a'?'分绘':sheet.kj?'分期示意':['s_yuan','s_yuan_1335','s_ming_a','s_ming_1409'].includes(sheet.id)?'合图':sheet.hw&&sheet.group==='yuan'?'势力':towns?'分镇':y<1-589&&[618,621,755,757,848,881].includes(1-sheet.fromBCE)?'合图':'示意';
     $('rangeMode').textContent=cut?'参看':'对照';
     $('period').dataset.mode=mode;
     $('period').title=mode+' · 核年次，比较前后两幅图';
     $('period').setAttribute('aria-label',label+'政域示意，'+geographyOf(sheet)+(cut?'，三图参看，斜纹处画法有出入':'')+'，查看图源与年次，对照前后两幅图');
     $('desk').dataset.source=sheet.sourceId;
   }
   if(eraIndex!==ep||resize){
     eraIndex=ep;
     $('desk').dataset.era=entry.era.name;
     const divided=entry.era.name==='东晋十六国';
     $('fellows').hidden=!divided;
     $('atEra').textContent=divided?'东晋':entry.era.name;
   }
 }
 function draw(s,fast=false){
 applyPlace(s);
   if(fast&&duPreview(s)){
      brush.paint(s.loupe,s.y);
      calendar(s.y);
      return;
   }
   // A press on a printed title can hold a year without advancing it.
   // Switch the map credit on that very press, including a stationary one.
   if(fast&&!s.open&&!isLocal(s)&&(holding||brush.panning())&&$('period').dataset.district==='true'){
     calendar(s.y);
     return;
   }
   if(!fast&&s.roll)focusScale.prepare(s);
   if(!holding&&!brush.panning()){
     scope=timeOf(s);edge=scope.first;length=scope.span;
     brush.sync(s);
   }
   const w=rail.getBoundingClientRect().width,h=rail.clientHeight,k=w+'/'+h+'/'+edge+'/'+length,resize=drawKey!==k;
   if(!w)return;
   if(!holding)cool();
   if(resize){
     drawKey=k;width=w;rebuild(width);lettering='';
   }
   const context=(s.loupe?s.y+'/':'')+(s.tide?'tide/'+s.tide+'/'+s.y:s.y<1-907&&!s.roll&&!s.strand&&!s.pin?'estuary/'+s.y:isLocal(s)?'four'+s.y:listening(s)?'hear'+s.y:s.roll?['roll',s.issue,s.strand,s.partner,s.y,s.rollKey,s.su,s.pin].join('/'):s.strand?['shore',s.strand,s.partner,s.y,s.k,s.pin].join('/') :s.pin?[s.pin,s.match].join('~'):s.open?[s.y,s.n,s.k,s.from,s.span].join('/'):s.y===-38||s.y<1-280&&JIN.has('K'+civil(s.y))?'map'+s.y:'map');
   if((!fast||resize)&&lettering!==context){
     labelRule(s,w);lettering=context;
   }
   if(brush.panning()||holding&&!resize)return;
   periods(scope,s.y,width,resize);
   calendar(s.y,resize);
   position(frac(s.y)*width);
   if(fast)return;
   const {older,later}=s.stay?Guli.turns(s):isLocal(s)||listening(s)?specialTurns(s):s.roll?{}:onEssay(s)&&!s.strand?studyShift(s):CM.map(s)?CM.next(s.y):atlasTurns(s,s.y);
   for(const [n,e] of [['prev',older],['next',later]]){
     const el=$(n);
     // The margin of the roll advances a text. The controls at the
     // date instead advance exactly one year, including unsampled years.
     if(s.roll){
       const earlier=n==='prev',y=s.y+(earlier?1:-1);
       const enabled=y>=LAST&&y<=FIRST;
       const label=enabled?(earlier?'往前一年，':'往后一年，')+displayYear(y):earlier?'已到年轴的第一年':'已到年轴的最后一年';
       const passage=gSheet(s)&&!gYears.has(y)||heSheet(s)&&!heYear.has(y)||duSheet(s)&&!duDates.has(y)?'收卷，打开'+displayYear(y)+'地图':label;
       el.disabled=!enabled;el.setAttribute('aria-label',passage);el.title=passage;
       el.dataset.to=enabled?y:'';
       continue;
     }
     const label=CM.map(s)?CM.direction(e,n==='next'):e?(e.mark?'刑罚的轻重 · ':s.strand?shoreLabel(s)+' · ':'')+displayYear(e.year)+'　'+(e.mark||e.leaf.tick):(n==='prev'?'没有更早的记载':'没有更晚的记载');
     el.disabled=!e;el.setAttribute('aria-label',label);el.title=label;
     el.dataset.to=e?.year??'';
   }
   for(const c of rail.querySelectorAll('[data-year],[data-ruler]')){
     const on=Number(c.dataset.year||c.dataset.ruler)===s.y;
     c.classList.toggle('now',on);
     if(c.dataset.ruler)c.setAttribute('aria-current',String(on));
   }
   if(over)mark('');
 }
 // Hit testing belongs to the press, never to a moving finger. A drag
 // starting on a word can cross any number of words without latching.
 function target(e,r,line){
   const {clientX:x,clientY:y}=e;
   const age=e.target.closest('#ages button');
   if(age&&!age.hidden)return +age.dataset.pick;
   const w=e.target.closest('[data-ruler]');
   const finger=e.pointerType==='touch';
   if(w){
     const a=w.getBoundingClientRect();
     if(x>=a.left-1&&x<=a.right+1)return Number(w.dataset.ruler);
   }
   const radius=finger?7:4.5;
   if(Math.abs(line-y)>radius+1)return null;
   return paper.nearest(edge-(x-r.left)*length/r.width,radius,year);
 }
 let hoverBox=null,hot=null;
 function cool(keep=false){
   if(!keep)glass.hideText();
   if(hot)hot.classList.remove('hot');
   hot=null;
   rail.classList.remove('onDot');
 }
 function hoverPin(e){
   if(e.pointerType!=='mouse'||e.buttons||brush.panning())return;
   if(!hoverBox)hoverBox={r:rail.getBoundingClientRect(),line:ticks.getBoundingClientRect().top};
   const {r,line}=hoverBox;
   const free=rail.classList.contains('broad')||rail.classList.contains('nearbyYears');
   const tag=e.target.closest('[data-ruler]');
   const key=Math.abs(e.clientY-line)<6||tag?target(e,r,line):null;
   if(tag||e.target.closest('#ages button')||Math.abs(e.clientY-line)>8){cool();return}
   // A date appears in place of nearby numerals only after the mouse
   // rests. A passing pointer must not make the ruler blink or open text.
   if(free){
      if(hot&&Number(hot.dataset.year)!==key)cool(true);
      if(key!=null&&!hot){
         hot=pins.querySelector('[data-year="'+key+'"]');
         hot?.classList.add('hot');
         rail.classList.toggle('onDot',!!hot);
      }
      const x=clamp(e.clientX-r.left,0,r.width);
      const pick=key==null?edge-Math.round(x*length/r.width):key;
      const near=Math.abs(frac(year)*r.width-x)<10&&Math.abs(e.clientY-line)<10;
      if(near){cool();return}
      glass.peek(pick,key!=null,frac(pick)*r.width,r.width,paper.peekMarks(),scope!==fullTime);
      return;
   }
   if((hot?.dataset.year||'')===String(key??''))return;
   cool(key!=null);
   if(key!=null){
     hot=pins.querySelector('[data-year="'+key+'"]');
     hot?.classList.add('hot');
     rail.classList.toggle('onDot',!!hot);
     if(hot&&scope===fullTime&&generalCalendar(current()))glass.hover(key,frac(key)*width,width,numbers);
     else glass.hideText();
   }
 }
 rail.onpointerleave=()=>{hoverBox=null;cool()};
 // Follow the same motion on the large rule, the map, the date and
 // the overview. Only the live transform is fractional. One release,
 // one integer date, one undo. No timer runs after the hand leaves.
 function revealAt(a,v,r){
   a.value=v;a.range=r;
   paper.move(r,v);
   const x=clamp((r.first-v)/r.span,0,1)*a.width;
   cursor.style.transform='translate3d('+x.toFixed(3)+'px,0,0)';
   const y=Math.round(v);
   brush.paint(r,v);
   periods(r,v,a.width);
   if(current().roll)focusScale.offset(v,y);
   if(y!==year){calendar(y);scrub(y,route[FIRST-y].sheet)}
 }
 function slideUnder(a,x){
   const n=a.initial.span;
   const delta=(x-a.startX)*n/a.width;
   if(a.kind==='needle'){
      // Picking up the red diamond holds its offset from the pointer.
      // Push to the edge and wait to pull in years beyond the page.
      const u=clamp(a.anchor+delta,0,n);
      const left=clamp(a.initial.first+a.extra,LAST+n,FIRST);
      a.extra=left-a.initial.first;
      revealAt(a,left-u,{first:left,last:left-n,span:n});
   }else{
      // Dragging paper to the left reveals the later, right-hand dates.
      const raw=a.base+delta+a.extra,v=clamp(raw,LAST,FIRST);
      if(raw!==v)a.extra+=v-raw;
      revealAt(a,v,freeTimeBox(v,n,a.bias));
   }
 }
 function edgeOff(a){
   clearTimeout(a.wait);cancelAnimationFrame(a.frame);
   a.direction=0;a.frame=null;a.wait=null;
   rail.removeAttribute('data-coast');
 }
 function edgeOn(a,x){
   const dx=x-a.left,inset=clamp(a.width*.022,7,17);
   const dir=dx<inset?-1:dx>a.width-inset?1:0;
   if(!dir||dir*(x-a.x)<10||Math.abs(a.lastY-a.top)>126){
     if(a.direction)edgeOff(a);
     return;
   }
   if(a.direction===dir)return;
   edgeOff(a);
   a.direction=dir;rail.dataset.coast=dir<0?'left':'right';
   a.wait=setTimeout(()=>{
      let last=performance.now();
      const drift=t=>{
         if(holding!==a||dir!==a.direction)return;
         const dt=clamp(t-last,0,48);last=t;
         const sign=(a.kind==='needle'?-1:1)*dir;
         const remain=sign===1?FIRST-a.value:a.value-LAST;
         if(remain<.00001){edgeOff(a);return}
         const dist=Math.max(0,a.left-a.lastX,a.lastX-a.left-a.width);
         a.extra+=sign*dt*.001*a.initial.span*(.34+Math.min(.45,dist/134));
         const before=a.value;slideUnder(a,a.lastX);
         if(before===a.value&&dt>0&&a.kind==='needle'){edgeOff(a);return}
         a.frame=requestAnimationFrame(drift);
      };
      if(holding===a&&dir===a.direction)a.frame=requestAnimationFrame(drift);
   },345);
 }
 function aimAtPress(a){
   if(a.kind==='needle')return a.base;
   return a.target??(a.initial.first-Math.round(clamp((a.x-a.left)/a.width,0,1)*a.initial.span));
 }
 function zoomGesture(a,x,vertical){
   a.distance=Math.max(a.distance,Math.abs(a.x-x));
   if(!a.advanced){
     // A deliberate upward pickup still magnifies individual years on a
     // narrow phone. Never convert an established pan into another gesture.
     const lift=a.top-vertical>(a.finger?41:32)&&a.distance<=(a.finger?11:7)&&generalCalendar(current());
     if(!lift&&a.distance<(a.finger?6:3))return;
     if(lift){
        const picked=aimAtPress(a);
        a.closeUp={x,year:picked,stride:clamp(Math.round(a.width/a.initial.span*1.6),a.finger?17:14,35)};
        a.bias=timeOffset(a.initial,picked);
     }
     a.advanced=true;
     $('desk').classList.add('scrub');
     rail.classList.add(a.kind==='needle'||lift?'pulling':'turning');
     begin();focusScale.start(current());
     if(lift)glass.open(a.width,a.closeUp.stride);
   }
   if(a.closeUp){
     const hand=a.closeUp,value=clamp(hand.year-(x-hand.x)/hand.stride,LAST,FIRST);
     revealAt(a,value,freeTimeBox(value,a.initial.span,a.bias));
     glass.update(value);
     return;
   }
   if(a.direction&&a.lastDrag!=null&&a.direction*(x-a.lastDrag)<0){
     edgeOff(a);
   }
   a.lastDrag=x;
   slideUnder(a,x);edgeOn(a,x);
 }
 let recent=null;
 function again(a,e){
   const p=recent;
   const next=e&&a.distance<=(a.finger?6:3)&&Math.abs(a.top-e.clientY)<(a.finger?10:5);
   recent=next?{time:e.timeStamp,x:e.clientX,y:e.clientY,device:a.pointer,lens:!!current().loupe}:null;
   if(!next||!p||p.device!==a.pointer||p.lens!==recent.lens||e.timeStamp-p.time>345||
      Math.hypot(p.x-e.clientX,p.y-e.clientY)>(a.finger?17:5))return;
   recent=null;
   brush.toggle();
 }
 function leavePaper(a,cancel,e){
   if(!cancel&&e&&(e.clientX!==a.lastX||e.clientY!==a.lastY))zoomGesture(a,e.clientX,e.clientY);
   edgeOff(a);holding=null;
   if(a.closeUp)glass.close();
   if(rail.hasPointerCapture?.(a.id))rail.releasePointerCapture(a.id);
   rail.classList.remove('turning','pulling');
   $('desk').classList.remove('scrub','fine');
   if(!a.advanced){
     if(!cancel&&e&&Math.abs(a.top-e.clientY)<(a.finger?18:13)){
       if(a.caption!=null&&kjToLeaf(+a.caption)){recent=null;return}
       const k=aimAtPress(a);
       if(k!==a.base)pickYear(k);
       again(a,e);
     }
     return;
   }
   drawKey='';recent=null;
   end(cancel,roundTimeBox(a.value,a.range),year);
 }
 // The printed date doubles as a fine control. A tap opens the existing
 // year field; only a deliberate horizontal drag enters relative mode.
 // No snapping, extra ruler, caption, or history entry per pointer sample.
 const dial=$('date');
 let grip=null,muted=false,inertia=0;
 const stopFine=cancel=>{
   if(holding?.fine)stop(cancel);
   grip=null;
 };
 function beginFine(which,id){
    const r=rail.getBoundingClientRect();
    holding={fine:which,id,pointer:grip?.pointer,left:r.left,width:r.width,base:current().y,value:current().y};
    hoverBox=null;cool();mark('');
    rail.classList.remove('keyed');
    $('desk').classList.add('scrub','fine');
    begin();focusScale.start(current(),true);
    if(scope!==fullTime)holding.bias=timeOffset(scope,holding.base);
    else if(which==='drag'&&generalCalendar(current()))glass.open(width,grip.stride);
 }
 function fineYear(f){
    const y=clamp(Math.round(f),LAST,FIRST);
    holding.value=clamp(f,LAST,FIRST);
    if(scope!==fullTime){
       revealAt(holding,holding.value,freeTimeBox(holding.value,scope.span,holding.bias));
       return;
    }
    position(clamp(frac(holding.value),0,1)*width);
    if(current().roll)focusScale.offset(holding.value);else glass.update(holding.value);
    if(year!==y){calendar(y);scrub(y,route[FIRST-y].sheet)}
 }
 dial.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0||holding||brush.panning())return;
   muted=false;
   grip={id:e.pointerId,pointer:e.pointerType,pressed:e.buttons&1,x:e.clientX,y:e.clientY,stride:e.pointerType==='touch'?10:8};
   captureControl(dial,e);
 });
 const fineDrag=e=>{
   if(!grip||grip.id!==e.pointerId)return;
   const dx=e.clientX-grip.x;
   if(!holding){
     if(Math.abs(dx)<5||Math.abs(dx)<Math.abs(e.clientY-grip.y)*.64)return;
     muted=true;
     beginFine('drag',e.pointerId);
   }
   if(holding.fine==='drag'){
     e.preventDefault();fineYear(holding.base-dx/grip.stride);
   }
 };
 window.addEventListener('pointermove',e=>{
   if(grip?.id!==e.pointerId)return;
   if(releasedOutside(grip,e,dial)){stopFine(false);return}
   fineDrag(e);
 },true);
 window.addEventListener('pointerup',e=>{
    if(grip?.id===e.pointerId){
      fineDrag(e);
      stopFine(false);
    }
 },true);
 dial.addEventListener('lostpointercapture',e=>{
   if(e.pointerId===grip?.id&&releasedOutside(grip,e,dial))stopFine(false);
 });
 dial.addEventListener('click',e=>{
   if(e.detail&&muted){e.preventDefault();e.stopImmediatePropagation()}
   muted=false;
 },true);
 // One trackpad run is one visit. Ticks from a notched mouse move one
 // year. Momentum never carries past an endpoint or into another action.
 let residue=0,when=-Infinity,lastSurface=null;
 function roll(e){
   if(brush.panning()||e.ctrlKey||e.metaKey||e.altKey||grip||holding&&holding.fine!=='wheel'||$('folio').open)return;
   const side=Math.abs(e.deltaX)>Math.abs(e.deltaY);
   const raw=side?e.deltaX:e.deltaY;
   if(!Number.isFinite(raw)||!raw)return;
   e.preventDefault();
   const now=performance.now();
   if(now-when>150||raw*residue<0||lastSurface!==e.currentTarget)residue=0;
   when=now;lastSurface=e.currentTarget;
   const detail=scope!==fullTime&&e.currentTarget!==dial;
   // A horizontal trackpad stroke scrolls the real distance under the hand.
   // Notched vertical wheels and the date dial retain single-year steps.
   const global=side&&e.currentTarget===$('summaryLine');
   const length=global?fullTime.span:scope.span;
   const limit=detail?length*.9:3;
   const pixels=global?brush.extent()/length:Math.max(1,width/length);
   const step=(e.deltaMode||!side&&Math.abs(raw)>=60)?Math.sign(raw)*(e.shiftKey?10:1):
      clamp(raw/(detail&&side?pixels:16),-limit,limit);
   if(!holding){
     residue+=step;
     if(Math.abs(residue)<.55)return;
     if(current().y===FIRST&&residue<0||current().y===LAST&&residue>0){residue=0;return}
     beginFine('wheel',null);
     fineYear(holding.base-residue);
     residue=0;
   }else fineYear(holding.value-step);
   clearTimeout(inertia);inertia=setTimeout(()=>stopFine(false),155);
 }
 for(const el of [rail,dial,$('summaryLine')])el.addEventListener('wheel',roll,{passive:false});
 const commitWheel=()=>{if(holding?.fine==='wheel')stopFine(false)};
 document.addEventListener('pointerdown',e=>{
    commitWheel();
    if(!e.isPrimary||e.button!==0)return;
    // Re-entry after release outside the window. Preserve the preceding
    // gesture and accept this press even if the browser omitted an up.
    if(replacesStroke(holding,e,holding?.fine?dial:rail))settle();
    if(replacesStroke(grip,e,dial))grip=null;
 },true);
 document.addEventListener('keydown',e=>{if(e.key!=='Escape')commitWheel()},true);
 function captureControl(el,e){
   // Window listeners keep the drag alive when native capture ends early.
   try{el.setPointerCapture(e.pointerId)}
   catch(err){if(err.name!=='NotFoundError'&&err.name!=='InvalidStateError')throw err}
 }
 // A title can be offset from its tick to make room. Small horizontal
 // hand tremor during a vertical lift must not jump to the time underneath.
 function onTitle(a,x,y){
    if(a.advanced||a.lift)return false;
    const up=Math.max(0,a.top-y);
    if(a.local&&a.local.fixed!=null){
      // A click can land on a neighbouring tick. Once a mouse moves
      // horizontally, even its first pixel can span several years. Keep
      // the tolerance only for words, fingers and a rising gesture.
      const run=Math.abs(x-a.x);
      if(!a.word&&!a.finger&&up<3)return run===0;
      return run<=Math.min(a.finger?13:9,(a.finger?4:1.4)+up*.35);
    }
    if(!current().roll||!a.word||a.target==null)return false;
    return up<=(a.finger?39:30)&&Math.abs(x-a.x)<=Math.min(a.finger?12:8,(a.finger?4:1)+up*.27);
 }
 function advance(x,vertical){
   const a=holding;
   if(current().roll&&!a.lift&&a.top-vertical>(a.finger?39:30)){
     // Keep exactly the existing date at the change of scale. For a lift
     // directly off a printed caption the date belongs to the caption.
     a.lift={x,y:!a.advanced&&a.target!=null?a.target:year};
     focusScale.raise();
   }
   if(a.lift){fineYear(a.lift.y-(x-a.lift.x)/(a.lift.step||focusScale.step()));return}
   a.advanced=true;
   const dx=clamp(x-a.left,0,a.width);
   position(dx);
   const y=edge-Math.round(dx*length/a.width);
   if(current().roll)focusScale.offset(edge-dx*length/a.width,y);
   if(year!==y){
     calendar(y);
     scrub(y,route[FIRST-y].sheet);
   }
 }
 function stop(cancel=false,e=null){
   if(!holding)return;
   const a=holding;
   if(a.kind){leavePaper(a,cancel,e);return}
   if(!cancel&&e){
     const tap=onTitle(a,e.clientX,e.clientY)||!a.lift&&a.target!=null&&Math.max(a.distance,Math.abs(a.x-e.clientX))<=(a.finger?4:a.word?2:0);
     if(tap){
       const key=a.local?.fixed!=null&&(a.target==null||a.top-e.clientY>(a.finger?10:6))?a.local.fixed:a.target;
       if(key!=null&&key!==year){
         calendar(key);
         scrub(key,route[FIRST-key].sheet);
       }
     }else if(!a.advanced||a.lastX!==e.clientX||a.lift&&a.lastY!==e.clientY)advance(e.clientX,e.clientY);
   }
   holding=null;
   glass.close();
   if(a.fine){
     clearTimeout(inertia);residue=0;grip=null;
     if(a.id!=null&&dial.hasPointerCapture?.(a.id))dial.releasePointerCapture(a.id);
   }else if(rail.hasPointerCapture?.(a.id))rail.releasePointerCapture(a.id);
   $('desk').classList.remove('scrub','fine');
   if(a.range)drawKey='';
   end(cancel,a.range?roundTimeBox(a.value,a.range):null,year);
   if(!cancel&&!a.fine&&!a.lift)again(a,e);else recent=null;
 }
 // Only Escape/navigation is a deliberate undo. A system interruption
 // following a real stroke keeps its last visible date. If it cut off a
 // mere press, avoid treating that press as a click on an unseen year.
 function settle(){
   const a=holding;
   if(a)stop(!a.fine&&!a.lift&&!a.closeUp&&a.distance<(a.finger?4:2));
   grip=null;
 }
 track.addEventListener('focus',()=>rail.classList.toggle('keyed',!holding));
 rail.onpointerdown=e=>{
   if(e.button!==0||holding||grip||!e.isPrimary||brush.panning())return;
   const r=rail.getBoundingClientRect(),line=ticks.getBoundingClientRect().top;
   const tag=target(e,r,line),finger=e.pointerType==='touch';
   cool();hoverBox=null;
   holding={id:e.pointerId,pointer:e.pointerType,pressed:e.buttons&1,x:e.clientX,top:e.clientY,lastX:e.clientX,lastY:e.clientY,left:r.left,width:r.width,distance:0,target:tag,finger,caption:e.target.closest('[data-ruler]')?.dataset.ruler,word:!!e.target.closest('[data-ruler],#ages button')};
   if(generalCalendar(current())){
     const x=e.clientX,y=e.clientY;
     const diamond=Math.abs(x-r.left-frac(year)*r.width)<=(finger?8:5)&&Math.abs(line-y)<=(finger?9:7);
     // A direct tap still selects the closest inscription. An upward
     // lift starts at the printed word or at the actual current year.
     if(diamond&&!holding.word)holding.target=year;
     holding.local={x,y,line,fixed:holding.word?tag:diamond?year:tag};
   }
   e.preventDefault();
   captureControl(rail,e);
   // Focus is a layout barrier on WebKit. Acquire it while the existing
   // frame is intact, before removing the reading or switching the plate.
   track.focus({preventScroll:true});
   rail.classList.remove('keyed');
   mark('');
   if(scope!==fullTime){
     const center=r.left+frac(year)*r.width;
     const needle=!holding.word&&Math.abs(e.clientX-center)<=(finger?13:8)&&Math.abs(e.clientY-line)<=(finger?12:9);
     Object.assign(holding,{kind:needle?'needle':'paper',base:year,anchor:scope.first-year,
        bias:timeOffset(scope,year),initial:scope,startX:e.clientX,extra:0,direction:0});
     return;
   }
   $('desk').classList.add('scrub');
   begin();focusScale.start(current());
   if(holding.local?.fixed!=null){
     const origin=holding.local.fixed;
     position(frac(origin)*width);
     if(origin!==year){calendar(origin);scrub(origin,route[FIRST-origin].sheet)}
   }else if(tag===null||e.clientY>=line-3)advance(e.clientX,e.clientY);
   else if(current().roll){
     position(frac(tag)*width);focusScale.offset(tag);
     if(tag!==year){calendar(tag);scrub(tag,route[FIRST-tag].sheet)}
   }else position(frac(year)*width);
 };
 rail.onpointermove=e=>{if(!holding)hoverPin(e)};
 window.addEventListener('pointermove',e=>{
   if(!holding||holding.fine||e.pointerId!==holding.id)return;
   if(releasedOutside(holding,e,rail)){settle();return}
   holding.lastX=e.clientX;holding.lastY=e.clientY;
   if(holding.kind){zoomGesture(holding,e.clientX,e.clientY);return}
   if(holding.local&&!holding.lift){
     // An upward jog is measured from the last horizontal movement. A
     // fast diagonal crossing must keep the absolute year under the hand.
     const a=holding,u=a.local,x=e.clientX,y=e.clientY;
     if(Math.abs(u.x-x)>(a.finger?13:9)||y>u.y){u.x=x;u.y=y}
     if(u.y-y>(a.finger?45:36)&&y<u.line-(a.finger?31:24)){
       const step=Math.max(a.finger?15:13,Math.round(a.width/length*1.5));
       const picked=!a.advanced&&u.fixed!=null?u.fixed:year;
       a.lift={x,y:picked,step};glass.open(a.width,step);
     }
   }
   if(holding.x===e.clientX&&!holding.distance&&!holding.lift){
     if(!current().roll||holding.top-e.clientY<=(holding.finger?39:30))return;
   }
   if(onTitle(holding,e.clientX,e.clientY))return;
   holding.distance=Math.max(holding.distance,Math.abs(e.clientX-holding.x));
   // No requestAnimationFrame queue here. Browsers already batch input.
   // The latest sample is ready for the current paint, including on WebKit.
   advance(e.clientX,e.clientY);
 },{capture:true,passive:true});
 window.addEventListener('pointerup',e=>{
   if(holding?.id===e.pointerId&&!holding.fine)stop(false,e);
 },true);
 window.addEventListener('pointercancel',e=>{
   if(holding?.id===e.pointerId||grip?.id===e.pointerId)settle();
 },true);
 rail.onlostpointercapture=e=>{
   if(holding?.id===e.pointerId&&releasedOutside(holding,e,rail))settle();
 };
 window.addEventListener('blur',settle);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)settle()});
 $('ages').addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)||e.altKey||e.ctrlKey||e.metaKey)return;
   const choices=[...$('ages').querySelectorAll('button:not([hidden])')],i=choices.indexOf(e.target.closest('button'));
   if(i<0)return;
   e.preventDefault();e.stopPropagation();
   const to=e.key==='Home'?0:e.key==='End'?choices.length-1:clamp(i+(e.key==='ArrowRight'?1:-1),0,choices.length-1);
   choices[to].focus({preventScroll:true});
 });
 $('ages').addEventListener('click',e=>{
   const label=e.target.closest('button');
   if(!e.detail&&label&&!label.hidden&&!holding&&!brush.panning())pickYear(+label.dataset.pick);
 });
 words.addEventListener('click',e=>{
   const k=e.target.closest('[data-ruler]');
   if(k&&!e.detail&&!holding&&!kjToLeaf(+k.dataset.ruler,true))chooseYear(+k.dataset.ruler);
 });
 function advanceMargin(direction){
   if(holding)return;
   const s=current();
   if(!s.roll){arrow(direction);return}
   const y=s.y-direction;
   if((gSheet(s)||duSheet(s)||heSheet(s))&&kjToLeaf(y))return;
   if(y>=LAST&&y<=FIRST)change(y);
 }
 $('prev').onclick=()=>advanceMargin(-1);
 $('next').onclick=()=>advanceMargin(1);
 function pickYear(y){
   const s=current();
   if(s.loupe&&withinTime(s,y)&&y!==s.y){
     showNext({...mapAt(s,y),loupe:timeBox(y,s.loupe.span,s.loupe.first)});
   }else change(y);
 }
 function chooseYear(y){
   pickYear(y);
   const first=bookmarksInView();
   if(first)first.focus({preventScroll:true});
 }
 function bookmarksInView(){
   if(CM.map(current()))return CM.first()||$('unfold');
 if(current().stay)return $('glHere').querySelector('button:not([disabled])');
   if(isLocal(current()))return $('four').querySelector('button:not([inert])');
   if(current().roll)return $('unbound').querySelector('[data-join],[data-read],[data-turn-tide],[data-go]')||$('unfold');
   if($('hint').classList.contains('twoYears'))return $('bookmarks').querySelector('[aria-current=date]')||$('nearby').querySelector('button');
   return document.querySelector('#bearing:not([hidden]) [data-visit],#bookmarks:not([hidden]) button,#relay:not([hidden])')||document.querySelector('#bearing:not([hidden]) button')||
      document.querySelector('#otherYears:not([hidden]) button:not([hidden])');
 }
 track.onkeydown=e=>{
   const k=e.key;if(holding||e.altKey||e.ctrlKey||e.metaKey)return;
   rail.classList.add('keyed');
   const step=e.shiftKey?10:1;
   const opts={Home:FIRST,End:LAST,ArrowLeft:current().y+step,ArrowRight:current().y-step};
   if((k==='PageUp'||k==='PageDown')&&scope!==fullTime)brush.page(k==='PageUp'?-1:1);
   else if(k==='ArrowUp'||k==='ArrowDown')arrow(k==='ArrowUp'?-1:1);
   else if(Object.hasOwn(opts,k))pickYear(clamp(opts[k],LAST,FIRST));
   else if(k==='Enter'||k===' ')chooseYear(current().y);
   else return;
   e.preventDefault();e.stopPropagation();
 };
 function reflow(){
   hoverBox=null;cool();
   if(!rail.clientWidth)return;
   if(brush.panning()){
     const live=brush.reflow();
     if(live){
       const {range,y}=live;
       width=rail.getBoundingClientRect().width;drawKey='';
       numbers=paper.build(width,range,false,true);
       redrawWindow(y,range,true);
       return;
     }
   }
   if(holding){
     const rect=rail.getBoundingClientRect();
     holding.left=rect.left;holding.width=rect.width;
     if(scope!==fullTime){
        const a=holding;
        const R=a.range||a.initial||scope;
        // A live resize is a new geometric origin, never a new date.
        if(a.kind){
          edgeOff(a);
          a.startX=a.lastX;a.initial=R;a.base=a.value??a.base;a.anchor=R.first-a.base;
          a.bias=timeOffset(R,a.base);a.extra=0;
          if(a.closeUp){glass.resize(a.width);glass.update(a.value)}
        }
        if(a.range){
          width=a.width;drawKey='';
          numbers=paper.build(width,roundTimeBox(a.value,R),false,true);
          revealAt(a,a.value,R);return;
        }
     }else if(holding.value!=null){glass.resize(rect.width);glass.update(holding.value)}
   }
   draw(current(),!!holding);
 }
 const resize=new ResizeObserver(()=>{
   if(!rail.clientWidth||rail.getBoundingClientRect().width+'/'+rail.clientHeight+'/'+edge+'/'+length===drawKey)return;
   reflow();
 });
 resize.observe(rail);
 function redrawWindow(y,range,resized=false){
   paper.move(range,y);
   periods(range,y,width,resized);
   cursor.style.transform='translate3d('+((range.first-y)/range.span*width).toFixed(3)+'px,0,0)';
 }
 const brush=makeTimeBrush(current,(loupe,y)=>{
   const s=current();
   // Fitting the ruler while reading must not insert a duplicate page
   // between the reading and the map it came from.
   const stays=y==null||s.y===y;
   showNext({...(stays?s:mapAt(s,y)),loupe},{track:!s.quay||!stays});
 },()=>!!holding,()=>{cool();hoverBox=null;mark('');$('desk').classList.add('scrub');begin()},
   (y,range)=>{
     redrawWindow(y,range);
     calendar(y);scrub(y,route[FIRST-y].sheet);
   },
   (cancel,range)=>{drawKey='';$('desk').classList.remove('scrub');end(cancel,range,year)});
 function afterType(){
   if(holding||brush.panning())return;
   drawKey='';reflow();
 }
 function shPreview(y){
   if(y===year)return;
   calendar(y);
   brush.paint(timeBox(y,current().loupe?.span||regularSpan()),y);
   scrub(y,route[FIRST-y].sheet);
 }
 return {draw,mark,reflow,afterType,shPreview,zoom:()=>Guli.zoom()||brush.toggle(),abort:()=>Guli.cancel()||brush.end(true)||stop(true),busy:()=>!!holding||brush.panning()||Guli.dragging(),hide:()=>mark('')};
}


// The large axis cannot distinguish two successive years a fraction of
// a pixel apart. During a deliberate lift the same space becomes a strip
// of single years. All positions are ordinals, including 1 BC and AD 1.
function makeNarrowRule(rail,titles){
 const hint=document.createElement('div'),face=document.createElement('div');
 hint.className='underNotch';hint.hidden=true;hint.setAttribute('aria-hidden','true');
 face.className='yearGlass';face.hidden=true;face.setAttribute('aria-hidden','true');
 face.innerHTML='<div class="yearHead"><b></b><span></span></div><div class="fineTape"><div></div><i></i></div><small class="yearSub"></small>';
 rail.append(hint,face);
 const band=face.querySelector('.fineTape div'),number=face.querySelector('.yearHead b'),poem=face.querySelector('.yearHead span');
 let step=0,w=0,center=null,old=null,delayed=0,shown=null,nearNumbers=[];
 const resize=width=>{if(!face.hidden&&w!==width){w=width;center=null;face.classList.toggle('thin',width<335)}};
 function hideText(){
   clearTimeout(delayed);shown=null;hint.hidden=true;
   for(const n of nearNumbers)n.classList.remove('passes');
   nearNumbers=[];
 }
 function peek(y,named,x,width,ticks,close){
   const key=[y,named,close].join('/');
   if(key===shown)return;
   hideText();shown=key;
   delayed=setTimeout(()=>{
      if(shown!==key||!face.hidden||$('desk').classList.contains('scrub'))return;
      const title=named&&titles.get(y);

      const cue=title||close?'':'双击放大';
      hint.innerHTML='<time>'+esc(displayYear(y))+'</time>'+
        (title?'<b>'+esc(title)+'</b>':'')+(cue?'<small>'+cue+'</small>':'');
      hint.style.maxWidth=width+'px';
      hint.hidden=false;
      const span=hint.offsetWidth,mid=clamp(x,span*.5,width-span*.5);
      hint.style.transform='translate3d('+(mid-span*.5).toFixed(1)+'px,0,0)';
      hint.style.setProperty('--under',(x-mid+span*.5).toFixed(1)+'px');
      for(const el of rail.querySelectorAll('#words [data-ruler]:not([hidden])')){
         if(Math.abs(mid-parseFloat(el.style.left))<(span+parseFloat(el.style.width))*.5+10){
            nearNumbers.push(el);el.classList.add('passes');
         }
      }
      for(const n of ticks)if(n.visible&&Math.abs(mid-n.x)<span/2+n.width/2+11){
         nearNumbers.push(n.el);n.el.classList.add('passes');
      }
   },205);
 }
 function hover(y,x,width,ticks){
   if(y===shown)return;
   const immediate=!hint.hidden;
   hideText();
   if(!Number.isInteger(y)||!titles.has(y))return;
   shown=y;
   const put=()=>{
     if(shown!==y||!face.hidden||!rail.classList.contains('onDot'))return;
     const title=titles.get(y),name=displayYear(y);
     const same=rail.querySelector('#words [data-ruler="'+y+'"]');
     hint.innerHTML='<time>'+esc(name)+'</time>'+(!same&&title?'<b>'+esc(title)+'</b>':'')+'<small>双击放大</small>';
     hint.style.maxWidth=width+'px';hint.hidden=false;
     const span=hint.offsetWidth,mid=clamp(x,span*.5,width-span*.5);
     hint.style.transform='translate3d('+(mid-span*.5).toFixed(1)+'px,0,0)';
     for(const n of ticks)if(Math.abs(mid-n.x)<span/2+n.gap-5){
       nearNumbers.push(n.el);n.el.classList.add('passes');
     }
   };
   if(immediate)put();else delayed=setTimeout(put,150);
 }
 function open(width,unit){
   hideText();center=null;old=null;w=width;step=unit;
   face.style.setProperty('--fineStep',step+'px');
   face.classList.toggle('thin',width<335);
   rail.classList.add('isRaised');$('ruler').classList.add('studyingYear');face.hidden=false;
 }
 function update(v){
   if(face.hidden)return;
   const y=Math.round(v);
   // Keep only a little over one ruler on the composited layer. Move
   // continuously, without re-laying out type at a pixel boundary.
   if(center==null||Math.abs(center-y)>14){
     center=y;
     const extent=Math.ceil(w/(2*step))+18;
     const left=Math.min(FIRST,y+extent),right=Math.max(LAST,y-extent);
     const marks=[];
     for(let k=left;k>=right;k--){
       const end=k===FIRST||k===LAST;
       const across=k===0||k===1;
       // Leave space for 前722 and 公元1911 even at the tight 8 px
       // dial stride. The step of the dates themselves stays unchanged.
       const marked=end||k===0||civil(k)%(step<12?10:5)===0&&
           Math.min(Math.abs(k-FIRST),Math.abs(k-LAST),Math.abs(k))*step>=57;
       const chosen=titles.has(k);
       const word=marked?(across||end?shortYear(k):civil(k)):'';
       marks.push(`<i class="${marked?'inscribed ':''}${chosen?'picked ':''}${k===0?'startAD':''}" data-tick-year="${k}" style="left:${(center-k)*step}px">${word?'<b>'+word+'</b>':''}</i>`);
     }
     band.style.setProperty('--edgeStart',(center-left)*step+'px');
     band.style.setProperty('--edgeEnd',(center-right)*step+'px');
     band.innerHTML=marks.join('');
   }
   band.style.transform='translate3d('+((v-center)*step).toFixed(2)+'px,0,0)';
   if(y===old)return;
   old=y;
   number.textContent=displayYear(y);poem.textContent=titles.get(y)||'';
   face.lastElementChild.textContent=lengthOfYear(y);
   face.dataset.zoomY=y;
 }
 function close(){
   if(face.hidden)return;
   face.hidden=true;rail.classList.remove('isRaised');$('ruler').classList.remove('studyingYear');band.replaceChildren();
   center=null;old=null;
 }
 return {open,update,close,hideText,hover,peek,resize};
}
