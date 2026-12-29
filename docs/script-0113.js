'use strict';
// Small parallel readings of the retained excerpts, made by hand. Match
// exact characters in order, without changing either side or translating
// across a gap. Text after the translation can be an editorial note.
const readingsAligned=new Map();
function align(key,first,second){
 const l=byKey(key);
 if(!l?.book.raw||readingsAligned.has(key))throw Error('重复或非古文 '+key);
 const matched=[first,second].map((keyline,index)=>{
   const row=l.sides[index];
   const last=[0,0],body=[row.quote,row.gloss];
   const range=(phrase,k)=>{
     const text=body[k],a=text.indexOf(phrase,last[k]),b=a+phrase.length;
     if(!phrase||a<0||!/^[\p{P}\s]*$/u.test(text.slice(last[k],a)))throw Error('句读不符 '+key+' '+phrase);
     last[k]=b;
     return {a,b,phrase};
   };
   const pieces=keyline.split('|').map(word=>{
      const pair=word.split('/');
      if(pair.length!==2)throw Error('句读缺一端 '+key);
      return pair.map(range);
   });
   const main=pieces.findIndex(([original])=>original.phrase.includes(row.min));
   if(main<0||!/^[\p{P}\s]*$/u.test(body[0].slice(last[0])))throw Error('句读漏项 '+key);
   const end=body[1].slice(last[1]).replace(/^[\p{P}\s]+/u,'');
   if(end&&!/^(鼓|說|之|老|乡校|回信人|这里|伯|旬|这个数字)/u.test(end))throw Error('白话余句 '+key+end);
   return {pieces,main};
 });
 readingsAligned.set(key,matched);
}
align('C722',
 '不如早為之所/不如早点给他作安排|無使滋蔓/别让他势力滋长|蔓/蔓延开了|難圖也/就难办|蔓草猶不可除/连蔓草都难铲除|況君之寵弟乎/何况是您宠爱的弟弟',
 '多行不義/不合道义的事做多了|必自斃/一定会自己倒下|子姑待之/您姑且等等看');
align('C720',
 '王子狐/周王的儿子狐|為質於鄭/到郑国做人质|鄭公子忽/郑国的公子忽|為質於周/到周室做人质',
 '信不由中/信义如果不发自内心|質無益也/人质就起不了作用');
align('C684',
 '公將鼓之/鲁君正要击鼓|劌曰/曹刿说|未可/现在还不行|齊人三鼓/齐军击了三次鼓|劌曰/他才说|可矣/可以了',
 '一鼓作氣/头一次击鼓振作士气|再而衰/第二次就衰减|三而竭/第三次就耗尽了|彼竭我盈/对方的士气已尽，我们的正旺|故克之/所以打赢了');
align('C684_before',
 '小惠未徧/小恩惠没有普遍施给大家|民弗從也/百姓不会跟从',
 '公曰/鲁君说|小大之獄/大小案件|雖不能察/即使不能一一明察|必以情/也一定按实情处理|對曰/曹刿答|忠之屬也/这是尽了本分|可以一戰/可以打一仗|戰/开战时|則請從/请让我随行');
align('C656',
 '以此眾戰/拿这么多兵作战|誰能禦之/谁能抵御|以此攻城/用他们攻城|何城不克/什么城攻不下',
 '君若以德綏諸侯/您若用德行安抚诸侯|誰敢不服/谁敢不服|君若以力/若靠武力|楚國方城以為城/楚国把方城当城墙|漢以為池/汉水当护城河|雖君之眾/您的兵再多|無所用之/也无处施展');
align('C655',
 '虢/虢国|虞之表也/是虞国的屏障|虢亡/虢国灭亡|虞必從之/虞国一定会跟着灭亡',
 '晉/晋|吾宗也/和我同宗|豈害我哉/难道会害我吗');
align('C638',
 '寡人雖亡國之餘/我虽是亡国之后|不鼓不成列/也不会击鼓进攻还没排好阵的军队',
 '勍敵之人/强敌|隘而不列/受困于狭窄地势，摆不开阵|天贊我也/这是上天在帮我们|阻而鼓之/趁他们受阻击鼓进攻|不亦可乎/不也可以吗');
align('C632',
 '以君辟臣/让国君避让臣子|辱也/是耻辱|且/再说|楚師老矣/楚军已经疲惫|何故退/为什么还要退',
 '師直為壯/军队有理就强壮|曲為老/理亏就衰弱|豈在久乎/哪里在于时间长短');
