'use strict';
// An ordinal is the main atlas's civil year code, not a position on the inset.
// Routes expose one reading, never a claim that two households are identical.
const homeYears=[
 [356,'守洛阳','guard','守城与迁民','桓温入洛'],
 [362,'议迁都','north','洛阳与江南','北迁之议'],
 [364,'查户口','place','住处与户口','就地登记'],
 [389,'算人丁','sixteen','十六岁算几丁','范甯上书'],
 [413,'留例外','both','晋陵的例外','重申旧制']
];
const homesteads=new Map(homeYears.map(([year,tab,key,label,heading])=>[1-year,{year,tab,key,label,heading}]));
const isHearth=y=>homesteads.has(y);
const homeCuts=new Map();
function carveHome(year,key,line,author,words,aside,proof,act,caption){
 const y=1-year,refs=proof.split(' '),entry=homesteads.get(y);
 if(!entry||homeCuts.has(key)||!refs.every(r=>Object.hasOwn(HOMETEXT.pieces,r))||!refs.some(r=>HOMETEXT.pieces[r].year===year))throw Error('图句未定 '+key);
 homeCuts.set(key,{y,key,year,line,author,words,aside,refs,act,caption,side:'roots',topic:entry.heading,quote:HOMETEXT.pieces[refs[0]].quote});
}
carveHome(356,'guard','洛阳留下了谁','守城 · 已发生',
 '桓温从江陵出兵北伐。打到洛阳，周成率众投降。桓温留下两千人守城、保护皇陵，却让另一批人离开。',
 '两千，数的是留下来守城的人。再看看史书怎样数离开的人。',
 'post take away campaign','south','看迁走的人');
carveHome(356,'south','三千多家往南去','迁民 · 已发生',
 '桓温把投降的三千多户百姓迁到长江与汉水之间。守城的是两千人，迁走的却是三千多家。一个按人算，一个按户算。',
 '史书只写到这片地方。哪一家落在哪座城，没有交代。',
 'away take post campaign','north','362年 · 桓温又要迁人');

carveHome(362,'north','城在北，家在南','桓温 · 请朝廷迁都',
 '洛阳告急，桓温派水军去救，又请朝廷迁都洛阳，让永嘉之乱以来逃到江南的人都往北搬，好让洛阳一带多些人。',
 '六年前，桓温把投降的百姓往南迁。这回他要南渡避乱的人往北搬。书里没说是同一批人。',
 'north court rescue no away campaign bank','home','听孙绰算一笔家账');
carveHome(362,'home','一家人怎么搬','孙绰 · 请缓一缓',
 '祖辈逃到江南时，老家还在北方。如今儿子老了，孙子大了，亲人的坟也在江南排成了行。孙绰问，田宅卖不掉，车船又找不到，叫这一家人怎么上路？',
 '孙绰也赞成派将领守洛阳。两个人的分歧在于先办哪件事。',
 'kin roots sun before wait bank','wait','先守城，还是先搬家');
carveHome(362,'wait','先守住，再谈搬','孙绰 · 先后有别',
 '桓温想让百姓北迁，充实洛阳一带。孙绰却说，先守住洛阳，等到粮运得进来，田里有了积粮，战事平息，再慢慢商量搬家。',
 '孙绰担心百姓倒在路上。粮还没着落，怎么能先让百姓动身？',
 'wait before north no sun road bank','outcome','后来搬了吗');
carveHome(362,'outcome','水军已出发','《通鉴》 · 记结果',
 '桓温“遣”三千水军去守洛阳，人已经派出去了。说到迁都和百姓北迁，史书用的却是“請”字，还得等朝廷点头。',
 '迁都果然没办成。有人早就料到了这个结果。',
 'no forecast motive fear rescue court north wait bank','place','364年 · 再看户口');

carveHome(364,'place','房子没动，户口呢','东晋朝廷 · 下令清查',
 '有些人家早已搬到江南，户口却不归住处所在的郡县管。东晋下令清查户口。照胡三省的解释，如今住在哪儿，就按哪儿的本地人登记。这叫“土断”。',
 '两年前议的是搬家。现在要改的，是这户人家归哪儿管。究竟改了多少户，史书没给数字。',
 'check settled separate geng old no','separate','原来归谁管');
