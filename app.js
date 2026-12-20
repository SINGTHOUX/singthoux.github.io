const $=s=>document.querySelector(s),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
let lao=localStorage.language==='lo',all=false,projects=[],packages=[]
const t=(e,l)=>lao?l:e
function cover(p){
return '<div class="cover '+esc(p.art)+'">'+(p.image?'<img alt="" src="'+esc(p.image)+'">':p.art==='custom'?'<h3>'+esc(p.title)+'</h3>':'<div class="phone">'+esc(p.title)+'<strong>'+({gold:'◆　GOLD',mart:'▥　Dashboard',blog:'Latest stories',pos:'＋　New sale',qri:'Checkout'})[p.art]+'</strong></div>')+'</div>'
}
function info(p){
return '<h3><span>'+esc(p.title)+'</span> ↗</h3><small>'+esc(({mobile:t('Mobile app','ແອັບມືຖື'),pos:t('Point of sale','ລະບົບຂາຍໜ້າຮ້ານ'),web:'WebView',website:t('Website','ເວັບໄຊ'),other:t('Software','ຊອບແວ')})[p.category])+(p.date?' · '+esc(p.date):'')+'</small>'
}
let profile
function renderProfile(){
 const p=profile
 const portrait=$('.mac')
 const usePhoto=Boolean(p.photo)
 portrait.classList.toggle('portrait',usePhoto)
 portrait.alt=usePhoto?[p.first,p.last].join(' ').trim():''
 portrait.onerror=()=>{portrait.onerror=null;portrait.classList.remove('portrait');portrait.alt='';portrait.src='mac.svg'}
 const source=p.photo||'mac.svg'
 if(portrait.getAttribute('src')!==source)portrait.src=source
 document.title=[p.first,p.last].join(' ').trim()+' — Portfolio'
 $('#brand').textContent=p.first
 $('h1').innerHTML=esc(p.first)+(p.last?'<br>'+esc(p.last):'')+'<em>.</em>'
 $('.hero small span').textContent=t(p.status,p.statusLo)
 $('.hero p').textContent=t(p.intro,p.introLo)
 $('#about p').textContent=t(p.about,p.aboutLo)
 $('#about small').textContent=p.skills.split(/[,\n]/).map(v=>v.trim()).filter(Boolean).join(' · ')
 const links=[[p.email,'mailto:'+p.email],['WhatsApp '+p.whatsapp,'https://wa.me/'+p.whatsapp.replace('+','')],['GitHub',p.github],['LinkedIn',p.linkedin],['Facebook',p.facebook],[t('Website','ເວັບໄຊ'),p.website]]
 $('#channels').replaceChildren(...links.filter(([,url])=>url&&/^(https:\/\/|mailto:)/i.test(url)).map(([label,url])=>{
  const a=document.createElement('a')
  a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=label+' ↗'
  return a
 }))
}
function render(){
 document.documentElement.lang=lao?'lo':'en'
 for(const el of document.querySelectorAll('[data-lo]')){el.dataset.en??=el.textContent;el.textContent=t(el.dataset.en,el.dataset.lo)}
 for(const id of ['en','lo'])$('#'+id).classList.toggle('active',id===document.documentElement.lang)
 if(profile)renderProfile()
 $('#more').hidden=projects.length<=3
 $('#more').textContent=all?t('Show less ↑','ຫຍໍ້ລົງ ↑'):t('View all','ເບິ່ງທັງໝົດ')+' ('+projects.length+') ↗'
 $('#cards').innerHTML=projects.slice(0,all?projects.length:3).map(p=>'<button class="card">'+cover(p)+info(p)+'</button>').join('')
 document.querySelectorAll('.card').forEach((btn,i)=>btn.onclick=()=>{
 const p=projects[i]
 $('#detail').innerHTML=cover(p)+info(p)+'<p>'+esc(t(p.english,p.lao))+'</p>'+(!p.image&&p.art!=='custom'?'<small>'+t('Concept illustration','ຮູບຈຳລອງ')+'</small>':'')+(p.url&&/^https?:\/\//i.test(p.url)?'<a class="btn" href="'+esc(p.url)+'">'+t('Open project','ເປີດໂຄງການ')+' ↗</a>':'')
 $('dialog').showModal()
 })
 $('#plans').innerHTML=packages.map((p,i)=>{
   const name=t(p.title,p.local)
   const period={task:t('task','ວຽກ'),project:t('project','ໂຄງການ'),month:t('month','ເດືອນ'),hour:t('hour','ຊົ່ວໂມງ')}[p.unit]
   const price=p.price.toLocaleString('en-US')+t(' LAK',' ກີບ')
   const message=t('Hi, I’m interested in ','ສະບາຍດີ ຂ້ອຍສົນໃຈແພັກເກດ ')+name+' ('+price+' / '+period+').'
   return `<article><small>${String(i+1).padStart(2,'0')}</small>
   <h3>${esc(name)}</h3><div class="rate">${t('From','ເລີ່ມຕົ້ນ')}<strong>${price}</strong>/ ${period}</div>
   <p>${esc(t(p.english,p.lao))}</p><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${profile.whatsapp.replace('+','')}?text=${encodeURIComponent(message)}">${t('Chat on WhatsApp','ຕິດຕໍ່ຜ່ານ WhatsApp')} ↗</a></article>`
 }).join('')||t('Contact me for a custom quote.','ຕິດຕໍ່ຂ້ອຍເພື່ອຂໍໃບສະເໜີລາຄາ.')

}
$('#more').onclick=()=>{all=!all;render()}
$('#close').onclick=()=>$('dialog').close()
for(const id of ['en','lo'])$('#'+id).onclick=()=>{localStorage.language=id;lao=id==='lo';render()}
render()
fetch('projects.json',{cache:'no-store'}).then(r=>r.json()).then(d=>{profile=d.profile;projects=d.projects;packages=d.packages||[];render()}).catch(()=>$('#cards').textContent=t('Could not load projects. Please reload.','ໂຫຼດຜົນງານບໍ່ສຳເລັດ'))
