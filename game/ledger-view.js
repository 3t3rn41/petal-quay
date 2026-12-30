/* Read-only projections. Operating decisions still enter through PetalTrade.amend. */
'use strict'
;((root,make)=>{
 if(typeof module==='object')module.exports=make(require('../input/ledger.js'),require('./trade.js'))
 else root.PetalNotes=make(root.PetalBook,root.PetalTrade)
})(globalThis,(B,T)=>{
 const total=a=>a.reduce((s,v)=>s+v,0)
 function tiers(s,p){
  return B.tiers.map((label,tier)=>{
   let q=T.copy(p);q.tier=tier
   const daily=B.days[s.day-1],caps=daily.want.map(n=>n+1-tier)
   const conflict=caps.map((n,i)=>Math.max(0,q.wrap[i]-n)),r=T.tally(s,q)
   return {tier,label,caps,conflict,ok:r.ok,stamp:r.stamp??null,profit:r.ok?r.profit:null,balance:r.ok?r.next.cash:null}
  })
 }
 function targets(row){
  const left=B.days.length-row.day,cash=Math.max(0,B.goal-row.next.cash),seals=Math.max(0,B.seals-row.next.seals)
  return {left,cash,seals,average:left?Math.ceil(cash/left):null,reachable:row.next.cash>=0&&seals<=left}
 }
 function stock(row){
  const day=B.days[row.day-1],next=B.days[row.day]
  return ['红山茶','黄秋菊'].map((label,k)=>({
   label,old:row.old[k],buy:row.plan.buy[k],unit:day.cost[k],market:row.plan.buy[k]*day.cost[k],
   usedOld:row.oldUsed[k],usedNew:row.need[k]-row.oldUsed[k],used:row.need[k],
   carry:row.carry[k],lost:row.lost[k],change:next?next.cost[k]-day.cost[k]:null
  }))
 }
 function brief(s,p){
  const r=T.tally(s,p)
  if(!r.ok)throw Error(r.why)
  return {targets:targets(r),inventory:stock(r),prices:tiers(s,p),free:s.cash-r.market-r.gear}
 }
 function summarize(rows){
  const sum=k=>total(rows.map(r=>r[k])),last=rows.at(-1)
  return {days:rows.length,opening:B.start,gross:sum('gross'),purchase:sum('market'),rail:sum('gear'),rent:sum('rent'),
    bonus:sum('tip'),profit:sum('profit'),closing:last?.next.cash??B.start,seals:sum('stamp'),
    waste:total(rows.map(r=>total(r.lost))),sold:total(rows.map(r=>total(r.plan.wrap))),end:last?.next.end??'open'}
 }
 function report(history,plan){
  const save=JSON.parse(T.save(history,plan))
  const {s,rows}=T.resume(JSON.stringify(save))
  return {format:'PETAL-BOOK-1',save,closed:summarize(rows),rows,
    estimate:s.end==='open'?T.tally(s,plan):null}
 }
 return {tiers,targets,stock,brief,summarize,report}
})
