/* The stall keeper and five ferry passengers. Marks are drawn once at high resolution.
   Local head coordinates are measured from the bridge of the nose. */
'use strict'
;(()=>{
 const {cos,sin,sqrt,hypot,atan2,abs,min,max,PI,TAU,rng,clip,ease,mix,grad,halo,poly,oval,rect,line,arc,brush,path,glow,text,local,plate,stipple,bronze}=PetalPaint
 const {leaf,bloom,bud,bow,bouquet,pair,dew,seal}=PetalFlowers
 const hues=[
  ['#ffdb91','#df842f','#994523','#5b291d','#ffecd1','#225f55','#143631'],
  ['#dbbd93','#a08263','#71503e','#382e2d','#fff2ce','#8a4026','#481b20'],
  ['#55748c','#365267','#1f3547','#122234','#fce9c1','#327069','#153b3c'],
  ['#ffa94e','#d6551e','#a93312','#642716','#ffe2b5','#286575','#173442'],
  ['#dabc92','#ab7a4c','#785636','#35261e','#ffe3b5','#723442','#321d27'],
  ['#fffdf6','#ffeedb','#dfc2a7','#956f64','#fffdf5','#aa5866','#4e2748']
 ]
 const kind=d=>d===6?1:d
 function fringe(c,r,x,y,w,h,a,f,b,n=220){
  for(let i=0;i<n;i++){
   let theta=r()*TAU,rad=.84+r()*.19,dx=cos(theta),dy=sin(theta),u=x+w*dx*rad,v=y+h*dy*rad
   const lean=a+.43*r(),px=u+dx*(1+r()*3)+lean*dy,py=v+dy*r()*3+r()*2
   line(c,r()>.51?f:b,.29+r()*.92,u,v,px,py)
  }
 }
 function fleece(c,r,x,y,w,h,count,tone='#5e271932',flow=0){
  for(let i=0;i<count;i++){
   let a=r()*TAU,q=sqrt(r()),u=x+w*q*cos(a),v=y+h*q*sin(a)
   let k=flow+cos(a)*.97+(r()-.5)*.85,l=1.2+r()*4.3
   brush(c,i%3===0?tone:i%2?'#fff5d041':'#ffeaca31',.14+r()*.61,u,v,u+sin(k)*l*.6,v+cos(k)*l*.36,u+sin(k)*l,v+l*cos(k))
  }
 }
 function ear(c,z,d,side){
  const col=hues[d],bunny=d===5,round=d===1
  let ang=side*(bunny?.14:round?.64:.43)
  local(c,side*(round?58:bunny?28:50),bunny?-36:round?-40:-36,1,ang,()=>{
   if(round){
    oval(c,grad(c,0,-39,0,8,col[4],col[1],col[3]),0,-13,28,33)
    oval(c,grad(c,0,-36,0,5,col[3],'#493230','#a07e62'),0,-12,20,25)
    fringe(c,z,0,-13,27,31,0,'#fff1c587','#49322791',150)
    for(let i=0;i<59;i++){let u=(z()-.5)*33;brush(c,i%2?'#d49b75':'#614232',.49,u,-6,u*1.15,-19,u,-24*z())}
    return
   }
   const tip=bunny?-128:d===3?-74:-58
   if(bunny){
     c.scale(.87,side===1?1:.9)
     const shape='M-17 17C-26 -25 -31 -115 -4 -129C25 -143 30 -46 13 11Z'
     path(c,grad(c,-18,-53,19,-53,'#ce9e94','#ffedcf','#fffdf5','#dfc1a2'),shape,'#b7927e',1.1)
     path(c,grad(c,-13,-79,15,-68,'#ca7c6b','#f2a194','#f6bcb0','#ac6e69'),'M-10 7C-23 -63 -17 -113 -2 -116C10 -115 21 -57 7 -4Z')
     for(let i=0;i<72;i++){
      let u=(z()-.5)*27,y=-12-z()*87
      brush(c,i%3?'#fff5eb7b':'#d971718c',z()*.91+.16,u,y,u*.97,y-7,u*.96,y-14)
     }
     brush(c,'#ffeedbcb',1.4,-6,-13,-14,-83,-7,-107)
     return
   }
   const shade=grad(c,-19,tip,4,5,d===3?'#31211c':col[3],col[1],col[0],col[2])
   let p='M-33 10Q-29 -24 -6 '+tip+'Q4 '+(tip-11)+' 15 '+(tip+19)+'Q33 -19 25 17Z'
   path(c,shade,p,col[3],1.4)
   path(c,grad(c,0,tip+13,0,9,'#6a332b','#e49370','#b84c40','#723329'),'M-21 7Q-20 -20 -3 '+(tip+13)+'Q17 -30 19 9Z')
   for(let j=0;j<147;j++){
    let y=z(),x=(z()-.5)*(y*32+4),v=tip+11+(abs(tip)-8)*y
    line(c,j%3===0?'#7e443744':'#ffe8c5ad',.2+z()*.9,x,v,x*.79+1,v+4+5*z())
   }
   for(let j=0;j<16;j++){
    let k=1+j*.81;line(c,col[0]+'bd',.8,k-5,tip+k*1.6,k-4,tip-3+k*1.54)
   }
  })
 }
 function facePlate(d){
  return plate('face'+d,242,284,2.35,c=>{
   const r=rng(255+d*79),h=hues[d],bird=d===2,bunny=d===5,fox=d===3,bandit=d===1
   c.translate(121,192)
   // Hinged ears are composited under the coat.
   const w=bird?74:bunny?65:fox?72:80,height=bunny?72:66
   const base=halo(c,-28,-44,126,h[0],h[1],h[2],h[3])
   const shape=bird?'M-69 16C-83 -40 -34 -73 16 -64Q66 -57 78 1Q72 55 21 69Q-42 74 -69 16Z':
      fox?'M-69 -10Q-57 -70 2 -70Q64 -65 70 -5L86 21L74 20L78 28Q57 37 41 50Q31 61 -15 66Q-57 59 -66 22L-79 23L-72 9L-83 10Z':
      bunny?'M-65 -3C-64 -48 -38 -75 -1 -72Q59 -73 65 -16C69 24 76 50 23 64Q-67 76 -65 -3Z':
       'M-77 -10C-68 -44 -41 -68 0 -68C44 -69 66 -48 77 -12L81 -4L78 -3Q80 5 85 12L81 11Q80 20 85 22L80 23Q73 45 54 53C25 71 -22 74 -54 54Q-73 43 -82 25L-78 23L-85 17L-81 13L-84 5L-80 4Z'
   const s=path(c,base,shape,h[3]+'cd',.79)
   c.save();c.clip(s)
   if(d===0||d===4){
    for(let k=-2;k<=2;k++){
     let x=k*14
     c.save();c.translate(x,-66);c.rotate(-k*.168);c.scale(1,1-.163*abs(k))
     path(c,grad(c,-5,-3,3,51,h[3]+'e6',h[2]+'a3',h[2]+'34'),'M-8 -11Q-9 14 -1 35L0 28L2 43Q7 25 8 12L8 -11Z')
     for(let j=0;j<28;j++){
       let u=-8+17*r(),v=r()*30
       brush(c,j%2?h[1]+'68':h[3]+'3d',.42+r()*.86,u,v,u*.9,v+4,u*.6,v+13*r())
     }
     c.restore()
    }
    for(let a of [-1,1])local(c,0,0,1,0,()=>{
     c.scale(a,1)
     for(let j=0;j<3;j++)path(c,grad(c,47,0,81,0,h[2]+'46',h[3]+'cd'),'M86 '+(-7+12*j)+'L44 '+(9+7*j)+'Q68 '+(2+15*j)+' 87 '+(2+13*j)+'Z')
    })
   }
   if(bandit){
     path(c,grad(c,0,-44,0,44,h[4],'#ceb491','#7a5a45'),'M-81 -4Q-37 -68 -5 -28Q27 -50 75 -16L85 39L-83 46Z')
     path(c,'#574536','M-14 -67L19 -64Q7 -43 5 -32L-6 -20L-9 -43Z')
   }
   if(bird){
    for(let i=0;i<16;i++){
      let x=-64+i*9;brush(c,i%2?'#98bfca52':'#051c3855',2.7,x,-14,x+8,-32,x+18,-36)
    }
    path(c,grad(c,0,13,0,72,'#cf7457','#f7c98c','#f8e4b7','#9c765b'),'M-73 11Q-43 19 -13 9Q46 1 70 30Q37 96 -45 79Z')
    path(c,'#0e2231','M-70 -11Q-29 -12 6 -7Q43 -7 76 -25Q55 9 -5 15Q-41 22 -70 3Z')
   }else{
    path(c,grad(c,0,5,0,69,h[4],d===5?'#fffefa':'#f3dab1',d===5?'#eed1b7':'#cb936d'),
      'M-87 7Q-63 34 -35 19Q-18 15 -6 8Q9 12 32 21Q56 31 86 8L85 56L19 76L-78 67Z')
   }
   if(bandit||fox||d===4){
    for(let a of [-1,1])local(c,-6,0,1,0,()=>{
     c.scale(a,1)
     if(bandit)path(c,halo(c,33,-1,54,'#201a19','#362a27','#514339','#836b4c'),'M1 11Q6 -13 26 -22Q53 -27 88 -10L81 22Q37 11 26 26L9 29Z')
     else path(c,d===4?'#512e23a2':'#9f351b9c','M9 7Q24 -34 65 -22Q45 -15 49 0Q38 17 26 16Z')
     brush(c,'#ffedba73',2.1,13,-21,27,-33,41,-26)
    })
   }
   // A little reflected light along the jaw and a cooler outer coat.
   const jaw=halo(c,-11,-22,108,'#fff1b100','#4a282000','#401d2235','#160e19cd')
   rect(c,jaw,-94,-86,186,172)
   for(const side of [-1,1]){
     local(c,0,0,1,0,()=>{
       c.scale(side,1)
       if(!bird){
         path(c,grad(c,25,-12,68,17,'#3d191442',h[2]+'35','#37211b00'),'M5 24Q16 3 25 -3Q48 -16 72 11L68 28L34 19L22 11Z')
         path(c,grad(c,0,-20,0,38,h[0]+'25','#fff3cf99',h[1]+'00'),'M2 -21L17 -12Q9 10 33 23L11 37L1 32Z')
         brush(c,h[3]+'60',2.7,10,-1,19,-21,39,-24,55,-16)
       }
       // Local growth fields turn radially around eye sockets and fade from the cheek.
       const oy=bird?5:22,ox=bunny?43:49
       oval(c,halo(c,ox,oy,24,'#ff866344','#ff926300'),ox,oy,28,24)
       if(!bird){
         oval(c,halo(c,28,28,30,'#ffeddc71','#fff2b800'),28,28,36,29)
         oval(c,halo(c,13,43,29,'#fff2dd8c','#ffd69400'),13,43,32,31)
         oval(c,halo(c,18,-42,38,'#fff18633','#f8b78700'),18,-42,39,38)
         oval(c,halo(c,47,-26,18,'#fff5b149','#fff5a200'),47,-26,21,18)
       }
       for(let j=0;j<4100;j++){
         let x=r()*86,y=r()*136-70
         const angle=atan2(x*.031+.19*cos(x*.14+y*.08),.39+.037*y+.43*sin(y*.13+x*.08))
         const a=angle+(r()-.5)*.65,w=sqrt(r()),l=(1.8+r()*6.44)*(bird?.58:1)
         const dx=l*sin(a),dy=l*cos(a),rad=abs(x-32)/34
         const tip=x+dx*(.85+.23*rad),end=y+dy
         const col=j%5===0?'#20142528':j%3?'#fff2d322':h[3]+'1e'
         const width=.13+w*(j%7?.53:1.21)
         brush(c,col,width,x,y,x+dx*.6+.21*dy,y+dy*.48-.095*dx,tip,end)
         if(j%4===0)brush(c,h[4]+'28',width*.7,x+.7,y,x+dx*.63+.26*dy,y+dy*.46-.144*dx,tip+.41,end)
       }
       if(bird)for(let j=0;j<160;j++){
         const x=r()*61,y=5+r()*45
         brush(c,j%2?'#fce3b88a':'#85462c52',.62,x-2,y,x+2,y+5,x+3,y-1)
       }
     })
   }
   c.save();c.globalAlpha=.45
   fleece(c,r,0,0,w,height,bird?1430:1200,bird?'#07183563':'#652b142c',-.06)
   c.restore()
   oval(c,halo(c,-32,-50,50,'#ffeab525','#fff39a00'),-32,-50,52,52)
   if(!bird){
    c.save()
    c.strokeStyle=grad(c,-72,-25,67,19,'#ffe0a181','#efc78042','#6c3e1e29','#ffc67666')
    c.lineWidth=2.42;c.stroke(s)
    c.restore()
   }
   c.restore()
   if(!bird){
     fringe(c,r,0,-2,w-2,height,0,h[0]+'6a',h[1]+'43',380)
     for(let side of [-1,1])for(let j=0;j<139;j++){
       const a=r()*1.1,v=sin(a)*54+1,u=cos(a)*(bunny?64:fox?72:77)
       const dx=side*(r()*5+3),dy=sin(a)*6-.9+1.7*cos(j)
       brush(c,j%2?h[4]+'67':h[1]+'39',.19+r()*.52,side*u-dx*.48,v-dy*.24,side*u+dx*.31,v+dy*.34,side*u+dx,v+dy)
     }
   }
   if(d===1||d===4)for(let j=0;j<23;j++){
     const u=-14+j*1.3,top=-68-r()*3.6+u*u*.005
     brush(c,j%3?h[3]+'98':h[0]+'70',.38+r()*.63,u,-60,u+2,top+2,u+3+r()*6,top)
   }
  })
 }
 function eye(c,d,x,y,sign,blink,gaze,happy,pitch){
  const bird=d===2,bunny=d===5,fox=d===3,cat=d===0||d===4,raccoon=d===1
  const w=[14,11.55,9.48,12.47,13.58,11.66][d],h=[12.21,10.91,10.38,9.62,11.56,12.84][d]
  const close=max(.025,(1-blink)*(1-happy*.19)),ox=(gaze||0)*.56
  local(c,x,y,(sign<0&&d!==0?.92:1),-sign*(fox?.157:bunny?.06:cat?.061:.039),()=>{
    c.scale(sign,1)
    oval(c,halo(c,1,-1,w*1.65,'#180e0cba','#2114185a','#2b150e00'),1,-1,w*1.85,h*1.92)
    const tip=-w-1.15,out=w+1.3,tail=-.093*h
    const up=-1.45*h*close,down=1.45*h*close
    const make=()=>{
      c.beginPath();c.moveTo(tip,1.8)
      c.bezierCurveTo(-w*.76,up+.88,w*.73,up,out,tail)
      c.bezierCurveTo(w*.75,down-.61,-w*.74,down+.38,tip,1.8)
      c.closePath()
    }
    make();c.fillStyle='#211313';c.fill()
    if(close>.05){
     c.save();c.clip()
     c.fillStyle=grad(c,0,-h,0,h,'#261e19','#927152','#dfbc85');c.fillRect(-w-2,-h*2,2*w+5,h*4)
     c.translate(sign*ox,.55+pitch)
     const iris=cat?'#769e6d':bunny?'#88533e':bird?'#476e76':raccoon?'#935c2a':'#e39c39',rad=w*(bunny?1.066:.981)
     oval(c,'#110e10',0,0,rad+1.23,rad+1.4)
     oval(c,grad(c,0,-rad,0,rad,'#1c1d1c','#353322',iris,cat?'#f0ed96':'#f9bd65'),0,0,rad,rad)
     for(let j=0;j<55;j++){
       let a=j*TAU/55,r0=rad*(.39+.15*cos(15.63*j))
       line(c,j%3?'#20131653':'#ffe8ae85',.43,r0*cos(a),r0*sin(a),rad*.97*cos(a+.03),rad*.97*sin(a+.03))
     }
     if(cat||fox){
       const u=rad*(cat?.789:.91)
       c.beginPath();c.moveTo(0,-rad)
       c.bezierCurveTo(u,-rad*.36,u,rad*.36,0,rad)
       c.bezierCurveTo(-u,rad*.36,-u,-rad*.36,0,-rad);c.fillStyle='#0c0d11';c.fill()
     }else oval(c,'#0e0e12',0,0,rad*(bird?.809:.76),rad*.88)
     oval(c,grad(c,0,-h,0,0,'#d1efff74','#27495770'),0,-h*.53,rad*.89,h*.46,-.12*sign)
     // The canopy shades the upper iris. A cool reflected strip stays below the cornea.
     rect(c,grad(c,-3,-h,-4,h,'#150b14a6','#10121b26','#e8ad7100'),-w-5,-h-4,2*w+10,2*h+8)
     brush(c,'#e8f7fd8f',.46,-w*.53,h*.43,0,h*.78,w*.62,h*.46)
     brush(c,'#21181cb7',.62,-w*.63,-h*.65,0,-h*1.02,w*.71,-h*.6)
     oval(c,'#fffce8',-sign*3.22,-3.75,2.19,1.94,-.29*sign)
     oval(c,'#fef8dcce',sign*.78,-5.01,.89,.83)
     oval(c,'#e0f9ff9e',sign*4.1,3.76,.86,.61)
     arc(c,'#ffe59e93',.63,0,0,rad-.95,.32,2.67)
     line(c,'#dcf5ff6a',.77,-sign*1.36,-6,-sign*3.12,-5)
     c.restore()
    }
    line(c,'#c5866f',.84,tip-1.2,3,tip+2,2.6)
    if(close>.3){
     oval(c,'#dd9876c2',tip+1.3,2.05,1.06,.63)
     brush(c,'#ffe5ca91',.49,tip+.5,2.27,-.41*w,.77*down,1,.75*down)
    }
    brush(c,'#24171a',fox?2.9:2.18,tip,1.8,-w*.76,up+.88,w*.73,up,out+1.8,tail-.38)
    brush(c,'#41251e',1.32,out,tail,w*.75,down-.61,-w*.74,down+.38,tip,1.8)
    brush(c,'#f4cb9999',.87,w-.7,3+.33*down,1,down+2,-w+2,3+.37*down)
    for(let j=0;j<9;j++){
      let u=j*.128
      brush(c,j%2?'#e9c79160':'#1e131365',.59,-w+u*2*w,-h*(1.25+sin(u*3)*.39),-w+u*2*w+4,-h*1.44,-w+u*2*w+7,-h*1.3+.46*j)
    }
  })
 }
 // A small set of embroidery motifs, cut and lit with their host fabric.
 function floret(c,x,y,r,ink,heart,theta=0){
   local(c,x,y,1,theta,()=>{
    for(let i=0;i<5;i++){
      const a=1.256637*i,dx=r*.51*cos(a),dy=r*.51*sin(a)
      oval(c,ink,dx,dy,r*.57,r*.34,a)
      line(c,'#ffe2a881',.44,dx*.28,dy*.28,dx*1.59,dy*1.59)
    }
    oval(c,heart,0,0,.22*r,.22*r)
   })
 }
 function stitch(c,d,k=1){
   const ink=d===1?'#dc935272':d===5?'#efc0d298':'#edbf728f'
   local(c,0,0,k,-.22,()=>{
     brush(c,'#55371f8a',1.37,-22,7,-9,-3,6,13,22,-6)
     brush(c,'#e9c781af',.68,-22,6.37,-9,-3.74,6,12.2,22,-6.73)
     for(let j=-2;j<3;j++){
       const x=j*7.1,y=(j>0?3:2)-x*x*.006
       if((d+j+8)%2===0)floret(c,x,y-3,4.25,ink,'#ffeb9b',j)
       else{
        oval(c,'#cfa169a3',x+1,y-.53,4.3,1.53,-.63)
        oval(c,'#dcdf92bd',x+3,y+3.34,3.67,1.45,.38)
        line(c,'#ffefc095',.58,x-1.66,y+1.38,x+4,y-2.1)
       }
     }
   })
 }
 function badge(c,x,y,s,moon=false){
   local(c,x,y,s,-.14,()=>{
     oval(c,'#1a0a13a1',1.1,2,13.4,13.2)
     oval(c,grad(c,-9,-9,10,10,'#fff8bb','#b96825','#f3bd60','#6c4018'),0,0,12,12)
     oval(c,halo(c,-3,-6,17,'#4c9180','#0b4340','#231d23'),0,0,10.2,10.2)
     arc(c,'#ffe494b2',.78,0,0,9.02,0,TAU)
     if(moon){
       path(c,'#ffe99c','M5 5A7 7 0 1 1 -3 -6Q-5 4 5 5Z')
       floret(c,2.7,-2.8,3.16,'#ffe9ae','#dc9452',.82)
     }else{
       for(let i=0;i<4;i++)local(c,0,0,1,i*PI*.5,()=>{
         poly(c,'#e9a844',0,0,0,-8,-2.33,-2)
         poly(c,'#ffefb0',0,0,0,-8,2.33,-2)
       })
       bronze(c,0,0,1.63)
     }
     arc(c,'#fff2c991',1.05,0,0,11,3.44,4.63)
   })
 }
 function brassBell(c,x,y,k,t){
   local(c,x,y,k,.075*sin(3*t),()=>{
     oval(c,'#270d15a3',1,4,12,11)
     arc(c,'#8d5627',3,0,-10,3.82,0,TAU)
     arc(c,'#fad481',1.34,0,-10,3.82,0,TAU)
     oval(c,halo(c,-4,-5,16,'#ffefae','#edb85f','#a25920','#5d301e'),0,.1,10.33,10.1)
     path(c,grad(c,-11,-2,12,1,'#895221','#fff0a3','#d89136','#803821'),'M-11 -3Q0 1 11 -3L11 .5Q1 4 -11 .5Z','#74441b',.66)
     brush(c,'#ffed99ab',.84,-9,-2.03,1,1.14,10,-2.09)
     oval(c,'#3e2017',1,5.73,2.16,2.06)
     brush(c,'#392015',1,1,6,2,8,1.5,10)
     oval(c,'#fff4cbba',-4,-5,2.11,1.25,-.64)
   })
 }
 function adorn(c,d,t,joy,tuck,id){
   const tilt=sin(t*2.41)*.09+tuck*.34-joy*.2
   if(d===0){
     oval(c,halo(c,47,-45,31,'#341510a6','#37131247','#47142000'),44,-45,32,31)
     for(const [x,y,k,a] of [[40,-49,37,-1.74],[44,-49,42,-.49],[57,-45,32,.37]])leaf(c,x,y,k,a,a< -1)
     // Two droppers hanging from the pin always pull down as the ear tilts.
     for(let j=0;j<2;j++)local(c,64+j*6,-38,1,tilt*.76-.14*j,()=>{
       let n=j?19:27
       line(c,'#6e311d',1.67,0,-2,0,n)
       for(let i=1;i<n-2;i+=4)oval(c,i%8===1?'#f6be65':'#ffe699',0,i,1.35,1.38)
       oval(c,halo(c,-1,n-2,5,'#fff6ce','#f0ab43','#85351b'),0,n,3.13,4.5)
     })
     bud(c,59,-43,.91,.92,0)
     bloom(c,47,-52,0,.78,-.36,2);bloom(c,66,-44,1,.318,.52,1)
     return
   }
   const image=plate('hat'+id,233,203,2.46,k=>{
     k.translate(116,151);let r=rng(841+d)
     if(d===1){
       // Soft boatman's cap, recovered in the last scene with a moon pin.
       local(k,14,-62,1,.086,()=>{
         const dye=id===6?'#247467':'#375973'
         oval(k,halo(k,-3,2,69,'#180f18b7','#1e0e1600'),0,1,71,29)
         let cap=path(k,grad(k,-46,0,40,-20,'#16212e',dye,dye,'#141f2f'),'M-53 0Q-68 -15 -49 -26C-27 -35 0 -42 31 -34Q61 -32 52 -16L42 1Z','#172736',1.38)
         k.save();k.clip(cap)
         k.drawImage(silk(d),-63,-43,123,53);local(k,0,-24,1,0,()=>stitch(k,1,1.31))
         brush(k,'#e5cb876c',1.27,-59,-12,-23,-40,16,-41,46,-21)
         brush(k,'#130f1e68',3.08,-57,-9,-3,-28,43,-12);k.restore()
         path(k,grad(k,0,-21,4,10,'#936442','#2f2521','#612f1c'),'M-53 -9Q-6 -30 45 -13L41 .9Q1 -9 -46 6Z','#2d1d1b',1.43)
         for(let i=0;i<2;i++)brush(k,'#ebbb64',1.37,-48,-7+8*i,-8,-23+8*i,42,-12+8*i)
         path(k,grad(k,-10,-10,-4,12,dye,'#142632','#091e25'),'M-50 1Q-23 -13 30 -5C17 11 -34 17 -62 11Z','#16171c',1.1)
         brush(k,'#e2b477',1.06,-58,10,-16,17,28,-5)
         for(let i=0;i<21;i++)line(k,'#f4c3977a',.6,-52+i*3,8-i*i*.027,-50+i*3,8-i*i*.027-.12*i)
         bronze(k,37,-7,3.35);bronze(k,-41,-5,3.3)
         badge(k,-9,-11,.91,id===6)
       })
     }else if(d===2){
       local(k,-7,-58,1,-.11,()=>{
         oval(k,halo(k,0,0,82,'#0a1726db','#0e1c2c00'),-2,1,84,39)
         path(k,grad(k,0,-11,0,13,'#4e321b','#8f5b2a','#452b1d'),'M-99 1Q8 -15 99 .5Q88 18 -5 16Q-91 16 -99 1Z','#40271e',1.46)
         const cap=path(k,grad(k,-83,-28,68,11,'#d3a265','#ffe0a0','#d9a25d','#8c572c','#6b442d'),
           'M-102 2Q-75 -11 -52 -21Q-7 -44 1 -45C18 -43 63 -20 101 1Q-11 -10 -102 2Z','#482819',1.6)
         k.save();k.clip(cap)
         for(let j=0;j<135;j++){
           let x=-115+r()*230
           line(k,j%2?'#42231758':'#ffefbf68',.35+r()*.62,2,-46,x,4)
         }
         for(let j=0;j<19;j++)brush(k,j%2?'#4d281940':'#fff5b447',.71,-96,3-j*2.49,0,-9-j*2.9,105,3-j*2.42)
         k.restore()
         brush(k,'#a97736',3.11,-102,2,0,-10,101,1)
         brush(k,'#ffdda4',1.22,-101,1,0,-10,101,0)
         for(let j=0;j<67;j++)line(k,'#47281490',.54,-99+j*3,-5+.0006*(j*3-99)**2,-98+j*3,-2+.00064*(j*3-99)**2)
         path(k,grad(k,-8,-51,11,-42,'#e9c66a','#79553e'),'M-13 -40Q-3 -58 10 -42L17 -38Q-3 -41 -13 -40Z')
         // Braided brim, ribs and a lacquered band just under the crown.
         for(let j=0;j<17;j++){
          const x=(j-8)*11.19,y=-3.9+x*x*.00054
          brush(k,'#2b1c17b5',1.22,x,y+1,x*.87,9.7,x*.69,15.9-.0007*x*x)
          brush(k,'#e2ab5ec0',.81,x+.9,y+1.2,x*.87+1,9.7,x*.69+1,15.9-.0007*x*x)
         }
         brush(k,'#fbcc78',1.14,-95,4,-36,23,66,19,96,3)
         brush(k,'#69261c',3.72,-41,-25,-13,-30,19,-30,43,-24)
         brush(k,'#f48542',1.21,-40,-26,-10,-31,20,-30,42,-25)
         bronze(k,-28,-27,2.7)
         for(let j=0;j<23;j++)dew(k,r()*114-58,-8-r()*9,.6+1.45*r())
         for(let j=0;j<12;j++){
           const x=-97+16.7*j+4*r()
           dew(k,x,2.1+x*x*.00042,1.2+r()*1.56)
         }
       })
     }else if(d===3){
       local(k,56,-61,1,.4,()=>{
         leaf(k,-3,6,32,-2.61,true);leaf(k,-4,3,25,-1.78)
         bloom(k,-6,-6,0,.49,.17,1);bloom(k,7,-1,1,.33,-.25,1)
       })
       badge(k,59,-49,.66)
     }else if(d===4){
       local(k,42,-57,1,.18,()=>{
        for(let i=-2;i<=2;i++)local(k,0,0,1,i*.61,()=>{
          path(k,grad(k,-8,-25,1,2,'#ffcc6b','#cb3c17','#842820'),'M0 -31Q5 -17 7 -18L6 -13L10 -15L1 1L-7 -13L-4 -12Z','#933920',.59)
          brush(k,'#ffe59d91',.75,0,0,1,-14,0,-27)
        })
        bow(k,5,1,.73,-.31,0);dew(k,6,-14,2.25)
       })
     }else if(d===5){
       local(k,30,-69,1,.26,()=>{
        oval(k,'#431b292f',1,3,29,16)
        bow(k,0,0,1.46,0,0)
        for(let j=-2;j<3;j++)oval(k,halo(k,j*4,-4,4,'#fffdda','#efbe89','#b88460'),j*4,-2+.087*j*j,2.55,2.57)
        bloom(k,0,-3,1,.37,.2,1)
       })
     }
   })
   c.drawImage(image,-116,-151,233,203)
   if(d===2){
     for(let [j,side] of [[0,-1],[1,1]]){
        const f=(t*1.27+.58*j)%1,g=ease(f,.17,.74),slip=ease(f,.74,1)
        local(c,-7,-58,1,-.11,()=>{
           const x=side*93+side*f*1.4,y=5+slip*slip*49
           const scale=(.49+g)*1.44*(1-ease(slip,.26,.96))
           if(scale>.1)local(c,x,y,scale,0,()=>{
             c.scale(1,1+g*.83+slip*.5);dew(c,0,0,1)
           })
        })
     }
   }
   if(d===3)local(c,59,-45,1,tilt-.22,()=>{
      line(c,'#5b3024',2,0,-3,0,29)
      for(let j=0;j<6;j++)oval(c,j%2?'#54b9a0':'#f6d592',0,j*4.1,1.48,2)
      for(let i=-4;i<=4;i++)brush(c,i%2?'#883527':'#e35e3b',1,i*.2,25,i*.12,31,i,41)
      bronze(c,0,24,3.36)
   })
 }
 function neck(c,d,x,y,s){
   const h=hues[d],bird=d===2
   const canvas=plate('bib'+d,137,106,2.2,k=>{
      const r=rng(604+d)
      k.translate(68,6)
      let p=path(k,grad(k,-42,0,38,7,h[3],h[1],h[4],h[1],h[3]),'M-40 47Q-45 14 -24 4Q0 -3 29 2Q47 15 49 53L53 74Q-14 112 -54 65Z')
      k.save();k.clip(p)
      const col=bird?'#c67447':d===5?'#fff7e5':'#f3d499'
      path(k,halo(k,0,50,54,col,h[4],h[1]),'M-38 8L39 6L32 53L46 64L30 62L33 70L17 68L19 77L2 74L-9 82L-14 71L-28 73L-26 63L-39 67Z')
      for(let i=0;i<1480;i++){
        const x=r()*100-50,y=r()*59+17,dx=x*.095+2*(r()-.5),h=.8+9*r()
        brush(k,i%3===0?'#44221e57':'#fff8d652',.21+r()*.49,x,y,x+dx*.23,y+h*.5,x+dx,y+h)
      }
      k.fillStyle=grad(k,0,26,0,82,'#251018cf','#481f18aa','#3c1e175c','#482b1410');k.fillRect(-60,15,120,62)
      k.restore()
   })
   c.drawImage(canvas,x-68*s,y-70,137*s,90)
 }
 function profile(c,d,s,t,angle,tuck){
   const h=hues[d],bunny=d===5,round=d===1
   const image=plate('ear'+d+'-'+s,236,273,2.1,k=>{
     k.translate(118,190);ear(k,rng(225+d*79+s),d,s)
   })
   const x=s*(round?58:bunny?28:50),y=bunny?-36:round?-40:-36
   const flex=sin(t*2.7+s*d)*.026+.061*Math.pow(max(0,cos(4.8*t+s*2+d)),8)*s-angle*.25+s*tuck*(bunny?.103:round?.056:.073)
   local(c,x,y,1,flex,()=>c.drawImage(image,-118-x,-190-y,236,273))
 }
 function head(c,d,x,y,scale,t,angle,joy=0,look=null,tuck=0,id=d){
  const blinkT=(t*.32+.387*d+.022)%1,blink=ease(sin(blinkT*PI),.9941,.99992)*(1-.72*tuck)
  const dx=look?look[0]-x:(d===0?170:-170),dy=look?look[1]-y:0
  const dist=hypot(dx,dy,62)
  const gaze=4.69*(dx*cos(angle)+dy*sin(angle))/dist+.22*sin(1.33*t)
  const pitch=2.65*(dy*cos(angle)-dx*sin(angle))/dist
  local(c,x,y,scale,angle,()=>{
   if(d!==2)for(const side of [-1,1])profile(c,d,side,t,angle,tuck)
   c.drawImage(facePlate(d),-121,-192,242,284)
   adorn(c,d,t,joy,tuck,id)
   const ox=d===0?8:d===3?-12:-7
   for(let side of [-1,1])eye(c,d,ox+side*(d===5?34:d===2?29:d===1?32:30),-4+side*.94,side,blink,gaze,joy,pitch)
   if(d===2){
    path(c,'#321910','M-41 13Q-19 11 4 14L-23 26Z')
    path(c,grad(c,-12,7,-13,21,'#d6b079','#6c5241','#221e22'),'M-45 15Q-20 -1 4 14L-17 18Z','#201d19',1.3)
    line(c,'#b5a17a',1,-41,14,-19,10,-8,11);oval(c,'#191214',-21,10.1,2,.86,-.17)
    return
   }
   const fox=d===3,bunny=d===5,bandit=d===1
   c.translate(ox+(fox?-9:bandit?-5:0),fox?35:bandit?28:bunny?26:23-joy*1.36)
   c.scale(bunny?.77:1,bunny?.82:1)
   if(joy>.02)oval(c,'#4f251b',0,17,6+3*joy,5*joy)
   if(joy>.4)oval(c,'#bb7060',0,18.4,5.3,3*joy)
   for(let sign of [-1,1])local(c,0,0,1,0,()=>{
    c.scale(sign,1)
    oval(c,halo(c,6,0,26,'#fff7d9','#ffedc9','#ad72514d'),11,6,18.6,13.3,-.11)
    brush(c,'#fce4c79a',1.04,3.1,15,8,20+joy*.76,16,17-joy*2)
    for(let j=0;j<48;j++){
     const u=1+(j*13.216)%22,v=.72+(j*7.11)%13
     brush(c,j%3?'#ffedd984':'#94492940',.33,u,v,u+3.1,v-.96,u+5.1,v+.51)
    }
    for(let j=0;j<12;j++){
     let u=8+(j%4)*4.21,v=1+~~(j/4)*3.4+(j%2)
     oval(c,'#70402999',u,v,.75,.64)
     line(c,'#fff6ceac',.59,u,v+1,u+3.76,v+.12)
    }
    for(let j=0;j<7;j++){
     const y=j*3-4,len=(bunny?52:fox?57:66)+(j*13)%9+3*cos(d+j)
     brush(c,j%3?'#fff8d9c3':'#61311d82',.4+(j%2)*.22,13+1.37*j,y+4,47,y-3,len-8,1.4*y-7,len,y*2.5-5)
    }
   })
   line(c,'#573025',1.42,0,1,0,10.9)
   for(const side of [-1,1])brush(c,'#45241e',1.33,0,10,5*side,17+joy,10.7*side,18+joy*.63,17*side,15-joy*2.21)
   const dark=!(bunny||d===0)
   local(c,0,0,bandit?1.19:fox?1.17:.92,0,()=>{
    path(c,grad(c,0,-6,0,9,...(dark?['#6d5546','#302424','#140e12']:['#ffd6b8','#c06f55','#6e3d38'])),'M-11 -1Q-13 -8 -1 -7Q16 -8 10 -1Q5 7 0 8Q-2 8 -11 -1Z','#4d251d',.96)
    for(let j=0;j<46;j++){
      const x=7.24*cos(j*4.127)*(j%17)/16,y=3.46*sin(j*4.32)-2.12
      oval(c,j%2?'#290f103f':'#ffd6b43a',x,y,.29+j%3*.116,.30)
    }
    oval(c,'#fff3de75',-3.3,-4,4.1,1.22,-.13)
    oval(c,'#fff2de8d',-4.64,-4.1,1.04,.44,-.35)
    brush(c,'#53322a81',.65,-1.24,-.42,-.21,3.02,0,6.55)
    for(let u of [-1,1]){oval(c,'#181519cc',u*6.45,.2,2.63,1.43,-u*.38);brush(c,'#ffe8c44d',.7,u*4.6,1,u*7,3.1,u*9,.21)}
   })
  })
 }
 function velvet(c,d,a,b,w,v,shade=false){
  const L=hypot(b[0]-a[0],b[1]-a[1]),h=hues[d],thigh=w>=24
  const skin=plate('hock'+d+'-'+w+'-'+Number(shade),112,72,2.8,k=>{
   const r=rng(2921+w*8+d*22+Number(shade)),pale=d===5
   k.translate(34,36)
   k.beginPath();k.moveTo(-w*.43,-w*.91)
   k.bezierCurveTo(L*.23,-1.18*w,L*.81,-v*.96,L,-v)
   k.arc(L,0,v,-PI/2,PI/2)
   k.bezierCurveTo(L*.54,v*.93,L*.32,w*1.19,0,w)
   k.arc(0,0,w,PI/2,PI*1.36);k.closePath()
   k.strokeStyle=h[3]+'c5';k.lineWidth=1.12;k.stroke()
   k.fillStyle=grad(k,0,-w,6,w,h[2],h[0],h[1],h[2],h[3]);k.fill()
   k.save();k.clip()
   if(!pale&&!thigh){
     rect(k,grad(k,4,0,L+5,0,h[1]+'00',h[2]+'42',d===4?h[2]+'71':'#49312df6'),-31,-34,114,68)
   }
   if(d===4){
     for(let j=0;j<3;j++)brush(k,h[3]+'95',3,.16*L+j*9,-.83*w,.31*L+j*9,-.06*w,.24*L+j*9,.66*w)
   }
   for(let i=0;i<1690;i++){
     const u=r()*97-31,y=r()*60-30,v=sin(.15*y+.3*u)+y*.05,w=2+r()*6
     brush(k,i%4===0?'#29152232':i%2?h[4]+'6e':h[1]+'39',.16+.34*r(),u,y,u+.51*w,y+.72*v,u+w,y+v*.7)
   }
   rect(k,grad(k,-15,-14,L+12,17,thigh?'#201121d9':'#25161596','#29182805',shade?'#160f2643':'#564a5a1c'),-31,-34,116,68)
   rect(k,grad(k,0,-w,0,w,'#271d2d6f','#ffe0ab15','#f3c8a313','#160d2058'),-31,-34,116,68)
   k.restore()
  })
  local(c,...a,1,atan2(b[1]-a[1],b[0]-a[0]),()=>c.drawImage(skin,-34,-36,112,72))
 }
 // The sleeves end on the forearm, leaving the point of the elbow covered.
 // Surfaces rotate with the bones. Grain is stamped in material coordinates.
 function silk(d){
   return plate('cover:'+d,116,70,2.2,c=>{
    const r=rng(278+d)
    for(let y=0;y<80;y+=1.47){
      line(c,'#160b1b25',.43,-5,y,119,y-10)
      line(c,'#ffffdc12',.41,-5,y+.52,119,y-9.48)
    }
    for(let j=-11;j<120;j+=1.7){
      line(c,'#3e1b1618',.6,j,0,j+13,78)
      line(c,'#fffacb16',.5,j+.89,0,j+13.89,78)
    }
    for(let j=0;j<775;j++){
      let x=r()*115,y=r()*70
      line(c,j%3?'#30141322':'#ffefc125',.13+r()*.53,x,y,x+r()*3,y-.21)
    }
   })
 }
 function sleeve(c,d,p,s){
   const h=hues[d],edge=h[6],color=h[5],w=hypot(p.start[0]-p.bend[0],p.start[1]-p.bend[1])
   const tuck=sin(p.b-p.a),l=1-p.bend3/PI,shade=d===0?'#0d282b':'#301b27'
   local(c,...p.start,1,p.a,()=>{
    c.scale(1,s)
    const g=grad(c,5,-29,-5,29,edge,color,color,edge)
    // Gathered cloth follows the outside of the joint. The inside compresses.
    const cap=new Path2D()
    cap.moveTo(-21,13)
    cap.bezierCurveTo(-31,-6,-18,-26,0,-27)
    cap.bezierCurveTo(w*.27,-29,w*.43,-24,w*.67,-23)
    cap.quadraticCurveTo(w*.79,-24,w*.85,-21)
    cap.bezierCurveTo(w+17,-23,w+22,-12,w+20,2)
    cap.bezierCurveTo(w+20,18,w+7,23,w-8,21)
    cap.quadraticCurveTo(w*.56,25,w*.47,23)
    cap.bezierCurveTo(w*.22,28,-12,31,-21,13)
    const m=path(c,g,cap,edge,1)
    c.save();c.clip(m)
    c.drawImage(silk(d),-28,-31,w+57,64)
    rect(c,grad(c,-23,-11,w-3,24,'#fff4c01a','#fbcb7711','#2b0d161a','#190d194a'),-27,-32,w+57,67)
    oval(c,halo(c,-7,-10,37,'#dfefcb26','#b2d9d113','#d0eab100'),-7,-10,45,45)
    for(let j=0;j<2;j++){
      const dir=j?1:-1
      c.save();c.scale(1,dir)
      let k=dir*tuck>0?1.2*l:.18
      let a=w*.59,b=12+12*k,y=1+12*k
      path(c,grad(c,a,23,a,1,shade+'c9',shade+'66',shade+'05'),
        'M'+(w-12)+' 27Q'+(a-6)+' 22 '+(a-15)+' '+(-y+7)+'Q'+(a-11)+' '+b+' '+(w+10)+' 7Z')
      brush(c,'#ffe9bd35',1.03,a-20,7-y,a-13,b,w-8,22)
      brush(c,shade+'bb',.78,a-11,9-y*.45,a,20,w-6,17)
      brush(c,'#fff8c326',1.23,-12,20,w*.19,25,w*.57,18)
      if(k>.2){
        brush(c,'#130f1852',2,w-19,16,w-18-b*.47,11,w-22+b*.48,3)
        brush(c,'#fff5be42',.84,w-17,17,w-15-b*.47,12,w-21+b*.48,3)
      }
      c.restore()
    }
    local(c,w*.264,-1,.54,-1.2,()=>stitch(c,d,1.18))
    // Double seam at the shoulder and a narrow spliced gusset over the forearm.
    brush(c,edge+'85',1.1,2,-26,-11,0,0,27)
    for(let j=0;j<18;j++){
      let v=j*2.5-20,x=(v*v)*.011-3.5
      line(c,'#e3cc9082',.6,x,v,x+v*.031,v+1.06)
    }
    rect(c,grad(c,2,-30,1,30,'#110d2033','#ffe7a510','#ae732000','#20102249'),-26,-31,w+54,63)
    c.restore()
    brush(c,'#fee9af55',.9,-19,-13,-10,-31,10,-26)
    if(p.far){
     c.save();c.clip(m);c.globalAlpha=.24+.64*p.bank
     rect(c,grad(c,-18,19,w+8,-12,'#120e21e3','#241324a3','#2c101445','#56281e00'),-28,-34,w+58,66)
     c.restore()
    }
   })
 }
 function furLayer(d){
   const h=hues[d]
   return plate('armFur:'+d,98,48,3,c=>{
    const r=rng(7231+d)
    for(let i=0;i<1420;i++){
      const u=r()*97-3,v=r()*47-23.5,q=r(),len=(1.9+5*q)*(u>59?.69:1)
      const twist=sin(.09*u+.21*v)*.5-v*.072
      const col=i%7===1?h[2]+'31':i%4===0?'#1b141a31':i%2?h[4]+'37':h[0]+'2c'
      brush(c,col,.14+.57*q,u,24+v,u+len*.41,24+v+.56*twist+cos(.13*v)*.26,u+len,24+v+twist)
    }
   })
 }
 function forearm(c,d,p,s){
   const h=hues[d],dark=d===1||d===3,linen=d===5
   const L=hypot(p.wrist[0]-p.bend[0],p.wrist[1]-p.bend[1])
   const g=dark?['#c29a75','#745340','#4f352c','#291d25']:h
   const a=d===0?['#ffdc91','#d78034','#ad5423','#66351c']:g
   local(c,...p.bend,1,p.b,()=>{
    c.scale(1,s*(p.turn===1?1:-1))
    const w=L*.24,m=L*.63
    const shaft='M-1 -17C'+w+' -19 '+m+' -13 '+L+' -10Q'+(L+9)+' -9 '+(L+9)+' 0Q'+(L+9)+' 10 '+L+' 10C'+m+' 11 '+(w+5)+' 20 -2 17Q-14 1 -1 -17Z'
    const form=path(c,grad(c,0,-15,1,16,a[1],a[0],a[1],a[2],a[3]),shaft,a[3]+'97',.72)
    c.save();c.clip(form)
    rect(c,grad(c,11,1,L,0,'#180e18bb','#2a142321',dark?'#2a192b47':'#ffebbc11',dark?'#271617ad':'#ffeec436'),0,-23,L+15,46)
    if(d===0||d===4){
      for(let i of [0,1]){
        const k=w+4+L*.24*i
        local(c,k,-1,1,-.16+i*.06,()=>{
         path(c,grad(c,0,-14,3,3,a[3]+'ce',a[2]+'af',a[1]+'00'),'M-7 -19Q-4 -7 5 -1L3 -6L9 -3Q4 -8 4 -19Z')
         path(c,grad(c,0,13,2,1,a[3]+'d0',a[2]+'92',a[1]+'00'),'M-7 21Q-7 14 7 4L4 9L11 5Q7 10 6 20Z')
        })
      }
    }
    if(linen)rect(c,grad(c,0,-14,0,14,'#fffef38c','#fffefa10','#8455454c'),0,-18,L+10,40)
    const root=dark?'#795844':d===0?'#f5bc73':h[1]
    rect(c,grad(c,L-25,0,L+7,0,root+'00',root+'28',root+'bb',root+'ec'),-15,-24,L+35,47)
    c.drawImage(furLayer(d),-4,-22,L+20,44)
    rect(c,grad(c,w,-18,w,17,'#211d301e','#ffe6c021','#e7a75100','#150e1a73'),-15,-24,L+35,46)
    c.restore()
    for(let j=0;j<54;j++){
      const f=(j*.7393)%1,y=(16-6*f)*(j%2?1:-1),u=7+(L-6)*f
      const wisps=d===0?1:.54+.43*cos(31*j)
      brush(c,j%2?h[4]+(d===0?'55':'43'):a[2]+'69',.49,u,y*.85,u+2.2,y*(.85+.16*wisps),u+3.19+1.24*wisps,y*.953-.46*wisps)
    }
    cuff(c,d,L,s,p)
   })
 }
 function cuff(c,d,L,s,p){
    const h=hues[d],cuff=min(16,L*.31),outer=h[6],t=h[5]
    // The cuff's opening is foreshortened when the wrist turns toward the lens.
    const k=3.3+6.8*sqrt(max(0,1-(L/p.lengths[1])**2))
    const rim=cuff-1
    oval(c,halo(c,rim+1,3,23,'#1c0a15aa','#1a101947','#190f1200'),rim+1,3,26,24)
    const q=new Path2D()
    q.moveTo(-15,-10);q.quadraticCurveTo(-11,-23,0,-21)
    q.quadraticCurveTo(9,-24,rim,-20)
    q.bezierCurveTo(rim-k,-16,rim-k,16,rim,20)
    q.quadraticCurveTo(1,24,-10,19)
    q.quadraticCurveTo(-25,10,-15,-10);q.closePath()
    path(c,grad(c,0,-22,0,22,outer,t,t,outer,outer),q)
    c.save();c.clip(q);c.drawImage(silk(d),-27,-26,76,55)
    for(let [v,ink,w] of [[-14,'#140c1b8c',3.3],[-10,'#e8c778',1],[-8,'#311810',1.1],[-6,'#be873c',1.68],[-1,outer,4.2],[0,'#ffd997',1.1]]){
      brush(c,ink,w,rim+v,-21,rim+v-k,-15,rim+v-k,16,rim+v,21)
    }
    for(let j=0;j<12;j++){
      let y=-15+2.6*j,x=rim-.68*k-3+(y*y)*k*.00113
      line(c,'#f7e2b68e',.69,x,y,x+.06,y+.98)
    }
    c.restore()
    brush(c,'#eee09e7c',.96,-10,-18,-5,-23,rim,-20)
    brush(c,'#27141dad',.88,-9,19,1,23,rim,20)
    bronze(c,rim-k*.76-9,1.3,3.16)
 }
 function arm(c,p,d,upper=false){
    const s=d===0?1:d===5?.86:d===4?.94:.90
    if(d===2){wing(c,p,upper?'upper':'whole');return}
    sleeve(c,d,p,s)
    local(c,...p.bend,1,0,()=>oval(c,halo(c,0,4,24,'#1f1122be','#2313224e','#1d121600'),0,4,24,24))
    forearm(c,d,p,s)
 }
 // A palm has its own joint. The finger bases stay together while the tips
 // open before contact and curl one after another around the edge of the paper.
 // Beneath the paper the palm turns up. The fingers overlap in depth as we
 // see them edge-on. The short inside toe climbs the paper while the longest
 // two remain under the fold. Keep the fur direction continuous through W.
 function cradle(c,d,p,v,coat,mid,shine,edge){
   const g=p.shape,b=p.spread,r=p.cup,dark=d===1||d===3,slender=d===1
   const rim=dark?'#cb9b71':d===5?'#fff7de':'#ffebb3'
   const pad=dark?['#b68869','#7a5345','#543632']:d===5?['#ffdbbc','#c88675','#975844']:['#f5c18e','#b97755','#623629']
   const tuft=furLayer(d)
   const H=10.9-r*1.1+b*.71
   const body=new Path2D()
   body.moveTo(-v-7.5,-4.2)
   body.bezierCurveTo(-v-4.1,-11.3,-5,-H-1.89,1,-H)
   body.bezierCurveTo(5.1,-H+.8,11.2,-6,12.2,1.72)
   body.bezierCurveTo(13,6.4,8,11.8,1,12-r)
   body.bezierCurveTo(-7,13.4-r,-v-3.5,10.3,-v-7.5,4.7)
   body.quadraticCurveTo(-v-10,0,-v-7.5,-4.2)
   c.save();c.clip(body)
   const palm=plate('raised palm '+d,52,36,3.4,k=>{
     k.translate(33,18)
     rect(k,grad(k,0,-12,1,13,mid,shine,coat,coat,mid,edge),-33,-17,52,34)
     k.globalAlpha=.79;k.drawImage(tuft,-34,-17,56,35);k.globalAlpha=1
     brush(k,shine+'67',1,-19,7,-6,12,4,11)
     k.globalCompositeOperation='destination-in'
     rect(k,grad(k,-32,0,-19,0,'#ffffff00','#ffffff41','#ffffffad','#fffffff4','#ffffff'),-33,-18,52,36)
   })
   c.drawImage(palm,-v-10,-18,v+28,36)
   if(r>0){
     c.globalAlpha=.48*r
     oval(c,halo(c,1,-6,13,pad[1],pad[2]+'b1',pad[2]+'00'),1,-6,14,9)
     oval(c,grad(c,-3,-9,-3,.1,pad[2],pad[0],pad[1]),-.1,-5.1,6.6,3.8,.12)
     c.globalAlpha=1
   }
   c.restore()
   for(let j=0;j<32;j++){
     const x=-v-8.4+(j%7)*1.21,y=-9.1+j*.59
     brush(c,j%3?shine+'5c':mid+'61',.46,x,y*.91,x+4,y,x+9.8,y*.94)
   }
   if(g>0){
     c.save();c.globalAlpha=.6*g
     oval(c,halo(c,1,-6,16,'#29100ee0','#2810144a','#390c1700'),0,-5,18,15)
     c.restore()
   }
   const count=slender?4:3
   for(let j=0;j<count;j++){
     const q=j/(count-1),f=1-(1.72*q-.8)**2
     const curl=ease(g,.018+q*.155,.82+q*.165)
     const y=mix((q-.5)*15.4,-.22+q*7.27,r)-.45*curl
     const x=-.86+f*2.34+2.82*r*(1-q)
     const len=(slender?11.6:10.7)+2.75*f+.46*b+r*(2.35-2.83*q)-.91*curl
     const h=(slender?3.65:4.7)+.76*f-.58*r
     const rise=-(2.08+1.94*q)*curl
     const angle=(q-.5)*(.413+.54*b)*(1-.65*r)+r*(.082-.13*q)+.09*b
     local(c,x,y,1,angle,()=>{
       const l=len,w=h
       const form=new Path2D()
       form.moveTo(-6,-w*.63)
       form.bezierCurveTo(-1,-w-1.4,3.2,-w-.83,l*.57,-w+.05)
       form.bezierCurveTo(l*.83,-w+rise,l-1.4,-w+rise,l+.46,rise-.53)
       form.bezierCurveTo(l+1.26,rise+w*.8,l*.8,w+rise*.24,l*.63,w)
       form.bezierCurveTo(l*.3,w+1.3,-3,w+.84,-6,w*.46)
       form.quadraticCurveTo(-8,0,-6,-w*.63)
       path(c,grad(c,0,-w+rise*.56,1,w+.6,mid,shine,coat,mid),form)
       c.save();c.clip(form)
       rect(c,grad(c,-5,0,l,0,coat+'ed',coat+'11',shine+'35',mid+'25',rim+'5e'),-8,-12,34,23)
       c.globalAlpha=.7;c.drawImage(tuft,-9,-9,36,21);c.globalAlpha=1
       if(r>0){
         c.globalAlpha=r*(.78-q*.38)
         oval(c,grad(c,l-5,-w-2,l-5,.2,pad[2],pad[1],pad[0]),l-4.4,-w+rise*.67,4.25,2.2,-.12-.27*curl)
         c.globalAlpha=1
       }
       c.restore()
       brush(c,edge+'c0',.86,-1.36,w*.83,l*.33,w+1.13,l*.94,w+.74*rise,l+.5,rise+.08)
       brush(c,rim+'62',.48,.3,-w*.89,l*.47,-w-.18,l-.73,-w+rise+1.21)
       brush(c,edge+'39',.43,.32*l,-.7*w,.56*l,-.1+.12*rise,.55*l,.71*w)
       if(dark){
         const k=l+.35
         path(c,grad(c,k-2,rise-3,k+1,rise+1,'#f2d4a3','#ad8356','#412727'),
            'M'+(k-2.92)+' '+(rise-.88)+'Q'+(k-.45)+' '+(rise-.73)+' '+(k+1.17)+' '+(rise-2.35*curl+.65)+'Q'+(k-.42)+' '+(rise+2.18)+' '+(k-2.49)+' '+(rise+.94)+'Z',edge+'ab',.47)
       }
     })
   }
   // The inside digit follows the side of the wrapper. Its base stays
   // on the same plane as the metacarpals through the roll.
   const x=-7.02+1.65*g,y=-6.17+.78*r
   local(c,x,y,1,-.20-.40*b-.4*r+.34*g,()=>{
      oval(c,halo(c,4,3,11,edge+'9a',edge+'00'),5,2,12,9)
      const form=path(c,grad(c,0,-4.52,0,5,shine,coat,mid),'M-7 -.5Q-2 -4.8 3 -4.76C9 -5.9 13 -3.9 13 0C13 3.6 9.5 4.8 5 4.8Q-2 4.3 -7 -.5Z')
      c.save();c.clip(form);c.globalAlpha=.64;c.drawImage(tuft,-10,-9,29,18);c.restore()
      brush(c,edge+'c1',.86,1.3,3.14,6,5.37,12.83,4.3,12.96,-.6)
      brush(c,rim+'96',.68,-3,-3,3,-5.3,9,-4.1)
      if(dark)path(c,grad(c,10,-2,13,1,'#e1b077','#835536','#442221'),'M10 -2Q13 -3 15 0Q12 -1 10 -.3Z')
   })
 }
 function paw(c,d,p,role){
   const h=hues[d],dark=d===1||d===3
   const coat=dark?'#795844':d===0?'#f5bc73':h[1],mid=dark?'#4d332a':d===0?'#c77839':h[2]
   const shine=dark?'#c1936a':d===0?'#ffe2ad':h[4],edge=dark?'#241921':h[3]
   const g=p.shape,b=p.spread,fold=p.fold||0,under=role==='base',rest=role==='brace'
   const r=d===5?.91:d===0?1.04:.96,s=p.turn
   const bridge=hypot(p.wrist[0]-p.end[0],p.wrist[1]-p.end[1])
   local(c,...p.end,1,p.hand,()=>{
     c.scale(1,s*r)
     if(d===2){primaries(c,bridge,g,b,under,fold,p.cup||0);return}
     if(under){cradle(c,d,p,bridge,coat,mid,shine,edge);return}
     if(g>0){
       c.save();c.globalAlpha=g*(under?.53:.73)
       oval(c,halo(c,1,3,18,'#27090fd7','#3912176a','#40131300'),0,4,20,17)
       c.restore()
     }
     const v=bridge,D=1.2*g-.69*b,H=11+.72*b+.38*D
     // The carpus sweeps into the metacarpals before individual toes appear.
     // Each feathered root is tucked inside the preceding forearm silhouette.
     const palm=new Path2D()
     palm.moveTo(-v-5,-4.5)
     palm.bezierCurveTo(-v+2,-11,-6,-H-2,1,-H)
     palm.bezierCurveTo(15,-11,16,9,4,11.7)
     palm.bezierCurveTo(-3,14.8,-v+1,10,-v-5,5.2)
     palm.quadraticCurveTo(-v-9,0,-v-5,-4.5)
     const root=plate('metacarpus:'+d,46,34,3.35,k=>{
       k.translate(31,17)
       rect(k,grad(k,-2,-14,0,13,mid,shine,coat,mid,edge),-31,-17,46,34)
       oval(k,halo(k,-2,-1,14,shine+'b1',shine+'00'),-2,-1,15,15)
       k.globalAlpha=.73;k.drawImage(furLayer(d),-31,-17,53,34);k.globalAlpha=1
       // Fade every layer of the coat before compositing over the wrist.
       k.globalCompositeOperation='destination-in'
       rect(k,grad(k,-30,0,-13.5,0,'#ffffff00','#ffffff1e','#ffffff91','#fffffff1','#ffffff'),-31,-17,46,34)
     })
     c.save();c.clip(palm);c.drawImage(root,-v-8,-17,v+23,34);c.restore()
     for(let i=0;i<19;i++){
       const x=-v-5+(i%5)*1.29,y=-9+i*.964
       brush(c,i%3?shine+'3f':mid+'47',.38,x,y*.89,x+3,y*.93,x+7.56,y*1.06)
     }
     if(role==='buyer'){
       for(let i=0;i<46;i++){
         const y=(i*.997)%17.4-8.7,x=-.69*v+i*2.71%8.78
         brush(c,i%4?coat+'68':shine+'48',.41,x-4.7,y*.96,x-.46,y*.98,x+3.23+.67*sin(i),y*.93+.57*cos(i))
       }
     }
     const digits=d===1?4:3
     const innerLight=d===0?'#fff2cf':shine
     // The far digit is occluded in three-quarter view. Pads compress against paper.
     for(let j=digits-1;j>=0;j--){
       const q=j/(digits-1),t=q-.5,f=1-Math.pow(t*1.7,2)
       const curl=ease(g,.04+q*.17,.89+q*.085),roll=under?-1:1
       const x=1.6+2.8*f-.4*q-1.3*curl-1.09*fold,y=t*(15.1-1.6*curl+1.1*b)
       const radius=(digits===3?4.88:3.88)+.61*f+.43*curl
       const len=(d===1?9.2:8.6)+2.9*f-2.54*curl+b*1.83-(3.66-1.94*curl)*fold
       local(c,x,y,1,t*(.29+.51*b-.22*curl)+roll*(.14*curl-.08*b+.073),()=>{
         const w=radius,h=roll*curl*1.76
         const toe=new Path2D()
         toe.moveTo(-4.4,-w*.76)
         toe.bezierCurveTo(.8,-w-.84,len+.47,-w-1+h,len+.35,h+.1)
         toe.bezierCurveTo(len+.29,w+.36+h,len*.34,w+1.1,-4,w*.83)
         toe.quadraticCurveTo(-7,.13,-4.4,-w*.76)
         path(c,grad(c,.46,-w,1.22,w,shine,dark?coat:shine,coat,mid),toe)
         c.save();c.clip(toe)
         rect(c,grad(c,-5,0,len,0,coat+'bd',shine+'13',innerLight+'79',edge+'52'),-7,-9,27,18)
         c.globalAlpha=.53;c.drawImage(furLayer(d),-8,-9,30,19)
         c.restore()
         brush(c,edge+'9d',.88,0,w*.84,len*.52,w+.93,len+.17,w+h,len-.04,h+.09)
         brush(c,'#fff4d59a',.68,.3,-w*.89,len*.55,-w-.12,len-.38,-1.37+h)
         if(dark){
            const tip=len+(1-curl)*.86-fold*.68
            path(c,grad(c,0,-1,0,3,'#ecd1a4','#805e49','#321722'),'M'+(len-1.76)+' '+(h-.91)+'Q'+(tip+1.49)+' '+(h-.07)+' '+(tip+.6)+' '+(h+1.9)+'Q'+(len-.38)+' '+(h+.43)+' '+(len-1.89)+' '+(h+.71)+'Z','#38241a9a',.36)
         }
       })
     }
     // The inside thumb is partly hidden on the table. The first web opens
     // during approach, then the pad settles over the side of the binding.
     let visibility=rest?.63:role==='seller'?.37+.63*max(g,b):.87+.13*g
     const thumb=under?.13:-.19
     local(c,-5.42+4*g,-7.1-2*visibility-b*1.53,visibility,thumb-.13-.52*b+.67*g-.17*fold,()=>{
       oval(c,halo(c,4,3,8,edge+'89',edge+'00'),4,3,9,9)
       const form=path(c,grad(c,-1,-4,2,6,shine,coat,mid),'M-8 -1Q-5 -5 4 -4C12 -4 10 4 4 4Q-3 5 -8 -1Z')
       c.save();c.clip(form);c.globalAlpha=.62;c.drawImage(furLayer(d),-11,-6,29,14);c.restore()
       brush(c,edge+'bf',.77,-2,3.13,5,4.9,9.8,2.58,8.15,-1.54)
       brush(c,'#ffe7b89a',.67,-4,-3,2,-5,5,-3.3)
     })
   })
 }
 // Individual flight feathers sit beneath curved rows of greater and lesser
 // coverts. Grain runs outward from the rachis. Layers overlap through flexion.
 function vane(c,x,y,L,width,a,pattern=0,shade=0,reverse=1){
    const tile=plate('flight:'+pattern+':'+shade,64,24,3.9,k=>{
      const r=rng(205+pattern*391+shade*11)
      k.translate(8,12)
      const t=pattern%2?1:-1,v=t*(1.08+r()*2.06)
      const feather=pattern<3?'M-4 -.5C2 -11 29 -11 51 '+(v-1)+'Q54 '+v+' 50 '+(v+1)+'C24 9 7 11 -4 -.5Z':
       'M-4 -.5C5 -11 43 -12 50 '+(v-2)+'Q56 '+v+' 49 '+(v+2)+'C38 9 9 12 -4 -.5Z'
      const inks=[
       ['#0b1726','#324d65','#203448','#142339','#091827'],
       ['#152039','#497290','#2e586e','#192a40','#101e2f'],
       ['#152739','#627d8a','#3c6178','#213449','#192838'],
       ['#254558','#88a4a8','#508394','#254658','#16263d']
      ][shade]
      const m=path(k,grad(k,4,-8,3,9,...inks),feather,'#0e1b2747',.63)
      k.save();k.clip(m)
      rect(k,grad(k,-2,2,46,2,'#0f1827ce','#0d233843','#56818d04','#a7c3b112','#a9ccbd31'),-6,-11,61,22)
      path(k,grad(k,10,-9,10,3,'#a9efef78','#7cbacc1e','#487b9300'),'M5 -.4Q18 -15 52 '+v+'Q31 -3 5 -.4Z')
      for(let i=0;i<64;i++){
        const u=r()*48,b=(i%2?1:-1),q=v*(u/50)**2
        const gap=2+u*.092+r()*7,edge=q+b*(9-u*.055)
        brush(k,i%7===0?'#aecbb448':i%3===0?'#d3f5ff32':'#0e1c2839',.22+r()*.37,u,q+1.2*b,u+2,q+3*b,u+gap,edge)
      }
      brush(k,'#111e2c71',1.02,-1,.9,19,-1,51,v+.14)
      brush(k,shade===3?'#d6f7db74':'#b4d2c968',.6,1,-.45,21,-1.17,49,v-.49)
      brush(k,'#b4dce053',.75,15,-7.7,37,-8,50,v-2)
      brush(k,'#d6f8d241',.58,18,8,40,5,50,v+.6)
      k.restore()
    })
    local(c,x,y,1,a,()=>{
      c.scale(L/50,reverse*width/8)
      c.drawImage(tile,-8,-12,64,24)
    })
 }
 function primaries(c,L,g,b,under,fold,roll){
   const side=under?-1:1
   // A fan opening before arrival, then folding around opposite paper faces.
   const fan=.68+.32*b-.17*g
   for(let j=6;j>=0;j--){
     const q=(j-3)*side,y=q*(2.62+.32*b-.24*g)
     const len=18.5-.89*q*q-3.6*g+1.14*b+.54*q-fold*(6.8-2.6*g)+roll*(1.31-.83*q)
     vane(c,-L-8.5,y,L+8.5+len,4.5+(.54-.13*abs(q)),q*.062*fan+(under?-.084:-.036)*g-.14*roll,j%3,j>=4?0:1,side)
   }
   for(let j=0;j<6;j++){
     const q=(j-2.5)*side
     vane(c,-L-10,q*(3.5-.4*roll),L+13-.65*q*q+2*b-2*fold,4.25+g*.3,.073*q*fan+(under?-.135:-.079)*g-.096*roll,3+(j%3),j===3?2:1,side)
   }
   for(let j=0;j<4;j++){
     const q=(j-1.5)
     vane(c,-L-11,q*4.54,L+3.6-.8*q*q,4.86,.068*q,4+j%2,j===2?3:2,side)
   }
 }
 function wing(c,p,section){
   const [x,y]=p.bend
   for(const [a,b] of [[p.start,p.bend],[p.bend,p.wrist]]){
    const size=hypot(b[0]-a[0],b[1]-a[1]),base=a===p.start
    if(section==='tip'&&base||section==='upper'&&!base)continue
    const wing=plate(base?'scapulars':'secondary coverts',125,85,3.1,k=>{
      const r=rng(base?518:91)
      k.translate(30,42);k.scale(1,base?1:.78)
      const outer='M-18 -8C-20 -26 10 -38 35 -30Q62 -24 81 -10L81 14Q54 25 23 30Q-12 31 -18 -8Z'
      const root=path(k,grad(k,1,-26,10,29,'#0e192b','#3a5e73','#30546b','#122332','#14273c'),outer,'#162735',.94)
      k.save();k.clip(root)
      rect(k,grad(k,-8,1,57,0,'#102133dc','#2445680a','#8cbaca12','#0e162b82'),-24,-34,106,73)
      k.restore()
      for(let i=0;i<10;i++){
        const q=i-4.5
        vane(k,8+q,4.91*q,70+q*1.51-abs(q)*1.87,7.23,-q*.043+.084,i%3,i<4?1:0)
      }
      for(let layer=0;layer<4;layer++){
        let start=[18,8,.8,-6][layer],n=[9,10,10,9][layer],l=[49,42,34,25][layer]
        for(let j=0;j<n;j++){
          const v=j/(n-1)-.5,u=start+abs(v)*12+2.17*r(),shift=v*4
          const yy=v*(layer<2?49:45.6)-(layer===3?2:0)
          vane(k,u,yy,l-.015*yy*yy+2*r(),5.3+1.09*r(),-.036*shift-.011*yy+.07*r()-.067,3+j%3,j>7?0:j===2&&layer>0?3:layer>1?1:2)
        }
      }
      // Short rounded shoulder plumage conceals the roots at different depths.
      k.save();k.clip(root)
      rect(k,grad(k,-14,0,31,0,'#0c1b2cf0','#182d42a2','#18314917','#24465c00'),-28,-39,67,78)
      for(let j=0;j<170;j++){
        let v=r()*56-28,x=r()*27-18+.012*v*v
        brush(k,j%3?'#cddaec4f':'#0a213694',.38+.61*r(),x,v,x+4,v+1.5,x+6.6,v-.13*v)
      }
      rect(k,grad(k,5,-32,7,33,'#a3dfde51','#2857820c','#24568100','#100f22ad'),-25,-40,117,80)
      k.restore()
      brush(k,'#a3cdcf9e',1.17,-16,-12,-9,-31,25,-34,40,-27)
      for(let i=0;i<5;i++)dew(k,4+r()*29,r()*33-22,.7+r()*1.04)
    })
    local(c,...a,1,atan2(b[1]-a[1],b[0]-a[0]),()=>{c.scale(size/72,1);c.drawImage(wing,-30,-42,125,85)})
   }
   if(section==='upper')return
   const turn=atan2(sin(p.b-p.a),cos(p.b-p.a))
   const angle=p.a+turn*.72
   const curve=plate('swift-elbow',84,70,3,k=>{
     k.translate(34,35)
     for(let layer=0;layer<4;layer++)for(let j=0;j<8-layer;j++){
       let v=(j-(7-layer)*.5)*5.06,u=-4-layer*5.8+abs(v)*.21
       const w=39-abs(v)*.62-layer*3.44
       vane(k,u,v,w,6.2+.22*layer,-v*.0078,3+j%3,(j<2?2:j>5?0:1),-1)
     }
   })
   local(c,x,y,.978,angle,()=>{
      c.scale(1,turn>0?1:-1)
      c.drawImage(curve,-34,-35,84,70)
      oval(c,halo(c,-7,-9,28,'#acd5da25','#37647e18','#0b183800'),-4,-3,34,27)
   })
 }
 function foot(c,d,x,side){
   const h=hues[d],dark=d===1||d===3
   const sole=plate('foot'+d,104,73,2.5,k=>{
     k.translate(54,61)
     const r=rng(618+d),fore=dark?'#36261f':h[2],toe=dark?'#956c50':h[4]
     const form=path(k,grad(k,-1,-38,-2,0,dark?'#6c503e':h[1],toe,fore,h[3]),'M-9 -33Q-4 -40 9 -31Q14 -27 18 -20Q27 -9 21 -4Q14 0 -9 -1L-32 -1Q-38 -14 -19 -20Q-13 -21 -9 -33Z',h[3]+'57',.62)
     k.save();k.clip(form)
     for(let i=0;i<316;i++){
       const x=53*r()-28,y=-10-36*r()
       line(k,i%3?toe+'67':'#23131536',.2+r()*.84,x,y,x-3,y+5)
     }
     rect(k,grad(k,-3,-34,4,-6,'#27152873','#280e1a00','#210d1200'),-49,-43,96,48)
     k.restore()
     // Break up the top of the hock with tufts pointing down over the instep.
     for(let j=0;j<153;j++){
       const t=r()*1.6+.91,x=cos(t)*13-1,y=-23-11*sin(t)
       brush(k,(j%2?(dark?'#6a4b3c':h[2])+'77':toe+'75'),.18+.53*r(),x-3,y-1.6,x-3.12,y+1.43,x-3+r()*2,y+2+r()*6)
     }
     const count=d===1?5:4
     for(let i=0;i<count;i++){
       const u=-28+i*9.6,v=-8+(i%2)*.4
       oval(k,grad(k,u,v-8,u,v+9,toe,dark?'#614734':h[1],fore,h[3]),u,v,8.1,7.9,-.2)
       for(let j=0;j<22;j++){
         const x=u-3+7*r(),y=v-5+6*r()
         line(k,j%2?toe+'72':'#341b1940',.54,x,y,x-2,y+1.9)
       }
       brush(k,h[3],1.03,u+6.3,-13,u+4.2,-8,u+7.65,-2)
       if(dark)line(k,'#2c211f',1.47,u-5,-6,u-8,-2.65)
     }
   })
   local(c,x,520,1,0,()=>{c.scale(side===1?.96:1,1);c.drawImage(sole,-54,-61,104,73)})
 }
 function couture(k,d,id){
   const h=hues[d]
   // The pocket contents sit under its turned seam. Each keepsake returns
   // as the matching stationery on the day's page of the sailing log.
   if(d===1||d===4){
     const paper=d===1?'#ffe4ae':'#a8ddcc'
     local(k,d===1?7:13,66,1,d===1?-.27:.18,()=>{
       rect(k,'#34202392',-21,-14,40,31,1.8)
       rect(k,grad(k,-16,-15,17,9,'#ba8351',paper,'#d49f5d'),-21,-16,39,27,1.3)
       line(k,'#974c27',.74,-19,-14,-4,-3,17,-14)
       if(d===1){
         seal(k,-2,-5,4.42);brush(k,'#6f6f4a',.61,-18,6,-15,-1,-8,3)
       }else for(let j=0;j<7;j++)line(k,'#3d6156a8',.94,-14+j*4,-10,-14+j*4,-4+j%3)
     })
     if(d===1){
       path(k,grad(k,-46,65,39,118,'#49312a','#9d5734','#693623','#39201d'),'M-49 68Q-6 63 44 59L43 115Q6 133 -45 115Z','#34201b',1.16)
       path(k,grad(k,0,61,9,103,'#884124','#ca8650','#85402b'),'M-48 68Q-1 68 44 59L42 86Q11 105 -47 94Z','#472116',1.39)
       for(let i=0;i<27;i++){
         let x=-43+3.11*i,y=93-.073*x-.0031*x*x
         line(k,'#f6d897da',.69,x,y,x+1.44,y-.15)
       }
       rect(k,'#4a251b',-7,81,14,29,4)
       rect(k,grad(k,-6,80,6,85,'#b87830','#ffd783','#af671b'),-6.1,92,12.8,10.22,2.4)
       line(k,'#733b21',1.5,0,96,-.7,100)
       local(k,-29,80,.45,0,()=>stitch(k,3))
       return
     }
   }
   if(d!==2){
    const color=d===3?'#ffe5a6':d===5?'#f1b6c4':'#c6dbb2'
    if(d===3||d===5||d===4){
      for(let j=-3;j<4;j++){
       const x=j*10,y=113-x*x*.009
       brush(k,color+'b1',.77,x-5,y,x,y+8,x+5,y)
       brush(k,color+'6b',.54,x-5,y-3,x,y+5,x+5,y-3)
       oval(k,color+'a6',x,y+1,.95,.95)
      }
    }
    path(k,grad(k,-44,52,47,48,h[6],h[5],h[6]),'M-44 73L38 61L38 74Q1 76 -41 86Z','#eac48eaa',.71)
    local(k,1,91,1,0,()=>stitch(k,d,1.25))
    if(d===5||d===3)floret(k,-18,95,6.18,color,'#f5b854',.24)
   }
 }
 function fichu(k,d,id){
   const h=hues[d],r=rng(651+d)
   const dye=[
    ['#0a3432','#188370','#b0d689'],['#12283f','#326275','#9bc3b7'],
    ['#a45516','#e09c30','#fbe6a6'],['#194854','#489d8c','#acc46e'],
    ['#65182e','#b53236','#ee9052'],['#88304e','#c76277','#efb99a']
   ][d]
   if(d===1){
     path(k,grad(k,-40,55,49,30,'#351d19','#a24e27','#693420','#361f1f'),
       'M-47 69L29 -10L50 1L-32 74Z','#3d1c18',1.36)
     for(let i=0;i<25;i++){
       let x=-43+3.15*i
       line(k,'#f4c6839c',.83,x,28-x,x+1.7,26.3-x)
       line(k,'#ffda888e',.84,x+9,37-x,x+10.7,35.3-x)
     }
     local(k,-18,52,1,-.77,()=>{
       rect(k,'#462117',-9,-11,18,22,3)
       rect(k,grad(k,-9,-3,9,4,'#995621','#ffe699','#9e5c1d'),-8,-10,16,20,2.3)
       rect(k,'#78391c',-5,-7,10,14,1.6);bronze(k,-3,1,1.68)
     })
   }
   if(d===3||d===4){
     path(k,grad(k,0,8,40,98,...dye),'M-25 9Q-10 64 43 78L36 91Q-15 64 -39 15Z','#512d2185',1)
     brush(k,'#ffdc91c4',1.26,-31,13,-10,59,40,84)
     for(let j=0;j<8;j++)floret(k,-24+j*7,24+77*(1-(1-j/10)**1.56),2.32,'#dcbd62ae','#ffe9bd')
   }
   // Folded kerchiefs with a return, an embroidered selvedge and a cast shadow.
   let neck=d===2?'M-52 2Q-42 16 -4 18Q40 16 54 -5Q45 47 -6 67Q-51 45 -52 2Z':
       d===5?'M-52 3Q0 18 59 0Q52 31 14 47L0 34L-20 49Q-48 40 -52 3Z':
       d===4?'M-52 1Q0 23 59 1Q37 34 19 39L-2 59L-33 41Z':
       'M-52 0Q-7 19 56 -5L52 14Q14 41 -50 21Z'
   k.save();k.translate(3,4.41);path(k,'#170d1a6c',neck);k.restore()
   const tint=d===5?['#c9857c','#fff0ca','#fff4dd']:dye
   let clip=path(k,grad(k,-43,-5,41,58,tint[0],tint[1],tint[2],tint[1],tint[0]),neck,dye[0],1.15)
   k.save();k.clip(clip)
   for(let i=0;i<18;i++){
     const y=-11+i*4.1
     brush(k,i%2?'#2d111953':'#ffdfbb52',i%2?1.78:.92,-58,y,0,y+37,51,y-6)
   }
   k.drawImage(silk(d),-56,-7,120,78)
   for(let j=-4;j<=4;j++){
     let x=j*10
     local(k,x,23-x*x*.004,1,0,()=>{
       if(j%2===0)floret(k,0,2,2.26,'#fff1cbb7','#e89749')
       else line(k,'#f6b77e9e',.9,-1,2,3,1)
     })
   }
   if(d===2)local(k,-6,45,.82,.17,()=>stitch(k,2))
   k.restore()
   brush(k,'#f6d891c9',1.31,-47,12,-18,26,19,26,49,8)
   if(d===0){local(k,8,46,.88,.12,()=>stitch(k,d,1.3));return}
   if(d===4||d===5){
     bow(k,11,31,d===5?.95:.78,.12,d===4?1:0)
     if(d===5)for(let j=0;j<17;j++){
       let x=-32+j*4.6,y=33-x*x*.009
       oval(k,halo(k,x-.93,y-1,3.91,'#fffdd8','#f3c6a6','#9f6a4f'),x,y,2.27,2.43)
     }
   }else if(d===3){
     oval(k,halo(k,11,24,15,'#fff1c5','#9a581c'),13,28,10.62,12.5)
     oval(k,halo(k,10,24,15,'#b1dac0','#479876','#143438'),13,28,9.1,10.89)
     floret(k,13,28,6,'#fff6b4cc','#e2b45d');oval(k,'#fffbdfc0',11,22,3,1.55,-.64)
   }else badge(k,13,25,d===2?.77:1,id===6)
 }
 function mantle(c,d,x,y,bird=false,id=d){
  const h=hues[d],texture=plate('mantle'+id,202,176,2.49,k=>{
   const r=rng(d+56);k.translate(101,20)
   let body='M-45 -5C-76 14 -91 62 -76 103Q-66 140 -16 140Q68 147 79 103Q94 37 44 0Z'
   const p=path(k,halo(k,-28,31,105,h[0],h[1],h[2],h[3]),body,h[3],1.5)
   k.save();k.clip(p);fleece(k,r,0,67,90,82,1900)
   path(k,halo(k,-10,4,132,h[4],h[0],h[1]),'M-44 1Q-11 26 37 2Q52 71 5 117Q-39 94 -44 1Z')
   if(!bird){
    const coat=grad(k,-73,29,63,93,h[6],h[5],h[5],h[6])
    let vest=path(k,coat,'M-78 20Q-49 36 -46 -12L-32 -10Q-32 20 -15 38L29 30L35 -11L51 -7Q45 37 79 26L88 165H-84Z')
    k.save();k.clip(vest)
    for(let j=0;j<115;j++){
      line(k,'#f7e7bb18',.69,-76+j*1.38,0,-46+j*1.38,145)
      line(k,'#170d1d25',.83,-93,j*1.33,72,j*1.33-15)
    }
    // The broad folds are cut on the bias. A stitched hem follows the pocket's curved edge.
    for(let j=0;j<7;j++){
      const x=-59+19*j,y=31+.19*abs(x)
      const bend=x*.91+(j%2?3.5:-3)
      const f=grad(k,x,y,x+1,128,'#160f1a0b','#12091958','#240f212a','#120b1913')
      path(k,f,'M'+x+' '+y+'Q'+bend+' 86 '+(bend-.9)+' 130Q'+(x+11)+' 68 '+x+' '+y+'Z')
      brush(k,'#ffd99621',1.31,x+2,y+5,bend+7,71,bend+3,121)
    }
    rect(k,grad(k,0,36,0,132,'#1c070c84','#230f0c00','#f6c28416','#140c1d61'),-89,0,178,148)
    k.restore()
    for(let j=0;j<30;j++){
      let u=-49+j*3.54
      line(k,'#f7ca90a0',.72,u,51-.106*u,u+1.89,50.8-.106*u)
      line(k,'#210b0f67',.96,u,52.5-.106*u,u+2,52.3-.106*u)
    }
    const pocket='M-44 72L41 60L39 113Q-20 142 -43 111Z'
    path(k,'#27141b85','M-43 74L43 62L42 116Q-17 149 -43 114Z')
    let patch=path(k,grad(k,-23,63,28,129,h[6],h[5],h[5],h[6]),pocket,'#cc904de9',1.1)
    k.save();k.clip(patch)
    for(let j=0;j<58;j++){
      line(k,'#ecc88627',.56,-51+1.82*j,60,-41+1.82*j,139)
      line(k,'#240b152d',.42,-45,57+j*1.45,46,46+j*1.45)
    }
    rect(k,grad(k,1,64,3,81,'#100811bf','#1509102f','#f8a55000'),-43,61,89,23)
    k.restore()
    brush(k,'#ffdda269',1.31,-43,73,2,67,41,61)
    brush(k,'#572615',1.19,-44,77,1,72,41,65)
    for(let j=0;j<23;j++){
      const x=-40+j*3.37
      line(k,'#ffda8fb4',.71,x,73-x*.14,x+1.67,72.75-x*.14)
      const a=(j+.72)/23.68
      const u=-40*(1-a)**2-36*a*(1-a)+36*a*a,v=108*(1-a)**2+277*a*(1-a)+110*a*a
      line(k,'#ffda8fb5',.72,u,v,u+2,v+.8-1.69*a)
    }
    for(let u of [-37,37])bronze(k,u,32,4.3)
    couture(k,d,id)
   }else{
    // A downy, pale throat and an iridescent mantle below the scarf.
    oval(k,halo(k,-6,61,81,'#fce2b5','#c49d7a','#44516a','#1b3346'),-4,57,65,77)
    for(let layer=0;layer<13;layer++){
      const height=134-layer*8.6,offset=layer%2?4.2:0
      for(let j=-8;j<9;j++){
        const x=offset+j*8.01+r()*1.86,dist=abs(x),y=height-.008*x*x+r()*3.1
        const u=clip(.95-(x*x/2704+(y-56)**2/3625))
        if(u<=.12){
         local(k,x,y,1,1.43-.005*x,()=>vane(k,-11,0,18+r()*7,6.12,-.185+r()*.33,3+j%2,dist>54?0:r()>.53?1:2))
         continue
        }
        const base=u>.39?'#efd4b1':'#b59982'
        local(k,x,y,.83+.4*r(),-.016*x,()=>{
         path(k,grad(k,0,-7,1,12,'#45496a',base,'#ecd2b1','#7f6b61'),'M-6 -7Q-6 7 -1 10Q7 7 5 -7Z')
         brush(k,'#ffeec990',.61,0,-3,.24,3,-1,8.7)
         for(let i=0;i<9;i++){
           const u=r()*10-5
           line(k,i%2?'#79422259':'#ffeec97b',.49,u,.11,u*.68,5.5+r()*3.54)
         }
        })
      }
    }
    rect(k,halo(k,-24,83,117,'#c9e5d722','#6385aa18','#16294366','#08162ab8'),-97,-18,194,166)
    for(let i=0;i<2600;i++){
      const u=176*r()-88,v=r()*156-10,a=abs(u)<34&&v<98
      brush(k,a?i%2?'#fcf4d243':'#743d1924':i%2?'#e2f2fb36':'#060f2d57',.34+r()*.71,u,v,u-.036*u,v+3.4,u-.075*u+2*r(),v+4.2+r()*3)
    }
   }
   k.restore()
   fichu(k,d,id)
  })
  c.drawImage(texture,x-101,y-20,202,bird||d===0?176:154)
 }
 function tail(c,d,x,y,t,trail){
  const h=hues[d],r=rng(511+d)
  local(c,x+46,y-18,1,.042*sin(t*2.29)+trail,()=>{
   if(d===5){oval(c,halo(c,34,-14,42,'#fffdf7','#e7d3b7','#ab785c'),37,-20,32,32);fringe(c,r,37,-20,31,31,0,'#fff4d9','#e7d3b7');return}
   if(d===2){
    for(let i=0;i<7;i++) {
     const a=(i-3)*.041,w=62+7.38*(i-3)**2
     local(c,-3,(i-3)*1.8,1,a,()=>{
       const ink=grad(c,0,-6,0,7,h[3],h[1],h[3])
       path(c,ink,'M-26 -6Q42 -9 '+w+' 2Q40 7 -19 6Z','#172538',.8)
       brush(c,'#afc8d15d',.77,5,-1.2,w*.63,-.25,w-3,1.75)
       for(let j=0;j<43;j++){
         const a=r()*.73+.23,l=w*a
         line(c,j%2?'#deffef42':'#0d1d2c57',.52,l,-1+a*2.1,l+12-11*a,1+(j%2?1:-1)*6.3*(1-a))
       }
     })
    }
    return
   }
   const plume=plate('plume'+d,200,157,2.4,c=>{
   c.translate(70,103)
   const fox=d===3
   let shape=fox?'M-67 -22C-14 -18 18 2 61 -36Q85 -58 90 -89Q109 -69 110 -47L114 -50L112 -32Q111 -19 94 1Q46 44 -48 15Z':'M-58 -27C36 4 38 -87 82 -92C128 -98 122 13 20 23C-19 28 -39 14 -64 0Z'
   let mask=path(c,grad(c,13,-23,106,29,h[0],h[1],h[2],h[3]),shape,h[3],1.08)
   c.save();c.clip(mask)
   if(fox)path(c,'#fff1de','M62 -98L115 -102L120 -24L105 -32L103 -17L94 -28L81 -21L72 -35L53 -42Z')
   else for(let i=0;i<4;i++){
    let a=(i+.06)*.445;let u=85*sin(a),v=77*cos(a)-76
    brush(c,h[3],15.6,u-35*sin(a),v-32*cos(a),u+4,v+2,u+38*sin(a),v+30*cos(a))
   }
   for(let i=0;i<4400;i++){
    let u=r()*136-22,v=32-r()*120
    const dx=5.1-abs(v)*.041,dy=-abs(u)*.071
    brush(c,i%4===0?'#f9daac88':i%2?'#3b201336':h[0]+'48',.28+r()*.54,u,v,u+dx*.56+.42,v+dy*.48,u+dx+1.4*r(),v+dy)
   }
   rect(c,grad(c,27,-58,65,20,'#ffeac775','#9964360d','#47242819','#1f101ab9'),-69,-100,190,150)
   const root=halo(c,-16,1,85,'#110c12e4','#1d0f1591','#30172900')
   oval(c,root,-16,1,83,64)
   c.restore()
   // Place each guard hair on its own contour, following the direction of growth.
   for(let j=0;j<275;j++){
    const u=.018+.965*r(),v=1-u
    if(fox){
     const x=61*v*v+170*v*u+90*u*u,y=-36*v*v-116*v*u-89*u*u
     brush(c,j%3?h[4]+'be':h[1]+'68',.24+r()*.56,x+2,y+2.1,x-1.8,y-1.23,x-1+r()*2.5,y-2.1-4.6*r())
    }else{
     const x=82*v**3+384*v*v*u+366*v*u*u+20*u**3,y=-92*v**3-294*v*v*u+39*v*u*u+23*u**3
     const a=-1.36+u*2.8,hair=2+r()*4.6
     brush(c,j%5?h[1]+'62':h[4]+'8e',.26+.35*r(),x-3*cos(a),y-3*sin(a),x+cos(a),y+sin(a),x+2*cos(a)+hair*sin(a),y+2*sin(a)-hair*cos(a))
    }
   }
   })
   c.drawImage(plume,-70,-103,200,157)
  })
 }
 function keeper(c,p){
  const [x,y]=p.cat
  c.save();c.lineJoin=c.lineCap='round'
  oval(c,'#20181950',417,377,152,10)
  neck(c,0,x+2,y,.92);mantle(c,0,x,y+1);brassBell(c,x+8,y+27,.89,p.t)
 
  c.restore()
 }
 // Water retained in gaps between planks catches broken reflections.
 function wetDeck(c,p,d){
   if(p.id!==2&&p.id!==4)return
   const t=p.t
   c.save()
   c.beginPath()
   for(let j=0;j<19;j++){
     const y=520+j*2.82,w=119-.86*j,x=864+sin(t*3+j*5.15)*2.3
     c.rect(x-w,y,w*2,1.69+sin(j*.93+.92*t)*.885)
   }
   c.clip()
   c.translate(0,520);c.scale(1,-.59);c.translate(0,-520)
   c.globalAlpha=.315
   if(d===2)plankLegs(c,p)
   else for(let s of [-1,1]){
     const {bend,end}=s===1?p.far:p.near
     line(c,'#3f261d',26,...bend,...end)
     foot(c,d,end[0],s)
   }
   c.globalAlpha=.21
   const [x,y]=p.client
   oval(c,grad(c,0,y+43,0,y+129,'#1b2037','#191820',d===2?'#264057':'#562532'),x,y+57,86,67)
   c.restore()
   for(let j=0;j<24;j++){
     const x=778+(j*49)%160,y=521+j*1.91
     line(c,j%4?'#e6fff932':'#473b405a',.45+(j%2)*.6,x,y,x+17+13*sin(j+t*2.56),y-.21)
   }
 }
 function patron(c,p){
  const [x,y]=p.client,d=kind(p.id),bird=d===2,h=hues[d]
  c.save();c.lineJoin=c.lineCap='round'
  wetDeck(c,p,d)
  local(c,880,519,1,0,()=>{
   c.scale(1,.158)
   oval(c,halo(c,0,0,138,'#210710a4','#2107106f','#37141b00'),0,0,138,138)
  })
  tail(c,d,p.pelvis[0]+5,p.pelvis[1]+71,p.t,p.lag*p.trail-.049*p.nod)
  if(bird){
    plankLegs(c,p)
  }else{
    for(let side of [1,-1]){
      const limb=side===1?p.far:p.near,{start,bend,end}=limb,u=end[0]
      oval(c,'#39261dbc',u,517,35,6.7)
      velvet(c,d,start,bend,d===5?28:24,d===5?22:19,side===1)
      velvet(c,d,bend,end,d===5?21:18,d===5?16:14,side===1)
      foot(c,d,u,side)
    }
  }
  // A slight chest inclination while both feet remain planted on the jetty.
  neck(c,d,x-7-7*p.bow,y-17,bird?.76:.93)
  local(c,x,y-17,1,-.175*p.bow,()=>{
   const turn=p.turnIn||0
   c.translate(-6.2*turn,2*turn)
   c.scale(1-.086*turn,1)
   mantle(c,d,0,0,bird,p.id)
  })
  c.restore()
 }
 function expressions(c,p){
  c.save();c.lineCap=c.lineJoin='round'
  const [x,y]=p.client,d=kind(p.id),bird=d===2
  const smile=p.eyes*(.9+.1*sin(p.t*2.9))
  // Eyes lead the head from the partner to the petals and back.
  const pass=ease(p.phase,0,.13)*(1-ease(p.phase,.58,.94))
  const inspect=ease(p.phase,.04,.28)*(1-ease(p.phase,.88,1))
  const [bx,by]=p.bundle
  const task=[mix(x-9,bx,pass),mix(y-72,by-30,pass)]
  const look=[mix(p.cat[0]+5,bx,inspect),mix(p.cat[1]-62,by-26,inspect)]
  head(c,0,p.cat[0]+4+8*p.lean,p.cat[1]-62+4.7*pass,.951,p.t,.018*sin(p.t*1.87)+p.lean*.083+.045*p.pulse,p.eyes*.92,task,p.trail)
  const dip=(bird?5.5:d===5?3:4.2)*p.nod
  head(c,d,x-6-p.bow*11,y-(bird?64:72)+p.bow*5+dip,[1,.897,.769,.938,.91,.879][d],p.t+.57,-.059+.034*sin(1.93*p.t+d)-.026*p.bow+.095*p.eyes-.059*p.nod-p.pulse*p.lag,smile,look,p.trail+p.nod*.3,p.id)
  c.restore()
 }
 function plankLegs(c,p){
  for(let side of [-1,1]){
    const {start,bend,end}=side===1?p.far:p.near,u=end[0]
    for(let [ink,width] of [['#462a1b',6.2],['#e1a967',2.55]])
      line(c,ink,width,...start,...bend,...end,u-9,517)
    oval(c,grad(c,u-3,500,u+4,499,'#301e19','#e9ad6c','#754222','#35211b'),u,499,4.2,3.6)
    for(let j=0;j<7;j++){
      const v=499+2.28*j,x=u-.51*(v-499)
      brush(c,'#411f1893',.74,x-1.67,v-.6,x,v+.8,x+1.1,v+.1)
    }
    for(let i=0;i<3;i++){
      const tip=u-25+i*13
      brush(c,'#58382e',3.2,u-4,509,u-11,515,tip,520)
      brush(c,'#d59455',1.37,u-4,508,u-11,514,tip,519)
      for(let j=0;j<4;j++){
        const v=.26+j*.17,x=(u-4)*(1-v)**2+2*v*(1-v)*(u-11)+tip*v*v,y=509+12*v-v*v
        oval(c,j%2?'#3b1e14ad':'#f3bc7cb3',x,y,.61,1.27,-i*.25)
      }
      brush(c,'#2b1c15',1.3,tip,519,tip-3.6,517,tip-5.2,520)
    }
  }
 }
 // Broad cast and contact shadows underneath the upper arm and forearm.
 // Draw on the garment before the elbow turns into the light.
 function sleeveShade(c,q,tone,wide,fall){
    for(let [a,b,k] of [[q.start,q.bend,1],[q.bend,q.wrist,.84]]){
      const x=b[0]-a[0],y=b[1]-a[1],length=hypot(x,y)
      local(c,(a[0]+b[0])*.5+fall,(a[1]+b[1])*.5+8,1,atan2(y,x),()=>{
         c.scale((length*.5+wide*k)/41,wide*k/41)
         oval(c,halo(c,0,0,41,tone+'d3',tone+'96',tone+'40',tone+'00'),0,0,41,41)
      })
    }
 }
 function action(c,day,r,p){
  c.save();c.lineCap=c.lineJoin='round'
  let d=kind(p.id)
  patron(c,p)
  c.save()
  c.beginPath()
  c.ellipse(p.cat[0],p.cat[1]+43,79,82,0,0,TAU)
  c.clip()
  c.beginPath();c.rect(0,0,628,353);c.clip()
  sleeveShade(c,p.rear,'#180d13',41,2);sleeveShade(c,p.sleeve,'#1b0f12',42,-5)
  c.restore()
  c.save()
  c.beginPath()
  c.ellipse(p.client[0],p.client[1]+49,79,72,-.1*p.bow,0,TAU)
  c.clip()
  sleeveShade(c,p.left,'#1f0f19',d===2?41:36,3)
  sleeveShade(c,p.right,'#1d0e14',d===2?43:35,1)
  // Small contact shadows pin the resting fingers to the satchel. The shadow
  // softens and recedes as a hand leaves the cloth to reach the flowers.
  for(let [q,opacity] of [[p.right,1-p.right.cup],[p.left,1-p.take]]){
    if(opacity<=0)continue
    local(c,...q.end,1,q.hand,()=>{
      c.globalAlpha=opacity*.86
      c.translate(-2,q.turn*5)
      oval(c,halo(c,0,0,24,'#1e0f11bd','#210a1175','#270e1200'),0,0,26,21)
      oval(c,halo(c,4,0,18,'#1a1111a0','#2d121400'),4,0,18,12)
    })
  }
  const [cx,cy]=p.bundle
  if(p.phase>.62){
    c.globalAlpha=ease(p.phase,.62,.95)
    oval(c,halo(c,cx+11,cy+6,83,'#170d19bd','#1b1021a5','#150d1700'),cx+11,cy+6,84,85)
  }
  c.restore()
  c.save()
  c.beginPath();c.rect(294,353,338,45);c.clip()
  // Separate contact cores and penumbrae tied to the four moving landmarks.
  const shadow=(x,y,w,h,strength)=>{
    local(c,x,y,1,0,()=>{
      c.globalAlpha=strength;c.scale(1,h/w)
      oval(c,halo(c,0,0,w,'#180b11fb','#290f13ab','#3c120c00'),0,0,w,w)
    })
  }
  for(let a of [p.rear,p.sleeve]){
    const [x,y]=a.end,[u,v]=a.bend,[w,q]=a.wrist
    const height=clip((363-y)/24),lift=clip((350-v)/32)
    shadow(u+1,374,42+14*lift,12,.84-.64*lift)
    shadow((u+x)/2,375,62,12.3,.73-.5*height)
    shadow(w,374.2,27,7.8,.84-.64*height)
    shadow(x+3*cos(a.hand),375,26+12*height,7.4,.95-.68*height)
    shadow(x+7*cos(a.hand),375.6,18.4,3.96,(1-height)*.89)
  }
  c.restore()
  arm(c,p.rear,0)
  arm(c,p.sleeve,0,true)
  // The guest turns towards the stall. The lower sleeve belongs to the
  // shoulder behind the breast, so the reaching arm crosses in front of it.
  arm(c,p.right,d)
  arm(c,p.left,d,true)
  for(const [center,dx,dy,rad] of [[p.cat,6,3,77],[p.client,-10,-7,68]]){
    const x=center[0]+dx,y=center[1]+dy
    c.save();c.translate(x,y);c.scale(1,.54)
    oval(c,halo(c,0,-26,rad+7,'#210b10d6','#200f167d','#1b0b0f00'),0,-26,rad+8,rad+8)
    c.restore()
  }
  expressions(c,p)
  paw(c,0,p.rear,'brace')
  if(p.inView){
    const [x,y,a]=p.bundle
    if(p.phase<.26){
     const fade=ease(p.phase,.075,.26)
     if(fade<1)oval(c,'#29191278',min(x,586),382,43*(1-fade),4.5-2*fade)
   }
    pair(c,x,y,day.key,a,sin(4*p.t+.3)*.42+p.lean-.7*p.eyes,
        [p.sleeve.shape,p.left.shape,p.right.shape,p.weight])
  }else if(r.plan?.wrap[day.key]===1){
    // The first finished bunch waits on the counter in its final tied position.
    // Removing the second bunch reverses the handoff back to the same pose.
    local(c,...p.bundle.slice(0,2),1,p.bundle[2],()=>{
      oval(c,halo(c,-8,26,32,'#180c09cf','#38170f79','#34150800'),-8,26,27,4.6)
      bouquet(c,-20,-20.2,day.key,.858,-.336)
    })
  }
  // The two gripping wrists pass in front. Only the inside fingers of the
  // supporting paw turn around the far side of the bottom fold.
  forearm(c,0,p.sleeve,1)
  if(d===2)wing(c,p.left,'tip')
  else forearm(c,d,p.left,d===5?.86:d===4?.94:.90)
  paw(c,0,p.sleeve,'seller')
  paw(c,d,p.left,'buyer')
  paw(c,d,p.right,'base')
  c.restore()
 }
 window.PetalVisitors={keeper,action,head,kind}
})()
