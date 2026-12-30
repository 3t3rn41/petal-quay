'use strict'
const {chromium}=require('playwright')
const path=require('node:path'),{pathToFileURL}=require('node:url'),fs=require('node:fs')
const eq=require('node:assert/strict')
const proof=process.argv.includes('--proof'),out=path.join(__dirname,'proof')
const book=[{"buy":[6,2],"wrap":[2,2,0],"tier":1,"rail":false},{"buy":[2,8],"wrap":[0,2,3],"tier":1,"rail":true},{"buy":[10,2],"wrap":[3,2,0],"tier":1,"rail":false},{"buy":[2,4],"wrap":[1,2,1],"tier":1,"rail":false},{"buy":[3,7],"wrap":[1,1,3],"tier":1,"rail":false},{"buy":[4,4],"wrap":[1,2,1],"tier":2,"rail":false}]
const logs=[],widths=[320,360,390,414,540,712,830,831,980,1080,1280,1460]
const base=f=>pathToFileURL(path.join(__dirname,'..',f)).href
const read=p=>p.evaluate(()=>window.QuayStatus())
const wait=p=>p.waitForFunction(()=>window.QuayStatus?.().ready)
const tap=(p,id)=>p.locator('#'+id).click()
async function pageOf(b,w,mobile=false,mode='main'){
 const p=await b.newPage({viewport:{width:w,height:mobile?844:948},isMobile:mobile,hasTouch:mobile,offline:true})
 p.setDefaultTimeout(45000)
 p.on('pageerror',e=>{logs.push(String(e));console.warn(e.message)})
 p.on('console',e=>{if(e.type()==='error')logs.push(e.text())})
 p.on('request',e=>{if(!e.url().startsWith('file:'))logs.push(e.url())})
 if(mode==='dry')await p.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('restricted')}}))
 if(mode==='corrupt')await p.addInitScript(()=>{if(location.protocol==='file:')localStorage.setItem('petal.quay.book.1','{"edition":1,"history":[],"plan":{"cash":10000}}')})
 await p.goto(base(mode==='kit'?'input/start.html':'game/index.html'))
 if(mode!=='kit')await wait(p)
 return p
}
async function snap(p,name,delay=301){
 await p.waitForTimeout(delay)
 const sizes=await p.evaluate(()=>({w:innerWidth,scroll:document.documentElement.scrollWidth,cut:Array.from(document.querySelectorAll('button:not([hidden]),.step,.row,.unit')).filter(n=>n.clientWidth&&n.scrollWidth>n.clientWidth+2).map(n=>n.id||n.innerText)}))
 eq.ok(sizes.w>=sizes.scroll&&sizes.cut.length===0,JSON.stringify(sizes))
 const match=await p.evaluate(()=>{
  const box=document.querySelector('.theater')
  if(!box)return true
  const a=box.getBoundingClientRect(),b=document.getElementById('pier').getBoundingClientRect()
  const panel=document.getElementById('bins').getBoundingClientRect()
  const actions=document.querySelector('.desk .actions').getBoundingClientRect()
  return Math.max(...['left','top','right','bottom'].map(k=>Math.abs(a[k]-b[k])))<1&&Math.abs(a.width/a.height-1100/570)<.01&&panel.bottom<actions.top
 })
 eq.ok(match,'complete stage and clear purchase controls')
 if(!proof||!name)return
 fs.mkdirSync(out,{recursive:true})
 await p.evaluate(()=>window.scrollTo(0,0));await p.waitForTimeout(65)
 await p.screenshot({path:path.join(out,name+'.png'),fullPage:true})
}
async function sell(p,q){
 if(q.rail)await tap(p,'rail')
 if(q.tier!==1)await p.locator('[data-price="'+q.tier+'"]').click()
 for(const tag of ['buy','wrap'])for(const [i,n]of q[tag].entries())for(let j=0;j<n;j++)await tap(p,tag+i+'Up')
 const a=await read(p)
 eq.deepEqual(a.p,q)
 await tap(p,'closeDay')
 eq.ok(await p.isVisible('#paper'))
 await tap(p,'accept')
}
async function go(){
 const b=await chromium.launch({executablePath:process.env.PW_BROWSER||undefined,headless:true,args:['--disable-background-networking','--disable-gpu','--disable-accelerated-2d-canvas']})
 try{
  const p=await pageOf(b,1380)
  const start=await read(p)
  console.log('ENGINE',start.version,start.nodes)
  eq.equal(start.nodes,8);eq.equal(start.s.cash,26)
  await snap(p,'daybreak')
  eq.ok((await read(p)).frames>start.frames)
  await tap(p,'wrap0Up');eq.equal((await read(p)).stack,0)
  await tap(p,'buy1Up');await tap(p,'buy0Up');await tap(p,'wrap1Up')
  await tap(p,'buy0Down');eq.equal((await read(p)).p.buy[0],1)
  await tap(p,'undo');eq.deepEqual((await read(p)).p.wrap,[0,0,0])
  await tap(p,'guide');await p.keyboard.press('Escape');eq.equal((await read(p)).stack,2)
  await tap(p,'closeDay');await tap(p,'cancel');eq.equal((await read(p)).rows.length,0)
  await tap(p,'clear');await tap(p,'reset');await tap(p,'cancel')
  for(let i=0;i<6;i++){
   if(i===1){await tap(p,'rail');await tap(p,'buy1Up');await p.reload();await wait(p);eq.ok((await read(p)).p.rail);await tap(p,'clear')}
   if(i===3){await p.reload();await wait(p);eq.deepEqual((await read(p)).s.stock,[2,0]);await snap(p,'storm')}
   await sell(p,book[i])
   const report=await read(p)
   eq.equal(report.s.cash,[55,78,108,134,167,199][i])
   eq.equal(report.s.seals,i+1)
  }
  eq.equal((await read(p)).s.end,'won')
  await snap(p,'arrival')
  await tap(p,'cancel');await snap(p,'lantern')
  await tap(p,'book');eq.equal(await p.locator('details').count(),6);await tap(p,'accept')
  await p.reload();await wait(p);eq.equal((await read(p)).s.end,'won')
  await tap(p,'reset');await tap(p,'accept')
  for(let i=0;i<6;i++){await tap(p,'closeDay');await tap(p,'accept')}
  eq.equal((await read(p)).s.end,'closed')
  await p.close()
  const m=await pageOf(b,390,true)
  const finger=id=>m.locator('#'+id).tap()
  for(let i=0;i<2;i++){await finger('buy0Up');await finger('buy1Up');await finger('wrap1Up')}
  eq.equal((await read(m)).r.stamp,1)
  await snap(m,'phone',850)
  await m.locator('[data-price="2"]').tap()
  eq.equal((await read(m)).p.tier,1)
  eq.match(await m.textContent('#tip'),/双岸最多 1 束/)
  await finger('outlook');await finger('dismiss')
  await finger('closeDay');await finger('accept')
  eq.equal((await read(m)).s.cash,41)
  await m.close()
  const k=await pageOf(b,990,false,'kit')
  await k.selectOption('#days','5');eq.match(await k.textContent('#line'),/白兔/)
  await snap(k,'kit');await k.close()
  for(const mode of ['corrupt','dry']){
   const f=await pageOf(b,1016,false,mode),a=await read(f)
   eq.equal(a.s.cash,26);eq.ok(mode==='corrupt'?a.damage:!a.storage)
   await sell(f,book[0]);eq.equal((await read(f)).s.cash,55)
   await f.close()
  }
  const r=await pageOf(b,1280)
  for(const width of widths){await r.setViewportSize({width,height:840});await snap(r,width===320?'narrow':null,80)}
  await r.setViewportSize({width:978,height:876})
  await tap(r,'rail');for(let i=0;i<7;i++)await tap(r,'buy0Up')
  eq.equal((await read(r)).p.buy[0],6);eq.match(await r.textContent('#tip'),/现钱不足/)
  await tap(r,'clear');for(let i=0;i<13;i++)await tap(r,'buy0Up')
  eq.equal((await read(r)).p.buy[0],12);eq.match(await r.textContent('#tip'),/12 枝/)
  await tap(r,'clear')
  for(let i=0;i<6;i++)await tap(r,'buy0Up')
  for(let i=0;i<4;i++)await tap(r,'buy1Up')
  for(const i of [0,0,1,1,2])await tap(r,'wrap'+i+'Up')
  eq.match(await r.textContent('#tip'),/份额/)
  eq.deepEqual((await read(r)).p.wrap,[2,2,0])
  eq.deepEqual(logs,[])
  console.log('BROWSER PASS | 6 business days, cash 199, six stamps, closed shop, reload, invalid and unavailable storage, real touch, kit, '+widths.length+' widths')
 }finally{await b.close()}
}
go().catch(err=>{console.error(err);process.exitCode=1})