align('C630',
 '越國以鄙遠/越过别国，把远处变成自己的边邑|君知其難也/您知道有多难|焉用亡鄭以陪鄰/何必灭郑来给邻国添地|鄰之厚/邻国力量增加|君之薄也/您的就相对削弱了',
 '秦伯說/秦伯听了很高兴|與鄭人盟/与郑人结盟|使杞子、逢孫、揚孫戍之/派杞子、逢孙、扬孙驻守|乃還/然后回去');
align('C630_jin',
 '子犯/子犯|請擊之/请求进攻他们',
 '微/没有|夫人/那个人（秦伯）|之力/的帮助|不及此/我就没有今天|因人之力/靠别人的力量成事|而敝之/却又损害他|不仁/不仁|失其所與/失去盟友|不知/不智|以亂易整/用混乱取代整齐|不武/不合用兵的道理');
align('C628',
 '鄭人使我掌/郑人让我保管|其北門之管/北城门的钥匙|若潛師以來/如果悄悄派军队来|國可得也/郑国就能到手',
 '師勞力竭/军队劳累，力气用尽|遠主備之/远方的主人又有了防备|無乃不可乎/恐怕行不通吧');
align('C597',
 '臣聞/我听说|克敵必示子孫/战胜敌人一定要给子孙看|以無忘武功/让他们不忘这份武功',
 '武有七德/武有七项德行|我無一焉/我一项都没做到|何以示子孫/拿什么给子孙看呢');
align('C546',
 '兵、民之殘也/战争残害百姓|財用之蠹/侵蚀财用|小國之大菑也/是小国的大灾祸',
 '晉、楚所以兵威之/晋楚用兵威震慑小国|畏而後上下慈和/小国心生畏惧，上下才相亲和睦|慈和而後能安靖其國家/上下和睦后，才能安定国家|以事大國/事奉大国|所以存也/得以生存');
align('C546_qi',
 '弗許/我们不答应|楚將許之/楚会答应|以召諸侯/借此召集诸侯|則我失為盟主矣/那我们就当不成盟主了',
 '且人曰『弭兵』/人家说要平息战争|而我弗許/我们却不答应|則固攜吾民矣/那就会使百姓离心|將焉用之/还能怎么用他们');
align('C542',
 '毀鄉校/拆了乡校|何如/怎么样',
 '其所善者/他们赞成的|吾則行之/我就实行|其所惡者/他们不喜欢的|吾則改之/我就改正|是吾師也/他们是我的老师|若之何毀之/为什么要拆掉乡校');
align('C536',
 '將棄禮/人们会抛开礼|而徵於書/拿文书作凭据|錐刀之末/哪怕只有锥尖刀锋那么一点小利|將盡爭之/也会争个不休',
 '僑不才/我（侨）没什么才干|不能及子孫/顾不到子孙|吾以救世也/我这样做，是为了挽救当世');
align('C522A',
 '和與同/「和」跟「同」|異乎/有区别吗',
 '君所謂可/国君认为可行的事里|而有否焉/若有不可行的地方|臣獻其否/臣下就指出那一面|以成其可/好把可行的部分做成');
align('C522B',
 '唯有德者能/只有德行深厚的人能|以寬服民/用宽厚让百姓信服|其次/退一步|莫如猛/没有比严厉更合用的了',
 '寬以濟猛/用宽厚补救严厉的偏失|猛以濟寬/用严厉补救宽厚的偏失|政是以和/政事因此调和');
align('C513',
 '卿大夫以序守之/卿大夫按等级次序守着法度|民是以能尊其貴/百姓因此尊重贵者|貴是以能守其業/贵者也因此守住职分',
 '民在鼎矣/百姓有了鼎上的法条作依据|何以尊貴/凭什么再尊重贵者|貴何業之守/贵者还有什么职分可守');
align('C500',
 '孔丘/孔丘|知禮而無勇/懂礼却不勇敢|若使萊人以兵劫魯侯/如果派莱人持兵器劫持鲁侯|必得志焉/一定能达到目的',
 '兩君合好/两位国君结好|而裔夷之俘以兵亂之/却让传文所称的俘虏持兵器扰乱会面|非齊君所以命諸侯也/这不合齐君号令诸侯的做法');
align('C482',
 '於周室/在周王室中|我為長/我们居长，按长幼该排在前面',
 '於姬姓/在姬姓诸侯中|我為伯/我们居首');
