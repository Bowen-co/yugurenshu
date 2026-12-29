'use strict';
// The long ruler measures years. The sheet above it has a different unit,
// ONE selection at a time. Dates and signed gaps stay on every leaf.
const rollWide=()=>matchMedia('(min-width:976px) and (min-height:472px)').matches;
const rollHalf=()=>!rollWide()&&matchMedia('(min-width:662px)').matches;
const spreadIcons={
 open:'<span>展开</span><span>横卷</span>',
 close:'<span>收起</span><span>横卷</span>'
};
function rollDistance(l,y){
 const t=l.year-y;
 return t?(t>0?'早':'晚')+Math.abs(t)+'年':'同列此年';
}
function stripSource(l){
 if(l.hearing)return l.titleOfBook;
 return l.source.spring?'《左传》':l.source.body?'转述':l.source.river?'《通鉴》':'《通鉴》编年';
}
function rollGuideText(s,n){
 if(tideInScroll(s))return tideRollHint(s,n);
 const label=s.strand?shoreLabel(s):'';
 if(n){
   const withN=rollMate(s,n);
   if(s.strand&&readingNames(s).includes(n))return '再点一次，移去'+esc(n);
   if(withN)return '与'+esc(n)+'同见于正文的有 '+withN.items.length+' 则';
   return hasCase(n)?'只看'+esc(n)+'相关的 '+unrollIndex({strand:n}).length+' 则':'本书未选，点开查图';
 }
 if(s.issue)return '点国名可换读';
 if(!label&&s.loupe)return '点图名找选文　·　左右翻读，拖动换年';
 if(!label)return s.pin?'点名字找选文，翻开书页可选句对读':'点名字找选文　·　左右翻读，拖动换年';
 if(!s.partner&&isPresent(s.strand,s.y)&&[...crossIndex.get(s.strand)?.keys()||[]].some(k=>isPresent(k,s.y)))return '点金线上的名字，找同段文字';
 return s.partner?'选段里都提到了这两个名字':'点别处，换个名字读';
}
function rollLabel(l,i){
 if(l.key==='C513')return i?'仲尼所忧':'仲尼所重';
 if(l.key==='C630_jin'&&!i||l.key==='C630'&&i)return '传文';
 if(l.key==='H127')return i?'主父偃':'旧法';
 if(l.key==='A403'&&i)return '司马光';
 if(l.key==='X012'&&!i)return '史书记述';
 return l.sides[i].label.replaceAll(' · ','·');
}
function stripWords(s,l,d){
 if(l.tideKey)return tideStripText(s,l,d);
 const details=rollLegends(l,s),current=d===0;
 const location=details.names;
 const date=rowDate(l),delta=rollDistance(l,s.y),title=esc(editionHeadline(l));
 const pair=!s.issue&&foldPlan.get(l.year);
 const aria=esc(date+'，'+l.tick+'，'+editionHeadline(l));
 const source=stripSource(l);
 const wideNote=[source+'摘意',details.note].filter(Boolean).join('　·　');
 const text=rollDigests.get(l.key);
 const lines=text.map((line,i)=>{
   const label=esc(rollLabel(l,i));
   const val=' data-read="'+i+'" aria-label="读'+label+'的'+rawTitle(l)+'与白话" aria-haspopup="dialog"';
   const copy='<b>'+label+'</b><span>'+esc(line)+'</span>';
   return current?'<button class="rollVerse"'+val+'>'+copy+'</button>':'<div class="rollVerse">'+copy+'</div>';
 }).join('');
 const onAtlas=(!s.issue&&!s.pin&&!s.partner)&&(l.hearing||AUDIENCE.find(v=>v.source===l.key)?.id);
 const atlasAction=onAtlas?'<button data-atlas-voice="'+onAtlas+'" aria-label="在图上读'+date+' · '+l.tick+'">图上读</button>':'';
 const actions=atlasAction+(s.issue?'<button data-issue-note="'+l.key+'" aria-label="回到图上读'+rowDate(l)+'，'+l.tick+'">图上读</button>':pair?'<button data-join="'+l.year+'" aria-haspopup="dialog">合读两则</button>':'')+
   '<button data-read="0" aria-haspopup="dialog">'+icon('book')+'读'+rawTitle(l)+'</button>';
 const headName=location?'<span class="rollNames">'+esc(location.replaceAll(' · ','·'))+'</span>':'';
 return `<div class="stripPage${current?' core':''}" data-pagekey="${l.key}" data-offset="${d}" style="--turn:${d}" ${current?'aria-current="true"':'aria-hidden="'+(!rollWide()&&!rollHalf()||Math.abs(d)>1)+'"'}>
  <div class="rollText">
   <div class="rollBrow">
    <strong>${date}</strong>
    ${!current?'<span class="distance">'+delta+'</span>':''}${headName}
    ${current?'<div class="rollActions">'+actions+'</div>':''}
   </div>
   <h2>${title}</h2>
   <div class="rollLines">${lines}</div>
   <div class="rollTail"><span>${esc(source)}摘意</span>${details.note?'<span>'+esc(details.note)+'</span>':''}</div>
  </div>
  ${current?'':'<button class="takeLeaf" aria-label="转到'+aria+'，'+delta+'，'+esc(wideNote)+'" data-goto="'+l.key+'" tabindex="-1"><b>'+date+'</b><span>'+esc(l.tick)+'</span><small>'+delta+'</small></button>'}
 </div>`;
}
function emptyScroll(s,section){
 const a=section.pick(-1),b=section.pick(1);
 const names=s.strand?readingNames(s):[];
 const space=s.issue?'本题的':s.strand?'与'+esc(shoreLabel(s))+'相关的':''; 
 const boundary=a&&b&&a.year-b.year>2?spanText(a.year-1,b.year+1):'';
 const between=boundary?boundary+'，这批选文在这里留空。':a&&b?'前一年和后一年都有选文。':a?'再往后没有'+space+'选文。':'再往前没有'+space+'选文。';
 const mark=names.filter(n=>!isPresent(n,s.y)).join('、');
 const tip=s.issue?'只看「刑罚的轻重」。未选不等于无事。':mark?'本期图未单绘'+esc(mark):'本书选文有缺，不能据此断定当时的情形。';
 const goto=(q,old)=>q?`<button data-go="${q.key}" aria-label="${old?'往前':'往后'}到${rowDate(q)}，${q.tick}"><b>${displayYear(q.year)}</b>${esc(q.tick)}</button>`:'';
 return `<div class="stripPage core blankLeaf" data-offset="0" style="--turn:0"><div class="rollText">
     <div class="rollBrow"><strong>${displayYear(s.y)}</strong>${s.issue?'':space?'<span>'+esc(shoreLabel(s))+'</span>':''}</div>
     <h2>${s.issue?'这一年，本题留白':space?'本年未选相关文字':'本年未选文'}</h2>
     <p>${between}</p>
     <div class="gapJumps">${goto(a,true)}${goto(b,false)}</div>
     <div class="rollTail">${tip}</div>
    </div></div>`;
}
function makeUnfolding(){
 const pane=$('rollPane'),bar=$('unbound'),switcher=$('unfold'),filter=$('rollGuide'),shadow=$('leafShadow');
 const entry=$('turnEarlier'),exit=$('turnLater');
 let old='',motion=null,prior=null,drag=null,delta=0,stopClick=0;
 let wheelEnds=0;
 const focusCenter=()=>{
   if(view.jd)return JD.focus();
   if(Folk.mode(view))return Folk.focusStart();
   const el=bar.querySelector('.core [data-kw],.core [data-join],.core [data-read],.core [data-go],.core [data-turn-tide]')||$('kjContents')||switcher;
   el.focus({preventScroll:true});
 };
 const available=()=>view.roll&&!scale.busy()&&!reader.open();
 function close(track=true){
   if(!view.roll||scale.busy())return;
   const s=view;
   if(s.su){kjClose(s,track);return}
   const p=positions.at(-1);
   if(p&&!p.roll&&urlFor(s)===urlFor(expanded(p))&&s.px===p.px&&s.py===p.py&&s.z===p.z){
     goBack();return;
   }
   if(s.issue&&leafInRoll(s)){
     jumpStudy(s.rollKey);
     return;
   }
   const land={...stillWater(s),strand:s.strand,partner:s.partner,lastLeaf:s.rollKey};
   showNext(land,{track});
 }
 function expanded(origin){
   if(origin.tide&&origin.y<1-907){
     const s=unrollAt(origin,origin.y,'','','C_'+origin.tide);
     if(origin.tide!=='shelf')s.fromBank={...origin,readTop:origin===view?inner.scrollTop:origin.readTop};
     return s;
   }
   if(onEssay(origin)&&!origin.strand)return unrollAt({...origin,issue:true},origin.y,'','',origin.k);
   const n=origin.strand||(!origin.match&&hasCase(origin.n)?origin.n:'');
   return unrollAt(origin,origin.y,n,origin.partner||'',origin.k||origin.lastLeaf||origin.nearKey);
 }
 function open(){
 if(view.stay){Guli.unroll();return}if(Guli.wantsBook(view)){Guli.enter();return}
   if(view.kjRead&&kjBy(view.kjRead)?.d===civil(view.y))kjTake(view.kjRead,false,true);else if(xFree(view))xEnter('sky');else if(gFree(view)&&view.y!==1-1070)gTake(gFree(view));
 else if(heFree(view))heTake(heFree(view));else if(duQuiet(view))duGo(duOffers[1-view.y][0]);else if(kjFront(view))kjTake('open');else showNext(expanded(view))
 }
 function focusCaption(){
   if(scale.busy()||reader.open()||drag)return;
   if(!view.roll)open();
   if(gSheet(view)){heFocus('#gRule [aria-current=page]');return}
 if(heSheet(view)){heFocus('#heRule:not(.heJin) [aria-current=page],#heRule.heJin [data-he-switch]');return}
   if(duSheet(view)){$('duRule').querySelector('[aria-current=date]')?.focus({preventScroll:true});return}
   const bar=$('words');
   (bar.querySelector('button.now')||bar.querySelector('button')||$('slide')).focus({preventScroll:true});
 }
 switcher.onclick=e=>{
   if(scale.busy()||drag)return;
   if(view.roll)close();else open();
   if(view.roll&&!e.detail)focusCenter();
 };
 function go(l,focus=false){
   if(!available()||!unrollIndex(view).includes(l))return;
   showNext(unrollAt(view,l.year,view.strand,view.partner,l.key));
   if(focus)focusCenter();
 }
 function step(dir,focus=false){
   if(!available())return;
   if(view.su){const a=kjWindow(view).pick(dir);if(a)kjTake(a.su,focus);return}
   const l=rollSteps(view)[dir<0?'older':'later'];
   if(l)go(l.leaf,focus);
 }
 function land(l,n){
   if(!l||l.year==null||!available())return;
   const retain=unrollIndex(view).includes(l)&&(!n||readingNames(view).includes(n));
   const a=retain?view.strand:n&&l.allNames.includes(n)?n:'';
   showNext(unrollAt(view,l.year,a,retain?view.partner:'',l.key));
 }
 function read(i=0,line=false){
   if(view.jd&&available())return JD.here(view);
   if(view.su&&available()){kjProof();return}
   const l=leafInRoll(view);
   if(l&&available()){
     if(l.journal){Folk.trail(l);return}
     if(l.tideKey){tideOpenRoll(l,'');return}
     if(l.hearing){readTract(l.hearing);return}
     reader.read(l,i,null,view.strand?fromEntry(view,l):null,line);
   }
 }
 function choose(n){
   if(!available())return;
   if(tideInScroll(view)){tideOpenRoll(null,n);return}
   if(!hasCase(n)){reader.geo(null,n);return}
   const same=view.strand===n||view.partner===n;
   const b=rollMate(view,n);
   const a=same?(view.strand===n?view.partner:view.strand)||'':b?view.strand:n;
   showNext(unrollAt(view,view.y,a,b?n:''));
 }
 function guide(s){
   if(s.su||!s.issue&&!s.strand){filter.hidden=true;filter.replaceChildren();return}
   const names=s.strand?readingNames(s):[];
   if(s.issue){
     const position=studyLeaves.indexOf(leafInRoll(s));
     const count=(position<0?'共 '+studyDates.length:(position+1)+' / '+studyDates.length)+' 则';
     filter.innerHTML='<button data-all-issues aria-label="移去刑罚的轻重，继续读全部年份">'+essayKey+icon('x')+'</button><b>'+count+'</b><span>'+rollGuideText(s)+'</span>';
     return;
   }
   const chips=names.map(n=>'<button data-dismiss="'+esc(n)+'" aria-label="移去'+esc(n)+'，继续横读">'+esc(penned(n,s.y))+icon('x')+'</button>').join('');
   const count=names.length?'<b>'+unrollIndex(s).length+' 则</b>':'';
   filter.innerHTML=chips+count+'<span>'+rollGuideText(s)+'</span>';
 }
 function hint(n){
   if(!view.roll||filter.hidden)return;
   const label=filter.querySelector('span');
   if(label)label.textContent=rollGuideText(view,n);
   const valid=rollMate(view,n);
   for(const el of bar.children){
     if(!el.dataset.pagekey)continue;
     const l=rollLeaf(el.dataset.pagekey);
     const yes=!!n&&(valid?valid.items.some(t=>t.l===l):l.allNames.includes(n));
     el.classList.toggle('brush',yes);
   }
 }
 filter.onclick=e=>{
   if(e.target.closest('[data-all-issues]')&&view.issue&&available()){
     showNext(unrollAt({...view,issue:false}));
   }
   const name=e.target.closest('[data-dismiss]')?.dataset.dismiss;
   if(name)choose(name);
   if(!e.detail)focusCenter();
 };
 function hover(l){
   const light=l&&l.year===view.y&&rollFocusNames(l);
   shadow.hidden=!l||!!light;
   if(l&&!light){
     if(!withinTime(view,l.year))shadow.hidden=true;
     else shadow.style.left=(horizontalYear(view,l.year)*100)+'%';
   }
   if(!view.roll&&!bar.childElementCount)return;
   for(const el of $('names').children)el.classList.toggle('through',!!light&&light.includes(el.dataset.n));
 }
 function say(s){
   return (s.issue?essayKey+'，':s.strand?shoreLabel(s)+'，':'')+bar.querySelector('.core')?.textContent.trim().replace(/\s+/g,'，');
 }
 function beginMotion(x,fade=false){
   motion?.cancel();motion=null;
   if(prefersStill())return;
   const start=fade?{opacity:.2,transform:'translateY(4px)'}:{transform:'translate3d('+x+'px,0,0)'};
   motion=bar.animate([start,{opacity:1,transform:'translate3d(0,0,0)'}],
     {duration:fade?180:415,easing:'cubic-bezier(.2,.73,.22,1)'});
 }
 function resize(){
   old='';cancel();motion?.cancel();
   if(view.roll)draw(view,true);
 }
 function draw(s,fast=false){
   desk.classList.toggle('inkTrip',!!(s.roll&&s.su));
   if(!s.su||!s.roll)kjHide();
   const visible=!!s.roll,opening=pane.hidden===visible;
   if(opening){
     switcher.querySelectorAll('span').forEach(el=>el.remove());
     switcher.insertAdjacentHTML('beforeend',visible?spreadIcons.close:spreadIcons.open);
     switcher.title=visible?'收起横卷，回到地图':'展开横卷，逐则阅读';
     switcher.setAttribute('aria-label',switcher.title);
     switcher.setAttribute('aria-expanded',String(visible));
     pane.hidden=!visible;
     desk.classList.toggle('unfurled',visible);
   }
   if(!visible){
     if(old){
       cancel();motion?.cancel();hover();
       bar.replaceChildren();filter.replaceChildren();
       filter.hidden=true;old='';prior=null;
     }
     return;
   }
   const inStroke=fast&&(duSheet(s)&&$('duRule').classList.contains('duSeeking')||heSheet(s)&&$('heRule').classList.contains('heSeek'));
   const signature=rollCode(s)+(inStroke?'|preview':'');
   if(old===signature)return;
 if(!opening&&gSheet(s)&&s.su===prior?.su&&!drag&&gRefresh(s,prior,bar)){prior={...s};old=signature;return}
   if(fast&&!inStroke&&!opening&&old&&!old.endsWith('|preview')&&heSheet(s)&&!drag&&heRevise(s,prior,bar)){
      old=signature;prior={...s};return;
   }
   const focus=bar.contains(document.activeElement);
   const list=rollWindowAt(s),same=!!prior&&!!prior.jd===!!s.jd&&prior.folk===s.folk&&prior.issue===s.issue&&prior.strand===s.strand&&prior.partner===s.partner;
   const d=s.su?(prior?.su&&list.pick(-1)?.su===prior.su?1:prior?.su&&list.pick(1)?.su===prior.su?-1:0):same&&s.rollKey&&prior.rollKey?
     list.pick(-1)?.key===prior.rollKey?1:list.pick(1)?.key===prior.rollKey?-1:0:0;
   hover();cancel();
   const oldSu=prior?.su,oldSide=prior?.duSide;prior={...s};old=signature;
   const content=[];
   for(let i=inStroke?0:-2;i<=(inStroke?0:2);i++){
     const l=list.pick(i);
     if(l)content.push(kjSpread(s,l,i));
     else if(!i)content.push(kjGap(s,list));
     else if(Math.abs(i)===1&&!s.su)content.push(closedEdge(i,s));
   }
   const buttons=[[entry,-1],[exit,1]];
   for(const [b,dir] of buttons){
     const item=list.pick(dir);
     b.disabled=!item;
     const label=(dir<0?'上一则':'下一则')+(item?'，'+(Folk.mode(s)?Folk.arrow(s,item):rowDate(item)+'，'+item.tick+'，'+rollDistance(item,s.y)):'');
     b.setAttribute('aria-label',label);
     b.title=label;
   }
   bar.innerHTML=content.join('');
   kjFoot(s,list);if(!inStroke)kjFlow();
   if(!fast){
     if(opening)breathe(pane,[{opacity:.2,transform:'translateY(16px)'},{opacity:1,transform:'translateY(0)'}],246);
     else if(d)beginMotion(d*bar.clientWidth+delta);
     else if(!duSheet(s)&&!heSheet(s)&&!gSheet(s)||s.su!==oldSu||s.duSide!==oldSide)beginMotion(0,true);
   }
   delta=0;
   if(focus&&!(fast&&heSheet(s)))focusCenter();
 }
 // The layout is fixed for a gesture. Translate a thin five-leaf strip
 // while the finger is down. A completed gesture commits at most one turn.
 function cancel(){
   stopGlide(false);
   const a=drag;if(!a)return false;
   drag=null;
   if(bar.hasPointerCapture?.(a.id))bar.releasePointerCapture(a.id);
   pane.classList.remove('dragging');
   bar.style.transform='';
   if(a.moved){stopClick=performance.now()+340;beginMotion(a.dx)}
   return true;
 }
 pane.addEventListener('pointerdown',()=>{if(!drag)stopClick=0},true);
 bar.addEventListener('pointerdown',e=>{
   if(e.button||!e.isPrimary||!available()||drag)return;
   stopGlide(false);wheelEnds=0;
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),dx:0,width:bar.clientWidth};
 });
 const move=e=>{
   const a=drag;
   if(!a||a.id!==e.pointerId)return;
   const dist=e.clientX-a.x;
   if(!a.moved){
     const height=Math.abs(e.clientY-a.y);
     if(height>9&&height>Math.abs(dist)*1.25){stopClick=performance.now()+650;cancel();return}
     if(Math.abs(dist)<6)return;
     a.moved=true;hover();
     if(e.type==='pointermove')bar.setPointerCapture(e.pointerId);
     pane.classList.add('dragging');
     motion?.cancel();
   }
   const edge=(dist>0?entry:exit).disabled;
   a.dx=clamp(dist*(edge?.19:1),-a.width,a.width);
   bar.style.transform='translate3d('+a.dx+'px,0,0)';
 };
 bar.addEventListener('pointermove',move);
 window.addEventListener('pointerup',e=>{
   const a=drag;
   if(!a||a.id!==e.pointerId)return;
   move(e);
   if(!drag)return;
   if(!a.moved){drag=null;return}
   const dir=a.dx>0?-1:1;
   const commit=available()&&!(dir<0?entry:exit).disabled&&
      Math.abs(a.dx)>Math.min(66,a.width*.22,performance.now()-a.t<235?29:Infinity);
   cancel();
   if(commit){delta=a.dx;step(dir);delta=0}
 },true);
 bar.onlostpointercapture=e=>{if(e.target===bar&&e.pointerId===drag?.id)cancel()};
 window.addEventListener('pointercancel',e=>{if(e.pointerId===drag?.id)cancel()});
 window.addEventListener('blur',()=>{cancel();hover()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
 pane.addEventListener('click',e=>{
   if(!available()||e.detail&&performance.now()<stopClick){e.preventDefault();return}
   const b=e.target.closest('button');
   if(!b){
     // Reading is an explicit action. Dragging never opens a note.
     return;
   }
   const d=b.dataset;
   if(JD.action(b,!e.detail)||Folk.act(d,!e.detail)||kjAction(b,e))return;
   if(d.turnTide)tideOpenRoll(leafInRoll(view),'',!e.detail,d.turnTide==='source');
   else if(d.atlasVoice)openHearing(d.atlasVoice,!e.detail);
   else if(d.issueNote)jumpStudy(d.issueNote,!e.detail);
   else if(d.join)reader.yearFold(+d.join);
   else if(d.read!==undefined)read(+d.read,b.classList.contains('rollVerse'));
   else if(d.goto||d.go)go(rollLeaf(d.goto||d.go),!e.detail);
   else if(b===entry||b===exit)step(b===entry?-1:1,!e.detail);
 });
 pane.onpointerover=e=>{
   if(view.su||drag||e.pointerType!=='mouse'||!available())return;
   const item=e.target.closest('[data-pagekey]');
   if(item)hover(rollLeaf(item.dataset.pagekey));
   else if(entry.contains(e.target)||exit.contains(e.target))hover(rollWindowAt(view).pick(entry.contains(e.target)?-1:1));
   else hover();
 };
 pane.onpointerleave=()=>hover();
 let total=0,lock=false;
 // A horizontal Mac trackpad gesture previews the adjacent sheet with
 // the finger. Continue from the last painted displacement on release.
 // Inertia can finish a turn, never multiply it. No document scroll.
 let preview=0,rest=0;
 function stopGlide(restore){
    clearTimeout(rest);rest=0;
    if(!preview)return;
    const x=preview;preview=0;
    bar.style.transform='';
    if(restore)beginMotion(x);
 }
 function finishGlide(){
    if(!preview)return;
    const dir=preview<0?1:-1;
    const pass=Math.abs(total)>=28&&available()&&!drag&&!(dir<0?entry:exit).disabled;
    const last=preview;
    stopGlide(!pass);
    if(pass){lock=true;delta=last;step(dir);delta=0}
 }
 function glide(value){
    clearTimeout(rest);
    const w=Math.max(100,bar.clientWidth);
    const end=(value>0?exit:entry).disabled;
    preview=clamp(-value*(end?.2:1.17),-w,w);
    motion?.cancel();motion=null;
    bar.style.transform='translate3d('+preview+'px,0,0)';
    if(Math.abs(value)>Math.min(w*.23,236))finishGlide();
    else rest=setTimeout(finishGlide,83);
 }

 pane.addEventListener('wheel',e=>{
   if(e.altKey||e.metaKey||e.ctrlKey||drag||!available())return;
   const d=Math.abs(e.deltaX)>=Math.abs(e.deltaY)?e.deltaX:e.deltaY;
   if(!d)return;
   const inner=e.target.closest('.kjPaper,.kjAside');
   if(inner&&inner.scrollHeight>inner.clientHeight+1&&Math.abs(e.deltaY)>Math.abs(e.deltaX))return;
   e.preventDefault();
   // A trackpad's momentum is one intention, not many page turns.
   const now=performance.now();
   if(now>wheelEnds||Math.sign(d)!==Math.sign(total)&&Math.abs(d)>9){stopGlide(true);total=0;lock=false}
   wheelEnds=now+150;
   if(lock)return;
   total+=d*(e.deltaMode===1?20:e.deltaMode===2?100:1);
   if(e.deltaMode===0&&Math.abs(e.deltaX)>Math.abs(e.deltaY)&&!prefersStill()){
     glide(total);return
   }
   if(Math.abs(total)<32)return;
   stopGlide(true);
   lock=true;step(Math.sign(total));
 },{passive:false});
 return {draw,close,focusCaption,step,land,read,choose,guide,hint,say,cancel,hover,resize};
}

// An expanded ruler has two distinct gestures. Horizontal motion is
// absolute. Lifting a pressed pointer into the sheet fixes that point as
// a local origin. No snapping, fictitious year zero or estimated event.
function makeCalendarLens(){
 const plate=$('lensStrip'),tip=$('lensAction'),year=$('lensYear'),count=$('lensCount');
 let last='',counts=new Map(),stride=24,oldY=null;
 const step=()=>stride;
 function prepare(s){
   if(!s.roll)return;
   const size=innerWidth<600?21:innerWidth<980?26:32;
   const id=[s.issue,s.strand,s.partner,size].join('/');
   if(id===last)return;
   last=id;stride=size;
   counts=new Map();
   for(const l of unrollIndex(s))counts.set(l.year,(counts.get(l.year)||0)+1);
   const marks=[];
   const keyYears=[FIRST,LAST,0];
   for(let y=FIRST;y>=LAST;y--){
     const edge=keyYears.includes(y),show=edge||civil(y)%5===0&&!keyYears.some(k=>Math.abs(k-y)<4);
     const n=counts.get(y);
     if(!show&&!n)continue;
     marks.push(`<span style="left:${(FIRST-y)*stride}px" data-slot="${y}">${show?'<b>'+shortYear(y)+'</b>':''}${n?'<i data-items="'+n+'"></i>':''}</span>`);
   }
   oldY=null;
   plate.style.width=((FIRST-LAST)*stride)+'px';
   plate.style.setProperty('--stride',stride+'px');
   plate.innerHTML=marks.join('');
 }
 function start(s,fine=false){
   if(!s.roll)return;
   prepare(s);
   tip.textContent=fine?'左右逐年微调':'往上提，逐年微调';
   offset(s.y);
 }
 function offset(value,y=Math.round(value)){
   plate.style.transform='translate3d('+((value-FIRST)*stride).toFixed(2)+'px,0,0)';
   if(y===oldY)return;
   oldY=y;
   year.textContent=displayYear(y);
   const n=counts.get(y)||0;
   count.textContent=n?'已选 '+n+' 则':'本年未选';
   count.classList.toggle('rich',!!n);
 }
 return {prepare,step,offset,start,raise:()=>{tip.textContent='左右逐年微调'}};
}

// Mark the limit of the current selection, not the end of the record.
function closedEdge(dir,s){
 const start=dir<0;
 const bound=start?FIRST:LAST;
 const where=s.y===bound?(start?'年轴起于':'年轴止于')+displayYear(s.y):
   (start?'更早':'更晚')+(s.issue?'本题暂无选文':s.strand?'暂未选到相关文字':'暂无选文');
 return `<div class="stripPage closedEdge" aria-hidden="true" style="--turn:${dir}" data-offset="${dir}">
    <b>${start?'卷首':'卷尾'}</b><span>${where}</span></div>`;
}
