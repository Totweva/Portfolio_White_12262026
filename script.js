/* ============================================================
   KENNETH OJIMBA — Daylight Dream
   Complete portfolio: atmosphere, works, lab, showreel, contact
   ============================================================ */
(() => {
  'use strict';

  /* ═══════════════════════════════════════════════════════════
     CONFIG — edit this block to personalise the site
     ═══════════════════════════════════════════════════════════ */
  const CONFIG = {
    email: 'Totweva@gmail.com',
    socials: { behance: 'https://www.behance.net/thethoughtweaver', instagram: 'https://www.instagram.com/kenny_thethoughtweaver', linkedin: 'https://www.linkedin.com/in/kenny-ojimba', dribbble: 'https://dribbble.com/thoughtweaver' },

    showreel: {
      videoUrl: 'https://drive.google.com/file/d/11Cfn4_osp2TS2_AgLtG_rcHqbOEfV_3D/view?usp=sharing',                 // e.g. 'assets/videos/showreel.mp4'
      poster: '',                   // optional
    },

    projects: [
      {
        id: 'echoes', title: 'Echoes of Motion', category: 'animation', catLabel: 'Animation',
        desc: 'A short motion study exploring rhythm through repeating abstract forms.',
        thumbnail: '', videoUrl: '', externalUrl: '', externalLabel: 'Watch Full Project',
        hueA: '#b8d0dd', hueB: '#d8cce8',
        overview: 'An original motion study created as a demonstration of rhythm, timing and parallax.',
        objective: 'Explore how simple geometric repetition can feel expressive and alive.',
        challenge: 'Maintaining visual interest without narration or character.',
        process: 'Sketched motion boards, tested easing curves, layered parallax shapes.',
        outcome: 'A looping sequence that communicates mood purely through movement.'
      },
      {
        id: 'bloom', title: 'The Bloom Series', category: 'illustration', catLabel: 'Illustration',
        desc: 'A procedural illustration series exploring organic growth and colour.',
        thumbnail: '', videoUrl: '', externalUrl: '', externalLabel: 'View Illustrations',
        hueA: '#e8c4b4', hueB: '#f8d8dc',
        overview: 'A generative illustration series made with layered gradients and SVG forms.',
        objective: 'Use procedural tools to create intimate, organic-feeling artwork.',
        challenge: 'Balancing randomness with compositional intention.',
        process: 'Wrote small scripts to vary composition, then curated the strongest results.',
        outcome: 'A modular body of work that can be recombined endlessly.'
      },
      {
        id: 'form', title: 'Form & Function', category: 'design', catLabel: 'Visual Design',
        desc: 'A visual identity study built around geometric reduction.',
        thumbnail: '', videoUrl: '', externalUrl: '', externalLabel: 'View Project',
        hueA: '#1f2329', hueB: '#4a5059',
        overview: 'An exploration of identity systems reduced to essential geometric forms.',
        objective: 'Design a modular mark that adapts to multiple contexts.',
        challenge: 'Maintaining recognisability at small and large scales.',
        process: 'Iterated on proportion grids, tested monochrome and full-colour variants.',
        outcome: 'A flexible identity toolkit ready for real-world application.'
      },
      {
        id: 'ripple', title: 'Ripple', category: 'storytelling', catLabel: 'Storytelling',
        desc: 'A visual narrative about small actions with far-reaching consequences.',
        thumbnail: '', videoUrl: '', externalUrl: '', externalLabel: 'Watch Story',
        hueA: '#d8cce8', hueB: '#f8d8dc',
        overview: 'A wordless visual story told through expanding circular ripples.',
        objective: 'Communicate narrative through rhythm alone, with no text.',
        challenge: 'Creating emotional arc without characters.',
        process: 'Storyboarded timing, tested pacing against a score.',
        outcome: 'A short poetic sequence that lingers after watching.'
      },
      {
        id: 'drift', title: 'Drift', category: 'interactive', catLabel: 'Interactive',
        desc: 'A responsive particle field that breathes with the viewer.',
        thumbnail: '', videoUrl: '', externalUrl: '', externalLabel: 'Try Live Demo',
        hueA: '#b8d0dd', hueB: '#e8c4b4',
        overview: 'A live interactive experience where the viewer shapes the composition.',
        objective: 'Reward curiosity with responsive motion and light.',
        challenge: 'Keeping performance smooth at 60fps on mobile.',
        process: 'Built with Canvas, adaptive particle counts, throttled rendering.',
        outcome: 'A living artwork that feels personal to every viewer.'
      },
      {
        id: 'chroma', title: 'Chroma Lab', category: 'experiments', catLabel: 'Experiments',
        desc: 'A playful testbed for colour relationships and harmonies.',
        thumbnail: '', videoUrl: '', externalUrl: '', externalLabel: 'View Experiment',
        hueA: '#f06292', hueB: '#e8c4b4',
        overview: 'An exploratory tool for generating and testing colour palettes.',
        objective: 'Make colour exploration joyful and immediate.',
        challenge: 'Designing controls that don\'t distract from the colour itself.',
        process: 'Prototyped several interactions before settling on tap-to-copy.',
        outcome: 'A small but satisfying creative utility.'
      }
    ]
  };

  /* ═══════════════════════════════════════════════════════════
     UTILITIES
     ═══════════════════════════════════════════════════════════ */
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rand = (min, max) => Math.random() * (max - min) + min;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const isTouch = () => window.matchMedia('(hover: none)').matches;
  const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Global FX toggle state */
  let FX_ON = localStorage.getItem('ko-fx') !== 'off';
  if (!FX_ON) document.body.classList.add('fx-off');

  /* ═══════════════════════════════════════════════════════════
     1. PRELOADER
     ═══════════════════════════════════════════════════════════ */
  function initPreloader() {
    const pre = $('#preloader');
    const ring = $('#preRing');
    const bar = $('#preBar');
    if (!pre) return;
    let p = 0;
    const timer = setInterval(() => {
      p = Math.min(100, p + rand(6, 14));
      if (ring) ring.style.strokeDashoffset = String(326.7 - (p / 100) * 326.7);
      if (bar) bar.style.width = p + '%';
      if (p >= 100) {
        clearInterval(timer);
        setTimeout(() => pre.classList.add('done'), 350);
      }
    }, 90);
  }

  /* ═══════════════════════════════════════════════════════════
     2. NAV — mobile toggle, active link, FX toggle
     ═══════════════════════════════════════════════════════════ */
  function initNav() {
    const burger = $('#burger');
    const links = $('.nav-links');
    const navLinks = $$('.nav-link');
    const sections = ['home', 'about', 'works', 'lab', 'process', 'contact']
      .map(id => document.getElementById(id))
      .filter(Boolean);

    if (burger && links) {
      burger.addEventListener('click', () => {
        const open = links.classList.toggle('open');
        burger.classList.toggle('open', open);
        burger.setAttribute('aria-expanded', String(open));
      });
      navLinks.forEach(l => l.addEventListener('click', () => {
        links.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }));
    }

    if ('IntersectionObserver' in window && sections.length) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            const id = en.target.id;
            navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + id));
          }
        });
      }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
      sections.forEach(s => obs.observe(s));
    }

    const fxBtn = $('#fxToggle');
    if (fxBtn) {
      fxBtn.setAttribute('aria-pressed', String(FX_ON));
      fxBtn.addEventListener('click', () => {
        FX_ON = !FX_ON;
        fxBtn.setAttribute('aria-pressed', String(FX_ON));
        document.body.classList.toggle('fx-off', !FX_ON);
        localStorage.setItem('ko-fx', FX_ON ? 'on' : 'off');
        window.dispatchEvent(new Event('ko-fx-change'));
      });
    }
  }

  /* ═══════════════════════════════════════════════════════════
     3. SCROLL PROGRESS + REVEAL
     ═══════════════════════════════════════════════════════════ */
  function initScrollUI() {
    const bar = $('#scrollProgress');
    const reveals = $$('.reveal, .work-card, .lab-card');
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); obs.unobserve(en.target); } });
      }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
      reveals.forEach(el => obs.observe(el));
    } else {
      reveals.forEach(el => el.classList.add('in'));
    }
    if (bar) {
      let tick = false;
      window.addEventListener('scroll', () => {
        if (!tick) {
          requestAnimationFrame(() => {
            const h = document.documentElement.scrollHeight - window.innerHeight;
            bar.style.width = ((window.scrollY / (h || 1)) * 100) + '%';
            tick = false;
          });
          tick = true;
        }
      }, { passive: true });
    }
  }

  /* ═══════════════════════════════════════════════════════════
     4. ATMOSPHERIC ENGINE — one canvas, chapter-tinted
     ═══════════════════════════════════════════════════════════ */
  function initAtmosphere() {
    const canvas = $('#atmosphere-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = 1;
    let raf = null;
    let running = false;
    let t = 0;
    let cursor = { x: 0.5, y: 0.5 };
    let mouse = { x: 0.5, y: 0.5 };
    const mobile = () => window.innerWidth < 780;

    /* Chapter tint targets */
    const tints = {
      default: { r: 232, g: 220, b: 240, a: 0.14 },  // paper lavender
      2:       { r: 232, g: 196, b: 180, a: 0.16 },  // cream/salmon
      3:       { r: 216, g: 204, b: 232, a: 0.12 },  // lavender
      4:       { r: 240, g: 152, b: 190, a: 0.14 },  // pink
      5:       { r: 200, g: 220, b: 240, a: 0.12 },  // sky
      6:       { r: 232, g: 196, b: 180, a: 0.18 },  // golden
    };
    let currentTint = { ...tints.default };
    let targetTint = { ...tints.default };

    const blobs = [];
    const particles = [];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, mobile() ? 1.5 : 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }

    function build() {
      blobs.length = 0;
      const n = mobile() ? 3 : 6;
      for (let i = 0; i < n; i++) {
        blobs.push({
          x: Math.random() * w, y: Math.random() * h,
          r: 220 + Math.random() * 320,
          vx: (Math.random() - 0.5) * 0.15,
          vy: (Math.random() - 0.5) * 0.15,
          hue: 200 + Math.random() * 80,
          phase: Math.random() * Math.PI * 2
        });
      }
      particles.length = 0;
      const pn = mobile() ? 30 : 70;
      for (let i = 0; i < pn; i++) {
        particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          r: rand(0.6, 2),
          a: rand(0.15, 0.5)
        });
      }
    }

    function frame() {
      if (!running) return;
      t += 0.004;
      cursor.x = lerp(cursor.x, mouse.x, 0.04);
      cursor.y = lerp(cursor.y, mouse.y, 0.04);

      /* Ease tint */
      currentTint.r = lerp(currentTint.r, targetTint.r, 0.02);
      currentTint.g = lerp(currentTint.g, targetTint.g, 0.02);
      currentTint.b = lerp(currentTint.b, targetTint.b, 0.02);
      currentTint.a = lerp(currentTint.a, targetTint.a, 0.02);

      ctx.clearRect(0, 0, w, h);

      /* Ambient fog blobs */
      for (const b of blobs) {
        b.x += b.vx; b.y += b.vy;
        if (b.x < -b.r) b.x = w + b.r;
        if (b.x > w + b.r) b.x = -b.r;
        if (b.y < -b.r) b.y = h + b.r;
        if (b.y > h + b.r) b.y = -b.r;
        const pulse = 1 + Math.sin(t + b.phase) * 0.1;
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * pulse);
        g.addColorStop(0, `hsla(${b.hue}, 55%, 82%, 0.10)`);
        g.addColorStop(1, `hsla(${b.hue}, 40%, 65%, 0)`);
        ctx.fillStyle = g;
        ctx.fillRect(b.x - b.r * pulse, b.y - b.r * pulse, b.r * pulse * 2, b.r * pulse * 2);
      }

      /* Cursor light */
      const cx = cursor.x * w, cy = cursor.y * h;
      const lg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 600);
      lg.addColorStop(0, `rgba(240, 98, 146, 0.05)`);
      lg.addColorStop(1, 'rgba(240, 98, 146, 0)');
      ctx.fillStyle = lg;
      ctx.fillRect(0, 0, w, h);

      /* Chapter tint wash */
      ctx.fillStyle = `rgba(${currentTint.r|0},${currentTint.g|0},${currentTint.b|0},${currentTint.a})`;
      ctx.fillRect(0, 0, w, h);

      /* Particles */
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.fillStyle = `rgba(31,35,41,${p.a * 0.5})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(frame);
    }

    function start() { if (!running && FX_ON && !prefersReduced()) { running = true; frame(); } }
    function stop() { running = false; if (raf) cancelAnimationFrame(raf); }

    window.addEventListener('mousemove', e => {
      mouse.x = e.clientX / window.innerWidth;
      mouse.y = e.clientY / window.innerHeight;
    });
    window.addEventListener('resize', () => { clearTimeout(resize._t); resize._t = setTimeout(resize, 200); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
    window.addEventListener('ko-fx-change', () => { if (FX_ON) start(); else stop(); });

    /* Chapter tint via IntersectionObserver */
    const chapters = $$('[data-chapter]');
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            const key = en.target.dataset.chapter;
            targetTint = tints[key] || tints.default;
          }
        });
      }, { rootMargin: '-30% 0px -50% 0px', threshold: 0 });
      chapters.forEach(c => obs.observe(c));
    }

    resize();
    start();
  }

  /* ═══════════════════════════════════════════════════════════
     5. WORKS GRID + MODAL
     ═══════════════════════════════════════════════════════════ */
  function makeProjectSVG(p) {
    return `
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${p.title} procedural artwork">
        <defs>
          <linearGradient id="g-${p.id}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${p.hueA}"/>
            <stop offset="100%" stop-color="${p.hueB}"/>
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#g-${p.id})"/>
        <circle cx="${110 + Math.random() * 40}" cy="120" r="80" fill="rgba(255,255,255,0.28)"/>
        <circle cx="300" cy="${150 + Math.random() * 40}" r="55" fill="rgba(255,255,255,0.18)"/>
        <path d="M0 240 Q 100 180 200 220 T 400 200 L 400 300 L 0 300 Z" fill="rgba(31,35,41,0.14)"/>
        <path d="M0 260 Q 140 200 240 250 T 400 240" stroke="rgba(255,255,255,0.6)" fill="none" stroke-width="1.5"/>
        <circle cx="${70 + Math.random() * 60}" cy="60" r="3" fill="rgba(255,255,255,0.85)"/>
        <circle cx="${280 + Math.random() * 60}" cy="220" r="2" fill="rgba(255,255,255,0.75)"/>
      </svg>
    `;
  }

  function initWorks() {
    const grid = $('#worksGrid');
    if (!grid) return;
    const filters = $$('.filter');

    function buildThumb(p) {
      if (p.thumbnail) {
        return `<img src="${p.thumbnail}" alt="${p.title} thumbnail" loading="lazy" decoding="async">`;
      }
      if (p.videoUrl) {
        return `<video src="${p.videoUrl}" autoplay muted loop playsinline preload="metadata" aria-label="${p.title} preview"></video>`;
      }
      return makeProjectSVG(p);
    }

    function render(filter = 'all') {
      grid.innerHTML = '';
      const list = CONFIG.projects.filter(p => filter === 'all' || p.category === filter);
      list.forEach((p, i) => {
        const card = document.createElement('article');
        card.className = 'work-card';
        card.style.transitionDelay = (i * 50) + 'ms';
        card.dataset.id = p.id;

        const hasImage = Boolean(p.thumbnail);
        const hasVideo = Boolean(p.videoUrl);
        const hasExternal = Boolean(p.externalUrl);
        let thumbClass = 'work-thumb';
        if (hasImage) thumbClass += ' is-image';
        else if (hasVideo) thumbClass += ' is-video';

        card.innerHTML = `
          <div class="${thumbClass}">${buildThumb(p)}</div>
          <div class="work-body">
            <div class="work-cat">${p.catLabel}</div>
            <h3 class="work-title">${p.title}</h3>
            <p class="work-desc">${p.desc}</p>
            <span class="work-view">View Project</span>
          </div>
        `;

        const thumb = card.querySelector('.work-thumb');
        if (hasExternal) {
          thumb.style.cursor = 'pointer';
          thumb.setAttribute('role', 'link');
          thumb.setAttribute('tabindex', '0');
          thumb.setAttribute('aria-label', `Open full project: ${p.title}`);
          thumb.addEventListener('click', (e) => { e.stopPropagation(); window.open(p.externalUrl, '_blank', 'noopener'); });
          thumb.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); window.open(p.externalUrl, '_blank', 'noopener'); } });
        }

        card.addEventListener('click', () => openProject(p.id));

        if (!isTouch()) {
          card.addEventListener('mousemove', (e) => {
            const r = card.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-4px)`;
          });
          card.addEventListener('mouseleave', () => { card.style.transform = ''; });
        }

        grid.appendChild(card);
        requestAnimationFrame(() => card.classList.add('in'));
      });
    }

    filters.forEach(f => f.addEventListener('click', () => {
      filters.forEach(x => x.classList.remove('active'));
      f.classList.add('active');
      render(f.dataset.filter);
    }));

    render('all');

    /* Modal */
    const modal = $('#projectModal');
    const modalClose = $('#modalClose');
    const modalPrev = $('#modalPrev');
    const modalNext = $('#modalNext');
    const modalExternal = $('#modalExternal');
    let currentId = null;

    function openProject(id) {
      const p = CONFIG.projects.find(x => x.id === id);
      if (!p) return;
      currentId = id;

      const idx = CONFIG.projects.indexOf(p) + 1;
      const total = CONFIG.projects.length;
      $('#modalIndex').textContent = String(idx).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');

      const heroEl = $('#modalHero');
      if (p.thumbnail) {
        heroEl.innerHTML = `<img src="${p.thumbnail}" alt="${p.title} full artwork">`;
      } else if (p.videoUrl) {
        heroEl.innerHTML = `<video src="${p.videoUrl}" autoplay muted loop playsinline aria-label="${p.title} full preview"></video>`;
      } else {
        heroEl.innerHTML = makeProjectSVG(p);
      }

      $('#modalCat').textContent = p.catLabel;
      $('#modalTitle').textContent = p.title;
      $('#modalDesc').textContent = p.desc;
      $('#modalOverview').textContent = p.overview;
      $('#modalObjective').textContent = p.objective;
      $('#modalChallenge').textContent = p.challenge;
      $('#modalProcess').textContent = p.process;
      $('#modalOutcome').textContent = p.outcome;

      if (modalExternal) {
        if (p.externalUrl) {
          modalExternal.href = p.externalUrl;
          modalExternal.textContent = (p.externalLabel || 'View Full Project') + ' ↗';
          modalExternal.style.display = '';
        } else {
          modalExternal.style.display = 'none';
        }
      }

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (modalClose) modalClose.focus();
    }

    function closeModal() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      currentId = null;
    }

    function navProject(dir) {
      if (!currentId) return;
      const idx = CONFIG.projects.findIndex(x => x.id === currentId);
      const next = (idx + dir + CONFIG.projects.length) % CONFIG.projects.length;
      openProject(CONFIG.projects[next].id);
    }

    if (modalClose) modalClose.addEventListener('click', closeModal);
    $$('[data-close]', modal).forEach(el => el.addEventListener('click', closeModal));
    if (modalPrev) modalPrev.addEventListener('click', () => navProject(-1));
    if (modalNext) modalNext.addEventListener('click', () => navProject(1));
    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') navProject(-1);
      if (e.key === 'ArrowRight') navProject(1);
    });
  }

  /* ═══════════════════════════════════════════════════════════
     6. SHOWREEL — procedural motion graphics with real controls
     ═══════════════════════════════════════════════════════════ */
  function initShowreel() {
    const canvas = $('#showreelCanvas');
    const video = $('#showreelVideo');
    const playBtn = $('#showreelPlay');
    const pauseBtn = $('#showreelPause');
    const muteBtn = $('#showreelMute');
    const fullBtn = $('#showreelFull');
    const prog = $('#showreelProgress');
    const progBar = prog ? prog.querySelector('span') : null;
    const stage = $('#showreelStage');
    if (!canvas) return;

    /* If user provided a real video, swap it in */
    if (CONFIG.showreel.videoUrl && video) {
      video.src = CONFIG.showreel.videoUrl;
      if (CONFIG.showreel.poster) video.poster = CONFIG.showreel.poster;
      video.hidden = false;
      canvas.style.display = 'none';
    }

    const ctx = canvas.getContext('2d');
    let w = 0, h = 0;
    let playing = false;
    let progress = 0;
    let raf = null;
    let t = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      if (!playing) return;
      t += 0.016;
      progress = (progress + 0.0025) % 1;

      ctx.clearRect(0, 0, w, h);

      /* Background gradient */
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#1f2329');
      bg.addColorStop(1, '#2b3038');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      /* Moving shapes */
      const cx = w / 2, cy = h / 2;
      for (let i = 0; i < 12; i++) {
        const phase = t + i * 0.5;
        const r = 40 + Math.sin(phase) * 30 + i * 25;
        const a = phase * 0.6 + i * 0.4;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r * 0.7;
        const hue = (i * 30 + t * 20) % 360;
        ctx.beginPath();
        ctx.fillStyle = `hsla(${hue}, 60%, 70%, 0.75)`;
        ctx.arc(x, y, 8 + Math.sin(phase) * 4, 0, Math.PI * 2);
        ctx.fill();
      }

      /* Horizontal sweep */
      const sweepX = (t * 120) % w;
      const sweep = ctx.createLinearGradient(sweepX - 100, 0, sweepX + 100, 0);
      sweep.addColorStop(0, 'rgba(240,98,146,0)');
      sweep.addColorStop(0.5, 'rgba(240,98,146,0.35)');
      sweep.addColorStop(1, 'rgba(240,98,146,0)');
      ctx.fillStyle = sweep;
      ctx.fillRect(0, 0, w, h);

      /* Progress bar */
      if (progBar) progBar.style.width = (progress * 100) + '%';

      raf = requestAnimationFrame(draw);
    }

    function start() {
      playing = true;
      playBtn.classList.add('playing');
      if (video && !video.hidden) { video.play().catch(()=>{}); }
      else draw();
    }

    function pause() {
      playing = false;
      playBtn.classList.remove('playing');
      if (raf) cancelAnimationFrame(raf);
      if (video && !video.hidden) video.pause();
    }

    if (playBtn) playBtn.addEventListener('click', start);
    if (pauseBtn) pauseBtn.addEventListener('click', () => { playing ? pause() : start(); });
    if (muteBtn) muteBtn.addEventListener('click', () => {
      if (video) { video.muted = !video.muted; muteBtn.textContent = video.muted ? '🔇' : '🔊'; }
      else { muteBtn.textContent = muteBtn.textContent === '🔇' ? '🔊' : '🔇'; }
    });
    if (fullBtn) fullBtn.addEventListener('click', () => {
      if (!document.fullscreenElement) stage.requestFullscreen?.();
      else document.exitFullscreen?.();
    });

    /* Pause when out of view */
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(en => { if (!en.isIntersecting && playing) pause(); });
      }, { threshold: 0.1 });
      obs.observe(canvas);
    }
    document.addEventListener('visibilitychange', () => { if (document.hidden && playing) pause(); });

    resize();
    window.addEventListener('resize', () => { clearTimeout(resize._t); resize._t = setTimeout(resize, 200); });

    /* Draw a static first frame so the canvas isn't blank */
    setTimeout(() => {
      const tmpPlay = playing; playing = true; t = 0;
      setTimeout(() => { playing = tmpPlay; if (!playing) { playing = true; draw(); playing = false; if (raf) cancelAnimationFrame(raf); } }, 60);
    }, 100);
  }

  /* ═══════════════════════════════════════════════════════════
     7. CREATIVE LAB
     ═══════════════════════════════════════════════════════════ */
  function initLabParticles() {
    const canvas = $('#labParticles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0;
    let particles = [];
    let speedMult = 1.2, sizeMult = 1.4, hue = 210;
    let mx = null, my = null;
    let density = 120;
    let running = false;
    let raf = null;

    function build() {
      particles.length = 0;
      for (let i = 0; i < density; i++) {
        particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.7, vy: (Math.random() - 0.5) * 0.7,
          r: Math.random() * sizeMult + 0.6
        });
      }
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }

    function loop() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        if (mx !== null) {
          const dx = mx - p.x, dy = my - p.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 14000) {
            const f = (1 - d2 / 14000) * 0.06;
            const d = Math.sqrt(d2) || 1;
            p.vx += (dx / d) * f; p.vy += (dy / d) * f;
          }
        }
        p.vx *= 0.985; p.vy *= 0.985;
        p.x += p.vx * speedMult; p.y += p.vy * speedMult;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.fillStyle = `hsla(${hue}, 70%, 65%, 0.8)`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    }

    function start() { if (!running && !prefersReduced()) { running = true; loop(); } }
    function stop() { running = false; if (raf) cancelAnimationFrame(raf); }

    canvas.addEventListener('mousemove', e => {
      const r = canvas.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top;
    });
    canvas.addEventListener('mouseleave', () => { mx = my = null; });
    canvas.addEventListener('touchmove', e => {
      const r = canvas.getBoundingClientRect();
      const t = e.touches[0];
      mx = t.clientX - r.left; my = t.clientY - r.top;
    }, { passive: true });
    canvas.addEventListener('touchend', () => { mx = my = null; });

    const dSlider = $('#labPDensity');
    if (dSlider) dSlider.addEventListener('input', e => { density = parseInt(e.target.value); build(); });
    const sSlider = $('#labPSpeed');
    if (sSlider) sSlider.addEventListener('input', e => { speedMult = parseFloat(e.target.value); });
    const zSlider = $('#labPSize');
    if (zSlider) zSlider.addEventListener('input', e => {
      sizeMult = parseFloat(e.target.value);
      particles.forEach(p => p.r = Math.random() * sizeMult + 0.6);
    });
    const hSlider = $('#labPHue');
    if (hSlider) hSlider.addEventListener('input', e => { hue = parseInt(e.target.value); });
    const reset = $('#labPReset');
    if (reset) reset.addEventListener('click', build);

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(en => { if (en.isIntersecting) start(); else stop(); });
      }, { threshold: 0.1 });
      obs.observe(canvas);
    } else {
      start();
    }

    resize();
    window.addEventListener('resize', () => { clearTimeout(resize._t); resize._t = setTimeout(resize, 200); });
  }

  function initLabGenArt() {
    const canvas = $('#labGenArt');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0;
    let complexity = 5;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const palette = ['#b8d0dd', '#e8c4b4', '#d8cce8', '#f06292', '#1f2329'];
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, palette[0]);
      bg.addColorStop(1, palette[1]);
      ctx.fillStyle = bg;
      ctx.globalAlpha = 0.5;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;

      const layers = 2 + complexity;
      for (let l = 0; l < layers; l++) {
        const col = palette[Math.floor(Math.random() * palette.length)];
        ctx.strokeStyle = col;
        ctx.fillStyle = col;
        ctx.globalAlpha = 0.4 + Math.random() * 0.5;
        const cx = Math.random() * w, cy = Math.random() * h;
        const type = Math.floor(Math.random() * 3);
        if (type === 0) {
          for (let i = 0; i < complexity; i++) {
            ctx.beginPath();
            ctx.arc(cx, cy, (i + 1) * (10 + Math.random() * 15), 0, Math.PI * 2);
            ctx.stroke();
          }
        } else if (type === 1) {
          for (let i = 0; i < complexity * 3; i++) {
            ctx.beginPath();
            ctx.arc(cx, cy, 20 + i * 10, Math.random() * Math.PI, Math.PI * (0.5 + Math.random()));
            ctx.stroke();
          }
        } else {
          const gap = 16;
          for (let x = 0; x < w; x += gap) {
            for (let y = 0; y < h; y += gap) {
              const d = Math.hypot(x - cx, y - cy);
              if (d < 160) {
                ctx.beginPath();
                ctx.arc(x, y, Math.max(0.5, 3 - d / 60), 0, Math.PI * 2);
                ctx.fill();
              }
            }
          }
        }
      }
      ctx.globalAlpha = 1;
    }

    const regen = $('#labGRegen');
    if (regen) regen.addEventListener('click', draw);
    const comp = $('#labGComplex');
    if (comp) comp.addEventListener('input', e => { complexity = parseInt(e.target.value); draw(); });
    const exp = $('#labGExport');
    if (exp) exp.addEventListener('click', () => {
      const link = document.createElement('a');
      link.download = 'ko-generative-art.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    });

    resize();
    window.addEventListener('resize', () => { clearTimeout(resize._t); resize._t = setTimeout(resize, 200); });
  }

  function initLabMotion() {
    const ball = $('#motionBall');
    const drop = $('#labMDrop');
    const easeSel = $('#labEase');
    const stage = $('#labMotionStage');
    if (!ball || !drop) return;
    let easing = 'cubic-bezier(0.16,1,0.3,1)';

    function doDrop() {
      ball.style.transition = `top 0.9s ${easing}, width 0.2s, height 0.2s, border-radius 0.2s`;
      ball.style.top = 'calc(100% - 60px)';
      setTimeout(() => {
        ball.style.width = '58px'; ball.style.height = '34px'; ball.style.borderRadius = '50%';
      }, 750);
      setTimeout(() => {
        ball.style.transition = 'top 0.9s cubic-bezier(0.34,1.56,0.64,1), width 0.2s, height 0.2s, border-radius 0.2s';
        ball.style.top = '20%';
        ball.style.width = '46px'; ball.style.height = '46px'; ball.style.borderRadius = '50%';
      }, 1000);
    }
    drop.addEventListener('click', doDrop);
    if (easeSel) easeSel.addEventListener('change', e => { easing = e.target.value; });
    if (stage) stage.addEventListener('click', doDrop);
  }

  function initLabGeo() {
    const canvas = $('#labGeo');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, mx = 0.5, my = 0.5, t = 0;
    let palIdx = 0;
    let running = false;
    let raf = null;
    const palettes = [
      ['#1f2329', '#f06292', '#d8cce8'],
      ['#b8d0dd', '#e8c4b4', '#f8d8dc'],
      ['#8fb0c4', '#f06292', '#faf7f2'],
    ];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    canvas.addEventListener('mousemove', e => {
      const r = canvas.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width;
      my = (e.clientY - r.top) / r.height;
    });
    canvas.addEventListener('touchmove', e => {
      const r = canvas.getBoundingClientRect();
      const tt = e.touches[0];
      mx = (tt.clientX - r.left) / r.width;
      my = (tt.clientY - r.top) / r.height;
    }, { passive: true });

    const palBtn = $('#labGeoPalette');
    if (palBtn) palBtn.addEventListener('click', () => { palIdx = (palIdx + 1) % palettes.length; });

    function loop() {
      if (!running) return;
      t += 0.01;
      ctx.clearRect(0, 0, w, h);
      const pal = palettes[palIdx];
      const cx = w / 2 + (mx - 0.5) * 30;
      const cy = h / 2 + (my - 0.5) * 30;

      ctx.strokeStyle = pal[0];
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 70 + Math.sin(t) * 4, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 3; i++) {
        const a = t + i * (Math.PI * 2 / 3);
        const x = cx + Math.cos(a) * 50;
        const y = cy + Math.sin(a) * 50;
        ctx.fillStyle = pal[(i + 1) % pal.length];
        ctx.globalAlpha = 0.85;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(a);
        ctx.beginPath();
        ctx.moveTo(0, -14);
        ctx.lineTo(12, 10);
        ctx.lineTo(-12, 10);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.5);
      ctx.strokeStyle = pal[2];
      ctx.lineWidth = 2;
      ctx.strokeRect(-18, -18, 36, 36);
      ctx.restore();

      raf = requestAnimationFrame(loop);
    }
    function start() { if (!running && !prefersReduced()) { running = true; loop(); } }
    function stop() { running = false; if (raf) cancelAnimationFrame(raf); }

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(en => { if (en.isIntersecting) start(); else stop(); });
      }, { threshold: 0.1 });
      obs.observe(canvas);
    } else start();

    resize();
    window.addEventListener('resize', () => { clearTimeout(resize._t); resize._t = setTimeout(resize, 200); });
  }

  function initLabPalette() {
    const strip = $('#paletteStrip');
    const genBtn = $('#labPalGen');
    const modeSel = $('#paletteMode');
    if (!strip) return;
    let mode = 'random';

    function hslToHex(h, s, l) {
      s /= 100; l /= 100;
      const c = (1 - Math.abs(2 * l - 1)) * s;
      const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
      const m = l - c / 2;
      let r = 0, g = 0, b = 0;
      if (h < 60) [r, g, b] = [c, x, 0];
      else if (h < 120) [r, g, b] = [x, c, 0];
      else if (h < 180) [r, g, b] = [0, c, x];
      else if (h < 240) [r, g, b] = [0, x, c];
      else if (h < 300) [r, g, b] = [x, 0, c];
      else [r, g, b] = [c, 0, x];
      const toHex = v => Math.round((v + m) * 255).toString(16).padStart(2, '0');
      return '#' + toHex(r) + toHex(g) + toHex(b);
    }

    function makePalette() {
      const base = Math.random() * 360;
      const out = [];
      for (let i = 0; i < 5; i++) {
        let h;
        if (mode === 'complementary') h = (base + (i % 2 === 0 ? 0 : 180) + rand(-10, 10)) % 360;
        else if (mode === 'analogous') h = (base + i * 30 + rand(-8, 8)) % 360;
        else if (mode === 'monochromatic') h = base + rand(-6, 6);
        else h = (base + i * 72 + rand(-12, 12)) % 360;
        const s = mode === 'monochromatic' ? 55 + i * 8 : 55 + Math.random() * 25;
        const l = mode === 'monochromatic' ? 30 + i * 12 : 45 + Math.random() * 20;
        out.push(hslToHex(h, s, l));
      }
      return out;
    }

    function isLight(hex) {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return (r * 0.299 + g * 0.587 + b * 0.114) > 160;
    }

    function render() {
      strip.innerHTML = '';
      const colors = makePalette();
      colors.forEach(hex => {
        const sw = document.createElement('button');
        sw.className = 'palette-swatch';
        sw.style.background = hex;
        sw.textContent = hex.toUpperCase();
        sw.style.color = isLight(hex) ? '#1f2329' : '#ffffff';
        sw.innerHTML += `<span class="copied">Copied!</span>`;
        sw.addEventListener('click', () => {
          navigator.clipboard && navigator.clipboard.writeText(hex.toUpperCase()).catch(() => {});
          sw.classList.add('copied');
          setTimeout(() => sw.classList.remove('copied'), 900);
        });
        strip.appendChild(sw);
      });
    }

    if (genBtn) genBtn.addEventListener('click', render);
    if (modeSel) modeSel.addEventListener('change', e => { mode = e.target.value; render(); });
    render();
  }

  function initLabAtmosphere() {
    const canvas = $('#labAtmo');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, t = 0, running = false, raf = null;
    let fog = 0.6, light = 0.7;
    const blobs = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }
    function build() {
      blobs.length = 0;
      for (let i = 0; i < 4; i++) {
        blobs.push({
          x: Math.random() * w, y: Math.random() * h,
          r: 80 + Math.random() * 140,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          hue: 200 + Math.random() * 100
        });
      }
    }
    function loop() {
      if (!running) return;
      t += 0.01;
      ctx.clearRect(0, 0, w, h);

      /* Deep field */
      const bg = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) * 0.7);
      bg.addColorStop(0, `rgba(232,196,180,${0.2 + light * 0.3})`);
      bg.addColorStop(1, `rgba(184,208,221,0.1)`);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      /* Fog blobs */
      for (const b of blobs) {
        b.x += b.vx; b.y += b.vy;
        if (b.x < -b.r) b.x = w + b.r;
        if (b.x > w + b.r) b.x = -b.r;
        if (b.y < -b.r) b.y = h + b.r;
        if (b.y > h + b.r) b.y = -b.r;
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        g.addColorStop(0, `hsla(${b.hue}, 60%, 80%, ${fog * 0.28})`);
        g.addColorStop(1, `hsla(${b.hue}, 40%, 65%, 0)`);
        ctx.fillStyle = g;
        ctx.fillRect(b.x - b.r, b.y - b.r, b.r * 2, b.r * 2);
      }

      /* Light beam */
      const lg = ctx.createLinearGradient(0, 0, w, h);
      lg.addColorStop(0, `rgba(255,255,255,${light * 0.35})`);
      lg.addColorStop(0.5, `rgba(255,255,255,0)`);
      lg.addColorStop(1, `rgba(240,98,146,${light * 0.15})`);
      ctx.fillStyle = lg;
      ctx.fillRect(0, 0, w, h);

      /* Floating shape */
      const cx = w / 2 + Math.sin(t) * 20;
      const cy = h / 2 + Math.cos(t * 1.3) * 15;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.4);
      ctx.strokeStyle = `rgba(31,35,41,${0.4 + light * 0.4})`;
      ctx.lineWidth = 1.4;
      ctx.strokeRect(-24, -24, 48, 48);
      ctx.restore();

      raf = requestAnimationFrame(loop);
    }
    function start() { if (!running && !prefersReduced()) { running = true; loop(); } }
    function stop() { running = false; if (raf) cancelAnimationFrame(raf); }

    const fSlider = $('#labAFog');
    if (fSlider) fSlider.addEventListener('input', e => { fog = parseFloat(e.target.value); });
    const lSlider = $('#labALight');
    if (lSlider) lSlider.addEventListener('input', e => { light = parseFloat(e.target.value); });
    const reset = $('#labAReset');
    if (reset) reset.addEventListener('click', () => {
      fog = 0.6; light = 0.7;
      if (fSlider) fSlider.value = fog;
      if (lSlider) lSlider.value = light;
      build();
    });

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(en => { if (en.isIntersecting) start(); else stop(); });
      }, { threshold: 0.1 });
      obs.observe(canvas);
    } else start();

    resize();
    window.addEventListener('resize', () => { clearTimeout(resize._t); resize._t = setTimeout(resize, 200); });
  }

  /* ═══════════════════════════════════════════════════════════
     8. PROCESS TIMELINE
     ═══════════════════════════════════════════════════════════ */
  function initProcess() {
    const wrap = $('#processTimeline');
    if (!wrap) return;
    const stages = [
      { n: '01', title: 'Discover', desc: 'Understand the problem and its context.', icon: '<circle cx="16" cy="16" r="10"/><circle cx="16" cy="16" r="4" fill="currentColor"/>' },
      { n: '02', title: 'Define', desc: 'Establish meaningful objectives.', icon: '<rect x="6" y="6" width="20" height="20" rx="3"/>' },
      { n: '03', title: 'Imagine', desc: 'Explore ideas and possibilities.', icon: '<path d="M16 4 L28 26 H4 Z"/>' },
      { n: '04', title: 'Design', desc: 'Develop creative concepts and visual systems.', icon: '<path d="M6 26 L16 4 L26 26"/>' },
      { n: '05', title: 'Prototype', desc: 'Experiment, visualize and test.', icon: '<rect x="6" y="10" width="20" height="12" rx="2"/><circle cx="12" cy="16" r="2" fill="currentColor"/><circle cx="20" cy="16" r="2" fill="currentColor"/>' },
      { n: '06', title: 'Animate', desc: 'Bring ideas to life through movement.', icon: '<path d="M6 22 Q 16 6 26 22"/><circle cx="16" cy="22" r="2" fill="currentColor"/>' },
      { n: '07', title: 'Refine', desc: 'Evaluate, improve and optimize.', icon: '<path d="M6 22 L16 6 L26 22"/><path d="M6 22 H26"/>' },
      { n: '08', title: 'Deliver', desc: 'Transform the idea into a finished experience.', icon: '<path d="M16 4 V20 M10 14 L16 20 L22 14"/><rect x="6" y="24" width="20" height="3" rx="1"/>' },
    ];

    stages.forEach((s, i) => {
      const btn = document.createElement('button');
      btn.className = 'proc-stage' + (i === 0 ? ' active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      btn.innerHTML = `
        <span class="proc-ico"><svg viewBox="0 0 32 32" stroke-linecap="round" stroke-linejoin="round">${s.icon}</svg></span>
        <span class="proc-label">${s.title}</span>
      `;
      btn.addEventListener('click', () => {
        $$('.proc-stage', wrap).forEach(x => { x.classList.remove('active'); x.setAttribute('aria-selected', 'false'); });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        $('#procNum').textContent = s.n;
        $('#procTitle').textContent = s.title;
        $('#procDesc').textContent = s.desc;
      });
      wrap.appendChild(btn);
    });
  }

  /* ═══════════════════════════════════════════════════════════
     9. CONTACT
     ═══════════════════════════════════════════════════════════ */
  function initContact() {
    const form = $('#contactForm');
    const status = $('#formStatus');

    $$('a[data-social]').forEach(a => {
      const key = a.dataset.social;
      const url = CONFIG.socials[key];
      if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
      else {
        a.href = '#';
        a.addEventListener('click', (e) => { e.preventDefault(); if (status) status.textContent = 'This social link has not been configured yet.'; });
        a.style.opacity = '0.5';
        a.title = 'Not configured yet';
      }
    });

    const copyBtn = $('#copyEmail');
    if (copyBtn) {
      const emailText = $('#emailText');
      if (emailText) emailText.textContent = CONFIG.email;
      copyBtn.dataset.email = CONFIG.email;
      copyBtn.addEventListener('click', () => {
        navigator.clipboard && navigator.clipboard.writeText(CONFIG.email)
          .then(() => { if (status) status.textContent = 'Email copied to clipboard.'; })
          .catch(() => { if (status) status.textContent = 'Copy failed — please select and copy manually.'; });
      });
    }

    const copyInquiry = $('#copyInquiry');
    if (copyInquiry) copyInquiry.addEventListener('click', () => {
      const n = ($('#cfName')?.value || '').trim();
      const e = ($('#cfEmail')?.value || '').trim();
      const ty = ($('#cfType')?.value || '').trim();
      const d = ($('#cfDesc')?.value || '').trim();
      const text = `Name: ${n}\nEmail: ${e}\nProject Type: ${ty}\n\n${d}`;
      navigator.clipboard && navigator.clipboard.writeText(text)
        .then(() => { if (status) status.textContent = 'Inquiry copied — paste it into your email client.'; })
        .catch(() => { if (status) status.textContent = 'Copy failed — please select the fields and copy manually.'; });
    });

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;
        const fields = [
          { id: 'cfName', msg: 'Please enter your name (2+ characters).', test: v => v.trim().length >= 2 },
          { id: 'cfEmail', msg: 'Please enter a valid email address.', test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
          { id: 'cfType', msg: 'Please choose a project type.', test: v => v !== '' },
          { id: 'cfDesc', msg: 'Please describe the project (10+ characters).', test: v => v.trim().length >= 10 },
        ];
        fields.forEach(f => {
          const el = document.getElementById(f.id);
          const err = document.querySelector(`.err[data-for="${f.id}"]`);
          if (!el) return;
          if (!f.test(el.value)) { valid = false; if (err) err.textContent = f.msg; el.style.borderColor = '#d03850'; }
          else { if (err) err.textContent = ''; el.style.borderColor = ''; }
        });
        if (!valid) { if (status) status.textContent = 'Please fix the highlighted fields.'; return; }

        const name = $('#cfName').value.trim();
        const email = $('#cfEmail').value.trim();
        const type = $('#cfType').value;
        const desc = $('#cfDesc').value.trim();
        const subject = encodeURIComponent(`New project enquiry — ${type}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nProject Type: ${type}\n\nProject Description:\n${desc}`);
        window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
        if (status) status.textContent = 'Opening your email client… If nothing happens, copy the inquiry above.';
      });
    }

    const back = $('#backTop');
    if (back) back.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ═══════════════════════════════════════════════════════════
     10. FOOTER YEAR
     ═══════════════════════════════════════════════════════════ */
  function initYear() {
    const y = $('#year');
    if (y) y.textContent = String(new Date().getFullYear());
  }

  /* ═══════════════════════════════════════════════════════════
     11. CUSTOM CURSOR + MAGNETIC BUTTONS
     ═══════════════════════════════════════════════════════════ */
  function initPointerFX() {
    if (isTouch() || prefersReduced()) return;
    document.body.classList.add('has-cursor');
    const cur = $('#cursor'), dot = $('#cursorDot');
    let mx = 0, my = 0, cx = 0, cy = 0;
    window.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      if (dot) { dot.style.left = mx + 'px'; dot.style.top = my + 'px'; }
    });
    function loop() {
      cx = lerp(cx, mx, 0.2); cy = lerp(cy, my, 0.2);
      if (cur) { cur.style.left = cx + 'px'; cur.style.top = cy + 'px'; }
      requestAnimationFrame(loop);
    }
    loop();

    $$('.magnetic').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.2;
        const y = (e.clientY - r.top - r.height / 2) * 0.3;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  /* ═══════════════════════════════════════════════════════════
     BOOT
     ═══════════════════════════════════════════════════════════ */
  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initNav();
    initScrollUI();
    initAtmosphere();
    initWorks();
    initShowreel();
    initLabParticles();
    initLabGenArt();
    initLabMotion();
    initLabGeo();
    initLabPalette();
    initLabAtmosphere();
    initProcess();
    initContact();
    initYear();
    initPointerFX();
  });
})();