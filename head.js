/* The top of the page: the wordmark on one canvas, drawn with K fine squares to a unit so its edges stay sharp. Each letter slowly breathes in
   size and thickness on its own. MOZOW's two mascots wait outside the screen, drop by now and then to mess with the letters, and a tap on the
   title calls one of them in. Now and then it all glitches for a moment, in black and white only. */
const Head = (() => { // everything is worked out on a line 150 long, then stretched so the word fills the top from edge to edge
  const { II, O, mascot, glyph, shape, cel } = DIITOS;
  const cv = document.querySelector('#head'), x = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, K = 8, X0 = 28, WIDE = 232, far = 1.55, at = v => WIDE / 2 + (v - 75) * far, snap = v => Math.round(v * K);
  let big = null, dark = null, burst = 0, next = 9000, last = 0;
  const made = {};
  // the space a mascot keeps around itself when it walks over the letters, so its own outline still shows there
  const halo = (kind, wide, pose = '') => made[(kind === O) + 'halo' + wide + pose] ??= (() => { const rows = shape(kind, '', pose), c = document.createElement('canvas'), q = c.getContext('2d'), z = wide ? 5 : 3, o = wide ? 0 : 1; c.width = rows[0].length + 4; c.height = rows.length + 4; rows.forEach((r, j) => [...r].forEach((v, i) => v !== '.' && q.fillRect(i + o, j + o, z, z))); return c; })();
  const wave = (t, sec, at) => calm ? 0 : .5 - Math.cos((t / 1000 / sec + at) * 6.283) / 2; // a slow swell from 0 to 1
  // BETA for now, in a rainbow that slides along
  const BETA = ['###..####.#####..##.', '#..#.#......#...#..#', '###..###....#...####', '#..#.#......#...#..#', '###..####...#...#..#'];
  function beta(t, y) { BETA.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '#') return; x.fillStyle = `hsl(${(i * 16 + j * 8 - (calm ? 0 : t / 26)) % 360} 100% ${dark ? 60 : 46}%)`; x.fillRect((WIDE / 2 - 9.5 + i) * K, (y + j) * K, K, K); })); }
  const PACE = [[19, 0, 13.3, .1], [14.7, .15, 11.1, .55], [16.1, .5, 12.3, .2], [21.1, .35, 14.3, .7], [13.7, .75, 10.7, .4]]; // seconds for one slow breath
  const LEFT = 19, RIGHT = 131, S = .75; // where the middle of II, on the left, and of O, on the right, stands, and how big they are
  let geo = [], m = 0, small = false, shade = '#ffffff'; // the outline and the hole of each letter as last drawn, and how far the word has turned into the logo
  let span = [[28, 30, 26, 21], [61, 5, 26, 21], [68, 5, 26, 21], [76, 26, 26, 21], [104, 9, 26, 21]]; // left, width, foot and height of each letter at rest
  let spots = [43, 62, 69, 88, 108]; // where the middle of each letter was last drawn
  function word(t, mid, ink, dx = 0, mod = []) { // D, I, I, T, O. Each has its own height and stroke, and together they always span the same width
    const L = PACE.map(([a, b, c, d]) => ({ h: 12.1 + 1.8 * wave(t, a, b), s: calm ? 1 : .93 + .14 * wave(t, c, d) })); // the same calm motion on every page
    const I1 = 3.8 * L[1].s, I2 = 3.8 * L[2].s, wO = 9 * (.97 + .06 * wave(t, 17, .6)), gap = [2.6, 2.55, 2.7, 2.35, 0], room = 83.8 - I1 - I2 - wO, lean = .508 + (wave(t, 23, .3) - (calm ? 0 : .5)) * .05, w = [room * lean, I1, I2, room * (1 - lean), wO]; let X = X0 + dx; x.fillStyle = ink;
    L.forEach((q, i) => {
      const m = mod[i] || {}, h = q.h * (m.sy ?? 1), y = mid + q.h / 2 - h + (m.dy || 0), z = w[i] * (m.sx ?? 1), l = X + (m.dx || 0), v = (i === 3 ? 3.9 : 3.7) * q.s, k = Math.max(Math.min((i === 3 ? 5.1 : 4.75) * q.s, h * (i === 3 ? .45 : .37)), i === 3 ? Math.min(h, 1.9) : 0); spots[i] = X + w[i] / 2; span[i] = [X, w[i], mid + q.h / 2, q.h];
      geo[i] = [l, y, z, h, ...(i % 4 === 0 ? [l + v, y + k, z - 2 * v, h - 2 * k] : i === 3 ? [k, v] : [])]; glyph(x, i, at(l), y, z * far, h, v * far, k, 0, snap); X += w[i] + gap[i];
    });
  }
  // the word folds up into the logo: II stands on top of O, and everything else slips in behind them
  const mix = (a, b, e) => a + (b - a) * e, LOGO = [[], [109.5, 1.7, 5.2, 9.3], [117.3, 1.7, 5.2, 9.3], [], [109.5, 13.1, 13, 9.3, 114.7, 16.9, 2.6, 1.7]], MID = [116, 12];
  function fold(e, t, ink) {
    const f = Math.max(0, 1 - e * 1.7), q = v => Math.round(v * K);
    if (f > .04) for (const i of [0, 3]) { const [l, u, w, h, a, b] = geo[i], [v, k] = i ? [b, a] : [a - l, b - u]; x.fillStyle = ink; glyph(x, i, mix(MID[0], at(l), f), mix(MID[1], u, f), w * far * f, h * f, v * far * f, k * f, 0, snap); }
    const part = i => { const g = geo[i], to = LOGO[i], sway = i < 3 && !calm ? e * .7 * wave(t, 3.1, i * .3) : 0; return [mix(at(g[0]), to[0], e), mix(g[1], to[1], e) + sway, mix(g[2] * far, to[2], e), mix(g[3], to[3], e) - sway, ...(i === 4 ? [mix(at(g[4]), to[4], e), mix(g[5], to[5], e), mix(g[6] * far, to[6], e), mix(g[7], to[7], e)] : [])]; }, P = [1, 2, 4].map(part);
    const shape = (p, grow, c) => { const [l, u, w, h] = p; x.fillStyle = c; x.beginPath(); x.roundRect(q(l - grow), q(u - grow), q(w + 2 * grow), q(h + 2 * grow), p.length > 4 ? q(mix(2.2, 1.7, e)) : 0); if (p.length > 4) x.rect(q(p[4] + grow), q(p[5] + grow), Math.max(0, q(p[6] - 2 * grow)), Math.max(0, q(p[7] - 2 * grow))); x.fill('evenodd'); };
    P.forEach(p => shape(p, 0, ink));
  }
  function paint(t, hit) {
    const H = big ? 36 : 26, mid = big ? 17.5 : 8.5, ink = dark ? '#ffffff' : '#000000', other = dark ? '#000000' : '#ffffff', bob = calm ? 0 : Math.sin(t / 1100) * .5, R = Math.random, w = WIDE * K, h = H * K;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } x.imageSmoothingEnabled = false; x.clearRect(0, 0, w, h);
    if (m) hit = false; if (hit && R() < .5) { word(t, mid, other, R() < .5 ? -1.5 : 1.5); }
    const look = (rows, mx) => { if ((t + (rows === O ? 1700 : 0)) % 4300 < 130) return 'z'; const g = t < seen ? aim : t % 9000 < 5200 ? mx < 75 ? 140 : 10 : 75 + (mx < 75 ? -75 : 75); return g < mx - 9 ? '<' : g > mx + 9 ? '>' : ''; };
    if (m) { word(t, mid, ink); x.clearRect(0, 0, w, h); fold(m * m * (3 - 2 * m), t, small ? shade : ink); if (m < .4) { x.globalAlpha = 1 - m * 2.5; beta(t, 29.5); x.globalAlpha = 1; } return; }
    const A = now = big ? scene(t) : {}, puppet = (rows, px, p) => {
      const line = rows === O ? (dark ? '#fff' : '') : dark ? '' : '#000', pose = p.pose ?? moves(rows, p, t), c = mascot(rows, line, p.look ?? look(rows, px + p.x), pose), sy = p.sy ?? 1, h = c.height * S * sy, one = S * K, l = Math.round((at(px + p.x) - c.width * S / 2) * K), foot = 27 - h + (p.y || 0), u = Math.round((p.free ? foot : Math.max(0, foot)) * K);
      x.globalCompositeOperation = 'destination-out'; x.drawImage(halo(rows, !!line, pose), l - one, u - Math.round(one * sy), (c.width + 2) * one, Math.round((c.height + 2) * one * sy)); x.globalCompositeOperation = 'source-over'; x.drawImage(c, l, u, c.width * one, Math.round(h * K));
    };
    if (A.behind) puppet(...(A.behind === 'l' ? [II, LEFT, A.l] : [O, RIGHT, A.r]));
    word(t, mid, ink, 0, A.L || []); beta(t, big ? 29.5 : 18.5);
    if (A.l && A.behind !== 'l') puppet(II, LEFT, A.l); if (A.r && A.behind !== 'r') puppet(O, RIGHT, A.r);
    if (!hit) return;
    for (let k = 0; k < 3; k++) { const y = (R() * H | 0) * K, b = Math.min((1 + (R() * 3 | 0)) * K, h - y), d = (R() < .5 ? -1 : 1) * (1 + (R() * 2 | 0)) * K, s = x.getImageData(0, y, w, b); x.clearRect(0, y, w, b); x.putImageData(s, d, y); }
    for (let k = 0; k < 3; k++) { x.fillStyle = k < 2 ? ink : other; x.fillRect((20 + R() * (WIDE - 52) | 0) * K, (R() * H | 0) * K, (2 + R() * 10 | 0) * K, K); }
  }
  /* what the mascots do when they drop by. II comes from the left and O from the right. Each act gets u from 0 to 1 and says where everyone is:
     x counts from the spot beside the title, y goes down, sy squashes, and L moves the letters */
  const ease = u => u * u * (3 - 2 * u), cl = u => Math.max(0, Math.min(1, u)), hop = u => Math.sin(cl(u) * Math.PI), step = t => cel('walk', t, 110)[1] * S, out = u => u < .42 ? ease(u / .42) : u < .58 ? 1 : ease((1 - u) / .42), AWAY = 34;
  // the letters under somebody's feet go down like piano keys, so the top of each one is just where the feet are
  const press = (c, top = 20.8, wide = 7) => span.map(([l, w, bottom, h]) => { const n = cl(1 - (Math.max(l - c, c - l - w, 0) - 3) / wide); return { sy: 1 + (Math.max(2.8, bottom - top) / h - 1) * ease(n) }; });
  const climb = c => -5.6 * ease(cl(Math.min((c - 20) / 9, (130 - c) / 9))); // up onto the word and down again
  const walk = (u, t, from, to) => { const k = out(u), c = from + (to - from) * k, go = k > 0 && k < 1; return { k, c, x: c - from, y: climb(c) + (go ? step(t) : 0), L: press(c) }; };
  // whoever changes places walks, and whoever stands still bounces a little
  const been = new Map(); function moves(kind, p, t) { if (stay || calm) return ''; const w = been.get(kind) || { x: p.x, till: 0 }; if (Math.abs(p.x - w.x) > .02) w.till = t + 90; w.x = p.x; been.set(kind, w); return t < w.till ? cel('walk', t, 110)[0] : cel('idle', t, 130)[0]; }
  // acts for one, told as if by II, coming from the left. c is where it stands, from -15 outside on the left to 165 outside on the right, and the first letter is the nearest
  const FAR = -15, SOLO = [
    // a stroll over the whole word and out the other side
    [5600, (u, t) => { const c = FAR + 180 * u; return { c, y: climb(c) + step(t), look: '>', keys: [20.8, 7] }; }],
    // hops from letter to letter, and each one sinks as it lands
    [5600, u => { const P = [FAR, 19, 43, 65.5, 88, 108, 131, 165], v = Math.min(6.999, u * 7), n = v | 0, f = cl((v - n - .2) / .8), high = q => q < 20 || q > 130 ? 0 : -4.6, c = P[n] + (P[n + 1] - P[n]) * ease(f), sit = hop(f); return { c, y: high(P[n]) + (high(P[n + 1]) - high(P[n])) * f - 2.4 * sit, sy: 1 + climb(c) / 60, pose: sit > .5 ? 'air' : sit > .1 ? (f < .5 ? 'up' : 'fall') : 'squat', look: '>', keys: [21.5, 6, sit * .5] }; }],
    // leans on the title until it squashes, and the title springs back and throws it out of the picture
    [4600, (u, t) => { const w = cl(u / .2), p = u < .62 ? ease(cl((u - .24) / .36)) : 0, f = cl((u - .62) / .16), z = u > .62 ? Math.sin((u - .62) * 40) * (1 - u) * 9 : 0; return { c: u < .62 ? FAR + 35 * ease(w) + 13 * p : 33 - 52 * f, y: u < .62 ? step(t) * (w < 1 ? 1 : .5) : -9 * hop(f), pose: u < .62 ? (w < 1 ? undefined : 'pull') : f < 1 ? 'air' : undefined, look: u < .62 ? '>' : 'z', L: [.95, .6, .44, .26, .05].map((s, n) => ({ dx: 13 * p * s + z * (1 - n * .15), sx: n === 0 ? 1 - .22 * p : n === 3 ? 1 - .1 * p : 1, sy: 1 + .1 * p })) }; }],
    // pulls on the nearest letter like gum until it snaps back
    [5000, (u, t) => { const w = ease(cl(u / .18)), a = cl((u - .24) / .44), on = u > .2 && u < .68, r = on ? 13 * a * (.72 + .28 * Math.sin(a * 21)) : 0, f = cl((u - .68) / .15), z = u > .68 ? Math.sin((u - .68) * 46) * (1 - u) * 1.1 : 0; return { c: u < .68 ? FAR + 37 * w - r : 9 - 27 * f, y: on ? Math.sin(t / 45) * .4 * a : u < .2 ? step(t) : -7 * hop(f), pose: on ? 'pull' : f > 0 && f < 1 ? 'air' : undefined, look: on ? '<' : u < .2 ? '>' : 'z', L: [{ dx: -r, stretch: r, sy: (1 - .16 * r / 13) * (1 + z * .5) }, { dx: z * 3 }, { dx: z * 2 }, { dx: z }] }; }],
    // runs off with a letter, thinks about it, and brings it back
    [7600, (u, t) => { const w = ease(cl(u / .13)), k = u < .45 ? ease(cl((u - .2) / .2)) : 1 - ease(cl((u - .56) / .24)), h = cl((u - .16) / .04) * cl((.84 - u) / .04), bye = ease(cl((u - .9) / .1)), run = k > 0 && k < 1; return { c: FAR + 35 * w - 82 * k - 36 * bye, y: run || w < 1 || bye ? step(t) : u > .84 ? -4 * hop((u - .84) / .05) : 0, look: u < .15 || (u > .5 && u < .88) ? '>' : '<', L: [{ dx: -82 * k, dy: -2.5 * h + (run ? step(t) * .8 : 0) }, { dx: -3 * k }, { dx: -2 * k }] }; }],
    // drops from the sky onto a letter, sits there dizzy, then hops off
    [4400, (u, t) => { const f = cl(u / .1), hit = cl((u - .1) / .05), up = ease(cl((u - .5) / .1)), off = cl((u - .6) / .13), go = cl((u - .75) / .25), flat = hit * (1 - up), c = 43 - 24 * off - 34 * go, wob = u > .1 && u < .34 ? Math.sin((u - .1) * 90) * (.34 - u) * 1.2 : 0; return { c, y: -40 * (1 - f * f) + flat * 1.4 - 4.6 * (1 - off) - 4 * hop(off) + (go > 0 && go < 1 ? step(t) : 0), free: 1, sy: 1 - .07 * (1 - off), pose: f < 1 ? 'fall' : u < .13 ? 'squat' : u < .15 ? 'tilt' : u < .48 ? 'flat' : u < .55 ? 'squat' : off > 0 && off < 1 ? 'air' : undefined, look: u > .1 && u < .5 ? 'z' : '<', keys: [21.5 + .8 * flat, 6, 1 - (f >= 1) * (1 - off), wob] }; }],
    // leaps in, uses the word as a trampoline and leaps out the other side
    [5200, u => { const T = [0, .16, .32, .5, .7, .86, 1], P = [FAR, 62, 75, 75, 88, 88, 165], n = Math.max(0, T.findIndex(q => u < q) - 1), f = cl((u - T[n]) / (T[n + 1] - T[n])), c = P[n] + (P[n + 1] - P[n]) * f, y0 = n ? -4.6 : 0, y1 = n < 5 ? -4.6 : 0, sit = hop(f); return { c, y: y0 + (y1 - y0) * f - [9, 11, 15, 19, 10, 9][n] * sit, free: 1, sy: .95, pose: n && f < .12 || f > .9 && n < 5 ? 'squat' : f < .3 ? 'up' : f < .7 ? 'air' : 'fall', look: n === 3 ? 'z' : '>', keys: [21.8, 26, n === 0 && f < .9 || n === 5 && f > .25 ? 1 : Math.min(1, sit * 1.7), n ? Math.sin(f * 16) * (1 - f) * .1 : 0] }; }],
    // sneaks behind the word and peeks out between two letters
    [6400, (u, t) => { const w = cl(u / .3), b = cl((u - .72) / .28), mid = u >= .3 && u <= .72, g = ease(cl((u - .3) / .05)) * ease(cl((.72 - u) / .05)); return { behind: 1, abs: FAR + (74.6 - FAR) * ease(w), back: b, y: mid ? 1.5 * Math.sin(t / 200) : step(t), look: mid ? ['<', '>', 'z', ''][(u - .3) / .11 | 0] : undefined, abL: [{ dx: -5 * g }, { dx: -5 * g }, { dx: -5 * g }, { dx: 4 * g, sx: 1 - .15 * g }] }; }]];
  // turns an act around for whoever comes from the other side
  function alone(who, [, f], u, t) {
    const a = f(u, t), o = who === 'l', home = o ? LEFT : RIGHT, flip = { '<': '>', '>': '<' }; let c = a.c; if (a.behind) { const from = o ? FAR : 150 - FAR; c = from + (74.6 - from) * (a.back ? 1 - ease(a.back) : cl((a.abs - FAR) / (74.6 - FAR))); } else if (!o) c = 150 - c;
    let L = a.abL || []; if (a.L) L = span.map(([, w], n) => { const m = a.L[o ? n : 4 - n] || {}, sx = m.stretch ? 1 + m.stretch / w : m.sx ?? 1, dx = m.dx || 0; return { ...m, sx, dx: o ? dx : -dx + w * (1 - sx) }; });
    if (a.keys) { const [top, wide, free = 0, wob = 0] = a.keys; L = press(c, top, wide).map(m => ({ sy: m.sy + (1 - m.sy) * free + wob })); }
    return { behind: a.behind && who, L, [who]: { x: c - home, y: a.y, sy: a.sy, free: a.free, pose: a.pose, look: o ? a.look : flip[a.look] ?? a.look } };
  }
  const glad = t => { const [pose, , look] = cel('hop', t); return { pose, look }; };
  const DUO = [ // these need both of them, who walk in first and walk out after
    // O strolls over the letters to II, they bounce together, and O strolls back
    [6200, (u, t) => { const w = walk(u, t, RIGHT, 37), joy = w.k === 1 ? cel('hop', t)[1] * .4 : 0; return { r: { x: w.x, y: w.y + (w.k === 1 ? joy : 0), sy: 1 + climb(w.c) / 75, ...(w.k === 1 && glad(t)) }, l: { x: 0, y: joy, ...(w.k === 1 && glad(t)) }, L: w.L }; }],
    // both jump, and the word bounces when they land
    [2000, u => { const j = hop(u * 2.6), l = u > .385 ? Math.sin((u - .385) * 24) * (1 - u) : 0, pose = u < .06 || u > .385 && u < .47 ? 'squat' : j > .7 ? 'air' : j > .05 ? (u < .19 ? 'up' : 'fall') : undefined, look = pose ? '^' : undefined; return { l: { x: 0, y: -6 * j, pose, look }, r: { x: 0, y: -6 * j, pose, look }, L: spots.map((s, n) => ({ sy: 1 - l * (n === 2 ? .3 : .22) })) }; }],
    // tug of war: II has the D, O has the O, and the word stretches between them
    [4600, (u, t) => { const k = Math.min(1, u * 6, (1 - u) * 6), s = Math.sin(u * 22) * 4 * k, r = 3 * k; return { l: { x: 3 * k + s - r * .5, y: Math.sin(t / 60) * .5 * k }, r: { x: -2 * k + s + r * .5, y: Math.cos(t / 60) * .5 * k }, L: spots.map((q, n) => ({ dx: s + r * [-.8, -.4, 0, .1, .8][n], sx: n === 0 || n === 3 ? 1 + .06 * k : 1, sy: 1 - .1 * k })) }; }],
    // the last letter turns into a ball: O kicks it over the word, II heads it back
    [4400, u => { const f = cl((u - .14) / .3), g = cl((u - .5) / .3), k = f - g, ball = Math.min(1, u * 9, (1 - u) * 7), dx = -79 * k, c = spots[4] + dx, L = press(c, 18, 9); L[4] = { dx, sy: 1 - .58 * ball, dy: -12.5 * ball * Math.min(1, Math.max(hop(f), hop(g), k) * 1.6) }; if (k < .06) L.forEach((m, n) => { if (n < 4) m.sy = 1 + (m.sy - 1) * k / .06; }); return { r: { x: -7 * hop((u - .06) * 7), y: -3 * hop((u - .74) * 5) }, l: { x: 0, y: -5 * hop((u - .4) * 7) }, L }; }]];
  const COME = 700, GO = 700, pair = (x, y, looks) => ({ l: { x: -x, y, look: looks && looks[0] }, r: { x, y, look: looks && looks[1] } });
  const both = ([ms, f], e, t) => e < COME ? pair(AWAY * (1 - ease(e / COME)), step(t), '><') : e < COME + ms ? f((e - COME) / ms, t) : pair(AWAY * ease(cl((e - COME - ms) / GO)), step(t), '<>');
  // skit: what is playing. flee: somebody was sent away and runs. stay: the opening put both of them beside the title, and they wait for it to end
  let skit = null, flee = null, now = {}, stay = !!document.querySelector('#intro'), turn = Math.random() < .5, rest = 1e12, prev = -1, seen = 0, aim = 75;
  function scene(t) {
    if (calm || stay) return pair(0, 0); if (flee) { const k = cl((t - flee.at) / 380), run = (p, d) => p && { ...p, x: p.x + d * k * k * 170, y: (p.y || 0) * (1 - k) - 3 * hop(k * 2), look: d < 0 ? '<' : '>', pose: k < .8 ? 'air' : 'fall', free: 1 }, F = flee.from; return { behind: F.behind, l: run(F.l, -1), r: run(F.r, 1), L: (F.L || []).map(m => ({ dx: (m.dx || 0) * (1 - k), dy: (m.dy || 0) * (1 - k), sx: 1 + ((m.sx ?? 1) - 1) * (1 - k), sy: 1 + ((m.sy ?? 1) - 1) * (1 - k) })) }; }
    return skit ? skit.f(Math.min(skit.ms, t - skit.at), t) : {};
  }
  const start = (ms, f) => { skit = { at: performance.now(), ms, f }; }, any = n => { let k; do k = Math.random() * n | 0; while (k === prev); return prev = k; };
  const solo = (who, n = any(SOLO.length)) => start(SOLO[n][0], (e, t) => alone(who, SOLO[n], e / SOLO[n][0], t)), duo = (n = any(DUO.length)) => start(DUO[n][0] + COME + GO, (e, t) => both(DUO[n], e, t));
  const where = e => { const r = cv.getBoundingClientRect(); return 75 + ((e.clientX - r.left) / r.width * WIDE - WIDE / 2) / far; };
  // they watch your finger, and a tap on the title sends for one of them, each in turn. Whoever is already there runs away first
  const watch = e => { aim = where(e); seen = performance.now() + 1800; }; addEventListener('pointermove', watch, { passive: true }); addEventListener('pointerdown', watch, { passive: true });
  function call() { turn = !turn; const who = turn ? 'l' : 'r'; if (flee) flee.who = who; else if (skit && (now.l || now.r)) { flee = { at: performance.now(), from: now, who }; skit = null; } else solo(who); }
  cv.parentNode.addEventListener('click', e => { if (!big || small || calm || !e.detail) return; e.stopPropagation(); call(); });
  function acts(ms) {
    if (flee && ms - flee.at > 380) { const w = flee.who; flee = null; solo(w); }
    if (skit && (ms - skit.at > skit.ms || !big)) { skit = null; rest = ms + 11000 + Math.random() * 13000; }
    if (!skit && !flee && !stay && big && !small && !m && ms > rest && !document.querySelector('dialog[open]')) Math.random() < .3 ? duo() : solo((turn = !turn) ? 'l' : 'r');
  }
  // the opening is over: they jump for joy and run off
  function bye() { if (!stay) return; stay = false; if (!calm && big && !small) start(1900, (e, t) => e < 800 ? (([pose, y, look]) => ({ l: { x: 0, y: y * .7, pose, look }, r: { x: 0, y: y * .7, pose, look } }))(cel('hop', e)) : pair(AWAY * ease(cl((e - 900) / 950)), step(t), '<>')); rest = performance.now() + 9000; }
  function set(isBig, isDark) { if (big === isBig && dark === isDark) return; big = isBig; dark = isDark; cv.classList.toggle('big', isBig); paint(performance.now(), false); }
  function tick(ms) {
    requestAnimationFrame(tick); const hit = ms < burst, on = m !== +small; if (big === null || document.hidden || ms - last < (on ? 14 : hit ? 80 : 30)) return; if (on) { const d = Math.min(.12, (ms - last) / 420); m = small ? Math.min(1, m + d) : Math.max(0, m - d); } last = ms; acts(ms);
    if (ms > next) { burst = ms + 160 + Math.random() * 120; next = burst + 11000 + Math.random() * 9000; } paint(ms, hit);
  }
  if (!calm) requestAnimationFrame(tick);
  // true turns the title into the little logo, false brings the long title and the mascots back
  function fit(on) { if (small === on) return; small = on; skit = flee = null; rest = performance.now() + 5000 + Math.random() * 8000; document.body.classList.toggle('mini', on); if (calm) { m = +on; if (big !== null) paint(0, false); } }
  return { set, fit, bye, pose: () => ({ geo, at, dark, mid: WIDE / 2, ready: big === true && !m && geo.length === 5 }), tone: c => { if (shade !== c) { shade = c; if (calm && small) paint(0, false); } }, get small() { return small; },
    cheer: () => { if (big && !small && !skit && !flee && !stay && !calm) start(1300, e => ({ L: spots.map((s, n) => ({ dy: -4 * hop((e / 1300 - n * .13) * 2.4) })) })); }, demo: (k, who) => { flee = null; who ? solo(who, k) : duo(k); } }; // a like makes the letters jump
})();
