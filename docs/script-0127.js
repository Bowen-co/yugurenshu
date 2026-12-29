'use strict';
// The reader chooses the relation. Never add these pairs to the editor's
// comparisons or the record of a work. The local URL is the only persistence.
function urlFor(s){
 const base=pageURL(s);
 return !s.pin?base:base+'~'+s.pin+(s.match?'+'+s.match+'~'+s.turn:'');
}
function fromHash(h){
 if(!h.includes('~'))return ordinaryPage(h);
 const [base,code,flip,...more]=h.split('~');
 const s=ordinaryPage(base);
 if(s.cz||s.stay||s.gPage||s.xw||s.su||s.tide||s.studyMap||s.bank||s.county||s.heard||!code||more.length||s.from||s.issue||s.span||pageURL(s)!==base)return s;
 const [first,other,...extra]=code.split('+'),a=decodeSide(first);
 if(!a||extra.length)return s;
 if(other===undefined&&flip===undefined)return {...s,pin:first,ready:true};
 if(s.strand)return s;
 const b=decodeSide(other);
 if(!b||sameLine(a,b)||!['0','1'].includes(flip))return s;
 const now=flip==='0'?a:b;
 if(!s.open||s.k!==now.l.key||s.n!==now.n||s.y!==now.y)return s;
 return {...s,pin:first,match:other,turn:Number(flip),ready:true};
}
function pairAt(s){
 if(!s.pin||!s.match)return null;
 const a=decodeSide(s.pin),b=decodeSide(s.match);
 return a&&b&&!sameLine(a,b)?[a,b]:null;
}
function cameraOf(s){
 return {px:s.px,py:s.py,frame:s.frame,z:s.z,zoomBand:s.zoomBand};
}
function keptMap(s,y=s.y){
 return {...mapAt(s,y),pin:s.pin,pinCam:s.pinCam,trace:''};
}
function pairPage(s,other,turn=1,saved=null){
 const a=decodeSide(s.pin),b=decodeSide(other);
 if(!a||!b||sameLine(a,b))return null;
 const v=turn?b:a,cam=saved?.[turn]||(!turn&&s.pinCam)||(s.y===v.y?cameraOf(s):{...cleanView(v.y),zoomBand:undefined});
 return {...at(s,v.y,v.n,v.l.key),...cam,from:'',trace:'',match:b.code,turn,saved};
}
function retain(v){
 if(!v||scale.busy())return;
 const same=v.y===view.y&&v.l.key===view.k;
 const map={...keptMap(view,v.y),roll:false,rollKey:'',issue:false,strand:'',partner:'',pin:v.code,pinCam:same?cameraOf(view):undefined};
 if(v.y!==view.y)Object.assign(map,cleanView(v.y),{zoomBand:undefined});
 showNext(map);
}
function dropMark(){
 if(!view.pin||scale.busy())return;
 const base=view.match?mapAt(view,view.y):{...view};
 showNext({...base,pin:'',pinCam:null,match:'',saved:null,turn:0,trace:''});
}
function selectVerse(code){
 if(scale.busy())return;
 const v=decodeSide(code),old=decodeSide(view.pin);
 if(!v)return;
 if(!old){retain(v);return}
 if(sameLine(old,v)){dropMark();return}
 const page=pairPage(view,v.code);
 if(page)showNext(page);
}
function turnPair(index){
 const pair=pairAt(view);
 if(!pair||scale.busy()||index===view.turn||![0,1].includes(index))return;
 const saved=[...(view.saved||[])];
 saved[view.turn]=cameraOf(view);
 const page=pairPage(view,view.match,index,saved);
 if(page)showNext(page);
}
const ribbon=()=>'<svg class="ribbon" viewBox="0 0 18 24" aria-hidden="true"><path d="M3 2h12v19l-6-4-6 4z"/></svg>';
function keepButton(l,i,s){
 const code=lead(l,i,s.n),v=decodeSide(code),a=decodeSide(s.pin);
 if(!v)return '';
 const same=a&&sameLine(v,a);
 const label=same?'已留':a?'对读':l.book.raw?'留图上':'留转述';
 const hint=same?'取消所留':a?'把'+(l.book.raw?'这句':'这条转述')+'和'+verseAt(a)+'并读':l.book.raw?'留在图上，再选别处的一句对读':'把这条纪年稿转述留在图上，另选一则对读';
 return `<button class="keep${same?' isKept':''}" data-keep="${code}" title="${esc(hint)}" aria-label="${esc(lineVoice(v)+'，'+v.brief+'。'+hint)}">${a&&!same?icon('twin'):ribbon()}<span>${label}</span></button>`;
}
function memoHeading(s){
 const a=decodeSide(s.pin),inHand=!!(a&&!s.match),el=$('memo');
 desk.classList.toggle('keeping',inHand);
 desk.classList.toggle('joined',!!s.match);
 el.hidden=!inHand;
 if(el.dataset.ref===(inHand?a.code:''))return;
 el.dataset.ref=inHand?a.code:'';
 if(!inHand){el.replaceChildren();return}
 const link=letterFor(a,pairedWords(a)[0]);
 const title=verseAt(a)+'，'+a.line.plain;
 el.innerHTML=`<button id="heldText" title="${esc(title)}" aria-label="${esc('重读所留的'+authored(a)+'，'+title)}">
  ${ribbon()}<small>${esc(yearName(a))}${a.l.book.raw?'':'转述'}<span>${literalYear(a)?'':' · '+esc(lineVoice(a))}</span></small>
  <b>${link?commonInk(link):esc(a.brief)}</b></button><button id="drop" title="取消留句" aria-label="取消留句">${icon('x')}</button>`;
 $('heldText').onclick=()=>reader.read(a.l,a.k);
 $('drop').onclick=dropMark;
}
function pairHeading(s,pair){
 const v=pair[s.turn],other=pair[1-s.turn];
 const interval=Math.abs(v.y-other.y);
 const blink=letterFor(...pair),sameSign=differentSpeakers(...pair);
 const gap=interval?(pair.some(t=>!t.l.source.spring)?'编年相隔 ':'相隔 ')+interval+' 年':v.l.doc===other.l.doc?'同篇两处':'同年收录';
 const heading=hintFor(pair[0],pair[1]);
 inkHeading(s,v.l);
 const spacing=document.createElement('small');spacing.className='shortGap';spacing.textContent=gap;
 if(!v.l.source.contextId)$('why').append(spacing);
 topNote.querySelector('#release').setAttribute('aria-label','合上两句，回到当前年份');
 $('release').onclick=dropMark;
 const pick=(t,i)=>{
   const hit=s.turn===i,missing=!isPresent(t.n,t.y);
   const author=lineVoice(t),phrase=t.line.short;
   return `<button type="button" class="choice" data-turn="${i}" aria-pressed="${hit}" aria-label="${esc((hit?'正在看':'转到')+verseAt(t)+'，'+t.line.plain)}">
    <span class="which"><b>${esc(refText(t))}</b><span>${sourceYear(t)}${missing?' · 未单绘':''}</span>
     <i>${hit?'当前地图':s.y===t.y?'看这处':'看这年'}</i></span>
    <span class="voice"><b>${esc(author)}</b>${phrase?'<q>'+(blink?commonInk(blink,i===0):esc(phrase))+'</q>':'<small>现代转述</small>'}</span>
    <span class="take">${wordmark(t.line.text)}</span></button>`;
 };
 const sameBook=pair[0].l.doc===pair[1].l.doc;
 inner.innerHTML=`<div class="interval"><span>${esc(gap)}</span><i></i><span>${sameSign?'同名分读':namesEarlier(...pair)?'原文提及晁错':bookPair(...pair)}</span></div>
  ${heading&&(!sameBook||blink)?question(heading+'？'):''}
  <div class="choices">${pair.map(pick).join('')}</div>`;
 const both=pair.every(v=>v.l.book.raw);
 footNote.innerHTML=`<button class="source" id="book" aria-haspopup="dialog">${icon('book')}${both?'并读原文':'并读两段'}</button>
    <button id="continueWith" title="留着${esc(lineVoice(v))}这句，再找另一处">${ribbon()}留当前这句再找</button>`;
 $('book').onclick=()=>reader.chosen(pair);
 $('continueWith').onclick=()=>retain(v);
}
function freeReading(pair){
 const [a,b]=pair,dt=Math.abs(a.y-b.y),same=a.l.doc===b.l.doc;
 const note=same?'同一篇中的两处。':dt?'两处编排相隔 '+dt+' 年。':'两处编在同一年。';
 const link=letterFor(a,b),signs=differentSpeakers(a,b),old=oldComment(a,b);
 const reading=signs?{q:'同名的两个人',note:separateNote}:link?{q:link.q+'？',note:link.note}:old?{q:old.q,note:old.text}:null;
 const insight=reading?`<details class="underLetter${signs?' separate':old&&!link?' inherited':''}"><summary>编者读法　·　${esc(reading.q)}</summary><p>${esc(reading.note)}</p></details>`:'';
 const sketch=pair.some(t=>!t.l.book.raw);
 const relation=namesEarlier(a,b)?'前127年条，主父偃用「前日鼂錯是也」举了个旧例。「鼂錯」即晁错。这里提到他的事，没说引了他的原话。':signs?'':same?'两句各有上下文。':'这里只并读文字，不据此推断相遇或影响。';
 const warning=(pair.some(t=>t.l.source.contextId)?'问答实年未定。':'')+roleWarning(a,b);
 const line=(t,i)=>{
  const v=t.line,l=t.l,aligned=readingsAligned.get(l.key)?.[t.k];
  const align=aligned?' role="group" tabindex="0" data-main="'+aligned.main+'" aria-label="'+esc(v.label)+'，左右键逐句对照原文与白话"':'';
  const clue=additionalPassageForPair(t,pair[1-i]);
   const first=`<span>${esc(refText(t))} · ${yearName(t)}</span>`;
  return `<section class="ownCut ${aligned?'half parallel':'half'}" data-voice="${t.code}"${align}>
    <div class="ownTop">${first}<small>${esc(leafType(t))}</small></div>
    <h4>${esc(l.question)}</h4>
    <p class="circumstances">${esc(settingOf(l,t.n))}</p>
    <div class="cap"><b>${esc(v.label)}</b><small>${locationFor(l,v)}</small></div>
    <blockquote>${parallelText(l,t.k,0)}</blockquote>
    ${aligned?'<p>'+parallelText(l,t.k,1)+'</p><span class="sr" role="status"></span>':''}
    <div class="ownLinks"><button data-whole="${t.code}"${clue?' data-intro="1"':''}>${clue?esc(clue.link):'看上下文'}</button>
      <button data-cite="${l.key}" data-own="${t.k}">${authored(t)}出处 ${icon('book')}</button></div>
  </section>`;
 };
 return `<article class="juxtapose"><div class="by">自己选的两处　·　研究候选</div>
   <p class="discretion">${note}${warning}${relation}${sketch?'标有「现代转述」的段落取自纪年稿。':''}</p>
   <div class="duo">${pair.map(line).join('')}</div>${insight}<p class="nameBasis">图上的地名用来查找文字。说话的地点，还要另看原文有没有交代。</p></article>`;
}
function onMapOptions(s){
 const box=$('otherYears'),held=decodeSide(s.pin),pair=pairAt(s);
 const visible=!s.roll&&!s.strand&&held&&(pair||!s.open&&held.y===s.y)&&!scale.busy();
 const key=visible?[held.code,s.y,s.match,s.turn].join('~'):'';
 box.hidden=!visible;
 if(box.dataset.rows===key)return;
 box.dataset.rows=key;
 box.replaceChildren();
 if(!visible)return;
 box.classList.toggle('counterpart',!!pair);
 const drawn=new Set();
 if(pair){
   const other=pair[1-s.turn];
   if(other.n===s.n||!isPresent(other.n,other.y)||!isPresent(other.n,s.y))return;
   const control=document.createElement('button');
   control.type='button';control.dataset.lookup=other.n;
   control.dataset.opposite=String(1-s.turn);
   control.setAttribute('aria-label','换到另一句 · '+verseAt(other));
   control.innerHTML='<small>换看'+(other.y===s.y&&other.l.source.spring?'同年':yearName(other))+' · '+esc(refText(other))+'</small><b>'+esc(other.brief)+(other.l.book.raw?'':' · 转述')+'</b>';
   control.onclick=()=>turnPair(1-s.turn);
   box.append(control);return;
 }
 for(const v of nearbyVerses(held)){
   if(v.n===held.n||drawn.has(v.n)||!isPresent(v.n,v.y)||!isPresent(v.n,s.y))continue;
   drawn.add(v.n);
   const chip=document.createElement('button');
   chip.type='button';chip.dataset.pairing=v.code;
   chip.dataset.lookup=v.n;
   // The visible date belongs to the other text. No location of speech
   // or path is asserted by this shortcut to the same index name.
   const link=letterFor(held,v);
   chip.innerHTML=`<small>${v.y===s.y&&!v.l.source.contextId&&v.l.source.spring?'同年':yearName(v)} · ${esc(refText(v))}${v.l.book.raw?'':' · 转述'}</small><b>${link?commonInk(link,false):esc(trailTitle(held,v))}</b>`;
   chip.setAttribute('aria-label','对读'+verseAt(v)+'，'+v.brief);
   chip.title=(differentSpeakers(held,v)?'同名分读 · ':'对读 · ')+lineVoice(v)+'　'+v.line.plain;
   chip.onclick=()=>selectVerse(v.code);
   box.append(chip);
   if(drawn.size>=7)break;
 }
}
function optionSeats(w,height,labels,test,avoid){
 const box=$('otherYears');
 if(box.hidden)return;
 const pair=box.classList.contains('counterpart');
 const cap=height<320?1:w<560?2:3;
 const used=[],cells=Array.from(box.children);
 for(const item of cells)item.hidden=false;
 const dims=cells.map(button=>[button.offsetWidth,button.offsetHeight]);
 for(let k=0;k<cells.length;k++){
   const chip=cells[k],t=labels.find(v=>v.dataset.n===chip.dataset.lookup);
   chip.hidden=true;
   if(!t||t.hidden||used.length>=cap||!t.seat||pair&&height<300)continue;
   const [x,y,a,b]=t.seat,[u,v]=dims[k],cx=x+a/2,cy=y+b/2;
   const options=[];
   for(const d of [5,10,17,26,38,51,68,85]){
     for(const offset of [0,-.18,.18,-.34,.34,-.45,.45]){
       const left=clamp(cx-u/2+u*offset,6,w-u-8);
       options.push([left,y-v-d],[left,y+b+d]);
     }
     options.push([x+a+d,cy-v/2],[x-u-d,cy-v/2]);
   }
   for(const [left,top] of options){
     const i=Math.round(left),j=Math.round(top);
     if(test(i,j,u,v,5))continue;
     const r=[i,j,u,v];
     used.push(chip);avoid.push(r);
     chip.style.transform='translate('+i+'px,'+j+'px)';
     chip.hidden=false;break;
   }
 }
 if(!pair)showRelay(view,used);
}
function indicateHeld(s){
 const a=decodeSide(s.pin),el=$('marks');
 el.hidden=!a;
 if(!a){el.replaceChildren();return}
 const pair=pairAt(s);
 el.innerHTML=(pair||[a]).filter(v=>withinTime(s,v.y)).map((v,i)=>`<i data-at-year="${v.y}" style="left:${horizontalYear(s,v.y)*100}%"></i>`).join('');
}

