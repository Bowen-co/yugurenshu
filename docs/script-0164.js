'use strict';
// Three dated readings on the same terrain. Each year changes the ruler as
// well. These keys are not anchors for speech, armies, households or routes.
const citySides={
 luo:[
  ['court','群臣','东西有险可守'],
  ['siege','张良','要防的有四面'],
  ['tribute','娄敬','进贡路程相近']
 ],
 west:[
  ['shield','防守','兵力集中向东'],
  ['peace','平时','粮食往西'],
  ['war','有变','物资往东']
 ],
 time:[
  ['decree','前202年','议定长安'],
  ['palace','前200年','从栎阳迁入']
 ],
 later:[
  ['order','董卓','派兵就能迁走'],
  ['calm','杨彪','人心难安'],
  ['people','再看后文','谁到了长安']
 ],
 east:[['new','建武元年','光武定都洛阳']]
};
const cityLens=new Map();
function cityLeaf(key,y,side,topic,line,from,body,sources,quote,readMore){
 const list=citySides[side];
 if(!list.find(n=>n[0]===key)||cityLens.has(key))throw Error('城图题签 '+key);
 cityLens.set(key,{key,y,side,topic,line,from,body,sources,quote,readMore});
}
cityLeaf('court',202,'luo','定都之争','洛阳的四面','群臣看洛阳',
 '刘邦刚打下天下，要挑一座城做首都。大臣们看好洛阳。东有成皋，西有崤山和渑池，北靠黄河，南临伊水、洛水。在他们眼里，四周的山河都能挡住敌人。',
 ['courtView'],'其固亦足恃也','centreStory');
cityLeaf('siege',202,'luo','定都之争','洛阳的四面','张良看洛阳',
 '张良也承认，洛阳有险可守。他担心的是，山河围起来的地盘小，土地又贫瘠。万一打起仗来，四面都可能有敌人，哪一面敢不守？',
 ['small','faces','courtView'],'田地薄，四面受敵','centreStory');
cityLeaf('tribute',202,'luo','定都之争','洛阳的四面','娄敬讲周朝',
 '娄敬说，周人选洛阳，图的是它居中。诸侯从四面来进贡，走的路差不多远。可汉朝刚打完仗，许多人的伤还没好。他劝刘邦入关定都，先求守得住。',
 ['centre','asZhou','grief','defend'],'諸矦四方納貢職，道里均矣','centreStory');
cityLeaf('shield',202,'west','定都之争','关中的一面','张良看长安',
 '洛阳要防四面，长安呢？张良说，长安所在的关中，三面有险可守。朝廷就能把兵力集中在东面，对付那里的诸侯。',
 ['faces','small','defend'],'阻三面而守，獨以一面東制諸侯','grainFlow');
cityLeaf('peace',202,'west','定都之争','船往哪边走','张良说平时',
 '京城在西，关东的粮得往西送。小注说，船从黄河转入渭水，还得逆流才能把粮运到长安。既然这么费劲，张良为什么还看重这条水路？',
 ['supply','grain','outward'],'天下西給京師','grainFlow');
cityLeaf('war',202,'west','定都之争','船往哪边走','张良说诸侯有变',
 '要是东边的诸侯起兵，运送物资的方向就反过来了。从关中往东，正好顺流。同一条水路，平时要给京城送粮，打仗时又能往前方送东西。',
 ['outward','supply','grain'],'順流而下，足以委輸','grainFlow');
cityLeaf('decree',202,'time','刘邦的决定','长安定了','《通鉴》高帝五年',
 '《通鉴》写刘邦听完当天就「西都长安」。读到这里，像是皇帝当天就搬进去了。再往后读两年，怎么又写了一次迁都长安？',
 ['decide','toChang','reside'],'上即日車駕西都長安','twoMoves');
cityLeaf('palace',200,'time','两年后','这才搬进长安','《通鉴》高帝七年',
 '两年前，刘邦就定下长安，怎么现在才搬进来？小注解释，长安还没建好时，他仍住在栎阳。等到未央宫建成，才从栎阳迁入长安。',
 ['toChang','reside','decide'],'上自櫟陽徙都長安','twoMoves');
cityLeaf('new',1-25,'east','两汉之间','洛阳成了京城','《后汉书》建武元年',
 '西汉开国时，刘邦选了长安。东汉开国这一年，光武帝刘秀进了洛阳，定都在这里。十四年后，朝廷查田，洛阳所在的河南却被一名官吏写成了「不可问」。',
 ['capital','office','luo','decide','order','mansions','whom','boy','invoke'],'遂定都焉','');
