/* A shoulder, elbow, wrist and palm in stage space. Z points toward the viewer.
   Both hands use the same paper coordinates. The lower body uses the original
   planted side view. Time and phase are independent so a handoff is reversible. */
'use strict'
;((root,make)=>{
 if(typeof module==='object')module.exports=make()
 else root.PetalTransfer=make()
})(globalThis,()=>{
 const {sin,cos,hypot,sqrt,min,max,atan2,acos,PI}=Math
 const TAU=2*PI
 const mix=(a,b,x)=>a+(b-a)*x,along=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t))
 const cap=t=>min(1,max(0,t))
 const ease=(t,a,b)=>(t=cap((t-a)/(b-a)),t*t*(3-2*t))
 const smooth=(t,a,b)=>(t=cap((t-a)/(b-a)),t*t*t*(10+t*(-15+6*t)))
 const enter=(t,a,b,k=.32)=>(t=cap((t-a)/(b-a)),smooth(t+k*t*(1-t),0,1))
 // A broad, single velocity peak. Both ends have zero speed and acceleration.
 const glide=(t,a,b)=>(t=cap((t-a)/(b-a)),smooth(t,0,1)+7.3*(t*(1-t))**3*(1-2*t))
 const dot=(a,b)=>a.reduce((v,n,i)=>v+n*b[i],0)
 const norm=a=>a.map(x=>x/hypot(...a))
 const move=(a,b,x=1)=>a.map((v,i)=>v+x*b[i])
 const diff=(a,b)=>move(a,b,-1)
 const pivot=([x,y,a],u,v)=>[x+u*cos(a)-v*sin(a),y+u*sin(a)+v*cos(a)]
 const angle=(a,b)=>atan2(b[1]-a[1],b[0]-a[0])
 function joint(start,end,l,r,sign){
  const dx=end[0]-start[0],dy=end[1]-start[1],d=hypot(dx,dy)
  const a=(d*d+l*l-r*r)/(2*d),b=sign*sqrt(max(0,l*l-a*a))
  return {start,bend:[start[0]+(a*dx-b*dy)/d,start[1]+(a*dy+b*dx)/d],end,lengths:[l,r]}
 }
 // Solve the elbow on the intersection circle of two spheres, then solve a
 // short palm separately. Wrist flexion is specified relative to the forearm.
 // The drawing only sees the orthographic projection; lengths are checked in 3D.
 function arm(start,end,z,lengths,pole,flex,shape,spread,turn,plane=0){
   const [upper,fore,palm]=lengths,reach=sqrt(fore*fore+palm*palm+2*fore*palm*cos(flex))
   const S=[...start,plane-z],P=[...end,plane],span=diff(P,S),d=hypot(...span),axis=norm(span)
   const ray=norm(move(pole,axis,-dot(pole,axis)))
   const foot=(upper*upper-reach*reach+d*d)/(2*d)
   const E=move(move(S,axis,foot),ray,sqrt(max(0,upper*upper-foot*foot)))
   const f=norm(diff(P,E)),side=norm([-f[1],f[0],0])
   const W=move(move(E,f,fore*(fore+palm*cos(flex))/reach),side,-fore*palm*sin(flex)/reach)
   const bend=E.slice(0,2),wrist=W.slice(0,2)
   const a=angle(start,bend),b=angle(bend,wrist),hand=angle(wrist,end)
   const bend3=acos(max(-1,min(1,dot(norm(diff(S,E)),norm(diff(W,E))))))
   return {start,bend,wrist,end,lengths,space:[S,E,W,P],a,b,hand,bend3,flex,shape,spread,turn}
 }
 function drape(start,end,base,high,sweep,flex,g,b,lower){
   const lengths=[77,65,17], [upper,fore,palm]=lengths
   const reach=sqrt(fore*fore+palm*palm+2*fore*palm*cos(flex))
   const E0=start[0]+43-33*base+11*sweep
   const smoothMax=(a,b)=>.5*(a+b+hypot(a-b,9))
   const bend=[smoothMax(E0,end[0]-72),334+13*high-23*sweep+11.24*lower]
   const foreDepth=sqrt(max(0,(reach**2-(end[0]-bend[0])**2-(end[1]-bend[1])**2)))
   const upperDepth=sqrt(max(0,upper**2-(start[0]-bend[0])**2-(start[1]-bend[1])**2))
   const plane=0,z=foreDepth+upperDepth
   return arm(start,end,z,lengths,[bend[0]-start[0],bend[1]-start[1],upperDepth],flex,g,b,1,plane)
 }
 function brace(start,z,lean){
   const end=[397,363],wrist=[386,359],hand=angle(wrist,end),w=sqrt(17**2-137)
   const lengths=[76,63,17],pole=[-1,.25+.35*lean,-.18]
   const p=arm(start,wrist,z-w,[76,63,0],pole,0,.12,0,1,-w)
   const [S,E,,W]=p.space,P=[...end,0]
   const flex=acos(max(-1,min(1,dot(norm(diff(W,E)),norm(diff(P,W))))))
   return {...p,wrist,end,hand,lengths,space:[S,E,W,P],flex}
 }
 const passengers=[
  // meet x, y, lift, tilt, resting bouquet, angle, lean, look, reach, assist, lag, return drop
  [686,356,20,0.125,850,432,-0.074,40,0.145,0.1,0.57,0.052,13.6],
  [681,366,15,0.082,851,438,-0.112,44,0.12,0.079,0.55,-0.036,5],
  [685,357,22,0.074,844,430,-0.036,39,0.186,0.101,0.62,0.102,16.1],
  [682,365,15,0.194,856,439,-0.129,44,0.153,0.093,0.56,-0.058,6.7],
  [685,361,22,0.111,847,434,-0.065,41,0.182,0.098,0.6,0.064,10.3],
  [687,358,15,0.092,852,431,-0.021,40,0.102,0.068,0.54,-0.033,13]
 ]
 const duration=1.92
 const timing={pick:.19,lift:.209,contact:.455,receive:.55,free:.606,under:.892}
 function sample(id,t,u,stamp=true){
  const phase=cap(u),x=phase,bird=id===2
  const [sx,sy,arc,turn,fx,fy,roll,depth,pause,reach,catchAt,lag,carry]=passengers[id-1]
  const {pick,lift:up,contact,receive:handover,free,under}=timing
  const lift=enter(x,up,.472,.23),receive=enter(x,handover,.957,.16)
  // First lower the packet clear of the muzzle, then bring it between the elbows.
  const drawIn=glide(x,.588,.963),sink=glide(x,.57,.913)
  const lean=enter(x,.065,.461,.08)*(1-smooth(x,.602,.973))
  const bow=smooth(x,pause,.438)*(1-smooth(x,.582,.951))
  const breathe=sin(t*2.46+id*.5),puff=sin(t*2.06+.12)
  const nod=smooth(x,.716,.89)*(1-smooth(x,.89,1))
  const pulse=smooth(x,.25,.49)*(1-smooth(x,.5,.75))
  const trail=smooth(x,pause+.084,.536)*(1-smooth(x,.676,1))
  const weight=smooth(x,contact+.012,.59)
  const settle=smooth(x,contact,.54)*(1-smooth(x,.552,.676))
  const bundle=[
   574+(sx-574)*lift+(fx-sx)*drawIn,
   354+(sy-354)*lift+(fy-sy)*sink-arc*sin(PI*lift)+carry*sin(PI*sink)+receive*breathe*1.32+nod*2.25+settle*2.2,
   -.08+(turn+.08)*lift+(roll-turn)*receive-.051*sin(PI*receive)+receive*.022*sin(t*1.7)+settle*.023
  ]
  const cat=[425+60*lean,292-6*lean+1.35*puff]
  const client=[865-depth*bow,382-8*bow+breathe*2.1+nod*3.2]
  const giver=pivot(bundle,-17,3),taker=pivot(bundle,17,1),support=pivot(bundle,-14,24)
  const go=ease(x,.002,pick),back=enter(x,free,.976,.27)
  const give=go*(1-back)
  const take=glide(x,reach,contact),two=enter(x,catchAt,under,.08)
  const gate=enter(x,.105,.382)*(1-smooth(x,.62,.819))
  const spread=enter(x,reach-.025,reach+.63*(contact-reach))*(1-smooth(x,reach+.63*(contact-reach),contact+.045))
  const giving=smooth(x,.081,pick+.014)*(1-smooth(x,.521,free+.038))
  const taking=smooth(x,contact-.043,.534),catching=smooth(x,under-.093,under+.025)
  // A separate withdrawal arc lets the cashier peel away underneath the tie.
  const ca=[477+66*lean+9*gate,cat[1]+10+2*gate]
  const home=[492,363]
  let cp=along(home,giver,go)
  cp[1]-=2.8*sin(PI*go)
  const lower=smooth(x,free,.679)*(1-smooth(x,.679,.752))
  if(x>free){
   const point=pivot([mix(bundle[0],sx,smooth(x,free,.681)),mix(bundle[1],sy,smooth(x,free,.681)),bundle[2]],-17,3)
   cp=[mix(point[0],home[0],back)-1*sin(PI*back),mix(point[1],home[1],back)-4*sin(PI*back)+4*sin(TAU*back)+15*lower]
  }
  const sweep=sin(PI*give)
  const sleeve=drape(ca,cp,give,gate,sweep,.063-.15*give,giving,sin(PI*go)*.9+.8*sin(PI*back),lower)
  const rear=brace([cat[0]-52-12*lean,cat[1]+10+3*lean],95-17*lean,lean)
  const [lowX,lowY,gripX,gripY,flare,carryAngle]=[
    [832,448,884,424,.11,-.05],[831,452,888,436,.15,.09],
    [834,439,894,426,.18,.05],[829,442,883,422,.11,-.1],
    [832,445,889,439,.17,.12],[829,451,875,427,.135,-.11]
  ][id-1]
  // Names follow the guest's anatomy, seen from the front. The near (left) hand
  // reaches over the bag. The far hand stays below it and receives the base.
  const turnIn=enter(x,reach-.047,.411,.18)*(1-smooth(x,.595,.94))
  const yaw=.10+.67*turnIn+.06*receive
  const mx=client[0]-15*turnIn-3*receive,my=client[1]-1.3+10.7*turnIn+2.6*receive
  // A rigid 100-unit shoulder girdle changes heading as the hips stay over the feet.
  const half=50,dy=-1.5-4.6*turnIn-2.3*receive
  const dx=sqrt(half**2-dy**2)*cos(yaw),dz=sqrt(half**2-dy**2)*sin(yaw)
  const cs=[mx+dx,my+dy],rs=[mx-dx,my-dy]
  const load=take*(1-drawIn)
  const z=95-62*load-16*receive
  let end=along([gripX-depth*bow*.88+1.64*sin(t*1.65+.71*id),gripY+1.18*breathe],pivot([sx,sy,turn],17,1),take)
  end=along(end,taker,smooth(x,contact-.048,contact))
  end[1]-=(6+3*flare)*sin(PI*take)
  // The reaching elbow sweeps forward past the resting hand twice, on separate arcs.
  const swing=smooth(x,.145,.298)*(1-smooth(x,.322,.425))+smooth(x,.542,.674)*(1-smooth(x,.725,.844))
  const left=arm(cs,end,z,[78,64,17],[.73-.70*load+flare,1,-.20+.045*load+.72*swing],
     -.042+.124*load-.014*receive,taking,spread,-1)
  const offer=enter(x,reach-.01,.298)*(1-smooth(x,.68,.923))
  let low=along([lowX-depth*bow*.86-6*offer-3*swing+1.41*cos(t*2.47),lowY+19.2*offer+4.8*swing+1.9*breathe],support,two)
  low[0]+=13*sin(PI*two);low[1]+=15*sin(PI*two)
  // The supporting hand starts near the bag. In the last phase both palms
  // lie on the paper plane and the shoulders retain their common heading.
  const below=mix(89+2*offer-6*swing,z+2*dz,two*two*two)
  const right=arm(rs,low,below,[78,64,17],[-1.18+carryAngle-.57*two,1,-.07+.28*two],
     -.054-.093*two,catching,sin(PI*two)*.92,1,below-z-2*dz)
  // The little finger edge rolls under the gusset before the distal joints flex.
  right.cup=smooth(x,catchAt-.094,.786)
  right.far=true
  right.bank=turnIn
  left.fold=smooth(x,contact-.101,contact-.001)
  const pelvis=[client[0]+.46*depth*bow,client[1]+44+7.2*bow]
  function plant(side){
   if(bird)return joint([pelvis[0]+side*24,pelvis[1]+15],[869+side*31,499],38,36,-1)
   return joint([pelvis[0]+side*37,pelvis[1]],[864+side*47,496],43,42,1)
  }
  const near=plant(-1),far=plant(1)
  return {id,t,phase,cat,client,bundle,giver,taker,support,sleeve,rear,left,right,lean,bow,two,turnIn,swing,offer,
    near,far,pelvis,trail,pulse,nod,take,give,lag,weight,
    inView:stamp||phase>0,onTable:phase<=up,catGrip:phase>=pick&&phase<=free,
    visitorGrip:phase>=contact,supportGrip:phase>=under,eyes:receive,paired:phase>=.958}
 }
 function stage(u){
   return u<.173?'备花':u<timing.contact?'递出':u<=timing.free?'交接':u<timing.under?'接过':'捧稳'
 }
 return {sample,pivot,duration,timing,stage}
})
