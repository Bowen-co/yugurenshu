'use strict';
// An editorial comparison. No speaker locations or historical links are
// generated from the countries that the year plates happen to show.
const AUDIENCE=[
 {id:'square',y:542,n:'郑',tick:'乡校',source:'C542',study:'留下议论的地方',
  title:'不拆乡校',lead:'郑人在乡校议论执政的得失。然明提议拆了它，子产却想留下这群老师。',
  sub:'《左传》所记子产的话',quote:'其所善者，吾則行之；其所惡者，吾則改之，是吾師也。',
  say:'他们说好，我就照着做。说不好，我就改。他们是我的老师。',
  effect:'子产担心，堵住怨言，等它像河水决口，伤人就多了。这是他给的理由。',
  time:'《左传》襄公三十一年',scope:'篇中称郑人、乡校。以郑作阅读入口，未定乡校坐标。'},
 {id:'messengers',y:209,n:'秦',tick:'两报',source:'Q209',study:'两种报法，两种下场',
  title:'从造反到小偷小摸',lead:'陈胜起事。先后有两人向秦二世报信。',duo:[
   ['先来的是谒者','以反者聞','有人造反。','二世大怒，把他交给官吏处置。','alarm'],
   ['后来又有使者','不足憂也','不过是小偷小摸，已经抓到了，不必担心。','二世听了很高兴。','quiet']
  ],effect:'两种反应，史书都记了。后一个人为什么这么说，文中没有交代。',
  time:'《资治通鉴》秦二世元年条',scope:'“从东方来”只见于先到的谒者。后来使者从哪里来、二世在哪里听报，原段没有说。图上的秦指政权。'},
 {id:'register',y:206,n:'咸阳',tick:'图籍',source:'H206',study:'从簿册读出天下',
  title:'财物之外，先收图籍',lead:'沛公进咸阳。诸将赶着分财物，萧何独自先去收起秦丞相府的地图和簿册。',
  sub:'《通鉴》接着写',quote:'以此沛公得具知天下阨塞、户口多少、彊弱之處。',
  say:'凭这些东西，沛公才能详知哪里有险关、各地有多少人户、哪里强、哪里弱。',
  effect:'图册能把远处的情形送到眼前。记在上面的数字从何而来，这一段并没有查下去。',
  time:'《资治通鉴》汉元年条',scope:'按《通鉴》编次。原文记沛公入咸阳、萧何收秦丞相府图籍。图上咸阳为近似标签，未给府署或库房定位。'},
 {id:'decree',y:178,n:'汉',tick:'除罪',study:'先让批评的人敢说',
  title:'皇帝也会听不见',lead:'汉文帝要废除诽谤、妖言之罪。他在诏书里讲的，是留着这两条，自己会失去什么。',
  sub:'文帝二年五月 · 诏',quote:'是使衆臣不敢盡情，而上無由聞過失也。',
  say:'这样一来，大臣不敢把话说尽，在上面的人也就听不到自己的过错。',
  effect:'翻回九年前，“妖言令”已经除过一次。旧令如何回来，得分开读正文和小注。',
  time:'《资治通鉴》汉文帝二年条',scope:'本条载诏，未说颁诏地点。汉是当时的政权标签。',note:'again'},
 {id:'pavilion',y:-38,n:'东汉',tick:'度田',source:'E039',study:'谁的田数能当准绳'},
 {id:'autumn',y:-39,n:'东汉',tick:'入狱',study:'“不可问”的河南又见于次年'}
];
const hearingByKey=new Map(AUDIENCE.map(item=>[item.id,item]));
const heardAt=y=>AUDIENCE.find(d=>d.y===y);
function listening(s){
 const a=hearingByKey.get(s.heard);
 return !!(a&&a.y>0&&s.y===a.y&&s.n===a.n&&s.open&&!s.k&&!s.pin&&!s.roll&&!s.strand&&!s.match&&!s.span);
}
const listenPath=s=>'#'+addressYear(s.y)+'/hear/'+s.heard;
function listenState(a){return {...blank(a.y),ready:true,open:true,n:a.n,heard:a.id}}
function entryForListen(h){
 const a=AUDIENCE.find(a=>a.y>0&&h==='#'+addressYear(a.y)+'/hear/'+a.id);
 return a&&listenState(a);
}
function openHearing(id,kb=false){
 if(scale.busy())return;
 if(id==='about'){readTract('listening');return}
 const a=hearingByKey.get(id);if(!a)return;
 if(a.y<0){intoField(a.y,'',false,kb);return}
 reader.close();
 const state=listenState(a);
 if(positions.at(-1)&&urlFor(positions.at(-1))===urlFor(state))goBack();
 else showNext(state);
 if(kb)$('viewEssay')?.focus({preventScroll:true});
}
function specialTurns(s){
 if(isLocal(s)){
   const t=nextTurn(s,s.y);
   if(s.y===-38)return {older:t.older,later:{year:-39,leaf:{tick:'度田次年'}}};
   return {older:{year:-38,leaf:{tick:'陈留吏牍'}},later:t.later};
 }
 const k=AUDIENCE.indexOf(hearingByKey.get(s.heard)),to=a=>a&&{year:a.y,leaf:a};
 return {older:to(AUDIENCE[k-1]),later:to(AUDIENCE[k+1])};
}
function turnListen(dir){
 const item=specialTurns(current())[dir===-1?'older':'later'];
 if(item)openHearing(item.leaf.id);
}
function printHearing(s){
 const a=hearingByKey.get(s.heard);
 inkHeading(s,null,'',displayYear(s.y)+'条');
 $('why').onclick=()=>readTract(a.id);
 $('why').setAttribute('aria-label',a.time+'，查原句与地点依据');
 const opener=document.createElement('button');
 opener.id='viewEssay';opener.dataset.hear='about';
 opener.innerHTML='<span>实情从哪来</span>'+icon('book');
 opener.setAttribute('aria-label','沿年读 · 实情从哪来，通看几种办法');
 $('release').before(opener);
 const voice=a.duo?'<div class="twoTellers">'+a.duo.map(([who,raw,plain,outcome,witness])=>
  `<button class="teller" data-witness="${witness}"><small>${who}</small><q>${raw}</q><span>${plain}</span><b>${outcome}</b></button>`).join('')+'</div>':
  `<button class="essayVoice" data-tract="${a.id}"><small>${a.sub}</small><q>${a.quote}</q><span>${a.say}</span></button>`;
 inner.innerHTML=insetStoryForHearing(a,voice);
 const {older,later}=specialTurns(s);
 const go=(d,side)=>d?`<button data-hear="${d.leaf.id}" class="turnListen ${side}" aria-label="沿年读 · ${displayYear(d.year)} · ${d.leaf.study}">${icon('right')}<span>${shortYear(d.year)}<b>${d.leaf.tick}</b></span></button>`:'';
 footNote.innerHTML=`<button class="source" id="book" data-tract="${a.id}" aria-haspopup="dialog">${icon('book')}原文与白话</button><div class="hearSteps">${go(older,'earlier')}${go(later,'later')}</div>`;
}
function specialSlips(s){
 if(!isLocal(s))return false;
 for(const id of ['rollGuide','relay','welcome','bookmarks','bearing'])$(id).hidden=true;
 return true;
}
function extraSlips(s,bar){
 if(s.roll||s.pin||s.strand||!s.ready||s.open||isLocal(s))return;
 const river=banksAt.get(s.y);
 if(river){
   const b=document.createElement('button');
   const stamp=rememberedHere(s);
   const label=stamp?(titlesAtStop[stamp]||river.gate):river.gate;
   b.dataset.bank=stamp||river.first;
   b.setAttribute('aria-label',(stamp?'接着读河渭图，':'走进河渭图，')+label);
   b.innerHTML=`<span class="slipOpen">${icon('map')}<span>入图</span></span><span class="slipTitle">${label}</span>`;
   bar.hidden=false;bar.prepend(b);
 }
 const a=heardAt(s.y);if(!a)return;
 if(a.y===-38){
   const b=bar.querySelector('[data-leaf=E039]');
   if(b){b.setAttribute('aria-label','走进吏牍上的四地');b.innerHTML=`<span class="slipOpen">${icon('map')}<span>入图</span></span><span class="slipTitle">光武度田 · 一牍四地</span>`}
   const decree=document.createElement('button');
   decree.dataset.tract='measuring';
   decree.setAttribute('aria-label','展读光武度田，诏令与田间');
   decree.innerHTML=`<span class="slipOpen">${icon('book')}<span>展读</span></span><span class="slipTitle">诏令与田间</span>`;
   bar.append(decree);
   return;
 }
 const b=document.createElement('button');
 b.dataset.hear=a.id;
 b.setAttribute('aria-label','沿年读 · 实情从哪来 · '+a.study);
 b.innerHTML=`<span class="slipOpen">${icon(a.y<0?'map':'book')}<span>${a.y<0?'入图':'沿年读'}</span></span><span class="slipTitle">${a.y<0?'度田次年':a.y===209?'两种报法':a.y===178?'让人敢说':'实情从哪来'}</span>`;
 bar.hidden=false;bar.append(b);
}

