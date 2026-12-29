'use strict';
// No additional territorial record. The reference image is a print of three
// dated plates. The only animated scalar is the opacity of an entire print.
// No vertex, event, name membership or inferred boundary depends on opacity.
const seamYears=[405,404,403];
function seamDepth(y){
 const d=Math.max(y-405,403-y,0);
 if(d>=16)return 0;
 const t=1-d/16;
 return t*t*(3-2*t);
}
function makeWatershed(outline,project,pigment){
 const sheets=seamYears.map(plate),cover=$('watershed'),normal=$('polities'),key=$('joinKey');
 const byName=sheets.map(p=>new Map(p.features.map(f=>[f.properties.name,f])));
 const shared=[...byName[0].keys()].filter(n=>byName.every(d=>d.has(n)));
 const anchor=(p,f)=>sheets.includes(p)&&commonSeats[f.properties.name]||RIVER.labels[f.properties.ref];
 // Label fitting is independent of the clip. Even very narrow overlaps count.
 let last,mark='',built=false;
 function paint(){
   // The clip paths use exact, same-name geometries, in the same projection
   // as the main atlas. Differing, unmatched and missing areas stay striped.
   const defs=[],islands=[];
   let z=0;
   for(const n of shared){
     const [e,m,w]=byName.map(d=>d.get(n));
     for(const [i,f] of [e,m].entries())defs.push(`<clipPath id="reach${z}x${i}" clipPathUnits="userSpaceOnUse">${outline(f,'clip-rule="evenodd"')}</clipPath>`);
     islands.push(`<g clip-path="url(#reach${z}x0)"><g clip-path="url(#reach${z}x1)">${outline(w,'class="islet" fill="url(#i'+pigment(n)+')" data-country="'+n+'"')}</g></g>`);
     z++;
   }
   // Ink underneath is a wash of presence in the *cartography*. A group's
   // transparency is applied only once, even on overlapping features.
   const shape=sheets.map(p=>p.features.map(f=>outline(f,'clip-rule="evenodd"')).join('')).join('');
   const prints=sheets.map(p=>'<g opacity=".145">'+p.features.map(f=>outline(f,'fill="url(#i'+pigment(f.properties.name)+')"')).join('')+'</g>').join('');
   cover.innerHTML=`<defs>
    <pattern id="crossgrain" patternUnits="userSpaceOnUse" width=".193" height=".193">
     <path d="M-.025 .025L.025-.025M0 .193L.193 0M.168 .218L.218 .168" fill="none" stroke="#234f4a" stroke-width=".0145" opacity=".53"/>
    </pattern>
    <radialGradient id="fog" gradientUnits="userSpaceOnUse" cx=".3" cy="-.6" r="10.8">
     <stop stop-color="#c5b587"/><stop offset=".6" stop-color="#b8c7ac"/><stop offset="1" stop-color="#e0d4af"/>
    </radialGradient>${defs.join('')}<clipPath id="united" clipPathUnits="userSpaceOnUse">${shape}</clipPath></defs>
    <g clip-path="url(#united)">
     <rect fill="url(#fog)" opacity=".81" x="-11" y="-7" width="20" height="19"/>
     ${prints}
     <rect fill="url(#crossgrain)" x="-11" y="-7" width="20" height="19"/>
    </g>${islands.join('')}`;
   // Cache only the fixed wash. The 43 original outlines remain the fallback,
   // and the live intersections above them retain their own pointer targets.
   // Avoid a second SVG renderer on each opacity step.
   const stencil=cover.children[1];stencil.setAttribute('opacity','.82');
   const paper=document.createElementNS('http://www.w3.org/2000/svg','image');
   for(const [k,val] of Object.entries({x:-10,y:-6,width:18,height:17,'pointer-events':'none',visibility:'hidden'}))paper.setAttribute(k,val);
   paper.addEventListener('load',()=>{
     stencil.setAttribute('display','none');
     paper.removeAttribute('visibility');
   },{once:true});
   paper.addEventListener('error',()=>paper.remove(),{once:true});
   paper.setAttribute('opacity','.82');stencil.after(paper);
   paper.setAttribute('href','assets/ad817c93a49a818d489849fc.webp');
   built=true;
 }
 function ink(y){
   const d=seamDepth(y);
   if(d===last)return;
   if(d&&!built)paint();
   last=d;
   normal.style.opacity=d?String(1-d):'';
   cover.style.display=d?'':'none';cover.setAttribute('opacity',String(d));
   const changed=key.hidden===!!d;
   const phase=d===1?'same':d>=.5?'near':d?'edge':'';
   const now=!!d;
   if(phase!==mark||key.hidden===now){
     mark=phase;key.hidden=!now;
     $('map').dataset.contact=phase;
     $('desk').classList.toggle('hasJoin',now);
   }
   return changed;
 }
 function place(left,room,top,height,vertical){
   if(key.hidden)return;
   const short=height-top<195||room<490;
   key.classList.toggle('brief',short||vertical);
   key.classList.toggle('min',height-top<95);
   let x=left+Math.max(9,room*(short?.038:.049));
   let y=top+Math.max(0,Math.min(12,(height-top)*.017));
   const banner=$('banner');
   if(!banner.hidden){
     const edge=banner.offsetLeft+banner.offsetWidth;
     if(banner.offsetTop<y+key.offsetHeight+5&&edge>x-5){
       if(edge+17+key.offsetWidth>left+room-45)key.classList.add('brief');
       x=edge+Math.min(room*.04,18);
       if(banner.offsetWidth>=banner.offsetHeight)y=Math.max(top,banner.offsetTop+(banner.offsetHeight-key.offsetHeight)*.5);
     }
   }
   key.style.left=Math.floor(x)+'px';
   key.style.top=Math.floor(y)+'px';
 }
 function panel(v){
   const s=sheets[v];
   const labels=[],used=[];
   const fs=.95;
   const first=['晋','赵','魏','韩','秦','齐','楚','燕','宋','蜀','越','巴','周','郑','中山'];
   for(const n of first){
     const f=byName[v].get(n);
     if(!f)continue;
     const [x,y]=project(RIVER.labels[f.properties.ref]);
     const level=['晋','赵','魏','韩','秦'].includes(n)?fs:fs*.85;
     const a=n.length*level,b=level;
     if(used.some(([u,t,w,h])=>Math.abs(u-x)<(a+w)*.75&&Math.abs(t-y)<(b+h)*.67))continue;
     used.push([x,y,a,b]);
     labels.push(`<text x="${x}" y="${y}" data-ink="${n}" font-size="${level}" text-anchor="middle" dominant-baseline="central">${n}</text>`);
   }
   const outlines=s.features.map(f=>outline(f,'stroke="#fff1c9" stroke-width=".026" fill="url(#i'+pigment(f.properties.name)+')"')).join('');
   return `<figure data-facsimile="${v}" hidden><svg role="img" aria-label="${geographyOf(s)} ${plateName(s)}，与另两幅同一视野" viewBox="-10.15 -6.27 18.35 17.3" preserveAspectRatio="xMidYMid meet">
    <rect x="-50" y="-60" width="100" height="120" fill="#b9d6cf"/><use href="#land" fill="#efe9d4"/>${outlines}<use href="#rivers" fill="none" opacity=".38"/>
    <g class="specType">${labels.join('')}</g></svg>
    <figcaption>${geographyOf(s)}　·　${plateName(s)}图　·　原轮廓</figcaption></figure>`;
 }
 function originals(){
   if(scale.busy())return;
   const y=current().y;
   const intro=`<div class="by">${displayYear(y)} · 分期图与编年记事</div>
    <h3>三家受命，图却换了两次</h3>
    <p class="captionLead">这批图在前404年分画韩、赵、魏，前403年又换了图源。来回点下面三个年份，留意西边的秦。</p>
    <section class="facsimiles">
     <div class="specYears">${seamYears.map((k,i)=>`<button data-spec="${i}">${shortYear(k)}</button>`).join('')}</div>
     ${sheets.map((_,i)=>panel(i)).join('')}
    </section>
    <p>三幅图在同一视野中照原轮廓重绘，国名择要标出。蜀、巴在后一套图上才画出，凭这点不能断言它们在这一年出现。</p>
    <h4>书里记下的两件事</h4>
    <div class="specRecords">
     <button data-seek="403"><b>前403年</b><span>${measureCuts.grant.text}</span><small>周王承认三家为诸侯。看这一年</small></button>
     <button data-seek="376"><b>前376年</b><span>${measureCuts.part.text}</span><small>书中在二十七年后另记废君、分地。看这一年</small></button>
    </div>
    <p>这里按宋代《资治通鉴》卷一的编年读。两条都没有列出可以逐年描画的界线。不能拿图上「晋」字消失的一年给晋国定终年。</p>
    <details class="specSource"><summary>查两条原文的卷次与版本</summary>
    <p>司马光《資治通鑑》卷一《周紀一》，周威烈王二十三年与安王二十六年。漢籍リポジトリ文渊阁四库本转录，节选、去注、合行、标点与译意依 ${outside('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0')}。${[25,642].map((line,i)=>outside('https://github.com/kanripo/KR2b0007/blob/'+EDITION+'/KR2b0007_001.txt#L'+line+'-L'+(line+1),i?'第642–643行':'第25–26行')).join('　')}</p>
    <p class="digest">KR2b0007_WYG_001 · ${EDITION}</p></details>
    <h4>斜纹是怎样画的</h4>
    <p>把三幅原图按经纬对齐。三图都画在同一国名下的部分保留国色。其余有图形的部分把原色淡印在一起，铺上斜纹。有的地方画法不同，有的只在个别图上画出。重合也只说明三幅图画得相近。</p>
    <p>前405、前404、前403三年共看这幅参照图，国名各随本期。两侧各用十五年渐次收淡参照层，露出本期原绘。深浅只为翻图顺眼，不能据此推断疆界演变的年份或速度。现代水陆仅作方位参照。</p>
    <button class="under" data-join-source>核对本年图源</button>`;
   const root=reader.inspection('三图异绘',intro);
   function swap(v){
    for(const e of root.querySelectorAll('[data-facsimile]'))e.hidden=+e.dataset.facsimile!==v;
    for(const e of root.querySelectorAll('[data-spec]'))e.setAttribute('aria-pressed',String(+e.dataset.spec===v));
   }
   for(const e of root.querySelectorAll('[data-spec]'))e.onclick=()=>swap(+e.dataset.spec);
   root.querySelector('[data-join-source]').onclick=()=>reader.geo(null,'');
   swap(clamp(405-y,0,2));
 }
 key.onclick=originals;
 return {anchor,ink,place,originals,prepare(){
    // Only the invisible, registered reference print. The year's actual
    // paths and labels are still selected by ink(y) when the reader arrives.
    if(!built)paint();
 }};
}
