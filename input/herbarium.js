/* Petal Quay • from the cultivation beds to the wrapping table.
   Units are stage pixels. Each flower is a deterministic, layered specimen. */
'use strict'
;(()=>{
 const {cos,sin,sqrt,abs,PI,TAU,rng,grad,halo,poly,oval,rect,line,arc,brush,path,local,plate,stipple}=PetalPaint
 function dew(c,x,y,r){
   local(c,x,y,r,0,()=>{
     oval(c,'#30201852',.2,.39,1.02,.76,-.48)
     oval(c,halo(c,.18,.2,1.22,'#ffeebe1a','#d9f2eb40','#5e562843'),0,0,1,.89,-.36)
     brush(c,'#fffad3a9',.2,-.13,.78,.79,.84,.88,-.35)
     oval(c,'#fffde9ef',-.37,-.35,.3,.19,-.54)
     oval(c,'#fff5d79c',.13,-.58,.11,.1)
   })
 }
 // Nerve and margins follow one continuous curve on the folded blade.
 function leaf(c,x,y,L,a,bright=false,aspect=.27){
   const id=(bright?2:0)+(Math.floor(L*7)%2?1:0)
   const image=plate('newLeaf'+id,85,58,2.25,k=>{
     k.translate(5,30);let r=rng(5234+id*30)
     let q=id%2?-1:1
     k.scale(1,q)
     let base=bright?['#faf5a1','#a9bf57','#638636','#26452a']:['#a0be68','#467c46','#175240','#082f2d']
     let f=path(k,grad(k,38,-20,48,18,...base),'M0 0C5 -12 24 -26 58 -12Q66 -8 75 -9Q67 -4 59 3Q32 27 5 5Z',base[3]+'70',.75)
     k.save();k.clip(f)
     path(k,grad(k,7,0,68,-7,'#0325188d','#a3b25322','#fffac453'),'M-2 0Q26 -1 49 -6Q63 -9 78 -9L76 24H-1Z')
     for(let j=0;j<10;j++){
       let u=6+j*6.35,v=-.062*u-.001*u*u,w=12-.076*u
       for(let z of [-1,1]){
         brush(k,'#15241241',.83,u,v+z*.2,u+7,v+z*(1.38+r()),u+14,v+z*w*1.12)
         brush(k,'#effabb57',.59,u+.3,v,u+6,v+z*(1.37+r()),u+14,v+z*w)
       }
     }
     stipple(k,r,1,-18,72,34,165,'#16301432',1.17)
     brush(k,'#1633228e',2.13,.6,1.4,23,.58,56,-8,76,-8)
     brush(k,'#fff5b6b8',1.02,.3,0,29,-.8,59,-9.4,76,-8.67)
     brush(k,'#fdffcc9f',1.28,7,-5,17,-18.9,34,-18.9,58,-11.79)
     if(id===2||id===1){dew(k,39,3,2.54);dew(k,34,5.6,1.11)}
     k.restore()
   })
   local(c,x,y,L/75,a,()=>{c.scale(1,aspect/.24);c.drawImage(image,-5,-30,85,58)})
 }
 function bud(c,x,y,k,a,m=0){
   local(c,x,y,k,a,()=>{
     for(let s of [-1,1])leaf(c,0,1,10,-1.64+s*.55,s<0,.39)
     oval(c,halo(c,-2,-9,10,...(m?['#fff59d','#ef9a23','#805121']:['#ffbd98','#cb3443','#732339'])),0,-6.5,5.9,7.58)
     brush(c,m?'#fff69d':'#ffc0a3',.67,-4,-9,-4,-15,4,-14,2,-3)
     path(c,grad(c,-5,0,4,-4,'#244228','#6c9c4c','#193e28'),'M-6 -7Q-2 -1 1 -6Q1 -2 5 -5Q3 1 0 2Q-6 1 -6 -7Z')
   })
 }
 function flower(m,variant){
  let r=rng(5871+variant*31+m*491)
  return plate('bloom'+m+'-'+variant,68,68,3.6,c=>{
   c.translate(34,34)
   const red=m===0
   const rows=red?[[7,1],[6,.81],[5,.62],[5,.44]]:[[27,.999],[26,.84],[21,.666],[16,.514],[13,.36]]
   const shades=[
    ['#53182a','#a41630','#e63544','#ff8277','#ffcc99'],
    ['#57182f','#a91136','#d62442','#ff765e','#ffceb0'],
    ['#7c1a30','#ba1e37','#e83948','#fb7372','#ffd5ae'],
    ['#7a320e','#c4520e','#f29813','#ffd043','#fff5a8'],
    ['#804016','#c46413','#ed9b15','#ffdb53','#fffbd0']
   ]
   const [black,inner,body,rim,light]=shades[(red?0:3)+variant%(red?3:2)]
   oval(c,halo(c,1,3,32,inner,black,black+'00'),.5,2,33,32)
   for(const [idx,[n,k]] of rows.entries()){
    oval(c,halo(c,0,0,30*k,black+'f9',black+'8c',black+'00'),0,0,32*k,32*k)
    for(let j=0;j<n;j++){
     let a=(j/n+.016*idx)*TAU+idx*.33+(r()-.5)*.095+variant*.42
     let bend=(r()-.5)*(red?2.58:2.98),curl=r(),lightness=(cos(a+.66)+1)*.5
     local(c,(red?2.4:1.8)*sin(a),-(red?2:1.8)*cos(a),k*(.881+.115*r()),a,()=>{
       c.scale((red?.96:.81)+r()*.296,1)
       const form=new Path2D()
       let l=bend,h=(red?27.3:29.7)+r()*.68
       form.moveTo(0,1)
       if(red){
         form.bezierCurveTo(-3,-3,-15,-9,-12,-19)
         form.bezierCurveTo(-11,-26,-7,-h,-3+l,-h+.45)
         form.quadraticCurveTo(l-1,-h+.52+2*curl,l+2,-h)
         form.bezierCurveTo(9,-h-3*curl,14,-19,11,-11)
         form.quadraticCurveTo(9,-6,0,1)
       }else{
         form.bezierCurveTo(-1,-7,l-4.12,-19,l-2.92,-26.1)
         form.bezierCurveTo(l-2.74,-h-2.2,l+2.04,-h-2.4,l+2.5,-26)
         form.bezierCurveTo(l+3.6,-22,2,-8,0,1)
       }
       let paint=grad(c,-1,0,l+1,-h,black,inner,body,rim,lightness>.58?light:rim)
       let s=path(c,paint,form,black+(red?'8c':'57'),red?.48:.37)
       c.save();c.clip(s)
       let W=red?12:2.82
       const fold=grad(c,-W,-15,W,-16,light+'74',inner+'08',black+'36',light+'50',black+'6b')
       rect(c,fold,-17,-33,34,34)
       for(let v=0;v<(red?19:5);v++){
         let f=(r()*2-1)*W
         brush(c,v%2?light+'58':black+'31',r()*.33+.13,0,-1,f*.32,-14,f+l,-16,f*1.09+l,-h+2.48*r())
       }
       if(red){
         path(c,grad(c,-7,-27,2,-20,light+'f4',rim+'71',body+'00'),'M-13 -26Q-4 -23 -4 -17Q-4 -24 9 -26L6 -31H-16Z')
         brush(c,'#ffedd5bc',.59,-11,-20,-9,-25,-6,-27,-2+l,-26)
         brush(c,'#ffb59c9d',.56,4+l,-26,14,-22,10,-16,8,-11)
         brush(c,light+'6f',.46,6,-21,7,-17,.8,-9)
       }else{
         brush(c,'#fff8b7c3',.47,-.9,-9,l-2.9,-23,l-.68,-28.8)
         brush(c,black+'56',.61,.16,-8,l+2,-15,l+.71,-23)
       }
       rect(c,grad(c,0,-30,0,0,black+(lightness>.48?'02':'24'),inner+'0b',black+'88'),-17,-33,34,37)
       c.restore()
     })
    }
   }
   oval(c,halo(c,0,0,11,red?'#ce6b17':'#cb590f',red?'#901528':'#9b460d',black+'00'),0,0,11,11)
   for(let i=0;i<(red?51:86);i++){
    const a=i*2.399,u=(red?sqrt(r()):sqrt(i/85))*(red?7.3:7.9),x=u*cos(a),y=u*sin(a)
    if(red)line(c,'#ffd774',.47,x*.42,y*.41,x,y)
    oval(c,'#8e390dd0',x+.21,y+.41,1.1,.98,a)
    oval(c,i%3?'#ffc73f':'#ffe374',x-.08,y-.13,1.02,.7,a)
    oval(c,'#fffcbaa9',x-.31,y-.41,.63,.32,a)
   }
   if(variant%2===0)for(let j=0;j<3;j++){
     let x=cos(j*1.4+1)*17,y=sin(j*1.4+1)*16
     dew(c,x,y,1.27+.38*cos(j))
     dew(c,x+1,y-2.88,.56)
   }
  })
 }
 function bloom(c,x,y,m,k=1,angle=0,variant=0){
  local(c,x,y,k,angle,()=>c.drawImage(flower(m,abs(variant%5)),-34,-34,68,68))
 }
 const ribbons=[['#50152c','#a72439','#ef7b64'],['#143638','#137464','#9ccf9a'],['#472035','#a83d41','#ff9661']]
 function bow(c,x,y,k,a,type){
   local(c,x,y,k,a,()=>{
     const [edge,thread,sheen]=ribbons[type]
     oval(c,halo(c,0,4,21,'#3c1726af','#612f1e00'),0,4,27,21)
     for(let side of [-1,1]){
       c.save();c.scale(side,1)
       const gloss=grad(c,-2,6,11,16,edge,thread,sheen,thread,edge)
       path(c,gloss,'M-3 -1Q6 9 6 23L12 18L18 21Q14 7 2 -2Z',edge,.64)
       brush(c,'#ffdc9296',.81,.5,2,6,10,8,19)
       brush(c,'#fff5bb9f',.53,2,-1,10,6,15,18)
       path(c,grad(c,2,-6,8,6,sheen,thread,edge,edge),'M0 0C15 -13 24 -12 22 1C21 10 7 8 0 0Z',edge,.79)
       path(c,grad(c,9,-7,13,2,sheen,thread,edge,thread),'M1 0Q13 -9 18 -5Q25 -1 16 5Q10 5 2 2Z')
       path(c,grad(c,8,-8,11,6,sheen,thread,edge),'M1 2Q8 -2 16 -2Q18 -1 17 1Q12 6 1 2Z')
       brush(c,'#fff1b0b0',.82,2,1,10,-4,20,-6,18,2)
       brush(c,'#ffdf98d3',.86,0,-1,16,-14,22,-8,21,-2)
       c.restore()
     }
     rect(c,grad(c,-5,1,4,-1,edge,thread,sheen,thread,edge),-4,-4,8,9,2.8)
     oval(c,'#ebb55f',0,0,2.23,2.26);oval(c,'#fff2c1',-.64,-.69,.87,.69)
   })
 }
 function wrapping(type){
  return plate('paper'+type,118,126,3,c=>{
   c.translate(59,60);let r=rng(200+type)
   // Warm and cool tissue in alternating folds. Open corners separate the blooms.
   for(const f of [-1,1]){
     c.save();c.scale(f,1)
     path(c,grad(c,-33,-18,9,17,'#ffefbe','#bc7946','#713620'),
       'M-5 47L-46 -13Q-50 -25 -40 -39Q-24 -34 -12 -51L17 -36L11 42Z','#6c482a',.83)
     path(c,grad(c,-36,-39,8,-8,'#fff5d4','#f4dba2','#b67943'),
       'M-30 -36L-20 -55Q-10 -52 2 -45L21 -22L-5 30Z')
     brush(c,'#fffbe2',1.19,-39,-38,-27,-34,-11,-50)
     brush(c,'#fff3cb',.83,-30,-34,-18,-51,5,-40)
     c.restore()
   }
   for(let j=0;j<12;j++)leaf(c,r()*17-9,6,39+r()*21,-2.89+r()*2.61,j%4===1,.24)
   for(let i=0;i<2;i++){
     const x=i?16:-15,y=i?-14:-22
     line(c,'#143a26',5,x,y,i?-4:6,59)
     line(c,'#649049',3.12,x,y,i?-4:6,59)
     line(c,'#c9db82',.95,x,y,i?-3:7,58)
     bloom(c,x,y,type===1?i:type/2,.843+i*.034,(i-.5)*.91,i+type)
   }
   for(let j=0;j<6;j++){
     let x=-34+j*13+r()*6,y=4+r()*8
     leaf(c,x*.78,y+3,12+r()*6,-.18-2.85*r(),j%3===0,.19)
     for(let i=0;i<4;i++){
       let u=x+r()*6-3,v=y-r()*11
       line(c,'#68672e',.52,x*.81,y+4,u,v)
       oval(c,'#e6d29b',u,v,1.54,1.68);oval(c,'#fffae5',u-.31,v-.41,1.24,1.16)
     }
   }
   let paper=path(c,grad(c,-30,14,24,18,'#7e4528','#e2ae6b','#fee2af','#cc9057','#8f4726'),
     'M-42 -5Q-5 18 35 8L15 50Q1 55 -12 53Z','#65341b',.86)
   c.save();c.clip(paper)
   path(c,grad(c,-29,12,-13,25,'#fff1c1','#ae703b55'),'M-40 -5L-10 35L-9 15Z')
   stipple(c,r,-40,-5,80,59,550,'#421d102e',.76)
   c.restore()
   const right=path(c,grad(c,-17,8,21,45,'#fff8d7','#f2c78e','#c98b52','#8b4326'),
     'M39 -5Q23 30 16 48Q4 51 -12 54L-16 29Q13 13 39 -5Z','#713b22',.64)
   c.save();c.clip(right)
   path(c,'#ffe3ba9c','M40 -5L7 24L10 39Z')
   path(c,'#6d341a4d','M20 16L-8 56L-7 28Z')
   stipple(c,r,-40,-5,80,59,470,'#62261735',.67)
   for(let j=0;j<68;j++){
     let x=-23+r()*48,y=13+r()*36
     line(c,j%2?'#693a1b28':'#fffdc53d',.43,x,y,x-1.65,y+1.41)
   }
   c.restore()
   brush(c,'#fffcda',1.13,-41,-4,-19,8,4,10)
   brush(c,'#fffcd8',1.19,-15,29,15,13,38,-4)
   brush(c,'#98642c',.65,-13,31,15,16,36,1)
   brush(c,'#fff7cbab',.83,-9,51,5,49,16,46)
   let [edge,color,sheen]=ribbons[type]
   path(c,grad(c,-22,25,21,25,edge,color,sheen,color,edge),'M-22 23Q-1 21 22 18L20 26Q-2 29 -20 31Z',edge,.74)
   brush(c,'#f2c985',1,-21,25,1,23,20,20)
   bow(c,-1,25,.94,-.097,type)
  })
 }
 function bouquet(c,x,y,m,k=1,a=0){local(c,x,y,k,a,()=>c.drawImage(wrapping(m),-59,-60,118,126))}
 function seal(c,x,y,r){
   local(c,x,y,r/8,0,()=>{
     oval(c,'#552413ae',.97,1.26,8.21,7.82)
     path(c,grad(c,-4,-8,3,7,'#ffdab2','#cc4328','#851d1f','#531521'),
       'M-7 -2Q-9 -7 -3 -7Q-1 -10 4 -7Q9 -7 7 -2Q10 1 7 5Q5 9 1 7Q-4 10 -6 6Q-10 4 -7 -2Z','#6a2122',.77)
     oval(c,'#8d281e',0,-.5,5.8,5.8);arc(c,'#edb664',.84,0,-.5,5.7,0,TAU)
     for(let j=0;j<5;j++)oval(c,'#ffdc8a',2.67*cos(j*1.257-.3),-.5+2.67*sin(j*1.257-.3),1.99,1.12,j*1.257-.3)
     oval(c,'#ffecb7',0,-.5,.74,.76)
     arc(c,'#fff2c39e',.64,0,-.57,6.5,-2.6,-1.04)
   })
 }
 // Stems, the outer gusset and both tied bouquets move in the seal's local frame.
 function pair(c,x,y,kind,a=0,flutter=0,pressure=null){
  local(c,x,y,1,a,()=>{
   for(let dir of [-1,1]){
     let [edge,thread,sheen]=ribbons[kind]
     local(c,dir*4,3,1,-.54*dir+flutter*.16,()=>{
       path(c,grad(c,-5,3,7,21,edge,thread,sheen,edge),
        'M-4 0Q-2 14 -7 30L-1 26L3 31Q7 19 4 1Z',edge,.6)
       brush(c,'#f4cc81',.74,-2,3,-1,13,-5,27)
     })
   }
   bouquet(c,-20,-20.2,kind,.858,-.336)
   bouquet(c,19,-18.83,kind,.861,.301)
   const gusset=path(c,grad(c,-22,4,22,4,'#784124','#bc7845','#f8c681','#df9c58','#90401d'),
      'M-25 -9Q-1 -3 23 -9L15 24Q4 28 -13 25Z','#713417',.83)
   c.save();c.clip(gusset)
   poly(c,'#f7e4b99e',-1,13,17,4,4,26)
   poly(c,'#72331b6b',-18,15,-7,24,4,20,-14,7)
   line(c,'#ffe79d97',.77,-13,23,0,21,15,14)
   c.drawImage(plate('dustWrap',52,36,3,k=>stipple(k,rng(722),0,0,52,36,340,'#44251344',.69)),-26,-10,52,36)
   c.restore()
   const [edge,thread,sheen]=ribbons[kind]
   path(c,grad(c,-26,0,24,0,edge,thread,thread,edge),'M-26 -11Q0 -6 25 -11L22 6Q0 12 -23 7Z',edge,1)
   for(let offset of [-8,4]){
    brush(c,'#ffd989',.84,-23,offset,0,offset+4,22,offset-.5)
    brush(c,'#d69754',.43,-23,offset+1.34,0,offset+5.34,22,offset+.86)
   }
   brush(c,'#f4d192',1.31,-23,-5,0,1,23,-3)
   brush(c,'#ffe7ad',.86,-23,2,0,-1,22,-6)
   if(pressure){
     const [giving,taking,under,weight]=pressure
     c.save();c.clip(gusset)
     for(const dir of [-1,1]){
       const load=dir<0?giving*(1-.27*weight):taking*(.71+.29*weight)
       if(!load)continue
       c.save();c.scale(dir,1);c.globalAlpha=load
       oval(c,halo(c,14,3,15,'#371114e9','#4c1f1175','#40211900'),14,4,17,16)
       // Compression creases converge at the thumb. The peaks take the light.
       for(let i=0;i<5;i++){
         const y=2.76*i+4.9,x=17-.59*i
         brush(c,'#73341581',.77,17,2.3,x+.36,y,4+i*1.5,y+1.48*i)
         brush(c,'#ffe9a980',.71,17,2.6,x+.4,y+1.06,5+i*1.5,y+.92+1.51*i)
       }
       c.restore()
     }
     if(under>0){
       c.globalAlpha=under
       oval(c,halo(c,-11,24,19,'#3a1515c9','#56281755','#370e1100'),-11,24,19,18)
       brush(c,'#f8d583de',.96,-13,21,-6,17,8,18)
       for(let i=0;i<3;i++){
        brush(c,'#5528189f',.82,-13,23,-8+i*2,20-i,-4+i*5,11+i*4)
        brush(c,'#ffe6999e',.78,-13,24,-8+i*2,21-i,-4+i*5,12+i*4)
       }
     }
     c.restore()
     c.save();c.globalAlpha=.46
     brush(c,'#fed387',1.28,-22,-8,-12+24*weight,-8+4*weight,21,-9)
     c.restore()
   }
   seal(c,0,-1,7.7)
  })
 }
 window.PetalFlowers={leaf,bloom,bud,bow,dew,bouquet,pair,seal}
})()
