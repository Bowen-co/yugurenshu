'use strict';
// Plain readings and statements of uncertainty are editorial. Each short
// quotation is joined to its own version and line range before it can appear.
const margins=new Map();
function marginReading(code,title,plain){
 if(!Object.hasOwn(measureCuts,code)||margins.has(code)||!plain)throw Error('核对译读 '+code);
 margins.set(code,{title,plain});
}
marginReading('rites','《论语》记孔子的话','用政令来引导，用刑罚使人守规矩，人们会设法免受处罚，却不觉得可耻。以德引导，以礼规范，人有了羞耻心，就会归正。这里的「格」依本卷注文解为「正」。');
marginReading('law','《韩非子》论治众','治国不靠别人主动为我做好事，要靠让人无法作恶。靠前一条，一国也数不出多少人。用后一条，可以让举国守规矩。治理要顾及多数，因而把力气用在法上。');
marginReading('many','一国之大，不能专等好人','不用奖惩，只盼百姓自己做好，明主不看重这一套。国法不能有失，要管的人又不止一个。');
marginReading('charge','上书之前','二世多次责问李斯，身居高位，怎么会闹出这么多盗贼。李斯害怕失去爵禄，便迎合二世，称贤明的君主一定会督察、责罚臣下。');
marginReading('control','李斯用「申韓」说明督责','照李斯的说法，做君主的要是不会用申、韩的办法督察臣下，反而辛苦自己迁就百姓，就成了百姓的仆役。君主能督责、独断，权力就不会落在臣下手里。这里没写他引的是哪一篇。');
marginReading('alarm','李斯的预期与书中的下文','李斯估计，官民连补救过失都来不及，哪里还敢生变。二世听了高兴，督责更严。征税狠的算能吏，杀人多的算忠臣。文中形容受刑者塞满道路，死者堆积在市上，最后却说秦人更害怕，动了作乱的念头。');
marginReading('pledge','还军霸上以后','沛公向父老立约。杀人偿命，伤人和盗窃按罪受罚，余下的秦法都撤去。');
marginReading('cheer','父老听见以后的反应','沛公派人和秦吏一起向县乡百姓宣告，书里说秦人大喜，争着送来牛羊酒食。这里只节到献食，不能把这句话当成长久的民意调查。');
marginReading('trial','从长安读这封信','《汉书》说缇萦随父到长安上书。她说父亲在齐以廉平著称，如今要受刑。人死不能复生，身体残缺也接不回去。以后即使想改过，也没有路了。');
marginReading('daughter','缇萦愿意付出的代价','缇萦说，人死不能再活，残断的肢体不能接回。她情愿没身做官婢，替父亲赎罪，让他有机会重新做人。');
marginReading('teaching','文帝诏令','人有过失，教导还没给，刑罚已先到了。就算想改过行善，也没有路可走。文帝说，自己十分怜惜这样的人。');
marginReading('prince','皇帝先问自己的责任','已有三种肉刑，奸恶却没停下。文帝追问，是否因为自己德行浅薄、教化不明。');
marginReading('newLaw','除肉刑，还须找替代的办法','文帝下诏除去肉刑，另想办法替代。新处罚的具体数目，是下文大臣议定的。');
marginReading('count','张苍、冯敬所议的两项','原来判劓刑，也就是割鼻的，改打三百下。原判斩左足的，改打五百下。「止」按足来读。');
marginReading('reform','只差一个左右','《汉书》把两条挨着写。斩左足，改为笞五百。斩右足，列在后面几种罪里。读到句末的「皆弃市」，才知道这一列都要处死。「止」在这里指脚。缇萦的父亲当时该受哪一种刑，不能从这张表里倒推。');
marginReading('observed','《汉书》记批准与后来所见','大臣上奏，皇帝批准。书里接着说，表面是轻刑，实际上却要命。原判斩右足的改处死刑。原判斩左足、割鼻的改打五百、三百下，常有人因此而死。');
marginReading('cost','《通鉴》在景帝元年回看','文帝改刑后，重笞仍常致人死亡。这里先说原判斩右足者改死刑，再讲两种笞数，不能把三项看成同一种处罚。');
marginReading('firstCut','景帝第一次减笞','诏令说，这样打下去，跟重罪的刑罚没有分别。侥幸活下来，也难正常生活。于是五百改三百，三百改二百。');
marginReading('secondCut','再次减轻，又定箠令','笞数已经下调，挨打的人仍难保全。于是再减，三百改二百，二百改一百，另定行刑用杖的规矩。');
marginReading('switch','怎样打，谁来打','用五尺竹杖，粗端一寸，末端薄半寸，竹节要削平。打在臀部，打完一罪规定的数目才换人。');
marginReading('spared','《通鉴》的两层判断','从此受笞的人得以保全。接着史家又担心，死刑太重，免死以后的处罚太轻，人容易触犯。这里节录的是评价。');
marginReading('counts','《汉书》把两次减笞写在一起','景帝元年，五百改三百，三百改二百，仍不能保全性命。到中六年，又有诏令说，有的人还没打完就死了。两档各再减一百。诏书还说，笞打本为教导，须规定行刑的竹杖。');
marginReading('tools','《汉书》在「得全」之后多写了一笔','大臣请规定竹杖的长短粗细，削平竹节，打在臀部，行刑中途不许换人。书中说从此受笞者得以保全，又说酷吏仍借笞刑立威。');
marginReading('annals','《景帝纪》另指向《刑法志》','考虑到酷吏行法失当，皇帝下诏减笞，定下箠令。这里把细节留给《刑法志》。同书互见，不能算成两次独立调查。');
marginReading('oldRule','从前朝沿用下来的习惯','当时沿用永平年间的做法，官吏办事严苛，尚书判事多偏重。陈宠趁新君即位上疏，想改掉旧习。');
marginReading('temper','陈宠分了两个时候','过去从严断案，是为威慑奸恶。陈宠认为奸恶已经平息，应该用宽缓调剂。皇帝虽屡次下诏，主管官员却还没有完全照办。');
marginReading('strings','大弦和小弦','陈宠把治理比成给琴瑟调弦。大弦太紧，小弦就断了。他请皇帝去掉烦苛的规定，减轻笞打。皇帝采纳，办事力求宽厚。');
marginReading('father','曹操问，陈群代述父议','曹操想恢复肉刑，叫陈群申述父亲陈纪的见解。陈群说，父亲认为汉朝废肉刑、加重笞打，原意仁慈，结果死者反倒更多，名轻而实重。');
marginReading('incapacitate','以损伤肢体来阻止再犯','陈群设想，对犯淫罪者用宫刑，对盗者用断足之刑，便能杜绝这样的行为。这是他对刑罚效果的预期，所引段落中没有施行结果。');
marginReading('limit','陈群提出的界限','他主张先恢复几项肉刑，另把一部分本要处死的人改判肉刑。并没有提议把一切死罪都换掉。');
marginReading('stopped','主张、反对与搁置','陈群说，用可能打死人的笞刑替换原本不致死的刑，是把肢体看得比命重。只有钟繇同意他的主张，其他人都说还不能实行。曹操考虑到军务未完和众人的意见，便停了下来。');

