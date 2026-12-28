/* The opening. DIITO O and DIITO II float around the screen until somebody taps, because phones allow sound only after a tap. The tap starts a cartoon of about
   five seconds: O shoots off, II flies up close until its eyes fill the screen, the eyes blink and open onto a rainbow that flows like liquid. IIDON rises, the two
   land on it and run. It rains OMIINS: II leaps for them, a big one knocks O flat. They jump off together, and the thump shoots D I I T O out of the floor.
   The letters slam down into the title, rings of color fly out, and the title hops to its real place at the top of the app. A second tap goes straight to the end. */
// MOZOW's two mascots, also used by the title in head.js. '#' is black, 'w' is white, '.' is nothing. gaze gives the rows with the eyes closed ('z') or looking left or right
const DIITOS = (() => {
  const ears = n => Array(n), II = [
    '..######..######..', ...ears(8).fill('..#wwww#..#wwww#..'), '..#ww########ww#..', '..#wwwwwwwwwwww#..', '.#wwwwwwwwwwwwww#.', '.#wwwwwwwwwwwwww#.', '.#wwww##ww##wwww#.', '.#wwww##ww##wwww#.', '.#wwww##ww##wwww#.', '.#wwww##ww##wwww#.', '#wwwww##ww##wwwww#', '#wwwww##ww##wwwww#', '#wwwwwwwwwwwwwwww#', '#ww#wwwwwwwwww#ww#', '#ww#wwwwwwwwww#ww#', '#ww#wwwwwwwwww#ww#', '#ww#ww######ww#ww#', '#ww#www#..#www#ww#', '####www#..#www####', '...#www#..#www#...', '...#www#..#www#...', '...#www#..#www#...', '...#www#..#www#...', '....###....###....'];
  const O = [
    '..######..######..', ...ears(8).fill('..######..######..'), '..###wwwwwwww###..', '..##############..', '.################.', '.######wwww######.', '.####wwwwwwww####.', '.####ww####ww####.', '.###ww######ww###.', '####ww######ww####', '####ww######ww####', '#####ww####ww#####', '#####wwwwwwww#####', '#######wwww#######', '##################', '###.##########.###', '###.##########.###', '###.##wwwwww##.###', '###.####..####.###', '.##.####..####.##.', '....####..####....', '....####..####....', '....####..####....', '....####..####....'];
  const gaze = (kind, look) => kind.map((r, j) => !look ? r : look === '^' ? (kind === O ? (j < 16 || j > 20 ? r : j === 16 ? r : r.replace(/w/g, '#')) : j < 13 || j > 18 ? r : j === 15 || j === 16 ? r.slice(0, 4) + (j === 15 ? 'w##wwwwww##w'.slice(0, 5) + 'wwwwww##w'.slice(1, 6) : '#ww#ww#ww#') + r.slice(14) : r.replace(/w##/g, 'www')) : kind === O ? (j < 12 || j > 20 ? r : look === 'z' ? (j === 16 || j === 17 ? '####wwwwwwwwww####' : r.replace(/w/g, '#')) : look === '<' ? r.replace(/#(w.*w)/, '$1#') : r.replace(/(w.*w)#/, '#$1')) : j < 13 || j > 18 ? r : look === 'z' ? (j < 17 ? r.replace(/w##/g, 'www') : r) : look === '<' ? r.replace(/w(##ww##)/, '$1w') : r.replace(/(##ww##)w/, 'w$1'));
  /* How the two move: a few strong drawings, each held for a tenth of a second, made out of the one MOZOW drew. duck and long: rows taken out of the legs or put in. ears: the
     same for the ears, which hang behind. apart: feet to the sides. lift: one foot, or both, off the ground. arms: out or up. lean: the top goes sideways. rot: falls over */
  const POSE = { dip: { duck: 1 }, squat: { duck: 4, apart: 2, ears: 2 }, up: { long: 1, arms: 'out', ears: 1 }, air: { arms: 'up', lift: 'lr', apart: 2 }, fall: { arms: 'up', ears: -2, apart: 1 }, stepL: { duck: 1, lift: 'l', lean: 2, apart: 1 }, stepR: { duck: 1, lift: 'r', lean: -2, apart: 1 }, wobL: { lean: -3, duck: 1 }, wobR: { lean: 3, duck: 1 }, pull: { lean: -4, duck: 2, apart: 1 }, tilt: { rot: .8, arms: 'out' }, flat: { rot: Math.PI / 2 } }, PAD = 5;
  const shapes = {}, shape = (kind, look = '', name = '') => shapes[(kind === O) + look + '/' + name] ??= (() => {
    const p = POSE[name]; if (!p) return gaze(kind, look); const two = kind === II, W = 18 + 2 * PAD, G = gaze(kind, look).map(q => [...'.'.repeat(PAD) + q + '.'.repeat(PAD)]), leg = two ? 26 : 27, C = PAD + 9;
    const set = (j, i, c) => { G[j][PAD + i] = c; G[j][PAD + 17 - i] = c; }; // both sides at once
    if (p.arms) {
      for (let j = two ? 20 : 22; j < (two ? 26 : 27); j++) for (let i = 0; i < 3; i++) set(j, i, '.'); // the arms that hang down are gone
      if (two) (p.arms === 'up' ? [[12, '####.'], [13, '#ww##'], [14, '#ww#.'], [15, '#ww#.'], [16, '#ww#.'], [17, '#www#'], [18, '#wwww'], [19, '.####']] : [[17, '#####'], [18, '#wwww'], [19, '#wwww'], [20, '#####']]).forEach(([j, q]) => [...q].forEach((c, i) => c !== '.' && set(j, i - (p.arms === 'up' ? 3 : 4), c)));
      else (p.arms === 'up' ? [[11, '###'], [12, '###'], [13, '###'], [14, '###'], [15, '###'], [16, '###'], [17, '###'], [18, '####'], [19, '####'], [20, '.###']] : [[18, '#####'], [19, '#####'], [20, '#####']]).forEach(([j, q]) => [...q].forEach((c, i) => c !== '.' && set(j, i - (p.arms === 'up' ? 4 : 5), c)));
    }
    for (const side of [0, 1]) { // each leg on its own
      const from = side ? C : 0, to = side ? W : C, L = G.slice(leg).map(q => q.slice(from, to)); if ((p.lift || '').includes(side ? 'r' : 'l')) { L.splice(0, 2); L.push(Array(to - from).fill('.'), Array(to - from).fill('.')); }
      L.forEach((q, j) => { for (let k = 0; k < (p.apart || 0); k++) { if (side) { q.pop(); q.unshift('.'); } else { q.shift(); q.push('.'); } } for (let i = 0; i < q.length; i++) G[leg + j][from + i] = q[i]; });
    }
    if (p.duck) G.splice(leg, p.duck); if (p.long) for (let k = 0; k < p.long; k++) G.splice(leg, 0, [...G[leg]]); if (p.ears > 0) G.splice(2, p.ears); else for (let k = 0; k < -(p.ears || 0); k++) G.splice(2, 0, [...G[2]]);
    if (p.lean) G.forEach((q, j) => { const n = Math.round((1 - j / (G.length - 1)) * p.lean); for (let k = 0; k < Math.abs(n); k++) { if (n > 0) { q.pop(); q.unshift('.'); } else { q.shift(); q.push('.'); } } });
    if (p.rot) { // turned over square by square
      const h = G.length, c = Math.cos(p.rot), z = Math.sin(p.rot), N = 38, out = Array.from({ length: N }, (_, y) => Array.from({ length: N }, (_, x) => { const a = x - (N - 1) / 2, b = y - (N - 1) / 2; return (G[Math.round(-a * z + b * c + (h - 1) / 2)] || [])[Math.round(a * c + b * z + (W - 1) / 2)] || '.'; })); while (!/[#w]/.test(out[out.length - 1].join(''))) out.pop(); while (!/[#w]/.test(out[0].join(''))) out.shift(); return out.map(q => q.join(''));
    }
    return G.map(q => q.join(''));
  })();
  // what they do, as drawings and how far off the ground, in their own pixels. t: how long they have been at it
  const CELS = { idle: [['', 0], ['', 0], ['dip', 0], ['dip', 0]], walk: [['stepL', 0], ['', -1], ['stepR', 0], ['', -1]], hop: [['squat', 0, '^'], ['up', -1, '^'], ['air', -6, '^'], ['fall', -3, '^']], swim: [['stepL', 0], ['stepL', 0], ['', 0], ['stepR', 0], ['stepR', 0], ['', 0]] }, cel = (does, t, ms = 100) => CELS[does][Math.floor(Math.max(0, t) / ms) % CELS[does].length];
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
const Intro = (() => {
  const box = document.querySelector('#intro'); if (!box) return {};
  const cv = box.querySelector('canvas'), x = cv.getContext('2d'), say = box.querySelectorAll('b'), line = box.querySelector('p'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, root = document.documentElement;
  // when things happen: the eyes open onto the rainbow, II leaps for the OMIINS, a big one knocks O over, both jump off IIDON, they land, everything slams into the title, the title takes off
  const BACK = 640, LEAP = 1420, BONK = 1700, JUMP = 2330, LAND = 2740, SLAM = 3520, OUT = 4420, END = OUT + 560, K = 4, { sin, cos, min, max, round, PI, hypot } = Math;
  const mix = (a, b, u) => a + (b - a) * u, cl = u => max(0, min(1, u)), at = (a, b) => cl((t - a) / (b - a)), glide = u => 1 - (1 - u) ** 4, soft = u => u * u * (3 - 2 * u);
  const over = u => u >= 1 ? 1 : 1 + 2.7 * (u - 1) ** 3 + 1.7 * (u - 1) ** 2; // shoots past the end, then comes back
  const boing = (from, ms, size) => t < from || t > from + ms ? 0 : size * cos((t - from) / ms * PI * 5) * (1 - (t - from) / ms) ** 2; // a wobble that dies out
  const BOW = (() => { const K = [[255, 45, 85], [255, 140, 0], [255, 214, 0], [25, 216, 107], [0, 190, 255], [90, 61, 255], [255, 45, 208]]; return Array.from({ length: 42 }, (_, i) => { const k = i / 6 | 0, f = i % 6 / 6; return K[k].map((c, n) => Math.round(c + (K[(k + 1) % 7][n] - c) * f)); }); })(), HUES = ['#ff1f3d', '#ff7a00', '#ffd60a', '#19d86b', '#00c2ff', '#3a4dff', '#b52bff'];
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
  const doll = (kind, edge, cx, foot, z, w = 1, h = 1, look = '', pose = '') => { const c = DIITOS.mascot(kind, edge, look, pose), a = c.width * z * w, b = c.height * z * h; x.drawImage(c, q(cx - a / 2), q(foot - b), q(a), q(b)); };
  // one letter of the title, in its own proportions, tall times as high. fat: how much bigger it is on every side
  function letter(i, g, X, foot, wide, tall, c, fat = 0) {
    const h = g[3] * tall, w = g[2] * 1.55 * wide, thick = v => v * 1.55 * wide, grow = min(tall, 1 + (tall - 1) * .25), [v, k] = i === 3 ? [g[5], g[4]] : i % 4 ? [0, 0] : [g[4] - g[0], g[5] - g[1]]; x.fillStyle = c; DIITOS.glyph(x, i, X - w / 2, foot - h, w, h, thick(v), k * grow, fat, q);
  }
  /* The rainbow, flowing like liquid in big squares: slow waves push each other around, and the 42 colors follow. It shines where a wave is high and is a little darker where it is low */
  const wet = document.createElement('canvas'), wx = wet.getContext('2d'), WET = 3; let wd;
  function flow(ms) {
    const w = Math.ceil((R - L) / WET), h = Math.ceil((B - T) / WET); if (wet.width !== w || wet.height !== h || !wd) { wet.width = w; wet.height = h; wd = wx.createImageData(w, h); } const D = wd.data, s = ms / 1000;
    for (let j = 0, o = 0; j < h; j++) { const y = (T + j * WET) / 60, a0 = sin(y * 1.5 + s * 1.5), b0 = 1.2 * sin(y * .9 - s * 1.1); for (let i = 0; i < w; i++, o += 4) {
      const X = (L + i * WET) / 60, a = sin(X * 1.7 - s * 1.3 + b0) + a0, b = sin((X + y) * 1.1 + a * 1.25 + s * 1.7) + .5 * sin(X * 2.3 - y * 1.9 + a + s * 2.1), v = (b * 1.15 + a * .55 - s * 1.5) * 7 + 420, k = Math.floor(v), C = BOW[k % 42], g = cos(b * 2.6 + a * 1.5), n = g > .97 ? .7 : g > .9 ? .4 : g > .78 ? .18 : 0, m = g < -.8 ? .82 : g < -.5 ? .91 : 1;
      D[o] = C[0] * m + (255 - C[0]) * n; D[o + 1] = C[1] * m + (255 - C[1]) * n; D[o + 2] = C[2] * m + (255 - C[2]) * n; D[o + 3] = 255; } }
    wx.putImageData(wd, 0, 0);
  }
  const pour = () => x.drawImage(wet, L, T, wet.width * WET, wet.height * WET);
  // IIDON, the white world, turning. The shadow on it is made of dots, like in the app
  const WORLD = 100, ball = document.createElement('canvas'), bx = ball.getContext('2d'), BN = 68; ball.width = ball.height = BN; const bd = bx.createImageData(BN, BN), BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  function world(cy, ms) {
    const D = bd.data; for (let j = 0, o = 0; j < BN; j++) for (let i = 0; i < BN; i++, o += 4) {
      const u = (i + .5) / BN * 2 - 1, v = (j + .5) / BN * 2 - 1, d = u * u + v * v; if (d > 1) { D[o + 3] = 0; continue; } const n = Math.sqrt(1 - d), light = .5 - u * .62 - v * .28 + n * .42, a = Math.atan2(u, n) - ms / 420, e = Math.asin(v), p = Math.floor((a / PI + 40) * 9), q = Math.floor((e / PI + 1) * 11), spot = ((p * 7 + q * 13) % 11 === 0) && Math.abs((a / PI + 40) * 9 % 1 - .5) < .3 && Math.abs((e / PI + 1) * 11 % 1 - .5) < .3;
      const c = d > .94 || light < (BAYER[(j & 3) * 4 + (i & 3)] + .5) / 16 * .55 ? 0 : spot ? 190 : 255; D[o] = D[o + 1] = D[o + 2] = c; D[o + 3] = 255; }
    bx.putImageData(bd, 0, 0); x.drawImage(ball, q(-WORLD), q(cy - WORLD), WORLD * 2, WORLD * 2);
  }
  const NAME = ['##.##.#####...####..##...##', '##.##.######.######.###..##', '##.##.##..##.##..##.####.##', '##.##.##..##.##..##.##.####', '##.##.##..##.##..##.##..###', '##.##.######.######.##...##', '##.##.#####...####..##...##'];
  const name = (cy, z, ms) => { const w = NAME[0].length, bad = ms % 520 < 130; NAME.forEach((r, j) => { const d = bad ? round(sin(j * 9.7 + floor1(ms / 65) * 5) * 3) : 0; [...r].forEach((c, i) => { if (c !== '#') return; const C = BOW[((i + j - floor1(ms / 45)) % 42 + 42) % 42]; x.fillStyle = `rgb(${C.map(v => v * .86 | 0)})`; slab((i + d - w / 2) * z, cy + (j - 3.5) * z, z, z); }); }); }, floor1 = Math.floor;
  // OMIINS that fall, each with its own color, size and speed
  const rnd = n => { const v = sin(n * 127.1) * 43758.5453; return v - Math.floor(v); }, PENNY = Array.from({ length: 22 }, (_, i) => ({ at: LEAP - 260 + i * 62, x: (rnd(i + 1) * 2 - 1) * .92, z: i % 5 === 0 ? 3 : 2, v: .42 + rnd(i + 40) * .2, f: rnd(i + 80) * 8 | 0, C: DIITOS.metal(BOW[i * 11 % 42]) }));
  const rain = front => PENNY.forEach((p, i) => { if ((i % 3 === 0) !== front || t < p.at) return; const y = T - 40 + (t - p.at) * p.v; if (y < B) DIITOS.coin(x, q(p.x * min(R, 130) - p.z * 5.5), q(y), p.z, (p.f + (t / 80 | 0)) % 8, p.C); });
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
    [40, plink(988, 0)], [190, plink(784, -.6)], [330, (c, o, w) => note(c, o, w, 200, .5, { to: 1600, vol: .26 })], ...[523, 659, 784, 1047, 1319].map((f, i) => [BACK - 120 + i * 55, plink(f, i / 2 - 1)]), [BACK + 250, (c, o, w) => { thud(c, o, w); boink(300, 520, .22)(c, o, w + .02); }],
    ...[0, 1, 2, 3, 4].map(i => [BACK + 360 + i * 100, (c, o, w) => note(c, o, w, i % 2 ? 440 : 350, .07, { type: 'triangle', vol: .16, pan: i % 2 ? .4 : -.4, rise: .004 })]), ...[1568, 2093, 1760, 2349, 1976, 2637, 2093, 2794].map((f, i) => [LEAP - 120 + i * 105, (c, o, w) => { note(c, o, w, f, .1, { type: 'square', vol: .035, rise: .002, pan: i % 2 ? .5 : -.5 }); note(c, o, w + .06, f * 1.335, .22, { type: 'square', vol: .035, rise: .002, pan: i % 2 ? .5 : -.5 }); }]),
    [LEAP + 80, boink(220, 900, .3, -.4)], [BONK, (c, o, w) => { thud(c, o, w); boink(520, 130, .4, .4)(c, o, w + .03); }], [JUMP + 70, boink(180, 1100, .4)], [LAND - 210, (c, o, w) => note(c, o, w, 1500, .2, { to: 420, vol: .14, rise: .05 })], [LAND, thud],
    ...[392, 494, 587, 698, 880].map((f, i) => [LAND + 60 + i * 75, (c, o, w) => { plink(f, i / 2 - 1)(c, o, w); note(c, o, w, f / 2, .16, { to: f, type: 'triangle', vol: .24, pan: i / 2 - 1 }); }]),
    [SLAM - 200, (c, o, w) => note(c, o, w, 900, .2, { to: 200, vol: .2, rise: .04 })], [SLAM, (c, o, w) => { thud(c, o, w); pop(c, o, w + .01); }], ...[784, 659, 1047].map((f, i) => [SLAM + 330 + i * 110, plink(f, (i - 1) / 2)]), [OUT + 90, (c, o, w) => note(c, o, w, 330, .3, { to: 1250, vol: .24 })], [END - 60, plink(1319, 0)]];
  const room = c => { const g = c.createGain(), f = c.createBiquadFilter(), k = c.createDynamicsCompressor(); g.gain.value = .5; f.type = 'lowpass'; f.frequency.value = 7000; g.connect(f).connect(k).connect(c.destination); return g; };
  let au, mouth, cue = 0; if (!calm) try { au = new (window.AudioContext || window.webkitAudioContext)(); mouth = room(au); } catch { au = null; }
  const heard = () => au && au.state === 'running';

  function draw() {
    const live = typeof Head !== 'undefined' && Head.pose ? Head.pose() : {}, { geo, at: X, mid: C } = live.ready ? live : REST, dark = live.ready ? live.dark : matchMedia('(prefers-color-scheme:dark)').matches, ground = dark ? '#000' : '#fff', ink = dark ? '#fff' : '#000', { II, O } = DIITOS, low = 62; // low: where the floor is
    x.setTransform(K, 0, 0, K, -L * K, -T * K); x.imageSmoothingEnabled = false; x.clearRect(L, T, R - L, B - T);
    const fill = c => { x.fillStyle = c; x.fillRect(L, T, R - L, B - T); }, go = calm ? at(SLAM + 900, SLAM + 1300) : at(OUT + 210, OUT + 420); x.globalAlpha = 1 - go;
    root.classList.toggle('opening', go === 0); root.style.background = t < BACK ? '#fff' : t < SLAM ? '#000' : ground;
    if (calm || t >= SLAM + 420) fill(ground); else if (t < 300) fill('#fff'); else { flow(t); if (t < BACK) fill('#fff'); else pour(); }
    x.globalAlpha = 1; line.style.visibility = calm || t >= SLAM ? '' : 'hidden';
    if (t < BACK && !calm) { // only the eyes. They blink, and open onto the rainbow
      const open = t < 90 ? t / 90 : t > 230 && t < 330 ? .1 : 1, d = 34 * (soft(at(100, 170)) - soft(at(300, 360))), g = at(400, BACK) ** 2, h = 132 * max(.1, open) + g * 2 * (B - T); x.fillStyle = '#000'; const eyes = grow => { for (const s of [-1, 1]) slab(s * 44 - 22 + d - g * R - grow, -h / 2 - grow, 44 + 2 * g * R + 2 * grow, h + 2 * grow); };
      if (t < 300) return eyes(0); eyes(5); x.save(); x.beginPath(); for (const s of [-1, 1]) x.rect(q(s * 44 - 22 + d - g * R), q(-h / 2), q(44 + 2 * g * R), q(h)); x.clip(); pour(); x.restore(); return;
    }
    if (t < LAND && !calm) { // IIDON comes up, they land on it and run, it rains OMIINS, and they jump off
      const top = low - 12, cy = mix(B + WORLD + 10, top + WORLD, over(at(BACK - 40, BACK + 300))) + (B + WORLD) * at(JUMP + 60, LAND - 20) ** 2, on = v => cy - Math.sqrt(WORLD * WORLD - v * v) + 1, came = at(BACK + 20, BACK + 260), gone = at(JUMP + 80, LAND);
      rain(false); world(cy, t); name(cy - 30, 3.7 * over(at(BACK + 160, BACK + 420)), t);
      const run = DIITOS.cel('walk', t), two = { x: -29, y: 0, pose: run[0], look: '>', up: -run[1] }, one = { x: 29, y: 0, pose: run[0], look: '>', up: -run[1] };
      if (came < 1) { two.pose = one.pose = 'fall'; two.look = one.look = ''; two.y = one.y = (T - 20 - top) * (1 - came) ** 1; two.up = one.up = 0; } else if (t < BACK + 340) { two.pose = one.pose = 'squat'; two.look = one.look = 'z'; two.up = one.up = 0; }
      else if (t < JUMP) {
        if (t > LEAP - 90) { const u = at(LEAP, LEAP + 380); two.up = 0; two.look = '^'; if (t < LEAP) { two.pose = 'squat'; two.look = 'z'; } else if (u < 1) { two.y = -58 * sin(u * PI); two.pose = u < .2 ? 'up' : u < .65 ? 'air' : 'fall'; } else { const c = DIITOS.cel('hop', t - LEAP - 380); two.pose = c[0]; two.up = -c[1]; } }
        if (t > BONK) { const v = t - BONK; one.up = 0; one.look = 'z'; one.pose = v < 80 ? 'squat' : v < 150 ? 'tilt' : v < 470 ? 'flat' : v < 560 ? 'squat' : ''; if (v > 560) one.look = '^'; }
      } else { two.up = one.up = 0; two.look = one.look = '^'; two.pose = one.pose = gone <= 0 ? 'squat' : gone < .25 ? 'up' : gone < .7 ? 'air' : 'fall'; }
      const z = mix(2.7, 4, soft(gone)), lift = 95 * sin(gone * PI); for (const [K1, p, line1, X1] of [[II, two, '#000', -38], [O, one, '#fff', 38]]) doll(K1, line1, mix(p.x, X1, gone), (gone > 0 ? mix(top + 5, low, gone) - lift : (came < 1 ? top + 5 : on(p.x)) + p.y) - p.up * z, z, 1, 1, p.look, p.pose);
      if (t > BONK - 260 && t < BONK + 620) { const f = at(BONK - 260, BONK), g = at(BONK, BONK + 620), Z = 5; DIITOS.coin(x, q(29 + 130 * g - Z * 5.5), q(mix(T - 60, top - 88 - Z * 11, f * f) + (g > 0 ? -170 * g + 420 * g * g : 0)), Z, (t / 60 | 0) % 8, DIITOS.metal(BOW[(t / 40 | 0) % 42])); }
      rain(true); burst(BACK + 260, 0, top, 14, 100, ['#fff', '#000']); burst(BONK, 29, top - 84, 12, 80, ['#fff', '#000', '#ffd60a'], 380); return;
    }
    // the letters shoot up and push the two apart, then everything comes down as the title
    const S = calm ? 1 : at(SLAM - 200, SLAM) ** 2, rise = i => calm ? 1 : over(at(LAND + 60 + i * 75, LAND + 290 + i * 75)), up = at(OUT, OUT + 470), r = document.querySelector('#head')?.getBoundingClientRect(), home = r && r.width > 100 ? (r.top - H / 2) / U + MID : T + 22, fly = calm ? 0 : up <= 0 ? 0 : (u => u < .22 ? -.02 * sin(u / .22 * PI) : soft((u - .22) / .78))(up);
    const mid = mix(0, home, fly), foot = mix(low, mid, S), wob = boing(SLAM, 460, .34) + boing(OUT + 470, 90, 0), dip = up > 0 && up < .22 ? 1 - .3 * sin(up / .22 * PI) : up < 1 && up > 0 ? 1 + .5 * sin((up - .22) / .78 * PI) : 1, tall = i => mix(max(.02, rise(i)) * min((low - T) * .74, 200) / geo[i][3] * (1 - .05 * sin(t / 70 + i * 1.3)) * [1, .82, .92, .8, .96][i], (1 - wob) * dip, S), color = t < SLAM + 60 && !calm;
    if (!calm && t >= SLAM && t < SLAM + 420) { const u = at(SLAM, SLAM + 420), far = hypot(R, B) * 1.75; HUES.forEach((c, i) => disc(0, 0, far * soft(u) * (1 - i * .055), c, 4)); disc(0, 0, far * soft(u) * .6, ground, 4); }
    geo.forEach((g, i) => { const c = X(g[0] + g[2] / 2) - C, f = mix(foot, mid + (g[1] + g[3] - MID), S), n = tall(i), wide = mix(over(cl(rise(i))), 1 + wob * .12, S); if (!calm && !rise(i)) return; if (color) { if (i % 4 === 0) { x.fillStyle = '#000'; slab(c - g[2] * .775 * wide, f - g[3] * n, g[2] * 1.55 * wide, g[3] * n); } letter(i, g, c, f, wide, n, '#000', 2.4); letter(i, g, c, f, wide, n, '#fff'); } else letter(i, g, c, f, wide, n, ink); });
    const apart = calm ? 1 : over(at(LAND + 60, LAND + 420)), z = calm ? .75 : mix(mix(4, 1.35, min(1, apart)), .75, S), bump = t < SLAM ? boing(LAND, 300, .28) : boing(SLAM, 460, .3);
    const ends = v => X(v) - C, party = !calm && t > LAND + 90 && t < SLAM - 120, joy = !calm && t > SLAM + 60 && t < SLAM + 880, act = party || joy ? DIITOS.cel('hop', t - LAND) : t < LAND + 90 ? ['squat', 0] : t < SLAM ? ['air', 0] : ['', 0], mood = calm ? '' : party || joy ? '^' : t < SLAM ? 'z' : '', ground0 = mix(low, mid + 27 - MID, S) + act[1] * z * 1.4;
    for (const [K1, from, to, edge] of [[II, -38, 19, dark && S === 1 ? '' : '#000'], [O, 38, 131, S === 1 && !dark && t > SLAM + 200 ? '' : '#fff']]) doll(K1, edge, mix(from, ends(to), min(apart, 1.05)), ground0, z, 1 + bump * .8, (1 - bump) * mix(1, dip, .5), mood, calm ? '' : act[0]);
    burst(LAND, -38, low, 10, 100, ['#fff', '#000']); burst(LAND, 38, low, 10, 100, ['#fff', '#000']);
    say.forEach((e, i) => { const w = calm ? 1 : over(at(SLAM + 330 + i * 110, SLAM + 560 + i * 110)); e.style.color = ink; e.style.opacity = (w > 0 ? 1 : 0) * (1 - (calm ? go : at(OUT, OUT + 120))); e.style.transform = `translateY(${(1 - w) * 90}%) scaleY(${mix(.3, 1, w)})`; });
    if (calm) { cv.style.opacity = 1 - go; }
  }
  // before the tap: the two drift around and look where they are going. After it, O shoots off the top and II comes so close that only its eyes are left
  const NEAR = 420, tap = box.querySelector('button'); let clock = 0, hit = -1, spot = null;
  const drift = i => { const s = calm ? 0 : clock / 1000, h = H / U / 2, a = i ? 2.2 : .5, X = R - 34, Y = h - 66, f = i ? [.53, .41] : [.44, .6]; return { x: X * sin(s * f[0] + a), y: Y * sin(s * f[1] + a * 1.7) + 36 + 3 * sin(s * 2.3 + a), way: calm ? 0 : cos(s * f[0] + a), blink: !calm && (s + i * 1.3) % 3.4 < .13 }; };
  function wait() {
    const dark = matchMedia('(prefers-color-scheme:dark)').matches, live = typeof Head !== 'undefined' && Head.pose ? Head.pose() : {}, night = live.ready ? live.dark : dark, ground = night ? '#000' : '#fff', { II, O } = DIITOS, u = hit < 0 ? 0 : cl((clock - hit) / NEAR);
    x.setTransform(K, 0, 0, K, -L * K, -T * K); x.imageSmoothingEnabled = false; x.fillStyle = ground; x.fillRect(L, T, R - L, B - T); root.style.background = u ? '#fff' : ground; tap.style.color = night ? '#fff' : '#000'; line.style.visibility = 'hidden';
    const [o, two] = spot || [drift(0), drift(1)], face = d => d.blink ? 'z' : d.way > .35 ? '>' : d.way < -.35 ? '<' : ''; if (u) disc(two.x, two.y - 40, hypot(R, B) * 2.2 * soft(min(1, u * 1.5)), '#fff', 5);
    doll(O, night ? '#fff' : '', o.x, mix(o.y, T - 60, u * u * u), 3, 1, 1, u ? '^' : face(o), calm ? '' : u ? 'air' : DIITOS.cel('swim', clock, 150)[0]);
    const z = mix(3, 22, u ** 3), c = soft(u); doll(II, u ? '#000' : '', mix(two.x, 0, c), mix(two.y, 0, c) + (z - 3) / 19 * 341 * 1, z, 1, 1, u ? '' : face(two), u || calm ? '' : DIITOS.cel('swim', clock + 450, 150)[0]);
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
