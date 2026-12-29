'use strict';
// Six attested years on a single frame. Changing the chosen words never moves
// a city. All place strings here are roles, never inferred speaker positions.
const banks=[
 {y:202, reign:'高帝五年', tick:'张良议都', gate:'河渭运粮', first:'in', place:['in','centre'],
  words:'汉高祖 刘邦 娄敬 西汉 关中 定都 定都之争 高祖定都 西汉定都 长安 洛阳 雒阳 洛邑 张良 粮运 关东 渭水 黄河 漕运 京师 委输'},
 {y:-189,reign:'初平元年',tick:'西迁长安',gate:'迁都与迁民',first:'move',place:['move','settle'],
  words:'东汉 献帝 西迁 关中 长安 洛阳 雒阳 董卓 杨彪 百姓 初平'},
 {y:-191,reign:'初平三年',tick:'毛玠献策',gate:'行间的小字',first:'counsel',place:['borrow',''],
  words:'东汉 曹操 毛玠 胡三省 注文 夹注 小注 后事 行间 奉天子 军资 军粮 稼穑 耕种 脩耕植 储粮 张杨 借道 长安 初平 董昭 表荐'},
 {y:-193,reign:'兴平元年',tick:'御前试粥',gate:'太仓与一碗粥',first:'rice',place:['',''],
  words:'东汉 献帝 刘协 兴平 试粥 赈粥 煮粥 五升 三盂 粮食 赈灾 赈济 刘艾 侯汶 太仓 长安 三辅 御前 试量'},
 {y:-194,reign:'兴平二年',tick:'车驾东归',gate:'东归与留驻',first:'outgate',place:['outgate','idea'],
  words:'东汉 献帝 张杨 东归 长安 安邑 河东 河东郡 牛车 负米 大阳 宣平门 七月 甲子 洛阳 雒阳 还洛 兴平'},
 {y:-195,reign:'建安元年',tick:'重回洛阳',gate:'还洛与迁许',first:'enter',place:['','enter','answer'],
  words:'东汉 献帝 张杨 安邑 河东 迎粮 正月 粮运 委输 转运 七月 甲子 还洛 洛阳 雒阳 曹操 杨奉 董昭 鲁阳 许 许下 屯田 枣袛 建安'}
];
const banksAt=new Map(banks.map(b=>[b.y,b]));
const cities=['长安','洛阳','许'];
// The visible quote is always a continuous run of one checked clip.
// Full editorial punctuation and longer readings are in collate.py.
const sayings={};
function diptych(year,entries){
 if(!banksAt.has(year))throw Error('漏记年条');
 const nav=entries.map(row=>row[0]);
 for(const [k,tab,speaker,quote,line,gloss,at,roles,study,link] of entries){
   const clip=ATTIC.clips[quote];
   if(!clip||!clip.q.includes(line)||Object.hasOwn(sayings,k))throw Error('核对引文 '+k);
   sayings[k]={y:year,tab,speaker,quote,line,gloss,at,roles,study,link,nav};
 }
}
diptych(202,[
 ['in','平时供粮','张良劝刘邦选长安','supply','河渭漕輓，天下西給京師','张良看中了长安，可平时给京城送粮，船要往西逆水走。',0,['京城收粮','群臣推荐'],'grainFlow','cargo'],
 ['out','东边有战事','张良劝刘邦选长安','outward','順流而下，足以委輸','东边的诸侯一旦起兵，关中往东运送物资，恰好能顺水走。',0,['顺水东送','群臣推荐'],'grainFlow','cargo'],
 ['arrange','定都以后','《通鉴》五年条','decide','上即日車駕西都長安','刘邦当天选定长安。城还没建好，两年后，皇帝才从栎阳搬进去。',0,['议定西都','另一选址'],'twoMoves','west']
]);
diptych(202,[
 ['centre','娄敬','娄敬回看周朝','centre','諸矦四方納貢職，道里均矣','周朝让诸侯来进贡，选在居中的洛阳很方便。汉朝也能照办吗？',1,['汉可入关','周取居中'],'centreStory','in'],
 ['court','群臣','群臣主张洛阳','courtView','其固亦足恃也','东有成皋，西有崤、渑。群臣觉得，洛阳也守得住。',1,['另一选址','两面有险'],'centreStory','in'],
 ['sides','张良','张良论洛阳','small','田地薄，四面受敵','在张良看来，洛阳地方狭小，四面都可能受攻。',1,['三面可守','四面受敌'],'centreStory','out']
]);
diptych(-189,[
 ['move','董卓','董卓议迁','force','若有前却，我以大兵驅之','董卓想把首都从洛阳迁到长安。百姓不肯走，他说可以派兵赶。',0,['议迁入关','京师百姓'],'changePlace','out'],
 ['settle','杨彪','杨彪答董卓','settle','天下動之至易，安之甚難','杨彪说，惊动天下人容易，想让他们再安定下来就难了。',1,['议迁入关','恐民惊动'],'changePlace','strategy'],
 ['crowd','西迁时','《献帝纪》','forced','董卓驅徙京師百姓悉西入關','百姓被赶着西行，车驾入了长安。董卓自己留在毕圭苑。',0,['车驾入城','百姓西迁'],'crowdWest','rice']
]);
diptych(-191,[
 ['counsel','毛玠献策','毛玠劝曹操','counsel','宜奉天子以令不臣，脩耕植以畜軍資','毛玠劝曹操拥护皇帝，借此号令不听命的人，同时鼓励耕种，备好军粮。',-1,['下文所向',''],'interline','laterGrain'],
 ['credit','行间小注','《通鉴》卷六十小注','scholium','迎天子都許、屯田積穀','小注说，后来定都许、屯田积谷这两件事，最早都是毛玠出的主意。',-1,['借道所向','','小注回看'],'interline','laterMove'],
 ['borrow','曹操遣使','《通鉴》初平三年条','borrow','欲假塗西至長安','曹操派人去见张杨，想借道西去长安。张杨起初没有同意。',0,['欲借道往',''],'westward','againYang']
]);
diptych(-193,[
 ['rice','开仓','《献帝纪》','prepare','出太倉米豆，為飢人作麋粥','长安一带大旱。汉献帝命人从官仓拿出米豆煮粥，还是有许多人饿死。',-1,['方位参照',''],'porridge','crowd'],
 ['try','试粥','《献帝纪》','recreate','親於御坐前量試作麋','献帝怀疑赈济有假，叫人当面量米豆、煮一回。',-1,['方位参照',''],'porridge','survey'],
 ['cups','五升米豆','小注引袁宏纪','measureIt','御前作糜，得滿三盂','史书的小注写，五升米豆煮满了三盂。盂，是这里盛粥的器皿。',-1,['方位参照',''],'cupsOfRice','survey']
]);
diptych(-194,[
 ['outgate','七月东归','《献帝纪》','depart','秋七月甲子，車駕東歸','汉献帝坐车出了长安的宣平门，动身往东走。',0,['出宣平门','所望旧京'],'twoDates','days'],
 ['backRice','负米','《通鉴》记东行','backRice','使數千人負米來貢餉','车驾到了大阳。河内太守张杨派人背米来送。',-1,['已离长安','所望旧京'],'wayBread','welcome'],
 ['stay','渡河','《献帝纪》','pause','夜度河，乙亥幸安邑','夜里渡河，乙亥到了安邑。安邑是河东郡的郡治。',-1,['已离长安','方位起点'],'northWest','winter'],
 ['idea','议还洛阳','《通鉴》记张杨','suggest','謀以乘輿還雒陽，諸將不聽','写到安邑以后，书里才说粮尽。张杨提议回洛阳，诸将没听从。',1,['','所议去处'],'wayBread','welcome']
]);
diptych(-195,[
 ['winter','正月','《献帝纪》','atAny','郊祀上帝於安邑','建安元年正月，皇帝在安邑祭天。',-1,['已离长安','方位起点',''],'northWest','stay'],
 ['welcome','迎粮','《通鉴》记东还','onWay','張楊以糧迎道路','还洛途中，张杨带粮迎接。上一年也有他送米的记载。',1,['','所归之地','杨奉称有粮'],'wayBread','backRice'],
 ['enter','七月还洛','《献帝纪》记还洛','arrive','秋七月甲子，車駕至洛陽','皇帝的车驾到了洛阳。百官拨开荆棘，在墙边栖身。',1,['','车驾已至','杨奉称有粮'],'arrival','days'],
 ['none','州郡转运','《通鉴》记还洛','starve','委輸不至，羣僚飢乏','回到洛阳，各州郡握有重兵，送给朝廷的物资却没到。',1,['','群僚乏粮','杨奉称有粮'],'arrival','cargo']
]);
diptych(-195,[
 ['letter','给杨奉的信','董昭代曹操写信','resource','今吾有糧，將軍有兵','信里曹操自称有粮，称杨奉有兵，提议彼此接济。',-1,['','朝廷乏粮','杨奉所指'],'inLetter','promise'],
 ['answer','杨奉读后','杨奉对诸将说','agree','有兵有粮，國家所當依仰也','杨奉说，兖州诸军就在许，有兵有粮，朝廷该靠他们。',2,['','群僚乏粮','有兵有粮'],'inLetter','promise'],
 ['store','许下屯田','《通鉴》追叙','farming','募民屯田許下','曹操听从枣袛的建议，在许附近招人种田。',2,['','还洛乏粮','募民屯田'],'supplyBase','earlierAdvice']
]);
diptych(-195,[
 ['promise','对杨奉','董昭拟给杨奉的说辞','excuse','欲車駕暫幸魯陽','董昭打算告诉杨奉，洛阳没粮，皇帝想暂去鲁阳。那里靠近许，运粮方便。',2,['','说京中无粮','近鲁阳'],'plans','strategy'],
 ['strategy','对曹操','董昭劝曹操','strategy','惟有移駕幸許耳','董昭担心诸将不肯听命，主张把皇帝迁到许。',2,['','诸将难制','主张迁来'],'plans','store'],
 ['moved','所迁','《献帝纪》','toXu','庚申，遷都許','史书把两件事分开写。使者去见杨奉，车驾迁往许。',2,['','离开洛阳','迁都于此'],'plans','store']
]);
const readingsTogether={
 cargo:{match:'委输',a:'out',b:'none',anchor:['足以委輸','委輸不至'],note:['张良设想','还洛所记'],stamp:['前202','196']},
 days:{match:'七月甲子',a:'outgate',b:'enter',anchor:['車駕東歸','車駕至洛陽'],note:['出宣平门','回到洛阳'],stamp:['195','196']}
};
// A third quotation appears only when the speaker actually names Xu or
// the account places cultivation there. Never use the letter as an address.
const marginVerses=[['192年','欲假塗','借道所向'],null,['196年','都許','小注回看']];
const cityVerses={
 in:['前202年','西給京師','张良设想'],
 none:['196年','委輸不至','还洛所记'],
 answer:['196年','有兵有粮','杨奉所说'],
 store:['196年条','屯田許下','史家追叙']
};
const sideReadings=s=>!s.echo&&['none','answer','store'].includes(s.bank)?
 ['in','none',s.bank==='store'?'store':'answer']:null;
