'use strict';
// Each dateline belongs to exactly one indexed place in this year's text.
// More than one entry can point into a longer reading. The short passage
// has to occur in one uninterrupted source run, including its punctuation.
const townBook=new Map(),townLinks=new Map();
function windowAt(place,yr,brief,headline,summary,original,meaning,note){
 const key='K'+yr,id=SITES[place]+yr,c=JIN.get(key);
 const clips=EXCERPTS[key].loc;
 if(!c?.touch.split(' ').includes(place)||!c.paths[place]||!isPresent(place,1-yr)||
    !SITES[place]||!besideTheMap[id]||!plate(1-yr).inkAt?.[place]||townLinks.has(id)||folios[id]||!brief||brief.length>8||
    clips.filter(t=>t.text.includes(original)).length!==1)throw Error('地名、年条或短句不合 '+place+' '+yr);
 const entry={id,key,place,yr,brief,headline,summary};
 if(!townBook.has(place))townBook.set(place,[]);
 townLinks.set(id,entry);townBook.get(place).push(entry);
 folios[id]=[key,place+' · '+brief,original,meaning,note];
}

windowAt('洛阳',311,'城破后议迁都','四面有险，也能四面受敌',
 '洛阳被攻破。攻进来的王弥看中这里山河环绕，想劝国主从平阳迁来。同一圈山河，将领刘曜担心的却是四面都可能来敌。两人刚刚拿下的这座城，刘曜放火烧了。',
 '彌說曜曰，洛陽天下之中，山河四塞，城池宫室不假修營，宜白主上自平陽徙都之。曜以天下未定，洛陽四面受敵，不可守，不用彌䇿而焚之。',
 '王弥说，这里居中，四面有山河作屏障，城池宫殿也现成，应该请国主从平阳迁来。刘曜却觉得天下未定，洛阳四面都要挨打，守不住。他没听王弥的，反倒烧了城。',
 '两个人同属攻下洛阳的一方。图上“汉赵”指这一方，别把王弥的建议读成晋朝迁都。');
windowAt('洛阳',356,'桓温把降户南迁','两千人留下，三千多户迁走',
 '东晋大将桓温打败了围城的姚襄，进洛阳修整皇陵。临走，他留下两千人守城，却把投降的三千多户人家迁往长江、汉水之间。',
 '以二千人戍洛陽，衛山陵，徙降民三千餘家於江漢之間，執周成以歸。',
 '留下两千人驻守洛阳，护卫陵墓。投降的百姓有三千多户，被迁到长江、汉水之间。桓温带着被押的周成回去了。',
 '一边按人算，一边按户算。江汉之间是一大片地方，不能把江陵当成这些家庭的安置点。');
windowAt('洛阳',362,'桓温要百姓北迁','洛阳告急，桓温却要迁都洛阳',
 '桓温派来三千水军救洛阳，又请朝廷迁来，让当年逃到江南的人都往北搬。孙绰上书提醒朝廷，几代人过去，江南已经有了一家人的田宅和祖坟。先把洛阳的粮路打通，再谈搬家。迁都最终没办成。',
 '温上疏請遷都洛陽，自永嘉之亂播流江表者一切北徙，以實河南。',
 '桓温上书，请求迁都洛阳。自从永嘉之乱起流落到江南的人，一律迁回北方，充实黄河以南一带。',
 '“请”是提议。原书下文说“事果不行”。这里的河南指当时黄河以南、洛阳一带，不能按今天的省界来画。');
windowAt('洛阳',364,'缺粮留五百人','粮吃完了，援兵也断了',
 '燕军逼近。晋将陈祐带着大队人马往东走，只留沈劲带五百人守城。沈劲原本就是自己请命来的，听到这个安排，他反倒高兴，说总算有机会把命交在这里了。',
 '洛陽糧盡援絶。祐自度不能守，乃以救許昌爲名。九月，留勁以五百人守洛陽，祐帥衆而東。勁喜曰，吾志欲致命，今得之矣。',
 '洛阳没粮，也等不到救兵。陈祐自知守不住，借口救许昌，九月留下沈劲带五百人守洛阳，自己带大队东去。沈劲却高兴地说，我一心想为国效命至死，今天如愿了。',
 '南方清查户口和北方洛阳缺粮分见本年两段记事。书里没说这两件事有什么关系。');
windowAt('洛阳',365,'燕军攻克','守将被杀，胜将却说有愧',
 '燕军攻下洛阳，活捉晋将沈劲。主帅慕容恪见他面不改色，想留他一命。部下却说，这样的人绝不会为我们出力。沈劲被杀。回到邺城，慕容恪还在为这件事自责。',
 '遂攻之，三月克之，執揚武將軍沈勁。勁神氣自若，恪將宥之。',
 '燕军出兵，三月攻下洛阳，俘获扬武将军沈劲。沈劲神情如常，慕容恪打算宽恕他。',
 '“将宥之”是想赦免他。接下去，慕舆虔进言反对，书里写了“遂杀之”。');
windowAt('洛阳',416,'受降后放俘虏','他们放下兵器以后',
 '后秦守将向晋军投降。四千多人落在晋将檀道济手里。有人提议把人全杀了，堆起尸首夸耀战功。檀道济说，出兵本来是要救人，今天就该算数了。他把俘虏全放了。',
 '甲子，道濟進逼洛陽。丙寅，洸出降。道濟獲秦人四千餘人，議者欲盡阬之，以為京觀。道濟曰，伐罪弔民，正在今日。皆釋而遣之。於是夷夏感悦，歸之者甚衆。',
 '晋将檀道济逼近洛阳。两天后，守将出城投降。有人想杀尽四千多名俘虏，堆起尸首显示战功。檀道济说，讨伐有罪的人、安抚受苦的百姓，正该从今天做起。他把人全放了。前来归附的人很多。',
 '书里没有给出这些人获释后的去处，也没有说后来归附的人全是俘虏。');
windowAt('洛阳',417,'兵想回家，先别迁','士兵想回家，迁都先放一放',
 '晋军已经拿下长安，刘裕却在考虑把都城迁回洛阳。王仲德劝他先别提。军队在外面太久，当兵的都盼着回家。刘裕听完，搁下了这件事。',
 '裕議遷都洛陽。諮議參軍王仲徳曰，非常之事，固非常人所及，必致駭動。今暴師日久，士卒思歸，遷都之計未可議也。裕乃止。',
 '刘裕商议迁都洛阳。谋士王仲德说，这样的大事会让人惊动。军队在外太久，士兵都想回家，现在还谈不得迁都。刘裕就停了下来。',
 '洛阳是他们讨论要迁去的地方。这段没有写商议的地点，也没逐一交代士兵的家乡。');

windowAt('长安',311,'晋帝想逃来','差一点，晋帝就要往这里逃',
 '汉军打进洛阳，晋怀帝从宫里出来，打算投奔长安。追兵赶上来抓住了他。长安出现在这次记载里，是他没能到达的地方。',
 '帝出華林園門，欲奔長安，漢兵追執之。',
 '皇帝出了华林园门，想逃往长安，被汉军追上抓住。',
 '“欲”说的是打算。之后，原书写他和六枚印玺被送到了平阳。');
windowAt('长安',316,'断粮后晋帝降','宫里的粥没了，城外却听说粮够一年',
 '长安被围，给晋愍帝熬粥的最后一点东西也没了。他要投降保住百姓。大臣索綝却拦下使者，私下让儿子告诉对方，城里还够吃一年。给我高官厚禄，我就献城。',
 '今城中食猶足支一年，未易克也。若許綝以儀同、萬户郡公者，請以城降。',
 '索綝让儿子去说，城里的粮食还够一年，不好攻。你们要是答应给索綝高位，封他做食邑万户的郡公，他就献城投降。',
 '这是一桩私下的讨价还价。“一年”是开给对手的话，不能照着它估算存粮。');
windowAt('长安',354,'晋军止步灞水','欢迎你的人，为何不来帮你',
 '百姓带着牛和酒迎接桓温，当地的豪杰却没来投奔。王猛提到一条河。长安已经近在眼前，大军却还停在灞水这边，谁看得准您下一步要怎么走？',
 '猛曰，公不逺數千里深入敵境，今長安咫尺而不度灞水，百姓未知公心，所以不至。',
 '王猛说，您走了几千里深入敌境，如今长安这么近，您却不过灞水。百姓摸不清您的心思，所以没有人来。',
 '王猛回答的是桓温关于“三秦豪杰”的疑问。前面明明有百姓拿着牛和酒来迎接。');