carveHome(364,'separate','住一起，分开管','胡三省注 · 解释旧办法',
 '北方人避乱南下，江南曾为他们另设郡县，叫“侨立郡县”。这样一来，哪怕住在一起，迁来的人和本地人的户口也可能分归两处管。',
 '人住在江南，另设的郡县也在江南。只看郡县的来历，容易把人想得太远了。',
 'separate check settled old','place','看土断怎样改');

carveHome(389,'family','谁家祖先没搬过家','范甯 · 主张就地登记',
 '孙绰提起江南的坟墓和田宅，劝朝廷别急着让人北迁。二十七年后，范甯说，南渡的人早在江南安了家。谁家祖先没搬过？户口也该按住处登记。',
 '两人说的未必是同一批人。范甯还替孩子说了句话。他嫌官府派差役，太早把孩子当成了大人。',
 'ancestors jobs file child kin roots wait','sixteen','看十六岁算几丁');
for(const [age,key,now,plan,desc,lead] of [
 [13,'thirteen','半丁','未到半丁','按旧办法，十三岁已算半丁。照范甯的提议，得等到十六岁才算。','now'],
 [16,'sixteen','全丁','半丁','按旧例，十六岁就算全丁。范甯嫌太早，主张十六岁先算半丁，二十岁才算全丁。','ask'],
 [20,'twenty','全丁','全丁','到了二十岁，两边都算全丁。可按原来的办法，十六岁就算全丁。按范甯的提议，要晚四年才顶一个成年劳力。','ask']
]){
 carveHome(389,key,'几岁顶一个大人','范甯 · 请把年龄往后推',
   '官府征派差役，按一个成年劳力算，叫“全丁”。往下一档叫“半丁”。'+desc,
   '范甯嫌孩子担子重。皇帝采纳了许多意见，改年龄这条有没有照办，书里没写。',
   lead+(lead==='ask'?' now':' ask')+' child taken tired','family','他还想改户口');
 Object.assign(homeCuts.get(key),{age,now,plan});
}

carveHome(413,'both','晋陵的例外','《通鉴》 · 记这次执行',
 '朝廷又按住处登记户口，这回留了一个例外。要从徐、兖、青三州中的一州迁来，又住在晋陵，才合得上书里这句话。',
 '为什么单提晋陵？胡三省解释，三州的军事长官多在这里办公，所以此地很难照办。',
 'limit offices join again','petition','刘裕为何要重提');
carveHome(413,'origin','只知道从哪儿来','只知来处',
 '知道一户人家来自徐、兖、青三州中的一州，还不够。原文接下来要看，这家人现在住在哪儿。',
 '住处没写，就还不能断定这家人在不在例外之内。',
 'limit offices','both','补看住处');
carveHome(413,'resident','只知道住在哪儿','只知住处',
 '只知道住在晋陵，能说这家人不用照新令办吗？还得回到句子开头，看看写的是从哪儿来的人。',
 '史书没有把晋陵所有的住户都列作例外。',
 'limit offices','both','补看来处');
carveHome(413,'petition','隔了四十九年','刘裕 · 请求重申旧制',
 '刘裕说，从前按住处登记户口，国家因此富足。后来规定渐渐松了，他请朝廷重新照办。他提的“庚戌土断”，胡三省注得很清楚，正是364年那道令。',
 '富足的原因是刘裕的判断。史书另记了这一次的结果，许多为南渡者另设的郡县合并或撤销了。',
 'rich remember dating again join geng','both','看实际留下的例外');
for(const item of homesteads.values()){
 const k=homeCuts.get(item.key);
 if(!k||k.year!==item.year)throw Error('图中年份不符');
}
const cutAt=(y,key)=>homeCuts.get(key)?.y===y?homeCuts.get(key):undefined;
const birthYear=y=>homesteads.get(y)?.key;
// Map captions name the argument about registration. Beside the map the
// illustrated shortcut names the concrete example (age or exception).
const fromCountry=y=>y===1-389?'family':y===1-413?'petition':birthYear(y);
const onStrip=y=>y===1-389?'family':birthYear(y);
const yearTab=(y,key)=>({south:'迁百姓',family:'说祖先',petition:'提旧令'})[key]||homesteads.get(y).tab;

