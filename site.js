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
