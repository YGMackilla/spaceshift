/* Volumetric light for the blue areas. Each area becomes a small room, ray-traced in one WebGL shader:
   the picture strips (or the CD) are solid objects at their real page positions, a lamp hangs behind them,
   and the haze is marched so they cut the light into beams. The photos and text stay ordinary HTML.
   Without WebGL, or on a device too slow for it, people see the CSS glow in style.css instead. */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const mouse = matchMedia('(hover: hover) and (pointer: fine)');
  const MAX_BOXES = 5;
  const BUDGET = 10; // milliseconds of drawing a frame may cost
  const LOWEST = 0.3; // share of full detail below which the plain CSS glow looks better

  const VERT = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }';
  // Units are CSS pixels: x right, y down, z towards the viewer. z = 0 is the page.
  const FRAG = `
precision highp float;
uniform vec2 uSize;      // area, px
uniform float uScale;    // canvas px per CSS px
uniform vec3 uCam, uLamp;
uniform float uWall, uFloor, uTime, uGain;
uniform vec4 uBox[${MAX_BOXES}];   // x0, y0, x1, y1 as seen on the page
uniform float uBoxZ[${MAX_BOXES}];
uniform vec4 uDisc;      // x, y, radius (0 = none), z
uniform vec4 uText;      // area kept dim enough for white text
const float THICK = 46.0;

float hash(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float h3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z);
}
// A flat shape on the page, pushed to depth z, keeps its place on screen if it is scaled about the camera.
vec2 lift(vec2 p, float z) { return uCam.xy + (p - uCam.xy) * (uCam.z - z) / uCam.z; }

float hitBox(vec3 o, vec3 d, vec4 b, float z, out vec3 n) {
  n = vec3(0.0);
  if (b.z <= b.x) return 1e6;
  vec3 lo = vec3(lift(b.xy, z), z - THICK), hi = vec3(lift(b.zw, z), z);
  vec3 a = (lo - o) / d, c = (hi - o) / d, mn = min(a, c), mx = max(a, c);
  float t0 = max(max(mn.x, mn.y), mn.z), t1 = min(min(mx.x, mx.y), mx.z);
  if (t0 > t1 || t1 < 0.0 || t0 < 0.0) return 1e6;
  n = -sign(d) * step(mn.yzx, mn.xyz) * step(mn.zxy, mn.xyz);
  return t0;
}
float hitDisc(vec3 o, vec3 d) {
  if (uDisc.z <= 0.0) return 1e6;
  float t = (uDisc.w - o.z) / d.z;
  if (t < 0.0) return 1e6;
  vec2 q = o.xy + d.xy * t - lift(uDisc.xy, uDisc.w);
  return length(q) < uDisc.z * (uCam.z - uDisc.w) / uCam.z ? t : 1e6;
}
float lit(vec3 p) {
  vec3 d = uLamp - p, n;
  for (int i = 0; i < ${MAX_BOXES}; i++) if (hitBox(p, d, uBox[i], uBoxZ[i], n) < 1.0) return 0.0;
  return hitDisc(p, d) < 1.0 ? 0.0 : 1.0;
}
// The lamp shines through uneven slats, which is what splits the haze into separate shafts.
float slats(vec3 p) {
  vec2 v = p.xy - uLamp.xy; float a = atan(v.y, v.x);
  float k = sin(a * 13.0 + uTime * 0.07) + 0.8 * sin(a * 29.0 - uTime * 0.05 + 1.7) + 0.5 * sin(a * 47.0 + 0.6);
  return 0.22 + 1.5 * smoothstep(-0.1, 1.5, k);
}
vec3 rainbow(float x) { return clamp(0.5 + 0.5 * cos(6.28318 * (x + vec3(0.0, 0.33, 0.67))), 0.0, 1.0); }

void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uScale - gl_FragCoord.y) / uScale;
  vec3 o = uCam, d = normalize(vec3(px, 0.0) - uCam), n = vec3(0.0, 0.0, 1.0), bn;
  float unit = max(uSize.x, 700.0);

  // What this pixel looks at
  float t = (-uWall - o.z) / d.z; int what = 0;
  float tf = d.y > 0.0 ? (uFloor - o.y) / d.y : 1e6;
  if (tf < t) { t = tf; what = 1; n = vec3(0.0, -1.0, 0.0); }
  for (int i = 0; i < ${MAX_BOXES}; i++) { float b = hitBox(o, d, uBox[i], uBoxZ[i], bn); if (b < t) { t = b; n = bn; what = bn.z > 0.5 ? 3 : 2; } }
  float dt = hitDisc(o, d); if (dt < t) { t = dt; what = 4; }
  vec3 p = o + d * t;

  // Light landing on it
  vec3 toLamp = uLamp - p; float dist = length(toLamp); toLamp /= dist;
  float fall = 1.0 / (1.0 + pow(dist / (0.55 * unit), 2.0));
  float sun = max(dot(n, toLamp), 0.0) * fall;
  if (sun > 0.0) sun *= lit(p + n * 1.5);
  vec3 col = vec3(0.0); float a = 1.0;
  if (what == 0) col = vec3(0.011, 0.045, 0.235) * (0.65 + 2.6 * sun);
  else if (what == 1) {
    col = vec3(0.012, 0.045, 0.23) * (0.55 + 4.2 * sun);
    vec3 r = reflect(d, n);                       // polished floor
    float m = 1e6; vec3 rn = vec3(0.0), q;
    for (int i = 0; i < ${MAX_BOXES}; i++) { float b = hitBox(p + n, r, uBox[i], uBoxZ[i], q); if (b < m) { m = b; rn = q; } }
    if (m < 1e5) col += (abs(rn.z) > 0.5 ? vec3(0.30, 0.34, 0.46) : vec3(0.34, 0.09, 0.80)) * 0.38 * exp(-m / (0.12 * unit));
    if (hitDisc(p + n, r) < 1e5) col += vec3(0.12, 0.14, 0.2);
  }
  else if (what == 2) col = vec3(0.24, 0.045, 0.62) * (0.42 + 2.2 * sun);
  else a = 0.0;                                   // the photo or CD underneath shows through

  if (what == 4) {                                // rainbow streaks stay with the lamp while the CD turns
    vec2 v = px - uDisc.xy; float r = length(v) / uDisc.z;
    vec2 l = normalize(uLamp.xy - uDisc.xy + 0.001);
    float c = abs(dot(v / max(length(v), 1.0), l));
    col += rainbow(r * 2.6 + c * 1.4) * pow(c, 30.0) * 0.16;
  }

  // March the haze between the eye and the surface
  float zNear = 0.32 * unit, t0 = max((zNear - o.z) / d.z, 0.0), len = max(t - t0, 0.0);
  const int STEPS = 22;
  float stepLen = len / float(STEPS), j = hash(gl_FragCoord.xy), fog = 0.0;
  for (int i = 0; i < STEPS; i++) {
    vec3 s = o + d * (t0 + (float(i) + j) * stepLen), w = uLamp - s;
    float r = length(w), c = dot(d, w / r);
    float phase = 0.35 + 0.65 / pow(1.36 - 1.2 * c, 1.5) * 0.35;
    float dens = 0.55 + 0.9 * noise(s * 5.0 / unit + vec3(uTime * 0.05, uTime * 0.03, 0.0));
    fog += lit(s) * slats(s) * phase * dens / (0.16 + pow(r / (0.6 * unit), 2.0));
  }
  float beam = fog * stepLen / unit * uGain;
  vec2 e = max(uText.xy - px, px - uText.zw);
  float words = 1.0 - smoothstep(6.0, 0.18 * unit, max(e.x, e.y));
  beam *= a > 0.5 ? 1.0 - 0.4 * words : 0.13;
  col += vec3(0.019, 0.075, 0.34) * beam + vec3(0.20, 0.27, 0.36) * pow(beam, 2.6) * 0.3 * (1.0 - words);

  col = 1.0 - exp(-col * 1.25);
  // Keep white text readable: hold brightness down where the words are.
  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(col, vec3(0.05, 0.135, 0.52), clamp(1.0 - 0.13 / max(lum, 1e-4), 0.0, 1.0) * words * a);
  lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col *= mix(1.0, min(1.0, 0.135 / max(lum, 1e-4)), words * a);
  col = pow(col, vec3(1.0 / 2.2)) + (j - 0.5) / 160.0 * a;
  // On a photo or the CD the colour is light added on top and the alpha is shade: they face away from the lamp.
  if (what == 3) a = 0.02 + 0.14 * smoothstep(0.35, 1.0, px.y / uSize.y);
  if (what == 4) a = 0.3;
  gl_FragColor = vec4(col, a);
}`;

  let tooSlow = false;
  function light(area, solids, textEl, before) {
    if (tooSlow) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'light';
    canvas.setAttribute('aria-hidden', 'true');
    const gl = canvas.getContext('webgl', { antialias: false, depth: false, premultipliedAlpha: true, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
    if (!gl) return;
    const prog = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s);
      gl.attachShader(prog, s);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const at = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    const u = {};
    for (const k of ['uSize', 'uScale', 'uCam', 'uLamp', 'uWall', 'uFloor', 'uTime', 'uGain', 'uBox', 'uBoxZ', 'uDisc', 'uText']) u[k] = gl.getUniformLocation(prog, k);

    // Time one real frame's worth of haze before showing anything.
    gl.uniform1fv(u.uBoxZ, new Float32Array(MAX_BOXES));
    gl.uniform2f(u.uSize, 1000, 700); gl.uniform1f(u.uScale, 0.16); gl.uniform3f(u.uCam, 500, 350, 950); gl.uniform3f(u.uLamp, 500, 90, -300);
    gl.uniform1f(u.uWall, 420); gl.uniform1f(u.uFloor, 700); gl.uniform1f(u.uGain, 1);
    gl.uniform4fv(u.uBox, new Float32Array(Array.from({ length: MAX_BOXES }, (_, i) => [420 + i * 110, 80, 510 + i * 110, 620]).flat()));
    canvas.width = 160; canvas.height = 112; gl.viewport(0, 0, 160, 112);
    const time = () => { const t = performance.now(); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); return performance.now() - t; };
    time(); // the first draw includes set-up
    const fullPixels = mouse.matches ? 8e5 : 4e5;
    const cost = (Math.min(time(), time()) * fullPixels) / (160 * 112);
    let quality = Math.min(1, BUDGET / cost);
    if (quality < LOWEST) { tooSlow = true; gl.getExtension('WEBGL_lose_context')?.loseContext(); return; }

    before(canvas);
    area.classList.add('is-lit');

    let seen = false, frame = 0, last = 0, busyUntil = 0, slow = 0, gone = false;
    const aim = { x: 0, y: 0 }, now = { x: calm.matches ? 0 : -1.2, y: 0 };
    const boxes = new Float32Array(MAX_BOXES * 4), depths = new Float32Array(MAX_BOXES);

    function draw(time) {
      const a = area.getBoundingClientRect(), w = a.width, h = a.height;
      if (!w || !h) return;
      // Beams are soft, so a budget of pixels is enough. Slow devices get a smaller one.
      const scale = Math.min(devicePixelRatio, 1.5, Math.sqrt(fullPixels * quality / (w * h)));
      const cw = Math.round(w * scale), ch = Math.round(h * scale);
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
      gl.viewport(0, 0, cw, ch);

      const s = solids(a), unit = Math.max(w, 700);
      boxes.fill(0);
      (s.boxes || []).forEach((b, i) => { boxes.set([b.left - a.left, b.top - a.top, b.right - a.left, b.bottom - a.top], i * 4); depths[i] = s.depth[i]; });
      let t = textEl.getBoundingClientRect();
      if (!t.width) t = textEl.querySelector('h1').getBoundingClientRect(); // phones: the hero text has no box of its own
      gl.uniform2f(u.uSize, w, h);
      gl.uniform1f(u.uScale, ch / h);
      gl.uniform3f(u.uCam, s.cam[0] + now.x * 0.06 * w, s.cam[1] + now.y * 0.05 * h, unit * 0.95);
      gl.uniform3f(u.uLamp, s.lamp[0] + now.x * 0.13 * w, s.lamp[1] + now.y * 0.12 * h, s.lamp[2]);
      gl.uniform1f(u.uWall, unit * 0.42);
      gl.uniform1f(u.uFloor, s.floor);
      gl.uniform1f(u.uTime, time / 1000);
      gl.uniform1f(u.uGain, s.gain);
      gl.uniform4fv(u.uBox, boxes);
      gl.uniform1fv(u.uBoxZ, depths);
      gl.uniform4fv(u.uDisc, s.disc || [0, 0, 0, 0]);
      gl.uniform4f(u.uText, t.left - a.left, t.top - a.top, t.right - a.left, t.bottom - a.top);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    function stop() { gone = true; area.classList.remove('is-lit'); canvas.remove(); }

    function tick(time) {
      frame = 0;
      if (!seen || gone || document.hidden) return;
      const gap = time - last;
      const moving = time < busyUntil || Math.abs(aim.x - now.x) + Math.abs(aim.y - now.y) > 0.004;
      // Moving: every frame. Idle: the haze drifts at 20 frames a second where there is a mouse, and rests on phones.
      if (moving || gap > 48) {
        if (moving && gap < 250) {
          slow += BUDGET < 100 && gap > 26 ? 1 : slow > 0 ? -1 : 0;
          if (slow > 8) { quality *= 0.6; slow = 0; if (quality < LOWEST) return stop(); }
        }
        const k = calm.matches ? 1 : 1 - Math.exp(-Math.max(0, Math.min(gap, 60)) / 420);
        now.x += (aim.x - now.x) * k; now.y += (aim.y - now.y) * k;
        last = time;
        draw(calm.matches ? 0 : time);
      }
      if (!calm.matches && (moving || mouse.matches)) frame = requestAnimationFrame(tick);
    }
    const wake = (ms = 250) => { busyUntil = Math.max(busyUntil, performance.now() + ms); if (!frame && !gone) frame = requestAnimationFrame(tick); };

    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(1800); }).observe(area);
    new ResizeObserver(() => wake()).observe(area);
    addEventListener('scroll', () => {
      if (!seen) return;
      if (!mouse.matches && !calm.matches) aim.x = Math.sin((scrollY / innerHeight) * 1.4) * 0.8; // no pointer: scrolling swings the lamp
      wake();
    }, { passive: true });
    document.addEventListener('visibilitychange', () => wake());
    if (mouse.matches && !calm.matches) addEventListener('pointermove', (e) => {
      if (!seen) return;
      aim.x = (e.clientX / innerWidth) * 2 - 1; aim.y = (e.clientY / innerHeight) * 2 - 1; wake();
    }, { passive: true });
    canvas.addEventListener('webglcontextlost', stop);
  }

  // Hero and guide tops: the strips stand in the room, the lamp hangs behind them.
  document.querySelectorAll('.hero, .guide-top').forEach((area) => {
    const strips = [...area.querySelectorAll('.slices span')], row = area.querySelector('.slices');
    if (!strips.length) return;
    light(area, (a) => {
      const r = row.getBoundingClientRect(), w = a.width, unit = Math.max(w, 700);
      return {
        boxes: strips.map((s) => s.getBoundingClientRect()),
        depth: [0.02, 0.1, -0.03, 0.07, 0].map((z) => z * unit),
        cam: [w / 2, a.height * 0.45],
        lamp: [r.left - a.left + r.width * 0.42, r.top - a.top + r.height * 0.1, -0.3 * unit],
        floor: r.bottom - a.top + 0.02 * unit,
        gain: 1,
      };
    }, area.querySelector('h1').parentElement, (c) => area.append(c));
  });

  // The wheel: the lamp is behind the CD, so light streams past its rim.
  const disc = document.querySelector('.gw-disc');
  if (disc) {
    const stage = disc.closest('.gw-stage');
    light(stage, (a) => {
      const b = disc.getBoundingClientRect(), r = disc.offsetWidth / 2, unit = Math.max(a.width, 700);
      const x = (b.left + b.right) / 2 - a.left, y = (b.top + b.bottom) / 2 - a.top;
      return {
        disc: [x, y, r, 0.05 * unit],
        cam: [a.width / 2, a.height / 2],
        lamp: [x + r * 0.5, y - r * 0.62, -0.26 * unit],
        floor: a.height * 1.12,
        gain: 1.2,
      };
    }, stage.querySelector('.gw-side'), (c) => disc.after(c));
  }
})();
