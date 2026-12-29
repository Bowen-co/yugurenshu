'use strict';
// Map index, in editorial order. Each row names a reading that actually
// opens from this name in that year. No year, coordinate or anchor is made
// from the words. The last field, when present, is a second complete phrase.
// Never slice text to fit. A missing year is deliberately unlettered.
const earlyInk=[
 ["C722","郑","庄公不急着管弟弟","郑伯说再等"],
 ["C720","周","王子去郑做人质","王子赴郑"],
 ["C720","郑","公子去周做人质","郑公子赴周"],
 ["C684","齐","连击三鼓"],
 ["C684","鲁","等齐军泄气","等士气散"],
 ["C656","齐","摆出大军示威","陈兵示威"],
 ["C656","楚","凭山河自守","凭险自守"],
 ["C656","蔡","遭到进攻"],
 ["C655","晋","借道虞国攻虢","借道伐虢"],
 ["C638","宋","已排好阵","已列阵"],
 ["C638","楚","还在渡河","正渡河"],
 ["C632","晋","退兵报恩"],
 ["C630","秦","隔着晋难管郑","隔晋难管郑"],
 ["C630","郑","杞子守城"],
 ["C630_jin","晋","子犯请攻秦军","子犯请战"],
 ["C628","秦","蹇叔劝阻远袭","蹇叔劝阻"],
 ["C628","郑","杞子传话"],
 ["C597","楚","胜了却不肯夸功","胜而不夸"],
 ["C597","晋","晋军战败","战败"],
 ["C546","晋","韩宣子怕小国受害","韩宣子忧小国"],
 ["C546","宋","子罕担心停战","子罕忧停战"],
 ["C546_qi","齐","怕失了人心","怕失民心"],
 ["C542","郑","子产不拆乡校","郑不拆乡校"],
 ["C536","郑","把刑法铸出来","郑铸刑书"],
 ["C522A","齐","晏子拿调汤作比","晏子说调汤"],
 ["C522B","郑","宽和严要互补","郑论宽严"],
 ["C513","晋","把刑法铸上鼎","铸刑鼎"],
 ["C500","鲁","孔丘护住国君","孔丘护君"],
 ["C500","齐","有人想劫鲁君","拟劫鲁君"],
 ["C482","吴","按周室排长幼","论周室"],
 ["C482","晋","按姬姓排先后","论姬姓"],
 ["C481","鲁","鲁君自认兵弱","自认兵弱"],

 ["A403","周","天子封三家","封三家"],
 ["A386","齐","旧君住在海边","旧君在海边"],
 ["A386","周","承认田和的封号","承认田和"],
 ["A376","魏","与韩赵瓜分晋地","韩赵魏分晋"],
 ["A353","齐","桂陵胜魏"],
 ["A353","赵","邯郸尚未归还","邯郸已降魏"],
 ["A353","魏","受降后战败"],
 ["A350","秦","合并乡邑设县","合乡设县"],
 ["A341","魏","太子被俘"],
 ["A341","齐","马陵取胜"],
 ["A341","韩","向齐求援"],
 ["Z01-C02","魏","惠王先问利","惠王问利"],
 ["Z01-C03","魏","孟子谈一统","谈一统"],
 ["A316","秦","商议攻取蜀地","商议取蜀"],
 ["Z01-C04","齐","齐王想取燕","想取燕"],
 ["Z01-C04","燕","要看燕人愿不愿","燕人愿意吗"],
 ["A307","赵","换胡服引争议","改穿胡服"],
 ["A284","齐","临淄失守"],
 ["A284","燕","带走齐国祭器","带走祭器"],
 ["A279","齐","即墨人推举田单","即墨推田单"],
 ["A278","楚","楚王退到陈","王退到陈"],
 ["A278","秦","在郢地设南郡","设南郡"],
 ["A260","秦","得到上党土地","得上党地"],
 ["A260","赵","上党人逃来"],
 ["A260","齐","赵国来求粮","赵来求粮"],
 ["A230","秦","设颍川郡"],
 ["A228","秦","俘获赵王"],
 ["A228","代","公子嘉另立为王","公子嘉称王"],
 ["A225","秦","接收魏地"],
 ["A223","秦","俘楚王记载差一年","俘王记年不一"],
 ["A222","秦","俘获燕代两王","俘燕代二王"],
 ["A221","秦","封王还是设郡","封王或设郡"],

 ["Q213","秦","李斯请焚书"],
 ["Q209","蕲县","戍卒起兵"],
 ["Q208","秦","重罚下百姓更怕了","百姓更怕了"],
 ["H206","咸阳","萧何先收图籍","萧何收图籍"],
 ["H206_law","汉王","沛公约法三章","约法三章"],
 ["H202","洛阳","群臣说守得住","群臣说可守"],
 ["H202","长安","皇帝在此定都","后来定都"],
 ["H187","汉","吕家封王之争"],
 ["H167","长安","缇萦的父亲被囚","父亲被囚"],
 ["H167","汉","缇萦上书救父","缇萦救父"],
 ["H156","汉","打三百改打两百","笞三百改二百"],
 ["H154","汉","晁错主张早削藩","晁错劝削藩"],
 ["H144","汉","竹杖得削平竹节","削平竹节"],
 ["H127","汉","封地分给众子","封地再分"],
 ["H081","汉","盐铁该由谁来管","盐铁之争"],
 ["H033","汉","侯应反对撤兵","侯应劝留兵"],
 ["H033","敦煌","单于请守到这里","请守到这里"],
 ["X009","新朝","王田不许卖","禁卖王田"],
 ["X012","新朝","王田又准卖了","准卖王田"],
 ["E025","东汉","部下劝刘秀称帝","劝刘秀称帝"],
 ["E039","东汉","查田文书上的怪话","文书上的怪话"],
 ["E041","东汉","治国想用个柔字","以柔治国"],
 ["E073","东汉","班超要冒险一试","班超要冒险"],
 ["E076","东汉","陈宠请从宽办案","陈宠劝宽刑"],
 ["E102","东汉","班超想活着回关内","班超求归"],
 ["E110","东汉","夜里有人送金","深夜送金"],
 ["E169","东汉","范滂不肯逃走","范滂拒逃"],
 ["E190","洛阳","杨彪反对弃旧都","杨彪劝留"],
 ["E190","长安","董卓想迁来","拟迁都"],
 ["E190","董卓","主张西迁"],
 ["E192","曹操","毛玠劝他积粮","毛玠劝积粮"],
 ["E192","长安","使者想借道前往","想借道去"],
 ["E208","孙权","有人劝降曹","劝降曹"],
 ["E208_camp","当阳","鲁肃见刘备","长坂相见"],
 ["E208","曹操","写信给孙权","致书孙权"],
 ["E208_camp","刘备","想去投奔吴巨","想投吴巨"],
 ["E213","曹操","恢复肉刑的提议","议复肉刑"],
 ["W220","魏（220）","新帝想改历法","新帝议改历"]
];

