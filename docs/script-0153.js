'use strict';
// Side by side, in the reader's own order. No new claim, stop or path is
// inferred from sharing a name. Any other two dates keep their own leads.
const concordances=new Map();
function acrossYears(place,a,b,label,title,intro,detail,more={}){
 const pair=[a,b].map(y=>townLinks.get(SITES[place]+y));
 if(!(a<b)||pair.some(r=>r?.place!==place)||!detail.length)throw Error('对读地名 '+place);
 const key=pair.map(r=>r.id).join('/');
 if(concordances.has(key))throw Error('对读重复 '+key);
 const cuts=pair.map((r,i)=>{
   if(!more.stamps)return r;
   const [id,brief]=more.stamps[i];
   if(!besideTheMap[id]||folios[id]?.[0]!==r.key||!engraved[id]||!townSpeakers[id]||brief.length>8)
     throw Error('题签年份不合 '+id);
   return {...r,id,brief};
 });
 for(const [text,slip,hint]of [...detail,more.witness?['',...more.witness]:['']]){
   if(slip&&(!folios[slip]||!hint))throw Error('对读未标出处 '+key);
 }
 concordances.set(key,{place,label,title,intro,detail,cuts,witness:more.witness});
}
acrossYears('长安',354,417,'两次到灞上','两支晋军，同一个灞上',
 '桓温退兵，王猛没跟他走。63年后，带晋军打进长安的人也姓王。',[
 ['354年，晋军一路打到灞上。王猛去见桓温，说长安近在咫尺，您停在灞水这边，大家还看不准您的心思。桓温撤军，想请王猛一起走。王猛没去。','baLeave','桓温的邀请'],
 ['到了417年，晋军已经攻进长安。刘裕随后赶到。谁来灞上迎接他？就是先前带兵入城的王镇恶。','baGate','他从哪道城门进去'],
 ['把书翻到有人给刘裕推荐王镇恶的那一页。原来，当年没跟晋军走的王猛，正是这位晋将的祖父。','kinship','王猛和王镇恶的关系'],
 ['当时有人把王镇恶推荐给刘裕。两人谈了一场。刘裕留客过夜，第二天一早就夸他，说果然是“将门有将”。','generals','查刘裕的夸奖和任命'],
 ['再读417年。沈田子说王镇恶“家在关中”，不可信。《通鉴》在这段话前提了一笔，关中人一向敬重王猛。','renowned','原书在此怎样提到祖父'],
 ['一个人看的是王镇恶家里出过谁，另一个人盯着他家在哪里。出身将门，成了刘裕夸他的理由。家在关中，却成了沈田子劝刘裕提防他的理由。沈田子还跟他争过功。哪一层顾虑最重，原书没说。']
 ],{stamps:[['baFirst','桓温进至灞上'],['baAgain','王镇恶迎于灞上']],witness:['kinship','翻到王镇恶见刘裕的那一页']});
acrossYears('长安',417,418,'留守之后','一句猜疑，一场军中的传言',
 '417年，沈田子说王镇恶信不过。刘裕把两人都留在关中。第二年，军中传出王镇恶要反的谣言。沈田子派人杀了他，又假称自己奉了刘裕的命令。',[
 ['头一年，沈田子担心把关中交给王镇恶，刘裕私下叫他放心，你们十几个人，还怕他一个？','leftTwo','刘裕私下说的话'],
 ['第二年传出“王镇恶要杀尽南人”。原书用“讹言”两字，连传言出自谁都没说。先有人猜忌，后来有人动手，不能据此坐实王镇恶要造反。','falseTalk','从“讹言”读起'],
 ['沈田子派人杀了王镇恶，声称奉了刘裕的命令。史书写的是“矫称”，意思是假传命令。','armyOrder','再看“矫称”二字'],
 ['议论这件事的还有一位后来人。司马光批评刘裕既委以重任又让同僚互相猜疑。','historian','哪一句是司马光的评论']
 ],{stamps:[['changan417','同僚劝刘裕提防'],['falseTalk','军中传出谣言']],witness:['armyOrder','沈田子杀人后怎么说']});
