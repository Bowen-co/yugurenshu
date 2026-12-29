'use strict';
// All screen offsets below are typesetting. Only the previously sourced
// Chang'an label uses a map coordinate. In particular, no famine, fire,
// barn, horse or moving traveller is geocoded from an illustration.
function makeLandmarks(host,board,turn,locked){
 const layer=$('fallows'),cache=new Map();
 let active='',previous='',motion=null,objects=[],metrics=null;
 const art=(name,right=true)=>'<span class="wood'+(right?'':' mirror')+'">'+carvings[name]+'</span>';
 function label(x,y,kind,action,body,tip,extra={}){
   return {x,y,kind,action,body,tip,...extra};
 }
 function name(x,y,action,t,sub,wood,tip,extra={}){
   return label(x,y,'countryName',action,art(wood)+'<b>'+t+'</b><span class="countryTag">'+sub+'</span>',tip,extra);
 }
 function small(x,y,action,words,wood,tip,extra={}){
   return label(x,y,'emblem',action,art(wood,extra.right!==false)+'<b>'+words+'</b>',tip,extra);
 }
 function sceneFor(k){
  switch(k){
  case 'henei':case 'hedong':{
    const first=k==='henei',reverse=first?'hedong':'henei';
    const west=first?'人去河东':'人去河内',east=first?'粮去河内':'粮去河东';
    return [
     name(.2,.47,'hedong','河东',first?'有余粮':'收成差',first?'fields':'bare',first?'河东有余粮，换成河东歉收':'河东收成差，读两地怎样救荒',{chosen:!first}),
     name(.8,.47,'henei','河内',first?'收成差':'有余粮',first?'bare':'fields',first?'河内收成差，读两地怎样救荒':'河内有余粮，换成河内歉收',{chosen:first}),
     small(.5,.228,reverse,west,'walkers',west+'。按一下换个年景',{right:!first,drift:first?-1:1,people:true}),
     small(.5,.779,reverse,east,'cart',east+'。按一下换个年景',{right:first,drift:first?1:-1,people:false})
    ];
  }
  case 'shiji':case 'hanshu':{
    const old=k==='shiji',next=old?'hanshu':'shiji',word=old?'南':'内';
    const open=old?'《史记》写河南，换读《汉书》':'《汉书》写河内，换读《史记》';
    const three=['臣過河','河','發河'],after=['','貧人','倉粟'];
    const text=three.map((t,i)=>'<span><small>'+['路过','灾民','开仓'][i]+'</small>'+t+'<em>'+word+'</em>'+after[i]+'</span>').join('');
    return [
     label(.21,.485,'verseTablet',next,'<b>'+(old?'《史记》':'《汉书》')+'所记</b>'+text,open),
     label(.76,.228,'namedDistrict',next,'河内<span>'+(old?'失火':'水旱')+'</span>','河内失火，两书相同。'+open,{marked:true}),
     label(.76,.778,'namedDistrict',next,'河南<span>'+(old?'水旱':'')+'</span>','河南，'+open,{passive:!old}),
     small(.955,.22,next,'烧千余家','town',open,{fixed:true}),
     small(.56,old?.778:.22,next,'开仓','grain',open,{store:true,chosen:true})
    ];
  }
  case 'mencius':return [
    name(.22,.5,'henei','救灾时','王说搬人运粮','cart','回到梁惠王遇灾调粮'),
    name(.78,.5,'mencius','耕种时','孟子说别误农时','fields','孟子为什么说起逃兵',{chosen:true}),
    label(.5,.5,'shortSeal','mencius','<small>猪狗吃粮</small><b>两种解法</b>','同一句猪狗吃粮，两位注家读出了什么',{excerpt:'oneWord'})
  ];
  case 'bushels':case 'coins':{
    const raw=k==='bushels',next=raw?'coins':'bushels';
    return [
     name(.2,.49,'bushels','余 45 石','一家的粮仓','sheaves','按粮食算',{chosen:raw,amount:true}),
     label(.5,.505,'verseTablet count',next,(raw?[
       ['收粮','150'],['交税','−15'],['吃饭','−90']
     ]:[['卖粮','1350'],['祭祀','−300'],['穿衣','−1500']]).map(([key,v])=>'<span><small>'+key+'</small>'+v+'</span>').join('')+'<b>单位 · '+(raw?'石':'钱')+'</b>',raw?'折成钱看':'回去算粮'),
     name(.8,.49,'coins',raw?'折成钱':'缺 450 钱',raw?'每石三十钱':'一家的钱袋','money',raw?'卖掉余粮再看家里的钱袋':'试算粮价和一年的开销',{chosen:!raw,amount:true})
    ];
  }
  case 'smooth':return [
    name(.2,.46,k,'丰年','官府买粮','sheaves','看李悝怎样替饥年留粮'),
    small(.5,.5,'buy','常平仓','grain','换看汉代的常平仓'),
    name(.8,.46,k,'饥年','开仓卖粮','bare','看李悝怎样替饥年留粮')
  ];
  case 'seal':return [
    name(.21,.48,'shiji','奉命','去河内看火灾','town','再看火灾在何处'),
    small(.5,.5,'seal','交还符节','sealed','汲黯为什么请罪',{chosen:true}),
    name(.79,.48,'hanshu','自决','开仓救灾民','grain','《汉书》记在哪里开仓')
  ];
  case 'near':return [
    name(.2,.55,'in','长安','粮送到这里','tower','回看张良为什么选择长安',{chang:true}),
    small(.5,.56,'near','五处买粮','cart','耿寿昌想省下多少人手',{right:false}),
    name(.8,.37,'hedong','河东','五处之一','sheaves','换个年代再看河东',{chosen:true,hedong:true})
  ];
  case 'buy':case 'sell':{
    const buy=k==='buy',next=buy?'sell':'buy';
    return [
     name(.19,.46,next,buy?'卖粮人':'买粮人',buy?'粮贱 · 怕卖亏':'粮贵 · 怕买不起',buy?'sheaves':'bowl','切换买粮人和卖粮人'),
     small(.5,.54,next,buy?'粮入仓':'粮出仓','cart',buy?'反过来看粮贵时':'反过来看粮贱时',{right:buy,drift:buy?1:-1}),
     name(.81,.46,next,'常平仓',buy?'加价买进':'降价卖出','grain',buy?'再看粮贵时怎么办':'再看粮贱时怎么办',{chosen:true})
    ];
  }
  case 'floods':case 'horse':case 'decrease':{
    const reduce=k==='decrease',flood=k==='floods';
    return [
     name(.19,.47,'floods','关东','缺粮 · 十一郡国','bare','洪水之后怎样救济',{chosen:flood}),
     small(.5,.52,reduce?'horse':'decrease',flood?'邻郡调粮':reduce?'下令减马':'劝留几十匹',flood?'cart':reduce?'sealed':'sheaves',reduce?'回到贡禹的建议':'皇帝怎么答复',{right:false}),
     name(.81,.47,'horse','御马',reduce?'减到多少未载':'近万匹马吃粮','steed','看看皇帝养的马',{chosen:!flood})
    ];
  }
  case 'stop':case 'aid':case 'again':{
    const help=k==='aid',again=k==='again';
    return [
      name(.2,.46,'stop','常平仓','罢 · 前44年','grain','当初设的常平仓为何要撤',{chosen:!help&&!again}),
      small(.5,.55,help?'again':'aid',again?'钱不够了':help?'调粮救济':'罢仓之后',help?'cart':'sealed',help?'再往后看':'罢仓后仍有赈贷'),
      name(.8,.46,again?'again':'aid',again?'盐铁官':'缺粮人',again?'复设 · 前41年':'仍调粮救济',again?'money':'bowl',again?'恢复的是哪一项':'调粮救人和买卖粮食',{chosen:help||again})
    ];
  }
  default:throw Error('未排图 '+k);
  }
 }
 // A click swaps the two cases. Pulling specifically left/right chooses
 // the direction of this drawing, even if that means keeping today's view.
 let tug=null,skip=null;
 function releaseTug(){
    if(!tug)return false;
    const {el,pointer,face}=tug;
    tug=null;skip=el;
    face.style.removeProperty('transform');el.classList.remove('pulling');
    if(el.hasPointerCapture(pointer))el.releasePointerCapture(pointer);
    return true;
 }
 function reversible(o){
    const el=o.el,face=el.firstElementChild;
    el.classList.add('canPull');
    el.title+='。也可左右拖动';
    el.addEventListener('pointerdown',e=>{
      if(e.button!==0||!e.isPrimary||locked()||tug)return;
      skip=null;
      el.setPointerCapture(e.pointerId);
      tug={el,face,pointer:e.pointerId,from:e.clientX,range:Math.max(17,Math.min(81,board.clientWidth*.079)),moved:0};
    });
    el.addEventListener('pointermove',e=>{
      if(tug?.el!==el||e.pointerId!==tug.pointer)return;
      const dist=e.clientX-tug.from;
      if(!tug.moved&&Math.abs(dist)<6)return;
      tug.moved=dist;
      el.classList.add('pulling');
      face.getAnimations?.().forEach(a=>a.cancel());
      face.style.transform='translateX('+tug.range*Math.tanh(dist/tug.range)+'px)';
    });
    el.addEventListener('pointerup',e=>{
      if(tug?.el!==el||e.pointerId!==tug.pointer)return;
      const dx=e.clientX-tug.from;
      const click=Math.abs(dx)<8&&!tug.moved;
      releaseTug();
      if(click){skip=null;return}
      if(Math.abs(dx)>12&&Math.sign(dx)!==o.drift)turn(o.action);
    });
    for(const type of ['pointercancel','lostpointercapture'])el.addEventListener(type,e=>{
       if(tug?.el===el&&tug.pointer===e.pointerId)releaseTug();
    });
    el.addEventListener('click',e=>{
      if(skip!==el||!e.detail)return;
      e.stopPropagation();skip=null;
    });
 }
 function build(k){
   const nodes=sceneFor(k);
   for(const o of nodes){
     const el=document.createElement('button');
     el.type='button';
     el.dataset.crop=o.action;
     if(o.excerpt)el.dataset.excerpt=o.excerpt;
     el.className='inkLand '+o.kind+(o.chosen?' red':'')+(o.amount?' amount':'')+(o.store?' isStore':'')+(o.passive?' light':'');
     el.setAttribute('aria-label',o.tip);
     el.title=o.tip;
     el.innerHTML='<span class="landInset">'+o.body+'</span>';
     if(o.drift)el.style.setProperty('--side',o.drift);
     o.el=el;
     if(o.drift)reversible(o);
   }
   return nodes;
 }
 function render(s,v,quick){
   releaseTug();
   if(!v.crop){
      if(!layer.hidden){layer.hidden=true;layer.replaceChildren();active='';objects=[]}
      return;
   }
   const k=s.bank;
   previous=active;
   active=k;
   if(!cache.has(k))cache.set(k,build(k));
   objects=cache.get(k);
   layer.hidden=false;
   layer.dataset.cropId=v.crop;
   layer.replaceChildren(...objects.map(o=>o.el));
   metrics=null;
   motion=quick||!previous||prefersStill()||document.hidden||reader.open()?null:(previous!==k?previous:null);
 }
 function layout(f){
   const {w,h,head}=f;
   const ref=board.getBoundingClientRect();
   const rect=id=>{const b=$(id).getBoundingClientRect();return {a:b.left-ref.left,z:b.right-ref.left,t:b.top-ref.top,b:b.bottom-ref.top}};
   const tools=rect('riverGlass'),banner=rect('inscription'),info=rect('waterKey');
   const available=h-Math.max(head,banner.b);
   let top=Math.max(head,banner.b)+Math.min(14,available*.04),end=Math.max(h-38,info.t-2);
   const tall=tools.z-tools.a<tools.b-tools.t;
   const hs=!tall&&tools.t>h*.72;
   const right=tall?Math.max(30,w-tools.a+3):Math.max(8,w*.039);
   const left=Math.max(7,w*.042);
   const aw=w-left-right;
   if(!tall&&!hs)top=Math.max(top,tools.b+2);
   if(hs)end=Math.min(end,tools.t-3);
   const gap=end-top;
   const tiny=aw<355||gap<160;
   const two=['henei','hedong'].includes(active),compare=active==='shiji'||active==='hanshu';
   const unit=clamp(Math.min(aw/(two?13.4:17.6),gap/6.8),17,54);
   const pic=clamp(Math.min(aw*(two?.207:.228),gap*.47),29,214);
   const min=gap<173||w<358;
   const hand=clamp(Math.min(aw*(two?.205:.222),gap*(two?.465:.46)),27,187);
   const ink=clamp(Math.min(w*.036,gap*.085),min?11:12,18);
   const branch=gap<144||(aw<307&&gap<190);
   layer.classList.toggle('minor',tiny);
   layer.classList.toggle('mere',branch);
   layer.classList.toggle('paired',two);
   layer.classList.toggle('reports',compare);
   layer.classList.toggle('stillLife',!(two||compare||active==='near'));
   layer.classList.toggle('shortWood',gap<210);
   layer.classList.toggle('single',aw<545);
   layer.style.cssText=`--mainName:${unit}px;--wood:${pic}px;--hand:${hand}px;--hint:${ink}px;--briefLine:${clamp(Math.min(aw/36,gap*.13),14,31)}px;--room:${aw}px;--inside:${gap}px;`;
   const [x0,y0]=[f.mx,f.my],z0={lon:110.94,lat:34.53,z:1};
   const luo=VISTA.places.xihan['洛阳'];
   const fx=x0+(luo[0]-z0.lon)*f.sx,fy=y0+(z0.lat-luo[1])*f.sy;
   const xNorm=x=>left+aw*x,yNorm=y=>top+gap*y;
   // The positions for Henei, Hedong & Henan use a bearing about
   // Luoyang. Space out the text; neither box size nor offset is a distance.
   const east=Math.min(fx,xNorm(.815));
   const west=w>700?Math.min(w-east,east-aw*.445):xNorm(.195);
   const openingHead=Math.min(fy-gap*.019,yNorm(.41));
   const topLeft=rect('prettyNorth');
   for(const o of objects)o.el.hidden=false;
   for(const o of objects){
      let x=xNorm(o.x),y=yNorm(o.y);
      if(two){
        x=o.x===.5?(west+east)/2:o.x>.5?east:west;
        if(o.x!==.5)y=openingHead;
        else y=yNorm(o.people?.228:.76);
      }
      if(compare){
        if(o.kind==='namedDistrict')x=xNorm(.697);
        if(o.fixed)x=xNorm(.894);
        if(o.store)x=xNorm(.492);
      }
      if(active==='near'&&o.kind==='emblem'){x=xNorm(.791);y=yNorm(.64)}
      if(o.chang){
        const a=VISTA.places.xihan['长安'];
        x=x0+(a[0]-z0.lon)*f.sx;y=y0+(z0.lat-a[1])*f.sy;
      }
      if(o.hedong){x=xNorm(.481);y=yNorm(.244)}
      const a=o.el.offsetWidth/2,b=o.el.offsetHeight/2;
      const ly=top+b+1,hy=end-b-1;
      o.homeX=clamp(x,left+a,w-right-a);
      if(o.homeX-a<topLeft.z+4&&topLeft.b>0)y=Math.max(y,topLeft.b+b+5);
      o.homeY=ly>hy?(top+end)*.5:clamp(y,ly,hy);
      if(o.chang){
        // Text can step away from the target on a short window. Keep the
        // position hint at the city's projected coordinate in either case.
        o.homeY=clamp(y+b*.48,ly,Math.min(hy,info.t-b-5));
        o.el.style.setProperty('--capitalY',y-o.homeY+b+'px');
      }
      o.a=a;o.b=b;
   }
   metrics={f,top,end,compare,two,gap};
 }
 function place(s,f,project,covered){
    if(layer.hidden)return;
    if(!metrics||metrics.f!==f)layout(f);
    const {top,end,gap,two,compare}=metrics,{mx,my,w}=f;
    const [dx,dy]=project([110.94,34.53]),z=s.riverCam.z;
    let cut=false;
    for(const o of objects){
      const b=o.el;
      const pinned=two||compare||active==='near';
      const x=pinned?dx+(o.homeX-mx)*z:o.homeX;
      const y=pinned?dy+(o.homeY-my)*z:o.homeY;
      // Hide a complete caption, never one half of a number or a name.
      const hide=z>1.001&&pinned&&(x-o.a<0||x+o.a>w||y-o.b<top-5||y+o.b>end+2||covered(x,o.a,y-o.b,y+o.b));
      b.hidden=!!hide;
      if(hide){cut=true;continue}
      b.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) translate(-50%,-50%)`;
      if(motion){
        const inner=b.firstElementChild;
        inner.getAnimations?.().forEach(t=>t.cancel());
        if(o.store&&['shiji','hanshu'].includes(motion)){
          // No flying granary between the two names. Reprint only the
          // disputed word and the small illustration at its destination.
          inner.animate?.([{opacity:0,transform:'scale(.9)'},{opacity:1,transform:'scale(1)'}],{duration:340,easing:'ease-out'});
        }else if(o.drift&&(!two||['henei','hedong'].includes(motion))){
          const d=o.drift*Math.min(67,w*.058);
          inner.animate?.([{opacity:.25,transform:'translateX('+(-d)+'px)'},{opacity:1,transform:'none'}],{duration:540,easing:'cubic-bezier(.22,.67,.22,.99)'});
        }else if(!compare||!o.marked&&!o.fixed)inner.animate?.([{opacity:.52},{opacity:1}],{duration:204});
      }
    }
    motion=null;
    $('fitReach').hidden=!cut;
    if(cut)$('fitReach').textContent='看全两地';
    host.classList.toggle('offFrame',cut);
 }
 const preferred=()=>objects.find(o=>o.chosen&&!o.el.hidden)?.el||objects.find(o=>!o.el.hidden)?.el;
 return {place,render,preferred,cancel:releaseTug,busy:()=>!!tug};
}