function facetedSource(id){
 const c=measureCuts[id],entry=margins.get(id);
 if(!entry)throw Error('译读缺项 '+id);
 const {file,commit}=measureBooks[c.k],label=essayNames[c.k].join(' · ');
 const base='https://github.com/kanripo/'+file.split('_')[0]+'/blob/'+commit+'/'+file;
 const pages=c.first===c.last?c.first:c.first+'–'+c.last;
 const lines=c.a===c.z?c.a:c.a+'–'+c.z;
 const url=base+'#L'+c.a+(c.z===c.a?'':'-L'+c.z);
 return `<section class="canto" data-cut="${id}">
   <h4>${entry.title}</h4>
   <blockquote>${c.text}</blockquote>
   <p>${entry.plain}</p>
   <div class="sourceLine"><span>${label}</span>　<span>${pages}　${outside(url,'第 '+lines+' 行')}</span></div>
 </section>`;
}
function essayRights(ids){
 const keys=[...new Set(ids.map(c=>measureCuts[c]?.k).filter(Boolean))];
 return `<details class="manuscript"><summary>转录版本、校读与许可</summary>
   <p>本页原文取漢籍リポジトリ Kanripo 文渊阁四库本转录，选段去注、合行、加标点，译读、标题和并置为本书所作。各段各自节取，有删节。保存底本异体字。${ccShare()}。未系年篇章只作文本对照。后出史书记言不能视为当时逐字实录。</p>
   ${keys.map(k=>{
     const r=measureBooks[k];
     return '<p class="digest">'+essayNames[k][0]+'　'+r.file+'<br>WYG　'+r.commit+'<br>整卷 SHA-256　'+r.sha256+'</p>';
   }).join('')}</details>`;
}
function studyEvidence(v){
 if(v.cites.length===1&&v.cites[0]===v.key){reader.read(v.l);return}
 const extra=v.key==='H167'?'原文未明记淳于意该受哪一种肉刑。表里列的是通行法条。《汉书》作「其道亡繇也」，《通鉴》作「其道無繇也」。缇萦随父至长安一句见《汉书》。':
    v.key==='H144'?'「笞者所以敎之也」出自《汉书·刑法志》。这里的《通鉴》节文记了箠令，没抄这句诏语。':v.l.source.caution;
 const ids=v.cites;
 reader.inspection('原文与白话',`<div class="essayIntro"><div class="by">研究候选 · ${v.l.source.river.reign} · ${displayYear(v.l.year)}条</div>
   ${plainLeaf(v.l)}
   <h3>${v.title}</h3><p>${extra}</p>
   <div class="readerTools"><button data-folio-leaf="${v.key}">逐句对读《通鉴》</button><button data-cite="${v.key}">核对年次与底本</button><button data-whole-study="${v.key}">通读此题</button></div></div>
   ${ids.map(facetedSource).join('')}${essayRights(ids)}`);
}
function walkText(key,words){
 const v=weights.get(key);
 return `<button class="footText" data-to-date="${key}"><span>${displayYear(v.l.year)}</span>${words||v.mark}${icon('map')}</button>`;
}
const marginsOf=(v,focused=false)=>`<div class="journalNav">
 ${focused?'':`<button data-schools="${v.key}">从诸子到汉</button>`}
 <button data-today="${v.key}">放到今天</button><button data-to-date="${v.key}">回到${shortYear(v.l.year)}的地图</button></div>`;
