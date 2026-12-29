'use strict';
function dRead(t,b,cls=''){
 return `<button type="button" class="edgeWord ${cls}" data-tract="${t}">${b}</button>`;
}
function dVisit(t,b,cls=''){
 return `<button type="button" class="edgeWord ${cls}" data-hear="${t}">${b}</button>`;
}
function dProof(keys,label='核对底本'){
 return `<button type="button" class="evidenceWord" data-witness="${keys}">${label}${icon('book')}</button>`;
}
function dPaper(title,tag,body,tagline=''){
 const node=reader.inspection(title,`<div class="hearPaper"><div class="folioBy">${tag}<span>研究候选</span></div>${body}${tagline?`<section class="furtherHearing">${tagline}</section>`:''}</div>`);
 return node.querySelector('.hearPaper');
}
function sourceInfo(d,clip){
 const file=d.meta,vol=file.file.split('_')[0];
 const url='https://github.com/kanripo/'+vol+'/blob/'+file.commit+'/'+file.file+'#L'+clip.a+(clip.a===clip.b?'':'-L'+clip.b);
 return `<details class="longNote"><summary>文件位置与版本指纹</summary><p class="clarify">以馆方文渊阁四库本转录为准。在线地址供复制，核原行无需联网。</p><code>${url}</code><code>SHA-256　${file.hash}</code><code>Git blob　${file.blob}</code></details>`;
}
function lineRanges(c,year=false){
 const d=ATTIC.books[c.id];
 const range=year?c.year:Array.from({length:c.b-c.a+1},(_,i)=>c.a+i);
 return range.map(n=>{
  const [leaf,raw]=d.rows[n],glyphs=Array.from(raw);
  if(raw.startsWith('<pb:'))return `<span class="breakLeaf">换叶 · ${leaf}</span>`;
  const offsets=c.marks.filter(t=>t[0]===n);
  let last=0,html='';
  for(const [,a,b] of offsets){
   html+=esc(glyphs.slice(last,a).join(''))+'<mark>'+esc(glyphs.slice(a,b).join(''))+'</mark>';
   last=b;
  }
  html+=esc(glyphs.slice(last).join(''));
  return `<div class="sourceIndent"><small>${n}</small><span>${html}</span></div>`;
 }).join('');
}
function showWitness(list){
 const ids=[...new Set(list.split(' '))].filter(k=>Object.hasOwn(ATTIC.clips,k));if(!ids.length)return;
 const canons=ids.map(k=>{
  const clip=ATTIC.clips[k],d=ATTIC.books[clip.id];
  const page=d.rows[clip.a][0],end=d.rows[clip.b][0];
  const folio=page+(end!==page?' 至 '+end:'');
  const rows=clip.a+(clip.a!==clip.b?'–'+clip.b:'');
  const context=clip.year.length?`<details class="longNote"><summary>同卷年目或篇题</summary><div class="proofRows">${lineRanges(clip,true)}</div></details>`:'';
  return `<section class="vouch" data-verified="${k}">
     <div class="citeKind"><strong>${d.name}</strong> <em>${({注:clip.id==='M1'?'赵氏注':'小注',疏:'疏文',经:'经文',文:'正文',赞:'篇末赞语',考证:'卷末考证'})[clip.kind]||clip.kind}</em></div>
     <p class="citeLoc">叶标 ${folio}　·　转录第 ${rows} 行</p>
     <blockquote>${esc(clip.q)}</blockquote>
     <p class="glossLine">${esc(clip.reason)}</p>
     <div class="proofRows" aria-label="转录原行，标出选字">${lineRanges(clip)}</div>
     ${context}${sourceInfo(d,clip)}
    </section>`;
 }).join('');
 dPaper('核原文','文渊阁四库本 · 转录原行',canons+
  `<div class="originFoot">纸色底纹标出选字。摘句标点为编者所加，转录行内的小注、斜线、分段符与异体字保留。叶标依转录所附，未经影印本逐字复校。卷次依此版本。<br><br>漢籍リポジトリ Kanseki Repository · github.com/kanripo<br>转录、摘录、标点与释读依 CC BY-SA 4.0。creativecommons.org/licenses/by-sa/4.0/</div>`);
}
function spoken(ids,title,gloss,after=''){
 const clips=ids.split(' ').map(k=>ATTIC.clips[k]);
 const words=clips.map(c=>c.q).join(' …… ');
 return `<section class="fromRecord"><div class="readingTag"><b>${title}</b>${dProof(ids,clips[0].kind==='注'?'注文原行':'核原行')}</div>
    <button class="inkQuote" data-witness="${ids}">${words}</button>
    <p class="meaning">${gloss}</p>${after?`<p class="clarify">${after}</p>`:''}</section>`;
}
function openingWord(t,s=''){return `<h3>${t}</h3>${s?`<p class="prefatory">${s}</p>`:''}`}
function dSection(text){return '<h4 class="splitInPaper">'+text+'</h4>'}
function fromArchive(k,label){
 return `<button class="edgeWord" data-corpus="${k}">${icon('book')}${label}</button>`;
}
function manner(s){return '<p class="finePrint">'+s+'</p>'}
const preamble='点原句可对照转录原行。白话为编者释读。';
function readTract(kind){
 if(kind==='pavilion'){
   dPaper('原文与白话','《资治通鉴》卷四十三 · 建武十五年',
    simpleStory(kind,dRead('autumn','次年河南的记载')+dProof('ming rank','皇子与封号'))+notesBelow()+
    spoken('mansions','光武帝读到的字','皇帝见陈留官吏的文书上有字。上面写着，颍川、弘农可以去打听，河南、南阳不能去问。','图边的牍文改用简体。两色印记是本书为分组所加，所据是史书的记载。')+
    spoken('street','陈留吏的说辞','皇帝追问这些话的来由和用意。官吏不认，推说是在长寿街上捡的。皇帝动怒了。')+
    spoken('boy','东海公阳在帷幕后说','这名官吏奉了郡里的命令，想来是要打听别处开了多少田，好拿来作比较。')+
    spoken('compare','“相方”两个字 · 注','互相打听垦田的数字，拿来比较。这里是注文对“相方”的解释。')+
    spoken('whom','皇帝接着问，东海公答','既然是为了比较，河南、南阳为什么不能问？东海公说，河南有都城，皇帝身边的臣子多。南阳是皇帝的家乡，近亲多。田宅超出了规定的限度，不能拿来当准绳。')+
    spoken('ack','再问陈留吏','皇帝命虎贲将追问，官吏才如实招认，所说的和东海公的回答相合。')+
    dSection('官吏认了什么')+
    '<p>书中写的是这次问话的结果。四地各有多少田、哪户多占了多少、颍川和弘农的申报能信几分，书里没有附账。光凭这张文书，还不能说哪一郡的官吏更清廉。</p>'+
    `<details class="longNote"><summary>这位东海公是谁</summary><p>《明帝纪》记明帝为光武第四子，建武十五年封东海公。本纪写“莊”，《通鉴》在此写“陽”。两处各照底本。东海公是封号，不能据此把对话画在东海。</p>${dProof('boy ming rank','查称谓与封号')}</details>`+
    manner(preamble),dVisit('autumn','在原图上看次年九月')+dRead('measuring','田地里发生了什么')+dVisit('about','沿年读 · 实情从哪来')+fromArchive('E039','原选段与旧注'));
   return;
 }
 if(kind==='measuring'){
   dPaper('诏令与田间','《后汉书》与《通鉴》 · 公元39年',
    simpleStory(kind,dVisit('pavilion','看文书上的四个地方'))+notesBelow()+
    spoken('order','《光武帝纪》记下的诏令','朝廷命各地核对垦田的顷亩、户口和年龄，还要查办高级地方官偏私不公的情形。')+
    spoken('exam','《通鉴》交代缘由','皇帝认为，各地自己申报的垦田多有不实，户口、年龄也有随意增减的情形。')+
    spoken('atField','《通鉴》写如何丈量','不少刺史、太守弄虚作假，借查田之名把百姓聚到田里，连房屋和村落也量。百姓拦路哭喊。有人宽纵有权势的大户，苛待贫弱的人。','“或”只说有这样的情形，不能据此把四地一一对号入座。')+
    spoken('inspect','听完陈留吏供述之后','书中接着记，朝廷派人查核官员偏私不公的事。','这条与本纪都提到核实官员徇私的事。不能反推全部查办都由这一份文书引起。'),
    dRead('pavilion','读帷幕后的一段对答')+dVisit('autumn','翻到次年九月'));
   return;
 }
 if(kind==='autumn'){
   dPaper('建武十六年','《后汉书》光武帝纪 · 公元40年',
    simpleStory(kind,dRead('pavilion','先前查田的经过'))+notesBelow()+
    spoken('prison','《光武帝纪》秋九月条','河南尹张伋和十多位郡守，因查田不实入狱而死。','这里的河南尹是张伋的官职。条文没有列出其余郡守的姓名，不能判断南阳、颍川、弘农的长官是否在其中。')+
    spoken('after','《通鉴》记同一件事','两书都点出张伋和所坐的罪名。书中“不可问”说的是比较田数，河南的官员仍会因查田不实获罪。','“下狱死”保留为入狱而死。本条没有给每个人写出死因，也没有说是陈留那位官吏的供词牵出了张伋。')+
    `<details class="longNote"><summary>“河南尹”三个字，两种读法</summary><p>翻到《郡国志》，“河南尹”领起一串县名，小注还记下改名的年份。翻回本纪，“河南尹”后面接的是人名张伋。图上照旧写“河南”，把官职连同人名另写在旁边。</p>${dProof('office luo prison','对照郡国志与本纪')}</details>`+
    dSection('后面还有一句“恨”')+
    spoken('regret','《通鉴》另记光武帝与马援','后来，光武帝说，他很后悔先前杀了太多郡守和国相。马援说，他们死有应得，怎么会多？只是死者已去，再也活不过来了。皇帝大笑。','这里只写“后”，谈话年月不详。不能据这句话补出张伋个人的处死过程，也无法从笑声推知皇帝此后的决定。'),
    dVisit('pavilion','看去年的四地')+dRead('measuring','原先要查的是什么')+dVisit('about','沿年读 · 实情从哪来'));
   return;
 }
 if(kind==='terrain'){geographicKey();return}
 if(kind==='listening'){viewAllHearing();return}
 if(kind==='modern'){modernCounters();return}
 if(kind==='feizi'){readFeizi();return}
 if(hearingByKey.has(kind))hearLonger(hearingByKey.get(kind));
}

