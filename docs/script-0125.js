'use strict';
const atlasURL='https://github.com/DeanChensj/jiangshan-map/tree/f341db2a821b16b02c28665a3b1b9c9bda09c9ce';
const wyp=r=>'https://github.com/kanripo/KR2b0007/blob/'+r.meta.commit+'/'+r.meta.file;
function rangeSource(r,v){
 const lines=v.a===v.z?'第 '+v.a+' 行':'第 '+v.a+'–'+v.z+' 行';
 return v.first+(v.first===v.last?'':' 至 '+v.last)+' · '+outside(wyp(r)+'#L'+v.a+(v.z===v.a?'':'-L'+v.z),lines);
}
// File rows, not the position on a wrapping screen. Count original
// characters, including supplementary-plane characters, once each.
function excerptRows(run,quote){
 const n=run.text.indexOf(quote);
 if(!run.ends)return run;
 if(n<0||!quote||n!==run.text.lastIndexOf(quote))throw Error('句子超出所选原段或重现');
 const count=s=>[...s.replace(/[、，。！？]/g,'')].length;
 const begin=count(run.text.slice(0,n)),length=count(quote);
 const at=i=>run.ends.find(e=>e[0]>i);
 const left=at(begin),right=at(begin+length-1);
 if(!length||!left||!right)throw Error('缺行号');
 return {a:left[1],z:right[1],first:left[2],last:right[2]};
}
function localContext(l,id){
 const r=l.source.river,pick=folios[id];
 if(!r||!id||!Object.hasOwn(folios,id)||pick[0]!==l.key)return '';
 const [,name,quote]=pick,run=r.loc.find(t=>t.text.includes(quote));
 if(!run?.ends)return '';
 const n=run.text.indexOf(quote),w=excerptRows(run,quote);
 const title=run.text===quote?'刚才读到的原句':'把这句话放回原段';
 return `<section class="actualLine" data-original="${id}"><h4>${title}</h4>
   <p lang="zh-Hant">${esc(run.text.slice(0,n))}<mark>${esc(quote)}</mark>${esc(run.text.slice(n+quote.length))}</p>
   <small>${esc(name)}　${rangeSource(r,w)}</small>
   ${w.a===run.a&&w.z===run.z?'':`<small>本段节选　${rangeSource(r,run)}</small>`}
   </section>`;
}
function pointRecord(n,p,y){
 const v=siteList(p,y).find(t=>t.ancient===n);
 if(!v)return '';
 if(v.tide)return tidePoint(v);
 const dynasty={xijin:'西晋',dongjin:'东晋十六国',nanbei:'南北朝',sui:'隋',tang:'唐',wudai:'唐梁之际'}[v.dynasty]||v.dynasty;
 const showTime=[v.appear&&v.appear+'年起标出',v.vanish&&v.vanish+'年起不再标出'].filter(Boolean).join('，');
 const record=v.line&&['xijin','dongjin','nanbei','sui','tang','wudai'].includes(v.dynasty)?
   outside(atlasURL.replace('/tree/','/blob/')+'/'+RIVER.path+'#L'+v.line,'地点表第 '+v.line+' 行'):'地点表第 '+(v.index+1)+' 项';
 const place=v.atPort?(v.sourceName!==n?'地点表作“'+v.sourceName+'”。'+(n==='成都'?'借表中益州概位对读成都，与同表隋段第'+v.compareLine+'行成都坐标一致。':'图中简作“'+n+'”。'):'')+'只借地点表辨认大致方位，不能反推当年城墙、谈话处或开工地点。':n==='大兴'?'图录把这里标作大兴，和前一时期长安给的是同一组概略坐标。两座城相距多远，从这张图看不出来。582年十二月命名，583年才有迁入的记载。':n==='姑孰'?'齐和帝在这里让位，后来仍住在这里。另记的登基地点只写“南郊”，不能靠这个点推定。':n==='蕲县'?'原文作「蘄」，只供按同名查图。':n==='赤壁'?'图录以这个名字标点，不能由此确定古战场，更不能定位战前的谈话。':n==='当阳'?'这里只查当阳，不把长坂精确定位到这个点。':'这里用同名点帮你找地方，不能确定古城范围或发言地点。';
 return `<p><b>图录地名 · ${n}</b>　${place}${v.readingYears?'本书只在'+v.readingYears.join('、')+'年标出这个名字，便于查找选文。':''}</p>
 <p class="smallprint">江山时序 · ${dynasty} · ${record}　${v.coord[0]}° E，${v.coord[1]}° N。${showTime?'图录从'+showTime+'。':''}小数位沿用图源，不表示定位精度。</p>`;
}
function blocks(d){return d.body||[d.text||d.quote]}
function headingOf(l){
 const d=l.source;
 return d.river?'《资治通鉴》'+d.title:d.spring?d.title:d.body?(d.id==='A316'?'本书早期摘意 · ':'《战国新作》纪年稿 · ')+d.title:d.quote?'《史记》孟子荀卿列传序':d.contextId?sourceName(l.book)+' · '+d.caption:d.title||'《史记》荀卿传文';
}
// Only offer the exact jump when a printed name comes from a retained
// run. Titles and omitted passages must not light up a nearby sentence.
function inPassage(l,r){
 if(!r||r.inTitle)return null;
 const runs=contextRows(l);
 const row=runs.findIndex(s=>(s.block||0)===r.block&&s.start<=r.start&&r.start<s.end);
 if(row<0||r.end<=r.start)return null;
 // A single excerpt can straddle two printed paragraphs. Never bridge an
 // ellipsis, a new source block, a missing character or a repeated passage.
 const v=runs[row],a=r.start-v.start,z=r.end-v.start;
 let run=v;
 for(let i=row+1;run.end<r.end;i++){
   const next=runs[i];
   if(!next||next.omit||(next.block||0)!==r.block||next.start!==run.end||next.end<=run.end)return null;
   run=next;
 }
 return blocks(l.source)[r.block]?.slice(r.start,r.end)===r.quote?{l,row,a,z}:null;
}
function whyPlace(l,n,link=false){
 const d=l.source,r=reg(l.book).records[n];
 if(!r)return '';
 const point=d.spring?roleSource(n,r,l.book.first):!link&&d.river?pointRecord(n,plate(l.year),l.year):'';
 const label=`<b>${esc(n)} · ${esc(r.label)}</b>`;
 if(link&&inPassage(l,r))return `<section class="locator">
   <p>${label}</p>
   <button class="inText" data-place="${esc(n)}" data-reading="${l.key}" aria-label="看${esc(n)}在${rawTitle(l)}中的这一句">
   <span class="lineQuote">${esc(r.quote)}</span><b>看${rawTitle(l)}</b></button>${point}</section>`;
 return `<p>${label}　${esc(r.quote)}${r.inTitle?d.river?'（卷中纪名）':'（在篇题中）':''}</p>`+point;
}
function notesFor(l){
 const d=l.source;
 return d.spring?(SPRING[l.doc].site+' '+d.caution):d.caution||d.limits?.map(v=>v.limit).join(' ')||d.editing;
}
function locationFor(l,side){
 const d=l.source;
 if(d.river){
   const v=d.river.ranges.find(x=>x.start<=side.start&&x.end>=side.end);
   if(!v)throw Error('引句跨越省略 '+l.key);
   return rangeSource(d.river,excerptRows(v,side.quote));
 }
 if(d.spring){
   const m=ANNALS.books[d.spring.vol],v=d.spring.ranges[side.unit],src=pinned('kr',m);
   return `${v.section} · ${outside(src.link+'#L'+v.a+'-L'+v.z,'第 '+v.a+'–'+v.z+' 行')}`;
 }
 if(d.body)return '纪年转述 · 第 '+(side.block+1)+' 段';
 if(KX.has(l.doc))return KX.page(l.doc);
 return '见本段出处';
}
function citationFor(l,pair,selected,clue=null,cutId=''){
 const comparisonNote=pair?comparison(l,byKey(pair)):null;
 const cut=comparisonNote&&(comparisonNote.left.l===l?comparisonNote.left:comparisonNote.right);
 const pos=Number.isInteger(selected)?l.sides[selected]:cut?.anchor;
 const register=(r,title,cls)=>`<div class="register ${cls}"><b>${esc(title)}</b>　${locationFor(l,r)}
    <p>${esc(r.quote)}</p><small>本地选段 ${l.doc} · 第 ${r.block+1} 段 第 ${r.start+1}–${r.end} 字</small></div>`;
 const focus=pos?register(pos,'两处并读时引用的'+(l.book.raw?'原句':'转述'),'cutSource'):'';
 const context=pos&&clue?register(clue.extra,clue.label,'extraSource'):'';
 const d=l.source,sides=l.sides;
 let text='';
 if(d.river){
   const r=d.river;
   text=`<h4>核对卷次与年目</h4>
   <p>司马光等《資治通鑑》，漢籍リポジトリ Kanripo · KR2b0007 · WYG。${ccShare()}。摘录正文，略去音注，合行并加标点。省略处标「……」，首尾也有节取。</p>
   ${r.year>=581?articleHead(r):`<p>${outside(wyp(r)+'#L'+r.j,r.reign+' · 年目见第 '+r.j+' 行')}。年轴按年目换算到${displayYear(l.year)}。年条中的回述、书信和议论未必发生在该年。</p>`}
   ${otherProof(r)}<details><summary>全部节选的页签和行号</summary>${r.ranges.map(v=>`<div class="register"><small>${rangeSource(r,v)}</small><p>${esc(v.text)}</p></div>`).join('')}</details>
   <p class="digest">${r.meta.file}<br>版本　${r.meta.commit}<br>整卷 SHA-256　${r.meta.sha256}</p>`;
 }else if(d.spring){
   const r=d.spring,src=pinned('kr',ANNALS.books[r.vol]);
   text=`<p>漢籍リポジトリ Kanripo，KR1e0001《春秋左傳》，tls 本。${ccShare()}。合并行文，去掉技术标识。段间省略处以「……」标出。首尾亦有节选。</p>
   <p>${esc(src.file)}　${outside(src.link+'#L'+r.header[0],r.header[1]+' · 第 '+r.header[0]+' 行')}</p>
   <p class="digest">${src.rev}<br>SHA-256　${ANNALS.books[r.vol].sha256}</p>
   ${eventCol(r)}${pointCol(POS[SPRING[l.doc].scene])}`;
 }else if(d.body){
   text=`<p>${d.id==='A316'?'本书早期摘意':'《战国新作》本地纪年稿'}〈${esc(d.title)}〉。这里读的是现代转述。网页上的正文未随书抄录。</p>${syExtract(d.id)}<h4>原稿所列书目</h4>${d.refs.map(r=>`<p>${outside(r.url,r.title)}<br>${esc(r.locator)}</p>`).join('')}`;
  }else if(KX.has(l.doc)){
   text=KX.card(l.doc);
   if(d.evidence?.length)text+=`<details class="kxEvidence"><summary>逐句回查 · ${d.evidence.length} 处</summary>${d.evidence.map(e=>`<div class="register">
    <small>${outside(e.url,e.citation)}</small><p lang="zh-Hant">${esc(e.quote)}</p><small>${e.locator.spans.map(([n,a,b])=>esc('第 '+n+' 行 · 第 '+(a+1)+(b===a+1?'':'–'+b)+' 字')).join('　')}</small></div>`).join('')}</details>`;
 }
 const focused=localContext(l,cutId);
 const status='<div class="by imprint"><span>研究候选</span><span>原文与编者说明</span></div>';
 if(focused&&JIN.has(l.key))return `<div class="citations">${status}<h3>${esc(headingOf(l))}</h3>${focused}
   ${cutId==='kinship'||cutId==='generals'?'<p>开头一个“初”，是往回叙事。409年是这段文字所在的年条，王镇恶来投的确切年份未标。</p>':''}
   ${text}
   <p class="smallprint">白话和标点由编者所加，底本外链需联网。</p>
   <button class="under" data-cite="${l.key}">看${d.river.year}年条的其他引文与地名 ${icon('book')}</button></div>`;
 return `<div class="citations">${status}<h3>${esc(headingOf(l))}</h3>${focused}${focus}${context}
 <p>${esc(notesFor(l))}</p>
 ${sides.map(s=>`<div class="register"><b>${esc(s.label)}</b>　${locationFor(l,s)}
 <p>${esc(s.quote)}</p><small>本地选段 ${l.doc} · 第 ${s.block+1} 段 第 ${s.start+1}–${s.end} 字</small></div>`).join('')}
 <p class="smallprint">本地选段从第 1 字计，含标点。与底本行位分开看。白话、标题与相互参看均为编者所作。底本外链需联网。</p>
 ${text}${l.allNames.length?'<h4>从哪些名字可以找到这段文字？</h4>'+l.allNames.map(n=>whyPlace(l,n)).join(''):''}</div>`;
}
function contextRows(l){
 const d=l.source;
 return d.body?d.body.map((text,block)=>({text,block,start:0,end:text.length})):
 d.river?d.river.ranges:d.spring?d.spring.ranges:PLAIN[l.doc];
}
function contextBlocks(l){
 const d=l.source,runs=contextRows(l);
 if(!runs?.length)throw Error('缺少正文 '+l.doc);
 return runs.map((row,i)=>{
    const {text,start,end}=row,block=row.block||0;
    if(blocks(d)[block].slice(start,end)!==text)throw Error('底本变动 '+l.key);
    const slices=l.sides.filter(e=>e.block===block&&e.start<end&&e.end>start).sort((a,b)=>a.start-b.start);
    let content='',pos=0;
    for(const q of slices){
      const a=Math.max(pos,q.start-start),z=Math.min(q.end-start,text.length);
      content+=esc(text.slice(pos,a))+(z>a?'<'+'mark data-pos="'+l.sides.indexOf(q)+'">'+esc(text.slice(a,z))+'</mark>':'');
      pos=Math.max(z,pos);
    }
    content+=esc(text.slice(pos));
    const remembered=l.key==='K409'&&i===0?'<p class="annalAside">这一年条先追叙王镇恶的来历。下文另记晋军伐南燕。</p>':'';
    return `${remembered}${row.omit?'<p class="ellipsis">……</p>':''}<div class="paragraph"><p class="passage">${content}</p>
    ${row.gloss?`<details><summary>读这段白话</summary><p>${esc(row.gloss)}</p></details>`:''}</div>`;
 }).join('');
}
// A borrowed quotation never changes the year of the sheet.
function datesOnMap(s){
 const here=stopHere(s);
 if(!here)return '';
 const dates=localReadings(s)||[here],one=dates.length===1;
 const mate=pairedTown(s);
 if(mate)return joinedPlaces(s,dates,mate);
 const same=one||plate(1-dates[0].yr)===plate(1-dates[1].yr);
 const drawings=(same?[here]:dates).map(t=>{
   const p=plate(1-t.yr);
   const {svg,ink,printed}=chart.impression(p,t.place,same);
   const tag=one?'当前分期':same?'两年共用':t.key===here.key?'当前 · '+t.yr+'年':'对读 · '+t.yr+'年';
   return `<figure class="${t.key===here.key?'thisPlate':'otherPlate'}">
     <figcaption>${tag}</figcaption>${svg}
     <small>${printed}图</small><b>城下底色 · ${ink}</b>
   </figure>`;
 }).join('');
 const hint=one?'图上只有一个时段的底色，城里的事按当年记载读。':
   same?'这两年共用一张图。城里的变化，得看下面两段记载。':'两图同向、同尺度。大图停在'+here.yr+'年。';
 return `<section class="sameGround">
   <h3>${here.place} · ${one?here.yr+'年':dates.map(t=>t.yr+'年').join('与')}</h3>
   <div class="impressions${same?' single':''}">${drawings}</div>
   <p class="groundCaption">${hint}地形、水系用今天的位置作参照。</p>
   ${dates.map(t=>`<div class="annualNote ${t.key===here.key?'thisPlate':'otherPlate'}">
     ${onPaper(t.id,'<b>'+t.yr+'年</b> '+esc(t.brief))}
     <p>${esc(besideTheMap[t.id])}</p>
     </div>`).join('')}
   </section>`;
}
function diagram(s,explained=false){
 const p=plate(s.y);
 const blemish=[];
 for(const {properties:t} of p.features){
   const mark=RIVER.integrity[t.ref];
   if(mark)blemish.push((t.caption||t.name)+(mark==='cross'?'的轮廓有自交':'的轮廓有自接触'));
 }
 const extra=p.id==='s_qing_g'?'上海附近，「清」的两块图形有一小片相叠。重合处只着一次色，两条边线都保留。不能据此认定当年的岸线或归属。':!blemish.length?'':blemish.join('，')+'。保留原图，不据这些边缘细部判断归属。';
 const patches=[p];
 const references=[...new Set(patches.flatMap(row=>[row.id,...row.features.map(f=>f.properties.ref.split('/')[0])]))].filter(k=>RIVER.records[k]);
 const trace=references.map(k=>`<p class="digest">${RIVER.records[k].path}<br>Git blob　${RIVER.records[k].blob}</p>`).join('');
 if(p.tide&&s.y!==1-907)return tideGeo(p,s,extra,trace);
 if(s.y<=1-581)return underTheYear(p,s,explained,extra,trace);
 return `<h3>${displayYear(s.y)}，图用哪一期？</h3>
 <p>${seamDepth(s.y)?'按年份对应 ': '政域取自 '}${geographyOf(p)} 的${plateName(p)}图。${seamDepth(s.y)===1?'主图在这三年合看前405、前404和前403年的三张分期图，国名随本期。':seamDepth(s.y)?'当前图上淡印了三图参照层，深浅不表示疆界移动。':''}${p.id==='s_sui'?'原图覆盖589至608年，只参看平陈以后的局面。':p.fromBCE!==p.toBCE?'这段时间共用轮廓，不能据此判定每年的界线。':'单年图仍是示意。'}${extra}地势、河流与海岸只供现代参照。</p>
 ${(seamDepth(s.y)>0||s.y===376)?'<button class="under" data-three-plates>看三张原图与三家受命的记载</button>':''}
 ${phaseExplanation(p,s.y,explained)}
 ${s.y<1-280?'':'<p>前404年以前及当年用 Cliopatria，前403年起改用江山时序。两套图对同一带的画法不同。两者交接处另有三图参照，斜纹表示原图有出入或缺绘，不能据此认定发生过兼并。</p>'}${p.group?`<p>${p.id==='s_qin_chuhan'?'这一期的南越引用与原图编号不一致，留空。':''}小圈是图录中的地名。大字用来辨认政域。${s.y<1-280?'地名题在这座城旁，不表示话就在当地说。':'汉末的「曹操」「孙权」等指图源所列势力。'}</p>
 <details><summary>分期与地名依据</summary>${siteList(p,s.y).map(v=>pointRecord(v.ancient,p,s.y)).join('')||'<p>本期未另选地名。</p>'}
 <p class="digest">${outside(atlasURL.replace('/tree/','/blob/')+'/'+RIVER.path,RIVER.path)} · ${p.id}<br>SHA-256　${RIVER.hash}</p>${trace}</details>`:''}${localGeo(p)}`;
}

