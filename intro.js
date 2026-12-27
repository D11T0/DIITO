/* The opening. DIITO O and DIITO II float around the screen until somebody taps, because phones allow sound only after a tap. The tap starts a cartoon of about
   five seconds: O shoots off, II flies up close until its eyes fill the screen, the view pops back, DIITO O drops on II's head,
   II springs up and throws O out of the picture, O lands next to II, and the thump shoots D I I T O out of the floor as tall colored blocks.
   They slam down into the title, rings of color fly out, and the title hops to its real place at the top of the app. A second tap goes straight to the end. */
// MOZOW's two mascots, also used by the title in head.js. '#' is black, 'w' is white, '.' is nothing. gaze gives the rows with the eyes closed ('z') or looking left or right
const DIITOS = (() => {
  const ears = n => Array(n), II = [
    '..######..######..', ...ears(8).fill('..#wwww#..#wwww#..'), '..#ww########ww#..', '..#wwwwwwwwwwww#..', '.#wwwwwwwwwwwwww#.', '.#wwwwwwwwwwwwww#.', '.#wwww##ww##wwww#.', '.#wwww##ww##wwww#.', '.#wwww##ww##wwww#.', '.#wwww##ww##wwww#.', '#wwwww##ww##wwwww#', '#wwwww##ww##wwwww#', '#wwwwwwwwwwwwwwww#', '#ww#wwwwwwwwww#ww#', '#ww#wwwwwwwwww#ww#', '#ww#wwwwwwwwww#ww#', '#ww#ww######ww#ww#', '#ww#www#..#www#ww#', '####www#..#www####', '...#www#..#www#...', '...#www#..#www#...', '...#www#..#www#...', '...#www#..#www#...', '....###....###....'];
  const O = [
    '..######..######..', ...ears(8).fill('..######..######..'), '..###wwwwwwww###..', '..##############..', '.################.', '.######wwww######.', '.####wwwwwwww####.', '.####ww####ww####.', '.###ww######ww###.', '####ww######ww####', '####ww######ww####', '#####ww####ww#####', '#####wwwwwwww#####', '#######wwww#######', '##################', '###.##########.###', '###.##########.###', '###.##wwwwww##.###', '###.####..####.###', '.##.####..####.##.', '....####..####....', '....####..####....', '....####..####....', '....####..####....'];
  const gaze = (kind, look) => kind.map((r, j) => !look ? r : kind === O ? (j < 12 || j > 20 ? r : look === 'z' ? (j === 16 || j === 17 ? '####wwwwwwwwww####' : r.replace(/w/g, '#')) : look === '<' ? r.replace(/#(w.*w)/, '$1#') : r.replace(/(w.*w)#/, '#$1')) : j < 13 || j > 18 ? r : look === 'z' ? (j < 17 ? r.replace(/w##/g, 'www') : r) : look === '<' ? r.replace(/w(##ww##)/, '$1w') : r.replace(/(##ww##)w/, 'w$1'));
  // the mascots never change, so each is drawn once for a light and once for a dark ground
  const made = {}, mascot = (kind, line, look = '') => made[(kind === O) + line + look] ??= (() => {
    const rows = gaze(kind, look);
    const c = document.createElement('canvas'), q = c.getContext('2d'), h = rows.length; c.width = 20; c.height = h + 2;
    if (line) { q.fillStyle = line; rows.forEach((r, j) => [...r].forEach((v, i) => v !== '.' && q.fillRect(i, j, 3, 3))); if (kind === O) q.clearRect(9, 0, 2, 1); /* the gap between the ears stays open at the top */ if (kind === II) rows.forEach((r, j) => { if (r.slice(8, 10) === '..') q.clearRect(9, j ? j + 1 : 0, 2, j === h - 1 ? 2 : j ? 1 : 2); }); }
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
  return { II, O, mascot, glyph };
})();
// on an iPhone's home screen, the system says the page is one status bar shorter than the screen, which leaves a strip at the bottom. This takes the whole screen
const whole = () => { const s = document.documentElement.style, gap = screen.height - innerHeight; if (!navigator.standalone) return; if (innerWidth < innerHeight && gap >= 0 && gap <= 70) { s.setProperty('--full', screen.height + 'px'); s.setProperty('--gap', gap + 'px'); } else if (innerWidth > innerHeight) { s.removeProperty('--full'); s.removeProperty('--gap'); } };
whole(); addEventListener('resize', whole);
const Intro = (() => {
  const box = document.querySelector('#intro'); if (!box) return {};
  const cv = box.querySelector('canvas'), x = cv.getContext('2d'), say = box.querySelectorAll('b'), line = box.querySelector('p'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, root = document.documentElement;
  // when things happen: the view pops back, O lands on II, II springs, O lands beside II, everything slams into the title, the title takes off
  const BACK = 700, BONK = 1240, SPRING = 1500, LAND = 2150, SLAM = 3050, OUT = 4050, END = OUT + 560, K = 4, { sin, cos, min, max, round, PI, hypot } = Math;
  const mix = (a, b, u) => a + (b - a) * u, cl = u => max(0, min(1, u)), at = (a, b) => cl((t - a) / (b - a)), glide = u => 1 - (1 - u) ** 4, soft = u => u * u * (3 - 2 * u);
  const over = u => u >= 1 ? 1 : 1 + 2.7 * (u - 1) ** 3 + 1.7 * (u - 1) ** 2; // shoots past the end, then comes back
  const boing = (from, ms, size) => t < from || t > from + ms ? 0 : size * cos((t - from) / ms * PI * 5) * (1 - (t - from) / ms) ** 2; // a wobble that dies out
  const HUES = ['#ff1f3d', '#ff7a00', '#ffd60a', '#19d86b', '#00c2ff', '#3a4dff', '#b52bff'], INKS = ['#ff1f3d', '#ffd60a', '#19d86b', '#00c2ff', '#ff3dbb'];
  // the stage counts in the title's own small squares, with 0,0 in the middle of the screen, so the last frame is exactly the title of the app
  const REST = { at: v => 88 + (v - 75) * 1.55, geo: [[28, 11, 34.1, 13, 31.7, 15.75, 26.7, 3.5], [64.7, 11, 3.8, 13], [71.05, 11, 3.8, 13], [77.55, 11, 33, 13, 5.1, 3.9], [112.9, 11, 9, 13, 116.6, 15.75, 1.6, 3.5]], mid: 88 }, MID = 17.5;
  let U = 2, W = 0, H = 0, L = 0, R = 0, T = 0, B = 0, t = 0, last = 0, done = false; // U: one stage unit on screen. L, R, T and B: the edges of the picture
  function size() {
    W = innerWidth; H = box.clientHeight - 140; const r = document.querySelector('#head')?.getBoundingClientRect(); U = (r && r.width > 100 ? r.width : min(W, 560)) / 232;
    R = Math.ceil(W / U / 2) + 1; L = -R; T = -Math.ceil(H / U / 2) - 1; B = -T + Math.ceil(140 / U); cv.width = (R - L) * K; cv.height = (B - T) * K;
    cv.style.cssText = `width:${(R - L) * U}px;height:${(B - T) * U}px;left:${W / 2 + L * U}px;top:${H / 2 + T * U}px`; line.style.top = H / 2 + 17 * U + 'px'; line.style.fontSize = 13 * U + 'px';
  }
  const q = v => round(v * K) / K, slab = (l, u, w, h) => { l = q(l); u = q(u); x.fillRect(l, u, q(l + w) - l, q(u + h) - u); };
  // a disc made of big pixels
  const disc = (cx, cy, r, c, px = 3) => { if (r <= 0) return; x.fillStyle = c; for (let y = max(T, cy - Math.ceil(r / px) * px); y < min(B, cy + r); y += px) { const d = r * r - (y + px / 2 - cy) ** 2; if (d > 0) { const w = round(Math.sqrt(d) / px) * px; x.fillRect(max(L, cx - w), y, min(R, cx + w) - max(L, cx - w), px); } } };
  const wipe = (from, cx, cy, c, ms = 240) => { if (t < from) return; const far = hypot(max(R - cx, cx - L), max(B - cy, cy - T)) + 6, r = far * soft(at(from, from + ms)); if (r >= far - 1) { x.fillStyle = c; x.fillRect(L, T, R - L, B - T); } else disc(cx, cy, r, c, 5); };
  const sun = (cx, cy, c, turn) => { x.fillStyle = c; for (let i = 0; i < 12; i++) { const a = i * PI / 6 + turn; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + cos(a) * 900, cy + sin(a) * 900); x.lineTo(cx + cos(a + PI / 12) * 900, cy + sin(a + PI / 12) * 900); x.fill(); } };
  // a mascot by the middle of its feet. z: how big one of its pixels is, w and h: how far it is stretched
  const doll = (kind, edge, cx, foot, z, w = 1, h = 1, look = '') => { const c = DIITOS.mascot(kind, edge, look), a = c.width * z * w, b = c.height * z * h; x.drawImage(c, q(cx - a / 2), q(foot - b), q(a), q(b)); };
  // one letter of the title, in its own proportions, tall times as high. fat: how much bigger it is on every side
  function letter(i, g, X, foot, wide, tall, c, fat = 0) {
    const h = g[3] * tall, w = g[2] * 1.55 * wide, thick = v => v * 1.55 * wide, grow = min(tall, 1 + (tall - 1) * .25), [v, k] = i === 3 ? [g[5], g[4]] : i % 4 ? [0, 0] : [g[4] - g[0], g[5] - g[1]]; x.fillStyle = c; DIITOS.glyph(x, i, X - w / 2, foot - h, w, h, thick(v), k * grow, fat, q);
  }
  // bits that fly away from a hit
  const burst = (from, cx, cy, n, far, colors, ms = 420) => { const u = at(from, from + ms); if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + .3, d = far * glide(u) * (i % 2 ? 1 : .7), s = 9 * (1 - u) * (i % 3 ? 1 : 1.5); x.fillStyle = colors[i % colors.length]; slab(cx + cos(a) * d - s / 2, cy + sin(a) * d * .8 + 40 * u * u - s / 2, s, s); } };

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
  const boink = (f, to, len, pan = 0) => (c, o, w) => { note(c, o, w, f, len, { to, type: 'triangle', vol: .34, wob: .09, pan, rise: .005 }); };
  const thud = (c, o, w) => { note(c, o, w, 190, .2, { to: 48, vol: .8, rise: .003 }); note(c, o, w, 700, .04, { to: 180, type: 'square', vol: .1, rise: .002 }); };
  const cues = [
    [40, plink(988, 0)], [200, plink(784, -.6)], [390, plink(880, .6)], [BACK - 40, (c, o, w) => note(c, o, w, 260, .26, { to: 1300, vol: .24 })], [BONK - 300, (c, o, w) => note(c, o, w, 1900, .3, { to: 520, vol: .16, rise: .05 })],
    [BONK, (c, o, w) => { thud(c, o, w); boink(420, 170, .3)(c, o, w + .03); }], [SPRING, boink(180, 1100, .4)], [LAND - 210, (c, o, w) => note(c, o, w, 1500, .2, { to: 420, vol: .14, rise: .05 })], [LAND, thud],
    ...[392, 494, 587, 698, 880].map((f, i) => [LAND + 90 + i * 85, (c, o, w) => { plink(f, i / 2 - 1)(c, o, w); note(c, o, w, f / 2, .16, { to: f, type: 'triangle', vol: .24, pan: i / 2 - 1 }); }]),
    [SLAM - 200, (c, o, w) => note(c, o, w, 900, .2, { to: 200, vol: .2, rise: .04 })], [SLAM, (c, o, w) => { thud(c, o, w); pop(c, o, w + .01); }], ...[784, 659, 1047].map((f, i) => [SLAM + 330 + i * 110, plink(f, (i - 1) / 2)]), [OUT + 90, (c, o, w) => note(c, o, w, 330, .3, { to: 1250, vol: .24 })], [END - 60, plink(1319, 0)]];
  const room = c => { const g = c.createGain(), f = c.createBiquadFilter(), k = c.createDynamicsCompressor(); g.gain.value = .5; f.type = 'lowpass'; f.frequency.value = 7000; g.connect(f).connect(k).connect(c.destination); return g; };
  let au, mouth, cue = 0; if (!calm) try { au = new (window.AudioContext || window.webkitAudioContext)(); mouth = room(au); } catch { au = null; }
  const heard = () => au && au.state === 'running';

  function draw() {
    const live = typeof Head !== 'undefined' && Head.pose ? Head.pose() : {}, { geo, at: X, mid: C } = live.ready ? live : REST, dark = live.ready ? live.dark : matchMedia('(prefers-color-scheme:dark)').matches, ground = dark ? '#000' : '#fff', ink = dark ? '#fff' : '#000', { II, O } = DIITOS, low = 62; // low: where the floor is
    x.setTransform(K, 0, 0, K, -L * K, -T * K); x.imageSmoothingEnabled = false; x.clearRect(L, T, R - L, B - T);
    const fill = c => { x.fillStyle = c; x.fillRect(L, T, R - L, B - T); }, go = calm ? at(SLAM + 900, SLAM + 1300) : at(OUT + 210, OUT + 420); x.globalAlpha = 1 - go;
    root.classList.toggle('opening', go === 0); root.style.background = t < BACK ? '#fff' : t < SLAM ? '#000' : ground;
    if (calm || t >= SLAM + 420) fill(ground); else if (t < BACK) fill('#fff'); else if (t < SLAM + 420) {
      // each hit pushes in a new background
      if (t < LAND + 260) { fill('#fff'); if (t < BONK + 240) { wipe(BACK, 0, 0, '#00c2ff', 170); if (t > BACK + 160) sun(0, 10, '#5fdcff', t / 2600); } wipe(BONK, 0, low - 60, '#ffd60a'); if (t > BONK + 230) { sun(0, low, '#ffe666', t / 2600); wipe(SPRING + 30, 0, low, '#ff3dbb', 260); } if (t > SPRING + 280) { x.fillStyle = '#ff8ad6'; for (let i = -9; i < 10; i++) { const y = ((i * 97 + t * .9) % 620 + 620) % 620 - 310; slab(i * 22 + 5, y, 4, 70); } } }
      if (t >= LAND) { const S = 38, d = (t - LAND) / 26 % (2 * S), checks = () => { fill('#fff'); x.fillStyle = '#000'; for (let j = Math.floor(T / S) - 2; j * S < B + 2 * S; j++) for (let i = Math.floor(L / S) - 2; i * S < R + 2 * S; i++) if ((i + j) & 1) x.fillRect(q(i * S + d), q(j * S + d), S, S); };
        if (t < LAND + 260) { x.save(); const r = hypot(R + 40, B - T) * soft(at(LAND, LAND + 260)); x.beginPath(); for (let y = -r; y < r; y += 5) { const w = round(Math.sqrt(max(0, r * r - y * y)) / 5) * 5; x.rect(38 - w, low + y, 2 * w, 5); } x.clip(); checks(); x.restore(); } else checks(); }
    }
    x.globalAlpha = 1; line.style.visibility = calm || t >= SLAM ? '' : 'hidden';
    if (t < BACK && !calm) { // only the eyes
      const open = t < 90 ? t / 90 : t > 590 && t < 660 ? .12 : 1, d = 34 * (soft(at(330, 400)) * 2 - soft(at(150, 220)) - soft(at(510, 570))), h = 132 * max(.1, open); x.fillStyle = '#000'; for (const s of [-1, 1]) slab(s * 44 - 22 + d, -h / 2, 44, h); return;
    }
    if (t < LAND && !calm) { // II alone, then O on its head, then both
      const u = over(at(BACK, BACK + 260)), z = mix(22, 4, min(u, 1.04)), sq = t < BONK ? 0 : t < SPRING ? 1 - .15 * at(BONK, BONK + 60) * sin((t - BONK) / 30) : 0, side = -38 * soft(at(LAND - 260, LAND - 60)), hop = -26 * sin(PI * at(LAND - 260, LAND - 60));
      const h = t < BONK ? 1 + boing(BACK + 200, 300, .06) : t < SPRING ? 1 - .72 * glide(at(BONK, BONK + 70)) * (t < SPRING - 90 ? 1 : 1.08) : 1 + boing(SPRING + 60, 480, .3) + .5 * sin(PI * at(SPRING, SPRING + 150)), w = 1 + (1 - h) * (h < 1 ? .75 : .45), foot = mix(z * 15.5, low, min(1, u));
      const top = foot - 26 * 4 * h; doll(II, '#000', side, foot + hop, z, w, h, t > BONK && t < SPRING ? 'z' : t > SPRING + 200 && t < LAND - 270 ? '>' : '');
      if (t > BONK - 170 && t < SPRING) { const f = at(BONK - 170, BONK); doll(O, '#fff', 0, mix(T - 10, top + 6, f), 4, f < 1 ? .85 : 1.14 - .1 * at(BONK, BONK + 120), f < 1 ? 1.3 : .8 + .15 * at(BONK, BONK + 120), f < 1 ? '' : 'z'); }
      if (t >= SPRING && t < SPRING + 200) doll(O, '#fff', 0, mix(low - 40, T - 20, at(SPRING, SPRING + 200)), 4, .8, 1.35);
      if (t > LAND - 190) doll(O, '#fff', 38, mix(T - 10, low, at(LAND - 190, LAND)), 4, .85, 1.3);
      burst(BONK, 0, low - 40, 12, 110, ['#000', '#ff1f3d', '#fff']); burst(SPRING, 0, low - 20, 10, 100, ['#000', '#fff', '#00c2ff'], 380); return;
    }
    // the letters shoot up and push the two apart, then everything comes down as the title
    const S = calm ? 1 : at(SLAM - 200, SLAM) ** 2, rise = i => calm ? 1 : over(at(LAND + 90 + i * 85, LAND + 330 + i * 85)), up = at(OUT, OUT + 470), r = document.querySelector('#head')?.getBoundingClientRect(), home = r && r.width > 100 ? (r.top - H / 2) / U + MID : T + 22, fly = calm ? 0 : up <= 0 ? 0 : (u => u < .22 ? -.02 * sin(u / .22 * PI) : soft((u - .22) / .78))(up);
    const mid = mix(0, home, fly), foot = mix(low, mid, S), wob = boing(SLAM, 460, .34) + boing(OUT + 470, 90, 0), dip = up > 0 && up < .22 ? 1 - .3 * sin(up / .22 * PI) : up < 1 && up > 0 ? 1 + .5 * sin((up - .22) / .78 * PI) : 1, tall = i => mix(max(.02, rise(i)) * min((low - T) * .74, 200) / geo[i][3] * (1 - .05 * sin(t / 70 + i * 1.3)) * [1, .82, .92, .8, .96][i], (1 - wob) * dip, S), color = t < SLAM + 60 && !calm;
    if (!calm && t >= SLAM && t < SLAM + 420) { const u = at(SLAM, SLAM + 420), far = hypot(R, B) * 1.75; HUES.forEach((c, i) => disc(0, 0, far * soft(u) * (1 - i * .055), c, 4)); disc(0, 0, far * soft(u) * .6, ground, 4); }
    geo.forEach((g, i) => { const c = X(g[0] + g[2] / 2) - C, f = mix(foot, mid + (g[1] + g[3] - MID), S), n = tall(i), wide = mix(over(cl(rise(i))), 1 + wob * .12, S); if (!calm && !rise(i)) return; if (color) { if (i % 4 === 0) { x.fillStyle = '#000'; slab(c - g[2] * .775 * wide, f - g[3] * n, g[2] * 1.55 * wide, g[3] * n); } letter(i, g, c, f, wide, n, '#000', 2.4); letter(i, g, c, f, wide, n, INKS[i]); } else letter(i, g, c, f, wide, n, ink); });
    const apart = calm ? 1 : over(at(LAND + 60, LAND + 420)), z = calm ? .75 : mix(mix(4, 1.35, min(1, apart)), .75, S), jump = calm ? 0 : -5 * Math.abs(sin((t - SLAM - 60) / 130)) * (t > SLAM + 60 && t < SLAM + 60 + 130 * PI * 2 ? 1 : 0), bump = t < SLAM ? boing(LAND, 300, .28) : boing(SLAM, 460, .3);
    const ends = v => X(v) - C, dance = t < SLAM ? -14 * Math.abs(sin((t - LAND) / 105)) * cl(apart) * (1 - S) : 0, ground0 = mix(low, mid + 27 - MID, S) + jump + dance;
    doll(II, dark && S === 1 ? '' : '#000', mix(-38, ends(19), min(apart, 1.05)), ground0, z, 1 + bump * .8, (1 - bump) * mix(1, dip, .5), t > LAND + 80 && t < SLAM ? '>' : ''); doll(O, S === 1 && !dark && t > SLAM + 200 ? '' : '#fff', mix(38, ends(131), min(apart, 1.05)), ground0, z, 1 + bump * .8, (1 - bump) * mix(1, dip, .5), t > LAND + 80 && t < SLAM ? '<' : '');
    burst(LAND, 38, low, 12, 110, ['#ff1f3d', '#ffd60a', '#00c2ff', '#19d86b']);
    say.forEach((e, i) => { const w = calm ? 1 : over(at(SLAM + 330 + i * 110, SLAM + 560 + i * 110)); e.style.color = ink; e.style.opacity = (w > 0 ? 1 : 0) * (1 - (calm ? go : at(OUT, OUT + 120))); e.style.transform = `translateY(${(1 - w) * 90}%) scaleY(${mix(.3, 1, w)})`; });
    if (calm) { cv.style.opacity = 1 - go; }
  }
  // before the tap: the two drift around and look where they are going. After it, O shoots off the top and II comes so close that only its eyes are left
  const NEAR = 420, tap = box.querySelector('button'); let clock = 0, hit = -1, spot = null;
  const drift = i => { const s = calm ? 0 : clock / 1000, h = H / U / 2, a = i ? 2.2 : .5, X = R - 34, Y = h - 66, f = i ? [.53, .41] : [.44, .6]; return { x: X * sin(s * f[0] + a), y: Y * sin(s * f[1] + a * 1.7) + 36 + 3 * sin(s * 2.3 + a), way: calm ? 0 : cos(s * f[0] + a), w: 1 + .04 * sin(s * 3 + a), blink: !calm && (s + i * 1.3) % 3.4 < .13 }; };
  function wait() {
    const dark = matchMedia('(prefers-color-scheme:dark)').matches, live = typeof Head !== 'undefined' && Head.pose ? Head.pose() : {}, night = live.ready ? live.dark : dark, ground = night ? '#000' : '#fff', { II, O } = DIITOS, u = hit < 0 ? 0 : cl((clock - hit) / NEAR);
    x.setTransform(K, 0, 0, K, -L * K, -T * K); x.imageSmoothingEnabled = false; x.fillStyle = ground; x.fillRect(L, T, R - L, B - T); root.style.background = u ? '#fff' : ground; tap.style.color = night ? '#fff' : '#000'; line.style.visibility = 'hidden';
    const [o, two] = spot || [drift(0), drift(1)], face = d => d.blink ? 'z' : d.way > .35 ? '>' : d.way < -.35 ? '<' : ''; if (u) disc(two.x, two.y - 40, hypot(R, B) * 2.2 * soft(min(1, u * 1.5)), '#fff', 5);
    doll(O, night ? '#fff' : '', o.x, mix(o.y, T - 60, u * u * u), 3, u ? 1 - .25 * u : o.w, u ? 1 + .5 * u : 2 - o.w, u ? '' : face(o));
    const z = mix(3, 22, u ** 3), c = soft(u); doll(II, u ? '#000' : '', mix(two.x, 0, c), mix(two.y, 0, c) + (z - 3) / 19 * 341 * 1, z, u ? 1 : two.w, u ? 1 : 2 - two.w, u ? '' : face(two));
  }
  function start() { if (hit >= 0) return; spot = [drift(0), drift(1)]; hit = clock; box.classList.remove('wait'); tap.remove(); setTimeout(finish, 12000); /* whatever happens, the app gets shown */ if (au) au.resume().then(() => { if (hit >= 0 && t === 0) note(au, mouth, au.currentTime + .01, 300, .34, { to: 1500, vol: .22 }); }, () => {}); if (calm) t = SLAM + 1; }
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
