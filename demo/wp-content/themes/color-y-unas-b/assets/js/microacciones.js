

const reducido=matchMedia('(prefers-reduced-motion:reduce)').matches;
const raton=matchMedia('(hover:hover) and (pointer:fine)').matches;

/* --- Cargador: la cortina rosa sube al terminar de cargar --- */
addEventListener('load',()=>setTimeout(()=>document.getElementById('loader').classList.add('done'),350));

/* --- Cursor: punto rosa + anillo con retraso; sobre las cards dice VER --- */
(()=>{
  if(!raton||reducido)return;
  const dot=document.getElementById('dot'),ring=document.getElementById('ring');
  let x=innerWidth/2,y=innerHeight/2,rx=x,ry=y;
  document.documentElement.classList.add('cursor-on');
  addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;dot.style.transform=`translate(${x}px,${y}px)`});
  (function loop(){rx+=(x-rx)*.18;ry+=(y-ry)*.18;ring.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(loop)})();
  document.addEventListener('mouseover',e=>{
    const ver=!!e.target.closest('[data-ver],.card:not(.promo-card)');
    ring.classList.toggle('ver',ver);
    ring.classList.toggle('on-link',!ver&&!!e.target.closest('a,button'));
  });
})();

/* --- Aparición al hacer scroll --- */
document.documentElement.classList.add('reveal-ok');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* --- Nombre de la sección bajo el logo --- */
const lab=document.getElementById('seccion')||{};
if(!document.getElementById('portada')){const h=document.querySelector('main h1');if(h)lab.textContent=h.textContent.replace(/\s+/g,' ').trim().replace(/\.$/,'')}
const NOMBRES={portada:'Inicio',servicios:'Servicios',color:'Color','nueva-clienta':'Nueva clienta',trabajos:'Trabajos',reservar:'Reservar',opiniones:'Opiniones',contacto:'Contacto'};
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){lab.textContent=NOMBRES[e.target.id]||e.target.dataset.nombre||'Inicio'}}),{rootMargin:'-45% 0px -50% 0px'});
Object.keys(NOMBRES).forEach(id=>{const el=document.getElementById(id);if(el)so.observe(el)});

/* --- Menú móvil --- */
const mb=document.querySelector('.menu-btn'),ov=document.getElementById('overlay');
if(mb&&ov){
mb.addEventListener('click',()=>{const o=ov.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.firstElementChild.textContent=o?'Cerrar':'Menú'});
ov.addEventListener('click',e=>{if(e.target.closest('a')){ov.classList.remove('open');mb.setAttribute('aria-expanded',false);mb.firstElementChild.textContent='Menú'}});
}

/* --- Cards: la foto se inclina hacia el ratón (máx. 8°) --- */
if(raton&&!reducido){
  document.querySelectorAll('.card').forEach(c=>{
    const f=c.querySelector('.foto');
    c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;f.style.setProperty('--ry',(px*16)+'deg');f.style.setProperty('--rx',(-py*16)+'deg')});
    c.addEventListener('mouseleave',()=>{f.style.setProperty('--rx','0deg');f.style.setProperty('--ry','0deg')});
  });
}

/* --- Flechas de la galería --- */
const t=document.querySelector('.tira');
document.querySelectorAll('.flechas button').forEach(b=>b.addEventListener('click',()=>t&&t.scrollBy({left:b.dataset.dir*360,behavior:reducido?'auto':'smooth'})));

/* --- Portada: parallax suave de las fotos --- */
const imgs=[...document.querySelectorAll('.ventana img')];
if(imgs.length&&!reducido)addEventListener('scroll',()=>{imgs.forEach(im=>{im.style.transform=`scale(1.16) translateY(${Math.min(scrollY,900)*.022}px)`})},{passive:true});

