'use strict';
// Additional readings have an order, but only the entries carrying an
// attested year can enter the calendar or select a political basemap.
const seasons=[
 {id:'duke',y:null,short:'李悝',reign:'魏文侯时',tick:'农家算账',gate:'丰年卖粮',first:'bushels',words:'李悝 魏文侯 平籴 种地 丰收 粮价 农人 余粮 税 祭祀 衣服 粮食 种田 收成'},
 {id:'king',y:null,short:'梁王',reign:'梁惠王时',tick:'移民移粟',gate:'两地救荒',first:'henei',words:'梁惠王 魏惠王 孟子 孟轲 河东 河内 河內 魏国 移民 移粟 搬家 救荒 赈灾 五十步笑百步 逃兵 农时 不知检 不知敛 斂 应劭 颜师古 仓廪'},
 {id:'ji',y:null,short:'汲黯',reign:'汉武帝时',tick:'汲黯开仓',gate:'开仓救人',first:'shiji',words:'汲黯 汉武帝 火灾 失火 赈济 开仓 河内 河南 史记 汉书 水旱 救灾 郑列传 归节 矫制'},
 {id:'keep',y:54,reign:'五凤四年',tick:'设常平仓',gate:'设常平仓',first:'buy',words:'汉宣帝 常平仓 耿寿昌 萧望之 近籴 粮价 粮食 河东 三辅 上党 太原 弘农 长安 边郡 丰收 收粮 平籴 平粜 关东 漕运 王应麟'},
 {id:'feed',y:48,reign:'初元元年',tick:'减马救荒',gate:'饥年与马厩',first:'horse',words:'元帝 贡禹 食粟 粮食 百姓 饥饉 饥荒 饥民 水灾 救济 关东 长安 马厩 御马'},
 {id:'cease',y:44,reign:'初元五年',tick:'罢常平仓',gate:'罢常平仓',first:'stop',words:'汉元帝 贡禹 常平仓 盐铁 争利 赈贷 利农 复置 救济'}
];
const itinerary=[seasons[0],seasons[1],banks[0],...seasons.slice(2),...banks.slice(1)];
const atHarvest=Object.fromEntries(seasons.map(item=>[item.id,item]));
const keyOfStop=b=>b.id||b.y;
const stopOf=s=>atHarvest[sayings[s?.bank]?.crop]||banksAt.get(s?.y);
const dateOfStop=s=>s.y==null?stopOf(s).reign+' · 年份未详':displayYear(s.y);
const firstView='henei';
function newVoices(crop,rows){
 const {y}=atHarvest[crop],nav=rows.map(r=>r[0]);
 for(const [k,tab,speaker,quote,line,gloss,study,to,go,title,brief] of rows){
  const clip=ATTIC.clips[quote];
  if(!clip||!clip.q.includes(line)||Object.hasOwn(sayings,k))throw Error('核对摘句 '+k+' '+clip?.q);
  sayings[k]={y,crop,tab,speaker,quote,line,gloss,study,to,go,nav,at:-1,roles:[],link:'crop'};
  if(title)titlesAtStop[k]=title;
  briefLabels[k]=brief||title?.slice(-2)||tab.slice(0,2);
 }
}
for(const b of seasons)if(b.y!==null){
 if(banksAt.has(b.y))throw Error('年条冲突');
 banksAt.set(b.y,b);
}
newVoices('king',[
 ['henei','河内歉收','梁惠王谈救荒','moveBoth','移其民於河東，移其粟於河内','河内收成不好，梁惠王一边把人迁出去，一边把粮运进来。','kingdom','shiji','再看河内 · 汲黯开仓',null,'救荒'],
 ['hedong','河东歉收','梁惠王谈救荒','otherBank','河東凶亦然','换作河东歉收，人去河内，粮往河东。原文只说“也这样办”。','kingdom','near','再看河东 · 买粮供京','换地救荒','河东'],
 ['mencius','孟子答','孟子论年成','blame','王無罪嵗，斯天下之民至焉','别把人饿死全怪给年成。孟子要国君先看，百姓平日能不能好好种地。','reproach','horse','前48 年 · 人与马争粮','别怪年成','孟子']
]);
newVoices('duke',[
 ['bushels','算粮','李悝算五口之家的收成','eatFive','餘有四十五石','李悝举例，一家五口种一百亩田，交完税、留足口粮，还剩四十五石。','family','henei','换看梁惠王救荒',null,'算粮'],
 ['coins','折成钱','李悝算五口之家的开销','cashCoat','不足四百五十','把余粮全按每石三十钱折钱，付过祭祀和衣裳的钱，竟然还差四百五十钱。','family','buy','前54 年 · 粮价太低','余粮折钱','算钱'],
 ['smooth','官府收粮','李悝的办法','openGrain','糴不貴而民不散','丰年官府收粮，饥年拿出来卖。李悝希望人们买得起粮，就不必离乡。','buying','henei','梁惠王 · 人要去哪里','丰收买粮','平籴']
]);
newVoices('ji',[
 ['shiji','《史记》','汲黯奉命查看河内火灾','shiStore','發河南倉粟以振貧民','奉命去河内看火灾，汲黯回来却说，他开了河南的粮仓，救济受水旱之苦的人。','unequal','henei','回看梁惠王的河内',null,'开仓'],
 ['hanshu','《汉书》','汲黯奉命查看河内火灾','hanStore','發河内倉粟以振貧民','火灾还在河内。可在《汉书》里，汲黯看到水旱、开仓救人的地方也成了河内。','unequal','survey','39 年 · 河南又上了文书','两书记法','异文'],
 ['seal','开仓以后','汲黯交还符节','shiReturn','臣請歸節，伏矯制之罪','皇帝只让他去看火灾。汲黯自己作主开仓，回来交还使者的凭证，愿受处罚。','judgement','rice','194 年 · 奉命开仓','归节请罪','请罪']
]);
newVoices('keep',[
 ['near','供给长安','耿寿昌替长安算运费','toWest','可以省闗東漕卒過半','从较近的五处买粮供给长安，河东在列。耿寿昌估计，运粮的人手能省一半以上。','supplyCity','in','张良 · 逆水运粮','近处买粮','供京'],
 ['buy','粮价低时','耿寿昌建议建常平仓','forAgriculture','穀賤時增其賈而糴以利農','丰收了，粮价太低，农民卖粮赚不了多少钱。耿寿昌建议让官仓加价收购。','level','stop','十年后 · 罢常平仓',null,'设仓'],
 ['sell','粮价高时','耿寿昌建议建常平仓','forAgriculture','穀貴時減賈而糶','等粮价高到百姓难以负担，官仓就降价把粮卖出来。常平仓管的是价格的两头。','level','smooth','早先 · 李悝收粮','减价卖粮','卖粮']
]);
newVoices('feed',[
 ['floods','灾区缺粮','关东十一郡国受灾','flood','轉旁郡錢榖以相救','关东十一处遭遇水灾、闹起饥荒，朝廷调来邻郡的钱粮救急。','palace','henei','回看梁惠王移粟','水灾调粮','救急'],
 ['horse','宫里养马','贡禹谈荒年的开销','palaceHorses','廐馬食粟将萬匹','关东的人挨饿，皇帝养着近万匹吃粮的马。贡禹劝皇帝只留几十匹。','palace','mencius','再读孟子 · 谁在吃粮',null,'进谏'],
 ['decrease','皇帝下令','元帝下诏','fewer','太僕減榖食馬','管马的官员接到命令，减少吃谷物的马。到底减到多少匹，诏书没写。','edict','stop','四年后 · 又减什么','下诏减马','减马']
]);
newVoices('cease',[
 ['stop','罢常平仓','元帝时群臣议论','compete','毋與民爭利','十年前，官仓加价买粮是为了帮农民。如今有人嫌官府跟百姓争利，主张连仓也撤掉。','profit','buy','十年前 · 为何要设仓',null,'罢仓'],
 ['aid','穷人缺粮','调粮救济 · 未标年','assist','轉穀振貸窮乏','朝廷撤了常平仓，书里接着却说，仍要调来粮食，接济穷人。','relief','floods','四年前 · 邻郡救急','仍调粮救济','赈贷'],
 ['again','后来恢复了什么','前41年冬 · 复设盐铁官','assist','其後用度不足，獨復鹽鐵官','罢仓三年后，朝廷钱不够用，恢复了管盐铁的机构。这段没有说常平仓也跟着恢复。','relief','salt','前81 年 · 盐铁也争过','后来复盐铁','后来']
]);