function settleCluster(y,k){
 const record=homesteads.get(y);
 return record&&[y,cutAt(y,k)?.key||record.key,record.label];
}
function homeMatches(q){
 if(!q)return '';
 const match=(...terms)=>terms.some(t=>q===token(t));
 const all=match('乡关','鄉關','图解');
 const items=[];
 if(all||match('356','公元356年','356年','桓温','桓溫','洛阳守城','江汉','江汉之间','守城','三千余家','周成','降民','降民南迁','迁民','洛阳与江南'))items.push('south');
 if(all||match('362','公元362年','362年','桓温','桓溫','洛阳','迁都','北迁','江表','江外','还都洛阳','议迁都','江南','洛阳与江南','北迁之议','南渡','永嘉之乱') )items.push('north');
 if(match('王述','事果不行','舟师','舟師','水军','后来搬了吗'))items.push('outcome');
 if(match('孙绰','孫綽','一家人','田宅','坟墓','故乡','故鄉','墓','上路','粮道'))items.push(match('粮道')?'wait':'home');
 if(all||match('364','公元364年','364年','户口','户籍','土断','土斷','侨立郡县','侨郡','侨县','侨民','就地入籍','庚戌制','白籍','住处与户口'))items.push(match('侨立郡县','侨郡','侨县','侨民')?'separate':'place');
 if(all||match('389','公元389年','389年','户籍','土断','土斷','范甯','范宁','范寧','全丁','半丁','丁役','十六岁','十三岁','二十岁','差役','徭役','成丁','祖先','祖辈','说祖先','安家','16岁','13岁','20岁','算人丁'))items.push(match('十三岁','13岁')?'thirteen':match('二十岁','20岁')?'twenty':match('祖先','祖辈','说祖先','安家','土断','土斷')?'family':'sixteen');
 if(all||match('413','公元413年','413年','刘裕','晉陵','晋陵','户籍','土断','土斷','庚戌制','晋陵例外','徐兖青','旧制'))items.push(match('刘裕','旧制','庚戌制')?'petition':'both');
 return items.map(k=>{
    const {y,line,year}=homeCuts.get(k);
    return atlasShortcut(y,k,line+' · '+year+'年');
 }).join('');
}
function homeRaw(key,ledger=HOMETEXT){
 const v=ledger.pieces[key],book=ledger.sources[v.vol],heading=ledger.dates[v.year];
 const start=Object.keys(v.spans),row=n=>book.rows[n],folio=n=>row(n)[0].replace(/^KR2b0007_WYG_|>$/g,'');
 const loc={a:+start[0],z:+start.at(-1),first:folio(start[0]),last:folio(start.at(-1))};
 const isNote=v.note;
 const title=(isNote?'注在':'')+v.year+'年条 · 卷'+v.vol+' · '+(isNote?'胡三省注':'《资治通鉴》正文');
 const lines=start.map(n=>{
   let offset=0,html='';
   const t=Array.from(row(n)[1]),indices=v.spans[n];
   for(let a=0;a<indices.length;a++){
     const i=indices[a];let end=i+1;
     while(indices[a+1]===end)end++,a++;
     html+=esc(t.slice(offset,i).join(''))+'<mark>'+esc(t.slice(i,end).join(''))+'</mark>';
     offset=end;
   }
   return `<p data-raw-line="${n}"><small>${n}</small><span lang="zh-Hant">${html+esc(t.slice(offset).join(''))}</span></p>`;
 }).join('');
 const context=()=>{
   if(isNote||!v.run.includes('.'))return '';
   const [date,num]=v.run.split('.'),full=WITNESS.excerpts['K'+date].loc[+num].text;
   if(v.quote===full)return '';
   const position=full.indexOf(v.quote);
   if(position<0||position!==full.lastIndexOf(v.quote))throw Error('定位失败 '+key);
   return `<details class="homeContext"><summary>放回原段</summary><p lang="zh-Hant">${esc(full.slice(0,position))}<mark>${esc(v.quote)}</mark>${esc(full.slice(position+v.quote.length))}</p></details>`;
 };
 const topic=heading?
   esc(heading.reign)+'　'+outside(wyp(book)+'#L'+heading.j,'年题第 '+heading.j+' 行'):'晋成帝咸康七年 · 较早的记事';
 return `<section class="atlasExtract" data-reading="${key}" data-part="${isNote?'note':'text'}">
   <small>${title}</small><h3>${esc(v.by)}</h3>
   <blockquote lang="zh-Hant">${esc(v.quote)}</blockquote><p>${esc(v.plain)}</p>
   <p class="atlasRef">${rangeSource(book,loc)}</p>
   ${context()}<details class="rawSpans"><summary>核对转录原行</summary>
     <div class="rubRows">${lines}</div><p class="rawFile">${topic}<br>${esc(book.meta.file)}　WYG<br>SHA-256　${book.meta.sha256}</p>
   </details></section>`;
}
function homeReceipt(c,action,selected){
 const geo=action==='land';
 const highlight=geo&&(c.year===356?'away':c.year===362?'bank':'')||selected;
 const sayings=c.key==='family'&&!geo&&['jobs','kin'].includes(selected);
 const pair=sayings?(selected==='kin'?['kin','roots','wait']:['jobs','file','ancestors']):[];
 const choice=pair.length?[...pair,...c.refs.filter(k=>!pair.includes(k))]:
   c.refs.includes(highlight)?[highlight,...c.refs.filter(k=>k!==highlight)]:c.refs;
 const attribution=sayings?(selected==='kin'?'362年 · 孙绰请缓迁':'389年 · 范甯议户口'):c.year+'年 · '+c.author;
 const location=geo&&c.year<=362;
 const body=geo?`<h3>${location?'图上的圆点只标洛阳':'名册上的示意'}</h3>`+(location?
   `<p>${c.year===356?'史书只说迁到“江汉之间”。“江”指长江，“汉”指汉水。':'胡三省解释，中原人把江南叫作“江表”。单凭这个词，没法知道说话的人当时身在何处。'}这里只说到一片地方，没有写明各家住在哪里。下面的人家是插图。</p>
   <p>洛阳的圆点取自《江山时序》东晋图名。城楼是插图，不是复原图。</p>
   <p>全图的底色合画了352至369年，把洛阳涂在前燕一侧，不能只凭颜色判断守军。这里按当年记载讲守城，借今天的山河辨方向。</p>
   <p>${homeSource()} 这里借用了总图的现代地形。地形底纸取自 Natural Earth Shaded Relief。水系也取自 Natural Earth，都是今天的河山，只用来辨方向。</p>`: 
   `<p>这里画的是读文用的示意，不是古代户籍实物。图中的房屋、名字栏和印记都没有地理坐标。在江南另立郡县和依现住地登记，是两种管理方式。两套名册放在一起，不表示同一户同时登记两次。</p>
    <p>${c.year===389?'只对照范甯提到的三处年龄门槛。全丁、半丁是文字中的划分，不折算工日、钱粮。':c.year===413?'三州和晋陵都是原文用词。这里没有晋陵的同版图名点，也不据政域颜色复原辖境。':'三月的查户令没有写明办理的城市。户口变化只画办法，实际办了多少户未详。'}</p>`):'';
 reader.studyProof(geo?'读图依据':c.line,`<article class="atlasProof homeProof">
   <p class="atlasNote">研究候选　${esc(attribution)}</p>${body}
   ${c.key==='family'?'<p class="atlasNote">田地和坟墓画在一起，方便对照两份奏疏。史书没有说两人谈的是同一户，也没有说范甯读过孙绰的奏疏。</p>':''}
   ${c.key==='outcome'?'<p class="atlasNote">王述的判断在卷101第240至241行，结果在第249行。两处隔段对读，中间有省略。这里看不出迁都议为何没有实行。</p>':''}
   ${choice.map((k,i)=>(i===1?'<h3 class="homeRel">还依据了这些话</h3>':'')+homeRaw(k)).join('')}
   ${atlasAttribution()}</article>`);
}
