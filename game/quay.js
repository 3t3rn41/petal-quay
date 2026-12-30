'use strict'
;(()=>{
 const B=PetalBook,T=PetalTrade,I=PetalPier,X=PetalTransfer,N=PetalNotes,A=PetalAtelier,S=PetalFoley
 const $=k=>document.getElementById(k)
 const priceName=t=>B.tiers[t]+(t===1?'':'价')
 const total=v=>v.reduce((a,b)=>a+b,0),sign=x=>x>0?'+'+x:''+x
 const KEY='petal.quay.book.1'
 let s=T.initial(),p=T.blank(),history=[],rows=[],stack=[],r=T.tally(s,p),day=B.days[0],action=null,storage=true,damage=false,lastInput=0
 function notice(t,alert=false){$('tip').textContent=t;$('tip').classList.toggle('loss',alert);lastInput=performance.now()}
 function remember(){
  if(storage)try{localStorage.setItem(KEY,T.save(history,p))}catch(e){storage=false}
  $('saved').textContent=storage?'进度已保存':'本页暂存'
  $('dry').textContent=storage?'':' 本页暂存 · 刷新会重开'
 }
 function load(){
  let data=null
  try{data=localStorage.getItem(KEY)}catch(e){storage=false}
  if(data!==null)try{
   const book=T.resume(data)
   history=book.history;rows=book.rows;s=book.s;p=book.plan
  }catch(e){damage=true}
 }
 function ask(title,inside,text,fn,back='返回花铺'){
  S.effect('page')
  $('paper').classList.toggle('album',inside.includes('id="souvenir"'))
  $('paper').classList.toggle('large',inside.includes('id="gift"'))
  $('paper').classList.toggle('journal',inside.includes('class="journal-pages"'))
  $('paper').scrollTop=0
  $('head').textContent=title;$('inside').innerHTML=inside;action=fn||null
  $('accept').textContent=text||'我知道了';$('cancel').hidden=!fn;$('cancel').textContent=back
  if(!$('paper').open)$('paper').showModal()
  $('inside').scrollTop=0
  $('accept').focus({preventScroll:true})
 }
 function dismiss(){action=null;$('paper').close();lastFrame=null}
 $('cancel').onclick=$('dismiss').onclick=dismiss
 $('accept').onclick=()=>{const fn=action;dismiss();if(fn)fn()}
 $('paper').addEventListener('cancel',e=>{e.preventDefault();dismiss()})
 function amend(plan,message=''){
  stack.push(T.copy(p));if(stack.length>128)stack.shift()
  const folded=plan.wrap.some((n,i)=>n!==p.wrap[i])
  S.effect(folded?'fold':plan.buy.some((n,i)=>n!==p.buy[i])?'leaf':'knock')
  p=plan
  render(message)
 }
 function attempt(tag,i,step){
  if(s.end!=='open'||$('paper').open)return
  const result=T.amend(s,p,tag,i,step)
  if(!result.ok){
   if(tag==='tier'){
    const at=p.wrap.findIndex((a,k)=>a>day.want[k]+1-i)
    if(at>=0){notice(priceName(i)+'的'+B.products[at].label+'最多 '+(day.want[at]+1-i)+' 束。请先减少这种花束。',true);return}
   }
   notice(result.why,true);return
  }
  if(JSON.stringify(result.plan)===JSON.stringify(p))return
  amend(result.plan)
 }
 function row(key,i,title){
  const id=key+i,el=document.createElement('div')
  el.className='unit'
  el.innerHTML='<canvas width="144" height="144" aria-hidden="true"></canvas><div><b>'+title+'</b><i id="flag'+id+'"></i><small id="hint'+id+'"></small></div><div class="step"><button id="'+id+'Down" aria-label="减少'+title+'">−</button><strong id="'+id+'N"></strong><button id="'+id+'Up" aria-label="增加'+title+'">+</button></div>'
  $(key==='buy'?'bins':'bunches').appendChild(el)
  const c=el.querySelector('canvas').getContext('2d')
  if(key==='buy'){
    PetalFlowers.leaf(c,73,81,74,-.61);PetalFlowers.leaf(c,69,68,72,2.58,true)
    I.bloom(c,72,70,i,1.95,.43,2)
  }else I.bouquet(c,72,68,i,1.15,-.24)
  $(id+'Down').onclick=()=>attempt(key,i,-1);$(id+'Up').onclick=()=>attempt(key,i,1)
 }
 ;['红山茶','黄秋菊'].forEach((n,i)=>row('buy',i,n))
 B.products.forEach((v,i)=>row('wrap',i,v.label))
 const tiers=[...$('prices').querySelectorAll('button')]
 tiers.forEach((b,i)=>b.onclick=()=>attempt('tier',i))
 $('rail').onclick=()=>attempt('rail')
 $('undo').onclick=()=>{if(stack.length&&s.end==='open'){p=stack.pop();render('上一步已撤销。')}}
 $('clear').onclick=()=>{if(s.end==='open'&&JSON.stringify(p)!==JSON.stringify(T.blank())){stack.push(T.copy(p));p=T.blank();render('采购、选价和扎花已回到今早。')}}
 function popup(j,tier=null){
  const d=B.days[j],o=rows[j],today=d.id===s.day&&!o,overnight=d.id===s.day+1&&s.end==='open'
  const delta=(v,i)=>{
    const change=v-day.cost[i]
    return change===0?'和今天同价':(change>0?'比今天贵 ':'比今天低 ')+Math.abs(change)+' 币'
  }
  const prices=d.cost.map((v,i)=>'<div><b>'+(i?'黄秋菊':'红山茶')+'　'+v+' 币</b><small>'+(today?'每枝进价':delta(v,i))+'</small></div>').join('')
  const head='<canvas id="views" width="1260" height="300" aria-label="'+d.event+' · '+d.light+' · 两束'+B.products[d.key].label+'"></canvas>'+
    '<div class="turnpage"><button id="prevDay" aria-label="前一日" '+(j?'':'disabled')+'>‹</button><b>'+d.event+'　·　'+d.light+'</b><button id="nextDay" aria-label="后一日" '+(j===5?'disabled':'')+'>›</button></div>'+
    '<p class="letter">'+d.ask+'</p><div class="pricecards">'+prices+'</div>'
  const bars='<div class="cuts" id="trialTier" role="group" aria-label="仅试算这一天的售价">'+B.tiers.map((v,i)=>'<button data-trial="'+i+'">'+v+'</button>').join('')+'</div>'
  const table='<table id="visitorPlan"><thead><tr><th>花束</th><th>单价</th><th>需求上限</th><th>两束订单</th></tr></thead><tbody></tbody></table>'
  const mark=o?'<p class="timetable">收摊记录</p>'+receipt(o):''
  ask('第 '+d.id+' 天 · '+d.name,head+bars+table+'<div class="formula" id="projection" role="status"></div>'+mark,'回到花铺')
  A.vista(d)
  const buttons=Array.from($('trialTier').children)
  function read(i){
    tier=i
    buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)))
    const caps=d.want.map(n=>n+1-i),fees=B.products.map(v=>v.fee+2*(i-1))
    $('visitorPlan').tBodies[0].innerHTML=B.products.map((v,k)=>'<tr'+(k===d.key?' class="now"':'')+'><td>'+v.label+'</td><td>'+fees[k]+' 币</td><td>'+caps[k]+' 束</td><td>'+(k===d.key?caps[k]>=2?'可集印':'差 '+(2-caps[k])+' 束':'—')+'</td></tr>').join('')
    const units=q=>q.map((n,k)=>n?n+(k?' 黄':' 红'):'').filter(Boolean).join('、')
    let main='试算　两束'+B.products[d.key].label+'用 '+units(B.products[d.key].use.map(n=>2*n))+'，计入需求。'
    if(caps[d.key]<2)main+='此档限售 '+caps[d.key]+' 束，可换到更低的价位。'
    else if(overnight&&r.next.end==='open'){
      const plan=T.order(r.next,{...T.blank(),tier:i})
      main+=(units(r.carry)?'预计明早留 '+units(r.carry)+'。':'明早空桶。')+(plan.ok?plan.cost?'单做订单需买 '+units(plan.extra)+'，花 '+plan.cost+' 币。':'留花已够配齐。':plan.why)
    }else if(overnight)main+='今日试算结余不足以继续开店，先调整今天的采购。'
    else main+='按此价卖出可收 '+(fees[d.key]*2)+' 币，另得 4 币与 1 印。'
    $('projection').textContent=main
  }
  buttons.forEach((b,i)=>b.onclick=()=>read(i))
  read(tier??o?.plan.tier??(today?p.tier:1))
  $('prevDay').onclick=()=>{if(j)popup(j-1,tier)}
  $('nextDay').onclick=()=>{if(j<5)popup(j+1,tier)}
 }
 $('outlook').onclick=()=>s.day<6&&s.end==='open'?popup(s.day):log()
 B.days.forEach((d,j)=>{const b=document.createElement('button');b.id='date'+j;b.onclick=()=>popup(j);$('calendar').appendChild(b)})
 function inventoryTable(o){
  const cells=N.stock(o).map(v=>'<tr><td>'+v.label.slice(1)+'</td><td>'+v.old+'</td><td>'+v.buy+'</td><td>'+v.usedOld+'</td><td>'+v.usedNew+'</td><td>'+v.carry+'</td><td>'+v.lost+'</td></tr>').join('')
  return '<table class="inventory"><thead><tr><th>花材</th><th>隔夜</th><th>进货</th><th>用旧</th><th>用新</th><th>留新</th><th>损耗</th></tr></thead><tbody>'+cells+'</tbody></table>'
 }
 function forecast(o){
  const {left,cash,seals,average,reachable}=N.targets(o)
  if(o.next.end==='closed')return '按此计划，收摊后余额为负，花铺会提前打烊。'
  if(!left)return cash+seals?'第六晚还差 '+cash+' 枚花币、'+seals+' 枚船印。':'第六晚两个目标都已达到。'
  if(!reachable){
   const upper=o.next.seals+left+(o.stamp?0:1)
   if(upper<B.seals)return '按剩余天数算，含今天最多可累计 '+upper+' 枚船印，距目标还有 '+(B.seals-upper)+' 枚。可继续经营练习，或重开挑战。'
   const d=B.days[o.day-1],extra=B.products[d.key].use.map((v,i)=>Math.max(0,2*v-o.old[i]))
   const amount=total(extra.map((n,i)=>n*d.cost[i]))
   if(amount>o.opening||total(extra)+total(o.old)>12)return '今天还需买 '+total(extra)+' 枝花材，至少要花 '+amount+' 枚。现金或桶位不足，余下天数无法补齐船印。'
   return '本日收摊前要配齐两束指定花，往后 '+left+' 天也要每天完成订单，才能集齐 '+B.seals+' 枚印。'
  }
  return '收摊后还剩 '+left+' 天。'+(cash?'距目标差 '+cash+' 币，平均每天净收 '+average+' 币即可。':'花币已达标，注意后续支出。')+(seals?'还要集 '+seals+' 枚印。':'船印已够。')
 }
 function receipt(o){
  const pricing=priceName(o.plan.tier),details=B.products.map((v,i)=>o.plan.wrap[i]?v.label+' '+o.plan.wrap[i]+' × '+o.unit[i]:'').filter(Boolean)
  const sold=details.length?'按'+pricing+'卖出 '+details.join('、')+'。':'今天未售花。'
  return '<p>'+sold+'</p><p>购入红 '+o.plan.buy[0]+' 枝、黄 '+o.plan.buy[1]+' 枝。'+(o.stamp?'已集船印 1 枚。':'今日船印未集到。')+'</p>'+
   '<p class="formula">起始 '+o.opening+' − 采购 '+o.market+' − 花架 '+o.gear+' + 销售 '+o.gross+' + 订单奖 '+o.tip+' − 摊租 '+o.rent+' = <strong>'+o.next.cash+' 花币</strong></p>'+
   inventoryTable(o)+'<p>余花过夜 '+o.carry.join(' 红、')+' 黄，损耗 '+total(o.lost)+' 枝。净收 '+sign(o.profit)+' 币。</p>'
 }
 function preview(){
  if(s.end!=='open'){log();return}
  const sheet=N.brief(s,p)
  let variants=sheet.prices.map(v=>{
   const conflict=v.conflict.map((n,i)=>n?B.products[i].label+' 超 '+n:'').filter(Boolean).join('、')
   return '<tr class="'+(p.tier===v.tier?'now':'')+'"><td>'+v.label+'</td><td>'+v.caps.join(' / ')+'</td>'+(v.ok?'<td>'+sign(v.profit)+'</td><td>'+v.balance+'</td>':'<td colspan="2" class="red">'+conflict+'</td>')+'</tr>'
  }).join('')
  const stock=sheet.inventory
  const change=stock.map(v=>v.label+(v.change===0?'同价':v.change>0?'涨 '+v.change:'降 '+(-v.change))).join('、')
  const tip=s.day<6?'明日每枝'+change+'。旧花今夜到期，今天的新花可留一晚。':'最后一晚，红黄余花都计入损耗。'
  ask('比价与留花','<p>保留当前进货和配花量，比较三个价位。需求上限依次为绯霞、双岸、晴铃。</p>'+
   '<table id="options"><thead><tr><th>价位</th><th>需求上限</th><th>净收</th><th>结余</th></tr></thead><tbody>'+variants+'</tbody></table>'+
   '<p>付过花款和花架后可用 <strong>'+sheet.free+' 枚</strong>。'+tip+'</p>'+inventoryTable(r)+'<p class="formula">'+forecast(r)+'</p>','返回调整')
 }
 $('preview').onclick=preview
 function download(){
  const record=N.report(history,p)
  const a=document.createElement('a')
  const u=URL.createObjectURL(new Blob([JSON.stringify(record,null,2)+'\n'],{type:'application/json'}))
  a.href=u;a.download='petal-'+history.length+'-days.json';a.click()
  setTimeout(()=>URL.revokeObjectURL(u),4200)
 }
 function log(){
  const z=N.summarize(rows)
  let body='<div class="tapes"><span>已售 <b>'+z.sold+' 束</b></span><span>累计净收 <b>'+sign(z.profit)+'</b></span><span>损耗 <b>'+z.waste+' 枝</b></span></div>'
  body+='<table><thead><tr><th>营业日</th><th>售花</th><th>净收</th><th>结余</th><th>损耗</th><th>印</th></tr></thead><tbody>'
  body+=rows.map(o=>'<tr>'+[o.day,total(o.plan.wrap)+' 束',sign(o.profit),o.next.cash,total(o.lost),o.stamp].map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')
  body+='</tbody></table>'
  body+=rows.length?'<p>售花 '+z.gross+' + 订单奖 '+z.bonus+' − 采购 '+z.purchase+' − 花架 '+z.rail+' − 摊租 '+z.rent+' = '+sign(z.profit)+' 枚。展开日期复核明细。</p>':'<p>今天收摊后会有第一笔记录。</p>'
  if(rows.length)body='<div class="journal-pages"><section>'+body
  body+='<button type="button" id="export">导出账本 · JSON</button><small class="subnote">已结账目和今日草稿分开保存。</small>'
  if(rows.length)body+='</section><section class="breakdown">'+rows.map(o=>'<details name="business-day"><summary>第 '+o.day+' 天 · '+B.days[o.day-1].name+'</summary>'+receipt(o)+'</details>').join('')+'</section></div>'
  ask('渡口流水账',body)
  for(const item of $('inside').querySelectorAll('details'))item.addEventListener('toggle',()=>{
   if(item.open&&item.isConnected){
     const inner=$('inside'),box=inner.getBoundingClientRect(),rect=item.getBoundingClientRect()
     if(rect.bottom>box.bottom||rect.top<box.top)inner.scrollTop+=rect.top-box.top
   }
  })
  $('export').onclick=download
 }
 function reviewGift(){
   if(r.stamp)A.theater(ask,day,r,s.end)
 }
 function album(){A.folio(ask,rows,s)}
 $('fly').onclick=reviewGift
 $('enlarge').onclick=()=>A.theater(ask,day,r,s.end,true)
 $('album').onclick=album
 $('prepare').onclick=()=>{
   if($('paper').open)return
   if(s.end!=='open'){album();return}
   if(r.stamp){reviewGift();return}
   const offer=T.order(s,p)
   if(!offer.ok){notice(offer.why,true);return}
   amend(offer.plan,'按单补花 '+offer.cost+' 币，扎好 '+offer.quantity+' 束。还可调价或撤销。')
 }
 $('book').onclick=log
 $('guide').onclick=()=>ask('六天，开一间小花铺','<p>用 26 枚花币开店。第六晚同时攒够 <strong>143 枚花币与 4 枚船印</strong> 就能装饰满月花船。每天只有一次收摊，结余为负会提早停业。</p><p><b>采购</b>　花桶合装 12 枝。先付花款和花架费。红山茶、黄秋菊的进价每天变，可点营业日提前查行情。先用隔夜花，当天余下的新花保留到次日。第六晚余花全部结损。</p><p><b>定价</b>　平价为标价。惠邻每束便宜 2，三款需求各加一。精品每束贵 2，各少卖一。调整售价前先减掉超出需求的花束。</p><p><b>扎花</b>　绯霞需 2 红，双岸需红黄各一，晴铃需 2 黄。每束立即预留花材，扎几束卖几束。每天最多 4 束，付 14 枚搭双层架，当天起每天 5 束。</p><p><b>船印</b>　当天指定款扎满两束得 1 印及 4 花币，订单计入顾客需求。每晚扣 5 花币摊租。</p><p>先试买 6 红 2 黄，扎 2 绯霞与 2 双岸。预计今晚结余 55。点“收摊结账”后仍能返回计划，最后按确认才入账。</p><p>点“按单备花”会按现有库存补买缺少的花材，扎好订单所需的束数。整步可撤销。再点来客旁的“重看接花”，可切到手部镜头或慢放。收摊后翻花笺册，能重看已集印的交接，保存纪念花笺。渡口右下角的喇叭可以开关水声、雨声和操作音效。</p><p>点“比价与留花”可比较同一方案在三档售价下的结余。配齐订单后可重看接花。账本能导出为 JSON，已收摊的业务与草稿分开存放。</p>')
 function restart(){
  s=T.initial();history=[];rows=[];p=T.blank();stack=[];render('渡船又到了。先看订单，再决定进货。');window.scrollTo(0,0)
 }
 $('reset').onclick=()=>ask('重新开店？','<p>现有进度与流水账会由全新六天替换，回到第一天早上。</p>','确定重开',restart,'保留进度')
 function finale(){
  const won=s.end==='won',x=Math.max(0,B.goal-s.cash),y=Math.max(0,B.seals-s.seals)
  let title=won?'满月花船启航':s.end==='closed'?'花铺提前打烊':'花期已过'
  let detail=won?(s.seals===6&&!s.waste?'六印全收，零损耗。花束装满了最后一班渡船。':'花束装满了最后一班渡船。下一轮可以挑战零损耗和六印全收。'):s.end==='closed'?'今晚扣除租金后现金为负。先确保手里的花能卖出，再安排花架。':'离花船目标还差 '+x+' 枚花币、'+y+' 枚船印。回看第四日的进货与订单，试着利用前一晚的余花。'
  ask(title,'<canvas id="lastBoat" width="1275" height="710" aria-label="'+title+'的渡口"></canvas><p>收摊 '+rows.length+' 天，结存 <strong>'+s.cash+' 枚花币 · '+s.seals+' 枚船印</strong>，损耗 '+s.waste+' 枝。</p><p>'+detail+'</p>','再开六天',restart,'回到渡口')
  A.ending(day,s.end)
 }
 function closeDay(){
  if($('paper').open)return
  if(s.end!=='open'){finale();return}
  const snap=T.tally(s,p),guard=history.length
  if(!snap.ok)return
  let warn=snap.next.end==='closed'?'本次收摊将提前停业。':total(p.wrap)===0?'今天没有扎花，仍需支付摊租。':!snap.stamp?'这位客人还差花束，今天将错过船印。':''
  ask('第 '+s.day+' 天 · 收摊单',receipt(snap)+'<p>'+forecast(snap)+'</p><p class="red">'+warn+'</p><p>确认后本日锁账，成交计划和收支会保存在流水账中。</p>','确认收摊',()=>{
   if(guard!==history.length||s.end!=='open')return
   S.effect(snap.stamp?'stamp':'knock')
   history.push(snap.plan);s=snap.next;rows.push(snap);p=T.blank();stack=[]
   render('上一日净收 '+sign(snap.profit)+' 花币，今天的订单已经送到。');window.scrollTo(0,0)
   if(s.end!=='open')finale()
  },'继续调整')
 }
 $('closeDay').onclick=closeDay
 function render(info=''){
  const done=s.end!=='open'
  day=B.days[s.day-1]
  r=done?rows[rows.length-1]:T.tally(s,p)
  const view=r.plan
  $('fly').hidden=!r.stamp
  S.day(day.id)
  $('preview').textContent=done?'复核流水':'比价与留花'
  $('day').textContent='第 '+s.day+' 天  ·  '+day.light
  $('dayName').textContent=done?(s.end==='won'?'花船启航':'今日打烊'):day.name
  $('balance').textContent=s.cash+' / '+B.goal;$('seal').textContent=s.seals+' / '+B.seals
  $('commission').textContent=r.stamp?'两束'+B.products[day.key].label+'已配齐 · 加 1 印、4 币':day.ask
  $('outlook').textContent=s.day===6||done?'流水账':'明日行情'
  A.update(day,s,r,rows,done?null:T.order(s,p))
  for(const key of ['buy','wrap']){
   view[key].forEach((n,i)=>{
    const id=key+i,flag=$('flag'+id),is=key==='wrap',old=r.old[i]
    $(id+'N').textContent=n;$(id+'Down').disabled=done||n===0;$(id+'Up').disabled=done
    flag.textContent=is?'订单 ×2':'隔夜 '+old
    flag.hidden=is?i!==day.key:!old
    const recipe=['2 红','红黄各 1','2 黄'][i]
    $('hint'+id).textContent=is?recipe+' · 售 '+r.unit[i]+' · 限 '+r.demand[i]+' 束':day.cost[i]+' 币/枝 · 用 '+r.need[i]+' · 余 '+(r.available[i]-r.need[i])+' 枝'
   })
  }
  $('quota').textContent='已扎 '+total(view.wrap)+' / '+r.limit+' 束'
  $('rail').disabled=done||s.rail
  $('rail').setAttribute('aria-pressed',String(r.limit===5))
  $('rail').firstElementChild.textContent=r.limit===5?'双层花架 · 每天 5 束':'增设花架 · 每天多扎 1 束'
  $('rail').lastElementChild.textContent=s.rail?'已启用':p.rail?'撤下 +14':'搭建 14 币'
  tiers.forEach((b,i)=>{b.disabled=done;b.setAttribute('aria-pressed',String(i===view.tier))})
  $('margin').textContent='净收 '+sign(r.profit)+'　结余 '+r.next.cash
  $('margin').classList.toggle('loss',r.profit<0)
  $('math').innerHTML=[['售花',r.gross],['订单',r.tip],['采购',-r.market],['花架',-r.gear],['摊租',-r.rent]].map(([k,n])=>'<span>'+k+' <b>'+sign(n)+'</b></span>').join('')
  $('storage').textContent=s.day===6?'第六晚清桶　余花损耗 '+total(r.lost)+' 枝':done?'打烊时余花 '+total(r.carry)+' 枝　损耗 '+total(r.lost)+' 枝':'明早留 '+r.carry[0]+' 红 '+r.carry[1]+' 黄 · 今夜损耗 '+total(r.lost)+' 枝'
  document.querySelector('.sub b').textContent=done?'最终结账':'今日试算'
  $('undo').disabled=!stack.length||done;$('clear').disabled=done
  $('closeDay').textContent=done?'查看结局':'收摊结账'
  let help=['先点 + 买花，按客人要的花束搭配。','扎花后可收摊。隔夜花优先消耗。','已集到今天的船印，收摊后入账。'][r.stamp?2:total(r.available)>0?1:0]
  if(s.day===1&&total(r.available)===0)help='先买 2 红 2 黄，扎两束双岸可得船印。'
  if(view.tier===2&&r.demand[day.key]<2)help='精品价下订单款需求不足两束。可降价集印。'
  if(total(view.wrap)>0&&!r.stamp&&view.tier===1)help='已扎 '+total(view.wrap)+' 束，还能换价。订单款再扎 '+(2-view.wrap[day.key])+' 束可获船印。'
  if(total(r.lost)>0)help='今夜损耗 '+total(r.lost)+' 枝。可试着减少进货或多扎花。'
  notice(done?'本轮已结束。可看账本或重开。':info||help)
  remember()
 }
 load()
 A.init()
 S.init($('sound'))
 render(damage?'上次记录不完整，已恢复初始店铺。':'')
 new cc.Application()
 cc.setup('pier',I.W,I.H)
 const director=cc.Director.getInstance(),scene=cc.Scene.create()
 director.setDisplayStats(false)
 const Layer=cc.Node.extend({draw:function(rc){
  const c=rc||cc.renderContext;c.save();this.ink(c);c.restore()
 }})
 function put(z,fn){const node=new Layer();node.setPosition(0,I.H);node.ink=fn;scene.addChild(node,z)}
 const shore=document.createElement('canvas'),wood=document.createElement('canvas')
 for(const b of [shore,wood]){b.width=I.W;b.height=I.H}
 let stamp=-1,time=0,frames=0,clock=0,lastFrame=null,sceneDay=day.id,phase=r.stamp,pose=null
 const gentle=matchMedia('(prefers-reduced-motion: reduce)').matches
 put(0,c=>{
  if(stamp!==day.id){
   I.harbor(shore.getContext('2d'),day)
   let ink=wood.getContext('2d');ink.clearRect(0,0,I.W,I.H);I.stall(ink,day);stamp=day.id
  }
  c.drawImage(shore,0,0)
 })
 put(1,c=>I.tide(c,day,time,s.end))
 put(2,c=>c.drawImage(wood,0,0))
 put(3,c=>I.cat(c,pose))
 put(4,c=>I.counter(c,r,time))
 put(5,c=>I.guest(c,day,r,pose))
 put(6,c=>{I.air(c,day,time,s.end,pose,r);frames++})
 function progress(now){
  const dt=lastFrame===null?0:Math.min(.093,Math.max(0,(now-lastFrame)/1000))
  lastFrame=now
  if(sceneDay!==day.id){sceneDay=day.id;phase=0}
  time+=gentle?0:dt
  const goal=r.stamp,prior=phase
  if(gentle)phase=goal
  else if(phase!==goal)phase+=Math.sign(goal-phase)*Math.min(Math.abs(goal-phase),dt/X.duration)
  if(prior<X.timing.contact&&phase>=X.timing.contact)S.effect('grip')
  pose=X.sample(day.id,time,phase,!!goal)
 }
 progress(performance.now())
 const Watch=cc.Node.extend({update:function(){progress(performance.now())}})
 const watch=new Watch();scene.addChild(watch,7);watch.scheduleUpdate()
 director.runWithScene(scene)
 document.addEventListener('visibilitychange',()=>{lastFrame=null})
 const draw=t=>{
  if(!document.hidden&&(!$('paper').open||frames<2)&&(frames<2||t-clock>=(t-lastInput<120||phase!==r.stamp?0:gentle?330:33))){
   director.drawScene();clock=t
  }
  requestAnimationFrame(draw)
 }
 requestAnimationFrame(draw)
 window.QuayStatus=()=>JSON.parse(JSON.stringify({version:cc.ENGINE_VERSION,ready:director.getRunningScene()===scene&&frames>0,nodes:scene.getChildrenCount(),frames,storage,damage,s,rows,p,r,stack:stack.length,gesture:pose,summary:N.summarize(rows)}))
})()