windowAt('长安',416,'洛阳向此求援','长安派出援军，还是晚了',
 '后秦守将从洛阳派人向长安告急。三千骑兵、一万步兵奉命去救。还没赶到，就听说守将已经投降。地图上两座城仍在一片底色里，洛阳实际上已经换了守军。',
 '秦征南將軍陳留公洸鎮洛陽，遣使求救于長安。秦主泓遣越騎校尉閻生帥騎三千救之，武衛將軍姚益男將步卒一萬助守洛陽。',
 '镇守洛阳的后秦将领洸向长安求援。后秦国主派阎生带三千骑兵去救，姚益男带一万步兵帮助守城。',
 '书里记下了谁去救，又说洛阳陷落时两军尚未赶到。没写行军路线。');
windowAt('长安',417,'沈田子疑王镇恶','打下长安的人，能放心留他守吗',
 '攻城前，王镇恶对士兵说，咱们家都在江南。打下长安，要挑人留守了。沈田子却劝主帅刘裕，王镇恶家就在关中，信不过。刘裕把两人都留了下来。',
 '裕將還，田子及傅𢎞之屢言於裕曰，鎮惡家在闗中，不可保信。',
 '刘裕快回去的时候，沈田子和傅弘之几次对他说，王镇恶家在关中，不能保证靠得住。',
 '这两个人是在劝刘裕别信任王镇恶。沈田子还曾和王镇恶争功。关中是一片地域，这里没有写王家的地址。');
windowAt('长安',418,'夏王进了城','杀了守将的人，也没能活下来',
 '军中传言王镇恶要据关中造反。沈田子找借口把他请来，派人杀了他，自己随后也被处死。后来，长安百姓赶走接任的晋将，夏王进了城。书里写了谁动手，却没写最初是谁造了谣。',
 '長安百姓逐朱齡石，齡石焚其宫殿，犇潼關。勃勃入長安，大饗將士。',
 '长安百姓赶走了晋将朱龄石。朱龄石烧掉宫殿，逃往潼关。夏王赫连勃勃进了长安，设宴犒劳将士。',
 '军中流言、王镇恶遇害、夏王入城都是本年条里的记事。不能把流言当成谋反的证据，也不能据此给城破找一个唯一的原因。');

windowAt('建康',317,'司马睿称晋王','大臣们请他登位，他叫人备车',
 '从北方传来消息，说晋愍帝命司马睿总管政事。大臣们再三劝进，司马睿却叫人备车，准备回自己的封国。最后大家找出个旧例，他先称晋王，另设百官。',
 '羕等乃請依魏、晉故事稱晉王，許之。辛夘，即晉王位，大赦，改元，始備百官，立宗廟，建社稷。',
 '司马羕等人改请他照魏、晋的旧例称晋王，他答应了。即位后大赦，改年号，设置百官，建立宗庙和祭祀社稷的场所。',
 '这里的“故事”指过去有过的做法。这一年，原书写的是晋王。');
windowAt('建康',329,'宫毁后不迁都','连宫殿都烧没了，为什么还留',
 '战火过后，朝廷只好拿园子当宫殿。有人想去豫章，有人想去会稽。王导说，田地没人好好种，再富的地方也会荒。眼下搬走，反倒告诉北边的敌人我们撑不住了。朝廷留了下来。',
 '若農事不修，則樂土為墟矣。且北㓂游魂，伺我之隙。',
 '王导说，农事要是荒废了，哪怕是乐土也会变成废墟。北边的敌人还在找我们的破绽。',
 '他担心迁都会暴露虚弱。下一段记官员招集流散的百姓，京城渐渐安定。');
windowAt('建康',347,'李势来此受封','亡国之君到了建康，封了侯',
 '桓温打进成都，成汉国主李势投降。李势带着棺材去见桓温，桓温却叫人烧掉它。他把李势送往建康。李势抵达后，得了一个爵位。',
 '李勢至建康，封歸義侯。',
 '李势来到建康，被封为归义侯。',
 '原书另记李势在成都出城交战，后来逃到葭萌。建康是他投降后被送到的地方。');
windowAt('建康',410,'押送慕容超','南燕国主被押往建康',
 '晋军攻下广固，活捉南燕国主慕容超。刘裕责问他为什么不肯投降，他一句也没答，只把母亲托付给一位晋将。慕容超被送往建康，遭到处斩。',
 '送超詣建康，斬之。',
 '把慕容超押往建康，杀了他。',
 '读这一句，要把前文的广固和这里的建康分开。它没有交代行刑的具体地点。');
windowAt('建康',420,'刘裕入宫','新皇帝进宫，晋朝老臣又哭了',
 '晋恭帝让位，老臣徐广哭。几天后，刘裕登基进入建康宫，徐广又哭。谢晦问他是不是过了。徐广说，你是帮宋朝开国的功臣，我是晋朝留下的老人。你我的悲欢怎么会一样？',
 '君為宋朝佐命，身是晉室遺老，悲歡之事固不可同。',
 '徐广说，您辅佐宋朝开国，我是晋朝留下的老臣。我们各自的伤心和欢喜，原本就不会一样。',
 '这里是刘裕建立的宋，图中写作刘宋。徐广说这句话时，前文刚记车驾进了建康宫。');

windowAt('成都',304,'李雄称成都王','“成都”二字写进了王号',
 '李雄想请当地声望很高的范长生做君主，自己做臣下。范长生没有答应。将领们一再拥戴李雄，李雄自己做了成都王，还给父亲追上王号。',
 '冬十月，雄即成都王位，大赦，改元建興，除晉灋，約灋七章。',
 '冬十月，李雄即成都王位，大赦，改年号为建兴，废除晋朝法律，约法七章。',
 '本年“成都”见于王号。具体在哪儿举行仪式，这一句没有交代。图上“成汉”是分期通称。');
windowAt('成都',347,'晋军入城','撤退关头，鼓手敲起进攻的鼓',
 '桓温打到成都城外，箭已经射到马头边，前锋失利，士兵都想退。鼓手偏偏敲错了。进攻的鼓点一响，袁乔拔剑督战，晋军反败为胜。但再过一阵，成都又有人进兵占据。',
 '衆懼欲退，而鼓吏誤鳴進鼓。袁喬㧞劒督士卒力戰，遂大破之。',
 '众人害怕想后退，鼓手却错敲了进军鼓。袁乔拔剑督促士兵奋战，结果大败对手。',
 '一阵鼓响之后，还要有人带着部队拼命。书中后来还记了邓定、隗文等人再入成都。');
windowAt('江陵',347,'桓温撤回','打赢以后，桓温回到这里',
 '桓温打进成都，成汉国主李势降晋。桓温在成都停了三十天，带兵撤回江陵。李势则被送到建康。书里紧接着又记了一支人马进入成都。',
 '温留成都三十日，振旅還江陵。',
 '桓温在成都停留三十天，整顿军队回到江陵。',
 '这里写桓温回军的去处。不要把李势被押往的建康当作桓温同时抵达的地方。');
windowAt('江陵',356,'桓温出兵','围城的是姚襄，从江陵来的是桓温',
 '姚襄攻打洛阳一个多月，城还没拿下。桓温从江陵带兵北上。两军在伊水附近交手，姚襄大败。桓温后来留下两千人，守住了洛阳的皇陵。',
 '桓温自江陵北伐，遣督䕶髙武據魯陽，輔國將軍戴施屯河上，自帥大兵繼進。',
 '桓温从江陵北伐，派高武占据鲁阳，让戴施驻军河边，自己带大军跟进。',
 '江陵是记载中的出发地。地图没有按今天的道路推画行军路线。');
windowAt('广固',409,'刘裕料敌退守','还没看见敌人，刘裕先想到这座城',
 '进攻南燕前，刘裕猜对手舍不得割掉田里的庄稼，不会烧光粮食来拖垮晋军。要退，就会守广固。等他翻过山口，果然没遭到拦截，田里的粮食也还在。',
 '謂我孤軍逺入，不能持久，不過進據臨朐，退守廣固，必不能守險清野。',
 '刘裕猜，对方觉得我们孤军深入，撑不了太久。他们最多进占临朐，退守广固，一定舍不得守住险关、清空田野。',
 '这是他判断对手会怎么做。不能读成这一段已经写到广固陷落。');
