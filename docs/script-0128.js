'use strict';
// These are reading aids, not quotations. Every two-part line is tied in
// order to both sides of ONE existing reading. A named entry is the exact
// editorial index of that source, never a speech location or an itinerary.
const turnsOfPhrase=new Map();
function turnOfPhrase(key,a,b){
 const l=byKey(key);
 if(!l||l.year==null||turnsOfPhrase.has(key)||!a||!b)throw Error('短句缺原段 '+key);
 turnsOfPhrase.set(key,[a,b]);
}
turnOfPhrase('C722','祭仲催郑伯趁早管','郑伯却要再等等');
turnOfPhrase('C720','拿公子作人质','能换来真心吗？');
turnOfPhrase('C684','鲁君要击鼓','曹刿却等齐军气竭');
turnOfPhrase('C684_before','小恩难服众','按实情断案才可一战');
turnOfPhrase('C656','齐侯夸兵多','屈完说服人得靠德行');
turnOfPhrase('C655','宫之奇怕失去屏障','虞君信同宗');
turnOfPhrase('C638','宋公等敌人列阵','子鱼主张趁敌未列阵就打');
turnOfPhrase('C632','军吏说楚军疲惫','子犯却问谁理亏');
turnOfPhrase('C630','灭郑只会让晋强','秦转与郑结盟');
turnOfPhrase('C630_jin','子犯请击秦军','晋君念的是秦伯旧恩');
turnOfPhrase('C628','杞子有郑国北门的钥匙','蹇叔担心路太远');
turnOfPhrase('C597','潘党要子孙记住战功','楚君却问能否止暴');
turnOfPhrase('C546','韩宣子怕打仗害了小国','子罕说有所畏惧才会齐心');
turnOfPhrase('C546_qi','晋怕丢掉盟主之位','齐怕丢了民心');
turnOfPhrase('C542','然明想拆乡校','子产要向百姓求教');
turnOfPhrase('C536','叔向怕人人争小利','子产急着解眼前之困');
turnOfPhrase('C522A','齐侯问和与同差在哪','晏子拿调汤作比');
turnOfPhrase('C522B','子产说宽厚服人难','仲尼讲宽严相济');
turnOfPhrase('C513','百姓能照鼎上的字办事','还会敬重大夫吗？');
turnOfPhrase('C500','孔丘知礼就没胆量？','他护住鲁君，指出动武失礼');
turnOfPhrase('C482','吴按周室排长幼','晋按姬姓争先');
turnOfPhrase('C481','鲁君看两国强弱','孔丘算齐国有多少人不服陈恒');
turnOfPhrase('A403','三家得了名分','宋代的司马光却责天子');
turnOfPhrase('A386','田和代表齐国会见诸侯','齐康公仍能祭祖');
turnOfPhrase('A376','前403年三家受命','到这里才记晋君失位');
turnOfPhrase('A353','齐军在桂陵打赢了','两年后才记归还邯郸');
turnOfPhrase('A350','乡邑合起来设县','家有多个男丁不分家却要加赋');
turnOfPhrase('A341','太子打赢能多得什么？','战败后他被俘了');
turnOfPhrase('Z01-C02','魏惠王问国利','孟子怕上下争利');
turnOfPhrase('Z01-C03','谁能一统天下？','百姓愿跟不嗜杀的人');
turnOfPhrase('A316','张仪看重中原','司马错先算土地财用');
turnOfPhrase('A314','前316年燕王交印','后来太子与子之相争');
turnOfPhrase('Z01-C04','齐王怕违天意','孟子先问燕民愿不愿');
turnOfPhrase('A307','公子成守祖制','赵武灵王看办事方不方便');
turnOfPhrase('A284','燕军从齐都带走祭器','莒和即墨却还没拿下');
turnOfPhrase('A279','即墨人推举田单','田单去莒迎王');
turnOfPhrase('A278','秦在郢设郡','楚王却到了陈城');
turnOfPhrase('A260','秦军占了上党','百姓却逃到赵国');
turnOfPhrase('A230','上年韩国献地','这年秦廷给郡命名');
turnOfPhrase('A228','赵王迁被俘','公子嘉在代地称王');
turnOfPhrase('A225','魏亡只因没用信陵君？','司马迁不大相信');
turnOfPhrase('A223','俘获楚王','记在二十三年还是二十四年？');
turnOfPhrase('A222','燕王退到辽东仍用旧王号','赵公子在代另立王号');
turnOfPhrase('A221','王绾请封皇子','李斯要遍设郡县');
turnOfPhrase('Q213','李斯请焚书','子鱼却藏起书等人来求');
turnOfPhrase('Q209','误期要斩','免死去戍边又能活几人？');
turnOfPhrase('H206','诸将抢着分财物','萧何先收图籍');
turnOfPhrase('H206_law','杀人仍要偿命','废的是其余秦法');
turnOfPhrase('H202','群臣说洛阳有险','张良却说四面受敌');
turnOfPhrase('H187','王陵当廷守约','陈平等自称能保刘氏后人');
turnOfPhrase('H167','缇萦说断肢难接','割鼻改成打三百下');
turnOfPhrase('H154','晁错说吴国早反祸小','应高说朝廷削地越来越狠');
turnOfPhrase('H127','王位只传一人','分地给其余子弟，王国就小了');
turnOfPhrase('H081','贤良怕与民争利','桑弘羊要守边');
turnOfPhrase('H033','单于请撤兵息民','侯应怕有变时来不及重修');
turnOfPhrase('X009','王莽说种田人要交出一半','又禁买卖王田');
turnOfPhrase('X012','法令多变，官吏钻了空子','王田又准卖了');
turnOfPhrase('E025','马武劝刘秀先称帝','耿纯怕人心散了');
turnOfPhrase('E039','文书说两郡别查','那里近臣和皇亲多');
turnOfPhrase('E041','从性子里的柔','说到治天下的柔');
turnOfPhrase('E073','班超要冒险','同行的人想先商量');
turnOfPhrase('E102','班超只求活着回来','妹妹担心朝廷几代人的功业');
turnOfPhrase('E110','王密说无人知道','杨震却数出天地你我');
turnOfPhrase('E169','郭揖劝范滂走','他却怕连累别人');
turnOfPhrase('E190','董卓说迁都顺天意','杨彪忧百姓难安');
turnOfPhrase('E192','毛玠劝曹操奉天子发号令','还得靠耕种积粮');
turnOfPhrase('E208','张昭等看重名义','鲁肃问孙权降了往哪去');
turnOfPhrase('E208_camp','刘备想投旧交','鲁肃劝他联络江东');
turnOfPhrase('W220','新帝想改历法','辛毗先问怎么得的天下');
turnOfPhrase('Q208','李斯说这样谁敢反','下文却记秦人思乱');
turnOfPhrase('H156','改用笞刑，仍多死人','景帝把五百减为三百');
turnOfPhrase('H144','连竹节都要削平','书里才写受笞的人得全');
turnOfPhrase('E076','办案的人仍旧苛刻','皇帝采纳了陈宠的话');
turnOfPhrase('E213','陈群说肉刑可以替死刑','曹操把提议搁下');
for(const chapter of THREE)turnOfPhrase(chapter.key,...chapter.turn);
if(turnsOfPhrase.size!==annual.length)throw Error('年次缺短句');

