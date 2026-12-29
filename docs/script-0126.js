'use strict';
// Reading aids only. Nothing in this file adds a place, date or text.
// Each gloss below points to one pre-existing, dated side in the archive.
// Indices after @ are names in that text, never inferred speaking positions.
const slipsOf=new Map(),baskets=new Map();
function rememberSide(l,k,n){
 if(!l||l.year==null||!l.sides[k]||![0,1].includes(k)||!l.allNames.includes(n)||!keyOf(n))return '';
 return [l.key,k,keyOf(n)].join('.');
}
function decodeSide(code){
 if(!code||typeof code!=='string')return null;
 const [key,i,where]=code.split('.');
 const l=byKey(key),k=Number(i),n=Object.hasOwn(NAMES,where)?NAMES[where]:'';
 if(rememberSide(l,k,n)!==code)return null;
 const v=slipsOf.get(key)?.[k];
 return v?{...v,n,code}:null;
}
function compose(key,a,b){
 const l=byKey(key);
 if(!l||l.year==null||slipsOf.has(key))throw Error('重复或未系年 '+key);
 const lines=[a,b].map((spec,k)=>{
  const [caption,...tags]=spec.split(' ');
  const [brief,n=l.names[0]]=caption.split('@');
  const code=rememberSide(l,k,n);
  if(!code||!l.names.includes(n)||!brief||brief.length>7||!tags.length||tags.some(t=>!t))throw Error('短题缺原段 '+key+' '+spec);
  const v={code,l,k,n,brief,tags,y:l.year,line:l.sides[k]};
  for(const tag of tags){
    if(!baskets.has(tag))baskets.set(tag,[]);
    baskets.get(tag).push(v);
  }
  return v;
 });
 slipsOf.set(key,lines);
}
// These headings paraphrase the already displayed readings. Not quotations.
compose('C722','及早制止 等候 宗亲','让他自取败亡 等候');
compose('C720','互送人质 取信','无诚扣人也无用 取信');
compose('C684','先别击鼓 战机','等敌军气竭 战机 强弱');
compose('C684_before','小惠难服众 民心','断案按实情 断狱 民心');
compose('C656','兵多何城不克 强弱','有德才能服人@楚 强弱 威服');
compose('C655','邻国是屏障 靠山','同宗怎会害我 靠山 宗亲');
compose('C638','等对方列阵 战机 战礼','趁阵未成就打 战机 涉险');
compose('C632','楚兵已疲 战机 强弱','理亏才叫老 战礼 强弱');
compose('C630','隔国难治@郑 远近 靠山','转而同郑结盟 靠山 取信');
compose('C630_jin','请击秦军 战机 靠山','不能负旧恩 取信 旧交');
compose('C628','有钥匙可奇袭 战机 涉险','路远敌有备 远近 战机');
compose('C597','让子孙看战功 武功','止暴才是武功 武功 威服');
compose('C546','打仗伤民耗财@晋 兵威 停战 代价','怕动武才和睦 兵威 停战 威服');
compose('C546_qi','怕丢盟主之位@晋 盟主 停战','怕人心离散 民心 停战');
compose('C542','拆掉乡校 直言 耳目','百姓是我师 直言 耳目');
compose('C536','怕人争小利 立法 争利','先救眼前 立法 变法');
compose('C522A','和与同何异 直言 和同','臣要敢说不 直言 和同');
compose('C522B','宽厚服民难 宽严 和同','宽严要相济 宽严 和同');
compose('C513','官各守其职 立法 断狱','百姓有鼎可据 立法 断狱');
compose('C500','知礼却没胆 战礼','怎能动武劫盟@鲁 战礼 取信');
compose('C482','按周室排长幼 盟主 名位','姬姓谁居先@晋 盟主 名位');
compose('C481','鲁弱齐强 强弱','半数齐人不从@齐 强弱 民心');
compose('A403','天子命为诸侯@周 名位','还得请天子@周 名位 号令');
compose('A386','新君已会诸侯 名位','旧君仍能祭祖 旧主');
compose('A376','前403年受封@魏 名位','晋君失位 旧主');
compose('A353','魏军败于桂陵@魏 得地','前351年还城@赵 得地');
compose('A350','合乡邑设县 治地','不分家就加赋 家产 征敛');
compose('A341','败了谁担代价 代价 涉险','太子被俘 代价');
compose('Z01-C02','怎样利吾国 争利 计利','上下争利国危 争利');
compose('Z01-C03','不爱杀人 民心 宽严','百姓如盼雨 民心');
compose('A316','先看中原 计利 号令','先算地与财 计利 得地');
compose('A314','前316年交印 名位 旧主','太子与子之争 旧主');
compose('Z01-C04','赢得快是天意@齐 得地 天意','先问燕民愿否 民心 得地');
compose('A307','衣冠不可轻改 变法 沿旧','衣服要便于用 变法 沿旧');
compose('A284','入都取祭器 胜负 旧主','两城仍未归燕 胜负 得地');
compose('A279','推举田单守城 靠谁 胜负','收城迎回齐王 胜负 旧主');
compose('A278','在郢地置郡@秦 治地 胜负','楚王退到陈 旧主 胜负');
compose('A260','秦军得地 得地','居民逃往赵@赵 得地 民心');
compose('A230','前231年献地 得地','秦置颍川郡@秦 治地');
compose('A228','赵王被俘 胜负 旧主','宗族另立代王@代 宗亲 旧主');
compose('A225','怪魏不用贤臣 靠谁','一人能挡秦吗 靠谁 强弱');
compose('A223','本纪记廿三年 胜负','通鉴记廿四年 治地 胜负');
compose('A222','离都仍称王 旧主','回看代王另立@代 宗亲 旧主');
compose('A221','远地封皇子 远近 封王','各地设郡县 治地 封王');
compose('Q213','请烧他国史书 留书','藏书等人来求 留书');
compose('Q209','误期当斩 刑罚','免斩能活几人 刑罚 涉险');
compose('H206','先进库分财 计利 取舍','先收图籍 留书 取舍');
compose('H206_law','杀人仍偿命 刑罚','其余秦法废除 立法 变法');
compose('H202','洛阳有险可恃 定都 靠山','洛阳四面受敌 定都');
compose('H187','封王违约 封王 直言','要保刘氏后人 宗亲 直言');
compose('H167','断肢难再接 刑罚 宽严','改打三百下 刑罚 变法');
compose('H154','早反祸小 封王 等候','削地越来越急 封王');
compose('H127','子弟无地可分 封王 家产','分给子弟削国 封王 宗亲');
compose('H081','别与百姓争利 争利 征敛','守边离不开钱 守边 军粮');
compose('H033','撤兵让民休息@敦煌 守边 代价','重修恐来不及 守边 兵威');
compose('X009','名轻实取半 征敛 家产','田地不准买卖 变法 家产');
compose('X012','改令让吏钻空 变法 耳目','王田又准卖 变法 家产');
compose('E025','先即位再出兵 号令 名位','人散难再聚 民心 等候');
compose('E039','这两郡别查 耳目 征敛','近臣亲戚太多 耳目 宗亲');
compose('E041','性子直而柔 宽严','治天下用柔道 宽严 威服');
compose('E073','入虎穴才有得 涉险 战机','先找人商量 涉险 直言');
compose('E102','但愿活着回来 回家','怕损几代功业 回家 武功');
compose('E110','无人知道 耳目','天地你我都知 耳目');
compose('E169','何不去别处 退路 回家','不愿连累别人 退路');
compose('E190','应迁长安@长安 定都 天意','安顿百姓难@洛阳 定都 民心');
compose('E192','奉天子发令 号令','要积蓄军粮 军粮 计利');
compose('E208','借天子出兵@曹操 号令','将军能去哪里 退路');
compose('E208_camp','可投靠旧交@当阳 旧交 退路','不如联合江东@孙权 靠山 退路');
compose('W220','新帝想改历 沿旧','何必全改 沿旧 变法');

