'use strict';
// Countries are preserved as literal editorial indices from 众说. Within
// a year, prefer the part about the touched name. Never transfer a position.
const keyOf=n=>GEOKEYS[n]||'';
const byKey=k=>leavesById.get(k);
const penned=(n,y)=>plate(y).features.find(f=>f.properties.name===n)?.properties.caption||n;
const siteSheets=new Map(plates.map(p=>[p,RIVER.places.filter(v=>{
 if(p.group!==v.dynasty||!SITES[v.ancient])return false;
 if(v.readingYears&&!v.readingYears.some(k=>valid(p,1-k)))return false;
 if(v.postHan&&p.fromBCE>1-221)return false;
 if(p.group==='sanguo'&&p.fromBCE<=1-221){
    // A name is a locator, never a pin for a discussion or a government.
    if(['长安','赤壁'].includes(v.ancient))return false;
    if(v.ancient==='襄平')return p.fromBCE>=1-238;
    if(v.ancient==='武昌')return p.fromBCE>=1-229||p.fromBCE===1-265;
    if(v.ancient==='许昌')return p.fromBCE===1-238;
 }
 // Use only points valid throughout the whole sheet. Place names are
 // browsing keys. They never extend the life of a polity or date a speech.
 if(v.appear!=null&&p.fromBCE>fromDate(v.appear>0,Math.abs(v.appear)))return false;
 if(v.vanish!=null&&p.toBCE<=fromDate(v.vanish>0,Math.abs(v.vanish)))return false;
 if(p.group==='qin')return ['咸阳','蕲县'].includes(v.ancient);
 if(p.group==='xihan')return p.fromBCE>=1-7;
 if(['当阳','赤壁'].includes(v.ancient))return p.fromBCE<=1-189;
 return v.ancient!=='敦煌';
})]));
// At the same scale, a reference in one annal is not evidence for
// another. Keep the map's period and the years of the title separate.
const plainSites=new Map(),annualSites=new Map();
for(const [p,all]of siteSheets){
 if(!all.some(v=>v.readingYears))continue;
 plainSites.set(p,all.filter(v=>!v.readingYears));
 for(const d of new Set(all.flatMap(v=>v.readingYears||[]))){
   if(!valid(p,1-d))continue;
   annualSites.set(1-d,all.filter(v=>!v.readingYears||v.readingYears.includes(d)));
 }
}
const siteList=(p,y)=>annualSites.has(y)&&valid(p,y)?annualSites.get(y):plainSites.get(p)||siteSheets.get(p)||[];
// Keep the extra Sui gazetteer entries off the inherited 581–589 maps.
for(const p of plates.filter(q=>q.group==='sui')){
 const base=plainSites.get(p)||siteSheets.get(p);
 for(let d=581;d<=589;d++)if(valid(p,1-d))
  annualSites.set(1-d,(annualSites.get(1-d)||base).filter(r=>!r.atPort));
}
// Keep an early date in a long period from acquiring a later city name.
for(const p of plates.filter(p=>p.tide)){
 const pool=(siteSheets.get(p)||[]).filter(v=>v.sinceYear&&v.sinceYear>civil(p.fromBCE));
 if(!pool.length)continue;
 for(let y=p.fromBCE;y>=p.toBCE&&pool.some(q=>q.sinceYear>civil(y));y--)
  annualSites.set(y,siteList(p,y).filter(q=>!q.sinceYear||q.sinceYear<=civil(y)));
}