// A short description of the name, alongside the longer existing label.
// A different initial letter such as 雒陽 or 蘄 stays in the source view.
const briefRole={
 C684:{鲁:'受攻一方，传文称我'},C684_before:{鲁:'受攻一方，传文称我'},
 C630:{楚:'围郑的理由之一'},C630_jin:{楚:'围郑的理由之一'},
 C546:{宋:'倡议停战'},C546_qi:{宋:'倡议停战'},
 C522B:{郑:'子产论政'},C513:{晋:'铸刑鼎'},C482:{周:'吴人引周室'},
 A403:{晋:'三家原属'},A386:{魏:'会见田和'},A316:{蜀:'篇题所指'},
 A341:{韩:'《通鉴》记韩告急'},A260:{韩:'此前献地'},
 Q209:{蕲县:'起兵处，原文作蘄'},H206:{咸阳:'入城所至'},H206_law:{咸阳:'先入咸阳，约法在后'},
 H167:{长安:'淳于意被押往此'},H033:{敦煌:'提议守边的西端'},
 E190:{董卓:'主张迁都',洛阳:'旧都，原文作雒陽',长安:'提议迁往的新都'},
 E192:{曹操:'毛玠进言的对象',长安:'打算借道前往'},
 E208:{孙权:'出示来信',当阳:'此前会面处',赤壁:'后文的交战地',曹操:'写信一方',刘备:'当阳与鲁肃相见'},
 E208_camp:{孙权:'鲁肃带来其意',当阳:'鲁肃与刘备会面',赤壁:'后文的交战地',曹操:'后文所遇一方',刘备:'当阳与鲁肃相见'},
 E213:{曹操:'提出复刑之议'},W220:{'魏（220）':'受禅的一方'}
};
function shoreRecord(l,n){
 const record=reg(l.book).records[n];
 if(!record||l.year==null)return null;
 const kind=record.inTitle?(l.source.river?'卷目':'篇题'):l.book.raw?'原文':'转述';
 const role=record.inTitle&&l.source.river?'按图期与卷目归入':briefRole[l.key]?.[n]||record.label;
 return {l,n,record,kind,role,aside:!l.names.includes(n),absent:!isPresent(n,l.year),lines:turnsOfPhrase.get(l.key)};
}
const shores=new Map();
for(const n of Object.keys(GEOKEYS)){
 const group=yearsFor(n);
 if(!group.length)continue;
 const sections=group.flatMap(r=>[r.leaf,...r.list.filter(l=>l!==r.leaf)].map(l=>shoreRecord(l,n)));
 if(sections.some(p=>!p))throw Error('缺少地名依据 '+n);
 shores.set(n,sections);
}
const shoreFor=n=>shores.get(n)||[];
const strandName=s=>s.strand||'';
const tideCount=n=>shoreFor(n).length;
const focusHere=(n,y)=>yearsFor(n).find(d=>d.year===y);
const shoreCaption=(n,y)=>penned(n,y);

