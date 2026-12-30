/* Public browser exercise of the read-only comparison, gift rewind and local export. */
'use strict'
const {chromium}=require('playwright'),path=require('node:path'),fs=require('node:fs'),A=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const audit=require('../game/bookcheck.cjs'),book=require('../input/ledger.js')
const capture=process.argv.includes('--proof')
const file=f=>pathToFileURL(path.resolve(__dirname,'..',f)).href,proof=f=>path.resolve(__dirname,'proof',f)
const route=[
 [[6,2],[2,2,0],1,false],[[2,8],[0,2,3],1,true],[[10,2],[3,2,0],1,false],
 [[2,4],[1,2,1],1,false],[[3,7],[1,1,3],1,false],[[4,4],[1,2,1],2,false]
]
async function go(){
 const b=await chromium.launch({executablePath:process.env.PW_BROWSER||undefined,headless:true,args:['--disable-background-networking']})
 const errors=[],seen=[]
 try{
 for(let [width,height] of [[1280,930],[390,844],[320,640],[844,390]]){
  const p=await b.newPage({offline:true,viewport:{width,height},hasTouch:true,acceptDownloads:true})
  p.setDefaultTimeout(45000)
  p.on('pageerror',x=>errors.push(x.message));p.on('request',q=>{if(!q.url().startsWith('file:'))errors.push(q.url())})
  const click=id=>p.locator('#'+id).click(),read=id=>p.locator('#'+id).innerText()
  const state=()=>p.evaluate(()=>QuayStatus())
  const at=async(id,n)=>p.locator('#'+id).evaluate((el,n)=>{el.value=n;el.dispatchEvent(new Event('input'))},n)
  async function record(name){
    const issues=await p.evaluate(()=>{
     const a=[...document.querySelectorAll('button:not([hidden]),dialog[open],.unit,table,#inside,.step,.bar,.playline,.modes,.cardtools,.cuts,.leaf,.card-list')].filter(e=>e.offsetWidth>0&&e.scrollWidth>e.clientWidth+2).map(e=>e.id||e.tagName)
     if(document.documentElement.scrollWidth>innerWidth)a.push('body')
     if(document.getElementById('paper')?.open){
       const inner=document.getElementById('inside').getBoundingClientRect(),controls=document.querySelector('#paper .actions').getBoundingClientRect()
       if(inner.bottom>controls.top+.5||controls.bottom>innerHeight||inner.height<65||inner.y<0)a.push('paper geometry')
     }
     return a
    })
    A.deepEqual(issues,[],width+' '+name+' '+issues)
    seen.push([width,name])
    if(capture&&((['inventory','compare','gift','book','kit-motion','hand','album','joints','outlook'].includes(name)&&width===1280)||(name==='mobile-gift'&&width===390))){
     await p.waitForTimeout(320)
     await p.screenshot({path:proof(name+'.png')})
    }
  }
  const progress=async()=>{let {s,p,rows,stack}=await state();return {s,p,rows,stack,record:await pStored()}}
  const pStored=()=>p.evaluate(()=>localStorage.getItem('petal.quay.book.1'))
  async function image(button,w,h,save){
    const [f]=await Promise.all([p.waitForEvent('download'),click(button)])
    const raw=fs.readFileSync(await f.path())
    A.deepEqual([raw.readUInt32BE(16),raw.readUInt32BE(20)],[w,h])
    if(capture&&save)fs.writeFileSync(proof(save+'.png'),raw)
    return raw
  }
  async function getBook(){
    await click('book')
    const [f]=await Promise.all([p.waitForEvent('download'),click('export')])
    const raw=fs.readFileSync(await f.path(),'utf8')
    audit.read(raw);return JSON.parse(raw)
  }
  await p.goto(file('game/index.html'));await p.waitForFunction(()=>QuayStatus().ready)
  // The speaker never enables itself and never touches the game's save.
  const pristine=await progress()
  A.equal(await p.locator('#sound').getAttribute('aria-pressed'),'false')
  if(width===1280){
    await click('sound')
    await p.waitForFunction(()=>document.querySelector('#sound').getAttribute('aria-pressed')==='true')
    await click('sound')
    A.equal(await p.locator('#sound').getAttribute('aria-pressed'),'false')
    A.deepEqual(await progress(),pristine)
  }
  await click('outlook');await record('outlook')
  A.match(await read('projection'),/买 4 黄，花 8 币/)
  if(width===1280){
    await click('prevDay')
    A.ok(await p.locator('#prevDay').isDisabled())
    for(let k=0;k<6;k++){
      if(k)await click('nextDay')
      A.ok((await read('head')).includes(book.days[k].name))
      for(let i=0;i<3;i++){
        await p.locator('[data-trial="'+i+'"]').click()
        const rows=await p.locator('#visitorPlan tbody tr').evaluateAll(rows=>rows.map(row=>Array.from(row.cells,c=>c.textContent)))
        for(let j=0;j<3;j++){
          A.equal(rows[j][1],(book.products[j].fee+2*(i-1))+' 币')
          A.equal(rows[j][2],book.days[k].want[j]+1-i+' 束')
        }
      }
    }
    A.ok(await p.locator('#nextDay').isDisabled())
  }
  await click('accept')
  A.deepEqual(await progress(),pristine)
  // A saved, partially filled draft in the original edition.
  const legacy={edition:1,history:[],plan:{buy:[2,1],wrap:[0,1,0],tier:1,rail:false}}
  await p.evaluate(v=>localStorage.setItem('petal.quay.book.1',JSON.stringify(v)),legacy)
  await p.reload();await p.waitForFunction(()=>QuayStatus().ready)
  A.deepEqual((await state()).p,legacy.plan)
  await click('prepare')
  A.deepEqual((await state()).p,{buy:[2,2],wrap:[0,2,0],tier:1,rail:false})
  await click('undo');A.deepEqual((await state()).p,legacy.plan)
  A.deepEqual(JSON.parse(await pStored()),legacy)
  await click('reset');await click('accept')
  await p.locator('[data-price="2"]').click()
  const off=await progress()
  A.equal(await p.locator('#prepare').getAttribute('aria-disabled'),'true')
  await p.locator('#prepare').evaluate(e=>e.click())
  A.deepEqual(await progress(),off)
  await p.locator('[data-price="1"]').click()
  await click('album');await record('empty-album')
  A.ok(await p.locator('#postsave').isDisabled())
  A.ok(await p.locator('#postplay').isHidden())
  await click('accept')
  const length=width===1280?6:1
  for(let j=0;j<length;j++){
    const [buy,wrap,tier,rail]=route[j]
    await p.evaluate(([buy,wrap,tier,rail])=>{
     if(rail)document.getElementById('rail').click()
     document.querySelector('[data-price="'+tier+'"]').click()
     for(let [name,values] of [['buy',buy],['wrap',wrap]])values.forEach((n,k)=>{
      for(let i=0;i<n;i++)document.getElementById(name+k+'Up').click()
     })
    },route[j])
    const current=await state()
    A.deepEqual(current.p,{buy,wrap,tier,rail});A.equal(current.r.stamp,1)
    if(!j){
     await p.waitForFunction(()=>QuayStatus().gesture.phase>.18)
     await click('undo');A.equal((await state()).r.stamp,0)
     await p.waitForFunction(()=>QuayStatus().gesture.phase===0)
     A.equal((await state()).gesture.inView,false)
     await click('wrap1Up')
     await p.waitForFunction(()=>QuayStatus().gesture.phase===1)
     A.equal((await state()).gesture.supportGrip,true)
     await click('preview');await record('compare')
     A.match(await read('options'),/双岸 超 1/);A.match(await read('options'),/55/)
     await click('accept')
     if(width<=830)await click('fly');else await click('prepare')
     for(let [n,label] of [[0,'备花'],[185,'递出'],[500,'交接'],[642,'接过'],[997,'捧稳'],[500,'交接']]){
      await at('giftPos',n);A.equal(await read('giftStage'),label)
     }
     await record('gift')
     const before=await progress()
     for(const [n,label] of [[.113,'备花'],[.317,'递出'],[.495,'交接'],[.676,'接过'],[.955,'捧稳'],[.495,'交接']]){
       await p.locator('[data-at="'+n+'"]').click();A.equal(await read('giftStage'),label)
     }
     await p.locator('[data-rate="0.25"]').click()
     await p.locator('[data-lens="2"]').click()
     A.equal(await p.locator('[data-rate="0.25"]').getAttribute('aria-pressed'),'true')
     await record('hand')
     if(width===1280)await image('saveView',1692,812,'grip')
     await p.locator('[data-lens="3"]').click()
     A.equal(await p.locator('[data-lens="3"]').getAttribute('aria-pressed'),'true')
     await p.locator('[data-at="0.793"]').click()
     A.equal(await read('giftStage'),'接过')
     await record('cup')
     await p.locator('[data-at="0.955"]').click()
     A.equal(await read('giftStage'),'捧稳')
     await record(width===390?'mobile-gift':'receive')
     if(width===1280)await image('saveView',1552,1168,'receive')
     await at('giftPos',495)
     await p.locator('[data-lens="0"]').click();await record('full')
     if(width===1280)await image('saveView',2200,1140)
     await p.locator('[data-lens="1"]').click()
     if(width===1280)await image('saveView',1620,896)
     await p.locator('[data-rate="1"]').click()
     A.deepEqual(await progress(),before)
     await click('pauseGift')
     await p.waitForFunction(()=>document.getElementById('pauseGift').textContent==='重播')
     await click('accept')
     A.deepEqual((await state()).p,current.p)
     const open=await getBook();A.equal(open.closed.days,0);A.equal(open.estimate.next.cash,55);await click('accept')
    }
    if(j===2){
     const before=await progress()
     await click('outlook')
     A.match(await read('projection'),/明早留 2 红/)
     A.match(await read('projection'),/买 2 黄，花 8 币/)
     await click('accept')
     A.deepEqual(await progress(),before)
    }
    if(j===3){
     await click('preview');await record('inventory')
     A.deepEqual(await p.locator('.inventory tbody tr:first-child td').allTextContents(),['山茶','2','2','2','2','0','0'])
     await click('accept')
    }
    await click('closeDay');await record('bill')
    A.match(await read('inside'),j===5?/按精品价卖出/:/按平价卖出/)
    A.doesNotMatch(await read('inside'),/价价/)
    await click('accept')
    A.equal((await state()).s.cash,[55,78,108,134,167,199][j])
  }
  if(length===6){
    A.match(await read('inside'),/六印全收，零损耗/)
    await click('cancel')
    const report=await getBook()
    A.deepEqual([report.closed.days,report.closed.closing,report.closed.seals,report.closed.waste,report.estimate],[6,199,6,0,null])
    await p.locator('summary').nth(3).click()
    await p.waitForTimeout(120)
    await record('book')
    A.match(await p.locator('details[open]').innerText(),/按平价卖出/)
    for(const [x,y] of [[320,640],[390,844],[844,390],[1280,930]]){
      await p.setViewportSize({width:x,height:y})
      await p.locator('details[open] summary').scrollIntoViewIfNeeded()
      const check=await p.evaluate(()=>{
        const d=document.getElementById('inside'),b=d.getBoundingClientRect(),foot=document.querySelector('#paper .actions').getBoundingClientRect()
        const row=document.querySelector('details[open] .inventory').getBoundingClientRect()
        return b.bottom<=foot.top&&foot.bottom<=innerHeight&&row.left>=b.left-.5&&row.right<=b.right+.5&&document.documentElement.scrollWidth<=innerWidth
      });A.equal(check,true,'book '+x+'x'+y)
    }
    if(capture)fs.writeFileSync(proof('six-days.json'),JSON.stringify(report,null,2)+'\n')
    await click('accept')
  }
  {
    const closed=await progress(),last=length-1
    await click('album')
    for(let k=0;k<length;k++){
      await click('leaf'+k)
      A.ok(await p.locator('#postsave').isEnabled())
      A.match(await read('cardState'),/已留印/)
    }
    await record('album')
    if(width===1280)await image('postsave',2000,1214,'postcard')
    await click('postplay');await at('giftPos',495)
    await record('archive-replay')
    A.equal(await read('giftStage'),'交接')
    await click('accept')
    A.equal(await p.locator('#leaf'+last).getAttribute('aria-pressed'),'true')
    await click('accept')
    A.deepEqual(await progress(),closed)
  }
  if(length===6){
    await click('reset');await click('accept')
    for(let n=0;n<2;n++){await click('closeDay');await click('accept')}
    await click('album');await click('leaf0');A.ok(await p.locator('#postsave').isDisabled())
    A.match(await read('cardState'),/空印/);await click('accept')
    await click('preview');A.match(await read('inside'),/往后 3 天也要每天完成订单/);await click('accept')
    await click('buy0Up');await click('buy0Up');await click('wrap0Up')
    await click('closeDay');await click('accept')
    await click('preview');A.match(await read('inside'),/含今天最多可累计 3 枚船印/);await click('accept')
    for(let i of [0,0,1,1])await click('buy'+i+'Up')
    await click('wrap1Up');await click('wrap1Up')
    A.equal((await state()).r.stamp,1)
    await click('preview');A.match(await read('inside'),/含今天最多可累计 3 枚船印/);await click('accept')
    await click('reset');await click('accept')
    for(let n=0;n<3;n++){await click('buy1Up')}
    for(let n=0;n<2;n++){await click('closeDay');await click('accept')}
    A.equal((await state()).s.cash,7)
    await click('preview');A.match(await read('inside'),/至少要花 8 枚/);await click('accept')
  }
  await p.goto(file('input/start.html'))
  await p.selectOption('#days','5')
  await at('phase',500);await record('kit-motion')
  const clean=width===1280?await image('export',2200,1140):null
  await click('joints');await record('joints')
  A.ok(await p.locator('#meter').isVisible())
  A.match(await read('bendC'),/托底侧/)
  if(clean)A.ok((await image('export',2200,1140)).equals(clean))
  await click('joints')
  await click('handoff');A.equal(await read('caption'),'等候');await click('handoff')
  await click('play');await p.waitForFunction(()=>document.getElementById('play').textContent==='重播')
  if(width===1280){
    const [png]=await Promise.all([p.waitForEvent('download'),click('export')])
    let bytes=fs.readFileSync(await png.path())
    A.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20)],[2200,1140])
    if(capture)fs.writeFileSync(proof('rabbit.png'),bytes)
  }
  await p.close()
 }
 A.deepEqual(errors,[])
 console.log('COUNTER PASS',b.version(),seen.length,'layout observations, order, restore, sound, gift, cards, calendar, pricing, FIFO, kit export and verified book')
 }finally{await b.close()}
}
go().catch(e=>{console.error(e);process.exitCode=1})