cityLeaf('order',1-190,'later','再议迁都','把京城迁回西边','董卓主张西迁',
 '董卓要把京城从洛阳迁回长安。他说关中土地肥沃，刘邦当年也在那里建都。百姓要是不肯走呢？董卓说，自己有军队，可以赶着他们走。',
 ['force','invoke','plenty','uproot','forced','decide'],'我以大兵驅之','changePlace');
cityLeaf('calm',1-190,'later','再议迁都','离开洛阳的人','杨彪答董卓',
 '杨彪担心，忽然丢下宗庙和皇陵，百姓会惊慌，天下会大乱。董卓说有兵可赶，杨彪却说，惊动天下人容易，想让他们重新安定就难了。',
 ['settle','uproot','force'],'天下動之至易，安之甚難','changePlace');
cityLeaf('people',1-190,'later','西迁以后','谁到了长安','《后汉书》献帝纪',
 '史书写「迁都长安」。洛阳百姓都搬进长安了吗？接着读，百姓被赶着向西入关，董卓自己留下驻军。到了三月，书上明说进了长安的是皇帝的车驾。',
 ['forced','imperial','cost','ashes'],'董卓驅徙京師百姓悉西入關，自留屯畢圭苑','crowdWest');
const acreageOrder=['ying','hong','henan','nan'];
const acreageNames=['all',...acreageOrder];
const fieldEntries={
 all:{
  name:'一张查田文书',modern:'一张「捡来」的文书',
  first:'光武帝下令「度田」，也就是丈量田地。陈留郡的官吏来禀报，文书上却写着别处的地名。皇帝追问，官吏说是在街上捡的。两处「可问」，两处「不可问」，问什么呢？',
  focus:'潁川、𢎞農可問，河南、南陽不可問',from:'陈留吏牍',refs:['mansions','order','exam','errand','street'],
  last:'去年的文书把河南和南阳并排写在「不可问」一边。到了今年九月，河南的长官张伋和十多位郡守因查田不实下狱，死在狱中。那南阳呢？',
  endrefs:['prison','after','mansions','whom']},
 why:{
  name:'皇子的解释',modern:'「问」的是各郡有多少田',
  first:'十二岁的皇子在帷幕后听着。他猜，官吏想打听别郡有多少田，和陈留比。可河南有近臣，南阳有皇亲，有人的田宅超出规定，哪能拿来作准？官吏后来认了。',
  focus:'田宅踰制，不可為凖',from:'皇子答光武帝',refs:['whom','boy','compare','ack','mansions','ming','rank']},
 henan:{
  name:'河南',modern:'都城在这里',
  first:'这里的「河南」指京城洛阳所在的辖区。皇子说，这里近臣多，也就是在皇帝身边办事的大臣多。有些人家占的田宅超了规定，别处怎么能照着算？',
  focus:'河南帝城，多近臣',from:'皇子解释',refs:['whom','capital','office','luo','boy','ack'],
  last:'「河南尹」是官职，张伋是人名。去年说「不可问」，是官吏不拿河南的田数作准。朝廷照样能查办这里的长官。书里没说是那份文书牵出了他。',
  endrefs:['prison','after','whom','boy','compare','ack','inspect']},
 nan:{
  name:'南阳',modern:'刘秀的籍贯在这里',
  first:'光武帝刘秀是南阳郡蔡阳人。皇子说，皇帝的亲戚在这里多，田宅也有超出规定的。河南有近臣，南阳有皇亲，两地都不宜拿来作准。',
  focus:'南陽帝鄉，多近親',from:'皇子解释',refs:['whom','land','cai','boy','ack'],
  last:'去年南阳和河南都被写成「不可问」。今年这条只点了河南尹张伋的名。南阳的长官在不在另外十多位郡守中？这条记载没说。',
  endrefs:['prison','after','whom']},
 ying:{
  name:'颍川',modern:'可以打听，数目准吗',
  first:'皇子猜，陈留官吏想打听别郡的田数，拿来和自己郡里比。颍川是可以打听的一处。文书没写颍川有多少地，单凭「可问」也看不出报得准不准。',
  focus:'當欲以墾田相方耳',from:'皇子推想',refs:['boy','compare','mansions','ack','east'],
  last:'去年写着「可问」。今年只点出河南尹和十多位郡守，没列齐姓名。单凭这一条，不能说颍川受了罚，也不能说它平安过关。',
  endrefs:['after','prison','mansions']},
 hong:{
  name:'弘农',modern:'打听田数，好作比较',
  first:'《通鉴》的小注说，打听别郡有多少耕地，是为了和自己郡里比。为什么陈留要选弘农和颍川？原文只解释了另外两处为何不宜作准，没有替这两处的数字作保。',
  focus:'求問其墾田之數以相比也',from:'《通鉴》小注',refs:['compare','mansions','whom','ack','west'],
  last:'去年弘农可以打听。今年的记载只能确认河南尹张伋等人因查田不实获罪。书里没列齐郡守，无法从中查到弘农的结果。',
  endrefs:['prison','after','mansions']}
};
// Relative directions, never additional sites. An editor's summary is shown
// in the margin. The quoted line must exist as a continuous run.
const atlasIntro={
 ...Object.fromEntries(fords),
 ...Object.fromEntries(Array.from(homesteads,([y,x])=>[y,[x.key,x.label,x.heading]])),
 202:['court','洛阳与长安','定都之争'],200:['palace','迁入长安','刘邦迁入长安'],
 '-24':['new','光武定都','洛阳成了京城'],'-38':['all','光武度田','光武度田'],
 '-39':['all','再看四郡','度田次年'],'-189':['order','谁去长安','董卓迁都']
};
const atSurvey=y=>y===-38||y===-39;
function studyCard(y,key){
 if(isFord(y))return fordAt(y,key);
 if(isHearth(y))return cutAt(y,key);
 if(y===-38&&key==='why'){
   const item=fieldEntries.why;
   return {key,y,side:'slip',topic:'光武度田',line:item.name,body:item.first,from:item.from,sources:item.refs,quote:item.focus};
 }
 if(atSurvey(y)&&acreageNames.includes(key)){
   const field=fieldEntries[key],after=y===-39;
   const chosen=key!=='all';
   const sources=after?field.endrefs:field.refs;
   const heading=chosen?field.name+(after?' · '+(key==='henan'?'点了名':'没有列明'):PARISHES[key].avoid?' · 不可问':' · 可问'):after?'「不可问」的次年':'一张查田文书';
   const quote=!after?field.focus:key==='henan'?'河南尹張伋':'河南尹張伋及諸郡守十餘人';
   const cite=after?['after',...sources.filter(s=>s!=='after')]:sources;
   return {key,y,side:'slip',topic:after?'度田次年':'光武度田',line:heading,
      body:after?field.last:field.first,from:after?'《通鉴》秋九月':field.from,
      sources:cite,quote};
 }
 const c=cityLens.get(key);
 if(c&&c.y===y)return c;
}
const studyRoute=(y,k)=>'#'+addressYear(y)+(isFord(y)?'/ford/':isHearth(y)?'/roots/':atSurvey(y)?'/slip/':'/city/')+k;
function viewOfStudy(y,key){
 if(!studyCard(y,key))return;
 return {...blank(y),studyMap:key,ready:true,open:true};
}
function studyAddress(raw){
 const m=raw.split('/'),y=fromDateCode(m[0].slice(1));
 if(y==null)return {...blank(HOME),ready:true};
 if(studyRoute(y,m[2])===raw&&studyCard(y,m[2]))return viewOfStudy(y,m[2]);
 return {...blank(y),ready:true};
}
function isStudyView(s){
 return !!(s?.studyMap&&s.open&&!s.k&&!s.n&&!s.roll&&!s.match&&!s.pin&&!s.strand&&!s.bank&&!s.county&&!s.span&&!s.heard&&!s.facing&&!s.treaty&&studyCard(s.y,s.studyMap));
}
function atlasTarget(y,key,label,cls='',attrs=''){
 if(!studyCard(y,key))throw Error('图解入口缺记载 '+y+'/'+key);
 return `<button type="button" class="${cls}" data-folio-at="${y}" data-map-page="${key}" ${attrs}>${label}</button>`;
}
const seasonalCards=[...cityLens.values(),studyCard(-38,'why'),...[-38,-39].flatMap(y=>acreageNames.map(k=>studyCard(y,k)))];
const atlasRoles={
 courtView:'群臣举出洛阳四周的山河',small:'张良也承认地势有险',faces:'张良谈关中如何防守',
 defend:'娄敬劝刘邦入关',centre:'娄敬回顾周人选洛邑',asZhou:'娄敬先说汉、周有别',grief:'娄敬说天下刚刚打完仗',
 supply:'张良设想太平时的供给',grain:'注文解释运粮方向',outward:'张良设想东边有变',
 decide:'高帝五年，议定西都',toChang:'高帝七年，迁入长安',reside:'小注解释先后两次所记',
 invoke:'董卓提起汉高祖与光武帝',plenty:'董卓说关中富饶',force:'董卓谈如何迁民',settle:'杨彪回答董卓',uproot:'杨彪担心的事',
 forced:'京城百姓西行，董卓留屯',imperial:'皇帝的车驾到了长安',cost:'《通鉴》另记路上的遭遇',ashes:'洛阳城中所记',
 capital:'建武元年，光武帝定都',land:'光武帝的籍贯',luo:'河南尹下的雒阳',cai:'南阳郡下的蔡阳',office:'光武定都与河南尹之名',
 order:'朝廷要核实什么',exam:'为何重新查田',atField:'实地丈量时的情形',errand:'各郡派人向皇帝奏事',mansions:'皇帝看到的文书',street:'官吏起初的说辞',
 boy:'十二岁的东海公推想',compare:'小注解释“相方”',whom:'皇帝追问，皇子作答',ack:'官吏之后承认',inspect:'《通鉴》接着记查核',ming:'明帝的身份',rank:'东海公的封号',
 prison:'《光武帝纪》秋九月',after:'《通鉴》建武十六年秋九月',regret:'后来与马援谈及此事，年月未详',
 west:'弘农的方向',east:'颍川的方向',south:'南阳的方向',gate:'弘农郡所列',yang:'颍川郡所列',wan:'南阳郡所列',convention:'郡国志的次序'
};
for(const a of seasonalCards){
 if(!a.body||!ATTIC.clips[a.sources[0]].q.includes(a.quote)||a.sources.some(k=>!atlasRoles[k]||!ATTIC.clips[k])||
   a.readMore&&!Object.hasOwn(chapters,a.readMore))throw Error('核对图文 '+a.key);
}
const atlasScope=[
 '前202年和前200年用西汉长安、洛阳图名。公元25年和190年用东汉两处图名。两期沿用相同的城市概位。图中只标两座城。栎阳、毕圭苑等地点没有补坐标。城楼是图标，不能据它还原建筑样式。',
 '以《通鉴》的方向词画城外的圆图。群臣言东、西，背河而面伊洛，旁注另释南北。张良说“四面受敌”是对形势的判断。献贡与受攻的图形只示方向，不代表一次行军、进贡路线或战役。粮船小图取平时和有变时的两种设想。水纹始终向东，船向西或向东，只示运输方向，不画古航道。',
 '查田图以雒阳（洛阳）为起点，用《后汉书》郡国志所列方向摆放郡名。弘农在西南，颍川在东南，南阳在南。图上远近不按里数。这里的河南是古地名，不是今天的河南省。字签不标郡界、治所或丈量地点。郡国志所记时代不同，未取它的人口、田亩数字代替建武年间的数据。',
 '山川底纹取今地势，河流取现代水系，不能据此判断古河道。拿掉图解回到全图，才能看本年对应的分期政域。这里没有按当年的疆界着色，也没有给谈话定址。'
];

