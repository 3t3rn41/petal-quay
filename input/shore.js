/* Canal district. Dawn, rain, market, high wind, dusk and the lantern crossing.
   The sky and city form one plate. Their moving reflections use the same pixels. */
'use strict'
;(()=>{
 const {sin,cos,atan2,hypot,abs,sqrt,min,max,PI,TAU,clip,ease,mix,rng,grad,halo,poly,oval,rect,line,brush,arc,path,glow,text,local,plate,stipple,bronze,plank}=PetalPaint
 const {leaf,bloom,bouquet,bud,bow,dew,seal}=PetalFlowers
 const W=1100,H=570,bank=231
 const colors=[
  // Zenith, horizon, haze, three ranges, water, deep, glints, shade, sunlit, blossom.
  ['#398f9c','#ffdba6','#fff3d0','#8bac9f','#628a81','#3c695d','#70b4a1','#154f59','#ffe9ae','#274042','#ebe19d','#ed9886'],
  ['#496476','#adcbc3','#e0e3ce','#8da8a8','#5c8585','#3e6566','#80b5a7','#274c5a','#e6eac6','#1b3b43','#a1bc86','#e5aea2'],
  ['#2188ad','#c8e8d9','#fff9d1','#74afa7','#408782','#226765','#59bca7','#0a5062','#ffeeb7','#173e42','#b7d267','#fa9477'],
  ['#29394e','#97aebb','#e5d0b4','#728896','#4d6e75','#294e57','#6b9398','#1a3043','#ffda97','#172f3c','#7c9874','#c17860'],
  ['#705581','#ffaf74','#ffdd92','#c18778','#895f66','#5d4358','#f5a065','#422f51','#ffd784','#482337','#e4a650','#ff9a70'],
  ['#061634','#285883','#7391a2','#3c5983','#244464','#112846','#366689','#0c193a','#ffd584','#0a182d','#456659','#bb6b87']
 ]
 const rain=d=>d.id===2||d.id===4,night=d=>d.id===6
 const profiles=d=>colors[d.id-1]
 const sun=d=>[[708,73,30],[740,79,24],[685,49,27],[701,80,22],[728,92,34],[721,66,32]][d.id-1]
 function dye(a,b,t){
   const n=parseInt(a.slice(1),16),m=parseInt(b.slice(1),16)
   return '#'+[16,8,0].map(j=>Math.round(mix((n>>j)&255,(m>>j)&255,clip(t))).toString(16).padStart(2,'0')).join('')
 }
 function vapor(c,x,y,w,h,ink,a=0){
   local(c,x,y,1,a,()=>{
     c.scale(1,h/w);oval(c,halo(c,0,0,w,ink,ink.slice(0,7)+'00'),0,0,w,w)
   })
 }
 function cumulus(c,d,r,x,y,k,heavy=false){
   const p=profiles(d),wet=rain(d),lit=night(d)
   local(c,x,y,k,-.058,()=>{
    const light=dye(p[2],p[8],.14),shade=dye(p[0],p[1],heavy?.22:.43)
    const top=wet?dye(shade,p[1],.63):lit?'#b3d3d9':light
    c.globalAlpha=lit?.117:wet?.68:.62
    const q=new Path2D()
    q.moveTo(-135,9)
    q.bezierCurveTo(-107,4,-77,7,-71,1)
    q.quadraticCurveTo(-69,-6,-59,-5)
    q.quadraticCurveTo(-52,-14,-44,-9)
    q.bezierCurveTo(-30,-29,-20,-20,-16,-23)
    q.bezierCurveTo(-13,-34,1,-36,6,-31)
    q.quadraticCurveTo(20,-33,27,-22)
    q.bezierCurveTo(54,-27,45,-8,68,-6)
    q.quadraticCurveTo(75,-6,81,0)
    q.quadraticCurveTo(112,4,132,5)
    q.bezierCurveTo(62,8,31,11,-32,10)
    q.quadraticCurveTo(-97,12,-135,9)
    path(c,grad(c,-4,-31,4,13,top,wet?shade:light,shade,p[1]+'26'),q)
    c.save();c.clip(q)
    for(let j=0;j<160;j++){
      const x0=r()*215-109,y0=-24+r()*36
      oval(c,j%2?shade+'21':top+'30',x0,y0,r()*28+1,.4+5*r(),-.01)
    }
    c.restore()
    brush(c,top+'bc',1.12,-73,2,-63,-8,-63,-1,-54,-6)
    brush(c,top+'a0',1.19,-16,-22,-13,-34,1,-36,6,-30)
    for(let j=0;j<18;j++){
      const x=r()*174-82,v=6+r()*9
      brush(c,j%2?top+'a5':shade+'4f',.19+r()*.75,x-23*r(),v,x+5,v-.71,x+46*r(),v-.62)
    }
   })
 }
 function heaven(c,d,r){
   const p=profiles(d),lit=night(d),wet=rain(d),[sx,sy,rad]=sun(d)
   rect(c,grad(c,0,0,0,211,p[0],p[1],p[2],p[2]),0,0,W,bank)
   if(!lit)vapor(c,sx,sy+3,387,181,wet?'#ffefbf31':'#fff1b892')
   if(lit){
    for(let i=0;i<158;i++){
      let x=r()*W,y=r()*118
      if(hypot(x-sx,y-sy)<rad+2)continue
      let sz=.21+r()*.83
      if(i%7===0){
       glow(c,x,y,6,'#eaf9ff9b')
       line(c,'#fff8caad',.56,x-2.8,y,x+2.8,y)
       line(c,'#fff8caad',.52,x,y-3.7,x,y+3.7)
      }
      oval(c,i%3?'#ffffe4df':'#ffd288dc',x,y,sz,sz)
    }
   }
   for(let i=0;i<16;i++)cumulus(c,d,r,(67+i*123.19)%1200,18+r()*89,.42+.74*r(),i%3===0)
   glow(c,sx,sy,rad*3.98,lit?'#d5eeff66':wet?'#f8e3bb38':'#ffdd7394')
   if(!wet){
     if(lit){
       glow(c,sx,sy,rad*2.17,'#d8f8ff6a')
       arc(c,'#c6e6ff33',1,sx,sy,rad*1.4,0,TAU)
       arc(c,'#d4f0ff29',.54,sx,sy,rad*1.47,0,TAU)
     }
     oval(c,grad(c,sx,sy-rad-3,sx+3,sy+rad,'#fff8d1',lit?'#edf5ea':'#fff3b1',lit?'#e3dfbd':'#ffb15e'),sx,sy,rad,rad)
     if(lit)for(let i=0;i<47;i++){
       let a=r()*TAU,u=r()*rad*.77
       oval(c,'#738da213',sx+u*cos(a),sy+u*sin(a),1+r()*6,1+r()*3,a)
     }
     glow(c,sx-5,sy-4,rad*1.29,'#ffffef83')
   }
   if(wet)for(let i=0;i<8;i++)cumulus(c,d,r,47+i*154,-1+r()*45,1.73+.8*r(),true)
   else {
     const wind=d.id===5
     for(let i=0;i<31;i++){
       let x=sx+(r()-.5)*442,y=sy+8+r()*35
       let a=wind?'#ffdbad88':lit?'#b0d6eb35':'#fff9e199'
       vapor(c,x,y,38+59*r(),1.7+5*r(),a,-.061)
     }
   }
   for(let m=0;m<1040;m++){
     let x=r()*W,y=r()*148
     brush(c,m%2?p[2]+'16':p[1]+'18',r()*1.7,x,y,x+10,y-.6,x+7+r()*26,y-1.7)
   }
 }
 function range(c,d,r,j){
   const p=profiles(d),ink=p[3+j],lit=night(d)
   const ridge=x=>{
     let v=x*.0129+j*3.3
     let t=11*sin(v)+7.31*sin(v*2.73+.25)+4.84*sin(v*4.66)+2.38*sin(v*8.12-1)+1.88*sin(v*14.91)
     let valley=32*Math.exp(-((x-721)**2)/5100),peak=46*Math.exp(-((x-879)**2)/3800)
     return 105+38*j+valley-(j?peak*.45:peak*.88)+t
   }
   const form=new Path2D();form.moveTo(-4,bank)
   for(let x=-1;x<=1102;x+=1.62)form.lineTo(x,ridge(x)+r()*2.2)
   form.lineTo(1103,bank);form.closePath()
   path(c,grad(c,0,69+31*j,0,180+j*27,ink,ink,dye(p[2],ink,lit?.66:.27)),form)
   c.save();c.clip(form)
   // Irregular facets on the shaded flanks. Layered silvery mist hides the roots.
   for(let i=0;i<248;i++){
     let x=r()*1116,y=ridge(x),s=r()*35+14
     path(c,grad(c,x,y,x,y+s,i%2?p[2]+'28':p[5]+'42',ink+'00'),
       'M'+x+' '+y+'q-1 14 -10 18q-6 8 -6 '+s+'l-19 -9q32 -46 35 -51Z')
   }
   for(let i=0;i<1400;i++){
     let x=r()*W,y=ridge(x)+r()*44
     line(c,i%4?p[1]+'1c':p[5]+'24',.4+r()*1.07,x,y,x-r()*7,y+r()*17)
   }
   c.restore()
   if(j>0)for(let i=0;i<812;i++){
     let x=r()*W,y=ridge(x)+.34,k=r()*(j===1?3.34:5.28)+.91
     let shadow=i%3?ink:dye(ink,p[2],.09)
     for(let a=0;a<3;a++){
       const v=y-k*a*.4
       poly(c,shadow,x-k*(.46-.091*a),v+1,x,v-.89*k,x+k*(.46-.091*a),v+.4)
     }
   }
   for(let i=0;i<120;i++){
     let x=r()*W,v=ridge(x)+25+r()*31
     vapor(c,x,v,28+100*r(),3+10*r(),p[2]+(lit?'14':j<2?'26':'16'),-.039)
   }
 }
 function pine(c,p,r,x,y,k){
   let shadow=p[5],light=dye(p[5],p[10],.48)
   local(c,x,y,k,0,()=>{
     path(c,p[9],'M-1 1Q4 -11 -6 -26L-3 -26Q3 -18 3 2Z')
     for(let i=0;i<7;i++){
       let u=r()*17-9,v=-16-9*r()+.37*abs(u)
       brush(c,p[9],1.1,0,-9,u,-14,u,v)
       for(let n=0;n<13;n++){
         let a=u+(r()-.5)*13,b=v+(r()-.54)*4
         oval(c,n%2?shadow:p[9],a,b,1+r()*5,1+2*r())
         oval(c,light,a-1,b-1.83,1+r()*3.74,.9+r())
       }
     }
   })
 }
 function grove(c,d,r,x,y,k,pink=false){
   const p=profiles(d),a=pink?p[11]:p[10],lit=night(d)
   const palette=[.06,.16,.31,.51,.72,1].map(z=>dye(p[9],a,z))
   local(c,x,y,k,0,()=>{
    brush(c,p[9],2.26,-2,9,3,-7,-1,-18)
    for(let i=0;i<13;i++){
      let u=r()*24-12,v=-8-r()*14+abs(u)*.54,w=5+3*r()
      line(c,p[9],1.09,0,0,u,v)
      oval(c,palette[1],u,v,w,w*.79)
      for(let j=0;j<42;j++){
        let theta=r()*TAU,l=sqrt(r()),xx=u+l*w*cos(theta),yy=v+w*l*sin(theta)*.81
        let tone=Math.floor(clip((v-yy)/w*.61+(u-xx)/w*.36+r()*.64+.156)*5)
        oval(c,palette[tone],xx,yy,.65+r()*1.41,.32+r()*1.29,-.3)
      }
    }
   })
 }
 function tile(c,d,x,y,w,h,ridge=true,flag=false){
   // Curved, upswept eaves. Each line ends in a fired half-round tile.
   const p=profiles(d)
   local(c,x,y,1,0,()=>{
     let dark=p[9],mid=dye(dark,p[3],.35),glaze=dye(p[10],p[2],.14)
     let roof=new Path2D()
     roof.moveTo(-w*.6,-4)
     roof.quadraticCurveTo(-w*.439,2,-w*.34,-h)
     roof.quadraticCurveTo(0,-h+.93,w*.34,-h)
     roof.quadraticCurveTo(w*.45,1,w*.6,-4)
     roof.quadraticCurveTo(w*.46,5,0,4)
     roof.quadraticCurveTo(-w*.46,5,-w*.6,-4)
     path(c,grad(c,0,-h,0,2,dark,mid,dark),roof,dark,.87)
     for(let i=0;i<=w/3;i++){
       let u=-.49+3*i/w,y=3-19*u*u
       brush(c,mid,1.32,u*.67*w,-h+.7,u*.77*w,y-2,u*w,y)
       brush(c,p[2]+'62',.38,u*.67*w+.56,-h+.53,u*.77*w+.56,y-2,u*w+.59,y-.44)
       oval(c,dark,u*w,y+.83,1.44,1.19);oval(c,mid,u*w,y+.94,.59,.61)
     }
     brush(c,glaze+'9a',.66,-w*.55,-2,w*-.33,5,w*.33,5,w*.55,-2)
     if(ridge){
       brush(c,dark,2.48,-w*.4,-h-3,-w*.32,-h+.64,w*.33,-h+.64,w*.4,-h-3)
       brush(c,p[8]+'ad',.66,-w*.4,-h-4,-w*.32,-h-.92,w*.33,-h-.92,w*.4,-h-4)
     }
   })
 }
 function lights(c,d,x,y,w,h,lit=true){
   const p=profiles(d),bright=lit&&(d.id>3||d.id===2)
   const wood=dye(p[9],'#682919',.23)
   if(bright)glow(c,x+w*.46,y+h*.55,h*1.32,'#ffc05253')
   rect(c,wood,x-1,y-1,w+2,h+2)
   rect(c,grad(c,x,y,x,y+h,...(bright?['#e27023','#ffd26b','#ffe9a3']: [p[9],p[4],p[3]])),x,y,w,h)
   for(let i=1;i<4;i++)line(c,wood,.65,x+w*i*.25,y,x+w*i*.25,y+h)
   line(c,wood,.68,x,y+h*.32,x+w,y+h*.32);line(c,wood,.67,x,y+h*.72,x+w,y+h*.72)
   if(w>=10)line(c,wood,1.34,x+w*.5,y,x+w*.5,y+h)
 }
 function silkLantern(c,x,y,r,glowOn,red=true){
   local(c,x,y,r/5,0,()=>{
     if(glowOn)glow(c,0,0,17,red?'#ff7810ac':'#ffdb66c6')
     oval(c,halo(c,-1,-2,9,...(red?['#ffe488','#fc732a','#b72519','#721821']:['#fffcab','#ffcc72','#ca6233'])),0,0,5.5,6.3)
     for(let u of [-1,0,1])brush(c,'#621e173f',.54,u*.83,-5,u*4.44,-2,u*4.44,3,u,5)
     rect(c,'#77301f',-2.58,-6.64,5.16,1.5,.71)
     rect(c,'#9a3f16',-2.39,5.51,4.78,1.36,.62)
     line(c,'#f8aa47',1.02,0,6,0,10.2)
     if(glowOn)glow(c,0,0,7,'#fff59049')
   })
 }
 function hamlet(c,r,x,y,k,lit,d){
   const p=profiles(d),v=d.id,ivory=dye(p[2],p[5],v===6?.69:.13+r()*.22)
   const dark=dye(p[9],'#401f1c',.19)
   local(c,x,y,k,0,()=>{
     const deep=r()>.49,h=deep?47:29,w=20+8*r(),end=r()>.69
     poly(c,grad(c,-w,-h,w,0,p[5],ivory,ivory,p[3]),-w,1,-w,-h,w,-h,w,1)
     rect(c,dark,-w,-4,w*2,5)
     if(end){
       poly(c,dye(ivory,p[5],.37),w*.66,-h+2,w+12,-h+6,w+12,0,w*.66,1)
       rect(c,ivory,w*.52,-h-6,6,h+6)
       rect(c,ivory,w*.76,-h-12,5.6,h+12)
       line(c,dark,2.6,w*.68,-h-12,w*.77+6,-h-12)
     }
     for(let j=0;j<(deep?2:1);j++){
       const base=-3-j*21
       rect(c,dark,-w-1,base-1.82,w*2+2,2.6)
       for(let a=-1;a<=1;a++){
         lights(c,d,a*w*.58-w*.21,base-17,w*.44,13,lit||r()>.46)
         line(c,dark,1.42,a*w*.58+w*.29,base-21,a*w*.58+w*.29,base)
       }
       if(j===1||r()>.62){
         rect(c,dark,-w-3,base-3.63,w*2+6,3.44)
         line(c,dark,1.28,-w-3,base-9,w+3,base-9)
         for(let i=-w;i<=w;i+=4.5)line(c,dark,.69,i,base-9,i,base-3)
       }
       if(j===0&&deep){
         tile(c,d,0,base-19,w*1.76,5,false)
         if(r()>.45||v===3||v===6)for(let a of [-1,1]){
           const x=a*w*.82
           line(c,dark,.75,x,base-18,x,base-12)
           silkLantern(c,x,base-11,3.42,lit)
         }
       }
     }
     rect(c,grad(c,0,-h+1,0,-h+11,p[9]+'e9',p[9]+'00'),-w,-h,w*2,12)
     tile(c,d,0,-h,w*2.03,14+r()*5)
     if(r()>.46)rect(c,p[9],w*.44,-h-21,w*.19,7,1.13)
   })
 }
 function viaduct(c,d,r,x,y,k){
   const p=profiles(d),lit=night(d)
   local(c,x,y,k,0,()=>{
     const edge=p[9],stone=dye(p[2],p[9],lit?.72:.34)
     const arch=new Path2D()
     arch.moveTo(-170,3);arch.lineTo(-168,-27)
     arch.bezierCurveTo(-86,-28,-69,-62,0,-62)
     arch.bezierCurveTo(60,-62,103,-27,163,-29);arch.lineTo(171,3)
     arch.lineTo(128,3);arch.bezierCurveTo(128,-29,75,-30,75,3)
     arch.lineTo(56,3);arch.bezierCurveTo(53,-64,-54,-65,-56,3)
     arch.lineTo(-75,3);arch.bezierCurveTo(-76,-28,-126,-29,-129,3)
     arch.closePath()
     path(c,grad(c,-1,-63,5,0,stone,p[4],edge),arch,edge,1)
     c.save();c.clip(arch)
     for(let y=-64;y<5;y+=4.18){
       line(c,edge+'7d',.62,-180,y,180,y)
       for(let j=-169+r()*12;j<168;j+=9+r()*11){
         line(c,edge+'7d',.55,j,y,j-.61,y+4)
         line(c,p[2]+'70',.43,j+1,y+.96,j+9*r(),y+1)
       }
     }
     for(let [x,s,h] of [[-102,26,23],[0,55,48],[101,26,23]]){
       local(c,x,2,1,0,()=>{
         c.scale(1,h/s)
         arc(c,edge+'d0',12,0,0,s+1,PI,TAU)
         arc(c,stone,6.35,0,0,s+6,PI,TAU)
         for(let a=PI;a<TAU;a+=7/s)line(c,edge,.85,(s+3)*cos(a),(s+3)*sin(a),(s+9)*cos(a),(s+9)*sin(a))
       })
     }
     c.restore()
     for(let [x,s,h] of [[-102,26,23],[0,55,48],[101,26,23]]){
       local(c,x,1,1,0,()=>{
         c.scale(1,h/s)
         arc(c,edge+'c5',3.84,-1,0,s-1.87,PI,TAU)
         arc(c,edge+'91',2.06,-3,.34,s-3.71,PI,TAU)
       })
     }
     for(let side of [-1,1]){
       c.save();c.scale(side,1)
       for(let [off,t,w] of [[1,edge,3.22],[-2,stone,2.2],[-11,edge,2.31],[-11.72,dye(stone,p[8],.36),.91]]){
         brush(c,t,w,0,-62+off,66,-62+off,95,-28+off,165,-28+off)
       }
       for(let j=0;j<13;j++){
         let a=j/12,v=1-a,x=198*v*v*a+285*a*a*v+165*a*a*a,y=-62+34*(a*a*(3-2*a))
         rect(c,edge,x-1.83,y-14,3.66,14.5,1.04)
         line(c,stone,.92,x-1,y-12,x-1,y-1)
         oval(c,stone,x-.52,y-14,2.04,1.75)
         if(d.id===3||lit||d.id===5){
           if(j===3||j===8||j===12)silkLantern(c,x,y+5,3.1,lit||d.id===5,j!==8)
         }
       }
       c.restore()
     }
     if(d.id!==4)for(let j=0;j<(d.id===3?7:3);j++){
       let x=-68+j*27+4*r(),a=abs(x)/165,y=-64+34*a*a*(3-2*a)
       rect(c,edge,x-1.76,y-7,3.41,8,1.5);oval(c,edge,x,y-8.52,1.48,1.51)
       if(d.id===2||j%4===0){
         line(c,edge,.6,x+1,y-5,x+2,y-14)
         path(c,j%2?'#db8a48':'#be4b2c','M'+(x-6)+' '+(y-12)+'q7 -7 15 0Z')
       }
     }
   })
 }
 function beacon(c,d){
   const p=profiles(d),lit=night(d)||rain(d)||d.id===5
   const edge=p[9],brick=dye('#c84e26',edge,d.id===6?.51:.28)
   const plaster=dye(p[2],p[5],night(d)?.56:.12)
   local(c,1010,223,.92,0,()=>{
     // Harbor light on a hexagonal masonry plinth, with two tiled galleries.
     for(let i=0;i<2;i++){
       const w=i?17:22,y=-i*38
       local(c,0,y,1,0,()=>{
         path(c,grad(c,-w,0,w,-4,brick,plaster,plaster,p[4],edge),
         'M'+(-w)+' 1L'+(-w+3)+' -39L'+(w-3)+' -39L'+w+' 1Z',edge,.74)
         for(let s of [-1,1]){
           line(c,brick,1.68,s*(w-5),-37,s*(w-2),0)
           line(c,p[8]+'7f',.61,s*(w-6),-37,s*(w-3),0)
         }
         rect(c,brick,-w,-6,w*2,5)
         if(i)lights(c,d,-6,-31,12,17,true)
         else {
           path(c,edge,'M-6 -3V-17A6 6 0 0 1 6 -17V-3Z')
           line(c,'#e9b46a77',.76,0,-20,0,-5)
         }
         for(let i=0;i<6;i++)line(c,edge+'57',.51,-w+3,-31+4*i,-w+6+(i%3)*2,-31+4*i)
         rect(c,brick,-w-5,-39,w*2+10,4)
         tile(c,d,0,-39,w*2.38,10,true)
       })
     }
     for(let j=-25;j<=25;j+=5)line(c,edge,1.42,j,-71,j,-79)
     line(c,edge,1.86,-26,-78,26,-78)
     rect(c,edge,-14,-109,28,25)
     rect(c,grad(c,0,-108,0,-85,'#efa043','#ffe192','#ffbd53'),-11,-106,22,19,2)
     for(let i=0;i<8;i++)line(c,'#fff6ccba',.7,-11,-105+i*2.23,11,-105+i*2.23)
     for(let s of [-1,1])rect(c,brick,s*10-1.32,-108,2.66,23)
     if(lit){glow(c,0,-96,56,'#ff9938ba');glow(c,0,-95,22,'#fff68ae5')}
     tile(c,d,0,-108,42,16,false)
     poly(c,edge,-15,-122,0,-131,16,-122)
     line(c,edge,1.38,0,-124,0,-141)
     for(let j=0;j<3;j++)oval(c,j?'#a46f2d':p[8],0,-138+4*j,1.58+j*.56,1.92)
   })
 }
 function village(d){
  return plate('village:'+d.id,W,bank,1.95,c=>{
   const p=profiles(d),lit=night(d),r=rng(68021)
   heaven(c,d,r)
   for(let j=0;j<3;j++)range(c,d,r,j)
   // Repeated landscape landmarks maintain geography over all six days.
   for(let i=0;i<78;i++){
     let x=r()*W
     if(x>666&&x<840)continue
     if(i%4)grove(c,d,r,x,211+r()*10,.66+r()*.93,i%9===0)
     else pine(c,p,r,x,212+r()*14,.8+1.6*r())
   }
   for(let x=-19;x<1130;x+=28+r()*28){
     if(x<655||x>858)hamlet(c,r,x,219+r()*8,.49+r()*.39,lit,d)
   }
   for(let [x,y,k] of [[34,214,.91],[336,217,1.49],[621,228,1.13],[938,225,.84],[1082,224,.93]])hamlet(c,r,x,y,k,lit,d)
   viaduct(c,d,r,811,230,.934)
   for(let [x,y,k] of [[570,227,1],[612,216,1.1],[927,215,1.33],[973,218,.92],[1053,221,1.03],[1104,216,.82]]){
     grove(c,d,r,x,y,k,(x+y)%2===1);pine(c,p,r,x+9,y+2,k*.76)
   }
   beacon(c,d)
   for(let j=0;j<110;j++){
     let x=r()*W
     if(x>632&&x<952)continue
     let u=8+16*r(),h=4+8*r()
     oval(c,p[9],x,230,u,h)
     oval(c,p[5],x-1,227,u*.93,h*.74)
     brush(c,p[10]+'99',.81,x-u,228,x-u*.6,227-h,x,227-h*.68)
   }
   vapor(c,727,222,390,39,p[2]+(rain(d)?'4f':'20'))
   // Reflected sunlight picks out a few roof tiles and the last atmospheric layer.
   if(!lit)glow(c,...sun(d).slice(0,2),194,rain(d)?'#acd3dd32':'#ffdfa84a')
   if(rain(d))rect(c,grad(c,0,45,0,231,p[3]+'20',p[1]+'46'),0,0,W,bank)
   stipple(c,r,0,0,W,bank,12500,'#1823301b',.75)
  })
 }
 function harbor(c,d){
   c.save();c.lineCap=c.lineJoin='round'
   const p=profiles(d)
   rect(c,grad(c,0,231,0,450,p[6],p[7]),0,0,W,H)
   c.drawImage(village(d),0,0,W,bank)
   c.restore()
 }
 function vessel(d,festival){
   const lit=night(d)||d.id===5||rain(d)
   return plate('ferry:'+d.id+'/'+Number(festival),282,174,2.45,c=>{
    c.translate(141,147)
    const r=rng(224),p=profiles(d)
    const wood='#462622',velvet=festival?'#a72729':d.id===3?'#9e3c1f':'#1e5754'
    for(const side of [-1,1]){
     brush(c,wood,1.06,-44,-124,side*26,-52,side*102,-21)
     brush(c,'#ffc5869c',.53,-44,-125,side*26-.7,-52,side*102,-22)
    }
    const sail=new Path2D()
    sail.moveTo(-47,-115);sail.bezierCurveTo(-70,-111,-79,-106,-87,-93)
    sail.quadraticCurveTo(-86,-57,-101,-31)
    sail.quadraticCurveTo(-73,-42,-47,-36);sail.closePath()
    path(c,grad(c,-103,-76,-44,-69,...(festival?['#7b2223','#f0793b','#ffad52','#9a2924']:lit?['#855740','#d79756','#ffd88d','#975f3d']:['#b6683a','#f4c88a','#fff0bd','#cd965b'])),sail,wood,1.12)
    c.save();c.clip(sail)
    for(let i=0;i<140;i++){
      const x=r()*60-102,y=r()*90-117
      line(c,i%2?'#e7b47562':'#61402146',.46,x,y,x+.32,y+14*r())
    }
    for(let j=0;j<6;j++){
      let y=-112+j*14
      brush(c,'#885130',1.87,-109,y+20-j*2.56,-82,y+2,-47,y)
      brush(c,'#ffe3a7',.89,-109,y+22-j*2.56,-82,y+4,-47,y+2)
    }
    const sunInk=festival?'#ffe697':'#be5127'
    arc(c,sunInk,1.42,-68,-69,14.59,0,TAU)
    for(let j=0;j<5;j++){
      let a=TAU*j/5-PI*.51
      oval(c,sunInk,-68+7*cos(a),-69+7*sin(a),5.25,3.67,a)
    }
    oval(c,'#ffdc74',-68,-69,2.45,2.45)
    c.restore()
    line(c,wood,4.16,-44,-9,-44,-130)
    line(c,'#efb76f',1.4,-45,-9,-45,-129)
    bronze(c,-44,-131,2.68)
    for(let i=0;i<12;i++)line(c,'#e5b367',1.55,-47,-110+6*i,-41,-109+6*i)
    // Curved cabin roof, lattice shutters, and a rolled bamboo blind.
    rect(c,'#2e211e',-38,-54,99,44,1.95)
    rect(c,grad(c,-35,-48,55,-20,wood,velvet,wood),-36,-47,97,36,1.25)
    for(let j=0;j<6;j++){
      let x=-33+15.63*j
      lights(c,d,x,-42,12.7,24,true)
      line(c,'#eda74c',1.04,x-1,-47,x-1,-15)
      for(let i=0;i<4+(j%4);i++)line(c,i%2?'#e7b468':'#a26b39',1.12,x-1,-46+1.27*i,x+13,-46+1.27*i)
      if(lit)glow(c,x+7,-33,15,'#ffa34366')
    }
    local(c,13,-52,1,0,()=>tile(c,d,0,0,116,20))
    rect(c,wood,-52,-50,132,4,2)
    line(c,'#e7aa56',1.1,-50,-49,78,-49)
    for(let side of [-1,1]){
      let x=side*58+13
      line(c,wood,3.74,x,-49,x,-14)
      silkLantern(c,x,-41,4.65,lit)
    }
    for(let j=0;j<17;j++){
      let u=-93+j*11.69,v=-22+.0011*(93**2-u**2)
      line(c,wood,1.89,u,v,u,v-9)
      line(c,'#efa947',.76,u-.19,v-1,u-.19,v-8)
      oval(c,'#e3ad66',u,v-9,1.5,1.5)
    }
    brush(c,wood,2.19,-96,-31,-11,-9,105,-34)
    const hull=path(c,grad(c,0,-28,0,6,'#a45c36','#743325','#4a2422','#241826'),
      'M-128 -41C-91 -19 -76 -17 5 -17Q88 -18 124 -36L98 -6Q52 11 -94 1Q-114 -9 -128 -41Z','#291f23',1.91)
    c.save();c.clip(hull)
    for(let j=0;j<10;j++){
      let z=-32+j*3.23
      brush(c,j%2?'#311923af':'#f4b95d9c',.87,-127,z,-64,z+26,82,z+22,127,z)
    }
    stipple(c,r,-120,-35,240,44,851,'#10091957',1.37)
    rect(c,grad(c,-121,-16,118,-16,'#361c1b40','#f4ba4117','#130f2351'),-131,-43,270,54)
    c.restore()
    brush(c,'#f9b950',3.16,-126,-38,-87,-8,72,-9,122,-34)
    brush(c,'#ffdfa0',.94,-126,-39,-87,-9,72,-10,122,-35)
    path(c,velvet,'M-130 -39Q-141 -54 -124 -53Q-114 -45 -130 -46L-120 -33Z',wood,1.42)
    for(let j=0;j<3;j++){
      let x=-103+j*92
      arc(c,'#a5633a',3.14,x,-17,5.1,0,TAU)
      arc(c,'#f7bd65',1.45,x,-17.42,5.27,0,TAU)
    }
    if(festival||d.id===3||d.id===5){
      brush(c,'#502718',1.23,-44,-111,-12,-70,52,-70,86,-42)
      for(let j=0;j<9;j++){
        let x=-35+14.65*j,y=-109+10.84*(j+1)-.53*j*j
        if(festival){
          silkLantern(c,x,y+4,5.85,true,j%2===0)
        }else poly(c,[velvet,'#f4bc52','#4c8978'][j%3],x-5,y,x+6,y+5,x-4,y+14)
      }
    }
    if(festival){
      for(let j=0;j<43;j++){
        const x=-107+5*j,y=-15-.00137*x*x+2*sin(j)
        leaf(c,x,y,15,-2.41,j%3===0)
        bloom(c,x,y,j%2,.164+.117*r(),j,j%4)
      }
      for(let j=0;j<9;j++)silkLantern(c,-45+15*j,-52,4.62,true,j%2===1)
      glow(c,19,-28,48,'#fea53052')
    }else if(d.id===1){
      for(let x of [81,94,103]){
        oval(c,'#8c4829',x,-23,6.4,5.6)
        for(let i=0;i<3;i++)brush(c,'#feb964',.92,x-6,-27+i*3,x,-24+i*3,x+6,-27+i*3)
      }
    }
   })
 }
 function ferry(c,d,festival,t){
   const hull=vessel(d,festival)
   c.drawImage(hull,-141,-147,282,174)
   local(c,-44,-126,1,0,()=>{
     let h=3.34*sin(t*3.22),u=3.45*cos(t*3.22-.66)
     let pathWind=new Path2D()
     pathWind.moveTo(1,0)
     pathWind.bezierCurveTo(11,h,19,6+u,40,5+h)
     pathWind.lineTo(32,10+u)
     pathWind.lineTo(43,17+h)
     pathWind.bezierCurveTo(21,17+u,14,h+11,0,12)
     pathWind.closePath()
     path(c,grad(c,0,0,42,7,'#9c241e','#fc6941','#ac271f','#f9a039'),pathWind,'#683027',.65)
     brush(c,'#ffdf94',.82,1,1,14,1+h,20,7+u,39,7+h)
   })
   const oar=.35+.094*sin(t*1.97)
   local(c,52,-15,1,oar,()=>{
    line(c,'#342626',3.21,-23,0,76,0);line(c,'#edbe6d',1.05,-23,-.88,76,-.88)
   })
 }
 function waterPlate(d){
   return plate('water'+d.id,W,216,1.55,c=>{
    const r=rng(1264),p=profiles(d),[sx]=sun(d)
    const lit=night(d),wet=rain(d)
    rect(c,grad(c,0,0,0,217,p[6]+'2e',p[7]+'30',p[7]+'9a'),0,0,W,217)
    vapor(c,sx,40,92,154,wet?'#e7f1e124':lit?'#b1d1ff42':'#fff49166')
    for(let i=0;i<3250;i++){
     let x=r()*W,y=r()*216,w=(r()*14+1.6)*(1+y*.006),h=(.13+r()*.72)*(1+y*.004)
     let k=[p[0]+'4c',p[5]+'56',p[9]+'3a',p[2]+'4c',p[6]+'41'][i%5]
     brush(c,k,h,x-w,y+r()*.84,x,y+.52-r(),x+w,y)
    }
    for(let i=0;i<1321;i++){
     let y=r()*210,x=sx+(r()+r()+r()-1.54)*(30+.41*y),u=(1.14+.008*y)*r()*8
     let color=lit?'#b7edeec4':wet?'#f4ffe563':'#fff3b0b8'
     line(c,i%5?color:p[8]+'7f',.36+.9*r(),x,y,x+u,y-.31)
    }
    if(lit||wet||d.id===5)for(let j=0;j<463;j++){
      let y=r()*109,x=1010+(r()+r()-1)*(9+y*.25)
      line(c,j%4?'#e88e4a54':'#ffc14599',.28+1.32*r(),x,y,x+7*r(),y)
    }
   })
 }
 function reflect(c,d,t){
   const img=village(d),p=profiles(d),lit=night(d),much=d.id===4?1.62:1
   c.save()
   c.translate(0,bank);c.scale(1,-1)
   const k=img.height/bank
   c.globalAlpha=rain(d)?.47:.64
   // Sample a reversed, compressed cross section of the actual skyline.
   for(let i=0;i<198;){
     const stripe=.77+.004*i+1.16*(.5+.5*sin(i*34.05))
     let u=1.33*sin(i*3.61+t*2.45)+.68*sin(1.29*i+t*3.14)+sin(i*.37-t*2.11)
     let v=.86*sin(i*.87-1.68*t)+1.63*cos(i*3.47+t*2.38)
     const shift=much*(2+i*.137)*u
     let from=clip(i*1.08+v*(.89+.039*i),.27,228)
     c.drawImage(img,0,Math.max(0,img.height-from*k-stripe*k),img.width,stripe*k,shift,-i-stripe,W,stripe+.57)
     i+=stripe
   }
   c.restore()
   c.drawImage(waterPlate(d),0,bank,W,216)
   const [sx]=sun(d)
   const fast=d.id===4
   for(let j=0;j<148;j++){
    let u=(j*123.716)%1109+(fast?13:4.3)*sin(j*.91+t*1.17),v=234+j*56.73%199+1.81*sin(t*1.41+j)
    let shine=sin(.92*j+t*2.12),dx=(2.66+4*(1+sin(j)))*(1+.38*shine)
    if(u<630&&v>334)continue
    line(c,j%2?p[8]+'79':'#fafffe89',.74+.43*shine,u-dx,v,u+.05*dx,v-.37,u+dx,v+.14)
   }
   for(let i=0;i<71;i++){
     const x=sx+(.76*(i*34.79%65)-28)*sin(i*4.11)+4*sin(t*1.21+i*2.68),y=236+((i*19.96)%131)+sin(i+t*.67)
     let f=sin(t*2.5+i*11.73),w=(i%3===0?7:3)
     if(f<0)continue
     if(!rain(d)&&f>.81&&i%8===0){
       glow(c,x,y,8*f,lit?'#c7fff763':'#fff7b869')
       line(c,'#fffddac2',.69,x,y-3*f,x,y+3*f)
     }
     line(c,lit?'#e7ffffb7':'#fffde09e',.88*f,x-w*f,y,x+w*f,y)
   }
 }
 function tide(c,d,t,outcome){
   const p=profiles(d),win=outcome==='won',lit=night(d),fast=d.id===4
   c.save();c.lineCap=c.lineJoin='round'
   reflect(c,d,t)
   if(lit||rain(d)||d.id===5){
     const sweep=sin(.83*t)*.13
     local(c,1010,134,1,sweep,()=>{
       path(c,grad(c,1,0,-267,0,'#ffe69b73','#fdc47a1b','#ffedcf00'),
         'M0 -6L-270 -35L-270 31L0 6Z')
     })
     glow(c,1010,134,24,'#fff08386')
   }
   const x=win?708+9*sin(t*.5):d.id===4?1041+4*sin(.82*t):711+33*sin(.219*t+d.id)
   const y=(fast?255:win?278:273)+(fast?2.74:1.83)*sin(t*1.69)
   const k=win?.79:fast?.443:.583
   const sway=(fast?.054:.014)*sin(t*1.52)
   const hull=vessel(d,win)
   local(c,x,y,k,sway,()=>{
     vapor(c,0,4,170,16,'#0b1425bf')
     c.save();c.scale(1,-1)
     c.globalAlpha=win?.68:.43
     const rate=hull.height/174
     for(let j=0;j<87;j+=1.96){
       let u=sin(j*3.4+t*2.28)+cos(t*2.57+j*.44)
       const row=clip(144-j*1.43-4*u,1,169)
       c.drawImage(hull,0,row*rate,hull.width,3*rate,(2.51+j*.21)*u-141,-j-5,282,2.52)
     }
     c.restore()
     for(let j=0;j<36;j++){
      const v=7.7+j%8*3.14+.68*sin(t*2.25+j)
      const u=-157+(j*34.632+3*t)%296
      brush(c,j%3?'#c8ead6a1':'#ffe0a197',1.29,u,v,u+11,v+1.74,u+25,v)
     }
     for(let z of [-1,1]){
       c.save();c.scale(z,1)
       brush(c,p[2]+'b8',1.39,54,6,92,1.52,118,-4,156,9)
       brush(c,p[2]+'94',.88,71,7,108,2.14,118,3,149,13)
       c.restore()
     }
     ferry(c,d,win,t)
     if(win)glow(c,11,-37,73,'#ffb44343')
   })
   if(lit||d.id===3||d.id===5){
     for(let j=0;j<5;j++){
       let a=763+j*55,b=109+13*sin(j*.77)+2*sin(t*1.61+j)
       if(j>0){
         let prev=109+13*sin((j-1)*.77)+2*sin(t*1.61+j-1)
         brush(c,p[9]+'c4',.61,a-55,prev-6,a-28,b+1.5,a,b-6)
       }
       silkLantern(c,a,b+1,3.94+1.87*(j%2),lit||d.id===5,j%2===1)
     }
   }
   if(!lit&&!fast)for(let i=0;i<5;i++){
     const x=621+i*37+16*sin(t*.45+i*.9),y=58+i*8.3+4*sin(t*.98+i*2.3)
     local(c,x,y,.66+.23*cos(i),.14*sin(t*2+i),()=>{
       const f=sin(t*3.76+i)*5.37
       const shade=p[9]+'bd'
       oval(c,shade,0,0,2.87,1.16)
       for(const s of [-1,1])local(c,0,0,1,0,()=>{
         c.scale(s,1)
         path(c,shade,'M0 1Q4 '+(-4+f*.55)+' 11 '+(-1+f)+'Q5 '+(-8+f*.72)+' 0 -1Z')
       })
     })
   }
   c.restore()
 }
 const brass=(c,x,y,u,v)=>grad(c,x,y,u,v,'#62371f','#b27232','#f0bd6b','#ffe1a0','#a0612b','#573120')
 function nail(c,x,y,k){
   oval(c,'#2a1314c2',x+.21,y+.69,k*1.19,k*1.19)
   oval(c,halo(c,x-.36*k,y-.38*k,k*1.58,'#fffebf','#e9a74b','#9c5f24','#4a2518'),x,y,k,k)
   oval(c,'#ffefb7b0',x-k*.25,y-k*.34,k*.38,k*.25,-.3)
 }
 function ovolo(c,x,y,w,h,r,stroke,l=1){
   c.strokeStyle=stroke;c.lineWidth=l;c.beginPath();c.roundRect(x,y,w,h,r);c.stroke()
 }
 function hawser(c,x,y,a,b,slack,w){
   const n=Math.round(hypot(a-x,b-y)/(w*.46))
   const wy=t=>mix(y,b,t)+4*slack*t*(1-t)
   const core=(dy,p,l)=>brush(c,p,l,x,y+dy,(x+a)*.5,(y+b)*.5+2*slack+dy,a,b+dy)
   core(1.13,'#33221ed9',w+1.06);core(0,'#775232',w);core(-w*.16,'#d2a064',w*.62)
   for(let i=0;i<n;i++){
     let u=i/n,xx=mix(x,a,u),yy=wy(u),v=wy(u+1/n)
     const tilt=atan2(v-yy,(a-x)/n)
     local(c,xx,yy,w,tilt,()=>{
       brush(c,'#50351fd9',.17,-.21,-.41,.14,-.1,.11,.34,.38,.45)
       brush(c,'#ffe4a4b9',.125,-.34,-.37,-.04,-.25,.08,.18)
       line(c,'#fff1ceb2',.079,-.287,-.39,-.19,-.26)
     })
   }
 }
 function timbers(c,d){
   const r=rng(5341),p=profiles(d),wet=rain(d),lit=night(d)
   const rows=[427,443,463,487,518,556,608]
   for(let j=0;j<6;j++){
     const y=rows[j],h=rows[j+1]-y,w=176+42*j
     let x=-56-98*(j%3)
     while(x<1101){
       const width=w*(.83+r()*.37),skew=(x-735)*.059
       c.save();c.transform(1,0,skew/h,1,x,y)
       plank(c,0,0,width+32,h,628+j*31+Math.floor(x),false,j===0||lit||j===2&&wet)
       rect(c,grad(c,0,0,width,0,'#371a1947','#25132a00','#92572c12','#62341d2f'),0,0,width+27,h)
       if(wet)rect(c,grad(c,0,0,0,h,p[0]+'bb',p[6]+'58',p[5]+'8b'),0,0,width+27,h)
       for(let i=0;i<63;i++){
         let u=r()*width,v=r()*h
         brush(c,i%3?'#301b192b':'#ffdab153',.27+r()*.92,u,v,u+16,v+.56,u+39*r()+12,v-.32)
       }
       line(c,'#311b1ae1',1.73,0,0,0,h)
       line(c,'#ffcc8d9e',.75,1.1,.2,1,h)
       for(let v of [.29,.75])nail(c,7,v*h,1.42+(j*.19))
       if(x>632)for(let v of [.29,.75])nail(c,-8,v*h,1.36+(j*.18))
       c.restore()
       x+=width
     }
   }
   rect(c,grad(c,0,427,0,573,p[5]+'5c','#38162542','#47141511','#2b161d64'),0,427,W,143)
   for(let [x,scale] of [[693,1.36],[1033,.62]]){
      vapor(c,x,509,113*scale,169,p[8]+(lit?'21':wet?'36':'37'))
      for(let j=0;j<91;j++){
        let y=428+r()*142,u=x+(r()+r()-1)*83*scale
        line(c,j%3?p[8]+'37':p[2]+'72',.31+r()*1.37,u,y,u+3+29*r(),y-.33)
      }
   }
   if(wet)for(let j=0;j<19;j++){
     let x=608+r()*527,y=442+r()*130,w=r()*42+6
     oval(c,p[0]+'52',x,y,w,w*.17)
     oval(c,p[4]+'30',x-4,y-1,w*.89,w*.16)
     brush(c,p[2]+'63',1,x-.85*w,y+.61,x-.31*w,y+.21*w,x+.53*w,y+.09*w)
   }
   for(let x=-74;x<1271;x+=204){
     // Braided handrails sag between the posts, with a section over the post itself.
     for(let j=0;j<2;j++)hawser(c,x,334+j*41,x+204,334+j*41,28+j*2,j===0?8:6.87)
     vapor(c,x+5,447,44,8,'#210f16bc')
     const shaft=grad(c,x-15,0,x+15,0,'#44241f','#8c5132','#aa6a41','#623320','#2f191b')
     rect(c,shaft,x-15,309,30,133)
     oval(c,shaft,x,441,15,4)
     for(let i=0;i<104;i++){
       let a=x-14+27*r(),b=308+r()*115
       brush(c,i%3?'#381d1c45':'#ffe7a547',.23+r()*.71,a,b,a+2*r(),b+13,a,b+16+r()*15)
     }
     for(let offset of [2,120]){
       rect(c,brass(c,x-21,0,x+17,0),x-16,308+offset,32,8,2.1)
       nail(c,x-2,311+offset,2.31)
     }
     for(let j of [0,1,2,7,8,9])hawser(c,x-15,329+j*5.64,x+14,329+j*5.64,2.26,5.41)
     oval(c,'#331b1c',x,309,15.83,5.54)
     oval(c,'#c28347',x,308,15,4.97)
     for(let u of [3,7,12]){
       c.beginPath();c.ellipse(x-.38,308,u,u*.29,0,.22,6.21)
       c.strokeStyle='#60371f94';c.lineWidth=.86;c.stroke()
     }
     line(c,'#633721',.64,x-12,305,x-2,307,x-7,307)
   }
   // Small piles of windblown petals sit on the wet planks.
   for(let j=0;j<79;j++){
     let x=r()*W,y=440+r()*134
     oval(c,'#301a1839',x+2,y+2,6,1.64,-.08)
     if(j%7===0)leaf(c,x,y,10+r()*17,TAU*r(),j%3===1)
     else {
       const col=j%2?'#ec795e':'#f9c36a'
       local(c,x,y,.59+r()*.57,(r()-.5)*.87,()=>{
        path(c,grad(c,-5,-2,4,1,'#ffeca1',col,'#883923'),'M-6 0Q-4 -4 4 -2Q8 1 4 1Q1 4 -6 0Z')
       })
     }
   }
   vapor(c,312,526,382,38,'#200b12ed');vapor(c,279,514,372,28,'#1e0d17de')
 }
 function smallPetal(c,x,y,size,tone,turn){
   const k=plate('meadow'+tone,28,28,2.6,c=>{
     c.translate(14,14)
     const colors=[
       ['#744557','#f38791','#ffdac2'],['#302348','#79519a','#e0b8e5'],
       ['#819659','#fff5d5','#fffef2'],['#73372b','#ff9166','#ffdf85'],
       ['#2a4562','#65a89f','#b8f2c2']
     ][tone]
     for(let i=0;i<5;i++)local(c,0,0,1,TAU*i/5,()=>{
       path(c,grad(c,0,0,1,-12,...colors),'M0 0Q-6 -2 -5 -8Q-3 -13 0 -10Q5 -14 5 -7Q6 -2 0 0Z',colors[0]+'84',.64)
       for(let j=-1;j<2;j++)brush(c,colors[2]+'ac',.64,0,-1,j*.69,-5,j*2.33,-8)
     })
     oval(c,'#a85521',0,0,2.85,2.73);oval(c,'#ffca47',0,-.58,2.29,2.12)
     for(let j=0;j<6;j++)oval(c,'#fff5a8',2*cos(j),2*sin(j),.63,.68)
   })
   local(c,x,y,size/12,turn,()=>c.drawImage(k,-14,-14,28,28))
 }
 function hydrangea(c,r,x,y,k,tone){
   local(c,x,y,k,0,()=>{
     oval(c,halo(c,1,1,23,'#251621','#301836','#3d213a00'),0,0,25,25)
     for(let i=0;i<31;i++){
       let a=i*2.399,t=sqrt(1-i/31),u=t*cos(a)*16,v=t*sin(a)*15
       smallPetal(c,u,v,4+r()*3.29,tone,i)
     }
     oval(c,halo(c,-8,-9,29,'#ffeac487','#987e9200','#32112599'),0,0,20,20)
     dew(c,-8,-6,1.29);dew(c,-11,-3,.81)
   })
 }
 function lattice(c,x,y,w,h){
   rect(c,'#15463f4c',x,y,w,h)
   for(let j=0;j<7;j++){
     let a=x+j*(w/6)
     line(c,'#3d211c',4.33,a,y,a,y+h);line(c,'#d48a4f',.94,a-1,y,a-1,y+h)
   }
   for(let a of [0,13,h-16,h]){
     line(c,'#532718',5.3,x,y+a,x+w,y+a);line(c,'#f1af61',.91,x,y+a-1.68,x+w,y+a-1.68)
   }
   for(let j=0;j<6;j++){
     let a=x+j*(w/6)
     line(c,'#4b231b',2.38,a,y+h*.43,a+w/12,y+13,a+w/6,y+h*.43,a+w/12,y+h-16,a,y+h*.43)
   }
 }
 function vase(c,r,x,y,k,tone){
  const col=[
    ['#121e27','#22515a','#70aa94','#204947','#142a30'],
    ['#564432','#c7a777','#fff8cc','#dcc18f','#764c39'],
    ['#271521','#854330','#cd7447','#963629','#481e23']
  ][tone]
  local(c,x,y,k,0,()=>{
   vapor(c,0,1,42,7,'#170912ef')
   let g=grad(c,-32,-13,29,-23,...col)
   let q=path(c,g,'M-17 -51C-18 -41 -30 -43 -29 -25Q-29 -11 -17 -4L-18 -1Q0 4 17 -1L17 -4Q30 -11 29 -26C30 -43 19 -39 17 -51Z','#371a1b',1.26)
   c.save();c.clip(q)
   for(let j=0;j<52;j++){
     let u=-49+r()*47
     brush(c,j%2?'#271d1726':'#fff7bf23',.33+r()*.6,-33,u,0,u+8,33,u)
   }
   for(let offset of [-45,-41,-13,-9]){
     brush(c,tone===1?'#1d5553':'#f6d397',1.28,-26,offset,0,offset+7,26,offset)
   }
   for(let i=-3;i<=3;i++){
     const x=i*10,y=-14-i*i*.29
     brush(c,tone===1?'#1c5d62':'#ffdda1b7',1.21,x-4,y,x+3,y-12,x-3,y-21)
     oval(c,tone===1?'#37736e':'#ffdfa387',x+2,y-9,4,1.47,-.49)
     oval(c,tone===1?'#234953':'#ffdfa394',x-4,y-14,3,1.49,.66)
   }
   oval(c,'#fffadf43',-14,-29,3.44,11.4,.22)
   stipple(c,r,-32,-48,64,52,221,'#4e1a1424',.71)
   c.restore()
   rect(c,brass(c,-24,0,24,0),-23,-56,46,9,3.47)
   oval(c,'#301713',0,-54,20,3.24)
   let flowers=[]
   for(let i=0;i<15;i++){
     let u=r()*71-35,v=-76-r()*39
     brush(c,i%3?'#1e4a28':'#647639',1.59,i*.8-6,-53,u*.24,-82,u,v)
     for(let j=0;j<2;j++)leaf(c,u*j*.6,-56-19*j,25+r()*22,-2.97+r()*2.86,i%4===0,.18+.11*r())
     if(i%4===0)flowers.push([u,v,.648+.36*r()])
     else if(i%3===0)bud(c,u,v,.94,(r()-.5)*1.1,tone===1?1:0)
   }
   for(let [u,v,k] of flowers)hydrangea(c,r,u,v,k,[1,2,0][tone])
   for(let j=0;j<3;j++)leaf(c,-6+j*7,-56,29+r()*11,j%2?.21:2.98,j===0,.22)
  })
 }
 function underbrush(c,r,x,y,k,tone,n=47){
  local(c,x,y,k,0,()=>{
   for(let j=0;j<n;j++){
    let x=r()*128-64,y=-r()*25
    leaf(c,x,y,14+r()*37,-PI+r()*3.29,j%4===1,.14+.1*r())
   }
   for(let j=0;j<n*.47;j++){
    let x=r()*127-63,y=-r()*34-4
    smallPetal(c,x,y,2+r()*6,j%5===1?2:tone,r()*TAU)
   }
  })
 }
 function garland(c,r,x,y,size,bend,amount=1){
   for(let j=0;j<4;j++){
     const u=x+19*j-28,L=size*(1-.19*j)*amount,dx=bend+4*sin(j*1.1)
     brush(c,'#304d24',1.78,u,y,u+dx,y+L*.5,u+dx,y+L)
     for(let i=0;i<25;i++){
       let f=i/25,v=y+f*L,a=u+dx*f+sin(.4*i)*8
       leaf(c,a,v,(16+r()*16)*(1-f*.57),i%2?.34+r()*.98:1.93+r()*.96,(i+j)%4===1,.23)
       if((i+j)%7===0)smallPetal(c,a+2,v,3+r()*4,j%2?1:2,f*4)
     }
     if(j%2===0)for(let i=0;i<16;i++){
       let t=i/16,v=y+L-13+39*t,a=u+dx+cos(i*2.34)*8*(1-t)
       smallPetal(c,a,v,6.64-3.94*t,1,.25*i)
     }
   }
 }
 function shadeLamp(c,d,t){
   const on=night(d)||rain(d)||d.id===5
   for(let [x,y,k,phase] of [[67,169,.93,0],[585,169,.818,1.9]]){
     const tilt=(d.id===4?.102:.036)*sin(t*1.73+phase)+(d.id===4?.078:0)
     local(c,x,102,k,tilt,()=>{
       let v=(y-102)/k
       const tex=plate('chamberLamp:'+Number(on),120,184,2.76,c=>{
         c.translate(60,77)
         if(on)glow(c,0,1,59,'#ffac3283')
         line(c,'#4e2315',3.76,0,-75,0,-36)
         line(c,'#eba954',.98,-.76,-74,-.76,-35)
         let rib=path(c,halo(c,-6,0,47,...(on?['#fff8a9','#ffd75d','#f05019','#872412']:['#ffe18a','#f59839','#bd351e','#6c1822'])),
           'M-15 -34Q-37 -21 -31 8Q-30 27 -16 34H16Q36 19 31 -8Q29 -26 15 -34Z','#63221b',1.36)
         c.save();c.clip(rib)
         for(let i=-26;i<=27;i++){
           const v=i*1.42
           brush(c,i%3?'#ffd28c4c':'#75201e53',.64,-34,v,v*.52,v*1.14,34,v)
         }
         for(let j=-3;j<4;j++){
           brush(c,'#882b1da2',1.49,4.34*j,-33,12.48*j,-18,12.48*j,18,4.34*j,33)
           brush(c,'#ffe5948f',.78,4.34*j-1,-33,12.48*j-1,-18,12.48*j-1,18,4.34*j-1,33)
         }
         for(let off of [-30,-26,26,30])brush(c,'#ffdc77e0',1.14,-28,off,0,off*1.06,28,off)
         oval(c,'#a52b22b3',0,0,12.94,12.94)
         arc(c,'#ffd277',1,0,0,11.42,0,TAU)
         for(let j=0;j<5;j++){
           let a=TAU*j/5-1.52
           oval(c,'#ffdf7c',4.96*cos(a),4.96*sin(a),4.09,2.43,a)
         }
         oval(c,'#fff3b2',0,0,1.99,1.99)
         c.restore()
         for(let s of [-1,1]){
           rect(c,brass(c,-18,0,21,0),-18.7,s*35-4,37.4,8.73,3.62)
           for(let v of [-3,2])line(c,'#ffe796',.91,-17,35*s+v,17,35*s+v)
           line(c,'#5a2018',1.1,-16,35*s+3.86,16,35*s+3.86)
         }
         for(let j=0;j<3;j++)nail(c,0,40+j*5,3.22-.33*j)
       })
       c.drawImage(tex,-60,v-77,120,184)
       local(c,0,v+51,1,tilt+sin(t*1.99+phase)*.056,()=>{
         for(let j=-8;j<=8;j++){
           brush(c,j%3?'#a63416':'#e98b2e',1.24,j*.5,1,j*.47,15,j*.97+sin(t*2+j)*1.16,30+j%2)
         }
         rect(c,brass(c,-6,0,5,0),-5,-1,10,6,2)
       })
     })
   }
 }
 function marquee(c){
   // Carved lacquer in a brass-edged wooden cartouche.
   local(c,324,58,1,0,()=>{
     let outline='M-193 -13Q-156 -12 -152 -34L-115 -34Q-108 -45 -69 -42Q-40 -44 -22 -48Q0 -55 22 -48Q40 -44 69 -42Q108 -45 115 -34H152Q156 -12 193 -13V13Q153 14 150 31H114Q89 45 61 41Q17 44 0 51Q-17 44 -61 41Q-89 45 -114 31H-150Q-154 14 -193 13Z'
     for(let j=6;j>=0;j-=2)local(c,0,j,1,0,()=>path(c,j===0?brass(c,-194,-27,193,38):j===2?'#793b1a':'#391d16',outline,'#381812',2.26))
     local(c,0,0,.969,0,()=>{
       c.scale(1,.925);path(c,'#391619',outline,'#ffe4a8',1.11)
     })
     local(c,0,0,.935,0,()=>{
       c.scale(1,.881)
       const clip=path(c,grad(c,0,-47,4,45,'#45151b','#913322','#8a2a1e','#591620','#381219'),outline,'#c06531',2.25)
       c.save();c.clip(clip)
       const r=rng(51)
       for(let j=0;j<322;j++){
         const y=r()*94-47,x=r()*372-186
         brush(c,j%3?'#ffb06015':'#27131946',.31+r()*.54,x,y,x+15,y+.63,x+34*r()+15,y)
       }
       for(let side of [-1,1])local(c,0,0,1,0,()=>{
        c.scale(side,1)
        brush(c,'#ffa34b9a',.89,13,-32,81,-31,86,-38,117,-24)
        brush(c,'#ffd27fba',1.02,0,36,86,26,89,42,119,21)
        for(let j=0;j<9;j++){
          let u=26+10.13*j
          oval(c,'#edac58a2',u,30+1.31*sin(j*.56),1.32,.62)
        }
       })
       c.restore()
     })
     for(let s of [-1,1]){
       nail(c,s*173,.68,4.31)
       local(c,s*130,-1,1,s*.12,()=>{
         for(let j=0;j<8;j++){
           let a=TAU*j/8
           leaf(c,12*cos(a),12*sin(a),16,a,j%2===0,.32)
         }
         bloom(c,0,-1,s<0?0:1,.716,.22,s+1)
       })
     }
     for(let i=0;i<3;i++){
       const y=[3.2,1.46,0][i]
       c.font='bold 48px "STXingkai","华文行楷","KaiTi","STKaiti","SimSun",serif'
       c.textAlign='center';c.textBaseline='middle'
       c.fillStyle=i===0?'#290f17':i===1?'#bd7336':grad(c,0,-21,0,20,'#fffada','#ffe9a3','#f6bd62')
       for(let j=0;j<4;j++)c.fillText('花满渡口'[j],(j-1.5)*50+(.74- i*.37),y+1.46)
     }
     for(let a of [-1,1]){
       for(let j=0;j<3;j++)oval(c,'#ffd174',a*(6+j*5.47),-35,1.23,1.23)
       for(let j=0;j<2;j++)line(c,'#e2a656',.82,a*24,-34+j*2,a*67,-32+j*2)
     }
   })
 }
 function awning(c,d){
   const r=rng(948),top=8,bottom=92,left=-11,panels=12,w=665/panels,v=549/panels
   rect(c,'#2e161b',3,84,641,33,4.24)
   for(let i=0;i<panels;i++){
     const x=left+i*w,u=47+i*v
     const ivory=i===2||i===9
     const scheme=ivory?['#905829','#e4bd79','#ffebba','#edca8a','#b37b37']:i%2?['#10333a','#14635f','#2d8974','#277365','#124647']:['#0d2f34','#145144','#277160','#1e6158','#0a393e']
     const form=new Path2D()
     form.moveTo(x-.54,bottom+4);form.lineTo(u-.55,top);form.lineTo(u+v+.51,top);form.lineTo(x+w+.51,bottom+4);form.closePath()
     const bias=(u-x)/(bottom-top)
     path(c,grad(c,(x+u)/2,50,(x+u)/2+w*.91,50+w*.91*bias,...scheme),form)
     c.save();c.clip(form)
     for(let j=0;j<47;j++){
       let a=r(),b=r()
       line(c,j%2?'#fff0bb24':'#0b181723',.73,mix(x+w*a,u+v*a,b),bottom-(bottom-top)*b,mix(x+w*a,u+v*a,b)+16,bottom-(bottom-top)*b+.11)
     }
     for(let j=0;j<30;j++)line(c,j%2?'#0c172527':'#fffaba13',.45,x+j/30*w,bottom,u+j/30*v,top)
     rect(c,grad(c,0,9,0,bottom,'#0a172459','#41152200','#ecd78b1a','#160d2042'),x-64,top,w+128,bottom-top+3)
     c.restore()
     for(let [off,ink,t] of [[0,'#0b2026c9',2.32],[1.56,'#fffdbc83',.96],[4,'#2c182a96',.59]])line(c,ink,t,x+off,bottom,u+off,top)
     for(let j=0;j<16;j++){
       let t=j/16,a=mix(x,u,t),b=mix(bottom,top,t)
       line(c,'#f0c87b87',.7,a+5.92,b,a+5.92+bias*2.37,b-2.37)
     }
     // Turned valances and hand-stitched piping.
     local(c,x,bottom,1,0,()=>{
       let q='M0 -3H56V11Q46 30 33 31L28 37L23 31Q10 29 0 11Z'
       path(c,grad(c,0,0,0,35,...scheme),q,'#281c1b',1.19)
       c.save();c.clip(new Path2D(q))
       for(let j=0;j<35;j++)line(c,j%3?'#38192334':'#fffed623',.48,1+j*1.58,-1,1+j*1.58,34)
       rect(c,grad(c,-1,0,55,0,'#29162185','#fbe08623','#2e15203a'),0,0,56,42)
       c.restore()
       for(let [t,col,l] of [[0,'#fece76',1.93],[-4,'#ffe09cbd',.78]]){
         brush(c,col,l,2,10+t,10,34+t,44,34+t,54,10+t)
       }
       for(let j=0;j<4;j++){
         const a=PI*j*.5
         oval(c,ivory?'#9e6133':'#ffdc86b0',28+4*cos(a),13+4*sin(a),2.89,1.41,a)
       }
       nail(c,28,13,1.73);nail(c,28,34,1.87)
     })
   }
   for(let [off,ink,l] of [[-3,'#321517',3],[0,'#edd079',3],[3,'#692611',3.14],[5,'#ffdf8c',.88]])line(c,ink,l,1,bottom+off,652,bottom+off)
   for(let [off,col] of [[0,'#4e291b'],[-3,'#d1974b'],[2,'#542419']])line(c,col,3.3,45,top+off,597,top+off)
   vapor(c,333,69,255,77,'#140f15e6')
   marquee(c)
   // Jasmine, camellia and trailing wisteria give the canopy an irregular silhouette.
   garland(c,r,6,86,137,11)
   brush(c,'#304025',4.36,579,-20,591,11,610,43,618,111)
   garland(c,r,608,14,88,3,.86);garland(c,r,619,81,98,9,.95)
   for(let [x,y,n,t] of [[17,28,1.36,0],[70,12,.83,3],[590,7,1,2],[22,79,.62,2],[622,66,.57,3]]){
     underbrush(c,r,x,y,n,t,31)
     hydrangea(c,r,x-3,y-4,n*.86,t)
   }
   for(let j=0;j<11;j++){
     const u=r()*72+11,v=2+r()*23
     smallPetal(c,u,v,r()*5+4,j%4,TAU*r())
   }
 }
 function shop(c,d){
   let r=rng(1004)
   rect(c,grad(c,0,115,0,358,'#130c18d8','#26282645','#34221928','#311418b5'),46,105,535,256)
   lattice(c,71,126,92,142);lattice(c,503,121,74,170)
   for(let x of [39,570]){
     let s=x>200?-1:1
     plank(c,x,67,33,357,x,true,true)
     rect(c,grad(c,x,0,x+33,0,'#331d1998','#ffe09638','#3619178c'),x,73,33,337)
     for(let y of [131,314]){
       rect(c,brass(c,x,0,x+36,0),x-2,y,37,23,2.3)
       nail(c,x+15,y+11.6,3.63)
       for(let v of [2.2,19.7])line(c,'#4e271a',1.28,x,y+v,x+33,y+v)
     }
     local(c,x+16,114,1,0,()=>{
       c.scale(s,1)
       path(c,grad(c,9,30,92,-13,'#371e1c','#874529','#4e251b'),
         'M0 99Q18 51 37 35Q67 6 112 -2L115 -18H0V-1H61L0 65Z','#3a1417',1.14)
       brush(c,'#d08e43',1.73,3,92,25,31,63,11,105,1)
       for(let r of [10,15,21])arc(c,'#d28a42',1.32,22,18,r,-1.59,2.61)
     })
   }
   // Open shelves, fretwork and a painted backsplash keep the shop inventory
   // visually separate from the flower arrangements for display.
   plank(c,45,260,540,98,73,false,true)
   rect(c,grad(c,0,290,0,360,'#34151cef','#4e2a20aa','#a46736a1'),66,290,494,68)
   plank(c,41,284,548,22,86,false,true)
   for(let i=0;i<4;i++)line(c,i%2?'#faba67':'#6a331d',.79+i*.4,44,286+i*4,588,286+i*4)
   for(let x of [110,310,511])nail(c,x,296,2.63)
   for(let n=0;n<5;n++)underbrush(c,r,92+106*n,266,.96,n%4,34)
   for(let [x,k,t] of [[114,.98,0],[194,.78,1],[269,1.03,2],[509,.68,0]])vase(c,r,x,285,k,t)
   for(let [x,y,k,m] of [[150,273,.47,2],[305,263,.62,3],[68,284,.54,0],[545,274,.49,3]])underbrush(c,r,x,y,k,m,17)
   for(let x of [98,292,521])garland(c,r,x,278,21,-11,.81)
   rect(c,grad(c,0,119,0,210,'#120f1bc0','#441e1938','#30151900'),37,117,563,109)
   workbench(c,r)
   awning(c,d)
 }
 function stall(c,d){
   c.save();c.lineJoin=c.lineCap='round';timbers(c,d);shop(c,d);c.restore()
 }
 function workbench(c,r){
   // Folded paper stock, two wooden spools, the florist's shears and a well-used book.
   rect(c,grad(c,0,300,0,356,'#34171ce0','#35141531','#22101bed'),42,301,540,57)
   for(let x of [92,145,224,279]){
     line(c,'#220d15af',1.68,x,303,x,357);line(c,'#b66b4285',.89,x+1.36,304,x+1.36,354)
   }
   for(let x of [75,176,253])vapor(c,x,356,59,9,'#12070cee')
   for(let j=0;j<5;j++)local(c,71+9*j,351-j*.29,1,(j-2)*.08,()=>{
     const w=j===0?9:7,h=24+r()*19
     rect(c,grad(c,-w,0,w,0,'#6a4228','#d5a467','#ffe4ad','#b58151','#75412b'),-w,-h,w*2,h)
     oval(c,'#e4bf82',0,-h,w,3.25);oval(c,'#713d28',0,-h,w*.64,1.99)
     arc(c,'#bf8957',.71,-.41,-h,1.62,0,5.6)
   })
   rect(c,grad(c,50,340,115,345,'#281e22','#84502d','#bc7140','#281719'),51,337,63,18,2.2)
   for(let v of [337,351])rect(c,brass(c,46,0,109,0),52,v,62,3)
   for(let u of [61,75,94,107])line(c,'#e0a264bb',.89,u,340,u-1,352)
   for(let [x,y,col,h,w] of [[141,356,'#bc3927',33,13],[168,356,'#c9a76f',42,16],[201,356,'#2f7358',24,14]]){
     rect(c,'#542917',x-4.41,y-h-7,8.82,h+7)
     oval(c,'#e8b661',x,y-h-6,4.23,1.54)
     rect(c,grad(c,x-w,0,x+w,0,dye(col,'#1f1018',.58),col,dye(col,'#ffdda5',.35),col,dye(col,'#271918',.5)),x-w,y-h,w*2,h,2)
     for(let i=3;i<h-1;i+=1.64){
       brush(c,i%2>1?'#411a1b63':'#ffefb176',.84,x-w,y-i,x,y-i+3.86,x+w,y-i)
     }
     for(let v of [y-h,y-2]){
       rect(c,grad(c,x-w-2,0,x+w+2,0,'#442219','#da934f','#ac5f34','#60301f'),x-w-2,v-2.3,w*2+4,4.67,1.34)
       oval(c,'#d38e45',x,v-2.41,w+2.1,2.46)
       line(c,'#ffdc8b',.69,x-w,v,x+w,v)
     }
   }
   brush(c,'#efc585',1.43,163,347,164,365,220,364,232,370)
   local(c,264,342,1,-.051,()=>{
     for(let j=0;j<2;j++){
       const x=-45+6*j,y=4-j*11
       rect(c,'#351719',x-1,y-1,86,13,1.57)
       rect(c,grad(c,x+1,y,x+77,y,'#724329','#ffe4a1','#d2a760','#ffebb2','#ac7839'),x,y+.76,84,10,1.48)
       for(let v=2;v<10;v+=1.38)line(c,'#9760407d',.57,x+3,y+v,x+82,y+v)
       rect(c,j?'#1b5347':'#863529',x-1.93,y-.94,88,3.76,.96)
       rect(c,j?'#103a34':'#691f1e',x-2,y-1,9,14.47,2.15)
       for(let u of [6,14,54,70])line(c,'#b56634',.64,x+u,y,x+u+1,y+8.8)
       path(c,j?'#bd3b24':'#dfa648','M'+(x+32)+' '+(y+5)+'l3 16 3 -4 5 4 -3 -16Z')
     }
     // Real pivots on the small shears, with two blades and two brass loops.
     local(c,-4,-12,1,-.076,()=>{
       for(let s of [-1,1])local(c,0,0,1,.174*s,()=>{
         path(c,grad(c,0,-3,0,1,'#667475','#fff8d6','#655e45'),'M-3 -2L32 -1Q26 1 2 2L-9 1Z','#40271e',.66)
         line(c,'#ab6c31',3.01,-1,0,-13,-s*2.86)
         c.save();c.translate(-19,-2.88*s);c.scale(1.15,.76)
         arc(c,'#693417',3.72,0,0,6.7,0,TAU)
         arc(c,'#f6c060',2.1,0,0,6.7,0,TAU)
         arc(c,'#fff3ab',.96,0,0,6.7,-2.7,-.6)
         c.restore()
       })
       bronze(c,0,0,2.47)
     })
   })
 }
 function enamel(c,x,y,w,h,radius=10,green=true){
   const ink=green?['#092f35','#185247','#14504b','#0c3433']:['#4a1818','#9f3428','#842a20','#481518']
   rect(c,'#281117b0',x-3,y+.9,w+6,h+4.66,radius+2)
   rect(c,brass(c,x-9,y-6,x+w*.83,y+h*2.36),x-2,y-3,w+4,h+6,radius+1)
   rect(c,'#451d14',x,y-.26,w,h+1,radius)
   rect(c,grad(c,x,y,x,y+h,...ink),x+2,y+2,w-4,h-4,radius-1)
   ovolo(c,x+3,y+3,w-6,h-6,radius-2,'#f9c264',1.02)
   ovolo(c,x+6,y+6,w-12,h-12,radius-4,'#f8c87d83',.56)
   for(let u of [x+10,x+w-10])for(let v of [y+10,y+h-10])nail(c,u,v,1.79)
 }
 function bin(c,x,m,n){
   const tex=plate('bucket'+m+'/'+n,166,250,2.13,c=>{
     const r=rng(4759+m)
     const col=m?['#512519','#a95326','#f4aa53','#aa5631','#51251b']:['#142328','#15554e','#75b5a1','#246456','#0e2b30']
     c.translate(83,143)
     const g=grad(c,-62,0,61,0,...col)
     vapor(c,0,89,79,12,'#180911ce')
     // Ceramic body, foot ring, bail and a tinned rim. There is always visible
     // water in the open mouth, even when the stock counter reads zero.
     const body=path(c,g,'M-65 -25Q-58 45 -50 75Q0 98 50 75Q58 45 65 -25Z','#371b1a',2)
     c.save();c.clip(body)
     for(let j=0;j<66;j++){
       let u=-65+j*2
       brush(c,j%2?'#ffe69b34':'#54271938',.73,u,-31,u*.91,38,u*.7,88)
     }
     for(let j=0;j<39;j++){
       const y=-2+j*1.86
       brush(c,j%2?'#41241624':'#ffe3ab31',.56,-64,y,0,y+19,64,y)
     }
     stipple(c,r,-67,-15,136,112,573,'#180e1b3a',.88)
     for(let i=-3;i<=3;i++){
       const u=i*14.71,v=72-i*i*.44
       brush(c,'#ffda8d94',1,u-6,v-5,u,v+2,u+6,v-5)
       oval(c,'#f6ba6480',u,v-4,1.39,2.73)
     }
     rect(c,grad(c,0,-23,0,86,'#210f17ab','#4020180b','#eed0830e','#170b15ad'),-75,-25,150,116)
     c.restore()
     for(let i=0;i<3;i++)brush(c,i===1?'#62301f':'#edb463',1.89,-50,70+3*i,0,91+3*i,50,70+3*i)
     c.save();c.scale(1,.215)
     arc(c,'#5b2f20',5.71,0,-122,62,0,TAU)
     c.restore()
     oval(c,brass(c,-64,0,64,0),0,-27,65.88,16.37)
     oval(c,'#23191b',0,-27,61.63,12.82)
     oval(c,grad(c,0,-37,0,-13,'#1b2a32','#385a54','#92b093','#789a87'),0,-24.5,57.3,8.9)
     c.save();c.beginPath();c.ellipse(0,-24,56.23,8.49,0,0,TAU);c.clip()
     for(let i=0;i<47;i++){
       let x=r()*110-55,v=r()*16-33
       brush(c,i%2?'#eeffe194':'#0b272999',.42+r()*.79,x,v,x+6,v+1,x+15*r(),v)
     }
     for(let i=0;i<4;i++)oval(c,i%2?'#ffe49b':'#fc9970',i*22-42,-23+sin(i)*5,3.53,1.31,.14*(i-2))
     c.restore()
     // Four diagonal rows preserve the rear flower heads at full capacity.
     for(let i=0;i<n;i++){
       const [ax,ay]=[[-26,-110],[22,-99],[3,-82],[45,-80],[-46,-77],[-4,-116],[26,-60],[-22,-61],[-43,-96],[6,-51],[-4,-68],[39,-98]][i]
       const u=ax+r()*4-2,v=ay+4*r()
       const base=u*.57
       brush(c,'#192e22',4.15,u,v,base+3,-49,base,-17)
       brush(c,'#758539',1.54,u-.71,v,base+1,-49,base-.55,-18)
       for(let j of [-1,1])leaf(c,base,-34-r()*17,29+r()*11,j<0?-2.53-r()*.31:-.33-r()*.34,(j+i)%3===0,.235)
       bloom(c,u,v,m,.698+r()*.123-i*.008,r()*2,i%5)
     }
     for(let j=0;j<5;j++)brush(c,['#ffe59f','#8b5225','#241819','#f6c074','#2d1712'][j],j===2?3.47:1.9,-64,-23+j*2.66,0,-1+j*2.66,64,-23+j*2.66)
     for(let u of [-1,1]){
       local(c,u*57,-3,1,0,()=>{
        c.scale(u,1)
        brush(c,'#37201b',4.13,0,0,19,4,21,36,-1,33)
        brush(c,'#df9c50',2.42,0,0,19,4,21,36,-1,33)
        brush(c,'#fee39aa7',.86,0,-1,19,3,20,35,-1,32)
        bronze(c,0,0,4.33)
       })
     }
     enamel(c,-45,6,90,55,12,m===1)
     bloom(c,-23.76,33.3,m,.545,-.3,2)
     text(c,String(n),14,34,28,'#fff5d9')
     for(let [u,v] of [[41,-3],[-47,11],[-43,52]])dew(c,u,v,1.95)
   })
   c.drawImage(tex,x-83,267,166,250)
 }
 function casework(c,limit){
   const tex=plate('desk'+limit,667,240,2.05,t=>{
     t.translate(0,-304)
     plank(t,29,382,588,136,492,false,true)
     for(let x=40;x<593;x+=52)plank(t,x,396,51,113,x,true,x%3===0)
     rect(t,grad(t,0,387,0,502,'#21121ad2','#25101368','#45312344','#1c1018c1'),30,389,586,118)
     plank(t,23,502,602,23,167,false,true)
     for(let u of [24,611]){
       rect(t,brass(t,u,0,u+16,0),u,499,16,27,2);nail(t,u+8,511,3.03)
     }
     for(let y of [504,521])line(t,'#bd7748',1.12,44,y,610,y)
     rect(t,'#3c211a',13,355,625,45,3.6)
     plank(t,12,355,626,30,701)
     plank(t,12,383,626,17,691,false,true)
     rect(t,grad(t,12,0,638,0,'#481e1a53','#ffdc8c43','#ffcc705b','#84391931'),12,355,626,34)
     for(let i of [0,1])line(t,i?'#ffd08a':'#ffe8aa',i?.86:1.23,14,356+i*27,636,356+i*27)
     line(t,'#d08a49',1.44,14,395,638,395)
     for(let u of [23,624]){
       rect(t,brass(t,u-15,0,u+12,0),u-10,378,22,25,2)
       nail(t,u+.5,390,4.18)
     }
     enamel(t,319,404,280,91,13,true)
     for(let s of [-1,1]){
       local(t,459+s*139,452,1,0,()=>{
         t.scale(s,1)
         path(t,brass(t,-9,0,14,0),'M-8 -22Q-5 -9 8 -11L13 -4Q6 0 13 4L8 11Q-5 9 -8 22Z','#64301b',1)
         nail(t,3,0,3.86)
       })
     }
     if(limit===5){
       for(let x of [302,605]){
         plank(t,x,398,10,104,518+x,true,true)
         for(let y of [403,496])nail(t,x+5,y,3.31)
       }
       plank(t,312,491,294,12,77,false,true)
       for(let j=0;j<5;j++)bronze(t,347+j*56,496,2.61)
     }
     line(t,'#d6a05d84',.84,334,443,585,443)
     line(t,'#d6a05d82',.66,505,448,505,481)
     text(t,limit===4?'单层架':'双层架',390,426,20,'#ffda91')
     for(let i=0;i<limit;i++){
       const u=420+(i-(limit-1)*.5)*(limit===5?33:38)
       path(t,'#082926b8','M'+(u-13)+' 454q12 3 26 0l-7 25q-6 4 -12 0Z','#ae8a53',.8)
       line(t,'#c9a876ac',.92,u-5,468,u+6,468)
       line(t,'#c9a876ac',.92,u,462.5,u,473.5)
       oval(t,'#ffde944a',u,478,2,.87)
     }
     // The desk keeps actual props behind the empty or filled buckets.
   })
   c.drawImage(tex,0,304,667,240)
 }
 function counter(c,r,t){
   c.save();c.lineJoin=c.lineCap='round'
   casework(c,r.limit)
   for(let m=0;m<2;m++)bin(c,93+145*m,m,r.available[m]-r.need[m])
   const n=r.plan.wrap.reduce((a,b)=>a+b,0),limit=r.limit
   text(c,'已扎  '+n+' / '+limit,514,427,20,'#fff2ce')
   const orders=r.plan.wrap.flatMap((q,v)=>Array(q).fill(v))
   for(let i=0;i<n;i++){
     const u=420+(i-(limit-1)*.5)*(limit===5?33:38)
     vapor(c,u+3,476,20,9,'#160c13c4')
     bouquet(c,u,466,orders[i],.365+(limit===4?.019:0),(i-(limit-1)*.5)*.053)
   }
   text(c,r.stamp?'已配齐':'待配花',545,466,19,r.stamp?'#cbfabb':'#ffedca')
   c.restore()
 }
 function anchored(c,p){
   const d=PetalBook.days[p.id-1]
   shadeLamp(c,d,p.t)
   PetalVisitors.keeper(c,p)
 }
 function willow(c,d,t){
   const p=profiles(d),wind=d.id===4?1.94:.74
   const trunk=plate('willow:'+d.id,159,239,1.64,c=>{
     const r=rng(361)
     path(c,grad(c,152,0,116,50,p[4],p[9],'#241621'),'M164 -8H67Q92 3 111 4Q140 9 151 60L164 63Z')
     for(let j=0;j<12;j++){
       let x=62+r()*98,y=-13+r()*23
       grove(c,d,r,x,y+12,.81,j%6===0)
     }
   })
   c.drawImage(trunk,W-159,0,159,239)
   for(let i=0;i<7;i++){
    let x=1048+6.61*i,y=4+6*sin(i*3.11)
    const sprig=plate('sprig:'+d.id+'-'+i,58,257,1.37,c=>{
      const r=rng(630+i),h=116+i*15+sin(i*5.13)*31
      const colors=[p[9],p[5],dye(p[10],p[5],.46),dye(p[10],p[8],.17)]
      brush(c,p[5],1.46,30,-1,10,22,39,h*.86,21,h)
      for(let j=0;j<26;j++){
        let u=j/26,v=1-u,k=u*u*u
        const x=30*v**3+30*v*v*u+117*v*u*u+21*k,y=66*v*v*u+2.58*h*u*u*v+h*k
        const s=j%2===0?1:-1
        local(c,x,y,1-u*.33,s*(.24+.51*r()),()=>{
          const a=j%4
          const tone=grad(c,-6,-2,6,19,colors[max(0,a-1)],colors[a],colors[min(3,a+1)])
          path(c,tone,'M0 0Q-8 9 1 29Q5 20 4 12Q4 3 0 0Z',p[9]+'91',.42)
          brush(c,p[8]+'54',.59,0,2,-.82,10,1,24)
        })
      }
    })
    local(c,x,y,1,.041+wind*(.066+.046*sin(2*t+.7*i)+.03*cos(i+t*1.34)),()=>{
      if(i===6)c.scale(.87,.93)
      c.drawImage(sprig,-29,0,58,257)
    })
   }
 }
 function ropeCoil(c,d){
    const foreground=plate('flowerFrame',W,152,2,c=>{
      const r=rng(611)
      vapor(c,1084,92,88,32,'#150b10bd')
      for(let j=0;j<8;j++){
       let y=115-j*4.36
       c.save();c.translate(1080,y);c.scale(1,.29)
       arc(c,'#432818',18,0,0,51,0,TAU)
       arc(c,'#ae743b',13,0,0,51,0,TAU)
       for(let i=0;i<60;i++){
        let a=i*TAU/60+j*.18
        brush(c,'#f8d18e',2.71,46*cos(a),46*sin(a),49*cos(a+.069),49*sin(a+.069),56*cos(a+.084),56*sin(a+.084))
        brush(c,'#663a25',1.64,46*cos(a),46*sin(a),50*cos(a+.027),50*sin(a+.027),56*cos(a+.038),56*sin(a+.038))
       }
       c.restore()
      }
      hawser(c,1087,98,982,144,6.15,10)
      // Framing foliage never obscures a paw, a foot or a stock label.
      for(let [x,y,k,m,n] of [[34,154,.86,1,88],[98,161,.59,2,51],[14,127,.67,0,51],[1040,160,.84,3,51],[1102,132,.96,2,76],[966,166,.55,1,22]]){
        underbrush(c,r,x,y,k,m,n)
        hydrangea(c,r,x,y-14*k,k,m)
      }
      for(let [x,y,f] of [[1058,119,3],[1092,88,1],[31,124,0],[67,139,3]])hydrangea(c,r,x,y,1.05,f)
    })
    c.drawImage(foreground,0,418,W,152)
 }
 function orderCard(c,d,r,p){
   const ready=!!r.stamp&&p.paired
   const name=d.ask.split(' · ')[0],item=PetalBook.products[d.key].label
   const gift=ready?2:r.stamp?1:r.plan?.wrap[d.key]===1?3:0
   const tag=plate('tab:'+d.id+'/'+gift,300,128,2.12,c=>{
     const q=rng(82)
     for(let x of [41,259]){
       line(c,'#613015',5.1,x,-1,x,20);line(c,'#edbf79',1.24,x-1.02,-1,x-1.02,20)
       nail(c,x,23,3.16)
     }
     c.translate(8,16)
     const shape='M9 1H271Q273 10 282 10V69Q274 69 272 78H11Q10 68 0 68V11Q11 11 9 1Z'
     c.save();c.translate(1.27,4.43);path(c,'#3515247c',shape,'#3315155c',6);c.restore()
     path(c,grad(c,1,1,282,66,'#854721','#ffdd87','#794220','#b9793d'),shape,'#542c1a',1.62)
     c.save();c.translate(6,4);c.scale(.958,.887)
     path(c,grad(c,0,0,3,75,'#ffe7a8','#fff4cf','#f9e8bd','#edc27f'),shape,'#532716',1.78)
     c.restore()
     stipple(c,q,16,8,247,60,1381,'#6f462329',.74)
     line(c,'#a477436e',.87,85,36,249,36)
     line(c,'#fffdf2a9',.87,86,37,249,37)
     for(let x of [33,248]){
       oval(c,'#683619',x,5,3.59,3.63);arc(c,'#ffdd9e',1.06,x,5,3.24,0,TAU)
       line(c,'#a97540',2.85,x,-6,x,5)
     }
     vapor(c,46,49,34,18,'#653a247a')
     oval(c,grad(c,3,10,61,62,'#0d3735','#17746a','#173035'),48,39,32.87,32.5)
     arc(c,'#eab05d',1.17,48,39,30.3,0,TAU)
     bouquet(c,48,40,d.key,.524,-.18)
     text(c,'来客  ·  '+name,165,23,16,'#7e472b','serif')
     const reply=['船员们会喜欢的','客栈又添新花了','给新船添彩啦','门廊有花香了','谢谢你的谢幕花','花船上再见'][d.id-1]
     const caption=ready?reply:gift===1?'请收下这两束':gift===3?item+' 还差 1 束':item+' × 2 束'
     text(c,caption,ready?160:167,54,ready?18:19,'#123e37')
     if(ready)seal(c,251,54,11.56)
     else{
       for(let x of [gift===3?91:93,gift===3?238:236]){
         const a=x===93?-1:1
         path(c,'#a65231','M'+x+' 54l4 -4 4 4 -4 4Z')
         line(c,'#b0623b',1.12,x+4+6*a,54,x+4+14*a,54)
       }
     }
     // Cord, toggle, tassel.
     for(let j=-4;j<=4;j++)brush(c,j%2?'#d24928':'#f7aa42',1.39,259+j*.29,80,259+j*.67,95,258+j,104+j%2)
     nail(c,259,81,3.69);nail(c,259,88,4.24)
   })
   c.drawImage(tag,796,0,300,128)
 }
 function air(c,d,t,end,p,r){
  const lampOn=night(d),wet=rain(d)
  // Translucent foreground effects taper off at the faces and the grip.
  const xFace=p.client[0]-12-11*p.bow,yFace=p.client[1]-(d.id===2?67:75)+5*p.bow+4*p.nod
  const shelter=(x,y)=>{
    let a=1
    if(x>638&&x<1024&&y>195&&y<424)a=ease(hypot((x-xFace)/81,(y-yFace)/53),.89,1.32)
    if(x>272&&x<634&&y>117&&y<353)a*=ease(hypot((x-p.cat[0]-11)/92,(y-p.cat[1]+62)/65),.94,1.29)
    if(p.inView&&y>267&&y<492&&x>473&&x<909){
      const g=hypot((x-p.bundle[0])/69,(y-p.bundle[1]-3)/35)
      a*=ease(g,.56,1.03)
    }
    return a
  }
  c.save();c.lineCap=c.lineJoin='round'
  willow(c,d,t);ropeCoil(c,d)
  if(wet){
   let dense=d.id===4
   for(let i=0;i<(dense?367:230);i++){
    let y=(i*103.931+t*(514+(i%3)*54))%605-21,x=(22+i*471.21+(dense?-.49:-.16)*y+W)%W
    if(x<618&&y>0)continue
    let k=i%2?1:.62
    const alpha=shelter(x-4,y+9)*ease(x,618,642)
    if(alpha<=.009)continue
    c.globalAlpha=alpha*(i%3?.74:1)
    line(c,i%4?'#d4eee368':'#e4f4ff9a',i%3?.9:1.34,x,y,x-k*(dense?9:3),y+18*k)
    c.globalAlpha=1
   }
   for(let j=0;j<46;j++){
    let x=(33+j*194)%1111,y=239+(j*29)%185,f=(t*1.4+j*.43)%1
    if(x<626||x>736&&x<991&&y>267)continue
    c.beginPath();c.ellipse(x,y,19*f,4*f,0,.17,5.6);c.lineWidth=1;c.strokeStyle='rgba(228,247,247,'+(.74*(1-f))+')';c.stroke()
   }
  }
  if(wet){
    // The characters are under the edge of the awning. Rain streaks finish
    // on the exposed boards, each crown breaking into two short droplets.
    const gust=d.id===4?1:.25
    for(let j=0;j<61;j++){
      const x=627+((98.84+j*139.526)%469),y=437+((47.2+j*71.71)%136)
      if(x>754&&x<994&&y<526||x>1007&&y>486)continue
      const u=(t*(1.15+.26*gust)+j*.29667)%1
      if(u>.68)continue
      const k=u/.68,a=x-3*gust*k,w=(16+j%7)*k,h=3.36*k
      c.save()
      c.globalAlpha=.77*(1-k)
      c.strokeStyle='#dbfff8';c.lineWidth=.88
      c.beginPath();c.ellipse(a,y,w,h,0,.49,4.72);c.stroke()
      c.strokeStyle='#284657'
      c.beginPath();c.ellipse(a+.76,y+.3,w*.8,h*.86,0,2.82,5.96);c.stroke()
      if(k<.64){
        const rise=sin(PI*k/.64)
        let base=y-rise*(2+j%5)
        for(const s of [-1,1]){
          const x=a+s*k*13
          line(c,'#f4f8e6',1.12,x-.76*s,base+rise*1.4,x,base-.54*s)
        }
      }
      c.restore()
    }
    // Loose beads fall from the outermost leaves in the rains.
    for(let i=0;i<4;i++){
      const u=(t*(.89+i*.141)+i*.469)%1,q=ease(u,0,.79)
      const x=633+13*i-24*gust*q*q,y=147+10*i+353*q*q
      if(y>288&&y<434)continue
      local(c,x,y,1,.076+gust*.19,()=>{
        c.scale(1,1+.991*q);dew(c,0,0,.72+1.42*(1-u))
      })
    }
  }
  if(lampOn||wet||d.id===5){
   rect(c,lampOn?'#14194731':wet?'#152f4422':'#a7453614',0,0,W,H)
   for(let [x,y] of [[67,169],[585,169]]){
    glow(c,x,y,113,lampOn?'#ff932b66':'#ff97133d');glow(c,x,y,53,'#ffd74f43')
   }
   if(lampOn){
    for(let j=0;j<53;j++){
      let x=(j*513.917)%1125+6*sin(j+t),y=87+(j*147.17)%434+6*cos(t*1.5+j)
      let k=.56+.42*cos(j+t*2)
      if((x>689&&x<993&&y>116&&y<467)||(x>315&&x<588&&y>94&&y<328)||y>378&&x<638)continue
      glow(c,x,y,k*9+3,'#ffd85077');oval(c,'#ffec93c9',x,y,k*1.36,k*1.35)
    }
   }
  }
  if(!wet)for(let j=0;j<26;j++){
    let u=(j*136.2+46*t)%1160,v=(j*111.612+t*(23+4*(j%2)))%630
    let a=j+2*t,x=u+sin(a)*11
    const alpha=shelter(x,v)*(1-(1-ease(x,592,650))*ease(v,331,385))*(1-ease(x,420,494)*(1-ease(x,904,955))*ease(v,282,333)*(1-ease(v,407,474)))
    if(alpha<.014)continue
    c.globalAlpha=alpha*.86
    oval(c,j%3?'#fff2bcdb':'#fa9877ce',x,v,2+1.47*cos(a),3.71,a*.57)
    c.globalAlpha=1
  }
  orderCard(c,d,r,p)
  if(p.phase>.78&&p.phase<1){
    const u=(p.phase-.78)/.22
    for(let j=0;j<15;j++){
      let a=j*2.399,x=p.bundle[0]+cos(a)*u*104,y=p.bundle[1]+sin(a)*u*72-77*u
      const alpha=shelter(x,y)*sin(PI*u)
      if(alpha<.01)continue
      c.globalAlpha=alpha
      if(j%3===0)glow(c,x,y,8,'#ffbd475e')
      oval(c,j%2?'#ffbc51':'#ffffb7',x,y,(1.72+.65*cos(a+u*5.6))*sin(PI*u),3.38*sin(PI*u),a+u*1.5)
      c.globalAlpha=1
    }
  }
  c.restore()
 }
 const {action}=PetalVisitors
 window.PetalPier={W,H,harbor,tide,stall,counter,air,bouquet,bloom,cat:anchored,guest:action}
})()
