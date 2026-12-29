'use strict';
// A name can occur in a dated passage without locating its speaker. Adapted from 众说/roads.js.
const CODES={秦:'qin',赵:'zhao',魏:'wei',齐:'qi',燕:'yan',楚:'chu',韩:'han',周:'zhou',蜀:'shu',晋:'jin',代:'dai',郑:'zheng',宋:'song',鲁:'lu',越:'yue',吴:'wu',蔡:'cai',虞:'yu',虢:'guo'};
const GEOKEYS={...CODES,陈:'chen',邾:'zhu',卫:'wey',曹:'cao',滕:'teng',Xu:'xu',巴:'ba',中山:'zhongshan',义渠:'yiqu'};
// A legend may designate a coalition, an army or a personal name. Never
// carry a Warring States entry over to a like-named later territory.
const LATER_NAMES={
 唐:'tang',武周:'wuzhou',后梁:'zhuliang',大齐:'daqi',大燕:'dayan',吐蕃:'tubo',南诏:'nanzhao',爨与六诏:'liuzhao',六诏:'liuzhaonan',
 安西都护府:'anxi',北庭都护府:'beiting',安北都护府:'anbei',安东都护府:'andong',燕然都护府:'yanran',黑水都督府:'heishui',
 归义军:'guiyi',甘州回鹘:'ganzhou',汉东:'handong',吐蕃诸部:'tubotribes',青藏诸部:'qingzang',西海等四郡:'xihai',
 '唐（李渊）':'liyuan','夏（窦建德）':'doujiande','秦（薛举）':'xueju','凉（李轨）':'ligui','宋（辅公祏）':'fugongshi','郑（王世充）':'wangshichong','梁（萧铣）':'xiaoxian','魏（李密）':'limi','吴（杜伏威）':'dufuwei',
 '党项（定难军）':'dingnan','威武（王审知）':'weiwu','宣武（朱温）':'xuanwu','岭南（刘隐）':'lingnan','武安（马殷）':'wuan','河东（李克用）':'hedong','淮南（杨行密）':'huainan','荆南（成汭）':'jingnan','西川（王建）':'xichuan','镇海（钱镠）':'zhenhai','黔中诸部（羁縻）':'qianzhong',
 曹魏:'caowei',蜀汉:'shuhan',孙吴:'sunwu',西晋:'xijin',
 汉赵:'hanzhao',成汉:'chenghan',东晋:'dongjin',前凉:'qianliang',代国:'daiguo',前燕:'qianyan',后赵:'houzhao',前赵:'qianzhao',冉魏:'ranwei',前秦:'qianqin',后秦:'houqin',后燕:'houyan',西秦:'xiqin',西燕:'xiyan',后凉:'houliang',北魏:'beiwei',南凉:'nanliang',北凉:'beiliang',西凉:'xiliang',南燕:'nanyan',谯蜀:'qiaoshu',胡夏:'huxia',北燕:'beiyan',刘宋:'liusong',
 南齐:'nanqi',南梁:'liangchao',南陈:'nanchen',北齐:'beiqi',北周:'beizhou',东魏:'dongwei',西魏:'xiwei',西梁:'xiliangdyn',隋:'sui',
 东汉:'eastern',公孙氏:'liaodong',公孙瓒:'gongsunzan',公孙述:'gongsunshu',刘备:'liubei',刘焉:'liuyan',刘璋:'liuzhang',刘秀:'liuxiu','刘繇、孙氏':'liuyao',刘表:'liubiao',南越:'nanyue',吕布:'lvbu',孙权:'sunquan',孙策:'sunce',张鲁:'zhanglu',成家:'chengjia',新朝:'xin',更始:'gengshi',曹操:'caocao','楚（秦末）':'latechu',汉:'western',汉王:'hanwang','燕（秦末）':'lateyan','齐（秦末）':'lateqi',绿林军:'lvlin',董卓:'dongzhuo',袁术:'yuanshu',袁绍:'yuanshao',西楚:'westchu',赤眉军:'chimei',赵代:'zhaodai',闽越:'minyue',隗嚣:'weixiao',马腾:'mateng','马腾、韩遂':'mahansui','魏（220）':'latewei'
};
const SITES={江都:'jiangdu',涿郡:'zhuojun',余杭:'yuhang',扬州:'yangzhou',开封:'kaifeng',幽州:'youzhou',陕州:'shanzhou',沙州:'shazhou',魏州:'weizhou',徐州:'xuzhou',姑孰:'gushu',大兴:'daxing',姑臧:'guzang',建康:'jiankang',平阳:'pingyang',平城:'pingcheng',邺:'yecheng',江陵:'jiangling',寿阳:'shouyang',广固:'guanggu',成都:'chengdu',建业:'jianye',襄平:'xiangping',许昌:'xuchang',武昌:'wuchang',咸阳:'xianyang',蕲县:'qixian',洛阳:'luoyang',长安:'changan',敦煌:'dunhuang',当阳:'dangyang',赤壁:'chibi'};
Object.assign(LATER_NAMES,{
 '晋（五代）':'shatuo','吴（五代）':'yangwu',后唐:'houtang',后晋:'houjin',后汉:'houhan',后周:'houzhou',契丹:'qidan',辽:'liao',
 北宋:'beisong',南宋:'nansong',北汉:'beihan',南唐:'nantang',前蜀:'qianshu',后蜀:'houshu',荆南:'nanping',马楚:'machu',武平:'wuping',吴越:'wuyue',闽:'min',南汉:'nanhan',清源军:'qingyuan',
 金:'jurchen',渤海:'bohai',大长和:'changhe',大理:'dali',高昌回鹘:'gaochang',西夏:'xixia',西辽:'xiliao',蒙古诸部:'mongol',大蒙古国:'menggu',元:'yuan',
 '吐蕃（总制院辖）':'tufan','凉州（六谷部）':'liangzhou',归义军与甘州回鹘:'hexi'
});
Object.assign(SITES,{
 杭州:'hangzhou',金陵:'jinling',太原:'taiyuan',江宁:'jiangning',大名:'daming',岳州:'yuezhou',密州:'mizhou',青州:'qingzhou',湖州:'huzhou',澶州:'chanzhou',临潢府:'linhuang',析津府:'xijinfu',应天府:'yingtian',眉州:'meizhou',润州:'runzhou',
 临安:'linan',镇江:'zhenjiang',汴京:'bianjing',福州:'fuzhou',泉州:'quanzhou',崖山:'yashan',襄阳:'xiangyang',绍兴:'shaoxing',海州:'haizhou',中都:'zhongdu',信州:'xinzhou'
});