// start YGS-MAP-28
compose('Q208','补过还来不及 威服 宽严','更怕也更想反 威服 民心');
compose('H156','受笞者多死 宽严 变法','五百改三百 宽严 变法');
compose('H144','削平竹节 宽严 变法','受笞者得全 宽严 变法');
compose('E076','有司仍从严 断狱 宽严','皇帝务求宽厚 宽严 断狱');
compose('E213','易死以肉刑 宽严 变法','众议未从 沿旧 变法');
// end YGS-MAP-28
for(const c of THREE)compose(c.key,...c.slips);
const verseList=[...slipsOf.values()].flat();
if(slipsOf.size!==annual.length||verseList.length!==148+2*THREE.length)throw Error('有年选文漏标');
const sameLine=(a,b)=>a?.l===b?.l&&a?.k===b?.k;
const commonTags=(a,b)=>a.tags.filter(t=>b.tags.includes(t));
const lead=(l,k,n)=>rememberSide(l,k,n||slipsOf.get(l.key)[k].n);
const refText=v=>penned(v.n,v.y);
const leafType=v=>v.l.source.spring?'《左传》':!v.l.book.raw?'现代转述':v.l.source.contextId?'《通鉴》· 问答实年未定':'《资治通鉴》';
const yearName=v=>displayYear(v.y)+(v.l.source.contextId?'编年':v.l.source.spring?'':'条');
const sourceYear=v=>v.l.source.contextId?yearName(v)+' · 实年未定':yearName(v);
const literalYear=v=>/^前[0-9]+年$/.test(v.line.label)&&v.line.label!==displayYear(v.y);
const authored=v=>v.l.book.raw?'原文':'转述';
const lineVoice=v=>v.line.label;
function verseAt(v){return displayYear(v.y)+' · '+refText(v)+' · '+lineVoice(v)}
function nearbyVerses(a){
 // Round-robin across the editor's small sets of readings. Prefer a
 // different place and other texts. No inference about a historical link.
 const already=echoes(a.l).filter(t=>t.here.k===a.k);
 const paired=b=>already.some(t=>t.there.l===b.l&&t.there.k===b.k);
 const result=pairedWords(a),groups=a.tags.map(tag=>baskets.get(tag).filter(b=>b.l!==a.l)
   .sort((b,c)=>Number(paired(c))-Number(paired(b))||Number(b.n===a.n)-Number(c.n===a.n)||Number(!b.l.book.raw)-Number(!c.l.book.raw)||Math.abs(b.y-a.y)-Math.abs(c.y-a.y)||b.k-c.k));
 const other=otherName(a);
 if(other&&!result.includes(other))result.push(other);
 for(const v of retainedReadings.get(cutId(a))?.keys()||[])if(!result.includes(v))result.push(v);
 for(let i=0;groups.some(g=>g.length>i);i++){
  for(const g of groups){
   const v=g[i];if(!v||result.includes(v))continue;
   result.push(v);
  }
 }
 return result;
}
function selectedOffer(s,y){
 const a=decodeSide(s.pin);
 return a?nearbyVerses(a).find(v=>v.y===y):null;
}
function hintFor(a,b){
 const letter=letterFor(a,b);
 if(letter)return letter.q;
 if(differentSpeakers(a,b))return '两处「子魚曰」，等不等';
 const old=oldComment(a,b);
 if(old)return old.q.replace(/？$/,'');
 const tag=commonTags(a,b)[0];
 return !tag?'':({
   '战机':'什么时候动手','战礼':'临阵还要守什么','强弱':'强弱怎么算','等候':'等下去会怎样','宗亲':'同族能靠得住吗','取信':'凭什么取信',
   '民心':'百姓愿意跟谁','断狱':'断案看什么','威服':'怎样让人服气','靠山':'靠谁才稳妥','远近':'远在哪里吃亏','旧交':'旧情有多重',
   '武功':'什么功劳值得留下','兵威':'兵威能换来什么','代价':'代价落在谁身上','停战':'答应停战，要顾虑什么','取舍':'进城先取什么','盟主':'谁能做主','直言':'该不该说不',
   '耳目':'谁能知道实情','立法':'写进法令以后','争利':'谁在跟谁争利','变法':'规矩改了会怎样','和同':'怎样才算和',
   '宽严':'宽和严怎么用','名位':'名分谁来定','旧主':'旧主还剩下什么','得地':'拿到手的是什么','治地':'得地以后怎么管',
   '家产':'家里的财产谁处分','征敛':'谁多出了一份钱','计利':'先算哪笔账','涉险':'值得冒这个险吗','天意':'拿什么说天意',
   '胜负':'怎样才算打赢了','靠谁':'一个人能救一国吗','沿旧':'旧制要改多少','封王':'封地怎么分','留书':'哪些文字要留下',
   '刑罚':'怎么罚才算合适','定都':'怎样才算安稳','守边':'边地的兵要不要留','军粮':'养兵的钱粮从哪来',
   '号令':'奉谁的名义发令','回家':'走与留牵动了谁','退路':'还有哪条退路'
 })[tag]||'';
}

