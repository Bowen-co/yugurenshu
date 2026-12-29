'use strict';
// Independent comments on seven sets of existing highlights. The prose never
// supplies an offset, place, date, chain of influence or reconstructed words.
const foldEssays={
 C684_before:[
  '曹刿说可以打仗，为什么又拦着击鼓？',
  '开战前、交战时和打赢以后，分开读。',
  '前一次，问的是百姓肯不肯跟着国君打仗。临阵这一次，问的是此刻该不该击鼓。至于齐军气竭的解释，传文把它放在战后。别把那段解释当成战场上的一席话。'
 ],
 C630:[
  '秦撤了兵，晋又为什么不追？',
  '一处是烛之武劝秦，一处是晋君答子犯。',
  '烛之武让秦伯去看两国之间还隔着谁。轮到晋君，眼前多了另一笔账，昔日秦伯帮过自己。子犯只留下了请求出击的记载，他怎样盘算，选段没有说。'
 ],
 C546:[
  '说到停战，韩宣子替谁担心？',
  '晋、齐各自商议。到宋人请赏，已换了场合。',
  '韩宣子先说兵祸落在小国身上，又说如果晋不肯停战，楚一答应，晋就要丢掉盟主之位。两层担心出现在同一次发言里。哪一句才是他的真心，凭这段文字分不出。子罕谈兵威，已是宋人请赏的时候。'
 ],
 C522A:[
  '同一个「和」字，谁在补谁的不足？',
  '同在昭公二十年，分读齐、郑两段。仲尼的话另见传文评论。',
  '晏子说君臣要能把不同的意见拿出来。仲尼评论郑国施政，宽过了用严，严过了又要用宽。同一个字，一处说君臣如何相处，一处说政令如何调节。两段没有写他们互相应答。'
 ],
 A314:[
  '齐军已经赢了，齐王还在问什么？',
  '前314年是编年位置。先列现代转述，再列古籍节选。问答实年未定。',
  '纪年稿交代齐军如何进入燕国。问答中的齐王从取胜的速度推想天意，孟子却要他看燕人接下来过得怎么样。选文里听得到齐王和孟子，听不到燕人自己回答。'
 ],
 H206:[
  '秦留下的东西，什么要收，什么要废？',
  '先看咸阳的图籍，再读还军霸上后的约法。',
  '收下簿册，才能知道关塞和户口。读到沛公说要废秦法，别漏了前面的「餘」字。史书把两件事写在这个年目下，中间有节略。不能据此推定萧何收图时就想到了后面的约法。'
 ],
 E208_camp:[
  '鲁肃两次说到去处，问的是谁的退路？',
  '在当阳见刘备，后来又同孙权说话。赤壁是下文的交战地。',
  '刘备说想投旧交，鲁肃要他改找能一同做事的人。轮到孙权，鲁肃又把自己和将军分开算，自己可以降曹，孙权往哪里去？这层区别要看说话的对象。后一场谈话发生在哪里，不能拿赤壁来填。'
 ]
};
// These four search terms are copied from, and constrained to, their own
// selection. The heading is an index, not another reconstructed passage.
const foldIndexWords={
 C684_before:['小惠','以情','三鼓','彼竭'],
 C630:['鄙遠','盟','請擊','不仁'],
 C546:['小國','盟主','吾民','兵威'],
 C522A:['同','其否','服民','以和'],
 A314:['印信','相争','天殃','燕民'],
 H206:['金帛','圖藉','抵罪','餘'],
 E208_camp:['有舊','自結','朝廷','所歸']
};
const fourMarks=['一','二','三','四'];
const foldPlan=new Map();
// Group a source once even when the excerpts were originally presented
// as two comparisons. Keep the real breaks. A new group is never joined.
for(const [y,pair] of rollsByYear){
 if(pair.length!==2)continue;
 const essay=foldEssays[pair[0].key],docs=[];
 if(!essay)throw Error('缺少合读边界 '+y);
 for(const l of pair){
   let doc=docs.find(d=>d.id===l.doc);
   if(!doc){
     doc={id:l.doc,l,rows:contextRows(l).map(r=>({r,cuts:[]})),cuts:[]};
     docs.push(doc);
   }else if(l.source!==doc.l.source)throw Error('合读底本不同 '+l.key);
   l.sides.forEach((v,i)=>{
     const pos=inPassage(l,v);
     const slot=pos&&doc.rows[pos.row];
     if(!slot||slot.r.end<v.end||slot.r.text.slice(pos.a,pos.z)!==v.quote)throw Error('合读不得穿过省略处 '+l.key);
     const q={l,i,v,pos};
     slot.cuts.push(q);doc.cuts.push(q);
   });
 }
 const sourceOrder=(a,b)=>a.v.block-b.v.block||a.v.start-b.v.start;
 let count=0;
 for(const d of docs){
   d.cuts.sort(sourceOrder);
   for(const {cuts} of d.rows){
     cuts.sort(sourceOrder);
     let end=-1;
     for(const q of cuts){
       if(q.pos.a<end||q.pos.z<=q.pos.a)throw Error('合读重叠 '+q.l.key);
       end=q.pos.z;q.no=count++;
       q.word=foldIndexWords[pair[0].key]?.[q.no];
       if(!q.word||q.v.quote.split(q.word).length!==2)throw Error('字眼与选段不合 '+q.l.key);
     }
   }
 }
 if(count!==4)throw Error('合读选段不全');
 foldPlan.set(y,{y,docs,pair,essay});
}

