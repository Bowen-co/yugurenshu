'use strict';
// Typesetting offsets, in units of the existing map projection. They
// position the END of a callout. Its ring is always the source coordinate.
const silkOffsets={
 yu:[-.81,1.60],qing:[1.38,-.83],xu:[1.58,1.17],you:[1.37,-.50],
 yan:[1.86,.03],ji:[.49,-1.68],bing:[-1.34,-1.31],liang:[.35,-1.65]
};
function inkBounds(left,w,top,bottom,vertical){
 const r=w-left,room=bottom-top;
 const slim=r<510||room<320;
 // Leave an uninterrupted strip for the zoom controls.
 const edge=slim?5:10;
 const east=slim?(vertical&&r<366?39:r<330?31:42):Math.min(86,Math.max(54,w*.020+47));
 const a=left+edge,b=w-east;
 const height=bottom-top;
 const u=Math.max(4,Math.min((b-a)/(slim?17.65:18.2),(height-6)/(slim?13.13:14.12)));
 return {u,x:(a+b)/2+1.6*u,y:top+height*.5-u*(slim?.51:.42),left:a,right:b,top,bottom,slim,vertical};
}
const silkTitles={
 '223':{曹魏:'',蜀汉:'邓芝说山险',孙吴:'邓芝说江险'},
 '224':{曹魏:'',蜀汉:'邓芝说，若灭魏还得打',孙吴:'愿两家分治'}
};
let travellingInk;
function clearTreatyInk(){
 if(!travellingInk)return;
 $('pledgeArt').replaceChildren();
 travellingInk=null;
}
function inkNode(tag,parent,cls){
 const it=document.createElement(tag);
 it.className=cls;parent.append(it);return it;
}
function beginTreaty(){
 const print=$('pledgeArt');
 print.replaceChildren();
 const art=inkNode('div',print,'silkSheet');
 const groups={};
 for(const z of oathZones){
   const group=inkNode('div',art,'pactSign '+z.party);
   group.dataset.group=z.id;
   const stroke=inkNode('div',group,'pactStroke');
   const lead=inkNode('i',group,'pactLead'),ring=inkNode('i',group,'pactPoint');
   if(z.borrowed)ring.classList.add('borrowed');
   const place=inkNode('b',group,'silkTown');
   place.textContent=z.place.ancient;
   place.setAttribute('aria-hidden','true');
   const label=inkNode('button',group,'pactLabel');
   label.type='button';label.dataset.inkSpot=z.id;
   label.setAttribute('aria-label',z.name+'州，约归'+z.side+'，借'+z.place.ancient+'辨方向');
   label.innerHTML=`<span>${z.name}<small>州</small></span>`;
   groups[z.id]={group,stroke,lead,ring,label,place};
 }
 const countries={};
 for(const name of ['曹魏','蜀汉','孙吴','公孙氏']){
   const item=inkNode(name.startsWith('公孙')?'span':'button',art,'silkNation');
   item.dataset.inkCountry=name;
   item.innerHTML='<b></b><small></small>';
   countries[name]=item;
 }
 const passes=gateSites.map(q=>{
   const pin=inkNode('div',art,'passPin');
   pin.dataset.seat=q.tag;
   const lead=inkNode('i',pin,'pactLead'),ring=inkNode('i',pin,'pactPoint');
   ring.dataset.point=q.tag;
   const label=inkNode('button',pin,'passTown');
   label.type='button';
   label.setAttribute('aria-haspopup','dialog');
   label.innerHTML='<b>'+q.place.ancient+'</b><small></small>';
   pin.dataset.inkPass='yes';
   return {pin,lead,ring,label,q};
 });
 return {groups,countries,passes,art,version:''};
}
// The atlas may still be settling when a reader moves a pin. Carry
// the ink by precisely the same affine transform as the land and rivers.
function syncInk(frame){
 const data=travellingInk;
 if(!data||!data.pose)return;
 if(!frame){data.art.style.removeProperty('transform');return}
 const m=new DOMMatrix(frame);
 const {ox,oy,u}=data.pose,k=m.a/u;
 data.art.style.transform='matrix('+[k,0,0,k,m.e-k*ox,m.f-k*oy].join(',')+')';
}
// Treat the visible callout, guide and circle as one target. An
// expanded hit area may touch another ring; resolve by actual position.
function inkAt(element,e){
 if(!element||!travellingInk||element.closest('#north,#zoom,#aside,#otherYears'))return '';
 if(element.closest('.passTown'))return 'pass';
 const label=element.closest('[data-ink-spot],[data-ink-country],.silkTown');
 if(label)return label.dataset.inkCountry||label.closest('[data-group]').dataset.group;
 const pin=element.closest('.pactSign,.passPin');
 if(e.detail||e.pointerType){
   let best=14,hit='';
   for(const ring of $('pledgeArt').querySelectorAll('.pactPoint')){
     if(!ring.offsetWidth)continue;
     const b=ring.getBoundingClientRect();
     const d=Math.hypot(e.clientX-b.x-b.width/2,e.clientY-b.y-b.height/2);
     if(d<=b.width/2+(e.pointerType==='touch'?9:6)&&d<best){
       best=d;hit=ring.parentNode.dataset.group||'pass';
     }
   }
   if(hit)return hit;
 }
 return pin?.dataset.group||(pin?.dataset.inkPass?'pass':'');
}
function layoutInk(s,box,ox,oy,u,project,sheet){
 const data=travellingInk||(travellingInk=beginTreaty());
 data.pose={ox,oy,u};
 syncInk($('world').style.transform);
 const area=$('pledgeArt');
 const t=s.treaty,which=oathParty(t),year=1-s.y;
 const talk=t==='talk',gate=passMode(t),unfolded=!talk&&t!=='bare'&&!gate;
 const tiny=box.u<18,small=box.u<27;
 const ref=clamp(box.u,11,64);
 const css=(el,key,value)=>el.style.setProperty(key,String(value));
 const px=n=>Math.round(n*1000)/1000+'px';
 const move=(el,x,y)=>el.style.transform='translate('+px(x)+','+px(y)+')';
 const same=data.version===oathCode(s);
 const w=box.right-box.left;
 const seat=(x,y,cutW,cutH)=>x>=box.left+cutW*.5&&x<=box.right-cutW*.5&&y>=box.top+cutH*.5&&y<=box.bottom-cutH*.5;
 const size=clamp(ref*.54,15,27);
 const width=small?clamp(1.85*ref,24,39):size*2.72,height=small?clamp(1.84*ref,24,37):size*1.74;
 const circles=clamp(u*.24,7,13);
 const loX=box.left,hiX=box.right,loY=box.top,hiY=box.bottom;
 area.style.clipPath=`inset(${Math.max(0,loY-10)}px 0 ${Math.max(0,area.clientHeight-hiY+1)}px ${loX-1}px)`;
 if(!same||box.u!==data.u){
   area.classList.toggle('smallSign',small);
   area.classList.toggle('tinySign',tiny);
   area.dataset.sheet=sheet.id;
   area.dataset.mode=t;
   area.dataset.side=which;
   css(area,'--seat',px(size));
   css(area,'--mark-w',px(width));css(area,'--mark-h',px(height));
   css(area,'--national',px(clamp(ref*.88,20,49)));
   css(area,'--wit',px(clamp(ref*.405,12,19)));
   css(area,'--em',px(ref));
   css(area,'--border-size',px(clamp(1+ref*.017,1.14,2)));
   data.u=box.u;
 }
 const seats=[],centers=[],legends=[],countries=[];
 for(const z of oathZones){
   const {group,stroke,ring,lead,label,place}=data.groups[z.id];
   const reserve=talk||gate;
   group.hidden=reserve;
   place.hidden=true;
   if(reserve)continue;
   const [cx,cy]=project(z.place.coord),[dx,dy]=z.id==='yan'&&ref<14.6?[-2.12,.27]:silkOffsets[z.id];
   const x=ox+cx*u,y=oy+cy*u;
   const dur=z.i*44;
   const tx=x+dx*ref,ty=y+dy*ref;
   const focused=t===z.id;
   const muted=(t==='wu'||t==='han')&&which!==z.party;
   const show=unfolded&&!muted;
   const cut=seat(x,y,1,1);
   const visible=show&&cut&&seat(tx,ty,width,height);
   group.hidden=!cut;
   if(cut)centers.push([x,y,circles,circles]);
   stroke.hidden=lead.hidden=label.hidden=!visible;
   if(!same){
     group.classList.remove('overInk');
     group.classList.toggle('faintPrint',!!muted);
     group.classList.toggle('picked',focused);
     group.classList.toggle('less',!!oathById(t)&&!focused);
     label.setAttribute('aria-pressed',String(focused));
     label.title=z.name+'州 · '+z.place.ancient+'（'+z.place.period+'图名）';
     ring.dataset.point=z.tag;
     css(group,'--angle',((z.i*7)%5-2)*1.23+'deg');
     if(visible&&!prefersStill()&&(!data.visible||!data.version)){
       const options={duration:335,delay:dur*.69,fill:'backwards',easing:'cubic-bezier(.19,.68,.23,1)'};
       group.animate([{opacity:0},{opacity:1}],options);
       label.firstElementChild.animate([{transform:'translateY(4px) scale(.87)'},{transform:'none'}],options);
     }
   }
   move(group,x,y);
   if(!visible)continue;
   const lx=tx-x,ly=ty-y;
   lead.style.width=px(Math.hypot(lx,ly));
   lead.style.transform='rotate('+Math.atan2(ly,lx)+'rad)';
   move(stroke,0,0);
   move(label,lx-width/2,ly-height/2);
   seats.push([tx,ty,width,height]);
   if(focused||t===z.party)legends.push({place,x,y,tx,ty,dx,dy,town:z.place.ancient});
 }
 css(area,'--ring-size',px(circles));
 for(const {pin,lead,ring,label,q} of data.passes){
   pin.hidden=!gate;
   if(!gate)continue;
   const [gx,gy]=project(q.place.coord),x=ox+u*gx,y=oy+u*gy;
   pin.hidden=!seat(x,y,circles,circles);
   if(pin.hidden)continue;
   const old=t==='gate',outside=!old&&q.wei==='雍州';
   const name=old?'汉 · 司隶':'魏 · '+q.wei;
   if(label.lastChild.textContent!==name)label.lastChild.textContent=name;
   label.setAttribute('aria-label',q.place.ancient+'，以'+q.district+'为例，'+name+'，查图名与出处');
   pin.classList.toggle('setApart',outside);
   const em=clamp(ref*.63,15,32),lw=em*3.6,lh=em*2.72;
   const dist=clamp(ref*.98,10,60)+lw*.5,dx=q.i?dist:-dist;
   const tx=x+dx,ty=y;
   const seen=seat(tx,ty,lw,lh);
   label.hidden=lead.hidden=!seen;
   move(pin,x,y);
   if(!seen)continue;
   css(pin,'--p-title',px(em));
   css(pin,'--p-wide',px(lw));
   css(pin,'--p-high',px(lh));
   lead.style.width=px(Math.abs(dx));
   lead.style.transform='rotate('+(q.i?0:180)+'deg)';
   move(label,dx-lw/2,-lh/2);
   seats.push([tx,ty,lw,lh]);
 }
 data.visible=unfolded;data.version=oathCode(s);
 for(const [n,el] of Object.entries(data.countries)){
   const ident=n==='孙吴'&&year<229?'孙权':n;
   const f=sheet.features.find(f=>f.properties.name===ident);
   const anchor=f&&project(f.properties.anchor),lord=n.startsWith('公孙'),wei=n==='曹魏',wu=n==='孙吴';
   if(!anchor){el.hidden=true;continue}
   // These are large movable country names, printed within each shape.
   // Keep the Wei, Shu and Wu names in view even at small scales.
   // Only movable type relative to the label anchor, never a site.
   const pos=wei||lord?anchor:wu?[anchor[0]+1.44,anchor[1]-4.29]:[anchor[0]+1.87,anchor[1]-3.27];
   if(wei&&gate){pos[0]+=1.58;pos[1]-=.30}
   const x=ox+u*pos[0],y=oy+u*pos[1];
   const word=f.properties.caption||ident;
   const tag=tiny&&talk?({223:{蜀汉:'邓芝论山',孙吴:'邓芝论江'},224:{蜀汉:'邓芝说仍要战',孙吴:'愿分治'}}[year]?.[n]||''):silkTitles[year]?.[n]||'';
   if(el.firstChild.textContent!==word)el.firstChild.textContent=word;
   if(el.lastChild.textContent!==tag)el.lastChild.textContent=tag;
   const nw=clamp(ref*.88,20,49);
   const cw=lord?72:Math.max(tag.length*clamp(ref*.405,12,19),nw*word.length);
   const ch=lord?24:nw*1.13+(tag?20:0);
   const present=seat(x,y,cw,ch);
   el.hidden=!present||lord&&(small||seats.some(([a,b,W,H])=>Math.abs(a-x)<(W+cw)*.5+4&&Math.abs(b-y)<(H+ch)*.5+4));
   if(el.hidden)continue;
   if(!lord){
     el.disabled=talk&&wei;
     el.setAttribute('aria-label',talk?word+(tag?'，'+tag+'，读对话原文':''):wei?(t==='bare'?'展开盟约':'收起盟约，看魏的政域'):'对照盟约中归'+word+'的四州');
     if(talk){el.removeAttribute('aria-pressed');if(!wei)el.setAttribute('aria-haspopup','dialog')}
     else{el.removeAttribute('aria-haspopup');el.setAttribute('aria-pressed',String(wei?t==='bare':which===(wu?'wu':'han')))}
   }
   move(el,x,y);
   countries.push([x,y,cw*1.17,ch+7]);
 }
 // Only the closer reading carries a city gloss. Keep the word out of
 // every name and ring. The actual ring never shifts for the type.
 if(!legends.length)return;
 const fs=clamp(ref*.455,12,21);
 css(area,'--town',px(fs));
 const blocked=centers.concat(seats,countries);
 for(const {place,x,y,tx,ty,dx,dy,town} of legends){
    const tw=(town.length+.32)*fs,th=fs*1.34;
    const ax=(tw+width)/2+5,by=(th+height)/2+5;
    const N=[0,-by],S=[0,by],W=[-ax,0],E=[ax,0];
    const first=dy<0?N:S,across=dx<0?W:E;
    const tries=Math.abs(dx)>Math.abs(dy)?[across,first]:[first,across];
    for(const [a,b] of [...new Set([...tries,N,S,E,W])]){
      const ex=tx+a,ey=ty+b;
      if(!seat(ex,ey,tw+2,th+2))continue;
      if(blocked.some(([l,j,v,h])=>Math.abs(l-ex)<(tw+v)/2+3&&Math.abs(j-ey)<(th+h)/2+3))continue;
      place.hidden=false;
      move(place,ex-x,ey-y);
      blocked.push([ex,ey,tw,th]);
      break;
    }
 }
}

function traceFromPaper(e){
 if(!travellingInk)return;
 const pick=e.target.closest('[data-oath-pick]')?.dataset.oathPick||e.target.closest('[data-group]')?.dataset.group;
 if(!pick)return;
 const active=e.type==='pointerover'||e.type==='focusin';
 if(e.pointerType==='touch')return;
 for(const row of oathZones){
   if(pick!==row.id&&pick!==row.party)continue;
   travellingInk.groups[row.id].group.classList.toggle('overInk',active);
   document.querySelector('#note .claimSet [data-oath-pick="'+row.id+'"]')?.classList.toggle('isHere',active);
 }
}
for(const kind of ['focusin','focusout','pointerover','pointerout']){
 for(const key of ['note','pledgeArt'])$(key).addEventListener(kind,traceFromPaper);
}
