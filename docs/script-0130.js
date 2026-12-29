'use strict';
// 一行只配一处旧选段。题目、署名与原句沿用候选登记。
// 左右两行都是编者摘意，不能用于引用，更不能回写到地理或史料记录。
const rollDigests=new Map();
function marginPair(key,a,b){
 const l=byKey(key);
 if(!l||l.year==null||rollDigests.has(key)||!a||!b)throw Error('请核对摘意 '+key);
 rollDigests.set(key,[a,b]);
}
marginPair('C722','趁早管，等他坐大就难了。','再等等，坏事做多了自会垮。');
marginPair('C720','各送一位公子去做人质。','心里不守信，扣人有什么用？');
marginPair('C684_before','小恩没分到人人，谁肯跟随？','大小案子都要照实情办。');
marginPair('C684','鲁君要击鼓，曹刿拦住了他。','齐军三鼓后气竭，我军正有劲。');
marginPair('C656','这么多兵，哪座城打不下？','凭德能服人。比兵，楚有险可守。');
marginPair('C655','虢国一亡，虞国就没了屏障。','晋跟我们同宗，怎么会害我？');
marginPair('C638','对方没列好阵，我不会击鼓。','敌强我弱，就该趁他们没列好打。');
marginPair('C632','楚军都累了，为何要我们退？','理亏才叫「老」，跟时日无关。');
marginPair('C630','秦隔着晋，灭郑只会让晋更强。','秦转与郑结盟，留人守郑。');
marginPair('C630_jin','秦军撤了，子犯请攻打他们。','秦伯有恩于我，不能打。');
marginPair('C628','我管着北门钥匙，派兵悄悄来。','咱们走累了，郑人怕也早有防备。');
marginPair('C597','打败敌人，就该让子孙记住。','没能止暴安民，有什么可夸？');
marginPair('C546','打仗伤人耗钱，小国尤其遭殃。','小国害怕大国动武，上下才同心。');
marginPair('C546_qi','晋不肯而楚肯，晋就当不成盟主。','齐若不肯，怕是自己人也要离心。');
marginPair('C542','拆掉他们议论政事的地方吧。','听了才知道该改什么，怎能拆？');
marginPair('C536','人人拿着条文，连小利也要争。','顾不上后世，先救眼前之困。');
marginPair('C522A','「和」与「同」有什么两样？','国君说行，臣下得指出哪里不行。');
marginPair('C522B','有德才能用宽，再不然就得严。','宽过了用严，严过了用宽。');
marginPair('C513','卿大夫各守法度，百姓才敬重。','有鼎上的字作准，还尊重大夫吗？');
marginPair('C500','孔丘只知礼，没胆量护住鲁君。','当着两君动武，齐还怎么服众？');
marginPair('C482','论周王室的长幼，吴在前。','论姬姓诸侯，晋才是头一个。');
marginPair('C481','鲁弱齐强这么久，拿什么打？','若算上不服陈恒的齐人呢？');
marginPair('A403','韩、赵、魏从此有了诸侯身份。','天子准了，怎还怪三家越礼？');
marginPair('A386','能代表齐国与诸侯往来。','前391年，留一城收入供他祭祖。');
marginPair('A376','韩、赵、魏受命为诸侯。','《通鉴》到这里才记晋君失位。');
marginPair('A353','邯郸先降魏，魏军后败于桂陵。','这才读到魏赵结盟、归还邯郸。');
marginPair('A350','几处乡邑合在一起设县。','男丁至少两人，不分家就加倍纳赋。');
marginPair('A341','胜未必得利，败却祸及全国。','魏军战败，太子被俘。');
marginPair('Z01-C02','先生怎样才能让我的国家得利？','上下都争自己的利，国家就危险了。');
marginPair('Z01-C03','孟子说，不爱杀人的人能统一天下。','谁肯跟他？天下人都会。');
marginPair('A316','先看中原诸侯和周王室。','先算能得多少土地和财用。');
marginPair('A314','燕王把官印交给子之，自己称臣。','内争中齐军入燕，燕王身亡。');
marginPair('Z01-C04','赢得这么快，不取燕恐遭天谴。','燕人不愿意，就别取。');
marginPair('A307','换掉祖传衣冠，就背离教化。','各地穿法不同，得看是否方便。');
marginPair('A284','齐王出走，燕军连祭器都带走了。','好几年后，莒和即墨仍未归燕。');
marginPair('A279','田单曾救族人，推他来守城。','城邑陆续归齐，又去莒迎齐王。');
marginPair('A278','秦在郢地设了南郡。','楚王退往东北的陈城。');
marginPair('A260','上党落到了秦军手里。','当地人却往赵国逃去。');
marginPair('A230','韩国献地，秦派人接收。','秦廷在原韩地置郡，取名颍川。');
marginPair('A228','秦军俘获赵王迁。','公子嘉自立为代王，又联络燕国。');
marginPair('A225','魏王没重用信陵君，才亡了国。','秦一统的大势，一人改得了吗？');
marginPair('A223','秦王政二十三年已记获荆王。','获负刍、置郡记在二十四年。');
marginPair('A222','离开旧都，在辽东仍是燕王。','赵王被俘后，公子嘉另立为代王。');
marginPair('A221','地方远，封皇子去管。','诸侯会相攻，还是设郡县好。');
marginPair('Q213','史官所藏，除秦国史书外请烧掉。','先藏起来，等他们回头来要。');
marginPair('Q209','误了期限，按法当斩。','就算免死，戍守也得十死六七。');
marginPair('H206','争着去分库里的财物。','先收秦丞相府的地图和簿册。');
marginPair('H206_law','杀人偿命，伤人和偷盗都要治罪。','其余的秦法，一概废除。');
marginPair('H202','东西有险，背靠黄河，足以自保。','地小田薄，四面都可能受敌。');
marginPair('H187','高帝有约，吕氏不能封王。','当庭争辩你强，保住刘家我强。');
marginPair('H167','人死难复生，断肢也接不回。','割鼻改打三百，斩左足改五百。');
marginPair('H154','削地，早反祸小。不削，晚反祸大。','朝廷侵削，一天比一天厉害。');
marginPair('H127','一人接位，其余子弟寸土不得。','诸王分地给子弟，王国就小了。');
marginPair('H081','朝廷先节用，别跟百姓争利。','守边得花钱，这笔收入不能断。');
marginPair('H033','请撤掉守兵，让百姓歇一歇。','万一有变，工事来不及重修。');
marginPair('X009','说是三十取一，实要交出一半。','王田、私属都不许买卖。');
marginPair('X012','规矩总在变，官吏钻了空子。','有王田的人，又准卖了。');
marginPair('E025','先定名号，才好说出兵讨谁。','跟来的人散了，再聚就难。');
marginPair('E039','颍川弘农可问，河南南阳别问。','郡里大概要把田数比一比。');
marginPair('E041','小时候只觉得他老实温和。','治天下，我也想用一个「柔」字。');
marginPair('E073','想有收获，就得进去冒险。','这么大的事，得和郭恂商量。');
marginPair('E102','不敢盼酒泉，只求活着进玉门。','怕哥哥力不从心，损及几代功业。');
marginPair('E110','天这么晚了，没人知道。','天地知道，你我也知道。');
marginPair('E169','天下这么大，何必留在这儿？','若一死能止祸，怎能再拖累你？');
marginPair('E190','迁去长安，才顺应上天和人心。','天下易乱，要再安定就难了。');
marginPair('E192','奉天子，向不肯臣服的人发令。','还得让人耕种，积下军粮。');
marginPair('E208_camp','想投奔老相识吴巨。','不如派人联络江东，合力办事。');
marginPair('E208','曹操打朝廷旗号，抗拒他难占理。','我降了或有官做。将军能去哪儿？');
marginPair('W220','打算改一年的起算日子。','汤、武靠征战得天下，这才改。');

