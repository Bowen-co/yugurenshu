'use strict';
// Ink scenery is keyed only by the chosen page. These figures are ornaments,
// never dots, totals, a plan of a city or a reconstruction of either assembly.
const courtWash=(()=>{
 const cache=new Map();
 const row=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 function draw(leaf){
   let seed=87201;
   const random=()=>{seed=seed*48271%2147483647;return seed/2147483647};
   const f=v=>Math.round(v*10)/10;
   const north=leaf<=3,sea=[5,6].includes(leaf),far=[3,5,6].includes(leaf);
   const pine='#173b3c',dark='#1c3337',bright='#d7a668',brick='#8f402a',paper='#f7ecd4',light='#ddc9a4';
   const path=(d,fill,extra='')=>`<path d="${d}" fill="${fill}" ${extra}/>`;
   const brush=(d,c,w,opacity=1)=>path(d,'none',`stroke="${c}" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}" stroke-width="${w}"`);
   const g=(x,y,z,b,k='')=>`<g transform="translate(${x} ${y}) scale(${z})" ${k}>${b}</g>`;
   const use=(id,x,y,z,flip=false,attr='')=>`<use href="#courtdraw-${id}" transform="translate(${x} ${y}) scale(${flip?-z:z} ${z})" ${attr}/>`;
   const s=[];
   function define(id,parts){s.push(`<g id="courtdraw-${id}">${parts.join('')}</g>`)}
   // Built-up eaves, ridge tiles and vermilion balcony. Origin at ground.
   function tower(){
     const roof=`<g stroke-linejoin="round">
        <path fill="#795135" d="M-47 -21H47V-28H-47Z"/><path fill="#3a2924" d="M-52 -25H52L48 -29H-48Z"/>
        <path fill="#213e3e" d="M-65 -39Q-55 -31 -35 -47H35Q56 -31 65 -39L60 -33Q53 -29 43 -28H-43Q-57 -29 -65 -39Z"/>
        <path fill="#4e6660" d="M-61 -37Q-46 -34 -34 -47H34Q46 -33 61 -37Q41 -32 24 -34L-40 -33Z"/>
        ${row(23,i=>brush(`M${(i-11)*2.85} -46l${(i-11)*1.6} ${12.9-Math.abs(11-i)*.28}`,'#bca074',.58,.67))}
        <path d="M-43 -53Q-42 -47 -34 -47H34Q42 -47 43 -53L40 -51V-56L34 -49H-34L-40 -56V-51Z" fill="#173d3f"/>
        <path d="M-61 -32Q-51 -29 -33 -29H37Q52 -29 62 -34M-36 -47H36" fill="none" stroke="#d8b472" stroke-width="1.2"/>
        ${row(10,i=>path(`M${-47+i*10} -26h5l-1 4h-3Z`,'#c3955a'))}</g>`;
     const wall=`<path fill="#b36b47" d="M-46 -24h92V-1h-92Z"/><path fill="#352b25" d="M-43 -20h86V-4h-86Z"/>
        ${row(9,i=>g(-42+10.5*i,0,1,path('M0 -22H3V-3H0Z',brick)+brush('M1 -21L1 -3',bright,.65)))}
        ${row(36,i=>brush(`M${-45+2.5*i} -18v9`,i%4?'#bd9060':'#ede0b0',.5,.48))}
        <path fill="#742f20" d="M-51 -8h102v7H-51Z"/>${row(14,i=>brush(`M${-49+i*7.5} -10v8`,'#efd797',.95))}
        ${brush('M-52 -8H52M-51 -1H51','#261e1a',1.6)}${brush('M-52 -10H52',bright,1.2)}`;
     define('tower',[g(0,-21,.79,wall+roof),wall,roof]);
     define('arch',[path('M-58 0L-51 -35H51L58 0H15L13 -17Q0 -35 -13 -17L-15 0Z','#6e6454'),
       path('M-58 0L-49 -34H-31L-31 0Z','#595445'),
       path('M-15 0L-13 -17Q0 -34 13 -17L15 0Z','#233e3e'),
       brush('M-17 -1L-16 -18Q0 -38 16 -18L17 -1M-53 -31H53','#b0a283',2),
       row(4,k=>brush(`M-48 ${-21+k*6}h28m40 0h27`,'#453d37',.6,.42)),use('tower',0,-34,1)]);
   }
   function staff(){
    define('staff',[
      path('M0 0L-1 -99H1L1.8 0Z','#492d21'),path('M-.1 -106L-3 -96L0 -95L3 -96Z','#ab7535'),
      path('M1 -93C10 -88 22 -93 36 -88L49 -91L37 -86L41 -68Q22 -73 12 -68L1 -70Z',brick),
      path('M1 -92Q8 -90 18 -91L24 -70Q16 -72 2 -70Z','#a54b30'),brush('M3 -90Q12 -89 32 -88L36 -72Q20 -75 4 -72Z','#dfbf7d',1.3),
      path('M0 -93L-22 -90Q-10 -88 0 -91M0 -94L-25 -99L-11 -94Z',brick),
      path('M2 -91C-7 -90 -9 -76 -26 -77Q-13 -72 0 -88Z',brick),
      brush('M-4 -95H5M-2 -92H5M-2 -69H3',bright,1.3),
      path('M17 -88L21 -83L26 -81L21 -78L18 -74L15 -79L10 -81L14 -83Z','#d7ae65')
    ]);
   }
   function official(id,coat,border,variant){
     define(id,[
       path('M-24 0Q-6 -4 23 0Q-1 4 -24 0Z','#4b4333','opacity=".35"'),
       path('M-5 -59L-5 -69L6 -68L6 -57Z','#8e5836'),
       path('M-8 -67Q-10 -80 0 -80Q9 -80 9 -71L7 -64L-1 -61Z','#bf8355'),
       path('M-10 -70Q-10 -82 1 -82Q10 -83 9 -71C8 -67 -1 -63 -3 -63L-7 -64Z','#171f20'),
       path(variant?'M-9 -73L-13 -83L-7 -83L-7 -88L6 -87L6 -82L10 -82L9 -73Z':'M-8 -76L-6 -89L6 -89L8 -75Z','#172629'),
       brush('M-9 -76Q0 -74 10 -76M-5 -81H5','#c69a55',.95),
       path('M-4 -63Q-5 -59 -14 -57Q-19 -56 -19 -46L-23 -26Q-20 -22 -12 -24L-11 -21L-20 -2Q-7 1 20 -3L12 -26L20 -25L22 -32Q19 -55 15 -56L6 -60L5 -63Z',coat),
       path('M-11 -56Q-8 -31 -19 -3L-4 -2L-6 -23L-1 -13L-3 -37L-4 -55M11 -51L14 -28L20 -26L17 -50Z','#1a2729','opacity=".35"'),
       path('M-10 -59L3 -54L10 -59L6 -62L2 -60L-5 -63Z',paper),
       brush('M-12 -57Q4 -48 13 -57M-21 -27L-12 -26M15 -28L20 -28M-12 -37Q0 -35 12 -37M-18 -4Q-1 -3 17 -5',border,1.65),
       brush('M-10 -40Q1 -37 12 -40',dark,2),
       brush('M-13 -49L-16 -38M8 -49L9 -40M0 -29L-2 -6M8 -32L13 -6M-8 -32L-13 -8',light,.73,.5),
       path('M-1 -38H2L1 -13L-3 -12Z',border)
     ]);
   }
   tower();staff();official('red','#923e28','#deb673',true);official('slate','#28505a','#d3ae68',false);
   official('pearl','#996b40','#f0d6a9',false);official('sage','#3e6558','#c7af79',true);
   define('boat',[
      path('M-31 -6Q-19 0 36 -8L22 0L-21 0Z','#3a3932'),
      path('M4 -49L4 -8H-24Q-13 -24 4 -49Z','#b46c45'),brush('M4 -52V-5M9 -7L3 -50M-24 -8L4 -49','#59442e',1),
      brush('M-19 -14H4M-12 -24H4M-4 -33H4M-25 -2H22',light,.96)
   ]);
   // A slant of ridges, haze through the passes. Use shades from the
   // printed relief, avoiding a second, competing frame around the map.
   const ridge=(t,lo,hi,color,alpha)=>{
     const curve=(i)=>lo-Math.abs(Math.cos(i/27+leaf*3+t))*(hi+Math.sin(i/5.3-t)*6+Math.sin(i/12)*10)-random()*6;
     const pts=Array.from({length:106},(_,i)=>[-15+5.75*i,f(curve(i))]);
     return `<g fill="${color}" opacity="${alpha}"><path d="M-20 162L${pts.map(p=>p.join(' ')).join('L')}V162Z"/>${pts.map(([x,y])=>brush(`M${x} ${f(y+3)}l${f(-random()*11)} ${f(random()*19)}`,'#fff4ce',random()>.6?1.8:.6,.23)).join('')}</g>`;
   };
   // A loose pine screen at the front of the composition.
   const needles=()=>row(12,i=>brush(`M0 0q${f(-9+i*1.5)} -7 ${f(i*1.95-11)} -${f(5+random()*8)}`,pine,1.1,.9));
   define('bough',[
     brush('M-58 12Q-24 12 0 -4L21 -6M-23 5L-3 4L5 8',dark,2.5),
     row(9,i=>g(-30+i*7,f(i%3*5-11+random()*7),f(.55+random()*.8),needles()))
   ]);
   define('tree',[
     path('M-8 0L-10 -37 -3 -47 8 -57 1 -76 -9 -90 2 -99 11 -102 -4 -90 7 -78 17 -57 5 -47 -2 -40 0 -25 7 -5Z',dark),
     brush('M-6 -10L-8 -34L10 -54M12 -58L3 -78M-6 -90L-3 -94','#bc9855',1.1,.8),
     brush('M14 -56L34 -65 29 -75M-5 -34L23 -37L37 -51L61 -48M-1 -93L-18 -100L-23 -97',dark,3),
     use('bough',37,-109,.94),use('bough',57,-81,.79),use('bough',29,-72,1),use('bough',62,-54,.78),use('bough',20,-39,.76)
   ]);
   const skyline=(x,y,z,kind)=>g(x,y,z,
     row(14,i=>use('tower',-110+i*17,f(-7-random()*7),f(.16+random()*.14)))+
     path('M-124 0V-15H124V0Z','#636451')+
     row(32,i=>path(`M${-124+i*7.8} -15v-3h5v3`,'#636451'))+
     brush('M-123 -13H123M-119 -4H123','#b6a27a',1)+
     use(kind,0,0,.68)+use('tower',-83,-10,.39)+use('tower',83,-10,.39));
   const sky=`<rect width="560" height="152" fill="url(#courtdraw-sky)"/>
     <circle cx="${[0,385,150,366,282,178,367][leaf]}" cy="${leaf===6?47:36}" r="${north?20:25}" fill="${north?'#fdf3d7':'#ce6a45'}" opacity=".88"/>`+
     ridge(1,81,far?58:44,'#627f75',.31)+ridge(8,94,35,'#416467',.44)+ridge(2,108,19,'#335352',.54)+
     row(7,i=>g(f(i*91-40),f(31+random()*61),f(.7+random()),path('M-67 0Q-31 -1 -24 -4L-9 -3Q11 -9 25 -4L61 1Z',paper),'opacity=".38"'))+
     path('M0 94 Q144 86 307 99T560 94V152H0Z',sea?'#96a79b':'#ceb78f');
   const flights=row(8,i=>g(f(205+11*i),f(25+(i%4)*4+(leaf%3)*5+random()*6),f(.44+random()*.55),brush('M-7 -3Q0 -2 0 1Q2 -3 7 -4',dark,1.43)));
   const bank=(flip)=>{
     const water=row(85,i=>brush(`M${f(random()*566-17)} ${f(97+random()*55)}l${f(6+random()*21)} -.5`,i%4?paper:pine,.92,.53));
     return skyline(flip?132:402,97,.98,'arch')+
        skyline(flip?339:161,96,.56,'tower')+flights+water+
        path('M0 105Q18 102 34 94L55 98L80 99L82 104L138 110L2 112Z',pine)+
        path('M524 98Q540 94 560 68V126L469 118L491 115Z',pine)+
        use('boat',flip?261:335,114,.48,flip)+use('boat',flip?395:204,140,1,flip)+
        use('boat',flip?438:131,134,.7,flip)+
        brush(`M${flip?357:159} 142h80m-50 2h23`,dark,.95,.6)+
        use('tree',flip?519:39,157,1.1,flip)+use('tree',flip?45:526,159,.64,!flip);
   };
   const steps=(inHall)=>{
     const beams=path('M156 110L191 77H371L406 110Z',inHall?'#af865e':'#bc9e77')+path('M209 113L246 77H315L353 113Z',brick)+
       row(5,i=>brush(`M${f(191-i*8.5)} ${79+i*7.4}h${179+i*17}`,light,1.4));
     const royal=path('M261 76L265 49L275 45H285L294 50L299 76Z','#9b3c20')+
       brush('M265 54L280 67L293 54M269 48L280 61L290 49',bright,2.2)+
       path('M274 47L272 33H288L286 47Z','#be8960')+
       path('M271 38L273 27H287L290 38L285 36L272 36Z',dark)+
       brush('M270 31H290M273 33H287',bright,1.6)+
       path('M255 80V72H305V80Z','#833b27')+brush('M253 72H307M255 79H305',bright,1.6);
     const audience=row(4,i=>use(['pearl','slate','red','sage'][i],171+i*29,111-i*1.9,.46+i*.012,false)+
       use(['red','sage','slate','pearl'][i],391-i*29,111-i*1.9,.48+i*.01,true));
     const court=row(5,i=>use(['slate','red','pearl','slate','red'][i],105+i*32,142-i*1.6,.72)+
       use(['red','sage','pearl','slate','sage'][i],455-i*32,142-i*1.6,.72,true));
     const backs=row(5,i=>use(i%2?'slate':'red',61+i*45,177-i*3,.97)+
       use(i%2?'red':'slate',499-i*45,177-i*3,.97,true));
     return beams+royal+audience+court+backs;
   };
   const hall=()=>{
     const screens=g(280,0,1,
      path('M-94 -3H94V76H-94Z','#80432a')+path('M-91 6H91V68H-91Z','#cca365')+
      row(15,i=>brush(`M${-84+i*12} 5V70`,'#8b4e30',2))+
      row(4,i=>brush(`M-91 ${10+18*i}H91`,brick,1.9))+
      path('M-34 6H34V67H-34Z','#893621')+brush('M-31 8H31V66H-31Z',bright,1.9)+
      path('M0 10L22 34L0 63L-22 34Z','#b46739')+brush('M0 15L16 34L0 54L-16 34Z',bright,2));
     const column=g(0,0,1,path('M-7 0H7V82H-7Z',brick)+brush('M-5 5V82','#d08858',2)+
       path('M-7 78L-11 85H11L7 78ZM-16 8L-11 17H11L16 8Z','#52261f')+
       brush('M-7 76H7M-10 17H10M-13 11H13M-9 82H9',bright,1.8));
     return screens+row(6,i=>g(280+[-216,-159,-99,99,159,216][i],-3,1.07,column))+
       path('M0 -5H560V13H0Z','#683225')+
       row(36,i=>path(`M${16*i} 1l7 7l7 -7l-7 4Z`,bright))+
       brush('M0 10H560M0 13H560','#b69453',1.1)+
       path('M0 92L177 75H383L560 92V152H0Z','#897761')+
       row(8,i=>brush(`M${172+i*30} 83L${-55+i*90} 152`,'#cec0a0',1.4,.54))+
       steps(true)+use('tree',33,161,.96)+use('tree',536,158,.88,true);
   };
   const field=()=>{
     const march=leaf===1;
     return skyline(march?411:161,83,march?.65:.76,'arch')+
       (march?'':flights)+
       row(4,i=>use('staff',178-31*i,84+i*4,f(.39+i*.08))+use('staff',382+31*i,84+i*4,f(.39+i*.08),true))+
       use('staff',205,83,.69)+use('staff',355,83,.69,true)+
       steps(false)+
       use('staff',64,148,1.29)+use('staff',497,148,1.29,true)+
       (march?row(129,i=>brush(`M${f(575*random())} ${f(164*random()-12)}l-4 14`,paper,.95,.44)):
         use('tree',532,156,1.1,true)+use('tree',28,151,.91));
   };
   const returnToTown=()=>flights+skyline(254,91,1.14,'arch')+
     path('M236 90Q332 114 225 152H420Q397 101 267 90Z','#e8cf9f')+
     use('staff',181,92,.68)+use('staff',328,92,.68,true)+
     use('tree',49,139,.89)+use('tree',523,157,1.26,true)+
     use('pearl',298,110,.39)+use('red',339,126,.59)+use('slate',343,151,.82)+use('staff',391,161,.99,true)+
     row(4,i=>use(i%2?'slate':'red',117+34*i,153-i*3,.78));
   const content=sea?bank(leaf===6):leaf===3?returnToTown():leaf===4?hall():field();
   return `<div class="courtVignette" aria-hidden="true"><svg focusable="false" viewBox="0 0 560 152" xmlns="http://www.w3.org/2000/svg">
   <defs><linearGradient id="courtdraw-sky" x2="0" y2="1">
    <stop stop-color="${north?'#99afaa':'#f1c993'}"/><stop offset=".60" stop-color="#f7eacf"/>
    <stop offset="1" stop-color="#c9ba96"/></linearGradient>${s.join('')}</defs>${sky}${content}</svg></div>`;
 }
 return leaf=>{
   if(!cache.has(leaf))cache.set(leaf,draw(leaf));
   return cache.get(leaf);
 };
})();
