'use strict';
// The ordinal is the distance, in whole years, backwards from AD 1.
// Older bookmarks remain stable. Convert in one place, including dates
// on either side of the era boundary. There is no civil year zero.
const FIRST=722,LAST=1-1911,ALL=FIRST-LAST+1;
const YEARS=Array.from({length:ALL},(_,i)=>FIRST-i);
const civil=y=>y>0?y:1-y;
const unitFor=y=>y>0?'公元前':'公元';
const shortYear=y=>(y>0?'前':'公元')+civil(y);
const displayYear=y=>shortYear(y)+'年';
const addressYear=y=>y>0?String(y):'ad'+civil(y);
const fromDate=(ad,n)=>Number.isInteger(n)&&n>0&&n<=(ad?civil(LAST):FIRST)?(ad?1-n:n):null;
const fromDateCode=s=>s?fromDate(s.startsWith('ad'),+s.replace(/^ad/,'')):null;
const spanText=(a,b)=>shortYear(a)+(a===b?'':'–'+((a>0)===(b>0)?civil(b):shortYear(b)))+'年';
const plateName=l=>spanText(l.fromBCE,l.phaseEnd?1-l.phaseEnd:l.toBCE);
const valid=(l,y)=>l.fromBCE>=y&&l.toBCE<=y;
const prePlates=CP.layers.map(v=>({...v,features:v.indices.map(i=>CP.features[i])}));
const middle=ATLAS.layers.filter(l=>l.sourceId==='JS-P').map(p=>p.id==='s_qin_a'?{...p,label:'前221—216年',group:'qin',toBCE:216}:p);
const later=RIVER.layers.map(p=>({...p,features:p.refs.map(ref=>{
 const v=RIVER.bank[ref];
 // The original single-year bookmark "latewei" keeps its own identity.
 // The next atlas file points to exactly the same shape, under the name 魏.
 if(p.phaseLine&&v.properties.name==='魏（220）')return {...v,properties:{...v.properties,name:'曹魏',id:'polity-曹魏'}};
 return v;
})}));
const plates=[...prePlates,...middle,...later];
const atlasYears=YEARS.map(y=>plates.find(l=>valid(l,y)));
if(atlasYears.some(l=>!l)||plates.some((p,i)=>i&&plates[i-1].toBCE-1!==p.fromBCE))throw Error('政域分期有空隙或重合');
const plate=y=>atlasYears[FIRST-y];
const geographyOf=p=>p.sourceId==='CP'?'Cliopatria':'江山时序';
const layerNote=p=>p.sourceId==='CP'?'跨年示意':'分期示意';
const EPISODES=[
 ['春秋',722,481],['战国',480,222],['秦',221,207],['楚汉',206,203],
 ['西汉',202,1-7],['新',1-8,1-22],['更始',1-23,1-24],['东汉',1-25,1-219],['汉魏',1-220,1-220],
 ['三国',1-221,1-264],['晋吴',1-265,1-279],['西晋',1-280,1-316],['东晋十六国',1-317,1-419],['南北朝',1-420,1-580],['隋陈',1-581,1-588],['隋',1-589,1-616],['隋末',1-617,1-617],['唐',1-618,1-689],['武周',1-690,1-704],['唐',1-705,1-906],['唐梁之际',1-907,1-907],
 ['五代十国',1-908,1-959],['北宋',1-960,1-1126],['南宋',1-1127,1-1278],['宋元之际',1-1279,1-1279],
 ['元',1-1280,1-1350],['元末',1-1351,1-1367],['洪武',1-1368,1-1398],
 ['建文',1-1399,1-1402],['永乐',1-1403,1-1424],['洪熙',1-1425,1-1425],
 ['宣德',1-1426,1-1435],['正统',1-1436,1-1449],['景泰',1-1450,1-1456],['天顺',1-1457,1-1464],['成化',1-1465,1-1487],['弘治',1-1488,1-1505],['正德',1-1506,1-1521],['嘉靖',1-1522,1-1566],['隆庆',1-1567,1-1572],['万历',1-1573,1-1619],['万历末',1-1620,1-1620],['天启',1-1621,1-1627],['崇祯',1-1628,1-1643],['明清之际',1-1644,1-1644],['顺治',1-1645,1-1661],['康熙',1-1662,1-1722],['雍正',1-1723,1-1735],['乾隆',1-1736,1-1795],['嘉庆',1-1796,1-1820],['道光',1-1821,1-1850],['咸丰',1-1851,1-1861],['同治',1-1862,1-1874],['光绪',1-1875,1-1908],['宣统',1-1909,1-1911]
].map(([name,first,last])=>({name,first,last}));
const era=y=>EPISODES.find(p=>p.first>=y&&y>=p.last);
const bands=[...EPISODES.slice(0,2),{name:'秦汉',first:221,last:1-220},{name:'魏晋',first:1-221,last:1-419},{name:'南北朝',first:1-420,last:1-580},{name:'隋唐',first:1-581,last:1-907},{name:'五代两宋',first:1-908,last:1-1279},{name:'元',first:1-1280,last:1-1367},{name:'明',first:1-1368,last:1-1643},{name:'清',first:1-1644,last:LAST}];
const band=y=>bands.findIndex(p=>p.first>=y&&y>=p.last);
const dateRange=p=>spanText(p.first,p.last);
for(const d of SELECTIONS)DOCS[d.key]=d;
const TITLE={'Z01-C04':'齐王问取燕','Z01-C02':'魏惠王问利','Z01-C03':'天下谁与',X:'荀卿所至',M3:'移民与农时',M5:'梁惠王问雪耻',report:'读到「吾国」',A225:'大梁城破之后',A341:'外黄劝归'};
const prefer={A353:'handan',A314:'invasion',A228:'visit',A225:'ruins','Z01-C04':'yes'};
const POS=Object.fromEntries(PARTS.map(c=>[c.id,c]));
const BOOK=Object.entries(DOCS).map(([id,d])=>{
 const parts=PARTS.filter(c=>c.doc===id).sort((a,b)=>a.block-b.block||a.start-b.start);
 const raw=!d.body;
 const year=d.year??null,title=TITLE[id]||ENTRY[id]?.[0]||d.title;
 const roles=ENTRY[id]?.[2]||({M5:{齐:'回顾东败',秦:'自述失地',楚:'自述受辱'},X:{赵:'籍属',齐:'游学',楚:'所至'}}[id]||{});
 const date=d.river?displayYear(year)+'编年':d.spring?'前'+year+'年条':year?'前'+year+'年'+(raw?'题':'稿'):'未系年';
 const origin=d.river?'《资治通鉴》':d.spring?'《左传》':!raw?'纪年稿 · 转述':d.contextId?'《资治通鉴》':id.startsWith('M')?'《孟子》':'《史记》';
 const first=POS[prefer[id]]||parts[0];
 const fields=[title,origin,id,date,id==='X'?'荀卿 荀子':'',d.caption,d.title,d.parent,d.spring?.event.title,d.spring?.event.lu_reign,...Object.keys(roles),...parts.flatMap(c=>[c.line,c.who,c.place,c.venue])].filter(Boolean);
 return {id,year,title,raw,date,origin,roles,parts,first,fields,terms:fields.join(' ')};
});
const BYDOC=Object.fromEntries(BOOK.map(b=>[b.id,b]));