const earlyPages=new Map();
for(const [key,n,phrase,small]of earlyInk){
 const l=byKey(key);
 if(!l?.names.includes(n)||!reg(l.book).records[n]||!isPresent(n,l.year)||focusHere(n,l.year)?.leaf.key!==key)
   throw Error('短题缺当年选文或图名 '+key+' '+n);
 let entry=earlyPages.get(l.year);
 if(!entry)earlyPages.set(l.year,entry={key:'free/'+l.year,words:{},small:{},ids:{},newer:true});
 if(!phrase||entry.ids[n])throw Error('同地同年只题一次 '+key+' '+n);
 entry.words[n]=phrase;
 entry.ids[n]=key;
 if(small)entry.small[n]=small;
}

// Additional space never creates another historical association. These
// variants belong only to the single year and the same named caption.
const shortLater={
 K249:{许昌:'建议来调兵'}, K260:{曹魏:'魏帝出讨'}, K280:{西晋:'吴主请降'},
 K301:{西晋:'催流民启程'}, K304:{西晋:'荆州分田'}, K307:{西晋:'王导请人'},
 K311:{汉赵:'迁都之争'}, K317:{建康:'称晋王'},
 K356:{东晋:'降民迁江汉'}, K364:{东晋:'按住处入籍'},
 K365:{前燕:'想赦守将'}, K389:{东晋:'请就地入籍'},
 K410:{东晋:'韩范劝留人'}, K417:{洛阳:'议迁都'}, K418:{东晋:'守将相杀'}
};
function captionDetails(el,n,data,openKey){
 const k=openKey||data.ids?.[n]||data.key;
 el.dataset.sourceKey=k;
 el.priority=Object.keys(data.words).indexOf(n);
 if(el.country.printLevel===2){
   const lines=data.pair[n]||[data.words[n]];
   el.unfit=lines.some(t=>[...t.replace(/\s+/gu,'')].length>8);
   return;
 }
 el.long=data.words[n];
 const brief=data.small?.[n]||shortLater[k]?.[n];
 if(brief&&brief!==el.long&&[...brief].length<=[...el.long].length)el.brief=brief;
}
function measureLegends(captions,key){
 if(!captions.some(k=>k.size!==key))return;
 // One layout for all long readings, one for the handwritten alternatives.
 // No font changes, substring truncation or measuring with a substitute font.
 for(const el of captions){
   el.hidden=false;
   if(el.long&&el.textContent!==el.long)el.textContent=el.long;
 }
 for(const el of captions){
   const r=el.getBoundingClientRect();
   el.dim=[Math.ceil(r.width),Math.ceil(r.height)];el.size=key;
 }
 const more=captions.filter(el=>el.brief);
 for(const el of more)el.textContent=el.brief;
 for(const el of more){
   const r=el.getBoundingClientRect();
   el.small=[Math.ceil(r.width),Math.ceil(r.height)];
 }
}
// There is no animation or reflow on hover. All potential footprints
// have been tested. Revealing a reserved line never moves a name or a dot.
function revealLetter(captions,n){
 for(const el of captions){
   const on=n===el.dataset.area;
   el.classList.toggle('present',on);
   el.classList.toggle('quiet',!!el.reserved&&!on);
 }
}
// A line that is closer to a different printed name is a false cue,
// even if there is no collision. An alternative that names its own
// place can still be used if it fits and the join is short and clear.
function ownsWord(c,word,box,names){
 if(!word||word.includes(c.dataset.area))return true;
 const [x,y,w,h]=box,cx=x+w/2,cy=y+h/2;
 const dist=r=>(cx-r[0]-r[2]/2)**2+(cy-r[1]-r[3]/2)**2;
 const seat=c.country.seat,d=dist(seat);
 for(const r of names)if(r!==seat&&dist(r)<d+1)return false;
 return true;
}
function letterGaps({captions,pen,avoid,occupied,test,room,height,unit,z,over,focus}){
 const wide=room>=760&&height>=460;
 const close=z>=1.32&&unit>=19&&height>=260&&room>=355;
 const quota=close?3:!focus&&(height<183||room<295)?1:2;
 const list=captions.slice().sort((a,b)=>Number(b.dataset.area===focus)-Number(a.dataset.area===focus)||
   b.country.printLevel-a.country.printLevel||a.priority-b.priority);
 let displayed=pen.size;
 for(const c of list){
   c.reserved=false;
   if(pen.has(c))continue;
   c.hidden=true;
   if(c.unfit||c.country.hidden||height<109)continue;
   const [i,j,a,b]=c.country.seat,middle=i+a/2;
   const options=[[c.long,c.dim]];
   if(c.small)options.push([c.brief,c.small]);
   // Protect a line of dialogue, a dated seal or a small neighbouring
   // name before adding a secondary reading. The edge of a line can be
   // a little off-centre but its anchor must remain under the same word.
   let chosen=null,weight=Infinity;
   for(const [word,[u,v]]of options){
     const compact=word&&word===c.brief;
     const charLimit=wide||close?8:6;
     if(word&&[...word].length>charLimit)continue;
     const limit=c.dataset.area===focus?Math.min(room*.38,Math.max(88,height*.7)):Math.min(room*(wide?.19:.3),height*.57);
     if(u>limit)continue;
     const gap=height<235?1:2;
     const shift=Math.floor(Math.min(32,Math.max(0,u*.35)));
     const x0=Math.round(middle-u/2);
     const penalty=compact?(c.long.length>charLimit?0:wide||close?12:6):0;
     for(const sign of [1,-1]){
       const y=sign>0?j+b+gap:j-gap-v;
       const base=penalty+(sign<0?5:0);
       if(base>=weight)continue;
       for(let dx=0;dx<=shift&&dx+base<weight;dx+=2){
         for(const offset of dx?[dx,-dx]:[0]){
           const x=x0+offset,box=[x,y,u,v];
           if(test(x,y,u,v,.75)||!ownsWord(c,word,box,occupied))continue;
           let tight=0;
           const margin=close||wide?6:4;
           for(const r of avoid){
             if(r===c.country.seat)continue;
             const [l,t,w,h]=r;
             const distance=Math.max(l-x-u,x-l-w,t-y-v,y-t-h);
             if(distance<margin)tight=Math.max(tight,margin-distance);
           }
           if(tight>margin-2)continue;
           const cost=dx+base+tight*3;
           if(cost<weight){weight=cost;chosen={word,box}}
         }
       }
     }
   }
   if(!chosen&&height>=220)chosen=insetWord(c,options,test,avoid,occupied,wide);
   if(!chosen)continue;
   const {box,word,rule,joins}=chosen;
   c.classList.toggle('inset',!!rule);
   if(rule){
     avoid.push(...joins);
     c.style.setProperty('--length',rule[2]+'px');
     c.style.setProperty('--join',`translate(${rule[0]}px,${rule[1]}px) rotate(${rule[3]}rad)`);
   }
   if(word&&c.textContent!==word)c.textContent=word;
   c.seat=box;
   c.style.transform=`translate(${box[0]}px,${box[1]}px)`;
   c.hidden=false;
   c.reserved=displayed>=quota;
   if(!c.reserved)displayed++;
   avoid.push(box);
 }
 revealLetter(captions,over);
}

