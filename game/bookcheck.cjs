/* Recompute a player export from the purchase, wrapping and price commands. */
'use strict'
const A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const T=require('./trade.js'),N=require('./ledger-view.js'),B=require('../input/ledger.js')
function read(raw){
 A.ok(typeof raw==='string'&&raw.length<100000,'Expected a local six-day report')
 const doc=JSON.parse(raw)
 A.equal(doc.format,'PETAL-BOOK-1')
 const play=T.resume(JSON.stringify(doc.save))
 const check=N.report(play.history,play.plan)
 A.deepEqual(doc,check,'Recorded totals or inventory differ from the replay')
 let cash=B.start,seals=0,waste=0
 for(const q of doc.rows){
  const d=B.days[q.day-1]
  A.equal(q.opening,cash)
  let receipts=0,spent=0
  for(let k=0;k<3;k++)receipts+=q.plan.wrap[k]*(B.products[k].fee-2+2*q.plan.tier)
  for(let j=0;j<2;j++){
   const need=q.plan.wrap[1]+2*q.plan.wrap[j*2]
   spent+=d.cost[j]*q.plan.buy[j]
   A.equal(q.oldUsed[j],Math.min(q.old[j],need))
   A.equal(q.old[j]+q.plan.buy[j],need+q.carry[j]+q.lost[j])
   waste+=q.lost[j]
  }
  const earned=Number(q.plan.wrap[d.key]>=2)
  cash+=receipts-spent+earned*B.tip-B.rent-(q.plan.rail?B.rail:0)
  seals+=earned
  A.deepEqual([q.next.cash,q.next.seals,q.next.waste],[cash,seals,waste])
 }
 A.deepEqual([doc.closed.closing,doc.closed.seals,doc.closed.waste],[cash,seals,waste])
 return doc.closed
}
function check(){
 const sample=fs.readFileSync(path.join(__dirname,'../rubric/proof/six-days.json'),'utf8')
 const trace=JSON.parse(sample).save.history
 A.equal(read(sample).closing,199)
 let variants=0,disallowed=0
 for(let j=0;j<6;j++){
  const before=trace.slice(0,j),{s}=T.play(before)
  for(let p of [T.blank(),trace[j]]){
   let copy=JSON.stringify([s,p]),v=N.brief(s,p)
   A.equal(copy,JSON.stringify([s,p]))
   A.equal(read(JSON.stringify(N.report(before,p))).days,j)
   A.equal(v.free,s.cash-p.buy[0]*B.days[j].cost[0]-p.buy[1]*B.days[j].cost[1]-Number(p.rail)*14)
   for(let row of v.prices){
    variants++
    const allowed=p.wrap.every((n,i)=>n<=B.days[j].want[i]+1-row.tier)
    A.equal(allowed,row.ok)
    if(!allowed){disallowed++;A.equal(row.profit,null);continue}
    const q=T.tally(s,p)
    A.equal(row.profit,q.profit+2*(row.tier-p.tier)*p.wrap.reduce((x,y)=>x+y,0))
    A.equal(row.balance,row.profit+s.cash)
   }
  }
 }
 for(let change of [d=>d.rows[2].oldUsed[0]++,d=>d.closed.closing--,d=>d.rows.pop(),d=>d.save.plan.cash=42,d=>d.save.extra=100,d=>d.estimate={} ]){
  let tmp=JSON.parse(sample);change(tmp);A.throws(()=>read(JSON.stringify(tmp)))
 }
 const a=T.play(trace.slice(0,3)).s,w=N.brief(a,trace[3]).inventory[0]
 A.deepEqual([w.old,w.usedOld,w.usedNew,w.carry],[2,2,2,0])
 const idle=T.play(Array.from({length:3},T.blank)).s
 A.equal(N.brief(idle,T.blank()).targets.reachable,false)
 A.throws(()=>T.resume(' '.repeat(8193)))
 return {variants,disallowed,malformed:6}
}
if(require.main===module){
 if(process.argv.length>2)for(let file of process.argv.slice(2))console.log('BOOK REPRODUCED',read(fs.readFileSync(file,'utf8')))
 else console.log('LEDGER PASS',check())
}
module.exports={read,check}
