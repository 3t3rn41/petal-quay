'use strict'
;(()=>{
 const B=PetalBook,T=PetalTrade,I=PetalPier
 const $=k=>document.getElementById(k)
 const total=v=>v.reduce((a,b)=>a+b,0),sign=x=>x>0?'+'+x:''+x
 const KEY='petal.quay.book.1'
 let s=T.initial(),p=T.blank(),history=[],rows=[],stack=[],r=T.tally(s,p),day=B.days[0],action=null,storage=true,damage=false,banner=-10000,lastInput=0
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
  $('head').textContent=title;$('inside').innerHTML=inside;action=fn||null
  $('accept').textContent=text||'我知道了';$('cancel').hidden=!fn;$('cancel').textContent=back
  if(!$('paper').open)$('paper').showModal()
  $('accept').focus({preventScroll:true})
 }
 function dismiss(){action=null;$('paper').close()}
 $('cancel').onclick=$('dismiss').onclick=dismiss
 $('accept').onclick=()=>{const fn=action;dismiss();if(fn)fn()}
 $('paper').addEventListener('cancel',e=>{e.preventDefault();dismiss()})
 function attempt(tag,i,step){
  if(s.end!=='open'||$('paper').open)return
  const result=T.amend(s,p,tag,i,step)
  if(!result.ok){
   if(tag==='tier'){
    const at=p.wrap.findIndex((a,k)=>a>day.want[k]+1-i)
    if(at>=0){notice(B.tiers[i]+'价的'+B.products[at].label+'最多 '+(day.want[at]+1-i)+' 束。请先减少这种花束。',true);return}
   }
   notice(result.why,true);return
  }
  if(JSON.stringify(result.plan)===JSON.stringify(p))return
  stack.push(T.copy(p));if(stack.length>128)stack.shift()
  p=result.plan
  banner=tag==='wrap'&&step===1?performance.now():-10000
  render()
 }
 function row(key,i,title){
  const id=key+i,el=document.createElement('div')
  el.className='unit'
  el.innerHTML='<canvas width="144" height="144" aria-hidden="true"></canvas><div><b>'+title+'</b><i id="flag'+id+'"></i><small id="hint'+id+'"></small></div><div class="step"><button id="'+id+'Down" aria-label="减少'+title+'">−</button><strong id="'+id+'N"></strong><button id="'+id+'Up" aria-label="增加'+title+'">+</button></div>'
  $(key==='buy'?'bins':'bunches').appendChild(el)
  const c=el.querySelector('canvas').getContext('2d')
  if(key==='buy')I.bloom(c,72,72,i,2.15,.43)
  else I.bouquet(c,72,63,i,1.19,-.34)
  $(id+'Down').onclick=()=>attempt(key,i,-1);$(id+'Up').onclick=()=>attempt(key,i,1)
 }
 ;['红山茶','黄秋菊'].forEach((n,i)=>row('buy',i,n))
 B.products.forEach((v,i)=>row('wrap',i,v.label))
 const tiers=[...$('prices').querySelectorAll('button')]
 tiers.forEach((b,i)=>b.onclick=()=>attempt('tier',i))
 $('rail').onclick=()=>attempt('rail')
 $('undo').onclick=()=>{banner=-10000;if(stack.length&&s.end==='open'){p=stack.pop();render('上一步已撤销。')}}
 $('clear').onclick=()=>{banner=-10000;if(s.end==='open'&&JSON.stringify(p)!==JSON.stringify(T.blank())){stack.push(T.copy(p));p=T.blank();render('采购、选价和扎花已回到今早。')}}
 function popup(j){
  const d=B.days[j],o=rows[j]
  const text='<p>'+d.ask+'</p><p>红山茶每枝 '+d.cost[0]+'，黄秋菊每枝 '+d.cost[1]+'。平价需求按绯霞、双岸、晴铃分别为 '+d.want.join('、')+' 束。</p>'
  ask('第 '+d.id+' 天 · '+d.name,text+(o?receipt(o):'<p>两束指定花包含在今日需求内。配齐可获 1 枚船印与 4 枚花币。</p>'))
 }
 $('outlook').onclick=()=>s.day<6?popup(s.day):log()
 B.days.forEach((d,j)=>{const b=document.createElement('button');b.id='date'+j;b.onclick=()=>popup(j);$('calendar').appendChild(b)})
 function receipt(o){
  return '<p>购入红 '+o.plan.buy[0]+' 枝、黄 '+o.plan.buy[1]+' 枝。'+B.tiers[o.plan.tier]+'售出三种花束各 '+o.plan.wrap.join('、')+' 束。</p><p>起始 '+o.opening+' − 采购 '+o.market+' − 花架 '+o.gear+' + 销售 '+o.gross+' + 订单奖 '+o.tip+' − 摊租 '+o.rent+' = <strong>'+o.next.cash+' 花币</strong>。</p><p>余花过夜 '+o.carry.join(' 红、')+' 黄，损耗 '+total(o.lost)+' 枝。'+(o.stamp?'已集船印 1 枚。':'今日船印未集到。')+'</p>'
 }
 function log(){
  let body='<table><thead><tr><th>营业日</th><th>售花</th><th>净收</th><th>结余</th><th>损耗</th><th>印</th></tr></thead><tbody>'
  body+=rows.map(o=>'<tr>'+[o.day,total(o.plan.wrap)+' 束',sign(o.profit),o.next.cash,total(o.lost),o.stamp].map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')
  body+='</tbody></table>'
  body+=rows.length?'<p>累计损耗 '+s.waste+' 枝。下方按日看货款、售价、花束及留存。</p>':'<p>今天收摊后会有第一笔记录。</p>'
  body+=rows.map(o=>'<details><summary>第 '+o.day+' 天 · '+B.days[o.day-1].name+'</summary>'+receipt(o)+'</details>').join('')
  ask('渡口流水账',body)
 }
 $('book').onclick=log
 $('guide').onclick=()=>ask('六天，开一间小花铺','<p>用 26 枚花币开店。第六晚同时攒够 <strong>143 枚花币与 4 枚船印</strong> 就能装饰满月花船。每天只有一次收摊，结余为负会提早停业。</p><p><b>采购</b>　花桶合装 12 枝。先付花款和花架费。红山茶、黄秋菊的进价每天变，可点营业日提前查行情。先用隔夜花，当天余下的新花保留到次日。第六晚余花全部结损。</p><p><b>定价</b>　平价为标价。惠邻每束便宜 2，三款需求各加一。精品每束贵 2，各少卖一。调整售价前先减掉超出需求的花束。</p><p><b>扎花</b>　绯霞需 2 红，双岸需红黄各一，晴铃需 2 黄。每束立即预留花材，扎几束卖几束。每天最多 4 束，付 14 枚搭双层架，当天起每天 5 束。</p><p><b>船印</b>　当天指定款扎满两束得 1 印及 4 花币，订单计入顾客需求。每晚扣 5 花币摊租。</p><p>先试买 6 红 2 黄，扎 2 绯霞与 2 双岸。预计今晚结余 55。点“收摊结账”后仍能返回计划，最后按确认才入账。</p>')
 function restart(){
  s=T.initial();history=[];rows=[];p=T.blank();stack=[];banner=-10000;render('渡船又到了。先看订单，再决定进货。');window.scrollTo(0,0)
 }
 $('reset').onclick=()=>ask('重新开店？','<p>现有进度与流水账会由全新六天替换，回到第一天早上。</p>','确定重开',restart,'保留进度')
 function finale(){
  const won=s.end==='won',x=Math.max(0,B.goal-s.cash),y=Math.max(0,B.seals-s.seals)
  let title=won?'满月花船启航':s.end==='closed'?'花铺提前打烊':'花期已过'
  let detail=won?'花束装满了最后一班渡船。下一轮可以挑战零损耗和六印全收。':s.end==='closed'?'今晚扣除租金后现金为负。先确保手里的花能卖出，再安排花架。':'离花船目标还差 '+x+' 枚花币、'+y+' 枚船印。回看第四日的进货与订单，试着利用前一晚的余花。'
  ask(title,'<p>收摊 '+rows.length+' 天，结存 <strong>'+s.cash+' 枚花币 · '+s.seals+' 枚船印</strong>，损耗 '+s.waste+' 枝。</p><p>'+detail+'</p>','再开六天',restart,'回到渡口')
 }
 function closeDay(){
  if($('paper').open)return
  if(s.end!=='open'){finale();return}
  const snap=T.tally(s,p),guard=history.length
  if(!snap.ok)return
  let warn=snap.next.end==='closed'?'本次收摊将提前停业。':total(p.wrap)===0?'今天没有扎花，仍需支付摊租。':!snap.stamp?'这位客人还差花束，今天将错过船印。':''
  ask('第 '+s.day+' 天 · 收摊单',receipt(snap)+'<p class="red">'+warn+'</p><p>确认后本日锁账，成交计划和收支会保存在流水账中。</p>','确认收摊',()=>{
   if(guard!==history.length||s.end!=='open')return
   history.push(snap.plan);s=snap.next;rows.push(snap);p=T.blank();stack=[];banner=-10000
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
  $('day').textContent='第 '+s.day+' 天  /  六天　'+day.light
  $('dayName').textContent=done?(s.end==='won'?'花船启航':'今日打烊'):day.name
  $('balance').textContent=s.cash+' / '+B.goal;$('seal').textContent=s.seals+' / '+B.seals
  $('commission').textContent=r.stamp?'客人已配齐 · 船印 +1，花币 +4':day.ask
  $('outlook').textContent=s.day===6?'流水账':'明日行情'
  B.days.forEach((v,j)=>{
   const el=$('date'+j),o=rows[j]
   el.innerHTML='<small>'+(!o?'第 '+v.id+' 天':o.stamp?'✓ 已集印':'未集印')+'</small>'+v.event
   el.className=o?(o.stamp?'past':'missed'):s.day===j+1?'active':''
   el.setAttribute('aria-label','第 '+v.id+' 天详情')
  })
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
  $('cap').textContent='合计 '+total(r.available)+' / 12 枝'
  $('quota').textContent='已扎 '+total(view.wrap)+' / '+r.limit+' 束'
  $('rail').disabled=done||s.rail
  $('rail').setAttribute('aria-pressed',String(r.limit===5))
  $('rail').firstElementChild.textContent=r.limit===5?'双层花架 · 每天 5 束':'增设花架 · 每天多扎 1 束'
  $('rail').lastElementChild.textContent=s.rail?'已启用':p.rail?'撤下 +14':'搭建 14 币'
  tiers.forEach((b,i)=>{b.disabled=done;b.setAttribute('aria-pressed',String(i===view.tier))})
  $('margin').textContent='净收 '+sign(r.profit)+'　结余 '+r.next.cash
  $('margin').classList.toggle('loss',r.profit<0)
  $('math').innerHTML=[['售花',r.gross],['订单',r.tip],['采购',-r.market],['花架',-r.gear],['摊租',-r.rent]].map(([k,n])=>'<span>'+k+' <b>'+sign(n)+'</b></span>').join('')
  $('storage').textContent='留到明早　'+r.carry[0]+' 枝红 · '+r.carry[1]+' 枝黄　　今夜损耗 '+total(r.lost)+' 枝'
  document.querySelector('.sub b').textContent=done?'最终结账':'今日试算'
  $('undo').disabled=!stack.length||done;$('clear').disabled=done
  $('closeDay').textContent=done?'查看结局':'收摊结账'
  let help=['先点 + 买花，按客人要的花束搭配。','扎花后可收摊。隔夜花优先消耗。','已集到今天的船印，收摊后入账。'][r.stamp?2:total(r.available)>0?1:0]
  if(s.day===1&&total(r.available)===0)help='先买 2 红 2 黄，扎两束双岸可得船印。'
  if(view.tier===2&&r.demand[day.key]<2)help='精品价下订单款需求不足两束。可降价集印。'
  if(total(r.lost)>0)help='今夜损耗 '+total(r.lost)+' 枝。可试着减少进货或多扎花。'
  notice(done?'本轮已结束。可看账本或重开。':info||help)
  remember()
 }
 load()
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
 I.stall(wood.getContext('2d'))
 let stamp=-1,time=0,frames=0,clock=0
 const gentle=matchMedia('(prefers-reduced-motion: reduce)').matches
 put(0,c=>{
  if(stamp!==day.id){I.harbor(shore.getContext('2d'),day);stamp=day.id}
  c.drawImage(shore,0,0)
 })
 put(1,c=>I.tide(c,day,time,s.end))
 put(2,c=>c.drawImage(wood,0,0))
 put(3,c=>I.cat(c,time))
 put(4,c=>I.counter(c,r,time))
 put(5,c=>I.guest(c,day,r,time))
 put(6,c=>{I.air(c,day,time,s.end,gentle?0:1-(performance.now()-banner)/680);frames++})
 const Watch=cc.Node.extend({update:function(){time=gentle?0:performance.now()*.001}})
 const watch=new Watch();scene.addChild(watch,7);watch.scheduleUpdate()
 director.runWithScene(scene)
 const draw=t=>{
  if(!document.hidden&&t-clock>=(t-lastInput<120?0:gentle?330:40)){
   director.drawScene();clock=t
  }
  requestAnimationFrame(draw)
 }
 requestAnimationFrame(draw)
 window.QuayStatus=()=>JSON.parse(JSON.stringify({version:cc.ENGINE_VERSION,ready:director.getRunningScene()===scene&&frames>0,nodes:scene.getChildrenCount(),frames,storage,damage,s,rows,p,r,stack:stack.length}))

})()