// Each close reading addresses the letter by its unique phrase. No fuzzy
// search, no external text, no inference from a shared place or a similar word.
const letterPairs=[],cutId=t=>t.l.key+'.'+t.k;
function twinInk(id1,cue1,id2,cue2,word,q,note){
 const locations=[[id1,cue1],[id2,cue2]].map(([id,cue])=>{
  const v=verseList.find(u=>cutId(u)===id),text=v?.line.quote;
  if(!v?.l.book.raw||!word||!text.includes(cue)||text.lastIndexOf(cue)!==text.indexOf(cue)||
    !cue.includes(word)||cue.indexOf(word)!==cue.lastIndexOf(word)||cue.length>10)
    throw Error('未能唯一核对并读字句 '+id+' '+cue);
  return {v,id,cue,index:text.indexOf(cue)+cue.indexOf(word)};
 });
 if(id1===id2||!note||!q||letterPairs.some(x=>x.locations.every(t=>[id1,id2].includes(t.id))))throw Error('重复对读 '+id1);
 letterPairs.push({word,q,note,locations});
}
function letterFor(a,b){
 if(!a||!b)return null;
 const first=cutId(a),second=cutId(b);
 if(first===second)return null;
 for(const entry of letterPairs){
   const [x,y]=entry.locations;
   if(x.id===first&&y.id===second)return {...entry,here:x,there:y};
   if(y.id===first&&x.id===second)return {...entry,here:y,there:x};
 }
 return null;
}
function pairedWords(a){
 const id=cutId(a),list=[];
 for(const {locations:[x,y]} of letterPairs){
   if(x.id===id&&y.v.l!==a.l)list.push(y.v);
   if(y.id===id&&x.v.l!==a.l)list.push(x.v);
 }
 return list;
}
twinInk('C638.0','不鼓不成列','C684.1','一鼓作氣','鼓','击鼓之前，各在等什么',
 '宋公等对方排好阵。曹刿也要等，等的却是对方的士气消下去。单看两个人都肯等，很容易把他们当成同一种主张。');