marginPair('Q208','忙着补过，哪里还敢反。','秦人更怕了，也有了反心。');
marginPair('H156','改用重笞，许多人死去。','原打五百改三百，三百改二百。');
marginPair('H144','削平竹节，打完一罪才能换手。','此后受笞的人得以保全。');
marginPair('E076','下过诏，官吏仍然判得重。','章帝采纳，办事力求宽厚。');
marginPair('E213','有些死罪可以改用肉刑。','军务未完，多数反对，罢议。');

// 同一底本依位置读，跨段只按本书编排。绝不从年次推断同时或先后。
// A separate immutable index lets the ruler ignore the virtual scroll entirely.
for(const c of THREE)marginPair(c.key,...c.margin);
const rollsByYear=new Map(),rollByScope=new Map(),rollLocations=new Map();
// Two separately attested sheets. An index by reign is not a place
// mention. They cannot contribute quotes or geography to the old corpus.
const rollAdditions=new Map();
function attachSheet(key,year,hearing,polity,book,question,tick,labels,lines){
 if(byKey(key)||rollAdditions.has(key)||annual.some(v=>v.year===year))throw Error('年页重合 '+key);
 const row={key,year,hearing,polity,titleOfBook:book,question,tick,
     names:[],allNames:[polity],book:{raw:true},source:{},sides:labels.map(label=>({label}))};
 rollAdditions.set(key,row);
 rollDigests.set(key,lines);
}
attachSheet('D178',178,'decree','汉','《通鉴》','皇帝也会听不见','除罪',
 ['文帝','诏令'],['群臣不敢说尽，君主听不到过失。','废除诽谤、妖言之罪。']);
