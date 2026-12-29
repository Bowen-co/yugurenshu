'use strict';
// Place a short verb below a name only on a year for which that name
// has evidence. A hypothetical carries its own qualifier. No itinerary.
const inkNames={
 ...Object.fromEntries(Array.from(JIN,([id,c])=>[id,c.ink])),
 K221:{蜀汉:'刘备称帝',孙权:'迁都武昌'},
 K223:{蜀汉:'邓芝出使',孙权:'迟疑未见'},
 K224:{孙权:'想分治天下',蜀汉:'使者另有打算'},
 K229:{蜀汉:'遣使道贺',孙吴:'孙权称帝'},
 K233:{孙吴:'遣使封王',公孙氏:'转向魏'},
 K234:{曹魏:'为山阳公发丧'},
 K238:{襄平:'围城遇雨'},
 K249:{洛阳:'城门关闭',许昌:'桓范劝来调兵'},
 K260:{曹魏:'魏帝亲自出讨'},
 K263:{成都:'刘禅请降',孙吴:'盟友仍在'},
 K264:{成都:'已失守',洛阳:'刘禅迁往'},
 K265:{西晋:'司马炎即位',孙吴:'迁都武昌'},
 K266:{西晋:'沿用魏历'},
 K279:{西晋:'出兵伐吴'},
 K280:{西晋:'接受吴主投降'}
};
const hereActions={
 ...Object.fromEntries(Array.from(JIN,([id,c])=>[id,c.call||c.headline])),
 K221:'刘备为谁发丧',K223:'邓芝出使吴国',K224:'邓芝再见孙权',K229:'诸葛亮算的两笔账',
 K233:'隔海封王',K234:'又一次发丧',K238:'司马懿围襄平',K249:'回洛阳，去许昌',
 K260:'王经不肯告密',K263:'成都请降',K264:'南中等信',K265:'魏帝让位',K266:'晋朝沿用魏历',
 K279:'王濬催兵，山涛想留吴',K280:'吴主请降，两将争先'
};
const plainInvitation=l=>hereActions[l.key]||l.tick;
function debate(s){
 return !!(s?.open&&s.y===1-229&&s.k==='K229'&&!s.strand&&!s.roll&&!s.match&&!s.pin&&!s.from&&
   (!s.n||['蜀汉','孙吴','曹魏'].includes(s.n)));
}
const argumentOf=s=>s.pact||(['曹魏','孙吴'].includes(s.n)?'together':'apart');
const movements={
 apart:{title:'蜀汉得分兵防吴',tag:'蜀与吴',words:{蜀汉:'分兵防吴',孙吴:'若与蜀为敌',曹魏:'坐收其利'},
 text:'蜀军要往北打魏，东边却紧挨着吴。一旦翻脸，得先挪兵去防吴。两家相持越久，北边的魏越省心。',proof:'east'},
 together:{title:'魏得分兵防吴',tag:'魏与吴',words:{蜀汉:'可专心北伐',孙吴:'即使不出兵',曹魏:'仍须防吴'},
 text:'哪怕吴一兵不出，蜀汉也能放心北上。魏却还得防着吴，不能把东边的人马全调去西边对付蜀汉。',proof:'west'}
};
function inscriptionFor(s,l){
 if(s.treaty)return null;
 if(s.facing){
   if(!l||s.y!==l.year)return null;
   const precise=facingItem(s)?.ink;
   if(precise)return precise;
   if(s.y>1-221)return earlyPages.get(s.y)||null;
 }
 if(debate(s))return {key:'K229'+argumentOf(s),newer:true,words:movements[argumentOf(s)].words};
 if(l&&placeNotes[l.key])return {key:l.key,words:placeNotes[l.key]};
 if(s.roll||s.strand||s.match||s.pin||scale.busy()||(!s.ready&&!s.open))return null;
 if(s.y>1-221)return s.open?null:earlyPages.get(s.y)||null;
 const k=s.open?l?.key:'K'+civil(s.y);
 if(!inkNames[k])return null;
 if(k==='K229'&&s.open&&['武昌','建业'].includes(s.n))return {key:k+'cities',newer:true,words:{建业:'迁都此处',武昌:'太子留下'}};
 return JIN.has(k)?cityInk(s,k):{key:k,newer:true,words:inkNames[k]};
}
const onPaper=(code,word)=>code==='divide'&&!current().treaty?oathButton(229,'看两家约定怎么分'):`<button type="button" class="seeInk" data-receipt="${code}" aria-haspopup="dialog">${word}${icon('book')}</button>`;
function debateTab(key){
 const t=movements[key];
 return `<div class="readBoundary"><i aria-hidden="true"></i><b>${t.title}</b><small>${t.tag}交界</small></div>
   <p>${t.text}</p>${onPaper(t.proof,'诸葛亮的原话')}`;
}
function debateInset(s){
 const key=argumentOf(s);
 return `<div class="sideStory choices229" data-story="K229">
   <h1>把兵留在哪一边</h1>
   <p class="situation">蜀汉已有皇帝。孙权也称帝，蜀汉有人主张断交。诸葛亮把两条路都想了一遍。</p>
   <div class="pactBar" role="group" aria-label="换一种打算，图上金线提示与吴相邻的一边">
    <button type="button" aria-controls="result229 map" aria-pressed="${key==='apart'}" data-pact="apart">与吴绝交</button>
    <button type="button" aria-controls="result229 map" aria-pressed="${key==='together'}" data-pact="together">与吴和好</button>
   </div>
   <div id="result229" aria-live="polite" aria-atomic="true">${debateTab(key)}</div>
   <div class="treaty"><p>后来，蜀汉派陈震去道贺。两家连将来怎么分天下都商量好了。再看图，北边仍是魏。</p>
   ${onPaper('divide','看两家约定怎么分')}${nextLeaf('K229')}</div>
 </div>`;
}
function setPact(key,b){
 if(!debate(view)||scale.busy()||!Object.hasOwn(movements,key)||argumentOf(view)===key)return;
 const parent=b.parentNode,left=b.offsetTop-inner.scrollTop;
 view={...view,pact:key};
 for(const el of parent.querySelectorAll('button'))el.setAttribute('aria-pressed',String(el===b));
 $('result229').innerHTML=debateTab(key);
 previous=urlFor(view);writeAddress();
 chart.draw(view,shown(view),'');
 fitText();
 if(inner.scrollTop>0)inner.scrollTop=b.offsetTop-left;
 scrollHint();
 if(!prefersStill())breathe($('result229'),[{opacity:.34,transform:'translateY(3px)'},{opacity:1,transform:'none'}],180);
}
function cityInset(s){
 const j=s.n==='建业';
 return `<div class="sideStory" data-story="K229"><h1>${j?'孙权搬到建业，太子留在武昌':'孙权迁都时，太子留在武昌'}</h1>
  <p>孙权四月称帝。到了九月，他把都城迁到建业，沿用旧有的官署，没有重新扩建。太子孙登和一部分官员，却留在了武昌。</p>
  <p>这两个地名都能在这一年的记载里找到。至于蜀汉的使者陈震究竟在哪座城向孙权道贺，盟约又是在哪里定下的，这几段没有明说。</p>
  ${onPaper('cities','看迁都原句')}
  <p class="otherAngle"><button type="button" data-return229>看蜀汉为什么来道贺${icon('right')}</button></p></div>`;
}
function newReading(s,l){
 const k=l.key,local=k==='K229'&&(s.n==='武昌'||s.n==='建业')&&!s.pin&&!s.strand;
 const found=thresholdText(s,l)||townText(s,l);
 inner.innerHTML=found|| (debate(s)?debateInset(s):local?cityInset(s):
     insetStory(k,`<h2>回到原句</h2><div class="positions">${l.sides.map(sideLine).join('')}</div>`));
 if(k==='K229'&&!local&&!inner.querySelector('[data-oath]')){
   const old=inner.querySelector('[data-receipt=divide]');
   const link=oathButton(229,'看两家约定怎么分');
   if(old)old.outerHTML=link;
   else inner.insertAdjacentHTML('beforeend','<div class="inkLine">'+link+'</div>');
 }
 footNote.innerHTML=`<button class="source" id="book" aria-haspopup="dialog">${icon('book')}展读全文</button><button class="readCite" id="quoteNow" aria-haspopup="dialog">原文与出处</button>`;
 $('book').onclick=()=>reader.read(l);
 $('quoteNow').onclick=()=>reader.receipt(l.key);
}
function engageInk(b,ev){
 const d=b.dataset;
 if(d.pact)setPact(d.pact,b);
 else if(d.receipt)reader.receipt(d.receipt);
 else if(d.glimpse){peekTime(d.glimpse);if(!ev.detail)$('bookmarks').querySelector('[data-pickup]')?.focus({preventScroll:true})}
 else if(d.relatedInk){jump(d.relatedInk);if(!ev.detail)$('why')?.focus({preventScroll:true})}
 else if('return229'in d){jump('K229','蜀汉');if(!ev.detail)$('why').focus({preventScroll:true})}
 else return false;
 return true;
}
// These are real earlier maps, never earlier polygons composited into
// a later plate. An ephemeral return address retains one suspended reader.
// It lives only for this window. Old links never imply an open article.
const yearBefore={K221:'刘备称帝前',K238:'襄平还在公孙氏手里',K263:'蜀汉还在时',K265:'还是魏、吴两家',K280:'建业还在吴境内'};
let previousLeaf=null;
function peekTime(key,readAgain=null){
 const l=byKey(key);
 if(!l||!yearBefore[key]||scale.busy()){readAgain?.();return}
 const origin={...view};
 if(origin.open)origin.readTop=inner.scrollTop;
 const y=l.year+1,ticket=Symbol(),before=positions.at(-1);
 const saved=previousLeaf={ticket,origin,readAgain};
 showNext({...blank(y),ready:true,glance:key,ticket});
 saved.bound=positions.at(-1);
 saved.added=before!==saved.bound;
}
function atEarlierMap(s){
 return !!s.glance&&!!previousLeaf&&previousLeaf.ticket===s.ticket&&!s.open&&!s.roll&&!s.strand&&!s.pin&&
   byKey(s.glance)?.year+1===s.y;
}
function comeBackToPage(s,back=false){
 if(!atEarlierMap(s))return false;
 const {ticket,origin,readAgain,added,bound}=previousLeaf;
 if(back&&positions.at(-1)!==bound)return false;
 if(!back)while(positions.length&&positions.at(-1).ticket===ticket)positions.pop();
 if(added&&positions.at(-1)===bound)positions.pop();
 previousLeaf=null;
 showNext({...origin},{track:false});
 readAgain?.();
 return true;
}
function restoreLeaf(s,b){
 if(!s.glance||s.pin||scale.busy()||s.open||s.roll||s.strand)return;
 const k=s.glance,l=byKey(k);
 if(!l||l.year+1!==s.y)return;
 const link=document.createElement('button');
 link.type='button';link.className='returnInk';link.dataset.pickup=k;
 link.innerHTML=icon('back')+'回读'+civil(l.year)+'年'+(b.childElementCount?'':' · '+esc(l.tick));
 link.onclick=e=>{
   if(!comeBackToPage(current()))jump(k,l.names[0]);
   if(!e.detail&&!reader.open())$('why')?.focus({preventScroll:true});
 };
 b.hidden=false;b.append(link);
}
function dateSlip(c){
 if(!yearBefore[c.key])return '';
 const year=EXCERPTS[c.key].year-1,verb=yearBefore[c.key];
 return `<div class="yearMark"><button type="button" data-glimpse="${c.key}" aria-label="回看公元${year}年地图，${verb}">${icon('map')}看${year}年图<i></i><span>${verb}</span></button></div>`;
}
function nextLeaf(key){
 const t=sameMatter[key];
 if(!t)return '';
 const [id,label]=t;
 return `<div class="yearMark continued"><button type="button" data-related-ink="${id}"><b>${civil(byKey(id).year)}年</b><span>${esc(label)}</span>${icon('right')}</button></div>`;
}
const sameMatter={
 K298:['K301','进了蜀地，为什么又得走'],K301:['K304','替人求宽限的阎式，后来做了什么'],
 K304:['K301','回看阎式请求宽限'],K307:['K317','十年后，司马睿受了什么名号'],
 K311:['K316','再看长安被围时'],K313:['K320','七年后，祖逖怎么对待边上的堡主'],
 K316:['K317','下一年，建康收到一道消息'],K317:['K329','宫殿烧了，朝廷留不留'],
 K320:['K313','回看祖逖出发时拿到了什么'],K329:['K362','另一次争论，迁去洛阳吗'],
 K347:['K354','桓温带兵来到长安附近'],K354:['K409','另一片麦田，这一回割不割'],
 K356:['K362','六年后，桓温要把人往北迁'],K362:['K364','两年后，洛阳的粮食还够吗'],
 K364:['K365','沈劲后来怎样了'],K365:['K364','沈劲留下那一天'],K375:['K382','七年后，苻坚想南征'],
 K382:['K383','从议论长江到淝水交锋'],K383:['K382','出兵前，苻坚眼里的一条江'],
 K389:['K413','再看户籍，哪些人可以例外'],K409:['K410','第二年，广固城破'],K410:['K416','另一座城，另一批俘虏'],
 K413:['K364','回看奏章提到的庚戌年'],K415:['K362','另一场争论，谁先动身'],
 K416:['K410','回到广固，听韩范劝刘裕'],K417:['K418','第二年，两位守将的结局'],
 K418:['K417','回看出发前，刘裕怎样交代'],K420:['K317','同在建康，回到晋王即位那天'],
 K221:['K234','再看一次发丧'],K234:['K221','刘备听到的消息'],
 K223:['K224','邓芝第二次出使'],K224:['K229','吴与蜀汉怎样约定'],K229:['K224','五年前，孙权也问过分治'],
 K233:['K238','襄平后来怎样了'],K238:['K233','吴的使者曾来襄平'],
 K263:['K264','南中的守将还在等信'],K264:['K263','成都城北，刘禅怎样请降'],
 K265:['K266','换了皇帝，历法还换吗'],K266:['W220','辛毗也劝过皇帝沿用旧历'],
 K279:['K280','第二年，水军逼近建业'],K280:['K279','出兵前，谁担心船会朽坏']
};