function findHarvest(q,dates,match){
 const rows=[];
 for(const d of seasons){
  const choices=Object.keys(sayings).filter(k=>sayings[k].crop===d.id);
  const key=choices.find(k=>{
   const v=sayings[k];return [v.line,v.tab,v.speaker,v.gloss,ATTIC.clips[v.quote].q].some(match);
  });
  if(!key&&!dates.includes(d.y)&&![d.reign,d.tick,d.gate,'望岁',...d.words.split(' ')].some(match))continue;
  const first=d.id==='ji'&&['汉书','漢書','河内倉','河内仓'].includes(q)?'hanshu':d.id==='keep'&&['河东','上党','弘农','长安','近籴','萧望之'].includes(q)?'near':key||d.first;
  rows.push(backToBank(first,(d.y==null?d.reign+' · 年份未详':displayYear(d.y))+'　'+d.tick));
 }
 if(['检','敛','斂','猪狗','古法','颜师古','应劭','不知敛','不知检','食人食','食人之食'].some(match))rows.push(chapterLink('oneWord','猪狗吃人的口粮 · 一个字的两种读法'));
 if(['常平','王应麟','古法'].some(match))rows.push(chapterLink('howOld','常平仓从哪一年算起'));
 return rows;
}
function chooseDate(s){
 const opportunities=sayings[s.bank].crop==='ji'?[81,54,-38]:[638,403,221];
 return `<div class="ownYear"><h3>${stopOf(s).reign}，这段没写哪一年</h3><p>另选一年，去天下图看那时的政域。返回可接着读这里。</p>
 <div>${opportunities.map(y=>`<button data-seek="${y}"><b>${displayYear(y)}</b>${({638:'泓水之战',403:'三家受封',221:'封王设郡',81:'盐铁之争',54:'设常平仓','-38':'光武度田'})[y]}</button>`).join('')}</div></div>`;
}
function cropCaption(s){
 return ({duke:'魏国的例子 · 未标地点',king:s.bank==='mencius'?'两种想法 · 未标地点':'地名只示方位',ji:s.bank==='seal'?'凭证示意 · 未标地点':'郡名示方位 · 未定仓址',keep:s.bank==='near'?'五处取其一 · 未绘运线':'买卖示意 · 未定仓址',feed:'灾区与马厩未定位',cease:'诏议示意 · 仓址未详'})[sayings[s.bank].crop];
}
function cropDate(s){
 const d=stopOf(s);
 return s.y==null?(d.id==='ji'?'西汉 · 汉武帝时':d.id==='duke'?'战国 · 魏文侯时':'战国 · 魏国'):
     s.bank==='again'?'《汉书》 · 罢仓三年后':s.bank==='aid'?'《汉书》 · 同段所记':'西汉 · '+d.reign;
}
const grainYears=[
 ['T27',240],['T27',299],['T27',416],['T27',463],['T27',530],['T27',535],
 ['T28',11],['T28',72],['T28',270],['T28',292],['T28',295],['T28',346],['T28',516],
 ['T29',11],['T29',19],['T29',42],['T29',98],['T29',109],['T29',265],['T29',361],['T29',389],['T29',397]
];
function calendarTrail(){
 const head=grainYears.map(([id,n],i)=>{
   const [page,row]=ATTIC.books[id].rows[n],name=row.split('年')[0]+'年';
   return `<div class="yearRow"><span>前${54-i}</span><b>${esc(name)}</b><small>卷${+id.slice(1)} · 叶标${page} · 第${n}行</small></div>`;
 }).join('');
 return `<details class="longNote"><summary>五凤四年、初元元年和五年怎样换成年份</summary>
 <p>沿用本书“边塞留兵”所据的竟宁元年（前33年）。按同一版《通鉴》往前数，初元五年在十一年前，初元元年在十五年前，五凤四年在二十一年前。第一格的“四年”要往前翻到卷二十七第80行，“五鳯元年”点出了年号。表里摘出每年开头的字，碰到换年号，就从元年重新数。</p>
 ${head}${fromArchive('H033','竟宁元年 · 原选文与纪年')}${['T27','T28','T29'].map((id,i)=>sourceInfo(ATTIC.books[id],{a:[80,11,11][i],b:[535,516,397][i]})).join('')}
 </details>`;
}
const riceGloss={
 kingdom:['救荒时，人和粮为什么往两头走',[
 '梁惠王管着河内、河东两处。要是河内歉收，粮不够吃，河东却有余粮，怎么办？可以把人接到有粮的地方，也可以把粮送到缺粮的地方。梁惠王说，他两件事都做。',
 '于是，同样是河内缺粮，搬家的人往河东去，运粮的车却朝河内来。等到河东歉收，王只说了一句“也这样办”。图里把两边对调，读出他省下的话。这里讲的是遇到灾年怎么办，没有说哪年真走了几个人、运了几车粮。',
 '王觉得自己为百姓这样费心，邻国的百姓理应过来。可他左看右看，自己的人没见多，邻国的人也没见少。听到这里，孟子没有先问王派了多少辆车，却跟他聊起了战场上的两个逃兵。'
 ]],
 reproach:['两个逃兵，怎么答得了救荒的难题',[
 '梁惠王一遇歉收，又迁人又调粮。他想知道，自己比邻国用心得多，为什么没见邻国的人纷纷来投奔？孟子知道王爱打仗，请他先评一场仗。',
 '两军交手，两个人丢掉铠甲跑了。一个跑五十步，一个跑一百步。前一个人有资格笑后一个吗？梁惠王说，没资格，跑得少也是跑。',
 '照《孟子》赵氏注的解释，调粮救人当然是好事。可王跟邻国一样爱打仗、让百姓吃苦。只比救荒时谁多做了几件事，就漏看了平日里两国怎样对待百姓。',
 '孟子接着说起收成还没见分晓的时候。百姓该下田的时候，别耽误他们种地。等到人都饿死了，一句“年成不好”推不掉国君的责任。他又举了一个扎眼的例子。路边有人饿死，猪狗还在吃人的口粮。光是这一句话，后来的读者就读出了两种办法。'
 ]],
 family:['粮食有剩，一家人的衣裳就有着落了吗',[
 '魏文侯时，李悝替一家五口算过一笔账。先只看粮仓。他假定一家种一百亩，每亩收一石半，合起来一百五十石。“石”是当时量粮的单位。交掉十分之一的税，再留下五个人一整年吃的粮，仓里还余四十五石。',
 '再看钱袋。李悝按每石三十钱算，把余粮全卖了，就有一千三百五十钱。这家人办祭祀要花三百钱，给五个人置办一年的衣裳要花一千五百钱。',
 '按书里的价格，办完祭祀，手里只剩一千零五十钱。要给全家置办衣裳，还差四百五十钱。试着让粮价每石涨十钱，四十五石就多卖四百五十钱，刚好补上。',
 '可这还没算生病、办丧事的开销。买粮的人怕粮价高，轮到这家人要卖粮换衣服，最怕的却是粮价太低。这些数是李悝为说明道理举的例子，不能据此说魏国每家都欠四百五十钱。'
 ]],
 buying:['好年景就收粮，想留住的是人',[
 '李悝担心两件看起来相反的事。粮价太高，买粮过日子的人只好离开家乡找吃的。粮价太低，农民卖了粮也换不回一家人的衣裳，谁还肯安心下田？',
 '他的办法是让官府看收成办事。丰年粮多，按丰收的程度买进一部分，给农民留下够用的粮，价钱稳了就停手。等到闹饥荒，官府再把当初存下的粮拿出来卖。',
 '这个办法叫“平籴”。“籴”读 dí，是买进粮食。李悝看重的结果里有三个字，“民不散”。人们在当地就买得起粮，不用四处逃荒。',
 '再看梁惠王的讲法。遇上歉收，王主动把一地的人移到另一地去。两处谈的是同一道难题，一个把人能搬走当成救急的办法，一个把人不用走当成好年景就该准备的事。看不出两人在互相作答。'
 ]],
 unequal:['去河内查火灾，开的究竟是哪一边的仓',[
 '汉武帝听说河内失火，烧了一千多户人家，派汲黯前往察看。汲黯回来报告，房屋挨得太近，一家失火，才会烧到这么多家。他接着讲的事，反倒比皇帝派他去查的事牵涉的人多得多。',
 '路上有一万多户穷人遭了水旱之灾。他拿着出使的凭证，临时决定开仓放粮。火灾和饥荒，两件事都在这段报告里。先把两本书记的地名并排看。',
 '第一行，起火的地方都是河内。往下三行，字却变了。《史记集解》写汲黯经过河南、看到河南的灾民、开了河南的粮仓。《汉书》这三处写的全是河内。',
 '按第一部读，皇帝叫他看的和他自己出手救的，分属两个郡。按第二部读，两件事在同一个郡里，仍然是两种灾害。两本书在讲同一桩差事。哪一个字更可靠，只看这两份转录还定不下来。'
 ]],
 judgement:['救了人，回来怎么还要请罪',[
 '汲黯出发时有皇帝的命令，也有象征使者身份的符节。可皇帝叫他去察看河内的火灾，路上看到的却是上万户遭了水旱的穷人。',
 '他没有等另一道命令，拿着符节就开了粮仓，事后把经过禀报给皇帝。麻烦也正在这里。手上确有皇帝给的凭证，开仓这件事却是自己作的主。',
 '所以，报告完救人的事，他还要交还符节，愿受假托皇命的处罚。两部书都说皇帝赞赏他，免了他的罪。在这一次，皇帝肯认他的判断。别的使者以后遇见饥荒能否照办，这件事没有立下一条通行的规矩。'
 ]],

 supplyCity:['粮从哪儿买，才能少用三万多人运送',[
 '汉朝每年要给长安运粮。按耿寿昌讲的旧办法，从关东走水路，一年运四百万斛，得动用六万人。“斛”是量粮的单位，读 hú。',
 '耿寿昌建议，何必每年把这么多粮从远处运进来？长安附近的三辅，加上弘农、河东、上党和太原，五处的粮食就够京城用。改在这些地方买，他估计能省掉一半以上的运粮人手。',
 '大臣萧望之担心，买粮的地方一变，造粮仓、修船又是一笔大开销。他建议先照旧办。皇帝最后选了耿寿昌的办法。《汉书》说运粮果然方便了，没记下实际省了几个人。',
 '图上挑出五处中的河东，正好可以翻回去找梁惠王。他说起河东的余粮，是为了救河内的饥民。到了这道奏议里，买粮要供的却是西边的长安。'
 ]],
 level:['官仓为什么偏要买贵一点，卖便宜一点',[
 '丰收接连来了几年，汉朝官员耿寿昌却向皇帝报告一个坏消息。粮价太低，农人赚不到什么钱。收得多，卖粮所得却未必够一家人的开销。',
 '他的建议是，边地各郡建起粮仓。粮贱时，官仓比眼下的价钱再多出一点，买下农民手里的粮。农民不用把粮贱卖，官仓也有了存粮。',
 '等到粮贵，站在仓门外的换成了买不起粮的人。官仓再比眼下的价钱低一点，卖出存粮。这种仓有了个名字叫“常平仓”。',
 '只盯着官仓自己的买卖，似乎两头都让了利。换到仓门外看，两次要帮的人处境正相反。《汉书》说百姓觉得方便。可十年后，同一本书又记下有人主张把常平仓也撤掉，理由恰是不要跟百姓争利。'
 ]],
 palace:['百姓没粮吃，为什么要去看皇帝的马厩',[
 '公元前48年，关东十一处郡国遭了水灾，闹起饥荒。朝廷从邻郡调钱调粮。新近入朝，负责向皇帝提意见的贡禹，还盯上了另一处开销，皇帝养了多少匹马。',
 '据贡禹说，单是马厩里要吃粟的马，就接近一万匹。他主张把马削减到几十匹，田猎用的园子只留长安城南那一处。百姓已经挨饿，皇帝也该大幅减少自己的享用。',
 '皇帝随后下令，少去的宫馆不用再修，吃谷物的马也要减少。可原来那份建议里的“几十匹”，在诏令中找不到。即使马真减了，也不能把灾区收到的粮都说成从马槽里省出来的。'
 ]],
 edict:['建议只留几十匹马，诏书只写了一个“减”',
 [
 '关东发生大水，百姓缺粮。贡禹劝汉元帝，眼下养着近万匹吃粟的马，太多了。照他的建议，马厩里留上几十匹就够。',
 '皇帝接受劝告，吩咐管马的官员减少吃谷物的马。建议和诏令摆在一起才发现，最有冲击力的那个数没有跟过来。我们知道要减，没法说皇帝最后果真只留了几十匹。',
 '诏书还提到吃肉的野兽。这里两部书的字有出入。《汉书》里，马用“减”，兽用“省”，小注说前者减少，后者全去。《通鉴》这份转录里两处都是“减”。读到马，两边的意思却是一致的。'
 ]],
 profit:['当初说要帮农民，后来怎么成了跟百姓争利',
 [
 '前54年，耿寿昌主张在边郡建常平仓。丰年粮价低，官仓多给一点，农民能多换些钱。粮贵起来，官仓少收一点，买粮的人负担轻些。',
 '十年后，汉元帝采纳了一批大臣的意见，常平仓和管盐铁等事务的机构一起撤掉了。《汉书》概括他们的理由，说官府别跟百姓争利。',
 '把这两句话放在仓门两边。问卖粮的农民，眼下有人肯多出钱，有没有帮到你？再问一句，官府自己也进来买卖粮食，这桩买卖该由谁来做？前一句讲价格给谁带来好处，后一句连官府该不该插手也拿出来讨论。',
 '这里有一处得留心。史书把好几件事列在一起，没写哪一位大臣怎样批评粮仓，也没有谁因此少赚多少钱的记录。两次朝议的理由变了，做的决定也不同。前后进言的人，未必是同一批。'
 ]],
 relief:['常平仓撤了，穷人缺粮还管不管',
 [
 '汉元帝时，有些大臣主张官府别跟百姓争利，常平仓也被列在要撤的名单中。读到这里，很容易以为从此百姓缺粮，朝廷打算撒手了。',
 '再往下读几行，朝廷还得调粮接济穷人。前面讲常平仓，讲的是粮价低时怎么买，高时怎么卖。这回只说穷人缺粮，得调粮救急。粮从哪座仓来，领了粮的人往后要不要还，这几行都没细说。',
 '后来朝廷的钱又不够花了。把《汉书》两处记载放在一起，能看出朝廷把哪一项恢复了。前44年撤销了常平仓和盐铁官。三年后的冬天，也就是前41年，《元帝纪》记下了恢复盐铁官的事。《食货志》更用上一个“独”字。要是读成常平仓也恢复了，就多添了一项。'
 ]],
 oneWord:['猪狗都吃上了粮，是浪费，还是丰收',
 [
 '孟子责问梁惠王，猪狗吃着本可给人吃的东西，道上却有饿死的人。在我们读的《孟子注疏》里，前半句末尾写的是“檢”。赵氏的注解说，要用规矩管住这样的做法。',
 '《汉书》讲到粮食买卖，特地引了孟子。可它把“檢”写成了“斂”。这个字可以让人想到约束，也可以让人想到把粮收起来。书页旁的两种解释，恰好走向两边。',
 '按应劭的解释，问题出在养猪狗的人没受约束。按颜师古的解释，猪狗有粮吃，是因为那一年粮食格外多。趁这时候把粮收存起来，荒年才有得发。',
 '试着把这两幅画摆在一起。应劭看到人挨饿，猪狗却有粮吃。颜师古看到猪狗有粮吃，就想到了往后挨饿的日子。同一个“斂”字，读成约束，眼下就得管。读成收存，丰收时就得动手。'
 ]],
 howOld:['常平仓的名字，和它的办法一样老吗',
 [
 '汉宣帝时，耿寿昌提议让边地粮仓在粮贱时多给钱买，粮贵时少收钱卖。书里给出名字“常平仓”。《通鉴》紧挨着这三个字有一条小注，说常平仓从这里开始。',
 '再翻《汉书》卷末附的《考证》，那里引了学者王应麟一句几乎相反的话，常平本来就是古法。怎么会一边说刚开始，一边说古已有之？',
 '先问这批边地的仓什么时候有了这个名字，再去找过去有没有人想过用丰年的粮平抑荒年的价格。两个起点就能分开看。更早的李悝已经谈过丰年买、饥年卖，不过他在这段话里说的是“平籴”。',
 '这是把几位作者的话放在一起的一种读法。想法相似，不等于仓的规矩完全相同，更不能由此断定耿寿昌照抄了谁。'
 ]]
};

