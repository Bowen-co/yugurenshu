'use strict';
// Keep an open diagram inside the atlas. The main date scale owns all drags.
function atlasBuds(s,bar){
 const offer=atlasIntro[s.y];
 if(!offer||!normalBook(s))return false;
 // A private return to the river with selected lines takes precedence.
 if(banksAt.has(s.y)&&rememberedHere(s))return false;
 const [key,label,span]=offer;
 const door=document.createElement('button');
 door.type='button';door.dataset.mapPage=key;door.dataset.folioAt=s.y;
 door.setAttribute('aria-label','图解，'+span+(span===label?'':'，'+label));
 door.setAttribute('aria-controls','handscroll');
 door.innerHTML=`<b>图解</b><span>${label}</span>`;
 const bridge=bar.querySelector('[data-bank],[data-hear],[data-leaf="E039"]');
 if(bridge)bridge.remove();
 const other=bar.querySelector('[data-leaf]');
 if(other)other.querySelector('.slipName')?.remove();
 if(other&&isFord(s.y))other.querySelector('.slipTitle').textContent=span;
 if(other&&isHearth(s.y))other.querySelector('.slipTitle').textContent=homesteads.get(s.y).heading;
 if(other&&s.y===202)other.querySelector('.slipTitle').textContent='定都之争';
 if(other&&s.y===-189)other.querySelector('.slipTitle').textContent='西迁长安';
 if(!bar.children.length&&s.y===-39){
    const another=document.createElement('button');
    another.dataset.tract='autumn';another.type='button';
    another.innerHTML=`<span class="slipOpen">${icon('book')}<span>展读</span></span><span class="slipTitle">张伋获罪</span>`;
    bar.append(another);
 }
 bar.hidden=false;bar.classList.add('twoInks');bar.prepend(door);
 bar.setAttribute('aria-label',displayYear(s.y)+'，图解与文字');
 return true;
}
const atlasShortcut=(y,k,label)=>atlasTarget(y,k,icon('map')+' 图解　'+label,'atlasShortcut');
function searchStudies(q){
 if(!q)return '';
 const matches=(...terms)=>terms.some(t=>q===token(t));
 const all=matches('图解','表里');
 const isLuo=matches('洛阳','雒阳');
 const date=matches('定都','都城','迁都');
 let output='';
 if(all||isLuo||date||matches('洛阳与长安','长安','定都之争','西汉定都','刘邦','张良','群臣','关中','高祖定都','四面受敌','河渭','长安与洛阳','娄敬','洛阳的四面','前202','前202年','公元前202年')){
   const k=matches('张良','四面受敌')?'siege':matches('娄敬')?'tribute':matches('长安','关中')?'shield':matches('河渭')?'peace':'court';
   output+=atlasShortcut(202,k,'定都之争 · 前202年');
 }
 if(matches('栎阳','前200年','前200','公元前200年','未央宫','迁入长安'))output+=atlasShortcut(200,'palace','住进长安 · 前200年');
 if(matches('光武','光武帝','刘秀','光武定都','公元25年','25年','建武元年'))output+=atlasShortcut(-24,'new','光武定都 · 25年');
 if(all||isLuo||matches('光武','刘秀','光武帝','查田亩','查田','光武查田','光武夺田','光武度田','度田','皇子','一牍四郡','一张查田文书','一牍四地','比田数','不可问','可问','田亩','四郡','史料图解','39年','公元39年','陈留','相方','帝城','帝乡','河南','南阳','颍川','弘农','潁川','蔡阳')){
   const id=matches('河南','帝城')?'henan':matches('帝乡','南阳','蔡阳')?'nan':matches('弘农')?'hong':matches('颍川','潁川')?'ying':'all';
   output+=atlasShortcut(-38,id,'光武度田 · 39年');
 }
 if(matches('张伋','河南尹','公元40年','40年','度田次年','查田次年'))output+=atlasShortcut(-39,'henan','河南尹张伋 · 40年');
 if(all||date||matches('董卓迁都','西迁','董卓','杨彪','迁民','西迁长安','190年','公元190年'))output+=atlasShortcut(-189,matches('杨彪')?'calm':'order','迁都与迁民 · 190年');
 return fordMatches(q)+output+homeMatches(q);
}
function atlasProofLink(key,label){
 return `<button type="button" data-leaf-proof="${key}" aria-haspopup="dialog">${label}${icon('book')}</button>`;
}
function updateStudy(y,k,access=false,where=''){
 const s=current(),next=viewOfStudy(y,k);
 if(!next||!s.studyMap||scale.busy()||reader.open())return;
 if(next.studyMap!==s.studyMap||s.y!==y){
   const rememberWhy=s.y===-38&&s.studyMap==='why'&&y===-39&&k==='all';
   const retained=s.y===y?cameraOf(s):s.atlasMemory?.y===y?cameraOf(s.atlasMemory):{};
   const hearthMemory=isHearth(s.y)&&isHearth(y)?{...s.hearthMemory,[s.y]:s.studyMap,[y]:k}:undefined;
   const fordMemory=isFord(s.y)&&isFord(y)?{...s.fordMemory,[s.y]:s.studyMap,[y]:k}:undefined;
   showNext({...next,...retained,rememberWhy,hearthMemory,fordMemory,openReply:hearthMemory&&s.openReply,studyBack:s.studyBack,studyYear:s.studyYear,studyFocus:s.studyFocus,
       resumeReach:s.resumeReach,atlasMemory:s.atlasMemory},{track:false});
 }
 if(access)studyFocus(where);
}
function visitPrint(y,key,e,fold,city=''){
 const s=current(),chosen=viewOfStudy(y,key);
 if(!chosen||scale.busy())return;
 if(s.studyMap&&(!fold||s.y===y&&s.studyMap===key)){
    if(reader.open())reader.close();
    updateStudy(y,key,!e?.detail);return;
 }
 if(s.open&&!s.studyMap)s.readTop=inner.scrollTop;
 const reopen=fold?.();
 const b=e?.target?.closest('[data-map-page]');
 const dest=b?.closest('#bookmarks')?'#bookmarks [data-map-page]':b?.closest('#note')?'#note [data-map-page]':'#slide';
 chosen.studyFocus=city?'#names button[data-n="'+CSS.escape(city)+'"]':dest;
 chosen.studyYear=s.y;
 if(!s.open&&!isBank(s)&&!isLocal(s)&&s.y===y)Object.assign(chosen,cameraOf(s));
 if(!s.open&&!isBank(s)&&!isLocal(s)&&!s.roll&&!s.strand&&!s.pin)chosen.atlasMemory={...s};
 const address=viewURL(s);
 chosen.studyBack=address;
 if(reopen){
   if(positions.length&&viewURL(positions.at(-1))===address)positions.pop();
   remember(s);
   foldedChapters.set(positions.at(-1),reopen);
   showNext(chosen,{track:false});
 }else showNext(chosen);
 if(!e?.detail)studyFocus();
}
function studyFocus(where){
 const box=$('handscroll');if(box.hidden)return;
 const target=where&&box.querySelector(where)||box.querySelector('.fordTrack:not([data-series=hong]) [aria-pressed="true"]')||box.querySelector('.fordPlace[aria-pressed="true"]')||box.querySelector('.homeYears [aria-current="date"]')||box.querySelector('.atlasSelect [aria-pressed="true"]')||box.querySelector('.fieldCoin,.lit button')||box.querySelector('#atlasExit');
 target?.focus({preventScroll:true});
}
function closeStudy(){
 if(!current().studyMap)return;
 goBack();
}
function ordinaryFromStudy(){
 const s=current(),mem=s.atlasMemory;
 if(mem?.y===s.y&&positions.length&&viewURL(positions.at(-1))===s.studyBack&&!foldedChapters.has(positions.at(-1)))goBack();
 else showNext({...blank(s.y),ready:true,loupe:s.loupe});
}
function atlasReadScroll(){
 const page=$('atlasSheet');
 if(!page||!current().studyMap)return;
 const bottom=page.scrollHeight-page.clientHeight;
 $('atlasPage').classList.toggle('scrollStart',page.scrollTop>4);
 $('atlasPage').classList.toggle('scrollEnd',page.scrollTop>bottom-3);
 $('atlasPage').style.setProperty('--progress',(100*page.scrollTop/(bottom||1))+'%');
 current().atlasTop=page.scrollTop;
}
function atlasMast(c){
 const tab=c.side==='slip'?(c.y===-39?'度田次年':'光武度田'):c.side==='later'?'迁都与迁民':c.side==='east'?'东汉定都':'定都之争';
 return `<div class="atlasKnot">
 <button id="foldRegion" title="回到这年的全图">${icon('map')}${displayYear(c.y)}<i></i><span>${tab}</span></button>
 <button id="atlasExit" aria-label="合上图解，回到来处">${icon('x')}</button></div>`;
}
function atlasQuote(c){
 return `<button type="button" class="atlasPull" data-leaf-proof="quote" aria-haspopup="dialog">
 <span><small>${c.from}</small><b lang="zh-Hant">${esc(c.quote)}</b></span>${icon('book')}</button>`;
}
function atlasCrestChoices(c){
 if(c.side==='east')return '';
 const controls=citySides[c.side];
 return `<div class="atlasSelect" role="group" aria-label="换一种看法">
   ${controls.map(([k,who,t],i)=>`<button type="button" aria-pressed="${k===c.key}" data-city-mode="${k}" aria-label="${who}，${t}" title="${t}">
   <b>${who}</b><span>${t}</span></button>`).join('')}
 </div>`;
}
function atlasBelow(c){
 const go=(k,label)=>atlasTarget(cityLens.get(k).y,k,label,'atlasAfter');
 let text='';
 const details=(k,v)=>`<button type="button" data-atlas-river="${k}">${icon('map')} ${v}</button>`;
 if(c.side==='luo'||c.side==='west'){
    const west=c.side==='west';
    text=go(west?'court':'shield',west?'再看洛阳':'换看长安')+go('decree','刘邦的决定');
 }else if(c.side==='time'){
    text=go('court','回看议都')+go('new','25年 · 光武选洛阳');
 }else if(c.side==='east'){
    text=go('court','前202年 · 议都')+atlasTarget(-38,'henan','39年 · 河南的田数','atlasAfter');
 }else if(c.side==='later')text=go('court','回看刘邦议都')+details(c.key==='calm'?'settle':c.key==='people'?'crowd':'move','河渭之间');
 if(c.side==='slip'){
    const late=c.y===-39;
    text=atlasProofLink(late?'next':'talk',late?'光武后悔什么':'皇子怎么猜的')+
      atlasTarget(late?-38:-39,c.key==='why'?'all':late&&c.key==='all'&&current().rememberWhy?'why':c.key,late?'回到39年':'40年 · 查田获罪','atlasAfter');
 }
 return text;
}
function cityText(c){
 const link=(k,text)=>atlasTarget(cityLens.get(k).y,k,text,'atlasAfter');
 const more=`<button class="smallRiver" data-atlas-river="${c.side==='later'?'move':c.side==='west'&&c.key==='war'?'out':'in'}">${icon('map')} ${c.side==='later'?'查西迁原记':'河渭全图'}</button>`;
 const track=c.side==='east'?'<p class="atlasBridge">公元39年查田时，皇子想到的是城里的近臣。到了190年，董卓提起刘邦和光武帝各自选的都城，想再往西迁。</p>':
   c.key==='siege'?'<p class="atlasBridge">四面来敌，是张良对地势的判断。这段话没有记下一场围城战。</p>':
   c.key==='war'?'<p class="atlasBridge">张良说的是一种设想。具体送什么、送到哪座城，原文没写。</p>':'';
 return `<p class="atlasPlain">${esc(c.body)}</p>${atlasQuote(c)}${track}
 <div class="underNotes">${c.readMore?atlasProofLink('read','展读'):''}
 ${c.y===202?more:''}
 ${c.side==='later'?link('new','25年 · 光武定都'):link('order','190年 · 再议迁都')}</div>`;
}
function printSlipTray(c){
 return `<div class="atlasSelect slipTray" role="group" aria-label="${c.y===-39?'去年文书，':''}选一个地名，也可以左右滑读">
  ${acreageOrder.map(k=>`<button type="button" data-slide-name="${k}" aria-pressed="${c.key===k}">
    <strong>${PARISHES[k].name}</strong><small>${PARISHES[k].avoid?'不可问':'可问'}</small></button>`).join('')}
  <i aria-hidden="true"></i><span aria-hidden="true" class="couple">可问</span><span aria-hidden="true" class="couple">不可问</span></div>`;
}
function fieldText(c){
 const late=c.y===-39,k=c.key;
 return `<h3 class="surveyLine">${late?k==='all'?'今年九月，河南的长官获罪':k==='henan'?'「不可问」就能躲过查办吗？':'还有谁被点了名？':fieldEntries[k].modern}</h3>
   <p class="atlasPlain">${c.body}</p>${atlasQuote(c)}
   <div class="underNotes">${atlasProofLink('read','展读')}${atlasProofLink('case','怎样查田')}
   <button data-see-field="${k}">${icon('map')} 四地方位</button>
   ${atlasTarget(-24,'new','25年 · 定都','atlasAfter')}</div>`;
}

