'use strict';
// A block print cut to fit the remaining page. Only the regional plate
// below has geographical coordinates. The woodcut always faces its reader.
function fordPen(seed){
 let s=seed;
 return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
}
const fordRound=a=>Math.round(a*10)/10;
const fordMany=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
function fordReuse(key,x,y,k=1,turn=0,flip=1,attr=''){
 return `<use href="#f39-${key}" transform="translate(${fordRound(x)} ${fordRound(y)}) rotate(${fordRound(turn)}) scale(${fordRound(k*100)/100*flip} ${fordRound(k*100)/100})" ${attr}/>`;
}
function fordObjects(){
 // Mirrored profile, short tassels, planted spear, two offset rows.
 return `<g id="f39-rank" stroke-linejoin="round">
 <path fill="#453f2d" opacity=".23" d="m-16 1 21-3 13 3-17 2z"/>
 <path fill="#2f3630" d="m-8-17 6 3-3 11 5 3h-10l1-4zm11 3 5-2 2 13 4 3H5zm-5-33-3-6-7 1 3-4 6-1 4 8z"/>
 <path fill="#d8c294" d="m-6-45 11 2 1 8-5 2 2 5-9-2z"/>
 <path fill="currentColor" stroke="#263932" stroke-width="1.2" d="m-9-42 2-5 5-3 6 2 5 6-12 1v9l-8-3zM-6-33h8l6 6-3 6 5 10-13 2-10-2 4-12-5 3-1-8z"/>
 <path fill="#303e34" d="m-11-36.5 9 1v2l-9-1zm7 5.5 5 2 1 18-10 1z" opacity=".5"/>
 <path fill="none" stroke="#eed699" stroke-width="1.4" d="m-9-44 13-1m-13 22 14-1m-16 10 15-1m-16-3 16-1"/>
 <path d="M12-4 15-66" fill="none" stroke="#604226" stroke-width="2.4"/>
 <path d="m15-79-4 17 4-3 3 3z" fill="#35493e"/>
 <path fill="currentColor" d="m15-63-7 7 6-1 1 4 1-10z"/>
 <path fill="#dbb46d" d="m12-55 4-2-1 6-3-1zM-3-32l15 6-1 4-14-4z"/>
 <path fill="#465045" d="m13-31 4 3-2 5-4 1v-8z"/>
 <path fill="currentColor" stroke="#40392c" stroke-width="1.7" d="M-16-29q9-3 14 3l-1 19q-8 4-14-1z"/>
 <path d="M-14-26h9v16h-9zM-10-23l3 5-3 5-2-5z" fill="none" stroke="#e9cb8a" stroke-width="1.5"/></g>
 <g id="f39-turn" stroke-linejoin="round">
 <path fill="#413625" opacity=".26" d="m-25 0 24-1 27 2-21 1z"/>
 <path fill="#243837" d="M-7-19-10-9-22-10-22-13-26-7-8-4-1-12 8-16 18-2 24-3 19-6 11-22zM3-43 2-49-13-52-7-47z"/>
 <path fill="#eed59f" d="m1-40 12 2-3 8-5 1-7-4z"/>
 <path fill="currentColor" stroke="#333c2c" stroke-width="1.4" d="m-5-42 8-5 8 1 6 9-12-2-2 6-10-2zM-4-34l13 4-3 8 8 5-11 6-10-4-13-5 10-3-2-5z"/>
 <path stroke="#ecd093" fill="none" stroke-width="2" d="m-4-24 9 4m-11 1 10 4"/>
 <path fill="#694026" d="m-38-23 65-22 1 2-65 22z"/>
 <path fill="#303e39" d="m41-49-15 3 1 5zM-1-32l8 8 10-7 3 3-12 9-11-6-10-1-4 8-3-1 5-11z"/></g>
 <g id="f39-reed" fill="#73643d" stroke-linecap="round">
 <path d="M-2 1Q-4-16-14-24q8 4 10 10t3 15M0-1q3-21 13-25Q5-19 2 0m0 0q8-11 14-11L6-1z"/>
 <path stroke="#705332" fill="none" stroke-width="1.1" d="M0 0q1-20-5-33M3 1q5-19 15-23"/>
 <path fill="#a15d28" d="M-4-30q-6-1-7-15 4 2 7 15m22 8q0-6 8-10-3 6-8 10"/></g>
 <g id="f39-bird"><path d="M-20-7Q-7-8 0 0q8-10 21-9Q7-6 .5 4L-2 2Q-6-4-20-7" fill="#3b4e46"/></g>
 <g id="f39-pine">
  <path fill="#4a4737" d="M-6 1-3-42-15-66-5-62-4-87-41-111-32-110-5-98 3-134 2-100 24-115 20-107 3-92 1-60 38-88 48-90 0-46 3 0ZM-1-24-43-53-44-62 1-36Z"/>
  <path d="M-1-7-1-54M-2-56-2-83-1-94" stroke="#d2ad72" stroke-width="2" fill="none"/>
  ${[[-37,-110,26],[3,-130,34],[28,-112,27],[44,-85,37],[-22,-74,32],[-45,-54,28],[8,-97,21]].map(([x,y,w],i)=>`<g transform="translate(${x} ${y}) scale(${w/30})">
   <path fill="${i%2?'#254d43':'#315f53'}" d="M-32 1-17-10l8 2 5-8L5-18l21 8-7 1 15 9-32-2-14 6z"/><path stroke="#809769" stroke-width="2" d="M-15-3 -3-9 13-8" fill="none"/></g>`).join('')}
 </g>`;
}