// On the unrestricted map additional documentary dates have their own entry on
// the scale. A strand, the old roll and a self-chosen pair keep their own
// (narrower) cargo; an event never becomes a sentence to pin by accident.
// A dated event in a note can be visited on the plain map without
// becoming a numbered reading in a roll or a sentence to pin.
const extraPictures=new Map([[535,{year:535,tick:'楚宫引诗',names:[],tian:true}],[200,{year:200,tick:'迁入长安',names:[]}]]);
const supplement=[...extraPictures.keys(),178,54,48,44,-39,-193,-194,-195];
function generalCalendar(s){return !s.roll&&!s.strand&&!s.pin&&!s.span&&!s.match&&!onEssay(s)}
function atlasTurns(s,y){
 const answer=nextTurn(s,y);
 if(!generalCalendar(s))return answer;
 const out={...answer};
 for(const year of supplement){
   const item={year,leaf:extraPictures.get(year)||heardAt(year)||banksAt.get(year)};
   if(year>y&&(!out.older||out.older.year>year))out.older=item;
   if(year<y&&(!out.later||out.later.year<year))out.later=item;
 }
 return out;
}
function atlasClosest(s,y){
 let near=closestTurn(s,y);
 if(generalCalendar(s))for(const year of supplement)if(!near||Math.abs(y-year)<Math.abs(near.year-y))near={year};
 return near;
}
function hearingLabels(s,width,font,frac,canSee){
 const chosen=[];
 const options=AUDIENCE.filter(x=>canSee(x.y)).sort((a,b)=>Number(b.y===s.y)-Number(a.y===s.y)||Math.abs(a.y-s.y)-Math.abs(b.y-s.y));
 for(const a of options){
   const size=Math.ceil(font*2.4)+6,x=frac(a.y)*width,cx=clamp(x,size*.5-3,width-size*.5+3);
   if(chosen.some(d=>Math.abs(d.cx-cx)<size+10))continue;
   chosen.push({l:a,tag:a.tick,n:'',y:a.y,size,cx});
 }
 return chosen;
}
