/* The opening: about three seconds, and it starts by itself. On black, DIITO II flies in from the left and DIITO O from the right, each with a ribbon of rainbow behind it, until the two
   ribbons are one ring. The ring draws in and bursts over the whole screen. The app's own white or black is inside it, the title comes out in every color, and then hops to its real place at the
   top of the app. Both mascots are always whole. Drawn in the phone's real pixels. There is no sound, because phones allow sound only after a tap. A tap goes straight to the end. */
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
  // when things happen, in milliseconds: the circle is closed, it bursts, the title takes off, the app is there
  const RING = 1150, BURST = 1300, OUT = 2600, END = OUT + 560, { sin, cos, min, max, abs, round, PI, hypot } = Math, TURN = 2 * PI;
  const mix = (a, b, u) => a + (b - a) * u, cl = u => max(0, min(1, u)), at = (a, b) => cl((t - a) / (b - a)), glide = u => 1 - (1 - u) ** 4, soft = u => u * u * (3 - 2 * u);
  const over = u => u >= 1 ? 1 : 1 + 2.7 * (u - 1) ** 3 + 1.7 * (u - 1) ** 2; // shoots past the end, then comes back
  const boing = (from, ms, size) => t < from || t > from + ms ? 0 : size * cos((t - from) / ms * PI * 5) * (1 - (t - from) / ms) ** 2; // a wobble that dies out
  // the rainbow, from the outside in: so many thin lines that it looks like one smooth ribbon
  const HUES = [[255, 30, 80], [255, 120, 0], [255, 214, 0], [30, 222, 105], [0, 190, 255], [85, 70, 255], [225, 50, 255]], LINES = 30, hue = u => { const v = cl(u) * 6, k = min(5, v | 0), f = v - k; return `rgb(${HUES[k].map((c, n) => round(c + (HUES[k + 1][n] - c) * f))})`; }, BOW = Array.from({ length: LINES }, (_, i) => hue(i / (LINES - 1)));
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
  /* The flight. II comes in from the left and O from the right, one and a bit rounds each, and the way they fly closes into a circle. Each one pulls half a round of rainbow behind it, so at
     the end the two halves are one whole ring. a: how far along, in radians */
  const fit = () => min(1, (R - 20) / 78, (H / U / 2 - 40) / 78), ROUND = 66, THICK = 17, far = a => 1 + 2.3 * max(0, 1 - a / PI) ** 1.7, fly = u => TURN * (1 - (1 - u) ** 1.9);
  function ribbon(i, head, rad, wide, tail) { // filled from the outside in, each color over the one before, so that no gap can show between two of them
    const from = head - PI, N = 72, P = []; for (let n = 0; n <= N; n++) { const a = from + PI * n / N + (n === N && tail < .02 ? .01 : 0), r = rad * far(a), b = PI * (1 - i) + a, w = wide * (1 - tail * (1 - n / N) ** 1.5); P.push([cos(b), sin(b), r, w]); }
    for (let k = 0; k < LINES; k++) { x.fillStyle = BOW[k]; x.beginPath(); const u = .5 - k / LINES; P.forEach(([c, s, r, w], n) => { const d = r + w * u; n ? x.lineTo(c * d, s * d) : x.moveTo(c * d, s * d); }); for (let n = N; n >= 0; n--) { const [c, s, r, w] = P[n], d = r - w / 2; x.lineTo(c * d, s * d); } x.fill(); }
  }
  function hoop(r, wide) { if (r - wide / 2 > hypot(R, B) + 2) return; const n = wide < 6 ? 12 : LINES; for (let k = 0; k < n; k++) { const o = r + wide * (.5 - k / n), i = r - wide / 2; if (o <= 0) continue; x.fillStyle = BOW[k * LINES / n | 0]; x.beginPath(); x.arc(0, 0, o, 0, TURN); if (i > 0) x.arc(0, 0, i, 0, TURN, true); x.fill(); } }
  const slate = document.createElement('canvas'), sx = slate.getContext('2d'); // the title filled with rainbow, which runs off it to the right

  function draw() {
    const live = typeof Head !== 'undefined' && Head.pose ? Head.pose() : {}, { geo, at: X, mid: C } = live.ready ? live : REST, dark = live.ready ? live.dark : matchMedia('(prefers-color-scheme:dark)').matches, ground = dark ? '#000' : '#fff', ink = dark ? '#fff' : '#000', { II, O } = DIITOS, F = fit(), rad = ROUND * F, wide = THICK * F, size1 = 1.55 * F;
    const go = calm ? at(OUT, END) : at(OUT + 210, OUT + 420), burst = calm ? 1 : at(BURST, BURST + 720); root.classList.toggle('opening', go === 0); root.style.background = burst < 1 ? '#000' : ground;
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, cv.width, cv.height); x.globalAlpha = 1 - go; x.fillStyle = burst < 1 ? '#000' : ground; x.fillRect(0, 0, cv.width, cv.height); x.globalAlpha = 1; x.setTransform(K, 0, 0, K, X0, Y0); x.imageSmoothingEnabled = false;
    if (t < BURST && !calm) {
      const a = fly(at(0, RING)), pull = at(RING, BURST), tight = 1 - .17 * soft(pull), tail = 1 - soft(at(RING * .5, RING * .96)), hop1 = abs(sin(t / 120)) * (1 - at(RING * .7, RING)) * 2;
      if (t < RING) { ribbon(0, a, rad, wide, tail); ribbon(1, a, rad, wide, tail); } else hoop(rad * tight, wide * (1 + .25 * pull));
      [[II, '', 0], [O, '#fff', 1]].forEach(([kind, edge, i]) => { const b = PI * (1 - i) + a, r = rad * far(a) * tight, px = cos(b) * r, py = sin(b) * r, left = px < 0, fast = t < RING - 190, pose = pull ? 'squat' : fast ? 'air' : 'fall'; doll(kind, edge, px, py + 15 * size1 - hop1, size1, 1, 1, fast ? (sin(b) < 0 ? '>' : '<') : left ? '>' : '<', pose); });
      return;
    }
    if (burst < 1) { // the ring opens over the whole screen, and the app's own white or black is inside it
      const u = burst < .12 ? burst * 1.2 : mix(.144, 1, ((burst - .12) / .88) ** 1.7), full = hypot(R, H / U / 2 + 10) + 90, r = mix(rad * .83, full, u), w = mix(wide * 1.25, 84, u); x.fillStyle = ground; x.beginPath(); x.arc(0, 0, r, 0, TURN); x.fill(); hoop(r, w);
    }
    if (!calm) for (const [late, w] of [[170, 7], [300, 3]]) { const u = at(BURST + late, BURST + late + 760); if (u > 0 && u < 1) hoop(mix(8, hypot(R, B) + 12, u * u * (1.6 - .6 * u)), w * F); } // two thin ones after it
    const up = at(OUT, OUT + 470), r = document.querySelector('#head')?.getBoundingClientRect(), home = r && r.width > 100 ? (r.top - H / 2) / U + MID : 22 - H / U / 2, rise = calm || up <= 0 ? 0 : (u => u < .22 ? -.02 * sin(u / .22 * PI) : soft((u - .22) / .78))(up), mid = mix(0, home, rise);
    const dip = up > 0 && up < .22 ? 1 - .3 * sin(up / .22 * PI) : up < 1 && up > 0 ? 1 + .3 * sin((up - .22) / .78 * PI) : 1, open = i => calm ? 1 : over(at(BURST + 110 + abs(i - 2) * 55, BURST + 480 + abs(i - 2) * 55)), S = calm ? 1 : glide(at(BURST, BURST + 620));
    const write = (q, c) => geo.forEach((g, i) => { const n = open(i) * dip; if (n > .02) letter(q, i, g, X(g[0] + g[2] / 2) - C, mid + g[1] + g[3] / 2 - MID + g[3] * n / 2, n, c); });
    write(x, ink); const shine = calm ? 1 : at(BURST + 560, BURST + 1160);
    if (shine < 1) { // the letters come out of the burst in every color, and the color slides off
      const h = 50, w = round(2 * R * K); if (slate.width !== w || slate.height !== round(h * K)) { slate.width = w; slate.height = round(h * K); } sx.setTransform(1, 0, 0, 1, 0, 0); sx.globalCompositeOperation = 'source-over'; sx.clearRect(0, 0, slate.width, slate.height); sx.setTransform(K, 0, 0, K, round(R * K), round(h / 2 * K)); write(sx, '#000');
      sx.globalCompositeOperation = 'source-in'; const edge = mix(-110, 110, soft(shine)), G = sx.createLinearGradient(-75, 0, 75, 0); BOW.forEach((c, i) => G.addColorStop(((i / (LINES - 1)) + 0), c)); sx.fillStyle = G; sx.fillRect(-R, -h / 2, 2 * R, h);
      sx.globalCompositeOperation = 'destination-out'; sx.beginPath(); sx.moveTo(-R - 30, -h / 2); sx.lineTo(edge + 8, -h / 2); sx.lineTo(edge - 8, h / 2); sx.lineTo(-R - 30, h / 2); sx.fill(); x.drawImage(slate, -round(R * K) / K, -round(h / 2 * K) / K, slate.width / K, slate.height / K);
    }
    const hit = calm ? 0 : boing(BURST + 300, 420, .1), glad = !calm && t > BURST + 640 && t < BURST + 1240, act = glad ? DIITOS.cel('hop', t - BURST - 640) : ['', 0], z = mix(size1, .75, S);
    [[II, 19, dark ? '' : '#000'], [O, 131, dark ? '#fff' : '']].forEach(([kind, end, edge], i) => doll(kind, edge, mix((i ? rad : -rad) * .83, X(end) - C, S), mix(15 * size1, mid + 27 - MID, S) + act[1] * z, z, 1 - hit, (1 + hit) * mix(1, dip, .5), !calm && (glad || S < .9) ? '^' : '', !glad && S < .8 && !calm ? 'air' : act[0]));
    if (calm) cv.style.opacity = 1 - go;
  }
  // while the app is still loading: a small ring that turns
  const wait = ms => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.fillStyle = '#000'; x.fillRect(0, 0, cv.width, cv.height); root.style.background = '#000'; if (ms < 350 || calm) return; x.setTransform(K, 0, 0, K, X0, Y0); const a = ms / 260; x.lineWidth = 1.6; for (let i = 0; i < 48; i++) { x.globalAlpha = min(1, (ms - 350) / 250) * (i / 48); x.strokeStyle = BOW[i * LINES / 48 | 0]; x.beginPath(); x.arc(0, 0, 8, a + i / 48 * TURN, a + (i + 1.4) / 48 * TURN); x.stroke(); } x.globalAlpha = 1; };
  function finish() { if (done) return; done = true; if (typeof Head !== 'undefined') Head.bye(); root.style.background = ''; root.classList.remove('opening', 'landing'); removeEventListener('resize', size); box.remove(); }
  let born = 0, calmly = 0, on = false; // it starts by itself, once everything is loaded and the phone keeps up, so that it never stutters
  function tick(ms) {
    if (done) return; requestAnimationFrame(tick); born ||= ms; const gap = last ? ms - last : 99, step = min(gap, 34); last = ms;
    if (!on) { calmly = document.readyState === 'complete' && gap < 30 ? calmly + 1 : 0; if (calmly < 5 && ms - born < 2600) return wait(ms - born); on = true; if (calm) t = OUT - 900; }
    t += step; if (t >= END) return finish(); draw();
  }
  const skip = () => { if (on && t > 350 && t < OUT) { t = OUT; draw(); } };
  let came = 0; try { came = sessionStorage.getItem('opened'); sessionStorage.removeItem('opened'); } catch (e) {} if (came) { finish(); return { finish, skip: finish }; } // they just joined or signed in, so they have already seen it
  root.classList.add('opening', 'landing'); box.style.background = 'none'; /* from here on the canvas is the ground, and the app shows through it at the end */ size(); wait(0); addEventListener('resize', size); box.addEventListener('click', skip); setTimeout(finish, 9000); /* whatever happens, the app gets shown */ requestAnimationFrame(tick);
  return { END, skip, finish, hold: ms => { done = true; t = ms; size(); draw(); } };
})();