align('C481',
 '魯為齊弱久矣/鲁国比齐国弱已经很久了|子之伐之/您要去讨伐齐国|將若之何/打算怎么办',
 '陳恆弒其君/陈恒杀了国君|民之不與者半/百姓中不赞同他的有一半|以魯之眾加齊之半/把鲁国的人加上齐国的一半|可克也/可以打赢');
align('Z01-C02',
 '叟/老人家|不逺千里而來/您不嫌千里路远而来|亦有以利吾國乎/可有什么能使我国获利的办法',
 '君曰：『何以利吾國/您问怎样使我的国家获利|大夫曰：『何以利吾家/大夫问怎样使我的家获利|士庻人曰：『何以利吾身/士人和百姓问怎样使我自己获利|上下交征利/上上下下互相争利|而國危矣/国家就危险了');
align('Z01-C03',
 '孰能一之/谁能统一天下|對曰/我答|不嗜殺人者/不喜欢杀人的人|能一之/能统一天下',
 '天下莫不與也/天下没有人不跟随他|王知夫苖乎/大王知道禾苗吧|七八月之間，旱/七八月遇到干旱|則苖槁矣/禾苗枯萎|天油然作雲/等到云层涌起|沛然下雨/大雨落下|則苖浡然興之矣/禾苗就蓬勃生长');
align('Z01-C04',
 '以萬乘之國伐萬乘之國/同样是有万乘兵车的大国|五旬而舉之/五十天就攻下来了|人力不至于此/光凭人力做不到|不取/不拿下燕国|必有天殃/一定会有天灾|取之何如/拿下它怎样',
 '取之而燕民不悦，則勿取/拿下燕国，燕国百姓若不高兴，就不要拿|古之人有行之者/古人有这样做的|文王是也/文王就是一例');
align('M3',
 '河内凶/河内遇上荒年|則移其民於河東/我就把当地人迁往河东|移其粟於河内/把河东的粮食调到河内|河東凶亦然/河东受灾也这样做',
 '不違農時/不耽误农忙时节|穀不可勝食也/粮食就吃不完');
align('M5',
 '西喪地於秦/向西，丢给秦国|七百里/七百里土地',
 '地方百里/有纵横百里的地方|而可以王/就可以称王|王如施仁政於民/您若向百姓施行仁政|省刑罰/减轻刑罚|薄稅斂/减少赋税|深耕易耨/让人好好耕种除草');
align('X',
 '荀卿/荀卿|趙人/是赵人|年五十始來/书中说他五十岁时才来|游學于齊/齐国游学',
 '荀卿/荀卿|乃適楚/于是到了楚国|而春申君以為蘭陵令/春申君让他担任兰陵令');
align('report',
 '至梁恵王問/读到梁惠王问|何以利吾國/有什么办法使我的国家获利',
 '未嘗不/每次都会|廢書而歎也/放下书叹息');
for(const d of FACES)align(d.key,...d.align);
if(LEAVES.some(l=>l.book.raw!==readingsAligned.has(l.key)))throw Error('句读查漏');