/* --- Cifras: cuentan desde 0 al entrar en pantalla --- */
if(!reducido){
  const co=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;co.unobserve(e.target);
    const el=e.target,txt=el.textContent.trim(),to=parseFloat(txt.replace(',','.')),dec=(txt.split(',')[1]||'').replace(/\D/g,'').length,suf=txt.includes('€')?' €':'',t0=performance.now();
    (function paso(n){const p=Math.min((n-t0)/1400,1),v=to*(1-Math.pow(1-p,4));el.textContent=v.toFixed(dec).replace('.',',')+suf;if(p<1)requestAnimationFrame(paso)})(t0);
  }),{threshold:.6});
  document.querySelectorAll('.cifra .num').forEach(n=>co.observe(n));
}

/* --- Deslizar con el dedo (fichas y foto ampliada): izquierda/derecha pasa, hacia abajo cierra ---
   Los botones y el teclado siguen funcionando igual. */
function deslizable(zona,pieza,{anterior,siguiente,cerrar,base='',arriba=()=>true}){
  let x0,y0,t0,dx=0,dy=0,eje=null,activo=false,ocupado=false;
  const pon=(x,y,o=1)=>{pieza().style.transform=base+' translate3d('+x+'px,'+y+'px,0) rotate('+(x/40)+'deg)';pieza().style.opacity=o};
  const suelta=()=>{const p=pieza();p.style.transition=p.style.transform=p.style.opacity=''};
  const anima=(x,y,o,ms,fin)=>{pieza().style.transition='transform '+ms+'ms ease-out,opacity '+ms+'ms ease-out';pon(x,y,o);setTimeout(fin,ms)};
  zona.addEventListener('touchstart',e=>{activo=!ocupado&&e.touches.length===1;if(!activo)return;x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=e.timeStamp;dx=dy=0;eje=null},{passive:true});
  zona.addEventListener('touchmove',e=>{
    if(!activo)return;
    if(e.touches.length>1){activo=false;suelta();return}
    dx=e.touches[0].clientX-x0;dy=e.touches[0].clientY-y0;
    if(!eje){if(Math.hypot(dx,dy)<10)return;eje=Math.abs(dx)>Math.abs(dy)?'x':(dy>0&&arriba()?'y':'no')}
    if(eje==='no')return;
    e.preventDefault();
    if(reducido)return;
    pieza().style.transition='none';
    if(eje==='x')pon(dx,0);else pon(0,Math.max(dy,0),1-Math.min(dy/600,.6));
  },{passive:false});
  const fin=e=>{
    if(!activo)return;activo=false;if(!eje||eje==='no')return;
    const d=eje==='x'?dx:dy,rapido=Math.abs(d)/(e.timeStamp-t0)>.5&&Math.abs(d)>30;
    const vale=e.type==='touchend'&&(eje==='x'?Math.abs(d)>80||rapido:d>110||(rapido&&d>0));
    if(!vale){if(reducido)return;anima(0,0,1,200,suelta);return}
    const hace=eje==='y'?cerrar:(dx<0?siguiente:anterior);
    if(reducido){hace();return}
    ocupado=true;
    if(eje==='y'){anima(0,innerHeight,0,200,()=>{hace();setTimeout(()=>{suelta();ocupado=false},550)});return}
    const lado=Math.sign(dx);
    anima(lado*innerWidth,0,0,180,()=>{hace();pieza().style.transition='none';pon(-lado*120,0,0);pieza().getBoundingClientRect();anima(0,0,1,220,()=>{suelta();ocupado=false})});
  };
  zona.addEventListener('touchend',fin,{passive:true});zona.addEventListener('touchcancel',fin,{passive:true});
}

/* --- Ficha de servicio en ventana de cristal ---
   Cada fila lleva su ficha oculta (.fila-det, editable en WordPress). Al pulsar la fila se muestra aquí. */