function geographicKey(){
 const rows=idsOfPlaces.map(k=>{
   const p=PARISHES[k];
   return `<button class="regionRow" data-witness="${p.basis} ${p.seatKey}${k==='nan'?' cai':''}"><b>${p.entry}</b><span>${p.seat}</span><strong>${p.where}</strong>${icon('book')}</button>`;
 }).join('');
 dPaper('四地方位','《后汉书》郡国志 · 以雒阳起算',
  openingWord('读郡名，先认方位','“可问、不可问”取自《通鉴》里的文书。方向与里数取自另一部书里的小注，两者在这里叠读。')+
  `<div class="regional"><div class="regionRow"><span>志中条名</span><span>首县</span><span>从雒阳算</span></div>${rows}</div>`+
  manner('点每一行可以核底本。志书说，郡名下先写的县就是郡治。这里按这条规则读首县。')+
  dProof('convention laterTable','首县的读法与志书的年代')+
  dSection('陈留为什么没有单独列出')+
  '<p>书中先说各郡派人奏事，接着才写到“陈留吏”。陈留说明这位官吏所属的地方。牍上分成两组的地名只有四个，史书也没说文书走了哪条路。</p>'+
  dProof('errand','“陈留”写在何处')+
  dSection('为什么没有郡界和图钉')+
  '<p>志中写了大方向，没有给出逐年郡界或郡治的坐标。字的位置只取方向，宽窄随排版调整。南阳郡治宛，刘秀的籍贯却是南阳蔡阳。不能把整个南阳郡缩成一处“出生地”。</p>'+
  dProof('land cai wan','对照蔡阳和宛')+
  '<p>本纪作“洛阳”，志作“雒阳”。志中河南尹条写到另外的统计年份。三处里数都依小注保留，没把它们当成公元39年实测的直线距离，也没有用它们画道路。</p>'+
  dProof('capital office','定都与河南尹的名称')+
  dSection('底图是哪一年的')+
  '<p>小图取公元36到42年的东汉分期示意。方框指向局部图的取景范围，近似洛阳的位置用来定视野。地形取自 NOAA NCEI 的 ETOPO 2022，水系用 Natural Earth 的现代数据。都只供认方位，不能据此还原汉代的河岸。</p>'+
  `<details class="longNote"><summary>数据来源与许可</summary>${$('credits').content.querySelector('details').innerHTML.replace(/<summary>[^<]+<\/summary>/,'')}</details>`,
  dProof('mansions','查吏牍上的地名')+dVisit('pavilion','回到四地地图'));
}
function readFeizi(){
 dPaper('两种讲法','《韩非子》卷九 · 内储说上七术',
  simpleStory('feizi',dRead('pavilion','光武帝查田的那份文书'))+notesBelow()+
  spoken('gatekeeper','总纲里的两句','听见的、看见的，若不拿来互相查验，就听不到实情。话只能从一道门传进来，臣下便能堵住这道门。')+
  spoken('lu','鲁哀公问，文中由孔子回答','哀公说，大家都在出主意，怎么越商量越乱？这段话先说，有人知道，有人不知道，才有直言讨论的余地。接着说，群臣全跟着季孙讲同一种话，就算问遍鲁国，也像只问一个人。')+
  spoken('luAgain','“一曰”以下，文中换作晏子回答','哀公问，为什么和一国人商量还是免不了乱？晏子把“三人”拆开说。一个人拿错了主意，还有两人能纠正。群臣纵有成百上千，若传的都是一个人的话，哪里凑得出三个人？')+
  dSection('拿它对读这份牍')+
  '<p>陈留郡想打听别郡报了多少田。按皇子的解释，河南住着许多大臣，南阳住着许多皇亲，他们占有的田宅超过了限额。即使四处各自报的全是真数，这两处也不适合拿来比。</p>'+dProof('mansions boy whom','看这份文书和皇子的解释')+
  manner('这是两段文字的对读。四地都报了真数，只是假设。两则问答均按《韩非子》的说例读。这里没有用它们给鲁国安一场谈话，也没有材料表明光武父子据此办事。')+
  dProof('test','“众端参观”的原字'),
  dVisit('pavilion','回看吏牍')+dVisit('about','沿年读 · 实情从哪来')+dRead('modern','换一组数字试试'));
}
function hearLonger(a){
 const counterpart=dVisit('about','沿年读 · 实情从哪来')+dRead('feizi','《韩非子》的两种讲法');
 const eligible=a.source&&['C542','H206'].includes(a.source);
 let body='',more='';
 if(eligible){
   const l=byKey(a.source),q=l.source.text;
   const note=a.y===542?'然明提出拆除，子产的理由是，议论里有值得学的东西。读到“防川”一层，才见他担心的另一件事。堵住怨言，积到决口的时候，就难以挽回。':'这里“图藉”两个字，既牵出地图上的险关，也牵出簿册里的人户和强弱。沛公能知道这些情形，是《通鉴》在这段里明确说出的用处。';
   body=openingWord(a.title)+`<section class="fromRecord"><div class="readingTag"><b>本书原选段</b>${fromArchive(l.key,'逐句读与出处')}</div><button class="inkQuote" data-corpus="${l.key}">${esc(q.split('……')[0])}</button><p class="meaning">${a.say}</p></section><p>${note}</p>`;
   more=fromArchive(l.key,'原卷、校记与版本');
 }else if(a.id==='messengers'){
   body=openingWord('一先一后，两个报法','先看陈胜等人做了什么，再读到二世面前的两份消息。')+
    spoken('rise','同一年的上文','陈胜当了将军，吴广当了都尉，攻下大泽乡。接着收兵进攻蕲县，蕲县也被攻下。')+
    spoken('alarm','先到的谒者','此时许多郡县苦于秦法，有人杀了长官响应陈胜。一名谒者从东方来，报告有人反叛。二世发怒，把谒者交给官吏处置。','“以反者闻”是史家叙述。没有给这位谒者补一句直接引语。')+
    spoken('quiet','后到的使者','二世再问，后来的使者说，不过是些小偷小摸，郡守、郡尉正派人追捕，如今都抓到了，无须担心。二世很高兴。')+
    dSection('两种说法，两种待遇')+
    '<p>先来的把事说成反叛，自己被交给官吏。后来的把事说小了，二世反而高兴。史书写出了这层反差。第二人是否听说过第一人的遭遇，仍然不知道。</p>';
   more=fromArchive('Q209','同年 · 陈胜、吴广原选段');
 }else if(a.id==='decree'){
   body=openingWord('同一卷里，两次说“除”','《通鉴》把两条相近的记载放在了不同的年份。')+
    spoken('earlier','前187年 · 高后元年','这一年正月，记载说废除了三族罪和妖言令。')+
    spoken('hear','前178年 · 文帝二年','文帝说，古时朝廷设旗、立木，让人进善言、说过失。现在有了诽谤、妖言之罪，群臣不敢畅所欲言，自己也无从听到过错。这样怎么能招来远方的贤良？废除这些罪名吧。')+
    spoken('again','为什么又要除一次 · 注引师古','高后元年已经下诏废除妖言令，如今还有这种罪，注家由此推想，中间又设了这一条。','这个推想属于注文。两条正文没有提供重设法令的日期，也没说前后束缚言论的范围完全相同。')+
    dSection('从敢说，到能不能听到')+
    '<p>子产愿意留下乡校，理由之一是能听见大家说执政哪里不好。文帝的诏令则直接把“官员不敢说”和“自己听不见”连在一起。两段都讲纠错，却没有证据把它们写成师承。</p>';
   more=dVisit('square','前542年 · 回到乡校')+dVisit('messengers','前209年 · 回看使者');
 }
 if(body)dPaper('原文与白话',a.time,simpleStory(a.id)+notesBelow()+body+manner(a.scope),more+counterpart);
}

