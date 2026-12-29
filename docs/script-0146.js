'use strict';
// Original margin illustrations in local coordinates. The viewbox is part of
// the drawing, never a path, scale bar, site, replica or count of people.
const carvings=(()=>{
 const ink='#243d38',dark='#18332e',straw='#ebc375',paper='#fff0c7',brick='#b24b2d',rust='#873c27',sage='#628576',sky='#c6d1ac',sienna='#986537',gold='#ce8840';
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const g=(a,s)=>`<g transform="${a}">${s}</g>`;
 const p=(d,c='none',w=1.45,l=ink)=>`<path d="${d}" fill="${c}" stroke="${l}" stroke-width="${w}"/>`;
 const e=(x,y,rx,ry,c,l=ink,w=1.2)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${l}" stroke-width="${w}"/>`;
 const ground=p('M10 82q48 -3 164 0l-48 1 -69 1zm10 5h36m11-1h73m6-6h32',dark,.9);
 const bundle=(x,y,k=1)=>g(`translate(${x} ${y}) scale(${k})`,
   p('M-14 0Q-18-13-5-17l-3-5 8 1 6-2-2 6Q19-11 15 0Q1 4-14 0Z',straw)+
   p('M-9-2q0-11 6-14m0-1q0 6-1 9m6-8q5 2 6 11M-6-17H6M10-3q1-4-2-8','none',1,sienna));
 const wheel=(x,y,r)=>g(`translate(${x} ${y})`,e(0,0,r,r,paper,dark,2.2)+e(0,0,r-2,r-2,'none',sienna,1)+
   repeat(10,i=>g('rotate('+36*i+')',p('M0-1V-'+(r-2),'none',1.2)))+e(0,0,3,3,brick,dark,1.4));
 const ox=p('M103 49Q91 48 92 63l-5 5q-1 4 2 5q6-8 6-15q4-10 10-4',ink)+
   p('M111 57l8 11 9 11l-2 2 -4 -1 -12 -11 -6 -1 2 -15m32 6 -3 10-6 10 6 1 6 -14 3-10',dark)+
   p('M99 45q7-4 14-2l20 2q10-9 18-3l8 2 9 8 5 5 -1 4 -7 2 -11-7 -4 4 -4 3 -4 12 4 5h-8l-2-14 1-7q-13 6-23-1l-8 7 -8 6 -3 8h-6l5-13 8-8Q91 51 99 45Z','#846443',1.65)+
   p('M104 44q8 0 16 3l16-1 6-4 -1 9 -4 6 -7 2 -14 -2 -4 -5 -12-1 1-5Z','#ce9651',.4,sienna)+
   p('M159 46q7-2 9-11q-7 8-13 6l-7-7q0 10 11 12Zm-6-2q-11-2-11 1l9 4',straw)+
   p('M112 52l3 5m21-8 2 10m14-8 3 5m8-1 6-2m-1 1q-7 16-25-1','none',1.2,dark)+
   e(161,50,1.1,1.05,ink)+p('M137 37l9 17m-7-19 11 18','none',2.1,brick);
 const cart=ground+ox+p('M50 58l87-14m-87 18 88-15','none',2.6)+
   p('M51 60l86-15','none',1,straw)+
   bundle(26,43,1.09)+bundle(55,41,1.02)+bundle(41,29,.94)+
   p('M9 38l67 1 -3 17 -59 0Z',gold)+p('M11 41h64M12 46h62M13 51h43M16 55l-5-25m27 16V31m30 10V26m0 28V42','none',1.9)+
   p('M14 43h57M15 48h47','none',1,paper)+wheel(42,62,19)+
   g('translate(78 42)',p('M-1-6l-2 14 -4 19 3 11h5l-2-11 8-10 6 11 -1 10h6l-2-14-7-21 -5-11',dark)+
     p('M-6-11l7-2 5 3 -1 12 12-4 2 4 -15 6 -3-3 5 13 -15 1 3-17 -3-5Z',sage)+
     e(-1,-17,4.5,5,paper)+p('M-11-18l8-6 5 0 9 6Z',straw)+p('M17 1 47-19M2 14l-6-3M6-1Q26 4 67-1','none',.95));
 function walker(t,coat,edge,small=false){
   return g(t,
     p('M-3-20l-8 10 -2 6 -4 1 0 2 7 0 4-8 11-8M1-23l10 11 2 8 5 2v2h-9l0-4-3-6-13-7',ink)+
     (small?'':bundle(-11,-27,1.12))+
     p('M-13-32l2-8 9-5 8 4 2 17 6 9 -14 2 -15-4 4-6Z',coat,1.6)+
     p('M-12-40l6 9 10 4 9-6 3 4-12 8-8-2M-10-28l10 6 -3 7 -9-1M-3-43l-7 9','none',1.4)+
     p('M-7-29l7 4m-10 7l11 2M2-39l4 11','none',1.45,edge)+
     p('M-5-46l-1-8 8-2 5 6 0 3 2 1 -2 3 -5 1 -2 4Z','#e7b872')+
     p('M-6-44q-9-13 4-15l8 6 -7 1 1 3 -2 3 -1 4Z',dark)+
     (small?e(-6,-57,4,3,ink):p('M-15-49l8-11 5-1 17 9 -2 1Z',straw)+p('M-7-57l-5 6m7-7-3 6m4-5v5m2-6 4 5','none',1,sienna))+
     e(15,-30,2,2,paper));
 }
 const walkers=ground+
    walker('translate(47 82) scale(.94)',brick,straw)+
    p('M4 28Q34 23 84 29M24 26l-14 23m17-23-2 23M76 29l-1 16m4-16 5 14','none',1.5)+
    p('M6 46l22 2 -4 13 -15-1Zm62-1l18-1 -2 13 -12 1Z',gold)+p('M9 50h17m-16 4h14m-14 3h14m46-8h14m-13 4h12','none',.95)+
    walker('translate(103 81) scale(.6)',sage,straw,true)+walker('translate(143 81) scale(1.16)',ink,paper)+
    p('M163 29 153 81','none',2.5)+p('M124 51Q118 59 114 61M138 42l-12 11 -5-4 7-14',sage)+
    bundle(123,37,.91)+p('M115 31l15-9M113 33l15-8M120 22l6 14','none',1.3,ink);
 const barn=(small=false)=>p('M32 78l98-1 15-4 -10-3 -9-23H30Z',sienna)+
   p('M30 46l95 0v27l-94 3Z',straw)+p('M36 49v27m15-26v25m53-25v23m14-24v25M34 56l91-1M33 63l87-1M34 71l90-2','none',1,sienna)+
   repeat(4,i=>p(`M${33+i*27} 42v33`,'none',2))+
   p('M64 75V55l24-1v20Z',small?rust:dark)+p('M63 54h25M60 76h33M58 79h38','none',2.4,ink)+
   p('M23 46q24-4 37-25l43 1q12 15 36 22Q92 56 23 46Z',ink)+
   p('M26 40q23-1 33-22l44 0q15 20 35 21Q90 47 26 40Z',sage)+
   repeat(14,i=>p(`M${59+i*3.4} 20q${(6.5-i)*-.8} 9 ${(i-6.5)*3.8} 20`,'none',.98,ink))+
   p('M26 39q45 7 111 0m-103 5q45 8 94 1M51 15q3 4 12 3l35-1q10 1 13-4','none',1.65,paper)+
   p('M51 13q3 4 13 3h35q8 0 12-4m-54 7h50M19 37l7 4m114-5-5 4','none',2.7,dark);
 const grain=ground+barn()+bundle(144,78,1.1)+bundle(163,77,.76)+bundle(151,60,.84)+
  p('M23 79l-3-27M15 77L8 62M26 80l3-21M16 79l-4-23','none',1.4,ink)+
  p('M9 63q-9-9 3-14l-1 8M17 59q-6-9-2-17l5 6 1 7M26 62l4-13 4 3 -5 9',straw);
 const flame=g('translate(11 -7) scale(1 .96)',p('M32 48Q15 39 28 17q-2 14 7 14Q31 9 54 8q-9 9-1 17Q61 9 74 4q-7 14 4 28 20-8 13-21Q109 25 102 34q13 1 10-17Q126 32 120 42L95 58Z',brick,1.3,rust)+
  p('M40 42q-2-9 5-15l4 7 19-18Q62 34 76 38q17-7 21-11l-4 15 22-9 -22 26H56Z',straw,.85,gold)+
  p('M34 14l-3-8M85 13l4-6M106 19l-1-8M124 30l3-8','none',2,rust));
 const town=ground+flame+g('translate(34 14) scale(.81)',barn(true))+g('translate(7 39) scale(.52)',barn(true))+g('translate(94 37) scale(.55)',barn(true));
 const sprig=g('rotate(12)',p('M0 0Q12-24 3-43M1-2q-1-17-12-23Q3-18 4-10M5-21q6-16 13-15L5-16','none',1.6)+
    repeat(8,i=>g(`translate(${3-i*1.4} ${-40-i*2.6+i*i*.38}) rotate(${i*-14})`,e(0,-2,1.6,3.7,straw,sienna,1))));
 const sheaves=ground+repeat(7,i=>g(`translate(${25+i*20} ${79+Math.sin(i)*2}) scale(${.73+(i*11%5)*.13})`,sprig))+
   bundle(74,77,1.34)+bundle(107,79,1.44)+bundle(90,52,1.22);
 const money=ground+repeat(3,i=>g(`translate(${30+i*39} 76)`,
     repeat([5,11,7][i],j=>e(0,-j*4,19,6,j%2?straw:gold,ink,1.35))))+
   g('translate(137 50) rotate(22)',e(0,0,27,26,gold,dark,2.3)+e(0,0,23,22,straw,sienna,1.6)+
    p('M-8-8H8V8H-8Z',ink)+repeat(4,i=>g('rotate('+90*i+')',p('M-5-17h10m-7 4h6m-5 0v-6m5 0v7','none',1.25,sienna))));
 const ridges=p('M1 77Q57 63 157 70l20 5Q92 73 34 81L0 83M10 86Q80 73 170 79','none',1.3,sienna);
 const fields=ground+ridges+g('translate(39 30) scale(.56)',barn(true))+
   repeat(4,i=>g(`translate(${25+i*9} ${79+i}) scale(.55)`,sprig))+
   repeat(5,i=>g(`translate(${96+i*12} ${78+i%2*4}) scale(${.48+i*.07})`,sprig));
 const bare=ground+ridges+p('M146 80q6-10-1-26l-11-9 -8-15 6 3 6 10 9 6 -5-24 4-10 0 11 6 16 10-9 0-9 3 2-1 8 9-6 -9 10 -8 11Q149 65 159 80Z',sienna)+
  p('M144 25l-12-7 -2-7m31 22-5-12m-21 23 -13-2 -5 -5m10-6-3-11m38 4 9-6M13 75l13-1 2 8m41-11 8 9 12 3m-48-6 18-3 1-5m50 11 8-9','none',1.6)+
  g('translate(42 42) scale(.4)',barn(true))+p('M14 75l2-16 10 8 -4-13m71 20 2-19 8 6 9-12','none',1.9,sienna);
 const steed=ground+
   p('M51 32Q27 22 22 55C17 70 9 69 4 68Q28 81 36 48Q38 38 50 39',ink)+
   p('M56 50q-4 6 14 20l7 12h-9l-4-10-20-13m63-15-19 27 -4 9h9l3-8 20-22',ink)+
   p('M46 31Q55 20 76 29C109 41 111 4 134 16l2-12 5 11 6-6-1 10 14 16 -3 6 -10 0 -14-11q-8 15-12 22L141 63l-9 14h-8l4-6 5-6-23-5 -4-8Q93 60 70 55L55 68 40 76 39 81h-9l4-8 11-5 4-12Q38 44 46 31Z','#c7834d',1.9)+
   p('M84 29Q102 24 107 14Q120 3 135 15Q119 18 114 30l-6-5-3 6-19 2Z',ink)+
   p('M134 29Q123 37 120 50M106 31l8 12 -5 7m-48-7 -5 8m6-15Q46 27 48 39m16 6 -1 6M154 33l-7 6','none',1.23)+
   p('M141 18l-10 11q-7 21-28 8M132 28l15 11','none',1.45,rust)+e(144,24,1.4,1.35,ink)+p('M73 30q11 6 23 2l-1 7q-14 6-24 0Z',brick);
 const tower=ground+g('translate(24 0)',barn())+g('translate(15 37) scale(.49)',barn())+
   p('M33 44V9q12 0 21 4l-21 6',brick);
 const sealed=ground+p('M59 63q-32-28 5-29l14 2 42 31 -6 11 -37-5Z',straw)+
   repeat(8,i=>g('translate('+i*8+',0) rotate(-18 63 50)',p('M54 11h8v62h-8Z',straw)+p('M58 20v11m0 5v4m0 8v12','none',1.8,sienna)))+p('M48 37l62-19M56 57l62-19','none',2.5,rust)+e(84,36,10,10,brick);
 const knife={
  cart,walkers,grain,town,sheaves,money,fields,bare,steed,tower,sealed,
  village:ground+g('translate(36 17) scale(.83)',barn())+g('translate(9 25) scale(.72)',barn(true)),
  bowl:ground+p('M54 42h78l-12 29 -18 6H81L67 69Z',sky)+e(93,43,40,7,paper)+p('M67 61q8 5 55 3M70 68q23 6 48 1M82 31q-10-9-2-19m18 21q-10-11-2-28m8 25q-5-6 0-12','none',1.9,sage)
 };
 return Object.fromEntries(Object.entries(knife).map(([k,body])=>[k,`<svg class="fieldPrint ${k}" viewBox="0 0 183 92" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" focusable="false">${body}</svg>`]));
})();