function fourLeaves(plan,whole=true){
 const {docs,pair}=plan;
 const tone=q=>pair.indexOf(q.l)===0?'pine':'clay';
 function anchor(q){
   const {l,i,v,no}=q;
   const [first,last]=v.quote.split(q.word);
   return `<mark data-cut="${no}" class="${tone(q)}" data-label="${fourMarks[no]}" data-leafkey="${l.key}" data-line="${i}" data-block="${v.block}" data-start="${v.start}" data-end="${v.end}">${esc(first)}<span>${esc(q.word)}</span>${esc(last)}</mark>`;
 }
 function gloss(q){
   const {v,l,i,no}=q;
   const label=esc(l.key==='C684_before'&&i?'鲁君与曹刿':v.label);
   return `<aside class="readingGloss ${tone(q)}" data-gloss="${no}">
     <button data-linekey="${l.key}" data-line="${i}" aria-label="详读第${fourMarks[no]}处，${label}，${rawTitle(l)}与白话"><b><span>${fourMarks[no]}</span>${label}</b><span>${wordmark(v.text)}</span></button>
     <div><button data-linekey="${l.key}" data-line="${i}">详读</button>
     <button data-cite="${l.key}" data-own="${i}" aria-label="第${fourMarks[no]}处的出处">出处</button></div></aside>`;
 }
 function page({r,cuts},i){
   let text='',offset=0;
   for(const q of cuts){
     text+=esc(r.text.slice(offset,q.pos.a))+anchor(q);
     offset=q.pos.z;
   }
   text+=esc(r.text.slice(offset));
   const line=`<p data-row="${i}" data-block="${r.block||0}" data-start="${r.start}" data-end="${r.end}">${text}</p>`;
   return (r.omit?'<div class="cutGap" aria-label="选段在此有省略">……</div>':'')+
     `<section class="foldRow${cuts.length?'':' plainRow'}">${line}${cuts.length?'<div class="glossGroup">'+cuts.map(gloss).join('')+'</div>':''}</section>`;
 }
 return docs.map(({l,cuts,rows},d)=>{
   const notice=l.source.body?'现代转述':l.source.contextId?'古籍节选 · 问答实年未定':'古籍节选';
   const name=headingOf(l);
   return `<section class="foldDoc" data-source="${l.doc}">
     <div class="docStart"><b>${esc(name)}</b><span>${notice}</span></div>
     ${whole?rows.map(page).join(''):cuts.map(q=>'<section class="foldRow briefCut"><p>'+anchor(q)+'</p>'+gloss(q)+'</section>').join('')}
    </section>`;
 }).join('');
}
function foldContent(plan){
 const {essay,docs}=plan;
 const index=docs.flatMap(d=>d.cuts).map(q=>`<button class="${q.l===plan.pair[0]?'pine':'clay'}" data-point="${q.no}" aria-label="定位第${fourMarks[q.no]}处，${esc(q.word)}"><span>${fourMarks[q.no]}</span>${esc(q.word)}</button>`).join('');
 return `<article id="fourLeaves">
   <div class="by">${docs.length===1?'同一选段':'同年编排，分列两段'}　·　研究候选</div>
   <h3>${esc(essay[0])}</h3>
   <p class="situate">${esc(essay[1])}</p>
   <div class="foldTools"><div class="foldIndex" role="group" aria-label="点字眼，在节选中定位">${index}</div>
   <button id="foldToggle" aria-controls="foldRows" aria-expanded="true">只看四处摘句</button></div>
   <div id="foldCaption">依选段次序排列　·　两色分属两则选文　·　旁注为编者白话</div>
   <div id="foldRows">${fourLeaves(plan)}</div>
   <details id="interpretFold"><summary>编者读法</summary><p>${esc(essay[2])}</p></details>
   <p class="smallprint">年条可含回叙或后评。仅据本机节选排列，首尾有节取，中间如有省略以「……」标出。点旁注看单则，出处可核到每处文字。</p>
 </article>`;
}
function wireFold(plan,paper,reveal){
 const root=$('fourLeaves'),rows=$('foldRows'),switcher=$('foldToggle');
 let entire=true;
 switcher.onclick=()=>{
   entire=!entire;
   switcher.setAttribute('aria-expanded',String(entire));
   switcher.textContent=entire?'只看四处摘句':'放回原段';
   $('foldCaption').textContent=entire?'依选段次序排列　·　两色分属两则选文　·　旁注为编者白话':'四处摘句，前后有节取　·　两色分属两则选文　·　旁注为编者白话';
   rows.innerHTML=fourLeaves(plan,entire);
   if(chosen!=null)locate(chosen);
   else paper.scrollTop=0;
   breathe(rows,[{transform:'translateY(-5px)',opacity:.42},{transform:'translateY(0)',opacity:1}],230);
 };
 let lit='',chosen=null;
 const chips=Array.from(root.querySelectorAll('[data-point]'));
 function locate(n){
   chosen=n;lit='';
   const item=rows.querySelector('[data-cut="'+n+'"]');
   const gloss=rows.querySelector('[data-gloss="'+n+'"]');
   if(!item)return;
   for(const chip of chips)chip.setAttribute('aria-current',String(chip.dataset.point===n));
   trace(item);
   const a=item.getBoundingClientRect(),b=gloss.getBoundingClientRect(),r=paper.getBoundingClientRect();
   const first=Math.min(a.top,b.top),last=Math.max(a.bottom,b.bottom);
   const pad=Math.min(Math.max(61,(r.height-(last-first))*.36),Math.max(65,r.height*.24));
   paper.scrollTop+=first-r.top-pad;
 }
 for(const chip of chips)chip.onclick=()=>locate(chip.dataset.point);
 function trace(target){
   const el=target?.closest?.('[data-gloss],[data-cut]');
   const val=el?.dataset.cut||el?.dataset.gloss||chosen||'';
   if(val===lit)return;
   lit=val;
   for(const chip of chips)chip.classList.toggle('inspected',chip.dataset.point===val);
   for(const el of rows.querySelectorAll('[data-gloss],[data-cut]')){
     el.classList.toggle('inspected',(el.dataset.cut||el.dataset.gloss)===val);
   }
 }
 // Scrolling to a picked line may send pointerover for a different
 // note sliding under the stationary cursor. Only a real move may preview.
 rows.onpointermove=e=>{if(e.pointerType==='mouse'&&(e.movementX||e.movementY))trace(e.target)};
 rows.onpointerleave=()=>trace(null);
 rows.onfocusin=e=>trace(e.target);
 rows.onfocusout=()=>trace(null);
 rows.onclick=e=>{
   const cut=e.target.closest('[data-cut]');
   if(!cut||!window.getSelection().isCollapsed)return;
   const gloss=rows.querySelector('[data-gloss="'+cut.dataset.cut+'"]');
   trace(cut);
   reveal(gloss,Math.min(128,paper.clientHeight*.28),true);
   gloss.querySelector('button').focus({preventScroll:true});
 };
 const after=root.querySelector('details');
 after.ontoggle=()=>{
   if(after.open&&root.isConnected)reveal(after,Math.min(100,paper.clientHeight*.25),true);
 };
}