// A narrow slip opens its own excerpt, without dropping the full
// paragraph, the map or the current scroll position from history.
const folios={
 east:['K229','若是绝交','今若加顯絶，讐我必深，當更移兵東戍，與之角力，須并其土乃議中原。','诸葛亮说，要是公开断交，吴一定会恨透我们。我们只好再调兵往东防守，跟吴争个高下，等吞下它的地盘才谈得上进取中原。','“东戍”就是调兵到东面防守。金线点出图上蜀与吴相邻的一带，不能由此确定要派兵驻守的地点。'],
 west:['K229','即使吴不出兵','若就其不動而睦於我，我之北伐無東顧憂，河南之衆不得盡西，此之為利亦已深矣。','诸葛亮说，哪怕吴按兵不动，只与我们和好，我们向北出兵时也没有东边的后顾之忧，魏在河南的兵就不能全调向西边。单是这样好处已经很大。','注家说魏军得留兵防吴。金线只点出两方相邻的一带，不标部队位置。','he'],
 divide:['K229','两国约好怎么分','吳主與漢人盟約中分天下，以豫、青、徐、幽屬吳，兖、冀、并、凉屬漢，其司州之土以函谷闗為界。','吴和蜀汉约好分天下。豫、青、徐、幽四州给吴，兖、冀、并、凉四州给蜀汉。司州的地盘以函谷关为界。','这里读到的是《通鉴》转记的约定。它没有在此列出各州实际的交割日。不能把这份约定涂成当年的国界。'],
 cities:['K229','太子留在武昌','九月，吳主遷都建業，皆因故府，不復増改。留太子登及尚書九官於武昌。','九月，孙权迁都建业，沿用旧官署，没有再扩建改造。太子和一批官员留在武昌。','这句话能帮助找两座城市，不能用它确定使者在哪座城道贺。'],
 rumor:['K221','蜀中传言','蜀中傳言漢帝已遇害。於是漢中王發喪制服，諡曰孝愍皇帝。','蜀中传说汉帝已经遇害。于是刘备发丧，穿上丧服，追称他为孝愍皇帝。','“传言”二字不能省。汉中王是谁，前文已经交代。','bei'],
 death:['K234','山阳公去世','三月庚寅，山陽公卒，帝素服發喪。','这一年三月，山阳公去世，魏国皇帝穿上素服发丧。','山阳公就是前一位汉帝。前面的受封记录，还能把这个身份核对一次。','gong','xian'],
 turn:['K223','吴王的决定','吳王黙然良久，曰，君言是也。遂絶魏，専與漢連和。','吴王沉默了好一阵，说，你说得对。于是与魏断交，专心与蜀汉结好。','上一句记的是吴王的回答，下一句是书里记的后续。'],
 laugh:['K224','孙权听后的反应','吳王大笑曰，君之誠欵乃當爾邪？','吴王大笑，说，你竟这样直率诚恳吗？','书里写了笑和这句答话，没有交代孙权内心还想了什么。'],
 distant:['K233','使者的结局','公孫淵知吳逺難恃，乃斬張彌、許晏等首，𫝊送京師，悉沒其兵資珍寳。','公孙渊知道吴国太远，难以依靠，于是把张弥、许晏等人杀了，送首级到京城。他们带来的军需和珍宝也全被收走。','这里记的是公孙渊后来的做法，前面张昭说的是使者出发前的风险。'],
 long:['K238','城里城外，谁的粮先吃完','孟達衆少而食支一年，將士四倍於達而糧不淹月。以一月圖一年，安可不速？','司马懿说，从前孟达人少，粮够吃一年。我们的人是他的四倍，粮却撑不过一个月。用一个月的粮去对付一年的粮，怎能不急攻？','这两笔粮说的是上庸那一次。不能拿来当襄平的存粮数字。'],
 rich:['K249','那句保证','又使爽所信殿中校尉尹大目謂爽唯免官而已，以洛水為誓。','又派曹爽信任的尹大目去告诉他，只会免去官职罢了，还指着洛水起誓。','承诺的内容和曹爽最后的遭遇，书里各有记载。'],
 refusal:['K260','没有跟着去的那个人','沈、業犇走告昭，呼經欲與俱，經不從。','王沈、王业赶去告诉司马昭，招呼王经跟他们一起去，王经没有跟去。','王经先劝皇帝慎重，随后又拒绝参与告密。两次选择要分开看。'],
 fear:['K263','谯周的判断','方今東吳未賓，事埶不得不受，受之不得不禮。','东吴还没有归顺，形势使魏不得不接受我们投降。既然接受了，就不得不以礼相待。','这是谯周劝刘禅投降时的判断。'],
 grant:['K263','邓艾提议的封号','今宜厚劉禪以致孫休，封禪為扶風王，錫其資財，供其左右。','眼下应该优待刘禅，借此争取吴主孙休归降。可以封刘禅为扶风王，赏赐财物，供养身边的人。','邓艾写给司马昭的建议。信后记着司马昭要他先等回报。','zhao','xiu'],
 received:['K264','实际受封的爵位','丁亥，封劉禪為安樂公。','丁亥日，刘禅受封为安乐公。','这句写在霍弋归附的记事之后。霍弋等到的是刘禅东迁的消息，书中没说他在等封爵。'],
 wait:['K264','消息到了','得禪東遷之問，始率六郡将守上表曰，','听到刘禅向东迁走的消息，他才带着六郡的将领和太守向朝廷上表。','“问”在这里是消息。这句话前面写的是霍弋迟迟不肯答应部下的请求。'],
 precedent:['K265','新朝用了哪条旧例','奉魏帝為陳留王，即宫于鄴，優崇之禮皆倣魏初故事。','尊退位的魏帝为陈留王，在邺安置宫室。给予他的礼遇，都仿照魏初的旧例。','“故事”就是旧例。注家给出了回看上一朝的线索。','old','gong'],
 year:['K266','晋朝沿用魏的历法','大晉受禪於魏，宜一用前代正朔、服色，如虞遵唐故事。從之。','晋从魏接受帝位，应该像舜接过尧的帝位时那样，沿用前朝的历法和礼服颜色。皇帝同意了。','公元220年，魏朝也议过改历。两回理由相近。','conquest'],
 safety:['K279','留吴作外患','僕射山濤退而告人曰，自非聖人，外寧必有内憂。今釋吳為外懼，豈非筭乎？','退下后，山涛对人说，除非是圣人，外部安定就一定会有内部忧患。留下吴国作为外面的威胁，难道不也是一种谋划？','“退而告人”说明他说话的场合。'],
 seal:['K280','使者先把印玺送给谁','使者先送璽綬於琅邪王伷。','使者先把印玺和系印的绶带送到琅邪王那里。','“琅邪王”是封号，“伷”是名。这里说的是使者送印。同一段还记着向三路晋军分派使者请降。'],
 ropes:['K280','谁替吴主解了绑','吳主皓面縛輿櫬，詣軍門降。濬解縛焚櫬，延請相見。','吴主孙皓反绑双手，带着棺材到军营投降。王濬替他解开绳索，烧掉棺材，请他进来相见。','“濬”接前文带水军到建业的王濬。这里写孙皓本人来到军营，与使者先前送印分属两件事。'],
 first:['K280','晚了一天渡江','王濬之入建業也，其明日，王渾乃濟江。以濬不待已至，先受孫皓降，意甚愧忿，將攻濬。','王濬进入建业的次日，王浑才渡江。王浑因王濬没等自己到来就先接受孙皓投降，十分羞恼，打算攻击王濬。','“已”保留底本用字，此处依文意理解为自己。']
};
const openNote=(v)=>`<div class="originLine"><small>卷${v.vol} · ${v.note?'注文':'正文'}　${rangeSource(v,v)}</small><p lang="zh-Hant">${esc(v.text)}</p><p>${esc(v.label)}</p></div>`;
function otherProof(r){
 if(r.year>420)return courtProof(r);
 if(!r.supplements)return '';
 const rows=r.supplements.map(k=>openNote(WITNESS.supplements[k])).join('');
 const chain=syTitles.list(r);
 return `<details class="glossNotes"><summary>人物、称呼与注文</summary>${rows}</details>
 <details><summary>这一年怎么算出来的</summary><p>从本书已有的${r.year>280?'太康元年（公元280年）':'黄初元年（公元220年）'}起，按同版本连续的年题往后数。年内改元仍按整条编年归入，回叙和设想另看上下文。这里只列年题开头、卷次和文件行号。</p>${syTitles.shortcuts(r)}<ol class="regnal">${chain}</ol></details>`;
}
function inkTable() {
 return `<figure class="partition"><figcaption>吴、蜀汉的约定<small>约定的分法，非当年疆界</small></figcaption>
 <div><span>归吴</span><b>豫　青　徐　幽</b></div><div><span>归汉</span><b>兖　冀　并　凉</b></div>
 <p>司州另以函谷关为界</p></figure>`;
}
function proofPage(id){
 if(Object.hasOwn(folios,id)){
  const [key,title,quote,sense,limit,...notes]=folios[id],l=byKey(key),r=l.source.river;
  const run=r.loc.find(t=>t.text.includes(quote));
  if(!run)throw Error('原句失配 '+id);
  return [title,`<article class="inkProof" data-proof="${id}">
  <div class="by imprint"><span>${displayYear(l.year)}条 · 《资治通鉴》卷${r.vol}${JIN.has(key)?'节引':''}</span><span>研究候选</span></div>
  ${id==='divide'?inkTable()+(current().treaty?printedChapter(229):oathButton(229,'在图上看八州')):''}<h3>${esc(sense)}</h3><blockquote lang="zh-Hant"${JIN.has(key)&&!/[。！？]$/.test(quote)?' class="excerptTail"':''}>${esc(quote)}</blockquote>
  <small>${esc(r.reign)}　${rangeSource(r,excerptRows(run,quote))}</small><p>${esc(limit)}</p>
  ${id==='kinship'?'<div class="inkLine">'+onPaper('generals','第二天早上，刘裕怎么夸他')+'</div>':''}
  ${notes.map(n=>openNote(WITNESS.supplements[n])).join('')}
  <button class="under" data-cite="${key}" data-cut-id="${id}">${run.ends&&run.text!==quote?'看前后文与出处':'核对这一条的出处'} ${icon('book')}</button></article>`];
 }
 const l=byKey(id);
 if(!l||!threeFor.has(id))throw Error(id);
 const parallel=originalsTogether(current(),id);
 if(parallel)return parallel;
 return ['原文与出处',`<article class="inkProof" data-proof="${id}">
 <div class="by imprint"><span>${displayYear(l.year)}条 · ${esc(current().k===id&&localHeading(current(),l)||l.tick)}</span><span>研究候选</span></div>
 ${leadProof(id)}<h3>${esc(headingOf(l))}</h3>
 ${l.sides.map((s,i)=>`<section class="piece"><h4>${esc(s.label)}</h4><blockquote lang="zh-Hant">${esc(s.quote)}</blockquote><p>${esc(s.gloss)}</p><small>${locationFor(l,s)}</small></section>`).join('')}
 <p>${esc(l.source.caution)}</p><button class="under" data-cite="${id}">核对全部选段与出处 ${icon('book')}</button>
 <h4>原文节选</h4>${proofList(l)}
 <div id="bodyText">${contextBlocks(l)}</div>
 <button class="under" data-cite="${id}">核对全部选段与出处 ${icon('book')}</button></article>`];
}
function proofList(l){
 return `<div class="quickInks">${Object.entries(folios).filter(([_,v])=>v[0]===l.key).map(([id,v])=>onPaper(id,esc(v[1]))).join('')}</div>`;
}

