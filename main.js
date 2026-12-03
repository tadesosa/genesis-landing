/* Frecuencia Forgen · Génesis Lab — interacciones de la landing */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Nav: fondo al hacer scroll ─────────────────────────── */
  const nav = document.getElementById('nav');
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Menú móvil ─────────────────────────────────────────── */
  const burger = document.getElementById('burger');
  const drawer = document.getElementById('drawer');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ── Aparición al hacer scroll (una sola vez) ───────────── */
  const reveals = document.querySelectorAll('.reveal');
  // Escalonado entre hermanos que aparecen juntos
  const groups = new Map();
  reveals.forEach((el) => {
    const parent = el.parentElement;
    const i = groups.get(parent) || 0;
    el.style.setProperty('--d', `${Math.min(i * 0.08, 0.4)}s`);
    groups.set(parent, i + 1);
  });
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  /* ── Radar de ejemplo (sección 03) ──────────────────────── */
  // Valores de muestra (0 a 1). Cuando exista el test, el resultado
  // real se dibuja con esta misma función.
  const DIMENSIONES = [
    ['Presencia', 0.78], ['Autovalor', 0.52], ['Seguridad', 0.84], ['Dirección', 0.46],
    ['Acción', 0.6], ['Flexibilidad', 0.82], ['Confianza', 0.4], ['Vínculo', 0.68],
    ['Propósito', 0.36], ['Descanso', 0.8],
  ];
  const svg = document.getElementById('radar');
  const NS = 'http://www.w3.org/2000/svg';
  const R = 140;
  const n = DIMENSIONES.length;
  const angle = (i) => (Math.PI * 2 * i) / n - Math.PI / 2;
  const pt = (i, r) => [Math.cos(angle(i)) * r, Math.sin(angle(i)) * r];
  const mk = (tag, attrs) => {
    const el = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  };

  window.dibujarRadar = function dibujarRadar(target, data, animar = true) {
    target.innerHTML = '';
    for (let ring = 1; ring <= 4; ring++) {
      const pts = data.map((_, i) => pt(i, (R * ring) / 4).join(',')).join(' ');
      target.appendChild(mk('polygon', { class: 'grid', points: pts }));
    }
    data.forEach((_, i) => {
      const [x, y] = pt(i, R);
      target.appendChild(mk('line', { class: 'axis', x1: 0, y1: 0, x2: x, y2: y }));
    });
    data.forEach(([label, v], i) => {
      const [x, y] = pt(i, R + 26);
      const t = mk('text', {
        class: 'lbl' + (v < 0.5 ? ' low' : ''),
        x, y: y + 4,
        'text-anchor': Math.abs(x) < 8 ? 'middle' : x > 0 ? 'start' : 'end',
      });
      t.textContent = label;
      target.appendChild(t);
    });
    const area = mk('polygon', { class: 'area' });
    target.appendChild(area);
    const dots = data.map(() => target.appendChild(mk('circle', { class: 'pt', r: 4 })));

    const render = (k) => {
      const pts = data.map(([, v], i) => pt(i, R * v * k));
      area.setAttribute('points', pts.map((p) => p.join(',')).join(' '));
      pts.forEach(([x, y], i) => { dots[i].setAttribute('cx', x); dots[i].setAttribute('cy', y); });
    };
    if (!animar || reduceMotion) return render(1);
    render(0);
    const start = performance.now();
    const dur = 1600;
    const ease = (t) => 1 - Math.pow(1 - t, 4);
    const step = (now) => {
      const t = Math.min((now - start) / dur, 1);
      render(ease(t));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (svg) {
    window.dibujarRadar(svg, DIMENSIONES.map(([l]) => [l, 0]), false);
    const ioRadar = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { window.dibujarRadar(svg, DIMENSIONES); ioRadar.disconnect(); }
    }, { threshold: 0.35 });
    ioRadar.observe(svg);
  }

  /* ── Newsletter (sin backend todavía) ───────────────────── */
  const form = document.getElementById('newsletter');
  const msg = document.getElementById('form-msg');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.email.value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    msg.classList.toggle('err', !ok);
    if (!ok) { msg.textContent = 'Revisá tu correo, parece que falta algo.'; return; }
    // TODO: conectar con la herramienta de email (Mailchimp, Brevo, etc.)
    msg.textContent = 'Gracias. Pronto vas a recibir noticias del laboratorio.';
    form.reset();
  });
})();
