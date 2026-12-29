'use strict';
// Negative keys are CE ordinals in the atlas. Signed display years belong
// only to this ledger. The UI may compare scenes but never links routes.
const fords=new Map([
 [638,['small','等不等楚军','泓水之战']],
 [-279,['boats','两万兵够吗','吴主请降']],
 [-374,['last','王猛的遗言','病中进言']],
 [-381,['river','长江挡得住吗','苻坚议伐晋']],
 [-382,['block','谁要过河','淝水之战']]
]);
const isFord=y=>fords.has(y);
const fordAt=(y,k)=>fordCuts.get(k)?.y===y?fordCuts.get(k):undefined;
const fordCuts=new Map();
function fordLeaf(year,key,tab,line,author,words,aside,proof,act,caption){
 const y=year>0?1-year:-year,refs=proof.split(' '),row=fords.get(y);
 if(!row||fordCuts.has(key)||!refs.every(k=>Object.hasOwn(FORD_LEDGER.pieces,k))||FORD_LEDGER.pieces[refs[0]].year!==year)throw Error('选句未定 '+key);
 fordCuts.set(key,{year,y,key,tab,line,author,words,aside,refs,act,caption,quote:FORD_LEDGER.pieces[refs[0]].quote,topic:row[2],side:'ford'});
}

// On the right bank of the sketch the crossing party changes. Neither
// horizontal direction nor the number of figures represents a measurement.
fordLeaf(383,'block','堵住','别让晋军上岸','前秦将领 · 主张',
 '在淝水边，前秦的军队紧贴着河岸，东晋的军队过不来。秦军将领觉得，咱们人多，守在这里就很稳妥。偏偏有人来请他们让开。',
 '“我”是秦军，“彼”是晋军。换到泓水，守在岸上的人怎样说？',
 'more water pass ask','ask','看对岸捎来的话');
fordLeaf(383,'ask','请让','来求让路的是对手','谢玄 · 托使者带话',
 '晋将谢玄想带兵过河。他派人去见前秦的苻融，说你们远道而来，却贴着水边摆阵，看来是想一直耗下去。何不让我们过来，痛快打一场？',
 '谢玄要一个能上岸的空当。苻坚也想腾出这块地，他另有打算。',
 'ask pass water more trap','half','苻坚打的算盘');
fordLeaf(383,'half','设想','只让他们过一半','苻坚 · 还在打算',
 '苻坚想，秦军只需往后退几步。等晋军一部分上了岸，另一部分还没渡过来，再派骑兵冲上去打。',
 '关键是退了还能不能停住。虚影画的是打算。换到泓水，宋公也在等，等的却是另一刻。',
 'trap more signal run','break','真下了退兵令');
fordLeaf(383,'break','实情','这一退，停不下来了','《通鉴》 · 实情',
 '苻融同意了苻坚的办法，下令后退。秦兵一退就停不住。谢玄等带着晋军渡水进攻。苻融想收住退兵，马倒了，他也被杀，秦军溃散。',
 '说好的铁骑出击呢？史书写晋军渡水，没写秦军按计划趁半渡出击。',
 'run signal across rout trap','shout','退兵时，阵后有人喊');
fordLeaf(383,'shout','阵后','阵后喊了一声败了','《通鉴》 · 回头补写',
 '书里已经写到秦军大败，忽然又写他们刚开始后退。那时候，朱序在队伍后头高喊秦军败了，众人拔腿就跑。',
 '留意开头的“初”。史书回过头来补了一个场面。单凭这声喊，还说不清一场仗为何会输。',
 'shout run signal rout again water','watch','登寿阳城看另一面');

fordLeaf(-638,'small','请战','趁他们没过完','宋军司马 · 请战',
 '在泓水边，宋军已经排好阵，楚军还没全过河。宋军司马说，对方人多，咱们人少，趁他们分在水两边，赶紧打吧。',
 '宋公只回了两个字，“不可”。再看淝水，守在岸上的人却自称人多。',
 'small prewar twice','again','楚军全上岸了');
fordLeaf(-638,'again','再请','上了岸，还没站稳','《左传》 · 再次请战',
 '楚军都渡过了泓水，队伍还没排成阵。宋公又接到报告。现在动手，至少还能趁对方没排好。宋公又说，先别打。',
 '第一次，楚军被水隔开。第二次，人到齐了，阵还没摆好。两个机会先后过去了。',
 'twice small prewar','clash','等到什么时候才打');
fordLeaf(-638,'clash','开战','等到楚军排好阵','《左传》 · 实情',
 '楚军排好阵，宋军这才进攻。宋军大败，宋公的大腿也受了伤。国人都怪宋公。错过两次动手的机会，他到底在等什么？',
 '结果有记载。如果早点动手就一定能赢吗？这场仗没有重打过。',
 'lose twice blame drum','drum','听宋公替自己辩解');