const slipsNextToText={
 K223:[3,'turn','看孙权怎样回答'],
 K224:[3,'laugh','看孙权听后怎么说'],
 K229:[4,'divide','看两家约定怎么分'],
 K233:[2,'distant','看使者的下落'],
 K238:[2,'long','核对两笔存粮'],
 K249:[0,'rich','看“只会免官”的保证'],
 K260:[2,'refusal','看王经的选择'],
 K264:[3,'wait','看霍弋等到的消息'],
 K265:[2,'precedent','看注家指向的旧例'],
 K266:[3,'year','两次议历都说了什么'],
 K279:[3,'safety','山涛这句话说给谁听'],
 K280:[4,'first','王浑晚了多久才渡江']
};
// A comparison of words needs a status on each side: what was heard,
// what was proposed and what is recorded later must stay separate.
function twoSeals(a,b){
 const leaf=([id,status,phrase])=>{
   const [key,_,text]=folios[id];
   if(!text.includes(phrase))throw Error('题签无原文 '+id);
   return `<button data-receipt="${id}" type="button" aria-label="查原文，${EXCERPTS[key].year}年${status}，${phrase}">
    <small>${EXCERPTS[key].year}年</small><em>${status}</em><b lang="zh-Hant">${phrase}</b>${icon('book')}</button>`;
 };
 return `<figure class="twoSeals">${leaf(a)}${leaf(b)}</figure>`;
}
function neighbours(c,i){
 const k=c.key,box=slipsNextToText[k];
 let result=(i===0?dateSlip(c):'')+(JIN.has(k)?byThePage(c,i):'');
 if(['K223','K224'].includes(k)&&i===c.body.length-1&&!current().treaty)result+='<div class="inkLine">'+oathButton(229,'后来两家怎么分天下')+'</div>';
 if(k==='K229'&&i===3)result+=twoSeals(['east','若绝交','移兵東戍'],['west','若和好','無東顧憂']);
 if((k==='K221'||k==='K234')&&i===c.body.length-1)result+=twoSeals(['rumor','传闻','漢帝已遇害'],['death','去世','山陽公卒']);
 if(k==='K280'&&i===3)result+=twoSeals(['seal','送印','先送璽綬'],['ropes','受降','解縛焚櫬']);
 if(k==='K263'&&i===2)result+=onPaper('fear','看谯周怎么说');
 if((k==='K263'||k==='K264')&&i===c.body.length-1)result+=twoSeals(['grant','提议','扶風王'],['received','受封','安樂公']);
 if(box&&i===box[0])result+='<div class="inkLine">'+onPaper(box[1],box[2])+'</div>';
 if(i===c.body.length-1)result+=nextLeaf(k);
 return result;
}
function phaseExplanation(p,y,explained=false){
 if(!p.phaseLine)return '';
 const start=1-p.fromBCE;
 const details={
  221:'西南一块从“刘备”改题“蜀汉”，轮廓与上一期相同。东南还沿用人名“孙权”。',
  229:'东南从“孙权”改题“吴”。吴与蜀汉的约定没有画成疆界。点“与吴绝交”或“与吴和好”时，另用金线点出一段相邻边界。金线只帮助理解诸葛亮的推算，不画兵力分布。',
  238:'本图取襄平失守之后，辽东已不再单绘公孙氏。想看事前的位置，可以回到公元237年。',
  263:'本图取蜀汉投降之后，成都一带已画入魏。公元262年还有蜀汉。地名“成都”沿用图录，只能帮助找位置。',
  265:'公元265年十二月才有魏帝让位的记载。本图已题“晋”，轮廓与上一期魏相同。不能据此把年初也算成晋朝。',
  280:'本图取灭吴之后，一直用到公元303年。上一期的建业、武昌两处图录地名没有挪到本期。'
 }[start]||(explained?'':plateRemark(p,y));
 return `${details?'<p>'+details+'</p>':''}<p class="smallprint">分期表见 ${outside(atlasURL.replace('/tree/','/blob/')+'/'+RIVER.path+'#L'+p.phaseLine,'图源第 '+p.phaseLine+' 行')}，同图期内每年沿用这一幅。</p>`;
}