(()=>{
  const items=[...document.querySelectorAll('.servicio')].filter(s=>s.querySelector('.fila-det'));
  if(!items.length)return;
  const veil=document.createElement('div');veil.className='veil';
  const glass=document.createElement('aside');glass.className='glass';
  glass.setAttribute('role','dialog');glass.setAttribute('aria-modal','true');glass.setAttribute('aria-label','Detalle del servicio');
  glass.innerHTML='<div class="g-nav"><button class="g-prev" aria-label="Servicio anterior">←</button><button class="g-next" aria-label="Servicio siguiente">→</button></div><button class="g-x" aria-label="Cerrar">✕</button><div class="g-in"></div>';
  document.body.append(veil,glass);
  const gin=glass.querySelector('.g-in'),cerrarBtn=glass.querySelector('.g-x');
  let grupo=[],actual=0,origen=null;
  const n2=i=>String(i+1).padStart(2,'0');
  const abre=(i)=>{
    actual=(i+grupo.length)%grupo.length;const s=grupo[actual],d=s.querySelector('.fila-det');
    const img=d.querySelector('img'),btn=d.querySelector('.wp-block-button a');
    const titulo=s.querySelector('.fila h3').textContent.trim(),precio=s.querySelector('.pr').textContent.trim();
    const inc=[...d.querySelectorAll('.d-inc li')].map(li=>'<li>'+li.innerHTML+'</li>').join('');
    const g=(c)=>d.querySelector(c)?d.querySelector(c).innerHTML:'';
    gin.className='g-in'+(img?'':' sin-foto');
    gin.innerHTML='<div class="g-foto">'+(img?'<img src="'+(img.currentSrc||img.src)+'" alt="'+(img.alt||'').replace(/"/g,'&quot;')+'">':'')+'</div>'
     +'<div class="g-txt"><div class="g-num">'+n2(actual)+' / '+n2(grupo.length-1)+'</div><h3>'+titulo.replace(/</g,'&lt;')+'</h3>'
     +'<p class="g-gancho">'+g('.d-gancho')+'</p>'
     +(inc?'<p class="g-lab">Qué incluye</p><ul>'+inc+'</ul>':'')
     +(g('.d-ideal')?'<p class="g-lab">Ideal si…</p><p class="g-ideal">'+g('.d-ideal')+'</p>':'')
     +'<div class="g-meta">'+(g('.d-dur')?'<div><b>'+g('.d-dur')+'</b><span>Duración</span></div>':'')+'<div><b>'+precio.replace(/</g,'&lt;')+'</b><span>Precio</span></div></div>'
     +(btn?'<div class="g-acc"><a class="btn" href="'+btn.getAttribute('href')+'">'+btn.innerHTML+'</a></div>':'')+'</div>';
    const f=gin.querySelector('.g-foto');f.getBoundingClientRect();
    requestAnimationFrame(()=>requestAnimationFrame(()=>f.classList.add('ver')));
    glass.scrollTop=0;glass.classList.add('on');veil.classList.add('on');document.documentElement.classList.add('modal-on');
    cerrarBtn.focus({preventScroll:true});
  };
  const cierra=()=>{glass.classList.remove('on');veil.classList.remove('on');document.documentElement.classList.remove('modal-on');if(origen){origen.focus({preventScroll:true});origen=null}};
  document.addEventListener('click',e=>{
    const f=e.target.closest('.servicio > .fila');if(!f)return;
    const s=f.parentElement;if(!s.querySelector('.fila-det'))return;
    e.preventDefault();origen=f.querySelector('a');
    grupo=[...s.parentElement.children].filter(x=>x.classList.contains('servicio')&&x.querySelector('.fila-det'));
    abre(grupo.indexOf(s));
  });
  cerrarBtn.addEventListener('click',cierra);veil.addEventListener('click',cierra);
  deslizable(glass,()=>glass,{anterior:()=>abre(actual-1),siguiente:()=>abre(actual+1),cerrar:cierra,base:'translate(-50%,-50%)',arriba:()=>glass.scrollTop<=0});
  glass.querySelector('.g-prev').addEventListener('click',()=>abre(actual-1));
  glass.querySelector('.g-next').addEventListener('click',()=>abre(actual+1));
  addEventListener('keydown',e=>{if(!glass.classList.contains('on'))return;if(e.key==='Escape')cierra();if(e.key==='ArrowLeft')abre(actual-1);if(e.key==='ArrowRight')abre(actual+1)});
})();

/* --- Cabecera: blanca sobre fondos oscuros, negra sobre claros --- */
(()=>{
  const hd=document.querySelector('header');if(!hd)return;
  const upd=()=>{const y=34;hd.classList.toggle('on-dark',[...document.querySelectorAll('.oscuro,.marquee.negra,footer')].some(e=>{const r=e.getBoundingClientRect();return r.top<=y&&r.bottom>=y}))};
  addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
})();

/* --- Cabecera: se esconde al bajar y reaparece al subir --- */
(()=>{
  const hd=document.querySelector('header');if(!hd)return;
  let ult=scrollY,tick=false;
  const f=()=>{
    const y=Math.max(scrollY,0),d=y-ult;
    if(y<80||d<-6)hd.classList.remove('oculta');
    else if(d>6&&y>140)hd.classList.add('oculta');
    if(Math.abs(d)>6)ult=y;
    tick=false;
  };
  addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(f)}},{passive:true});
})();