// The editor's date at the top of a sheet is not the date of every quotation.
function atlasDate(id){
 const bk=ATTIC.clips[id].id;
 if(id==='regret')return '后来 · 谈话年月未详';
 if(id==='land')return '籍贯 · 未系年';
 if(id==='capital')return '公元25年';
 if(id==='toChang'||id==='reside')return '前200年';
 if(id==='prison'||id==='after')return '公元40年';
 if(id==='ming'||id==='rank')return '皇子身份';
 if(['H29','H30','H32'].includes(bk))return '郡国志';
 if(bk==='T11')return '前202年';
 if(['T59','H9'].includes(bk))return '公元190年';
 if(bk==='T43'||id==='order')return '公元39年';
 throw Error('缺图解参照年 '+id);
}
function atlasExtract(id,run){
 const c=ATTIC.clips[id],b=ATTIC.books[c.id],m=b.meta,heading=atlasRoles[id];
 const loc=b.rows[c.a][0],end=b.rows[c.b][0],title=loc+(loc===end?'':' 至 '+end);
 const excerpt=esc(c.q),chapter='https://github.com/kanripo/'+m.file.split('_')[0]+'/blob/'+m.commit+'/'+m.file;
 const outsideRows=(v,w)=>outside(chapter+'#L'+v+(w===v?'':'-L'+w),'第 '+v+(v===w?'':'–'+w)+' 行');
 function drawRow(i){
   const [leaf,part]=b.rows[i];
   if(part.startsWith('<pb:'))return `<p class="atlasFolio">换叶　${esc(leaf)}</p>`;
   const text=Array.from(part);
   let j=0,html='';
   for(const [n,from,to]of c.marks){
     if(n!==i)continue;
     html+=esc(text.slice(j,from).join(''))+'<mark>'+esc(text.slice(from,to).join(''))+'</mark>';j=to;
   }
   return `<p><small>${i}</small><span lang="zh-Hant">${html+esc(text.slice(j).join(''))}</span></p>`;
 }
 let raw='';
 for(let i=c.a;i<=c.b;i++)raw+=drawRow(i);
 const years=(c.year||[]).map(i=>b.rows[i]&&outsideRows(i,i)+'　'+esc(b.rows[i][1])).filter(Boolean);
 return `<section class="atlasExtract" data-rub="${id}"><small><b>${atlasDate(id)}</b>　${b.name} · ${c.kind==='注'?'小注':'正文'}</small>
   <h3>${heading}</h3>
   <blockquote lang="zh-Hant">${run?excerpt.replace(esc(run),'<mark>'+esc(run)+'</mark>'):excerpt}</blockquote>
   <p>${esc(c.reason)}</p><p class="atlasRef">${title}　${outsideRows(c.a,c.b)}</p>
   <details><summary>核对转录原行${years.length?'与年目':''}</summary>
   <div class="rubRows">${raw}</div>
   ${years.length?'<h4>年目与编年参照</h4>'+years.map(v=>'<p class="atlasYear">'+v+'</p>').join(''):''}
   <p class="rawFile">文渊阁四库本数字转录　${m.file}<br>版本　${m.commit}<br>SHA-256　${m.hash}</p></details>
 </section>`;
}
function atlasAttribution(){return `<p class="rawFile">所据为漢籍リポジトリ公开转录。节选、标点及白话为编者所加，沿用 ${outside('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0')}。括号内为原行小字。行号链接联网核查，留在本页可离线核对。</p>`}
// One exchange with no separate date. Keep the two parts of Ma Yuan’s
// answer together. Each original fragment must be contiguous in this clip.
const laterExchange=[
 ['光武帝','吾甚恨前殺守相多也。','我很后悔，先前杀的郡守、国相太多了。'],
 ['马援','死得其罪，何多之有？','他们罪当死，怎么能说杀多了呢？'],
 ['马援','但死者旣往，不可復生也。','只是，死去的人再也活不过来了。']
];
function theExchange(){
 const q=ATTIC.clips.regret.q;
 const [[first,line,plain],[second,reply,answer],[,end,tone]]=laterExchange;
 if(!q.includes('「'+line+'」')||!q.includes('「'+reply+end+'」'))throw Error('马援答语');
 const say=(a,b)=>`<dt lang="zh-Hant">${esc(a)}</dt><dd>${esc(b)}</dd>`;
 return `<div class="atlasVoices">
  <section><h3>${first}</h3><dl>${say(line,plain)}</dl></section>
  <section><h3>${second}</h3><dl>${say(reply,answer)}${say(end,tone)}</dl></section>
 </div>`;
}
function atlasCite(action,selected){
 const s=current();if(!s.studyMap)return;
 const c=studyCard(s.y,s.studyMap),field=atSurvey(s.y);
 if(isFord(s.y))return fordReceipt(c,action,selected);
 if(isHearth(s.y))return homeReceipt(c,action,selected);
 const geo=action==='land',links=action==='case',kins=action==='talk',special=action==='next';
 let heading=geo?'读图依据':links?'查田是怎样查的':kins?'皇子说中了吗':special?'光武帝和马援怎么算这笔账':c.line;
 const source=selectAtlasSources(c,action);
 const detail=geo?(field?[atlasScope[2],atlasScope[3]]:[...atlasScope.slice(0,2),atlasScope[3]]):
   links?['光武帝怀疑，耕地、户口和年龄报得不实。可重新丈量也会出问题。有人拿量田作幌子，把房屋村落也算进去。还有人放过豪强，苛待穷人。','史书没把这些做法逐一分给四个郡。不能看见「不可问」，就认定当地一定这么做。']:
   kins?['光武帝追问这份文书的来历，官吏起初说是在街上捡的。帷幕后十二岁的皇子猜，官吏想打听别郡的田数，拿来和陈留比。','再问为什么避开河南、南阳，皇子提到近臣和近亲的田宅超出了规定。官吏后来承认了。书里没有列出四地的田数。']:
   special?['记完查田获罪的事，《通鉴》又写了后来的一次谈话。郡守和国相都是地方长官。']:
   [c.body];
 const choice=selected&&source.includes(selected)?[selected,...source.filter(s=>s!==selected)]:source;
 const ref=geo?(field?'《后汉书》郡国志的方向与所列县名':'《江山时序》城市概位 · JS-S'):'另一处记载';
 const locations=geo&&!field?
  `<div class="atlasTownProof">${['长安','洛阳'].map((n,i)=>{
     const q=VISTA.places[s.y>0?'xihan':'donghan'][n],row=(s.y>0?[247,248]:[383,382])[i];
     return `<p><b>${n}</b>　东经 ${q[0]}°　北纬 ${q[1]}°<br>${s.y>0?'西汉':'东汉'}图名 · ${outside('https://github.com/DeanChensj/jiangshan-map/blob/f341db2a821b16b02c28665a3b1b9c9bda09c9ce/js/map_data.js#L'+row,'第 '+row+' 行')}</p>`;
   }).join('')}<small>© 2026 DeanChensj。沿用《关河》的位置与裁片，地名概位按 GPL-3.0 使用，无担保。地形取 NOAA ETOPO 2022，现代河流取 Natural Earth。</small></div>`:'';
 const body=`<article class="atlasProof"><p class="atlasNote">研究候选　${special?'后来 · 谈话年月和地点未详':displayYear(s.y)+' · '+(geo?'局部示意':c.topic)}</p>
  ${detail.map(p=>'<p>'+esc(p)+'</p>').join('')}
  ${special?theExchange()+'<p>光武帝说的是人数，马援答的是罪过。话到最后，马援又说到谁也挽回不了的事。这里没点名张伋，不能据此断定他在狱中具体是怎么死的。</p>':''}
  ${geo?'<h3>'+ref+'</h3>'+locations:''}
  ${choice.map(id=>atlasExtract(id,c.sources[0]===id&&!geo?c.quote:'')).join('')}
  ${atlasAttribution()}</article>`;
 reader.studyProof(heading,body);
}
function selectAtlasSources(c,action){
 if(action==='land')return atSurvey(c.y)?['office','luo','west','east','south','cai','convention','gate','yang','wan']:['courtView','small','centre','faces','supply','grain','outward'];
 if(action==='case')return ['order','exam','atField','inspect'];
 if(action==='talk')return ['mansions','street','boy','compare','whom','ack','ming','rank'];
 if(action==='next')return ['regret','prison'];
 return c.sources;
}