acrossYears('长安',311,316,'两位晋帝','前一位想逃来，后一位被困在这里',
 '311年，洛阳城破，晋怀帝想往长安跑，没能跑成。五年后，晋愍帝就在长安。城里断粮，这一次，皇帝只能派人出去谈投降。',[
 ['晋怀帝在洛阳被追上，后来和六枚印玺一起被送到了平阳。图上能找到三个地名，真正没走到的恰是长安。','pingyang311','查他后来被送往哪里'],
 ['五年后说的已经是另一位皇帝。晋愍帝在长安吃完了用酒曲做的粥，城外却听到索綝开价，说足够再守一年。','lastMeal','看最后一点粥']
 ]);
acrossYears('长安',416,417,'援军与守军','前一年从这里派兵，后一年为这里留兵',
 '416年，洛阳向长安告急。后秦派出援军，洛阳却先降了晋。隔年，晋军连长安也打下了。轮到刘裕要挑人留下守住关中。',[
 ['前一年，晋将檀道济接受洛阳守军投降，有人主张把俘虏都杀掉，檀道济把人放了。','luoyang416','洛阳投降以后'],
 ['后一年，晋将王镇恶率兵入城。刘裕准备东归，要留下能打仗又信得过的人。立了大功的王镇恶恰在这时遭到同僚猜疑。','baAgain','刘裕怎样夸他']
 ]);
acrossYears('长安',311,417,'长安去留','一个人想来，一个人难留',
 '洛阳失守时，晋怀帝想逃到长安，没能走成。106年后，晋军打进长安，刘裕本想留下来，却决定东归。',[
 ['311年，晋怀帝出宫门后被追上。长安是他打算去的地方。书里真正写到被押往的地方，却是平阳。','pingyang311','他最终被押去了哪儿'],
 ['417年，刘裕已经到了长安。他的部下长年在外，多想回家。他听说后方主事的刘穆之死了，觉得再也托付不了后方，下定决心回去。','eastHome','查他从哪里出发'],
 ['对关中的老人来说，刘裕却像是刚刚回到家。他们指着长安的帝陵，极力挽留。','oldMen','老人嘴里的“家”'],
 ['地图上的长安在洛阳以西。前一回，晋帝向西逃的打算落了空。后一回，晋军主帅从这里动身东归。两次记事相隔百余年。']
 ],{stamps:[['changan311','晋帝想来未到'],['eastHome','刘裕从此东归']]});
acrossYears('洛阳',311,417,'两次议都','同一座洛阳，两回劝人别迁',
 '311年，刘曜说洛阳四面受敌。417年，王仲德说士兵都想回家。两次都有人提议把国都迁到洛阳，也都有人劝阻。',[
 ['先看311年。汉军打进晋朝的都城洛阳。汉将王弥觉得城池宫殿现成，又有山河保护，想请自己的国主从平阳迁来。刘曜看同一片山河，担心的却是四面都能来敌人。','luoyang311','把两位将领的话放在一起看'],
 ['那时晋朝皇帝正想往西逃，到长安去。汉军追上他，送往平阳。有人想从平阳迁来，有人却被送去了平阳。','pingyang311','查晋怀帝的去处'],
 ['106年后，提起迁都的换成了东晋的刘裕。晋军刚打进长安。王仲德提起手下的兵，离家太久，都盼着回去，眼下谈不得迁都。刘裕就停了下来。','luoyang417','看王仲德说完，刘裕怎么做'],
 ['头一回，反对的人在算城能不能守。后一回，他在想人还愿不愿意留。对读的是两种理由。书里没写王仲德在回应刘曜。']
 ]);