// Two renderings of the same offsets. Punctuation, attribution and any
// explanatory tail are printed exactly as written. Visual pairing is optional.
function parallelText(l,i,k){
 const row=l.sides[i],text=k?row.gloss||row.plain:row.quote;
 const part=readingsAligned.get(l.key)?.[i];
 return inParallel(part,text,k,row.min);
}
function inParallel(part,text,k,min){
 if(!part)return esc(text);
 let html='',offset=0;
 for(const [j,piece] of part.pieces.entries()){
   const {a,b,phrase}=piece[k],main=j===part.main;
   html+=esc(text.slice(offset,a));
   const content=main?marked(phrase,k?phrase:min):esc(phrase);
   // Keep the introductory 且 with its following clause on the same line.
   const joins=x=>x==='且'||x==='微';
   const carry=k===0&&joins(phrase),held=k===0&&joins(part.pieces[j-1]?.[0].phrase);
   if(carry)html+='<span class="nextUnit">';
   html+=`<span data-unit="${j}"${k&&phrase.length<=10?' class="phrase"':''}>${content}</span>`;offset=b;
   if(held)html+='</span>';
 }
 return html+esc(text.slice(offset));
}
function threadWords(paper){
 function light(box,j,read=false){
   if(!box)return;
   const pieces=box.querySelectorAll('[data-unit]');
   const word=Number(j),on=Number.isInteger(word)&&word>=0&&word<pieces.length/2;
   box.classList.toggle('aligned',on);
   let spoken=[];
   for(const part of pieces){
     const chosen=on&&+part.dataset.unit===word;
     part.classList.toggle('picked',chosen);
     if(chosen&&read)spoken.push(part.textContent);
   }
   if(read){
     const tell=box.querySelector('[role=status]');
     tell.textContent=spoken.join('，白话，');
     const target=box.querySelector('blockquote .picked');
     if(target)target.scrollIntoView({block:'nearest'});
   }
 }
 paper.addEventListener('pointerover',e=>{
   if(e.pointerType!=='mouse'||e.buttons)return;
   const n=e.target.closest('[data-unit]');
   if(n)light(n.closest('.parallel'),n.dataset.unit);
 });
 paper.addEventListener('pointerout',e=>{
    if(e.pointerType!=='mouse')return;
    const box=e.target.closest('.parallel');
    if(box&&!box.contains(e.relatedTarget))light(box,box.dataset.pin);
 });
 paper.addEventListener('click',e=>{
   const piece=e.target.closest('[data-unit]');if(!piece||!window.getSelection()?.isCollapsed)return;
   const box=piece.closest('.parallel');
   const key=piece.dataset.unit;
   if(box.dataset.pin===key)delete box.dataset.pin;
   else box.dataset.pin=key;
   light(box,box.dataset.pin);
 });
 paper.addEventListener('keydown',e=>{
   const box=e.target.closest('.parallel');
   if(!box||e.target!==box||e.metaKey||e.altKey||e.ctrlKey)return;
   const n=box.querySelectorAll('blockquote [data-unit]').length;
   const j=+(box.querySelector('blockquote .picked')?.dataset.unit??box.dataset.main);
   const x={ArrowRight:(j+1)%n,ArrowLeft:(j+n-1)%n,Home:0,End:n-1}[e.key];
   if(x===undefined)return;
   e.preventDefault();box.dataset.pin=x;light(box,x,true);
 });
}


