'use strict'
;((root,f)=>{
 if(typeof module==='object'&&module.exports)module.exports=f(require('../input/ledger.js'))
 else root.PetalTrade=f(root.PetalBook)
})(globalThis,B=>{
 const sum=x=>x.reduce((a,b)=>a+b,0)
 const pair=fn=>[0,1].map(fn)
 const initial=()=>({day:1,cash:B.start,seals:0,stock:[0,0],rail:false,waste:0,end:'open'})
 const blank=()=>({buy:[0,0],wrap:[0,0,0],tier:1,rail:false})
 const copy=p=>({buy:p.buy.slice(),wrap:p.wrap.slice(),tier:p.tier,rail:p.rail})
 const shape=p=>p&&typeof p==='object'&&Object.keys(p).length===4&&typeof p.rail==='boolean'&&
  Number.isInteger(p.tier)&&p.tier>=0&&p.tier<=2&&
  [2,3].every((n,i)=>{const t=p[i?'wrap':'buy'];return Array.isArray(t)&&t.length===n&&Array.from(t).every(j=>Number.isInteger(j)&&j>=0&&j<=12)})
 function tally(s,p){
  const bad=why=>({ok:false,why})
  if(s.end!=='open')return bad('这轮账已结清。')
  if(!shape(p))return bad('计划格式有误。')
  const d=B.days[s.day-1]
  if(p.rail&&s.rail)return bad('已有双层花架。')
  const rail=s.rail||p.rail,limit=rail?5:4
  const available=pair(j=>s.stock[j]+p.buy[j]),market=sum(pair(j=>p.buy[j]*d.cost[j])),gear=p.rail?B.rail:0
  const need=pair(j=>sum(p.wrap.map((q,i)=>q*B.products[i].use[j])))
  const demand=d.want.map(q=>q+1-p.tier)
  const unit=B.products.map(v=>v.fee+2*(p.tier-1))
  if(market+gear>s.cash)return bad('采购与花架要先付款，现钱不足。')
  if(sum(available)>12)return bad('花桶合计只能装 12 枝。')
  if(sum(p.wrap)>limit)return bad('超过今天的扎花份额。')
  if(p.wrap.some((n,i)=>n>demand[i]))return bad('这个售价下客人买不了这么多。')
  if(need[0]>available[0])return bad('先补红山茶，或少扎一束。')
  if(need[1]>available[1])return bad('先补黄秋菊，或少扎一束。')
  const oldUsed=pair(j=>Math.min(need[j],s.stock[j]))
  const fresh=pair(j=>p.buy[j]-(need[j]-oldUsed[j]))
  const last=s.day===B.days.length
  const carry=last?[0,0]:fresh
  const lost=pair(j=>available[j]-need[j]-carry[j])
  const stamp=p.wrap[d.key]>=2?1:0
  const gross=sum(unit.map((a,i)=>a*p.wrap[i]))
  const tip=B.tip*stamp
  const profit=gross+tip-market-gear-B.rent
  const cash=s.cash+profit,seals=s.seals+stamp
  const end=cash<0?'closed':!last?'open':cash>=B.goal&&seals>=B.seals?'won':'short'
  const next={day:last||cash<0?s.day:s.day+1,cash,seals,stock:carry,rail,waste:s.waste+sum(lost),end}
  return {ok:true,day:s.day,opening:s.cash,old:s.stock.slice(),available,need,oldUsed,fresh,carry,lost,stamp,demand,unit,limit,market,gear,gross,tip,rent:B.rent,profit,plan:copy(p),next}
 }
 function amend(s,p,tag,n,step=1){
  const q=copy(p)
  if(tag==='buy'&&step===1&&sum(s.stock)+sum(q.buy)>=12)return {ok:false,why:'花桶合计只能装 12 枝。'}
  if(tag==='tier'&&Number.isInteger(n)&&n>=0&&n<=2)q.tier=n
  else if(tag==='rail')q.rail=!q.rail
  else if((tag==='buy'||tag==='wrap')&&Number.isInteger(n)&&n>=0&&n<q[tag].length&&Math.abs(step)===1)q[tag][n]+=step
  else return {ok:false,why:'操作无效。'}
  return tally(s,q)
 }
 // A single undoable amendment, quoted before it is applied. Use the same
 // tally, stock, tier and cash constraints as the individual counter controls.
 function order(s,p){
   const current=tally(s,p)
   if(!current.ok)return current
   const d=B.days[s.day-1],q=copy(p),quantity=Math.max(0,2-q.wrap[d.key])
   const extra=pair(i=>Math.max(0,quantity*B.products[d.key].use[i]-current.available[i]+current.need[i]))
   const cost=sum(pair(i=>d.cost[i]*extra[i]))
   const stop=why=>({ok:false,why,quantity,extra,cost})
   if(current.demand[d.key]<2)return stop('订单款需求少于 2 束，请调低售价。')
   if(sum(q.wrap)+quantity>current.limit)return stop('花架位置不足，请少扎其他款或增设花架。')
   if(sum(current.available)+sum(extra)>12)return stop('花桶合装 12 枝，请腾出位置再备花。')
   if(cost+current.gear+current.market>s.cash)return stop('现钱还差 '+(cost+current.gear+current.market-s.cash)+' 枚，请调整采购。')
   for(const i of [0,1])q.buy[i]+=extra[i]
   q.wrap[d.key]+=quantity
   const result=tally(s,q)
   return result.ok?{ok:true,plan:result.plan,quantity,extra,cost}:stop(result.why)
 }
 function play(history){
  if(!Array.isArray(history)||history.length>6)throw Error('账本长度异常')
  let s=initial()
  const rows=[]
  for(const p of history){
   const r=tally(s,p)
   if(!r.ok)throw Error(r.why)
   rows.push(r);s=r.next
  }
  return {s,rows}
 }
 function resume(raw){
  if(typeof raw!=='string'||raw.length>8192)throw Error('记录长度异常')
  const b=JSON.parse(raw)
  if(!b||Object.keys(b).length!==3||b.edition!==1||!Array.isArray(b.history)||!shape(b.plan))throw Error('版本或计划错误')
  const t=play(b.history)
  if(t.s.end==='open'){if(!tally(t.s,b.plan).ok)throw Error('计划错误')}
  else if(sum(b.plan.buy)+sum(b.plan.wrap)||b.plan.rail||b.plan.tier!==1)throw Error('终局异常')
  return {...t,history:t.rows.map(r=>r.plan),plan:copy(b.plan)}
 }
 function save(history,plan){return JSON.stringify({edition:1,history,plan})}
 return {initial,blank,copy,tally,amend,order,play,resume,save}
})