acrossYears('洛阳',416,417,'受降与议都','去年才受降，今年就议迁都',
 '416年，洛阳向长安求援。援军还没到，守将已经向晋军投降。第二年，晋军又进了长安，刘裕想把都城迁回洛阳。',[
 ['416年这张图里，洛阳、长安都在后秦的底色上。洛阳守将向长安告急。两路援军还没赶到，守将已经出城向东晋投降。晋将檀道济把四千多名俘虏放了。','reinforce','两路援军听到了什么'],
 ['到了417年，两个城点都落在东晋的底色里。晋将王镇恶打进长安，刘裕随后来到。刘裕议论迁都时，看中的仍是洛阳。','baAgain','谁在长安附近迎接刘裕'],
 ['城拿下来了，士兵却盼着回家。王仲德提醒刘裕，此时开口说迁都，会让人吃惊。这件事就停了。','luoyang417','看原文里哪三个字写下了结果']
 ]);
acrossYears('洛阳',356,362,'桓温两次迁人','先把人往南迁，后请百姓北迁',
 '356年，桓温留下两千人守洛阳，把投降的三千多户迁往南方。六年后，他却请朝廷把避乱到江南的人都迁回北方。前一次办了，后一次没办成。',[
 ['第一次，桓温把守军留在洛阳护卫皇陵，把降户迁往长江和汉水之间。军士按人算，百姓按户算。','luoyang356','查两种计数'],
 ['第二次，桓温要迁都洛阳，还要让南下的人回来充实北方。孙绰提醒朝廷，洛阳守得住、粮食运得到，才能谈搬家。','harvestFirst','孙绰要先办的事'],
 ['两次方向相反。头一批叫“降民”，后来提议北迁的是战乱以来流落江南的人。书里没有两份花名册，不能说同一群人又要被送回来。','postponed','核对后一次的结果']
 ],{witness:['postponed','后一次究竟办了没有']});
acrossYears('洛阳',362,417,'迁都两议','两次要迁都，劝阻的人惦记着谁',
 '桓温要迁都洛阳。孙绰请朝廷想想，百姓在江南安家已经几代了。55年后，刘裕又提迁都。王仲德说，出征的士兵都想回家了。',[
 ['362年，桓温提议让南下避难的人全部北迁。孙绰写到，孩子变老，孙辈长大，连去世的人也成排葬在江南。老家还在北方，眼下的家却已经有好几代人了。','graves','查“数世”这句话'],
 ['417年，轮到晋军拿下长安。刘裕议论迁都洛阳，王仲德的理由很短，士兵出征太久，想回家。刘裕搁下了迁都的事。','luoyang417','王仲德怎样劝刘裕'],
 ['可还有些流落关中的人，本来盼晋军再往西打，好让他们回家。对这批人，晋军回头的那一刻，恰恰是他们失望的时候。','farWest','另一些人盼着哪一头']
 ],{witness:['farWest','也有人盼着晋军往西走']});
acrossYears('洛阳',362,364,'粮道与守城','先说要通粮路，后来五百人守孤城',
 '362年，孙绰说，先守住洛阳、打通粮路，再谈迁都。两年后，守城的晋军粮尽援绝。陈祐率大队东去，留下沈劲带五百人守城。',[
 ['孙绰的奏疏并没说放弃洛阳。他想把两件事分开，先守城，再让人搬家。','harvestFirst','粮路通了才谈什么'],
 ['两年后的记载把守城的处境写得很实在。粮食吃完了，援兵不到。但这些话没有交代此前每一道命令，不能把断粮归在某一份奏疏上。','luoyang364','九月留下多少人']
 ],{stamps:[['harvestFirst','先打通粮路'],['luoyang364','缺粮留五百人']],witness:['luoyang362','回到桓温的迁都提议']});