// Shared with the one-direction pair in the capital reading.
const boatArt=`<svg viewBox="0 0 83 51" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g stroke="#f8e5a4" stroke-width="1.3"><path d="M0 41q8 2 20 1M4 46q12-1 24 0m26-1 25-2M19 48q17 1 29 0"/></g>
  <path d="M17 34Q42 40 77 32L68 40Q53 44 27 41L21 39Z" fill="#583e29" stroke="#ffecbe" stroke-width="1.3"/>
  <path d="M22 35q28 6 51-1" stroke="#d99050" stroke-width="2"/>
  <g stroke="#614521" stroke-width="1.4"><path d="m41 7 30 27M41 3v34M24 35 41 9"/>
   <path d="M41 4q-7 1-11-1l-6 1q4 4 17 3" fill="#b2321d" stroke="#922e16" stroke-width=".8"/>
   <path d="M42 8C54 11 60 21 60 29L42 32Q47 23 42 8Z" fill="#fff1b9" stroke="#82541d" stroke-width="1"/>
   <path d="m45 14 6 1m-6 4 11 1m-11 5 13-.5" stroke="#b68a4a" stroke-width=".8"/>
   <path d="m22 30 5-5 10 1 3 5-18-1" fill="#b85531"/><path d="m25 31v4m10-4v5m-15-2-3-4" stroke-width="1.8"/>
  </g>
 </svg>`;
