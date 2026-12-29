'use strict';
// Expand the existing, one-glyph search fold only. Quoted text, labels,
// character offsets and statement membership always use the source form.
const spellingPairs=[
 '敎教絃弦絶绝鍾钟軀躯羣群専专増增闕阙䖍虔徃往舎舍斷断衞卫憐怜㢘廉憲宪',
 '聖圣榮荣誚诮讓让嚴严積积駭骇詔诏節节臋臀畢毕寛宽蕩荡滌涤廣广納纳',
 '鴻鸿臚胪惻恻蠶蚕贖赎綰绾廼乃賕赇諭谕饗飨斬斩踰逾旣既吳吴呉吴罷罢',
 '緹缇縈萦蘄蕲舊旧歲岁嵗岁復复沒没隨随訓训綬绶縛缚爲为饑饥爭争諡谥'
].join('').match(/../gu);
for(const pair of spellingPairs){
 const [glyph,match]=[...pair];
 if(variantMap[glyph]&&variantMap[glyph]!==match)throw Error('检索字形冲突 '+glyph);
 variantMap[glyph]=match;
}