// The two further excerpts can come from outside the initially highlighted
// sentences. Bind each reading to its own exact selection, including speakers
// from other countries, the narrator, and the later commentary.
// A single vertical bar divides corresponding clauses. Double bars start a
// separate editorial explanation in the translation. Keep all punctuation.
function say(key,original,who,modern,main=0){
 function segments(source){
   const [words,note='',extra]=source.split('||');
   if(extra!==undefined)throw Error('并读余注 '+key);
   let text='';
   const ranges=words.split('|').map(unit=>{
     const phrase=unit.replace(/^[，。、；！？\s]+|[，。、；！？\s]+$/gu,'');
     if(!phrase)throw Error('并读空句 '+key);
     const a=text.length+unit.indexOf(phrase);
     text+=unit;
     return {a,b:a+phrase.length,phrase};
   });
   return {ranges,text:text+note};
 }
 const a=segments(original),b=segments(modern),phrase=a.text,sense=b.text;
 const pieces=a.ranges.map((s,j)=>[s,b.ranges[j]]);
 if(pieces.length!==b.ranges.length||!pieces[main]||original.includes('||'))throw Error('并读句读不符 '+key);
 let n=0;
 for(const pair of pairNotes.values())for(const side of [pair.left,pair.right]){
   if(side.l.key!==key||side.anchor.quote!==phrase)continue;
   if(side.say||!side.l.book.raw||!who||!sense)throw Error('并读归属有误 '+key);
   side.say={who,sense,main,pieces};n++;
 }
 if(!n)throw Error('并读句子不符 '+key+' '+phrase);
}
say('C638','不鼓|不成列','宋公','不击鼓进攻|还没列好阵的对手。',0);
say('C684','一鼓作氣，|再而衰，|三而竭。|彼竭我盈，|故克之。','曹刿','第一鼓振作士气，|第二鼓就衰，|第三鼓就耗尽。|对方气尽，我军气盛，|所以能赢。',2);
say('C630','越國|以鄙遠，|君知其難也','烛之武劝秦伯','隔着别国，|把远方的郑当作秦的边邑，|您也知道有多难。',1);
say('C628','師之所為，|鄭必知之','蹇叔','军队的动静，|郑国一定会知道。',1);
say('C630_jin','微|夫人之力|不及此。','晋君答子犯','没有|那个人（秦伯）的帮助，|我就没有今天。',1);
say('C632','微|楚之惠|不及此，|退三舍辟之，|所以報也。','子犯','没有|楚国当年的帮助，|哪有今天？|退三舍避让楚军，|就是报恩。',1);
say('C522A','臣獻其否|以成其可','晏子','臣下指出不行的地方，|才能把可行的部分做成。',0);
say('C522B','寬以濟猛，|猛以濟寬，|政是以和。','仲尼评论','用宽厚补救严厉的偏失，|用严厉补救宽厚的偏失，|政事才调和。',2);
say('C542','其所惡者，|吾則改之，|是吾師也。','子产','百姓不赞成的，|我就改。|他们是我的老师。',2);
say('C522A','君所謂可而有否焉，|臣獻其否|以成其可','晏子','国君说行的事里也有不行的地方。|臣下指出来，|才能把可行的部分做成。',1);
say('C536','錐刀之末，|將盡爭之','叔向致书','哪怕只有锥尖刀锋那么一点小利，|人们也会争。',1);
say('C513','民在鼎矣，|何以尊貴','仲尼评论','百姓有了鼎上铸的法条，|还凭什么尊重地位高的人？',1);
say('C546','畏而後上下慈和，|慈和而後能安靖其國家','子罕','小国有所畏惧，上下才会和睦，|和睦之后国家才得安定。',0);
say('C597','觀兵以威諸侯，|兵不戢矣','楚君','摆出军威恐吓诸侯，|兵就收不住了。',1);
say('C546_qi','則固|攜吾民矣','陈文子','这样一来，|我们的百姓就会离心。',1);
say('C546','無威則驕，|驕則亂生','子罕','没有兵威，人就会骄纵。|骄纵就会生乱。',0);
say('C656','以此眾戰，|誰能禦之','齐侯','用这么多兵打仗，|谁能挡得住？',0);
say('C481','以魯之眾|加齊之半，|可克也。','孔丘说齐鲁','把鲁国的人|加上齐国的一半，|就能打赢。',1);
say('Z01-C04','取之|而燕民不悦，|則勿取','孟子答齐王','如果取燕|会让燕人不高兴，|那就别取。',1);
say('C655','晉、吾宗也，|豈害我哉','虞君说晋','晋与我同宗，|怎么会来害我？',0);
say('C630','鄰之厚、|君之薄也','烛之武劝秦伯','邻国多一分力量，|您的力量就相对少一分。',1);
say('C720','信不由中，|質無益也','传文评论','信义不发自内心，|交换人质也无济于事。',0);
say('C655','吾宗也，|豈害我哉','虞君说晋','我们同宗，|难道会害我吗？',0);
say('C722','無使|滋蔓','祭仲','别让|他的势力蔓延开。',1);
say('C628','師勞力竭，|遠主備之','蹇叔','我军人困马乏，|远方的对手却有了防备。',1);
say('C684_before','雖不能察，|必以情','鲁君','即使没法把案件一一查清，|也要按实情办。',1);
say('C536','將棄禮|而徵於書','叔向致书','百姓会撇开礼，|拿条文作凭据。',1);
say('C500','非齊君所以命諸侯也','孔丘','齐君不能靠这种做法号令诸侯。',0);
say('C656','君若以德綏諸侯，|誰敢不服','屈完','您若靠德行来安抚诸侯，|谁敢不服？',0);
say('C482','於周室，|我為長。','吴人','在周王室中，|我们按长幼该排在前面。',0);
say('Z01-C02','上下交征利|而國危矣','孟子','上上下下彼此争利，|国家就危险了。',0);
say('Z01-C03','天下|莫不與也','孟子转述','天下|没有人不愿跟随他。',1);
say('Z01-C04','如水益深，|如火益熱，|亦運而已矣。','孟子答齐王','若水更深、|火更热，|情形还会反过来。',2);
say('C481','民之不與者|半','孔丘说齐人','百姓中不支持陈恒的|占了一半。||这是孔丘的估计。',0);
say('C630','若舍鄭|以為東道主，|行李之往來，|共其乏困，|君亦無所害。','烛之武劝秦伯','若留下郑国，|让它做东方路上的主人。|使者来往时，|它可以供给他们所缺的东西，|对您也没坏处。',1);
// The later readings use their own exact highlighted sides in the parallel text.
for(const pair of pairNotes.values())for(const t of [pair.left,pair.right]){
 if(t.l.source.river){
   const side=t.l.sides[t.k],z=readingsAligned.get(t.l.key)[t.k];
   if(t.anchor.quote!==side.quote)throw Error(t.l.key+' 两端引句变动');
   t.say={who:side.label,sense:side.gloss,main:z.main,pieces:z.pieces};
 }
}
for(const p of pairNotes.values())for(const t of [p.left,p.right]){
 if(t.l.book.raw!==!!t.say)throw Error('并读须分记事和引语 '+t.l.key);
}
