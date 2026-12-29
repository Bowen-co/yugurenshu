/* 与古人书 · 博闻 | SPDX-License-Identifier: GPL-3.0-only */
/* 无网络的印页读窗。只使用已验证的行框。两段录文不跨接。 */
const BZLens=(()=>{
 'use strict';
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const limit=(v,min,max)=>Math.max(min,Math.min(max,v));
 const pt=t=>[...t];
 const word=t=>!/[\s\p{P}]/u.test(t);
 function analyze(r){
   let n=0;
   const lines=r.ink.map(({l,a,z,t,xy,breakBefore,page,centers,shift,horiz})=>{
     const left=n,letters=pt(t),[x,y,w,h]=xy;
     if(letters.length!==z-a+1 || h<1|| w<1)throw new Error('印行和字数不合');
     n+=letters.length;
     return {l,a,z,letters,x,y,w,h,left,end:n,breakBefore,page,centers,shift,horiz};
   });
   const chain=lines.flatMap(line=>line.letters);
   if(chain.join('')!==pt(r.t).filter(word).join(''))throw new Error('录字与读文不合');
   return {lines,chain,n};
 }
 function pageAt(lines,i){
    return lines.findIndex(l=>i>=l.left&&i<l.end)
 }
 // 保持整行有序。焦点在本行能容下时，不从词中切开。
 function groups(model,span=8,asked=''){
   if(!Number.isSafeInteger(span)||span<1)throw new RangeError('span');
   const result=[],q=pt(asked||'').filter(word),x=focus(model,asked),y=x+q.length;
   const match=!!q.length&&q.every((c,i)=>model.chain[i+x]===c);
   model.lines.forEach((line,j)=>{
      const n=line.end-line.left,left=Math.max(0,x-line.left),right=Math.min(n,y-line.left);
      const last=match&&left<right?Math.min(right,left+span):left;
      // 相同屏数下，优先均分，避免零散一字独占一屏。
      const cost=[0],prev=[];
      for(let z=1;z<=n;z++){
        cost[z]=Infinity;
        if(left<z&&z<last)continue;
        for(let a=Math.max(0,z-span);a<z;a++){
          const loss=cost[a]+1+(span-z+a)**2/(span*span*n);
          if(loss<cost[z]){cost[z]=loss;prev[z]=a}
        }
      }
      const ranges=[];
      for(let stop=n;stop;){
        const start=prev[stop];
        ranges.push({j,start,stop,lo:line.left+start,hi:line.left+stop});
        stop=start
      }
      result.push(...ranges.reverse())
   });
   return result
 }
 function focus(model,asked){
   if(!asked)return 0;
   const q=pt(asked).filter(word);if(!q.length)return 0;
   const j=model.chain.findIndex((c,i)=>c===q[0]&&q.every((a,k)=>a===model.chain[i+k]&&(k===0||!model.lines.some(l=>l.left===i+k&&l.breakBefore))));
   return j<0?0:j
 }
 function crop(line,start,stop,frame){
   if(line.horiz==='rl'){
      const n=line.end-line.left,unit=line.w/n;
      const point=i=>line.x+line.w-(line.centers?.[i]??unit*(i+.5));
      const points=Array.from({length:stop-start},(_,i)=>point(start+i));
      const left=points.at(-1)-unit/2,end=points[0]+unit/2;
      const width=Math.min(frame.w,Math.max(unit*8.1,line.h*6,end-left+unit*1.4));
      const vleft=limit((left+end-width)/2,0,Math.max(0,frame.w-width));
      return {cy:line.y+line.h*.5,vleft,width,left,h:line.h,inkWidth:end-left,step:unit,points,horiz:true}
   }
   const count=line.end-line.left,dy=line.h/count;
   const y=index=>line.y+(line.centers?line.centers[index]:dy*(index+.5));
   const points=Array.from({length:stop-start},(_,i)=>y(start+i));
   const step=dy*(line.centers?.length?0.88:1);
   const top=points[0]-.49*step,bot=points.at(-1)+.49*step;
   const mid=(top+bot)*.5,height=Math.max(dy*9.55,bot-top+dy*1.15);
   const [first,last]=line.shift||[0,0];
   const cx=line.x+line.w/2+first+(last-first)*(mid-line.y)/line.h;
   const w=Math.min(line.w,dy*1.67)+Math.abs(last-first)*(bot-top)/line.h;
   const vtop=limit(mid-height/2,0,Math.max(0,frame.h-height));
   return {cx,vtop,height,top,w,inkHeight:bot-top,step,points};
 }
 function frameHit(model,point){
   let best=Infinity,fit=0;
   for(const line of model.lines){
     const horizontal=line.horiz==='rl',size=horizontal?line.w:line.h;
     const zone=limit(horizontal?(line.x+line.w-point.x)/size:(point.y-line.y)/size,0,.99999);
     const x=line.x+line.w*(horizontal?1-zone:.5),y=line.y+line.h*(horizontal?.5:zone);
     const d=(x-point.x)**2+(y-point.y)**2;
     if(d<best){
       best=d;
       const cell=line.centers?line.centers.reduce((prev,v,i,all)=>Math.abs(v-zone*size)<Math.abs(all[prev]-zone*size)?i:prev,0):Math.floor(zone*(line.end-line.left));
       fit=line.left+cell
     }
   }
   return fit
 }
 return Object.freeze({analyze,pageAt,groups,focus,crop,frameHit});
})();
if(typeof module==='object'&&module.exports)module.exports=BZLens;
