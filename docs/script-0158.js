'use strict';
// The 229 agreement is a document. Its names never become polygon data,
// itinerary points, or entries in the political gazetteer.
const oathYears=[223,224,229];
const oathZones=Object.entries(PLEDGE_INDEX.groups).map(([id,d],i)=>{
 const [name,side,volume,heading,county,start,town,entry,tag,district,reading]=d;
 const book=PLEDGE_INDEX.books[volume],place=PLEDGE_INDEX.places[tag];
 const alias={凉:'涼',兖:'兗'}[name]||name;
 if(!book.rows[heading][1].includes(alias+'州')||!book.rows[heading][1].includes(county)||
    !book.rows[start][1].startsWith(county)||!book.rows[entry][1].includes(town)||
    !place||!/^(三国|东汉)$/.test(place.period)||!place.coord.every(Number.isFinite)||
    (i<4?'吴':'蜀汉')!==side)throw Error('盟图地名证据不全 '+id);
 return Object.freeze({id,i,name,side,volume,heading,county,start,town,entry,tag,district,reading,book,place,
    party:i<4?'wu':'han',borrowed:tag===396});
});
const passMode=t=>t==='gate'||t==='sizhou';
const gateSites=PLEDGE_INDEX.pass.map(([district,town,start,entry,tag,wei],i)=>{
 const lines=PLEDGE_INDEX.books[29].rows,place=PLEDGE_INDEX.places[tag];
 if(!lines[11][1].includes(district)||!lines[start][1].includes(district+'尹')||
    !lines[entry][1].includes(town)||place?.period!=='三国'||(i===0?wei!=='雍州':wei!=='司州'))
   throw Error('司隶与司州地名依据');
 return {district,town,start,entry,tag,wei,place,i};
});
const oathById=k=>oathZones.find(r=>r.id===k);
const oathHalf=side=>oathZones.filter(z=>z.party===side);
const oathTerms=folios.divide[2];
const oathParty=t=>oathById(t)?.party||(['wu','han'].includes(t)?t:'');
const oathCaption=t=>({wu:'吴',han:'蜀汉'})[t];
const oathBook=PLEDGE_INDEX.books[71].rows;
const pactNote='此言司州以函谷闗為界以漢司𨽻所部分之也';
{
 const agreement='吳主與漢人盟約中分天下以'+oathHalf('wu').map(r=>r.name).join('')+'屬吳'+oathHalf('han').map(r=>r.name).join('')+'屬漢其司州之土以函谷闗為界';
 const fn=Object.fromEntries(Object.entries(oathBook).map(([n,p])=>[n,p[1].replace(/[¶/]/g,'')]));
 if(oathTerms.replace(/[，。、]/g,'')!==agreement||
   !(fn[315]+fn[316]+fn[317].split('(')[0]).endsWith(agreement)||
   !fn[321].split(')')[0].endsWith(pactNote)||oathZones.length!==8||
   !WITNESS.excerpts.K229.loc.some(x=>x.text.includes(oathTerms)))throw Error('核对盟议原句及注文');
}
function validOath(y,mode){
 return y===-228?['both','wu','han','bare','gate','sizhou'].includes(mode)||!!oathById(mode):[-222,-223].includes(y)&&mode==='talk';
}
const oathCode=s=>'#'+addressYear(s.y)+'/oath/'+s.treaty;
function oathPage(year,which=year===229?'both':'talk'){
 const y=1-year;
 return validOath(y,which)?{...blank(y),ready:true,open:true,treaty:which}:null;
}
function readOath(code,y,k){
 const s=oathPage(1-y,k);
 if(s&&oathCode(s)===code)return s;
}
function oathButton(year,label){
 return `<button type="button" class="openPact" data-oath="${year}" aria-controls="pledgeArt">${icon('map')}<span>${label}</span></button>`;
}
function appendOath(row){
 row.classList.add('invitePact');
 const first=row.querySelector('[data-leaf]');
 first.querySelector('.slipTitle').textContent='孙权称帝';
 const b=document.createElement('button');
 b.type='button';b.dataset.oath='229';b.setAttribute('aria-controls','pledgeArt');
 b.innerHTML='<b>图解</b><span>吴蜀分天下</span>';
 b.onclick=e=>enterOath(229,e);
 row.append(b);
}
function findPledge(q){
 if(!q)return '';
 const same=(...words)=>words.some(w=>q===token(w));
 let mode='';
 if(same('函谷关','司州','司隶','三辅','函谷關','司隸','三輔'))mode='gate';
 else if(same('吴蜀','吴蜀盟约','分野','蜀汉约定怎么分','蜀汉约定','两家约定怎么分','怎么分天下','吴蜀分天下','中分天下','吳蜀','分天下','蜀吴','图解','盟约','分治','盟书','盟图','分地','229','229年','公元229年'))mode='both';
 else mode=oathZones.find(z=>same(z.name+'州',z.place.ancient,z.town))?.id;
 if(!mode)return '';
 const z=oathById(mode);
 const name=mode==='gate'?'司州与函谷关':z?z.name+'州 · '+z.place.ancient:'吴蜀分天下';
 return `<button class="under" type="button" data-oath="229" data-oath-find="${mode}">${icon('map')} 图解　${name}　229 年</button>`;
}
function enterOath(year,e,fold){
 const mode=e?.target?.closest('[data-oath-find]')?.dataset.oathFind;
 const state=oathPage(year,mode);
 if(!state||scale.busy())return;
 if(view.treaty){
   if(mode){reader.close();changeOath(year,mode);focusOathYear()}
   return;
 }
 if(view.open)view.readTop=inner.scrollTop;
 const reopen=fold?.();
 const b=e?.target?.closest('[data-oath]');
 state.reopen=b?.closest('#hint')?'#bookmarks [data-oath]':b?.closest('#note')?'#note [data-oath]':'#slide';
 if(reopen){
   if(positions.length&&viewURL(positions.at(-1))===viewURL(view))positions.pop();
   remember(view);
   foldedChapters.set(positions.at(-1),reopen);
   showNext(state,{track:false});
 }else showNext(state);
 if(!e?.detail)focusOathYear();
}
const focusOathYear=()=>topNote.querySelector('[data-oath-year][aria-pressed=true]')?.focus({preventScroll:true});
function changeOath(year,mode,focus){
 if(!view.treaty||scale.busy())return;
 const prev=view.y===-228?view.treaty:view.lastPrint||'both';
 const fresh=oathPage(year,mode||(year===229?prev:'talk'));
 if(!fresh)return;
 if(oathCode(fresh)!==oathCode(view)){
   const selected=fresh.y===-228?fresh.treaty:prev;
   showNext({...fresh,loupe:view.loupe,px:view.px,py:view.py,z:view.z,frame:view.frame,
     lastPrint:selected,beforeBare:selected==='bare'?(prev==='bare'?view.beforeBare:passMode(prev)?'both':prev):selected,reopen:view.reopen},{track:false});
 }
 if(focus){
   const b=document.querySelector(focus);
   if(b&&!b.hidden&&b.offsetWidth)b.focus({preventScroll:true});else focusOathYear();
 }
}
function selectOath(k,from,keyboard){
 if(view.y!==-228||!view.treaty||!validOath(-228,k))return;
 const mode=k==='bare'&&view.treaty==='bare'?view.beforeBare||'both':k===view.treaty?'both':k;
 const focus=keyboard?(from?.hasAttribute('data-ink-spot')?'[data-ink-spot="'+k+'"]':'[data-oath-pick="'+k+'"]'):'';
 changeOath(229,mode,focus);
}
function oathNation(name,key=false){
 if(!view.treaty)return false;
 if(view.treaty==='talk'){
   if(name==='蜀汉'||name==='孙吴'||name==='孙权')openOathText(name==='蜀汉'?'shuWord':'wuWord');
   return true;
 }
 if(view.y!==-228)return true;
 const choice=({孙吴:'wu',蜀汉:'han',曹魏:'bare'})[name];
 if(choice)selectOath(choice,null,key);
 return true;
}
function oathArrow(step,target){
 const button=target.closest('[data-ink-spot],[data-oath-pick]');
 if(target.closest('[data-pass-view]')){
   changeOath(229,step>0?'sizhou':'gate','[data-pass-view][aria-pressed=true]');return;
 }
 if(button){
   const row=button.closest('#pledgeArt')||inner;
   const a=[...row.querySelectorAll('[data-ink-spot],[data-oath-pick]')].filter(b=>b.offsetWidth);
   const i=a.indexOf(button);
   if(i>=0){a[(i+step+a.length)%a.length].focus({preventScroll:true});return}
 }
 const index=clamp(oathYears.indexOf(1-view.y)+step,0,2);
 changeOath(oathYears[index],null,'[data-oath-year][aria-pressed=true]');
}
function focusOathInk(){
 const first=[...$('pledgeArt').querySelectorAll('button:not([disabled])')].find(b=>b.offsetWidth);
 if(first)first.focus({preventScroll:true});else focusOathYear();
}
function oathAction(b,e){
 const d=b.dataset;
 if(d.oath)enterOath(+d.oath,e);
 else if(!view.treaty)return false;
 else if(d.oathYear)changeOath(+d.oathYear,null,e.detail?'':'[data-oath-year][aria-pressed=true]');
 else if(d.passView)changeOath(229,d.passView,e.detail?'':'[data-pass-view][aria-pressed=true]');
 else if(d.oathPick)selectOath(d.oathPick,b,!e.detail);
 else if(d.oathRead)openOathText(d.oathRead);
 else return false;
 return true;
}

