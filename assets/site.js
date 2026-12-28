(()=>{const d=document,q=(s,r=d)=>r.querySelector(s),qa=(s,r=d)=>[...r.querySelectorAll(s)];

const btn=q('.menu-btn'),menu=q('.menu'),narrow=matchMedia('(max-width:1120px)');
if(btn&&menu){const behind=qa('main,.site-foot,.logo,.skip');
const set=(open,back)=>{menu.classList.toggle('open',open);btn.setAttribute('aria-expanded',open);q('span',btn).textContent=open?'Close':'Menu';d.documentElement.classList.toggle('locked',open);behind.forEach(e=>e.inert=open);if(open)q('a',menu).focus();else if(back)btn.focus()};
btn.addEventListener('click',()=>set(btn.getAttribute('aria-expanded')!=='true',true));
d.addEventListener('keydown',e=>{if(btn.getAttribute('aria-expanded')!=='true')return;if(e.key==='Escape'){e.preventDefault();set(false,true)}
if(e.key==='Tab'){const f=[btn,...qa('a',menu)],i=f.indexOf(d.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
menu.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});narrow.addEventListener('change',e=>{if(!e.matches&&menu.classList.contains('open'))set(false)});addEventListener('pageshow',e=>{if(e.persisted&&menu.classList.contains('open'))set(false)})}

const grid=q('[data-grid]');if(grid){const cards=qa('[data-types]',grid),links=qa('.filters a'),count=q('.count');const known=links.map(a=>a.dataset.type);
const read=()=>{const t=new URLSearchParams(location.search).get('type')||location.hash.slice(1).toLowerCase();return known.includes(t)?t:''};
const apply=t=>{let n=0;cards.forEach(c=>{const on=!t||c.dataset.types.split(' ').includes(t);c.hidden=!on;n+=on});links.forEach(a=>a.dataset.type===t?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));const l=links.find(a=>a.dataset.type===t);count.textContent=`Showing ${n} ${t?l.dataset.label.toLowerCase()+' ':''}projects`};
let run=0,live=null;const names=f=>{const on=cards.map(f);cards.forEach((c,i)=>c.style.viewTransitionName=on[i]?'card-'+i:'')};
const go=t=>{const id=++run;live?.skipTransition();if(!d.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches){names(()=>false);d.documentElement.classList.remove('filtering');live=null;return apply(t)}
const shown=c=>{if(c.hidden)return false;const r=c.getBoundingClientRect();return r.bottom>-200&&r.top<innerHeight+200};
names(shown);d.documentElement.classList.add('filtering');

const v=live=d.startViewTransition(()=>{if(id!==run)return;apply(t);names(shown)});v.ready.catch(()=>{});
v.finished.finally(()=>{if(id!==run)return;names(()=>false);d.documentElement.classList.remove('filtering');live=null})};
links.forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();const t=a.dataset.type;history.pushState(null,'',t?'?type='+t:location.pathname);go(t)}));
addEventListener('popstate',()=>go(read()));addEventListener('hashchange',()=>go(read()));apply(read())}

qa('.cmp').forEach(c=>{const i=q('input',c),f=()=>{c.style.setProperty('--p',i.value+'%');i.setAttribute('aria-valuetext',`${100-i.value}% finished view`)};i.addEventListener('input',f);f()});

const form=q('[data-form]');if(form){form.noValidate=true;const status=q('[data-status]');
const check=i=>{const v=i.validity,m=v.valid?'':v.valueMissing?`Enter your ${i.dataset.name}.`:v.typeMismatch&&i.type==='email'?'Enter an email address like name@example.com.':i.dataset.hint||i.validationMessage||`Check your ${i.dataset.name}.`;const e=q('#'+i.id+'-err');e.textContent=m;e.hidden=!m;i.setAttribute('aria-invalid',!!m);return !m};
const fields=qa('[data-name]',form);fields.forEach(i=>i.addEventListener('blur',()=>i.getAttribute('aria-invalid')==='true'&&check(i)));
form.addEventListener('submit',e=>{const bad=fields.filter(i=>!check(i));if(bad.length){e.preventDefault();bad[0].focus();return}
if(form.dataset.form==='mailto'){e.preventDefault();const v=new FormData(form),body=[...v].filter(([,x])=>x).map(([k,x])=>`${k}: ${x}`).join('\n');status.hidden=false;status.focus();location.href=`mailto:${form.dataset.to}?subject=${encodeURIComponent('Project enquiry from '+v.get('Name'))}&body=${encodeURIComponent(body)}`}})}
})();