// An exceptional reading always has a bounded lifetime. Keep the standing
// list of Tang gazetteer names intact outside the four named annotations.
{
 const visits={763:['梓州'],764:['成都'],765:['成都'],766:['夔州'],767:['夔州'],768:['夔州','岳阳']};
 const gazetteer={"梓州":{"ancient":"梓州","coord":[105.09,31.1],"line":1079,"sourceName":"梓州","dynasty":"tang","duOnly":true,"postHan":true},"成都":{"ancient":"成都","coord":[104.071,30.571],"line":1027,"sourceName":"益州","dynasty":"tang","duOnly":true,"postHan":true},"夔州":{"ancient":"夔州","coord":[109.461,31.021],"line":508,"sourceName":"永安","dynasty":"tang","duOnly":true,"postHan":true},"岳阳":{"ancient":"岳阳","coord":[113.129,29.357],"line":1056,"sourceName":"岳州","dynasty":"tang","duOnly":true,"postHan":true}};
 for(const p of plates.filter(v=>v.group==='tang')){
    const dates=Object.keys(visits).map(d=>1-Number(d)).filter(y=>valid(p,y));
    if(!dates.length)continue;
    const enabled=dates.map(y=>[y,siteList(p,y).slice()]);
    const all=siteSheets.get(p);
    if(!plainSites.has(p))plainSites.set(p,all);
    const additions=[];
    for(const [y,list]of enabled){
       for(const n of visits[1-y]){
          let v=all.find(a=>a.ancient===n)||gazetteer[n];
          if(!all.includes(v)&&!additions.includes(v))additions.push(v);
          if(!list.includes(v))list.push(v);
       }
       annualSites.set(y,list);
    }
    siteSheets.set(p,all.concat(additions));
 }
}
const isPresent=(n,y)=>plate(y).features.some(f=>f.properties.name===n)||siteList(plate(y),y).some(v=>v.ancient===n);
const bookDate=l=>l.year==null?'未系年':l.source.river?'《通鉴》'+displayYear(l.year)+'条':l.source.spring?'《左传》'+displayYear(l.year):l.book.raw?'《通鉴》编在'+displayYear(l.year):displayYear(l.year)+'纪年稿';
const rawTitle=l=>l.book.raw?'原文':'转述';
for(const d of FACES)leaf(d.key,d.touch,d.kind,d.tick,d.question,d.scene,...d.two,d.note);
// A point may be the subject of a debate or a later destination.
viewpoint('Q209','蕲县','图上查蕲县，书里写陈胜、吴广「起兵於蘄」。雨阻了路，眼看赶不上期限了。');
viewpoint('H206','汉王','图上叫汉王，入咸阳这段还称他沛公。跟他进城的人，先去了哪里？');
viewpoint('H206_law','咸阳','沛公已经离开咸阳，回军霸上。到向父老约法时，先点出了哪些罪？');
viewpoint('H206_law','汉王','汉王是图上的称呼。还军霸上以后，书里的沛公对父老说，先入关的人该做王。');
viewpoint('H202','长安','读到末尾，皇帝已经动身去长安了。可在此之前，群臣和张良都说洛阳有险可守。');
viewpoint('H033','敦煌','单于愿替汉朝守边。敦煌是他提议守卫的西端。这段没有交代他在哪里说。');
viewpoint('E190','长安','董卓要迁往长安，先说高祖曾定都关中。杨彪也讲往事，却说百姓已经安顿了很久。');
viewpoint('E190','洛阳','洛阳在这段写作「雒陽」。董卓算它当了几代都城，杨彪却说百姓安居已久。');
viewpoint('E192','长安','毛玠向曹操献了两条计策。后来曹操派人去借道，想向西到长安。这里没说已经到达。');
viewpoint('E208','赤壁','赤壁是下文交战的地方。这里先读孙权和部下商量要不要降曹，不能把谈话也定在赤壁。');
viewpoint('E208','当阳 刘备','鲁肃先在当阳见刘备。下文他趁孙权起身，跟出去讲起迎降以后的去处。');
viewpoint('E208_camp','赤壁 曹操','与曹操相遇于赤壁，是后面的事。这里鲁肃在当阳长坂遇到刘备，问他要去哪里。');
viewpoint('E208_camp','孙权','鲁肃带着孙权的意思，在当阳见刘备。听刘备说打算投靠旧交，他另有一番打算。');
const annual=LEAVES.filter(x=>x.year!=null).sort((a,b)=>b.year-a.year);
const choices=new Map();
const yearsFor=n=>choices.get(n)||[];
const indexFor=n=>yearsFor(n).map(d=>d.year);
const hasCase=n=>!!yearsFor(n).length;
const lens=(n,y)=>yearsFor(n).find(x=>x.year===y)?.leaf||null;
const preferHere={
 630:{晋:'C630_jin'},546:{齐:'C546_qi'},
 522:{郑:'C522B'},314:{'':'Z01-C04',齐:'Z01-C04',燕:'Z01-C04'}
};
for(const n of ['',...Object.keys(GEOKEYS)]){
 const rows=annual.filter(l=>!n||l.allNames.includes(n));
 const result=[];
 for(const year of new Set(rows.map(r=>r.year))){
  const list=rows.filter(r=>r.year===year);
  const leaf=list.find(l=>l.key===preferHere[year]?.[n])||list.find(l=>l.names[0]===n)||list.find(l=>l.names.includes(n))||list[0];
  result.push({year,list,leaf});
 }
 choices.set(n,result);
}
// A date always remains accessible from the same rule. If the two passages
// can be read against one another, aim at that face of the second passage.
function meeting(state,y){
 const now=byKey(state.k);
 if(state.span){
   const end=inscriptions(state).find(t=>t.l.year===y);
   if(end)return {leaf:end.l,n:end.n};
 }
 if(y===state.y&&now)return {leaf:now,n:state.n};
 const here=state.n?lens(state.n,y):null;
 const tie=echoes(now).find(edge=>edge.there.l.year===y);
 if(here?.names.includes(state.n)&&(!tie||tie.there.l===here))return {leaf:here,n:state.n};
 if(tie)return {leaf:tie.there.l,n:tie.there.n};
 return {leaf:lens('',y),n:''};
}
function nearest(n,y){
 return yearsFor(n).reduce((a,t)=>!a||Math.abs(y-t.year)<Math.abs(y-a.year)?t:a,null);
}
// Incidental appearances must not displace a question centred on this place.
function onLand(n,y,shown){
 const rows=yearsFor(n);
 const exact=rows.find(r=>r.year===y);
 if(exact?.list.length&&shown&&shown.year===y&&shown.names.includes(n)&&shown.names[0]===n)return shown;
 const d=it=>Math.abs(it.year-y);
 if(exact&&exact.leaf.names.includes(n))return exact.leaf;
 const important=rows.filter(t=>t.leaf.names.includes(n));
 const score=t=>d(t)+(t.leaf.names.includes(n)?0:32)+(t.leaf.names[0]===n?0:3);
 const first=(important.length?important:rows).reduce((a,t)=>!a||score(t)<score(a)?t:a,null);
 if(!first)return null;
 if(exact&&d(first)>20)return exact.leaf;
 return first.leaf;
}
const nextTo=(n,y)=>({older:yearsFor(n).filter(t=>t.year>y).at(-1),later:yearsFor(n).find(t=>t.year<y)});

