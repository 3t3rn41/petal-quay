/* Independently measure the armature in 3D, its projected landmarks, reverse
   playback, support continuity and the attachment to each side of the binding. */
'use strict'
const A=require('node:assert/strict'),F=require('../input/transfer.js')
const {hypot,abs,acos,min,max,cos,sin,PI,atan2}=Math
const degrees=180/PI
const distance=(a,b)=>hypot(...a.map((x,i)=>x-b[i]))
const rotation=(a,b)=>abs(atan2(sin(a-b),cos(a-b)))*degrees
const bendAt=(l,r,h)=>degrees*acos(max(-1,min(1,(l*l+r*r-h*h)/(2*l*r))))
// Segment distance in the common shoulder space, including the ends of each
// segment. A short projected forearm can conceal an arm passing through a wrist.
function clearance(a,b,c,d){
 const diff=(a,b)=>a.map((x,i)=>x-b[i])
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),clip=v=>max(0,min(1,v))
 const u=diff(b,a),v=diff(d,c),w=diff(a,c)
 const k=dot(u,u),m=dot(v,v),h=dot(u,v),i=dot(u,w),j=dot(v,w)
 let t=clip((h*j-m*i)/max(1e-12,k*m-h*h))
 const r=clip((h*t+j)/m)
 t=clip((h*r-i)/k)
 return hypot(...w.map((x,i)=>x+u[i]*t-v[i]*r))
}
function verify(){
 const arms=['sleeve','rear','left','right'],limbs=[...arms,'near','far']
 const lengths=[[77,65,17],[76,63,17],[78,64,17],[78,64,17]]
 let shoulderDrift=0,minArmClearance=Infinity,elbowGap=Infinity,elbowDrop=Infinity
 let forearm2D=Infinity,lowerPocket=Infinity,sideGap=Infinity,cradles=0
 let high=0,drift=0,free=0,count=0,overlap=0,jerk=0,travel=0,anchorError=0,minFlex=180,maxFlex=0
 let maxWrist=0,smallest=100,minElbow=180,maxElbow=0,turn=0,maxDelta=0,minGripSeparation=Infinity
 let pairedStarts=0,heights=new Set(),arrivals=new Set()
 const {pick,lift,contact,receive,free:release,under}=F.timing
 A.ok(0<pick&&pick<lift&&lift<contact&&contact<receive&&receive<release&&release<under&&under<1)
 A.ok(F.duration>0&&F.duration<=3)
 for(let id=1;id<=6;id++)for(let direction of [1,-1]){
  let old,last
  for(let k=0;k<=180;k++){
    const u=direction===1?k/180:1-k/180
    const p=F.sample(id,.4*id+k/180*F.duration,u,u!==0)
    count++
    for(let index=0;index<limbs.length;index++){
      const key=limbs[index],a=p[key]
      const {start,bend,end,wrist,space,lengths:[l,r]}=a
      let flex
      if(index<4){
        A.deepEqual(a.lengths,lengths[index])
        for(let j=0;j<3;j++){
          high=max(high,abs(distance(space[j],space[j+1])-a.lengths[j]))
          A.equal(space[j].length,3)
        }
        const screen=[start,bend,wrist,end]
        screen.forEach((v,j)=>A.ok(distance(v,space[j].slice(0,2))<1e-8))
        flex=bendAt(l,r,distance(space[0],space[2]))
        A.ok(abs(a.bend3*degrees-flex)<1e-6)
        minElbow=min(minElbow,flex);maxElbow=max(maxElbow,flex)
        const wristFlex=180-bendAt(r,a.lengths[2],distance(space[1],space[3]))
        A.ok(abs(wristFlex-abs(a.flex)*degrees)<.0001)
        maxWrist=max(maxWrist,wristFlex)
        smallest=min(smallest,distance(bend,wrist))
        A.ok(rotation(a.hand,a.b)<15)
        if(old){
          turn=max(turn,rotation(a.hand,old[key].hand))
          maxDelta=max(maxDelta,abs(flex-old[key].bend3*degrees))
        }
      }else{
        high=max(high,abs(distance(start,bend)-l),abs(distance(end,bend)-r))
        flex=bendAt(l,r,distance(start,end))
        const side=key==='near'?-1:1
        const toe=id===2?[869+31*side,499]:[864+47*side,496]
        anchorError=max(anchorError,distance(toe,end))
        A.ok(((end[0]-start[0])*(bend[1]-start[1])-(end[1]-start[1])*(bend[0]-start[0]))*(id===2?-1:1)>0)
      }
      minFlex=min(minFlex,flex);maxFlex=max(maxFlex,flex)
      if(old){
        jerk=max(jerk,distance(bend,old[key].bend))
        travel=max(travel,distance(end,old[key].end))
      }
    }
    const g=p.left,b=p.right
    const grip=g.space,base=b.space
    shoulderDrift=max(shoulderDrift,abs(distance(grip[0],base[0])-100))
    A.ok(grip[0][0]>base[0][0]&&grip[0][2]>base[0][2])
    A.ok(g.bend[0]>b.bend[0]&&g.wrist[0]<g.bend[0]&&b.wrist[0]>b.bend[0])
    for(let a of [g,b]){
      forearm2D=min(forearm2D,distance(a.bend,a.wrist))
      elbowDrop=min(elbowDrop,a.bend[1]-a.start[1])
      A.ok(distance(a.bend,a.start)>48)
    }
    elbowGap=min(elbowGap,distance(g.bend,b.bend))
    for(let i=0;i<3;i++)for(let j=0;j<3;j++){
      minArmClearance=min(minArmClearance,clearance(grip[i],grip[i+1],base[j],base[j+1]))
    }
    if(p.supportGrip){
      cradles++
      A.ok(abs(base[3][2])<1e-6&&abs(grip[3][2])<1e-6)
      A.ok(g.end[0]>b.end[0]&&g.end[1]<b.end[1])
      const center=p.bundle[0]
      sideGap=min(sideGap,center-b.bend[0],g.bend[0]-center)
      lowerPocket=min(lowerPocket,g.bend[0]-b.bend[0])
    }
    A.deepEqual(p.rear.end,[397,363])
    A.deepEqual(p.rear.wrist,[386,359])
    A.ok(p.rear.bend[0]+48<p.sleeve.bend[0])
    A.equal(p.inView,u>0)
    A.equal(p.catGrip,u>=pick&&u<=release)
    A.equal(p.visitorGrip,u>=contact);A.equal(p.supportGrip,u>=under)
    if(!p.onTable&&!p.catGrip&&!p.visitorGrip)free++
    if(p.catGrip&&p.visitorGrip){
      overlap++
      if(!last)pairedStarts++
      minGripSeparation=min(minGripSeparation,distance(p.sleeve.end,p.left.end))
    }
    last=p.catGrip&&p.visitorGrip
    if(k===90&&direction===1)arrivals.add(p.bundle.slice(0,2).map(Math.round).join(','))
    const [x,y,a]=p.bundle
    heights.add(Math.round(y))
    function check(q,m,n){
      const dx=q[0]-x,dy=q[1]-y
      drift=max(drift,abs(cos(a)*dx+sin(a)*dy-m),abs(-sin(a)*dx+cos(a)*dy-n))
    }
    if(p.catGrip)check(p.sleeve.end,-17,3)
    if(p.visitorGrip)check(p.left.end,17,1)
    if(p.supportGrip)check(p.right.end,-14,24)
    if(p.onTable)A.equal(y,354)
    if(u===1)A.ok(p.paired&&p.supportGrip&&p.visitorGrip&&!p.catGrip)
    if(u===0)A.ok(!p.paired&&!p.visitorGrip&&!p.catGrip)
    old=p
  }
 }
 A.ok(high<1e-6&&drift<1e-6&&free===0&&overlap>=300)
 A.ok(jerk<6&&travel<7)
 A.equal(anchorError,0);A.equal(pairedStarts,12)
 A.ok(minFlex>30&&maxFlex<165)
 A.ok(minElbow>65&&maxElbow<165&&maxWrist<21&&smallest>26)
 A.ok(turn<7.2&&maxDelta<5.2&&minGripSeparation>33)
 A.equal(arrivals.size,6);A.ok(heights.size>70)
 A.ok(shoulderDrift<1e-6&&minArmClearance>32)
 A.ok(elbowDrop>12&&elbowGap>53&&forearm2D>32)
 A.ok(sideGap>62&&lowerPocket>140&&cradles>0)
 return {count,overlap,free,anchorError,receiver:{shoulderDrift,minArmClearance,elbowGap,elbowDrop,forearm2D,
     sideGap,settledElbowSpan:lowerPocket,cradles},minFlex,maxFlex,paths:arrivals.size,maxBoneError:high,maxGripError:drift,
   maxElbowStep:jerk,maxPawStep:travel,minElbow,maxElbow,maxWrist,projectedForearm:smallest,
   maxAngularStep:turn,maxFlexStep:maxDelta,minGripSeparation,pairedSeconds:(release-contact)*F.duration}
}
if(require.main===module)console.log('TRANSFER PASS',verify())
module.exports=verify
