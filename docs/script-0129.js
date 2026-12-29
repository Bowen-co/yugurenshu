'use strict';
// A strand is a reading index. A chart label alone may select an index
// but cannot authorize a change of year. Only dated targets can do that.
function mooring(s){
 const name=readingNames(s).map(keyOf).join('+');
 return '#'+addressYear(s.y)+(s.open?'/by/':'/along/')+name+(s.open&&s.k?'/'+s.k+(s.from?'/'+s.from:''):'');
}
function readMooring(h){
 const p=h.match(/^#((?:ad)?[1-9]\d{0,3})\/(by|along)\/([a-z]+)(?:\+([a-z]+))?(?:\/([a-zA-Z0-9_-]+)(?:\/([a-zA-Z0-9_-]+))?)?$/);
 if(!p)return null;
 const y=fromDateCode(p[1]),n=Object.hasOwn(NAMES,p[3])?NAMES[p[3]]:'',opened=p[2]==='by',k=p[5]||'';
 const partner=Object.hasOwn(NAMES,p[4])?NAMES[p[4]]:'';
 if(y===null||!n||!hasCase(n)||p[4]&&(!partner||!sharedEntry(n,partner)))return null;
 const s={...blank(y),strand:n,partner,n:opened?n:'',k,from:p[6]||'',open:opened,ready:true};
 if(k&&(!opened||byKey(k)?.year!==y||!fromEntry(s,byKey(k))))return null;
 if(s.from&&priorReading(s,byKey(k),s.from)!==s.from)return null;
 return s;
}
const inPort=s=>!!(s.strand&&s.open&&!s.k);
function stillWater(s,y=s.y){
 return {y,ready:true,k:'',n:'',from:'',open:false,pin:s.pin||'',pinCam:s.pinCam,
   ...cameraOf(s),frame:s.z===1&&!s.px&&!s.py?cleanView(y).frame:s.frame};
}
// Carry only the last explicitly opened reading in this selection.
// Passing a tick, moving the pointer or seeing two names never qualifies.
function priorReading(s,l,key){
 const a=byKey(key);
 if(!s.strand||s.pin||!a||!l||a===l||!comparison(l,a))return '';
 const before=fromEntry(s,a),after=fromEntry(s,l);
 return before&&after&&!before.record.inTitle&&!after.record.inTitle?a.key:'';
}
function recentText(s,l){
 const key=s.k||s.trace;
 return key===l.key?s.k?s.from:s.past:key;
}
function inMargin(s,l){
 const prior=priorReading(s,l,recentText(s,l));
 if(inPort(s)){
   s.trace=l.key;s.past=prior;
   for(const row of inner.querySelectorAll('.bend'))row.classList.toggle('visited',row.dataset.id===l.key);
 }
 return prior;
}
function viewShore(n,partner='',preferred=''){
 if(!hasCase(n)||partner&&!sharedEntry(n,partner)||scale.busy())return;
 if(view.y==null){reader.years();return}
 const s={...stillWater(view),strand:n,partner,n,open:true};
 const found=byKey(preferred)||shown(view);
 const last=shown(view)||byKey(view.trace);
 if(last&&fromEntry(s,last)){s.trace=last.key;s.past=view.from||view.past||''}
 const prev=positions.at(-1),since=prev&&inPort(prev)&&prev.strand===n&&prev.partner===partner&&prev.y===view.y;
 if(found&&fromEntry(s,found))s.nearKey=found.key;
 if(since)s.readTop=prev.readTop;
 showNext(s);
}
function visitFromShore(n,key){
 const l=byKey(key);
 if(!l?.allNames.includes(n)||l.year==null||scale.busy())return;
 const partner=view.strand===n&&view.partner&&fromEntry(view,l)?view.partner:'';
 const s={...stillWater(view,l.year),strand:n,partner,n,k:l.key,open:true};
 s.from=priorReading(s,l,recentText(view,l));
 showNext(s);
}
function leaveShore(){
 if(!scale.busy())showNext(stillWater(view));
}
function mainLine(t){
 const [a,b]=crossedHeading(t)||t.lines;
 return '<span>'+esc(a)+(/[？。]$/.test(a)?'':'，')+'</span><wbr><span>'+esc(b)+(b.endsWith('？')?'':'。')+'</span>';
}
// Some dates locate only a part of the underlying passage.
const dateLimits={
 C638:'子鱼的话在战后',C546:'分见两国议论', C522B:'仲尼另有评论',
 A403:'年标授命',A350:'分家令未系年',A279:'年标迎王，推举之日未定',
 A284:'城邑得失还看后来',A225:'年标城破',A223:'两书记年有别',A222:'年标被俘，文中回叙'
};
function rowInfo(t){
 const pair=t.second?[t,t.second]:[t];
 const role=pair.map(r=>(pair.length>1?r.n+' ':'')+(r.aside?'旁及 · ':'')+r.role).join('　');
 const absent=pair.filter(r=>r.absent).map(r=>r.n);
 return [role,t.l.source.contextId?'问答实年未定':dateLimits[t.l.key]||'',absent.length?(pair.length>1?absent.join('、'):'')+'当期未单绘':''].filter(Boolean).join(' · ');
}
function rowDate(l){
 if(l?.tideKey==='endseal')return '1912年附读';
 return displayYear(l.year)+(l.source.contextId||l.source.river?'条':'');
}
function entryOf(t,s){
 const {l,n,kind}=t,tag=rowDate(l),m=rowInfo(t),a=esc(t.second?n+'与'+t.second.n:n);
 const which=l.book.raw?'原文':'转述';
 const flag=kind==='篇题'||kind==='卷目'?' · '+kind:'';
 const headline=t.second?'':tales[l.key].title;
 const label=esc(tag+'，'+m+'。'+(headline||(crossedHeading(t)||t.lines).join('，')));
 return `<div class="bend${s.y===l.year?' here':''}${s.trace===l.key?' visited':''}" data-ripple="${l.year}" data-id="${l.key}">
  <button class="sailTo" data-visit="${l.key}" aria-label="${label}。在图上读" title="去${tag}读「${esc(l.tick)}」">
   <span class="mast"><time>${tag}</time><small>${esc(m)}</small></span>
   <b>${headline?esc(headline):mainLine(t)}</b>
  </button>
  <button class="moorSource" data-proof="${l.key}" aria-label="${a}，${tag}「${esc(l.tick)}」，看${which}${flag}和名字依据" title="地图留在${displayYear(s.y)}，查${a}的${kind}依据" aria-haspopup="dialog">${icon('book')}<span>${which}</span></button>
 </div>`;
}
function shoreHeading(s){
 const n=s.strand,rows=strandList(s),years=strandYears(s),now=oneTurn(s,s.y);
 const missing=readingNames(s).filter(k=>!isPresent(k,s.y));
 const status=missing.length?(s.partner?missing.join('、'):'')+'本期未单绘':!now?'本年未收':'本年'+now.list.length+'则';
 const wide=years.length+'个年次';
 const doc=rows.length===years.length?'':' · '+rows.length+'则';
 const label=displayYear(s.y)+' · '+status;
 inkHeading(s,null,'',label);
 topNote.querySelector('#release').setAttribute('aria-label','回到'+displayYear(s.y)+'的全图');
 $('release').onclick=leaveShore;
 const subject=['汉','东汉','新朝','汉王'].includes(n)?esc(n)+'的年条':'书里的'+esc(n);
 const title=s.partner?esc(s.strand)+'<em>与</em>'+esc(s.partner):subject;
 const intro=`<div id="scrollName"><h1>${title}</h1><span>${wide}${doc}</span></div>`;
 topNote.insertAdjacentHTML('afterend',intro);
 inner.innerHTML='<div id="turnings">'+rows.map(t=>entryOf(t,s)).join('')+'</div>';
 inner.setAttribute('aria-label',shoreLabel(s)+'的选文，按年次排列');
 footNote.innerHTML=`<span id="keyTip"><span>${icon('map')}点短句去那一年</span><span>${icon('book')}留在本图查文</span></span>
  <span id="turnArrows" hidden><button data-pagebtn="-1" aria-label="往前翻年次">${icon('down')}</button><button data-pagebtn="1" aria-label="往后翻年次">${icon('down')}</button></span>`;
 paperNote.classList.toggle('sole',rows.length===1);
 if(s.partner){
    topNote.querySelector('.land').textContent=s.strand+'·'+s.partner;
    $('why').setAttribute('aria-label',shoreLabel(s)+' '+label+'，查看这期地图');
    $('keyTip').innerHTML=readingNames(s).map(n=>'<button data-solo="'+esc(n)+'">单看'+esc(n)+'</button>').join('');
 }

}
function currentTurn(){
 return view.nearKey||closestTurn(view,view.y)?.leaf.key;
}
function initialBend(){
 if(!inPort(view))return;
 const k=currentTurn(),node=inner.querySelector('[data-id="'+k+'"]');
 const y=view.readTop;
 if(node&&y==null){
   const h=inner.clientHeight;
   const top=inner.scrollTop+node.getBoundingClientRect().top-inner.getBoundingClientRect().top;
   const intent=Math.max(0,(h-node.offsetHeight)*.38);
   inner.scrollTop=top-intent;
 }else inner.scrollTop=y||0;
 slipPosition();
}
function slipPosition(){
 if(!inPort(view))return;
 const shift=inner.scrollTop,max=inner.scrollHeight-inner.clientHeight;
 view.readTop=shift;
 paperNote.classList.toggle('lifted',shift>2);
 paperNote.classList.toggle('sinks',shift<max-2);
 const controls=$('turnArrows');
 if(!controls)return;
 controls.hidden=max<2;
 controls.firstElementChild.disabled=shift<2;
 controls.lastElementChild.disabled=shift>=max-2;
}
function flipSlip(dir){
 const r=inner.getBoundingClientRect(),list=Array.from(inner.querySelectorAll('.bend'));
 if(!list.length)return;
 const neighbors=list.map(el=>el.getBoundingClientRect());
 let step;
 if(dir>0){
  const cut=neighbors.find(v=>v.bottom>r.bottom+1);
  step=cut?Math.max(cut.top-r.top-5,inner.clientHeight*.52):inner.clientHeight;
 }else{
  const cut=neighbors.reverse().find(v=>v.top<r.top-1);
  step=cut?Math.min(cut.bottom-r.bottom+5,-inner.clientHeight*.52):-inner.clientHeight;
 }
 eraseReed();
 inner.scrollBy({top:step,behavior:prefersStill()?'auto':'smooth'});
}
function shoreSource(t){
 if(!t)return '';
 const {l}=t;
 const links=t.second?[t,t.second]:[t];
 const seen=[...new Set(l.allNames.filter(n=>!links.some(u=>u.n===n)&&inPassage(l,reg(l.book).records[n])))];
 const marked=links.map(({n,record:r,kind,absent,aside},i)=>{
    const index=r.inTitle?l.source.river?'据卷中纪名和图期归入，不能据此定位说话人。':'只在篇题中取名。':'';
    const description=index||r.label;
    const label=esc(n)+' · '+esc(kind)+(aside?' · 旁及':'');
    const source=r.inTitle?'<span class="tideQuote">'+esc(r.quote)+'</span>':'<button data-ink="'+i+'" class="tideQuote" aria-label="看'+esc(n)+'所据文字的上下文"><strong>'+esc(r.quote)+'</strong><span>看前后文</span></button>';
    return `<div class="tideWitness" data-name="${esc(n)}" data-kind="${kind}"><div><b>${label}</b><small>${absent?'按选文年次，图上未单绘':''}</small></div>
       ${source}<p>${esc(description)}</p></div>`;
 }).join('');
 const more=links.length===1&&!t.record.inTitle&&seen.length?
   '<div class="alsoIn"><small>同一选段还可合看</small>'+seen.map(n=>'<button data-meet="'+esc(n)+'" data-from="'+esc(t.n)+'" data-here="'+l.key+'">'+esc(n)+'</button>').join('')+'</div>':'';
 const where=view.y==null?'<span>图中这段未系年</span>':view.y===l.year?'':'<span>地图仍在'+displayYear(view.y)+'</span>';
 return `<section class="evidenceOf"><div class="dateOfInk"><b>${rowDate(l)}</b>${where}</div>${marked}${more}</section>`;
}
// Use the same dates in both directions. A row may have no printed
// date at this zoom, and a printed date may belong to several rows.
// The hollow ring stays at the true notch. No floating type covers the rule.
let indicatedSlip=null;
function eraseReed(){
 if(!indicatedSlip)return;
 for(const node of indicatedSlip.lit)node.classList.remove('tideInk');
 const el=$('reed');
 el.hidden=true;el.removeAttribute('data-to');
 indicatedSlip=null;
}
function pointToSlip(el){
 const link=el?.closest?.('[data-ripple],.dateStamp');
 if(!link||scale.busy()||!inPort(view)||$('folio').open){eraseReed();return}
 if(link===indicatedSlip?.source)return;
 eraseReed();
 const y=Number(link.dataset.ripple??link.dataset.ruler);
 const stamp=$('words').querySelector('.dateStamp[data-ruler="'+y+'"]');
 const lit=stamp===link?Array.from(inner.querySelectorAll('[data-ripple="'+y+'"]')):[link];
 if(stamp)lit.push(stamp);
 for(const n of lit)n.classList.add('tideInk');
 indicatedSlip={source:link,lit};
 const status=$('reed');
 if(!withinTime(view,y)){status.hidden=true;return}
 status.style.left=horizontalYear(view,y)*100+'%';
 status.dataset.to=String(y);
 status.classList.toggle('atCursor',y===view.y);
 status.hidden=false;
}
function meetAgain(s,l){
 const n=s.n||l.names[0],count=s.strand?strandList(s).length:tideCount(n);
 if(!n||!s.partner&&count<2&&!l.allNames.some(m=>sharedEntry(n,m)))return;
 const b=document.createElement('button');b.id='otherDates';
 const tag=s.partner?shoreLabel(s):n;
 b.setAttribute('aria-label','沿'+tag+'看全部'+count+'则，留在'+displayYear(s.y)+'图');
 b.title='看'+tag+'的选文';
 b.innerHTML=s.partner?(count>1?'看'+count+'则':'看索引'):count>1?'<span>'+esc(penned(n,s.y))+'</span>共'+count+'则':'看同文';
 b.onclick=e=>{viewShore(n,s.partner);if(!e.detail)landFocus()};
 topNote.insertBefore(b,$('release'));
}
function fitAnotherYear(){
 if(!paperNote.classList.contains('fold'))return;
 const b=$('otherDates'),why=$('why'),book=footNote.getBoundingClientRect();
 const room=Math.floor(book.left-why.getBoundingClientRect().left-6);
 if(room>0)why.style.maxWidth=room+'px';
 if(!b)return;
 b.classList.add('inBand');
 const rect=b.getBoundingClientRect();
 if(rect.right>book.left-5)b.classList.remove('inBand');
}
function smallerIndex(s,l){
 const b=$('otherDates');
 if(!b||b.offsetHeight||s.k!==l.key||s.match||!s.open)return '';
 const text=s.partner?'回看两处选文':'沿'+penned(s.n||l.names[0],s.y)+'看各年';
 return '<button data-unfold="1">'+esc(text)+'</button>';
}
function landFocus(){
 const k=currentTurn();
 (inner.querySelector('[data-visit="'+k+'"]')||$('why'))?.focus({preventScroll:true});
}
function lightMooring(s){
 const n=s.strand,b=$('bearing'),exact=oneTurn(s,s.y);
 const dest=closestTurn(s,s.y),pretty=esc(shoreLabel(s)),total=strandList(s).length;
 b.hidden=false;
 const target=exact?.list||[];
 const step=(l)=>`<button data-visit="${l.key}" aria-label="展读${esc(n)} · ${rowDate(l)}，${esc(editionHeadline(l))}">${target.length===1?'<small>展读</small>':''}${esc(l.tick)}</button>`;
 const missing=readingNames(s).filter(q=>!isPresent(q,s.y));
 const there=missing.length?'<span class="offMap">'+esc(s.partner&&missing.length===1?missing[0]:'')+'未单绘</span>':'';
 const invite=exact?target.map(step).join(''):`<button data-dock="1" aria-label="看${pretty}的${total}则">看${total}则</button>`;
 b.innerHTML=`<button data-dock="1" class="alongName" aria-label="沿${pretty}看各年文字"><span class="slipName">${pretty}</span>${there}</button>${invite}
  ${!exact&&dest?'<button class="resumeYear" data-nearest="'+dest.year+'">到'+displayYear(dest.year)+'</button>':''}
  <button data-unmoor="1" title="回到全部年次" aria-label="取消沿${n}选读">${icon('x')}</button>`;
}
function harborEvents(){
 for(const surface of [inner,$('words')]){
   surface.addEventListener('pointerover',e=>{if(e.pointerType==='mouse'&&!e.buttons)pointToSlip(e.target)});
   surface.addEventListener('pointerleave',eraseReed);
   surface.addEventListener('focusin',e=>pointToSlip(e.target));
   surface.addEventListener('focusout',eraseReed);
 }
 inner.addEventListener('scroll',()=>{
   const row=indicatedSlip?.source;
   if(!row||!inner.contains(row))return;
   // Arrow keys can scroll the focused row into view before the next paint.
   const active=document.activeElement;
   if(row.contains(active)&&active.matches(':focus-visible')){
     const r=row.getBoundingClientRect(),v=inner.getBoundingClientRect();
     if(r.bottom>v.top&&r.top<v.bottom)return;
   }
   eraseReed();
 },{passive:true});
 inner.addEventListener('keydown',e=>{
   if(!inPort(view)||e.metaKey||e.ctrlKey||e.altKey||!['ArrowDown','ArrowUp'].includes(e.key))return;
   const t=e.target.closest('[data-ripple]');if(!t)return;
   const order=e.key==='ArrowDown'?1:-1;
   const node=order>0?t.nextElementSibling:t.previousElementSibling;
   if(node){
     const target=node.querySelector(e.target.dataset.proof?'[data-proof]':'[data-visit]');
     target.focus({preventScroll:true});node.scrollIntoView({block:'nearest',inline:'nearest'});
   }
   e.preventDefault();e.stopPropagation();
 });
 function activate(e){
   const b=e.target.closest('button'),n=view.strand;
   if(!b||!n||scale.busy())return;
   const d=b.dataset;
   if(d.visit){
      visitFromShore(n,d.visit);
      if(!e.detail)$('why')?.focus({preventScroll:true});
   }else if(d.proof){
      const t=fromEntry(view,byKey(d.proof));
      eraseReed();
      if(t)reader.read(t.l,0,null,t);
   }else if(d.pagebtn)flipSlip(Number(d.pagebtn));
   else if(d.dock){viewShore(n,view.partner);if(!e.detail)landFocus()}
   else if(d.nearest)look(Number(d.nearest));
   else if(d.solo){viewShore(d.solo);if(!e.detail)landFocus()}
   else if(d.unmoor){leaveShore();if(!e.detail)$('slide').focus({preventScroll:true})}
 }
 paperNote.addEventListener('click',activate);
 $('bearing').addEventListener('click',activate);
}

function showCoast(n){
 const label=$('bankHint');
 const paired=view.partner;
 if(!inPort(view)){label.hidden=true;return}
 const options=isPresent(view.strand,view.y)&&[...crossIndex.get(view.strand)?.keys()||[]].filter(k=>isPresent(k,view.y));
 const meet=possibleMate(view,n);
 label.hidden=!paired&&!options?.length;
 if(label.hidden)return;
 const zone=shoreLabel(view);
 const message=paired?'点书页，查两个名字的来处':
    meet?zone+'与'+n+'　合看 '+meet.items.length+' 则':'再点金线上的名字，找同段文字';
 label.classList.toggle('peek',!!meet);
 if(label.textContent!==message)label.textContent=message;
 for(const row of inner.querySelectorAll('[data-ripple]')){
   const emphasis=!!meet?.items?.some(t=>t.l.key===row.dataset.id);
   row.classList.toggle('resonant',emphasis);
   row.classList.toggle('quieter',!!meet&&!emphasis);
 }
}

// In a local selection let nearby dates separate just enough to read.
// The notches, gestures and scale remain on the 942-year calendar.
// Least-squares placement of the selected labels with ordered separation.
function fitStamps(list,length,room,gap,maxSpan=Infinity){
 const limit=room-(length-gap);
 if(limit<0)return null;
 const sets=[];
 for(const item of list){
   let g={a:item.x-item.offset,items:[item]};
   while(sets.length&&sets.at(-1).a>g.a){
     const k=sets.pop(),all=k.items.concat(g.items);
     g={a:(k.a*k.items.length+g.a*g.items.length)/all.length,items:all};
   }
   sets.push(g);
 }
 for(const set of sets){
   for(const t of set.items){
     t.cx=t.offset+clamp(set.a,0,limit)+1;
     if(Math.abs(t.cx-t.x)>maxSpan)return null;
   }
 }
 return list;
}
function tideCaptions(s,width,em){
 const rows=strandYears(s).filter(t=>withinTime(s,t.year));
 if(!rows.length)return [];
 const gap=width<410?4:width<860?8:13;
 const preferred=clamp(Math.floor(em*.94),13,20);
 const room=Math.max(1,width-2);
 const candidates=rows.map(r=>{
   const l=r.list.find(l=>l.key===(s.rollKey||s.k))||r.leaf;
   const y=r.year,tag=shortYear(y)+'年',x=horizontalYear(s,y)*width;
   return {x,y,l,tag,level:preferred,stamp:true,distance:Math.abs(y-s.y)};
 });
 const priority=candidates.slice().sort((a,b)=>a.distance-b.distance||b.y-a.y);
 const maxSpan=rows.length<=3?Math.min(180,room*.39):Math.min(136,Math.max(60,room*.155));
 const fit=(items,titles=false,fs=preferred,strict=true)=>{
   let length=0;
   const list=items.slice().sort((a,b)=>b.y-a.y).map(d=>{
     const digits=String(civil(d.y)).length;
     const size=Math.ceil((d.tag.length-digits+digits*.67+.28)*fs)+(titles?Math.ceil((d.l.tick.length+.82)*fs*.87)+3:0);
     const offset=length+.5*size;
     length+=size+gap;
     return {...d,level:fs,size,offset,include:titles};
   });
   return fitStamps(list,length,room,gap,strict?maxSpan:Infinity);
 };
 if(rows.length<=4&&room>320){
   const wide=fit(candidates,true);
   if(wide)return wide;
 }
 const all=fit(candidates);
 if(all)return all;
 if(rows.length<=4){
   const dense=fit(candidates,false,13,false);
   if(dense)return dense;
 }
 const taken=[];
 for(const d of [priority[0],priority[1],candidates[0],candidates.at(-1),...priority]){
   if(d&&!taken.includes(d)&&fit(taken.concat(d)))taken.push(d);
 }
 return fit(taken)||[];
}
function dateStamp(d){
 const {l,y,cx,x,size,level,tag,include}=d;
 const subject=d.double?esc(tag)+"，两则选文":esc(l.tick);
 const dx=x-cx;
 const length=Math.hypot(dx,7);
 const tilt=Math.atan2(-7,-dx);
 const ink=`<i style="left:calc(50% + ${dx.toFixed(2)}px);width:${length.toFixed(2)}px;transform:rotate(${tilt.toFixed(5)}rad)"></i>`;
 return `<button class="dateStamp" data-ruler="${y}" style="left:${cx.toFixed(2)}px;width:${size}px;font-size:${level}px" aria-label="${displayYear(y)}，${subject}，前往这年"><span>${tag}</span>${include?'<small>'+esc(l.tick)+'</small>':''}${ink}</button>`;
}