// With the roll open the same short headings become seven direct
// landings. Reuse the chart's ordered label placement. Year dots keep
// their absolute positions, even where the headings need lateral space.
const pairHeadings=new Map([
 [684,['长勺','曹刿论战']], [630,['围郑','秦晋围郑']],
 [546,['弭兵','诸侯弭兵']], [522,['论和','齐郑论和']],
 [314,['取燕','齐军入燕']], [206,['入关','入关之后']],
 [1-208,['鲁肃','赤壁之前']]
]);
function joinCaptions(width,em){
 const long=width>=1160;
 const level=Math.min(width<320?13:width<440?14:width<710?16:21,Math.round(em));
 const room=Math.max(1,width-2),gap=width<410?6:width<770?9:14;
 let length=0;
 const labels=Array.from(pairHeadings,([y,names])=>{
   const keys=rollsByYear.get(y);
   if(!foldPlan.has(y)||keys.length!==2)throw Error('请核对合读年目');
   const tag=names[long?1:0],size=Math.ceil(level*(tag.length+.24));
   const offset=length+size*.5;length+=size+gap;
   return {double:true,x:(FIRST-y)*width/(FIRST-LAST),y,l:keys[0],offset,size,level,tag};
 });
 return fitStamps(labels,length,room,gap)||[];
}