function decreeReading(){
 const act=(code,id,person,book,quote,reading,word)=>{
   const excerpt=measureCuts[id].text;
   if(!excerpt.includes(quote))throw Error('对读未定位 '+code);
   const label=displayYear(byKey(code).year);
   return `<div>
     <small>${person} · ${label}</small>
     <b>${quote.replace(word,'<em>'+word+'</em>')}</b>
     <p>${reading}</p>
     <button class="proofWord" data-journal="${code}" data-jump-cut="${id}">${book}${icon('book')}</button>
    </div>`;
 };
 return `<section class="twoEdicts">
   <h4>两道汉诏，一个「教」字</h4>
   <div class="diptych">
    ${act('H167','teaching','文帝','《通鉴》所记诏语','教未施而刑已加焉','人犯了错，还没教他，已经罚了他。','教')}
    ${act('H144','counts','景帝','《汉书》所记诏语','笞者所以敎之也','打他这一顿，本来就是要教他。','敎')}
   </div>
   <p>文帝嫌刑罚来得太早，教导还没来得及做。景帝却把笞打本身也算作教导。照他的说法，减笞有了一条很实在的理由。人得先活下来，才谈得上受教。</p>
  </section>`;
}
function schoolNotes(v){
 const ids=['rites','law','many'];
 reader.inspection('从诸子到汉',`<section class="chapter" id="schools">
   <div class="by">刑罚的轻重　·　编者对读</div>
   <h3>两个人都没作恶</h3>
   <p class="leadIn">设想两个人都没拿走别人的东西。一个觉得偷东西可耻，另一个发现根本没机会下手。只看结果，两个人都守了规矩。可是，想让更多人都肯守规矩，应该从哪里着手？</p>
   <div class="diptych">
    <div><small>《论语》 · 未系年</small><b>有恥且格</b><p>孔子担心，人学会了躲过刑罚，心里却没有羞耻。他盼的是，人能自己走正。</p></div>
    <div><small>《韩非子》 · 未系年</small><b>不得為非</b><p>一国之中，自觉为善的人也很有限。要管住多数人，得让缺少自觉的人也没法作恶。</p></div>
   </div>
   <p>再看秦二世时，李斯怎样劝皇帝。他希望官员和百姓都怕受罚，整天忙着补救自己的过失，就不敢生事了。可《通鉴》记下去，百姓怕到了什么地步？书里写的是“思亂”，反倒想起来作乱。</p>
   <div class="readerTools">${walkText('Q208','读李斯的上书')}</div>
   ${decreeReading()}
   <div class="readerTools">${walkText('H167','文帝改刑')}${walkText('H144','景帝减笞')}</div>
   <p class="bindingNote">两篇先秦文字没有在此定年、定地。李斯提到了「申韓」，没说引自《显学》。两道诏书也没有在这几句里引孔子或韩非。以上是编者拿「教」与「罚」做的对照。</p>
   <h4 class="docket">先秦两篇原文</h4>
   ${ids.map(facetedSource).join('')}
   ${essayRights(ids)}
   <div class="journalNav"><button data-whole-study="${v.key}">通读刑罚的轻重</button><button data-today="${v.key}">放到今天</button></div></section>`);
}
// An essay remains one piece of writing. Source buttons open over the saved
// paragraph. Dates have an explicit, separate action to resume the map there.
function readQuestion(v){
 const cite=(key,text)=>`<button class="proofWord" data-journal="${key}">${text||'查原文'}${icon('book')}</button>`;
 const passage=(key,heading,body,code='查原文')=>{
    const entry=weights.get(key);
    return `<section class="leafText" data-article="${key}">
     <div class="leafLine">${walkText(key,entry.mark)}${cite(key,code)}</div>
     <h4>${heading}</h4><p>${body}</p></section>`;
 };
 reader.inspection('沿年读',`<div class="chapter" id="longEssay">
   <div class="by">先秦至汉末　·　研究候选　·　编者读法</div>
   <h3>刑罚的轻重</h3>
   <p class="leadIn">割鼻子、砍脚，古人把这类伤残身体的刑罚叫作肉刑。汉文帝时，一个叫缇萦的姑娘替父亲求情。人有心改过，可断掉的肢体怎么接得回来？</p>
   <p>文帝废了肉刑。原本要割鼻、砍左脚的人，改用竹杖打，叫作笞刑。许多人没挨完就死了。三百多年后，陈群想让一部分死囚活下来，竟主张把肉刑恢复几种。</p>
   <p>一边想让人还能改过，一边想让人保住性命。为什么前一个愿望要靠废除肉刑来实现，后一个愿望却又成了恢复肉刑的理由？</p>
   <div class="diptych">
    <div><small>前167年　缇萦上书</small><b>刑者不可復屬</b><p>肢体断了就接不回来。她看重的是改过的机会。</p>${cite('H167','看缇萦的信')}</div>
    <div><small>公元213年　陈群答曹操</small><b>重人支體而輕人軀命</b><p>把原本不致死的刑，换成可能打死人的笞刑。照陈群看，轻重弄反了。</p>${cite('E213','看陈群的答复')}</div>
   </div>
   <div class="prelude">
    <h4>刑罚管得住什么</h4>
    <p>《论语》担心，人学会了躲过刑罚，心里却没有羞耻。《韩非子》把眼光放到一国那么多人身上。可靠的办法得连不肯自觉的人也管得住。</p>
    <button class="proofWord" data-schools="${v.key}">对读《论语》与《韩非子》　·　未系年${icon('book')}</button>
   </div>
   ${passage('C522B','用过宽，再看严','郑国的子产说，火很可怕，人们远远躲开，反而少有人丧命。水看着温和，溺死的人却多。接替他的人起先不忍严办，后来竟得派兵去平息劫掠。孔子说，宽到有人不把规矩当回事，就要严起来。严过了头，百姓受伤，又得放宽。')}
   ${passage('Q209','怕的不止误期受罚','陈胜、吴广带人去守边，路遇大雨，赶不上期限。他们劝人跟着起兵时说，就算迟到能免去死罪，去守边的十个人也会死六七个。这么一算，照命令走下去也很危险。这是他们劝说别人的话，不能拿来算守边实际死了多少人。')}
   ${passage('Q208','怕到不敢反，还是怕到想反','到下一年，李斯才向秦二世提出另一种看法。要是人人都怕犯错，忙着弥补自己的过失，谁还敢反？可当征税狠的成了好官，杀人多的成了忠臣，《通鉴》偏偏说百姓怕到想作乱。两次都说到了害怕，李斯这份上书却在陈胜起兵之后。')}
   ${passage('H206_law','还要罚的，先说清楚','刘邦进入咸阳，退军到霸上，召集各县父老。秦朝的严法可以废掉，可也不能让人担心从此出了事没人管。他当众约定，杀人、伤人、偷盗，仍要治罪。书中接着写到百姓争着送来牛羊酒食。')}
   <section class="reckon"><h4>一道用来救人的诏令</h4>
    <p>缇萦愿做官婢，替父赎罪。这段记载没说她父亲具体该受哪一种刑。文帝想到，教导还没给，刑罚先到了。可当这道诏令写成法条时，割鼻换成了打三百下，斩左足换成五百下。原判斩右足者甚至改处死刑。</p>
    ${tableOfStrokes(v.key,true)}
    <p class="who">表里的数，指按规定要用竹杖打多少下。点年份就能读到当时的规定。</p>
    <div class="readerTools">${cite('H167','缇萦与文帝')}${cite('H156','第一次减笞')}${cite('H144','箠令与后果')}</div>
    <p>十一年后，《通鉴》在景帝元年回看文帝改刑，记下了「率多死」。减过一次笞数，仍有人没等打完就死了。又过十二年，两档各再减一百下。连竹杖的节也要削平，打一人一罪不能中途换手。</p>
    ${decreeReading()}
    <p>《汉书》说，此后挨打的人得以保全。紧跟着的一句是「然酷吏猶以為威」。改了杖，官吏仍能用它来立威。书中还担心，死刑太重，免死后的处罚又太轻，人容易触法。这是史家对刑罚轻重的判断，文中没给出犯罪人数。</p>
   </section>
   ${passage('E076','诏令到了，官吏照旧','陈宠给汉章帝写信，说从前为了震慑坏人，判案很严。如今皇帝已经多次下令宽厚些，官吏办案却还习惯往重里判。章帝听进了陈宠的意见。地方官吏究竟改了多少，这里没有交代。')}
   ${passage('E213','几百年后，旧事成了复刑的理由','陈群对曹操说，汉朝为了保全人的手脚，把肉刑改成重打，结果死的人更多了。他想把一部分死刑改成肉刑，也想借此防止人再犯。主张保命，仍要伤人身体。参加商议的人中只有钟繇赞成。战事未完，反对的人又多，曹操把建议搁下了。')}
   <p class="bindingNote">《通鉴》记陈群提到汉朝废肉刑的往事，没说他据的是哪一篇。把先秦的论说跟秦汉的政令放在一起，可以比较各自看重什么，无法凭先后排出师承。</p>
   ${marginsOf(v)}
  </div>`);
}

