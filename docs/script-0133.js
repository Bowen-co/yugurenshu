'use strict';
// The editorial link is a reading comparison, not an edge in the historical
// graph. The nine dated entries below are *keys* to registered readings.
// The unplaced texts stay in a separate collection, never in the calendar.
const essayNames={
 't001':['《资治通鉴》卷一','周纪一'],
 't008':['《资治通鉴》卷八','秦纪三'],
 't009':['《资治通鉴》卷九','汉纪一'],
 't015':['《资治通鉴》卷十五','汉纪七'],
 't016':['《资治通鉴》卷十六','汉纪八'],
 't046':['《资治通鉴》卷四十六','汉纪三十八'],
 't066':['《资治通鉴》卷六十六','汉纪五十八'],
 'KR1h0007_002.txt':['《论语注疏》卷二','为政 · 经文'],
 'KR3c0005_019.txt':['《韩非子》卷十九','显学第五十'],
 'KR2a0007_023.txt':['《汉书》卷二十三','刑法志'],
 'KR2a0007_005.txt':['《汉书》卷五','景帝纪']
};
const essayKey='刑罚的轻重';
const weights=new Map();
function measureNote(key,title,intro,quote,translation,atas,after,cites,other,echo,mark){
 const l=byKey(key);
 if(!l||l.year==null||weights.has(key)||!byKey(other)||cites.some(x=>!measureCuts[x]&&x!==key))throw Error('未定位课题选文 '+key);
 if(![l.source.text,...cites.map(x=>measureCuts[x]?.text)].some(t=>t?.includes(quote)))throw Error('原话未对应 '+key);
 weights.set(key,{key,l,title,intro,quote,translation,atas,after,cites,other,echo,mark});
}
measureNote('C522B','宽和严，得看用过以后',
 '子产临终前告诫接任者子大叔，只有有德之人才能靠宽厚服众。子大叔不忍严办，等到盗贼多了，又发兵去剿。',
 '寬以濟猛，猛以濟寬','过严伤了人，就用宽厚补救。过宽使人懈怠，就用严厉纠正。','《左传》记仲尼评语',
 '子产先看执政者有没有本事用宽。仲尼看的是，治理出了偏差，能否倒过来补救。',['C522B'],
 'E076','陈宠说，先前用严有它的道理。眼下却该松一松弦了。','宽猛相济');
measureNote('Q209','就算不斩，也要算戍边的险',
 '《通鉴》记陈胜、吴广在蕲起兵。大雨阻道，赶不上期限。书里先说误期当斩。两人动员众人时，却又退一步，叫大家算算即使不斩会怎样。',
 '假令毋斬，而戍死者固什六七。','即使不斩，去戍守的人本来也有十个死六七个。','《通鉴》记陈胜、吴广动员时的话',
 '他们让众人比较两种风险。十死六七是动员时的说法，不能当作死亡统计。这里没核过秦律原件，也不能据此断定一切迟到都要处斩。',['Q209'],
 'Q208','次年条的李斯却说，怕受罚，人就不敢谋反。','误期起兵');
measureNote('Q208','都说人会怕，后半句却相反',
 '二世责问李斯，盗贼怎么这么多。李斯迎合二世，建议把臣下管得更紧，让人忙于补过，无暇生变。',
 '羣臣百姓救過不給，何變之敢圖？','官民补救自己的过失都来不及，哪里还敢谋反？','李斯上书',
 '《通鉴》紧接着写，征税狠的成了能吏，杀人多的成了忠臣。人确实更怕了，书里接的却是「思亂」。',['charge','control','alarm'],
 'Q209','翻到上一年，听陈胜、吴广把免斩的可能也算进去。','秦廷督责');
measureNote('H206_law','入关先说，只留三条',
 '沛公从咸阳还军霸上，召来各县父老。他先说大家受够了秦的苛法，接着却讲起杀人、伤人和盗窃。',
 '殺人者死，傷人及盜抵罪','杀人偿命。伤人和偷盗，按罪受罚。','沛公对父老说',
 '余下的秦法一概撤去。书里记宣告之后秦人大喜，争着送来牛羊酒食。这能看出当时的反应，不能断定后来一直只用三条法。',['pledge','cheer'],
 'Q208','更早的秦廷上书，把人的畏惧看作阻止反抗的办法。','入关约法');
measureNote('H167','免斩左足，换来五百下',
 '缇萦随父淳于意到长安，愿做官婢替父赎罪。书中没说父亲该受哪一刑。文帝诏废肉刑，大臣请把其中几项改为笞打，获准施行。',
 '雖後欲改過自新，其道無繇也。','断去的肢体接不回来。日后想改过，也没了门路。','缇萦上书',
 '原判斩右足，反倒改为死刑。文帝在诏书里叹道，教导还没给，刑罚就到了。',['trial','daughter','prince','teaching','newLaw','count','reform','observed'],
 'E213','为少杀人，陈群却请恢复几种肉刑。','缇萦救父');
