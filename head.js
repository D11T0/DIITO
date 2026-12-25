/* The top of the page: MOZOW's two mascots and the wordmark on one canvas. The mascots sit on a coarse grid, K fine squares to a pixel,
   while each letter slowly breathes in size and thickness on its own. Now and then it all glitches for a moment, in black and white only. */
const Head = (() => { // everything is worked out on a line 150 long, then stretched so the word fills the top from edge to edge
  // '#' is black, 'w' is white, '.' is nothing
  const ears = n => Array(n), II = [
    '...####....####...', ...ears(8).fill('..#wwww#..#wwww#..'), '..#ww########ww#..', '..#wwwwwwwwwwww#..', '.#wwwwwwwwwwwwww#.', '.#wwwwwwwwwwwwww#.', '.#wwww##ww##wwww#.', '.#wwww##ww##wwww#.', '.#wwww##ww##wwww#.', '.#wwww##ww##wwww#.', '#wwwww##ww##wwwww#', '#wwwww##ww##wwwww#', '#wwwwwwwwwwwwwwww#', '#ww#wwwwwwwwww#ww#', '#ww#wwwwwwwwww#ww#', '#ww#wwwwwwwwww#ww#', '#ww#ww######ww#ww#', '#ww#www#..#www#ww#', '####www#..#www####', '...#www#..#www#...', '...#www#..#www#...', '...#www#..#www#...', '...#www#..#www#...', '....###....###....'];
  const O = [
    '...####....####...', ...ears(8).fill('..######..######..'), '..###wwwwwwww###..', '..##############..', '.################.', '.######wwww######.', '.####wwwwwwww####.', '.####ww####ww####.', '.###ww######ww###.', '####ww######ww####', '####ww######ww####', '#####ww####ww#####', '#####wwwwwwww#####', '#######wwww#######', '##################', '###.##########.###', '###.##########.###', '###.##wwwwww##.###', '###.####..####.###', '.##.####..####.##.', '....####..####....', '....####..####....', '....####..####....', '....####..####....'];
  const cv = document.querySelector('#head'), x = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, K = 4, W = 94, X0 = 28, WIDE = 176, far = 1.42, at = v => WIDE / 2 + (v - 75) * far;
  let big = null, dark = null, burst = 0, next = 9000, last = 0;
  // the mascots never change, so each is drawn once for a light and once for a dark ground
  const made = {}, mascot = (kind, line, look = '') => made[(kind === O) + line + look] ??= (() => {
    const rows = kind.map((r, j) => !look ? r : kind === O ? (j < 12 || j > 20 ? r : look === 'z' ? (j === 16 || j === 17 ? '####wwwwwwwwww####' : r.replace(/w/g, '#')) : look === '<' ? r.replace(/#(w.*w)/, '$1#') : r.replace(/(w.*w)#/, '#$1')) : j < 13 || j > 18 ? r : look === 'z' ? (j < 17 ? r.replace(/w##/g, 'www') : r) : look === '<' ? r.replace(/w(##ww##)/, '$1w') : r.replace(/(##ww##)w/, 'w$1'));
    const c = document.createElement('canvas'), q = c.getContext('2d'), h = rows.length; c.width = 20; c.height = h + 2;
    if (line) { q.fillStyle = line; rows.forEach((r, j) => [...r].forEach((v, i) => v !== '.' && q.fillRect(i, j, 3, 3))); if (kind === II) rows.forEach((r, j) => { if (r.slice(8, 10) === '..') q.clearRect(9, j ? j + 1 : 0, 2, j === h - 1 ? 2 : j ? 1 : 2); }); }
    rows.forEach((r, j) => [...r].forEach((v, i) => { if (v !== '.') { q.fillStyle = v === '#' ? '#000' : '#fff'; q.fillRect(i + 1, j + 1, 1, 1); } })); return c;
  })();
  // the space a mascot keeps around itself when it walks over the letters, so its own outline still shows there
  const halo = (kind, wide) => made[(kind === O) + 'halo' + wide] ??= (() => { const c = document.createElement('canvas'), q = c.getContext('2d'), z = wide ? 5 : 3, o = wide ? 0 : 1; c.width = 22; c.height = kind.length + 4; kind.forEach((r, j) => [...r].forEach((v, i) => v !== '.' && q.fillRect(i + o, j + o, z, z))); return c; })();
  const rect = (a, b, w, h) => { const l = Math.round(at(a) * K), t = Math.round(b * K); x.fillRect(l, t, Math.max(1, Math.round(at(a + w) * K) - l), Math.max(1, Math.round((b + h) * K) - t)); };
  const wave = (t, sec, at) => calm ? 0 : .5 - Math.cos((t / 1000 / sec + at) * 6.283) / 2; // a slow swell from 0 to 1
  // BETA for now, in a rainbow that slides along
  const BETA = ['###..####.#####..##.', '#..#.#......#...#..#', '###..###....#...####', '#..#.#......#...#..#', '###..####...#...#..#'];
  function beta(t, y) { BETA.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '#') return; x.fillStyle = `hsl(${(i * 16 + j * 8 - (calm ? 0 : t / 26)) % 360} 100% ${dark ? 60 : 46}%)`; x.fillRect((WIDE / 2 - 9.5 + i) * K, y * K + j * K, K, K); })); }
  const PACE = [[19, 0, 13.3, .1], [14.7, .15, 11.1, .55], [16.1, .5, 12.3, .2], [21.1, .35, 14.3, .7], [13.7, .75, 10.7, .4]]; // seconds for one slow breath
  const HO = 19, HI = 131, S = .75; // where the middle of II, on the left, and of O, on the right, stands, and how big they are
  let geo = [], m = 0, small = false, shade = '#ffffff'; // the outline and the hole of each letter as last drawn, and how far the word has turned into the logo
  let span = [[28, 30, 26, 21], [61, 5, 26, 21], [68, 5, 26, 21], [76, 26, 26, 21], [104, 9, 26, 21]]; // left, width, foot and height of each letter at rest
  let spots = [43, 62, 69, 88, 108]; // where the middle of each letter was last drawn
  function word(t, mid, ink, dx = 0, mod = []) { // D, I, I, T, O. Each has its own height and stroke, and together they always span the same width
    const Z = big ? 1.8 : 1, L = PACE.map(([a, b, c, d]) => ({ h: (10.4 + 2.4 * wave(t, a, b)) * Z, s: calm ? 0 : .28 + .44 * wave(t, c, d) })); // the same calm motion on every page
    const wI = q => 4 + (calm ? 0 : q.s * 3.6 - 1.6), wO = 9 + (L[4].h / Z - 9) * .32, room = 84 - wI(L[1]) - wI(L[2]) - wO, lean = .5 + (wave(t, 23, .3) - (calm ? 0 : .5)) * .07, w = [room * lean, wI(L[1]), wI(L[2]), room * (1 - lean), wO], gap = [3, 2, 3, 2, 0]; let X = X0 + dx; x.fillStyle = ink;
    L.forEach((q, i) => {
      const m = mod[i] || {}, h = q.h * (m.sy ?? 1), y = mid + q.h / 2 - h + (m.dy || 0), z = w[i] * (m.sx ?? 1), was = X; spots[i] = X + w[i] / 2; span[i] = [X, w[i], mid + q.h / 2, q.h]; X += m.dx || 0; const k = calm ? 3 : Math.min(1.6 + q.s * 4.2, h * .34), v = calm ? 4 : 2 + q.s * 5;
      geo[i] = [X, y, z, h, ...(i === 0 ? [X + v, y + k, z - 2 * v - 1.5, h - 2 * k] : i === 4 ? (b => [X + b, y + Math.min(b, h * .34), z - 2 * b, h - 2 * Math.min(b, h * .34)])(Math.min(calm ? 3 : 1.6 + q.s * 3, z * .34)) : [])]; if (i === 3) geo[3].push(k + .6, v);
      if (i === 0) { rect(X, y, v, h); rect(X, y, z - 1, k); rect(X, y + h - k, z - 1, k); rect(X + z - v - 1.5, y + 1, v + 1.5, h - 2); }
      else if (i < 3) rect(X, y, z, h);
      else if (i === 3) { rect(X, y, z, k + .6); rect(X + z / 2 - v / 2, y, v, h); }
      else { const b = Math.min(calm ? 3 : 1.6 + q.s * 3, z * .34); rect(X, y + 1, b, h - 2); rect(X + z - b, y + 1, b, h - 2); rect(X + 1, y, z - 2, Math.min(b, h * .34)); rect(X + 1, y + h - Math.min(b, h * .34), z - 2, Math.min(b, h * .34)); }
      X = was + w[i] + gap[i];
    });
  }
  // the word folds up into the logo: II stands on top of O, and everything else slips in behind them
  const mix = (a, b, e) => a + (b - a) * e, LOGO = [[], [82.4, 3, 4.5, 8.1], [89.1, 3, 4.5, 8.1], [], [82.4, 12.9, 11.2, 8.1, 86.9, 16.2, 2.2, 1.5]], MID = [88, 12];
  function fold(e, t, ink, dolls) {
    const f = Math.max(0, 1 - e * 1.7), q = v => Math.round(v * K), box = (l, u, w, h, c) => { x.fillStyle = c; x.fillRect(q(l), q(u), Math.max(1, q(l + w) - q(l)), Math.max(1, q(u + h) - q(u))); }, tuck = (l, u, w, h, c) => box(mix(MID[0], l, f), mix(MID[1], u, f), w * f, h * f, c);
    if (f > .04) {
      dolls.forEach(([c, l, u, w, h]) => x.drawImage(c, q(mix(MID[0], l, f)), q(mix(MID[1], u, f)), q(w * f), q(h * f)));
      const [l, u, w, h, a, b, c, d] = geo[0], left = at(l), k = b - u, s = (a - l) * far; tuck(left, u, w * far, k, ink); tuck(left, u + h - k, w * far, k, ink); tuck(left, u, s, h, ink); tuck(at(a + c), u, (l + w - a - c) * far, h, ink);
      const [tl, tu, tw, th, tk, tv] = geo[3]; tuck(at(tl), tu, tw * far, tk, ink); tuck(at(tl + tw / 2 - tv / 2), tu, tv * far, th, ink);
    }
    const part = i => { const g = geo[i], to = LOGO[i], sway = i < 3 && !calm ? e * .7 * wave(t, 3.1, i * .3) : 0; return [mix(at(g[0]), to[0], e), mix(g[1], to[1], e) + sway, mix(g[2] * far, to[2], e), mix(g[3], to[3], e) - sway, ...(i === 4 ? [mix(at(g[4]), to[4], e), mix(g[5], to[5], e), mix(g[6] * far, to[6], e), mix(g[7], to[7], e)] : [])]; }, P = [1, 2, 4].map(part);
    const shape = (p, grow, c) => { const [l, u, w, h] = p; x.fillStyle = c; x.beginPath(); x.roundRect(q(l - grow), q(u - grow), q(w + 2 * grow), q(h + 2 * grow), p.length > 4 ? q(1.5 * e) : 0); if (p.length > 4) x.rect(q(p[4] + grow), q(p[5] + grow), Math.max(0, q(p[6] - 2 * grow)), Math.max(0, q(p[7] - 2 * grow))); x.fill('evenodd'); };
    P.forEach(p => shape(p, 0, ink));
  }
  function paint(t, hit) {
    const H = big ? 36 : 26, mid = big ? 15.5 : 8.5, ink = dark ? '#ffffff' : '#000000', other = dark ? '#000000' : '#ffffff', bob = calm ? 0 : Math.sin(t / 1100) * .5, R = Math.random, w = WIDE * K, h = H * K;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } x.imageSmoothingEnabled = false; x.clearRect(0, 0, w, h);
    if (m) hit = false; if (hit && R() < .5) { word(t, mid, other, R() < .5 ? -1.5 : 1.5); }
    const look = (rows, mx) => { if ((t + (rows === O ? 1700 : 0)) % 4300 < 130) return 'z'; const g = t < seen ? aim : t % 9000 < 5200 ? mx < 75 ? 140 : 10 : 75 + (mx < 75 ? -75 : 75); return g < mx - 9 ? '<' : g > mx + 9 ? '>' : ''; };
    if (m) { word(t, mid, ink); x.clearRect(0, 0, w, h); const e = m * m * (3 - 2 * m), doll = (rows, px) => { const c = mascot(rows, rows === O ? (dark ? '#fff' : '') : dark ? '' : '#000'), h = c.height * S; return [c, at(px) - 7.5, 28 - h, c.width * S, h]; }; fold(e, t, small ? shade : ink, [doll(II, HO), doll(O, HI)]); if (m < .4) { x.globalAlpha = 1 - m * 2.5; beta(t, 30.5); x.globalAlpha = 1; } return; }
    const A = big && skit ? skit.f(Math.min(1, (t - skit.at) / skit.ms), t) : null, puppet = (rows, px, p = {}) => { const lift = p.x ? 0 : -3.5 * hop((t - swipe) / 420), line = rows === O ? (dark ? '#fff' : '') : dark ? '' : '#000', c = mascot(rows, line, look(rows, px + 7 + (p.x || 0))), sy = p.sy ?? 1, h = c.height * S * sy, l = Math.round((at(px + 7.5 + (p.x || 0)) - 7.5) * K), u = Math.max(0, Math.round((28 - h + (p.y || 0) + lift + (p.x ? 0 : rows === O ? bob : -bob)) * K)), one = S * K; if (p.x || p.y) { x.globalCompositeOperation = 'destination-out'; x.drawImage(halo(rows, !!line), l - one, u - Math.round(one * sy), 22 * one, Math.round((c.height + 2) * one * sy)); x.globalCompositeOperation = 'source-over'; } x.drawImage(c, l, u, c.width * one, Math.round(h * K)); };
    if (A && A.behind) puppet(A.behind === 'o' ? II : O, A.behind === 'o' ? HO - 7.5 : HI - 7.5, A[A.behind]);
    word(t, mid, ink, 0, A ? A.L : []); beta(t, big ? 30.5 : 18.5);
    if (big) { if (!A || A.behind !== 'o') puppet(II, HO - 7.5, A ? A.o : {}); if (!A || A.behind !== 'i') puppet(O, HI - 7.5, A ? A.i : {}); }
    if (!hit) return;
    for (let k = 0; k < 3; k++) { const y = (R() * H | 0) * K, b = Math.min((1 + (R() * 3 | 0)) * K, h - y), d = (R() < .5 ? -1 : 1) * (1 + (R() * 2 | 0)) * K, s = x.getImageData(0, y, w, b); x.clearRect(0, y, w, b); x.putImageData(s, d, y); }
    for (let k = 0; k < 3; k++) { x.fillStyle = k < 2 ? ink : other; x.fillRect((20 + R() * (WIDE - 52) | 0) * K, (R() * H | 0) * K, (2 + R() * 10 | 0) * K, K); }
  }
  /* little acts between the mascots and the letters, only while somebody looks at 2D, 3D or 4D. Each gets u from 0 to 1 and says where everyone is */
  const ease = u => u * u * (3 - 2 * u), hop = u => Math.sin(Math.max(0, Math.min(1, u)) * Math.PI), step = t => -Math.abs(Math.sin(t / 90)) * 1.2, out = u => u < .42 ? ease(u / .42) : u < .58 ? 1 : ease((1 - u) / .42);
  // the letters under somebody's feet go down like piano keys, so the top of each one is just where the feet are
  const press = (c, top = 21.8, wide = 7) => span.map(([l, w, bottom, h]) => { const n = Math.max(0, Math.min(1, 1 - (Math.max(l - c, c - l - w, 0) - 3) / wide)); return { sy: 1 + ((bottom - top) / h - 1) * ease(n) }; });
  const climb = c => -5.6 * ease(Math.max(0, Math.min(1, (c - 20) / 9, (130 - c) / 9))); // up onto the word and down again
  const walk = (u, t, from, to) => { const k = out(u), c = from + (to - from) * k, go = k > 0 && k < 1; return { k, c, x: c - from, y: climb(c) + (go ? step(t) : 0), L: press(c) }; };
  const ACTS = [
    // II strolls over the letters to O, they bounce together, and II strolls back
    [6200, (u, t) => { const w = walk(u, t, HI, 37), joy = w.k === 1 ? -Math.abs(Math.sin(t / 110)) * 1.4 : 0; return { i: { x: w.x, y: w.y + joy, sy: 1 + climb(w.c) / 75 }, o: { y: joy }, L: w.L }; }],
    // O hops from letter to letter, and each one sinks as O lands
    [6400, u => { const P = [HO, 43, 65.5, 88, 109, 88, 65.5, 43, HO], v = u * 8.6, n = Math.min(7, v | 0), f = Math.max(0, Math.min(1, (v - n - .22) / .78)), c = P[n] + (P[n + 1] - P[n]) * ease(f), high = q => q === HO ? 0 : -4.6, sit = hop(f), end = v >= 8; return { o: { x: end ? 0 : c - HO, y: end ? 0 : high(P[n]) + (high(P[n + 1]) - high(P[n])) * f - 2.2 * sit, sy: end ? 1 : (1 + climb(c) / 60) * (f <= 0 ? .92 : 1) }, L: end ? [] : press(c, 22.7, 6).map(m => ({ sy: m.sy + (1 - m.sy) * sit * .5 })) }; }],
    // II leans on the title until it squashes, then it springs back
    [3600, (u, t) => { const p = u < .55 ? ease(u / .55) : 0, w = u >= .55 ? Math.sin((u - .55) * 32) * (1 - u) * 5 : 0, d = -11 * p; return { i: { x: u < .55 ? d : -11 * Math.max(0, 1 - (u - .55) * 6), y: u < .55 ? step(t) * .5 : -4 * hop((u - .55) * 4) }, L: spots.map((s, n) => ({ dx: d * [.05, .25, .4, .55, .95][n] + w, sx: n === 0 || n === 3 ? 1 - .12 * p : 1, sy: 1 + .1 * p })) }; }],
    // O taps the first letter and a hop travels down the word until II hops too
    [3200, u => ({ o: { x: 5 * hop(u * 4) }, L: spots.map((s, n) => ({ dy: -4 * hop((u - .16 - n * .09) * 4.2), sy: 1 - .12 * hop((u - .36 - n * .09) * 7) })), i: { y: -5 * hop((u - .62) * 4) } })],
    // II hides behind the title and peeks out between two letters
    [5400, (u, t) => { const k = out(u), g = k === 1 ? 1 : Math.max(0, k * 6 - 5); return { behind: 'i', i: { x: (78.5 - HI) * k, y: k === 1 ? 2 * Math.sin(t / 220) : step(t) }, o: { y: k === 1 ? -3 * hop((t % 600) / 600) : 0 }, L: [{ dx: -3 * g }, { dx: -4 * g }, { dx: -4 * g }, { dx: 5 * g, sx: 1 - .25 * g }, {}] }; }],
    // both jump, and the word bounces when they land
    [2000, u => { const j = hop(u * 2.6), l = u > .385 ? Math.sin((u - .385) * 24) * (1 - u) : 0, sy = u < .08 ? .85 : 1; return { o: { y: -6 * j, sy }, i: { y: -6 * j, sy }, L: spots.map((s, n) => ({ sy: 1 - l * (n === 2 ? .3 : .22) })) }; }],
    // tug of war: O has the D, II has the O, and the word stretches between them
    [4600, (u, t) => { const k = Math.min(1, u * 6, (1 - u) * 6), s = Math.sin(u * 22) * 4 * k, r = 3 * k; return { o: { x: 3 * k + s - r * .5, y: Math.sin(t / 60) * .5 * k }, i: { x: -2 * k + s + r * .5, y: Math.cos(t / 60) * .5 * k }, L: spots.map((q, n) => ({ dx: s + r * [-.8, -.4, 0, .1, .8][n], sx: n === 0 || n === 3 ? 1 + .06 * k : 1, sy: 1 - .1 * k })) }; }],
    // the last letter turns into a ball: II kicks it over the word, O heads it back
    [4400, u => { const f = Math.max(0, Math.min(1, (u - .14) / .3)), g = Math.max(0, Math.min(1, (u - .5) / .3)), k = f - g, ball = Math.min(1, u * 9, (1 - u) * 7), dx = -79 * k, c = spots[4] + dx, L = press(c, 17, 9); L[4] = { dx, sy: 1 - .58 * ball, dy: -12.5 * ball * Math.min(1, Math.max(hop(f), hop(g), k) * 1.6) }; if (k < .06) L.forEach((m, n) => { if (n < 4) m.sy = 1 + (m.sy - 1) * k / .06; }); return { i: { x: -7 * hop((u - .06) * 7), y: -3 * hop((u - .74) * 5) }, o: { y: -5 * hop((u - .4) * 7) }, L }; }]];
  let skit = null, rest = 1500, playing = false, prev = -1, seen = 0, aim = 75, swipe = -9999, swiped = 0;
  const act = n => { if (!calm) { prev = n; skit = { at: performance.now(), ms: ACTS[n][0], f: ACTS[n][1] }; } }, where = e => { const r = cv.getBoundingClientRect(); return 75 + ((e.clientX - r.left) / r.width * WIDE - WIDE / 2) / far; };
  // they watch your finger, hop when you swipe, and a tap on either one starts something (the word still goes to Explore)
  addEventListener('pointermove', e => { aim = where(e); seen = performance.now() + 1800; }, { passive: true }); addEventListener('pointerdown', e => { aim = where(e); seen = performance.now() + 1800; }, { passive: true });
  document.addEventListener('scroll', () => { const n = performance.now(); if (n - swiped > 250) swipe = n; swiped = n; }, { capture: true, passive: true });
  cv.parentNode.addEventListener('click', e => { if (!big || !e.detail) return; const a = where(e), o = a < 27, i = a > 123; if (!o && !i) return; e.stopPropagation(); if (skit) return; const L = o ? [1, 3, 6, 5] : [0, 2, 4, 7]; act(L[Math.random() * 4 | 0]); });
  function acts(ms) {
    if (skit && (ms - skit.at > skit.ms || !big)) { skit = null; rest = ms + 2200 + Math.random() * 2600; }
    if (!skit && playing && big && !small && !m && ms > rest) { let n; do n = Math.random() * ACTS.length | 0; while (n === prev); prev = n; skit = { at: ms, ms: ACTS[n][0], f: ACTS[n][1] }; }
  }
  function play(on) { if (on && !playing) rest = performance.now() + 900; playing = on; }
  function set(isBig, isDark) { if (big === isBig && dark === isDark) return; big = isBig; dark = isDark; cv.classList.toggle('big', isBig); paint(performance.now(), false); }
  function tick(ms) {
    requestAnimationFrame(tick); const hit = ms < burst, on = m !== +small; if (big === null || document.hidden || ms - last < (on ? 14 : hit ? 80 : 30)) return; if (on) { const d = Math.min(.12, (ms - last) / 420); m = small ? Math.min(1, m + d) : Math.max(0, m - d); } last = ms; acts(ms);
    if (ms > next) { burst = ms + 160 + Math.random() * 120; next = burst + 11000 + Math.random() * 9000; } paint(ms, hit);
  }
  if (!calm) requestAnimationFrame(tick);
  // true turns the title into the little logo, false brings the long title and the mascots back
  function fit(on) { if (small === on) return; small = on; skit = null; document.body.classList.toggle('mini', on); if (calm) { m = +on; if (big !== null) paint(0, false); } }
  return { set, play, act, fit, tone: c => { if (shade !== c) { shade = c; if (calm && small) paint(0, false); } }, get small() { return small; }, cheer: () => { if (big && !skit) act(5); } };
})();
