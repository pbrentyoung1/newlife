const menu=document.querySelector('.continuity-menu');
const nav=document.querySelector('#legacy-nav');
function closeMenu(){menu?.setAttribute('aria-expanded','false');nav?.classList.remove('is-open');}
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();document.querySelectorAll('.continuity-header details[open]').forEach(d=>d.open=false);menu?.focus();}});
document.querySelectorAll('.continuity-header details').forEach(detail=>detail.addEventListener('toggle',()=>{if(detail.open)document.querySelectorAll('.continuity-header details').forEach(other=>{if(other!==detail)other.open=false;});}));
document.addEventListener('click',e=>{if(!e.target.closest('.continuity-header')){closeMenu();document.querySelectorAll('.continuity-header details[open]').forEach(d=>d.open=false);}});