// Vignette and clipping rect follow the viewBox, even in a letterbox.
function fordEdge(){
 const edge=(name,dir,a,b)=>`<linearGradient id="f39-${name}" ${dir}>
   <stop stop-color="white" stop-opacity="0"/><stop offset="${a}" stop-color="white"/><stop offset="${b}" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>`;
 return `<defs>${edge('edges','',.062,.939)}${edge('ends','x1="0" x2="0" y1="0" y2="1"',.086,.866)}
   <mask id="f39-blur" maskUnits="userSpaceOnUse" x="0" y="0" width="840" height="416">
    <rect width="840" height="416" fill="url(#f39-ends)"/>
   </mask>
   <mask id="f39-fiber" maskUnits="userSpaceOnUse" x="0" y="0" width="840" height="416">
    <rect mask="url(#f39-blur)" width="840" height="416" fill="url(#f39-edges)"/>
   </mask>
 </defs><g mask="url(#f39-fiber)">`;
}
function fordInks(){
 return `<defs>${fordObjects()}
  <linearGradient id="f39-stream" x1="0" y1="0" x2=".2" y2="1">
    <stop stop-color="#92aba0"/><stop offset=".55" stop-color="#5b9692"/><stop offset="1" stop-color="#3b797f"/></linearGradient>
  <linearGradient id="f39-moor" x1="0" y1="0" x2="0" y2="1">
    <stop stop-color="#aaa66b"/><stop offset=".47" stop-color="#dac683"/><stop offset="1" stop-color="#c6995e"/></linearGradient>
  <linearGradient id="f39-fog" x1="0" y1="0" x2="0" y2="1">
    <stop stop-color="#527461"/><stop offset="1" stop-color="#c7c798" stop-opacity=".25"/></linearGradient>
  <radialGradient id="f39-haze"><stop stop-color="#eed990" stop-opacity=".85"/><stop offset="1" stop-color="#e9cb73" stop-opacity="0"/></radialGradient>
 </defs>`;
}
// Receding ridges, etched with fine raking strokes from the same profile.
function fordRange(seed=231){
 const r=fordPen(seed),out=[];
 for(let j=0;j<4;j++){
   const p=[],hatch=[];let d=0;
   const yAt=x=>43+j*23+Math.sin(x*.023+1.2*j)*(16+j*2)+Math.sin(x*.076+.25*j)*4+
    Math.abs(Math.sin(x*.044+5*j))*7+Math.sin(Math.PI*x/812)*33;
   for(let x=-60;x<904;x+=4){
     d=clamp(d+r()*8-4,-7,7);
     const y=fordRound(yAt(x)+d);
     p.push(x+' '+y);
     if(r()>.35)hatch.push(`M${x} ${y+1}l${fordRound(-r()*22)} ${fordRound(r()*52+3)}`);
   }
   out.push(`<g opacity="${.25+j*.105}"><path fill="url(#f39-fog)" d="M${p.join('L')}V198H-60Z"/>
    <path stroke="#355e53" opacity=".4" fill="none" d="${hatch.join('')}"/></g>`);
 }
 return `<circle fill="url(#f39-haze)" cx="613" cy="61" r="163"/>
 <circle fill="#ce703a" opacity=".76" cx="613" cy="61" r="36"/>
 ${out.join('')}
 <path fill="#fff5d7" opacity=".71" d="M-7 112Q242 138 371 121T879 139L849 154 649 147 419 158 115 145 -8 150zm-1-77 319 8-272 1zm515 9 171-3 47 5zm-325 32 180-9-118 10zm387 3 198-6-144 8Z"/>
 ${[[417,30,.67],[389,52,.5],[456,46,.77],[488,47,.39],[363,42,.36]].map(v=>fordReuse('bird',...v)).join('')}`;
}
function fordTide(seed,n,w=860,h=260){
 const r=fordPen(seed);
 return `<g stroke-linecap="round" fill="none" opacity=".72">${fordMany(n,i=>{
   const x=Math.floor(r()*w),y=Math.floor(r()*h),d=1+y/h,a=Math.round((12+r()*27)*d);
   return `<path stroke="${i%6===1?'#2b645f':'#f8ecc4'}" stroke-width="${fordRound(.38+r()*.86)}" opacity="${i%4?.74:.99}" d="M${x} ${y}q${a/4} ${-fordRound(d)} ${a/2} 0t${a/2} 0${i%5?'':'m-'+Math.round(a*.6)+' 4h'+Math.round(a*.45)}"/>`;
 })}</g>`;
}
function fordBank(side){
 const r=fordPen(911+side);
 // Variable width, no surveyed banks. Let the water open towards the reader.
 const bank=side?
  'M-2 138Q234 142 385 134L407 145 367 150 394 154 356 166 369 177 338 187 331 211 347 217 343 230 360 241 341 251 370 265 366 280 382 289 345 304 354 312 329 320 331 342 284 359 294 365 271 385 269 401 250 421H-2Z':
  'M-314 138L379 137 358 145 377 150 355 158 353 172 366 180 340 193 344 203 325 211 329 222 319 230 340 243 327 254 357 269 349 281 304 292 310 302 291 313 302 324 287 335 303 342 274 352 276 368 222 385 201 402 165 421H-314Z';
 return `<g transform="${side?'translate(840 0) scale(-1 1)':'translate(0)'}">
 <path d="${bank}" stroke="#fbefcc" stroke-width="5" fill="none" transform="translate(3 11)"/>
 <path d="${bank}" fill="#6d714e" transform="translate(0 9)" stroke="#6e5631" stroke-width="1.7"/>
 <path d="${bank}" fill="url(#f39-moor)" stroke="#f7df99" stroke-width="2" stroke-linejoin="round"/>
 <path fill="#637548" opacity=".63" d="M0 126 41 137 61 131 80 140 109 145 138 136 172 145 204 139 305 152 175 154 135 161 0 173zm-7 135 110-24-42 17-61 28z"/>
 <path fill="#fff3bb" opacity=".67" d="m23 186 286-12-47 4-96 5zm-17 70 283-18-56 6zm78 41 211-22-72 12zm-8 30 153-26-7 5zm6 47 64-15-11 6z"/>
 <g stroke-linecap="round" fill="none">${fordMany(113,i=>{
  const y=Math.floor(r()*245)+146,x=Math.floor(r()*(y>322?158:265));
  return `<path stroke="${i%5?'#f5e6b0':'#77613d'}" opacity="${.27+r()*.43}" stroke-width="${i%3?1:2}" d="M${x} ${y}l${Math.floor(6+r()*23)} -1"/>`;
 })}</g>
 ${fordMany(23,()=>fordReuse('pine',r()*197,162+r()*12,.095+r()*.18,0,r()>.5?1:-1))}
 ${fordReuse('pine',25,200,.78,2)}${fordReuse('pine',63,191,.49,-5,-1)}
 </g>`;
}
function fordShore(){
 const r=fordPen(541);
 return `<path fill="#64774f" d="M-76 393 57 343 133 364 173 367 203 388 176 396 278 414H-123zM840 342l-71 27-88-1-9 12-34 7-23 34H840Z"/>
 ${[[64,377],[90,388],[22,361],[117,390],[154,405],[683,388],[721,397],[799,369],[765,399],[638,406],[279,376],[559,355]].map(([x,y])=>fordMany(4,()=>fordReuse('reed',x+r()*11,y+r()*9,.71+r()*.7,r()*32-16,r()<.4?-1:1))).join('')}
 <path fill="#574733" opacity=".79" d="m-42 389 84-13 7 10 33-2 92 20 49 9H-121zm666 35 34-10 12 2 12-10 19 2 36-16 59-4 6 44z"/>
 <path fill="#c7ad63" d="m-17 386 60-8-12 8-37 3zm731 21 36-12 12 3-18 8zm-644-8 43 10-41-3z"/>`;
}