// A short diagonal join is possible when two small states bracket the
// vertical column. It begins at the edge of a printed name and ends at
// the type. It has no arrow, dot or geographical point. Test the entire
// join against names and rings, and never join a word to a second place.
function insetWord(c,options,gapTest,avoid,occupied,wide){
 if(!c.long||c.country.site)return;
 const seat=c.country.seat,[i,j,w,h]=seat;
 const [word,[a,b]]=options.at(-1);
 if(!word||[...word].length>6||a>Math.min(b*4.6,wide?160:90))return;
 let winner,price=Infinity;
 for(const up of [-1,1])for(const side of [1,-1]){
   const x0=Math.round(i+w*(.5+.28*side)),y0=up<0?j:j+h;
   for(const [d,t] of [[9,8],[14,9],[12,15],[10,20],[18,14],[16,21],[22,18],[19,26],[26,23]]){
     const density=wide?Math.max(1,Math.min(1.65,b/21)):1;
     const run=Math.round(d*density),rise=Math.round(t*density);
     const endX=x0+side*run,endY=y0+up*rise;
     const x=Math.round(endX-a*(side>0?.18:.82)),y=up>0?endY:endY-b;
     const length=Math.hypot(run,rise),priceHere=length+(up<0?0:2);
     if(priceHere>=price||gapTest(x,y,a,b,4)||!ownsWord(c,word,[x,y,a,b],occupied))continue;
     const joins=[];
     let free=true;
     for(let k=2;k<=rise;k+=2){
       const l=x0+side*k*run/rise,r=y0+up*k;
       if(avoid.some(box=>box!==seat&&l>=box[0]-2&&l<=box[0]+box[2]+2&&r>=box[1]-2&&r<=box[1]+box[3]+2)){free=false;break}
       joins.push([l-1,r-1,2,2]);
     }
     if(!free)continue;
     winner={word,box:[x,y,a,b],rule:[x0-x,y0-y,length,Math.atan2(up*rise,side*run)],joins};price=priceHere;
   }
 }
 return winner;
}

