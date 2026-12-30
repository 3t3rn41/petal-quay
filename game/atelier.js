/* Shop furniture, souvenir folio and the close-up replay. All art and the
   postcards are produced locally from the same stage as the game. */
'use strict'
;(()=>{
 const B=PetalBook,I=PetalPier,X=PetalTransfer,V=PetalVisitors,H=PetalFlowers
 const {cos,sin,PI,TAU,clip,grad,halo,poly,oval,arc,line,brush,rect,path,glow,text,local,rng,stipple}=PetalPaint
 const $=s=>document.getElementById(s)
 const icons={
   album:'<path d="M3 4h17v17H3zM7 4v17M13 4V2m4 2V2"/><path d="M13.6 16c-5-3-4.2-6-.98-4.6-1-4 3.6-4 2.46 0 3.6-1.3 4.5 1.63-1.48 4.6Z"/>',
   book:'<path d="M3 3q6-1 9 2v16q-3-3-9-2zM21 3q-6-1-9 2v16q3-3 9-2zM6 8l3 1m-3 3 3 1m6-4 3-1m-3 5 3-1"/>',
   guide:'<circle cx="12" cy="12" r="9.7"/><path d="M9 8.7c0-4.4 7.4-3.6 6.3.61-.47 1.83-3.4 1.92-3.4 4.6m0 3.3v.31"/>',
   reset:'<path d="M3 5v6h6M3.6 10.2a8.51 8.51 0 1 1 .84 6.21"/>',
   enlarge:'<path d="M3 10V3h7m4 0h7v7M3 14v7h7m4 0h7v-7M8 16l8-8"/>',
   undo:'<path d="m9 5-6 6 6 6M4 11h11c5 0 7 3 6 8"/>',
   sound:'<path d="M3 9h4l5-4v14l-5-4H3Z"/><path class="muted" d="m16 9 5.5 6m0-6L16 15"/><path class="audible" d="M16 8q4 4 0 8m2.9-11q6.5 7 0 14"/>'
 }
 const vector=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+icons[k]+'</svg>'
 function icon(key,fn){
   const canvas=$(key),c=canvas.getContext('2d')
   c.clearRect(0,0,canvas.width,canvas.height)
   c.save();c.lineCap=c.lineJoin='round'
   const k=canvas.width/100
   c.translate(canvas.width/2,canvas.height/2);c.scale(k,k);fn(c);c.restore()
 }
 function medallion(c,gold){
   oval(c,'#4022199a',0,4,44,44)
   oval(c,grad(c,-33,-41,19,46,'#ffefa6','#b86e27','#df9e46','#6a3113'),0,0,44,44)
   arc(c,'#ffefb2',1.7,0,0,42.16,0,TAU)
   oval(c,halo(c,-18,-22,71,...(gold?['#fff192','#ffc85a','#c4711c']:['#419586','#165c57','#102a31'])),0,0,37.8,37.8)
   arc(c,gold?'#984711':'#f4bf6f',1.29,0,0,36,0,TAU)
   for(let j=0;j<44;j++){
     const a=j*TAU/44
     oval(c,j%2?'#884622':'#ffefb0',39*cos(a),39*sin(a),.84,1.47,a)
   }
 }
 function junk(c,x,y,k,color){
   local(c,x,y,k,0,()=>{
     path(c,color,'M-29 2Q-5 10 28 1L21 12Q-3 18 -22 12Z')
     path(c,'#ffe4a6','M-4 -27Q-16 -20 -21 0Q-11 -4 -4 0Z')
     path(c,'#f2a341','M2 -24Q18 -16 19 0Q6 -3 2 0Z')
     line(c,color,2.3,-1,-29,-1,8)
     poly(c,'#ed6441',0,-29,17,-25,0,-21)
     brush(c,'#ffe8ab',2.26,-25,19,-12,13,3,24,23,17)
   })
 }
 function season(c,j){
   const night=j===5,rain=j===1||j===3
   const hues=[['#59ada9','#ffe192'],['#718f9c','#c5d3b7'],['#3ca697','#ffea98'],['#374763','#89b4ab'],['#97597a','#ffbd6a'],['#0c243e','#2b7385']][j]
   oval(c,grad(c,0,-43,0,44,...hues),0,0,43,43)
   arc(c,'#a86529',2.72,0,0,44,0,TAU);arc(c,'#ffe5a1',1.42,0,0,41,0,TAU)
   const sx=j===4?-12:2,sy=rain?-12:j===4?5:-7
   if(!night&&!rain){
    glow(c,sx,sy,28,'#ffeb97cb');oval(c,'#fff0ad',sx,sy,14,14)
    for(let i=0;i<10;i++){
     let a=TAU*i/10+.17
     line(c,'#fff8c5d4',1.69,sx+18*cos(a),sy+18*sin(a),sx+22*cos(a),sy+22*sin(a))
    }
   }
   if(night){
    oval(c,'#ffefbc',-2,-8,16,16)
    for(let i=0;i<8;i++){
     let u=28*cos(i*.78),v=26*sin(i*.78)-5
     line(c,'#fff0ae',1.16,u-2,v,u+2,v);line(c,'#fff0ae',1.15,u,v-3,u,v+3)
    }
   }
   if(rain){
     path(c,'#efe7cf','M-28 -5Q-27 -16 -18 -16Q-9 -34 5 -21Q20 -23 20 -12Q31 -11 29 -2Q0 1 -28 -5Z')
     path(c,'#faf5e592','M-26 -5Q-11 -18 1 -10Q15 -20 21 -6Z')
     for(let i=0;i<4;i++)line(c,'#fff5d7',2.49,-12+i*10,5,-18+i*10,13)
   }
   if(j===2){
     brush(c,'#7d3824',1.83,-31,-20,4,-9,31,-23)
     for(let i=0;i<4;i++)poly(c,i%2?'#ffd564':'#d85037',-28+i*14,-18,-18+i*14,-16,-24+i*14,-6)
   }
   path(c,night?'#142b3a':'#1e665e','M-37 15Q-22 0 -6 13Q11 19 35 8Q25 31 0 36Q-21 36 -37 15Z')
   for(let j=0;j<3;j++){
     let v=17+5.3*j
     brush(c,'#f9db8c',1.48,-23+j*4,v,-7,v-5.25,5,v+4,25-j*3,v-2)
   }
 }
 function init(){
   for(const k of Object.keys(icons))$(k).insertAdjacentHTML('afterbegin',vector(k))
   icon('crest',c=>{
     c.scale(.88,.88);medallion(c,false)
     junk(c,-5,4,1.03,'#fed67f')
     H.leaf(c,31,-19,33,-2.12,true);H.leaf(c,27,-22,34,.6)
     H.bloom(c,26,-23,0,.69,-.56,0);H.bloom(c,40,-15,1,.41,.69,3)
   })
   icon('coin',c=>{
     medallion(c,true)
     for(let j=0;j<5;j++){
       let a=TAU*j/5-1.57
       oval(c,'#9e491b',17*cos(a),17*sin(a),11.65,8.81,a)
       oval(c,grad(c,0,-28,0,20,'#fff1ad','#f2a437'),17*cos(a)-.25,17*sin(a)-1,9.5,6.48,a)
     }
     oval(c,'#854728',0,1,6.16,6.17);oval(c,'#fff0aa',-.6,-.8,4,4)
   })
   icon('token',c=>{medallion(c,false);junk(c,0,4,1.02,'#ffcf66')})
   for(let i=0;i<B.days.length;i++){
     const b=$('date'+i)
     b.innerHTML='<canvas id="season'+i+'" width="112" height="112" aria-hidden="true"></canvas><div><small></small><span>'+(i===0?'<span class="longName">渔家</span>晨集':B.days[i].event)+'</span></div>'
     icon('season'+i,c=>season(c,i))
   }
 }
 let seen=null
 function update(d,s,r,rows,offer){
   const done=s.end!=='open',closed=rows.length
   document.body.dataset.day=d.id
   $('paper').dataset.day=d.id
   $('funds').value=clip(s.cash,0,B.goal);$('stamps').value=clip(s.seals,0,B.seals)
   if(seen!==d.id){
     seen=d.id;icon('weather',c=>season(c,d.id-1))
     icon('avatar',c=>{
       oval(c,grad(c,-34,-17,38,31,'#7a3e29','#e89f49','#b15e32'),0,4,43,43)
       oval(c,grad(c,0,-32,0,50,'#fff1c2','#efb655'),0,4,40.67,40.67)
       const kind=V.kind(d.id)
       const k=[0,.521,.48,.49,.49,.397][kind]
       V.head(c,kind,0,kind===5?16:6,k,1.14,-.067,.8,[53,-17],0,d.id)
       H.bloom(c,31,27,d.key===2?1:0,.55,-.41,0)
     })
   }
   $('album').title=closed?'花笺册 · '+s.seals+' 枚船印':'收摊后，在花笺册里回看当天的订单'
   for(let j=0;j<6;j++){
     const b=$('date'+j),o=rows[j],current=!done&&j===d.id-1
     b.className=o?(o.stamp?'past':'missed'):current?'active':''
     if(current)b.setAttribute('aria-current','step')
     else b.removeAttribute('aria-current')
     const small=o?(o.stamp?'已集印':'空印'):'第 '+(j+1)+' 天'
     b.querySelector('small').textContent=small
     b.setAttribute('aria-label','第 '+(j+1)+' 天详情，'+B.days[j].event+(o?'，'+small:''))
   }
   const quantity=Math.min(2,r.plan.wrap[d.key])
   const available=r.opening-r.market-r.gear
   $('askline').textContent=d.ask.split(' · ')[0]+'  ·  '+B.products[d.key].label+'  '+quantity+' / 2'
   $('prepare').textContent=done?'花笺册':r.stamp?'重看接花':'按单备花'
   $('prepare').dataset.ok=String(done||!!r.stamp||offer.ok)
   $('prepare').setAttribute('aria-disabled',String(!done&&!r.stamp&&!offer.ok))
   $('quote').textContent=done?(r.stamp?'收花留印，可回看交接':'本次账目已记入花笺册'):r.stamp?'收摊可得 1 印与 4 币':offer.ok?
     (offer.cost?'补 '+offer.extra[0]+' 红 '+offer.extra[1]+' 黄 · '+offer.cost+' 币':'花材齐备，可直接扎花'):offer.why
   $('prepare').title=done?'查看花笺册':r.stamp?'回看交接过程':offer.ok?'按当前定价补齐本单所缺花材并扎好 '+offer.quantity+' 束，可一步撤销。':offer.why
   $('cap').textContent=done?'共用 '+(r.need[0]+r.need[1])+' 枝':'余 '+available+' 币 · '+(r.available[0]+r.available[1])+' / 12 枝'
   $('saved').classList.toggle('on',true)
 }
 const stories=[
   ['船头的第一束','一束给掌舵的人，一束留给解缆绳的人。','等船靠岸，他们会先闻到山茶香。'],
   ['伞下的灯','雨打在客栈的窗上，像一串拨快的算盘珠。','窗沿多了两簇秋菊，隔着雨也认得回家的门。'],
   ['新船试水','上船的第一拨人，把红山茶别在船头。','过石桥时，桥上的人也跟着挥了挥手。'],
   ['风停之前','今天的船拴在岸边，花先送到了门廊。','等明早开门，风里还有一点昨夜的甜。'],
   ['幕落时分','小戏散场，两束秋菊留在台口。','一束送给唱戏的人，一束送给帘后的琴师。'],
   ['月下再会','还是那位戴船帽的客人，帽上多了一弯月。','他把花放到船头，向守了六天的小店招手。']
 ]
 function boards(day,scale=1.6){
   return [I.harbor,I.stall].map(draw=>{
     const q=document.createElement('canvas')
     q.width=I.W*scale;q.height=I.H*scale
     const c=q.getContext('2d')
     c.scale(scale,scale);draw(c,day)
     return q
   })
 }
 function stage(c,day,r,t,u,end,bg){
   const z=X.sample(day.id,t,u,!!r.stamp)
   c.drawImage(bg[0],0,0,I.W,I.H)
   I.tide(c,day,t,end)
   c.drawImage(bg[1],0,0,I.W,I.H)
   I.cat(c,z);I.counter(c,r,t);I.guest(c,day,r,z);I.air(c,day,t,end,z,r)
 }
 function savePNG(canvas,name){
    const a=document.createElement('a')
    canvas.toBlob(blob=>{
      if(!blob)return
      const u=URL.createObjectURL(blob)
      a.href=u;a.download=name+'.png';a.click()
      setTimeout(()=>URL.revokeObjectURL(u),4800)
    },'image/png')
 }
 function postcard(canvas,d,row,bg){
   const c=canvas.getContext('2d'),random=rng(5163+d.id)
   const [title,line1,line2]=stories[d.id-1],done=row&&row.stamp===1
   const guest=d.ask.split(' · ')[0]
   c.save();c.scale(canvas.width/1000,canvas.height/607)
   c.lineJoin=c.lineCap='round'
   rect(c,grad(c,0,0,990,580,'#f4d59e','#fff4d7','#f9e6bd','#eac387'),0,0,1000,607)
   stipple(c,random,0,0,1000,607,24037,'#7f471723',1.13)
   for(const [inset,col,w] of [[0,'#163e36',20],[10,'#ac7437',3.3],[17,'#9d692f',1.02],[22,'#b88846',.83]]){
     c.strokeStyle=col;c.lineWidth=w;c.strokeRect(inset,inset,1000-2*inset,607-2*inset)
   }
   for(const [x,y] of [[22,22],[978,22],[978,585],[22,585]]){
     oval(c,'#734223',x,y,7,7);oval(c,'#e4a743',x-.8,y-1.12,5.28,5.28);oval(c,'#ffe9bc',x-2,y-2.42,2.59,2.53)
   }
   const draw=(v,x,y,sz,col,font,align='left')=>{
      c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;c.font=sz+'px '+font;c.fillText(v,x,y)
   }
   const brushFont='"STXingkai","KaiTi","STKaiti",serif'
   const song='"SimSun","STSong",serif'
   const sans='"Microsoft YaHei",sans-serif'
   draw('渡  口  花  笺    /    '+String(d.id).padStart(2,'0')+'      '+d.event,56,57,16,'#91592c',song)
   draw(done?title:guest+'的花约',53,106,46,'#123e37',brushFont)
   line(c,'#b7834169',1.7,54,140,380,140)
   line(c,'#80522589',1,54,146,353,146)
   const x=419,y=42,w=537,h=450
   c.save()
   c.beginPath();c.rect(x,y,w,h);c.clip()
   if(done){
     const z=h/395
     c.translate(x,y);c.scale(z,z);c.translate(-625,-132)
     stage(c,d,row,3.68,1,row.next.end,bg)
   }else{
     c.translate(x,y);c.scale(.84,.84);c.translate(-460,0)
     c.globalAlpha=.82
     c.drawImage(bg[0],0,0,1100,570)
     I.tide(c,d,1.77,'open')
     rect(c,'#422e2517',420,0,760,570)
     H.bouquet(c,815,341,d.key,2.56,.19)
   }
   c.restore()
   for(let t of [1,5]){c.strokeStyle=t===1?'#4a332c':'#bc8e4a';c.lineWidth=1.64;c.strokeRect(x-t,y-t,w+t*2,h+t*2)}
   for(let a of [-1,1])for(let b of [-1,1]){
     let u=x+(a===1?w:0),v=y+(b===1?h:0)
     poly(c,'#8e5329',u+6*a,v+6*b,u+6*a,v-28*b,u-28*a,v+6*b)
     line(c,'#f0c980',1,u+1*a,v-20*b,u-20*a,v+1*b)
   }
   const words=done?[line1,line2]:row?['这一日已经收摊，花笺留作纪念。','翻开流水账，可以看看当时的选择。']:['花船捎来了客人的口信。','收摊前备齐两束，换一枚船印。']
   let top=183
   for(const phrase of words){
     const split=phrase.search(/[，。]/)
     const parts=phrase.length<=15?[phrase]:split>2&&split<15&&phrase.length-split<=16?[phrase.slice(0,split+1),phrase.slice(split+1)]:[phrase.slice(0,11),phrase.slice(11)]
     for(const part of parts){draw(part,56,top,21,'#432e25',song);top+=34}
     top+=15
   }
   draw(guest+'  ·  '+B.products[d.key].label+'两束',56,365,25,'#863624',song)
   draw('第 '+d.id+' 日    '+d.name,56,405,17,'#795436',sans)
   if(row){
     draw('结余 '+row.next.cash+' 枚   ·   当日损耗 '+(row.lost[0]+row.lost[1])+' 枝',56,445,18,'#204a40',sans)
   }else draw('红山茶 '+d.cost[0]+' 币    黄秋菊 '+d.cost[1]+' 币',56,445,18,'#204a40',sans)
   line(c,'#a66d4159',.92,54,480,370,480)
   draw('花满渡口',55,537,32,'#133b35',brushFont)
   draw('P E T A L    Q U A Y',205,540,13,'#9e6031',sans)
   draw(done?'渡口留印':row?'渡口留白':'等候来客',730,545,22,'#75411d',song,'center')
   for(let i=0;i<6;i++)H.leaf(c,488,544,58+random()*37,(i-2.8)*1.2,i%2===0)
   H.bloom(c,472,542,d.key===2?1:0,1.63,.36,1)
   H.bloom(c,519,552,d.key===0?0:1,1.19,-.27,0)
   if(done){
     local(c,887,526,1,-.194,()=>{
       oval(c,'#fff0c9',0,0,52,52)
       arc(c,'#a93123',3.2,0,0,48.2,0,TAU);arc(c,'#b63726',1.6,0,0,43.7,0,TAU)
       junk(c,0,-6,.79,'#b63221')
       draw('第 '+d.id+' 日',0,23,16,'#ad3224',song,'center')
     })
   }else{
     oval(c,'#fff0cb',887,526,40,40);arc(c,'#ac753b93',1.52,887,526,38,0,TAU)
     draw('空印',887,527,19,'#785532',song,'center')
   }
   c.restore()
 }
 function folio(ask,rows,state,selected=0){
   const count=rows.filter(v=>v.stamp).length
   let current=selected||Math.max(1,rows.length)
   ask('渡口花笺册  ·  '+count+' / 6',
    '<div class="card-list"><div id="leaves" role="group" aria-label="按日期读花笺"></div>'+
    '<canvas id="souvenir" width="2000" height="1214" role="img"></canvas>'+
    '<div class="cardtools"><div id="cardState" role="status"></div><button id="postplay">回看接花</button><button id="postsave">存花笺 PNG</button></div></div>','回到花铺')
   const nav=$('leaves'),card=$('souvenir')
   B.days.forEach((d,j)=>{
      const b=document.createElement('button'),o=rows[j]
      b.id='leaf'+j;b.setAttribute('type','button')
      b.innerHTML='<span>第 '+d.id+' 日</span><small>'+(o?o.stamp?'已集印':'空印':'待收摊')+'</small>'
      b.className=o?.stamp?'signed':''
      b.setAttribute('aria-label','第 '+d.id+' 日，'+d.name+'，'+(o?o.stamp?'已集印':'空印':'待收摊'))
      nav.appendChild(b);b.onclick=()=>{PetalFoley.effect('page');page(d.id)}
   })
   function page(n){
     current=n
     const d=B.days[n-1],o=rows[n-1],ok=o?.stamp===1
     ;[...nav.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current-1)))
     const info=ok?stories[n-1].slice(1).join(''):d.ask
     card.setAttribute('aria-label','第 '+n+' 日 '+d.name+'。'+info)
     $('cardState').textContent=ok?'已留印  ·  '+d.name:o?'这天收摊时留了空印。':'收摊时交齐两束，就能收集这张花笺。'
     $('postplay').hidden=!ok;$('postsave').disabled=!ok
     $('postsave').onclick=()=>{if(ok)savePNG(card,'petal-quay-card-'+n)}
     $('postplay').onclick=()=>{if(ok)theater(ask,d,o,o.next.end,false,()=>folio(ask,rows,state,n))}
     postcard(card,d,o,boards(d,2))
   }
   page(current)
 }
 function theater(ask,d,r,end,wide=false,back=null,source=null){
   const gentle=matchMedia('(prefers-reduced-motion: reduce)').matches
   const title=d.ask.split(' · ')[0]+'的两束'+B.products[d.key].label
   const enabled=!!r.stamp
   const buttons='<div class="cuts" id="jumps" role="group" aria-label="交接关键动作">'+
     [[.113,'取花'],[.317,'抬起'],[.495,'同握'],[.676,'松手'],[.793,d.id===2?'展翼':'翻掌'],[.955,'托稳']].map(([n,j])=>'<button data-at="'+n+'">'+j+'</button>').join('')+'</div>'
   const speed='<div class="cuts speed" id="rates" role="group" aria-label="回放速度">'+[.25,.5,1].map(n=>'<button data-rate="'+n+'">'+n+'×</button>').join('')+'</div>'
   const viewer='<canvas id="gift" width="1620" height="896" aria-label="渡口实景与交接回看"></canvas>'
   const bar='<div class="playline"><button id="pauseGift">暂停</button><input type="range" id="giftPos" min="0" max="1000" value="0" aria-label="交接进度"><output id="giftStage"></output></div>'
   const mode='<div class="modes"><div class="cuts" id="lenses" role="group" aria-label="镜头范围">'+['全景','人物','手部','接花'].map((v,i)=>'<button data-lens="'+i+'">'+v+'</button>').join('')+'</div>'+(enabled?speed:'')+'</div>'
   ask(wide?'第 '+d.id+' 天 · '+d.name:title,viewer+(enabled?bar+buttons:'')+mode+
     '<div class="caption"><span id="takeNote"></span><button id="saveView">保存原帧</button></div>',
     back?'返回花笺':'返回花铺',back)
   const pos=$('giftPos'),control=$('pauseGift'),focus=$('gift'),c=focus.getContext('2d')
   const bg=source||boards(d,2)
   let q=enabled&&gentle?1:0,active=enabled&&!gentle,last=0,stamp=performance.now(),speedup=1,lens=wide?0:1
   const scene=[[0,0,1100,570],[278,94,810,448],[362,249,423,203],[655,209,388,292]]
   function paint(){
     const at=1.76+q*X.duration,frame=scene[lens],w=frame[2],h=frame[3]
     // This camera keeps both elbows and the packet in view during the catch.
     const track=PetalPaint.ease(q,.128,.456)*(1-PetalPaint.ease(q,.624,.957))
     const x=lens===2?frame[0]+220*PetalPaint.ease(q,.14,.932):lens===3?frame[0]-59*track:frame[0]
     const y=lens===2?frame[1]+33*PetalPaint.ease(q,.5,.945):frame[1]
     // Native redraw at the selected lens, never a magnification of the game buffer.
     const scale=lens>=2?4:2
     if(focus.width!==w*scale){focus.width=w*scale;focus.height=h*scale}
     c.save();c.scale(scale,scale);c.translate(-x,-y)
     stage(c,d,r,at,q,end,bg);c.restore()
     if(enabled){
        $('giftStage').textContent=X.stage(q)
        pos.value=Math.round(q*1000)
        control.textContent=active?'暂停':q===1?'重播':'播放'
        $('takeNote').textContent=q<X.timing.pick?'店长先用一只手扶住柜台，再握住纸套。':q<X.timing.contact?(d.id===2?'雨燕向前探身，展开翼尖。':'来客向前侧身，张开手掌。'):q<=X.timing.free?'两边同时握住纸套，印结留在正中。':q<.738?'店长松手，来客屈肘收花。':q<X.timing.under?(d.id===2?'另一侧翼尖从下方兜住花茎。':'另一只手翻掌托住纸套下缘。'):d.id===2?'雨燕合拢双翼，捧稳两束花。':'一手握住扎带，一手托住纸底。'
        for(let b of $('jumps').children)b.setAttribute('aria-pressed',String(Math.abs(q-Number(b.dataset.at))<.002))
        for(let b of $('rates').children)b.setAttribute('aria-pressed',String(speedup===+b.dataset.rate))
     }else $('takeNote').textContent=d.ask
     focus.setAttribute('aria-label',['渡口全景','店长和来客','交接手部','来客双臂和花束'][lens])
     for(let b of $('lenses').children)b.setAttribute('aria-pressed',String(lens===+b.dataset.lens))
   }
   function advance(t){
     if(!$('paper').open||!focus.isConnected||!active)return
     if(t-last>=30){
       q=Math.min(1,q+Math.max(0,Math.min(105,t-stamp))*speedup/(X.duration*1000));last=t;stamp=t
       if(q===1)active=false
       paint()
     }
     if(active)loop=requestAnimationFrame(advance)
   }
   let loop=0
   function seek(u){
     cancelAnimationFrame(loop);active=false;q=clip(u);paint()
   }
   if(enabled){
     pos.oninput=()=>seek(+pos.value/1000)
     control.onclick=()=>{
       if(q===1)q=0
       active=!active;stamp=performance.now()
       cancelAnimationFrame(loop);paint()
       if(active)loop=requestAnimationFrame(advance)
     }
     for(const b of $('jumps').children)b.onclick=()=>seek(+b.dataset.at)
     for(const b of $('rates').children)b.onclick=()=>{speedup=+b.dataset.rate;stamp=performance.now();paint()}
   }
   for(const b of $('lenses').children)b.onclick=()=>{lens=+b.dataset.lens;paint()}
   $('saveView').onclick=()=>{
      seek(q)
      savePNG(focus,'petal-day-'+d.id+'-'+['view','visitor','detail','receive'][lens]+'-'+Math.round(q*1000))
   }
   paint();stamp=performance.now()
   if(active)loop=requestAnimationFrame(advance)
 }
 // A visitor portrait, the weather and today's order. Move the paper
 // timetable without changing the live price or advancing the director.
 function vista(d){
   const c=$('views').getContext('2d')
   c.save();c.scale(2.5,2.5)
   c.save();c.translate(-592,-72)
   I.harbor(c,d);I.tide(c,d,2.34,'open')
   c.restore()
   rect(c,grad(c,0,45,500,57,'#0d3534bb','#112b2c00','#113a3e00','#45251361'),0,0,504,125)
   rect(c,grad(c,0,73,0,120,'#13273500','#09292987'),0,0,504,120)
   const v=V.kind(d.id)
   local(c,74,61,1,0,()=>{
     oval(c,'#2011165c',2.8,5,54,54)
     oval(c,grad(c,-36,-36,28,53,'#ffffc4','#c68640','#edad53'),0,0,52,52)
     oval(c,halo(c,-4,-23,83,'#ffebb0','#dd934b','#643327'),0,0,49,49)
     arc(c,'#fff4ad',.8,0,0,45.7,0,TAU)
     c.save();c.beginPath();c.arc(0,0,49,0,TAU);c.clip()
     oval(c,grad(c,-22,32,37,36,'#143633','#478171','#102f35'),1,55,36,32)
     c.restore()
     V.head(c,v,0,v===5?19:v===2?11:6,[0,.536,.491,.49,.492,.399][v],1.1,-.06,.56,[202,43],0,d.id)
   })
   local(c,434,62,1,0,()=>{
     oval(c,'#2011165c',2,5,53,53)
     oval(c,grad(c,-22,-42,25,45,'#ffec95','#b76c2a','#f2ce70'),0,0,52,52)
     oval(c,halo(c,0,-17,63,'#428467','#0f4544','#102f38'),0,0,49,49)
     arc(c,'#fbe3a5c5',.8,0,0,45.3,0,TAU)
     H.bouquet(c,0,-2,d.key,.79,.083)
   })
   c.restore()
 }
 function ending(d,end){
   const canvas=$('lastBoat'),c=canvas.getContext('2d')
   c.save()
   const zoom=canvas.width/510
   c.scale(zoom,zoom);c.translate(-590,-29)
   I.harbor(c,d);I.tide(c,d,2.34,end)
   if(end==='won'){
     const r=rng(78)
     for(let j=0;j<37;j++){
       const x=610+467*r(),y=41+226*r()
       glow(c,x,y,9,'#ffd84766')
       oval(c,'#fff2b3bd',x,y,.8,1.3)
     }
     H.leaf(c,1088,264,66,-2.27);H.leaf(c,1078,258,62,-.92,true)
     H.bloom(c,1078,254,0,1.57,-.4,0);H.bloom(c,1034,270,1,1.16,.36,2)
   }
   c.restore()
 }
 window.PetalAtelier={init,update,theater,folio,ending,vista}
})()