// A short invitation is attached to another country's label only if that
// name is drawn. These sentences are editorial comparisons and never evidence
// for an exchange, a journey, or anyone changing their mind.
const rhymes=[];
function rhyme(a,b,q,pa,pb){
 function face(ref,phrase){
   const [key,n,k]=ref.split('/');
   const l=byKey(key);
   if(!l||!l.allNames.includes(n)||!l.sides[k]||!phrase||!q)throw Error('并置缺引 '+ref);
   return {l,n,k:+k,phrase};
 }
 const left=face(a,pa),right=face(b,pb);
 rhymes.push({q,left,right});
}
rhyme('C638/宋/0','C684/鲁/1','临阵叫人等，究竟在等什么？','宋公等的是对方列好阵。','曹刿在等齐军耗尽士气。');
rhyme('C630/秦/0','C628/郑/1','秦离郑远，难在哪里？','烛之武说，隔得远，打下来也难管。','路远，蹇叔怕郑人早有防备。');
rhyme('C630_jin/晋/1','C632/晋/1','两次提起旧恩，都是谁在说？','子犯请求打秦，晋君提起秦伯的恩。','子犯曾劝晋军退让，报楚国的恩。');
rhyme('C522A/齐/1','C522B/郑/1','都说「和」，要调和什么？','晏子要的是臣下敢说不。','仲尼说的「和」，是治民时宽严相补。');
rhyme('C542/郑/1','C522A/齐/1','做错了事，听谁说？','子产把批评官员的百姓当老师。','晏子要臣下指出国君的错处。');
rhyme('C536/郑/0','C513/晋/1','刑法铸出来，各怕什么？','叔向怕百姓拿着条文争小利。','仲尼怕百姓认鼎上的字，不再敬重官员。');
rhyme('C546/宋/1','C597/楚/1','有兵威，小国才安全吗？','子罕说，小国怕大国动武，内部才和睦。','楚君怕用兵威慑诸侯，仗就停不下来。');
rhyme('C546_qi/齐/1','C546/宋/1','谈到罢兵，最怕什么？','陈文子怕拒绝停战，齐人会离心。','子罕怕没了兵威，小国反会生乱。');
rhyme('C656/齐/0','C481/鲁/1','敌我强弱，该怎么数人？','齐侯让楚国使者看眼前的兵。','孔丘估计，一半齐人不支持陈恒。');
rhyme('Z01-C04/燕/1','C481/齐/1','打得赢，还是该不该取？','赢了该不该取燕？孟子请齐王看民心。','孔丘劝鲁君出兵，把民心算进胜算。');
rhyme('C655/晋/1','C630/郑/0','兵从隔壁来，邻国靠得住吗？','虞君信得过晋，因为两家同宗。','烛之武提醒秦伯，邻国越强，秦越吃亏。');
rhyme('C720/周/1','C655/晋/1','靠什么让邻国不害自己？','周郑交换人质，传文却要看真心。','虞君相信，宗亲不会相害。');
rhyme('C722/郑/0','C628/秦/1','什么事情等不起？','祭仲怕一拖，国君的弟弟就更难管。','蹇叔怕走得太久，郑国早有准备。');
rhyme('C684_before/鲁/1','C536/郑/0','百姓遇上官司，谁来作准？','鲁君说，断案要按实情。','叔向怕百姓打官司只认条文。');
rhyme('C500/鲁/1','C656/楚/1','面对强大的齐国，怎么回话？','孔丘说，齐君不能靠动武号令诸侯。','屈完反问，若真靠德行，谁敢不服？');
rhyme('C482/吴/0','A403/周/1','周王室的名分还有多少分量？','吴人要按周王室的长幼排先后。','宋代司马光说，三家还得请天子点头。');
rhyme('A403/周/0','A376/魏/1','这两件事真在同一年吗？','周天子下令，三家获封为诸侯。','又过二十七年，《通鉴》才记晋君失位。');
rhyme('A386/齐/1','A376/韩/0','新君受封，旧君就退场了吗？','田和获封时，齐康公还在。','三家当上诸侯，晋君并没立即失位。');
rhyme('A353/赵/1','A341/魏/0','打赢一场仗，到底到手了什么？','齐军打赢了，赵国两年后才收回邯郸。','劝谏者问，打赢了，太子又能多得什么？');
rhyme('A350/秦/1','A307/赵/1','旧习惯能改到哪一步？','秦有不分家加倍纳赋的规定，年份未定。','赵王要改穿胡服，看重的是办事便利。');
rhyme('A316/秦/1','Z01-C02/魏/1','国君想求利，听到了什么？','司马错算的是能得多少地和财物。','孟子却问，上下都争利会怎样？');
rhyme('Z01-C03/魏/1','Z01-C04/燕/1','百姓为什么愿意跟你？','百姓盼不嗜杀的君主，如禾苗盼雨。','孟子提醒，若日子更苦，民心也会变。');
rhyme('A314/燕/0','A284/齐/0','王权能从哪件东西看出来？','燕国内争前，燕王已经交出官印。','燕军进入齐都，带走了祭器。');
rhyme('A284/燕/0','A279/齐/0','都城之外，谁在作决定？','燕军占了临淄，却没占尽齐地。','即墨人推举田单守城，具体日期未定。');
rhyme('A278/楚/1','A284/齐/1','失去都城，还有什么留下？','楚王退到陈，年表还接着往下记。','齐都已失，莒和即墨却没归燕。');
rhyme('A260/赵/1','C481/齐/1','国界能把人划成两边吗？','上党归秦，居民却往赵国逃。','孔丘把一部分齐人算在鲁国这边。');
rhyme('A230/韩/1','A221/秦/1','秦到统一之后才设郡吗？','秦取韩地后，已经设了颍川郡。','李斯主张把郡县推行到各地。');
rhyme('A228/赵/1','A222/燕/0','失去旧都，王号怎么办？','赵王被俘，公子嘉另称代王。','燕王喜离开蓟，仍以燕王身份执政。');
rhyme('A225/魏/1','A341/魏/0','一个人能担得起一国的输赢吗？','司马迁怀疑一位贤臣能挡住秦。','有人劝太子，出征失利可能要全国担着。');
rhyme('A223/楚/1','A278/楚/1','楚国的年表止在哪儿？','《通鉴》把俘王、置郡记在同年。','楚都郢失守，楚王的年表却没到头。');
rhyme('A221/秦/0','C630/郑/0','同样嫌远，怎么办？','地方太远，王绾等人想派皇子去做王。','隔得太远，烛之武劝秦伯不如留下郑。');
for(const p of TWIN)rhyme(...p.match);
function opposite(edge,first){
 const [a,b]=edge.left.l===first?[edge.left,edge.right]:[edge.right,edge.left];
 return {q:edge.q,here:a,there:b};
}
function between(a,b){
 if(!a||!b||a===b)return null;
 const edge=rhymes.find(t=>(t.left.l===a&&t.right.l===b)||(t.left.l===b&&t.right.l===a));
 return edge?opposite(edge,a):null;
}
function echoes(l){
 return !l?[]:rhymes.filter(t=>t.left.l===l||t.right.l===l).map(t=>opposite(t,l));
}