measureNote('H156','少了一种刑，没保住性命',
 '废肉刑十一年后，《通鉴》回头写到，改打五百、三百下，许多人仍死在杖下。景帝下令，两档都减。',
 '外有輕刑之名，内實殺人。','名义上刑罚轻了，实际却要人命。','《通鉴》追记改刑之后',
 '「率多死」未给出人数和比率。诏书还说，侥幸活下来，也难再正常生活。',['cost','firstCut','counts'],
 'H144','两档都减过，仍有受刑人活不下来。','初减笞数');
measureNote('H144','连竹杖的节也要削平',
 '减过一次，仍有人没挨完就死了。景帝再减笞数。竹节要削平，打在臀部，打完一罪才准换行刑人。',
 '笞者所以敎之也','用笞刑，原是想让人受教。','《汉书》记景帝诏',
 '史书记作「自是笞者得全」，又说酷吏仍拿它来立威。没有各地死伤数字。',['counts','tools','secondCut','switch','spared','annals'],
 'H167','文帝诏里却说，教导还没给，刑罚已经加上了。','削平竹节');
measureNote('E076','大弦绷得紧，小弦就断了',
 '陈宠提醒章帝，过去严办是为震慑奸恶。他认为时局已变，皇帝也几次下诏要宽，办案的人却还在从重。',
 '夫為政猶張琴瑟，大絃急者小絃絶。','治理像给琴瑟调弦。大弦绷得过紧，小弦就断了。','陈宠上疏',
 '陈宠请减轻笞打。书里记章帝采纳了，办事务求宽厚。各地官吏从此怎样办案，这段没有交代。',['oldRule','temper','strings'],
 'C522B','回到郑国，也有一段把宽与严放在一起说的文字。','陈宠论宽');
measureNote('E213','为了少杀人，请恢复肉刑',
 '曹操请陈群讲讲父亲陈纪的主张。按陈群的说法，当年想减刑，改用重笞却死了更多人。他想把一部分死刑改回肉刑。',
 '是重人支體而輕人軀命也。','这样做，是把人的肢体看得重，把人的命看得轻了。','陈群批评旧日改刑',
 '他还主张用残损身体防再犯。议事者只有钟繇赞同，曹操考虑到军务和众议，把这件事搁下。',['father','incapacitate','limit','stopped'],
 'H167','缇萦说，伤了肢体，此后想改过也难。','再议肉刑');