let slideRub=null,avoidDuplicate=0,standbyMap=null;
// At rest the dated sheet is already there under the regional drawing.
// Only reveal it directly when the frame, year and camera still agree.
function canUncover(s){
 const a=standbyMap;
 return !!a&&a.y===s.y&&a.w===innerWidth&&a.h===innerHeight&&a.px===s.px&&a.py===s.py&&
   a.z===s.z&&a.zoomBand===s.zoomBand&&a.frame===s.frame&&!s.open&&!s.pin&&!s.roll&&!s.strand;
}
function sheetHide(){
 const pane=$('handscroll');if(pane.hidden)return;
 endRub('hide');homeRelease();fordRelease();
 pane.hidden=true;standbyMap=null;
 $('atlasScene').setAttribute('aria-label','选地读原句');
 desk.classList.remove('atlasOpen');
 $('map').inert=false;
 pane.dataset.focus='';pane.dataset.series='';
}
function readAtlasView(s,fast){
 const pane=$('handscroll'),mast=$('atlasMast'),body=$('atlasSheet'),art=$('atlasDraw'),region=$('atlasRegion'),foot=$('atlasFoot'),scene=$('atlasScene');
 const entering=pane.hidden,c=studyCard(s.y,s.studyMap),field=atSurvey(c.y),series=field?'fields'+s.y:c.side;
 const shift=pane.dataset.series!==series,stamp=studyRoute(s.y,s.studyMap),change=pane.dataset.focus!==stamp;
 const top=Number(s.atlasTop)||0,oldYear=pane.dataset.year;
 if(slideRub){
   const sameControl=slideRub.boat?(c.key==='peace'||c.key==='war'):field;
   if(c.y!==slideRub.y||!sameControl)endRub('hide');
 }
 if(entering){
   pane.hidden=false;desk.classList.add('atlasOpen');desk.classList.remove('reading','following','common','leafing','weighing');
   $('aside').hidden=true;paperNote.hidden=true;$('hint').hidden=true;$('banner').hidden=true;
   $('back').hidden=false;document.querySelector('[data-jump=note]').hidden=false;
   document.querySelector('[data-jump=captions]').hidden=true;
   previous='';echoNow=null;clearOtherYear();memoHeading(s);showCoast('');prepareRelief();
 }
 if(entering||oldYear!==String(c.y)){
   // Do not reuse the regional relief as a dated border map. The map
   // underneath always holds the true atlas sheet, even on an interruption.
   const shadow=mapAt(s,s.y);
   // The projected centre depends on the full atlas footer. Reserve that
   // space during layout only. The insets keep their own scale and focus.
   standbyMap=null;chart.stop();
   desk.classList.add('located');
   $('hint').hidden=$('banner').hidden=false;
   try{
     chart.draw(shadow,null,'',true,true);
     standbyMap={y:s.y,w:innerWidth,h:innerHeight,...cameraOf(shadow)};
   }finally{$('hint').hidden=$('banner').hidden=true}
   localMap.show(shadow,true);
   // Closing the old inset restores map focus. The diagram now owns it.
   $('map').inert=true;
 }
 titleBack();
 pane.dataset.type=c.side==='ford'?'ford':c.side==='roots'?'roots':field?'slip':'city';pane.dataset.focus=stamp;pane.dataset.series=series;pane.dataset.year=s.y;
 pane.dataset.read=c.key;
 if(c.side==='ford'){
   if(change||entering)readFord(c,s,{shift:shift||entering,fast,entering,top});
   scale.draw(s,fast);
   return;
 }
 if(c.side==='roots'){
   if(change||entering)readHomeland(c,s,{shift:shift||entering,fast,entering,top});
   scale.draw(s,fast);
   return;
 }
 if(change||entering){
   if(shift||entering||oldYear!==String(c.y)){
     mast.innerHTML=atlasMast(c)+`<h1>${field?(s.y===-39?'去年的文书':'查田文书'):c.line}</h1>`+
      (field?`<div class="slipCaption"><span>${s.y===-39?'公元39年 · 陈留官吏所记':'陈留官吏所记 · 滑读地名'}</span><small>滑读地名</small></div>`+printSlipTray(c):atlasCrestChoices(c));
     region.innerHTML=sealCompass()+`<button id="plateGround" data-leaf-proof="land" aria-label="今地形，${field?'四郡方向':'城址与方向'}示意，查依据">${field?'四郡方位':'方向示意'}<span> · 今地势</span> ${icon('book')}</button>`;
   }else{
     mast.querySelector('h1').textContent=field?(s.y===-39?'去年的文书':'查田文书'):c.line;
     for(const b of mast.querySelectorAll('.atlasSelect button'))b.setAttribute('aria-pressed',String((field?b.dataset.slideName:b.dataset.cityMode)===c.key));
   }
   if(field){
     const i=acreageOrder.indexOf(c.key);
     const tray=mast.querySelector('.slipTray');
     tray.style.setProperty('--sIndex',String(Math.max(0,i)));
     tray.classList.toggle('hasPlace',i>=0);
     if(shift||entering||c.y===-38&&((c.key==='all')!==!!art.querySelector('[data-rub-step=open]'))){
       art.innerHTML=plotField(c);
     }else{
       for(const b of art.querySelectorAll('[data-slip-place]'))b.setAttribute('aria-pressed',String(b.dataset.slipPlace===c.key));
     }
   }else if((c.key==='peace'||c.key==='war')&&art.querySelector('#votive')){
      turnCargo(art.querySelector('#votive'),c.key==='peace');
   }else art.innerHTML=plotCity(c);
   body.innerHTML=field?fieldText(c):cityText(c);
   foot.innerHTML=atlasBelow(c);
   if(!field&&!fast&&!prefersStill()&&change){
      const node=art.querySelector('.hillDial svg');
      if(node)breathe(node,[{opacity:.42,transform:'scale(.91)'},{opacity:1,transform:'scale(1)'}],310);
   }
   if(!fast&&!slideRub&&!prefersStill()){
     breathe(body,[{opacity:.6,transform:'translateY(3px)'},{opacity:1,transform:'none'}],179);
     if(entering)breathe(pane,[{opacity:.2},{opacity:1}],240);
   }
   scene.setAttribute('aria-label',field?'陈留吏牍的四处地名，方向示意':'选择长安或洛阳看两地的议论');
   shapeScroll();body.scrollTop=top;atlasReadScroll();
 }
 scale.draw(s,fast);
 if(!slideRub)$('live').textContent=displayYear(c.y)+'。'+c.line+'。'+c.body;
}
function rubSection(node,event){
 const tray=node.closest('.slipTray,#votive');
 if(!tray||!event.isPrimary||event.button!==0||slideRub||scale.busy())return;
 const now=current();
 slideRub={id:event.pointerId,pressed:event.buttons&1,x:event.clientX,downY:event.clientY,y:now.y,key:now.studyMap,tray,live:false,hold:now.atlasTop||0};
 if(tray.id==='votive'){
    const lane=tray.querySelector('.sailBand').getBoundingClientRect(),ship=tray.querySelector('.grainCraft').getBoundingClientRect();
    const start=ship.x+ship.width*.5;
    slideRub.boat={width:lane.width,left:lane.left,grip:Math.abs(start-event.clientX)<.68*ship.width?event.clientX-start:0};
 }
 try{tray.setPointerCapture(event.pointerId)}catch(e){if(!['NotFoundError','InvalidStateError'].includes(e.name))throw e}
}
function rubAt(e){
 const g=slideRub;if(!g||e.pointerId!==g.id)return;
 if(!g.live&&Math.abs(e.clientX-g.x)<(e.pointerType==='touch'?7:4))return;
 if(!g.live)g.tray.classList.add('scrubbing');
 g.live=true;
 if(g.boat){
   const {grip,left,width}=g.boat;
   const at=clamp((e.clientX-grip-left)/width,.21,.79);
   g.tray.style.setProperty('--ship-at',(at*100).toFixed(3)+'%');
   g.place=at>.516?'war':at<.484?'peace':current().studyMap;
   if(current().studyMap!==g.place)updateStudy(g.y,g.place);
   return;
 }
 const b=g.tray.getBoundingClientRect();
 const spot=clamp((e.clientX-b.left)/b.width,0,.999);
 g.place=acreageOrder[Math.floor(spot*4)];
 // Four places, at most three transitions on a straight stroke. A native
 // view can deliver all mouse samples between two animation callbacks.
 // Only repaint on a new word. Commit the address once on release.
 if(g.place!==current().studyMap&&g.y===current().y)updateStudy(g.y,g.place);
}
function endRub(action,e){
 const g=slideRub;
 if(!g||e&&g.id!==e.pointerId)return;
 if(e&&action==='end')rubAt(e);
 slideRub=null;
 g.tray.classList.remove('scrubbing');
 if(g.boat)g.tray.style.removeProperty('--ship-at');
 try{if(g.tray.hasPointerCapture(g.id))g.tray.releasePointerCapture(g.id)}catch(err){}
 if(action==='hide'||!current().studyMap||g.y!==current().y)return;
 if(g.live){
   avoidDuplicate=performance.now()+365;
   const k=action==='cancel'?g.key:g.place;
   if(k!==current().studyMap)updateStudy(g.y,k);
   if(action==='cancel')$('atlasSheet').scrollTop=g.hold;
   writeAddress();$('live').textContent=studyCard(g.y,k).body;
 }else if(action==='end'){
   if(g.boat){
      avoidDuplicate=performance.now()+365;
      if(Math.abs(e.clientY-g.downY)<26){
         // The end labels are destinations. Tapping the vessel or the
         // centre reverses the cargo. Tapping the same shore keeps it.
         const fraction=(g.x-g.boat.left)/g.boat.width;
         const to=fraction<.155?'peace':fraction>.845?'war':g.key==='peace'?'war':'peace';
         updateStudy(g.y,to);
      }
      return;
   }
   // Pointer capture changes the target of click on touch devices.
   const b=g.tray.getBoundingClientRect();
   if(e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top-4&&e.clientY<=b.bottom+4){
     const k=acreageOrder[clamp(Math.floor((g.x-b.left)*4/b.width),0,3)];
     updateStudy(g.y,k===g.key?'all':k);
   }
   avoidDuplicate=performance.now()+365;
 }
}
function reachFromPrint(k,kb){
 if(sayings[k]){showNext(bankState(k,current()));if(kb)reach.focusPart()}
}
function inspectStudy(c){
 if(atSurvey(c.y))readTract(c.y===-38?'pavilion':'autumn');
 else if(c.readMore)readPassage(c.readMore);
 else atlasCite('quote');
}
function readHandscrollClick(e){
 const b=e.target.closest('button');if(!b||scale.busy()||reader.open())return;
 const s=current(),d=b.dataset,kb=!e.detail;
 const c=studyCard(s.y,s.studyMap);
 if(!c)return;
 if(b.id==='atlasExit')closeStudy();
 else if(b.id==='foldRegion')ordinaryFromStudy();
 else if(c.side==='ford')fordButton(b,kb,e,c);
 else if(c.side==='roots')readRootButton(b,kb,e,c);
 else if(d.mapPage)updateStudy(+d.folioAt,d.mapPage,kb);
 else if(d.cityMode){
   if(b.id==='votive'&&e.detail&&performance.now()<avoidDuplicate)return;
   const key=d.cityMode,offer=cityLens.get(key);if(offer){
     const selector=b.closest('#atlasDraw')?(b.id==='votive'?'#votive':'.lit button'):'';
     updateStudy(offer.y,key,kb,selector);
   }
 }else if(d.leafProof==='read')inspectStudy(c);
 else if(d.leafProof)atlasCite(d.leafProof);
 else if(d.cutRef)atlasCite('quote',d.cutRef);
 else if(d.people)movementReceipt(d.people);
 else if(d.atlasRiver)reachFromPrint(d.atlasRiver,kb);
 else if(d.seeField)intoField(s.y,acreageOrder.includes(c.key)?c.key:'',c.key==='why',kb);
 else if(d.rubStep==='last')atlasCite('quote');
 else if(d.rubStep)updateStudy(-38,d.rubStep==='open'?'why':'all',kb,'.fieldCoin');
 else if(d.slipPlace||d.slideName){
   if(d.slideName&&e.detail&&performance.now()<avoidDuplicate)return;
   const name=d.slipPlace||d.slideName;
   updateStudy(s.y,name===s.studyMap?'all':name,kb,'['+(d.slipPlace?'data-slip-place':'data-slide-name')+'="'+name+'"]');
 }
}
function atlasArrows(dir,e){
 const s=current(),c=studyCard(s.y,s.studyMap);
 if(!c)return;
 if(c.side==='ford'){fordArrow(dir,e,c);return}
 if(c.side==='roots'){homeArrow(dir,e,c);return}
 if(e.target.closest('#votive')){updateStudy(202,dir<0?'peace':'war',true,'#votive');return}
 if(c.side==='slip'){
    const prior=acreageOrder.indexOf(c.key),key=acreageOrder[prior<0?(dir<0?3:0):(prior+dir+4)%4];
    updateStudy(s.y,key,true,'[data-slide-name="'+key+'"]');
 }else{
   const row=citySides[c.side],i=row.findIndex(t=>t[0]===c.key),next=row[(i+dir+row.length)%row.length][0];
   const to=cityLens.get(next);updateStudy(to.y,next,true);
 }
}
function bindStudy(){
 const el=$('handscroll');
 bindHomeland(el);bindFord(el);
 $('note').addEventListener('click',e=>{
   const b=e.target.closest('[data-map-page]');
   if(b&&!el.offsetWidth)visitPrint(+b.dataset.folioAt,b.dataset.mapPage,e);
 });
 $('atlasSheet').addEventListener('scroll',atlasReadScroll,{passive:true});
 el.addEventListener('click',readHandscrollClick);
 el.addEventListener('pointerdown',e=>rubSection(e.target,e));
 // A lost capture is not a release. Continue across the whole window
 // until the actual lift. A later unpressed mouse event also ends a
 // gesture if the OS sent the lift outside this view.
 document.addEventListener('pointerdown',e=>{
    if(slideRub&&e.isPrimary&&e.button===0)endRub('lose');
 },true);
 window.addEventListener('pointermove',e=>{
    if(!slideRub||slideRub.id!==e.pointerId)return;
    if(slideRub.pressed&&e.pointerType==='mouse'&&!(e.buttons&1))endRub('lose',e);
    else rubAt(e);
 },true);
 window.addEventListener('pointerup',e=>endRub('end',e),true);
 window.addEventListener('pointercancel',e=>endRub('cancel',e),true);
 window.addEventListener('blur',()=>endRub('lose'));
 window.addEventListener('resize',()=>{standbyMap=null;endRub('lose')});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)endRub('lose')});
 document.addEventListener('keydown',e=>{if(slideRub&&e.key!=='Escape')endRub('lose')},true);
 $('bookmarks').addEventListener('click',e=>{
   const b=e.target.closest('[data-map-page]');
   if(b&&!current().open)visitPrint(+b.dataset.folioAt,b.dataset.mapPage,e);
 });
 const frames=new ResizeObserver(()=>{if(!el.hidden)shapeScroll()});
 frames.observe($('atlasScene'));frames.observe($('atlasSheet'));
 document.fonts.ready.then(shapeScroll);
}

