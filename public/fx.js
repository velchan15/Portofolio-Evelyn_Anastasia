/* fx.js: interactions only, no content changes */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $$ = s => [...document.querySelectorAll(s)];

  const bar = document.body.appendChild(Object.assign(document.createElement('div'), { id: 'progress' }));
  addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max ? scrollY / max : 0})`;
  }, { passive: true });

  // cursor spotlight on cards
  $$('.glass-card,.cert-box,.blog-card').forEach(c => c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', e.clientX - r.left + 'px');
    c.style.setProperty('--my', e.clientY - r.top + 'px');
  }));

  // marquee built from the skill tags already on the page
  const words = [...new Set($$('.pill-tag').map(t => t.textContent.trim()))].slice(0, 14);
  const hero = document.querySelector('.hero-card');
  if (hero && words.length) {
    const m = document.createElement('button');
    m.type = 'button'; m.className = 'marquee';
    m.setAttribute('aria-label', 'Pause or play skills ticker');
    m.setAttribute('aria-pressed', 'false');
    const set = words.map(w => { const s = document.createElement('span'); s.textContent = w + ' ✿'; return s.outerHTML; }).join('');
    m.innerHTML = `<div><b>${set}</b><b aria-hidden="true">${set}</b></div>`;
    m.onclick = () => m.setAttribute('aria-pressed', m.getAttribute('aria-pressed') !== 'true');
    hero.after(m);
  }

  if (calm) return;

  // scroll reveal + skill bars fill when seen
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver(list => list.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      en.target.querySelectorAll('.skill-fill').forEach(f =>
        f.animate([{ width: 0 }, { width: getComputedStyle(f).width }], { duration: 900, easing: 'ease-out' }));
      io.unobserve(en.target);
    }), { rootMargin: '0px 0px -8% 0px' });
    $$('.section-header,.glass-card,.cert-box,.blog-card').forEach(el => {
      el.classList.add('reveal'); io.observe(el);
      // drop the class afterwards so hover tilt can use transform
      el.addEventListener('transitionend', e => { if (e.target === el && e.propertyName === 'transform') el.classList.remove('reveal', 'in'); });
    });
  }

  // 3D tilt on project/cert cards (mouse only)
  $$('.project-card,.cert-box').forEach(c => {
    c.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
    });
    c.addEventListener('pointerleave', () => c.style.transform = '');
  });

  // lanyard: drag, throw, spring back
  const card = document.querySelector('.hero-visual');
  if (!card) return;
  let a = 14, v = 0, x0 = null, a0 = 0, last = 0, raf;
  const draw = () => card.style.transform = `rotate(${a}deg)`;
  const swing = () => {
    v = (v - a * .02) * .965; a += v; draw();
    if (Math.abs(a) > .05 || Math.abs(v) > .05) raf = requestAnimationFrame(swing);
  };
  card.addEventListener('pointerdown', e => {
    cancelAnimationFrame(raf); card.setPointerCapture(e.pointerId);
    x0 = e.clientX; a0 = last = a; v = 0;
  });
  card.addEventListener('pointermove', e => {
    if (x0 === null) return;
    a = Math.max(-35, Math.min(35, a0 - (e.clientX - x0) / 6));
    v = a - last; last = a; draw();
  });
  const drop = () => { if (x0 === null) return; x0 = null; swing(); };
  card.addEventListener('pointerup', drop);
  card.addEventListener('pointercancel', drop);
  swing();
})();