// Search each retained run independently, so that two sides of an omission
// cannot turn into one hit. Keep the offset in the original characters.
// Search equivalences used by this edition only. Offset locations, display
// and quoted text always refer to the stored (unconverted) transcription.
const localGlyphs='蘇苏貞贞寶宝煙烟濟济賦赋遊游蘆芦闗关蕭萧蘄蕲髙高楊杨蒼苍當当呉吴宻密驚惊誅诛肅肃脩修燒烧併并挾挟羣群覇霸罷罢劉刘宐宜説说禪禅禍祸邉边儉俭嵗岁託托誤误逺远絶绝雜杂獨独寧宁緹缇縈萦縁缘灋法儲储響响緩缓姦奸隨随婁娄㑹会壇坛賣卖買买𢎞弘𣙜榷徳德遷迁鎮镇惡恶彌弥陽阳壽寿夀寿勁劲綽绰禦御豐丰卻却曽曾吳吴逕径閻阎軍军訛讹鄴邺獲获關关戰战壘垒詔诏復复舊旧還还實实饑饥產产適适陳陈營营師师孫孙晉晋龔龚穀谷糧粮盡尽閉闭養养懷怀滅灭嶺岭議议難难許许黙默導导簡简隴陇歲岁遼辽';
for(const [variant,modern] of localGlyphs.match(/../gu))variantMap[variant]=modern;
const queryIndex=LEAVES.map(l=>{
 const pieces=[];
 const add=(type,s,row=-1)=>{
   if(s)pieces.push({type,s,row,r:concordanceText(s)});
 };
 const d=l.source;
 const rawMatches=[];
 contextRows(l).forEach((x,i)=>{
   const block=x.block||0;
   const prev=rawMatches.at(-1);
   const skip=x.omit||!prev||prev.block!==block||prev.end>x.start||
     !/^\s*$/u.test(blocks(d)[block].slice(prev.end,x.start));
   if(skip)rawMatches.push({block,row:i,start:x.start,end:x.end});
   else prev.end=x.end;
 });
 for(const {block,row,start,end} of rawMatches){
   add(l.book.raw?'原文':'纪年稿',blocks(d)[block].slice(start,end),row);
 }
 for(const [n,v] of Object.entries(reg(l.book).records)){
   add('图名',n);add('关联说明',v.label);
 }
 for(const s of l.sides){
   add('说话人或视角',s.label);add('白话',s.plain);add('白话',s.gloss);
 }
 for(const t of [l.question,l.scene,l.kind,l.tick,l.note])add('编者的话',t);
 for(const t of [l.book.origin,l.year!=null?displayYear(l.year):'未系年',headingOf(l),l.book.fields[0],l.source.caption])add('题名与年次',t);
 if(l.doc==='X')add('题名与年次',l.book.fields.find(t=>t.includes('荀子')));
 if(!d.spring)add('异说与说明',notesFor(l));
 return {l,pieces};
});
// Dates are read before the punctuation-fold used for literary passages.
// A separation in a poem is not evidence for joining two source fragments.
function cjDigits(text){
 return text.replace(/[０-９Ａ-Ｚａ-ｚ]/gu,c=>String.fromCodePoint(c.codePointAt(0)-0xfee0))
    .replace(/[−－﹣]/gu,'-').replace(/＋/gu,'+');
}
function cjDate(v){
 const raw=v.replace(/\s+/gu,'');
 const read=/^(公元前|前|公元|ad|bc|-|\+)?([0-9]+)年?$/i.exec(raw);
 if(!read)return null;
 const pre=(read[1]||'').toLowerCase(),n=Number(read[2]);
 const side=/^(前|公元前|-|bc)$/.test(pre)?'前':pre?'公元':'';
 const matches=n&&n<=1911?(side?[side==='公元']:[false,true]).map(ad=>fromDate(ad,n)).filter(x=>x!=null):[];
 return {matches,n,side,q:side+n+'年',extra:n===1912&&side!=='前'};
}
function cjBadDate(q){
 if(!q)return '';
 if(/^(?:公元前|公元|前|ad|bc|[-+])?[\s\d\p{P}−+]+年?$/iu.test(q)&&/\d/u.test(q)&&!cjDate(q))
   return '年轴按整年查找。公元前可写「前221年」，公元后可写「755年」。';
 const d=cjDate(q);
 if(!d)return '';
 if(!d.n)return '年轴从公元前 1 年接到公元 1 年，中间没有 0 年。';
 if(!d.matches.length&&!d.extra)return '本书的年轴从公元前 722 年到公元 1911 年。';
 return '';
}

