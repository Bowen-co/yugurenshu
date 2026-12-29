'use strict';
function plateRemark(p,y){
 return JIN.get('K'+civil(y))?.caution||'这张图帮助辨认大致方位。政权名称沿用图源的分期通称，无法精确到年内每次易手。';
}

// Give a contested city a dated caption. The dot has never moved. This
// is the wording of the annal, not a correction to the surrounding path.
const underSeal={
 K311:['洛阳'],K316:['长安'],K347:['成都'],K356:['洛阳'],K362:['洛阳'],K364:['洛阳'],
 K365:['洛阳'],K383:['寿阳'],K410:['广固'],K416:['洛阳'],K418:['长安']
};
const voicePair={
 K417:{长安:['战后 · 沈田子等','王镇恶家在关中'],东晋:['战前 · 王镇恶','咱们家都在江南']},
 K415:{平城:['崔浩、周澹','旧都还得有人守'],邺:['王亮、苏坦','搬来就有好日子']},
 K409:{南燕:['慕容超','割麦先伤自己'],东晋:['刘裕','田里有粮就不怕']},
 K382:{前秦:['苻坚','兵多能截断长江'],东晋:['石越论晋','百姓肯出力']},
 K320:{东晋:['祖逖','派兵假装来抢'],后赵:['黄河边的堡主','子弟押在后赵']},
 K354:{长安:['王猛','为何不过河'],东晋:['桓温','豪杰怎么不来']},
};
function cityInk(s,k){
 const body=JIN.get(k);
 const dates=s.also&&localReadings(s);
 const atLuo=s.open&&s.n==='洛阳'&&k==='K417';
 // A third place can have its own short gloss. When it is the focus
 // there is no room for two unrelated speakers to compete with it.
 const outsideVoice=s.open&&s.n&&voicePair[k]&&!voicePair[k][s.n];
 const pair=dates||atLuo||outsideVoice?{}:{...voicePair[k]};
 // On an unselected 534 map it is the two provincial offices, east
 // and west, that deserve the first two lines. Keep the third city
 // selectable. Give its own date precedence when that name is chosen.
 const main=body.lenses?(k==='K534'&&!s.open?['长安','邺']:
   Object.keys(body.lenses).filter(n=>SITES[n])):underSeal[k]||[];
 let words=atLuo?{洛阳:'刘裕议迁都',长安:'晋军攻克',东晋:'士卒思归'}:{...body.ink};
 if(k==='K417'&&s.n==='东晋')pair.东晋=['王镇恶说起江南','咱们家都在江南'];
 if(k==='K415'&&s.n==='邺')pair.邺=['王亮、苏坦提议','迁都来这里'];
 if(dates){
   words={[s.n]:dates.map(t=>t.yr+'年 '+t.brief).join('，')};
   return {key:k+'/'+s.also,newer:true,jin:true,pair,main:[s.n],dates,words};
 }
 const slip=courtSlip(s);
 if(slip){
   const [year,place]=slip;
   if(!main.includes(place))main.push(place);
   words[place]=(year<civil(s.y)?'回看':'再看')+year+'年';
   return {key:k+'-other'+year,newer:true,jin:true,pair,main,words,otherTown:place,otherYear:year};
 }
 if(k==='K347')words.建康='李势被送来';
 if(k==='K365')words.邺='慕容恪自责';
 if(k==='K410')words.建康='慕容超被押来';
 if(k==='K416')words.长安='洛阳来求援';
 for(const [where,[name,saying]]of Object.entries(pair))words[where]=name+'，'+saying;
 return {key:k,newer:true,jin:true,pair,main,words};
}
function letterPiece(k,n,reading){
 const pair=reading.pair[n];
 if(reading.dates){
   k.className='twoDates';
   k.innerHTML=reading.dates.map(t=>`<b title="核对${t.yr}年的原文" data-map-cut="${t.id}" class="${reading.key.startsWith(t.key+'/')?'now':''}"><i>${t.yr}</i>${esc(t.brief)}</b>`).join('');
 }
 else if(pair){
   k.className='utterance';
   k.innerHTML='<small>'+esc(pair[0])+'</small><b>'+esc(pair[1])+'</b>';
 }
 else if(reading.main.includes(n)){
   k.className='inCity';
   if(reading.otherTown===n){
     k.dataset.gateTurn=reading.otherYear;
     k.classList.add('earlierYear');k.title='转到'+reading.otherYear+'年，'+n;
   }
 }
}

