'use strict'
const T=require('./trade.js'),B=require('../input/ledger.js'),A=require('node:assert/strict')
const trace=[{"buy":[6,2],"wrap":[2,2,0],"tier":1,"rail":false},{"buy":[2,8],"wrap":[0,2,3],"tier":1,"rail":true},{"buy":[10,2],"wrap":[3,2,0],"tier":1,"rail":false},{"buy":[2,4],"wrap":[1,2,1],"tier":1,"rail":false},{"buy":[3,7],"wrap":[1,1,3],"tier":1,"rail":false},{"buy":[4,4],"wrap":[1,2,1],"tier":2,"rail":false}]
const end=T.play(trace)
A.equal(end.s.cash,199)
A.equal(end.s.seals,6)
A.equal(end.s.end,'won')
A.equal(end.s.waste,0)
A.deepEqual(end.rows.map(r=>r.next.cash),[55,78,108,134,167,199])
A.deepEqual(end.rows[2].carry,[2,0])
A.deepEqual(end.rows[3].oldUsed,[2,0])
A.deepEqual(T.resume(T.save(trace,T.blank())).s,end.s)
let checked=0,passed=0,branched=0
// Independent stock ledger. Treat the oldest flowers as a physical queue of tokens.
const oracle=(s,p)=>{
 const d=B.days[s.day-1],[r,y]=p.buy,[a,b,c]=p.wrap,z=p.tier-1
 if(s.rail&&p.rail||r+y+s.stock[0]+s.stock[1]>12||a+b+c>(s.rail||p.rail?5:4))return false
 if(a+z>d.want[0]||b+z>d.want[1]||c+z>d.want[2])return false
 let cash=s.cash-r*d.cost[0]-y*d.cost[1]-14*Number(p.rail)
 if(cash<0)return false
 const baskets=s.stock.map((old,i)=>Array(old).fill('yesterday').concat(Array(p.buy[i]).fill('new')))
 for(const [k,n]of [a,b,c].entries()){
  for(let i=0;i<n;i++){
   if(!baskets[k===2?1:0].shift()||!baskets[k===0?0:1].shift())return false
   cash+=[11,13,12][k]+2*z
  }
 }
 const success=Number([a,b,c][d.key]>=2)
 cash+=4*success-5
 const seals=s.seals+success
 const lost=baskets.map(v=>v.filter(t=>t==='yesterday'||s.day===6).length)
 return {cash,seals,lost,stock:baskets.map((a,i)=>a.length-lost[i]),end:cash<0?'closed':s.day<6?'open':cash>=143&&seals>=4?'won':'short'}
}
for(let j=0;j<6;j++){
 const {s}=T.play(trace.slice(0,j))
 const old=JSON.stringify(s)
 for(let x=0;x<=12;x++)for(let y=0;y<=12-x;y++)
 for(let i=0;i<=5;i++)for(let k=0;k<=5-i;k++)for(let l=0;l<=5-i-k;l++)
 for(let tier=0;tier<3;tier++)for(const rail of [true,false]){
  const p={buy:[x,y],wrap:[i,k,l],tier,rail}
  const o=oracle(s,p),r=T.tally(s,p)
  checked++
  A.equal(r.ok,!!o)
  if(!o)continue
  passed++
  for(const t of ['cash','seals','end'])A.equal(r.next[t],o[t])
  A.deepEqual(r.next.stock,o.stock);A.deepEqual(r.lost,o.lost)
  for(let n=0;n<2;n++)A.equal(r.need[n]+r.carry[n]+r.lost[n],s.stock[n]+p.buy[n])
  A.equal(r.next.cash,s.cash-r.market-r.gear+r.gross+r.tip-5)
  if((passed%29)===0){
   branched++
   A.deepEqual(T.resume(T.save(trace.slice(0,j),p)).plan,p)
  }
 }
 A.equal(JSON.stringify(s),old)
}
A.equal(checked,183456)
const blank=T.blank()
const idle=T.play(Array.from({length:6},()=>blank));A.equal(idle.s.end,'closed')
A.throws(()=>T.play(Array.from({length:7},()=>blank)))
const q={buy:[2,2],wrap:[0,2,0],tier:0,rail:false}
const short=T.play(Array.from({length:6},()=>q))
A.equal(short.s.end,'short')
const wilt=T.play([{...blank,buy:[4,3]},blank])
A.deepEqual(wilt.rows[1].lost,[4,3])
A.equal(wilt.s.waste,7)
const invalid=[null,3,{},'bad',{...blank,buy:[-1,1]},{...blank,buy:[13,0]},{...blank,buy:[0,1.5]},
 {...blank,wrap:[0,0,9]},{...blank,tier:4},{...blank,rail:'yes'},{...blank,buy:[11,2]},{...blank,buy:[9,0],rail:true},{...blank,wrap:[3,0,0]},{...blank,cash:88}]
for(const p of invalid)A.throws(()=>T.resume(T.save([],p)))
A.throws(()=>T.resume(T.save(trace,q)))
A.throws(()=>T.resume('[]'))
const L=T.play(trace.slice(0,5)).s
for(const val of [142,143,144])for(const ink of [3,4]){
 const p=T.tally({...L,cash:val+5,seals:ink},blank)
 A.equal(p.next.end,val>=143&&ink>=4?'won':'short')
}
A.equal(T.tally({...L,day:1,cash:5},blank).next.end,'open')
A.equal(T.tally({...L,day:1,cash:4},blank).next.end,'closed')
A.equal(T.tally(end.s,blank).ok,false)
A.equal(T.amend(T.initial(),blank,'buy',0,-1).ok,false)
console.log('RESULT PASS | Petal Quay',JSON.stringify({checked,passed,branched,invalid:invalid.length+2,final:end.s.cash,seals:end.s.seals}))
