/* SPDX-License-Identifier: GPL-3.0-only
 * Copyright 2026 博闻
 * A day index over independently supplied spans. Each span stores named month
 * slots, their durations and optional split keys. No date evidence bundled.
 */
const BZDays=(()=>{
 'use strict';
 const day=86400000;
 const date=s=>{
   if(!/^\d{4}-\d\d-\d\d$/.test(s))throw RangeError('date');
   const x=Date.parse(s+'T00:00:00Z');
   if(!Number.isFinite(x)||new Date(x).toISOString().slice(0,10)!==s)throw RangeError('iso');
   return x/day;
 };
 const iso=t=>new Date(t*day).toISOString().slice(0,10);
 function compile(row){
   const start=date(row.start),end=date(row.end);
   if(end<start||end-start>405||!Array.isArray(row.months)||!row.months.length)throw RangeError('span');
   let n=0;
   const months=row.months.map(([id,length,keys],pos)=>{
     if(!Number.isInteger(length)||length<1||length>31||!Number.isInteger(id)||!id||Math.abs(id)>12||!Array.isArray(keys))throw RangeError('month');
     let next=1;
     for(const [key,a,b] of keys){
       if(!Number.isInteger(key)||key<1||!Number.isInteger(b)||b<1||a!==next)throw RangeError('interval');
       next+=b;
     }
     if(next!==length+1)throw RangeError('overhang');
     const m={pos,id,length,keys,offset:n};
     n+=length;return m;
   });
   if(end-start+1!==n)throw RangeError('length');
   function at(offset){
      if(!Number.isInteger(offset)||offset<0||offset>=n)throw RangeError('outside');
      const m=months.find(t=>offset<t.offset+t.length),d=1+offset-m.offset;
      const [key,first,len]=m.keys.find(([,a,b])=>d>=a&&d<a+b);
      return {i:offset,iso:iso(start+offset),month:m,day:d,key,first:iso(start+m.offset+first-1),last:iso(start+m.offset+first+len-2)};
   }
   function from(s){return at(date(s)-start)}
   function byMonth(m,d=1){
     const slot=months.find(t=>t.id===m);
     if(!slot||!Number.isInteger(d)||d<1||d>slot.length)throw RangeError('day');
     return at(slot.offset+d-1)
   }
   return {at,from,byMonth,n,start,end,months};
 }
 return Object.freeze({compile,date,iso});
})();
if(typeof module==='object'&&module.exports)module.exports=BZDays;