windowAt('广固',410,'城破后杀三千人','替南燕守城，就不算晋朝百姓了吗',
 '城破后，刘裕想大开杀戒。韩范劝他，当年晋朝南迁，留在北方的人没有援兵，只能依附强者。如今晋军说自己是来救人的，怎么能把他们杀光？刘裕向他致歉，却仍杀了三千人。',
 '彼皆衣冠舊族，先帝遺民。今王師弔伐而盡阬之，使安所歸乎？',
 '韩范说，这些都是旧时的士族，先帝留下的百姓。如果朝廷出兵救民讨罪，却把人全都坑杀，叫他们投奔哪里？',
 '这是韩范为城中人求情的说法。下文具体记“斬王公以下三千人”，并没说被杀的都是武装守军。');
windowAt('邺',365,'慕容恪回城','回到邺城，慕容恪说起两个没救下的人',
 '燕军打下洛阳，主帅慕容恪没能保住守将沈劲的性命。回到邺城，他又提起早先打下广固时，自己也没能救下一个人。两件事都违背本心，可当主帅的，哪能不觉得惭愧？',
 '太宰恪還鄴，謂僚屬曰，吾前平廣固，不能濟辟閭蔚。今定洛陽，使沈勁爲戮，雖皆非本情，然身爲元帥，實有愧于四海。',
 '慕容恪回到邺，对部下说，我从前攻下广固没能救下辟闾蔚，今天平定洛阳又让沈劲被杀。两次都违背我的心意，可我身为主帅，实在有愧。',
 '“前平广固”是对早先一件事的回忆。这里没给它补上具体年份。');
windowAt('邺',415,'提议在此建都','来邺城，日子就会好吗',
 '北魏连年闹饥荒。王亮、苏坦翻出预言，说在邺城建都就能过好日子。崔浩、周澹说，换个地方，或许能救今年的饥荒。可要是原来的都城守不住呢？最后，北魏只挑出最穷的人家外出找粮。',
 '太史令王亮、蘇坦言於魏主嗣曰，案䜟書，魏當都鄴，可得豐樂。',
 '王亮、苏坦对北魏国主说，照预言书上的话，魏应该在邺建都，就能得到富足安乐。',
 '邺是提议中的新都。获准外出找粮的人去的是书中所说“山东三州”，不能把他们落在这个点上。');
windowAt('平城',415,'担忧旧都失守','都城搬走了，谁来守这里',
 '北魏遇到饥荒。听说有人想迁都邺城，崔浩和周澹问，家家往南搬，旧都还能留下多少兵？眼下最紧急的是吃饭。北魏国主最后只让最穷的人家出去找粮，没把都城搬过去。',
 '又舊都守兵既少，屈丐、柔然將有窺窬之心，舉國而來，雲中、平城必危。',
 '崔浩、周澹担心，旧都留的兵少了，屈丐和柔然就会有机可乘。一旦大举进攻，云中和平城一定危险。',
 '这是反对迁都的人在估计风险。没有证据把这句话画成敌军已经攻来的路线。');
windowAt('平阳',311,'提议迁出','晋帝被送来，有人却想迁走都城',
 '汉军打进洛阳，把晋怀帝和六枚印玺送往平阳。将领王弥却看中洛阳，想请国主把都城从平阳迁去。刘曜不同意，他担心天下还乱，洛阳四面都要受敌。',
 '遷帝及六璽於平陽。',
 '把晋帝和六枚印玺送到了平阳。',
 '晋帝是被俘后送来的。王弥提议迁走的是汉赵的都城。');
windowAt('寿阳',383,'秦取晋复取','两次易手，中间隔着一次后退',
 '前秦攻下寿阳。苻坚登城望去，连山上的草木都当成了晋军。到了淝水边，他想让出一点地方，趁晋军渡到一半时进攻。哪知军队一退就刹不住了，晋军趁势追击，重新拿下寿阳。',
 '獲秦王堅所乗雲母車，復取夀陽。',
 '晋军缴获了苻坚乘坐的云母车，又夺回了寿阳。',
 '“复取”前面还有一次“克之”。两次都在本年条里，一幅分期图容不下这样的先后。');
for(const list of townBook.values())list.sort((a,b)=>a.yr-b.yr);

const shortLines={
 ownSouth:['K417','王镇恶对士兵说','鎮惡諭士卒曰，吾屬並家在江南，此為長安北門，去家萬里。舟楫衣糧皆已隨流，今進戰而勝，則功名俱顯，不勝則骸骨不返，無他岐矣。',
 '王镇恶说，咱们家都在江南。这里是长安北门，离家万里。船、衣服和粮食都被水冲走了。打赢了，一起立功扬名。打不赢，连尸骨也回不去。没有别的路了。',
 '他在北方作战，说的是远在南方的家。“吾属”把自己和手下将士算在一起。图上把这句话放在东晋一侧，指向他说的江南。'],
 oldMen:['K417','关中父老留刘裕','長安十陵，是公家墳墓。咸陽宫殿，是公家室宅。捨此欲何之乎？',
 '关中父老劝刘裕，长安的帝陵就是您家的祖坟，咸阳的宫殿就是您家的住处。丢下这里，还想去哪里？',
 '书里写他们听说刘裕要走，登门哭着挽留。这是劝他留下的话，不能据此替刘裕认定祖坟和住址。'],
 farWest:['K417','想往西走的流民','先是隴上流戸寓闗中者，望因兵威得復本土。及置東秦州，知裕無復西略之意，皆嘆息失望。',
 '从陇上逃来、暂住关中的人原本指望，靠晋军的威力能回到家乡。后来设了东秦州，他们看出刘裕不打算再往西进兵了，都很失望。',
 '这里讲的是暂住关中的一批流民。不能把他们和来挽留刘裕的“三秦父老”合成一群人，也没有他们逐户返乡的记录。'],
 leftTwo:['K417','刘裕临行前的私话','裕私謂田子曰，鍾㑹不得遂其亂者，以有衛瓘故也。語曰，猛獸不如羣狐。卿等十餘人，何懼王鎮惡？',
 '刘裕私下对沈田子说，钟会没能把乱子闹成，是因为有卫瓘在。俗话说，一头猛兽敌不过一群狐狸。你们十多个人，为什么怕王镇恶？',
 '刘裕借旧事安抚沈田子。下文司马光批评他任人却又疑人，这是史家的评论。'],
 historian:['K417','司马光怎样评刘裕','臣光曰，古人有言，疑則勿任，任則勿疑。裕既委鎮惡以闗中，而復與田子有後言，是鬬之使為亂也。',
 '司马光说，古人有句话，怀疑一个人就别用他，用了他就别怀疑。刘裕既把关中托付给王镇恶，又背地里对沈田子说这些话，简直是挑动两人争斗生乱。',
 '“臣光曰”标出评论者的身份。这里读到的是司马光后来的评断，不能当作当场听到的又一句话。'],
 falseTalk:['K418','军中传的是什么','軍中訛言鎮惡欲盡殺南人，以數十人送義眞南還，因據闗中反。',
 '军中传起谣言，说王镇恶想把南方来的人全杀了，派几十人护送刘义真南归，自己趁机占住关中反叛。',
 '“讹言”两个字不能跳过。这段没有交代传言是谁编出来的。'],
 armyOrder:['K418','所谓奉命行事','使其宗人沈敬仁斬之幕下，矯稱受太尉令誅之。',
 '沈田子让同族的沈敬仁在帐下杀了王镇恶，假称奉太尉刘裕之命。',
 '“矫称”是假传命令。后面还写了刘裕得知死讯后上表为王镇恶抱屈。'],
 graves:['K362','孙绰说的几代人','士民播流江表，已經數世。存者老子長孫，亡者丘隴成行。',
 '孙绰说，士人百姓流落到江南，已经好几代了。活着的人，儿子老了，孙子长大了。去世的人，坟墓在这里排成了行。',
 '这是孙绰上书劝朝廷慎重时的陈述。这里说“一家”，是用一家人的处境读这段话，没有给哪一户人家补姓名或地址。'],
 harvestFirst:['K362','孙绰想先做好哪些事','先鎮洛陽，掃平梁、許，清壹河南。運漕之路旣通，開墾之積已豐，豺狼遠竄，中夏小康，然後可徐議遷徙耳。',
 '先守住洛阳，平定梁、许等地，让黄河以南安定下来。水路能送粮，田里有积蓄，敌人远去，中原稍稍安定，再慢慢商量迁徙。',
 '孙绰把守城放在前面，搬迁放在后面。这是他的打算，书里没有列出一个已经办完的时间表。'],
 postponed:['K362','这次到底搬了没有','事果不行。',
 '迁都的事果然没有办成。',
 '上文中王述猜，桓温只是想给朝廷施压，根本办不起来。这里记下的是事情的结果。王述的揣测仍是他的一家之言。'],
 landRoll:['K364','南方清查户口','大閱户口，令所在土斷，嚴其法制，謂之庚戌制。',
 '朝廷大查户口，命各地按人实际居住的地方重新核定户籍，严格执行，称为庚戌制。',
 '命令没有说具体在哪座城办理。早在341年条里，书中就写到过“土断”。“庚戌制”只指这一次。','Jdef','Jold','Jwhite'],
 poorFirst:['K415','北魏最后让谁走','乃簡國人尤貧者，詣山東三州就食。',
 '于是挑出本国人中尤其贫困的，让他们到山东三州去找吃的。',
 '“山东”沿用古书用语。下文还说第二年大丰收。仅凭这两句，判断不了收成好是哪项政策带来的。']
};
Object.assign(folios,shortLines);