function readingOfGrain(k,tag,rows,links,close,opt={}){
 const [title,body]=riceGloss[k];
 unfoldAs(k,title,...body);
 const related=(opt.related||[]).map(([code,desc])=>()=>chapterLink(code,desc));
 const records=rows.map(row=>row.split('|'));
 chapters[k]={tag,title,records,links,close,
   extra:()=>related.map(f=>f()).join('')+(opt.extra?.()||''),figure:opt.figure,mount:opt.mount,calendar:opt.calendar};
}
const courtBooks='《汉书》食货志 · ';
readingOfGrain('kingdom','《孟子注疏》梁惠王上 · 对话年份未详',[
 'liangSaid|梁惠王，也就是魏惠王|梁惠王自认治理国家已经费尽了心思。',
 'moveBoth otherBank|两地遇到歉收|河内年成不好，就把那里的百姓移到河东，把粮食运到河内。换成河东歉收，也照办。',
 'oldWei|赵氏的注解|魏原来就在河东，后来强盛，也占有了河内。这里说的是用这个办法救灾民。',
 'legacyWheat|粮食从哪里来 · 疏文|河东粮食多，就把它调到河内。“疏”是解释经文和早期注释的文字。',
 'wantPeople|王的问题|邻国的百姓没见少，我国的也没见多，怎么回事？',
 'kingOrder|《通鉴》里还有另一场问答|孟轲，也就是孟子，去见魏惠王。那里谈的是怎样让国家得利，两段都写了这位王，不能直接借用那一段的年份。'
],[['mencius','孟子怎样回答'],['shiji','换到汉代再看河内'],['near','河东的粮还可以去哪儿']],
 '“凶”说的是歉收。“亦然”只说照样办。图里的两种年成供人切换，不把两地的灾情编成相邻两年。',{related:[['reproach','接着读那两个逃兵']],extra:()=>fromArchive('M3','另一本《孟子》全文节选')});
