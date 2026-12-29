'use strict';
// Each short line is an editorial title, tied to one identified reading.
// Keep the old questions in its notes and search index, never as the heading
// on the map or on the unfolded timeline.
const headlines={
 C722:'趁早管，还是等他自败',
 C720:'互换人质，君子仍忧失信',
 C684:'曹刿等到了第三鼓',
 C684_before:'出战之前，先说断案',
 C656:'齐侯夸兵，屈完说德',
 C655:'虞君信宗亲，宫之奇忧唇齿',
 C638:'宋公要等楚军列阵',
 C632:'说兵「老」，也说理亏',
 C630:'灭掉郑国，壮大的是晋',
 C630_jin:'晋君不肯追击盟友',
 C628:'郑有内应，秦有远路',
 C597:'楚王不肯拿胜仗夸功',
 C546:'罢兵对小国的两种意义',
 C546_qi:'议和也怕落在人后',
 C542:'子产要留下批评他的地方',
 C536:'子产急于救时，叔向怕人争讼',
 C522A:'君说行，臣要说哪里不行',
 C513:'刑书上了鼎，仲尼担心大夫失威',
 C500:'夹谷会上，孔丘以礼挡兵',
 C482:'吴晋争先，各排一套辈分',
 C481:'孔子把齐人的不服也算上了',
 A403:'三家受命为诸侯',
 A386:'新齐侯受命，旧君仍在',
 A376:'受命二十七年后，另记分晋',
 A353:'胜在桂陵，邯郸尚未归赵',
 A350:'并乡为县，催人分家',
 A341:'太子出征，胜负两难',
 'Z01-C02':'梁王问利，孟子说争',
 'Z01-C03':'孟子把人心系在少杀人上',
 A316:'张仪看中原，司马错看蜀',
 A314:'燕王交出官印之后',
 'Z01-C04':'齐王看战果，孟子看燕人',
 A307:'胡服与旧礼',
 A284:'临淄已失，即墨仍守',
 A279:'从守即墨到迎齐王',
 A278:'秦在郢置郡，楚王去了陈',
 A260:'秦得上党，百姓奔赵',
 A230:'韩地有了新郡名',
 A228:'赵王被俘，又立代王',
 A225:'魏国之亡，一人之力',
 A223:'两处记载差了一年',
 A222:'离了旧都，王号还在',
 A221:'远方的郡县和皇子',
 Q213:'李斯要烧书，子鱼想藏书',
 H206:'众人分财物，萧何收图籍',
 H202:'同一个洛阳，两种险',
 H187:'当廷争辩与日后守约',
 H154:'削地之争，也争早晚',
 H127:'多封几个儿子，王国小了',
 H081:'盐铁之利，民生与边防',
 H033:'撤兵容易，重修难',
 X009:'从三十税一说到王田',
 X012:'王田又准卖了',
 E025:'仗还没打完，先定名号',
 E039:'查田亩，偏有两郡不能问',
 E041:'一个「柔」字，从性情到治国',
 E073:'先冒险，还是先商量',
 E102:'只求活着过玉门',
 E110:'夜深无人，杨震却说四知',
 E169:'范滂不愿再连累一人',
 E190:'迁都长安，各有忧惧',
 E192:'奉天子也得有军粮',
 E208:'同是降曹，退路各异',
 E208_camp:'当阳路上，故人与新盟',
 W220:'换了皇帝，议起岁首'
};
for(const c of THREE)headlines[c.key]=c.headline;
function editionHeadline(l){
 return weights.get(l.key)?.title||headlines[l.key]||l.question;
}
for(const l of annual)if(!editionHeadline(l)||!weights.has(l.key)&&!Object.hasOwn(headlines,l.key))throw Error('标题缺失 '+l.key);

// Titles are added after the old index has been constructed. The source
// rows (and the offsets of retained words in them) are never re-numbered.
for(const {l,pieces} of queryIndex){
 for(const s of [editionHeadline(l),weights.get(l.key)?.mark]){
   if(s&&!pieces.some(p=>p.s===s))pieces.push({type:'短题',s,row:-1,r:concordanceText(s)});
 }
}
const additionalPages=Array.from(margins,([id,m])=>{
 const cut=measureCuts[id],names=essayNames[cut.k];
 const owner=studyDates.find(e=>e.cites.includes(id));
 if(!owner&&!['rites','law','many'].includes(id))throw Error('缺页 '+id);
 return {id,owner,title:m.title,names,terms:[...names,m.title,cut.text,m.plain].map(token)};
});
function studySearch(q){
 const studyLink=(button,info,label)=>`<button class="entry" ${button}><span><small>${info}</small><b>${esc(label)}</b></span>${icon('book')}</button>`;
 if(!q)return '';
 const key=onEssay(current())?.key||'H167';
 const results=[];
 if([essayKey,'轻刑','刑罰','刑罚','肉刑','教化','法家','儒家','法和礼','法与礼','改过'].some(t=>token(t).includes(q))){
   results.push(studyLink('data-whole-study="'+key+'"','沿年读 · 先秦至汉末',essayKey));
 }
 if(['平台','申诉','骑手','算法','停派','外卖','接单','派单','限单','放到今天'].some(t=>token(t).includes(q)))results.push(studyLink('data-today="'+key+'"','放到今天 · 假想情境','停派一天和每天减半'));
 const taken=new Set();
 for(const row of additionalPages){
   const {owner,title,names,terms,id}=row;
   const k=owner?.key||names[0];
   if(taken.has(k)||!terms.some(t=>t.includes(q)))continue;
   taken.add(k);
   const tag=owner?'data-journal="'+owner.key+'"':'data-schools="'+key+'"';
   const when=owner?displayYear(owner.l.year)+'条':'未系年';
   results.push(studyLink(tag+' data-jump-cut="'+id+'"','刑罚的轻重 · '+names[0]+' · '+when,title));
 }
 return results.length?'<div class="studyResults">'+results.join('')+'</div>':'';
}