fordLeaf(-638,'drum','宋公','有人没排好，就不打','宋公 · 战后辩解',
 '宋公挨了骂，讲起自己认的规矩。打仗不能对伤兵再下手，不能俘虏白发老人。碰上还没排好队的敌军，也不能敲响进攻的鼓。',
 '在宋公看来，有些机会不该占。换到淝水，苻坚又愿意等到哪一步？',
 'drum mercy blame lose twice','gain','子鱼怎样反驳');
fordLeaf(-638,'gain','子鱼','越挤，越该打','子鱼 · 战后反驳',
 '子鱼反问，碰到强敌，正愁不好对付。他们挤在窄地方，连阵也排不开，简直是老天帮忙。只要对我军有利，为什么不能趁机打？',
 '一个看敌人准备好没有，一个看机会对自己有没有利。书里写请战时称“司马”，写这番反驳时称“子鱼”。',
 'narrow gain drum small','block','再看淝水边的人');

fordLeaf(383,'watch','登城','先在城上看了一眼','苻坚 · 登寿阳城',
 '秦军攻下寿阳。苻坚和苻融登上城，看见晋军队伍整齐，连八公山上的草木也看成了兵。苻坚回头问，这样的对手，谁说他们弱？',
 '下一段写晋军过不去的“肥水”，就是这次说的淝水。城的位置可查。这一段没有给出渡口。',
 'fear watch take water again','block','到水边看两军');
fordLeaf(-638,'hong','泓水','只知道在这一带','《左传》 · 泓水',
 '宋军和楚军在泓水交战。图上圈的是今天河南柘城西北一带。沿着河往哪一段找，隔多宽的水，哪一边朝东，这段话都回答不了。',
 '兵阵图只把守在岸边的一方摆在左边。点开图上的地名，可以核对这个圈怎么来的。',
 'prewar small twice','small','回两军对阵处');

fordLeaf(382,'river','石越','长江之外，还有人','石越 · 劝苻坚缓一缓',
 '苻坚想亲自带兵攻打东晋。石越劝他，晋国有长江可守，百姓也肯为它出力。水摆在那儿，还要看有没有人愿意守。',
 '他也谈到星象。苻坚却有现成的例子，靠着江湖的君主，照样丢了国。',
 'both propose count lost','whip','苻坚举了谁的例子');
fordLeaf(382,'whip','苻坚','有江可守，也会亡国','苻坚 · 反驳石越',
 '苻坚举出夫差和孙皓。他们不也有江湖可以凭借吗，国照样亡了。他还夸口，自己的兵一人扔下一根马鞭，就能把江水截断。',
 '把时间拨回一百零二年前。孙皓手下有人说，给他两万兵、配上大船就能赢。那批人后来怎样了？',
 'lost whips count both offer desert bow','boats','280年 · 查孙皓的旧事');
fordLeaf(382,'fault','再辩','石越不服这个比法','石越 · 回答苻坚',
 '石越说，那些亡国的君主荒淫暴虐，敌人拿下他们当然容易。今天的晋朝纵然算不上好，也没犯下那样的大罪。还是先养兵存粮，等对手露出破绽。',
 '同一桩亡国旧事，苻坚拿它说明江水靠不住，石越在意的是江那头谁还肯替君主卖力。',
 'fault tyrants lost both','watch','383年 · 苻坚登城');
fordLeaf(382,'memory','苻融','先看看自己的兵','苻融 · 单独再劝',
 '群臣退下，苻坚单独留下苻融。苻融说了三条难处，其中一条说的正是秦军自己。仗打得太多，士兵累了，百姓也怕。出兵前还得想想王景略临终说过什么。',
 '景略就是王猛。苻融只提了这句提醒，史书说苻坚没有听从。',
 'rest remember ignore nick','last','375年 · 找王猛的原话');

fordLeaf(280,'boats','许诺','给我两万兵','吴将陶濬 · 答孙皓',
 '晋军大举进攻，陶濬赶回建业。吴主孙皓召他来问水军的情况。陶濬觉得对方的船小，自己只要有两万人，坐上大船，就足够赢。',
 '两万是陶濬要的人数。他说完，吴国就召集人马，准备第二天出发。',
 'offer prepare desert','night','天还没亮，先少了人');
fordLeaf(280,'night','当夜','还没出发，人散了','《通鉴》 · 出发前夜',
 '队伍明天就要出发，当晚聚来的人却逃了个干净。前一句还在谈船大船小，到了这一句，连谁上船都成了问题。',
 '书里只说众人逃散，没交代究竟召齐了多少人。也没交代每个人为什么走。',
 'desert offer','bow','吴主后来怎么办');