readingOfGrain('reproach','《孟子注疏》梁惠王上 · 对话年份未详',[
 'moveBoth wantPeople|梁惠王先谈救荒|河内歉收，王搬人也运粮。他奇怪的是，自己这里的百姓为何没见增多？',
 'retreat threshold|孟子打比方，梁惠王回答|只跑五十步的人，能笑跑一百步的人吗？不能，跑得少也是逃。',
 'notMore|孟子说回邻国|您既然懂得这一点，就别盼着百姓多过邻国了。',
 'stillWar|这一段话如何接上 · 赵氏注|注家承认迁人调粮是好事，又指出王喜欢打仗、苦了百姓，这一点与邻国一样。',
 'timeKept|孟子先说怎么种|不耽误农活，粮食就吃不完。这是他的期待。',
 'dogs releaseFood|吃的东西到哪儿去了|猪狗吃人的口粮，加以管束了吗？路上有人饿死，知道开仓救人吗？后半句的“开仓”照注文来读。',
 'notWeather blame|能怪谁|夺了人命却怪年成坏，就像拿刀杀了人却怪刀。王别归咎年成，百姓就会来。'
],[['henei','回到梁惠王这边'],['horse','再看汉代马厩里的粮']],
 '庄稼没收上来，和百姓为什么会饿死，是孟子要王分开想的两件事。',{related:[['oneWord','猪狗吃粮这句话，后来有两种读法']],extra:()=>fromArchive('M3','读完整比喻')});