// In a multi-word query every term must have support on the same retained
// reading. A match in an annotation is reported separately from a verse.
// The date on a paired reading is *only* the annal's date.
let cjPlaceList,cjAuthorList;
function cjImplicit(v){
 // Allow a known name against a known place in either order. No guessing
 // surname boundaries, word segmentation or person aliases in other cases.
 if(v.length<4||v.length>20||/[^\p{Script=Han}\d]/u.test(v))return [];
 cjAuthorList??=[...new Set(['苏轼','苏东坡','东坡','杜甫','杜工部','范仲淹','李清照','王安石','文天祥','朱熹',...tideTitles.map(t=>t[1]),...Object.values(FERRIES.poems).map(p=>p.name)])]
   .map(tideToken).sort((a,b)=>b.length-a.length);
 const key=tideToken(v);
 for(const n of cjAuthorList){
   const part=key.startsWith(n)?key.slice(n.length):key.endsWith(n)?key.slice(0,-n.length):'';
   if(!part)continue;
   cjPlaceList??=new Set([...Object.keys(GEOKEYS),...Object.values(TIDE.pages).flatMap(t=>t.names),
     ...[...kjLeaves,...duLeaves].map(a=>a.place.split(/[、 ·]/)[0])].map(tideToken));
   if(cjPlaceList.has(part)||/^(公元前|公元|前)?\d{3,4}年?$/.test(part))return [n,part];
 }
 return [];
}
const cjFieldTokens=new WeakMap();
function cjTogether(text){
 if(cjDate(text))return '';
 const terms=[],raw=/\s/u.test(text)?text.split(/\s+/u):cjImplicit(text);
 if(raw.length<2||raw.length>5)return '';
 let date=null;
 for(const piece of raw){
   const dt=cjDate(piece);
   if(dt){
     if(date||!dt.matches.length)return '';
     date=dt;continue;
   }
   const t=tideToken(piece);
   if(!t||[...t].length<2&&!(raw.length===2&&raw.some(cjDate)))return '';
   if(!terms.includes(t))terms.push(t);
 }
 if(terms.length+(date?1:0)<2)return '';
 terms.sort((a,b)=>b.length-a.length||(a<b?-1:a>b?1:0));
 const inYear=y=>!date||date.matches.includes(y);
 const has=(v,q)=>!!v&&typeof v==='string'&&tideToken(v).includes(q);
 const hit=(arr,q)=>arr.find(v=>has(v,q));
 const every=arr=>terms.every(k=>hit(arr,k));
 const clause=(s,q)=>s&&q?tideClip(s,q,14).html:'';
 const result=[],picks=new Set(),verseNotes=new Set(),verseWords=new Set();
 let withVerse=false;
 const stash=(key,rank,year,html)=>{
   if(!picks.has(key)&&html){picks.add(key);result.push({rank,year,html})}
 };
 const explain=(t,h)=>h?`<div class="cjSource"><small>${t}</small><span>${h}</span></div>`:'';
 const render=(kind,tag,words,note='')=>`<div class="cjItem"><small class="cjKind">${kind}</small>${tag}${explain(words,note)}</div>`;
 const keyed=(k,when,head,attr='')=>`<button type="button" class="fromTide" data-tide="${esc(k)}"${attr}><time>${esc(when)}</time><span>${esc(head)}</span>${icon('right')}</button>`;
 // Name + date can point directly to an attested label on that year's
 // plate. It is never turned into a biography or an occurrence claim.
 if(date&&terms.length===1){
   for(const y of date.matches){
     const p=plate(y);if(!p)continue;
     const name=[...siteList(p,y).map(a=>a.ancient),...p.features.map(f=>f.properties.name)].find(n=>n&&tideToken(n)===terms[0]);
     if(name)stash('地'+y,0,-y,`<div class="cjItem"><button type="button" class="under" data-seek="${y}" data-cj-point="${esc(name)}">${esc(displayYear(y))} · 图上看${esc(name)} ${icon('map')}</button></div>`);
   }
 }
 // The two person rolls have independent life episodes. Match only one at
 // a time, never the whole life, and leave unplaced poems unplaced.
 for(const du of [false,true]){
   const person=du?['杜甫','杜子美','杜工部','杜少陵','子美','少陵']:['苏轼','东坡','苏东坡','子瞻','东坡居士'];
   for(const a of du?duLeaves:kjLeaves){
     if(!inYear(1-a.d)||du&&date&&(duOut(a)||a.stem))continue;
     const label=[...person,a.place,a.loc,a.title],words=a.words.map(z=>z[1]),more=[...a.body,...a.words.flatMap(z=>z.slice(2)),a.note];
     if(!every([...label,...words,...more]))continue;
     const elsewhere=terms.find(v=>!hit(label,v));
     const literal=elsewhere&&hit(words,elsewhere);
     const lead=a.place+' · '+a.title;
     const tag=keyed('kj_'+a.key,du?duDateLabel(a):a.d+'年',lead);
     stash('卷'+a.key,literal?.length?1:elsewhere?6:2,a.d,render('人物手卷　'+person[0],tag,literal?'选句':'卷中',clause(literal||hit(more,elsewhere),elsewhere)));
   }
 }
 // Keep a poem and the historical note it is read beside strictly apart.
 for(const [k,p]of Object.entries(FERRIES.poems)){
   const refs=[p.name,p.title],lines=p.verse.map(z=>z.t),notes=[p.view,p.teaser,p.limit,...p.verse.map(z=>z.g)];
   const word=terms.find(q=>hit(lines,q));
   const poem=every([...refs,...lines]),passage=every([...refs,...lines,...notes]);
   const dates=FERRIES.dates[k].filter(y=>inYear(1-Number(y))&&riverKey('poem',k,y));
   for(const year of dates){
     const linked=FERRIES.echoes[year].pairs[k]?.body||'';
     if(!passage&&!every([...refs,...lines,...notes,linked]))continue;
     const echo=FERRIES.echoes[year].pairs[k]?.echo?.pick;
     const i=word?lines.findIndex(t=>has(t,word)):Number.isInteger(echo)&&lines[echo]?echo:p.key;
     const name=p.name+'《'+p.title+'》'+(k==='bell'?'（署名有异）':'');
     const beside=wharfStamp('poem',k,year,'jettyLine',name);
     const field=terms.find(q=>!hit(refs,q)&&!hit(lines,q)),src=field&&(hit(notes,field)||linked);
     const line=`<button type="button" class="foundSong" data-song-line="${k}" data-pair="${i}" aria-haspopup="dialog"><span lang="zh-Hant">${esc(lines[i])}</span><small>读这一联</small></button>`;
     const extra=src?explain(src===linked?'旁批':'解读',clause(src,field)):'';
     withVerse=true;
     for(const term of terms)if(hit(lines,term))verseWords.add(term);
     if(src&&!poem)verseNotes.add(field);
     stash('诗'+k+(date||!passage?year:''),poem?1:passage?4:7,Number(year),
       `<div class="cjItem quayDoors quayFound"><small class="cjKind">配读　·　${year} 年条</small>${beside}${line}${extra}</div>`);
     if(!date&&passage)break;
   }
 }
 for(const t of Object.values(TIDE.pages)){
   if(t.key==='endseal'||!inYear(1-t.d))continue;
   const idx=tideIndex(t).filter(row=>!row.alias);
   const hits=terms.map(q=>idx.find(a=>a.term.includes(q)));
   if(hits.some(a=>!a))continue;
   const quote=terms.map(q=>[idx.find(a=>a.phrase!=null&&a.term.includes(q)),q]).find(([row])=>row);
   const named=t.names.filter(n=>terms.includes(tideToken(n)));
   const city=named.length===1?named[0]:hits.find(row=>row.name&&t.names.includes(row.name))?.name;
   const field=terms.find(q=>!hits.some(a=>a.priority<=2&&a.term.includes(q)));
   const hitRow=field&&idx.find(a=>!a.tag&&a.term.includes(field));
   const title=t.deck||t.title||t.tick;
   const tag=keyed(t.key,tideYearLabel(t),title,city?' data-north="'+esc(city)+'"':'');
   const extra=quote?`<button type="button" data-tide="${t.key}" data-couplet="${quote[0].phrase}" class="fromSong"><b lang="zh-Hant">${esc(t.lyric.lines[quote[0].phrase].words)}</b><small>读句解 ${icon('book')}</small></button>`:'';
   const note=hitRow&&hitRow!==quote?.[0]?clause(hitRow.s,field):'';
   stash(t.travel?'卷'+t.travel:'文'+t.key,quote?1:field?5:2,t.d,render(t.kind||'选文',tag+extra,hitRow?.ref?'选句':'文中',note));
 }
 // Early annals already have a per-cut concordance; no fragment splicing.
 for(const {l,pieces}of queryIndex){
   if(!inYear(l.year))continue;
   const found=terms.map(k=>pieces.find(a=>{
     if(!cjFieldTokens.has(a))cjFieldTokens.set(a,tideToken(a.s));
     return cjFieldTokens.get(a).includes(k);
   }));
   if(found.some(a=>!a))continue;
   const i=found.findIndex(a=>a.row>=0),j=i<0?0:i;
   const info=found[j];
   const tag=`<button class="cjLeaf" type="button" data-openkey="${esc(l.key)}"><time>${l.year==null?'未系年':esc(displayYear(l.year))}</time><span>${esc(l.tick||headingOf(l))}</span>${icon('right')}</button>`;
   stash('早'+l.key,i<0?6:3,-(l.year??-9999),render('选文',tag,esc(info.type),clause(info.s,terms[j])));
 }
 if(!result.length)return '';
 result.sort((a,b)=>a.rank-b.rank||a.year-b.year);
 const more=result.length>7;
 const kind=withVerse?'配读年份取自史书，作诗年月另考。':date?'年份依书中编排。':'';
 const inNotes=[...verseNotes].filter(q=>!verseWords.has(q));
 const notes=inNotes.length?'<p class="cjNote">「'+esc(inNotes.join('」「'))+'」见于旁批或解读，所选诗句里没有这样写。</p>':'';
 return `<div class="cjMatches"><p class="smallprint" role="status">找到 ${result.length} 处　${kind}</p>${notes}${result.slice(0,7).map(t=>t.html).join('')}${more?'<details><summary>再看 '+(result.length-7)+' 处</summary>'+result.slice(7).map(t=>t.html).join('')+'</details>':''}</div>`;
}