/* --- Si se ensancha la ventana con el menú móvil abierto, se cierra --- */
addEventListener('resize',()=>{const o=document.getElementById('overlay'),b=document.querySelector('.menu-btn');if(o&&b&&innerWidth>760&&o.classList.contains('open')){o.classList.remove('open');b.setAttribute('aria-expanded','false');b.firstElementChild.textContent='Menú'}});

/* --- Galería de trabajos: al pulsar una foto se abre grande (el cursor ya dice «VER») --- */
(()=>{
  const cards=[...document.querySelectorAll('.tira .card')];
  if(!cards.length)return;
  const lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Foto ampliada');
  lb.innerHTML='<div class="g-nav"><button class="g-prev" aria-label="Foto anterior">←</button><button class="g-next" aria-label="Foto siguiente">→</button></div><button class="g-x" aria-label="Cerrar">✕</button><figure class="lb-fig"><img alt=""><figcaption></figcaption></figure>';
  document.body.appendChild(lb);
  const img=lb.querySelector('img'),cap=lb.querySelector('figcaption'),x=lb.querySelector('.g-x');
  let i=0,origen=null;
  cards.forEach(c=>{c.setAttribute('tabindex','0');c.setAttribute('role','button');c.setAttribute('aria-label','Ver foto '+c.querySelector('.num-card')?.textContent)});
  const muestra=n=>{i=(n+cards.length)%cards.length;const c=cards[i],im=c.querySelector('img');
    img.classList.remove('in');img.src=im.getAttribute('src');img.alt=im.alt;
    cap.innerHTML=(c.querySelector('.pie')?c.querySelector('.pie').innerHTML:'')+'<span>'+String(i+1).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0')+'</span>';
    requestAnimationFrame(()=>requestAnimationFrame(()=>img.classList.add('in')))};
  const abre=n=>{muestra(n);lb.classList.add('on');document.documentElement.classList.add('modal-on');x.focus({preventScroll:true})};
  const cierra=()=>{lb.classList.remove('on');document.documentElement.classList.remove('modal-on');if(origen){origen.focus({preventScroll:true});origen=null}};
  cards.forEach((c,n)=>{
    c.addEventListener('click',e=>{e.preventDefault();origen=c;abre(n)});
    c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();origen=c;abre(n)}});
  });
  deslizable(lb,()=>lb.querySelector('.lb-fig'),{anterior:()=>muestra(i-1),siguiente:()=>muestra(i+1),cerrar:cierra});
  x.addEventListener('click',cierra);
  lb.addEventListener('click',e=>{if(e.target===lb)cierra()});
  lb.querySelector('.g-prev').addEventListener('click',()=>muestra(i-1));
  lb.querySelector('.g-next').addEventListener('click',()=>muestra(i+1));
  addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')cierra();if(e.key==='ArrowLeft')muestra(i-1);if(e.key==='ArrowRight')muestra(i+1)});
})();