twinInk('C638.1','阻而鼓之','C684.0','公將鼓之','鼓','哪一刻可以击鼓',
 '子鱼想抓住敌人受阻的一刻。鲁君要击鼓，曹刿拦了他。再读曹刿战后的解释，才知道他等到第三鼓的用意。');
twinInk('C630.0','越國以鄙遠','C628.1','遠主備之','遠','路远，难在何处',
 '烛之武替秦算的是拿下郑国以后，隔着别国怎么管。蹇叔担心的是军队还没赶到，郑国已经准备好了。');
twinInk('C522A.0','和與同異乎','C522B.1','政是以和','和','怎样才算「和」',
 '齐侯问「和」与「同」，晏子拿调汤打比方，说臣下得敢向君主指出不妥。仲尼讲治民，宽和严也得互相补救。两段同年，不能接成一场问答。');
twinInk('C656.0','以此眾戰','C481.1','以魯之眾','眾','谁算在自己这一边',
 '齐侯把能不能取胜系在自己兵多这一点上。孔丘替鲁国算胜负，却把他估计不肯跟随陈恒的齐人也算进来了。那一半是他的估计。');
twinInk('C656.1','以德綏諸侯','C522B.0','唯有德者','德','有德，能让谁服气',
 '屈完说给齐侯听，谈的是怎样让诸侯心服。子产把话落在治民上，说只有有德的人才能靠宽厚让百姓心服。');
twinInk('C597.0','必示子孫','C536.1','不能及子孫','子孫','眼下做的事，要替后人想多远',
 '潘党希望把胜利留给后人看。子产答复对刑书的质疑时，把能负责的时间说得很短，只说眼前。');
twinInk('Z01-C02.1','上下交征利','H081.0','毋與天下争利','利','谁在跟谁争利',
 '孟子替大夫和士庶人也拟了问话。一国、一家、一身，人人先问对自己有什么好处，国就危险了。贤良文学把话说给朝廷听，要朝廷带头节用。');
twinInk('Z01-C02.0','利吾國乎','H081.0','毋與天下争利','利','国之利，跟谁的利放在一起看',
 '魏惠王开口问怎样让自己的国家得利。贤良文学把朝廷和百姓分开来算，提醒朝廷别把百姓当成争利的对手。');
