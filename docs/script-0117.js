'use strict';
// Hand off between *complete* dated shapes. Never synthesize a boundary
// or a point in between. Only the chosen sheet can receive a click. Keep
// the current ink weights when a gesture crosses a second edge or reverses.
function makeFlow(){
 const layer=$('polities'),live=$('states'),world=$('world'),past=$('afterimage'),names=$('names'),pointers=$('pointers');
 const NS='http://www.w3.org/2000/svg';
 let raf=0,lastTime,tick,head=1,pose=null,inks=[],letters=null,finalize=null,move=null;
 let priorDate=null,priorTime=-Infinity;
 // Ten years per sweep needs less history on screen than one year per
 // stroke. Measure the time between changes of the *printed plate*. An
 // isolated change or a one-year crossing retains the full hand-off.
 function speed(){
   const dragging=$('desk').classList.contains('scrub');
   const now=performance.now(),date=Number($('rail').dataset.year),delta=Math.abs(date-priorDate);
   const interval=now-priorTime;
   const rate=dragging&&interval<220&&delta>=3?(delta-2)/Math.max(12,interval):0;
   priorTime=dragging?now:-Infinity;priorDate=date;
   return clamp((rate-.04)/.19,0,1);
 }
 const lerp=(a,b,u)=>a+(b-a)*u;
 const set=(el,x,y)=>el.style.transform=`translate(${x}px,${y}px)`;
 // Keep one request alive across successive pointer samples. Restarting
 // a clock on each move can starve the map while the thumb keeps moving.
 function loop(now){
   raf=0;
   const dt=lastTime==null?0:Math.max(0,now-lastTime);
   lastTime=now;
   tick?.(dt);
   if(tick)raf=requestAnimationFrame(loop);
 }
 function snapshot(buttons){
   return buttons.filter(k=>!k.hidden&&k.seat).map(k=>{
     const [x,y,w,h]=k.seat;
     return {n:k.dataset.n,k,x:x+w/2,y:y+h/2,w,h,a:1};
   });
 }
 function clear(){
   if(raf)cancelAnimationFrame(raf);
   raf=0;head=1;lastTime=tick=undefined;
   for(const t of inks)t.node.remove();
   inks.length=0;
   live.style.removeProperty('opacity');
   world.style.removeProperty('transform');
   layer.classList.remove('blending');
   past.replaceChildren();pointers.style.removeProperty('opacity');
   for(const k of names.children)k.style.removeProperty('opacity');
   names.classList.remove('settling');
   pose=letters=finalize=move=null;
 }
 function settle(){if(finalize)finalize()}
 function before(sheet,target,buttons,location){
   if(!sheet||prefersStill()||document.hidden){
     settle();return null;
   }
   // This is the last pose actually shown, not the destination of the
   // interrupted transition. No geometry reads are needed here.
   const start=pose||location,old=letters||snapshot(buttons);
   const same=sheet===target,rush=speed();
   if(!same&&head>.006){
     const group=document.createElementNS(NS,'g');
     group.classList.add('retired');group.setAttribute('aria-hidden','true');
     group.append(...live.children);
     layer.insertBefore(group,live);
     inks.push({sheet,node:group,a:head});
   }
   // Revive an existing sheet at its visible opacity when scrubbing back.
   let found=same?head:0;
   inks=inks.filter(t=>{
     if(t.sheet===target){found+=t.a;t.node.remove();return false}
     if(t.a<.009){t.node.remove();return false}
     return true;
   });
   inks.sort((p,q)=>q.a-p.a);
   for(const t of inks.splice(4-Math.round(rush*2)))t.node.remove();
   const sum=inks.reduce((n,t)=>n+t.a,found)||1;
   for(const t of inks){t.from=t.a/=sum;t.node.style.opacity=t.a}
   head=found/sum;live.style.opacity=head;
   layer.classList.toggle('blending',inks.length!==0);
   names.classList.add('settling');
   return {start,old,rush,base:head,change:sheet.sourceId!==target.sourceId};
 }
 function after(plan,buttons,goal,fast){
   if(!plan)return;
   const {old,base,change}=plan;
   let {start}=plan,next=snapshot(buttons);
   const out=[],rows=[];
   const travelled=Math.abs(goal[2]-start[2])>.004||Math.abs(goal[0]-start[0])>.07||Math.abs(goal[1]-start[1])>.07;
   // Map the old printed position to the final camera. Large displacements
   // should dissolve locally instead of travelling through unrelated places.
   const remap=r=>[goal[0]+(r.x-start[0])*goal[2]/start[2],goal[1]+(r.y-start[1])*goal[2]/start[2]];
   const used=new Set();
   for(const k of next){
     let best,score=Infinity;
     for(const item of old){
       if(k.n!==item.n||item.a<.015)continue;
       const [x,y]=remap(item),d=Math.hypot(x-k.x,y-k.y);
       if(d<=(k.k.site?3:Math.min(65,Math.max(k.h*1.15,33)))&&d<score){best=item;score=d}
     }
     if(best)used.add(best);
     const startX=best?.x??start[0]+(k.x-goal[0])*start[2]/goal[2];
     const startY=best?.y??start[1]+(k.y-goal[1])*start[2]/goal[2];
     rows.push({...k,x0:startX,y0:startY,a0:best?.a??0,x1:k.x,y1:k.y});
   }
   for(const t of old)if(!used.has(t)&&t.a>.04){
     const k=t.k.cloneNode(true);
     k.removeAttribute('style');k.removeAttribute('id');k.hidden=false;
     k.classList.remove('hover','responding');
     k.tabIndex=-1;
     const [x1,y1]=remap(t);
     const v={...t,k,x0:t.x,y0:t.y,x1,y1,a0:t.a};
     rows.push(v);out.push(k);v.retiring=true;
   }
   past.replaceChildren(...out);
   const duration=fast?lerp(change?225:172,change?128:92,plan.rush):travelled?396:change?375:295;
   let elapsed=0,debt=0,shown=0;
   function paint(t){
     const z=fast?1-(1-t)**2:t*t*(3-2*t);
     head=lerp(base,1,z);live.style.opacity=head;
     for(const r of inks){r.a=r.from*(1-z);r.node.style.opacity=r.a}
     if(travelled){
       pose=start.map((v,i)=>lerp(v,goal[i],z));
       world.style.transform=`translate(${pose[0]}px,${pose[1]}px) scale(${pose[2]})`;
     }else{pose=goal;world.style.removeProperty('transform')}
     kjPose(pose);
     pointers.style.opacity=clamp((z-.6)/.4,0,1);
     for(const v of rows){
       v.x=lerp(v.x0,v.x1,z);v.y=lerp(v.y0,v.y1,z);
       v.a=v.retiring?v.a0*clamp(1-z*1.48,0,1):v.a0?lerp(v.a0,1,z):clamp((z-.25)/.75,0,1);
       set(v.k,v.x-v.w/2,v.y-v.h/2);
       v.k.style.opacity=v.a;
     }
     letters=rows;
   }
   // The reader can grab the map before a hand-off finishes. Apply the
   // new pan/zoom to *both* ends of the in-flight movement, preserving
   // the current ink and clock. Refit type against the new target seats.
   move=(fresh,dest)=>{
     const factor=dest[2]/goal[2];
     const x=v=>dest[0]+(v-goal[0])*factor,y=v=>dest[1]+(v-goal[1])*factor;
     start=[x(start[0]),y(start[1]),start[2]*factor];
     next=snapshot(fresh);
     const seats=new Map(next.map(v=>[v.k,v]));
     for(let i=rows.length-1;i>=0;i--){
       const v=rows[i],item=seats.get(v.k);
       if(!item&&!v.retiring){rows.splice(i,1);v.k.style.removeProperty('opacity');continue}
       v.x0=x(v.x0);v.y0=y(v.y0);
       v.x1=item?.x??x(v.x1);v.y1=item?.y??y(v.y1);
       if(item){v.w=item.w;v.h=item.h;seats.delete(v.k)}
     }
     goal=dest;
     for(const v of seats.values())rows.push({...v,
       x0:start[0]+(v.x-goal[0])*start[2]/goal[2],y0:start[1]+(v.y-goal[1])*start[2]/goal[2],
       a0:0,x1:v.x,y1:v.y});
     paint(elapsed/duration);
   };
   finalize=()=>{
     if(travelled)kjPose(goal);
     for(const v of next)set(v.k,v.x-v.w/2,v.y-v.h/2);
     clear();
   };
   tick=dt=>{
     // Decay the time debt after missed frames. The first step remains
     // short. A slow device can finish without skipping a complete sheet.
     const nominal=fast?27:34;
     if(dt>0){
       const cap=Math.min(duration*.18,shown?Math.max(nominal,Math.min(fast?42:71,dt+debt*.38)):nominal);
       const stride=Math.min(cap,dt+debt*.38);
       debt=Math.min(duration*.36,Math.max(0,debt+dt-stride));
       elapsed+=stride;shown++;
     }
     const t=elapsed/duration;
     if(t>=1||prefersStill()||document.hidden){settle();return}
     paint(t);
   };
   paint(0);
   if(!raf)raf=requestAnimationFrame(loop);
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)settle()});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',settle);
 return {before,after,settle,active:()=>!!finalize,follow:(items,dest)=>move?.(items,dest)};
}