// Each quotation below is also checked against the selected passage at load.
const treatyTalk={
 223:{name:'联手',title:'山险与大江',short:'邓芝出使吴国',
   lead:'孙权担心，蜀汉新君年幼，万一挡不住魏，结盟又有什么用？',
   reply:'邓芝请他看两家的地势。蜀有山险，吴有大江。各自守得住，才有本钱互相救应。',
   quote:'吳王見之曰，孤誠願與蜀和親，然恐蜀主幼弱，國小埶偪，為魏所乘，不自保全耳。芝對曰，吳蜀二國，四州之地，大王命世之英，諸葛亮亦一時之傑也。蜀有重險之固，吳有三江之阻。合此二長，共為唇齒，進可并兼天下，退可鼎足而立，此理之自然也。',
   shuWord:['蜀有重險之固','邓芝说蜀汉','孙权怕蜀汉撑不住。邓芝说，蜀地有层层险阻可以防守。'],
   wuWord:['吳有三江之阻','邓芝说吴','替吴数出这一重好处的，也是邓芝。照他的说法，江水能帮吴抵御来敌，正好与蜀的山险相配。'],
   cut:'蜀有重險之固，吳有三江之阻。',line:'邓芝说',more:'turn',last:'孙权听后怎么做'},
 224:{name:'分治',title:'两个君主，一个天下',short:'邓芝再到吴国',
   lead:'孙权设想，等天下太平，两位君主各管一边，岂不快活？',
   reply:'邓芝却说，天上没有两个太阳。假如吞并了魏，各自忠于自己的君主，到时仗才要开打。',
   quote:'吳主謂之曰，若天下太平，二主分治，不亦樂乎？芝對曰，天無二日，土無二王。如并魏之後，大王未深識天命，君各茂其德，臣各盡其忠，將提枹鼓，則戰爭方始耳。',
   shuWord:['則戰爭方始耳','邓芝的回答','若真吞并了魏，各自尽忠，仗才要开打。邓芝说的是一种假设。'],
   wuWord:['二主分治，不亦樂乎','孙权的设想','若天下太平，两位君主一人管一边，岂不快活？这是孙权提出的设想。'],
   cut:'天無二日，土無二王。',line:'邓芝说',more:'laugh',last:'孙权怎么回答'},
 229:{name:'盟约',title:'吴蜀分天下',short:'陈震赴吴道贺'}
};
for(const year of [223,224]){
 const item=treatyTalk[year];
 if(![item.cut,item.shuWord[0],item.wuWord[0]].every(line=>item.quote.split(line).length===2)||!WITNESS.excerpts['K'+year].loc.some(x=>x.text.includes(item.quote)))throw Error('盟议引文 '+year);
}
function oathReadButton(id,label,design=''){
 return `<button type="button" class="sealRead ${design}" data-oath-read="${id}" aria-haspopup="dialog">${label}${icon('book')}</button>`;
}
function printOath(s){
 const t=s.treaty,y=1-s.y,row=treatyTalk[y],later=y===229,bare=t==='bare',gate=passMode(t);
 paperNote.dataset.oath=t;
 const yearBar=oathYears.map(n=>`<button type="button" data-oath-year="${n}" aria-pressed="${n===y}" aria-controls="map verso"><span>${n}年</span>${treatyTalk[n].name}</button>`).join('');
 topNote.innerHTML=`<div class="oathOverline"><button id="why" type="button" aria-label="查分期底图与依据">${icon('map')}吴蜀之间<span>${row.short}</span></button>
   <button id="release" type="button" aria-label="收起图解，回到上次阅读">${icon('x')}</button></div>
  <h1>${bare?'再看眼前的魏':gate?'司州怎么分':row.title}</h1>
  <nav class="oathYears" aria-label="选择一年的地图和议论">${yearBar}</nav>`;
 $('release').onclick=goBack;
 $('why').onclick=()=>reader.geo(byKey('K'+y),'');
 inner.setAttribute('aria-label',displayYear(s.y)+'，'+row.title);
 if(later){
   const z=oathById(t);
   const party=oathParty(t);
   const strip=who=>{
     const name=oathCaption(who);
     const items=oathHalf(who).map(p=>`<button data-oath-pick="${p.id}" title="${p.name}州 · ${p.place.ancient}" aria-label="在图上看${p.name}州，约归${p.side}" aria-pressed="${z===p}">${p.name}</button>`).join('');
     return `<div class="claimSet ${who}${party&&party!==who?' soft':''}">
       <button data-oath-pick="${who}" aria-label="${party===who&&!z?'恢复两家':'单看约归'+name+'的四州'}" aria-pressed="${party===who&&!z}">
       <i aria-hidden="true"></i>约归${name}</button>${items}</div>`;
   };
   inner.innerHTML=`<div class="pactSheet${z?' oneZone':''}" data-placement="${t}">
     <div class="pactTop">${z?`<div class="nowWhere"><span><b>${z.name}州</b> · 约归${z.side}</span>${oathReadButton('place','借'+z.place.ancient+'辨方位')}</div>`:''}
     <p class="openingAct">孙权称帝，蜀汉派陈震来道贺。吴、蜀汉约好，将来这样分天下。</p></div>
     <div class="pactFolds">${strip('wu')}${strip('han')}
       <button class="passFold" data-oath-pick="gate" aria-label="看司州怎么分，以函谷关为界"><b>司州</b><span>以函谷关为界</span><small>另分</small><strong>司州另分</strong></button></div>
     <div class="lookAgain" aria-live="polite">${oathDetail(t,z)}</div></div>`;
 }else{
   inner.innerHTML=`<div class="envoy"><p>${row.lead}</p><p>${row.reply}</p>
    ${oathReadButton('quote','<b>'+row.line+'</b><span lang="zh-Hant">'+row.cut+'</span>','citedVerse')}
    <p class="replyNote">${y===223?'《通鉴》接着写，孙权与魏断交，同蜀汉和好。':'上一年，邓芝劝两家联手，讲的是魏还在，怎样互相保护。这一次，他先假定魏已经被两家吞并了。'}</p>
    ${onPaper(row.more,row.last)}</div>`;
 }
 footNote.innerHTML=`<div class="oathFoot">
   ${later?`<button class="liftInk" data-oath-pick="${gate?'both':'bare'}" type="button" aria-pressed="${bare}" aria-controls="pledgeArt">${icon('map')}${bare?'展开盟约':gate?'回看八州':'收起盟约'}</button>`:oathReadButton('quote','对话原文')}
   ${gate?oathReadButton('gate','查函谷关与注文'):later?oathReadButton('quote','盟约原文'):oathReadButton('chapter','展读这年')}
 </div>`;
}
function oathDetail(t,z){
 if(t==='bare')return `<h2>八个小圈，全在魏境内</h2><p>吴和蜀汉已经说好怎么分，这八座城在当时的分期图上，却都还在魏的地盘里。</p>
   <p class="smallReading">点小圈，可以找回城名和约定。</p>
   <p class="furtherLook">五年前，孙权也谈过两家分治。邓芝却说，假如真吞并了魏，到那时两家才要打起来。</p>`;
 if(passMode(t)){
   const old=t==='gate';
   return `<p>八州各归一家，司州却要以<b>函谷关</b>为界。这里说的司州，到底有多大？</p>
   <div class="passInset" role="group" aria-label="在同一张底图上对照辖区">
     <button data-pass-view="gate" aria-pressed="${old}">按汉代司隶看</button>
     <button data-pass-view="sizhou" aria-pressed="${!old}">按魏的司州看</button></div>
   <p class="readingPass">${old?'长安、洛阳两处都算在内。按胡三省的解释，盟约用的是这个较大的旧范围。':'洛阳还在，长安却要拿出去。魏设司州时，把长安所在的京兆等三郡划给了雍州。'}</p>
   <p class="passLimit">两座城只帮你认范围。史书写了关名，没有画出整条界线。</p>
   ${oathReadButton('seats','为什么选长安和洛阳')}`;
 }
 if(z)return `<p>${z.reading}</p>
    <p class="smallReading">${z.borrowed?'虚圈取东汉图名':'小圈取三国图名'}。以一城辨方位，不能据此推断州界。</p>`;
 if(t==='wu')return `<h2>一南一北，都约给吴</h2>
    <p>吴这一组，南有许昌，北有蓟。夹在南北两处之间的<button class="cityTurn" data-oath-pick="ji">邺城</button>，却是蜀汉那一组的。</p>
    ${restoreBoth()}`;
 if(t==='han')return `<h2>不只分到西边</h2>
    <p>凉州看姑臧，远在西边。再看兖州的濮阳，竟比吴那一组的<button class="cityTurn" data-oath-pick="yu">许昌</button>还要靠东。</p>
    ${restoreBoth()}`;
 return `<p class="pactPrompt">点州名看城。收起盟约，看看八个小圈都落在谁的版图里。</p>
   <p class="smallReading">小圈标城，虚圈借东汉临淄。${oathReadButton('guide','读图依据')}</p>`;
}
function restoreBoth(){
 return '<button class="bothPicks" data-oath-pick="both">两家一起看</button>';
}

