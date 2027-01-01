/* The opening. DIITO O and DIITO II float around the screen until somebody taps, because phones allow sound only after a tap. The tap starts about four and a half seconds in
   black and white: the two glide to the middle and the screen splits, black behind II and white behind O. They race around each other twice, wide and then close, and the split whirls
   with them into a spiral, with one thin line of rainbow where black meets white. They bump, the title unfolds between them, the split slides away, and the title hops to its real
   place at the top of the app. Both mascots are always whole and always on the screen. A second tap goes straight to the end. */
// MOZOW's two mascots, also used by the title in head.js. '#' is black, 'w' is white, '.' is nothing. The O and the II on them are always whole: they never close or change shape. gaze only moves them one square to the left or the right
const DIITOS = (() => {
  const ears = n => Array(n), II = [
    '..######..######..', ...ears(8).fill('..#wwww#..#wwww#..'), '..#ww########ww#..', '..#wwwwwwwwwwww#..', '.#wwwwwwwwwwwwww#.', '.#wwwwwwwwwwwwww#.', '.#wwww##ww##wwww#.', '.#wwww##ww##wwww#.', '.#wwww##ww##wwww#.', '.#wwww##ww##wwww#.', '#wwwww##ww##wwwww#', '#wwwww##ww##wwwww#', '#wwwwwwwwwwwwwwww#', '#ww#wwwwwwwwww#ww#', '#ww#wwwwwwwwww#ww#', '#ww#wwwwwwwwww#ww#', '#ww#ww######ww#ww#', '#ww#www#..#www#ww#', '####www#..#www####', '...#www#..#www#...', '...#www#..#www#...', '...#www#..#www#...', '...#www#..#www#...', '....###....###....'];
  const O = [
    '..######..######..', ...ears(8).fill('..######..######..'), '..###wwwwwwww###..', '..##############..', '.################.', '.######wwww######.', '.####wwwwwwww####.', '.####ww####ww####.', '.###ww######ww###.', '####ww######ww####', '####ww######ww####', '#####ww####ww#####', '#####wwwwwwww#####', '#######wwww#######', '##################', '###.##########.###', '###.##########.###', '###.##wwwwww##.###', '###.####..####.###', '.##.####..####.##.', '....####..####....', '....####..####....', '....####..####....', '....####..####....'];
  const gaze = (kind, look) => kind.map((r, j) => kind === O ? (j < 12 || j > 20 ? r : look === '<' ? r.replace(/#(w.*w)/, '$1#') : look === '>' ? r.replace(/(w.*w)#/, '#$1') : r) : j < 13 || j > 18 ? r : look === '<' ? r.replace(/w(##ww##)/, '$1w') : look === '>' ? r.replace(/(##ww##)w/, 'w$1') : r);
  /* How the two move: a few strong drawings, each held for a tenth of a second, made out of the one MOZOW drew. duck and long: rows taken out of the legs or put in. ears: the
     same for the ears, which hang behind. apart: feet to the sides. lift: one foot, or both, off the ground. The arms never move. lean: the whole body goes sideways in one piece, and the ears a little further. rot: falls over */
  const POSE = { dip: { duck: 1 }, low: { duck: 3, apart: 1, ears: 1 }, squat: { duck: 4, apart: 2, ears: 2 }, tall: { long: 1, ears: -1 }, up: { long: 2, ears: 1 }, air: { lift: 'lr', apart: 2, ears: -1 }, fall: { ears: -3, apart: 1 }, stepL: { duck: 1, lift: 'l', lean: 2, apart: 1 }, stepR: { duck: 1, lift: 'r', lean: -2, apart: 1 }, pull: { lean: -4, duck: 2, apart: 1 }, flat: { rot: Math.PI / 2 } }, PAD = 5;
  const shapes = {}, shape = (kind, look = '', name = '') => shapes[(kind === O) + look + '/' + name] ??= (() => {
    const p = POSE[name]; if (!p) return gaze(kind, look); const W = 18 + 2 * PAD, G = gaze(kind, look).map(q => [...'.'.repeat(PAD) + q + '.'.repeat(PAD)]), leg = kind === II ? 26 : 27, C = PAD + 9;
    if (p.lean) G.forEach((q, j) => { const n = j < 9 ? p.lean : j < leg ? Math.round(p.lean / 2) : 0; for (let k = 0; k < Math.abs(n); k++) { if (n > 0) { q.pop(); q.unshift('.'); } else { q.shift(); q.push('.'); } } });
    for (const side of [0, 1]) { // each leg on its own
      const from = side ? C : 0, to = side ? W : C, L = G.slice(leg).map(q => q.slice(from, to)); if ((p.lift || '').includes(side ? 'r' : 'l')) { L.splice(0, 2); L.push(Array(to - from).fill('.'), Array(to - from).fill('.')); }
      L.forEach((q, j) => { for (let k = 0; k < (p.apart || 0); k++) { if (side) { q.pop(); q.unshift('.'); } else { q.shift(); q.push('.'); } } for (let i = 0; i < q.length; i++) G[leg + j][from + i] = q[i]; });
    }
    if (p.duck) G.splice(leg, p.duck); if (p.long) for (let k = 0; k < p.long; k++) G.splice(leg, 0, [...G[leg]]); if (p.ears > 0) G.splice(2, p.ears); else for (let k = 0; k < -(p.ears || 0); k++) G.splice(2, 0, [...G[2]]);
    if (p.rot) { // turned over square by square
      const h = G.length, c = Math.cos(p.rot), z = Math.sin(p.rot), N = 38, out = Array.from({ length: N }, (_, y) => Array.from({ length: N }, (_, x) => { const a = x - (N - 1) / 2, b = y - (N - 1) / 2; return (G[Math.round(-a * z + b * c + (h - 1) / 2)] || [])[Math.round(a * c + b * z + (W - 1) / 2)] || '.'; })); while (!/[#w]/.test(out[out.length - 1].join(''))) out.pop(); while (!/[#w]/.test(out[0].join(''))) out.shift(); return out.map(q => q.join(''));
    }
    return G.map(q => q.join(''));
  })();
  // what they do, as drawings and how far off the ground, in their own pixels. t: how long they have been at it
  const CELS = { idle: [['low', 0], ['dip', 0], ['tall', 0], ['tall', -1], ['', 0], ['dip', 0]], walk: [['stepL', 0], ['tall', -3], ['stepR', 0], ['tall', -3]], hop: [['squat', 0], ['up', -3], ['air', -10], ['air', -12], ['fall', -7], ['low', 0]], dance: [['stepL', -2], ['low', 0], ['stepR', -2], ['low', 0]], swim: [['stepL', 0], ['stepL', 0], ['tall', 0], ['stepR', 0], ['stepR', 0], ['tall', 0]] }, cel = (does, t, ms = 100) => CELS[does][Math.floor(Math.max(0, t) / ms) % CELS[does].length];
  // the OMIIN, eleven squares across. s: how big one is, f: which of its eight drawings, C: five colors from its dark edge to its glint
  const FACE = ['...00000...', '.003333200.', '.032222210.', '03224222210', '03242112210', '03221132210', '03221332210', '03222222210', '.022222110.', '.002111100.', '...00000...'], TURN = [5, 5, 4, 3, 1, 3, 4, 5];
  const coin = (x, X, Y, s, f, C) => { // a narrow coin is the round one with columns left out, and its edge shows on one side
    const half = TURN[f], thick = half < 5 && half > 1 ? (f < 4 ? 1 : -1) : 0, put = (i, j, c) => { x.fillStyle = C[c]; x.fillRect(X + i * s, Y + j * s, s, s); }, col = q => 5 + Math.round(q * 5 / half);
    for (let j = 0; j < 11; j++) for (let q = -half; q <= half; q++) { const c = FACE[j][col(q)]; if (c === '.') continue; put(5 + q, j, half === 1 ? (q < 0 ? 3 : q ? 0 : 2) : +c); if (thick && (q === thick * half || FACE[j][col(q + thick)] === '.')) put(5 + q + thick, j, 0); }
  };
  const metal = P => { const k = (m, w) => `rgb(${P.map(q => { const v = Math.min(255, q * m); return Math.round(v + (255 - v) * w); })})`; return [k(.45, 0), k(.75, 0), k(1, 0), k(1, .4), '#ffffff']; };
  // each drawing is made once for a light and once for a dark ground
  const made = {}, mascot = (kind, line, look = '', pose = '') => made[(kind === O) + line + look + '/' + pose] ??= (() => {
    const rows = shape(kind, look, pose), wide = rows[0].length;
    const c = document.createElement('canvas'), q = c.getContext('2d'), h = rows.length; c.width = wide + 2; c.height = h + 2;
    if (line) { q.fillStyle = line; rows.forEach((r, j) => [...r].forEach((v, i) => v !== '.' && q.fillRect(i, j, 3, 3))); const gap = v => { const k = /[#w]\.\.[#w]/.exec(v); return k ? k.index + 2 : 0; }; /* the gap between the ears stays open at the top */ if (!POSE[pose]?.rot) { const g = gap(rows[0]); if (kind === O && g) q.clearRect(g, 0, 2, 1); if (kind === II) rows.forEach((r, j) => { const k = gap(r); if (k) q.clearRect(k, j ? j + 1 : 0, 2, j === h - 1 ? 2 : j ? 1 : 2); }); } }
    rows.forEach((r, j) => [...r].forEach((v, i) => { if (v !== '.') { q.fillStyle = v === '#' ? '#000' : '#fff'; q.fillRect(i + 1, j + 1, 1, 1); } })); return c;
  })();
  // one letter of the title: 0 is D, 1 and 2 are I, 3 is T, 4 is O. v: how thick it is across, k: how thick up and down, fat: how much bigger on every side
  const glyph = (q, i, l, u, w, h, v, k, fat = 0, s = a => a) => {
    const box = (a, b, c, d) => { const L = s(a), T = s(b); q.rect(L, T, Math.max(0, s(a + c) - L), Math.max(0, s(b + d) - T)); }; q.beginPath();
    if (i === 1 || i === 2) box(l - fat, u - fat, w + 2 * fat, h + 2 * fat);
    else if (i === 3) { box(l - fat, u - fat, w + 2 * fat, k + 2 * fat); q.fill(); q.beginPath(); box(l + w / 2 - v / 2 - fat, u - fat, v + 2 * fat, h + 2 * fat); }
    else { const rx = Math.min(w * (i ? .176 : .07), h / 2), ry = Math.min(h * .2, rx * .75, 4), p = (a, b) => ({ x: s(Math.max(0, a)), y: s(Math.max(0, b)) }), O = p(rx + fat, ry + fat), Z = p(fat, fat), I = p(.55, .55), N = p(0, 0), hole = (a, b, c, d, r) => { const L = s(a), T = s(b); q.roundRect(L, T, Math.max(0, s(a + c) - L), Math.max(0, s(b + d) - T), r); };
      hole(l - fat, u - fat, w + 2 * fat, h + 2 * fat, i ? O : [Z, O, O, Z]); hole(l + v + fat, u + k + fat, w - 2 * v - 2 * fat, h - 2 * k - 2 * fat, i ? I : [N, I, I, N]); }
    q.fill('evenodd');
  };
  return { II, O, mascot, glyph, shape, cel, coin, metal, TURN };
})();
// on an iPhone's home screen, the system says the page is one status bar shorter than the screen, which leaves a strip at the bottom. This takes the whole screen
const whole = () => { const s = document.documentElement.style, gap = screen.height - innerHeight; if (!navigator.standalone) return; if (innerWidth < innerHeight && gap >= 0 && gap <= 70) { s.setProperty('--full', screen.height + 'px'); s.setProperty('--gap', gap + 'px'); } else if (innerWidth > innerHeight) { s.removeProperty('--full'); s.removeProperty('--gap'); } };
whole(); addEventListener('resize', whole);
// a phone pushes the page up to make space for its keyboard, and sometimes leaves it there with the bottom cut off. This puts it back
{ const back = () => setTimeout(() => { const e = document.activeElement; if (e && /^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)) return; if (scrollY || document.documentElement.scrollTop || document.body.scrollTop) { scrollTo(0, 0); document.documentElement.scrollTop = document.body.scrollTop = 0; } const a = document.querySelector('#app'); if (a && a.scrollTop) a.scrollTop = 0; }, 60); for (const t of ['focusout', 'pageshow', 'resize', 'orientationchange']) addEventListener(t, back); document.addEventListener('visibilitychange', back); document.addEventListener('close', back, true); }
const Intro = (() => {
  const box = document.querySelector('#intro'); if (!box) return {};
  const cv = box.querySelector('canvas'), x = cv.getContext('2d'), say = box.querySelectorAll('b'), line = box.querySelector('p'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, root = document.documentElement;
  // when things happen: the screen splits, they circle each other, they bump, the split slides away, the title takes off
  const SPIN = 400, BUMP = 2400, WIPE = 2870, OUT = 3920, END = OUT + 560, K = 4, { sin, cos, min, max, abs, round, PI, hypot } = Math;
  const mix = (a, b, u) => a + (b - a) * u, cl = u => max(0, min(1, u)), at = (a, b) => cl((t - a) / (b - a)), glide = u => 1 - (1 - u) ** 4, soft = u => u * u * (3 - 2 * u);
  const over = u => u >= 1 ? 1 : 1 + 2.7 * (u - 1) ** 3 + 1.7 * (u - 1) ** 2; // shoots past the end, then comes back
  const boing = (from, ms, size) => t < from || t > from + ms ? 0 : size * cos((t - from) / ms * PI * 5) * (1 - (t - from) / ms) ** 2; // a wobble that dies out
  const BOW = (() => { const K = [[255, 45, 85], [255, 140, 0], [255, 214, 0], [25, 216, 107], [0, 190, 255], [90, 61, 255], [255, 45, 208]]; return Array.from({ length: 42 }, (_, i) => { const k = i / 6 | 0, f = i % 6 / 6; return K[k].map((c, n) => Math.round(c + (K[(k + 1) % 7][n] - c) * f)); }); })();
  // the stage counts in the title's own small squares, with 0,0 in the middle of the screen, so the last frame is exactly the title of the app
  const REST = { at: v => 88 + (v - 75) * 1.55, geo: [[28, 11, 34.1, 13, 31.7, 15.75, 26.7, 3.5], [64.7, 11, 3.8, 13], [71.05, 11, 3.8, 13], [77.55, 11, 33, 13, 5.1, 3.9], [112.9, 11, 9, 13, 116.6, 15.75, 1.6, 3.5]], mid: 88 }, MID = 17.5;
  let U = 2, W = 0, H = 0, L = 0, R = 0, T = 0, B = 0, t = 0, last = 0, done = false; // U: one stage unit on screen. L, R, T and B: the edges of the picture
  function size() {
    W = innerWidth; H = box.clientHeight - 140; const r = document.querySelector('#head')?.getBoundingClientRect(); U = (r && r.width > 100 ? r.width : min(W, 560)) / 232;
    R = Math.ceil(W / U / 2) + 1; L = -R; T = -Math.ceil(H / U / 2) - 1; B = -T + Math.ceil(140 / U); cv.width = (R - L) * K; cv.height = (B - T) * K;
    cv.style.cssText = `width:${(R - L) * U}px;height:${(B - T) * U}px;left:${W / 2 + L * U}px;top:${H / 2 + T * U}px`; line.style.top = H / 2 + 17 * U + 'px'; line.style.fontSize = 13 * U + 'px';
  }
  const q = v => round(v * K) / K, slab = (l, u, w, h) => { l = q(l); u = q(u); x.fillRect(l, u, q(l + w) - l, q(u + h) - u); };
  // a mascot by the middle of its feet. z: how big one of its pixels is, w and h: how far it is stretched
  const doll = (kind, edge, cx, foot, z, w = 1, h = 1, look = '', pose = '') => { const c = DIITOS.mascot(kind, edge, look, pose), a = c.width * z * w, b = c.height * z * h; x.drawImage(c, q(cx - a / 2), q(foot - b), q(a), q(b)); };
  // one letter of the title, in its own proportions, tall times as high. fat: how much bigger it is on every side
  function letter(x, i, g, X, foot, wide, tall, c, fat = 0) {
    const h = g[3] * tall, w = g[2] * 1.55 * wide, thick = v => v * 1.55 * wide, grow = min(tall, 1 + (tall - 1) * .25), [v, k] = i === 3 ? [g[5], g[4]] : i % 4 ? [0, 0] : [g[4] - g[0], g[5] - g[1]]; x.fillStyle = c; DIITOS.glyph(x, i, X - w / 2, foot - h, w, h, thick(v), k * grow, fat, q);
  }
  /* Where the two are while they circle: twice around the middle, II over the top first and O underneath. They step back, race out as wide and as high as the screen lets them, a little bigger
     when they pass in front, and fall together at the end. i: 0 is II, 1 is O. fit: smaller on a low screen, so that nobody gets cut off */
  const HALF = 17, SIZE = 2, fit = () => min(1, (H / U / 2 - 4) / 78), swing = ms => sin(cl((ms - SPIN) / (BUMP - SPIN)) * PI), turn = ms => { const u = cl((ms - SPIN) / (BUMP - SPIN)); return 4 * PI * soft(u) - .45 * sin(cl(u / .16) * PI); };
  function path(i, ms) {
    const F = fit(), u = cl((ms - SPIN) / (BUMP - SPIN)), w = swing(ms), a = PI * (1 - i) + turn(ms), near = cl((u - .8) / .2) ** 2, high = max(37 * F, min(104, H / U / 2 - 50)), z = SIZE * F * (1 + .2 * w * sin(a)), s = .13 * w * (abs(cos(a)) * 2 - 1);
    const X = mix(mix(50, 82, w), 20, near) * cos(a) * F, Y = mix(min(high, 60), high, w) * (1 - near * .6) * sin(a); return { x: X, y: Y + HALF * z * (1 + s), mid: Y, z, w: 1 - s, h: 1 + s };
  }
  /* The split, in big squares. Black is on II's side. It passes through both of them, so each one stays on its own side. twist: how far the outside lags behind and the middle runs ahead, off: how far the line is pushed towards II. The line itself is the only color */
  const page = document.createElement('canvas'), px = page.getContext('2d'), CELL = 2; let sheet;
  function split(p, twist, off, ms, line) {
    const w = Math.ceil((R - L) / CELL), h = Math.ceil((B - T) / CELL); if (page.width !== w || page.height !== h || !sheet) { page.width = w; page.height = h; sheet = new Uint32Array(w * h); }
    const n = Math.ceil(hypot(R, B)) + 2, a = Math.atan2(p.mid, p.x), r0 = hypot(p.mid, p.x), C = [], Z = []; for (let r = 0; r <= n; r++) { const v = a - twist * min(r - r0, 170) / 110, k = 1 / hypot(1, r * twist / 110); C[r] = cos(v) * k; Z[r] = sin(v) * k; }
    for (let j = 0, o = 0; j < h; j++) { const y = T + (j + .5) * CELL; for (let i = 0; i < w; i++, o++) {
      const X = L + (i + .5) * CELL, r = Math.sqrt(X * X + y * y), k = r | 0, d = X * C[k] + y * Z[k] - off;
      sheet[o] = d > line ? 0xff000000 : d < -line ? 0xffffffff : INK[(r / 5 + ms / 45 | 0) % 42]; } }
    px.putImageData(new ImageData(new Uint8ClampedArray(sheet.buffer), w, h), 0, 0); x.drawImage(page, L, T, w * CELL, h * CELL);
  }
  const INK = BOW.map(([r, g, b]) => (255 << 24 | b << 16 | g << 8 | r) >>> 0), slate = document.createElement('canvas'), sx = slate.getContext('2d'); // slate: the title, before it is turned inside out over the split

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
  const swish = (f, to, len, pan) => (c, o, w) => { note(c, o, w, f, len, { to, vol: .13, pan, rise: len * .45 }); note(c, o, w, f * 1.5, len, { to: to * 1.5, vol: .05, pan: -pan, rise: len * .5 }); };
  const cues = [[20, swish(180, 420, .4, 0)], [SPIN, swish(220, 660, .75, -.6)], [SPIN + 620, swish(330, 990, .75, .6)], ...[523, 659, 784, 988, 1175].map((f, i) => [SPIN + 180 + i * 330, plink(f, sin(i * 1.4) * .7)]),
    [BUMP, pop], ...[784, 659, 659, 784, 988].map((f, i) => [BUMP + 90 + Math.abs(i - 2) * 50 + i, plink(f, i / 2 - 1)]), [WIPE, swish(700, 260, .4, -.4)], ...[784, 659, 1047].map((f, i) => [WIPE + 260 + i * 110, plink(f, (i - 1) / 2)]), [OUT + 90, swish(330, 1250, .3, 0)], [END - 60, plink(1319, 0)]];
  const room = c => { const g = c.createGain(), f = c.createBiquadFilter(), k = c.createDynamicsCompressor(); g.gain.value = .5; f.type = 'lowpass'; f.frequency.value = 7000; g.connect(f).connect(k).connect(c.destination); return g; };
  let au, mouth, cue = 0; if (!calm) try { au = new (window.AudioContext || window.webkitAudioContext)(); mouth = room(au); } catch { au = null; }
  const heard = () => au && au.state === 'running';

  function draw() {
    const live = typeof Head !== 'undefined' && Head.pose ? Head.pose() : {}, { geo, at: X, mid: C } = live.ready ? live : REST, dark = live.ready ? live.dark : matchMedia('(prefers-color-scheme:dark)').matches, ground = dark ? '#000' : '#fff', ink = dark ? '#fff' : '#000', { II, O } = DIITOS;
    x.setTransform(K, 0, 0, K, -L * K, -T * K); x.imageSmoothingEnabled = false; x.clearRect(L, T, R - L, B - T);
    const go = calm ? at(BUMP + 1700, BUMP + 2100) : at(OUT + 210, OUT + 420), both = !calm && t < WIPE + 340; root.classList.toggle('opening', go === 0); root.style.background = ground; line.style.visibility = calm || t >= WIPE ? '' : 'hidden';
    if (both) { // the side that is the color of the app takes over at the end, just as the other one came in
      const out = hypot(R, B) + 4, k = 1 - glide(at(0, SPIN - 60)) + at(WIPE, WIPE + 340) ** 2, w = swing(t); split(path(0, t), 4.6 * w * w, (dark ? -1 : 1) * out * k, t, 1.1 + .7 * w);
    } else { x.globalAlpha = 1 - go; x.fillStyle = ground; x.fillRect(L, T, R - L, B - T); x.globalAlpha = 1; }
    if (t < BUMP && !calm) {
      const legs = t < SPIN - 160 ? DIITOS.cel('idle', t)[0] : t < SPIN + 60 ? 'squat' : t < SPIN + 200 ? 'up' : t > BUMP - 150 ? 'up' : ['air', 'stepL', 'air', 'stepR'][(t / 90 | 0) % 4], see = i => { const c = path(i, t).x; return c < -14 ? '>' : c > 14 ? '<' : ''; }; // they keep looking at each other
      for (let k = 5; k >= 0; k--) for (const [i, kind, edge] of [[0, II, '#000'], [1, O, '#fff']]) { const n = path(i, t), p = k ? path(i, t - k * 34) : n; if (k && hypot(p.x - n.x, p.y - n.y) < 5) continue; x.globalAlpha = k ? .42 - k * .07 : 1; doll(kind, k ? '' : edge, p.x, p.y, p.z, p.w, p.h, see(i), legs); }
      x.globalAlpha = 1; return;
    }
    // the title unfolds from a thin line while the two slide to its ends, and later all of it takes off
    const up = at(OUT, OUT + 470), r = document.querySelector('#head')?.getBoundingClientRect(), home = r && r.width > 100 ? (r.top - H / 2) / U + MID : T + 22, fly = calm || up <= 0 ? 0 : (u => u < .22 ? -.02 * sin(u / .22 * PI) : soft((u - .22) / .78))(up), mid = mix(0, home, fly);
    const dip = up > 0 && up < .22 ? 1 - .3 * sin(up / .22 * PI) : up < 1 && up > 0 ? 1 + .3 * sin((up - .22) / .78 * PI) : 1, open = i => calm ? 1 : over(at(BUMP + 70 + Math.abs(i - 2) * 50, BUMP + 420 + Math.abs(i - 2) * 50)), S = calm ? 1 : glide(at(BUMP + 40, BUMP + 620));
    const write = (q, c) => geo.forEach((g, i) => { const n = open(i) * dip; if (n > .02) letter(q, i, g, X(g[0] + g[2] / 2) - C, mid + g[1] + g[3] / 2 - MID + g[3] * n / 2, 1, n, c); });
    if (both) { // white on black and black on white
      const w = R - L, h = 48; if (slate.width !== w * K) { slate.width = w * K; slate.height = h * K; } sx.setTransform(1, 0, 0, 1, 0, 0); sx.clearRect(0, 0, w * K, h * K); sx.setTransform(K, 0, 0, K, -L * K, h / 2 * K); write(sx, '#fff'); x.globalCompositeOperation = 'difference'; x.drawImage(slate, L, -h / 2, w, h); x.globalCompositeOperation = 'source-over';
    } else write(x, ink);
    const hit = calm ? 0 : boing(BUMP, 520, .17) + boing(BUMP + 560, 300, .16), glad = !calm && t > BUMP + 620 && t < BUMP + 1500, act = glad ? DIITOS.cel('hop', t - BUMP - 620) : ['', 0], F = fit(), z = mix(SIZE * F, .75, S);
    [[II, 19, both || !dark ? '#000' : ''], [O, 131, both || dark ? '#fff' : '']].forEach(([kind, end, edge], i) => doll(kind, edge, mix((i ? 20 : -20) * F, X(end) - C, S), mix(HALF * SIZE * F, mid + 27 - MID, S) + act[1] * z, z, 1 - hit, (1 + hit) * mix(1, dip, .5), !calm && (glad || S < .9) ? '^' : '', act[0]));
    say.forEach((e, i) => { const w = calm ? 1 : over(at(WIPE + 260 + i * 110, WIPE + 490 + i * 110)); e.style.color = ink; e.style.opacity = (w > 0 ? 1 : 0) * (1 - (calm ? go : at(OUT, OUT + 120))); e.style.transform = `translateY(${(1 - w) * 90}%) scaleY(${mix(.3, 1, w)})`; });
    if (calm) cv.style.opacity = 1 - go;
  }
  // before the tap: the two drift around and look where they are going, never past the edge. After it they glide to where the opening starts
  const NEAR = 420, tap = box.querySelector('button'); let clock = 0, hit = -1, spot = null;
  const drift = i => { const s = calm ? 0 : clock / 1000, F = fit(), h = H / U / 2, a = i ? 2.2 : .5, X = R - 34, top = 70 * F + 30 - h, low = h - 14, f = i ? [.53, .41] : [.44, .6]; return { x: X * sin(s * f[0] + a), y: (top + low) / 2 + max(0, low - top - 6) / 2 * sin(s * f[1] + a * 1.7) + 3 * sin(s * 2.3 + a), way: calm ? 0 : cos(s * f[0] + a), blink: !calm && (s + i * 1.3) % 3.4 < .13 }; };
  function wait() {
    const live = typeof Head !== 'undefined' && Head.pose ? Head.pose() : {}, night = live.ready ? live.dark : matchMedia('(prefers-color-scheme:dark)').matches, ground = night ? '#000' : '#fff', { II, O } = DIITOS, u = soft(hit < 0 ? 0 : cl((clock - hit) / NEAR));
    x.setTransform(K, 0, 0, K, -L * K, -T * K); x.imageSmoothingEnabled = false; x.fillStyle = ground; x.fillRect(L, T, R - L, B - T); root.style.background = ground; tap.style.color = night ? '#fff' : '#000'; line.style.visibility = 'hidden';
    const [o, two] = spot || [drift(0), drift(1)], face = d => d.blink ? 'z' : d.way > .35 ? '>' : d.way < -.35 ? '<' : '';
    [[O, o, 1, night ? '#fff' : '', '<', 0], [II, two, 0, night ? '' : '#000', '>', 450]].forEach(([kind, d, i, edge, see, late]) => { const p = path(i, 0); doll(kind, edge, mix(d.x, p.x, u), mix(d.y, p.y, u), p.z, p.w, p.h, u ? see : face(d), calm ? '' : DIITOS.cel('swim', clock + late, 150)[0]); });
  }
  function start() { if (hit >= 0) return; spot = [drift(0), drift(1)]; hit = clock; box.classList.remove('wait'); tap.remove(); setTimeout(finish, 12000); /* whatever happens, the app gets shown */ if (au) au.resume().then(() => { if (hit >= 0 && t === 0) note(au, mouth, au.currentTime + .01, 300, .34, { to: 1500, vol: .22 }); }, () => {}); if (calm) t = BUMP + 800; }
  function finish() { if (done) return; done = true; if (typeof Head !== 'undefined') Head.bye(); if (au) setTimeout(() => au.close().catch(() => {}), 1200); root.style.background = ''; root.classList.remove('opening', 'landing'); removeEventListener('resize', size); box.remove(); }
  function tick(ms) {
    if (done) return; requestAnimationFrame(tick); const step = last ? min(ms - last, 50) : 0; last = ms; clock += step;
    if (hit < 0 || !calm && t === 0 && (clock - hit < NEAR || au && !heard() && clock - hit < 900)) return wait(); // the sound gets a moment to wake up
    t += step || 1;
    for (; cue < cues.length && t >= cues[cue][0]; cue++) if (heard() && t - cues[cue][0] < 120) cues[cue][1](au, mouth, au.currentTime + .01);
    if (t >= END) return finish(); draw();
  }
  const skip = () => { if (t > 350 && t < OUT) { t = OUT; draw(); } };
  const poke = () => { if (hit < 0) return start(); if (!au || heard()) skip(); else au.resume().catch(() => {}); };
  cues.sort((a, b) => a[0] - b[0]); let came = 0; try { came = sessionStorage.getItem('opened'); sessionStorage.removeItem('opened'); } catch (e) {} if (came) { finish(); return { finish, skip: finish }; } // they just joined or signed in, so they have already seen it
  root.classList.add('opening', 'landing'); box.classList.add('wait'); size(); wait(); addEventListener('resize', size); box.addEventListener('click', poke); requestAnimationFrame(tick);
  return { cues, room, END, skip, finish, start, hold: ms => { done = true; tap.remove(); t = ms; size(); draw(); }, still: (c, h = -1) => { done = true; size(); clock = h < 0 ? c : h; spot = h < 0 ? null : [drift(0), drift(1)]; hit = h; clock = c; wait(); } };
})();