acrossYears('洛阳',364,365,'同图两年','城下没换颜色，城里换了人',
 '364年九月，洛阳还留着晋将沈劲和五百人。到次年三月，燕军才攻下这座城。图上这两年共用一张分期图，先后要从原文里读。',[
 ['沈劲自己请命来守。知道陈祐只给他留下五百人，他反倒高兴，说终于可以为国效命到死。','luoyang364','沈劲听到安排时'],
 ['燕军攻下洛阳，主帅慕容恪想饶他一命，部下却觉得沈劲终究不肯替他们出力。沈劲被杀。等慕容恪回到邺城，他还在说自己有愧。','yecheng365','慕容恪在邺城说了什么']
 ],{witness:['yecheng365','去读胜将回邺城后的话']});
acrossYears('建康',347,410,'两位亡国之君','同样送到建康，一人封侯，一人被杀',
 '成汉的李势带着棺材投降，到了建康，被封为归义侯。63年后，南燕的慕容超在广固突围时被俘，也被送去建康。等着他的却是死刑。',[
 ['攻下成都的桓温见李势前来投降，替他解开绳索、烧掉棺材。原书又在李势到建康后补上一句，封了侯。','jiankang347','李势的下落'],
 ['广固城破，慕容超被俘。刘裕责问他为何不降，他一句也没有回答。劝刘裕手下留情的是韩范。原书把慕容超的下落写在这场劝说之后。','replyLiu','韩范劝完以后'],
 ['同一座城，先后接到两位亡国之君。两人的遭遇差别很大，单凭这两例，还说不出东晋有没有一道统一处置降主的法令。']
 ],{witness:['guanggu410','广固城破，韩范怎样求情']});
acrossYears('广固',409,410,'城破前后','守城的人，算谁的百姓',
 '409年，刘裕猜南燕退兵就会守广固。次年城破，他想把人全杀掉。韩范提醒他，晋朝当年南迁，留在北方的人没有援兵，只好依附强者。',[
 ['出兵时，刘裕断定南燕舍不得割光庄稼。果然，晋军过了险关，田里还有粮食。','stores','他翻过山以后看见什么'],
 ['城破后，韩范换了个看法。那些曾在城里抵抗晋军的人，也是晋朝先帝留下的百姓。刘裕听完致歉，却仍杀了三千人。','replyLiu','听劝之后有多少人被杀']
 ]);
acrossYears('江陵',347,356,'出发与归来','同一个江陵，先是归处，后是起点',
 '347年，桓温攻下成都，在城里留了三十天，回到江陵。九年后，书里又写到江陵。这一次桓温从这里出发，去的是北边的洛阳。',[
 ['桓温回江陵，成汉国主李势却被送往建康。同在一次战事里，两个人的去处也不同。','jiankang347','李势抵达建康以后'],
 ['后来从江陵出发的桓温打败姚襄，进了洛阳。他把降户迁往“江汉之间”。那是一大片地方，书里没有说他们和九年前的桓温到了同一座城。','luoyang356','降户安置到哪里']
 ]);