readingOfGrain('family','魏文侯时 · 《汉书》食货志所记算例',[
 'dukeLi|谁在算|《食货志》把这套说法放在李悝替魏文侯想办法让土地多出粮的记述里。',
 'costGrain otherWork|买家和卖家|谷价过高伤买粮的人，过低伤种田的人。韦昭的注解把前者说成读书人、工匠和商人。',
 'yieldGrain|一百亩地，五口人|每亩一石半，收一百五十石。交税十五石，余一百三十五石。',
 'eatFive|一家要吃九十石|一人一月吃一石半，五口人一年要吃九十石。这样还剩四十五石。',
 'cashSale|四十五石，每石三十钱|折成钱是一千三百五十。减掉祭祀用的三百钱，还剩一千零五十。',
 'cashCoat cashRisk|还要穿衣|每人一年三百钱，五人就是一千五百钱，已经差了四百五十钱。疾病、丧事和其他征收还没算。'
],[['bushels','再算粮'],['coins','换成钱看'],['buy','前54年 · 为什么要加价收粮']],
 '粮食和钱不能直接相减。把四十五石换成钱，才知道够不够换一家人一年的衣裳。',{figure:abacus,mount:balance,related:[['buying','李悝想出了什么办法']]});
readingOfGrain('buying',courtBooks+'李悝的平籴',[
 'dukeOrder dukeLi|君名与事的先后|《通鉴》周纪一有魏文侯的记载，《食货志》说李悝为他谋划。年轴按君主先后排列，未定具体年份。',
 'costGrain|价格偏向哪一头都伤人|粮太贵，买粮的人要离散。粮太便宜，种地的人吃亏，国家也会穷。',
 'cashSale cashCoat|一家的例子|卖掉余粮、扣掉祭祀费，只剩一千零五十钱。衣裳却要一千五百钱。',
 'watchYear buyGrain|好年景也得看收成|按丰收程度买入不同数量，让百姓有足够的粮，价钱平稳了就停。',
 'openGrain wealth|饥年怎么办|大饥时把大丰收时存的粮拿出来卖。买粮不贵，人就不离散。书里称魏国采用后富强起来，未给收支与人口明细。',
 'moveBoth|另读《孟子》里的救急办法|梁惠王说，河内歉收就把人移到河东，把粮食送进河内。'
],[['henei','梁惠王为什么移民'],['sell','前54年 · 官仓卖粮']],
 '李悝说的是不让人被迫离乡。拿一地的余粮帮另一地，或者拿一年的余粮帮另一年，解决的难处各不相同。',{related:[['family','重算这户人家的账'],['howOld','这跟常平仓是一回事吗']]});