fordLeaf(280,'bow','请降','来的是晋国的船','《通鉴》 · 吴主请降',
 '孙皓派人送信请降。晋将王濬带水军来到建业，孙皓把双手反绑，亲自到军门投降。这里有两位名字都写作“濬”的将领，吴将姓陶，晋将姓王。',
 '一百零二年后，苻坚拿孙皓亡国来反驳石越。苻坚没有提到陶濬那一晚。',
 'bow letter entry prepare lost','whip','回到382年 · 苻坚举例');

fordLeaf(375,'begin','病中上书','开头好，未必收得好','王猛 · 病中上书',
 '王猛卧病，给苻坚写了一道奏疏。过去平燕、定蜀，容易得像从地上捡根草。可一个人能把事情做起来，未必能好好收场。',
 '这句话写在奏疏里。过后苻坚亲自来探病，问身后的事，王猛才说到江南的晋朝。',
 'begin conquer sick last','last','临终又说了什么');
fordLeaf(375,'last','临终答话','江南还有一个晋朝','王猛 · 临终答苻坚',
 '苻坚来探病，问王猛以后该怎么办。王猛说，晋朝如今偏在江南，可它接续着原来的朝廷，上下相安。我死后，请别打它的主意。',
 '“正朔相承”怎么懂？后来的注家胡三省认为，王猛虽然在秦国做官，心里也承认晋朝的正统地位。',
 'last resist nick note','memory','七年后 · 谁还记得');
for(const item of fordCuts.values())if(!fordCuts.has(item.act))throw Error('缺下文 '+item.act);

function fordLanding(y,n){
 if(y===-382)return ({前秦:'block',东晋:'ask',寿阳:'watch'})[n];
 if(y===638)return ({宋:'small',楚:'small',泓:'hong','泓水':'hong','泓（泓水）':'hong'})[n];
 if(y===-381)return ({前秦:'whip',东晋:'river'})[n];
 if(y===-374&&(n==='前秦'||n==='东晋'))return 'last';
 if(y===-279&&n==='建业')return 'boats';
}
function fordMatches(q){
 const all=token('图解')===q||token('半渡')===q;
 const row=(k,...words)=>all||words.some(w=>q===token(w))?k:'';
 const list=[
   row('block','淝水','肥水','淝水之战','我众彼寡','我衆彼寡','前秦','383','383年','公元383年','苻坚','苻融','谁要过河','半渡而击'),
   row('small','泓水','泓水之战','宋襄公','宋公','司马','宋楚','彼众我寡','彼眾我寡','前638','前638年','公元前638年'),
   row('river','长江','投鞭断流','伐晋','石越','382','382年','公元382年','苻坚','苻融','孙皓'),
   row('boats','孙皓','陶濬','陶浚','吴亡','灭吴','建业','280年','公元280年'),
   row('last','王猛','王景略','375年','公元375年','遗言')
 ];
 if(!all)list.unshift(row('shout','朱序','阵后'),row('watch','登城','寿阳','八公山','草木皆兵'),row('ask','谢玄','謝𤣥','谢玄传话'),row('gain','子鱼'),row('drum','不鼓不成列','击鼓'),row('half','苻坚退兵','铁骑'));
 return list.filter(Boolean).map(k=>{
    const c=fordCuts.get(k);return atlasShortcut(c.y,k,c.line+' · '+(c.year<0?'前':'')+Math.abs(c.year)+'年');
 }).join('');
}

