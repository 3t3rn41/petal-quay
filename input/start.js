'use strict'
;(()=>{
 const B=PetalBook,I=PetalPier,F=PetalTransfer
 const $=s=>document.getElementById(s),pick=$('days'),screen=$('scene'),pos=$('phase'),toggle=$('handoff'),play=$('play')
 B.days.forEach(d=>pick.add(new Option(d.id+' · '+d.name,d.id)))
 const shore=document.createElement('canvas'),dock=document.createElement('canvas')
 for(const b of [shore,dock]){b.width=I.W;b.height=I.H}
 const poses=[...document.querySelectorAll('[data-u]')],rates=[...document.querySelectorAll('[data-speed]')]
 let previous=0,active=false,at=0,factor=1,raf=0,elapsed=0
 const degrees=a=>(a*180/Math.PI).toFixed(1)+'°'
 function trace(c,d,p,customer){
  c.save();c.lineCap='round';c.lineJoin='round'
  const line=(color,width,points)=>{
    c.strokeStyle=color;c.lineWidth=width
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()
  }
  if(customer){
    const route=Array.from({length:97},(_,i)=>F.sample(d.id,1.76+i*F.duration/96,i/96,true))
    c.setLineDash([4,5])
    for(const [joint,ink] of [['sleeve','#ffe197'],['left','#6ff8e1'],['right','#9cceff']]){
      const path=route.map(a=>a[joint].end)
      line('#212124aa',3.4,path);line(ink,1.51,path)
    }
    c.setLineDash([])
  }
  for(const [joint,ink] of [['rear','#fff6d6'],['sleeve','#ffce60'],['left','#4afed7'],['right','#98cdff']]){
    const q=p[joint],chain=[q.start,q.bend,q.wrist,q.end]
    line('#12161ee3',5.37,chain);line(ink,2.52,chain)
    for(let i=0;i<4;i++){
      const [x,y]=chain[i],radius=[4.83,6,4,3.71][i]
      PetalPaint.oval(c,'#10262a',x,y,radius+1.83,radius+1.83)
      PetalPaint.oval(c,ink,x,y,radius,radius)
      PetalPaint.oval(c,'#113335',x,y,radius*.4,radius*.4)
    }
  }
  c.restore()
  $('bendA').textContent='店长肘角 '+degrees(p.sleeve.bend3)
  $('bendB').textContent='接花侧肘角 '+degrees(p.left.bend3)
  $('bendC').textContent='托底侧肘角 '+degrees(p.right.bend3)
  $('load').textContent='支撑  '+(!customer?'等候':p.supportGrip?(d.id===2?'双翼':'来客双手'):p.catGrip&&p.visitorGrip?'双方同握':p.visitorGrip?'来客':p.catGrip?'店长':'台面')
  $('pos').textContent='进度 '+(p.phase*100).toFixed(1)+'%'
 }
 function display(target,large=false){
  const day=B.days[pick.selectedIndex],customer=toggle.checked,u=customer?Number(pos.value)/1000:0,t=1.76+u*F.duration
  const wrap=[0,0,0];wrap[day.key]=customer?2:1
  const need=[0,1].map(i=>wrap[day.key]*B.products[day.key].use[i])
  const r={plan:{wrap},need,limit:$('double').checked?5:4,stamp:Number(customer),available:[6,6]}
  const pose=F.sample(day.id,t,u,customer),ending=customer&&day.id===6?'won':'open'
  const c=target.getContext('2d')
  c.save();c.scale(target.width/I.W,target.height/I.H)
  if(!large&&previous!==day.id){
   I.harbor(shore.getContext('2d'),day)
   const ctx=dock.getContext('2d');ctx.clearRect(0,0,I.W,I.H);I.stall(ctx,day)
   previous=day.id
  }
  if(large)I.harbor(c,day);else c.drawImage(shore,0,0)
  I.tide(c,day,t,ending)
  if(large)I.stall(c,day);else c.drawImage(dock,0,0)
  I.cat(c,pose);I.counter(c,r,t);I.guest(c,day,r,pose);I.air(c,day,t,ending,pose,r)
  if(!large&&$('joints').checked)trace(c,day,pose,customer)
  c.restore()
  if(large)return
  $('meter').hidden=!$('joints').checked
  $('elapsed').textContent=(F.duration*u).toFixed(2)+' 秒'
  for(let b of poses){
    b.disabled=!customer
    b.setAttribute('aria-pressed',String(customer&&+pos.value===+b.dataset.u))
  }
  pos.disabled=play.disabled=!customer
  $('caption').textContent=!customer?'等候':F.stage(u)
  play.textContent=active?'暂停':u===1?'重播':'播放'
  $('line').textContent=day.ask+' 进价每枝红 '+day.cost[0]+' 枚，黄 '+day.cost[1]+' 枚。'
  $('base').textContent=B.products.map((v,i)=>v.label+' 售 '+v.fee+' 币 · 平价需求 '+day.want[i]+' 束').join('　')
 }
 function stop(){cancelAnimationFrame(raf);active=false;display(screen)}
 $('joints').onchange=stop
 for(const b of poses)b.onclick=()=>{pos.value=b.dataset.u;stop()}
 for(const b of rates)b.onclick=()=>{
   factor=Number(b.dataset.speed)
   for(let v of rates)v.setAttribute('aria-pressed',String(b===v))
 }
 pos.oninput=stop;toggle.onchange=stop;$('double').onchange=stop;pick.onchange=stop
 function tick(t){
  if(!active)return
  elapsed=Math.min(1000,elapsed+factor*Math.max(0,Math.min(120,t-at))/F.duration)
  const value=elapsed
  if(value>=999.5)active=false
  at=t;pos.value=String(Math.round(value));display(screen)
  if(active)raf=requestAnimationFrame(tick)
 }
 play.onclick=()=>{
  if(active){stop();return}
  if(+pos.value===1000)pos.value='0'
  active=true;elapsed=+pos.value;at=performance.now();raf=requestAnimationFrame(tick)
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 $('export').onclick=()=>{
  stop()
  const canvas=document.createElement('canvas')
  canvas.width=I.W*2;canvas.height=I.H*2;display(canvas,true)
  const name='quay-day-'+(pick.selectedIndex+1)+'-'+(toggle.checked?pos.value:'waiting')+'.png'
  canvas.toBlob(blob=>{
   if(!blob)return
   const u=URL.createObjectURL(blob),a=document.createElement('a')
   a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),3600)
  },'image/png')
 }
 display(screen)
})()
