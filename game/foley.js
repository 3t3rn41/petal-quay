/* Local sound effects. No files, instrument samples or network requests.
   Noise, short pressure impulses and damped contact resonances only. */
'use strict'
;((root,make)=>{
 const fx=make()
 if(typeof module==='object')module.exports=fx
 else root.PetalFoley=fx
})(globalThis,()=>{
 const {sin,cos,PI,exp,min,max,tanh}=Math,rate=24000
 const keys={inlet:10.35,drizzle:6.89,wind:8.17,leaf:.26,fold:.47,knock:.192,page:.36,stamp:.42,grip:.33,water:.28}
 const length=name=>Math.round(keys[name]*rate)
 function grain(seed){
   let n=seed
   return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296}
 }
 function sound(name,channel=0,variation=0){
   const id=Object.keys(keys).indexOf(name),size=length(name)
   if(id<0)throw Error('Unknown effect')
   const bed=id<3,cut=bed?Math.round(.36*rate):0,n=size+cut
   const output=new Float32Array(n)
   const r=grain(91381+channel*31337+id*173+variation*89)
   function brush(when,span,level,low,high,rise=.07,curve=2.1){
     const at=Math.round(when*rate),step=Math.ceil(span*rate)
     const l=1-exp(-2*PI*low/rate),h=1-exp(-2*PI*high/rate)
     let a=0,b=0
     for(let i=0;i<step&&i+at<n;i++){
       const raw=2*r()-1,u=i/step
       a+=h*(raw-a);b+=l*(a-b)
       output[at+i]+=level*(a-b)*min(1,u/rise)*(1-u)**curve
     }
   }
   function impact(start,span,freq,level,k=0){
     const at=Math.round(start*rate),step=Math.round(span*rate)
     let phase=0
     for(let i=0;i<step&&i+at<n;i++){
       const u=i/step
       phase+=2*PI*freq*(1+u*k)/rate
       output[i+at]+=level*sin(phase)*min(1,i/17)*exp(-u*6.5)*(1-u*u)
     }
   }
   if(bed){
     // Two pink-noise bands shape the low swell under the pilings; isolated
     // bubbles, fine rain and stronger gusts run on different loop lengths.
     const wet=name==='drizzle',air=name==='wind'
     let a=0,b=0,c=0,d=0
     const ph=channel*.17
     for(let i=0;i<n;i++){
       const x=2*r()-1,t=i/rate
       a+=.31*(x-a);b+=.061*(a-b);c+=.023*(b-c);d+=.009*(c-d)
       const u=.74+.14*cos(t*3.23+ph)+.21*sin(t*1.34)+.06*sin(t*.77+ph)
       output[i]=air?.41*(c-d)*u*u+.047*(a-b)*u:wet?.035*(x-a)+.062*(a-b):(.19*(b-d)+.024*(a-b))*u
     }
     if(air)for(let j=0;j<10;j++)brush(7.12*r(),.68+r(),.066,360,1470,.46,1.1)
     else for(let j=0;j<(wet?690:63);j++){
       const t=r()*(n/rate-.17)
       if(wet){
         brush(t,.017+.033*r(),.023+.077*r()**3,1300,6800,.04)
         if(j%6===0)impact(t,.054,610+1850*r(),.008+r()*.038,-.25)
       }else{
         if(j%3===0)brush(t,.38+r()*.51,.045+r()*.04,270,1820,.24)
         impact(t,.029+r()*.098,280+650*r(),.012+r()*.051,.35+1.36*r())
       }
     }
     for(let i=0;i<cut;i++){
       const t=.5-.5*cos(PI*i/cut)
       output[i]=t*output[i]+(1-t)*output[size+i]
     }
   }else if(name==='stamp'||name==='knock'){
     const seal=name==='stamp',at=seal?.075:.009,body=seal?142:316
     if(seal)brush(0,.088,.24,460,3400,.68)
     brush(at,.086,.30,100,2270,.04)
     impact(at,.159,body,.276,-.14)
     impact(at,.09,body*2.364,.081,-.16)
     impact(at+.006,.091,body*3.897,.063,-.11)
     impact(at+.011,.13,body*.76,.095,-.32)
     brush(at+.024,.109,.07,87,1420,.087)
     if(seal){
       brush(at+.123,.178,.10,260,2100,.21)
       impact(at+.129,.112,237,.123,-.07)
     }
   }else if(name==='water'){
     for(let i=0;i<4;i++){
       const at=.011+.105*r()
       brush(at,.038,.13,630,7170)
       impact(at,.09,391+550*r(),.086,.83)
     }
   }else if(name==='leaf'){
     // Stem against the rim, a soft double splash, then the leaves settling.
     const at=.013+.012*r()
     brush(.002,.103,.135,460,3550,.28)
     impact(at,.149,781+r()*87,.083,.084)
     impact(at+.004,.095,1771+r()*33,.045,-.038)
     impact(at+.013,.141,226+r()*98,.132,-.12)
     for(let i=0;i<4;i++){
       const start=at+.021+.082*r()
       impact(start,.061+r()*.052,412+r()*665,.065,1.06)
       brush(start,.09,.073,920,4250,.12)
     }
     brush(.098,.14,.111,643,2450,.132)
   }else{
     // Paper sliding over wood, separated crinkles and short page reversals.
     const long=name==='fold',page=name==='page',quiet=name==='grip'
     const time=keys[name],amp=quiet?.79:page?.92:1
     if(page){
       brush(.004,.28,.255,159,1224,.55,.89)
       brush(.094,.23,.165,312,3020,.23,1.44)
       impact(.18,.088,142+r()*64,.084,-.41)
       brush(.186,.139,.145,79,1620,.041)
     }else{
       brush(.003,time*.8,.134*amp,222,1750,.37,1.26)
       const times=long?[.026,.089,.153,.304,.323]:[.083,.119,.156]
       for(let [i,base] of times.entries()){
         const at=base+r()*.013
         brush(at,.045+r()*.03,amp*(.154+.091*r()),490,3150,.061)
         impact(at+.004,.043,230+r()*890,.057*amp,-.41)
         if(i%2===0)impact(at+.007,.078,172+r()*81,.094*amp,-.45)
         for(let j=0;j<7;j++)brush(at+.03*r(),.009+r()*.026,amp*(.05+r()*.096),950,4790+r()*2160,.063)
       }
       if(long){
         brush(.234,.191,.147,439,2310,.37,1.06)
         impact(.331,.113,157+r()*17,.11,-.07)
       }
     }
   }
   if(!bed){
     const delay=channel?677:492
     for(let i=delay*2;i<size;i++)output[i]+=.147*output[i-delay]+.092*output[i-delay*2]
   }
   for(let i=0;i<size;i++)output[i]=tanh(output[i]*(bed?.92:.88))*(bed?1:min(1,i/70,(size-i)/99))
   return output.subarray(0,size)
 }
 let audio=null,button=null,main=null,enabled=false,place=1,counter=0,pending=false
 const bank=new Map(),beds=new Map(),last=new Map()
 function buffer(key,which=0){
   const id=key+'-'+which
   if(bank.has(id))return bank.get(id)
   const ch=keys[key]>1?2:1
   const b=audio.createBuffer(ch,length(key),rate)
   for(let i=0;i<ch;i++)b.getChannelData(i).set(sound(key,i,which))
   bank.set(id,b);return b
 }
 function settle(param,value,s,now=audio.currentTime){
   param.cancelScheduledValues(now);param.setTargetAtTime(value,now,s)
 }
 function ambience(){
   if(!audio)return
   const wet=place===2||place===4,air=place===4
   for(const [key,gain] of [['inlet',wet?.32:.67],['drizzle',wet?.59:0],['wind',air?.65:0]]){
     if(!beds.has(key)&&gain&&enabled){
       const track=audio.createGain(),node=audio.createBufferSource()
       node.loop=true;node.buffer=buffer(key);track.gain.value=0
       node.connect(track);track.connect(main)
       node.start();beds.set(key,{node,track})
     }
     if(beds.has(key))settle(beds.get(key).track.gain,gain,.48)
   }
 }
 function level(){
   if(audio)settle(main.gain,enabled&&!document.hidden?.64:0,.042)
 }
 function mark(){
   button.setAttribute('aria-pressed',String(enabled))
   button.title=enabled?'关闭渡口声音':'开启渡口声音'
 }
 function effect(name){
   if(!audio||!enabled||document.hidden||!keys[name]||keys[name]>1)return
   const now=audio.currentTime
   if(now-(last.get(name)??-1)<.053)return
   last.set(name,now)
   const voice=audio.createBufferSource()
   voice.buffer=buffer(name,(counter++)%4)
   voice.connect(main);voice.onended=()=>voice.disconnect()
   voice.start()
 }
 function day(id){
   if(place===id)return
   place=id;ambience()
 }
 function init(el){
   button=el
   const Context=window.AudioContext||window.webkitAudioContext
   if(!Context){el.hidden=true;return}
   mark()
   button.onclick=async()=>{
     if(pending)return
     if(enabled){
       enabled=false;mark();level()
       setTimeout(()=>{if(!enabled&&audio?.state==='running')audio.suspend().catch(()=>{})},240)
       return
     }
     pending=true
     try{
       if(!audio){
         audio=new Context();main=audio.createGain();main.gain.value=0;main.connect(audio.destination)
       }
       await audio.resume()
       enabled=true;mark();ambience();level();effect('water')
     }catch(e){
       enabled=false;mark();button.title='当前设备暂时无法播放声音'
     }finally{pending=false}
   }
   document.addEventListener('visibilitychange',level)
   window.addEventListener('pagehide',()=>{if(audio)settle(main.gain,0,.018)})
   window.addEventListener('pageshow',level)
 }
 return {init,day,effect,sound,rate,keys}
})