// Brief descriptions of the countries in this passage. Use only indexed
// countries, and never place words when a polygon for that country is absent.
// The brief descriptions never supply a second speaker's physical location.
const placeNotes={
 Q209:{蕲县:'起兵于蕲'},H206:{咸阳:'入城'},H202:{洛阳:'群臣所议',长安:'后来定都'},
 H167:{长安:'父亲被囚'},H033:{敦煌:'所请守卫的西端'},E190:{洛阳:'旧都',长安:'拟迁都'},
 E192:{长安:'想借道去'},E208:{赤壁:'下文交战地'},E208_camp:{当阳:'长坂相见'},
 C720:{周:'王子往郑',郑:'公子往周'},
 C684:{齐:'三鼓',鲁:'等到第三鼓'},
 C684_before:{齐:'来攻',鲁:'凭什么应战'},
 C656:{齐:'陈兵示威',楚:'以地势答'},
 C655:{晋:'借道',虞:'要不要借',虢:'将受攻'},
 C638:{宋:'已列阵',楚:'还在渡水'},
 C632:{晋:'退让报恩',楚:'真的疲惫了？'},
 C630:{秦:'隔着晋',晋:'与郑相邻',郑:'被两国围攻'},
 C630_jin:{秦:'已撤军',晋:'追不追',郑:'与秦结盟'},
 C628:{秦:'远道出兵',郑:'北门钥匙'},
 C597:{晋:'战败',楚:'何为武功'},
 C546:{宋:'子罕怕无兵威',晋:'韩宣子忧小国'},
 C546_qi:{齐:'怕失民心',晋:'怕失盟主之位'},
 C500:{齐:'有人提议劫持',鲁:'孔丘护君'},
 C482:{吴:'论周室',晋:'论姬姓'},
 C481:{鲁:'自认兵弱',齐:'有多少人反对？'},
 A403:{周:'授命',晋:'三家原属'},
 A386:{齐:'新旧两君',周:'承认封号'},
 A353:{魏:'受降后战败',齐:'桂陵取胜',赵:'何时收回城？'},
 A341:{魏:'太子被俘',齐:'马陵取胜'},
 A316:{秦:'议取蜀',蜀:'所议之地'},
 A314:{燕:'内争',齐:'入燕'},
 'Z01-C04':{齐:'取不取燕？',燕:'百姓愿不愿？'},
 A284:{齐:'都城失守',燕:'带走祭器'},
 A278:{秦:'设南郡',楚:'王退到陈'},
 A260:{秦:'得地',赵:'居民投奔'},
 A230:{韩:'韩王被俘',秦:'置颍川郡'},
 A228:{赵:'赵王被俘',代:'公子嘉称王'},
 A225:{秦:'接收土地',魏:'大梁城破'},
 A222:{燕:'仍用旧号',代:'另立王号'}
};
for(const [k,labels] of Object.entries(placeNotes)){
 for(const [n,line] of Object.entries(labels)){
   if(!line||![...byKey(k).names].includes(n)||!reg(byKey(k).book).records[n])throw Error('国名旁注缺引 '+k+' '+n);
 }
}