// A dateline exists only in an ordinary, dated reading. Coupled passages,
// strand browsing and rolled pages have their own return paths.
const townOf=s=>s?.open&&!s.pin&&!s.match&&!s.span&&!s.strand&&!s.roll&&s.y<1-280&&
 (s.n||byKey(s.k)?.names[0])||'';
const stopHere=(s,n=townOf(s))=>townBook.get(n)?.find(r=>r.key===s.k&&r.yr===civil(s.y));
function bothDates(s){
 const here=stopHere(s),old=townLinks.get(s.also);
 return here&&old&&old.place===here.place&&old!==here?[here,old].sort((a,b)=>a.yr-b.yr):null;
}
function townURL(s){
 const pair=s.also&&bothDates(s);
 return pair?'/with'+townLinks.get(s.also).yr:'';
}
function townAddress(s,part){
 const id=SITES[s.n]+part.slice(4),v={...s,also:id,from:''};
 return /^with[1-4][0-9]{2}$/.test(part)&&bothDates(v)?v:s;
}
function missingCity(s,n){
 return !s.strand&&!s.pin&&!s.match&&!s.roll&&s.y<1-280&&isPresent(n,s.y)&&
   townBook.has(n)&&!lens(n,s.y);
}
function leaveTown(s){
 const n=townOf(s),list=s.tide||s.y<1-589?null:townBook.get(n);
 const bar=$('localYears'),here=stopHere(s);
 bar.hidden=!list||list.length<2||!!s.k&&!here;
 paperNote.classList.toggle('homeTown',!!list);
 paperNote.classList.toggle('hasRail',!bar.hidden);
 if(list&&$('otherDates'))$('otherDates').textContent='历代'+tideCount(n)+'则';
 if(bar.hidden){
   bar.replaceChildren();delete bar.dataset.place;
   return;
 }
 // Reuse the actual buttons when turning the year. Keeping them under
 // the pointer also keeps a keyboard reader's focus in the same row.
 if(bar.dataset.place!==n){
   bar.dataset.place=n;
   bar.setAttribute('aria-label',n+'，点年份或左右滑动，和当前年份对读');
   const hint=document.createElement('span');
   hint.textContent='换年';
   hint.title='点或拖到另一年，再点当前年收起对读';
   bar.replaceChildren(hint);
   for(const r of list){
     const b=document.createElement('button');
     b.type='button';b.dataset.stop=r.id;b.textContent=r.yr;
     b.title=r.yr+'年 · '+r.brief;
     b.setAttribute('aria-label',n+'，公元'+r.yr+'年，'+r.brief);
     bar.append(b);
   }
 }
 for(const b of bar.querySelectorAll('button')){
   const selected=b.dataset.stop===here?.id,last=b.dataset.stop===s.also;
   b.setAttribute('aria-pressed',String(selected));
   b.classList.toggle('lastStop',last);
   const r=townLinks.get(b.dataset.stop);
   b.title=selected&&s.also?'收起两年对读':r.yr+'年 · '+r.brief;
 }
}
function townTurn(s,to){
 if(!to||to.place!==townOf(s)||!isPresent(to.place,1-to.yr))return;
 const row=stopHere(s);
 if(to===row)return;
 const state=at(s,1-to.yr,to.place,to.key);
 state.also=row?.id||'';state.from='';
 // Preserve the camera of the open map across cuts, as well as
 // the free map's position, which belongs to the close command.
 if(s.autoSeat?.name===to.place)state.autoSeat={...s.autoSeat,year:state.y};
 return state;
}
function moveDate(b,useKeyboard){
 if(scale.busy()||reader.open())return;
 const s=current(),to=townLinks.get(b.dataset.stop),state=townTurn(s,to);
 if(state)showNext(state);
 else if(bothDates(s)&&to===stopHere(s))showNext({...s,also:'',readTop:0});
 if(useKeyboard)$('localYears').querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
}