// The existing visible label briefly answers a lookup. The map owns all
// coordinates; leave hidden labels, unrecorded places and years untouched.
let cjLit;
function cjFindPoint(y,name,keyed){
 const original=view;
 requestAnimationFrame(()=>{
   if(view!==original||view.y!==y||view.open||reader.open())return;
   const el=[...$('names').children].find(a=>a.dataset.n===name&&!a.hidden&&a.getClientRects().length);
   if(!el)return;
   if(keyed)el.focus({preventScroll:true});
   cjLit?.();
   el.classList.add('cjFound');
   const clear=()=>{el.classList.remove('cjFound');clearTimeout(timer);cjLit=null};
   const timer=setTimeout(clear,1800);cjLit=clear;
 });
}
function lookup(text){
 const q=token(text);
 if(!q)return [];
 return queryIndex.map(({l,pieces})=>{
   for(const {type,s,row,r} of pieces){
     const hit=offsets(r,q);
     if(!hit)continue;
     const {a,z}=hit,before=Array.from(s.slice(0,a)).slice(-11).join(''),after=Array.from(s.slice(z)).slice(0,13).join('');
     const snippet=(a>before.length?'…':'')+esc(before)+'<mark>'+esc(s.slice(a,z))+'</mark>'+esc(after)+(s.length>z+after.length?'…':'');
     const same=l.doc==='C628'&&q==='孟子';
     return {l,type,snippet,row,a,z,same};
   }
 }).filter(Boolean);
}
function markHit(hit,cls='exactHit'){
 const runs=contextRows(hit.l),first=runs[hit.row];
 if(!first)return null;
 const low=first.start+hit.a,high=first.start+hit.z;
 const paragraphs=document.querySelectorAll('#bodyText .paragraph .passage');
 const nodes=[];
 for(let i=hit.row;i<runs.length;i++){
   const part=runs[i];
   if((part.block||0)!==(first.block||0)||part.start>=high||(part.omit&&i!==hit.row))break;
   const walker=document.createTreeWalker(paragraphs[i],NodeFilter.SHOW_TEXT);
   let off=part.start;
   while(walker.nextNode()){
     const node=walker.currentNode,start=Math.max(0,low-off),end=Math.min(node.length,high-off);
     if(end>start)nodes.push({node,start,end});
     off+=node.length;
   }
 }
 let marker=null;
 for(const {node,start,end} of nodes){
   const range=document.createRange();range.setStart(node,start);range.setEnd(node,end);
   const span=document.createElement('span');span.className=cls;range.surroundContents(span);
   if(!marker)marker=span;
 }
 return marker;
}
function distinctReadings(items,q){
 const same=new Map();
 for(const it of items){
   const k=it.l.doc;
   const score=it.l.names.some(n=>token(n)===q)?6:it.l.sides.some(s=>matches(s.quote,q))?4:
    it.l.sides.some(s=>matches(s.label,q))?3:matches(it.l.question,q)?2:1;
   if(!same.has(k)||same.get(k).score<score)same.set(k,{score,it});
 }
 return Array.from(same.values(),e=>e.it);
}
function together(s,l){
 if(s.k!==l.key||!s.from)return '';
 const note=comparison(l,byKey(s.from));if(!note)return '';
 const before=note.left.l===l?note.right:note.left,after=note.left===before?note.right:note.left;
 const line=t=>{
   const a=t.l,q=t.anchor,z=t.say;
   const span=z?z.pieces[z.main][0].phrase:'';
   const accessible=z?' role="group" tabindex="0" aria-label="'+esc(z.who)+'，左右键逐句对照原文与白话" data-main="'+z.main+'"':'';
   const source=a.source.spring?'左传':a.book.raw?'通鉴编年':'纪年稿转述';
   return `<div class="cut${z?' parallel':''}" data-cut="${a.key}"${accessible}><div class="cutTitle"><b>${esc(penned(t.n,a.year))}</b>${displayYear(a.year)} · ${source}${z?`<strong>${esc(z.who)}</strong>`:''}</div>
    <blockquote>${inParallel(z,q.quote,0,span)}</blockquote>
    ${z?`<div class="sense">${inParallel(z,z.sense,1,span)}</div><span class="sr" role="status"></span>`:''}
    <button data-cite="${a.key}" data-pair="${t===before?l.key:s.from}" aria-label="查${esc(a.tick)}这句的出处">${a.book.raw?'看原句出处':'看转述出处'} ${icon('book')}</button></div>`;
 };
 const separate=before.l.doc===l.doc?'同一篇中的两处，分别读说话人和场合。'
   :before.l.year===l.year?'两处编在同一年，各有各的说话场合。'
   :[l,before.l].some(a=>a.book.raw&&!a.source.spring&&!a.source.river)?'年次依编排，问答究竟在哪年还不能确定。':'这里只对读两段文字，不能由先后推断谁影响了谁。';
 if(s.strand){
    const b=before.l;
    const sign=b.source.contextId?'编年':!b.book.raw?'转述':'';
    return `<details class="compareInk">
      <summary>${icon('twin')}<span>与${rowDate(b)}${sign}「${esc(b.tick)}」并读</span></summary>
      <section class="both" aria-label="先后读到的两处文字">
       <h4>${esc(note.q)}</h4>
       <div class="cuts">${line(before)}${line(after)}</div>
       <div class="smallprint">${separate}</div>
       <details class="inkComment"><summary>编者读法</summary><p>${esc(note.text)}</p></details>
      </section></details>`;
 }
 return `<section class="both" aria-label="从地图上先后读过的两处">
  <div class="by">回看图上的两处</div>
  <h4>${esc(note.q)}</h4>
  <div class="cuts">${line(before)}${line(after)}</div>
  <p>${esc(note.text)}</p><div class="smallprint">${separate}</div></section>`;
}
function makeReader(current,go,seek,choose){
 const dialog=$('folio'),paper=$('paper'),title=$('sectionTitle'),stack=[];
 threadWords(paper);
 const ribbon=storyJump(paper);
 let here=null,focus=null,seq=0;
 const open=()=>dialog.open;
 function close(){
    if(!open())return;
    seq++;dialog.close();stack.length=0;here=null;
    if(focus?.isConnected)focus.focus({preventScroll:true});
    paper.replaceChildren();ribbon();bzAfterPaper();
 }
 function save(){
   if(!here)return;
   here.node=document.activeElement;here.top=paper.scrollTop;here.contents=[...paper.childNodes];
   stack.push(here);
 }
 function show(name,heading,body){
   if(!open()){focus=document.activeElement;stack.length=0;here=null}
   save();
   seq++;
   if(heading==='原文与白话')heading='展读';
   here={name,heading};
   title.textContent=heading;dialog.dataset.page=name;
   $('up').hidden=!stack.length;
   paper.innerHTML=body;
   addPrintToPaper(paper,name);
   if(!open())dialog.showModal();
   $('close').focus({preventScroll:true});paper.scrollTop=0;ribbon();bzAfterPaper();
   breathe(paper,[{opacity:.45,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],192);
 }
 function back(){
    if(!stack.length){close();return}
    seq++;here=stack.pop();
    title.textContent=here.heading;dialog.dataset.page=here.name;
    paper.replaceChildren(...here.contents);$('up').hidden=!stack.length;
    (here.node?.isConnected?here.node:$('close')).focus({preventScroll:true});
    paper.scrollTop=here.top;ribbon();bzAfterPaper();paper.querySelector('.fzPair')?.dispatchEvent(new Event('fz-resume'));
 }
 // Suspend this paper stack only for an explicit glance at an earlier
 // sheet. Its real nodes carry opened disclosures, searches and scroll.
 function foldPaper(){
   if(!here||!open())return null;
   const target=focus;
   save();const saved=stack.slice();
   close();
   return ()=>{
     if(open())return;
     focus=target?.isConnected?target:target?.id&&$(target.id)||$('slide');
     stack.push(...saved);
     dialog.showModal();back();
   };
 }
 function yearFold(year){
   const plan=foldPlan.get(year);if(!plan)return;
   show('fold',displayYear(year)+'条 · 合读两则',foldContent(plan));
   wireFold(plan,paper,reveal);
 }
 function activeClue(l,k){
   const p=pairAt(current());
   const i=p?.findIndex(v=>v.l===l&&v.k===k)??-1;
   return i<0?null:additionalPassageForPair(p[i],p[1-i]);
 }
 function receipt(id){
   const [heading,body]=proofPage(id);
   show('inkProof',heading,body);
 }
 function chosen(pair){
   if(!pair||pair.length!==2)return;
   show('chosen',pair.every(v=>v.l.book.raw)?'两处原文与白话':'两处文字与出处',freeReading(pair));
   markBoth(pair);
 }
 function read(l,i=0,hit=null,sourceTurn=null,focusSide=false){
   if(!l)return;
   const d=l.source;
   const aligned=readingsAligned.get(l.key);
   const [edition,title]=d.spring?d.title.split(/\s*·\s*/):d.body?[d.id==='A316'?'本书早期摘意':'《战国新作》纪年稿',d.title]:[];
   const by=title?edition+'　·　'+displayYear(l.year):bookDate(l);
   const origin=current(),held=decodeSide(origin.pin);
   if(!sourceTurn&&!hit&&origin.strand&&origin.k===l.key)sourceTurn=fromEntry(origin,l);
   const readFrom=sourceTurn?inMargin(origin,l):'';
   const n=sourceTurn?.n||(origin.k===l.key?origin.n:held?.l===l?held.n:'');
   const action=k=>l.year==null||origin.match?'':'<div class="fromPage">'+keepButton(l,k,{n,pin:origin.pin})+'</div>';
   const side=(v,k)=>`<section id="half${k}" class="half${i===k?' primary':''}${aligned?' parallel':''}"${aligned?' role="group" tabindex="0" aria-label="'+esc(v.label)+'，左右键逐句对照原文与白话" data-main="'+aligned[k].main+'"':''}>
    <div class="cap"><b>${esc(v.label)}</b><small>${locationFor(l,v)}</small></div>
    <blockquote>${parallelText(l,k,0)}</blockquote>
    <p>${parallelText(l,k,1)}</p>${aligned?'<span class="sr" role="status"></span>':''}${action(k)}</section>`;
   const alt=extraLeaf(l);
   const extra={M3:'M5',M5:'M3','Z01-C02':'report','report':'Z01-C02','Z01-C03':'M3','A341':'M5',A279:'X'};
   const r=byKey(extra[l.key]);
   const more=Array.from(new Set([alt,r,...echoes(l).map(a=>a.there.l)].filter(Boolean)));
   show('read',l.book.raw?'原文与白话':'纪年稿 · 现代转述',
   `<article data-book="${l.key}">
    <div class="by imprint"><span>${esc(by)}</span><span>研究候选</span>${d.contextId?'<span>问答实年未定</span>':''}</div>
    ${courtInPaper(origin,l)}${l.year<1-589&&l.key==='K'+civil(l.year)?ferryReading(origin,l):unfoldedTown(origin,l)}
    ${Folk.coda(l,hit)}<h3 class="leafOriginal">${esc(title||headingOf(l))}</h3>
    <div class="readerTools"><button data-context>看上下文</button><button data-cite="${l.key}">核对出处 ${icon('book')}</button>${weights.has(l.key)?'<button data-whole-study="'+l.key+'">沿年读 · 刑罚的轻重</button>':['A403','A376'].includes(l.key)?'<button data-three-plates>查三图与《通鉴》原文</button>':''}${l.key==='E039'?dVisit('pavilion','把吏牍放回地图'):AUDIENCE.some(a=>a.source===l.key)?dVisit(AUDIENCE.find(a=>a.source===l.key).id,'沿年读 · 实情从哪来'):''}${smallerIndex(origin,l)}${foldPlan.has(l.year)&&here?.name!=='fold'&&!stack.some(t=>t.name==='fold')?'<button data-folding="'+l.year+'">合读两则</button>':''}${aligned?'<small class="alignCue">轻点字句，对读白话</small>':''}</div>
    ${readFrom?together({...origin,k:l.key,from:readFrom},l):''}
    ${origin.roll?'':shoreSource(sourceTurn)}
    ${l.year<1-589&&l.key==='K'+civil(l.year)?'':'<p class="setting">'+esc(settingOf(l,n))+'</p>'}
    <div class="duo">${l.sides.map(side).join('')}</div>
    ${origin.roll?shoreSource(sourceTurn):''}
    <section class="interpretation"><h4>${l.question}</h4><p>${esc(l.note)}</p></section>
    ${!sourceTurn?together(origin,l):''}
    <h4 id="full">${l.book.raw?'原文节选':'纪年稿原段'}<small>　${l.book.raw?'按底本顺序':'以下为现代转述'}</small></h4>
    <div id="bodyText">${contextBlocks(l)}</div>
    <p class="smallprint">${esc(notesFor(l))}</p>
    <button class="under" data-cite="${l.key}">${['A403','A376'].includes(l.key)?'读《通鉴》原句，查转述出处':l.book.raw?'查版本、行段与出处':'查转述出处与书目'} ${icon('book')}</button>
    ${signedSong(l)}
    ${more.length?'<h4>再看看</h4>'+more.map(t=>related(t)).join(''):''}
    </article>`);
   if(sourceTurn){
     const list=sourceTurn.second?[sourceTurn,sourceTurn.second]:[sourceTurn];
     for(const [i,item] of list.entries()){
       const trigger=paper.querySelector('[data-ink="'+i+'"]'),pos=inPassage(l,item.record);
       if(!trigger||!pos)continue;
       const tag=markHit(pos,i?'secondInk':'exactHit');
       if(tag)trigger.onclick=()=>reveal(tag,Math.min(114,paper.clientHeight*.25));
     }
     if(focusSide)reveal($('half'+i),14,true);
   }else if(hit){
     const mark=markHit(hit);if(mark)reveal(mark,Math.min(124,paper.clientHeight*.32));
   }else if(i===1||focusSide)reveal($('half'+i),14,true);
 }
 function reveal(el,pad=14,ifNeeded=false){
    const box=el.getBoundingClientRect(),p=paper.getBoundingClientRect();
    if(!ifNeeded||box.bottom>p.bottom-3||box.top<p.top)paper.scrollTop+=box.top-p.top-pad;
 }
 function related(l){
   return `<button class="entry" data-openkey="${l.key}"><span><small>${l.year!=null?displayYear(l.year)+(l.source.contextId?'编年':''):'未系年'} · ${l.book.origin}${l.year!=null?' · 在图上读':''}</small><b>${esc(tales[l.key].title)}</b></span>${icon('right')}</button>`;
 }
 function geo(l,n,compareAt){
   if(l?.journal)l=null;
   const s=Number.isInteger(compareAt)?blank(compareAt):current(),places=stopHere(s)?[townOf(s)]:l?[...new Set([n,...l.allNames].filter(Boolean))]:[];
   const yearSheet=l?.hearing||listening(s)&&s.heard||!l&&!s.roll&&!s.strand&&!s.pin&&!s.span&&!s.match&&
     heardAt(s.y)&&(!n||heardAt(s.y).n===n)&&heardAt(s.y).id;
   const item=hearingByKey.get(yearSheet),dating=datesOnMap(s);
   show('geo','年次与地图',`<article>
    ${FZ.plate(s,l)}
    ${Folk.intro(s)||tideGeoHeading(s)||priorYear(s)|| (item?`<h3>${esc(item.study)}</h3><p class="by">${displayYear(s.y)}　·　${esc(item.time||'建武'+(s.y===-38?'十五年':'十六年'))}</p>
      <p>${esc(item.scope||(s.y===-38?'四地见陈留官吏的文书。问答地点未定。东汉是政权，不能从“东海公”三个字给问答定址。':'本纪写到河南尹，指官职。条文未列各郡，也没有交代入狱地点。东汉是政权。'))}</p>
      <button class="under" data-tract="${item.id}">原文与白话 ${icon('book')}</button>`:l?`${dating||`<h3>${esc(stopHere(s)?.headline||editionHeadline(l))}</h3><p class="by">${bookDate(l)}　·　${esc(headingOf(l))}</p>
      <p>${esc(notesFor(l))}</p>`}<h4>${dating?'这座城在当年原文里':'图上的名字指什么？'}</h4>${places.map(k=>whyPlace(l,k,true)+(!isPresent(k,s.y)?'<small>'+k+'在本期图中未单绘。</small>':'')).join('')}
      <button class="under" data-cite="${l.key}">核对出处 ${icon('book')}</button>`:
      inPort(s)?`<h3>${esc(shoreLabel(s))}　·　${displayYear(s.y)}</h3>
        <p>${readingNames(s).map(k=>'「'+esc(k)+'」'+(isPresent(k,s.y)?'在本期图上。':'在本期图中未单绘。')).join('')}${oneTurn(s,s.y)?'本年有相应选文。':'本年暂未选到相应文字。'}</p>
        <p>${s.partner?'两名都在同一份选文的正文里有据。前后可能隔着一段叙事，不能据此认定两人在场、两国交往或彼此影响。':'书里提到的地方，可能是谋议的对象、事后到达的地方，也可能只见于卷目。点行旁的书页看取名依据。'}</p>
        <p>图按下方标明的时段绘制。选文跟随书中的年条，短句是编者的读法。</p>`:
      n?`<p>本期${isPresent(n,s.y)?'图中有「'+n+'」':'未单绘「'+n+'」'}。${terraceSeat(s)?.[0]==='verse'?'只借这期图认杜甫诗末的「洛阳」。原注写「余田園在東京」。《御定全唐诗》本条未署作年。杜甫手卷另据仇注系年。':atInnerPalace(s)?'十一月改宫名的注里，写着「長安東内」。图上只标了长安城的概位。':mooredAt(s,743)&&n==='扬州'?'名字出现在《得宝歌》的歌词里，歌唱的地方见长安城东的记载。':mooredAt(s,605)&&n==='大兴'?'此处沿用隋图所列大兴。605年条中写的是「自長安至江都」。':focusHere(n,s.y)?'本年有与此名相关的文字。':'本年暂未选到相应文字。'}</p>`:'')}
    ${diagram(s,!!l&&JIN.has(l.key))}
    ${s.y<1-280?'':'<p>图上的大字是政域或势力的名字，位置只为排字。汉末的人名标出图源用来指称一方的名称，不能当作当事人所在。</p>'}
    <div class="fzEnd"><button class="under" data-about ${Number.isInteger(compareAt)?'data-sheetyear='+s.y:''}>地图来源与许可</button>${FZ.bookmark(s)}</div></article>`);
 }
 function years(digit=''){
   const s=current();
   const index=yearsFor('').concat([...extraPictures.values()].map(leaf=>({year:leaf.year,leaf})),itinerary.filter(b=>b.y!=null&&supplement.includes(b.y)).map(leaf=>({year:leaf.y,leaf})),[...rollAdditions.values()].map(leaf=>({year:leaf.year,leaf}))).sort((a,b)=>b.year-a.year);
   show('years',s.y==null?'天下图 · 选一年':'前往某年',`<article>
    ${s.y==null?chooseDate(s):''}
    <form id="seek"><select id="dating" aria-label="纪年"><option value="bc"${s.y==null||s.y>0?' selected':''}>公元前</option><option value="ad"${s.y!=null&&s.y<=0?' selected':''}>公元</option></select><input id="bce" type="text" inputmode="numeric" required maxlength="4" aria-label="年数" pattern="[0-9]{1,4}" autocomplete="off" placeholder="年数" value="${s.y==null?'':civil(s.y)}"><span>年</span><button class="source" type="submit">看图</button></form>
    <p class="smallprint" id="seekNote">${displayYear(FIRST)}至${displayYear(LAST)}，前1年过后是公元1年。墨点和短竖线标出有选文或图解的年份。</p>
    <h4>按编年跳转</h4>
    ${horizons.map(e=>`<details${s.y!=null&&horizons[inHorizon(s.y)]===e?' open':''}><summary>${e.name}　${dateRange(e)}</summary>
     <div class="yeargrid">${index.filter(d=>horizons[inHorizon(d.year)]===e).map(d=>`<button data-seek="${d.year}"><small>${shortYear(d.year)}</small><b>${d.year===-38?'光武度田':d.year===178?'除诽谤罪':d.leaf.tick}</b></button>`).join('')}</div></details>`).join('')}
    </article>`);
   const input=$('bce');
   if(s.y!=null||digit){
     input.focus({preventScroll:true});
     if(digit){input.value=digit;input.setSelectionRange(1,1)}else input.select();
   }
   $('seek').onsubmit=e=>{e.preventDefault();const ad=$('dating').value==='ad',y=fromDate(ad,+input.value);if(y==null){$('seekNote').textContent=ad?'公元年份可填 1 至 '+civil(LAST)+'。':'公元前年份可填 1 至 '+FIRST+'。';input.select();return}close();seek(y);cjLanding(current(),true)};
 }

 function resultRow(r){
   const card=related(r.l);
   if(!r.snippet)return card;
   const sample=`<span class="sample"><small>${esc(r.type)}</small>${r.snippet}</span>`;
   const quoteButton=r.row>=0?`<button class="inText" data-match="${r.l.key}">${sample}<b>看这句</b></button>`:sample;
   const caution=r.same?'<p class="smallprint homonym">这里只找到相同的字。蹇叔在喊「孟子」，不能据此认定是《孟子》中的那一位。</p>':'';
   return '<div class="result">'+card+quoteButton+caution+'</div>';
 }
 function search(){
  show('find','查找',`<article id="lookup"><div class="searchbox">${icon('search')}<input id="query" maxlength="300" type="search" enterkeyhint="search" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="查人名、地名、年号、年份、诗题、原句或本书页签" placeholder="年号、诗句，或「苏轼 黄州」" aria-controls="found">
      <button id="emptyQuery" type="button" hidden>清空</button></div>
   <div class="samples" aria-label="可直接查找">${tideSamples(current())||findSamples(current())}</div>
   <div id="found"></div></article>`);
  const field=$('query');
  function list(){
    const original=field.value.trim(),query=cjDigits(original),date=cjDate(query),q=token(date?.q||query);
    $('emptyQuery').hidden=!field.value;
    paper.querySelector('#lookup .samples').hidden=!!query;
    if(FZ.lookup(original))return;
    const bzFound=()=>BZKanseki.search(original)+BZJin.search(original)+BZLetters.search(original)+BZGuest.search(original)+BZPrint.find(original);
    const note=cjBadDate(query);
    const together=note?'':cjTogether(query);
    if(note||together){
      const slips=note&&query!=='1913'?'':bzFound();
      $('found').innerHTML=(slips?'<p class="sr">在校读页中查找</p>'+slips:'')+(together||'<p class="smallprint" role="status">'+esc(note)+'</p>');
      paper.scrollTop=0;return;
    }
    const results=lookup(date?.q||query);
    const matches=date?.matches||[];
    const cards=(q?distinctReadings(results,q):LEAVES.map(l=>({l}))).slice().sort((a,b)=>Number(!!a.same)-Number(!!b.same)||(b.l.year??-999)-(a.l.year??-999));
    if(!q){
       $('found').innerHTML=findNearby(current(),cards,resultRow);
       paper.scrollTop=0;
       return;
    }
    const nation=Object.keys(GEOKEYS).find(n=>token(n)===q);
    let header=nation&&current().y!=null&&isPresent(nation,current().y)?`<button class="under" data-land="${nation}">在图上看${nation} ${icon('map')}</button>`:'';
    if(nation&&hasCase(nation)&&current().y!=null)header+=`<button class="under" data-shore="${nation}">沿${nation}看${tideCount(nation)}则 ${icon('book')}</button>`;
    header+=FZ.citySearch(q,token);
       header+=bzFound()+kxFind(original,token);
    if(q===token('子鱼')&&[...unlikeNames.values()].every(({v})=>results.some(t=>v.l===t.l))){
     header+='<p class="bylineNote">两处都写「子魚曰」，编年相隔 425 年。同名分读。</p>';
   }
   for(const y of matches)header+=`<button class="under" data-seek="${y}">去${displayYear(y)} ${icon('map')}</button>`;
    const also=tideAndYear(q,matches)+berthSearch(q)+courtLinks(q)+searchStudies(q)+findPledge(q)+(foundAtTown(q)||promotedReadings(q))+searchBanks(q,matches)+hearingSearch(q,matches)+studySearch(q);
    const pairs=findFacing(q),pages=JD.find(q)+Folk.find(q);
    $('found').innerHTML=header+pages+also+pairs+
      `<p class="${!cards.length&&!pairs&&(also||pages||header)?'sr':'smallprint'}" role="status">${cards.length?(q?cards.length+' 处文字相符':'按年份排列，未系年的文字在末尾'):pairs?'合读标题、白话和选句由编者配对。':pages?'以上为书中选读':also?'以上为专题文字':header?(matches.length?'可去地图看这一年':'图上可查这个名字'):'这批材料里没找到。可以少输几个字再找。'}</p>`+
      cards.map(resultRow).join('');
    paper.scrollTop=0;
  }
  $('emptyQuery').onclick=()=>{field.value='';list();field.focus({preventScroll:true})};
  // Once an IME candidate is committed, Enter or ↓ takes the reader
  // into the results. Never silently choose between two eras or readings.
  field.onkeydown=e=>{
    if(e.isComposing||e.keyCode===229||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||!['Enter','ArrowDown'].includes(e.key))return;
    const first=[...$('found').querySelectorAll('summary,button')].find(b=>b.getClientRects().length);
    if(!first)return;
    e.preventDefault();if(e.repeat)return;
    first.focus({preventScroll:true});first.scrollIntoView({block:'nearest'});
  };
  $('lookup').addEventListener('keydown',e=>{
    if(e.isComposing||e.keyCode===229||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||e.target===field)return;
    if(e.key==='/'||e.key==='ArrowUp'&&e.target===[...$('found').querySelectorAll('summary,button')].find(b=>b.getClientRects().length)){
      e.preventDefault();field.focus({preventScroll:true});field.select();paper.scrollTop=0;
    }
  });
  field.oninput=e=>{if(!e?.isComposing)list()};field.oncompositionend=()=>list();list();field.focus({preventScroll:true});
 }
 function about(selected,sources=false){
  const s=Number.isInteger(selected)&&selected!==current().y?{y:selected}:current();
  const place=Number.isInteger(s.y)?plate(s.y):null;
  const book=sources?'地图来源与许可':'关于本书';
  const attribution=`<div class="fzTexts">
    <h4>与古人书　·　辨章·定选</h4><p>博闻 编读　·　文字校编和部分配画有 AI 参与。</p><h4>书目、图源与许可</h4><p>本书以研究候选供本机校读。卷九只取随书可核的选段。现存的初稿署录、资料许可和本书的发行条件各有范围，公开使用仍待核定。</p><p>总图和《乡关》的底纸都取自 Natural Earth Shaded Relief。察微、关河所绘的局部地势另取 NOAA ETOPO 2022。现代河山只供认方向。</p>
    <p>581至907年用《资治通鉴》卷175到266的年目，选读其中57年的文字。从韩愈的奏表回看四页梁朝旧事，另查卷151、153、159、160。图与年条常有出入，一年的归属也不能用来给唐诗断年。年题按传统编年与公元年对照，未逐月换算。阅读处的原文、夹注与诗句分别给出叶标、行号和版本。</p>
    <p>丰歉与粮食一组新选《孟子注疏》卷一上，《史记集解》卷一百二十，《前汉书》卷八、九、二十四、二十八、五十，《后汉书》卷二十九，《资治通鉴》卷一、二、二十七至二十九。按漢籍リポジトリ文渊阁四库本转录，注明本书新加的句读、白话、按语。摘编及其改写采用 ${ccShare()}。点原句查叶标、行号、版本与字形。未据原刻复校。</p>
    <p>河渭小图用《资治通鉴》卷十一、五十九、六十、六十一、六十二及《后汉书》卷九、二十九选段。转录据漢籍リポジトリ WYG 专支，改编依 CC BY-SA 4.0。点图上原句，可逐行对照、查看年目和版本。图上题字各有年款时，长安与洛阳各读所题的年份。</p>
    <p>四地选文与延伸阅读新增《后汉书》卷一、二、二十九、三十、三十二，《韩非子》卷九及《资治通鉴》卷七、十三、四十三小段。卷次据漢籍リポジトリ文渊阁四库本转录，沿用 CC BY-SA 4.0，句读、选段与译意为本书编者所加。度田局部地势来自 NOAA NCEI ETOPO 2022，水系来自 Natural Earth。</p>
    ${springRights()}
    <p>「青黄」取《晦庵集》《宋史》《朱子年谱》的节选，对读两宋的借钱和借粮。九页按材料排，卷内页签之间的距离不表示年代长短。大名标韩琦任所，六处今地据 ${gCredit()}，用来认方向。乡里小景、图形和试算不作史证。古籍据漢籍リポジトリ文渊阁四库本转录，摘录、标点、白话和改写沿用 ${ccShare()}。图解为本书所作，山野和仓屋用图像生成工具绘意。</p>
 <p>「追和」选七组陶渊明与苏轼的作品，三组收入苏辙次韵。点一句的末字，两岸的诗跟着换。点图上的诗句，可以核对原行。短线只指认地名。篇目按苏轼编年选排，同年先后未必可考。《归去来兮辞》可翻到东晋的图。书中诗句和题序取自漢籍リポジトリ文渊阁四库本转录，节录、标点、白话、对读与改写依 ${ccShare()}。地名沿用江山时序 JS-S，示意小景为本书创作。</p>
    <p>「行吟」从梓州读杜甫的七年。点诗句，拣一联留在图上。翻到别页，点留句可以把两句换个位置读。朱点是本页事地，空心菱形是诗里提到的地方。若有金圈，点城名可翻到另一句。并读和着色为编者提示，不表示同行、唱和或先后影响。编年取自注本，和诗里的先后要分开读。图示城址概位，未画所经道路。</p>
    <p>杜甫卷的诗、注和两《唐书》选句据漢籍リポジトリ文渊阁四库本转录，沿用《御定全唐诗》与《资治通鉴》年目。出处页可看原行、版本、异说与选取的地点。节引、句读和改写沿用 ${ccShare()}。新图签仍据江山时序，图中手绘小景为今人想象。</p>
    <p>「开卷」从东坡起笔。横卷里可随时改读编年，或点右上「导读」，循五个主题另选落脚处。人物的行迹用地点和先后来读，图上的圈不补经过的路。卷尾再读诗中三州与诗外杭州，都是编者提出的读法。</p>
    <p>「小引」九卷重排，保留原书题与行号。舆图沿用原有地点和图期，山水与人物是写意插画，不作史证。此前「成帙」所取四卷，今为卷一、四、七、九。卷一、四沿用东坡、和陶的开放地名表。今潮州只借现代地名辨方向。Made with ${outside('https://www.naturalearthdata.com/about/terms-of-use/','Natural Earth')}。虚线只表选读先后。卷四、七、九的篇题、文献版本、出处、今译和授权随原句列明。漢籍リポジトリ节录与改编依 ${ccShare()}，其余旧版另标。本地研究候选，未经正式审定。九幅写意画为本书生成。YGS Chengzhi 补字同下列字体许可。</p>
 <p>卷三《洛阳人》读《资治通鉴》卷一三八至一四〇。辨认两京另读卷一七五、一八〇。选行、断句、简化、白话和读法据 ${outside('https://github.com/kanripo','漢籍リポジトリ')} 文渊阁四库全书本转录，依 ${ccShare()} 共享。「留在此地」按地名选读。只取本期图录的概略方位，不复原旧城址或迁徙路线。四幅写意画由本卷生成。YGS Guli 补字同下列字体许可。</p>
 <p>「下文」卷八《天下》选读《毛诗》《春秋左传》《孟子》，取自 ${outside('https://github.com/kanripo','漢籍リポジトリ')}，选句、断句、简化、白话和读法按 ${ccShare()} 共享。开卷点「原文与出处」可读各本原行。图画为本卷生成的写意插图，不作复原。前 535 年依《左传》昭公七年年条，原诗与问答均不另系年。早期各国按图期选绘，文字落在国名旁只表示选读所涉的一方。新补字体 YGS Xiawen Serif、Sans 沿用下列原字体与许可。</p>
 <p>明清沿用江山时序选域，地图按期选绘。题目写在一片颜色里，只表示有相关的文字。新取文字及改编按各条注明来源，可按每段所标的书名、年卷、印页、原行或字位回查。外链仅供联网核对。原文和版本可直接在本机查。本页以下为早前各期的取材记录。</p>
    <p>「衡文」接至明初洪熙元年。点年份旁的小字查图期。分绘、合图、势力都说明采用了哪种画法。人名标示一方势力，不表示人物当时就在这里。</p>
<p>增补字形沿用原书选用的思源系宋体、黑体和花园明朝。截取自 Noto Serif CJK SC、Noto Sans CJK SC、HanaMinB，改名为 YGS Hengwen Serif、Sans、Supplement，许可及原署名同下列字体说明。插图为本书新绘示意。</p>
<p>新增《元史》《明史》年题和节选、北宋奏议、地方志、元曲、题画等。转录来自 ${outside('https://github.com/kanripo','漢籍リポジトリ')}，按条标注 WYG 或 SBCK 的文件与位置。选句和编者所加的句读、白话、引导和图解取义依 ${ccShare()}。仅核到指定转录，未据原刻逐字校勘。选读年份可以是对照的年份，所收文章未必作于该年。图上府治只供辨方位，不能指认考生的家或考场。文字与地图均为研究候选，未入正式库。</p>
    <p>「潮生」接至1279年。原收 62 个配读年，另从宋词回读《宋书》《通鉴》等旧事。新取文字依 ${outside('https://github.com/kanripo','漢籍リポジトリ')} WYG 转录本，节选、句读、白话和编者解读依 ${ccShare()}。只核指定文件内的短段，未校原刻。新增分期政域与地点表改编沿用 GPL-3.0。画中山川、人物与器物为写意，不能作定位或形制复原。史料和读法均为研究候选。</p>
    <p>「问津 · 隋唐」接续至907年。接续核对同版《通鉴》文件177至266的年题，新选51个年条的短段，注与正文分列。另取 ${outside('https://github.com/kanripo/KR4h0140/tree/198851f54b386f5a6d955c46a188c45e0157419c','漢籍リポジトリ《御定全唐詩》WYG 转录本')} 10卷中14首，标点、断句、译意、对读及插图为本书所加。文字改编依 ${ccShare()}。未校原刻。诗笺下的年轴只标所配年条，未给诗断年。图解和诗页为原创写意画，人物、山水、工艺、路径和方向均不作实测复原。图中方位见当条解说，新增分期及地图改编依下列 GPL-3.0 条件。</p>
    <p>「三分」接到公元280年。「归处」取《资治通鉴》卷八十一至一百一十九的连续年题和其中少量正文、注文，接到公元420年。「双阙」核对同版文件119至177的年题，取其中34个年份的小段，接至589年。年内改元和回叙依原书年条，卷题疑字可从出处查看。${outside('https://github.com/kanripo/KR2b0007/tree/d7384c0d84a472fd8feed288eda9d34838b4df97','漢籍リポジトリ WYG 转录本')}，选段、句读、白话、按语依 ${ccShare()}。未据原刻复校。图和文字均为本机研究候选。迁都议论的六帧小景为原创写意图，人物、数量、衣饰、建筑和朝向不作复原。</p>
    <p>秦汉至隋初的《通鉴》选文沿用「长河」所据的 ${outside('https://github.com/kanripo','漢籍リポジトリ')} 的 ${outside('https://github.com/kanripo/KR2b0007/tree/'+EDITION,'《資治通鑑》WYG 专支')}。据卷和年目摘录，略注、断句，配白话和对读，依 ${ccShare()} 共享。原卷行号与版本可在每则的「核对出处」中查阅。</p>
    <p>《孟子》《资治通鉴》周纪及《史记》孟荀传的七处选段，改按漢籍リポジトリ所收四库本《孟子注疏》《資治通鑑》《史記集解》。卷九惠帝本纪据同库《晋书》，嵇绍传读郑樵《通志》，另取《资治通鉴》两段对照。选文、句读、今译与相应改编按 ${ccShare()} 共享。现代纪年转述取自本地《战国新作》和前316年议蜀摘意，另作选读与说明。未校纸本。本阶段没有正式入库或发布。</p>
    <p>后段政域取 ${outside(atlasURL,'江山时序 Jiangshan Atlas')} © 2026 DeanChensj，上游 ${outside('https://github.com/aourednik/historical-basemaps','historical-basemaps')}。「舒卷」沿用「问津」「溯洄」和「长河」在 2026 年 12 月 18 日改编的投影、分期、政域与图录地名、设色与排字。同日另作逐则卷读、地名提示和合读旁注。「观澜」另制图源交接处的异绘参照，保留各期原绘。「双阙」按同版开放政域分期延续至隋平陈，新增分期、图录名、设色和题签。旧长安与大兴的位置不靠同名点推定。相应改编沿用 GPL-3.0，不作担保。现代水陆取 ${outside('https://www.naturalearthdata.com/about/terms-of-use/','Natural Earth')} 公版地理资料。</p>
   </div>`;
  const documents=`<details class="syArchive">
 <summary>山川、政域与地名</summary>
 <div class="syCites">
  <h4>河道与山势</h4>
  <p>总图、分层小图、《乡关》和晋宋对岸共用的地形底纸取自 Natural Earth 的 Shaded Relief，压缩包 SR_HR 内标 2.0.0。裁取东经 92° 至 136°、北纬 19° 至 50° 一带，变换明暗、投影和颜色。底纸以外仍可能画有海岸和政域。</p>
  <p>察微和关河所绘的局部地势另取 NOAA NCEI 的 ETOPO 2022，15″ surface，N45E105，CC0。按原高程切取、设色。现代水系、海岸和今潮州的参照点来自 Natural Earth。图中的山水不能代替古代地貌的考订。</p>
  <small>${outside('https://www.naturalearthdata.com/downloads/10m-raster-data/10m-shaded-relief/','Shaded Relief')} ${outside('https://www.naturalearthdata.com/about/terms-of-use/','Made with Natural Earth · 公有领域')} ${outside('https://doi.org/10.25921/fd45-gt74','NOAA NCEI · ETOPO 2022')}</small>
  <h4>两套图，怎样相接</h4>
  <p>前 722 年到前 404 年依 Cliopatria 选绘。前 403 年往后依《江山时序》选绘。交接处保留两种画法，另取前 405、404、403 年三幅底图合印，提示两种画法的出入。不能把图源的差别算成一年的进退。</p>
  <p>Cliopatria　·　Seshat Global History Databank。${outside('https://github.com/Seshat-Global-History-Databank/cliopatria/tree/04b4e06bb4cce4f4834a057efbd23d4453619256','所用版本')}。初版数据署 Ed Chalstrey、James Bennett、Erin Mutch，见 ${outside('https://doi.org/10.5281/zenodo.13363121','原版登记')}和 ${outside('https://doi.org/10.1038/s41597-025-04516-9','Bennett 等的资料说明')}。本书由博闻选取轮廓、分期、投影、重设颜色和题名。春秋地名和选年另取经纬春秋 · chunqiu.timechorus.com，节选自${outside('https://github.com/QuinnyXu/chunqiu/blob/ab90baa898aae7754ec586285eb39a9b41b41287/DATA_LICENSE.md','地名与编年表')}，依原标注择点。两项数据沿用 ${outside('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')}。上游未参与本书编审。</p>
  <p>后段采用 ${outside(atlasURL,'江山时序')} © 2026 DeanChensj，选用政域 JS-P 和地点 JS-S。按其所列，政域上游为 ${outside('https://github.com/aourednik/historical-basemaps','aourednik / historical-basemaps')}。原作者没有逐片标明所据版本。所用改编沿用 GNU GPL v3，不作担保。未取整套州县或别的附图。</p>
  <p>本版在原有选绘、投影、设色和题名之外，将小图分层，保留同名点的原题与简称。清末一处同色重叠改用合并着色，未改边线。年份按本书实际使用的时段列。改编记于 2026 年 12 月 28 日。</p>
  <h4>今名、古名与借来的位置</h4>
  <p>《青黄》六处今地取 ${gCredit()}。标圈供读者辨认一带地方，不能据以确定仓屋、宅院或写信地点。</p>
  ${springRights()}
 </div>
</details>
<details class="syArchive">
 <summary>古书、转录与编读</summary>
 <div class="syCites"><h4>古书的转录和本书的句读</h4><p>漢籍リポジトリ（Kanseki Repository）提供前现代汉籍转录，机构标示 CC BY-SA 4.0。本书节取原行、题头和注文，部分合行、去注、断句、简化或译写。相应改编沿用同一许可。出处中的行号指电子文件。《资治通鉴》年题原缺的四十二卷校验记录从旧版制作档找回。题字仍待逐条核原卷。</p><small>${outside('https://github.com/kanripo','转录机构')} ${outside('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0')} </small><h4>印在纸上的字</h4>${BZPrint.note()}${BZGuest.credit()}<h4>来信和附件</h4><p>${BZLetters.credit()}</p><h4>清代的年、月、日</h4>${BZCalendar.credits()}<h4>一首诗：公开文本对读</h4><p>龚自珍《己亥杂诗》其五为1839年古诗。四句已对照中文维基文库公开修订2371331；原作标示公有领域。保留旧整理本来源及许可说明；旧整理本当时的原站修订号仍未定位，不虚称纸本校定。</p><p>F23 是 erhwenkuo 整理的中文维基文库繁体数据集 zhwikisource-zhtw，采用 20231001 版。中文维基文库贡献者的原页沿革可循页号查。原整理本标示 CC BY-SA 3.0。选句旁的白话和本书改编沿用 CC BY-SA 4.0，原整理本的标示保留。数据行从 0 起，篇内字位从 1 起。这里没有当时的原站修订号，贡献历史与上游条款仍待逐页核对。</p><small>${outside('https://huggingface.co/datasets/erhwenkuo/zhwikisource-zhtw/blob/1fdebaa66ef58a9517c87e73f813f5923490b5c2/README.md','所用版本说明')} ${outside('https://zh.wikisource.org/w/index.php?title=%E5%B7%B1%E4%BA%A5%E9%9B%9C%E8%A9%A9&oldid=2371331','公开文本固定版本')} ${outside('https://creativecommons.org/licenses/by-sa/3.0/','CC BY-SA 3.0')} ${outside('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0')} </small><h4>同一部书，有时要分开查</h4><p>《明夷待访录》自序和正文用 GITenberg 所存 23855 号，全祖望的跋另据 1923 年刊本所附汉文，署年分开读。香菱问诗取 24264 号《红楼梦》第四十八回。选取古人原字，标点、解说为本书所加。各条所列文件和行号可供核对，未据纸本校定。</p><p>卷九先看《晋书》卷四，再读《通志》卷一百六十六。书中问马、洗衣的顺序，另用《资治通鉴》卷八十五对读。《匹夫》所用行数见各段。这首诗的旧录另用 F23，数据行从 0 起，文内字位含标点，首字为 1。另据汉籍转录所列的行号、行内位置从 1 起。空格与转录标记计入行内字位。</p><h4>纪年稿里列出的书</h4><p>十九则战国年页读的是现代转述。十八则出自《战国新作》纪年稿，前316年巴蜀一则取自本书早期摘意。页下保留篇名、卷次、段落线索及中文维基文库的普通页网址。网页内容可能改动。这些地址没有锁定修订，也没有给出可据以逐字核对转述的随书原段。同一卷在别处另有节引时，按那一处的出处读。</p><h4>退位诏的两个日子</h4><p>诏书的旧历题日见 1919 年渡俊治编《最新支那时文读本》第 18 帧左页末注。公历日期旁列美国国务院史家办公室《美国对外关系文件集》（FRUS）1912 年中国章编者按供参看，书内没有附录该按语。史家办公室将 FRUS 所含信息说明为公有领域资料。</p><small>${outside('https://history.state.gov/about/faq/what-is-frus','FRUS 使用说明')} </small><h4>苏轼《自题金山画像》</h4><p>题名和诗句据中华古典文集数据库 chinese-poetry 的宋诗分片 poet.song.46000.json，第 775 号条目。Copyright (c) 2016 JackeyGao。项目采用 MIT 许可，原声明全文随诗保留。诗的底本和录入经过仍待校核。</p><small>${outside('https://github.com/chinese-poetry/chinese-poetry/blob/b8594f81a89752241442f2ce267d6f66f96704ee/LICENSE','同版 MIT 许可')} </small><h4>取用的范围</h4><p>以上说明只及各处所指的文字。原署名、版权与许可说明、修改记录和无担保声明随相应材料保留。再使用时请标明来源和改动，按各项许可分享，不另设妨碍许可权利的限制。原作者和整理机构未为本书背书。电子转录与本书的判断都可能有误。</p></div>
</details>
<details class="syArchive">
 <summary>配画与制作</summary>
 <div class="syCites">
  <h4>哪一部分可以当成证据</h4>
  <p>图中一叶小舟、几户人家，只为陪你读那一段文字。画上的屋宇、衣冠、田亩和远山，都不能当作那时那地的实景。查一个人究竟去过哪里，请看原文和地名所据。</p>
  <p><span class="syBadge">AI 辅助制作</span>本书的编读、程序和校对有人工智能参与。卷中与城边等处的四十一幅写意插图用 OpenAI 图像工具生成。这些配画都沿用保存下来的原图，也保留图像自带的来源记录。另有程序绘制的纸纹、画笺与配景。</p>
  <sy-ink></sy-ink>
  <p>书中摘引注明所据版本。标点、简化、白话和并读提示含有编者的选择。疑处仍须回到原书。</p>
 </div>
</details>
<details class="syArchive">
 <summary>字形与字体许可</summary><div class="fzArchive">
  <p>书中嵌入三十八份字体文件。正文多用宋体，图中文字和小字也用黑体。原有两份花园明朝补字已据原包补上署名和许可，字形未改。汉文和日文原句共用这套字形，和印页的笔画会有差别。要核字形，请以随书所附的印页为准。</p>
  ${Array.from($('credits').content.children).slice(2).map(el=>el.outerHTML).join('')}
 </div>
</details>
<details class="syArchive">
 <summary>制图记录与 GPL 原文</summary><div class="fzArchive">
  <p>下列是各版制作时的原记。里面的「仅在本地使用」、旧目录名和项目尚未获准发布，记的是本书当时的使用范围。所列工程并不随单个网页附送。各项原许可请分别核对，书稿仍限本机校读。</p>
  ${Array.from($('credits').content.children).slice(0,2).map(el=>el.outerHTML).join('')}
 </div>
</details>`;
  const calendar=`<div class="fzTexts">
    <h4>文字里的时间</h4>
    <p>年轴以《左传》的年条、《资治通鉴》《后汉书》《宋史》《元史》《明史》的年题、独立历表及本地纪年稿对照公历年。1643 年起附 DDBC 的清纪年，保留 1643、1644 年的《明史》年题。回叙、评论、引古和假设都不能一并算作当年的事。原文没有系年的地方，旁读时借用的年轴和底图不能替它定年。</p>
    <p>下轴把本书已有地图分成六段。先秦从前722年到前222年，秦汉从前221年到公元220年，魏晋南北朝从221年到580年，隋唐五代从581年到959年，宋辽夏金元从960年到1367年，明清从1368年到宣统三年（1911年）。最后一则附同一旧历年十二月、已入公历1912年的退位诏。政域图止于1911年。这里的起止年只用来翻图。上轴细分春秋、战国、秦、楚汉、西汉等，短时段点到当年可见。420年起读晋宋交接，589年读隋平陈，907年并看唐梁，1279年看宋元之际。五代、北宋、南宋是分段题名，同时还有辽、金等众多政权。交接年取一幅图，不能当作一整年的实况。前480至404年这批材料没有选文。地图为分期示意，国名随图源而异。海岸、河流和地形为现代参照，天下图的山水舟楫为图饰，河渭图的舟影提示文中所说的运向。</p>
   </div>`;
  const skill=`<div class="fzTexts fzExamples">
    <h4>从一座城起步</h4><div class="fzOldLinks"><button class="under" data-seek="-492">493年 · 平城与洛阳</button><button class="under" data-seek="-416">417年 · 长安与洛阳</button><button class="under" data-seek="-361">362年 · 洛阳告急</button><button class="under" data-seek="-552">553年 · 江陵与建康</button><button class="under" data-seek="-588">589年 · 隋平陈</button><button class="under" data-seek="-414">415年 · 平城缺粮</button></div><h4>看三分与归一</h4><div class="fzOldLinks"><button class="under" data-seek="-228">229年 · 吴蜀结盟</button><button class="under" data-seek="-262">263年 · 成都请降</button><button class="under" data-seek="-279">280年 · 吴主请降</button></div><h4>听一首诗，看两张榜</h4><div class="fzOldLinks"><button class="under" type="button" data-sound-year="714">${icon('map')}在714年图上看「正声与郑声」</button><button class="under" type="button" data-terrace="verse">${icon('map')}在洛阳看杜甫诗末的小字</button><button class="under" data-tide="beigu">${icon('map')}去京口读辛弃疾</button><button class="under" data-tide="canon">1313年 · 朱熹的注本</button><button class="under" data-tide="lists">1397年 · 南北榜</button></div>
    <details><summary>键盘与年轴</summary>
      <p>按 / 查找。点大号年份可以直接输入。把键盘焦点放到上面那条年轴，左右键按年走，按住 Shift 一次走十年。年轴上挤在一起的刻度，按住往上提，再左右挪，可以慢慢挑。</p>
      <p>横卷下方是完整年轴。选「整页读」后，点「回到年轴」或按 Esc 可回到原处。书里还有一层原文时，Esc 先退回刚读的文字。</p>
    </details>
   </div>`;
  if(sources){
    show('about',book,`<article class="fzColophon fzSources sySources">
     <div class="syTitle"><h3>这幅图从哪里来</h3><span class="fzRubric">研究候选</span></div>
     ${place?SY.body(s):''}
     ${documents}
     <details><summary>年代、政域与城名</summary>${calendar}</details>
     <details><summary>各期选本、图源与改动</summary>${attribution}</details>
     <p class="syCreditLine">与古人书　·　辨章·定选　　博闻 编读。文字校编和部分配画有 AI 参与。书内可以直接查所附原段与图源，核对书外版本才需要联网。各项许可另列，公开使用仍待核定。</p>
    </article>`);return;
  }
  show('about',book,`<article class="fzColophon">
    <div class="fzRubric">与古人书　·　辨章·定选　·　博闻</div>
    <h3>读到这里</h3>
    ${FZ.bookmark(s)}
    <p class="fzFirst">有人催文天祥写一封信，他递过去一首诗。谁上了船，谁把诗带了回去？读到这里，单看《宋史》，还少了诗旁小记里的一个人。</p>
    <div class="fzDoors">${FZ.link('#ad1279/tide/letter','翻到那首诗旁')}</div>
    <details class="fzHow"><summary>原文、白话与旁批</summary>
      <p>核对古文时，以出处里所附的转录字形为准。题签和旁批有时换用简体，或只摘一个意思。句读、分行、选字和着色都含有编者的取舍。遇到「转述」，只能对照所据的叙述。原话没有留下的地方，不替古人补一句。</p>
      <p>有些字，摘句时先略过去了。读到「遂即皇帝位」，先想一想这个「遂」字，再把夹注放回去。</p>
      <div class="fzDoors">${FZ.link('#ad923/tide/dynasty!read','读「遂」字旁的夹注')}</div>
      <p>把两句话放在一起，是请你再读一回。有时同一句话，后人只取了一半。至于他读过谁的书，回的是哪一封信，还要找别的凭据。</p>
      <p>比如司马光写信给王安石，王安石写信给曾公立。两封信都提到孟子。要看王安石怎样回司马光，还得另翻一封。</p>
      <div class="fzDoors">${FZ.link('#ad1070/jing/sima/wang/1','读两封信') }${FZ.link('#ad1070/jing/sima/reply/1','再看回信')}</div>
    </details>
    <details><summary>年轴与地图怎样合着看</summary>
      <p>拖年轴，只换年份。沿地图下缘的题签翻，可以直接去下一处有选文的年份。想停下来读，点题名。看完出处，按左上的返回，或用键盘的 Esc 逐层退回。</p>
      <p>年轴上的数，是这页书放在哪一年。一年里能有好几件事，一幅图也可能用上几十年。点年份旁的图期，可以并看前后两幅。</p>
      <p>同一年，两部史书里都写着「南京」。在一处留个圈，看看另一部书写的地方有多远。</p>
      ${FZ.capitalsEntry(1014)}
      ${place?FZ.compare(s.y):''}
      <div class="fzDoors">${FZ.link('#ad1181!period','从「七年」到「九年」')}</div>
      ${calendar}
    </details>
    <details><summary>书目、图源与许可</summary>
      <p>本书保留「研究候选」的标记。所附转录能帮助核字，未经原刻或影印本逐字复校的地方仍须查证。各篇的异本、译读与来源说明请分开看。</p>
      ${place?SY.button(s):''}
      ${documents}
      <details><summary>各期选本、图源与改动</summary>${attribution}</details>
    </details>
    <details><summary>从地图再找几处读</summary>
      <p class="fzSmall">选一个年头，或从一句诗、一条旧路起步。</p>
      ${skill}
    </details>
    <p class="fzSmall">编读和部分配画有 AI 参与，详见「书目、图源与许可」。本机阅读，无需登录。书中不上传阅读记录，书外链接需联网。</p>
  </article>`);
 }
 $('up').onclick=back;$('close').onclick=close;
 dialog.oncancel=e=>{e.preventDefault();back()};
 dialog.addEventListener('keydown',e=>{
    if(e.key!=='Escape'||e.defaultPrevented||!dialog.open||e.isComposing||e.keyCode===229)return;
    // Search fields get the first Escape for their native clear gesture.
    if(e.target.matches('input[type=search]')&&e.target.value)return;
    e.preventDefault();e.stopPropagation();
    if(!e.repeat)back();
 });
 dialog.onclick=e=>{if(e.target===dialog)close()};
 paper.addEventListener('click',e=>{
   const target=e.target.closest('button');if(!target)return;
   const d=target.dataset;
   const leave=act=>here?.name==='find'?leaveFind(act,foldPaper):(close(),act());
   const tideLeave=act=>{
     if((here?.name==='tides'||target.dataset.tide)&&(current().tide||tideInScroll(current())||isBank(current())||target.dataset.fromAnnals)){leaveFind(act,foldPaper);titleBack()}
     else leave(act);
   };
   if(d.jdfind){leave(()=>JD.start(d.jdfind,!e.detail));return}
   if(d.rjfind){Folk.seek(d.rjfind,leave,!e.detail,d.rjcomment);return}
   if(d.czSearch){leave(()=>Jiu.search(d.czSearch,d.csHit));return}
 if(d.glSearch){leave(()=>Guli.search(d.glSearch));return}
 if(d.shList||d.shListAll!==undefined||d.shToTop!==undefined||d.shPoint){Guli.shSelect(target,leave);return}
 if(d.glChoice!=null&&current().stay){leave(()=>look(Number(d.glChoice)));return}
 if(d.xEntry){leave(()=>xEnter(d.xEntry,d.xIndex,d.xSource));return}
 if(gUnder(target,e,close,leave,foldPaper)||heUnder(target,e,close,leave,foldPaper)||duChoose(target,e,close)||tideTurn(target,e,tideLeave)||quayTurn(target,e,foldPaper)||handlePrior(d,e,foldPaper)||touchMusic(d,e,foldPaper)||xianTurn(d,e,foldPaper))return;
   if(d.fzOde==='homeward'||d.fzOde==='flowers'){
     const du=d.fzOde==='homeward';fullOde(d.fzOde,du?2:1,du?'青春':'',null,true);return
   }
   if(d.songLine&&Object.hasOwn(FERRIES.poems,d.songLine)){fullOde(d.songLine,d.pair,'',d.spots);return}
   if(d.dockRead){read(byKey('K'+d.dockRead));return}
   if(d.quayMap){otherYearInText(target,e,foldPaper);return}
   if(d.countTwo){crossYears(+d.countTwo);return}
   if(d.seeHead){revealYear(target);return}
   if(d.seekReign){goToReign(target,e,foldPaper);return}
   if(d.shareSheet){sharePlate(target,e,foldPaper);return}
   if(d.terrace){openTerrace(d.terrace,e,foldPaper);return}
   if(d.eastLeaf){easternSources(d.eastLeaf);return}
   if(d.priorInk){namesSource();return}
   if(d.marginLeaf){readMarginalia(d.marginLeaf);return}
   if(d.yearSeat){exchangeLeaf(d.yearSeat,e,foldPaper);return}
   if(d.grainSong){bargeSong();return}
   if(d.bySong){switchSongPlace(d.bySong,e,foldPaper);return}
   if(d.courtPrint){openCourt(+d.courtPrint,e,foldPaper);return}
    if(d.mapPage){visitPrint(+d.folioAt,d.mapPage,e,foldPaper);return}
   if(d.keep){
     close();selectVerse(d.keep);
     if(!e.detail)(current().match?$('book'):current().pin?$('heldText'):$('why'))?.focus({preventScroll:true});
   }
   else if(d.findFacing)foundFacing(d.findFacing,d.endpoint);
   else if(d.proofFor){
     const item=facingById.get(current().facing)?.rows.find(r=>r.k===d.proofFor),v=item?.links[Number(d.asideIndex)];
     if(v)readWitness(item,v);
   }
   else if(d.checkWitness){
     const item=facingById.get(current().facing)?.rows.find(r=>r.k===d.checkWitness);
     if(item)readWitness(item);
   }
   else if(d.oathRead)openOathText(d.oathRead);
   else if(d.oath)enterOath(+d.oath,e,foldPaper);
   else if(d.receipt)receipt(d.receipt);
   else if(d.turnLocal)compareFromPaper(d.turnLocal,foldPaper,!e.detail);
   else if(d.glimpse){peekTime(d.glimpse,foldPaper());if(!e.detail)$('bookmarks').querySelector('[data-pickup]')?.focus({preventScroll:true})}
   else if(d.relatedInk)read(byKey(d.relatedInk));
   else if(d.linekey)read(byKey(d.linekey),Number(d.line),null,null,true);
   else if(d.folding)yearFold(Number(d.folding));
   else if(d.cite){const l=byKey(d.cite);show('cite','版本、出处与异说',citationFor(l,d.pair,Number(d.own),activeClue(l,Number(d.own)),d.cutId))}
   else if(d.whole){
     const v=decodeSide(d.whole);
     if(!v)return;
     const range=inPassage(v.l,v.line);
     read(v.l,v.k,range||null);
     const clue=d.intro&&activeClue(v.l,v.k);
     if(clue){
       const h=inPassage(v.l,clue.extra),mark=h&&markHit(h,clue.name?'speakerHit':'contextHit');
       if(mark)reveal(mark,clue.where==='next'?Math.min(165,paper.clientHeight*.44):Math.min(60,paper.clientHeight*.22));
     }
     if(!range)reveal($('full'));
   }
   else if(d.place){
     const l=byKey(d.reading),record=reg(l.book).records[d.place];
     const pos=inPassage(l,record);
     if(pos)read(l,0,pos);
   }
   else if('context'in d)reveal($('full'));
   else if(d.match){
     const match=lookup(cjDate(cjDigits($('query').value))?.q||cjDigits($('query').value)).find(r=>r.l.key===d.match&&r.row>=0);
     if(match)read(match.l,0,match);
   }else if(d.openStop){
     const r=stopRecord(d.openStop);
     if(r){close();go(r.key,r.place)}
   }else if(d.openkey){
     const l=byKey(d.openkey);if(l.year==null)read(l);
     else{const who=$('query')?.value?.trim();const n=l.allNames.find(n=>who&&token(n)===token(who));leave(()=>go(l.key,n||''))}
   }else if(d.seek)leave(()=>{
       seek(+d.seek);
       if(d.cjPoint)cjFindPoint(+d.seek,d.cjPoint,!e.detail);
    })
   else if(d.land)leave(()=>choose(d.land))
   else if(d.meet){close();viewShore(d.from,d.meet,d.here);if(!e.detail)landFocus()}
   else if(d.unfold){close();$('otherDates')?.click();if(!e.detail)landFocus()}
   else if(d.shore){leave(()=>viewShore(d.shore));if(!e.detail)landFocus()}
   else if('threePlates' in d)chart.originals();
   else if(d.query){$('query').value=d.query;$('query').oninput();if(!e.detail)$('query').focus({preventScroll:true})}
   else if('about'in d)about(d.sheetyear===undefined?undefined:Number(d.sheetyear),true);
 });
 function inspection(title,body){
    show('atlas',title,'<article class="studyDetail">'+body+'</article>');
    return paper;
 }
 function witness(item,comment=''){
    const keys=item.l.source.river?.supplements||[];
    const index=comment?keys.indexOf(comment):-1;
    const selected=index>=0&&WITNESS.supplements[comment]?.note;
    show('cite',displayYear(item.y)+(selected?'条 · 胡三省注':' · 合读出处'),facingRegister(item));
    if(!selected)return;
    // Promote the exact entry in the edition's notes, leaving the
    // unaltered chronicle, its heading and its character offsets below.
    const note=paper.querySelectorAll('.glossNotes .originLine')[index];
    if(!note||note.querySelector('p')?.textContent!==WITNESS.supplements[comment].text)throw Error('注文次序');
    note.classList.add('linkedComment');note.dataset.comment=comment;
    note.querySelector('small').prepend('胡三省　');
    paper.querySelector('.facingRefs .imprint').after(note);
 }
 return {tides:(title,content)=>show('tides',title,content),travel:act=>leaveFind(act,foldPaper),studyProof:(title,content)=>show('atlasProof',title,content),search,read,yearFold,chosen,geo,years,about,open,close,back,inspection,receipt,witness,oathDetail:(head,body)=>show('oathDetail',head,body)};
}
