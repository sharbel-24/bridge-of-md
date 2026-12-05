/* Bridge of Minds — Option D "Fluid" interactions
   GSAP + ScrollTrigger, Lenis, Three.js (video shader + noise blob). Vanilla JS. */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ================= Content ================= */
  const services = [
    { n: 'Brand strategy & identity', t: 'Positioning, naming, identity systems and brand stories built to last — rooted in who you are and who you are for.', tags: ['Positioning', 'Identity', 'Tone of voice', 'Guidelines'] },
    { n: 'Integrated marketing', t: 'One plan across every touchpoint: launches, campaigns and always-on activity moving together across Lebanon, the UAE and MENA.', tags: ['Go-to-market', 'Campaigns', 'Media planning'] },
    { n: 'Communications & PR', t: 'A tailored, digital-first PR approach built on the brand story, giving every brand its emotional, human side.', tags: ['Press', 'Digital PR', 'Influencers', 'Openings'] },
    { n: 'Digital & social media', t: 'Social strategy, community and performance that keep the right people talking about you.', tags: ['Social', 'Community', 'Paid', 'Analytics'] },
    { n: 'Creative & content', t: 'Art direction, photography, film and copy — the craft that turns a strategy into something people stop for.', tags: ['Art direction', 'Film', 'Copy', 'Web'] }
  ];
  const projects = [
    { c: 'Kempinski Hotels', s: 'Hospitality', v: 'p1', scope: 'PR · Hotel opening', t: 'Launch communications for a five-star opening in Beirut: press, digital PR and a brand story told through the people behind the hotel.' },
    { c: 'Resense Spa', s: 'Wellness', v: 'p2', scope: 'Brand & social (placeholder)', t: 'An always-on wellness narrative across social and press, built to make calm feel like a destination.' },
    { c: 'Laboratoire SVR', s: 'Dermocosmetics', v: 'p3', scope: 'Integrated marketing (placeholder)', t: 'Science-led skincare made approachable: launches, influencer seeding and content for the Lebanese market.' },
    { c: 'TONIA Chocolatier', s: 'Food & beverage', v: 'p4', scope: 'Brand & content (placeholder)', t: 'A premium chocolatier brought to life with art direction, gifting moments and seasonal campaigns.' },
    { c: 'Saint Georges University of Beirut', s: 'Education', v: 'p5', scope: 'Communications (placeholder)', t: 'Student-first communications that turn a university’s mission into stories people share.' },
    { c: 'Honor', s: 'Technology', v: 'p6', scope: 'Digital & PR (placeholder)', t: 'Product launches and digital buzz for a smartphone brand in a crowded, fast-moving category.' }
  ];
  const clients = ['Kempinski Hotels', 'Movenpick', 'Caudalie', 'Laboratoire SVR', 'Honor', 'HTC', 'BHV', 'Iflix', 'Resense Spa', 'TONIA Chocolatier', 'Saint Georges University', 'Arab Open University', 'Revitalash', 'Zwitsal', 'House of Marmalade', 'La Siesta Resort'];
  const quotes = [
    { q: 'The team is fully dedicated to handling Resense Spa as if it’s their own.', n: 'Rita Salem', r: 'Wellness & Spa Director, Resense Spa' },
    { q: '…great buzz in 6 months within the Lebanese market.', n: 'Nadine Hamdan', r: 'COO & Art Director' },
    { q: '…raises the bar consistently.', n: 'Melhem Tawk', r: 'Managing Director' }
  ];

  const cardHTML = (s, i) => `<article class="svc__card"><span class="n">0${i + 1}</span><h3>${esc(s.n)}</h3><p>${esc(s.t)}</p><ul>${s.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></article>`;
  $('#ring').innerHTML = services.map(cardHTML).join('');
  $('#svcList').innerHTML = services.map(cardHTML).join('');
  $('#svcDots').innerHTML = services.map((s, i) => `<button aria-label="${esc(s.n)}" data-i="${i}"${i === 0 ? ' class="is-on"' : ''}><i></i></button>`).join('');
  $('#gTrack').innerHTML = projects.map((p, i) => `
    <article class="proj" data-i="${i}" data-cursor="Open">
      <div class="proj__media"><img src="media/${p.v}.jpg" alt="" width="800" height="1000" draggable="false"><video muted loop playsinline preload="none" data-src="media/${p.v}.mp4" aria-hidden="true"></video>
        <button class="proj__open" data-open="${i}">View project</button></div>
      <div class="proj__row"><h3 class="proj__name">${esc(p.c)}</h3><span class="proj__sec">${esc(p.s)}</span></div>
    </article>`).join('');
  const cells = clients.map((c) => `<div>${esc(c)}</div>`).join('');
  $('#spotBase').innerHTML = cells; $('#spotTop').innerHTML = cells;
  $('#deck').innerHTML = quotes.map((q) => `<figure class="deck__card" style="margin:0"><blockquote>“${esc(q.q)}”</blockquote><figcaption><b>${esc(q.n)}</b><span>${esc(q.r)}</span></figcaption></figure>`).join('');
  $('#year').textContent = new Date().getFullYear();

  const clocks = $$('[data-tz]');
  const tick = () => clocks.forEach((el) => { try { el.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: el.dataset.tz }).format(new Date()); } catch (e) { /* noop */ } });
  tick(); setInterval(tick, 15000);

  $('#form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.currentTarget, st = $('#formStatus');
    const name = f.name.value.trim(), email = f.email.value.trim(), msg = f.message.value.trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !msg) { st.textContent = 'Please add your name, a valid email and a short message.'; return; }
    st.textContent = `Thanks, ${name}. This template form isn’t connected to a mail service yet — wire it to your backend, or email info@bridgeofminds.com.`;
  });

  /* ================= Project overlay (works without GSAP too) ================= */
  let lenis = null;
  const caseEl = $('#case'), caseVid = $('#caseVideo');
  const fillCase = (i) => {
    const p = projects[i];
    $('#caseImg').src = `media/${p.v}.jpg`; caseVid.src = `media/${p.v}.mp4`;
    $('#caseTitle').textContent = p.c; $('#caseSector').textContent = p.s; $('#caseText').textContent = p.t;
    $('#caseClient').textContent = p.c; $('#caseSec').textContent = p.s; $('#caseScope').textContent = p.scope;
  };
  let openCase = (i) => { fillCase(i); caseEl.style.visibility = 'visible'; caseVid.play().catch(() => {}); $('#caseClose').focus(); };
  let closeCase = () => { caseEl.style.visibility = 'hidden'; caseVid.pause(); };
  $('#caseClose').addEventListener('click', () => closeCase());

  if (!hasGsap) {
    $('#loader').remove(); document.body.classList.remove('is-loading', 't-dark'); window.__bomReady = true;
    $('#gallery').classList.add('is-native');
    $$('[data-open]').forEach((b) => b.addEventListener('click', () => openCase(+b.dataset.open)));
    $$('[data-scroll]').forEach((a) => a.addEventListener('click', (e) => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); } }));
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  /* ================= Lenis ================= */
  if (!reduce && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.2, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }
  const vel = () => (lenis ? lenis.velocity : 0);
  const scrollTo = (target) => { if (lenis) lenis.scrollTo(target, { duration: 1.6 }); else (typeof target === 'number' ? scrollTo_(target) : $(target)?.scrollIntoView({ behavior: 'smooth' })); };
  const scrollTo_ = (y) => window.scrollTo({ top: y, behavior: 'smooth' });

  /* ================= Text helpers ================= */
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=<>/0123456789';
  const scrambleNode = (node, dur = .9) => {
    const final = node.__final ?? (node.__final = node.textContent);
    const o = { p: 0 };
    return gsap.to(o, { p: 1, duration: dur, ease: 'none', onUpdate: () => {
      let s = '';
      for (let i = 0; i < final.length; i++) {
        const c = final[i];
        s += (c === ' ' || i / final.length < o.p) ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      node.textContent = s;
    }, onComplete: () => { node.textContent = final; } });
  };
  const textNodes = (el) => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const out = []; let n; while ((n = w.nextNode())) if (n.textContent.trim() && !n.parentElement.closest('.it')) out.push(n); return out; };
  const scramble = (el, dur) => textNodes(el).forEach((n) => scrambleNode(n, dur));
  const splitChars = (el) => {
    const t = el.textContent; el.textContent = '';
    return t.split('').map((ch) => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = ch === ' ' ? ' ' : ch; el.appendChild(s); return s; });
  };

  /* ================= Cursor: stretchy blob ================= */
  if (fine && !reduce) {
    document.body.classList.add('has-cursor');
    const b = $('.blob'), lab = $('span', b);
    const pos = { x: innerWidth / 2, y: innerHeight / 2 }, cur = { x: pos.x, y: pos.y };
    addEventListener('pointermove', (e) => { pos.x = e.clientX; pos.y = e.clientY; });
    gsap.ticker.add(() => {
      const dx = pos.x - cur.x, dy = pos.y - cur.y;
      cur.x += dx * .22; cur.y += dy * .22;
      const sp = Math.min(Math.hypot(dx, dy) / 60, .7);
      const lbl = b.classList.contains('is-label');
      gsap.set(b, { x: cur.x, y: cur.y, rotate: lbl ? 0 : Math.atan2(dy, dx) * 57.3, scaleX: lbl ? 1 : 1 + sp, scaleY: lbl ? 1 : 1 - sp * .45 });
    });
    document.addEventListener('pointerover', (e) => {
      const l = e.target.closest('[data-cursor]'), a = e.target.closest('a, button, input, textarea');
      const lt = a && l && a !== l && l.contains(a) ? null : l;
      b.classList.toggle('is-label', !!lt); b.classList.toggle('is-link', !lt && !!a); lab.textContent = lt ? lt.dataset.cursor : '';
    });
  }

  /* ================= Magnetic + scramble hovers ================= */
  if (fine && !reduce) {
    $$('[data-magnetic]').forEach((el) => {
      const xT = gsap.quickTo(el, 'x', { duration: .8, ease: 'elastic.out(1, .3)' }), yT = gsap.quickTo(el, 'y', { duration: .8, ease: 'elastic.out(1, .3)' });
      el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); xT((e.clientX - r.left - r.width / 2) * .4); yT((e.clientY - r.top - r.height / 2) * .4); });
      el.addEventListener('pointerleave', () => { xT(0); yT(0); });
    });
    $$('[data-scramble]').forEach((el) => el.addEventListener('pointerenter', () => scramble(el, .5)));
  }

  /* ================= Menu: SVG curtain morph ================= */
  const menu = $('#menu'), menuBtn = $('#menuBtn'), mp = $('#menuPath');
  const P = { closed: 'M0 0 H100 V0 Q50 0 0 0 Z', mid: 'M0 0 H100 V55 Q50 100 0 55 Z', full: 'M0 0 H100 V100 Q50 100 0 100 Z', up: 'M0 0 H100 V45 Q50 0 0 45 Z' };
  let menuOpen = false;
  const menuItems = $$('.menu__list a');
  const toggleMenu = (o) => {
    menuOpen = o; menuBtn.setAttribute('aria-expanded', o); menu.setAttribute('aria-hidden', !o);
    document.body.classList.toggle('menu-open', o); $('#menuLbl').textContent = o ? 'Close' : 'Menu';
    gsap.killTweensOf([mp, menuItems, '.menu__visual', '.menu__foot']);
    if (o) {
      lenis && lenis.stop(); gsap.set(menu, { visibility: 'visible' });
      gsap.timeline()
        .fromTo(mp, { attr: { d: P.closed } }, { attr: { d: P.mid }, duration: .45, ease: 'power2.in' })
        .to(mp, { attr: { d: P.full }, duration: .45, ease: 'power3.out' })
        .fromTo(menuItems, { yPercent: 110 }, { yPercent: 0, stagger: .05, duration: .9, ease: 'expo.out' }, '-=.35')
        .fromTo('.menu__visual', { clipPath: 'inset(100% 0 0 0 round 28px)' }, { clipPath: 'inset(0% 0 0 0 round 28px)', duration: 1, ease: 'expo.out' }, '<')
        .to('.menu__foot', { opacity: 1, duration: .5 }, '<.3');
    } else {
      lenis && lenis.start();
      gsap.timeline({ onComplete: () => gsap.set(menu, { visibility: 'hidden' }) })
        .to([menuItems, '.menu__foot', '.menu__visual'], { opacity: 0, duration: .25 })
        .to(mp, { attr: { d: P.up }, duration: .4, ease: 'power2.in' })
        .to(mp, { attr: { d: P.closed }, duration: .35, ease: 'power3.out' })
        .set([menuItems, '.menu__visual'], { opacity: 1 })
        .set('.menu__foot', { opacity: 0 });
    }
  };
  menuBtn.addEventListener('click', () => toggleMenu(!menuOpen));
  menuItems.forEach((a) => a.addEventListener('pointerenter', () => {
    const img = $('#menuImg'); if (img.getAttribute('src') === a.dataset.img) return;
    img.src = a.dataset.img; gsap.fromTo(img, { clipPath: 'inset(0 0 100% 0)', scale: 1.2 }, { clipPath: 'inset(0 0 0% 0)', scale: 1, duration: .9, ease: 'expo.out' });
  }));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (menuOpen) toggleMenu(false); if (caseEl.style.visibility === 'visible') closeCase(); } });
  $$('[data-scroll]').forEach((a) => a.addEventListener('click', (e) => {
    const h = a.getAttribute('href'); if (!h || h[0] !== '#') return; e.preventDefault();
    if (menuOpen) { toggleMenu(false); setTimeout(() => scrollTo(h), 650); } else scrollTo(h);
  }));
  const nav = $('#nav');
  if (lenis) lenis.on('scroll', ({ scroll, direction }) => nav.classList.toggle('is-hidden', direction === 1 && scroll > innerHeight && !menuOpen));

  /* ================= Section themes ================= */
  $$('[data-t]').forEach((sec) => ScrollTrigger.create({ trigger: sec, start: 'top 50%', end: 'bottom 50%',
    onToggle: (s) => { if (!s.isActive) return; const c = document.body.classList; c.remove('t-dark', 't-blue'); if (sec.dataset.t !== 'light') c.add('t-' + sec.dataset.t); } }));

  /* ================= Variable-weight letters that react to the cursor ================= */
  const weightGroups = $$('[data-weight]').map((el) => ({ el, chars: splitChars(el) }));
  if (fine && !reduce) {
    let mx = -9999, my = -9999;
    addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; });
    gsap.ticker.add(() => {
      weightGroups.forEach((g) => {
        const r = g.el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        g.chars.forEach((c) => {
          const cr = c.getBoundingClientRect(), d = Math.hypot(mx - (cr.left + cr.width / 2), my - (cr.top + cr.height / 2));
          const target = 900 - 780 * Math.exp(-(d * d) / (2 * 160 * 160));
          c.__w = (c.__w ?? 900) + (target - (c.__w ?? 900)) * .18;
          c.style.fontWeight = Math.round(c.__w);
        });
      });
    });
  }

  /* ================= Loader → hero ================= */
  const arc = $('#ldArc'), len = arc.getTotalLength();
  gsap.set(arc, { strokeDasharray: len, strokeDashoffset: len });
  const heroChars = weightGroups.filter((g) => g.el.closest('.hero')).flatMap((g) => g.chars);
  gsap.set(heroChars, { yPercent: 100, opacity: 0 });
  gsap.set(['#heroOf', '#heroBar', nav], { opacity: 0 });
  const heroVideo = $('#heroVideo'); heroVideo.play().catch(() => {});
  const start = () => {
    window.__bomReady = true;
    gsap.timeline()
      .to(arc, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' })
      .add(() => scramble($('#ldName'), 1.1), 0)
      .fromTo('.loader circle', { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: .6, stagger: .9, ease: 'back.out(3)' }, 0)
      .to('#loader', { clipPath: 'circle(0% at 50% 50%)', duration: 1.1, ease: 'expo.inOut' }, '+=.35')
      .add(() => { $('#loader').remove(); document.body.classList.remove('is-loading'); lenis && lenis.start(); ScrollTrigger.refresh(); }, '-=.3')
      .to(heroChars, { yPercent: 0, opacity: 1, stagger: .04, duration: 1.2, ease: 'expo.out' }, '-=.6')
      .fromTo(heroChars, { fontWeight: 100 }, { fontWeight: 900, stagger: .04, duration: 1.4, ease: 'power2.out' }, '<')
      .to('#heroOf', { opacity: 1, duration: .8 }, '<.4')
      .to(['#heroBar', nav], { opacity: 1, duration: .8 }, '<.3');
  };
  gsap.set('#loader', { clipPath: 'circle(150% at 50% 50%)' });
  if (reduce) { $('#loader').remove(); document.body.classList.remove('is-loading'); gsap.set([heroChars, '#heroOf', '#heroBar', nav], { clearProps: 'all' }); window.__bomReady = true; lenis && lenis.start(); }
  else start();

  /* ================= Hero WebGL: liquid video ================= */
  let heroVisible = true;
  const glHost = $('#heroGl');
  const T = window.THREE;
  if (T && !reduce) {
    let r = null;
    try { r = new T.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' }); } catch (e) { r = null; }
    if (r) {
      r.setPixelRatio(Math.min(devicePixelRatio, 1.5)); glHost.appendChild(r.domElement);
      const scene = new T.Scene(), cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const tex = new T.VideoTexture(heroVideo); tex.minFilter = T.LinearFilter; tex.magFilter = T.LinearFilter;
      const uni = { uTex: { value: tex }, uT: { value: 0 }, uMouse: { value: new T.Vector2(.5, .5) }, uHover: { value: 0 }, uVel: { value: 0 }, uRes: { value: new T.Vector2(1, 1) }, uZoom: { value: 0 } };
      const mat = new T.ShaderMaterial({ uniforms: uni,
        vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position, 1.); }',
        fragmentShader: `
          precision highp float; varying vec2 vUv;
          uniform sampler2D uTex; uniform float uT, uHover, uVel, uZoom; uniform vec2 uMouse, uRes;
          void main(){
            float va = 16./9., sa = uRes.x / uRes.y;
            vec2 uv = vUv - .5;
            if (sa > va) uv.y *= va / sa; else uv.x *= sa / va;
            uv *= 1. - uZoom * .35;
            uv += .5;
            vec2 m = uMouse; vec2 d = vUv - m; d.x *= sa;
            float dist = length(d);
            float ripple = sin(dist * 34. - uT * 5.) * exp(-dist * 5.) * .022 * uHover;
            uv += normalize(d + 1e-5) * ripple;
            uv.x += sin(vUv.y * 9. + uT * 2.) * .012 * uVel;
            float split = .004 + abs(uVel) * .02 + uHover * .004 * exp(-dist * 6.);
            vec3 col;
            col.r = texture2D(uTex, uv + vec2(split, 0.)).r;
            col.g = texture2D(uTex, uv).g;
            col.b = texture2D(uTex, uv - vec2(split, 0.)).b;
            col *= 1. - smoothstep(.45, 1.1, length(vUv - .5)) * .55;
            gl_FragColor = vec4(col, 1.);
          }` });
      scene.add(new T.Mesh(new T.PlaneGeometry(2, 2), mat));
      const size = () => { const w = glHost.clientWidth, h = glHost.clientHeight; r.setSize(w, h, false); uni.uRes.value.set(w, h); };
      const heroRO = new ResizeObserver(size); heroRO.observe(glHost); size();
      const target = new T.Vector2(.5, .5); let hov = 0;
      $('.hero').addEventListener('pointermove', (e) => { const b = glHost.getBoundingClientRect(); target.set((e.clientX - b.left) / b.width, 1 - (e.clientY - b.top) / b.height); hov = 1; });
      $('.hero').addEventListener('pointerleave', () => { hov = 0; });
      gsap.ticker.add((time) => {
        if (!heroVisible) return;
        uni.uT.value = time; uni.uMouse.value.lerp(target, .08);
        uni.uHover.value += (hov - uni.uHover.value) * .05;
        uni.uVel.value += (clamp(vel() / 40, -1, 1) - uni.uVel.value) * .1;
        r.render(scene, cam);
      });
      heroVideo.style.visibility = 'hidden';
      window.__heroUni = uni;
    }
  }

  if (reduce) return;

  /* ================= Hero zoom-through the "o" ================= */
  const h1 = $('#heroTitle');
  const setOrigin = () => {
    const ofEl = $('#heroOf'), range = document.createRange(), tn = ofEl.firstChild;
    range.setStart(tn, 0); range.setEnd(tn, 1);
    const o = range.getBoundingClientRect(), hr = h1.getBoundingClientRect();
    const sx = gsap.getProperty(h1, 'scale') || 1;
    gsap.set(h1, { transformOrigin: `${(o.left + o.width * .52 - hr.left) / sx}px ${(o.top + o.height * .58 - hr.top) / sx}px` });
  };
  document.fonts && document.fonts.ready.then(setOrigin); setOrigin();
  const zoom = gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=120%', pin: true, scrub: true, onRefresh: setOrigin,
    onToggle: (s) => { heroVisible = s.isActive || s.progress < 1; } } });
  zoom.to(h1, { scale: 42, ease: 'power2.in', duration: 1 }, 0)
    .to('#heroBar', { opacity: 0, y: 30, duration: .25 }, 0)
    .to(window.__heroUni ? window.__heroUni.uZoom : {}, { value: 1, duration: 1, ease: 'none' }, 0)
    .to('#heroFlash', { opacity: 1, duration: .25, ease: 'none' }, .75);
  ScrollTrigger.create({ trigger: '.wave', start: 'top bottom', end: 'bottom top', onEnter: () => { heroVisible = false; heroVideo.pause(); }, onLeaveBack: () => { heroVisible = true; heroVideo.play().catch(() => {}); } });

  /* ================= Wave text: slides along a path that bends with velocity ================= */
  const wavePath = $('#wavePath'), waveText = $('#waveText');
  let amp = 100;
  ScrollTrigger.create({ trigger: '.wave', start: 'top bottom', end: 'bottom top', onUpdate: (s) => waveText.setAttribute('startOffset', (-s.progress * 1500).toFixed(1)) });
  gsap.ticker.add(() => {
    amp += ((100 + clamp(vel() * 5, -95, 95)) - amp) * .08;
    const a = (160 - amp).toFixed(1), b = (160 + amp).toFixed(1);
    wavePath.setAttribute('d', `M -200 160 C 100 ${a}, 300 ${a}, 600 160 S 1100 ${b}, 1400 160 S 1900 ${a}, 2200 160`);
  });

  /* ================= Decode headings ================= */
  $$('[data-decode]').forEach((el) => ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => scramble(el, 1.2) }));

  /* ================= About: ink-fill text, orb, odometer ================= */
  const fill = $('#fill');
  Array.from(fill.childNodes).forEach((n) => {
    if (n.nodeType !== 3) return;
    const frag = document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach((p) => { if (!p) return; if (/^\s+$/.test(p)) frag.appendChild(document.createTextNode(' ')); else { const s = document.createElement('span'); s.className = 'w'; s.textContent = p; frag.appendChild(s); } });
    fill.replaceChild(frag, n);
  });
  gsap.to($$('.w', fill), { backgroundPosition: '0% 0', stagger: .2, ease: 'none', scrollTrigger: { trigger: fill, start: 'top 80%', end: 'bottom 35%', scrub: true } });
  gsap.fromTo('#orb', { clipPath: 'circle(18% at 50% 50%)', rotate: -25 }, { clipPath: 'circle(50% at 50% 50%)', rotate: 0, ease: 'none', scrollTrigger: { trigger: '#orb', start: 'top 95%', end: 'center 45%', scrub: true } });
  gsap.to('#orb img', { scale: 1.25, rotate: 30, ease: 'none', scrollTrigger: { trigger: '#orb', start: 'top bottom', end: 'bottom top', scrub: true } });
  $$('[data-odo]').forEach((el) => {
    const str = el.dataset.odo + (el.dataset.suffix || ''); el.textContent = '';
    const cols = [];
    str.split('').forEach((ch, i) => {
      if (/\d/.test(ch)) {
        const col = document.createElement('span'); col.className = 'odo__col';
        col.innerHTML = Array.from({ length: 20 }, (_, k) => `<span>${k % 10}</span>`).join('') + `<span>${ch}</span>`;
        el.appendChild(col); cols.push({ col, i });
      } else { const s = document.createElement('span'); s.textContent = ch; el.appendChild(s); }
    });
    gsap.set(cols.map((c) => c.col), { yPercent: 0 });
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => cols.forEach(({ col, i }) => gsap.to(col, { yPercent: -(20 / 21) * 100, duration: 1.6 + i * .25, ease: 'expo.out' })) });
  });

  /* ================= Services: scroll-driven 3D carousel ================= */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 861px)', () => {
    const ring = $('#ring'), cards = $$('.svc__card', ring), dots = $$('#svcDots button'), N = cards.length, step = 360 / N;
    let R = 0;
    // each card: rotate around the ring centre, then push out to the radius
    const place = () => { const w = ring.offsetWidth; R = (w / 2) / Math.tan(Math.PI / N) * 1.18; cards.forEach((c, i) => { c.style.transform = `rotateY(${i * step}deg) translateZ(${R}px)`; }); };
    place();
    const state = { rot: 0 };
    const render = () => {
      ring.style.transform = `translateZ(${-R}px) rotateY(${state.rot}deg)`;
      const front = ((Math.round(-state.rot / step) % N) + N) % N;
      cards.forEach((c, i) => c.classList.toggle('is-front', i === front));
      dots.forEach((d, i) => d.classList.toggle('is-on', i === front));
    };
    const st = ScrollTrigger.create({ trigger: '#svcStage', start: 'top top', end: '+=' + (N - 1) * 70 + '%', pin: true, scrub: 1,
      snap: { snapTo: 1 / (N - 1), duration: .5, ease: 'power2.inOut' },
      onUpdate: (s) => { state.rot = -s.progress * step * (N - 1); render(); },
      onRefresh: () => { place(); render(); } });
    render();
    const onDot = (e) => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; scrollTo(st.start + (st.end - st.start) * (i / (N - 1))); };
    $('#svcDots').addEventListener('click', onDot);
    addEventListener('resize', place);
    return () => { $('#svcDots').removeEventListener('click', onDot); removeEventListener('resize', place); ring.style.transform = ''; };
  });
  mm.add('(max-width: 860px)', () => { gsap.from('#svcList .svc__card', { y: 60, opacity: 0, stagger: .1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '#svcList', start: 'top 85%' } }); });

  /* ================= Work: drag gallery with bend + skew ================= */
  const gal = $('#gallery'), track = $('#gTrack'), items = $$('.proj', track);
  const g = { x: 0, target: 0, drag: false, sx: 0, st: 0, moved: 0, last: 0, v: 0, scrollOff: 0 };
  const maxX = () => Math.max(0, track.scrollWidth - gal.clientWidth);
  gal.addEventListener('pointerdown', (e) => { if (e.button !== 0) return; g.drag = true; g.sx = e.clientX; g.st = g.target; g.moved = 0; });
  addEventListener('pointermove', (e) => { if (!g.drag) return; const dx = e.clientX - g.sx; g.moved = Math.max(g.moved, Math.abs(dx)); g.target = g.st - dx * 1.4; });
  const endDrag = () => { g.drag = false; };
  addEventListener('pointerup', endDrag); addEventListener('pointercancel', endDrag);
  gal.addEventListener('dragstart', (e) => e.preventDefault());
  gal.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { g.target += e.deltaX; e.preventDefault(); } }, { passive: false });
  ScrollTrigger.create({ trigger: '#work', start: 'top bottom', end: 'bottom top', onUpdate: (s) => { g.scrollOff = s.progress * maxX() * .45; } });
  const stepG = (d) => { g.target += d * (items[0].offsetWidth + 24); };
  $('#gPrev').addEventListener('click', () => stepG(-1)); $('#gNext').addEventListener('click', () => stepG(1));
  gal.tabIndex = 0; gal.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') stepG(1); if (e.key === 'ArrowLeft') stepG(-1); });
  const gBar = $('#gBar');
  gsap.ticker.add(() => {
    const m = maxX();
    g.target = clamp(g.target, -g.scrollOff, m - g.scrollOff);
    const prev = g.x; g.x += (g.target - g.x) * .09;
    const x = clamp(g.x + g.scrollOff, 0, m);
    g.v += ((g.x - prev) - g.v) * .2;
    track.style.transform = `translate3d(${-x}px,0,0)`;
    const cx = gal.clientWidth / 2, skew = clamp(g.v * .35, -10, 10);
    items.forEach((it) => {
      const r = it.getBoundingClientRect(), off = ((r.left + r.width / 2) - cx) / gal.clientWidth;
      it.style.transform = `rotateY(${(-off * 22).toFixed(2)}deg) translateZ(${(-Math.abs(off) * 140).toFixed(1)}px) skewX(${(-skew).toFixed(2)}deg)`;
    });
    gBar.style.transform = `scaleX(${m ? .15 + .85 * x / m : 1})`;
  });
  items.forEach((it) => {
    const v = $('video', it);
    if (fine) {
      it.addEventListener('pointerenter', () => { if (!v.src) v.src = v.dataset.src; v.play().then(() => it.classList.add('is-playing')).catch(() => {}); });
      it.addEventListener('pointerleave', () => { it.classList.remove('is-playing'); v.pause(); });
    }
    it.addEventListener('click', (e) => { if (g.moved > 8) { e.preventDefault(); return; } openCase(+it.dataset.i, it); });
  });

  /* FLIP-style open: the card image grows into the case view */
  openCase = (i, from) => {
    fillCase(i); lenis && lenis.stop();
    const src = from ? $('.proj__media', from) : null;
    gsap.set(caseEl, { visibility: 'visible', opacity: 0 });
    const tgt = $('#caseMedia').getBoundingClientRect();
    if (src) {
      const r = src.getBoundingClientRect(), ghost = document.createElement('div');
      ghost.className = 'flip-ghost'; ghost.innerHTML = `<img src="${esc($('img', src).getAttribute('src'))}" alt="">`;
      Object.assign(ghost.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
      document.body.appendChild(ghost);
      gsap.timeline()
        .to(ghost, { left: tgt.left, top: tgt.top, width: tgt.width, height: tgt.height, borderRadius: 0, duration: 1, ease: 'expo.inOut' })
        .to(caseEl, { opacity: 1, duration: .35 }, '-=.15')
        .add(() => { ghost.remove(); caseVid.play().catch(() => {}); })
        .from('.case__body > *', { y: 40, opacity: 0, stagger: .06, duration: .8, ease: 'expo.out' }, '-=.1');
    } else { gsap.to(caseEl, { opacity: 1, duration: .4 }); caseVid.play().catch(() => {}); }
    $('#caseClose').focus();
  };
  closeCase = () => { caseVid.pause(); gsap.to(caseEl, { opacity: 0, duration: .45, onComplete: () => { gsap.set(caseEl, { visibility: 'hidden' }); caseEl.scrollTop = 0; } }); lenis && lenis.start(); };

  /* ================= Philosophy: pinned 3D word flips + WebGL blob ================= */
  const words = $$('.philo__word'), steps = $$('#philoSteps span');
  gsap.set(words.slice(1), { rotateX: -90, opacity: 0 });
  const blobState = { amp: .25, hue: 0 };
  const ptl = gsap.timeline({ scrollTrigger: { trigger: '.philo', start: 'top top', end: '+=220%', pin: true, scrub: 1,
    onUpdate: (s) => { const i = Math.min(2, Math.floor(s.progress * 3)); steps.forEach((el, k) => el.classList.toggle('is-on', k === i)); } } });
  ptl.to(words[0], { rotateX: 90, opacity: 0, duration: 1, ease: 'power2.inOut' }, .6)
    .to(words[1], { rotateX: 0, opacity: 1, duration: 1, ease: 'power2.inOut' }, .6)
    .to(blobState, { amp: .45, duration: 1 }, .6)
    .to(words[1], { rotateX: 90, opacity: 0, duration: 1, ease: 'power2.inOut' }, 2.2)
    .to(words[2], { rotateX: 0, opacity: 1, duration: 1, ease: 'power2.inOut' }, 2.2)
    .to(blobState, { amp: .7, hue: 1, duration: 1 }, 2.2)
    .to({}, { duration: .6 });
  const pHost = $('#philoGl');
  if (T) {
    let r = null; try { r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); } catch (e) { r = null; }
    if (r) {
      r.setPixelRatio(Math.min(devicePixelRatio, 1.5)); pHost.appendChild(r.domElement);
      const scene = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, .1, 100); cam.position.z = 6;
      const uni = { uT: { value: 0 }, uAmp: { value: .25 }, uHue: { value: 0 } };
      const noise = `
        vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;} vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
        vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);} vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
        float snoise(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
          vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
          vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
          vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
          float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
          vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
          vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
          vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
          vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
          vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
          return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}`;
      const mat = new T.ShaderMaterial({ uniforms: uni, transparent: true,
        vertexShader: noise + `
          uniform float uT, uAmp; varying vec3 vN; varying vec3 vV; varying float vD;
          void main(){
            float d = snoise(normal * 1.3 + uT * .35) * uAmp;
            vec3 p = position + normal * d; vD = d;
            vec4 mv = modelViewMatrix * vec4(p, 1.);
            vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `
          uniform float uHue; varying vec3 vN; varying vec3 vV; varying float vD;
          void main(){
            float fr = pow(1. - max(dot(vN, vV), 0.), 2.2);
            vec3 blue = vec3(.118, .247, .882), deep = vec3(.02, .05, .25), light = vec3(.56, .63, 1.);
            vec3 c = mix(deep, blue, .5 + vD * 1.2);
            c = mix(c, light, fr * (.7 + uHue * .3));
            float spec = pow(max(dot(reflect(-normalize(vec3(-.5, .6, .8)), vN), vV), 0.), 30.);
            gl_FragColor = vec4(c + spec * .6, 1.);
          }` });
      const mesh = new T.Mesh(new T.IcosahedronGeometry(1.5, 48), mat); scene.add(mesh);
      const size = () => { const w = pHost.clientWidth, h = pHost.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.position.z = w < 700 ? 8.5 : 6; cam.updateProjectionMatrix(); };
      const pRO = new ResizeObserver(size); pRO.observe(pHost); size();
      let vis = false, mx = 0, my = 0;
      addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
      ScrollTrigger.create({ trigger: '.philo', start: 'top bottom', end: 'bottom top', onToggle: (s) => { vis = s.isActive; } });
      gsap.ticker.add((time) => {
        if (!vis) return;
        uni.uT.value = time; uni.uAmp.value += (blobState.amp - uni.uAmp.value) * .05; uni.uHue.value = blobState.hue;
        mesh.rotation.y += .003 + (mx * .6 - mesh.rotation.y) * .02; mesh.rotation.x += (my * .4 - mesh.rotation.x) * .03;
        r.render(scene, cam);
      });
    }
  }

  /* ================= Clients: spotlight wall ================= */
  const spot = $('#spot');
  gsap.set(spot, { '--x': '50%', '--y': '50%', '--r': '0px' });
  if (fine) {
    spot.addEventListener('pointerenter', () => gsap.to(spot, { '--r': '150px', duration: .6, ease: 'expo.out' }));
    spot.addEventListener('pointerleave', () => gsap.to(spot, { '--r': '0px', duration: .5 }));
    spot.addEventListener('pointermove', (e) => { const r = spot.getBoundingClientRect(); gsap.to(spot, { '--x': `${e.clientX - r.left}px`, '--y': `${e.clientY - r.top}px`, duration: .45, ease: 'power3', overwrite: 'auto' }); });
  } else {
    gsap.set(spot, { '--r': '110px' });
    const p = { t: 0 };
    gsap.to(p, { t: Math.PI * 2, duration: 9, repeat: -1, ease: 'none', onUpdate: () => { const r = spot.getBoundingClientRect(); gsap.set(spot, { '--x': `${r.width * (.5 + .38 * Math.sin(p.t))}px`, '--y': `${r.height * (.5 + .32 * Math.sin(p.t * 2))}px` }); } });
  }
  gsap.from('#spotBase > div', { opacity: 0, y: 20, stagger: { each: .03, from: 'random' }, duration: .8, scrollTrigger: { trigger: spot, start: 'top 85%' } });

  /* ================= Testimonial deck: drag to throw ================= */
  const deck = $('#deck');
  let order = $$('.deck__card', deck);
  const lay = (instant) => order.forEach((c, i) => gsap.to(c, { x: 0, y: i * 16, scale: 1 - i * .05, rotate: i === 0 ? 0 : (i % 2 ? -3 : 3), zIndex: order.length - i, opacity: i > 2 ? 0 : 1, duration: instant ? 0 : .7, ease: 'expo.out' }));
  lay(true);
  const throwTop = (dir = 1) => {
    const top = order[0];
    gsap.to(top, { x: dir * 600, rotate: dir * 25, opacity: 0, duration: .5, ease: 'power2.in', onComplete: () => { order = order.slice(1).concat(top); gsap.set(top, { x: 0, opacity: 1 }); lay(); } });
  };
  $('#deckNext').addEventListener('click', () => throwTop(1));
  let dd = null;
  deck.addEventListener('pointerdown', (e) => { const c = e.target.closest('.deck__card'); if (c !== order[0]) return; dd = { x: e.clientX, c }; deck.setPointerCapture(e.pointerId); });
  deck.addEventListener('pointermove', (e) => { if (!dd) return; const dx = e.clientX - dd.x; gsap.set(dd.c, { x: dx, rotate: dx / 18 }); });
  const drop = (e) => { if (!dd) return; const dx = e.clientX - dd.x; if (Math.abs(dx) > 110) throwTop(Math.sign(dx)); else lay(); dd = null; };
  deck.addEventListener('pointerup', drop); deck.addEventListener('pointercancel', drop);

  /* ================= Contact: letters push away from the cursor ================= */
  const rep = $('#repel'), repChars = splitChars(rep);
  if (fine) {
    const qs = repChars.map((c) => ({ c, x: gsap.quickTo(c, 'x', { duration: .6, ease: 'power3' }), y: gsap.quickTo(c, 'y', { duration: .6, ease: 'power3' }) }));
    $('#contact').addEventListener('pointermove', (e) => {
      qs.forEach(({ c, x, y }) => {
        const r = c.getBoundingClientRect(), cx = r.left + r.width / 2 - (gsap.getProperty(c, 'x') || 0), cy = r.top + r.height / 2 - (gsap.getProperty(c, 'y') || 0);
        const dx = cx - e.clientX, dy = cy - e.clientY, d = Math.hypot(dx, dy) || 1, f = Math.max(0, 1 - d / 260);
        x(dx / d * f * 90); y(dy / d * f * 90); c.style.color = f > .25 ? '#8ea1ff' : '';
      });
    });
    $('#contact').addEventListener('pointerleave', () => qs.forEach(({ c, x, y }) => { x(0); y(0); c.style.color = ''; }));
  }
  gsap.from(repChars, { yPercent: 100, opacity: 0, stagger: .04, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: rep, start: 'top 85%' } });

  /* ================= Footer: elastic curve + fitted wordmark ================= */
  const curve = $('#footCurve'); const cs = { y: 0 };
  ScrollTrigger.create({ trigger: '#footer', start: 'top bottom', end: 'top 40%', scrub: true, onUpdate: (s) => { cs.base = s.progress * 120; } });
  cs.base = 0;
  gsap.ticker.add(() => {
    const target = cs.base + clamp(vel() * 2, -60, 40);
    cs.y += (target - cs.y) * .12;
    curve.setAttribute('d', `M0 120 Q500 ${(cs.y).toFixed(1)} 1000 120 V120 H0 Z`);
  });
  const fw = $('#footWord');
  const fit = () => {
    fw.style.fontSize = '100px';
    const w = $$('.ch', fw).reduce((a, c) => a + c.getBoundingClientRect().width, 0) || 1;
    fw.style.fontSize = (100 * fw.clientWidth / w * .985).toFixed(2) + 'px';
  };
  fit(); document.fonts && document.fonts.ready.then(() => { fit(); setOrigin(); ScrollTrigger.refresh(); });
  addEventListener('resize', fit);

  addEventListener('load', () => ScrollTrigger.refresh());
})();