twinInk('C684_before.0','民弗從也','Z01-C04.1','燕民不悦','民','百姓的态度，谁得先问',
 '曹刿关心的是自己一边的百姓肯不肯跟着出战。孟子要齐王留心的，却是用兵之后燕国百姓的感受。');
twinInk('Q213.1','吾將藏之','H206.1','圖藉藏之','藏之','两处「藏之」，藏的是什么',
 '子鱼说「吾將藏之」，打算把书藏起来，等人来求。写萧何时，先写诸将争着分财物，才写他独自收起图籍。一句说打算，一句记行动。');
twinInk('Q209.0','法皆斬','H206_law.1','餘悉除去秦法','法','「皆」和「餘」各管到哪里',
 '「法皆斬」承接「失期」，说的是误了期限的人。沛公说「餘悉除去秦法」，得往上读一句。杀人、伤人和偷盗，刚刚都已约定怎么罚。');
twinInk('H154.0','削之，其反亟','H127.1','不削而稍弱矣','削','说「不削」，封国就不变小吗',
 '晁错认为，削地虽会让吴王早反，祸害却小。主父偃举晁错的例子，恰恰要避开削地激起的反心。让子弟分地，王国一样会变小，朝廷还落得施恩的名声。');
twinInk('H154.1','侵削諸侯','H127.1','不削而稍弱矣','削','地分小了，算不算「削」',
 '应高把「侵削」和重罚连在一起说。主父偃把分地说成施恩，还特意用了「不削」两个字。');
twinInk('X009.1','皆不得賣買','X012.1','皆得賣之','皆','两道令都说「皆」，什么变了',
 '公元9年条，王田和私属「皆不得賣買」。公元12年条，少了一个「不」，「皆得賣之」只说到王田。紧接着的「且一切勿治」也值得看。暂且不治罪，和明说准许买卖，分量一样吗？');
twinInk('E073.0','不入虎穴','E102.0','生入玉門闗','入','班超两次说「入」，想进哪儿',
 '虎穴是比方，班超借它劝同行的人冒险。到请归时，他说的却是一座想活着走进的关口。两次所求不同，还看不出他从此怎样看待冒险。');
twinInk('E192.0','宜奉天子','E208.0','挾天子','天子','「奉」和「挟」各从哪边看',
 '毛玠替曹操谋划，劝他「奉天子」，让号令有个名义。张昭等劝孙权迎降，说曹操「挾天子」。一边借朝廷的名义发令，另一边就在担心，拿什么名义抵抗？');
// Other choices can bring two voices in the same work together.
twinInk('C638.0','不鼓不成列','C638.1','隘而不列','列','没排好阵，为什么一个等一个催',
 '宋公把敌人尚未列阵看成交战的禁忌。子鱼看见的，却是强敌一时使不上力的机会。');
twinInk('C632.0','楚師老矣','C632.1','曲為老','老','军队怎样才算「老」',
 '军吏说的是楚军疲惫。子犯把「老」跟「曲」放在一起，谁理亏，谁才算老。若只看到两个「老」字，就漏掉了这番争论。');
twinInk('C597.0','必示子孫','C597.1','何以示子孫','示子孫','什么才值得给子孙看',
 '潘党看重打赢，楚君却反问，胜后做到了哪一件足以称为武德的事。');
twinInk('E110.0','無知者','E110.1','何謂無知者','無知者','在场的两个人算不算',
 '王密说夜深无人知。杨震逐个数来，一直数到我和你，递东西和收东西的人自己也都在场。');