// One local distinction per entry. These statements describe what the
// quoted text says about the named place. The fill comes from sheets.py.
const besideTheMap={
 eastHome:'刘裕从长安启程。前文还有一桩没有办成的事，他曾经提议把都城迁往洛阳。这两句没有用来复原他的行程。',
 baFirst:'进到灞上的是桓温的晋军。王猛后来对桓温说，长安近在眼前，晋军却没有渡过灞水。图中标的是长安，不能把王猛和桓温说话的地方钉在城里。',
 baAgain:'王镇恶已经从平朔门进了长安，九月在灞上迎刘裕。图中标长安，渭桥上岸和灞上迎人没有合到一个点。',
 falseTalk:'书中说出兵抵御夏军时军中有传言。没有交代传言最初从哪里传出。这年稍后夏王进了长安，图底色仍是东晋。',
 harvestFirst:'城下是前燕的颜色，城里还有晋军。孙绰建议先守住洛阳，把粮送到，再商议搬迁。原文没说粮路已经打通。',
 luoyang311:'攻下城的汉军里，有人想把国都迁来，有人嫌这里守不住。城是拿下了，迁都的建议却没有被采纳。',
 luoyang356:'图上是前燕的颜色。这一年条里，进城留兵的是晋将桓温。他把三千多户降民迁往江汉之间，书里没有逐户写明去处。',
 luoyang362:'城下是前燕的颜色。这年攻城的是前燕，守城的却是晋将陈祐。桓温还想迁都到这里，最终没办成。',
 luoyang364:'图上已经涂了前燕的颜色。这年九月，留在洛阳守城的却还是东晋的沈劲和五百名士兵。',
 luoyang365:'这年三月，前燕才攻下洛阳。慕容恪后来那段自责的话，是回到邺城后说的。',
 luoyang416:'这张图仍画作后秦的地盘。按当年记载，晋将檀道济已在洛阳接受投降，还把俘虏放走了。',
 luoyang417:'刘裕想迁到洛阳。王仲德说，军队出门太久，士兵都想回家。洛阳是拟迁的都城，谈话在哪里，书中没写。',
 changan311:'晋怀帝想从洛阳逃到长安，没能走成。史书接下来写他被送到了平阳。',
 changan316:'城下仍是晋的颜色。本年条却写到外城失守、粮尽，晋愍帝出降。图源把长安失陷编在这期的末尾。',
 changan354:'王猛指给桓温看的是近在眼前的长安。两人谈的是晋军为何止步灞水，这段话没有说他们进了长安城。',
 changan416:'告急的是洛阳，接到求救的是长安。洛阳失守时，后秦派出的援军还没有赶到。',
 changan417:'长安北门是王镇恶对士兵提到的地方。战后同僚说他家在关中，关中远大于一座城，不能据此认定他家就在长安。',
 changan418:'图上仍是东晋的颜色。这年条里，先有晋军东撤，随后夏王赫连勃勃进了长安。',
 jiankang317:'消息传到建康，群臣劝司马睿即位。这年原书写的是“晋王”，不能单看图上“东晋”二字就认作称帝。',
 jiankang329:'宫殿遭了火，王导仍想把朝廷留在建康。换都城的提议没能实行。',
 jiankang347:'晋军打进的是成都。成汉国主李势降后，被送到建康，在这里受封。',
 jiankang410:'失守的是广固，建康是南燕国主慕容超被押往的地方。书里没有写行刑的具体地点。',
 jiankang420:'图上已题刘宋，年内才有晋宋交替。刘裕入建康宫时，徐广仍说自己是晋朝的遗老。',
 chengdu304:'李雄称的是成都王。这里的成都见于王号，不能凭这几个字为即位仪式定址。图上沿用成汉的通称。',
 chengdu347:'桓温攻进成都后回了江陵。原书又记有人再进成都，一张图装不下年内的几次进退。',
 jiangling347:'攻下成都后，桓温回军江陵。同一段里，李势被送去的地方却是建康。',
 jiangling356:'桓温从江陵出发去洛阳。后来他把降民迁往江汉之间，不能据此把这些人全安置在江陵。',
 guanggu409:'刘裕料想南燕君臣会退守广固。这时他在推测对手下一步会怎么走，城还没有被攻下。',
 guanggu410:'分期图取广固失守之后的局面，图上不再单绘南燕。广固是破城之处，南燕国主后来被送往建康。',
 yecheng365:'慕容恪从洛阳回来，在邺对部下说起没能救下的人。话里还有更早的一次广固之战。',
 yecheng415:'大臣提议迁都到邺。后来出发找饭吃的人去了书里说的“山东三州”，不能把他们都画到邺城。',
 pingcheng415:'反对迁都的人担心旧都守兵太少。书中说平城将有危险，这里的进攻仍是假设。',
 pingyang311:'晋怀帝被俘后送来。王弥想从平阳迁到洛阳的，却是汉赵的朝廷。',
 shouyang383:'前秦先攻下寿阳，后来晋军又夺了回来。分期图只给这座城留了一层底色。'
};