// The scope is one retained text, not one sentence or one event. Both
// anchors must lie in actually displayed prose. Titles never count here.
// Build directional lists from evidence, independently from map coverage.
const crossIndex=new Map();
for(const [n,readings] of shores){
 const byName=new Map();
 for(const t of readings){
   if(!inPassage(t.l,t.record))continue;
   for(const other of t.l.allNames){
     if(other===n)continue;
     const z=shoreRecord(t.l,other);
     if(!inPassage(t.l,z.record))continue;
     if(!byName.has(other))byName.set(other,[]);
     byName.get(other).push({...t,second:z});
   }
 }
 for(const [other,items]of byName){
   const grouped=[];
   for(const {l}of items){
     if(!grouped.length||grouped.at(-1).year!==l.year)grouped.push({year:l.year,list:[],leaf:l});
     grouped.at(-1).list.push(l);
   }
   byName.set(other,{items,grouped});
 }
 crossIndex.set(n,byName);
}
const sharedEntry=(n,m)=>crossIndex.get(n)?.get(m);
const strandList=s=>s.partner?sharedEntry(s.strand,s.partner)?.items||[]:shoreFor(s.strand);
const strandYears=s=>s.roll&&s.issue?studyOrder:s.partner?sharedEntry(s.strand,s.partner)?.grouped||[]:yearsFor(strandName(s));
const oneTurn=(s,y)=>strandYears(s).find(r=>r.year===y);
const nextTurn=(s,y)=>s.strand?{older:strandYears(s).filter(t=>t.year>y).at(-1),later:strandYears(s).find(t=>t.year<y)}:nextTo('',y);
const closestTurn=(s,y)=>strandYears(s).reduce((a,t)=>!a||Math.abs(t.year-y)<Math.abs(a.year-y)?t:a,null);
const fromEntry=(s,l)=>strandList(s).find(t=>t.l===l);
const readingNames=s=>s.partner?[s.strand,s.partner]:[s.strand];
const shoreLabel=s=>readingNames(s).map(n=>shoreCaption(n,s.y)).join(' · ');
const possibleMate=(s,m)=>inPort(s)&&!s.partner&&isPresent(s.strand,s.y)&&isPresent(m,s.y)&&sharedEntry(s.strand,m);
const crossSigns=new Map();
// These paired ledes make the pair of arguments clear in plain language.
// One row stays one date and has the same two underlying sources as before.
function readingsAt(a,b,lines){
 const key=[a,b].sort().join('/');
 if(crossSigns.has(key)||Object.keys(lines).some(k=>!sharedEntry(a,b)?.items.some(v=>v.l.key===k)))throw Error('选读无同文 '+key);
 crossSigns.set(key,lines);
}
function crossedHeading(t){
 return t.second&&crossSigns.get([t.n,t.second.n].sort().join('/'))?.[t.l.key];
}
readingsAt('秦','郑',{
 C630:['烛之武问','秦隔着晋，管得了郑吗？'],
 C630_jin:['秦转与郑结盟','晋君还记着秦伯的旧恩'],
 C628:['手里有郑的钥匙','秦军远来，郑能不防吗？']
});
readingsAt('洛阳','长安',{
 H202:['洛阳有险可守','还是四面受敌？'],
 E190:['从洛阳迁长安','看天意，还是看民心安不安？']
});
readingsAt('齐','鲁',{
 C684:['鲁君要击鼓','曹刿在等齐军气竭'],
 C684_before:['齐军来攻','鲁君说起怎样断案'],
 C500:['齐人说孔丘知礼无勇','孔丘护着鲁君退后'],
 C481:['鲁君说齐强','孔丘估计半数齐人不从陈恒']
});
readingsAt('齐','燕',{
 'Z01-C04':['齐王说五十天就打下了燕','孟子问燕民愿不愿'],
 A314:['燕国内争','齐军进了燕国'],
 A284:['燕军进了齐都','莒和即墨还没拿下'],
 A279:['开头写燕军入齐','后来田单迎回齐王'],
 A221:['燕齐都远','派皇子，还是设郡县？']
});
readingsAt('晋','楚',{
 C632:['晋军该不该退','看楚军累不累，还是看谁理亏？'],
 C597:['楚打败晋','楚君却不愿拿它夸耀武功']
});
readingsAt('当阳','赤壁',{
 E208:['上文写当阳会面','劝降的争论能定在赤壁吗？'],
 E208_camp:['当阳说的是投谁','赤壁是下文交战处']
});
readingsAt('赵','代',{
 A228:['赵王被俘','赵公子嘉另立为代王'],
 A222:['退到辽东的燕王','在代另立的赵公子']
});
for(const n of ['魏','赵','韩'])readingsAt('晋',n,{
 A403:['三家本是晋的大夫','周天子命为诸侯'],
 A376:['前403年受命','到前376年才记晋君失位']
});