Object.assign(LATER_NAMES,{"红巾军（刘福通）":"hongjin","天完":"tianwan","周（张士诚）":"zhangzhou","方国珍":"fangguozhen","天完（陈友谅）":"chenyouliang","吴（朱元璋）":"zhuwu","宋（韩林儿）":"hansong","夏（明玉珍）":"yuzhen","明夏":"mingxia","陈友定":"chenyouding","元梁王":"liangwang","明":"ming","北元":"beiyuan","蒙古诸部与东察合台":"mongoliawest","哈密卫":"hami","交趾布政司":"jiaozhi","奴儿干都司":"nuergan"});
Object.assign(SITES,{"大都":"dadu","上都":"shangdu","汴梁":"bianliang","奉元路":"fengyuan","平江路":"pingjiang","集庆":"jiqing","武昌路":"wuchanglu","吉安路":"jianlu","济南路":"jinanlu","顺天府":"shuntian","北平府":"beiping","应天":"ytnanjing","西安":"xianfu","苏州":"suzhou","济南府":"jinanfu","开封府":"kaifengfu","南昌府":"nanchangfu","吉安府":"jianfu","淮安府":"huaian","徽州府":"huizhoufu","无锡":"wuxi","通州":"tongzhou","广州":"guangzhou"});

Object.assign(LATER_NAMES,{"明":"ming","哈密卫":"hami","奴儿干都司":"nuergan","蒙古诸部与东察合台":"mongoliawest","蒙古诸部与东察合台（分图）":"mongolian","乌思藏":"utsang","青海蒙古":"qhmg","后金":"jintwo","清":"greatqing","李自成部":"greatshun","张献忠部":"greatxi","南明":"southming","明郑":"zhengshi","三藩（合绘）":"sanphan","喀尔喀蒙古与准噶尔":"khalkha","西藏":"tibet","西藏（分绘）":"tibetlater","准噶尔汗国":"zungar","回部（大小和卓）":"khodja","太平天国":"taiping","阿古柏部":"yakub","伊犁一带":"iliwest"});
Object.assign(SITES,{"京师":"jingshi","天京":"tianjing","盛京":"shengjing","山海关":"shanhai","大同":"datong","贵阳府":"guiyang","福州府":"fuzhoufu","长沙府":"changshafu","桂林府":"guilinfu","台北府":"taibeifu","淮安府":"huaian","上海":"shanghai","天津府":"tianjinfu","赣州府":"ganzhoufu","安庆府":"anqingfu","曲阜":"qufu","泉州府":"quanzhoufu","拉萨":"lhasa","台湾府":"taiwanfu","湖州府":"huzhoufu","承德":"chengde","沈阳":"shenyang"},{惠州:'huiyuan',雷州:'leizhou',昌化军:'daner'});
Object.assign(CODES,LATER_NAMES,SITES);
Object.assign(GEOKEYS,LATER_NAMES,SITES);
const NAMES=Object.fromEntries(Object.entries(GEOKEYS).map(([k,v])=>[v,k]));
// Every button, including a place with no dated article, has an
// invertible URL. Earlier dynasty names keep their published addresses.
for(const [n,k] of Object.entries(GEOKEYS)){
 if(!/^[a-z]+$/.test(k)||NAMES[k]!==n)throw Error('图名地址不唯一或不可还原 '+n);
}
const COUNTRIES=Object.keys(CODES);
const PATHS={
 ...springCues,
 A403:['三家得到诸侯名分，晋就亡了吗？',
  {魏:['魏斯','受命者之名'],赵:['赵籍','受命者之名'],韩:['韩虔','受命者之名'],晋:['晋国的大夫','三家原属'],周:['周天子的任命','授命一方']}],
 A386:['田和受封，原来的齐君呢？',
  {齐:['齐康公安置在海边','旧君'],周:['周王正式承认','承认封号'],魏:['与魏侯在浊泽相会','相会者']}],
 A376:['三家受命与晋君失位，相隔多久？',
  {晋:['晋君失位','失位者'],韩:['韩哀侯','三家之一'],魏:['魏武侯','三家之一'],赵:['赵敬侯','三家之一']}],
 A353:['桂陵赢了，邯郸就回来了吗？',
  {魏:['邯郸当年已经降魏','受降'],赵:['赵国的邯郸','城被围'],齐:['齐国派田忌、孙膑等人救赵','出援']}],
 A350:['秦迁都，谁家要多交税？',{秦:['秦又迁都咸阳','迁都']}],
 A341:['魏太子即便打赢，又能多得什么？',
  {魏:['魏国太子申','太子被俘'],齐:['齐军在马陵获胜','马陵取胜'],韩:['韩国向齐国告急','告急一方']}],
 'Z01-C02':['王问一国之利，孟子为何说到家？',{魏:['見魏惠王','发问者王号']}],
 'Z01-C03':['谁能让天下归一？',{魏:['魏惠王薨','年条所叙王室']}],
 A316:['秦廷议蜀，两人各算什么账？',
  {秦:['秦廷议事','廷议'],蜀:['议取蜀','仅见于篇题','title'],周:['中原诸侯与周室','张仪所重']}],
 A314:['入了燕，齐王还在犹豫什么？',{齐:['齐军进入燕国','入境一方'],燕:['燕王哙身亡','境内之争']}],
 'Z01-C04':['五十天取胜，燕就该归齐吗？',{齐:['齊王問孟子','发问者'],燕:['燕民不悦','所问之民']}],
 A307:['改穿胡服，礼也跟着变了吗？',{赵:['赵武灵王亲自到公子成家中','王室议礼']}],
 A284:['进了临淄，齐国就全丢了吗？',
  {燕:['进入齐都临淄的是燕军','入城一方'],齐:['齐都临淄','国都失守'],赵:['赵王也把相印交给他','交相印']}],
 A279:['谁推举了田单，谁又去迎王？',{齐:['田单到莒迎回齐襄王','迎王'],燕:['燕军入齐时','回叙入齐']}],
 A278:['郢失守，楚王的年表就到此为止？',
  {秦:['秦在郢地设南郡','设郡'],楚:['楚王转向东北','迁往陈城']}],
 A260:['上党归了秦，百姓去了哪里？',
  {韩:['韩国上党郡守','前文献地'],秦:['秦军取得上党','得地'],赵:['当地人逃往赵国','居民所往'],齐:['向齐国求粟未果','求粟所向']}],
 A230:['去年献地，今年谁给新郡命名？',{秦:['秦为新郡取名颍川','命名新郡'],韩:['韩国向秦国献出','上年献地']}],
 A228:['城破以后，为什么还有一位代王？',
  {秦:['秦王政亲自来到邯郸','到邯郸'],赵:['赵王迁被俘','国君被俘'],代:['自立为代王','王号'],燕:['又与燕国联合','联合一方']}],
 A225:['魏亡，真能怪没用好一个人？',{魏:['魏王请降','请降'],秦:['秦接收其地','接收土地']}],
 A223:['同是俘获楚王，怎么差了一年？',{楚:['楚王负刍被俘','被俘之王'],秦:['秦王政二十四年','纪年所据']}],
 A222:['同一年被俘，两位王从哪里来？',
  {燕:['燕王喜退至辽东','离都'],赵:['赵公子嘉','公子所出'],代:['在代地称王','另立为王'],秦:['秦将王贲','俘王一方']}],
 A221:['天下已归秦，为何还要封王？',
  {秦:['秦王政召集群臣','召集群臣'],齐:['齐王建投降','齐王投降'],燕:['燕、齐、楚地遥远','所忧远地'],楚:['楚地遥远','所忧远地']}],
 report:['哪五个字让司马迁掩卷叹息？',{}],
 M3:['移民又运粮，百姓为何不见多？',{}],
 M5:['丢了七百里，百里能称王？',
  {齐:['東敗於齊','东败'],秦:['西喪地於秦','西失地'],楚:['南辱於楚','南受辱']}],
 X:['赵人、游齐、适楚，地名有何不同？',
  {赵:['荀卿，趙人','籍属'],齐:['游學于齊','游学'],楚:['荀卿乃適楚','所至'],秦:['李斯嘗為弟子，已而相秦','另述李斯']}]
};
for(const d of SELECTIONS)PATHS[d.key]=[d.question,d.paths];
const ledger=new Map();
for(const b of BOOK){
 const d=DOCS[b.id],items=PATHS[b.id];
 if(!items)throw Error('目录缺篇 '+b.id);
 const records={};
 for(let [n,[quote,label,tag]] of Object.entries(items[1])){
   const blocks=tag==='title'?[d.title]:d.body||[d.text||d.quote];
   const i=blocks.findIndex(t=>t.includes(quote));
   if(i<0||!CODES[n]||blocks.join('\n').split(quote).length!==2)throw Error('所涉国必须有精确引字 '+b.id+n);
   const start=blocks[i].indexOf(quote);
   records[n]={n,label,quote,block:i,start,end:start+quote.length,inTitle:tag==='title'};
 }
 ledger.set(b.id,{title:items[0],records});
}
const reg=b=>ledger.get(b.id);