/* --- Reseñas: desfilan sin parar en bucle, como las cintas de texto --- */
(()=>{
  const c=document.querySelector('.resenas');if(!c||reducido)return;
  const originales=[...c.querySelectorAll('.resena')];if(originales.length<2)return;
  const pista=document.createElement('div');pista.className='resenas-pista';
  originales.forEach(t=>pista.appendChild(t));
  originales.forEach(t=>{const k=t.cloneNode(true);k.setAttribute('aria-hidden','true');k.querySelectorAll('a,button').forEach(a=>a.tabIndex=-1);pista.appendChild(k)});
  c.appendChild(pista);c.classList.add('en-marcha');
  const ajusta=()=>{pista.style.setProperty('--dur',Math.max(30,Math.round(pista.scrollWidth/2/48))+'s')};
  ajusta();addEventListener('resize',ajusta);
})();

/* --- Botones fijos: ayuda para elegir y reservar, siempre a la vista --- */
(()=>{
  const reservar=document.querySelector('header a[href*="reservar"], header a[href*="booksy"]'),inicio=document.querySelector('a[href$="/#opiniones"]');
  if(!reservar)return;
  const d=document.createElement('nav');d.className='dock';d.setAttribute('aria-label','Reservar y ayuda');
  d.innerHTML='<a class="dock-ayuda">¿Te ayudo a elegir?</a><a class="dock-reservar">Reservar →</a>';
  d.firstChild.href=inicio?inicio.getAttribute('href').replace('#opiniones','#asistente'):'/#asistente';
  d.lastChild.href=reservar.getAttribute('href');
  document.body.appendChild(d);document.body.classList.add('con-dock');
})();

/* --- Botón para volver arriba: aparece al llegar al final de la página --- */
(()=>{
  const b=document.createElement('button');b.className='subir';b.type='button';b.setAttribute('aria-label','Volver arriba');b.innerHTML='<span aria-hidden="true">↑</span>';
  document.body.appendChild(b);
  const upd=()=>{const resto=document.documentElement.scrollHeight-(scrollY+innerHeight);b.classList.toggle('on',scrollY>400&&resto<700)};
  addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
  b.addEventListener('click',()=>scrollTo({top:0,behavior:reducido?'auto':'smooth'}));
})();

/* --- Demo: aviso de a dónde llevaría cada enlace de reserva o WhatsApp ---
   Solo actúa mientras los enlaces son marcadores (#reservar-…, #whatsapp…); con enlaces reales no hace nada. */
(()=>{
  const dlg=document.createElement('dialog');dlg.className='redir';dlg.setAttribute('aria-labelledby','redir-t');
  dlg.innerHTML='<p class="redir-t" id="redir-t"></p><p class="redir-tx"></p><form method="dialog"><button class="redir-ok">Seguir viendo la demo</button></form>';
  document.body.appendChild(dlg);
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#reservar"],a[href^="#whatsapp"]');if(!a)return;
    const f=a.closest('.servicio > .fila');if(f&&f.parentElement.querySelector('.fila-det'))return; /* la fila abre su ficha */
    e.preventDefault();e.stopPropagation();
    const h=a.getAttribute('href'),wa=h.startsWith('#whatsapp'),torrent=h.includes('torrent');
    dlg.querySelector('.redir-t').innerHTML=wa?'Aquí se abriría <em>WhatsApp</em>':'Aquí se abriría <em>Booksy</em>';
    dlg.querySelector('.redir-tx').textContent='Esto es una demo. En vuestra web, este botón lleva '+(wa?'al WhatsApp del salón':'a vuestra agenda de Booksy'+(torrent?' de Torrent':'')+' para elegir día y hora')+'.';
    if(!dlg.open)dlg.showModal();
  },true);
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
})();