// The short scale only visits attested readings, in their order. It
// measures no durations. A stroke is a single move in the return stack.
function bindTownTurns(){
 const bar=$('localYears');
 let drag=null,blockClick=false;
 function closest(d,x){
   return d.stops.reduce((a,b)=>Math.abs(a.x-x)<=Math.abs(b.x-x)?a:b).r;
 }
 function sample(d,x){
   // The input stream is already batched. WebKit can suspend frame
   // callbacks during a drag. Render only on a change of the nearest
   // stop, including when the user crosses several in one sample.
   const to=closest(d,x);
   if(to===d.lastTown)return;
   d.lastTown=to;
   const state=townTurn(d.start,to);
   showNext(state||{...d.start},{track:false,fast:true});
 }
 function finish(cancel=false,e=null){
   if(!drag||e&&drag.id!==e.pointerId)return;
   const d=drag;drag=null;
   if(!d.active)return;
   if(bar.hasPointerCapture(d.id))bar.releasePointerCapture(d.id);
   bar.classList.remove('moving');
   blockClick=true;
   const next=cancel?null:townTurn(d.start,e?closest(d,e.clientX):d.lastTown);
   // Reconstruct the final state from the start, never the last preview.
   // Dropping back on the origin even restores its previous companion.
   view=d.start;
   showNext(next||{...d.start},{track:!!next});
   if(!next)inner.scrollTop=d.start.readTop;
 }
 const abort=()=>finish(true);
 const settle=()=>{if(drag)finish(!drag.active||drag.touch)};
 window.addEventListener('pointerdown',e=>{
   if(drag)settle();
   blockClick=false;
   if(!bar.contains(e.target)||bar.hidden||e.button!==0||!e.isPrimary||
      reader.open()||scale.busy()||!townOf(view))return;
   const stops=Array.from(bar.querySelectorAll('button'),b=>{
     const a=b.getBoundingClientRect();
     return {r:townLinks.get(b.dataset.stop),x:a.left+a.width/2};
   });
   drag={id:e.pointerId,pressed:e.buttons&1,x:e.clientX,y:e.clientY,touch:e.pointerType==='touch',stops,base:view};
 },true);
 window.addEventListener('pointermove',e=>{
   const d=drag;
   if(!d||e.pointerId!==d.id)return;
   if(releasedOutside(d,e,bar)){settle();return}
   if(!d.active){
     const dx=Math.abs(e.clientX-d.x),dy=Math.abs(e.clientY-d.y);
     if(Math.max(dx,dy)<(e.pointerType==='touch'?7:5))return;
     if(dx<=dy||view!==d.base||bar.hidden||reader.open()){drag=null;return}
     try{bar.setPointerCapture(e.pointerId)}
     catch(err){if(err.name!=='NotFoundError'&&err.name!=='InvalidStateError')throw err}
     d.start={...view,readTop:inner.scrollTop};
     d.lastTown=stopHere(view);d.active=true;
     clearTimeout(addressTimer);chart.stop();clearNotice();scale.hide();
     bar.classList.add('moving');
   }
   sample(d,e.clientX);
 },{capture:true,passive:true});
 window.addEventListener('pointerup',e=>finish(false,e),true);
 window.addEventListener('pointercancel',e=>{if(drag?.id===e.pointerId)settle()},true);
 bar.addEventListener('lostpointercapture',e=>{if(e.target===bar&&drag?.id===e.pointerId&&releasedOutside(drag,e,bar))settle()});
 bar.addEventListener('click',e=>{
   if(blockClick&&e.detail){blockClick=false;e.preventDefault();e.stopPropagation()}
 },true);
 window.addEventListener('keydown',e=>{
   if(!drag)return;
   if(drag.active){
     if(e.key==='Escape')abort();
     else if(e.key==='Tab'){abort();return}
     e.preventDefault();e.stopImmediatePropagation();
   }else drag=null;
 },true);
 // Element blur bubbles through the capture phase during a normal tap.
 window.addEventListener('blur',settle);
 window.addEventListener('resize',settle,true);
 window.addEventListener('hashchange',()=>{
   if(!drag)return;
   loadingAddress=true;
   try{abort()}finally{loadingAddress=false}
 },true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)settle()});
}
function townStep(b,d){
 const keys=[...$('localYears').querySelectorAll('button')],t=keys[keys.indexOf(b)+d];
 if(t)moveDate(t,true);
}
const townSpeakers={
 luoyang311:'刘曜的顾虑',luoyang356:'桓温迁户',luoyang362:'桓温提议',luoyang364:'城中记事',
 luoyang365:'燕军攻城',luoyang416:'檀道济放人',luoyang417:'王仲德进言',
 eastHome:'刘裕东归',baFirst:'桓温进军',baAgain:'王镇恶迎接',falseTalk:'军中传言',harvestFirst:'孙绰进言',
 changan311:'晋帝的打算',changan316:'索綝开价',changan354:'王猛答桓温',changan416:'洛阳告急',changan417:'沈田子等说',changan418:'夏王进城',
 jiankang317:'司马睿即位',jiankang329:'王导劝留',jiankang347:'李势的结局',jiankang410:'慕容超的结局',jiankang420:'徐广自述',
 chengdu304:'李雄称王',chengdu347:'鼓手失误',jiangling347:'桓温撤军',jiangling356:'桓温出发',
 guanggu409:'刘裕的预料',guanggu410:'韩范劝刘裕',yecheng365:'慕容恪自责',yecheng415:'王亮等进言'
};
function alongside(s){
 const pair=localReadings(s);
 if(!pair)return '';
 const [a,b]=pair,mate=pairedTown(s);
 const jump=mate?`<button type="button" class="carryYears" data-other-place="${mate.name}" aria-label="带着${a.yr}年和${b.yr}年换到${mate.name}">换到${mate.name}</button>`:'';
 return `<figure class="inkDates" aria-label="${a.place}，两年各有一条原文"><figcaption><button data-city-maps type="button" aria-haspopup="dialog">相隔 ${b.yr-a.yr} 年 <i>${icon('map')}${mate?'两城地图':'对照地图'}</i></button>${jump}</figcaption>${pair.map(r=>`<button type="button" data-receipt="${r.id}" aria-haspopup="dialog" aria-label="查${r.yr}年原文，${r.brief}" class="${s.k===r.key?'now':''}"><time>${r.yr}年</time><small>${townSpeakers[r.id]}</small><span lang="zh-Hant">${engraved[r.id]}</span>${icon('book')}</button>`).join('')}</figure>`;
}
function inOtherYears(s){
 const list=townBook.get(s.n),yr=civil(s.y);
 const near=[list.filter(t=>t.yr<yr).at(-1),list.find(t=>t.yr>yr)].filter(Boolean);
 return `<div class="sideStory nextWindows"><h1>${s.n}在图上，这一年没选到它的记事</h1>
 <p>图上的底色沿用${plateName(plate(s.y))}的分期图。这批选文的空白，只能说明这里暂时没有收录。</p>
 ${near.map(t=>`<button type="button" data-stop="${t.id}"><time>${t.yr}年</time><span>${esc(t.headline)}</span></button>`).join('')}</div>`;
}

// These second entrances refer to *other* lines of the same year.
// Keep the place of reference distinct from the place of speaking.
const secondEntrance={
 'K417东晋':['话里的江南','船被冲走了，家却在万里之外',
  '王镇恶带着士兵在长安城外上岸，回头一看，船和粮食都叫水冲走了。他说，咱们家都在江南，打不赢，连尸骨都回不去。说完，自己带头冲了上去。',
  'ownSouth','听王镇恶怎么说','话里指的是江南。说这话时，王镇恶已经到了北方的长安城外。'],
 'K362东晋':['北迁的百姓','坟墓在江南，哪一头算故乡',
  '桓温想让避难南下的人都迁回北方。孙绰上书说，隔了好几代，有些人的儿子都老了，家里去世的人也葬在江南。搬家要丢下祖坟和生计，田宅卖不掉，上路的车船从哪儿来？',
  'graves','读孙绰写的这一家人','孙绰也主张守住洛阳。分歧在先后。他要等守军有了粮食，再让百姓动身。'],
 'K364东晋':['户籍重定','住进江南，户口还留在北方？',
  '避乱南下的百姓，户籍有时还跟着北方的老家。三月，东晋朝廷下令，住在哪儿就归哪儿管。古书把这办法叫“土断”。',
  'landRoll','查户口的命令','同年九月，洛阳守军缺粮。两件事各有记载，原书没说一件事引起了另一件。'],
 'K415北魏':['外出找粮','都城没搬，最穷的人却动身了',
  '粮仓空了。大臣说等到来年春天有了乳酪、蔬果，也许能熬到秋收。国主追问，眼下拿什么撑到秋天？万一明年还闹饥荒呢？最后君臣商定，先让最穷的人外出找粮。',
  'poorFirst','查最后谁走了','有人提议迁都邺城。最终让穷户去的是书中说的“山东三州”，原文没说这些人都去了邺。']
};
const cityHeadings={luoyang417:'迁都暂缓',luoyang364:'洛阳断粮',changan311:'想去未到',changan416:'洛阳求援',chengdu304:'王号里的地名',jiankang347:'降主受封',jiankang410:'押送慕容超',jiangling347:'桓温回师',pingyang311:'俘虏所至',yecheng365:'战后自责'};
const factOf=(s,l)=>s.k===l?.key&&!s.pin&&!s.strand&&!s.match&&!s.roll&&JIN.has(s.k)?secondEntrance[s.k+townOf(s)]:null;
function localHeading(s,l){
 return (s.k===l?.key&&neighbouring(s)?.label)||factOf(s,l)?.[0]||cityHeadings[stopHere(s)?.id];
}
const besideIt={
 changan417:['东晋','换到江南','王镇恶领兵时怎么说'],
 luoyang417:['长安','再看长安','刘裕临走前托付了谁'],
 changan416:['洛阳','再看洛阳','等不到援军的人'],
 luoyang416:['长安','再看长安','后秦派出多少援军'],
 luoyang362:['东晋','再看江南','孙绰替什么人担忧'],
 luoyang364:['东晋','同年在南方','朝廷清查户口'],
 luoyang365:['邺','再看邺城','慕容恪和部下谈起此事'],
 yecheng365:['洛阳','再看洛阳','谁反对赦免沈劲'],
 pingcheng415:['邺','再看邺城','他们为何想迁来'],
 yecheng415:['平城','再看平城','谁来守住旧都'],
 pingyang311:['洛阳','再看洛阳','同一座城，两种打算'],
 guanggu410:['建康','再看建康','城破后，国主的下落'],
 chengdu347:['建康','再看建康','李势投降以后'],
 jiankang347:['江陵','再看江陵','得胜的桓温去了哪儿'],
 jiangling347:['成都','再看成都','鼓手敲错的一刻'],
 jiankang410:['广固','再看广固','韩范怎样替人求情'],
 jiangling356:['洛阳','再看洛阳','桓温留下了谁'],
 luoyang356:['江陵','再看江陵','桓温从哪里出兵'],
 K417东晋:['长安','再看长安','同僚为何说他不可信'],
 K362东晋:['洛阳','再看洛阳','桓温要让谁动身'],
 K364东晋:['洛阳','同年在北方','守军的粮食吃完了'],
 K415北魏:['平城','再看平城','迁都要冒的风险']
};
function seeThere(s,id){
 const there=besideIt[id];
 if(!there||pairedTown(s)?.name===there[0])return '';
 const [n,head,summary]=there;
 if(!isPresent(n,s.y)||!byKey(s.k)?.names.includes(n))throw Error('异地未收 '+id);
 return `<button class="across" type="button" data-other-place="${n}"><small>${head}</small><b>${summary}</b>${icon('map')}</button>`;
}
function townText(s,l){
 const passage=stopHere(s),second=factOf(s,l);
 if(!passage&&!second)return '';
 const id=passage?.id||s.k+townOf(s),pair=bothDates(s);
 const compare=pair&&neighbouring(s);
 const title=compare?.title||passage?.headline||second[1],intro=compare?.intro||passage?.summary||second[2];
 const contact=pair?'':originalWords(passage?.id||second[3]);
 const rest=second?.[5]?`<p class="whereWord">${second[5]}</p>`:'';
 return `<div class="sideStory hereAndThen" data-story="${s.k}" data-window="${id}">${pair?alongside(s):''}<h1>${esc(title)}</h1>
 <p>${esc(intro)}</p>${pair?contact:nearbyStep(id,contact)}${datedTerms(s)}${rest}${compare?nearbyWitness(compare):''}${seeThere(s,id)}</div>`;
}
function cityFoot(s,l){
 const reading=stopHere(s),other=factOf(s,l);
 if(other)return other[3];
 return reading?.id||l.key;
}
function leadProof(id){
 const s=current(),l=byKey(id);
 if(!l||s.k!==l.key||!JIN.has(id))return '';
 const point=cityFoot(s,l);
 if(!point||point===id)return '';
 const [key,title,quote,sense]=folios[point],r=l.source.river;
 const run=r.loc.find(t=>t.text.includes(quote));
 if(!run)throw Error('年条或地名摘句不合 '+point);
 return `<section class="piece firstCut"><h4>${title}</h4>
 <blockquote lang="zh-Hant"${!/[。！？]$/.test(quote)?' class="excerptTail"':''}>${esc(quote)}</blockquote>
 <p>${esc(sense)}</p><small>${rangeSource(r,excerptRows(run,quote))}</small></section>`;
}