function neighbouring(s,pair=bothDates(s)){
 return pair&&concordances.get(pair.map(r=>r.id).join('/'));
}
function localReadings(s){
 const dates=bothDates(s);
 return neighbouring(s,dates)?.cuts||dates;
}
function nearbyWitness(compare){
 return compare.witness?'<div class="inkLine">'+onPaper(...compare.witness)+'</div>':'';
}
const crossingLinks={
 changan354:['changan417','又有一支晋军到了灞上'],
 changan417:['changan354','桓温也曾带兵到灞上']
};
function nearbyStep(id,proof){
 const into=crossingLinks[id];
 if(!into)return proof;
 const [to,words]=into,r=townLinks.get(to);
 return `<div class="twoWays">${proof}<button class="otherBank" type="button" title="${words}" data-stop="${to}">${icon('map')}${r.yr}年 · 灞上</button></div>`;
}
function readTogether(s){
 const together=neighbouring(s);
 if(!together)return '';
 const [a,b]=together.cuts;
 const leaf=t=>[t.id,townSpeakers[t.id],engraved[t.id]];
 return `<section class="atLeisure inTwoYears" data-comparing="${a.yr}/${b.yr}">
  <div class="inPlace">${together.place}　·　${a.yr}年与${b.yr}年</div><h3>${esc(together.title)}</h3>
  ${twoSeals(leaf(a),leaf(b))}${together.detail.map(([text,id,hint])=>
    '<p>'+esc(text)+'</p>'+(id?'<div class="inkLine">'+onPaper(id,esc(hint))+'</div>':'')).join('')}
  <div class="currentPlace">${civil(s.y)}年　·　接着读这一年</div></section>`;
}
// The touch targets for a detour and for reading the exact passage stay
// separate. One pop returns to the actual paragraph, including focus.
const foldedChapters=new WeakMap();
function paperCrossing(c){
 const s=current(),here=stopHere(s);
 if(!here||s.k!==c.key||neighbouring(s))return '';
 const into=crossingLinks[here.id];if(!into)return '';
 const [to]=into,r=townLinks.get(to);
 return `<div class="inkLine turnLocal"><button type="button" data-turn-local="${to}">${icon('map')}回到长安地图，对读${r.yr}年</button></div>`;
}
function compareFromPaper(id,fold,focus){
 const s=current(),from=stopHere(s);
 if(!from||crossingLinks[from.id]?.[0]!==id||scale.busy())return;
 const next=townTurn(s,townLinks.get(id));if(!next)return;
 const unfold=fold();if(!unfold)return;
 // A suspended page belongs to its own stack entry, not the URL. Reloads
 // and explicit Home never resurrect a different reader's scroll position.
 const prior=positions.at(-1);
 if(prior&&viewURL(prior)===viewURL(s))positions.pop();
 remember(s);foldedChapters.set(positions.at(-1),unfold);
 showNext(next,{track:false});
 if(focus)$('localYears').querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
}
function titleBack(){
 const b=$('back'),again=foldedChapters.has(positions.at(-1));
 if(b.classList.contains('toPage')!==again)b.classList.toggle('toPage',again);
 const label=again?'返回刚才的展读':'返回上一步';
 b.title=label+' (Esc)';b.setAttribute('aria-label',label);
 const t=b.querySelector('span'),word=again?'回展读':'返回';
 if(t.textContent!==word)t.textContent=word;
}

// The proof key follows the reader's gesture, including the earlier line.
// Opening a single citation never changes the other year or the map.
function originalsTogether(s,id){
 if(s.k!==id)return null;
 const pair=localReadings(s);
 if(!pair)return null;
 const each=r=>{
   const [key,,line,meaning,bounds]=folios[r.id];
   const source=EXCERPTS[key],run=source.loc.find(t=>t.text.includes(line));
   if(!run||source.year!==r.yr)throw Error('对读原段错年 '+r.id);
   return `<section class="piece jointCut${key===id?' currentCut':''}" data-passage="${r.id}">
    <h4>${r.yr}年　${esc(townSpeakers[r.id])}</h4>
    <blockquote lang="zh-Hant">${esc(line)}</blockquote>
    <p>${esc(meaning)}</p>
    <small>卷${source.vol} · ${esc(source.reign)}　${rangeSource(source,excerptRows(run,line))}</small>
    <button class="under" type="button" data-cite="${key}" data-cut-id="${r.id}">看前后文与出处 ${icon('book')}</button>
   </section>`;
 };
 const related=neighbouring(s)?.witness;
 return ['两年原文与出处',`<article class="inkProof jointProof" data-proof="${id}">
   <div class="by imprint"><span>${pair[0].place}　·　《资治通鉴》</span><span>研究候选</span></div>
   ${pair.map(each).join('')}
   ${related?nearbyWitness(neighbouring(s)):''}
   <p class="smallprint">两段分别节引。朱色年款跟随当前地图，白话与对照为编者所作。</p>
  </article>`];
}

