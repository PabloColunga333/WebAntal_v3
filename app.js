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
// Pulido general: líneas de tiempo y sectores
(()=>{
 const still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.querySelectorAll('[data-timeline]').forEach(tl=>{
  const steps=[...tl.children].filter(el=>el.tagName==='ARTICLE');
  if(!steps.length)return;
  if(still){tl.style.setProperty('--fill','1');steps.forEach(s=>s.classList.add('is-reached'));return}
  let q=false;
  const fill=()=>{q=false;const r=tl.getBoundingClientRect();const p=Math.min(1,Math.max(0,(innerHeight*.9-r.top)/(innerHeight*.45)));tl.style.setProperty('--fill',p.toFixed(3));steps.forEach((s,i)=>s.classList.toggle('is-reached',p>=i/Math.max(1,steps.length-1)-.001))};
  const ask=()=>{if(!q){q=true;requestAnimationFrame(fill)}};
  addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);fill();
 });
 const grid=document.querySelector('[data-industry-grid]');
 const target=document.querySelector('[data-industry-target]');
 if(grid&&target){
  const items=[...grid.querySelectorAll('[data-industry-photo]')];
  items.forEach(el=>{const i=new Image();i.src=el.dataset.industryPhoto});
  let t;
  const show=el=>{
   if(el.classList.contains('is-active'))return;
   items.forEach(x=>x.classList.toggle('is-active',x===el));
   const name=el.querySelector('h3');
   const swap=()=>{target.src=el.dataset.industryPhoto;target.alt=name?name.textContent:'';target.classList.remove('is-swapping')};
   clearTimeout(t);
   if(still){swap();return}
   target.classList.add('is-swapping');t=setTimeout(swap,180);
  };
  items.forEach(el=>{el.addEventListener('mouseenter',()=>show(el));el.addEventListener('focus',()=>show(el))});
  if(items[0])items[0].classList.add('is-active');
 }
})();

