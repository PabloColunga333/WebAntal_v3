const menu=document.querySelector('.menu'),navigation=document.getElementById('navigation'),solutions=document.querySelector('.solutions-toggle'),panel=document.getElementById('solutions-panel');
function closeSolutions(restore=false){solutions?.setAttribute('aria-expanded','false');if(panel)panel.hidden=true;if(restore)solutions?.focus()}
function closeNavigation(restore=false){menu?.setAttribute('aria-expanded','false');navigation?.classList.remove('open');closeSolutions();if(restore)menu?.focus()}
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));navigation.classList.toggle('open',open);if(!open)closeSolutions()});
solutions?.addEventListener('click',()=>{const open=solutions.getAttribute('aria-expanded')!=='true';solutions.setAttribute('aria-expanded',String(open));panel.hidden=!open});
solutions?.addEventListener('keydown',event=>{if(event.key==='ArrowDown'){event.preventDefault();solutions.setAttribute('aria-expanded','true');panel.hidden=false;panel.querySelector('a').focus()}});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){if(solutions?.getAttribute('aria-expanded')==='true'){closeSolutions(true)}else if(menu?.getAttribute('aria-expanded')==='true'){closeNavigation(true)}}});
document.addEventListener('click',event=>{if(!event.target.closest('.nav-solutions'))closeSolutions();if(!event.target.closest('.header-v5'))closeNavigation()});
document.querySelector('.nav-solutions')?.addEventListener('focusout',event=>{if(!event.currentTarget.contains(event.relatedTarget))closeSolutions()});
navigation?.addEventListener('click',event=>{if(event.target.closest('a'))closeNavigation()});
matchMedia('(min-width:1001px)').addEventListener('change',()=>closeNavigation());
const form = document.getElementById('contact-form');
if (form) {
  form.querySelector('button[type="submit"]').disabled=false;
  const interest = new URLSearchParams(location.search).get('interes');
  if ([...form.elements.interes.options].some(option => option.value === interest)) form.elements.interes.value = interest;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const body = `Hola, equipo de Antal M:\n\nMe interesa: ${values.get('interes')}\nNombre: ${values.get('nombre')}\nEmpresa: ${values.get('empresa')}\nCorreo: ${values.get('correo')}\nTeléfono: ${values.get('telefono') || 'No proporcionado'}\n\n${values.get('mensaje')}`;
    const mailto = `mailto:ventas@antalm.com.mx?subject=${encodeURIComponent('Solicitud: '+values.get('interes'))}&body=${encodeURIComponent(body)}`;
    location.href = mailto;
    document.getElementById('form-status').textContent = 'Solicitud preparada. Si no se abrió tu aplicación de correo, escribe a ventas@antalm.com.mx. El mensaje aún debe enviarse desde tu correo.';
  });
}
// Continuous decorative motion pauses on hover/focus and respects system motion preferences.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!reducedMotion.matches && 'IntersectionObserver' in window) {
 const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('reveal'); observer.unobserve(entry.target); } });
 }, {threshold:0.08});
 document.querySelectorAll('.section-heading, .visual-cards .solution, .partner-copy, .feature-row, .predictive-cases article, .steps article, .cta').forEach(element => observer.observe(element));
}
// V3: accessible conceptual motion and editorial interactions.
document.querySelectorAll('.blog-filters button').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.blog-filters button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));let count=0;document.querySelectorAll('[data-article-category]').forEach(a=>{a.hidden=button.dataset.category!=='Todos'&&a.dataset.articleCategory!==button.dataset.category;if(!a.hidden)count++});document.querySelector('.filter-status').textContent=count+' '+(count===1?'artículo':'artículos');}));
const toc=document.querySelector('.article-toc');if(toc){document.querySelectorAll('.article-body h2').forEach((heading,i)=>{heading.id='seccion-'+(i+1);const a=document.createElement('a');a.href='#'+heading.id;a.textContent=heading.textContent;toc.append(a)});if(!toc.children.length)toc.parentElement.querySelector('.eyebrow').textContent='MANUFACTURA / ANTAL M';const bar=document.querySelector('.reading-progress');let queued=false;function progress(){const range=document.documentElement.scrollHeight-innerHeight;bar.style.width=(range>0?Math.min(100,scrollY/range*100):100)+'%';queued=false}addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(progress)}},{passive:true});progress();}
// Short, once-only motion for the four detailed corporate pages.
if (/^route-(aps|mes|calidad|nosotros)$/.test(document.body.className) && !reducedMotion.matches && 'IntersectionObserver' in window) {
 document.body.classList.add('motion-enabled');
 const visualSections = document.querySelectorAll('.product-editorial,.operating-model,.readiness-grid,.capability-grid,.quality-modules,.mes-flow,.enterprise-story,.enterprise-partner,.project-stages,.industry-layout,.purpose-grid,.value-row');
 const sectionObserver = new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('entered');sectionObserver.unobserve(entry.target)}}),{threshold:.08});
 visualSections.forEach(section=>{section.classList.add('motion-section');sectionObserver.observe(section)});
 reducedMotion.addEventListener('change',event=>{if(event.matches){document.body.classList.remove('motion-enabled');sectionObserver.disconnect()}});
}
// Published impact figures: accessible final values remain readable without JavaScript.
if ('IntersectionObserver' in window && !reducedMotion.matches) {
 const counters = new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(!entry.isIntersecting)return;
  counters.unobserve(entry.target);
  const node=entry.target.querySelector('[data-counter]');
  const target=Number(node.dataset.counter); const start=performance.now();
  entry.target.classList.add('impact-entered');
  const tick=now=>{const t=Math.min(1,(now-start)/1300);node.textContent=String(Math.round(target*(1-Math.pow(1-t,3))));if(t<1&&!reducedMotion.matches)requestAnimationFrame(tick);else node.textContent=String(target)};
  requestAnimationFrame(tick);
 }),{threshold:.35});
 document.querySelectorAll('.impact-card').forEach(card=>counters.observe(card));
 reducedMotion.addEventListener('change',event=>{if(event.matches){counters.disconnect();document.querySelectorAll('[data-counter]').forEach(node=>node.textContent=node.dataset.counter)}});
}
// Local notice preference only. No cookies, trackers or optional scripts are enabled.
(()=>{
 const panel=document.getElementById('cookie-notice'); if(!panel)return;
 const key='antalm-cookie-notice-v1';const status=panel.querySelector('.cookie-status');const reset=panel.querySelector('[data-cookie-reset]');let trigger=null;
 const read=()=>{try{return localStorage.getItem(key)==='accepted'}catch{return false}};
 const open=(focus=false)=>{panel.hidden=false;reset.hidden=!read();status.textContent='';if(focus)panel.querySelector('h2').focus()};
 if(!read())open();
 document.querySelectorAll('[data-cookie-open]').forEach(button=>button.addEventListener('click',()=>{trigger=button;open(true)}));
 panel.querySelector('[data-cookie-accept]').addEventListener('click',()=>{try{localStorage.setItem(key,'accepted')}catch{}panel.hidden=true;if(trigger){trigger.focus();trigger=null}});
 reset.addEventListener('click',()=>{try{localStorage.removeItem(key);status.textContent='Preferencia restablecida. El aviso volverá a aparecer mientras no lo aceptes.'}catch{status.textContent='El navegador no permite modificar el almacenamiento. El sitio sigue funcionando.'}reset.hidden=true;panel.querySelector('[data-cookie-accept]').focus()});
})();
// Product pages (aps-*): accessible tabs, screenshot viewer, sticky section nav and reveal.
(()=>{
 const header=document.querySelector('.header-v5');
 const setHeader=()=>{if(header)document.documentElement.style.setProperty('--aps-header',header.offsetHeight+'px')};
 if(document.querySelector('.aps-subnav,.aps-tabs')){setHeader();addEventListener('resize',setHeader,{passive:true})}
 document.querySelectorAll('[data-aps-tabs]').forEach(root=>{
  const tabs=[...root.querySelectorAll('[role="tab"]')];
  const panels=tabs.map(tab=>document.getElementById(tab.getAttribute('aria-controls')));
  const select=(index,focus)=>{tabs.forEach((tab,i)=>{const on=i===index;tab.setAttribute('aria-selected',String(on));tab.tabIndex=on?0:-1;panels[i].hidden=!on});if(focus){tabs[index].focus();const list=tabs[index].parentElement;list.scrollLeft=Math.max(0,tabs[index].offsetLeft-list.clientWidth/2+tabs[index].offsetWidth/2)}};
  tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>select(i,false));tab.addEventListener('keydown',event=>{let next=null;if(event.key==='ArrowRight')next=(i+1)%tabs.length;else if(event.key==='ArrowLeft')next=(i-1+tabs.length)%tabs.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=tabs.length-1;if(next!==null){event.preventDefault();select(next,true)}})});
  root.classList.add('aps-tabs-ready');select(Math.max(0,tabs.findIndex(t=>t.getAttribute('aria-selected')==='true')),false);
  const bar=root.querySelector('.aps-tab-progress');
  if(bar&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){
   let current=Math.max(0,tabs.findIndex(t=>t.getAttribute('aria-selected')==='true')),stopped=false;
   const place=()=>{const t=tabs[current];bar.style.left=(t.offsetLeft+12)+'px';bar.style.width=(t.offsetWidth-24)+'px';bar.classList.remove('is-running');void bar.offsetWidth;if(!stopped)bar.classList.add('is-running')};
   const stop=()=>{stopped=true;root.classList.remove('aps-autoplay');bar.classList.remove('is-running')};
   bar.addEventListener('animationend',()=>{if(stopped)return;current=(current+1)%tabs.length;select(current,false);place()});
   tabs.forEach((t,i)=>t.addEventListener('click',stop));
   root.addEventListener('keydown',e=>{if(/Arrow|Home|End/.test(e.key))stop()});
   const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!stopped){root.classList.add('aps-autoplay');place();io.disconnect()}}),{threshold:.35});
   io.observe(root);addEventListener('resize',()=>{if(!stopped)place()},{passive:true});
  }
 });
 const viewer=document.querySelector('.aps-viewer');
 if(viewer&&typeof viewer.showModal==='function'){
  const img=viewer.querySelector('img');let opener=null;
  document.querySelectorAll('[data-zoom]').forEach(button=>button.addEventListener('click',()=>{const source=button.querySelector('img');opener=button;img.src=button.dataset.zoom;img.alt=button.dataset.zoomAlt||(source?source.alt:'');viewer.showModal();viewer.querySelector('.aps-viewer-close').focus()}));
  viewer.querySelector('.aps-viewer-close').addEventListener('click',()=>viewer.close());
  viewer.addEventListener('click',event=>{if(event.target===viewer)viewer.close()});
  viewer.addEventListener('close',()=>{img.removeAttribute('src');if(opener)opener.focus()});
 }
 const subnav=document.querySelector('.aps-subnav');
 if(subnav){
  const links=[...subnav.querySelectorAll('a[href^="#"]')];
  const pairs=links.map(a=>[a,document.querySelector(a.getAttribute('href'))]).filter(p=>p[1]);
  const bar=subnav.querySelector('.wrap');let queued=false,last=null;
  const update=()=>{queued=false;const line=innerHeight*.4;let current=null;pairs.forEach(([a,section])=>{const r=section.getBoundingClientRect();if(r.top<=line&&r.bottom>line)current=a});if(current===last)return;last=current;links.forEach(a=>a===current?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));if(current&&bar.scrollWidth>bar.clientWidth)bar.scrollTo({left:Math.max(0,current.offsetLeft-24),behavior:'smooth'})};
  addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update)}},{passive:true});update();
 }
 const demo=document.querySelector('[data-aps-demo]');
 if(demo){
  const buttons=[...document.querySelectorAll('[data-aps-demo-state]')];
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const set=(after,run)=>{demo.classList.toggle('is-scheduled',after);buttons.forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.apsDemoState==='after')===after)));if(run&&!still){demo.classList.remove('is-running');void demo.offsetWidth;demo.classList.add('is-running')}};
  buttons.forEach(b=>b.addEventListener('click',()=>set(b.dataset.apsDemoState==='after',true)));
  if(!still&&'IntersectionObserver' in window){set(false,false);const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){io.disconnect();setTimeout(()=>set(true,true),900)}}),{threshold:.5});io.observe(demo)}else set(true,false);
 }
 const parallax=document.querySelector('[data-aps-parallax]');
 if(parallax&&matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const hero=parallax.closest('.aps-hero');let raf=0;
  hero.addEventListener('mousemove',e=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const r=hero.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;parallax.style.transform=`translate3d(${(-x*18).toFixed(1)}px,${(-y*12).toFixed(1)}px,0)`})});
  hero.addEventListener('mouseleave',()=>{parallax.style.transform=''});
 }
 const timeline=document.querySelector('[data-aps-timeline]');
 if(timeline){
  const steps=[...timeline.querySelectorAll('li')];let q=false;
  const fill=()=>{q=false;const r=timeline.getBoundingClientRect();const p=Math.min(1,Math.max(0,(innerHeight*.9-r.top)/(innerHeight*.45)));timeline.style.setProperty('--fill',p.toFixed(3));steps.forEach((li,i)=>li.classList.toggle('is-reached',p>=i/(steps.length-1)-.001))};
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){addEventListener('scroll',()=>{if(!q){q=true;requestAnimationFrame(fill)}},{passive:true});fill()}else steps.forEach(li=>li.classList.add('is-reached'));
 }
 document.querySelectorAll('[data-aps-scroll]').forEach(b=>b.addEventListener('click',()=>{const c=b.closest('.aps-industries').querySelector('.aps-carousel');const card=c.querySelector('li');c.scrollBy({left:Number(b.dataset.apsScroll)*(card?card.offsetWidth+24:300),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}));
 const reveal=document.querySelectorAll('[data-aps-reveal]');
 if(reveal.length&&'IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.body.classList.add('aps-motion');
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('aps-in');io.unobserve(e.target)}}),{threshold:.12});
  reveal.forEach(el=>io.observe(el));
 }
})();
