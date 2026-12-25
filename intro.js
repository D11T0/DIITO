/* The opening. DIITO II hops in from the left and DIITO O from the right, with color rising behind them like a mirage. They wait for a tap, or go on
   by themselves (browsers only allow sound after a tap). They look at each other, jump, and melt into letters in the air: II's two halves become the II,
   O's outline becomes the O, and D and T slide out in between. The dark turns white and the letters black, they puff up, and with a pop one clean ring
   of color opens up onto the app. A tap after that goes straight to the pop. A slow phone draws the light in bigger pixels, and one without WebGL
   gets everything on plain black and white. */
// MOZOW's two mascots, also used by the title in head.js. '#' is black, 'w' is white, '.' is nothing. gaze gives the rows with the eyes closed ('z') or looking left or right
const DIITOS = (() => {
  const ears = n => Array(n), II = [
    '...####....####...', ...ears(8).fill('..#wwww#..#wwww#..'), '..#ww########ww#..', '..#wwwwwwwwwwww#..', '.#wwwwwwwwwwwwww#.', '.#wwwwwwwwwwwwww#.', '.#wwww##ww##wwww#.', '.#wwww##ww##wwww#.', '.#wwww##ww##wwww#.', '.#wwww##ww##wwww#.', '#wwwww##ww##wwwww#', '#wwwww##ww##wwwww#', '#wwwwwwwwwwwwwwww#', '#ww#wwwwwwwwww#ww#', '#ww#wwwwwwwwww#ww#', '#ww#wwwwwwwwww#ww#', '#ww#ww######ww#ww#', '#ww#www#..#www#ww#', '####www#..#www####', '...#www#..#www#...', '...#www#..#www#...', '...#www#..#www#...', '...#www#..#www#...', '....###....###....'];
  const O = [
    '...####....####...', ...ears(8).fill('..######..######..'), '..###wwwwwwww###..', '..##############..', '.################.', '.######wwww######.', '.####wwwwwwww####.', '.####ww####ww####.', '.###ww######ww###.', '####ww######ww####', '####ww######ww####', '#####ww####ww#####', '#####wwwwwwww#####', '#######wwww#######', '##################', '###.##########.###', '###.##########.###', '###.##wwwwww##.###', '###.####..####.###', '.##.####..####.##.', '....####..####....', '....####..####....', '....####..####....', '....####..####....'];
  return { II, O, gaze: (kind, look) => kind.map((r, j) => !look ? r : kind === O ? (j < 12 || j > 20 ? r : look === 'z' ? (j === 16 || j === 17 ? '####wwwwwwwwww####' : r.replace(/w/g, '#')) : look === '<' ? r.replace(/#(w.*w)/, '$1#') : r.replace(/(w.*w)#/, '#$1')) : j < 13 || j > 18 ? r : look === 'z' ? (j < 17 ? r.replace(/w##/g, 'www') : r) : look === '<' ? r.replace(/w(##ww##)/, '$1w') : r.replace(/(##ww##)w/, 'w$1')) };
})();
// on an iPhone's home screen, the system says the page is one status bar shorter than the screen, which leaves a strip at the bottom. This takes the whole screen
const whole = () => { const s = document.documentElement.style, gap = screen.height - innerHeight; if (!navigator.standalone) return; if (innerWidth < innerHeight && gap >= 0 && gap <= 70) { s.setProperty('--full', screen.height + 'px'); s.setProperty('--gap', gap + 'px'); } else if (innerWidth > innerHeight) { s.removeProperty('--full'); s.removeProperty('--gap'); } };
whole(); addEventListener('resize', whole);
const Intro = (() => {
  const box = document.querySelector('#intro'); if (!box) return {};
  const [gc, cv] = box.querySelectorAll('canvas'), x = cv.getContext('2d'), [tap, ...say] = box.querySelectorAll('b'), line = box.querySelector('p'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const FALL = 1180, PALE = 3350, OUT = 4250, END = OUT + 1050, HERE = 1250, NAP = 3200, PI = Math.PI * 2, { sin, cos, min, max, round } = Math;
  const mix = (a, b, u) => a + (b - a) * u, cl = u => max(0, min(1, u)), at = (t, a, b) => cl((t - a) / (b - a)), soft = u => u * u * (3 - 2 * u), glide = u => 1 - (1 - u) ** 4;
  const land = u => u >= 1 ? 1 : 1 - (1 - u) ** 4 + .07 * sin(u * 11) * (1 - u); // goes a little past, then settles
  /* the letters are single lines, 4 thick, on a stage with 0,0 in its middle. II sits dead center, D weighs as much on the left as T and O on the right */
  const path = (...p) => { const n = 144, e = p.slice(1).map((b, i) => Math.hypot(b[0] - p[i][0], b[1] - p[i][1])), all = e.reduce((a, b) => a + b), o = [p[0]]; let left = n; e.forEach((l, i) => { const k = i === e.length - 1 ? left : round(n * l / all); left -= k; for (let j = 1; j <= k; j++) o.push([mix(p[i][0], p[i + 1][0], j / k), mix(p[i][1], p[i + 1][1], j / k)]); }); return o; };
  const ring = (l, r) => { const m = (l + r) / 2; return path([m, -6], [r - 2, -6], [r - 2, 6], [l + 2, 6], [l + 2, -6], [m, -6]); };
  const D = ring(-36, -10), T = path([10, -6], [22, -6], [16, -6], [16, 8]);
  // where every point of a line starts and how long it waits. The side that leads goes first, so the letter stretches as it travels
  const lines = [
    [D, g => [-4, g[1] * 1.33], g => 420 + (g[0] + 36) * 11],
    [T, g => [4, g[1]], g => 560 + (22 - g[0]) * 14 + (g[1] + 6) * 9]];
  // each mascot as rows of a left and a right half. While it melts, every row slides from its place in the body to its place in the letter
  const PX = 1.5, wide = (k, f) => k.map(r => [[0, 9], [9, 18]].map(([a, b]) => { let l = -1, e = -1; for (let i = a; i < b; i++) if (f(r[i])) { if (l < 0) l = i; e = i + 1; } return [l, e]; }));
  const fat = (() => { const k = DIITOS.O, on = (j, i) => k[j] && k[j][i] && k[j][i] !== '.', o = []; for (let j = -1; j <= k.length; j++) o.push([[-1, 9], [9, 19]].map(([a, b]) => { let l = 99, e = 99; for (let i = a; i < b; i++) if ([-1, 0, 1].some(q => [-1, 0, 1].some(w => on(j + q, i + w)))) { if (l === 99) l = i; e = i + 1; } return [l, e]; })); return o; })();
  const WHITE = wide(DIITOS.II, c => c === 'w').map((r, j) => r.map((q, n) => q[0] < 0 ? wide([DIITOS.II[j]], c => c !== '.')[0][n] : q)), BODY = wide(DIITOS.O, c => c !== '.');

  // the light. First every point looks down for the lines below it, and how far away they are picks its color. In the burst it looks toward the middle instead
  const NOTE = `precision highp float; uniform sampler2D m; uniform vec2 r, h; uniform float u, t, g, a, n, b, e;
    vec3 hue(float k) {
      k *= 7.; vec3 q = mix(vec3(1., .10, .16), vec3(1., .38, .02), clamp(k, 0., 1.)); q = mix(q, vec3(1., .80, .05), clamp(k - 1., 0., 1.)); q = mix(q, vec3(.12, .92, .38), clamp(k - 2., 0., 1.));
      q = mix(q, vec3(0., .78, 1.), clamp(k - 3., 0., 1.)); q = mix(q, vec3(.14, .30, 1.), clamp(k - 4., 0., 1.)); q = mix(q, vec3(.56, .16, 1.), clamp(k - 5., 0., 1.)); return mix(q, vec3(1., .20, .78), clamp(k - 6., 0., 1.));
    }
    void main() {
      vec2 f = vec2(gl_FragCoord.x, r.y - gl_FragCoord.y), p = f - h, s; vec3 l = vec3(0); float c = 0., k, w, j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
      if (b > 0.) { // one ring of color, its inside open to the app
        float d = length(p) / length(h), o = 1.3 * pow(b, 1.7), q = (d - o) / (.42 * smoothstep(0., .4, b) + .001), v = smoothstep(0., 2. / length(h) , d - o);
        l = mix(hue(clamp(q * 1.05, 0., 1.)), vec3(1), smoothstep(.72, 1., q)); gl_FragColor = vec4(l, 1) * v; return;
      }
      for (int i = 0; i < 72; i++) {
        k = (float(i) + j) / 72.; float y = p.y / u;
        s.x = p.x / (1. + k * .25) + u * k * (5. * sin(y * .085 + t * 1.8 + k * 3.) + 1.8 * sin(y * .31 - t * 2.6 + k * 5.)); s.y = p.y + u * k * g;
        w = texture2D(m, (s + h) / r).a * (1. - k * .55) * smoothstep(1., .72, k) * exp(-c * e); l += w * hue(clamp(k * 1.12, 0., 1.)); c += w;
      }
      l = l / max(c, .001); float v = mix(1. - exp(-c * (g + 10.) / 240.), min(c * 1.6, 1.) * .9, e) * a; gl_FragColor = vec4(mix(vec3(n), l, v) + (j - .5) / 120., 1);
    }`;
  const mk = document.createElement('canvas'), mx = mk.getContext('2d'), un = {}; let gl, dirty = true, fine = 1, beat = 0;
  function light() {
    try {
      gl = gc.getContext('webgl', { antialias: false, depth: false, powerPreference: 'high-performance' }); if (!gl) return;
      const pr = gl.createProgram(); for (const [k, c] of [[gl.VERTEX_SHADER, 'attribute vec2 p; void main() { gl_Position = vec4(p, 0, 1); }'], [gl.FRAGMENT_SHADER, NOTE]]) { const o = gl.createShader(k); gl.shaderSource(o, c); gl.compileShader(o); gl.attachShader(pr, o); }
      gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.log('intro light', gl.getProgramInfoLog(pr)); gl = null; return; }
      gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const p = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      for (const k of 'r h u t g a n b e'.split(' ')) un[k] = gl.getUniformLocation(pr, k); gc.addEventListener('webglcontextlost', () => { gl = null; });
    } catch { gl = null; }
  }

  /* the sounds, all made here: two blips as the eyes open, a small question to each side, a slide for each letter, a plink for each word,
     a bubble blowing up, and the pop. Each one is [when, play] */
  let au, mouth, cue = 0;
  function note(c, out, w, f, len, { to = f, type = 'sine', vol = .3, wob = 0, pan = 0, rise = .012 } = {}) {
    const o = c.createOscillator(), g = c.createGain(), p = c.createStereoPanner ? c.createStereoPanner() : c.createGain(); o.type = type; o.frequency.setValueAtTime(f, w); o.frequency.exponentialRampToValueAtTime(to, w + len * .8);
    if (wob) { const v = c.createOscillator(), d = c.createGain(); v.frequency.value = 11; d.gain.value = f * wob; v.connect(d).connect(o.frequency); v.start(w); v.stop(w + len); }
    g.gain.setValueAtTime(.0001, w); g.gain.exponentialRampToValueAtTime(vol, w + rise); g.gain.exponentialRampToValueAtTime(.0001, w + len); if (p.pan) p.pan.value = pan; o.connect(g).connect(p).connect(out); o.start(w); o.stop(w + len + .02);
  }
  const plink = (f, pan) => (c, o, w) => { note(c, o, w, f, .45, { vol: .22, pan, rise: .004 }); note(c, o, w, f * 4, .09, { vol: .07, pan, rise: .003 }); };
  function pop(c, o, w) {
    const n = c.createBuffer(1, c.sampleRate * .09 | 0, c.sampleRate), d = n.getChannelData(0), s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 5;
    s.buffer = n; f.type = 'bandpass'; f.frequency.setValueAtTime(2600, w); f.frequency.exponentialRampToValueAtTime(700, w + .07); f.Q.value = .8; g.gain.value = 1.5; s.connect(f).connect(g).connect(o); s.start(w);
    note(c, o, w, 1150, .085, { to: 170, vol: .85, rise: .002 }); note(c, o, w + .055, 520, .05, { to: 1300, vol: .16, rise: .004 }); // the snap, and the little wet click after it
    [1047, 1319, 1568, 2093].forEach((h, i) => note(c, o, w + .1 + i * .055, h, .5, { vol: .07, rise: .004, pan: i % 2 ? .5 : -.5 }));
  }
  const cues = [
    [60, (c, o, w) => { note(c, o, w, 330, .11, { to: 720, vol: .26, pan: -.2 }); note(c, o, w + .09, 440, .13, { to: 960, vol: .26, pan: .2 }); }],
    [300, (c, o, w) => { note(c, o, w, 370, .24, { to: 300, type: 'triangle', vol: .3, wob: .05, pan: -.6 }); }],
    [520, (c, o, w) => { note(c, o, w, 330, .3, { to: 560, type: 'triangle', vol: .3, wob: .06, pan: .6 }); }],
    [880, (c, o, w) => note(c, o, w, 240, .26, { to: 900, vol: .22, rise: .02 })],
    [FALL, (c, o, w) => note(c, o, w, 260, .42, { to: 780, vol: .24, wob: .03, pan: .5 })], [FALL + 420, (c, o, w) => note(c, o, w, 220, .4, { to: 620, vol: .22, wob: .03, pan: -.6 })], [FALL + 600, (c, o, w) => note(c, o, w, 330, .36, { to: 930, vol: .2, wob: .03, pan: .2 })],
    [FALL + 1170, plink(784, -.5)], [FALL + 1280, plink(659, 0)], [FALL + 1390, plink(1047, .5)],
    [PALE + 420, (c, o, w) => note(c, o, w, 150, .56, { to: 520, type: 'triangle', vol: .24, wob: .035, rise: .3 })], [OUT, pop]];
  const room = c => { const g = c.createGain(), f = c.createBiquadFilter(), k = c.createDynamicsCompressor(); g.gain.value = .5; f.type = 'lowpass'; f.frequency.value = 7000; g.connect(f).connect(k).connect(c.destination); return g; };
  if (!calm) try { au = new (window.AudioContext || window.webkitAudioContext)(); mouth = room(au); } catch { au = null; }
  const heard = () => au && au.state === 'running';

  let wake = NAP, doze = calm ? NAP + 1 : 0, t = 0, last = 0, done = false, U, ex = 58, ey = 100, C = 2; // U: one stage unit in real pixels, C: how many drawn pixels it gets
  function size() {
    const d = min(devicePixelRatio || 1, 3), W = innerWidth * d, V = (box.clientHeight || innerHeight) * d; U = 2 * max(1, round(min(W, 540 * d, V * 1.1) / 116 / 2)); ex = W / U / 2; ey = V / U / 2;
    cv.width = 2 * Math.ceil(ex * C); cv.height = 2 * Math.ceil(ey * C); cv.style.cssText = `width:${cv.width * U / C / d}px;height:${cv.height * U / C / d}px;left:${(W - cv.width * U / C) / 2 / d}px;top:${(V - cv.height * U / C) / 2 / d}px`;
    const G = min(1 / d, Math.sqrt(420000 / (W * V))) * fine; gc.width = mk.width = round(W * G); gc.height = mk.height = round(V * G); if (gl) gl.viewport(0, 0, gc.width, gc.height); dirty = true;
line.style.top = (V / 2 + 13 * U) / d + 'px'; line.style.fontSize = U * 8 / d + 'px';
  }
  const pen = (p, a, b, w) => { x.lineWidth = w; x.beginPath(); for (let i = max(0, a); i <= b; i++) x.lineTo(p[i][0], p[i][1]); x.stroke(); };
  const puff = s => calm ? 1 : 1 + .16 * at(s, PALE + 480, OUT) ** 2;
  function rope([goal, from, wait], s) {
    if (calm || s > FALL + 400) pen(calm ? goal : goal.map((g, i) => { const a = from(g, i, goal.length - 1), m = land(at(s, FALL + wait(g), FALL + wait(g) + 720)); return [mix(a[0], g[0], m), mix(a[1], g[1], m)]; }), 0, goal.length - 1, 4);
  }
  const half = v => round(v * 2) / 2, slab = (l, u, r, b) => { l = half(l); r = half(r); if (r > l && b > u) x.fillRect(l, u, r - l, b - u); };
  function pair(s, tone) {
    const done = calm || s > FALL + 1300; if (done) { for (const i of [-6, 2]) x.fillRect(i, -8, 4, 16); x.beginPath(); x.rect(24, -8, 12, 16); x.rect(28, -4, 4, 8); x.fill('evenodd'); return; }
    const walk = late => { const u = at(doze, 60 + late, 960 + late); return [1 - glide(u) * .35 - .65 * u, -7 * Math.abs(sin(u * 3 * Math.PI)) * (1 - u * .35)]; };
    const jump = -11 * sin(Math.PI * at(s, 860, 1560)), dip = sin(Math.PI * at(s, 700, 880)) * .1, idle = doze > HERE && s < 60, look = n => s > 80 && s < 640 ? '><'[n] : (doze > HERE && (doze + n * 500) % 1700 < 130 && s < 600) || (s > 690 && s < 800) ? 'z' : '';
    const m = (j, n, w = 0) => land(at(s, FALL + w + j / n * 160, FALL + w + 700 + j / n * 160)), fade = 1 - at(s, FALL - 20, FALL + 260);
    [0, 1].forEach(n => { // 0 is II, 1 is O
      const rows = DIITOS.gaze(n ? DIITOS.O : DIITOS.II, look(n)), N = rows.length, [away, hop] = walk(n * 140), cx = (n ? 17 : -17) + half((n ? 1 : -1) * away * (ex + 6)), sy = 1 - dip - (idle ? .018 * (1 + sin(doze / 300 + n * 2)) : 0), foot = 26 + half(hop + jump), px = i => cx + (i - 9) * PX, py = j => foot + (j - N) * PX * sy;
      const strip = (list, first, L, R, top, tall, w) => list.forEach((r, k) => { const j = k + first, e = m(k, list.length, w), edge = k => half(mix(py(k + first), top + tall * k / list.length, m(k, list.length, w))), y = edge(k), y2 = edge(k + 1); r.forEach((q, i) => { if (q[0] < 0 && !i && !first || q[0] === 99) return; const [a, b] = i ? R : L; if (q[0] >= 0 || first) slab(mix(px(q[0]), a, e), y, mix(px(q[1]), b, e), y2); }); });
      const bits = (c, f) => { x.fillStyle = c; x.globalAlpha = fade; if (fade > 0) rows.forEach((r, j) => { const e = m(j, N, n * 60); for (let i = 0; i < 18; i++) if (f(r[i])) { const a = i; while (i < 17 && f(r[i + 1])) i++; slab(mix(px(a), n ? 30 + (a - 9) * .3 : (a - 9) * .6, e), half(mix(py(j), -8 + 16 * j / N, e)), mix(px(i + 1), n ? 30 + (i - 8) * .3 : (i - 8) * .6, e), half(mix(py(j + 1), -8 + 16 * (j + 1) / N, m(j + 1, N, n * 60)))); } }); x.globalAlpha = 1; x.fillStyle = tone; };
      if (!n) { strip(WHITE, 0, [-6, -2], [2, 6], -8, 16, 0); bits('#000', c => c === '#'); return; }
      strip(fat, -1, [24, 30], [30, 36], -8, 16, 60); x.globalCompositeOperation = 'destination-out'; strip(BODY, 0, [28, 30], [30, 32], -4, 8, 60); x.globalCompositeOperation = 'source-over';
      const g = 1 - at(s, FALL + 60, FALL + 620); if (g > 0) { x.globalAlpha = g; x.fillStyle = '#000'; strip(BODY, 0, [28, 30], [30, 32], -4, 8, 60); x.globalAlpha = 1; } bits('#fff', c => c === 'w');
    });
  }
  function draw() {
    const s = min(t, OUT), pale = soft(at(t, PALE, PALE + 520)), back = round(255 * pale); document.documentElement.style.background = `rgb(${back},${back},${back})`; const go = at(t, OUT, END), b = calm ? 0 : go, ink = round(255 * (1 - soft(at(t, PALE + 90, PALE + 560)))), tone = `rgb(${ink},${ink},${ink})`;
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height);
    if (!gl) { const n = round(255 * pale); gc.style.background = `rgb(${n},${n},${n})`; box.style.opacity = 1 - go; }
    if (calm) box.style.opacity = 1 - go;
    { const z = puff(s) * C; x.setTransform(z, 0, 0, z, cv.width / 2, cv.height / 2); x.fillStyle = x.strokeStyle = tone; x.lineJoin = 'miter'; x.miterLimit = 3; for (const l of lines) rope(l, s); pair(s, tone); if (b) { x.setTransform(C, 0, 0, C, cv.width / 2, cv.height / 2); x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(0, 0, Math.hypot(ex, ey) * (1.3 * b ** 1.7 + .3 * soft(cl(b / .4))), 0, PI); x.fill(); x.globalCompositeOperation = 'source-over'; } }
    if (gl) glow(s, pale, b);
    tap.style.opacity = calm ? 0 : at(doze, HERE, HERE + 400) * (.65 + .35 * cos(doze / 260)) * (1 - at(t, 0, 120));
    say.forEach((e, i) => { const w = calm ? 1 : glide(at(s, FALL + 1150 + i * 110, FALL + 1650 + i * 110)); e.style.color = tone; e.style.opacity = cl(w * 1.3) * (1 - cl(b * 9)); e.style.transform = `translateY(${(1 - w) * 60}%)`; });
  }
  function glow(s, pale, b) {
    const k = gc.width / cv.width * (cv.width * U / C) / (innerWidth * min(devicePixelRatio || 1, 3)); // drawn pixels to light pixels
    if (!b) { const w = cv.width * k, h = cv.height * k; mx.clearRect(0, 0, mk.width, mk.height); mx.drawImage(cv, (mk.width - w) / 2, (mk.height - h) / 2, w, h); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mk); dirty = false; }
    const up = calm ? 1 : soft(at(s, FALL + 500, FALL + 1500)), back = soft(at(s, PALE - 60, PALE + 420));
    gl.uniform2f(un.r, gc.width, gc.height); gl.uniform2f(un.h, gc.width / 2, gc.height / 2); gl.uniform1f(un.u, C * k); gl.uniform1f(un.t, calm ? 1 : doze / 1000);
    gl.uniform1f(un.g, mix(mix(46, ey * .92, up), 3, back)); gl.uniform1f(un.a, (calm ? 1 : at(doze, 250, 1300)) * (1 - back)); gl.uniform1f(un.n, pale); gl.uniform1f(un.e, calm ? 0 : 1 - soft(at(s, FALL, FALL + 700))); gl.uniform1f(un.b, b); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function finish() { if (done) return; done = true; if (au) setTimeout(() => au.close().catch(() => {}), 1200); document.documentElement.style.background = ''; removeEventListener('resize', size); box.remove(); }
  function tick(ms) {
    if (done) return; requestAnimationFrame(tick);
    if (last) { beat = beat * .8 + min(ms - last, 90) * .2; if (beat > 42 && fine > .4 && doze > 500 && t < PALE) { fine *= .6; beat = 0; size(); } } // a slow phone drops no part of it
    const dt = last ? min(ms - last, 50) : 0; last = ms; doze += dt; if (t || doze > wake || (heard() && doze > HERE)) t += dt;
    for (; cue < cues.length && t && t >= cues[cue][0]; cue++) if (heard()) cues[cue][1](au, mouth, au.currentTime + .01);
    if (t >= END) return finish(); draw();
  }
  const skip = () => { if (t < OUT) { t = OUT; cue = cues.length - 1; dirty = true; draw(); } };
  const poke = () => { if (au && !heard()) au.resume().catch(() => {}); if (t) skip(); else { wake = min(wake, max(doze, HERE) + 250); } }; // the first tap wakes it, the next one skips
  if (calm) t = FALL; light(); size(); draw(); addEventListener('resize', size); box.addEventListener('click', poke); requestAnimationFrame(tick);
  return { cues, room, END, skip, finish, hold: ms => { done = true; t = ms; doze = 1300 + ms; dirty = true; draw(); }, still: ms => { done = true; t = 0; doze = ms; dirty = true; draw(); } };
})();