const bankLinks={
 laterGrain:['store','四年后 · 再读军粮'],laterMove:['strategy','四年后 · 谁劝迁许'],
 earlierAdvice:['counsel','四年前 · 毛玠献策'],againYang:['backRice','195 年 · 又见张杨'],
 winter:['winter','次年正月 · 安邑'],stay:['stay','上一年 · 夜渡河'],backRice:['backRice','195 年 · 张杨送米'],
 promise:['promise','董昭 · 迁往何处'],store:['store','许 · 军粮从哪来'],
 west:['move','190 年 · 又议西迁'],in:['in','长安 · 西给京师'],out:['out','前202 年 · 东制诸侯'],
 strategy:['strategy','196 年 · 再议迁都'],settle:['settle','190 年 · 杨彪之忧'],
 rice:['rice','194 年 · 开仓赈粥'],crowd:['crowd','190 年 · 西入关'],none:['none','洛阳 · 州郡转运'],
 survey:['survey','39 年 · 光武度田'],welcome:['welcome','196 年 · 张杨迎粮'],idea:['idea','195 年 · 张杨献议']
};
const isBank=s=>!!(s?.bank&&Object.hasOwn(sayings,s.bank)&&sayings[s.bank].y===s.y&&!s.open&&!s.roll&&!s.pin&&!s.strand);
// Retain the reader's own choice at each stop while the local map is open.
// The two overlaid readings borrow the frame; they never overwrite a chosen
// line merely by passing through that year. Nothing is written to storage.
const titlesAtStop={
 credit:'行间小注',borrow:'借道长安',
 centre:'娄敬论周',court:'群臣议都',sides:'四面受敌',out:'诸侯有变',arrange:'定都以后',
 settle:'杨彪劝阻',crowd:'百姓西迁',try:'量米试粥',cups:'五升三盂',
 backRice:'负米来送',idea:'张杨议归',stay:'停在安邑',winter:'正月安邑',welcome:'张杨迎粮',none:'委输不至',letter:'代拟书信',
 answer:'有兵有粮',promise:'拟说鲁阳',strategy:'董昭议许',moved:'迁都许',store:'许下屯田'
};
const briefLabels={
 in:'议都',centre:'说周',court:'群臣',sides:'四面敌',out:'有变',arrange:'定都',
 move:'西迁',settle:'劝阻',crowd:'迁民',counsel:'献策',credit:'小注',borrow:'借道',
 rice:'试粥',try:'试量',cups:'三盂',outgate:'东归',backRice:'负米',stay:'安邑',idea:'议归',
 enter:'还洛',winter:'正月',welcome:'迎粮',none:'未至',letter:'代笔',answer:'论粮',store:'屯田',
 promise:'鲁阳',strategy:'议许',moved:'迁许'
};
const savedAt=(s,i)=>s.earmarks?.[keyOfStop(itinerary[i])]||itinerary[i].first;
const stopTag=(s,i)=>titlesAtStop[savedAt(s,i)]||itinerary[i].tick;
function heldReach(s){
 return isBank(s)?{key:s.bank,echo:s.echo,cam:{...s.riverCam},earmarks:{...s.earmarks}}:s.resumeReach;
}
function rememberedHere(s){
 const saved=s.resumeReach,b=banksAt.get(s.y);
 if(!saved||!b)return null;
 return sayings[saved.key].y===s.y?saved.key:saved.earmarks[keyOfStop(b)]||null;
}
function bankState(k=firstView,s={},echo=''){
 const y=sayings[k].y;
 const inherit=isBank(s)||s.y===y&&!s.open&&!s.strand&&!s.roll&&!s.pin;
 const earmarks={...(isBank(s)?s.earmarks:s.resumeReach?.earmarks)};
 if(!echo)earmarks[sayings[k].crop||y]=k;
 const atlasSeat=isBank(s)?s.atlasSeat:s.y!=null?{y:s.y,...cameraOf(s)}:null;
 return {...blank(y),...(inherit?cameraOf(s):{}),bank:k,ready:true,echo,earmarks,atlasSeat,
   ...(y==null?{loupe:null}:{}),riverCam:isBank(s)&&s.riverCam?{...s.riverCam}:{lon:110.94,lat:34.53,z:1}};
}
function addressOfBank(s){
 if(sayings[s.bank].crop)return '#harvest/'+s.bank;
 const first=banksAt.get(s.y).first;
 return '#'+addressYear(s.y)+'/rivers'+(s.bank!==first||s.echo?'/'+s.bank:'')+(s.echo?'/'+s.echo:'');
}
function entryForBank(h){
 if(!h||h==='#')return {...blank(HOME),ready:true};
 const word=h.match(/^#harvest\/([a-zA-Z]+)$/)?.[1];
 if(word&&Object.hasOwn(sayings,word)&&sayings[word].crop)return bankState(word);
 const m=/^#((?:ad)?[1-9]\d{0,3})\/rivers(?:\/([a-zA-Z]+))?(?:\/(cargo|days))?$/.exec(h);
 if(!m)return null;
 const b=banksAt.get(fromDateCode(m[1]));
 if(!b||b.id)return null;
 const k=m[2]&&Object.hasOwn(sayings,m[2])&&sayings[m[2]].y===b.y?m[2]:b.first;
 const pair=readingsTogether[m[3]];
 return bankState(k,{},pair&&[pair.a,pair.b].includes(k)?m[3]:'');
}
