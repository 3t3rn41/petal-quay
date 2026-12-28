'use strict'
const book=PetalBook,painter=PetalPier,pick=document.querySelector('#days')
book.days.forEach(d=>pick.add(new Option(d.id+' · '+d.name,d.id)))
const context=document.querySelector('#scene').getContext('2d')
function redraw(){
 const day=book.days[pick.selectedIndex]
 const r={plan:{wrap:[1,1,1]},need:[3,3],limit:4,stamp:0,available:[6,6]}
 painter.harbor(context,day);painter.tide(context,day,2,'open')
 painter.stall(context);painter.cat(context,2)
 painter.counter(context,r,2);painter.guest(context,day,r,2);painter.air(context,day,2,'open')
 document.querySelector('#line').textContent=day.ask+' 红黄进货价 '+day.cost.join('、')+' 枚。'
 document.querySelector('#base').textContent=book.products.map((v,i)=>v.label+'售价 '+v.fee+' / 平价需求 '+day.want[i]+' 束').join('　')
}
pick.onchange=redraw
redraw()