function addPrintToPaper(paper,name){
 const s=current();if(!s||s.studyMap||name==='atlasProof'||name==='find'||name==='about')return;
 const el=paper.querySelector('[data-explain],[data-scroll],[data-book]');
 if(!el||el.closest('[data-map-page]'))return;
 const k=el.dataset.explain||el.dataset.scroll||el.dataset.book;
 const titles=new Map([
    ...Array.from(fords,([y,[key,label]])=>[y>0?'C'+y:'K'+(1-y),[y,key,label]]),
    ['H202',[202,'court','洛阳与长安']],['centreStory',[202,'court','洛阳的四面']],
    ['grainFlow',[202,'peace','张良与粮船']],['twoMoves',[200,'palace','两次写到长安']],
    ['changePlace',[-189,'order','董卓与杨彪']],['crowdWest',[-189,'people','谁到了长安']],
    ['E190',[-189,'order','董卓与杨彪']],['E039',[-38,'all','光武度田']],
    ['pavilion',[-38,'all','光武度田']],['measuring',[-38,'all','光武度田']],
    ['autumn',[-39,'henan','河南尹张伋']]
 ]);
 const y=1-Number(k.slice(1)),entry=titles.get(k)||(k[0]==='K'&&settleCluster(y));if(!entry)return;
 const target=paper.querySelector('.atLeisure h3,.leafOriginal,.waterStory h3,.folioBy');
 target?.insertAdjacentHTML('afterend',atlasShortcut(...entry));
}

// A reader in the full text can enter the corresponding drawing without
// finding the same year again. A picked pair still owns both its clauses.
function articleDiagram(s,l){
 if(!l||s.pin||s.match||s.strand||s.from||s.roll||!atlasIntro[s.y])return '';
 const k=isFord(s.y)&&l.key===(s.y>0?'C':'K')+civil(s.y)?fords.get(s.y)[0]:isHearth(s.y)&&l.key==='K'+civil(s.y)?birthYear(s.y):l.key==='H202'?(s.n==='长安'?'shield':'court'):l.key==='E190'?(s.n==='洛阳'?'calm':'order'):s.y===-24?'new':'';
 if(!k)return '';
 return atlasTarget(s.y,k,icon('map')+'图解','source toDiagram','aria-label="图解，'+atlasIntro[s.y][1]+'"');
}
