const menu=document.querySelector('.continuity-menu');
const nav=document.querySelector('#legacy-nav');
function closeMenu(){menu?.setAttribute('aria-expanded','false');nav?.classList.remove('is-open');}
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();document.querySelectorAll('.continuity-header details[open]').forEach(d=>d.open=false);menu?.focus();}});
document.querySelectorAll('#sp-nav-links>ul>li').forEach(li=>{
 const sub=li.querySelector('ul');if(!sub)return;
 const link=li.querySelector('a');const details=document.createElement('details');const summary=document.createElement('summary');summary.textContent=link.textContent.trim();
 details.append(summary,sub);li.replaceChildren(details);
});
document.addEventListener('click',e=>{if(!e.target.closest('.continuity-header')){closeMenu();document.querySelectorAll('.continuity-header details[open]').forEach(d=>d.open=false);}});