const weightsAt=new Map([...weights.values()].map(v=>[v.l.year,v]));
const onEssay=s=>s.open&&!s.pin&&!s.match&&!s.span&&!s.roll&&!s.partner&&weights.get(s.k);
const chosenAt=s=>weightsAt.get(s.y);
const studyYears=[167,156,144];
const shortNames=['文帝十三年','景帝元年','景帝中六年'];
// Numbers are the two penalties named in the registered fragments. They are
// counts in the rule, never the estimated injury, lives saved, or probability.
const penalties=[[300,500],[200,300],[100,200]];
function tableOfStrokes(key='',long=false){
 const rows=studyYears.map((y,i)=>{
   const entry=weightsAt.get(y),selected=key===entry.key,amount=penalties[i];
   const label=displayYear(y)+'，原判割鼻改笞'+amount[0]+'下，原判斩左足改笞'+amount[1]+'下';
   return `<button class="columnYear" data-punishment="${entry.key}" aria-label="${label}，读这一年" aria-current="${selected}">
   <b>前${y}年</b>${long?'<small>'+shortNames[i]+'</small>':''}
   ${amount.map((x,k)=>`<span class="quantity tier${k}"><em>${x}</em><i aria-hidden="true" style="--num:${x/5}%"></i></span>`).join('')}</button>`;
 });
 return `<div class="tally${long?' uncut':''}" role="group" aria-label="汉文帝、景帝两类笞数对照，单位为下">
   <div class="tallyStub"><b>笞数</b>${long?'<small>单位 · 下</small>':''}<span>原判割鼻</span><span>原判斩左足</span></div>${rows.join('')}
 </div>`;
}
function jumpStudy(key,keyboard=false,keepFocus=''){
 const v=weights.get(key);if(!v||scale.busy())return;
 if(reader.open())reader.close();
 const s=current(),l=v.l;
 const n=l.names.includes(s.n)?s.n:l.names[0];
 if(s.open&&s.k===key&&onEssay(s)){
   if(keepFocus)studyEvidence(v);
   return;
 }
 const clean={...s,pin:'',pinCam:null,strand:'',partner:'',roll:false,from:'',span:null,match:'',k:'',study:null};
 showNext(at(clean,l.year,n,key));
 if(keyboard)($(keepFocus)||$('why'))?.focus({preventScroll:true});
}
function showStudy(v,s){
 const l=v.l,table=studyYears.includes(l.year);
 inkHeading(s,l);
 const subject=topNote.querySelector('#why>span:last-child');
 if(subject){
   const warning=l.source.river&&reg(l.book).records[l.names[0]]?.inTitle?' · 据卷目':'';
   subject.textContent=displayYear(s.y)+'条'+warning;
 }
 const label=document.createElement('button');
 label.type='button';label.id='viewEssay';label.dataset.wholeStudy=v.key;
 label.setAttribute('aria-label','通读「刑罚的轻重」，先秦到汉末');
 label.innerHTML='<span>刑罚的轻重</span>'+icon('book');
 $('release').before(label);
 const read=`<button class="essayVoice" aria-haspopup="dialog" data-journal="${v.key}">
   <small>${v.atas}</small>
   <q>${v.quote}</q>
   <span>${v.translation}</span>
 </button>`;
 const numbers=`<div class="tallyHeading"><span>文景两朝的笞数</span><small>点年份换读</small></div>${tableOfStrokes(l.key)}`;
 inner.innerHTML=insetStory(l.key,`${table?numbers:''}${read}<p class="weightAfter">${v.after}</p>`);
 footNote.innerHTML=`<button class="source" id="book" aria-haspopup="dialog">${icon('book')}原文与白话</button><button class="weightText" data-schools="${v.key}">从诸子到汉</button><button class="weightText" data-today="${v.key}">放到今天</button>`;
 $('book').onclick=()=>studyEvidence(v);
}
function pairStudy(v){
 const other=weights.get(v.other),el=$('aside'),l=other.l;
 el.classList.remove('unplaced','remembered');el.hidden=false;
 el.dataset.key=l.key;el.dataset.related='';el.title='同一课题，换一则记载';
 el.innerHTML=`<b><strong>${shortYear(l.year)}</strong><span>${other.mark}</span></b><span>${v.echo}</span>`;
 el.setAttribute('aria-label','同题换读，'+displayYear(l.year)+'，'+other.mark+'。'+v.echo);
 echoNow={l,n:l.names[0],study:true};
 return '';
}
function studySlips(s){
 const call=$('dropInk');
 call.hidden=!!(s.open||s.strand||s.roll||s.pin||s.ready);
}
function studyClick(e){
 const card=e.target.closest('button');
 if(!card||e.defaultPrevented)return;
 const d=card.dataset;
 const hit=weights.get(d.wholeStudy||d.schools||d.journal||d.today||d.folioLeaf||d.punishment||d.toDate);
 if(!hit)return;
 if(d.wholeStudy)readQuestion(hit);
 else if(d.schools)schoolNotes(hit);
 else if(d.journal){
   studyEvidence(hit);
   if(!d.jumpCut&&!$('reread').hidden)$('reread').click();
 }
 else if(d.today)presentStudy(hit);
 else if(d.folioLeaf)reader.read(hit.l,0,null,null,true);
 else if(d.punishment||d.toDate)jumpStudy(hit.key,!e.detail,d.punishment?'book':'');
 if(d.jumpCut){
   const box=$('paper'),el=box.querySelector('[data-cut="'+d.jumpCut+'"]');
   if(el){
     const h=el.querySelector('h4');
     h.tabIndex=-1;h.focus({preventScroll:true});
     box.scrollTop+=el.getBoundingClientRect().top-box.getBoundingClientRect().top-6;
   }
 }
}
function setupStudy(){
 $('dropInk').onclick=e=>jumpStudy('H167',!e.detail);
 for(const box of [paperNote,$('paper')])box.addEventListener('click',studyClick);
}

// One issue, one scale. The arrows beside the date turn the current reading.
// Dragging the printed scale always returns to the year, without opening text.
const studyDates=Array.from(weights.values()).sort((a,b)=>b.l.year-a.l.year);
const studyLeaves=studyDates.map(e=>e.l);
const studyOrder=studyDates.map(e=>({year:e.l.year,leaf:e.l,list:[e.l]}));
function studyShift(s){
 const i=studyDates.indexOf(onEssay(s));
 const entry=v=>v&&({year:v.l.year,leaf:v.l,mark:v.mark});
 return {older:entry(studyDates[i-1]),later:entry(studyDates[i+1])};
}
function studyCaptions(s,width,fs,frac,canSee){
 const home=onEssay(s)||weightsAt.get(s.y)||studyDates.reduce((a,b)=>Math.abs(a.l.year-s.y)<Math.abs(b.l.year-s.y)?a:b),level=Math.max(12,Math.round(fs*.92));
 const gap=Math.round(Math.max(7,level*.8));
 const options=studyDates.filter(e=>canSee(e.l.year));
 // Keep an exact position for every point. With modest room, privilege
 // the selected case, its counterpoint and the nearest earlier/later cases.
 // These ranks affect only which headings fit, never the years or passages.
 const order=new Set([home,weights.get(home.other),studyDates[0],studyDates.at(-1),weights.get('H167'),weights.get('Q208'),weights.get('E076'),...options]);
 let chosen=[];
 for(const v of order){
   if(!options.includes(v))continue;
   const {l,mark:tag}=v;
   const item={tag,l,x:frac(l.year)*width,y:l.year,size:Math.ceil(tag.length*1.065*level+3),level};
   const trial=[...chosen.map(e=>({...e})),item].sort((a,b)=>b.y-a.y);
   let consumed=0;
   for(const t of trial){t.offset=consumed+t.size/2;consumed+=t.size+gap}
   if(fitStamps(trial,consumed,width-2,gap,Math.max(38,Math.min(width*.092,level*5.25))))chosen=trial;
 }
 return chosen;
}