// A second reading appears only after the reader has encountered both dates.
// A different excerpt (when needed) is found again in its own source.
const pairNotes=new Map();
function pairing(first,second,text,left='',right=''){
 const edge=rhymes.find(r=>r.left.l.key===first&&r.right.l.key===second);
 if(!edge||pairNotes.has(edge)||!text)throw Error('并读须有两端 '+first+' '+second);
 const evidence=(row,words)=>{
   const anchor=words?excerpt(row.l.doc,words):row.l.sides[row.k];
   return {...row,anchor};
 };
 const note={q:edge.q,text,left:evidence(edge.left,left),right:evidence(edge.right,right)};
 pairNotes.set(edge,note);
}
function comparison(a,b){
 const edge=rhymes.find(e=>(e.left.l===a&&e.right.l===b)||(e.left.l===b&&e.right.l===a));
 return pairNotes.get(edge);
}
pairing('C638','C684','宋公等对方准备好，曹刿等对方泄了气。一个在守交战的规矩，一个在等对自己最有利的战机。','不鼓不成列','一鼓作氣，再而衰，三而竭。彼竭我盈，故克之。');
pairing('C630','C628','在烛之武的话里，路远的麻烦在得手之后，秦怎么管郑？蹇叔把难处往前推。秦军还在路上，郑人就能听到风声。','越國以鄙遠，君知其難也','師之所為，鄭必知之');
pairing('C630_jin','C632','两句都说「微……不及此」。前632年是子犯提醒晋君，别忘了楚国。两年后，谈报恩的是晋君，念的是秦伯。子犯这回请求出兵，传文没记下他的理由。','微夫人之力不及此。','微楚之惠不及此，退三舍辟之，所以報也。');
pairing('C522A','C522B','调汤的人尝出味道偏了，才知道缺什么。晏子让臣子补国君没看到的那一面。仲尼看百姓是松懈了，还是受了伤，再定宽严。两段各说各的，恰好都用了「和」。','臣獻其否以成其可','寬以濟猛，猛以濟寬，政是以和。');
pairing('C542','C522A','乡校里说话的是百姓，意见要传到执政者耳朵里。晏子讲的那一关近得多，国君手边就得有人敢说不。','其所惡者，吾則改之，是吾師也。','君所謂可而有否焉，臣獻其否以成其可');
pairing('C536','C513','把法条铸出来，叔向想到的是打官司的人会争什么。仲尼想到的是断案的人还剩多少威信。两人都在担心，将来究竟怎样，传文没有在这里验证。','錐刀之末，將盡爭之','民在鼎矣，何以尊貴');
pairing('C546','C597','在子罕看来，小国怕大国动兵，国内才安定。楚君把目光移到诸侯之间，用兵来吓人，何时才收得住兵？','畏而後上下慈和，慈和而後能安靖其國家','觀兵以威諸侯，兵不戢矣');
pairing('C546_qi','C546','在齐国，陈文子想到拒绝停战会得罪本国人。宋国议赏时，子罕想到大家都不怕用兵后，小国内部会怎样。这两句分属两场议论。','則固攜吾民矣','無威則驕，驕則亂生');
pairing('C656','C481','齐侯让屈完亲眼看他的兵有多少。鲁君也觉得齐强鲁弱。孔丘却先问，算在齐这边的人，有多少真站在陈恒那一边？','以此眾戰，誰能禦之','以魯之眾加齊之半，可克也。');
pairing('Z01-C04','C481','孔丘在劝鲁君出兵，得先说明打得赢。孟子面前，齐军已经打赢，还得问燕人愿不愿意。百姓的态度，一次用来估胜算，一次用来定取舍。','取之而燕民不悦，則勿取','以魯之眾加齊之半，可克也。');
pairing('C655','C630','在虞君看来，与晋有同宗这一层，便可以放心。烛之武请秦伯想的是，眼下的盟友若多了一块地，将来秦该怎么办。','晉、吾宗也，豈害我哉','鄰之厚、君之薄也');
pairing('C720','C655','虞君觉得同宗就足以互信。周、郑把儿子送到对方那里当人质，传文却说，心里不讲信用，扣着人质也没用。一个相信血缘，一个还要看诚意。','信不由中，質無益也','吾宗也，豈害我哉');
pairing('C722','C628','祭仲怕拖延会让对方坐大，蹇叔怕路途遥远给了对方准备的时间。前者要赶紧动手，后者恰因此劝人别出兵。','無使滋蔓','師勞力竭，遠主備之');
pairing('C684_before','C536','鲁君拿按实情断案来回答出战凭什么。叔向担心刑书一铸，打官司的人只盯着条文。一处是断案者自述，一处是写信人的忧虑。','雖不能察，必以情','將棄禮而徵於書');
pairing('C500','C656','屈完说，靠德行就能让人服从。孔丘带鲁君往后退，指出任人动武破坏两国结好，有损齐君的威信。两人都把话说到了齐君凭什么号令别人。','非齊君所以命諸侯也','君若以德綏諸侯，誰敢不服');
pairing('C482','A403','吴人争的是谁先，借周王室的长幼给自己排位。韩、赵、魏要的是诸侯身份，还得请天子承认。在宋代的司马光看来，请命这件事本身就说明，天子点不点头仍有分量。','於周室，我為長。');
pairing('A403','A376','把「三家分晋」记成一个年份，容易把两件事叠在一起。韩、赵、魏受封时，离《通鉴》写到晋君失位还有二十七年。图上何时少了一个晋字，也不能代替这两条记载。');
pairing('A386','A376','齐地可以同时读到新齐侯和仍有祭祀收入的旧君。读晋国，还得再分清三家获封和晋君失位。一个名字留在图上或离开图面，都讲不完这几个人的经历。');
pairing('A353','A341','听到打赢了，先问是谁得了什么。对赵国，齐军获胜和邯郸归还之间隔了两年。劝魏太子的人还要追问，连继位都已在望，冒险图什么？');
pairing('A350','A307','按秦的规定，家中有两个以上男丁，不分家就得加倍纳赋。赵王想改衣裳，先得回答穿得方便与合不合礼有什么关系。一处用赋税推动改变，另一处还要说服守旧礼的人。');
pairing('A316','Z01-C02','司马错在算秦能得什么。孟子把这个问句换了几个主语，换成大夫，换成百姓。等每个人都这样算，国君想要的利还保得住吗？','','上下交征利而國危矣');
pairing('Z01-C03','Z01-C04','谈天下时，孟子说百姓愿意跟随不嗜杀的君主。谈燕国时，他说到燕人拿着食物来迎。若他们往后的日子更苦呢？眼下受欢迎，往后未必。','天下莫不與也','如水益深，如火益熱，亦運而已矣。');
pairing('A314','A284','燕王交出任官的印信，齐都失守时燕军带走祭器。这两样东西分别牵着官员任用和祭祀。只看哪一方占了地方，读不到王权具体落在哪些事上。');
pairing('A284','A279','把目光从临淄移到即墨，决定谁来守城的人变成了城里人。城邑重归齐国以后，田单又到莒迎王。推举田单的具体日子还不能定。');
pairing('A278','A284','郢失守后，楚国的记事跟着楚王到了陈。临淄失守后，追问仍不归燕的地方，会看到莒和即墨。沿着一位王和沿着几座城读，下文在不同的地方。');
pairing('A260','C481','上党一段写居民实际逃往哪里。孔丘劝战时算的是齐人可能支持谁。一边有迁徙的记述，一边是劝说中的估算。后者不能画成人口流动。','','民之不與者半');
pairing('A230','A221','秦取韩地后已设颍川郡。再看统一后的争论，李斯要把郡县推到各地。对读两处，可以分清一地已经做了什么和朝廷想把它用到多大范围。');
pairing('A228','A222','燕王喜失去了旧都，带往辽东的仍是燕王的名号。赵王迁被俘，公子嘉在别处另称代王。两处都还能读到「王」，王号的来历却不同。');
pairing('A225','A341','劝太子的人说，一个人的失利可能让全国承担。司马迁再看魏亡，却怀疑只重用一个贤臣就能挡住秦。这两笔账并不对称。');
pairing('A223','A278','楚都郢失守后，《楚世家》还接着写楚王。等到读秦军俘王，连记在哪一年，两部书都不一样。先分清在问哪件事，再谈日期。');
pairing('A221','C630','面对难管的远地，王绾等人想把皇子送去做王。烛之武劝秦伯干脆留下郑国，让往来的人有地方得到接济。同样顾虑路远，王绾想让秦派人过去，烛之武想让郑国就地接应。','','若舍鄭以為東道主，行李之往來，共其乏困，君亦無所害。');
for(const p of TWIN)pairing(...p.note);
if(pairNotes.size!==rhymes.length)throw Error('并读漏项');



