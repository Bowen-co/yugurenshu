'use strict';
function backToBank(k,label,echo=''){
 return `<button type="button" class="edgeWord" data-bank="${k}" data-echo="${echo}">${icon('map')}${label}</button>`;
}
function basisButton(label){
 return `<button type="button" class="edgeWord" data-basismap="true">${icon('book')}${label}</button>`;
}
// Normalization is only for finding a passage. Every stored offset points
// into one unaltered excerpt; no search crosses an editorial ellipsis.
const shoreForms=Object.fromEntries('輓挽輸输順顺駕驾櫟栎矦侯貢贡徳德竊窃皐皋澠渑䜟谶饒饶廟庙園园動动驅驱詣诣滄沧慮虑歩步騎骑冦寇倉仓飢饥試试勑敕滿满頓顿頭头輿舆餉饷擁拥彊强採采暫暂轅辕監监棗枣闗关宮宫爲为糧粮東东讖谶檢检斂敛糴籴糶粜禹禹賤贱賈贾歲岁嵗岁貴贵斈学應应顏颜師师倉仓豐丰榖谷穀谷馬马鹽盐鐡铁鐵铁貧贫萬万夀寿壽寿災灾國国內内彘彘'.match(/../gu).map(t=>[...t]));
function shoreKey(s){return Array.from(s,c=>shoreForms[c]||c).join('')}
function sourceHits(q){
 if(Array.from(q).length<2)return '';
 const printed=new Set(),rows=[];
 for(const [chapter,{title,records}] of Object.entries(chapters)){
   for(const [group] of records)for(const id of group.split(' ')){
     if(printed.has(id))continue;
     printed.add(id);
     const clip=ATTIC.clips[id],raw=clip.q,r=concordanceText(raw);
     const found=offsets({...r,key:shoreKey(r.key)},q);
     if(!found)continue;
     const {a,z}=found,excerpt=esc(raw.slice(0,a))+'<mark>'+esc(raw.slice(a,z))+'</mark>'+esc(raw.slice(z));
     const loc=ATTIC.books[clip.id].name+({注:' · 注',疏:' · 疏文',赞:' · 赞',考证:' · 考证'}[clip.kind]||'');
     rows.push(`<button type="button" class="findShore" data-readbank="${chapter}" data-hit="${id}" data-start="${a}" data-end="${z}">
       <small>${loc}　·　${title}</small><span>${excerpt}</span></button>`);
   }
 }
 if(!rows.length)return '';
 const later=rows.length>3?`<details><summary>再看其余 ${rows.length-3} 处原文</summary>${rows.slice(3).join('')}</details>`:'';
 return `<div class="shoreResults">${rows.slice(0,3).join('')}${later}</div>`;
}
function locateQuote(part,hit){
 const id=hit.hit;
 if(!Object.hasOwn(ATTIC.clips,id))return;
 const quote=part.querySelector(`.inkQuote[data-witness~="${id}"]`);
 if(!quote)return;
 const keys=quote.dataset.witness.split(' ');
 const shift=keys.slice(0,keys.indexOf(id)).reduce((x,k)=>x+ATTIC.clips[k].q.length+' …… '.length,0);
 const text=quote.textContent,a=shift+Number(hit.start),z=shift+Number(hit.end);
 if(!(0<=a&&a<z&&z<=text.length))return;
 const mark=document.createElement('mark');
 mark.textContent=text.slice(a,z);
 quote.replaceChildren(text.slice(0,a),mark,text.slice(z));
 quote.focus({preventScroll:true});
 const paper=part.closest('#paper');
 paper.scrollTop+=mark.getBoundingClientRect().top-paper.getBoundingClientRect().top-Math.min(117,paper.clientHeight*.34);
}
function searchBanks(query,dates){
 if(!query)return '';
 const q=shoreKey(query),includes=t=>shoreKey(token(t)).includes(q);
 const results=findHarvest(q,dates,includes);
 for(const b of banks){
   if(q==='许'&&b.y!==-195&&b.y!==-191)continue;
   const options=Object.keys(sayings).filter(k=>sayings[k].y===b.y);
   const hits=options.filter(k=>{
     const v=sayings[k];return [v.line,v.speaker,v.tab,v.gloss,ATTIC.clips[v.quote].q].some(includes);
   });
   if(!hits.length&&!dates.includes(b.y)&&!['关河',b.tick,b.gate,...b.words.split(' ')].some(includes))continue;
   const k=b.y===202&&['定都','定都之争','高祖定都','西汉定都'].includes(q)?'in':
      b.y===-191&&['许','夹注','小注','注文','胡三省','后事','屯田','都许','迎天子'].includes(q)?'credit':
      b.y===-191&&['董昭','张杨','河内','长安','西至长安','借道','表荐'].includes(q)?'borrow':
      ['洛阳','雒阳','洛邑'].includes(q)&&b.y===202?'centre':
      (['洛阳','雒阳'].includes(q)&&b.y===-189)?'settle':
      (['洛阳','雒阳'].includes(q)&&b.y===-194)?'idea':
      ['试粥','试量','量米'].includes(q)&&b.y===-193?'try':
      (['五升','三盂','袁宏','刘艾'].includes(q)&&b.y===-193)?'cups':
      (['张杨','负米','大阳'].includes(q)&&b.y===-194)?'backRice':
      (['张杨','迎粮'].includes(q)&&b.y===-195)?'welcome':
      ['安邑','河东','河東','河东郡','河東郡'].includes(q)&&[ -194,-195].includes(b.y)?(b.y===-194?'stay':'winter'):
      (b.y===-195&&['鲁阳','魯陽','董昭','迁许'].includes(q))?'promise':
      b.y===-195&&['許','许','曹操','楊奉','杨奉','有兵有粮'].includes(q)?'answer':
      (['委输','委輸'].includes(q)&&b.y===202)?'out':hits[0]||b.first;
   results.push(backToBank(k,displayYear(b.y)+'　'+(b.y===-191?(k==='borrow'?'曹操遣使':k==='credit'?'小注回看许':'毛玠献策'):b.gate)));
 }
 return (results.length?'<div class="hearingResults">'+results.join('')+'</div>':'')+sourceHits(q);
}
function connectBanks(){
 for(const el of [$('bookmarks'),$('paper'),$('waterKey')])el.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b||e.defaultPrevented||scale.busy()||reach.busy())return;
   if(b.dataset.basismap){readTerrain();return}
   if(b.dataset.readbank){readPassage(b.dataset.readbank,b.dataset);return}
   if(b.dataset.bank){
     const from=current(),fold=el===$('bookmarks')?from.resumeReach:null;
     reader.close();
     if(fold&&sayings[fold.key].y===from.y){
       const again=bankState(fold.key,from,fold.echo);
       showNext({...again,riverCam:{...fold.cam},earmarks:{...fold.earmarks}});
     }else reach.choose(b.dataset.bank,b.dataset.echo||'',false);
     if(!e.detail)reach.focusPart();
   }
 });
}
// The editorial argument is deliberately one click deeper than the map.
// Each paragraph has a continuous source target; note material is separate.
const chapters={
 grainFlow:{
   tag:'前202年 · 《通鉴》卷十一',title:'粮船往哪边走',
   opening:'在长安看这条河，向西走得逆水，向东走就顺水。张良把两个方向都算进了定都的理由。',
   records:[
    ['supply','张良 · 安定时','天下安定，利用黄河、渭水漕运，往西供应京师。'],
    ['grain','小注把“西”说得更具体','关东的粮食从黄河转入渭水，再逆流运到长安。','关东是一片地方。图上有洛阳，书里却没有指定从洛阳装船。'],
    ['faces','张良 · 先说怎么守','凭三面的地势守住关中，腾出东面来制约诸侯。'],
    ['outward','他接着说到有变时','一旦诸侯有变，就可以顺水往下游运送物资。','委输，转运物资。这里向东读，依据是上句“東制諸侯”和河渭的走向。送到哪一处、运什么、运了多少，句中都没说。']
   ],
   close:'同一处河道，安定时用来往京师收粮，有变时用来把物资送出去。张良说出了两种用处，至于哪一回真有船出发，得另找记载。',
   links:[['arrange','两次写迁都'],['none','把两处委输放回图上','cargo'],['centre','换到洛阳读']]
 },
 twoMoves:{
   tag:'前202、前200年 · 《通鉴》卷十一',title:'两次写迁都',
   opening:'只读高帝五年这一句，很容易把当天定下的都城，当成当天住进的城。',
   records:[
    ['decide','高帝五年 · 前202年','皇帝当天就定下西都长安。这个“定”字，参照下文来读。'],
    ['toChang','高帝七年 · 前200年','皇帝从栎阳迁都长安。'],
    ['reside','七年条下的小注','先前虽然听从娄敬、张良，定意在关中建都，城还没建好，仍住栎阳。现在未央宫建成，才从栎阳迁往长安。']
   ],
   close:'图上把长安写成“议定西都”。这几句能帮助区别决定与迁入，不能复原皇帝两年间的每一处住所。',
   links:[['in','回看张良的话'],['move','190年 · 又有人要西迁']]
 },
 centreStory:{
   tag:'前202年 · 《通鉴》卷十一',title:'站在洛阳，往四面看',
   opening:'路从四面通到这里。来的是进贡的人、来攻的兵，还是刚从战乱里活下来的百姓，议论就各有轻重。',
   records:[
    ['centre','娄敬讲周人营建洛邑','周人觉得洛邑在天下正中，从四方来进贡，路程均衡。'],
    ['peril','娄敬紧跟的一句','有德容易成王，无德也容易灭亡。'],
    ['asZhou grief','他的眼光又回到刘邦身上','眼下哭声未停，受伤的人还没起来，怎么能自比周成王、康王的时候？','这是娄敬向刘邦说的周事。不能当成周人亲述的选址记录。'],
    ['defend','娄敬的主张','进关建都，即使关山以东生乱，也有秦的旧地可守。'],
    ['courtView','群臣看洛阳','东有成皋，西有崤山、渑池，背靠黄河，面向伊水、洛水，足以凭这些地势自保。'],
    ['small','张良同意前半句','洛阳确实有这些险要，可是地方小，田地薄，四面都可能有敌人，用兵不便。']
   ],
   close:'娄敬和张良都赞成入关。一个问战后的汉还能不能照周的样子办，一个算兵粮要怎样送。即使选了同一座城，理由也不同。',
   links:[['out','从长安朝东看'],['settle','190年 · 再谈百姓']]
 },
 changePlace:{
   tag:'190年 · 《通鉴》卷五十九',title:'仍然往西，这次搬谁',
   opening:'张良设想把粮往西运。董卓也说起高祖定都关中。轮到董卓议迁，住在洛阳的人怎么办？',
   records:[
    ['levy','初平元年 · 正月','关东州郡起兵讨董卓。'],
    ['threat','史书记他想避开什么','关山以东兵势强盛，董卓想迁都避开。','“山东”指关山以东，读成今天的山东省就太窄了。'],
    ['invoke omen','董卓当众说的理由','董卓先数高祖和光武以来各有多少世，又引谶书，主张迁长安，顺应天意人意。','这里有明白的援引，仍没有说他采用过张良的运粮方案。'],
    ['plenty','他也算关中的物产','董卓说，关中富饶，秦国凭这一点才吞并六国。'],
    ['uproot','杨彪不放心的是另一件事','突然舍弃宗庙园陵，会惊动百姓，怕要闹得像粥锅沸腾。'],
    ['force','董卓的回答','谁要是迟疑不走，我就用大军驱赶，赶到海边都行。'],
    ['settle','杨彪答董卓','惊动天下很容易，让天下安定很难，请仔细考虑。']
   ],
   close:'“可以赶走”和“能够安顿”落在同一群人身上。用关中能否防守来回答，还少算了一件事。',
   links:[['crowd','百姓后来怎样了'],['out','前202年 · 张良所说的有变'],['strategy','196年 · 又要迁都']]
 },
 crowdWest:{
   tag:'190年 · 本纪与编年',title:'西行的人里，少了董卓',
   opening:'把“迁都长安”拆开看。皇帝、百姓、下令的董卓，史书用了三个不同的动词。',
   records:[
    ['forced','《献帝纪》· 驱徙与留屯','董卓把京城百姓赶着往西入关，自己留屯毕圭苑。'],
    ['imperial','《献帝纪》· 车驾入城','三月，皇帝到了长安，住进未央宫。','不能把这个入城日也安在所有百姓头上。'],
    ['ashes','《献帝纪》· 再看洛阳','董卓焚烧洛阳的宫庙和民居。'],
    ['cost','《通鉴》· 西迁途中','步骑驱赶，人群彼此踩踏，又遭饥饿和劫掠，路上满是尸体。']
   ],
   close:'图上能落下两座城。至于被驱赶的百姓走了哪些路，书里没有逐段记下。这里留下“入关”和“入城”的区别，也留下杨彪担心的代价。',
   links:[['settle','回到杨彪的顾虑'],['borrow','192年 · 谁想往西走'],['rice','194年 · 赈粥']]
 },
 interline:{
   tag:'初平三年条 · 《通鉴》卷六十',title:'“许”字落在谁的笔下',interline:true,
   opening:'先从右到左，只读大字。“畜军资”后面接的是“如此”。两行小字恰好夹在中间。',
   records:[
    ['maosays','毛玠对曹操说','天下分崩，天子辗转，百姓荒了生计，挨饿流亡。官府连一年的储备也没有，百姓也无从安居，难以持久。'],
    ['counsel goodEnd','把大字接起来读','尊奉天子，号令不肯臣服的人。让人耕种，储备军需。这样一来，才有希望成就霸业。','本句与下句间隔着小注、换叶标记。图上没有标毛玠说话的位置。'],
    ['scholium','回头读小字 · 卷首题胡三省音注','小注说，曹操能扫平群雄，靠的是迎天子定都许、屯田积粮。这两件事，最初都是毛玠出的主意。','正文这段议论里还没有“许”。把后来的事读回前一段话里，是作注者的判断。'],
    ['borrow','192年条 · 接下来的地名','曹操采纳了毛玠的话。他派人去见河内太守张杨，想借路向西到长安。'],
    ['strategy toXu','196年 · 谁提出了许','《通鉴》里，向曹操提出把皇帝迁往许的是董昭。《献帝纪》在这一年记“迁都许”。'],
    ['enlist farming','同年条下 · 谁提出屯田','《通鉴》记枣袛请设屯田，曹操听从，许附近募民耕作。','这段有追叙。屯田的成效不能全算在这一年。']
   ],
   close:'把“奉天子”和“耕植”一同说出来，跟指明把天子迁到哪个城、请设哪项制度，算不算同一种功劳？小注把两件事的发端归给毛玠。四年后的正文，让我们看见了董昭和枣袛。从这几段里，看不出三人是否商量过。',
   links:[['counsel','只读大字'],['credit','把小注放回图上'],['borrow','正文提到的长安'],['strategy','196年 · 董昭说许'],['store','196年条 · 枣袛请屯田']]
 },
 westward:{
   tag:'192、195、196年 · 《通鉴》三卷',title:'同一个名字，先后站在三件事里',
   opening:'先看192年，曹操为了借道，派人去找谁。再翻到车驾东归，“张杨”两字又出现了。',
   records:[
    ['borrow','192年 · 曹操遣使','曹操采纳了毛玠的建议，派人去见河内太守张杨，想借道西去长安。','河内太守是官职，“欲”说的是打算。'],
    ['respond report','董昭劝张杨','张杨起初没有同意。董昭劝他说，应该让曹操的奏事上达朝廷，还要上表举荐他。'],
    ['reportSent','张杨后来做的事','张杨于是传达了曹操的奏事，又上表举荐了曹操。','能送到的是奏事。不能把“通”读成天子已经被迎来。'],
    ['backRice','195年 · 车驾东归途中','皇帝到了大阳。书里又记河内太守张杨，这次他派人背米来送。'],
    ['onWay','196年 · 迎粮','杨奉、韩暹奉皇帝东还，张杨带粮迎接。','这里的张杨与杨奉同时出现。请留意两个“杨”各在名字的哪一端。']
   ],
   close:'曹操想借路往西去，张杨替他递了奏事。天子往东回来，书里又记张杨送米。米从哪里运来，跟当年的请托有没有关系，原文都没交代。',
   links:[['credit','同年 · 小注回看许'],['backRice','195年 · 张杨送米'],['welcome','196年 · 迎在路上'],['letter','另一位 · 杨奉']]
 },
 porridge:{
   tag:'194年 · 《后汉书》卷九',title:'下令出粮，离吃进嘴还有多远',
   opening:'太仓已经出了米豆。一天天过去，人还在成批死去。献帝想知道，米豆变成粥，中间出了什么事。',
   records:[
    ['famine','三辅','京畿一带大旱。','三辅是区域。图上只留两个熟悉的城名作参照。'],
    ['prepare','命令','献帝让侍御史侯汶从太仓取出米豆，给挨饿的人煮粥。'],
    ['doubt','出粮以后','日子一天天过去，仍有许多人死去。献帝怀疑救济发放有假。'],
    ['recreate','御座前','他亲自在御座前量着试煮了一回，才知道所报不实。','没有根据“御坐前”去定位某一座宫殿。']
   ],
   close:'只有出粮的命令，还不知道饥民吃到多少。几升米豆能煮出几盂粥，给了献帝另一种核对办法。',
   links:[['cups','小注里有两个数'],['survey','39年 · 另一回核对']]
 },
 cupsOfRice:{
   tag:'194年 · 《献帝纪》与小注',title:'五升，三盂',
   opening:'正文只写试做。往小字里看，量的是什么，收得多少，才具体起来。',vessels:true,
   records:[
    ['recreate','本纪正文','献帝在御座前试量煮粥，才知道不实。'],
    ['measureIt','小注引袁宏纪','侍中刘艾取了五升米豆，在皇帝面前煮成满满三盂粥。'],
    ['reportIt','小注所引诏语','五升米豆能得三盂粥，为什么人还困顿成这样？'],
    ['remedy','再回本纪正文','官员请求收押侯汶核实。献帝说不忍交付法办，杖打五十。书里说从此很多人得救。']
   ],
   close:'没有粥的浓稠、每人的份量、每天实发的数目。五升和三盂能让人起疑，算不出谁少发了几口。',
   links:[['survey','从查米豆回到查田亩'],['outgate','195年 · 离开长安']]
 },
 twoDates:{
   tag:'195、196年 · 两个七月',title:'同写甲子，一处出，一处至',
   opening:'两条都写着“秋七月甲子，车驾”。把年目遮住，很容易将它们读成同一天。请留意门与城。',
   records:[
    ['depart','195年 · 《献帝纪》','七月甲子，皇帝的车驾往东归去。'],
    ['gateOut','同年同日 · 《通鉴》','车驾出宣平门。'],
    ['gateAt','门在哪座城 · 行内小注','宣平门在长安城东面，向东出的城门中最靠北。'],
    ['pause','本年再见 · 《献帝纪》','夜里渡河，乙亥这一天到了安邑。','地图只借《郡国志》标出在洛阳的哪一面。'],
    ['suggest','《通鉴》到安邑之后才记','张杨从野王来，想奉皇帝还洛阳，诸将没听从。'],
    ['atAny','196年正月 · 《献帝纪》','建安元年正月，在安邑郊祭上帝。'],
    ['arrive','196年七月 · 《献帝纪》','又是秋七月甲子，车驾到了洛阳。'],
    ['atLuo','对看《通鉴》','这次写“至雒陽”。本版图上把雒阳与洛阳合看。']
   ],
   close:'东归说的是方向。下一年写到“至”，才可把车驾放在洛阳。两书此处读来相合，不据干支推算途中天数。',
   links:[['outgate','在图上看两处甲子','days'],['stay','安邑在哪一面'],['none','到洛阳之后']]
 },
 northWest:{
   tag:'195、196年 · 本纪与郡国志',title:'名字里有个东，得先看站在哪里',
   opening:'在长安说东归，是往东去。换到洛阳看，车驾中途到过的河东郡治却在西北。没有一个“东”字能替你定下方位的起点。',
   records:[
    ['pause','兴平二年 · 《献帝纪》','夜里渡河。乙亥，到了安邑。'],
    ['oxCart','《通鉴》同年','皇帝坐着牛车到了安邑。'],
    ['convention','《郡国志》的凡例','各郡列出的县名里，写在头一个的，就是郡的治所。'],
    ['hedong anyi','把凡例用在河东郡','“二十城”与户口数后面，第一个县名是安邑。','点原句看夹在“河东郡”和“安邑”之间的字。户口数不拿来作献帝时的统计。'],
    ['nw','河东郡下的小注','从雒阳看，在西北，书中记五百里。图上以洛阳为起点，只读“西北”。','这是借地志读方位，未把汉里折算成地图上的距离。扇形的弧长没有史料含义。'],
    ['atAny','建安元年正月 · 《献帝纪》','到下一年正月的记载，皇帝在安邑祭天。'],
    ['arrive','同年七月 · 《献帝纪》','这一回才记到洛阳。']
   ],
   close:'洛阳用图上的概位。安邑借郡治和方向标在罗盘上。两地之间怎样走、在哪儿渡河，图没有替史书补出来。',
   links:[['outgate','195年 · 回到出门那天'],['enter','196年 · 车驾至洛阳'],['backRice','负米在什么时候']]
 },
 wayBread:{
   tag:'195、196年 · 《通鉴》两卷',title:'两次写到张杨送粮',
   opening:'两度送粮之间，书中还有一句“粮谷尽”。先把记载按行次摆好，就能看出哪一种解释太满。',
   records:[
    ['gateOut','195年七月 · 卷六十一','先写车驾出宣平门。'],
    ['backRice','后来到了大阳','河内太守张杨派人背米来送。数千人是书里的说法。','“河内”是张杨任官的郡，“大阳”是车驾到过的地方。未记米从哪一处来。'],
    ['oxCart','同卷下一句','皇帝乘牛车到安邑。'],
    ['emptyGrain','到安邑条之后','不久，粮食耗尽，宫人只得吃蔬菜水果。','这说的是宫人的处境。不能拿它当作某座城全部断粮的记录。'],
    ['suggest','再接一句','张杨从野王来朝，打算奉皇帝还洛阳。诸将没听从。'],
    ['onWay','196年 · 卷六十二','杨奉、韩暹奉皇帝东还，张杨带粮迎接。'],
    ['starve','同卷，回到洛阳之后','州郡的转输没有到，群臣困于饥饿。']
   ],
   close:'送到眼前一回、沿途够吃、到京后还有得吃，分别需要什么，不能拿同一句“有人送粮”回答。两年条下各有一笔，也不能据此算出实际总共送过几次。',
   links:[['stay','当年 · 从洛阳看安邑'],['welcome','次年 · 道上迎粮'],['none','还洛以后 · 州郡转运']]
 },
 arrival:{
   tag:'196年 · 还洛',title:'有人送粮，怎么又说粮没到',
   opening:'在同一卷里，两件事都写了。先看是谁送的，再看缺的是谁的供给。',
   records:[
    ['onWay','《通鉴》· 在路上','杨奉、韩暹奉帝东还，张杨带粮到路上迎接。','张杨与杨奉是两个人。这里也没有给出送粮的确切地点。'],
    ['arrive','《献帝纪》· 秋七月','皇帝的车驾到了洛阳。'],
    ['weeds','《献帝纪》紧接着记','宫室烧尽，百官拨开荆棘，依着残墙栖身。'],
    ['starve','《通鉴》· 还洛后','各州郡都握有重兵，转运给朝廷的物资却没到，官员们都在挨饿。'],
    ['hunger glean','《献帝纪》· 谁在找吃的','本纪也记州郡委输不至。尚书郎以下的官员要自己出去采野生谷物。']
   ],
   close:'一个人迎到路上，解的是途中之需。坐镇京城，靠的是州郡接着送来。第二件事办不到，不能抹掉第一件。',
   links:[['none','放回两处委输','cargo'],['answer','许 · 杨奉说这里有粮'],['idea','上一年张杨的提议']]
 },
 inLetter:{
   tag:'196年 · 《通鉴》卷六十二',title:'写信的、信里的、读信的',
   opening:'信里只有一个“吾”。认出代笔人，再看收信人指向地图上的哪一处。',letter:true,
   records:[
    ['ghost','代笔 · 董昭','董昭看杨奉兵马最强、盟友又少，便代曹操写信给他。'],
    ['resource','信里的“吾” · 曹操','如今我有粮，将军有兵。两边拿出对方缺的东西，就能互相接济。'],
    ['agree','读信 · 杨奉','杨奉很高兴，告诉诸将，兖州诸军就在近旁的许，有兵有粮，朝廷应当依靠他们。','把地名“许”说出来的是杨奉。图上的字只落在他提到的地方，没有给写信、收信标地址。'],
    ['starve','前面还洛那一条','州郡握兵，转输却没到，朝臣正在挨饿。'],
    ['supply','回看前202年 · 张良议都','安定时，张良设想从东往西运粮，供给京师。','长安题的是张良的设想，洛阳题的是还洛后朝廷的处境，许题的是杨奉的判断。']
   ],
   close:'张良的话里，天下把粮送给京师。到了这封信里，“我有粮”成了和别人谈联手的条件。读信的人又拿粮和兵来判断，朝廷可以靠谁。',
   links:[['promise','再看董昭如何说迁都'],['in','前202年 · 谁供给京师'],['none','洛阳 · 哪些粮没到']]
 },
 plans:{
   tag:'196年 · 《通鉴》卷六十二',title:'同一个董昭，说出两个地名',
   opening:'对曹操，他要定一件大事。说到杨奉，他要让人先放下心。两处提粮，作用也不同。',
   records:[
    ['audience strategy','董昭向曹操建议','曹操问怎么办。董昭说诸将各有心思，未必服从，留在这里辅政不便，只有请天子移驾到许。'],
    ['resist','他知道再迁的代价','朝廷辗转这么久，刚回旧京，远近都盼着安定。再迁一次，难合众人心意。'],
    ['consent','曹操担心杨奉','这正是我的本意。只是杨奉就在附近，兵又精锐，会不会碍事？'],
    ['excuse','董昭拟让使者对杨奉说','就说京城没有粮，想请天子暂时去鲁阳。鲁阳离许近，转运方便些。','“欲”和“暂”都要留下。这里的鲁阳只在拟议的说辞中，不能在地图上添一站。'],
    ['buyTime','还在对曹操说','等使者来去，我们已有时间定计，杨奉还能碍什么事？'],
    ['send','《通鉴》所记随后行动','曹操同意，当即派人去见杨奉。庚申，车驾出了轘辕，迁都许。'],
    ['toXu','对读《献帝纪》','本纪的用字很短，庚申，迁都许。']
   ],
   close:'“京城没粮”和“诸将未必听命”可以同时成立。董昭把哪一点说给谁听，改变了这番话的用处。书里没有转述使者见到杨奉后到底怎样说。',
   links:[['letter','回到董昭代写的信'],['store','许附近的屯田'],['settle','190年 · 杨彪也担心再迁']]
 },
 supplyBase:{
   tag:'196年条下 · 《通鉴》卷六十二',title:'许，从靠近粮食到就地种粮',
   opening:'杨奉先说这里有粮。再向同卷后面翻，许附近还出现了另一种办法。',
   records:[
    ['agree','杨奉说许','有兵有粮，朝廷应该依靠他们。'],
    ['starve','还洛后 · 朝廷的处境','转运来的物资没有到，官员们在挨饿。','这里的“没有到”，不能直接当作实行屯田的原因。'],
    ['enlist','枣袛的提议','羽林监枣袛请设屯田，曹操听从。','人名用本转录的字形。'],
    ['farming','怎么做','在许附近募集百姓屯田。书里记得谷百万斛，随后州郡照例设田官。'],
    ['stores','史家的回顾','书中把各地积谷、少了远运的劳苦，与曹操后来征伐兼并联系起来。','“皆满”“无运粮之劳”是概括性的说法。没有各年账簿可核，不能说迁都当日就有这番收成。'],
    ['supply','再看前202年的长安','张良谈安定时，设想沿河渭向西供京。']
   ],
   close:'在长安读到的是怎样借水运，在许读到的是怎样在用粮的地方附近组织生产。屯田一段放在这一年条下，收成和影响却不能全压在这一年。',
   links:[['credit','192年条 · 谁先出的主意'],['in','前202年 · 水运供京'],['promise','议迁的两种说法']]
 },
 cargo:{
   tag:'前202年与196年 · 合读',title:'“天下”送粮，谁来送',
   opening:'从两处“委输”各往前读几字。张良先说谁安定、谁有变。还洛以后，史书先写谁握着兵。',
   records:[
    ['supply','前202年 · 京师在西','安定时，天下沿河渭向西供给京师。'],
    ['outward','张良设想的另一面','诸侯有变，朝廷又能顺水向东转运。','“足以”说能办到。粮从哪里来、由谁筹集，张良这几句没有细说。'],
    ['starve','196年 · 还洛所记','州郡各有强兵，物资没有送到，官员挨饿。','“不至”说没有到。没有说明是哪一段路断了，也不能据此断言有人故意断供。'],
    ['onWay','只往前翻几行','张杨又确实带粮迎接过。这一句足以把“没人送过粮”排除在外。'],
    ['resource agree','同年 · 信里和读信之后','董昭代曹操写“我有粮，将军有兵”。杨奉读过，点出近在许的兖州诸军，主张朝廷依靠他们。']
   ],
   close:'沿河看，一件事难在往哪边运。加上许，再看一层，手里有粮的人已经能拿它来谈谁跟谁合力。两端相隔397年，中间留白，无法由此推断张良影响了董昭。',
   links:[['answer','在图上找许'],['welcome','张杨送粮的上下文'],['in','回看安定时']]
 }
};
function readBank(s){
 if(!isBank(s))return;
 readPassage(s.echo==='cargo'?'cargo':s.echo==='days'?'twoDates':sayings[s.bank].study);
}
function readQuay(i){
 const s=current(),v=sayings[s.bank];
 if(v.roles[i]&&s.y!==-193){readBank(s);return}
 const label=cities[i];
 const header=(s.y===-193?'御座前是哪一座城':'这年所读的文字没有在此落笔');
 const comment=s.y===-193?'本纪写“三辅大旱”，说试粥在“御坐前”。三辅不能缩成一城，御座也没有给出可以落图的地址。图上的长安、洛阳留作参照。':
   s.y===-191&&i===1?'洛阳留作参照。本段正文说想借道西至长安，夹注另提到许。这两处都不能用来标出毛玠说话的地方。':
   s.bank==='winter'&&i===2?'这一条只写安邑。许在同年别的文字里，不能提前当成这时的都城。':'这里留着长安作参照。没有题字，无法据此判断长安当年发生过什么。';
 const links=banks.filter(d=>(d.y!==s.y||i===2)&&d.place[i]&&d.y!==-193).map(d=>{
   const k=d.place[i],a=sayings[k];
   return backToBank(k,displayYear(d.y)+' · '+a.roles[i]);
 }).join('');
 dPaper(label,displayYear(s.y)+' · 图中参照',openingWord(header,comment)+
   (s.y===-191?dProof('counsel scholium borrow','核对大字与小注'):s.y===-193?dProof('famine recreate','核对“三辅”与“御坐前”'):dProof('arrive toXu','核对两个地名'))+
   dSection('另读'+label)+'<div class="hearingResults">'+links+'</div>',basisButton('图上地点怎样标出'));
}
function chapterLink(id,text){
 return `<button type="button" class="edgeWord" data-readbank="${id}">${icon('book')}${text}</button>`;
}
function interlinearType(){
 // The two little columns follow the slash in this specific witness. They
 // indicate reading order, not a facsimile of the block print.
 const clean=k=>ATTIC.clips[k].q.replace(/[，。？！「」、]/gu,'');
 const words=clean('counsel');
 const row=ATTIC.books.T60.rows[499][1];
 const little=row.slice(row.indexOf('(')+1,row.indexOf(')')).split('/');
 const ink=(k,text,label)=>`<button type="button" data-witness="${k}" aria-label="${label}，核对原行">${text.map(t=>'<span>'+esc(t)+'</span>').join('')}</button>`;
 return `<div class="innerLeaf">
    <div class="twinLine" role="group" aria-label="大字右起，中间两列小字是注文。点文字核对。">
     ${ink('counsel',[words.slice(0,8),words.slice(8)],'毛玠献策')}
     ${ink('scholium',little,'两行小字')}
     ${ink('goodEnd',[clean('goodEnd')],'接回正文')}
    </div>
    <div class="placeInBook">卷六十　第二十八叶</div>
   </div><p class="clarify">据转录排字示意，省去句读，合看叶的正反两面。小字依转录的斜线分为两行。点大字或小字核原行。</p>`;
}
function measureInInk(){
 const chisel=`<svg viewBox="0 0 68 58" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
   <path d="M4 22 Q16 17 27 22T61 21L57 48Q33 55 12 49Z" fill="#cdb57f" stroke="#563f28" stroke-width="1.5"/>
   <path d="M5 23L17 17 62 16 56 26 21 29Z" fill="#f1dd9f" stroke="#563f28"/>
   <path d="M8 24L13 48 25 50 22 28M18 27L17 49" stroke="#785325" fill="#825e3f"/>
   <path d="M10 21Q35 3 55 18L54 21 20 26Z" fill="#efe6c8" stroke="#916c43"/>
   <path d="m25 18 1-2m14 0 1-1m-6 7 1-1m-5-7 1-1m15 6 1-1m-29 3 2-2M31 37l5-1m-5 5 3-.5m-2 4h5m13-15-1 17" stroke="#80623f" stroke-width="1.5"/>
 </svg>`;
 const bowl=`<svg viewBox="0 0 64 59" aria-hidden="true" stroke-linejoin="round">
   <path d="m20 46 3 6q10 2 18 0l3-6" fill="#6d3f2a" stroke="#643d21"/>
   <path d="M3 24Q5 50 32 50T61 24Z" fill="#b95735" stroke="#613322" stroke-width="1.5"/>
   <path d="M13 31Q14 44 30 47Q11 44 9 29Z" fill="#72311f"/>
   <path d="M54 31Q50 41 44 42" fill="none" stroke="#d98653" stroke-width="3"/>
   <ellipse cx="32" cy="24" rx="29" ry="7" fill="#ffe9ab" stroke="#6a351e" stroke-width="1.7"/>
   <ellipse cx="32" cy="24" rx="22" ry="4" stroke="#deaa67" stroke-width=".9" fill="#f5deb5"/>
   <path d="M24 24l2-1m5 2 3 .5m6-3 2 1M21 16C11 8 27 9 20 3M33 15C27 10 39 8 32 2" stroke="#8d6034" opacity=".6" fill="none" stroke-linecap="round"/>
 </svg>`;
 return `<button class="wareInk" aria-label="米豆五升，成糜三盂。核小注。图为读数示意" data-witness="measureIt reportIt">
   <span><b>${chisel}</b>米豆五升</span><i></i><span><b>${bowl.repeat(3)}</b>成糜三盂</span>
  </button><p class="clarify">按小注读数，器形示意。不能据图换算汉代容量。</p>`;
}
function inkLetter(){
 return `<button type="button" class="paperLetter" data-witness="ghost resource agree" aria-label="查看代笔、书信和读后所说的三处原文">
    <span><small>代笔</small>董昭</span><i>为</i><span><small>信中自称</small>曹操</span><i>致</i><span><small>收信</small>杨奉</span></button>`;
}
function readPassage(study,hit=null){
 if(!Object.hasOwn(chapters,study))return;
 const ch=chapters[study];
 const lines=ch.records.map(row=>spoken(...row)).join('');
 const links=ch.links.map(([to,label,echo])=>to==='survey'?dVisit('pavilion',label):backToBank(to,label,echo)).join('');
 const more=({
   grainFlow:chapterLink('centreStory','洛阳的另一笔账'),centreStory:fromArchive('H202','读原有选文 · 定都之争'),
   interline:fromArchive('E192','再读旧选 · 奉天子'),
   westward:chapterLink('interline','小注怎样回看这件事'),
   supplyBase:chapterLink('interline','读“二事乃玠發其謀也”'),
   changePlace:fromArchive('E190','读原有选文 · 西迁长安'),
   porridge:chapterLink('cupsOfRice','看小注'),cupsOfRice:dVisit('about','沿年读 · 实情从哪来'),
   arrival:chapterLink('inLetter','信中说的“吾”'),plans:chapterLink('changePlace','重读杨彪答董卓'),
   cargo:chapterLink('plans','董昭给两地算的账'),twoDates:basisButton('没有画出的路')
 })[study]||'';
 const plate=ch.interline?interlinearType():ch.vessels?measureInInk():ch.letter?inkLetter():'';
 const readLinks=({grainFlow:chapterLink('twoMoves','两年后才搬进长安')+chapterLink('centreStory','洛阳那边怎么说'),centreStory:chapterLink('grainFlow','长安的水路')+dProof('decide','刘邦的决定'),changePlace:chapterLink('crowdWest','西迁的百姓'),crowdWest:chapterLink('changePlace','当初怎么争论'),porridge:chapterLink('cupsOfRice','试煮出了多少粥'),interline:chapterLink('supplyBase','屯田是怎么回事')})[study]||ch.extra?.()||'';
 const body=simpleStory(study,readLinks?'<div class="betweenTexts">'+readLinks+'</div>':'','',ch.figure)+notesBelow()+plate+lines+(ch.calendar?calendarTrail():'')+
    '<div class="editorMargin"><b>编者读到这里</b><p>'+ch.close+'</p></div>'+
    manner('原句据文渊阁四库本转录，可点开查底本。白话、标点和对读出自编者。');
 const part=dPaper('原文与白话',ch.tag,'<section class="waterStory" data-scroll="'+study+'">'+body+'</section>',links+more);
 part.closest('#paper').scrollTop=0;
 if(ch.mount)ch.mount(part);
 if(hit?.hit)locateQuote(part,hit);
}
function readTerrain(){
 if(sayings[current().bank]?.crop){harvestSources();return}
 const places=Object.entries(VISTA.places.donghan).map(([name,[lon,lat]])=>
   `<div class="roughSpot"><b>${name}</b><span>${name==='许'?'建安元年':'两汉共用'}</span><span>${lon}° E　${lat}° N</span></div>`
 ).join('');
 const body=openingWord('水向东流，粮也能向西运','舟影表示张良话里的运向。逆水要挽，顺水而下另有用处。两种情形都还在议论中。')+
   dProof('supply grain faces outward','看运向的四处依据')+
   dSection('城名与话里的地名')+
   '<p>长安、洛阳留在原处，在建安元年（196年）标许。读初平三年条（192年）时，展开小注也能看见许，另题后事年份，收起就隐去。朱印标出当前谈到的一地。地名能指向某段话，说话人当时身在何处，得另查原文。</p>'+
   '<p>192年条里，正文和小注各提到一座城。毛玠这句没有说在哪儿献策。小注讲后来迁都许、屯田积谷两件事。跳过小注，接下来的正文说，曹操派人想借道去长安。图上以“注”字标许，196年取自记迁都的年条。</p>'+
   dProof('counsel scholium borrow toXu','查毛玠的话、小注与所迁之地')+
   '<p>在许读杨奉的话或许下屯田，图上另两地也各留四字。长安的“西給京師”说的是前202年的设想。同图相邻的洛阳和许，前者写196年朝臣当时的处境，后者是杨奉所说，或是同一年条下的追叙。这里不推定三句话有传承。</p>'+
   '<p>安邑见于车驾停驻。依《郡国志》凡例、河东郡首县与小注，只在洛阳的方位盘上标“西北”，指针长短不能测距。鲁阳出自董昭拟给杨奉的说辞。两个地名都没有绘作城址。试粥只记“御坐前”，也没有标灶址。</p>'+
   dProof('pause atAny excuse send recreate','查安邑、鲁阳与御座前')+chapterLink('northWest','安邑的西北从哪来')+
   dSection('只画方位')+
   '<p>下面是分期底图所附的今地标签，精细的数字为复算位置而列。古城墙、粮仓、门址均不能据此测定。</p>'+
   '<div class="roughSpots">'+places+'</div>'+
   manner('江山时序 JS-S，西汉行 247、248 和东汉行 382、383、386。© 2026 DeanChensj，GPL-3.0，标位沿用，标注重排，未获背书。')+
   '<p>今河道、今山势只帮助辨方位。按北纬34度等距圆柱投影重绘。黄河与渭水依照现代数据分段，保留缺口。舟形为示意，不表示具体船型、史实航线或行程。局部没有疆界。</p>'+
   manner('NOAA NCEI · ETOPO 2022，15″ surface，CC0。Natural Earth · 1∶1000万现代水系，公有领域。已裁切着色。')+
   dSection('横轴的十二处文字')+seasonNotice()+
   '<p>年条会记下你在这一年选的那句话。拖回去就能接着读。临时对读不改原来的选择。按“回到完整年轴”能回到当年政域图。年份未详时回先前的地图或首页，从图下“入图”可以原样回来。在天下图换到另一个留过句子的年份，也能从当地年条接着读。点书名回到开头，或关掉本页，这些选择就清掉了。</p>'+
   '<details class="longNote"><summary>来源与许可原文</summary>'+$('credits').innerHTML+'</details>';
 dPaper('图据与年代','河渭之间',body,backToBank('in','前202年 · 河渭运向'));
}
