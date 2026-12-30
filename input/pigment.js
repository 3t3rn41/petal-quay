/* Petal Quay. Small drawing primitives. All surface marks have deterministic seeds. */
'use strict'
;(()=>{
 const {cos,sin,sqrt,hypot,atan2,abs,min,max,PI}=Math,TAU=2*PI;
 function rng(n){let z=n|0;return ()=>{z=(Math.imul(z,1664525)+1013904223)>>>0;return z/4294967296}}
 const clip=(x,min=0,max=1)=>Math.max(min,Math.min(max,x))
 const ease=(x,a=0,b=1)=>(x=clip((x-a)/(b-a)),x*x*(3-2*x))
 const mix=(x,y,t)=>x+(y-x)*t,lerp=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t))
 function ramp(g,stops){
  stops.forEach((s,i)=>Array.isArray(s)?g.addColorStop(s[0],s[1]):g.addColorStop(i/(stops.length-1),s))
  return g
 }
 const grad=(c,x,y,u,v,...tones)=>ramp(c.createLinearGradient(x,y,u,v),tones)
 const halo=(c,x,y,r,...tones)=>ramp(c.createRadialGradient(x,y,0,x,y,r),tones)
 const poly=(c,col,...p)=>{c.fillStyle=col;c.beginPath();c.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);c.closePath();c.fill()}
 function oval(c,col,x,y,w,h,a=0){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,a,0,TAU);c.fill()}
 function rect(c,col,x,y,w,h,r=0){c.fillStyle=col;if(!r)c.fillRect(x,y,w,h);else {c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}}
 function line(c,col,l,...p){c.strokeStyle=col;c.lineWidth=l;c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke()}
 function arc(c,col,w,x,y,r,a,b){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,r,a,b);c.stroke()}
 function brush(c,color,w,...p){
  c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(p[0],p[1]);
  if(p.length===6)c.quadraticCurveTo(...p.slice(2));else c.bezierCurveTo(...p.slice(2));c.stroke()
 }
 const shape=d=>typeof d==='string'?new Path2D(d):d;
 function path(c,col,d,edge=null,width=1){
  const form=shape(d);
  if(col){c.fillStyle=col;c.fill(form)}
  if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke(form)}
  return form
 }
 function glow(c,x,y,r,v){oval(c,halo(c,x,y,r,v,v.slice(0,7)+'00'),x,y,r,r)}
 function text(c,v,x,y,sz,color,family='sans-serif',weight=700,align='center'){
  c.font=weight+' '+sz+'px '+(family==='serif'?'"STSong","SimSun",serif':'"Microsoft YaHei",system-ui,sans-serif')
  c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(v,x,y)
 }
 function local(c,x,y,k,angle,draw){c.save();c.translate(x,y);if(angle)c.rotate(angle);if(k!==1)c.scale(k,k);draw();c.restore()}
 const library=new Map();
 function plate(id,w,h,scale,draw){
  if(library.has(id))return library.get(id)
  const a=document.createElement('canvas');a.width=Math.round(w*scale);a.height=Math.round(h*scale)
  const c=a.getContext('2d');c.scale(scale,scale);c.lineCap=c.lineJoin='round';draw(c)
  library.set(id,a);return a
 }
 function stipple(c,r,x,y,w,h,n,color='#41190b20',m=1.1){
  for(let i=0;i<n;i++){
   let a=r(),b=r(),u=x+w*r(),v=y+h*r()
   oval(c,i%2?color:'#fff9da19',u,v,(.1+.9*a)*m,(.13+.55*b)*m,r()*.9)
  }
 }
 function bronze(c,x,y,r){
  oval(c,'#311b19',x+.4,y+1,r+1,r+1)
  oval(c,halo(c,x-.32*r,y-.48*r,r*1.47,'#fffaca','#ffcd75','#a66529','#46210f'),x,y,r,r)
  line(c,'#694825',r*.22,x-r*.5,y+r*.25,x+r*.52,y-r*.29)
 }
 function plank(c,x,y,w,h,seed,vertical=false,deep=false){
  c.save();c.translate(x,y)
  if(vertical){c.translate(w,0);c.rotate(PI/2);[w,h]=[h,w]}
  let r=rng(seed)
  rect(c,grad(c,0,0,0,h,...(deep?['#925232','#673724','#51281f','#321f1a']:['#dc9953','#b76d37','#ac6436','#83462a','#8d4c2e'])),0,0,w,h)
  c.clip(new Path2D('M0 0H'+w+'V'+h+'H0Z'))
  let knot=(.1+.75*r())*w,fy=(.26+r()*.47)*h
  for(let j=0;j<Math.min(220,w*h/55);j++){
    let u=r()*w,v=r()*h,t=r()*w*.5+4,f=(fy-v)*.3*Math.exp(-(((knot-u)/50)**2))
    brush(c,r()>.43?'#2e160e42':'#ffbe702e',.28+r()*.93,u,v,u+t*.28,v-.52+f,u+t*.72,v+.61+f,u+t,v+.48)
  }
  for(let n=0;n<4;n++)oval(c,n%2?'#5525115c':'#ffb05b41',knot,fy,h*(.41-.095*n),h*(.102-.023*n),-.06)
  line(c,'#f7c48673',1.3,0,.9,w,.9);line(c,'#342015a0',2.2,0,h-.9,w,h-.9)
  c.restore()
 }
 window.PetalPaint={cos,sin,sqrt,hypot,atan2,abs,min,max,PI,TAU,rng,clip,ease,mix,lerp,grad,halo,poly,oval,rect,line,arc,brush,path,glow,text,local,plate,stipple,bronze,plank}
})()