// One counterexample where the identical string is the attribution, not
// the utterance. It must occupy the same retained run as the excerpt.
// Keep it separate from both the sentence and its gloss.
const unlikeNames=new Map();
function signedAs(id,at,quote){
 const v=verseList.find(t=>cutId(t)===id);
 const r=v.line,pre={block:r.block,start:at,end:at+quote.length,quote,unit:r.unit};
 const h=inPassage(v.l,pre),s=inPassage(v.l,r);
 if(!v.l.book.raw||!h||!s||h.row!==s.row||pre.end>r.start||unlikeNames.has(id)||
  blocks(v.l.source)[r.block].split(quote).length!==2||!locationFor(v.l,pre))
   throw Error('引语起点与选段不合 '+id);
 unlikeNames.set(id,{v,pre});
}
signedAs('C638.1',193,'子魚曰');
signedAs('Q213.1',130,'子魚曰');
function otherName(v){
 if(!v||!unlikeNames.has(cutId(v)))return null;
 for(const [id,t] of unlikeNames)if(id!==cutId(v))return t.v;
}
const differentSpeakers=(a,b)=>!!a&&!!b&&sameLine(otherName(a),b);
const separateNote='泓水之战的子鱼劝宋公抓住眼前的机会。秦代这段先写陈余问孔鲋，接着写「子魚曰」，要把书藏好，等人来求。两段编年相隔四百二十五年。先看各自在等什么，再看为什么一边催着动手，一边愿意等。';
function roleWarning(a,b){
 if(differentSpeakers(a,b))return '两处都写「子魚曰」。同名分读，不能合成一个人的前后两次发言。';
 if(a.l.doc!==b.l.doc&&lineVoice(a)===lineVoice(b)&&['齐侯','鲁君'].includes(lineVoice(a)))return '两段同用君主的称呼。不能凭这个称呼认作同一个人。';
 return '';
}
function trailTitle(a,v){return differentSpeakers(a,v)?'同名的子鱼':v.brief}

// Only carry over an earlier interpretation when both entire quotations,
// including their offsets, coincide. A key, a shared topic or an alias
// alone does not establish this.
const retainedReadings=new Map();
for(const e of pairNotes.values()){
 const all=[e.left,e.right];
 const matches=all.every(p=>{
   const t=p.l.sides[p.k],u=p.anchor;
   return t.quote===u.quote&&t.block===u.block&&t.start===u.start&&t.end===u.end;
 });
 if(!matches)continue;
 for(const [p,b] of [all,[e.right,e.left]]){
   const key=cutId(p);
   if(!retainedReadings.has(key))retainedReadings.set(key,new Map());
   retainedReadings.get(key).set(slipsOf.get(b.l.key)[b.k],e);
 }
}
function oldComment(a,b){
 const v=slipsOf.get(b.l.key)?.[b.k];
 return retainedReadings.get(cutId(a))?.get(v);
}
function bookPair(a,b){
 const name=v=>!v.l.book.raw?'纪年稿':v.l.source.spring?'《左传》':'《通鉴》';
 const one=name(a),two=name(b);
 return one===two?one+'两处':one+'与'+two;
}

// Context can add a witness, or limit what the selected sentence says.
// The two excerpts keep their own original positions. The extra fragment
// must be exact, in a single retained run, and disjoint from its excerpt.
const nearbyProof=new Map();
function witness(id,partner,start,quote,label,link,where){
 const v=verseList.find(t=>cutId(t)===id),opposite=verseList.find(t=>cutId(t)===partner);
 if(!v||!opposite||v===opposite||!letterFor(v,opposite)||!v.l.source.river||nearbyProof.has(id))throw Error('旁证组合不符 '+id);
 const {line,l}=v,extra={block:line.block,start,end:start+quote.length,quote};
 const h=inPassage(l,extra),s=inPassage(l,line);
 const before=where==='before'&&extra.end<=line.start;
 const next=where==='next'&&extra.start===line.end&&h?.row===s?.row;
 if(!quote||!h||!s||!before&&!next||blocks(l.source)[line.block].split(quote).length!==2||!locationFor(l,extra))
   throw Error('旁证与原段不符 '+id);
 nearbyProof.set(id,{v,partner,extra,label,link,where});
}
witness('H154.0','H127.1',0,'鼂錯數上書言吳過可削。','该条上文所记的晁错','看「鼂錯」前后','before');
witness('H127.1','H154.0',60,'以法割削之，則逆節萌起，前日鼂錯是也。','主父偃举的旧例','看「前日鼂錯」','before');
witness('X012.1','X009.1',71,'犯私買賣庻人者，且一切勿治。','紧接在选句之后','再读下一句','next');
function additionalPassageForPair(t,u){
 if(!t||!u)return null;
 const id=cutId(t);
 if(differentSpeakers(t,u))return {extra:unlikeNames.get(id).pre,label:'选句前的署名',link:'看「子魚曰」前后',name:true};
 const a=nearbyProof.get(id);
 return a?.partner===cutId(u)?a:null;
}
function namesEarlier(a,b){
 return additionalPassageForPair(a,b)?.where==='before'&&additionalPassageForPair(b,a)?.where==='before';
}