// One court move, different verbs. Only the two named cities have marks.
// Extract each short phrase from the same licensed line shown below it.
const movementProof={
 cart:['车驾进了长安','车驾指皇帝的车马，这里代指皇帝。《献帝纪》到三月才写「入长安」。同一篇里，前面已经写过「迁都长安」。','imperial','車駕入長安',['forced']],
 fire:['洛阳留下什么','记载说董卓焚烧了洛阳的宫庙和民居。它没说洛阳城里的人从此都住到了长安。','ashes','董卓焚洛陽宫廟及人家',['forced']],
 residents:['百姓往哪儿去','《献帝纪》写的是「西入关」。另一处《通鉴》记下途中发生的踩踏、饥饿和抢掠。两段都没有逐一交代这些人最后住在哪里。','forced','驅徙京師百姓悉西入關',['cost','imperial']],
 camp:['董卓自己呢','写完京城百姓西行，紧接着就有一个「自」字。董卓自己留下来，在毕圭苑驻兵。这一页只定位两座城，毕圭苑未另定位置。','forced','自留屯畢圭苑',['imperial']]
};
for(const [label,body,id,seg,extra]of Object.values(movementProof)){
 if(!ATTIC.clips[id]?.q.includes(seg)||!atlasRoles[id]||extra.some(k=>!atlasRoles[k]))throw Error('西迁原句 '+id);
}
function movementReceipt(name){
 const item=movementProof[name];
 if(!Object.hasOwn(movementProof,name)||current().y!==-189||current().studyMap!=='people')return;
 const [title,plain,id,quote,extra]=item;
 const content=`<article class="atlasProof"><p class="atlasNote">研究候选　公元190年 · 西迁</p>
  <p>${esc(plain)}</p>${atlasExtract(id,quote)}${extra.map(k=>atlasExtract(k)).join('')}${atlasAttribution()}</article>`;
 reader.studyProof(title,content);
}