// Another city is eligible only if it has its own two dated passages,
// an attested point for each sheet, and an unambiguous local fill on both.
// Cross the gradient on the map without inventing a shared journey.
function pairedTown(s){
 const pair=bothDates(s);
 if(!pair)return null;
 const name=pair[0].place==='长安'?'洛阳':pair[0].place==='洛阳'?'长安':'';
 if(!name)return null;
 const same=pair.map(r=>townLinks.get(SITES[name]+r.yr));
 if(!same.every((r,i)=>r?.key===pair[i].key&&r.place===name&&plate(1-r.yr)?.inkAt?.[name]))return null;
 const old=same.find(r=>r.key!==s.k);
 if(!old)return null;
 const v={...s,n:name,also:old.id,from:''};
 const rows=localReadings(v);
 return rows?{name,old,rows}:null;
}
function switchTown(s,mate){
 const next=at(s,s.y,mate.name,s.k);
 next.also=mate.old.id;next.from='';
 // Keep the reader's camera when both points fit, even at high zoom.
 // A peer off the edge can be brought into view by the normal fitting code.
 if(s.autoSeat)next.autoSeat={...s.autoSeat,name:mate.name};
 if(!bothDates(next))throw Error('错换地点');
 showNext(next);
}
const fourNotes={
 changan311:'晋帝想逃来',luoyang311:'刘曜反对迁都',
 changan416:'派兵救洛阳',luoyang416:'受降后放人',
 changan417:'同僚疑王镇恶',eastHome:'刘裕离开长安',luoyang417:'迁都暂缓'
};
function joinedPlaces(s,dates,mate){
 const interval=dates[1].yr-dates[0].yr;
 const notes=dates[0].yr===416?
   '416年图，两处都是后秦的颜色。洛阳已经向晋军投降时，长安派出的援军还没到。次年图，两城又同是东晋的颜色。':
   dates[1].yr===417?'长安在西，洛阳在东。311年，晋怀帝没能逃到长安。417年，刘裕离开了长安。两次提议迁都，想迁去的都是洛阳。':
   '长安在西，洛阳在东。311年晋帝没能逃到长安。416年从长安来救洛阳的军队，也没赶上。这两条记载相隔105年。';
 const whos=dates[0].place==='长安'?[dates,mate.rows]:[mate.rows,dates];
 const figures=dates.map((t,i)=>{
   const sheet=plate(1-t.yr);
   const {svg,printed}=chart.impression(sheet,t.place,false,mate.name);
   const current=t.key===s.k;
   const entries=whos.map(parts=>{
     const v=parts[i],ink=RIVER.bank[sheet.inkAt[v.place]].properties.name;
     if(v.yr!==t.yr||folios[v.id]?.[0]!==t.key||!fourNotes[v.id])throw Error('地点与年款不合');
     return `<button type="button" data-receipt="${v.id}" data-seat="${v.place}" aria-haspopup="dialog" aria-label="查${t.yr}年，${v.place}，${fourNotes[v.id]}的原文">
       <span><strong>${v.place}</strong><small>图色 · ${esc(ink)}</small></span>
       <span>${fourNotes[v.id]}${icon('book')}</span></button>`;
   }).join('');
   return `<figure class="annualNote ${current?'thisPlate':'otherPlate'}">
      <figcaption>${current?'当前':'对读'} · ${t.yr}年</figcaption>${svg}
      <small>${printed}图</small>${entries}</figure>`;
 }).join('');
 return `<section class="sameGround doubleGround">
   <h3>长安与洛阳 · 相隔 ${interval} 年</h3>
   <div class="impressions">${figures}</div>
   <p class="westEast">${esc(notes)}</p>
   <p class="groundCaption">两图同向、同尺度。赤点为${dates[0].place}，浅金点为${mate.name}。图色看分期，事迹看当年原文。地形、水系作现代参照。</p>
   <button type="button" class="returnTwin" data-land="${mate.name}">${icon('map')}带着这两年看${mate.name}</button>
 </section>`;
}