attachSheet('D040',-39,'autumn','东汉','《后汉书》','查田的第二年','度田次年',
 ['河南尹','郡守'],['张伋因查田不实而下狱死。','另有十余人，本条没说是谁。']);
let jointScroll=null;
const rollAncillary=new Map();
const rollLeaf=key=>rollAncillary.get(key)||rollAdditions.get(key)||byKey(key);
const scrollOrder=annual.concat(Array.from(rollAdditions.values())).sort((a,b)=>{
 if(a.year!==b.year)return b.year-a.year;
 if(a.doc!==b.doc)return 0;
 const early=l=>Math.min(...l.sides.map(v=>v.block*100000+v.start));
 return early(a)-early(b);
});
for(const l of scrollOrder){
 if(l.hearing){rollLocations.set(l,[]);continue}
 if(!rollDigests.has(l.key)||!l.sides.every(v=>inPassage(l,v)))throw Error('选段定位不齐 '+l.key);
 if(!rollsByYear.has(l.year))rollsByYear.set(l.year,[]);
 rollsByYear.get(l.year).push(l);
 const marks=l.names.map(n=>shoreRecord(l,n));
 rollLocations.set(l,marks.filter(t=>!t.absent&&inPassage(l,t.record)).map(t=>t.n));
}
function unrollIndex(s){
 if(s.folk&&Folk.scope(s))return Folk.family;
 if(s.roll&&s.issue)return studyLeaves;
 if(!s.strand)return jointScroll&&s.roll&&!s.su&&!s.pin?jointScroll:scrollOrder;
 const id=s.strand+'/'+(s.partner||'');
 if(!rollByScope.has(id)){
   const members=new Set(strandList(s).map(t=>t.l));
   rollByScope.set(id,scrollOrder.filter(l=>members.has(l)||l.hearing&&!s.partner&&l.polity===s.strand));
 }
 return rollByScope.get(id);
}
function leafInRoll(s){
 if(!s.roll||!s.rollKey)return null;
 const l=rollLeaf(s.rollKey);
 return l?.year===s.y&&unrollIndex(s).includes(l)?l:null;
}
function unrollAt(s,y=s.y,n=s.strand||'',m=s.partner||'',key=''){
 const issue=!!(s.issue&&!n&&!m&&!s.pin&&(!key||weights.has(key)));
 const p={...stillWater(s,y),roll:true,strand:n,partner:m,issue,folk:!!(s.folk&&!n&&!m&&!issue&&!s.pin)};
 if(!n&&!issue&&s.fromBank)p.fromBank=s.fromBank;
 const set=unrollIndex(p).filter(l=>l.year===y);
 p.rollKey=(set.find(l=>l.key===(key||s.rollKey||s.k))||(!issue&&!p.folk&&oneTurn(p,y)?.leaf)||set[0])?.key||'';
 return s.jd?JD.turn(s,p):p;
}
// Index zero is a real gap when the exact year is absent. Each side then
// carries its own distance in years. Never snap this date to a nearby text.
function rollWindowAt(s){
 if(s.su&&s.roll)return kjWindow(s);
 const a=unrollIndex(s),l=leafInRoll(s);
 let i=l?a.indexOf(l):a.findIndex(q=>q.year<s.y);
 if(i<0)i=a.length;
 const pick=d=>!d?l:a[i+d-(!l&&d>0?1:0)]||null;
 return {i,pick,total:a.length,current:l};
}
function rollCode(s){
 if(s.jd)return JD.address(s);
 if(s.folk&&Folk.scope(s))return Folk.address(s);
 if(gSheet(s))return gAddress(s);
 if(heSheet(s))return heAddress(s);
 if(duSheet(s))return duAddress(s);
 if(s.su&&s.roll)return '#'+addressYear(s.y)+'/dongpo/'+s.su+(s.suAt?'/'+s.suAt:'');
 return '#'+addressYear(s.y)+'/roll/'+(s.issue?'penalty':s.strand?readingNames(s).map(keyOf).join('+'):'_')+'/'+(s.rollKey||'-');
}
function parseRoll(h){
 if(h.includes('/jing/'))return JD.parse(h);
 if(h.includes('/renjian/'))return Folk.parse(h);
 if(h.includes("/grain/"))return gParse(h);
 if(h.includes("/he/"))return heParse(h);
 if(h.includes('/dufu/'))return duParse(h);
 const end=h.match(/^#ad1101\/dongpo\/answer\/(huang|hui|dan|hang)$/);
 if(end)return {...kjScene('answer'),suAt:end[1]};
 const su=h.match(/^#ad(\d{4})\/dongpo\/([a-z]+)$/);
 if(su&&!duLookup.has(su[2])&&kjBy(su[2])?.d===+su[1])return kjScene(su[2]);
 const p=h.match(/^#((?:ad)?[1-9]\d{0,3})\/roll\/([a-z]+|_)(?:\+([a-z]+))?\/([a-zA-Z0-9_-]+)$/);
 if(!p)return null;
 const y=fromDateCode(p[1]);
 if(y==null)return null;
 if(p[2]==='penalty'){
   const s=unrollAt({...blank(y),issue:true},y,'','',p[4]==='-'?'':p[4]);
   return !p[3]&&s.issue&&rollCode(s)===h?s:blank(y);
 }
 const n=p[2]==='_'?'':Object.hasOwn(NAMES,p[2])?NAMES[p[2]]:null;
 const m=p[3]&&Object.hasOwn(NAMES,p[3])?NAMES[p[3]]:'';
 if(n==null||n&&!hasCase(n)||p[3]&&(!n||!m||!sharedEntry(n,m)))return blank(y);
 const s=unrollAt(blank(y),y,n,m,p[4]);
 if(p[4]==='-'&&(rollAdditions.has(s.rollKey)||rollAncillary.has(s.rollKey)))return s;
 return rollCode(s)===h?s:blank(y);
}
function rollFocusNames(l){
 return rollLocations.get(l)||[];
}
function rollMate(s,n){
 return !!s.roll&&s.strand&&!s.partner&&isPresent(s.strand,s.y)&&isPresent(n,s.y)&&sharedEntry(s.strand,n);
}
// From a map filter, explicitly name the record that justified it. A volume
// heading is never promoted to a mention in the body, even on a quiet map.
function rollLegends(l,s){
 if(l.hearing)return {names:'',note:'据年条归入'+l.polity,records:[]};
 const row=s.strand?fromEntry(s,l):null;
 const list=row?(row.second?[row,row.second]:[row]):l.names.map(n=>shoreRecord(l,n));
 const indirect=[],missing=[],places=[];
 for(const t of list){
   const tag=penned(t.n,l.year);
   if(t.record.inTitle)indirect.push('据'+t.kind+'归入'+tag);
   else if(t.aside)indirect.push('旁及'+tag);
   else places.push(tag);
   if(t.absent)missing.push(tag);
 }
 const subtitle=l.source.contextId?'问答实年未定':l.key==='A222'?'回叙，年标被俘':l.key==='A403'?'年标授命，另有后评':l.key==='A225'?'年标城破，另有后评':dateLimits[l.key]||'';
 const note=[subtitle,...indirect,missing.length?missing.join('、')+'未单绘':''].filter(Boolean);
 const concise=note.join('').length>14;
 return {names:places.join(' · '),note:note.join(concise?'·':' · '),records:list};
}
function rollSteps(s){
 const {pick}=rollWindowAt(s);
 const target=l=>l&&{year:l.year,leaf:l};
 return {older:target(pick(-1)),later:target(pick(1))};
}
