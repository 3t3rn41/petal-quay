'use strict'
;((root,f)=>{
 const book=f()
 if(typeof module==='object'&&module.exports)module.exports=book
 else root.PetalBook=book
})(globalThis,()=>{
 const days=[
  ['渡口初开','渔家晨集','平日',2,3,[2,2,1],1,'小浣熊 · 要两束双色花送给船员。'],
  ['绸伞小巷','细雨','雨天',4,2,[1,2,3],2,'雨燕 · 带两束黄花去旅店。'],
  ['灯船靠岸','赶集','晴天',2,4,[3,2,1],0,'赤狐 · 给新游船带两束红花。'],
  ['临时停航','风急','雨天',3,4,[1,2,1],1,'狸猫 · 预留两束双色花装点门廊。'],
  ['桥头小戏','巡演','晴天',4,2,[2,1,3],2,'白兔 · 订两束黄花做谢幕礼。'],
  ['满月花航','夜游','夜晚',3,3,[2,3,2],1,'小浣熊 · 带两束双色花上花船。']
 ].map(([name,event,light,x,y,want,key,ask],i)=>({id:i+1,name,event,light,cost:[x,y],want,key,ask}))
 const products=[
  {label:'绯霞',short:'红花',use:[2,0],fee:11},
  {label:'双岸',short:'双色',use:[1,1],fee:13},
  {label:'晴铃',short:'黄花',use:[0,2],fee:12}
 ]
 return {days,products,tiers:['惠邻','平价','精品'],start:26,rent:5,tip:4,rail:14,goal:143,seals:4}
})
