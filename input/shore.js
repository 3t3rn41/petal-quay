'use strict'
/* All coordinates are local design units. The Cocos scene and artboard use the same original pen strokes. */
window.PetalPier=(()=>{
 const W=1100,H=570,ink='#392d34',paper='#fff3d2',moss='#175958',gold='#f4ac36',brass='#c97832',rose='#df4d48'
 function pen(c){
  const fill=(f,l,w=3)=>{if(f){c.fillStyle=f;c.fill()}if(l){c.strokeStyle=l;c.lineWidth=w;c.stroke()}}
  const box=(x,y,w,h,r,f,l,u)=>{c.beginPath();c.roundRect(x,y,w,h,r);fill(f,l,u)}
  const oval=(x,y,a,b,f,l,w,q=0)=>{c.beginPath();c.ellipse(x,y,a,b,q,0,Math.PI*2);fill(f,l,w)}
  const line=(s,l,w=4,f)=>{let k=new Path2D(s);if(f){c.fillStyle=f;c.fill(k)}if(l){c.lineWidth=w;c.strokeStyle=l;c.stroke(k)}}
  const poly=(v,f,l,w=3)=>{c.beginPath();c.moveTo(v[0],v[1]);for(let i=2;i<v.length;i+=2)c.lineTo(v[i],v[i+1]);c.closePath();fill(f,l,w)}
  const group=(x,y,k,a,fn)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);fn();c.restore()}
  const word=(s,x,y,f,z=22,align='center')=>{c.font='bold '+z+'px "Microsoft Yahei", sans-serif';c.textBaseline='middle';c.textAlign=align;c.fillStyle=f;c.fillText(s,x,y)}
  c.lineCap='round';c.lineJoin='round'
  return {box,oval,line,poly,group,word}
 }
 function bloom(c,x,y,m,k=.9,rot=0){
  const {group,oval}=pen(c)
  group(x,y,k,rot,()=>{
   const n=m?11:7
   for(let i=0;i<n;i++){
    const t=i*2*Math.PI/n
    oval(12*Math.cos(t),12*Math.sin(t),m?13:14,m?6.5:11,m?(i%2?'#ffc64e':'#ffda69'):(i%2?'#dc3847':'#fc6451'),m?'#c57828':'#ab313a',1.3,t)
   }
   for(let i=0;i<5;i++)oval(Math.cos(i*1.26)*6,Math.sin(i*1.26)*6,9,6,m?'#f7a732':'#ff9069',null,1,i*1.26)
   oval(0,0,8,8,m?'#a65832':'#ffd16a')
   for(let i=0;i<5;i++)oval(Math.cos(i*1.26)*4,Math.sin(i*1.26)*4,1.6,1.6,paper)
  })
 }
 function bouquet(c,x,y,m,k=1,rot=0){
  const {group,oval,line,poly}=pen(c)
  group(x,y,k,rot,()=>{
   poly([-42,-11,3,-48,40,-8,9,64,-6,64],paper,'#9f6942',2)
   for(let j of [-1,1]){
    oval(25*j,-18,10,27,moss,null,0,j*.6)
    oval(37*j,0,8,20,'#639b62',null,0,j*1.4)
   }
   bloom(c,-21,-7,Number(m===2),.8,.4)
   bloom(c,15,-20,Number(m>0),1)
   bloom(c,6,3,Number(m===2),.74,-.3)
   poly([-40,3,3,23,34,6,10,53,-7,53],'#f1bd79','#b1774b',2)
   line('M-13 32L15 32M0 32L-15 54M2 32L21 50',m===2?moss:rose,6)
  })
 }
 function harbor(c,d){
  const {box,oval,poly,line,group}=pen(c),night=d.light==='夜晚',rain=d.light==='雨天'
  const sky=c.createLinearGradient(0,0,0,310)
  sky.addColorStop(0,night?'#152652':rain?'#80a4b6':'#6dc9d4')
  sky.addColorStop(1,night?'#bd7a8d':rain?'#f6e0ce':'#fff0bd')
  box(0,0,W,310,0,sky)
  if(night)for(let i=1;i<=40;i++){let x=(i*499)%W,y=14+((i*i+19*i)%144);line('M'+x+' '+(y-3)+'v6m-3 -3h6',paper,1.3)}
  oval(778,99,52,52,night?'#fff9e1':rain?'#c1dad7':'#ffe5a2')
  if(night)oval(795,90,42,45,'#57456c')
  for(let i=0;i<3;i++){
   group(672+196*i,39+i%2*88,.82,0,()=>{
    for(const [x,y,a] of [[0,0,32],[-37,4,26],[29,4,20]])oval(x,y,a,a*.56,night?'#aaa5b2':paper)
    box(-82,8,168,9,5,night?'#aaa5b2':paper)
   })
  }
  line('M0 231Q102 59 312 180T570 173Q620 118 693 202T927 155Q1006 106 1100 192V308H0Z',null,0,night?'#625681':'#86b8b2')
  line('M0 260Q123 191 271 248T603 233Q732 171 860 241T1100 179V326H0Z',null,0,night?'#403863':'#498b82')
  for(let i=0;i<10;i++)group(527+i*65,230+16*Math.sin(i*1.65),.79,0,()=>{
   box(-38,0,82,87,0,['#ffe7be','#ecc7a4','#efb783'][i%3])
   poly([-50,2,-23,-21,27,-21,54,2],i%2?'#b3684b':'#386a73')
   for(let k=-23;k<=24;k+=22)box(k,11,11,18,1,night?'#ffcf78':'#615e53')
  })
  group(948,268,1,0,()=>{
   poly([-30,0,-17,-139,17,-139,31,0],paper,ink,2)
   poly([-22,-82,22,-82,26,-49,-26,-49],rose)
   box(-25,-172,50,34,5,night?gold:'#bbdfe0',ink)
   for(let i=-11;i<14;i+=11)box(i,-170,3,31,0,ink)
   poly([-36,-174,0,-201,36,-174],rose,ink)
   box(-35,-141,70,8,2,'#795048',ink)
   box(-5,-96,10,17,4,ink)
   oval(0,-202,4,6,gold)
  })
  const water=c.createLinearGradient(0,264,0,460)
  water.addColorStop(0,night?'#5e6384':'#61bbb8')
  water.addColorStop(1,night?'#253255':rain?'#517e8c':'#277f84')
  box(0,264,W,250,0,water)
  for(let i=0;i<45;i++)box(545+i*263%558,272+i*47%122,12+i*29%57,3,2,i%3?'#ffffff53':'#f8ce7677')
  for(let i=0;i<7;i++){
   box(521+109*i,345,18,101,6,'#9f573b',ink)
   box(519+109*i,344,22,10,4,'#f4bd7b',ink,2)
  }
  for(let i=0;i<6;i++)line('M'+(531+109*i)+' 363q54 55 109 0','#633b30',6)
  box(0,414,W,170,0,'#bd7550')
  for(let j=0;j<4;j++){
   box(0,414+42*j,W,37,0,j%2?'#e6a365':'#f4b775')
   for(let i=0;i<4;i++)line('M'+(j%2*140+i*310)+' '+(415+j*42)+'l-11 36','#a86948',3)
  }
  for(let i=0;i<48;i++)box(i*227%W,419+i*43%146,11+i*17%53,3,1,'#bf714b77')
 }
 function tide(c,d,t,outcome){
  const {poly,line,box,oval,group}=pen(c)
  for(let i=0;i<18;i++){
   const x=570+(i*137+t*11)%545,y=276+i*11%98
   line('M'+x+' '+y+'h'+(10+6*Math.sin(t*1.8+i)+i%3*12),'#ffeac6a5',2.7)
  }
  for(let a=0;a<3;a++)group(711+a*51+34*Math.sin(t*.19),83+a%2*16+8*Math.cos(t+a),.76,0,()=>line('M-18 -6Q-3 -6 0 4Q5 -9 19 -9','#375968',3))
  const x=outcome==='won'?801:1071-(t*14+100)%608
  group(x,302+3*Math.sin(t*2.4),outcome==='won'?1.23:.78,0,()=>{
   poly([-109,-14,93,-14,68,12,-73,12],'#973e31',ink)
   box(-92,-11,179,7,2,gold)
   box(-33,-50,73,36,0,paper,ink)
   box(-45,-56,95,9,3,moss,ink)
   for(let i=0;i<3;i++)box(-23+21*i,-43,14,14,2,'#315a66')
   line('M25 -52V-94',ink,4);poly([25,-93,56,-84,25,-75],rose)
   if(outcome==='won')for(let j=0;j<6;j++)bloom(c,-83+j*31,-18,Number(j%2),.7)
   oval(0,19,111,3,'#fff5c685')
  })
 }
 function stall(c){
  const {box,oval,poly,line,group,word}=pen(c)
  oval(331,519,309,27,'#713a3055')
  for(let x of [95,555]){
   box(x,42,30,395,4,'#995337',ink,5)
   box(x+4,42,9,395,4,'#d89656')
   box(x-5,147,41,17,3,'#dba343',ink)
   line('M'+(x+11)+' 194l'+(x<100?72:-72)+' -72',ink,18)
   line('M'+(x+11)+' 194l'+(x<100?72:-72)+' -72','#b6663b',11)
  }
  box(87,215,499,96,5,'#985332',ink,4)
  for(let i=0;i<4;i++)box(90,219+i*22,490,17,1,'#b16a42')
  for(let j=0;j<12;j++){
   let x=65+j*45
   oval(x+10,248,28,43,j%2?moss:'#438157',ink,1.5,Math.sin(j*3)*1.1)
   if(j%3)bloom(c,x,228,j%2,.8)
  }
  for(let j=0;j<9;j++){
   let a=78+57*j,r=17+66*j,v=j%2?paper:'#207a72'
   poly([a,44,a+57,44,r+66,131,r,131],v,moss,1.6)
   line('M'+r+' 126h66v19q-33 45 -66 0Z',ink,3,j%2?'#eedaa6':'#146157')
  }
  line('M78 42H592M15 128H611',ink,5)
  box(195,23,282,74,31,'#743b38',ink,5)
  box(202,30,268,59,23,'#9f3c35','#f4b14c',2.6)
  word('花 满 渡 口',338,60,paper,32)
  for(let x of [224,449])bloom(c,x,58,1,.57)
  for(let side=0;side<2;side++){
   const x=side?596:64
   line('M'+x+' 161v51',ink,3)
   oval(x,213,26,35,'#ffc350',ink)
   oval(x,212,13,33,'#ffd77c','#db722e',2)
   for(let h of [177,240])box(x-14,h,28,9,4,'#aa4731',ink,2)
   line('M'+x+' 249v13',rose,5)
  }
 }
 function animal(c,x,y,k,t,kind,smile){
  const {box,oval,line,poly,group}=pen(c)
  const cat=kind===0,fox=kind===3,rabbit=kind===5,bird=kind===2,mask=kind===1||kind===4
  const body=cat?'#ffd998':fox?'#df7641':mask?'#a7745c':bird?'#33556a':'#fef2d6'
  group(x,y,k,0,()=>{
   if(!cat){
    oval(0,128,94,13,'#74443466')
    oval(-34,115,27,18,body,ink,4);oval(34,115,27,18,body,ink,4)
   }
   oval(0,61,72,60,cat?moss:kind%2?'#d95847':'#338684',ink,5)
   box(-40,15,80,87,15,cat?'#c47b3b':'#e1a547',ink,3)
   for(const i of [-1,1]){
    oval(25*i,54,5,6,paper)
    oval(i*63,68,24,33,body,ink,4,-i*.51)
   }
   group(0,Math.sin(t*2)*3,1,Math.cos(t*.82)*.06,()=>{
    for(let i of [-1,1]){
     if(rabbit){
      oval(i*42,-88,22,55,paper,ink,4,i*.22)
      oval(i*43,-89,10,36,'#ed9b91',null,1,i*.22)
     }
     if(fox||cat){
      poly([i*85,-43,i*83,-110,i*26,-73],body,ink,5)
      poly([i*77,-46,i*74,-90,i*44,-71],'#ed8970')
     }
     if(mask){
      oval(i*69,-78,28,28,body,ink,5);oval(i*68,-74,18,17,ink)
     }
    }
    oval(0,-24,92,73,body,ink,4)
    oval(0,0,79,48,paper)
    if(cat)for(let k=-1;k<2;k++)oval(k*24,-75,6,17,'#db8850',null,0,k*.25)
    if(mask)for(let i of [-1,1])oval(i*40,-23,36,24,'#563935',null,1,-i*.19)
    for(let i of [-1,1]){
     oval(i*56,-1,12,6,'#f2a085')
     if(smile||Math.sin(t*2+kind)>.983)line('M'+(i*36-9)+' -18q9 -15 18 0',mask?paper:ink,4)
     else{oval(i*36,-22,7,10,mask?paper:ink);oval(i*36+2,-26,2.5,2.7,mask?ink:paper)}
     if(cat||fox)for(let h of [0,16])line('M'+(68*i)+' '+h+'l'+(34*i)+' '+(h-10),ink,3)
    }
    if(bird)poly([-19,-7,20,-7,0,11],gold,ink,3)
    else{
     oval(0,-6,9,6,ink);line('M-17 7Q-9 18 0 6Q9 18 17 7M0 -4V6',ink,3.5)
    }
    if(!rabbit){
     group(0,-92,1,cat?-.11:.09,()=>{
      if(!cat)box(-53,-27,106,37,18,kind%2?'#b9573e':'#356f79',ink,4)
      if(!cat)oval(0,2,72,10,gold,ink,4)
      if(cat){oval(38,8,26,12,moss,ink,2,-.54);bloom(c,60,10,0,1)}
     })
    }
   })
   if(cat){line('M-32 49L26 115',ink,4);oval(0,89,14,14,gold,ink)}
  })
 }
 function counter(c,r,t){
  const {box,oval,group,line,word}=pen(c)
  box(72,378,521,143,7,'#925037',ink,6)
  for(let j=0;j<13;j++){
   let x=81+j*39
   box(x,387,33,122,2,j%2?'#ba6743':'#c87d46')
   for(let y of [408,499])oval(x+17,y,3,3,ink)
  }
  box(45,355,584,35,5,'#e8a260',ink,5)
  box(49,359,576,9,2,'#ffe1a1')
  const rail=r.limit===5
  box(208,414,247,72,15,rail?moss:'#643d38',ink,4)
  box(214,420,235,60,12,null,'#eeb879',2)
  word((rail?'双层花架':'今日扎花')+'   '+r.plan.wrap.reduce((a,b)=>a+b,0)+' / '+r.limit,334,451,paper,25)
  for(let j=0;j<2;j++)group(j?544:118,406,1,0,()=>{
   const count=r.available[j]-r.need[j]
   oval(0,101,79,13,'#58372d44')
   for(let i=0;i<count;i++){
    let x=Math.sin(i*2.4)*64,y=-74-(i%3)*28
    line('M0 0L'+x+' '+y,moss,5)
    oval(x*.65,y*.63,11,24,'#437b4c','#234638',2,i%2?.87:-.8)
    bloom(c,x,y,j,1.08,i)
   }
   group(0,0,.99,0,()=>{
    box(-62,-39,124,130,25,j?'#5d8d81':'#b4594b',ink,5)
    box(-70,-45,140,28,8,j?'#9cbaa0':'#ee8667',ink,5)
    oval(0,31,47,35,paper,ink,3)
    bloom(c,-16,31,j,.66);word(count,18,33,ink,29)
   })
  })
  let pos=0
  r.plan.wrap.forEach((n,i)=>{for(let j=0;j<n;j++){
   let X=231+52*(pos++),Y=326+Math.sin(t*2+j+i)*3
   bouquet(c,X,Y,.0+i,.77,(pos-3)*.13)
  }})
  if(!pos){
   box(247,310,169,51,11,'#faf0d4',ink,4)
   word('欢迎光临',332,336,moss,25)
  }
 }
 function guest(c,d,r,t){
  const {box,oval,line,word}=pen(c)
  const walk=Math.sin(.97*t+d.id)
  animal(c,859+walk*5,373,1.09,t,[1,2,3,4,5,1][d.id-1],r.stamp===1)
  box(675,126,375,82,31,paper,ink,4)
  line('M817 207L842 226L862 207',ink,4,paper)
  const title=['绯霞','双岸','晴铃'][d.key]
  bouquet(c,724,159,d.key,.60,-.32)
  word(r.stamp?'两束收好，谢谢！':'今天要「'+title+'」两束',887,168,r.stamp?moss:ink,26)
  if(r.stamp)bouquet(c,849,437,d.key,1.03,-.2+walk*.06)
  else{
   box(795,424,120,54,12,'#794735',ink,4)
   box(809,433,91,29,9,'#bb7146')
   oval(857,452,8,8,gold,ink,2)
  }
 }
 function air(c,d,t,end,trail=0){
  const {line,group,oval,box,word}=pen(c)
  if(d.light==='雨天'){
   for(let i=0;i<130;i++){
    const y=(i*219+t*270)%590-10,x=(i*107+1100-y*.28)%1100
    if(x<610&&y>150||x>683&&x<1026&&y>110&&y<507)continue
    line('M'+x+' '+y+'l-5 16','#ecf9fe99',1.7)
   }
  }
  for(let j=0;j<(end==='won'?54:10);j++){
   let y=(59*j+t*42)%596,x=(j*239+Math.sin(t*1.3+j)*41+32+W)%W
   oval(x,y,7,3,j%2?'#ff997d':'#fff0b1',null,0,t+j)
  }
  if(trail>0){
   c.save();c.globalAlpha=Math.min(1,trail*3);group(323,240+trail*45,1,0,()=>{
    box(-119,-30,238,59,30,moss,paper,3)
    word('花束已上架',0,1,paper,26)
   });c.restore()
  }
 }
 return {W,H,harbor,tide,stall,cat:(c,t)=>animal(c,333,264,.96,t,0,false),counter,guest,air,bouquet,bloom}
})()
