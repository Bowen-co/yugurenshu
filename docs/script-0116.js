'use strict';
// Each bibliographic link is a deliberate user action. No resource under these
// hosts is loaded by the viewer itself. The printed file references work offline.
const references={
 kr:'https://github.com/kanripo/KR1e0001',
 cq:'https://github.com/QuinnyXu/chunqiu',
 cp:'https://github.com/Seshat-Global-History-Databank/cliopatria'
};
const ccAttribution=()=>outside('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0');
const ccShare=()=>outside('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0');
const pinned=(key,meta)=>{
 const prefix='https://raw.githubusercontent.com/'+references[key].split('com/')[1]+'/';
 if(!meta.url.startsWith(prefix))throw Error('不在固定来源 '+key);
 const [rev,...files]=meta.url.slice(prefix.length).split('/');
 if(!/^[a-f0-9]{40}$/.test(rev))throw Error('版本识别失败 '+key);
 return {rev,file:files.join('/'),link:references[key]+'/blob/'+rev+'/'+files.join('/')};
};
const springRights=()=>{
 const a=pinned('cq',ANNALS.csv[0]),b=pinned('kr',ANNALS.books[1]),c=pinned('cp',CP.meta);
 return `<p>春秋经传节录取自 ${outside('https://github.com/kanripo','漢籍リポジトリ Kanripo')}，${outside(references.kr+'/tree/'+b.rev,'KR1e0001《春秋左傳》')}，底本标记 tls。去掉页签、数字条码和技术元数据，合行、节录，另作分段、题签、白话与并读。所用节录和相应改编按 ${ccShare()} 共享。</p>
 <p>系年、地望参考 ${outside(references.cq+'/tree/'+a.rev,'经纬春秋 · chunqiu.timechorus.com')} 的 events.csv、places.csv，${outside(references.cq+'/blob/'+a.rev+'/DATA_LICENSE.md','数据许可')} ${ccAttribution()}。依条号择取、配读和标注，保留定位信度。表中转引的纸本并未由本书独立核读。</p>
 <p>前722至404年取 ${outside(references.cp+'/tree/'+c.rev,'Cliopatria · Seshat Global History Databank')}。J. Bennett, E. Mutch, A. Tollefson, E. Chalstrey, M. Benam, E. Cioni, J. Reddish, J. Zsambok, J. Levine, C. Cook, P. Francois, D. Hoyer &amp; P. Turchin，${outside('https://doi.org/10.1038/s41597-025-04516-9','Scientific Data 12, 247 (2025)')}。${outside(references.cp+'/blob/'+c.rev+'/LICENSE.md','数据许可')} ${ccAttribution()}。只取有单绘轮廓的本区政治实体，按有效期间分组、截取年份、投影、译名、排字、设色。排字点由多边形内部取位，不能作城址。上游并未为选编或解释背书。</p>
 <p>地形阴影取 ${outside('https://www.naturalearthdata.com/downloads/10m-raster-data/10m-shaded-relief/','Natural Earth · Shaded Relief')} 公版数据 SR_HR（包内 2.0.0）。按经纬网取东经 92–136°、北纬 19–50°，重新设色、淡出。仅供现代地貌参照。</p>`;
};
function localGeo(p){
 const older=p.sourceId==='CP';
 const key=older?pinned('cp',CP.meta):null;
 return `<details class="sourceTable"><summary>这期图的原始记录</summary>
 <p>${geographyOf(p)} · ${plateName(p)} · ${p.features.length} 个单绘轮廓。</p>
 ${older?`<p>${outside(key.link,'cliopatria.geojson.zip')}，CP 编号是解压后 GeoJSON 的文件行号。图中「周」按 Eastern Zhou 简写。Xu 沿用底表原拼写，未据音译认定汉字。各国源记录跨度不同，图期取这些跨度的交集。</p><p class="digest">${key.rev}<br>SHA-256　${CP.meta.sha256}</p>`:''}
 <div class="placefile">${p.features.map(({properties:a})=>`<div><b>${esc(a.name)}</b><span>${older?esc(a.label)+' · 前'+a.range.join('–')+'年<br>':''}${esc(a.ref)}${older?' · '+esc(a.code):''}</span></div>`).join('')}</div></details>`;
}
function krCol(c,b,d,segment=c.frag,phrase=c.line){
 const r=d.spring,meta=ANNALS.books[r.vol],src=pinned('kr',meta),v=segment;
 const here=r.ranges.indexOf(v);
 const lines=t=>'第 '+t.a+'–'+t.z+' 行';
 const lineLink=t=>outside(src.link+'#L'+t.a+'-L'+t.z,lines(t));
 return `<h4>《春秋左傳》${shortReign(r)}</h4>
 <p>${outside('https://github.com/kanripo','漢籍リポジトリ Kanripo')} · KR1e0001 / tls · ${ccShare()}<br>${src.file}　${lineLink(v)} · ${v.section}　${v.section[0]==='A'?'经':'传'}</p>
 <blockquote>${marked(v.text,phrase)}</blockquote>
 <p>年次标目在第 ${r.header[0]} 行「${esc(r.header[1])}」。底本保留异体与标点。删技术标记后合行，按阅读需要分段。段间「……」为编者节略，首尾亦有节选。</p>
 <details><summary>${r.ranges.length} 段的逐段定位</summary>${r.ranges.map((q,i)=>`<div class="register"><small>${i+1}　${q.section}　${lineLink(q)}${i===here?'　· 当前选句':''}</small><p>${esc(q.text)}</p></div>`).join('')}</details>
 <details><summary>转录本的固定版本</summary><p class="digest">${src.rev}<br>SHA-256　${meta.sha256}</p></details>
 ${eventCol(r)}${pointCol(POS[SPRING[c.doc].scene])}`;
}
function rowInCSV(row,kind){
 const meta=ANNALS.csv[kind],a=pinned('cq',meta);
 return outside(a.link+'#L'+row.line,(kind?'places':'events')+'.csv · '+row.id+' · 第 '+row.line+' 行');
}
function eventCol(r){
 const e=r.event;
 return `<h4>公元纪年从哪里来</h4><p>经纬春秋 · chunqiu.timechorus.com　${ccAttribution()}<br>${rowInCSV(e,0)}。${e.lu_reign}，表列前${r.year}年。源表所引 ${e.source_ids.replaceAll(';','、')}。${r.other?`另记越伐吴，见 ${rowInCSV(r.other,0)}。`:''}</p>
 <p class="fine">只借年次、地名和编年索引对照。年题和叙事层次以各选段说明为准，不把编年表的标题当正文。</p>`;
}
function pointCol(c){
 const point=c.record;
 if(!point)return '';
 const ok=!!c.event,rate=({high:'高',medium:'中',low:'低'})[point.coord_certainty];
 return `<h4>${esc(point.ancient_name)}　·　${ok?'只取概位':'不落点'}</h4><p>${esc(reasonAt[point.id])}</p>
  <p>经纬春秋 · chunqiu.timechorus.com，${ccAttribution()}。${rowInCSV(point,1)}。定位信度${rate}。${ok?'地名表取北纬 '+point.lat+'°、东经 '+point.lng+'°。':''}</p>
  <details><summary>地名表的原注与异说</summary>${point.id==='L_JIAGU'?'<p>地名表收了莱芜一说，也记下另一处相距很远的说法。前后几次判断都留在原注里。下列是表中所取的一说，本图没有据此标出会面处。</p>':point.id==='L_CHANGSHAO'?'<p>原表给了一组坐标，同时写明异说很多。这里留地名，不画点。</p>':''}<p>${esc(point.modern_location)} · ${esc(point.source_ids).replaceAll(';','、')}</p><p>${esc(point.coord_basis)}</p>
  <p class="fine">以上是表中考订。本书未独立核阅其引用的纸本或遗址。政域、地名出自不同制图者，二者可能错位，勿据点的位置反证归属。</p></details>`;
}
function roleSource(n,r,c){
 if(!c.spring||r.inTitle)return '';
 const data=ANNALS.selections[c.doc],src=pinned('kr',ANNALS.books[data.vol]);
 const v=data.ranges.find(t=>r.start>=t.start&&r.end<=t.end);
 if(!v)throw Error('国名跨过节选 '+n+c.doc);
 const per=n==='鲁'&&c.doc==='C684'?'「我」依鲁庄公年条和 E047 的编年标引读作鲁，原句并无「鲁」字。':'';
 return `<p class="fine">${per}${v.section}　${outside(src.link+'#L'+v.a+'-L'+v.z,'转录本第 '+v.a+'–'+v.z+' 行')}</p>`;
}
