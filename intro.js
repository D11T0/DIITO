/* The opening: about three seconds, and it starts by itself. One thin line of running rainbow, the same as on Explore, shoots across a black screen. Everything under it turns white, and
   DIITO II comes up out of it on the black side and DIITO O on the white one. The line bends and the two halves swirl around each other like yin and yang, each one holding the mascot of the
   other color. They settle with black on the left and white on the right, the title opens across both, and the line wipes the screen to the app's own white or black. Then the title hops to
   its real place at the top of the app. Drawn in the phone's real pixels. There is no sound, because phones allow sound only after a tap. A tap goes straight to the end. */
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
  const cv = box.querySelector('canvas'), x = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, root = document.documentElement;
  // when things happen, in milliseconds: the white half, the swirl from and to, the title, the wipe from and to, the title takes off, the app is there
  const HALF = 260, SWIRL = 560, STILL = 1840, NAME = 1700, WIPE = 2260, CLEAN = 2660, OUT = 2700, END = OUT + 520, { sin, cos, min, max, abs, round, PI, hypot, acos } = Math, TURN = 2 * PI;
  const mix = (a, b, u) => a + (b - a) * u, cl = u => max(0, min(1, u)), at = (a, b) => cl((t - a) / (b - a)), glide = u => 1 - (1 - u) ** 4, soft = u => u * u * (3 - 2 * u);
  const over = u => u >= 1 ? 1 : 1 + 2.7 * (u - 1) ** 3 + 1.7 * (u - 1) ** 2; // shoots past the end, then comes back
  const boing = (from, ms, size) => t < from || t > from + ms ? 0 : size * cos((t - from) / ms * PI * 5) * (1 - (t - from) / ms) ** 2; // a wobble that dies out
  // the line on Explore: forty-two colors that run along it
  const BOW = (() => { const K = [[255, 45, 85], [255, 140, 0], [255, 214, 0], [25, 216, 107], [0, 190, 255], [90, 61, 255], [255, 45, 208]]; return Array.from({ length: 168 }, (_, i) => { const k = i / 24 | 0, f = i % 24 / 24; return K[k].map((c, n) => c + (K[(k + 1) % 7][n] - c) * f); }); })(), tint = [0, 1].map(d => BOW.map(c => `rgb(${c.map(v => round(v * .84 + (d ? 20 : 41)))})`));
  // the stage counts in the title's own small squares, with 0,0 in the middle of the screen, so the last picture is exactly the title of the app. K: how many of the phone's real pixels one unit is
  const REST = { at: v => 88 + (v - 75) * 1.55, geo: [[28, 11, 34.1, 13, 31.7, 15.75, 26.7, 3.5], [64.7, 11, 3.8, 13], [71.05, 11, 3.8, 13], [77.55, 11, 33, 13, 5.1, 3.9], [112.9, 11, 9, 13, 116.6, 15.75, 1.6, 3.5]], mid: 88 }, MID = 17.5;
  let U = 2, K = 4, W = 0, H = 0, X0 = 0, Y0 = 0, R = 0, B = 0, t = 0, last = 0, done = false; // R and B: how far it is from the middle to the sides and to the bottom of the picture
  function size() {
    W = innerWidth; const all = box.clientHeight, sharp = min(3, max(1, devicePixelRatio || 1)), r = document.querySelector('#head')?.getBoundingClientRect(); H = all - 140; U = (r && r.width > 100 ? r.width : min(W, 560)) / 232; K = U * sharp;
    cv.width = round(W * sharp); cv.height = round(all * sharp); cv.style.cssText = `width:${W}px;height:${all}px;left:0;top:0`; X0 = round(W / 2 * sharp); Y0 = round(H / 2 * sharp); R = W / U / 2; B = (all - H / 2) / U;
  }
  const q = v => round(round(v * 4) / 4 * K) / K; // the title and the two stay on the app's own squares
  const doll = (kind, edge, cx, foot, z, w = 1, h = 1, look = '', pose = '') => { const c = DIITOS.mascot(kind, edge, look, pose), a = q(c.width * z * w), b = q(c.height * z * h); x.drawImage(c, q(cx - a / 2), q(foot) - b, a, b); };
  function letter(x, i, g, X, foot, tall, c) { // one letter of the title, in its own proportions, tall times as high
    const h = g[3] * tall, w = g[2] * 1.55, grow = min(tall, 1 + (tall - 1) * .25), [v, k] = i === 3 ? [g[5], g[4]] : i % 4 ? [0, 0] : [g[4] - g[0], g[5] - g[1]]; x.fillStyle = c; DIITOS.glyph(x, i, X - w / 2, foot - h, w, h, v * 1.55, k * grow, 0, q);
  }
  /* The swirl. The line is two arms from the middle, and one is the other turned around. aim: where an arm points, so far from the middle. curl: how much of a yin and yang it is, from a straight line to the whole curve.
     The ends of the line follow a little later than its middle, the way milk turns in coffee */
  const fit = () => min(1, (R - 8) / 108, (H / U / 2 - 12) / 108), spin = ms => 1.5 * PI * soft(soft(cl((ms - SWIRL) / (STILL - 130 - SWIRL))) * .35 + cl((ms - SWIRL) / (STILL - 130 - SWIRL)) * .65), curl = ms => soft(cl((ms - SWIRL) / 420)) * soft(cl((STILL - 130 - ms) / 420));
  const aim = (r, ms) => spin(ms - min(r, 260) * .6) - 2.1 * curl(ms) * (.5 + .5 * cos(PI * min(1, r / (150 * fit())))), arm = ms => { const far = hypot(R, B) * 1.15, P = []; for (let r = 0; r <= far; r += 2) P.push([r, aim(r, ms)]); return P; };
  function halves(ms, off) { // the white side, and the line along its edge
    const P = arm(ms), E = P[P.length - 1], run = [...P.slice(1).reverse().map(([r, a]) => [off - cos(a) * r, -sin(a) * r]), [off, 0], ...P.slice(1).map(([r, a]) => [off + cos(a) * r, sin(a) * r])];
    x.fillStyle = '#fff'; x.beginPath(); run.forEach(([a, b], n) => n ? x.lineTo(a, b) : x.moveTo(a, b)); for (let k = 0; k <= 24; k++) { const a = E[1] + PI * k / 24, r = E[0] * 1.5; x.lineTo(off + cos(a) * r, sin(a) * r); } x.fill(); rainbow(run);
  }
  const rainbow = run => { // each piece in its own color, a bit longer than it has to be, so that no gap can show
    let d = 0; const T = tint[shadow ? 1 : 0], mid = run.length >> 1, L = [0]; for (let n = 1; n < run.length; n++) L[n] = d += hypot(run[n][0] - run[n - 1][0], run[n][1] - run[n - 1][1]); x.lineWidth = 4 / U; x.lineCap = 'round'; x.lineJoin = 'round';
    for (let n = 1; n < run.length; n++) { const a = run[n - 1], b = run[n]; if (min(abs(a[0]), abs(b[0])) > R + 9 || min(abs(a[1]), abs(b[1])) > B + 9) continue; x.strokeStyle = T[((Math.floor((L[n] - L[mid]) * .72 - clock * .11) % 168) + 168) % 168]; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); }
  }, straight = (l, r) => { const P = []; for (let a = l; a < r; a += 2) P.push([a, 0]); P.push([r, 0]); rainbow(P); };
  const slate = document.createElement('canvas'), sx = slate.getContext('2d'); let clock = 0, shadow = false; // slate: the title, before it is turned inside out over the two halves

  function draw() {
    const live = typeof Head !== 'undefined' && Head.pose ? Head.pose() : {}, { geo, at: X, mid: C } = live.ready ? live : REST, dark = shadow = live.ready ? live.dark : matchMedia('(prefers-color-scheme:dark)').matches, ground = dark ? '#000' : '#fff', ink = dark ? '#fff' : '#000', { II, O } = DIITOS, F = fit(), big = 1.9 * F;
    const go = calm ? at(OUT, END) : at(OUT + 190, OUT + 400), both = !calm && t < CLEAN; root.classList.toggle('opening', go === 0); root.style.background = both ? '#000' : ground;
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, cv.width, cv.height); x.globalAlpha = 1 - go; x.fillStyle = both ? '#000' : ground; x.fillRect(0, 0, cv.width, cv.height); x.globalAlpha = 1; x.setTransform(K, 0, 0, K, X0, Y0); x.imageSmoothingEnabled = false;
    if (both && t < SWIRL) {
      const e = mix(14, R + 4, glide(at(0, 380))), white = glide(at(HALF, SWIRL)) * (B + 4), peek = over(at(HALF + 40, SWIRL - 20)), tall = 27 * big; if (t > HALF) { x.fillStyle = '#fff'; x.fillRect(-R - 2, 0, 2 * R + 4, white); }
      if (peek > 0) for (const i of [0, 1]) { x.save(); x.beginPath(); i ? x.rect(-R, 0, 2 * R, B) : x.rect(-R, -B, 2 * R, B); x.clip(); const c = mix(i ? -tall * .6 : tall * .6, i ? 50 * F : -50 * F, peek); doll(i ? O : II, i ? '#fff' : '#000', 0, c + tall / 2, big, 1, 1, '', peek < .9 ? 'up' : ''); x.restore(); }
      straight(-e, e); return;
    }
    const S = calm ? 1 : soft(at(NAME - 60, NAME + 380)); if (both) halves(t, (dark ? 1 : -1) * (R + 6) * at(WIPE, CLEAN) ** 2 * (3 - 2 * at(WIPE, CLEAN)));
    const up = at(OUT, OUT + 440), r = document.querySelector('#head')?.getBoundingClientRect(), home = r && r.width > 100 ? (r.top - H / 2) / U + MID : 22 - H / U / 2, rise = calm || up <= 0 ? 0 : (u => u < .22 ? -.02 * sin(u / .22 * PI) : soft((u - .22) / .78))(up), mid = mix(0, home, rise);
    const dip = up > 0 && up < .22 ? 1 - .3 * sin(up / .22 * PI) : up < 1 && up > 0 ? 1 + .3 * sin((up - .22) / .78 * PI) : 1, open = i => calm ? 1 : over(at(NAME + 60 + abs(i - 2) * 55, NAME + 400 + abs(i - 2) * 55));
    const write = (q, c) => geo.forEach((g, i) => { const n = open(i) * dip; if (n > .02) letter(q, i, g, X(g[0] + g[2] / 2) - C, mid + g[1] + g[3] / 2 - MID + g[3] * n / 2, n, c); });
    if (!both) write(x, ink); else if (t > NAME) { // white on black and black on white
      const h = 50, l = -round(R * K), u = -round(h / 2 * K); if (slate.width !== cv.width || slate.height !== round(h * K)) { slate.width = cv.width; slate.height = round(h * K); } sx.setTransform(1, 0, 0, 1, 0, 0); sx.clearRect(0, 0, slate.width, slate.height); sx.setTransform(K, 0, 0, K, -l, -u); write(sx, '#fff');
      x.setTransform(1, 0, 0, 1, X0, Y0); x.globalCompositeOperation = 'difference'; x.drawImage(slate, l, u); x.globalCompositeOperation = 'source-over'; x.setTransform(K, 0, 0, K, X0, Y0);
    }
    // each one sits in the middle of its own half, as far from one arm as from the other
    const s = curl(t), D = (50 + 8 * s) * F, a = aim(D, t) + PI / 2, glad = !calm && t > WIPE - 40 && t < WIPE + 560, act = glad ? DIITOS.cel('hop', t - WIPE + 40) : ['', 0], z = mix(big, .75, S), tall = 27 * big;
    [[II, 19, both || !dark ? '#000' : '', -1], [O, 131, both || dark ? '#fff' : '', 1]].forEach(([kind, end, edge, side], i) => { const px = side * cos(a) * D, py = side * sin(a) * D; doll(kind, edge, mix(px, X(end) - C, S), mix(py + tall / 2, mid + 27 - MID, S) + act[1] * z, z, 1, mix(1, dip, .5), glad ? '^' : s > .2 ? (px > 4 ? '<' : px < -4 ? '>' : '') : '', s > .3 ? 'air' : s > 0 && t > STILL - 500 ? 'fall' : act[0]); });
    if (calm) cv.style.opacity = 1 - go;
  }
  // while the app is still loading: a short piece of the line, with the colors running through it
  const wait = ms => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.fillStyle = '#000'; x.fillRect(0, 0, cv.width, cv.height); root.style.background = '#000'; if (calm) return; x.setTransform(K, 0, 0, K, X0, Y0); const e = 14 * glide(cl(ms / 300)); if (e > .5) straight(-e, e); };
  function finish() { if (done) return; done = true; if (typeof Head !== 'undefined') Head.bye(); root.style.background = ''; root.classList.remove('opening', 'landing'); removeEventListener('resize', size); box.remove(); }
  let born = 0, calmly = 0, on = false; // it starts by itself, once everything is loaded and the phone keeps up, so that it never stutters
  function tick(ms) {
    if (done) return; requestAnimationFrame(tick); born ||= ms; const gap = last ? ms - last : 99, step = min(gap, 34); last = ms; clock += step;
    if (!on) { calmly = document.readyState === 'complete' && gap < 30 ? calmly + 1 : 0; if (calmly < 5 && ms - born < 2600) return wait(ms - born); on = true; if (calm) t = OUT - 900; }
    t += step; if (t >= END) return finish(); draw();
  }
  const skip = () => { if (on && t > 350 && t < OUT) { t = OUT; draw(); } };
  let came = 0; try { came = sessionStorage.getItem('opened'); sessionStorage.removeItem('opened'); } catch (e) {} if (came) { finish(); return { finish, skip: finish }; } // they just joined or signed in, so they have already seen it
  root.classList.add('opening', 'landing'); box.style.background = 'none'; /* from here on the canvas is the ground, and the app shows through it at the end */ size(); wait(0); addEventListener('resize', size); box.addEventListener('click', skip); setTimeout(finish, 9000); /* whatever happens, the app gets shown */ requestAnimationFrame(tick);
  return { END, skip, finish, hold: ms => { done = true; t = clock = ms; size(); draw(); } };
})();
