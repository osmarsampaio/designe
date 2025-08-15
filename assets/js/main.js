const navToggle=document.getElementById('navToggle');
const nav=document.getElementById('nav');
if(navToggle&&nav){
  navToggle.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded',open);
    if(window.matchMedia('(max-width: 900px)').matches){
      nav.style.display=open?'block':'none';
    }
  });
}
if(nav){
  const mq=window.matchMedia('(max-width: 900px)');
  const sync=()=>{
    if(mq.matches){ nav.querySelector('ul').style.flexDirection='column'; nav.style.position='absolute'; nav.style.top='64px'; nav.style.right='4%'; nav.style.background='#fff'; nav.style.padding='12px'; nav.style.border='1px solid #e5e5e5'; nav.style.borderRadius='12px'; nav.style.boxShadow='0 8px 24px rgba(0,0,0,.08)'; nav.style.display=nav.classList.contains('open')?'block':'none'; }
    else{ nav.removeAttribute('style'); nav.classList.remove('open'); }
  };
  sync();
  window.addEventListener('resize',sync);
}
const io=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('revealed'); io.unobserve(e.target);} })
},{threshold:.12});
[...document.querySelectorAll('[data-animate]')].forEach(el=>io.observe(el));

function animateCounter(el){
  const target=+el.getAttribute('data-count');
  let cur=0; const step=Math.max(1,Math.ceil(target/60));
  const tick=()=>{ cur+=step; if(cur>=target){ el.textContent=target; } else { el.textContent=cur; requestAnimationFrame(tick);} };
  requestAnimationFrame(tick);
}
[...document.querySelectorAll('.counter')].forEach(el=>{
  const obs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){animateCounter(el); obs.disconnect();}})},{threshold:.4});
  obs.observe(el);
});

[...document.querySelectorAll('.contact-form')].forEach(f=>{
  if(f.classList.contains('contact-inline')) return;
  f.addEventListener('submit',e=>{e.preventDefault(); const m=f.querySelector('.form-msg'); if(m){m.textContent='Mensagem enviada! Retornaremos em breve.'; m.style.color='#166534';} f.reset();});
});

(()=>{
  const btn=document.getElementById('sendWhats');
  const nome=document.getElementById('nomeContato');
  const problema=document.getElementById('problemaContato');
  if(!btn||!nome||!problema) return;
  if(problema.tagName === 'TEXTAREA'){
    const autoResize=()=>{problema.style.height='auto'; problema.style.height=Math.min(problema.scrollHeight, 480)+'px';};
    problema.addEventListener('input', autoResize);
    setTimeout(autoResize, 0);
  }
  const phone='5588999713494';
  const form = btn.closest('form');
  if(form){
    form.addEventListener('submit',(e)=>{ e.preventDefault(); btn.click(); });
  }
  const updateState=()=>{
    const filled = (nome.value||'').trim().length>0 && (problema.value||'').trim().length>0;
    btn.disabled = !filled;
  };
  updateState();
  nome.addEventListener('input', updateState);
  problema.addEventListener('input', updateState);

  const setError=(el,msg)=>{
    el.setAttribute('aria-invalid','true');
    el.classList.add('has-error');
    let m=el.nextElementSibling;
    if(!m || !m.classList.contains('error-msg')){
      m=document.createElement('span');
      m.className='error-msg';
      el.after(m);
    }
    m.textContent=msg;
  };
  const clearError=(el)=>{
    el.removeAttribute('aria-invalid');
    el.classList.remove('has-error');
    const m=el.nextElementSibling;
    if(m && m.classList.contains('error-msg')) m.textContent='';
  };
  const validate=()=>{
    let ok=true;
    if(!(nome.value||'').trim()){ setError(nome,'Informe seu nome'); ok=false; } else { clearError(nome); }
    if(!(problema.value||'').trim()){ setError(problema,'Descreva seu problema'); ok=false; } else { clearError(problema); }
    return ok;
  };
  nome.addEventListener('input',()=>clearError(nome));
  problema.addEventListener('input',()=>clearError(problema));

  const countEl = document.getElementById('probCount');
  const previewEl = document.getElementById('waPreview');
  const buildText = (n,p)=>`Olá, me chamo ${n} e gostaria da ajuda da Moment(mkt) com o seguinte problema: ${p}`;
  const updatePreview=()=>{
    const n=(nome.value||'').trim();
    const p=(problema.value||'').trim();
    if(countEl) countEl.textContent = p.length;
    if(previewEl) previewEl.textContent = buildText(n||'…', p||'');
  };
  nome.addEventListener('input', updatePreview);
  problema.addEventListener('input', updatePreview);
  updatePreview();
  nome.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); if(!btn.disabled) btn.click(); }});
  problema.addEventListener('keydown',e=>{
    if(e.key==='Enter' && !e.shiftKey){ e.preventDefault(); if(!btn.disabled) btn.click(); }
  });
  btn.addEventListener('click',()=>{
    if(btn.disabled) return;
    if(!validate()){ (nome.value||'').trim() ? problema.focus() : nome.focus(); return; }
    const n=(nome.value||'').trim();
    const p=(problema.value||'').trim();
    const text=`Olá, me chamo ${n} e gostaria da ajuda da Moment(mkt) com o seguinte problema: ${p}`;
    const url=`https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    const original=btn.textContent;
    btn.textContent='Abrindo WhatsApp...';
    btn.classList.add('loading');
    btn.disabled=true;
    window.open(url,'_blank','noopener');
    setTimeout(()=>{ btn.textContent=original; btn.classList.remove('loading'); updateState(); }, 800);
  });
})();

const y=document.querySelector('[data-year]'); if(y) y.textContent=new Date().getFullYear();
