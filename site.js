const ctx=document.querySelector('canvas').getContext('2d')
ctx.translate(700,700)
ctx.rotate(-.55)
for(let i=0;i<175;i++){
 const t=i*Math.PI/87.5
 ctx.beginPath()
 ctx.ellipse(400*Math.cos(t),285*Math.sin(t),245,108,t*1.5,0,Math.PI*2)
 ctx.strokeStyle='hsla('+(222+18*Math.sin(t))+',90%,49%,.76)'
 ctx.lineWidth=2
 ctx.stroke()
}
for(const field of document.querySelectorAll('input')){
 const section=field.parentElement
 field.oninput=()=>{
  let count=0
  const term=field.value.trim().toLowerCase()
  for(const group of section.querySelectorAll('details')){
   let matches=0
   for(const item of group.querySelectorAll('li')){
    item.hidden=!item.textContent.toLowerCase().includes(term)
    if(!item.hidden)matches++
   }
   group.hidden=!matches
   group.open=true
   count+=matches
  }
  section.querySelector('output').textContent=count+' results'
 }
 field.oninput()
}