const twoAccounts=[
 'shiFlame shiSpark|《史记集解》· 奉命去哪里|河内失火，烧到一千多户。皇帝派汲黯去看。他说，是房子靠得近，一户失火才连烧下去，不足为忧。',
 'hanFlame hanSpark|《汉书》· 还是河内|两段都写了河内失火、房屋相连。',
 'shiReport shiStore|《史记集解》· 河南|汲黯报告，经过河南时，那里一万多户穷人遇上水旱。他自己作主，拿着符节开河南的仓给穷人发粮。',
 'hanReport hanStore|《汉书》· 河内|经过河内、河内穷人受灾、开河内的仓。两个“河内”紧挨在一起，前一个是路过的地方，后一个说谁家受灾。',
 'shiReturn hanReturn|两书记请罪和处置|汲黯请求交还符节，甘愿承担假托皇命的罪。皇帝赞赏他，免了他的罪。'
];
readingOfGrain('unequal','武帝时 · 《史记集解》汲郑列传与《汉书》汲黯传',twoAccounts,
 [['shiji','回到《史记》的地名'],['hanshu','按《汉书》再看'],['seal','开仓之后']],
 '地图改的是三处文字共同指向的郡名。火灾不动。这里的河南、河内按古郡名读，不能画出汲黯实走的路线或仓门位置。',{figure:concordance,related:[['judgement','救了人为什么还请罪']]});
readingOfGrain('judgement','武帝时 · 受命与自作主张',twoAccounts,
 [['shiji','按《史记》看'],['hanshu','按《汉书》看'],['rice','194年 · 奉命赈饥']],
 '两书记载的是同一回请罪，不能把两处不同的仓名加成两次赈济。',{related:[['unequal','两处仓名，逐字核对']]});
readingOfGrain('supplyCity','前54年 · 京师的粮从哪里来',[
 'mathName otherPrice|《汉书》怎样介绍耿寿昌|粮食一石只值五钱，农家获利很少。耿寿昌善于核算，受皇帝器重。',
 'ferryGrain|《通鉴》· 先算旧账|按旧例每年从关东用水路运来四百万斛粮供给京城，用六万人。',
 'toWest allowWest|近处的五地|建议改在三辅、弘农、河东、上党、太原买粮。估计省下的人手过半。皇帝同意了。',
 'adviser works objection|《汉书》· 萧望之的反对|萧望之估计，光造仓修船就要花两亿多，还得兴工动众，最好暂时不变。皇帝没有采纳，书里说运输果然方便。',
 'barns frontier|后面还有另一项提案|接着另说边郡设仓。前面说的五处不能直接拿来当常平仓地址。',
 'moveBoth legacyWheat|《孟子注疏》里的河东|河内歉收，疏文说要把河东多出来的粮移到河内。'
],[['hedong','回到河东'],['in','前202年 · 长安的水路'],['buy','再看另一项建议']],
 '萧望之在这里批评修仓造船的费用，不能把这段写成他在反对后面的常平仓。',{calendar:true,related:[['level','边地常平仓怎样买卖粮食']]});
readingOfGrain('level','前54年 · 宣帝五凤四年',[
 'tooCheap|丰收的一面|连年丰收，粮价低，农民获利很少。',
 'barns|《通鉴》· 边郡筑仓|粮贱就加价买进，粮贵就减价卖出，取名常平仓。',
 'frontier|《汉书》宣帝纪所记|耿寿昌提议设常平仓，供给北部边地。',
 'forAgriculture|《汉书》食货志说到用意和反响|加价收粮是为帮农民。书里把反响概括成“民便之”，即百姓觉得便利。',
 'compete abolish|十年后 · 意见与结果|《食货志》写官府不要跟百姓争利。《通鉴》初元五年条下，常平仓列在撤销的名单里。'
],[['buy','粮价低时'],['sell','粮价高时'],['stop','十年后再看常平仓']],
 '“民便之”是史家的一句概括。这里没有逐仓的出入价，算不出官仓盈亏。',{related:[['family','看一家农户为什么怕价低'],['profit','为什么后来又撤了'],['howOld','这办法从什么时候算起']],calendar:true});
const feeds=[
 'helpOthers flood|关东 · 两书里的救济|关东十一处郡国遭了大水、闹起饥荒，甚至有人相食。朝廷调来附近各郡的钱粮救人。',
 'palaceAdvice palaceHorses|贡禹入朝进谏|贡禹做了向皇帝进言的官。他说，马厩里吃粟的马将近一万匹。',
 'aFewHorses spendLess|他希望留下多少|马留下几十匹就好，田猎的园子只留长安城南那处。当此饥荒，皇帝应当大力节省用度，救济百姓。',
 'imperialAnswer|《通鉴》· 皇帝下诏|很少去的宫馆别再修，少养吃谷物的马和吃肉的兽。',
 'fewer lessOrNo|《汉书》元帝纪 · 末尾一个字有别|本纪对马说“减”，对兽说“省”。颜师古解释，减是少一些，省是全去。'
];
readingOfGrain('palace','前48年 · 汉元帝初元元年',feeds,
 [['decrease','朝廷准了多少'],['mencius','再看猪狗吃人的粮'],['floods','关东水灾']],
 '两段记载都没列出那十一处郡国的名字。长安城南指贡禹希望保留的园子，不能由此给马厩或谈话定位。',{related:[['edict','建议和诏令差了多少'],['oneWord','孟子提到的那份口粮']],calendar:true});