// The Zuo range is the level of precision actually available in this
// edition. Do not turn the offset in its punctuated excerpt into a raw line.
function fordSpring(key){
 const v=FORD_LEDGER.pieces[key],r=ANNALS.selections.C638,b=r.ranges[v.part];
 const file=ANNALS.books[r.vol],src=pinned('kr',file),offset=b.text.indexOf(v.quote);
 const head=r.header[0];
 return `<section class="atlasExtract" data-reading="${key}" data-part="range">
   <small>《左传》僖公二十二年 · 传</small><h3>${esc(v.by)}</h3>
   <blockquote lang="zh-Hant">${esc(v.quote)}</blockquote><p>${esc(v.plain)}</p>
   <p class="atlasRef">${outside(src.link+'#L'+b.a+'-L'+b.z,'卷五 · 选段第 '+b.a+' 至 '+b.z+' 行')}　${b.section}</p>
   <details class="homeContext"><summary>放回原段</summary>
   <p lang="zh-Hant">${esc(b.text.slice(0,offset))}<mark>${esc(v.quote)}</mark>${esc(b.text.slice(offset+v.quote.length))}</p>
   <p class="rawFile">原有标点，合行节录。行号定位到选段。${outside(src.link+'#L'+head,'年题第 '+head+' 行')}　${esc(r.header[1])}<br>${esc(src.file)}<br>SHA-256　${file.sha256}</p></details>
 </section>`;
}
function fordCitySource(key){
 const d=FORD_LEDGER.points[key];
 return `${d.ancient}概位，东经 ${d.coord[0]}°，北纬 ${d.coord[1]}°。
   ${outside(atlasURL.replace('/tree/','/blob/')+'/js/map_data.js#L'+d.line,(key==='ye'?'三国':'东晋')+'图名第 '+d.line+' 行')}。`;
}
function fordGeo(c){
 const scene=fordGroup(c.key).name;
 const small=scene==='hong'?'宋军在左，楚军在右。楚军还没全部渡水，渡完尚未列阵，列好阵才开战。这三个时刻出自记事。最后两幅取战后的两段话，回看各自怎样理解“未成列”。':
 scene==='fei'?'前秦军队在左，东晋军队在右。谢玄请让时尚未过河，虚描的半渡是假设。渡水进攻和退兵失控才是后面的记载。“初”字以下是史书补写阵后的一声喊。':'';
 const region=scene==='land',song=c.year<0;
 const city=scene==='boats'?'陶濬的许诺、出发前夜和孙皓请降，取自同一年条的三段记事。帆船、人影、城墙用来区分话里的打算和写下来的事。船和人的多少、船型、城形都不表实数或形制。':
 scene==='will'?'一幅取王猛写的奏疏，一幅取史书转述的临终答话。书案、帘帐和墨迹为示意，不复原遗物、病室或人物容貌。':'';
 return `<h3>${region?'城有位置，渡口还没有':small?'左右按角色排':'插图画了什么'}</h3>
 ${small?`<p>${small}</p><p>两边的远近只表示有没有让出地方。颜色区分守岸和渡水，左右不指东西。人数、地形、衣甲、旗号和战阵只为读文。两战相隔一千零二十年，放到一起是编者对读。两段选文没有记载相互影响。</p>`:city?'<p>'+city+'</p>':''}
 ${song||region?`<p>泓水据经纬春秋 ${rowInCSV(ANNALS.points.L_HONG,1)}，今河南省柘城县西北一带。地名与坐标信度均为中。虚圈仅提示范围不明，不量距离，未复原河道。${ccAttribution()}。</p>`:''}
 ${region||!song&&!city?`<p>${fordCitySource('shou')}图上标的是登城观望的城市。史书另写在肥水列阵。原段没有提供足以单独复原渡口的方位和距离。</p>`:''}
 ${region?`<p>${fordCitySource('ye')}借前一年三国图名找建业。全图的280年是西晋图，读投降前的事不能从图色倒推当时归属。图名取《江山时序》，© 2026 DeanChensj，GPL-3.0。</p>
 <p>各处标了不同年份，彼此没有画路线。地形为 Natural Earth 现代地形阴影，水系为同源今河道。长江的线只帮助认方向，不指谈话位置或当时河道。图上不据“江南”画出边界。</p>`:''}
 <p class="atlasNote">选文和读图解释均为研究候选。点年份旁的地图可以回到有分期说明的全图。</p>`;
}
function fordReceipt(c,action,selected){
 const geo=action==='land',at=geo?fordMapRefs(c.key):[];
 const mirror=geo?null:fordMirror(c.key);
 const keys=Array.from(new Set([...at,...c.refs,...mirror?.refs||[]]));
 if(keys.includes(selected))keys.unshift(...keys.splice(keys.indexOf(selected),1));
 const spring=keys.some(k=>FORD_LEDGER.pieces[k].year<0);
 const date=c.year>0?c.year:'前'+(-c.year);
 const material=keys.map((k,i)=>(i===1?'<h3 class="homeRel">一并核对</h3>':'')+
   (FORD_LEDGER.pieces[k].year<0?fordSpring(k):homeRaw(k,FORD_LEDGER))).join('');
 reader.studyProof(geo?'读图依据':c.line,`<article class="atlasProof homeProof fordProof">
   <p class="atlasNote">研究候选　${date}年 · ${esc(c.author)}</p>
   ${geo?fordGeo(c):''}
   ${mirror?`<p class="fordAside"><b>两战对读</b> · 编者按　${esc(mirror.clue)}两段选文没有说谁受了谁的影响。异年原句附在后面。</p>`:''}
   ${material}
   ${spring?eventCol(ANNALS.selections.C638)+'<p class="rawFile">《春秋左傳》KR1e0001 · tls。选段原有标点，白话和图解为编者所加。'+ccShare()+'。</p>':''}
   ${keys.some(k=>FORD_LEDGER.pieces[k].year>0)?atlasAttribution():'<p class="rawFile">漢籍リポジトリ公开转录。原段已在本地。行号链接供联网核查。</p>'}
   </article>`);
}