// Only when that place was deliberately chosen: give its thread the
// opening of the expanded view. The other reading remains below.
const readingBefore={
 luoyang417:{
  title:'长安打下来了，洛阳还迁不迁',
  parts:[
    '晋军刚打进长安，大将刘裕提起另一座城。他想把东晋的都城迁回洛阳。',
    '王仲德没有先谈洛阳能不能守住。他劝刘裕想想手下的人。兵已经在外面待了这么久，个个盼着回家。这时候，再抛出迁都这样的大事，谁听了不吃惊？',
    '刘裕把迁都的打算搁下了。可他自己还想留在长安，往西北用兵。许多手下人却早就不愿久留。等到留守后方的刘穆之去世，刘裕觉得后方没人可以托付，才下决心东归。',
    '同一句“想回家”，换一批人听，意思就变了。陇上有些人为了避乱，暂住关中。他们本来盼着刘裕再往西打，自己就可以跟着回故乡。现在晋军要往东走，他们回家的希望也跟着落了空。',
    '还有一些关中老人。他们听说刘裕要走，哭着来挽留。他们指着长安的帝陵、咸阳的宫殿，偏要把这里说成刘裕的家。'
  ],links:{1:['luoyang417','王仲德怎么劝'],3:['farWest','谁还盼着向西走'],4:['oldMen','父老怎样留人']},
  after:'刘裕本人要走，长安交给谁守'
 },
 luoyang364:{
  title:'五百个人，守一座断粮的城',
  parts:[
    '前燕的军队逼近洛阳，晋将陈祐手下的人不超过两千。沈劲自己请求来帮他，招到一千多名壮士，赶赴洛阳。',
    '起初，沈劲几次用少数兵力打退对手。偏偏城里的粮食耗尽了，援军也指望不上。陈祐估量守不住，借口要去救许昌，把队伍带走了大半。',
    '九月，大队往东，五百人留下。带他们守在洛阳的沈劲听完安排，却说这正是自己的心愿。他来之前就想把命交出去。',
    '地图上，洛阳在前燕的底色里。把分期图和这段守城的记载放在一起读，就知道这一年不能只凭颜色判断谁在城里。'
  ],links:{2:['luoyang364','沈劲听后怎么说']},
  after:'这一年另有一条户籍命令'
 }
};
function unfoldedTown(s,l){
 const win=s.k===l.key&&stopHere(s);
 const local=win&&readingBefore[win.id],t=tales[l.key];
 const prologue=win?readTogether(s):'';
 if(!local)return prologue+plainLeaf(l);
 const above=`<h3>${inkTitle(local.title)}</h3>`+local.parts.map((p,i)=>
   '<p>'+esc(p)+'</p>'+(local.links[i]?'<div class="inkLine">'+onPaper(...local.links[i])+'</div>':'')).join('');
 return prologue+`<section class="atLeisure" data-explain="${l.key}">${above}<h3 class="nextPage">${local.after}</h3>${win.id==='luoyang364'?pWords({body:t.body.filter((_,i)=>i!==3)})+nextLeaf('K364'):t.body.slice(0,7).map((p,i)=>'<p>'+esc(p)+'</p>'+inTheMargin(t,i)).join('')+howTheySpoke()+nextLeaf('K417')}${extraBooks(l.key)}</section>`+
   notesBelow('选段与白话');
}