// Sample the engraved shape, never the screen or underlying pixels.
// White Song lettering is hard to read beyond a narrow state. Where
// most of a line lies on the paper use dark ink and a light contour.
// A colour change is purely typographic and has no political meaning.
const darkPaths=new WeakMap();
function letterInk(captions,states,x0,y0,u,pigments){
 if(!captions.length||!window.Path2D)return;
 const paths=[];
 for(const g of states.children){
   if(!Object.hasOwn(pigments,g.dataset.country)||g.classList.contains('faint'))continue;
   if(!darkPaths.has(g))darkPaths.set(g,{path:new Path2D(bzStroke(g).getAttribute('d')),rule:g.getAttribute('fill-rule')||'evenodd'});
   paths.push(darkPaths.get(g));
 }
 const pen=letterInk.context??=document.createElement('canvas').getContext('2d');
 if(!pen)return;
 for(const c of captions){
   if(c.hidden||!c.seat||c.classList.contains('inCity'))continue;
   const [x,y,w,h]=c.seat;
   const dark=[.10,.30,.5,.70,.9].reduce((count,f)=>{
     const east=(x+f*w-x0)/u,north=(y+h*.52-y0)/u;
     return count+Number(paths.some(p=>pen.isPointInPath(p.path,east,north,p.rule)));
   },0);
   c.classList.toggle('onPaper',dark<4);
 }
}

// When a marginal gloss is revealed, the narrow strip of space separating
// it from its owner is still part of the same mouse movement. Do not pass
// that intermediate sample to a different shape underneath. A visible name,
// button or a separate caption always takes precedence. No delayed hover.
function acrossSpace(line,x,y){
 const a=line.country.seat,b=line.seat;
 if(!a||!b)return false;
 const [high,low]=a[1]<b[1]?[a,b]:[b,a];
 const edge=high[1]+high[3],distance=low[1]-edge;
 if(distance<=0||y<edge-1||y>low[1]+1)return false;
 const t=clamp((y-edge)/distance,0,1);
 const left=high[0]*(1-t)+low[0]*t;
 const right=left+high[2]*(1-t)+low[2]*t;
 return x>=left-3&&x<=right+3;
}