// These are short readings on the rule, not new quotations or place data.
// Each refers to an existing pair with separately addressable excerpts.
function margin(a,b,left,right){
 const pair=comparison(byKey(a),byKey(b));
 if(!pair||pair.left.l.key!==a||pair.right.l.key!==b||!left||!right||
    left.length>5||right.length>5||pair.left.tag)throw Error('年轴短题缺两处引据 '+a+' '+b);
 pair.left.tag=left;pair.right.tag=right;
}
margin('C638','C684','等列阵','等气竭');
margin('C630','C628','远难管','远难袭');
margin('C630_jin','C632','晋君念恩','子犯念恩');
margin('C522A','C522B','敢说不','宽严相补');
margin('C542','C522A','听百姓','听臣子');
margin('C536','C513','忧民争利','忧官失威');
margin('C546','C597','兵威止乱','兵威难收');
margin('C546_qi','C546','怕失民心','怕失兵威');
margin('C656','C481','数兵力','算民心');
margin('Z01-C04','C481','该不该取','能不能赢');
margin('C655','C630','同宗可信','邻强己弱');
margin('C720','C655','看诚意','看亲缘');
margin('C722','C628','趁早管','不宜去');
margin('C684_before','C536','凭实情','凭条文');
margin('C500','C656','劫持失礼','以德服人');
margin('C482','A403','谁居先','谁授命');
margin('A403','A376','三家受封','晋君失位');
margin('A386','A376','旧君犹在','旧君失位');
margin('A353','A341','城何时归','胜有何益');
margin('A350','A307','分家与税','衣服与礼');
margin('A316','Z01-C02','求地求财','忧争利');
margin('Z01-C03','Z01-C04','谁肯跟随','民心会变');
margin('A314','A284','交官印','失祭器');
margin('A284','A279','失都城','迎旧王');
margin('A278','A284','王迁陈','两城未下');
margin('A260','C481','人往何处','人助何方');
margin('A230','A221','已置一郡','遍设郡县');
margin('A228','A222','另立王号','仍用旧号');
margin('A225','A341','一人能救吗','谁担败局');
margin('A223','A278','俘王异年','失都迁陈');
margin('A221','C630','封皇子','留下邻国');
for(const p of TWIN)margin(...p.margin);
if([...pairNotes.values()].some(n=>!n.left.tag))throw Error('年轴短题缺项');
function companion(l,n,from){
 const targets=echoes(l);
 const direct=targets.find(t=>t.there.l.key===from);
 const possible=direct||targets.find(t=>t.there.n!==n&&isPresent(t.there.n,l.year))||targets[0];
 return possible?{edge:possible,memory:!!direct}:null;
}
// Keep the two dates that the reader was weighing while looking at an
// intervening *empty* year. No interpretation is assigned to that year.
function canSpan(first,second,y){
 const a=byKey(first),b=byKey(second);
 return !!(a?.year!=null&&b?.year!=null&&comparison(a,b)&&(a.year-y)*(b.year-y)<0&&!lens('',y));
}
function inscriptions(s){
 if(s.span){
   const [a,b]=s.span.map(byKey),p=comparison(a,b);
   return p.left.l===a?[p.left,p.right]:[p.right,p.left];
 }
 const here=byKey(s.k);
 if(!here)return [];
 const t=companion(here,s.n||here.names[0],s.from);
 if(!t)return [];
 const there=t.edge.there.l,card=comparison(here,there);
 if(here.year===there.year||meeting(s,there.year).leaf!==there)return [];
 return card.left.l===here?[card.left,card.right]:[card.right,card.left];
}

// A single location under successive names can straddle a sheet boundary.
for(const p of plates.filter(q=>q.hw)){
 const all=siteSheets.get(p);
 if(!all.some(q=>q.throughYear))continue;
 for(let y=p.fromBCE;y>=p.toBCE;y--){
   annualSites.set(y,siteList(p,y).filter(q=>!q.throughYear||civil(y)<=q.throughYear));
 }
}
