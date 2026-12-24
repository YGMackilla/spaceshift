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

  const guides = cards.map((card, i) => {
    const link = card.querySelector('h3 a');
    const img = card.querySelector('.card-photo img');
    const shop = card.querySelector('.card-meta a');
    const href = link.getAttribute('href');
    return {
      n: i + 1,
      href,
      slug: href.split('/').pop().replace('.html', ''),
      name: link.textContent,
      title: card.querySelector('.card-title').textContent,
      meta: `${card.dataset.category}, ${card.dataset.time}`,
      shop: shop && shop.href,
      photo: img.getAttribute('src'),
      small: img.dataset.small || img.getAttribute('src'),
    };
  });
  const last = guides.length - 1;
  const clamp = (v) => Math.min(last, Math.max(0, v));

  const arrow = (d) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const stage = root.querySelector('.gw-stage');
  stage.insertAdjacentHTML('afterbegin', `
    <div class="gw-wheel">
      <div class="gw-disc"><svg viewBox="-100 -100 200 200" fill="none" aria-hidden="true">
        <circle r="98.6" stroke="#fff" stroke-width="1.6"/>
        <circle r="96" stroke="#14162b" stroke-width="1.6" pathLength="150" stroke-dasharray=".12 .88" stroke-dashoffset=".06" opacity=".55"/>
        <circle r="95.4" stroke="#5b2a9e" stroke-width="3" pathLength="15" stroke-dasharray=".03 .97" stroke-dashoffset=".015"/>
        <circle r="70" stroke="#fff" stroke-width=".5" opacity=".7"/><circle r="84" stroke="#fff" stroke-width=".4" opacity=".6"/>
      </svg></div>
      <div class="gw-hub"><img alt=""><img alt=""></div>
      <div role="tablist" aria-label="Guides"></div>
    </div>`);
  root.querySelector('.gw-side').insertAdjacentHTML('beforeend', `
    <div class="gw-panel" id="gw-panel" role="tabpanel">
      <h3><a></a></h3>
      <p class="gw-title"></p>
      <p class="gw-meta"></p>
      <div class="gw-actions"><a class="btn gw-read">Read guide</a><a class="link gw-shop" target="_blank" rel="noopener noreferrer">Shop the fix</a></div>
    </div>
    <div class="gw-controls">
      <button class="gw-step" type="button" aria-label="Previous guide">${arrow('M21 12H3M10 5l-7 7 7 7')}</button>
      <span class="gw-count"></span>
      <button class="gw-step" type="button" aria-label="Next guide">${arrow('M3 12h18M14 5l7 7-7 7')}</button>
      <button class="gw-spin" type="button">Surprise me</button>
    </div>`);

  const $ = (s) => root.querySelector(s);
  const wheel = $('.gw-wheel'), disc = $('.gw-disc'), hub = $('.gw-hub'), panel = $('.gw-panel');
  const [prev, next] = root.querySelectorAll('.gw-step');
  const tiles = guides.map((g, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'gw-tile';
    b.id = `gw-tab-${i}`;
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', 'gw-panel');
    b.setAttribute('aria-label', `Guide ${g.n}: ${g.name}`);
    const img = new Image();
    img.alt = '';
    img.draggable = false;
    img.src = g.small;
    b.append(img);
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

    let discR, tile;
    if (phone.matches) {
      const side = $('.gw-side');
      const top = side.offsetTop + side.offsetHeight;
      discR = Math.min(520, Math.max(330, w * 0.92));
      tile = discR * 0.31;
      geo = { cx: w / 2, cy: top + 16 + discR, r: discR * 0.77, base: -90 };
    } else {
      discR = Math.min(h * 0.66, w * 0.37);
      tile = discR * 0.29;
      geo = { cx: w * 0.21, cy: h / 2, r: discR * 0.775, base: 0 };
    }
    root.style.setProperty('--gw-tile', `${Math.round(tile)}px`);
    disc.style.width = disc.style.height = `${discR * 2}px`;
    disc.style.margin = `${-discR}px 0 0 ${-discR}px`;
    const hubR = geo.r - tile * 0.8;
    hub.style.width = hub.style.height = `${hubR * 2}px`;
    hub.style.transform = `translate(${geo.cx - hubR}px, ${geo.cy - hubR}px)`;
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
    link.textContent = g.name;
    link.href = $('.gw-read').href = g.href;
    $('.gw-title').textContent = g.title;
    showPhoto(g.photo);
    $('.gw-shop').hidden = !g.shop;
    if (g.shop) $('.gw-shop').href = g.shop;
    $('.gw-count').textContent = `${g.n} of ${guides.length}`;
    prev.disabled = i === 0;
    next.disabled = i === last;
    // A small click under the thumb where the phone supports it.
    if (!first && drag && navigator.vibrate) navigator.vibrate(6);
  }

  // Two stacked pictures cross-fade; wait for a pause so a fast spin doesn't load every photo.
  const [shotA, shotB] = hub.children;
  let shot = 0, wait = 0;
  function showPhoto(src) {
    clearTimeout(wait);
    wait = setTimeout(async () => {
      const img = shot ? shotA : shotB;
      img.src = src;
      try { await img.decode(); } catch { return; }
      if (guides[current].photo !== src) return;
      shot = 1 - shot;
      shotA.classList.toggle('is-on', !shot);
      shotB.classList.toggle('is-on', Boolean(shot));
    }, 90);
  }

  function tick(now) {
    const dt = Math.max(0, Math.min(50, now - before)); // a frame can be stamped before the turn that asked for it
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
  $('.gw-spin').addEventListener('click', () => {
    const far = guides.map((_, i) => i).filter((i) => Math.abs(i - current) >= Math.min(4, Math.ceil(last / 2)));
    if (far.length) goTo(far[Math.floor(Math.random() * far.length)], 1500);
  });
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