readingOfGrain('edict','前48年 · 建议与诏令',feeds,
 [['horse','回到贡禹的建议'],['stop','再过四年']],
 '奏议说想减到什么程度。诏令写准许做什么。究竟有多少匹马被减掉，还需要另一种记录。',{calendar:true});
const grainOfficials=[
 'forAgriculture|前54年设仓的办法|本来是要在谷价低时加价买粮，帮助农民。粮贵时再降价卖。',
 'whoArgues|《通鉴》初元五年 · 贡禹等人|皇帝采纳儒臣贡禹等的建议。宫廷饭食减半，养马只求够办公事。',
 'abolish endRecord|两书所记罢免的项目|裁撤多项供奉、机构，最后列到盐铁官和常平仓。',
 'compete|《汉书》食货志 · 谁说的|许多在朝的儒臣认为，盐铁官、北假田官、常平仓都可撤掉，别跟百姓争利。皇帝采纳了。',
 'assist|接着还有救济|调粮接济穷人。后来开销不够，这里只说恢复了盐铁官。',
 'reopenTax|再查元帝纪|永光三年冬，也就是前41年冬，记有恢复盐铁官，没有把恢复常平仓写进去。'
];
readingOfGrain('profit','前44年 · 汉元帝初元五年',grainOfficials,
 [['buy','回到最初设仓'],['aid','罢仓后还有什么'],['horse','再读贡禹减马']],
 '一边是“贡禹等”，一边是“在位诸儒”。没有哪一行把“毋与民争利”单独记在贡禹名下。',{related:[['relief','朝廷还管不管没粮的人']],extra:()=>fromArchive('H081','再往前 · 盐铁之争'),calendar:true});
readingOfGrain('relief','初元五年罢仓与《食货志》的下文',grainOfficials,
 [['stop','再看撤令'],['floods','借邻郡的钱粮'],['buy','原来的常平仓']],
 '《食货志》把许多事连着写在一起。“其后”另起一层，恢复盐铁官的事并不在罢仓当年。',{related:[['profit','当初为农，后来争利']],calendar:true});
readingOfGrain('oneWord','《孟子注疏》与《汉书》食货志赞语',[
 'dogs|《孟子》· 这份经文作“檢”|猪狗吃了人的口粮，却不知管束。路上有饿死的人，却不懂得发粮。',
 'bridle releaseFood|赵氏注|前一句说用法度管束，后一句说打开粮仓赈救。',
 'levyWord|《汉书》食货志的篇末评论|这里提到孟子，写的却是“斂”。这是评论文字，和帝王的诏令有别。',
 'yingShao|应劭读“斂”|任凭猪狗吃掉人的口粮，却不知道用法度约束。',
 'yanShi|颜师古读同一个“斂”|年成好，豆子、谷物很多，猪狗都能吃人的粮。这时候就可以收存。',
 'wangReads|卷末所引王应麟|王应麟说，当时见到的《孟子》写“檢”，《汉书》食货志写“斂”，他赞同后一个字。'
],[['mencius','回到孟子的回答'],['horse','前48年 · 少养吃粟的马'],['buy','前54年 · 加价买粮']],
 '在一边先少消耗，在另一边先收存。两种解释都能拿去对看汉代的事，史书没有说下诏的人是读了这些注解才这样做。',{figure:doubleMeaning,mount:chooseMeaning,related:[['howOld','再看《考证》谈常平仓']]});
readingOfGrain('howOld','正文、小注与另一部书的卷末考证',[
 'barns startStore|《通鉴》与行间小字|正文记边郡筑仓、取名常平仓。旁边小注说从这里开始。',
 'watchYear openGrain|《汉书》较早的例子|李悝先讲察看年成，再讲丰年收下的粮如何在饥年卖出。',
 'remember|《汉书》食货志的赞语|李悝的平籴、桑弘羊的均输和耿寿昌的常平，评论认为都有来历。',
 'wangCites olderMethod|卷末考证所引王应麟|他读古书时把“出”读成减价卖，把“斂”读成加价买，认为这就是常平的做法。',
 'oldWays|王应麟说的古法|他不同意把这个办法的来历只追到耿寿昌。'
],[['smooth','看李悝的办法'],['buy','看边郡的仓']],
 '“始此”是《通鉴》小注，“乃古法”是《汉书》卷末《考证》引述的说法。两句话不能都署作汉代人的原话。',{related:[['oneWord','王应麟为什么留意这个字']],calendar:true});