function oathCitation(n,first,last=first){
 const book=PLEDGE_INDEX.books[n],z=n===71,place=book.rows[first][0];
 const link='https://github.com/kanripo/'+(z?'KR2b0007/blob/'+PLEDGE_INDEX.mirror:'KR2a0009/blob/'+PLEDGE_INDEX.han)+'/'+book.file+'#L'+first+(first===last?'':'-L'+last);
 return `<small>${place}${place===book.rows[last][0]?'':' 至 '+book.rows[last][0]} · ${outside(link,'第 '+first+(last===first?'':'–'+last)+' 行')}</small>`;
}
function oathLines(n,first,last=first){
 const lines=PLEDGE_INDEX.books[n].rows;
 const rows=[];
 for(let i=first;i<=last;i++){
   const str=lines[i][1];if(str.startsWith('<pb:'))continue;
   rows.push(`<div><small>${i}</small><span lang="zh-Hant">${esc(str)}</span></div>`);
 }
 return `<section class="originalLine">${rows.join('')}${oathCitation(n,first,last)}</section>`;
}
const oathCredits=`<p class="oathMetadata">选自漢籍リポジトリ文渊阁四库本转录。节选、断句与今译依 ${outside('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0')}。行号可连接原版，读本页无需联网。</p>`;
const printedChapter=y=>`<button class="under" type="button" data-related-ink="K${y}">展读 ${y} 年这一段 ${icon('book')}</button>`;
function placeReading(z){
 const v=z.volume,last=z.id==='yu'?31:z.entry;
 const address='https://github.com/DeanChensj/jiangshan-map/blob/'+PLEDGE_INDEX.atlas+'/js/map_data.js#L'+z.tag;
 const town=z.place.ancient;
 return `<p class="oathKind">《资治通鉴》卷七十一 · 229 年条</p>
 <blockquote>${z.party==='wu'?'以豫、青、徐、幽屬吳':'兖、冀、并、凉屬漢'}</blockquote>
 ${oathCitation(71,316)}
 <h3>地图上为什么标在${town}？</h3>
 <p>《后汉书》郡国志先列州，再分郡国，郡国下面才有城名。按它的次序，可以这样找。</p>
 <div class="findTown"><span>${z.name}州</span><em>·</em><span>${z.district}</span><em>·</em><span>${z.town}${z.id==='yu'?'（许昌）':''}</span></div>
 <p>${z.reading} 这里用东汉的旧地名帮助认方向，不能凭这几行确定 229 年的州治或边界。</p>
 <p class="mapRaw">${z.borrowed?'虚圈 · 借东汉图名':'实圈 · 三国图名'}　${town}<br>
 《江山时序》JS-S · ${outside(address,'图名原行 '+z.tag)}<br>图录概位　东经 ${z.place.coord[0]}°　北纬 ${z.place.coord[1]}°</p>
 <h3>《后汉书》卷${({30:'三十',31:'三十一',32:'三十二',33:'三十三'})[v]} · 郡国志</h3>
 <p class="oathMetadata">以下为所据三处转录，行号分列。括号中的小字包括注文，行间没有补字。</p>
 ${oathLines(v,z.heading)}${oathLines(v,z.start)}${oathLines(v,z.entry,last)}
 ${oathCredits}`;
}
function openOathText(what='quote'){
 const s=current(),y=1-s.y;
 if(!s.treaty)return;
 if(what==='chapter'){reader.read(byKey('K'+y));return}
 let title,body;
 if(what==='place'&&oathById(s.treaty)){
   const z=oathById(s.treaty);title=z.name+'州 · '+z.place.ancient;body=placeReading(z);
 }else if(what==='seats'){
   title='同看长安、洛阳';
   body=`<p class="oathKind">一座城对应一处旧地名 · 对照管辖范围</p>
     <p>先看《后汉书》郡国志。汉代司隶管辖的地方包括京兆和河南。京兆下面列有长安，河南下面列有雒阳。这里的“河南”是书里的地名。</p>
     <p>再看胡三省给《资治通鉴》作的注。魏把河南等五郡合成司州，却把京兆、扶风、冯翊这三个郡划给了雍州。这三个郡合称“三辅”。</p>
     <p>所以只改一次读法，图上的长安就从范围内到了范围外。二城是我们选的参照。书里没有说吴、蜀汉在这里谈判，也没有在这几句中逐一写出两城归谁。</p>
     <h3>《资治通鉴》卷七十一 · 正文与胡三省注</h3>
     ${oathLines(71,316,321)}
     <h3>《后汉书》卷二十九 · 郡国志</h3>
     ${oathLines(29,11)}
     ${gateSites.map(q=>{
       const link='https://github.com/DeanChensj/jiangshan-map/blob/'+PLEDGE_INDEX.atlas+'/js/map_data.js#L'+q.tag;
       return `<h3>${q.district} · ${q.town}</h3>
        <p class="mapRaw">三国图名　${q.place.ancient}　${outside(link,'JS-S 第 '+q.tag+' 行')}<br>东经 ${q.place.coord[0]}°　北纬 ${q.place.coord[1]}°</p>
        ${oathLines(29,q.start)}${oathLines(29,q.entry)}`;
     }).join('')}
     ${oathCredits}`;
 }else if(what==='gate'){
   title='司州 · 以函谷关为界';
   body=`<p class="oathKind">《资治通鉴》卷七十一 · 229 年条 · 正文</p>
     <blockquote>其司州之土以函谷闗為界。</blockquote>${oathCitation(71,316,317)}
     <p>前面八州逐个列明归谁。轮到司州，书里改用一座关来讲分法。</p>
     <p class="oathKind">胡三省注 · 注家的解释</p>
     <blockquote>此言司州以函谷闗為界，以漢司𨽻所部分之也。</blockquote>${oathCitation(71,321)}
     <p>胡三省说，汉代司隶校尉管辖的地方包括京兆、扶风、冯翊，合称“三辅”。后来魏设司州，三辅另归雍州。所以他提醒读者，这里讲划分，要看汉代司隶的旧范围。</p>
     <p>正文没有画出界线。这几行也不足以把关址钉在图上，更不能据此给关的两边涂上吴、蜀汉的国色。</p>
     <details><summary>对照正文和相连的小注</summary>${oathLines(71,315,321)}
     <p class="oathMetadata">317 行“界”后转入小注。320 行是换叶标记，321 行“也”字后结束这条注。</p></details>
     <details class="passNames"><summary>为什么没有标出函谷关？</summary>
     <p>《后汉书》郡国志在穀城条下说“有函谷關”，在弘农条下又说“故秦函谷關”。一个关名出现在两处记载中。这里并列旧书中的写法，没用它替盟约选定关址。</p>
     <h3>《后汉书》卷二十九 · 郡国志</h3>
     ${oathLines(29,125,126)}${oathLines(29,223,225)}</details>
     <button class="under" data-oath-read="seats">核对长安和洛阳 ${icon('book')}</button>
     <button class="under" data-receipt="divide">看盟约原文 ${icon('book')}</button>
     ${oathCredits}`;
 }else if(what==='guide'){
   title='怎么读这张盟图';
   body=`<p class="oathKind">图是当年分期，墨迹是约定</p>
    <p>两种颜色按《通鉴》转记的吴蜀盟约分列。墨迹大小只为衬出字，不能用来量土地。点“收起盟约”，八个位置仍在，底图也不会换。</p>
    <p>州下有许多郡和城。为使八州各有一个参照，我们从《后汉书》郡国志里各选一处，借《江山时序》的图名标出大概方位。圆心是城名的位置，细线只把题字引到圆心。没有在图上推定州界、州治或会盟地点。</p>
    <p>其中临淄借东汉名录，单用虚圈。其余七个用三国名录。点任一州，能逐项核对取自哪一行。</p>
    <button class="under" data-receipt="divide">查盟约转记 ${icon('book')}</button>`;
 }else if(y===229){reader.receipt('divide');return}
 else{
   const year=treatyTalk[y],r=byKey('K'+y).source.river,run=r.loc.find(t=>t.text.includes(year.quote));
   const angle=what==='shuWord'||what==='wuWord'?year[what]:null;
   const cited=angle?esc(year.quote).replace(angle[0],'<mark>'+esc(angle[0])+'</mark>'):esc(year.quote);
   title=y+' 年 · '+(angle?angle[1]:year.short);
   body=`<p class="oathKind">《资治通鉴》卷七十 · ${esc(r.reign)} · ${y===223?'邓芝劝孙权':'孙权与邓芝问答'}</p>
    ${angle?'<p class="sourceGloss">'+esc(angle[2])+'</p>':''}
    <blockquote lang="zh-Hant">${cited}</blockquote><small>${rangeSource(r,excerptRows(run,year.quote))}</small>
    <p>${y===223?'这是邓芝为两家合力算的一笔账。进可以争天下，退可以同魏三足鼎立。':'“如并魏之后”说的是假设。到 229 年，书里记下了两家怎么分地，没有说邓芝本人改了主意。'}</p>
    ${printedChapter(y)}${oathCredits}`;
 }
 reader.oathDetail(title,`<article class="oathEvidence"><div class="oathStamp">研究候选</div>${body}</article>`);
}
