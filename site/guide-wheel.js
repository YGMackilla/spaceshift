// Builds the guide wheel from the guide cards further down the home page, so a new
// card is all a new guide needs. Page scroll turns the wheel while the section is
// pinned; dragging, arrow keys and the buttons move the same scroll position.
// With reduced motion, or on very short screens, it is not pinned and jumps instead.
(() => {
  const root = document.querySelector('.gw');
  const cards = [...document.querySelectorAll('.grid .card')];
  if (!root || !cards.length) return;

  const STEP = 24; // degrees between guides
  const LEAD = 60; // px of scroll before the wheel starts turning
  const TAIL = 140; // px of scroll after the last guide

  // 64x64 drawings, keyed by guide file name. A guide without one gets the house.
  const art = (body) =>
    `<svg viewBox="0 0 64 64" fill="none" stroke="#1a211d" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  const G = '#2d4a38', W = '#c87a4b', C = '#efeae0', Y = '#ffe08a';
  const ICONS = {
    'day-01-boob-light-fix': `<path d="M8 8h48M32 8v8"/><path d="M16 16h32l6 22H10z" fill="${C}"/><path d="M24 38a8 8 0 0 0 16 0z" fill="${Y}"/><path d="M32 52v5M18 49l-3 4M46 49l3 4"/>`,
    'day-02-under-cabinet-kitchen-glow': `<path d="M7 7h50v20H7z" fill="${W}"/><path d="M32 7v20M27 18v3M37 18v3"/><path d="M14 31h36l6 20H8z" fill="${Y}" stroke="none"/><path d="M14 27h36v5H14z" fill="#fff"/><path d="M5 51h54v6H5z" fill="${C}"/>`,
    'day-03-fridge-gap-cart': `<path d="M6 6h26v50H6z" fill="${C}"/><path d="M6 24h26M26 13v6M26 30v9"/><path d="M41 12v42M57 12v42"/><path d="M41 24h16M41 38h16M41 52h16"/><path d="M45 16h7v8h-7z" fill="${W}"/><path d="M44 31h5v7h-5zM51 29h4v9h-4z" fill="${G}"/><path d="M45 44h9v8h-9z" fill="${Y}"/><circle cx="44" cy="57" r="2"/><circle cx="54" cy="57" r="2"/>`,
    'day-04-no-drill-curtains': `<path d="M13 12h38v40H13z" fill="#fff"/><path d="M13 20h38M13 28h38M13 36h38M13 44h38" stroke-width="1.6"/><path d="M9 10h16c0 18-2 32-9 46H9zM55 10H39c0 18 2 32 9 46h7z" fill="${W}"/><path d="M4 10h56"/>`,
    'day-05-bathroom-counter-reset': `<path d="M12 28h16v24H12zM36 28h16v24H36z" fill="${W}"/><path d="M16 22h8v6h-8zM40 22h8v6h-8z" fill="${G}"/><path d="M20 22v-8h-9M44 22v-8h-9"/><path d="M15 36h10v8H15zM39 36h10v8H39z" fill="#fff"/><path d="M5 52h54v5H5z" fill="${C}"/>`,
    'day-06-mirror-light-bounce': `<path d="M28 6h22l6 50H34z" fill="${W}"/><path d="M32 11h14l5 40H37z" fill="#fff"/><path d="M38 20l5 18M42 17l2 7"/><circle cx="10" cy="14" r="5" fill="${Y}"/><path d="M15 20l15 12L10 50M10 50l1-7M10 50l7-1"/>`,
    'day-07-safe-peel-and-stick-backsplash': `<path d="M7 9h50v46H7z" fill="#fff"/><path d="M7 9h16v15H7zM40 24h17v16H40zM7 40h16v15H7z" fill="${G}"/><path d="M23 24h17v16H23z" fill="${W}"/><path d="M7 24h50M7 40h50M23 9v46M40 9v46"/><path d="M57 55H42c6-2 6-8 4-13 5 2 9 1 11-2z" fill="${Y}"/>`,
    'day-08-hide-tv-desk-cords': `<path d="M8 8h48v28H8z" fill="${G}"/><path d="M14 30l10-14"/><path d="M27 36c0 5 2 5 2 8M37 36c0 5-2 5-2 8M32 36v8"/><path d="M27 43h10v16H27z" fill="${W}"/><path d="M27 48h10M27 53h10"/><path d="M12 59h15M37 59h15"/>`,
    'day-09-no-nightstand-bedside-tray': `<path d="M4 42h32v9H4z" fill="${W}"/><path d="M4 28h26c4 0 6 3 6 7v7H4z" fill="#fff"/><path d="M8 51v7M32 51v7"/><path d="M34 32h26v5H34z" fill="${G}"/><path d="M40 37v18h-7M33 51v8"/><path d="M42 20h8l-1 12h-6z" fill="${Y}"/><path d="M53 32v-9h4v9"/>`,
    'day-10-no-nail-gallery-wall': `<path d="M6 8h26v32H6z" fill="${W}"/><path d="M11 13h16v22H11z" fill="#fff"/><path d="M11 32l6-9 4 5 2-3 4 7"/><path d="M38 8h20v18H38z" fill="${G}"/><circle cx="48" cy="17" r="4" fill="${Y}"/><path d="M38 32h20v24H38z" fill="${C}"/><path d="M48 50V40M48 45c-5 0-5-4-5-4s5-1 5 4zM48 43c5 0 5-4 5-4s-5-1-5 4z"/><path d="M12 46h20v10H12z" fill="${Y}"/>`,
    'day-11-hide-ugly-rental-carpet': `<path d="M15 14h34v14H15z" fill="${G}"/><path d="M9 22h8v10h30V22h8v18H9z" fill="${G}"/><path d="M14 36h36l9 18H5z" fill="${W}"/><path d="M12 45h40M9 50h46" stroke="#fff"/><path d="M8 54v4M16 54v4M24 54v4M32 54v4M40 54v4M48 54v4M56 54v4"/><path d="M14 40v3M50 40v3"/>`,
    'day-12-behind-the-door-storage': `<path d="M12 5h40v54H12z" fill="${C}"/><path d="M20 5v8M44 5v8"/><path d="M18 13h28v36H18z" fill="${G}"/><path d="M18 21h28M18 33h28M18 45h28M32 21v24" stroke="#fff"/><path d="M22 21v-5h5v5M37 33v-6h5v6M22 45v-6h6v6" fill="${Y}"/><circle cx="48" cy="54" r="1.6" fill="#1a211d"/>`,
    'day-13-cozy-bedroom-lighting': `<path d="M8 34C8 18 19 9 32 9s24 9 24 25z" fill="${Y}"/><path d="M27 34h10l3 18H24z" fill="${W}"/><path d="M19 52h26v5H19z" fill="${G}"/><path d="M45 55h12v-8"/>`,
    'day-14-renter-entryway-drop-zone': `<path d="M12 30h40v28H12z" fill="${C}"/><path d="M12 44h40"/><path d="M17 42v-6l5 1 6 5zM35 42v-6l5 1 6 5zM17 56v-6l5 1 6 5zM35 56v-6l5 1 6 5z" fill="${W}"/><path d="M34 25h14c0 3-2 5-5 5h-4c-3 0-5-2-5-5z" fill="${G}"/><path d="M20 5v5"/><circle cx="20" cy="13" r="3.5" fill="${Y}"/><path d="M20 17v8h3M20 21h3"/>`,
    fallback: `<path d="M8 30L32 9l24 21v27H8z" fill="${C}"/><path d="M26 57V38h12v19" fill="${W}"/>`,
  };

  const guides = cards.map((card, i) => {
    const link = card.querySelector('h3 a');
    const shop = card.querySelector('.card-actions a[target]');
    const slug = link.getAttribute('href').split('/').pop().replace('.html', '');
    return {
      slug,
      href: link.getAttribute('href'),
      title: link.textContent,
      meta: card.querySelector('.card-tag').textContent.split('•').slice(1).map((s) => s.trim()).join(', '),
      summary: card.querySelector('p').textContent,
      shop: shop && shop.href,
      icon: art(ICONS[slug] || ICONS.fallback),
      n: i + 1,
    };
  });
  const last = guides.length - 1;
  const clamp = (v) => Math.min(last, Math.max(0, v));

  const arrow = (d) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const stage = root.querySelector('.gw-stage');
  stage.insertAdjacentHTML('afterbegin', `
    <div class="gw-wheel">
      <div class="gw-disc"><svg viewBox="-100 -100 200 200" aria-hidden="true">
        <circle r="99" fill="#2d4a38" stroke="#1a211d" stroke-width=".6"/>
        <circle r="95" fill="none" stroke="#faf8f4" stroke-width="3" pathLength="150" stroke-dasharray=".14 .86" stroke-dashoffset=".07"/>
        <circle r="94" fill="none" stroke="#d4ff00" stroke-width="5" pathLength="15" stroke-dasharray=".03 .97" stroke-dashoffset=".015"/>
        <circle r="46" fill="#203628" stroke="#1a211d" stroke-width=".6"/>
      </svg></div>
      <div role="tablist" aria-label="Guides"></div>
      <button class="gw-spin" type="button">Surprise<br>me</button>
    </div>`);
  root.querySelector('.gw-side').insertAdjacentHTML('beforeend', `
    <div class="gw-panel" id="gw-panel" role="tabpanel">
      <div class="gw-meta"></div>
      <h3><a></a></h3>
      <p class="gw-sum"></p>
      <div class="gw-actions"><a class="btn gw-read">Read guide</a><a class="btn btn-outline gw-shop" target="_blank" rel="noopener noreferrer">Shop the fix</a></div>
    </div>
    <div class="gw-controls">
      <button class="gw-step" type="button" aria-label="Previous guide">${arrow('M14.5 5l-7 7 7 7')}</button>
      <span class="gw-count"></span>
      <button class="gw-step" type="button" aria-label="Next guide">${arrow('M9.5 5l7 7-7 7')}</button>
      <button class="gw-spin-pill" type="button">Surprise me</button>
    </div>`);

  const $ = (s) => root.querySelector(s);
  const wheel = $('.gw-wheel'), disc = $('.gw-disc'), spin = $('.gw-spin'), panel = $('.gw-panel');
  const [prev, next] = root.querySelectorAll('.gw-step');
  const tiles = guides.map((g, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'gw-tile';
    b.id = `gw-tab-${i}`;
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', 'gw-panel');
    b.setAttribute('aria-label', `Guide ${g.n}: ${g.title}`);
    b.innerHTML = `${g.icon}<span class="gw-num">${g.n}</span>`;
    b.addEventListener('click', () => goTo(i));
    $('[role="tablist"]').append(b);
    return b;
  });

  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const coarse = matchMedia('(pointer: coarse)');
  const phone = matchMedia('(max-width: 860px)');
  const nav = document.querySelector('nav');
  let pinned = false, stepPx = 100, navH = 60;
  let geo = { cx: 0, cy: 0, r: 0, base: 0 };
  let target = 0, shown = 0, current = -1;
  let frame = 0, before = 0, idle = 0, glide = 0, drag = null, justDragged = false;

  function layout() {
    navH = nav ? nav.offsetHeight : 0;
    root.style.setProperty('--gw-nav', `${navH}px`);
    stepPx = coarse.matches ? 150 : 100;
    const w = stage.clientWidth, h = stage.clientHeight;
    pinned = !calm.matches && h <= innerHeight - navH + 1;
    root.classList.toggle('is-pinned', pinned);
    root.style.height = pinned ? `${h + LEAD + last * stepPx + TAIL}px` : '';

    let discR;
    if (phone.matches) {
      const side = $('.gw-side');
      const top = side.offsetTop + side.offsetHeight;
      discR = Math.min(330, Math.max(270, w * 0.76));
      geo = { cx: w / 2, cy: top + 26 + discR, r: discR - 62, base: -90 };
    } else {
      discR = Math.min(h * 0.62, w * 0.34);
      geo = { cx: w * 0.24, cy: h / 2, r: discR * 0.79, base: 0 };
    }
    root.style.setProperty('--gw-tile', `${Math.round(Math.min(124, geo.r * 0.335))}px`);
    disc.style.width = disc.style.height = `${discR * 2}px`;
    disc.style.margin = `${-discR}px 0 0 ${-discR}px`;
    spin.style.transform = `translate(${geo.cx}px, ${geo.cy}px)`;
    if (pinned) target = shown = Math.round(clamp(rawFromScroll()));
    draw();
  }

  const rawFromScroll = () => (navH - root.getBoundingClientRect().top - LEAD) / stepPx;
  const scrollFor = (pos) => scrollY + root.getBoundingClientRect().top - navH + LEAD + pos * stepPx;

  function draw() {
    disc.style.transform = `translate(${geo.cx}px, ${geo.cy}px) rotate(${geo.base - shown * STEP}deg)`;
    tiles.forEach((t, i) => {
      const off = i - shown;
      const a = ((geo.base + off * STEP) * Math.PI) / 180;
      const near = Math.max(0, 1 - Math.abs(off));
      t.style.transform = `translate(${geo.cx + geo.r * Math.cos(a)}px, ${geo.cy + geo.r * Math.sin(a)}px) scale(${1 + 0.24 * near})`;
      // Past the far side the ring would overlap itself. Fade, not hide, so End and Home can still focus these.
      const gone = Math.abs(off) * STEP > 168;
      t.style.opacity = gone ? 0 : '';
      t.style.pointerEvents = gone ? 'none' : '';
    });
    const i = clamp(Math.round(shown));
    if (i !== current) select(i);
  }

  function select(i) {
    const first = current === -1;
    current = i;
    const g = guides[i];
    tiles.forEach((t, k) => {
      t.setAttribute('aria-selected', k === i);
      t.tabIndex = k === i ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', `gw-tab-${i}`);
    $('.gw-meta').textContent = g.meta;
    const link = $('.gw-panel h3 a');
    link.textContent = g.title;
    link.href = $('.gw-read').href = g.href;
    $('.gw-sum').textContent = g.summary;
    $('.gw-shop').hidden = !g.shop;
    if (g.shop) $('.gw-shop').href = g.shop;
    $('.gw-count').textContent = `${g.n} of ${guides.length}`;
    prev.disabled = i === 0;
    next.disabled = i === last;
    // A small click under the thumb where the phone supports it.
    if (!first && drag && navigator.vibrate) navigator.vibrate(6);
  }

  function tick(now) {
    const dt = Math.min(50, now - before);
    before = now;
    shown += (target - shown) * (1 - Math.exp(-dt / 55));
    if (Math.abs(target - shown) < 0.002) shown = target;
    draw();
    frame = shown === target ? 0 : requestAnimationFrame(tick);
  }
  function turn(pos) {
    target = pos;
    if (calm.matches) { shown = pos; draw(); return; }
    if (!frame && shown !== target) { before = performance.now(); frame = requestAnimationFrame(tick); }
  }

  function onScroll() {
    if (!pinned) return;
    const raw = clamp(rawFromScroll());
    const i = Math.round(raw), f = raw - i;
    // Resist leaving each guide, then give way, like the notches on a real dial.
    turn(drag ? raw : i + Math.sign(f) * Math.abs(2 * f) ** 3 / 2);
    clearTimeout(idle);
    if (!drag) idle = setTimeout(() => turn(Math.round(clamp(rawFromScroll()))), 140);
  }

  const stopGlide = () => { cancelAnimationFrame(glide); glide = 0; };
  function goTo(i, ms) {
    i = clamp(i);
    stopGlide();
    if (!pinned) return turn(i);
    const from = scrollY, to = scrollFor(i), t0 = performance.now();
    ms = ms || Math.min(900, 260 + Math.abs(to - from) * 0.5);
    const run = (now) => {
      const t = Math.min(1, Math.max(0, (now - t0) / ms));
      scrollTo(0, from + (to - from) * (1 - (1 - t) ** 3));
      glide = t < 1 ? requestAnimationFrame(run) : 0;
    };
    glide = requestAnimationFrame(run);
  }

  prev.addEventListener('click', () => goTo(current - 1));
  next.addEventListener('click', () => goTo(current + 1));
  const surprise = () => {
    const far = guides.map((_, i) => i).filter((i) => Math.abs(i - current) >= Math.min(4, Math.ceil(last / 2)));
    if (far.length) goTo(far[Math.floor(Math.random() * far.length)], 1500);
  };
  // The hub button on wide screens; phones only see the top of the dial, so theirs sits by the arrows.
  spin.addEventListener('click', surprise);
  $('.gw-spin-pill').addEventListener('click', surprise);
  $('[role="tablist"]').addEventListener('keydown', (e) => {
    const to = { ArrowRight: current + 1, ArrowDown: current + 1, ArrowLeft: current - 1, ArrowUp: current - 1, Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const i = clamp(to);
    tiles[i].focus({ preventScroll: true });
    goTo(i);
  });

  const angleAt = (e) => {
    const b = stage.getBoundingClientRect();
    return (Math.atan2(e.clientY - b.top - geo.cy, e.clientX - b.left - geo.cx) * 180) / Math.PI;
  };
  wheel.addEventListener('pointerdown', (e) => {
    if (e.button || e.target.closest('.gw-spin')) return;
    stopGlide();
    justDragged = false;
    drag = { id: e.pointerId, angle: angleAt(e), pos: shown, moved: 0, v: 0, t: e.timeStamp };
  });
  addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const a = angleAt(e);
    const d = (((a - drag.angle + 540) % 360) - 180) / STEP;
    drag.angle = a;
    drag.moved += Math.abs(d);
    if (drag.moved * STEP < 1.5) return;
    if (!wheel.hasPointerCapture(e.pointerId)) wheel.setPointerCapture(e.pointerId);
    wheel.classList.add('is-dragging');
    justDragged = true;
    drag.pos = clamp(drag.pos - d);
    const dt = Math.max(1, e.timeStamp - drag.t);
    drag.v = 0.7 * drag.v + 0.3 * (-d / dt);
    drag.t = e.timeStamp;
    if (pinned) scrollTo(0, scrollFor(drag.pos));
    else turn(drag.pos);
  });
  const release = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const { pos, v, t } = drag;
    drag = null;
    wheel.classList.remove('is-dragging');
    if (justDragged && e.type === 'pointerup') goTo(Math.round(pos + (e.timeStamp - t < 60 ? v * 220 : 0)));
    else onScroll();
  };
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);
  // The click that ends a drag is not a tap on a guide.
  wheel.addEventListener('click', (e) => {
    if (justDragged) { e.stopPropagation(); e.preventDefault(); justDragged = false; }
  }, true);

  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('wheel', stopGlide, { passive: true });
  addEventListener('touchstart', stopGlide, { passive: true });

  // Guide pages link back to #<guide file name>, so the wheel opens where you left it.
  function openHash() {
    const i = guides.findIndex((g) => `#${g.slug}` === location.hash);
    if (i < 0) return;
    if (pinned) scrollTo(0, scrollFor(i));
    else root.scrollIntoView();
    target = shown = i;
    draw();
  }

  let width = 0, height = 0;
  new ResizeObserver(() => {
    if (stage.clientWidth === width && stage.clientHeight === height) return;
    const keep = current;
    const inside = pinned && rawFromScroll() >= 0 && rawFromScroll() <= last;
    width = stage.clientWidth;
    height = stage.clientHeight;
    layout();
    if (inside && pinned) { scrollTo(0, scrollFor(keep)); target = shown = keep; draw(); }
  }).observe(stage);
  calm.addEventListener('change', layout);
  addEventListener('hashchange', openHash);
  layout();
  if (document.fonts) document.fonts.ready.then(layout);
  const entry = performance.getEntriesByType('navigation')[0];
  if (!entry || entry.type === 'navigate') openHash();
})();