function abacus(){
 return `<section class="calculation">
  <div class="folioMath"><h4>试一试，粮卖多少钱才够用</h4><p>全家卖掉四十五石。拖动下面的粮价，看还差多少钱。</p></div>
  <div class="accountLine"><span>卖粮所得</span><span>祭祀</span><span>衣裳</span><span>合计</span>
   <b data-income></b><b>−300</b><b>−1500</b><b data-left></b></div>
  <label>每石 <strong data-price>30</strong> 钱<input aria-label="试算每石价格，单位钱" type="range" min="20" max="60" value="30" step="1" id="ricePrice"></label>
  <div class="calcKeys"><button data-fix="30">原价 30 钱</button><button data-fix="40">试试 40 钱</button></div>
  <p data-difference aria-live="polite"></p>
  <small>算式用钱作单位。除原文每石三十钱外，其他价格都是试算。${dProof('eatFive cashSale cashCoat','查这三个数')}</small>
 </section>`;
}
function balance(p){
 const slider=p.querySelector('#ricePrice');
 function update(){
   const n=Number(slider.value),income=n*45,r=income-1800;
   slider.setAttribute('aria-valuetext',n+'钱');
   p.querySelector('[data-price]').textContent=n;
   p.querySelector('[data-income]').textContent=income;
   p.querySelector('[data-left]').textContent=(r>0?'+':r<0?'−':'')+Math.abs(r);
   p.querySelector('[data-difference]').textContent=(n===30?'原文算例':'试算')+'　四十五石卖得 '+income+' 钱，'+(r===0?'收支刚好相抵。':r>0?'还余 '+r+' 钱。':'还差 '+Math.abs(r)+' 钱。');
   for(const b of p.querySelectorAll('[data-fix]'))b.setAttribute('aria-pressed',Number(b.dataset.fix)===n);
 }
 slider.oninput=update;
 for(const b of p.querySelectorAll('[data-fix]'))b.onclick=()=>{slider.value=b.dataset.fix;update()};
 update();
}
function concordance(){
 const labels=['去看失火','途中经过','水旱受灾','开仓发粮'];
 return '<div class="twoBooks"><span></span><b>《史记集解》</b><b>《汉书》</b>'+
    ['Flame','Report','Report','Store'].map((id,i)=>'<span>'+labels[i]+'</span>'+['shi','han'].map(t=>'<button aria-label="'+(t==='shi'?'史记集解':'汉书')+'，'+labels[i]+'，河'+(!i||t==='han'?'内':'南')+'，核对原句" data-witness="'+t+id+'">河<em>'+(!i||t==='han'?'内':'南')+'</em></button>').join('')).join('')+'</div>';
}
const wordSenses=[
 ['应劭','管住眼前的浪费','用规矩管住拿口粮喂猪狗的人。','yingShao','看贡禹怎样劝皇帝减马','horse'],
 ['颜师古','趁丰年存粮','粮食多到拿去喂猪狗，正好可以存起来。','yanShi','看耿寿昌怎样让官仓收粮','buy']
];
function doubleMeaning(){
 return `<div class="twoSenses"><b>狗彘食人之食不知<em>斂</em></b>
 <div class="senseChoices">${wordSenses.map(([name],i)=>`<button data-expound="${i}">${name}怎么读</button>`).join('')}</div>
 <div class="senseMeaning" aria-live="polite"></div><small>借两种解释回看旧事。相似不等于有师承。</small></div>`;
}
function chooseMeaning(p){
 const panel=p.querySelector('.senseMeaning');
 function activate(i){
   const [,title,plain,key,hint,go]=wordSenses[i];
   for(const b of p.querySelectorAll('[data-expound]'))b.setAttribute('aria-pressed',Number(b.dataset.expound)===i);
   panel.innerHTML='<h4>'+title+'</h4><p>'+plain+'</p>'+dProof(key,'查注文')+backToBank(go,hint);
 }
 for(const b of p.querySelectorAll('[data-expound]'))b.onclick=()=>activate(Number(b.dataset.expound));
 activate(0);
}

function seasonNotice(){
 return '<p>横轴每停一处，换一段文字。相邻的两段可能只差一年，也可能隔了几百年。李悝、梁王、汲黯这三处用人名占位，只知道大致先后，不能拿它们去选一年的疆域。要查某一年的政域，可另选年份去天下图。</p>'+
    '<p>李悝为魏文侯算账，梁惠王也叫魏惠王。两段先后参照《通鉴》周纪一、二。书中另记孟子见魏惠王，谈的是怎样让国家得利，不能借那个年份给这场救荒的问答定年。汲黯受命于汉武帝，所读两传都没有给这件事标年。</p>'+
    dProof('dukeLi dukeOrder liangSaid kingOrder','查这两位魏君')+dProof('shiFlame hanFlame','查两书记汲黯');
}
function harvestSources(){
 const s=current(),k=s.bank;
 const area=k==='near'?'长安的位置沿用全图的城市概位。耿寿昌建议买粮的五处只取了河东作例子，车是为说明买粮所画。哪些地方真运了粮、走哪条路，这一段都没写。':
  k==='shiji'||k==='hanshu'?'在这两部书里，河内、河南都是汉代的郡名。火灾写在河内，两书相同。开仓一事两书各有记法。点书名，变的是文字所指的地方。两地的仓库都没有确址。':
  k==='henei'||k==='hedong'?'读图时容易看反。“河东”这个地名，在“河内”西边。两地同在魏的叙述里。遇上河内歉收，王把人迁去河东，却把粮运进河内。“河东凶亦然”只有五个字，换成河东歉收时的方向，是照上句推读。':
  '这里借插画读一段话。左右排开的图画用来比一比做法和处境，画在纸上的位置不表示地点。房屋、农具、车马都是新画的示意，没有照文物复原。';
 const how=k==='near'?dProof('toWest allowWest','查列举五地的原话'):k==='shiji'||k==='hanshu'?dProof('shiFlame shiStore hanFlame hanStore','查火灾和开仓的地名'):k==='henei'||k==='hedong'?dProof('moveBoth otherBank legacyWheat','查人和粮的去向'):chapterLink(sayings[k].study,'读图中这件事的来龙去脉');
 const geo=openingWord(k==='henei'||k==='hedong'?'河东为什么画在左边':'这里画出了什么',area)+how+
   dSection('借洛阳辨方位')+
   '<p>《汉书》说到魏地，连着写了河东、河内。《后汉书》记郡治方位，河东在洛阳西北，河内在洛阳以北。洛阳所在的地方，汉代曾叫河南郡。图中把这些名字拉开，只让人看清大致方向。</p>'+
   dProof('oldWei weiPlaces','查魏和这两地')+dProof('convention hedong nw anyi northOf','查两郡相对于洛阳的方位')+dProof('oneSeat northName southName office luo','查汉代的郡名和洛阳')+
   '<p>这里借用了后来的地理记载。图上的字没有钉在战国某座城，字间距离也不能换成里数。人和牛车只示去向，不复原灾情、迁徙人数和运粮路线。黄河、渭水与山势用的是今天的资料，局部图不画疆界。</p>'+
   manner('现代地势据 NOAA NCEI · ETOPO 2022，15″ surface，CC0。现代河道据 Natural Earth，1∶1000万，公有领域。长安标签据江山时序 JS-S 的西汉行，© 2026 DeanChensj，GPL-3.0。裁切、配色与标注有改动。')+
   dSection('先后怎么排')+seasonNotice()+calendarTrail()+
   '<details class="longNote"><summary>来源与许可原文</summary>'+$('credits').innerHTML+'</details>';
 dPaper('图据与年代','河东与河内',geo,backToBank('henei','梁惠王说的两地')+backToBank('shiji','汉武帝时的火灾')+backToBank('near','五处买粮供京城'));
}