// Forecast v2: proyección de escenarios con rango de incertidumbre. Datos ilustrativos.
(()=>{
const roots=document.querySelectorAll('[data-forecast]');if(!roots.length)return;
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const N=48,H0=31,MONTHS=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const fmt=new Intl.NumberFormat('es-MX',{maximumFractionDigits:0});
function series(kind){
 const r=rng({demanda:7,consumo:19,mantenimiento:41}[kind]);const base=[];
 for(let i=0;i<N;i++){let v;
  if(kind==='demanda')v=820+2.2*i+110*Math.sin(2*Math.PI*i/48-1.2)+170*Math.exp(-((i-42)**2)/18);
  else if(kind==='consumo')v=520+4.4*i+46*Math.sin(2*Math.PI*i/24+.6)+60*Math.exp(-((i-45)**2)/30);
  else v=10+.4*i+.022*i*i;
  base.push(v)}
 const noise=kind==='mantenimiento'?3.2:kind==='consumo'?26:38;
 let e=0;const hist=base.slice(0,H0+1).map((v,i)=>{e=.55*e+(r()-.5)*1.5*noise;return i===H0?v:v+e});
 const p50=[],lo80=[],hi80=[],lo95=[],hi95=[];
 for(let i=H0;i<N;i++){const h=i-H0,v=base[i];
  const w=kind==='mantenimiento'?(h?2+1.7*Math.sqrt(h):0):(h?(.03+.021*Math.sqrt(h))*v:0);
  p50.push(v);lo80.push(v-w);hi80.push(v+w);lo95.push(v-w*1.65);hi95.push(v+w*1.65)}
 let insight,threshold=null,unit,ylabel;
 if(kind==='demanda'){let k=H0;for(let i=H0;i<N;i++)if(base[i]>base[k])k=i;insight={i:k,v:base[k],k:'PICO ESTIMADO',t:MONTHS[Math.floor(k/4)]+' · semana '+(k+1)};unit=' pzas';ylabel='piezas / semana'}
 else if(kind==='consumo'){const a=hist.slice(-4).reduce((s,v)=>s+v,0)/4,b=p50.slice(-4).reduce((s,v)=>s+v,0)/4;insight={i:N-3,v:base[N-3],k:'CONSUMO AL CIERRE',t:'+'+Math.round((b/a-1)*100)+' % vs. agosto'};unit=' kg';ylabel='kg / semana'}
 else{threshold=70;let k=N-1;for(let i=H0;i<N;i++)if(base[i]>=threshold){k=i;break}insight={i:k,v:base[k],k:'MANTENIMIENTO',t:'Programar antes de semana '+(k+1)};unit=' %';ylabel='riesgo de paro'}
 const all=[...hist,...lo95,...hi95,threshold??hist[0]];let mn=Math.min(...all),mx=Math.max(...all);
 if(kind==='mantenimiento'){mn=0;mx=100}else{const p=mx-mn;mn-=p*.1;mx+=p*.06}
 return{kind,hist,p50,lo80,hi80,lo95,hi95,mn,mx,insight,threshold,unit,ylabel}
}
const KINDS=['demanda','consumo','mantenimiento'],DATA={};KINDS.forEach(k=>DATA[k]=series(k));
const LABEL={demanda:'demanda',consumo:'consumo de materiales',mantenimiento:'riesgo de paro de un equipo'};
function ticks(mn,mx,n=4){const span=mx-mn,step0=span/n,mag=10**Math.floor(Math.log10(step0)),step=[1,2,2.5,5,10].map(m=>m*mag).reduce((a,b)=>Math.abs(b-step0)<Math.abs(a-step0)?b:a);const t=[];for(let v=Math.ceil(mn/step)*step;v<=mx+1e-9;v+=step)t.push(v);return t}
function mono(pts){const n=pts.length;if(n<2)return'';const dx=[],dy=[],m=[],t=[];
 for(let i=0;i<n-1;i++){dx[i]=pts[i+1][0]-pts[i][0];dy[i]=pts[i+1][1]-pts[i][1];m[i]=dy[i]/dx[i]}
 t[0]=m[0];t[n-1]=m[n-2];for(let i=1;i<n-1;i++)t[i]=m[i-1]*m[i]<=0?0:(m[i-1]+m[i])/2;
 for(let i=0;i<n-1;i++){if(m[i]===0){t[i]=t[i+1]=0;continue}const a=t[i]/m[i],b=t[i+1]/m[i],s=a*a+b*b;if(s>9){const k=3/Math.sqrt(s);t[i]=k*a*m[i];t[i+1]=k*b*m[i]}}
 let d=`M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
 for(let i=0;i<n-1;i++){const h=dx[i]/3;d+=`C${(pts[i][0]+h).toFixed(1)},${(pts[i][1]+h*t[i]).toFixed(1)} ${(pts[i+1][0]-h).toFixed(1)},${(pts[i+1][1]-h*t[i+1]).toFixed(1)} ${pts[i+1][0].toFixed(1)},${pts[i+1][1].toFixed(1)}`}
 return d}
const lerp=(a,b,t)=>a+(b-a)*t,mix=(A,B,t)=>A.map((v,i)=>lerp(v,B[i],t));
function blend(A,B,t){if(t>=1)return B;return{...B,hist:mix(A.hist,B.hist,t),p50:mix(A.p50,B.p50,t),lo80:mix(A.lo80,B.lo80,t),hi80:mix(A.hi80,B.hi80,t),lo95:mix(A.lo95,B.lo95,t),hi95:mix(A.hi95,B.hi95,t),mn:lerp(A.mn,B.mn,t),mx:lerp(A.mx,B.mx,t)}}
const SVGNS='http://www.w3.org/2000/svg',el=(tag,attrs={},parent)=>{const n=document.createElementNS(SVGNS,tag);for(const k in attrs)n.setAttribute(k,attrs[k]);parent&&parent.appendChild(n);return n};
roots.forEach((root,ri)=>{
 const chart=root.querySelector('.fc-chart'),tabs=[...root.querySelectorAll('.fc-tab')],ind=root.querySelector('.fc-tab-ind');if(!chart)return;
 const uid='fc'+ri;let cur=DATA[tabs.find(t=>t.getAttribute('aria-selected')==='true')?.dataset.kind||'demanda'];let shown=cur,W=600,Hh=290,M={l:46,r:14,t:34,b:28};
 chart.innerHTML='';const svg=el('svg',{role:'presentation','aria-hidden':'true'},chart);
 const defs=el('defs',{},svg);
 const gA=el('linearGradient',{id:uid+'a',x1:0,x2:0,y1:0,y2:1},defs);el('stop',{offset:0,'stop-color':'#76a2ff','stop-opacity':.32},gA);el('stop',{offset:1,'stop-color':'#76a2ff','stop-opacity':0},gA);
 const clip=el('clipPath',{id:uid+'c',class:'fc-reveal'},defs);const clipR=el('rect',{x:0,y:0,width:0,height:0},clip);
 const gGrid=el('g',{class:'fc-grid'},svg),gY=el('g',{class:'fc-axis'},svg),gX=el('g',{class:'fc-axis'},svg);
 const area=el('path',{class:'fc-hist-area',fill:`url(#${uid}a)`},svg);
 const gF=el('g',{'clip-path':`url(#${uid}c)`},svg);const b95=el('path',{class:'fc-band95'},gF),b80=el('path',{class:'fc-band80'},gF),p50=el('path',{class:'fc-p50'},gF);
 const gT=el('g',{class:'fc-threshold'},svg),thL=el('line',{},gT),thT=el('text',{'text-anchor':'end'},gT);
 const hist=el('path',{class:'fc-hist-line'},svg);
 const today=el('g',{class:'fc-today'},svg),tdL=el('line',{},today),tdR=el('rect',{rx:4,width:40,height:18},today),tdT=el('text',{'text-anchor':'middle'},today);tdT.textContent='HOY';
 const ring=el('circle',{class:'fc-ring',r:6},svg),dot=el('circle',{class:'fc-pulse',r:4.5},svg);
 const ins=el('g',{class:'fc-insight is-hidden'},svg),insL=el('line',{},ins),insR=el('rect',{rx:8},ins),insT=el('text',{},ins),insK=el('tspan',{class:'fc-ins-k'},insT),insV=el('tspan',{},insT),insD=el('circle',{class:'fc-ins-dot',r:5},ins);
 const cross=el('g',{class:'fc-cross'},svg),crL=el('line',{},cross),crD=el('circle',{r:5},cross);
 const tip=document.createElement('div');tip.className='fc-tip';chart.appendChild(tip);
 const X=i=>M.l+(W-M.l-M.r)*i/(N-1),Y=(v,d)=>M.t+(Hh-M.t-M.b)*(1-(v-d.mn)/(d.mx-d.mn));
 function layout(){W=Math.max(280,Math.round(chart.clientWidth));Hh=Math.round(Math.max(230,Math.min(330,W*.5)));M.l=W<420?38:46;svg.setAttribute('viewBox',`0 0 ${W} ${Hh}`);svg.setAttribute('width',W);svg.setAttribute('height',Hh);
  clipR.setAttribute('x',X(H0));clipR.setAttribute('y',0);clipR.setAttribute('width',W-X(H0));clipR.setAttribute('height',Hh);
  gX.innerHTML='';MONTHS.forEach((m,k)=>{if(W<420&&k%2)return;const t=el('text',{x:X(k*4+1.5),y:Hh-8,'text-anchor':'middle'},gX);t.textContent=m;if(k>=8)t.setAttribute('class','fc-x-fore')});
  tdL.setAttribute('x1',X(H0));tdL.setAttribute('x2',X(H0));tdL.setAttribute('y1',M.t-6);tdL.setAttribute('y2',Hh-M.b);tdR.setAttribute('x',X(H0)-20);tdR.setAttribute('y',M.t-28);tdT.setAttribute('x',X(H0));tdT.setAttribute('y',M.t-15.5);
  draw(shown,true)}
 function axis(d){gGrid.innerHTML='';gY.innerHTML='';ticks(d.mn,d.mx).forEach(v=>{const y=Y(v,d);el('line',{x1:M.l,x2:W-M.r,y1:y,y2:y},gGrid);const t=el('text',{x:M.l-10,y:y+4,'text-anchor':'end'},gY);t.textContent=d.kind==='mantenimiento'?v+' %':fmt.format(v)})}
 function draw(d,full){
  const hp=d.hist.map((v,i)=>[X(i),Y(v,d)]),fp=d.p50.map((v,k)=>[X(H0+k),Y(v,d)]);
  hist.setAttribute('d',mono(hp));area.setAttribute('d',mono(hp)+`L${X(H0)},${Hh-M.b}L${X(0)},${Hh-M.b}Z`);
  const band=(lo,hi)=>{const up=hi.map((v,k)=>[X(H0+k),Y(v,d)]),dn=lo.map((v,k)=>[X(H0+k),Y(v,d)]).reverse();return mono(up)+'L'+mono(dn).slice(1)+'Z'};
  b95.setAttribute('d',band(d.lo95,d.hi95));b80.setAttribute('d',band(d.lo80,d.hi80));p50.setAttribute('d',mono(fp));
  const jy=Y(d.hist[H0],d);dot.setAttribute('cx',X(H0));dot.setAttribute('cy',jy);ring.setAttribute('cx',X(H0));ring.setAttribute('cy',jy);
  if(full||d===cur)axis(d);
  if(d.threshold!=null){gT.style.display='';const y=Y(d.threshold,d);thL.setAttribute('x1',M.l);thL.setAttribute('x2',W-M.r);thL.setAttribute('y1',y);thL.setAttribute('y2',y);thT.setAttribute('x',X(H0)-10);thT.setAttribute('y',y-7);thT.textContent='Umbral de mantenimiento';}else gT.style.display='none';
  placeInsight(d)}
 function placeInsight(d){const s=d.insight,x=X(s.i),y=Y(s.v,d);insK.textContent=s.k+'\u2002';insV.textContent=s.t;insD.setAttribute('cx',x);insD.setAttribute('cy',y);
  const meas=()=>{let n=0;try{n=insT.getComputedTextLength()}catch(e){}return n||(insK.textContent.length+s.t.length)*6.3};let tl=meas();
  if(tl+24>W-M.l-M.r){insK.textContent='';tl=meas()}
  const tw=Math.min(W-24,tl+24),bx=Math.max(M.l,Math.min(W-M.r-tw,x-tw+18)),by=Math.max(4,y-58);
  insR.setAttribute('x',bx);insR.setAttribute('y',by);insR.setAttribute('width',tw);insR.setAttribute('height',26);insT.setAttribute('x',bx+12);insT.setAttribute('y',by+17);
  insL.setAttribute('x1',x);insL.setAttribute('x2',x);insL.setAttribute('y1',by+26);insL.setAttribute('y2',y-6)}
 const ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;let anim=0;
 function morph(next){const from=shown;cur=next;ins.classList.add('is-hidden');cancelAnimationFrame(anim);
  if(RM.matches){shown=next;draw(next,true);ins.classList.remove('is-hidden');return}
  const t0=performance.now(),dur=850;axis(next);
  const step=now=>{const t=Math.min(1,(now-t0)/dur);shown=blend(from,next,ease(t));draw(shown,false);if(t<1)anim=requestAnimationFrame(step);else{shown=next;draw(next,true);setTimeout(()=>ins.classList.remove('is-hidden'),120)}};anim=requestAnimationFrame(step)}
 function aria(){chart.setAttribute('aria-label',`Ejemplo ilustrativo de ${LABEL[cur.kind]}: histórico de enero a agosto y proyección de septiembre a diciembre con rango de incertidumbre. ${cur.insight.k.toLowerCase()}: ${cur.insight.t}.`)}
 function moveInd(){const t=tabs.find(b=>b.getAttribute('aria-selected')==='true');if(!t||!ind)return;ind.style.setProperty('--x',t.offsetLeft+'px');ind.style.setProperty('--w',t.offsetWidth+'px')}
 function select(tab,user){tabs.forEach(b=>{const on=b===tab;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1});moveInd();
  root.classList.remove('is-auto');void root.offsetWidth;if(!user&&autoplay)root.classList.add('is-auto');
  morph(DATA[tab.dataset.kind]);aria()}
 let autoplay=!RM.matches,visible=false,timer=0;
 const cycle=()=>{clearTimeout(timer);if(!autoplay||!visible||root.classList.contains('is-paused'))return;timer=setTimeout(()=>{const i=tabs.findIndex(b=>b.getAttribute('aria-selected')==='true');select(tabs[(i+1)%tabs.length],false);cycle()},6500)};
 const restart=()=>{root.classList.remove('is-auto');if(!autoplay||!visible)return clearTimeout(timer);void root.offsetWidth;root.classList.add('is-auto');cycle()};
 tabs.forEach((b,i)=>{b.addEventListener('click',()=>{autoplay=false;clearTimeout(timer);root.classList.remove('is-auto');select(b,true)});
  b.addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;e.preventDefault();const n=tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length];n.focus();n.click()})});
 const pause=on=>{root.classList.toggle('is-paused',on);if(on)clearTimeout(timer);else restart()};
 root.addEventListener('pointerenter',()=>pause(true));root.addEventListener('pointerleave',()=>pause(false));root.addEventListener('focusin',()=>pause(true));root.addEventListener('focusout',e=>{if(!root.contains(e.relatedTarget))pause(false)});
 // Crosshair + tooltip
 let hover=-1;chart.tabIndex=0;chart.setAttribute('role','img');
 function showAt(i){hover=Math.max(0,Math.min(N-1,i));const d=shown,fore=hover>H0,x=X(hover),v=fore?d.p50[hover-H0]:d.hist[hover],y=Y(v,d);
  crL.setAttribute('x1',x);crL.setAttribute('x2',x);crL.setAttribute('y1',M.t-6);crL.setAttribute('y2',Hh-M.b);crD.setAttribute('cx',x);crD.setAttribute('cy',y);crD.style.stroke=fore?'#ff8d62':'#76a2ff';cross.classList.add('is-on');
  const f=n=>d.kind==='mantenimiento'?Math.round(n)+' %':fmt.format(n)+d.unit;
  tip.className='fc-tip is-on'+(fore?' is-fore':'');tip.innerHTML=`<span class="fc-tip-k">${fore?'Pronóstico':'Histórico'} · ${MONTHS[Math.floor(hover/4)]} · sem. ${hover+1}</span><b>${f(v)}</b>${fore&&hover>H0?`<span>Rango 80 %: ${f(d.lo80[hover-H0])} – ${f(d.hi80[hover-H0])}</span>`:`<span>${d.ylabel}</span>`}`;
  const sc=chart.clientWidth/W,hw=tip.offsetWidth/2+4;tip.style.left=Math.max(hw,Math.min(chart.clientWidth-hw,x*sc))+'px';tip.style.top=y*sc+'px';ins.style.opacity='0'}
 function hide(){hover=-1;cross.classList.remove('is-on');tip.classList.remove('is-on');ins.style.opacity=''}
 chart.addEventListener('pointermove',e=>{const r=chart.getBoundingClientRect(),px=(e.clientX-r.left)*W/r.width;showAt(Math.round((px-M.l)/(W-M.l-M.r)*(N-1)))});
 chart.addEventListener('pointerleave',hide);chart.addEventListener('blur',hide);
 chart.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();showAt((hover<0?H0:hover)+(e.key==='ArrowRight'?1:-1))}else if(e.key==='Escape')hide()});
 // Init
 if('ResizeObserver' in window)new ResizeObserver(()=>{if(Math.abs(chart.clientWidth-W)>2)layout();moveInd()}).observe(chart);
 layout();moveInd();aria();addEventListener('load',moveInd);document.fonts&&document.fonts.ready.then(moveInd);
 const intro=()=>{if(RM.matches){ins.classList.remove('is-hidden');return}root.style.setProperty('--len',hist.getTotalLength());root.classList.add('is-intro');requestAnimationFrame(()=>requestAnimationFrame(()=>{root.classList.add('is-play');setTimeout(()=>{root.classList.remove('is-intro','is-play');ins.classList.remove('is-hidden')},2600)}))};
 let introDone=false;
 if('IntersectionObserver' in window){new IntersectionObserver(es=>es.forEach(e=>{visible=e.isIntersecting;if(visible&&!introDone){introDone=true;intro();if(autoplay)setTimeout(restart,2600)}else if(visible)restart();else{clearTimeout(timer);root.classList.remove('is-auto')}}),{threshold:.35}).observe(root)}else{intro()}
 document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(timer);root.classList.remove('is-auto')}else restart()});
 RM.addEventListener?.('change',()=>{if(RM.matches){autoplay=false;clearTimeout(timer);root.classList.remove('is-auto')}});
});
})();