function fordEnsign(x,y,side){
 // The inscription is never mirrored with the pennant.
 return `<g transform="translate(${x} ${y})">
   <g transform="scale(${side?-1:1} 1)">
   <path stroke="#473c26" stroke-width="6" d="M0 5v-177"/>
   <path fill="#866326" d="m-8-167 8-19 8 19-6 9h-5z"/>
   <path fill="currentColor" d="M-3-150c-37-26-67 11-103-23l3 24-17 13 31-4 22 12z"/>
   <path fill="currentColor" stroke="#694c2b" stroke-width="1.7" d="M-2-154Q-23-166-63-158T-121-156l19 37-15 41q26 8 51 1t64 4Z"/>
   <path fill="none" stroke="#ecd39c" stroke-width="2" d="M-8-148q-14-8-53-4t-47 4l14 29-12 36q12 5 41-2t57 4z"/>
   <path fill="#f5df9b" d="M-11-160h12v5h-12zm0 82h12v5h-12z"/>
   <path fill="currentColor" d="M-13-82Q-88-67-106-64l-25-13 20 20 36-4 18 2z"/>
   </g>
   <text x="${side?54:-54}" y="-98" font-size="53" fill="#fbefcd" class="fordCharacter" data-flag="${side}" text-anchor="middle"></text>
 </g>`;
}
function fordFile(id,side,n,space,d=0){
 return `<g data-file="${id}" class="fordInkFile">${fordMany(n,i=>fordReuse('rank',i*space,2*(i%2),.77+d,0,side?-1:1))}</g>`;
}
function fordRunRanks(){
 const r=fordPen(512);
 return `<g class="fordFugitives fordRed">${fordMany(13,i=>fordReuse('turn',48+(i%3)*48+r()*24,207+i*10,.75+r()*.34,9*r()-10,-1))}
 <path d="m45 306 39 6m69-48 63-2m-67-31h50M91 359l74-8" stroke="#fff4c5" stroke-width="4" fill="none"/>
 <path fill="#96391c" d="M108 353l91-3 26 20-32-8-68 12Z"/><path d="M99 353 329 344" stroke="#725328" stroke-width="5"/>
 </g>`;
}
function fordField(){
 return `<svg class="fordPrint fordField" aria-hidden="true" focusable="false" viewBox="0 0 840 416">
 ${fordInks()}${fordEdge()}${fordRange()}
 <g class="fordPan">

 <g transform="translate(0 135)"><path fill="url(#f39-stream)" d="M0 0H840V281H0z"/>${fordTide(146,159,399,281).replace('<g ','<g transform="translate(216 0)" ')}</g>
 ${fordBank(0)}${fordBank(1)}
 <path fill="#677f55" d="M-320 148l57-19 62 14 40-7 46 8 75-12 66 15-124 11z"/>
 <path fill="#fff1b6" d="M-295 194l205-19-48 9zm40 94 241-20-68 10zm36-62 161-16-50 9zm55 133 130-17-68 11z"/>
 ${fordReuse('pine',-244,200,.73)}${fordReuse('pine',-211,188,.43,-4)}
 </g>
 <g class="fordRed" data-army="left">
   <g data-file="banner" class="fordInkFile">${fordEnsign(157,217,0)}</g>
   ${fordFile('crest',0,5,30,-.07)}${fordFile('guard',0,4,34,.11)}
   ${fordFile('guardRear',0,4,32,.09)}${fordFile('spear',0,3,40,.29)}
   ${fordFile('rear',0,3,40,.3)}
 </g>
 ${fordRunRanks()}
 <g class="fordGreen" data-army="right">
   <g data-file="otherBanner" class="fordInkFile">${fordEnsign(684,217,1)}</g>
   ${fordFile('before',1,4,34,-.06)}
   ${fordFile('near',1,3,39,.03)}
   ${fordFile('further',1,4,35,.12)}
   ${fordFile('head',1,2,41,.22)}${fordFile('tail',1,3,39,.23)}
   <g data-file="inwater" class="fordInkFile">
     ${fordReuse('rank',36,0,.76,-4,-1)}${fordReuse('rank',0,9,.94,4,-1)}
     <path fill="#659e9b" d="M-24-6q35-7 89-6v26h-89z"/>
     <path stroke="#faeac0" fill="none" stroke-width="3" d="M-25-7q14-5 29 0t28 0t24-1M-23 3h28m13 4h31"/></g>
 </g>
 <g class="fordRequest" fill="none" stroke="#c08438"><path d="M533 227Q421 205 326 222" stroke-dasharray="8 6" stroke-width="3"/>
   <g transform="translate(421 219) rotate(-7)"><rect fill="#f8e5b4" x="-24" y="-12" width="48" height="24" rx="3" stroke="#734829" stroke-width="2"/><path stroke="#a64420" d="M0-16v32" stroke-width="4"/><circle r="6" fill="#963925" stroke="#f0d5a2"/></g></g>
 <g class="fordCry" transform="translate(55 66) rotate(-7)"><path fill="#9a2c17" d="M-19-39H235L233 10H67L34 35l5-25H-19z"/><text class="fordCharacter" font-size="36" fill="#fff1d3" x="-7" y="0">秦兵敗矣！</text></g>
 <g class="fordPan">${fordShore()}</g></g></svg>`;
}
// These transforms encode whether a line has formed, moved, or dispersed.
// No figure counts are used for either force. A dashed file is conditional.
function fordArray(scene,key){
 const song=scene==='hong',plan=key==='half',rout=key==='break',cry=key==='shout';
 const landed=song&&key!=='small',ordered=key==='clash';
 // Each tuple is the base of an entire file. The camera follows the
 // crossing in the Song strip. All feet clear the bank before assembly.
 let pos={
   banner:[0,0,1],crest:[167,215,1],guard:[191,268,1],guardRear:[65,270,1],
   spear:[174,334,1],rear:[53,330,1],otherBanner:[0,0,1],
   before:[571,222,0],near:[584,257,1],further:[644,267,0],
   head:[566,326,1],tail:[666,330,1],inwater:[373,284,0]
 };
 if(song){
   Object.assign(pos,{crest:[127,215,0],guard:[85,260,1],guardRear:[65,270,0],
     spear:[95,332,1],rear:[53,330,0],
     before:[563,218,1],near:[253,228,1,5],further:[642,270,1],
     head:[246,306,1,-4],inwater:[394,298,1]});
   if(landed){
     pos.otherBanner=[-232,-15,1];pos.inwater=[390,283,0];
     Object.assign(pos,ordered?{
       before:[323,206,1],near:[322,264,1],further:[430,264,1],
       head:[323,328,1],tail:[413,328,1]
     }:{
       before:[311,204,1,8],near:[294,267,1,-7],further:[419,250,1,11],
       head:[296,321,1,7],tail:[392,350,1,-8]
     });
   }
 }else if(plan||rout||cry){
   const run=rout||cry;
   Object.assign(pos,{
     banner:run?[-23,2,0,-9]:[-26,0,1],crest:[77,213,run?0:1],guard:[88,270,run?0:1],
     guardRear:[-55,270,0],spear:[81,335,run?0:1],rear:[-49,332,0],
     near:cry?pos.near:plan?[252,248,1,3]:[234,250,1,6],
     head:cry?pos.head:plan?[226,314,1,-7]:[207,321,1,-11],
     inwater:[388,300,cry?0:1],tail:rout?[536,327,1,-3]:[654,315,1]
   });
 }
 return pos;
}
function fordBoat(seed=144){
 const yards=[[-63,-159,66,122],[17,-196,82,155],[108,-107,46,81]];
 const sails=yards.map(([x,y,w,h])=>`<g transform="translate(${x} ${y})">
    <path fill="#604329" d="M-3 ${-18}h5v${-38-y}h-5z"/><path fill="#9c3c20" d="M2-15q12-4 24 0t19-3q-8 13-43 10z"/>
    <g transform="translate(${-w*.56} 0)">
      <path fill="#ecd99b" d="M0 0Q${w*.75} -10 ${w} 4q21 ${h*.5} -1 ${h}Q${w*.6} ${h-5} -17 ${h}Q3 ${h*.54} 0 0Z" stroke="#644c31" stroke-width="2"/>
      ${fordMany(8,i=>`<path fill="none" stroke="#a67d43" stroke-width="1.8" d="M${-17*(i/7)**2} ${h*i/7}q${w/2} -9 ${w+15*Math.sin(Math.PI*(i/7))+15*(i/7)**2} 2"/>`)}
    </g>
  </g>`).join('');
 return `<g id="f39-junk">
 <path d="M-164-60-61-176 20-208 104-117 176-72M20-210-108-55m129-152 78 151" stroke="#4b4131" stroke-width="2" fill="none"/>
 ${sails}
 <path fill="#a96a37" stroke="#4d3426" stroke-width="3" d="M-143-42q150 26 323-26l-20 56-39 12-248-3-46-54z"/>
 <path fill="#31554b" d="M-103-80H-17V-32H-103ZM-122-77l16-9 9-16h72l8 14 20 10z"/>
 <path fill="#f3d896" d="M-100-74h78v29h-78Z"/>
 <path fill="#4c3925" d="M-89-70h13v20h-13zm23 0h13v20h-13zm23 0h13v20h-13z"/>
 <path fill="none" d="M-154-38q145 34 313-11M-145-27q136 34 295-10" stroke="#f1d59a" stroke-width="3"/>
 <path fill="#2f4c40" d="M-151-20q148 28 295-7l-13 25-254 2z"/>
 ${fordMany(14,i=>`<circle cx="${-125+i*19}" cy="${-18-7*Math.sin(i*.49+1.5)}" r="3" fill="#f2cf73"/>`)}
 <path d="m-163-34-38-3 4 9 27 9z" fill="#714426"/></g>`;
}
function fordBoats(){
 return `<svg class="fordPrint fordHarbor" aria-hidden="true" viewBox="0 0 840 416">
 ${fordInks()}<defs>${fordBoat()}</defs>${fordEdge()}${fordRange(557)}
 <path fill="url(#f39-stream)" d="M0 132q344 9 840-2v288H0z"/>
 <g transform="translate(0 139)">${fordTide(307,231)}</g>
 <path fill="url(#f39-moor)" d="M-30 149 76 204 43 217 179 225 156 238 372 271 375 301 539 319 522 333 704 375 827 422H-30Z" stroke="#f6ecc0" stroke-width="5"/>
 <path fill="#ad8644" d="M0 388 440 351 463 361 280 333 125 315 0 304z"/>
 ${fordReuse('pine',39,259,1,9)}${fordReuse('pine',63,236,.62,0,-1)}
 <g class="fordWuBoat">${fordReuse('junk',569,260,1.11)}</g>
 <g class="fordJinBoat">${fordReuse('junk',704,212,.65,0,-1)}${fordReuse('junk',439,244,1,0,-1)}</g>
 <g class="fordRed fordWuMen">${fordMany(8,i=>fordReuse('rank',77+i*37,260+i*7,.83+i*.05))}</g>
 <g class="fordRolled">
  <path stroke="#6f4c28" stroke-width="6" d="M116 360 448 311"/>
  <path fill="#963c22" d="M195 345 313 330 334 351 304 349 188 365z"/>
  <path stroke="#ebcc85" d="M196 349 307 336" stroke-width="2"/></g>
 <g class="fordTwilight"><path fill="#162e42" opacity=".34" d="M0 0H840V420H0Z"/>
 <circle fill="#ffeec7" r="36" cx="613" cy="61"/>${fordMany(23,i=>`<circle fill="#fffbee" r="1.6" cx="${(83*i)%831}" cy="${(47*i)%81}"/>`)}
 </g>${fordShore()}</g></svg>`;
}
function fordTestament(){
 return `<svg class="fordPrint fordTestament" aria-hidden="true" viewBox="0 0 840 416">
 ${fordInks()}${fordEdge()}${fordRange(845)}
 <path fill="#2f5d54" opacity=".88" d="M0 0H242Q123 52 94 173L151 416H0Z M840 0H598q133 52 145 173l-39 243h136Z"/>
 <path fill="none" stroke="#caad6e" stroke-width="4" d="M192 0Q59 135 78 184L126 416M667 0Q745 82 762 188L718 416M78 194l-85 36m766-32 83 25"/>
 <path fill="#4f3627" d="M-18 370 129 275H714L867 370V416H-10z"/>
 <path fill="#917040" d="M-3 367 127 264H732L849 367Z"/>
 <path stroke="#edd495" d="M2 381H842M128 275H714L820 361H25Z" stroke-width="3" fill="none"/>
 <g transform="translate(412 196) rotate(-3)">
    <path fill="#42381e" opacity=".57" d="M-284 117h582v41h-582z"/>
    <path fill="#f5e7bf" stroke="#987139" stroke-width="3" d="M-271-112H268V136H-271Z"/>
    <path stroke="#bc9656" stroke-width="2" fill="none" d="M-253-93h497v208h-497Z"/>
    ${[-277,273].map(x=>`<g transform="translate(${x} -139)"><rect x="-10" y="0" width="20" height="304" fill="#614128"/><rect x="-16" y="20" width="32" height="264" rx="5" fill="#b28544" stroke="#604121" stroke-width="3"/><path d="M-8 32v237" stroke="#e6c887" stroke-width="4"/></g>`).join('')}
    <g class="fordDiction" fill="#234a3d" text-anchor="middle" font-size="51" lang="zh-Hant">
    <text class="fordCharacter" x="0" y="-9"></text>
    <text class="fordCharacter" x="0" y="68"></text></g>
    <path fill="none" d="M-223-70h32v32h-32zM-219-65h21v21h-20zm5 4v14m5-14h6v12" stroke="#a74221" stroke-width="4"/>
 </g>
 <g transform="translate(720 275) rotate(-32)">
  <path d="m-8 0 4-234h12L6 0z" fill="#765227"/><path d="M-7-21h12M-6-25h11" stroke="#dea35f" stroke-width="3"/>
  <path d="M-8 0Q-21 27-4 70 20 36 5 0Z" fill="#252e26"/></g>
 </g></svg>`;
}