function viewAllHearing(){
 const s=current();
 const here=isLocal(s)||listening(s)?s.y:null;
 const entries=[
  '郑人在乡校议论政事。子产想听听，哪件事做得不好，可以改。',
  '报出反叛，来人被交给官吏。说只是小偷小摸，二世倒高兴了。',
  '地图、簿册到了手里，远处的关塞和人户就有了着落。',
  '文帝下诏除罪。他担心臣子不敢把话说尽，自己也就听不到过失。',
  '一张吏牍，四地分两边。要打听别处的田数，先得想清楚，谁的数能作准。',
  '书里又见河南。这一次，记下的是因查田不实而下狱的官员。'
 ];
 const rows=AUDIENCE.map((v,i)=>`<button class="voiceRow" data-hear="${v.id}" aria-current="${v.y===here}">
  <span class="byWhen">${displayYear(v.y)}<small>${v.n}</small></span><span><b>${v.study}</b><span>${entries[i]}</span></span></button>`).join('');
 dPaper('沿年读','春秋至东汉 · 编者并读',
  openingWord('实情从哪来','从乡校里的一句议论，到案头的一册田数。谁敢把实情说出来？又凭什么知道，眼前这份数拿来比得合适？')+
  `<div class="voicesByDate">${rows}</div>`+
  manner('点任一行回到那一年的地图。年份循本书年条，各段各有处境，不据先后推断师承。')+
  dSection('再读一步')+
  `<div class="unplacedReadings"><button data-tract="feizi"><em>《韩非子》</em><b>问了一国，只听见一个人</b><span>一件事，书中另有一种讲法</span></button>
   <button data-tract="modern"><em>放到今天</em><b>排队等了十八分钟</b><span>换一组参照，自己动手比</span></button></div>`,
  `<button class="edgeWord" data-whole-study="H167">另读一题 · 刑罚的轻重</button>`);
}
function modernCounters(){
 const list=[['甲','只取件',8],['乙','只取件',10],['丙','综合办理',20],['丁','综合办理',22]];
 const rows=list.map(([name,type,n],i)=>`<button aria-pressed="true" data-counter="${i}" class="counterBar">
    <b>${name}</b><small>${type}</small><span><i style="width:${n/24*100}%"></i></span><em>${n} 分</em></button>`).join('');
 const p=dPaper('放到今天','虚构情境 · 数字为演示而设',
   openingWord('排队等了十八分钟','你常去的综合窗口公布了平均等候时间，十八分钟。附近还有四个窗口，两个只领证件，两个能办各种手续。')+
   `<div class="counterWork"><strong>综合窗口　18 分钟</strong><p class="tickHelp">点下方任一行，留下想拿来比的窗口。</p>
    <div class="counterRows">${rows}</div><div class="readout" role="status" aria-live="polite"></div>
    <div class="resetMean"><button data-mean="same">只和综合窗口比</button><button data-mean="all">四处都算</button></div></div>`+
   '<p>十八分钟始终没变。只取件和综合办理，接的活儿却不同。把谁算进来，足以改变“快”或“慢”的判断。</p>'+
   manner('这里只算选中各处平均等候时间的算术平均，每个窗口权重相同。没有各处人数，算不出全体办事人的平均等候时间。这里选读的原文没列四地田数，这些分钟数与四个郡没有对应关系。')+
   dSection('三条消息，都说慢了三分钟')+
   '<p>还是刚才那个窗口。你在三个地方看到同一个说法。每一处，都有人去计时了吗？</p>'+
   `<details class="paperTree"><summary><span class="printVoices">
     <span>社区报<b>多等 3 分钟</b></span><span>街坊群<b>慢了 3 分钟</b></span><span>短视频<b>比别处慢 3 分钟</b></span></span>
     <svg class="treeLinks" viewBox="0 0 300 41" preserveAspectRatio="none" aria-hidden="true"><path d="M50 2V11Q50 21 60 21H140Q150 21 150 31V39 M150 2V39 M250 2V11Q250 21 240 21H160Q150 21 150 31V39"/></svg>
     <span class="readTree"><span>查这三条消息的来处</span><b>同一张表　·　四处平均 15 分钟</b></span>
    </summary>
    <p>社区报摘了这张表，群里传的是表的照片，视频读的是同一张表。三次转述只带来一次统计。至于“慢三分钟”这个判断，还得回去看看表里选了哪四处。</p>
    <p>三份消息同出一处，只凭转述的次数，判断不了原表准不准。</p>
    ${dRead('feizi','再读《韩非子》里的“三人”')}
   </details>`+
   dSection('回到吏牍')+
   '<p>就算四地各报各的，也都说了实话，拿哪一处作准仍要斟酌。东海公提出的理由是“田宅踰制”。窗口分工只用来演示如何选择比较对象。古书没有说当时还算过平均数。</p>',
   dProof('boy compare whom','读“相方”与“为准”')+dVisit('pavilion','回到四地地图'));
 const controls=Array.from(p.querySelectorAll('[data-counter]'));
 const set=(item,on)=>item.setAttribute('aria-pressed',String(on)),on=item=>item.getAttribute('aria-pressed')==='true';
 function showMean(){
   const numbers=controls.flatMap((b,i)=>on(b)?[list[i][2]]:[]);
   const box=p.querySelector('.readout'),n=numbers.length;
   if(!n){box.innerHTML='<b>还没有参照</b><span>选一处或几处再比。</span>';return}
   const mean=numbers.reduce((a,v)=>a+v,0)/n,difference=Math.abs(mean-18),rounded=f=>Number(f.toFixed(1));
   const result=difference<1e-7?'一样久':(mean>18?'快':'慢')+'了'+(difference!==rounded(difference)?'约':'')+rounded(difference)+'分钟';
   box.innerHTML=`<span>${n} 处平均等候 <b>${rounded(mean)}</b> 分钟</span><strong>你这里${result}</strong>`;
 }
 for(const btn of controls)btn.onclick=()=>{set(btn,!on(btn));showMean()};
 for(const btn of p.querySelectorAll('[data-mean]'))btn.onclick=()=>{controls.forEach((b,i)=>set(b,btn.dataset.mean==='all'||i>=2));showMean()};
 showMean();
}
function hearingSearch(q,dates){
 if(!q)return '';
 const extra=[];
 const common='实情从哪来';
 const words={
  square:'乡校 然明 子产 郑人 毁乡校',
  messengers:'秦二世 秦末 蕲县 陈胜 吴广 报信 谒者 使者 造反 小偷小摸 不足忧',
  register:'图籍 图藉 秦丞相府 咸阳 萧何 沛公',
  decree:'汉文帝 诽谤 妖言 訞言 过失 高后 前187 除罪',
  pavilion:'光武帝 光武度田 度田 查田亩 田亩 垦田 刘秀 陳留 陈留 陈留吏牍 近臣 近亲 田宅 阳翟 颍川 颖川 潁川 弘农 𢎞農 河南 南阳 帝乡 帝城 雒阳 洛阳 蔡阳 宛 公元39 官吏 东海公 田数 乡里 吏牍 可问 不可问',
  autumn:'河南 河南尹 张伋 入狱 田亩 度田不实 马援 郡守 近臣 光武帝'
 };
 const citeKeys={
  messengers:'alarm quiet rise',decree:'earlier hear again',
  pavilion:'mansions errand exam atField street boy compare whom ack inspect ming rank order land capital west east south luo yang wan cai gate convention office',
  autumn:'prison after regret'
 };
 if(token(common).includes(q)&&q.length>=2)extra.push(dVisit('about','沿年读 · 实情从哪来'));
 for(const a of AUDIENCE){
   const val=words[a.id],clues=citeKeys[a.id]?.split(' ')||[];
   const recognized=val.split(' ').some(t=>token(t).includes(q))||clues.some(k=>token(ATTIC.clips[k].q).includes(q));
   if(!recognized&&!dates.includes(a.y))continue;
   const name=a.id==='pavilion'?'光武度田 · 文书上的四地':a.id==='autumn'?'度田次年':a.study;
   const place=a.id==='pavilion'?({__proto__:null,河南:'henan',雒阳:'henan',洛阳:'henan',南阳:'nan',蔡阳:'nan',宛:'nan',弘农:'hong',颍川:'ying',潁川:'ying',颖川:'ying',阳翟:'ying'})[q]:'';
   extra.push(`<button class="edgeWord" data-hear="${a.id}" ${place?'data-parish="'+place+'"':''}>${icon('map')}${displayYear(a.y)}　${name}</button>`);
 }
 if('韩非子 韩非 众端参观 参验 鲁哀公 孔子 晏子 季孙 只听见一个人'.split(' ').some(t=>token(t).includes(q))||['lu','luAgain','gatekeeper','test'].some(k=>token(ATTIC.clips[k].q).includes(q)))extra.push(dRead('feizi','《韩非子》众端参观 · 未系年'));
 if('排队 平均数 参照 现代 今天'.split(' ').some(t=>token(t).includes(q)))extra.push(dRead('modern','放到今天 · 等了十八分钟'));
 return extra.length?'<div class="hearingResults">'+extra.join('')+'</div>':'';
}
function connectEssays(){
 function handle(e){
   const b=e.target.closest('button');if(!b||e.defaultPrevented)return;
   const data=b.dataset;
   if(data.witness)showWitness(data.witness);
   else if(data.tract)readTract(data.tract);
   else if(data.parish)intoField(-38,data.parish,false,!e.detail);
   else if(data.hear)openHearing(data.hear,!e.detail);
   else if(data.corpus)reader.read(byKey(data.corpus));
 }
 for(const b of [$('paper'),$('districts'),paperNote,$('bookmarks')])b.addEventListener('click',handle);
}