// An invented rule with deliberately simple arithmetic. This text is not a
// report on a real platform, a claim about pay, or a tenth historic entry.
function presentStudy(v){
 const makeRow=(title,key,vals)=>`<div class="ledgerRow" data-plan="${key}"><b>${title}</b>${vals.map(n=>`<span><i style="--rest:${n*10}%" aria-hidden="true"></i><em>${n}</em></span>`).join('')}<strong>${30-vals.reduce((a,b)=>a+b,0)}</strong></div>`;
 const f=reader.inspection('放到今天',`<section class="chapter" id="workday">
  <div class="by">刑罚的轻重　·　假想情境</div>
  <h3>每天还能接单，处罚就轻了吗</h3>
  <p class="leadIn">设想一名骑手平时每天接十单。一次违规，平台原本要停派一天。现在改成每天只派一半，持续多久，由你来定。</p>
  <div class="choseDays">
   <label for="duration">减半几天</label>
   <input id="duration" min="1" max="3" step="1" value="3" type="range" aria-valuetext="3天">
   <output for="duration" id="asDays">3 天</output>
  </div>
  <div class="ledger" aria-label="三天内每天的单量，以及三天总共少接的单量">
   <div class="ledgerRow heads"><b>每天的单量</b><span>首日</span><span>次日</span><span>第三日</span><strong>共少接</strong></div>
   ${makeRow('停派一天','one',[0,10,10])}
   ${makeRow('每天减半','half',[5,5,5])}
  </div>
  <div id="subtotal" role="status" aria-live="polite" aria-atomic="true"></div>
  <p class="who">这是为了比较尺度编的算例。单量不能直接换算成收入。判错了有没有申诉机会、处罚能否防止再犯，表里都看不出来。</p>
  <section class="backThen">
   <h4>古今能放在一起比的这一点</h4>
   <p>只数废掉了几项肉刑，就看不到改判重笞以后死去的人。只数停派几天，也看不到骑手少接了多少单。性命与订单当然无法等量齐观。两边都可以多做一步，把处罚前后少了哪种损失、多了哪种损失分开算。</p>
   <div class="readerTools"><button data-journal="H156">读「外有輕刑之名」${icon('book')}</button>${walkText('E213','陈群为什么反对')}</div>
  </section>
  <div class="journalNav"><button data-whole-study="${v.key}">通读刑罚的轻重</button><button data-to-date="${v.key}">回到${shortYear(v.l.year)}的地图</button></div></section>`);
 const field=f.querySelector('#duration'),plan=f.querySelector('[data-plan="half"]'),label=f.querySelector('#asDays'),total=f.querySelector('#subtotal');
 function recalculate(){
   const d=field.valueAsNumber;
   field.setAttribute('aria-valuetext',d+'天');
   label.textContent=d+' 天';
   Array.from(plan.querySelectorAll('span')).forEach((span,i)=>{
     const n=i<d?5:10;
     span.firstChild.style.setProperty('--rest',n*10+'%');
     span.lastChild.textContent=n;
   });
   plan.querySelector('strong').textContent=d*5;
   const title=['两把尺子都说变轻了','一天也没停，少接的却一样多','一天也没停，反倒多丢了五单'];
   total.innerHTML=`<h4>${title[d-1]}</h4><p>按整天无单算，从一天变成零天。按三天少接的总单量算，${['从十单减到五单。','两种办法都少了十单。','从十单增到十五单。'][d-1]}</p>`;
 }
 field.addEventListener('input',recalculate);
 recalculate();
}