// Four dated labels share a single modern relief. The river label attaches
// to an actual polyline vertex. No marker denotes the Fei crossing.
const fordProject=([lon,lat])=>[(lon-116.8)*100*homeLatitude,(32-lat)*100];
const fordCoords=Object.fromEntries(Object.entries(FORD_LEDGER.points).map(([k,v])=>[k,fordProject(v.coord)]));
const fordChang=bookStreams.find(r=>r.properties.name==='Yangtze').geometry.coordinates.flat().reduce((p,q)=>Math.abs(q[0]-115.35)<Math.abs(p[0]-115.35)?q:p);
fordCoords.jiang=fordProject(fordChang);
let fordTile;
function fordRegion(){
 if(fordTile)return fordTile;
 const path=t=>t.geometry.coordinates.map(ps=>'M'+ps.map(p=>fordProject(p).map(fordRound).join(' ')).join('L')).join('');
 const pane=document.createElement('div');pane.className='fordRegion';pane.id='fordTerrain';
 pane.innerHTML=`<svg aria-hidden="true" focusable="false" preserveAspectRatio="none">
  <image preserveAspectRatio="none" x="${(92-116.8)*homeLatitude*100}" y="-1800" width="${4400*homeLatitude}" height="3100"/>
  <g stroke-linejoin="round" stroke-linecap="round" fill="none">
   ${bookStreams.map(t=>`<path vector-effect="non-scaling-stroke" class="${t.properties.name.includes('Yangtze')||t.properties.name==='Chang Jiang'?'main':'other'}" d="${path(t)}"/>`).join('')}
  </g>
 </svg>
 <div aria-hidden="true" class="fordNorth">北</div>
 ${[['hong','前638年','泓水一带','hong'],['shou','383年','寿阳','watch'],['ye','280年','建业','boats'],['jiang','382年谈到','长江','river']].map(([k,d,t,id])=>`<button type="button" class="fordPlace ${k}" data-point="${k}" data-cross="${id}"><i></i>
   <span><small>${d}</small><strong>${t}</strong></span></button>`).join('')}`;
 pane.querySelector('image').setAttribute('href',$('relief').getAttribute('href'));
 fordTile=pane;
 return pane;
}
function fordMeasure(pane){
 if(!pane?.isConnected)return;
 const w=pane.clientWidth,h=pane.clientHeight;
 if(!w||!h)return;
 // Extents include dated labels. Any reflow reprojects all five layers.
 const fit=h<174,tiny=h<103;
 pane.classList.toggle('fit',fit);pane.classList.toggle('tiny',tiny);
 const unit=Math.min(w/660,(h-(tiny?23:fit?38:0))/(tiny?478:fit?451:584)),cx=w*.486,cy=h*.536;
 const svg=pane.querySelector('svg');
 svg.setAttribute('viewBox',[-cx/unit,-cy/unit,w/unit,h/unit].join(' '));
 for(const p of pane.querySelectorAll('[data-point]')){
   const [x,y]=fordCoords[p.dataset.point];
   p.style.left=(cx+x*unit)+'px';p.style.top=(cy+y*unit)+'px';
 }
 pane.style.setProperty('--f-name',clamp(Math.min(w/22,h/19),tiny?11.5:fit?12:13,30)+'px');
 pane.style.setProperty('--f-meta',clamp(Math.min(w/34,h/28),10,18)+'px');
}
