'use strict';
const $=id=>document.getElementById(id);
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
const prefersStill=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const outside=(url,label)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
const paths={
 page:'M4 5h5l3 2 3-2h5v14h-5l-3 2-3-2H4ZM12 7v14M15 5l3-3v13l-3 3',
 search:'M17 17l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
 history:'M3 4v6h6M3 10a9 9 0 1 1 2 8M12 7v5l4 2',
 fit:'M3 8V3h5M16 3h5v5M3 16v5h5M16 21h5v-5M10 10h4v4h-4z',
 map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6M9 3v15m6-12v15',
 back:'M3 11h13a5 5 0 0 1 0 10h-3M9 5 3 11l6 6',right:'M8 5l7 7-7 7',x:'M5 5l14 14M5 19 19 5',
 arrow:'M1 12h22M16 6l7 6-7 6',down:'M5 9l7 7 7-7',
 book:'M12 6c-3-2-7-2-10-1v14c3-1 7-1 10 1 3-1.7 7-2 10-1V5c-3-1-7-1-10 1ZM12 6v14',
 library:'M4 3h4v18H4ZM11 3v18M14 4l4-1 4 17-4 1ZM4 7h4m-4 9h4',plus:'M4 12h16M12 4v16',minus:'M4 12h16',
 twin:'M3 4h6v16H3ZM15 4h6v16h-6z',
 span:'M3 12h18M3 7v10M21 7v10M9 9v6M15 9v6',mark:'M5 3h14v18l-7-5-7 5z',
 ink:'M3 20Q4 12 10 7T22 3Q19 12 13 17T3 20ZM2 22l12-12',
};
const icon=k=>`<svg class="icon" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
for(const node of document.querySelectorAll('[data-icon]'))node.outerHTML=icon(node.dataset.icon);
const sourceName=b=>earlyBook(b.id)?'《左传》'+shortReign(DOCS[b.id].spring):({'Z01-C02':'《资治通鉴》周纪二','Z01-C03':'《资治通鉴》周纪三','Z01-C04':'《资治通鉴》周纪三',report:'《史记》卷七十四',X:'《史记》荀卿传文',M3:'《孟子》梁惠王上',M5:'《孟子》梁惠王上'}[b.id]||'纪年稿 · 转述');
function breathe(node,frames,duration=325){
 if(!node.animate||prefersStill()||document.hidden)return;
 node.getAnimations().forEach(a=>a.cancel());
 node.animate(frames,{duration,easing:'cubic-bezier(.2,.78,.26,1)'});
}
const marked=(sentence,word)=>{const i=sentence.indexOf(word);return i<0?esc(sentence):esc(sentence.slice(0,i))+'<mark>'+esc(word)+'</mark>'+esc(sentence.slice(i+word.length))};
const variantMap=Object.fromEntries([
 '並并亂乱來来係系備备傳传傷伤僑侨價价儀仪兇凶內内兩两凍冻別别則则劌刿務务勝胜勞劳勢势勸劝卻却厭厌參参吳吴問问啟启喪丧單单嘆叹嘗尝國国圍围圓圆圖图執执堅坚堯尧報报塗涂壓压壞坏壯壮壺壶夾夹',
 '奪夺嬰婴孫孙學学宮宫實实寫写寬宽寵宠將将專专對对屬属帥帅師师幾几廢废廬庐弒弑張张強强彌弥後后從从復复徵征恆恒恥耻悅悦惡恶愛爱憂忧憖慭應应懲惩懷怀懸悬懼惧戰战戶户揚扬損损撫抚撻挞擇择擊击',
 '擔担據据攜携敗败敵敌數数斂敛斃毙於于時时晉晋曆历書书會会東东條条棄弃業业榮荣樂乐標标樹树機机檢检權权歡欢歲岁歷历歸归殘残殲歼殺杀毀毁氣气決决況况洩泄減减測测溫温滅灭漢汉漿浆潛潜潰溃澤泽',
 '濁浊濟济濱滨為为無无煩烦熱热營营燭烛爭争爾尔牆墙犧牺猶犹獄狱獲获獻献產产畝亩異异疇畴發发盜盗盡尽眾众確确禦御禮礼稅税稱称穀谷穫获築筑簞箪糧粮糾纠紀纪約约細细終终絕绝給给統统綏绥經经緯纬',
 '縋缒縣县總总績绩繫系繼继纔才罰罚義义習习聞闻聲声職职聽听脣唇臨临臺台與与興兴舉举舊旧茲兹荊荆莊庄華华萊莱萬万藥药蘭兰處处虛虚號号衆众術术補补複复襲袭見见視视親亲觀观討讨記记訟讼訪访設设',
 '許许詒诒詩诗語语說说誰谁談谈請请論论諫谏諸诸諺谚謀谋謂谓謳讴謹谨譏讥議议護护讀读變变讎雠讒谗豈岂豐丰負负財财責责貳贰貴贵賂赂賄贿資资賜赐賞赏賢贤賤贱賦赋質质贊赞趙赵趨趋車车軌轨軍军軻轲',
 '軾轼載载輔辅輕轻轂毂轉转轍辙辭辞辯辩農农進进遊游運运過过達达違违遠远適适遷迁選选遺遗還还邊边鄉乡鄒邹鄭郑鄰邻錐锥錯错鐵铁鑄铸鑑鉴鑒鉴長长門门開开閎闳間间闕阙關关陣阵陳陈陸陆陽阳隊队際际',
 '險险隱隐雖虽雞鸡離离難难雲云韓韩須须頌颂頒颁題题顏颜願愿顧顾顯显飽饱養养餓饿餘余饑饥馬马馮冯馳驰駐驻駢骈騶驺驕骄體体魚鱼魯鲁鮮鲜鯢鲵鯨鲸鹽盐麥麦黃黄黨党鼈鳖齊齐齒齿龍龙'
].join('').match(/../gu).map(pair=>[...pair]));
const searchChar=g=>/[\s\p{P}]/u.test(g)?'':variantMap[g]||g.toLowerCase();
const token=txt=>Array.from(txt,searchChar).join('');
// Keep a separate map to the UTF-16 boundaries used by our unmodified excerpts.
// Never join two fields or two cuts of a source to manufacture a search result.
function concordanceText(text){
 const starts=[],ends=[];
 let key='',offset=0;
 for(const glyph of text){
   const k=searchChar(glyph);
   for(let j=0;j<k.length;j++){starts.push(offset);ends.push(offset+glyph.length)}
   key+=k;offset+=glyph.length;
 }
 return {key,starts,ends};
}
function offsets(rec,query,from=0){
 if(!query)return null;
 const i=rec.key.indexOf(query,from);
 return i<0?null:{i,a:rec.starts[i],z:rec.ends[i+query.length-1]};
}
const matches=(text,q)=>token(text).includes(q);