Object.assign(folios,{
 eastHome:['K417','刘裕什么时候离开长安',
 '十二月庚子，裕發長安',
 '十二月庚子，刘裕从长安动身。',
 '前文写刘裕一度想留在长安，听到刘穆之去世的消息才下定决心东归。此前，迁都洛阳的提议已经搁下。'],
 baFirst:['K354','晋军进到灞上','温轉戰而前，壬寅，進至灞上。',
 '桓温一路打过来，壬寅这一天进军到了灞上。',
 '这时，前秦国主正带着六千名老弱守长安小城。下文王猛说桓温没有渡过灞水。两人在哪儿谈话，书里没有细说。'],
 baAgain:['K417','王镇恶在灞上迎刘裕','九月，太尉裕至長安，鎮惡迎於灞上。裕勞之曰，成吾霸業者卿也。',
 '九月，太尉刘裕来到长安，王镇恶在灞上迎接他。刘裕慰劳王镇恶说，成就我的霸业的就是你啊。',
 '往前读，王镇恶已经带兵从平朔门进了长安。上岸在渭桥，迎接刘裕在灞上，分属两件事。'],
 baGate:['K417','从哪一道门入城','泓單馬還宫，鎮惡入自平朔門。',
 '姚泓独自骑马回宫，王镇恶从平朔门进了长安。',
 '此前王镇恶在渭桥下令士兵登岸。这里没有记他进城后驻扎在哪。'],
 baLeave:['K354','桓温想带王猛一起走','温軍乏食，六月丁丑，徙關中三千餘戶而歸。以王猛為高官督䕶，欲與俱還，猛辭不就。',
 '桓温的军队缺粮。六月丁丑，桓温迁走关中三千多户人家，带兵撤回。他要给王猛官职，想带他一起走，王猛谢绝了。',
 '王猛曾向桓温解释当地豪杰为什么没来投奔。至于他自己为什么不跟桓温走，这段没说。'],
 kinship:['K409','有人把王镇恶推荐给刘裕','初，苻氏之敗也，王猛之孫鎮惡来奔。',
 '从前，苻氏败落时，王猛的孙子王镇恶前来投奔晋朝。',
 '书把这段往事写在409年条。开头一个“初”，说明是在往回讲，没说他就在这一年来投。接着，有人把王镇恶推荐给刘裕。两人聊得投机，刘裕留他住了一晚。'],
 generals:['K409','第二天早晨，刘裕对部下说','明旦，謂參佐曰，吾聞將門有將，鎮惡信然。即以為中軍參軍。',
 '第二天早晨，刘裕对身边的人说，我听说将领家里还会出将领，王镇恶真是这样的人。随即任命他做中军参军。',
 '文中先写王镇恶骑术不出色，拉弓也没多少力气，却有谋略，做事果断，喜欢谈军国大事。不能把“将门有将”当成刘裕用他的唯一理由。'],
 renowned:['K417','沈田子进言以前','闗中人素重王猛。裕之克長安，王鎮惡功為多，由是南人皆忌之。沈田子自以嶢栁之捷，與鎮惡争功不平。',
 '关中人一向敬重王猛。刘裕拿下长安，王镇恶立的功最多，南来的人都忌惮他。沈田子自认有峣柳一战的功劳，跟王镇恶争功，心里不服。',
 '史书在这里先写祖父，再写孙子。下文才有沈田子等人那句“家在关中”。仅凭这几行，不能说他们全是因为王猛才猜忌王镇恶。','Jfamily'],
 lastMeal:['K316','晋愍帝吃到的最后一点粥','太倉有麴數十䴵，麴允屑之為粥以供帝，既而亦盡。',
 '大粮仓里还有几十块酒曲。麴允把酒曲碾碎，煮成粥送给皇帝，不久也吃尽了。',
 '这句话写给皇帝煮粥的东西用完了。它不能给出城里各家各户余粮的总数。'],
 beforeEnd:['K375','王猛写给苻坚的奏疏','平燕、定蜀，有如拾芥。夫善作者不必善成，善始者不必善終。',
 '平定燕和蜀，像从地上捡一根草那么容易。可善于开创事业的人，未必也能完成它。开头办得好，未必就能收好尾。',
 '前面有“猛上疏曰”四个字。苻坚到王猛家里去问后事，记在往后的七月。'],
 lastAdvice:['K375','苻坚到王猛家里问后事','猛曰，晉雖僻處江南，然正朔相承，上下安和。臣没之後，願勿以晉為圖。',
 '王猛说，晋朝虽然偏在江南，王朝的正统还一代代传了下来，朝廷上下也和睦。我死以后，希望您别打晋朝的主意。',
 '王猛说完不久就去世了。后来苻坚议论攻晋，有人当面提醒他别忘了这段遗言。','Jking'],
 threeKings:['K382','从周武王说到孙皓','堅曰，昔武王伐紂，逆嵗違卜。天道幽逺，未易可知。夫差、孫皓皆保據江湖，不免于亡。',
 '苻坚说，武王讨伐商纣王时，星象和占卜都不利。天道那么深远，哪能轻易弄明白？夫差和孙皓据有江湖的险要，也没能免于灭亡。',
 '石越后来答“三國之君”。他把眼光从星象和江河转到这些君主自己做过什么。'],
 recallWords:['K382','七年后，阳平公提到王猛','王景畧一時英傑，陛下常比之諸葛武矦，獨不記其臨沒之言乎？堅不聽。',
 '王景略是一代英杰，陛下常把他比作诸葛亮，怎么偏偏不记得他临终的话呢？书中紧接着写，苻坚没有听。',
 '这里确实有人提起王猛。至于苻坚当时心里怎么想，最后三个字没有交代。','Jscene'],
 migrants:['K389','范甯从祖先说起','凡天下之人，原其先祖，皆隨世遷移，何至於今而獨不可？謂宜正其封疆户口，皆以土斷。',
 '追溯天下人的祖先，哪一家没随着世事的变化搬过家？怎么到了今天就偏不行了？范甯主张厘清地界、重定户口，依照现住地登记。',
 '这是范甯上书提出的办法。皇帝采纳了其中哪些，原书没有逐条说明。','Jcamps'],
 exception:['K413','重申旧制时的例外','于是依界土斷，唯徐、兖、青三州居晉陵者不在斷例。諸流寓郡縣多所併省。',
 '于是按地界重定户籍。只有来自徐、兖、青三州、住在晋陵的人不在此例。为迁来的人另设的郡县，很多都合并或撤销了。',
 '有两个条件。只说来自三州，或者只说住在晋陵，都漏了一半。','Jlimit','Jsoil'],
 wayMoney:['K301','上路要有盘缠','且水潦方盛，年榖未登，無以為行資。',
 '何况眼下水正大，这一年的谷子还没收，拿什么当路费？',
 '“行资”是路上需要的钱粮。上文说官府催他们七月上路。'],
 askAgain:['K301','阎式请求宽限','特復遣閻式詣尚，求停至冬。',
 '李特又派阎式去见罗尚，求他把启程的日子往后推，让流民留到冬天。',
 '前面已求过一次，希望留到秋天。这一回，请求留到冬天。'],
 appointed:['K304','新朝廷的任命','李國為太宰，閻式為尚書令，楊褒為僕射。',
 '李国做太宰，阎式做尚书令，杨褒做仆射。',
 '名字见于李雄称成都王以后的任命名单。两次记载之间，阎式经历了什么，选段没有展开。'],
 bothSides:['K320','祖逖暗中相助','河上諸塢先有任子在後趙者，皆聽兩屬。時遣游軍偽抄之，明其未附。',
 '黄河边的堡垒，先前有子弟在后赵做人质的，祖逖都允许他们两边都认。还不时派游兵假装来抢，显得他们没有归附晋军。',
 '“伪”字是关键。没有列出各堡的名单，不能在图上替它们安放据点。'],
 getBack:['K383','原想退一点','堅曰，但引兵少却，使之半渡，我以鐵騎蹙而殺之，蔑不勝矣。融亦以為然，遂麾兵使却。秦兵遂退，不可復止。',
 '苻坚说，只把军队稍稍往后带，等他们渡到一半，再用骑兵冲杀，哪有不赢的？苻融也赞成，挥军后退。秦兵一退就再也停不住了。',
 '退兵是主帅的命令，后来的溃退却在他的意料之外。原书随后还补写了朱序的呼喊。'],
 crops:['K409','南燕要留住麦子','麥禾布野，奈何芟苖徙民，先自蹙弱乎？',
 '慕容超说，庄稼遍布田野，怎么能先割掉禾苗、迁走百姓，削弱自己呢？',
 '这是南燕商议对策时的话。'],
 stores:['K409','晋军也盯着这些粮','兵已過險，士有必死之志，餘糧棲畝，人無匱乏之憂，虜已入吾掌中矣。',
 '刘裕说，大军已过险关，士兵有拼死之心。田里有余粮，人就不怕缺吃的。敌人已在我的掌握之中了。',
 '两位主帅分别对自己人说话，书里没有他们彼此对答的场景。'],
 replyLiu:['K410','广固城破之后','裕改容謝之，然猶斬王公以下三千人，沒入家口萬餘，夷其城隍，送超詣建康，斬之。',
 '刘裕改变神色，向韩范致歉。可是，他还是杀了王公以下三千人，没收一万多名家属，夷平城防，把慕容超送往建康，杀了他。',
 '“没入”说家属被官府收没。不能把他们和前面被杀的人加在一起算成死者。']
});