function commonInk(link,here=true){
 const cue=(here?link.here:link.there).cue;
 const [before,after]=cue.split(link.word);
 return esc(before)+'<span class="grain">'+esc(link.word)+'</span>'+esc(after);
}
function markBoth(pair){
 const link=letterFor(...pair);
 if(!link)return;
 const quotes=document.querySelectorAll('#paper .ownCut blockquote');
 [link.here,link.there].forEach((t,i)=>{
   const line=quotes[i],parts=[],end=t.index+link.word.length;
   if(!line||line.textContent!==t.v.line.quote)return;
   // Leave the existing word units, modern equivalents and source offsets
   // untouched, even where a highlight crosses a nested emphasis element.
   let off=0;
   const walk=document.createTreeWalker(line,NodeFilter.SHOW_TEXT);
   while(walk.nextNode()){
     const node=walk.currentNode,a=Math.max(0,t.index-off),b=Math.min(node.length,end-off);
     if(b>a)parts.push({node,a,b});
     off+=node.length;
   }
   for(const {node,a,b} of parts){
    const r=document.createRange();r.setStart(node,a);r.setEnd(node,b);
    const el=document.createElement('span');el.className='grain';r.surroundContents(el);
   }
 });
}
function showRelay(s,placed){
 const button=$('relay'),welcome=$('welcome');
 if(s.strand||s.open||!s.pin||scale.busy()||!$('bookmarks').hidden){button.hidden=true;return}
 const a=decodeSide(s.pin);
 const first=s.y===a.y&&nearbyVerses(a)[0];
 const link=first&&letterFor(a,first);
 // A text may share a map name with the held one, or its name may belong
 // to a different sheet. Give it a time link, never a substitute location.
 const invite=first&&(link?!placed.some(b=>b.dataset.pairing===first.code):!placed.length);
 button.hidden=!invite;
 welcome.hidden=!!invite;
 if(invite){
  if(button.dataset.relay===first.code&&button.dataset.held===s.pin)return;
  button.dataset.relay=first.code;
  button.dataset.held=s.pin;
  button.setAttribute('aria-label','对读'+verseAt(first)+'，'+first.brief);
  button.innerHTML='<span class="slipOpen">'+icon('twin')+'对读</span><small>'+esc(yearName(first))+(first.l.book.raw?'':'转述')+'</small><b>'+(link?commonInk(link,false):esc(first.brief))+'</b>';
  button.onclick=()=>selectVerse(first.code);
 }else{
  const cue=welcome.querySelector('span');
  const message=placed.length?'点纸签对读，或另选一处':'点图名，或拖动年轴另选一句';
  if(cue.textContent!==message)cue.textContent=message;
 }
}
