
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.navlinks');
 if(toggle&&nav) toggle.addEventListener('click',()=>nav.classList.toggle('open'));
 const fab=document.querySelector('.social-fab'),pop=document.querySelector('.social-pop');
 if(fab&&pop){fab.addEventListener('click',()=>pop.classList.toggle('open'));document.addEventListener('click',e=>{if(!fab.contains(e.target)&&!pop.contains(e.target))pop.classList.remove('open')});}
 const search=document.querySelector('#productSearch'),filter=document.querySelector('#categoryFilter'),sort=document.querySelector('#sortProducts'),cards=[...document.querySelectorAll('[data-product-card]')],empty=document.querySelector('.empty');
 function apply(){let q=(search?.value||'').toLowerCase(),c=filter?.value||'all';let visible=cards.filter(el=>{let ok=el.dataset.name.toLowerCase().includes(q)&& (c==='all'||el.dataset.category===c);el.style.display=ok?'':'none';return ok});if(sort){visible.sort((a,b)=>sort.value==='az'?a.dataset.name.localeCompare(b.dataset.name):sort.value==='za'?b.dataset.name.localeCompare(a.dataset.name):0);let parent=document.querySelector('#productGrid');visible.forEach(x=>parent.appendChild(x));}if(empty)empty.style.display=visible.length?'none':'block';}
 [search,filter,sort].forEach(el=>el&&el.addEventListener('input',apply));if(filter)filter.addEventListener('change',apply);if(sort)sort.addEventListener('change',apply);
});