// On the map use readable descriptions. On the page, put the two short,
// literal cuts next to each other so the reader can test each paraphrase.
const engraved={
 luoyang311:'洛陽四面受敵',luoyang356:'徙降民三千餘家',luoyang362:'一切北徙',
 luoyang364:'糧盡援絶',luoyang365:'三月克之',luoyang416:'皆釋而遣之',luoyang417:'士卒思歸',
 eastHome:'裕發長安',baFirst:'進至灞上',baAgain:'鎮惡迎於灞上',falseTalk:'軍中訛言',harvestFirst:'運漕之路旣通',
 changan311:'欲奔長安',changan316:'食猶足支一年',changan354:'不度灞水',changan416:'求救于長安',
 changan417:'鎮惡家在闗中',changan418:'勃勃入長安',jiankang317:'即晉王位',jiankang329:'樂土為墟',
 jiankang347:'封歸義侯',jiankang410:'斬之',jiankang420:'身是晉室遺老',chengdu304:'即成都王位',
 chengdu347:'誤鳴進鼓',jiangling347:'振旅還江陵',jiangling356:'自江陵北伐',guanggu409:'退守廣固',
 guanggu410:'使安所歸乎',yecheng365:'實有愧于四海',yecheng415:'魏當都鄴',pingcheng415:'舊都守兵既少',
 pingyang311:'遷帝及六璽',shouyang383:'復取夀陽',
 bothSides:'偽抄之',appointed:'閻式為尚書令',getBack:'不可復止',wayMoney:'無以為行資',
 lastAdvice:'願勿以晉為圖',migrants:'皆隨世遷移',crops:'奈何芟苖徙民',stores:'餘糧棲畝',replyLiu:'然猶斬',
 exception:'不在斷例',armyOrder:'矯稱',ownSouth:'吾屬並家在江南',graves:'亡者丘隴成行',landRoll:'令所在土斷',poorFirst:'乃簡國人尤貧者'
};
for(const [id,[key,,cut]]of Object.entries(folios)){
 if(JIN.has(key)&&EXCERPTS[key].loc.filter(r=>r.text.includes(cut)).length!==1)throw Error('引文未见唯一一段 '+id);
}
for(const [id,cut]of Object.entries(engraved)){
 if(!folios[id]?.[2].includes(cut))throw Error('短题引句不合 '+id);
}
function originalWords(id){
 return `<div class="inkLine">${onPaper(id,'<small>原文</small><span lang="zh-Hant">「'+engraved[id]+'」</span>')}</div>`;
}
function stopRecord(id){
 for(const [key]of ledgerWords){
   const yr=EXCERPTS[key].year;
   if(id==='dongjin'+yr)return {place:'东晋',key,headline:secondEntrance[key+'东晋'][1],yr};
 }
 return townLinks.get(id);
}
function foundAtTown(q){
 if(!q||q.length<2)return '';
 const books=ledgerWords.map(([key])=>'dongjin'+EXCERPTS[key].year);
 const first={
  土断:books,土斷:books,户籍:books,戶籍:books,户口:books,范甯:['dongjin389'],范宁:['dongjin389'],晋陵:['dongjin413'],
  王仲德:['luoyang417'],陇上:['luoyang417'],三秦父老:['luoyang417'],士卒思归:['luoyang417'],
  迁都洛阳:['luoyang362','luoyang417'],迁都:['jiankang329','luoyang362','yecheng415','luoyang417'],
  沈劲:['luoyang364','luoyang365','yecheng365'],归乡:['luoyang362','luoyang417','changan417'],
  灞上:['changan354','changan417'],王猛:['changan354'],祖孙:['changan354','changan417'],
  王镇恶:['changan417','changan418'],沈田子:['changan417','changan418'],
  徐广:['jiankang420'],晋恭帝:['jiankang420'],谢晦:['jiankang420'],庚戌制:['dongjin364'],
  长安北门:['changan417'],三千多户:['luoyang356'],李势:['chengdu347','jiankang347'],
  北迁:['luoyang362'],晋宋:['jiankang420'],慕容超:['guanggu409','guanggu410','jiankang410']
 };
 const results=Object.entries(first).find(([s])=>token(s)===q)?.[1];
 if(!results)return '';
 return '<div class="hearingResults">'+results.map(id=>{
   const r=stopRecord(id);
   return `<button type="button" data-open-stop="${id}" class="under">${icon('map')}${r.yr}年 · ${r.place}　${esc(r.headline)}</button>`;
 }).join('')+'</div>';
}

function howTheySpoke(){
 const slips=[
   ['ownSouth','王镇恶对士兵','咱们','吾屬並家在江南'],
   ['changan417','沈田子等对刘裕','他','鎮惡家在闗中'],
   ['oldMen','关中父老对刘裕','您','長安十陵，是公家墳墓']
 ];
 return '<figure class="threeHouses" aria-label="三次说起家，点开核原文">'+slips.map(([code,who,person,say])=>{
   if(!folios[code][2].includes(say))throw Error('引句 '+code);
   return `<button type="button" data-receipt="${code}" aria-haspopup="dialog">
   <em>${person}</em><small>${who}</small><strong lang="zh-Hant">${say}</strong>${icon('book')}</button>`;
 }).join('')+'</figure>';
}
function byThePage(c,i){
 const k=c.key,show=(id,label)=>`<div class="inkLine">${onPaper(id,label)}</div>`;
 if(k==='K298'&&i===4)return show('allowed','李苾收了什么，又怎样向朝廷说');
 if(k==='K301'&&i===1)return show('wayMoney','查流民缺的路费');
 if(k==='K301'&&i===2)return show('noDelay','谁不同意等到冬天');
 if(k==='K301'&&i===4)return show('captured','看两人冬天商量的话');
 if(k==='K301'&&i===5)return twoSeals(['allowed','入蜀','宐令就食'],['noDelay','延期','李苾以為不可']);
 if(k==='K304'&&i===1)return show('field','荆州怎样安置流民');
 if(k==='K304'&&i===3)return twoSeals(['askAgain','求宽限','遣閻式詣尚'],['appointed','任新官','閻式為尚書令']);
 if(k==='K316'&&i===4)return twoSeals(['lastMeal','宫中','既而亦盡'],['changan316','索綝','食猶足支一年']);
 if(k==='K320'&&i===2)return show('bothSides','看“假装抢掠”这四个字');
 if(k==='K362'&&i===3)return twoSeals(['luoyang362','桓温','一切北徙'],['harvestFirst','孙绰','徐議遷徙']);
 if(k==='K362'&&i===5)return show('postponed','书里怎样写结局');
 if(k==='K364'&&i===2)return threeEntries(k);
 if(k==='K365'&&i===c.body.length-1)return show('yecheng365','慕容恪在邺城说了什么');
 if(k==='K354'&&i===0)return show('baFirst','查晋军进到哪里');
 if(k==='K354'&&i===4)return show('baLeave','看桓温临走时的邀请')+paperCrossing(c);
 if(k==='K375'&&i===0)return show('changan354','回读王猛当年怎样回答桓温');
 if(k==='K375'&&i===3)return twoSeals(['beforeEnd','上疏','善始者不必善終'],['lastAdvice','当面','願勿以晉為圖']);
 if(k==='K382'&&i===2)return show('threeKings','看苻坚一口气举了哪几个例子');
 if(k==='K382'&&i===5)return twoSeals(['lastAdvice','王猛','願勿以晉為圖'],['recallWords','旧话重提','獨不記其臨沒之言乎']);
 if(k==='K383'&&i===3)return show('getBack','看苻坚的打算与结果');
 if(k==='K389'&&i===2)return threeEntries(k);
 if(k==='K389'&&i===3)return show('boy','十六岁算半丁，还是整丁');
 if(k==='K413'&&i===2)return show('oldOrder','刘裕说哪一次让国家富足');
 if(k==='K413'&&i===3)return threeEntries(k);
 if(k==='K409'&&i===c.body.length-1)return twoSeals(['crops','慕容超','麥禾布野'],['stores','刘裕','餘糧棲畝']);
 if(k==='K410'&&i===c.body.length-1)return show('replyLiu','韩范说完，刘裕怎样做');
 if(k==='K415'&&i===4)return show('poorFirst','原文写谁动了身');
 if(k==='K416'&&i===3)return twoSeals(['replyLiu','广固','斬王公以下三千人'],['luoyang416','洛阳','皆釋而遣之']);
 if(k==='K417'&&i===3)return twoSeals(['baGate','入城','入自平朔門'],['baAgain','迎刘裕','迎於灞上']);
 if(k==='K417'&&i===4)return show('renowned','沈田子开口前，书里还提到一个人')+paperCrossing(c);
 if(k==='K417'&&i===6)return show('leftTwo','查刘裕的私话')+show('historian','再看司马光怎么评');
 if(k==='K417'&&i===7)return howTheySpoke();
 if(k==='K418'&&i===3)return twoSeals(['falseTalk','传言','軍中訛言'],['armyOrder','假托','矯稱']);
 if(k==='K418'&&i===5)return twoSeals(['oldMen','挽留','捨此欲何之乎'],['changan418','驱逐','長安百姓逐朱齡石']);
 if(k==='K420'&&i===4)return show('jiankang420','徐广怎样称呼自己');
 return '';
}
