/* The DIITO, after MOZOW's drawing: a big head with two low eyes, a small body, rounded legs and one black line around everything.
   21 squares wide and 31 tall on a 48 by 48 grid, in flat color. There is no mouth unless it is eating.
   What tells people apart is hair, clothes and a dot or two. It can face eight ways: 0 is toward you, 2 is right, 4 is away, 6 is left. */
const Sprite = (() => {
  const PARTS = {
    hair: ['None', 'Buzz', 'Fade', 'High top', 'Bowl', 'Short', 'Short locs', 'Locs', 'Braids', 'Afro', 'Curls', 'Bob', 'Long', 'Fringe', 'Curl', 'Bun', 'Space buns', 'Ponytail', 'Pigtails', 'Mohawk', 'Spikes'],
    hat: ['None', 'Beanie', 'Cap', 'Bucket', 'Beret', 'Top hat', 'Cat ears', 'Bunny ears', 'Headphones', 'Flower', 'Crown'],
    face: ['Calm', 'Happy', 'Wink', 'Sleepy', 'Sparkle', 'Big', 'Blush', 'Freckles', 'Angry', 'Worried', 'Tear', 'Hearts'],
    mask: ['None', 'Glasses', 'Round', 'Shades', 'Heart shades', 'Star shades', 'Goggles', '3D', 'Monocle', 'Eyepatch', 'Domino', 'Visor'],
    top: ['Plain', 'O', 'II', 'Stripe', 'Heart', 'Star', 'Sweater', 'Hoodie', 'Jacket', 'Suit', 'Overalls', 'Cami'],
    legs: ['Pants', 'Baggy', 'Flares', 'Cuffs', 'Track', 'Checks', 'Boots', 'Socks', 'Shorts', 'Skirt', 'Tutu', 'Long skirt'],
    cape: ['None', 'Cape', 'Cloak', 'Scarf', 'Bow', 'Backpack', 'Shell', 'Tail', 'Jetpack', 'Bat wings', 'Butterfly wings', 'Wings'],
    pal: ['None', 'DIITO O', 'DIITO II', 'Spider', 'Vulture', 'Bull', 'Octopus', 'Seagull', 'Deer', 'Fox', 'Bee', 'Fish', 'Heron', 'Lion', 'Falcon', 'Frog', 'Dragonfly', 'Monkey', 'Cricket', 'Salamander', 'Tortoise', 'Eel', 'Butterfly', 'Mouse', 'Bear', 'Rabbit', 'Armadillo', 'Jellyfish', 'Moth', 'Weasel', 'Snake', 'Tiger', 'Shark', 'Pony', 'Unicorn', 'Iguana', 'Dragon'] };
  // necks cannot be picked. The turtleneck comes with the O and II tops of MOZOW's own, and the pendant with one cami
  const LOCKS = { 'mask:Visor': 15, 'cape:Scarf': 25, 'hair:Spikes': 40, 'hat:Crown': 80, 'cape:Wings': 100 };
  const PLAIN = { v: 8, skin: '#ffffff', face: 'Calm', hair: 'None', hairC: '#1c1a22', top: 'Plain', topC: '#ffffff', neck: 'None', legs: 'Pants', legsC: '#ffffff', neckC: '#e2475f', cape: 'None', capeC: '#1c1a22', mask: 'None', maskC: '#1c1a22', eyeC: '', hat: 'None', hatC: '#e8542f', pal: 'None', palC: '#f0a040' }; // no eye color means one that shows up against the face or mask
  const N = 48, main = new Uint32Array(N * N), lay = new Uint32Array(N * N), S = Math.sin, C = Math.cos, hyp = Math.hypot, abs = Math.abs, max = Math.max, min = Math.min;
  const nums = h => { const n = parseInt(/^#[0-9a-f]{6}$/i.test(h) ? h.slice(1) : '888888', 16); return [n >> 16, n >> 8 & 255, n & 255]; };
  const pack = c => (255 << 24 | c[2] << 16 | c[1] << 8 | c[0]) >>> 0, un = v => [v & 255, v >> 8 & 255, v >> 16 & 255], lum = c => c[0] * .3 + c[1] * .59 + c[2] * .11, mix = (c, t, k) => c.map((v, i) => Math.round(v + (t[i] - v) * k));
  const hex = h => pack(nums(h)), WHITE = hex('#ffffff'), INK = hex('#211c2e'), GOLD = hex('#f3be46'), SILVER = hex('#e4e2f0'), PINK = hex('#f590a4'), RED = hex('#e2475f'), tones = {};
  // deep, shade, base, light, shine, kept close together so everything reads as one flat color. Near-black is lifted so it does not swallow the line
  const tone = h => { if (tones[h]) return tones[h]; let c = nums(h); if (lum(c) < 46) c = mix(c, [78, 74, 104], .5 - lum(c) / 200); return tones[h] = [mix(c, [44, 24, 78], .4), mix(c, [58, 34, 96], lum(c) > 205 ? .13 : .2), c, c, mix(c, [255, 252, 238], .24)].map(pack); };
  let ox = 0; const put = (x, y, c) => { x = Math.round(x) + ox; y = Math.round(y); if (c && x >= 0 && y >= 0 && x < N && y < N) lay[y * N + x] = c; };
  const box = (x, y, w, h, c) => { x = Math.round(x); y = Math.round(y); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(x + i, y + j, c); };
  const art = (x, y, rows, c) => rows.forEach((r, j) => [...r].forEach((q, i) => q !== '.' && put(Math.round(x) + i, Math.round(y) + j, Array.isArray(c) ? c[+q || 0] : c)));
  // light falls from the upper left
  const lit = (T, u, v = 0) => T[u + v * .7 > .95 ? 0 : u + v * .6 > .5 ? 1 : u + v * .5 < -.62 ? 3 : 2];
  // round things turn away from the light: a shade down the right and underneath, a little shine up on the left
  const round = (T, u, v = 0) => T[u * .62 + v * .62 > .56 ? 1 : u * .6 + v * .75 < -.72 ? 4 : 2];
  function oval(cx, cy, rx, ry, c, p = 2.2) { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const u = (x - cx) / rx, v = (y - cy) / ry; if (abs(u) ** p + abs(v) ** p <= 1) put(x, y, typeof c === 'function' ? c(u, v, x, y) : Array.isArray(c) ? lit(c, u, v) : c); } }
  // a line with thickness, a = 0 hangs down and grows toward the right. w can taper to w2. c is five tones or a picker by how far along it is
  function limb(x, y, a, len, w, c, w2 = w) { const dx = S(a), dy = C(a); for (let i = 0; i <= len; i += .4) { const h = (w + (w2 - w) * i / len) / 2, T = typeof c === 'function' ? c(i / len) : c; for (let k = -h; k <= h; k += .4) { const side = k * dy > h * .35 ? 1 : k * dy < -h * .45 ? 3 : 2; put(x + dx * i + dy * k, y + dy * i - dx * k, Array.isArray(T) ? T[side] : T); } } return [x + dx * len, y + dy * len]; }
  const LINE = hex('#000000'), shadow = c => pack(mix(un(c), [40, 20, 70], .3));
  // a layer drawn over another one gets a black line between them. soft leaves a shadow instead, flat leaves nothing
  function layer(fn, flat, soft) {
    lay.fill(0); fn(); if (!flat) for (let i = N; i < N * N - N; i++) if (!lay[i] && main[i] && (lay[i - N] || lay[i - 1] || lay[i + 1] || (!soft && lay[i + N]))) main[i] = soft ? shadow(main[i]) : LINE;
    for (let i = 0; i < lay.length; i++) if (lay[i]) main[i] = lay[i];
  }
  const NAILS = ['#c9a2f2', '#8fc4f5', '#a4e0a8', '#f7e27a', '#f59aa8'].map(hex); let gaze = null; // -1 left, 0 ahead, 1 right: where the eyes go when a finger is near

  // what it can eat, whole first and then after each bite
  const FOOD = {
    apple: [['...g.', '.rgr.', 'rrrrr', 'rwrrr', 'rrrrr', '.rrr.'], ['...g.', '.rg..', 'rrr..', 'rwrr.', 'rrrrr', '.rrr.'], ['...g.', '..g..', '.cc..', '.cc..', 'rccr.', '.rrr.'], ['..g..', '..g..', '..c..', '..c..', '.ccc.']],
    banana: [['....n', '...yy', '...yy', '..yyy', 'yyyy.', '.yy..'], ['.....', '...cc', '...yy', '..yyy', 'yyyy.', '.yy..'], ['.....', '.....', '...c.', '..cc.', 'yyyy.', '.yy..'], ['.....', '.....', 'y...y', '.y.y.', '..y..']],
    cookie: [['.bbb.', 'bnbbb', 'bbbnb', 'bnbbb', '.bbb.'], ['.bb..', 'bnb..', 'bbbnb', 'bnbbb', '.bbb.'], ['.....', 'bn...', 'bbb..', 'bnbbb', '.bbb.'], ['.....', '.....', 'b....', '.b.b.']],
    pizza: [['bbbbb', 'yryyy', '.yyr.', '.yry.', '..y..'], ['bb...', 'yr.yy', '.yyr.', '.yry.', '..y..'], ['.....', '.....', '.yyr.', '.yry.', '..y..'], ['.....', '.....', '.....', '..y..', '..y..']],
    donut: [['.ppp.', 'pwppg', 'pp.pp', 'ppypp', '.bbb.'], ['.pp..', 'pwp..', 'pp.pp', 'ppypp', '.bbb.'], ['.....', 'pw...', 'pp..p', 'ppypp', '.bbb.'], ['.....', '.....', 'p....', 'pp...', '.bb..']],
    melon: [['gwwwg', 'grnrg', '.grg.', '..g..'], ['g..wg', 'grnrg', '.grg.', '..g..'], ['g...g', 'g..rg', '.grg.', '..g..'], ['g...g', 'g...g', '.g.g.', '..g..']] };
  const SNACK = { p: hex('#ff8fc4'), r: hex('#e8352c'), g: hex('#2f9e44'), w: hex('#ffc9c2'), c: hex('#fff1cf'), y: hex('#ffd21f'), n: hex('#5b3a1e'), b: hex('#c98a45') };
  /* aL, aR: arm angle out from the body, at rest below 1. eL, eR: how much the elbow bends. lL, lR: leg lift. swing: arms and legs seen from the side. sway: hair and cloth trailing behind. */
  function pose(a, t) {
    const b = S(t * 2.3), P = { x: 0, y: 0, by: b * .45, hy: .5 + S(t * 2.3 - .5) * .7, aL: .24 + b * .03, aR: .24 + b * .03, eL: -.16, eR: -.16, lL: 0, lR: 0, swing: 0, eyes: t % 3.7 < .13 ? 'shut' : 'open', mouth: '', wind: 0, sway: S(t * 1.6) * .8, lean: 0, see: gaze ?? (t % 6.1 < .9 ? -1 : t % 6.1 > 3 && t % 6.1 < 3.9 ? 1 : 0) }, arms = (l, r = l) => { P.aL = l; P.aR = r; };
    if (a === 'glad') { P.mouth = 'smile'; P.lean = S(t * 1.7) * .8; const u = t % 7; if (u < .5) P.y = -4 * S(u / .5 * Math.PI); }
    if (a === 'walk') { const s = S(t * 9); P.swing = s; P.lL = max(0, s) * 3.2; P.lR = max(0, -s) * 3.2; P.y = -abs(C(t * 9)) * 1.7; P.hy = S(t * 18 + 1) * .5; P.aL = .22 - s * .1; P.aR = .22 + s * .1; P.wind = 1; P.sway = -1.4 + S(t * 18) * .5; }
    if (a === 'low') { P.hy = 2 + b * .3; P.eyes = 'low'; P.mouth = 'sad'; arms(.08); }
    if (a === 'wave') { P.aR = 2.35 + S(t * 9) * .12; P.eR = .35 + S(t * 9) * .45; P.mouth = 'open'; P.lean = 1; }
    if (a === 'claws') { arms(1.9 + S(t * 8) * .14); P.eL = P.eR = 1; P.claws = 1; }
    if (a === 'slash') { const u = min(1, t / .42), e = u < .3 ? -u / .3 : u < .62 ? -1 + (u - .3) / .32 * 2.6 : 1.6 * (1 - (u - .62) / .38); P.aR = 1.35 - e * .55; P.eR = .2; P.turn = e * 1.05; P.x = -2 + e * 1.4; P.lean = e * 1.6; P.eyes = 'open'; P.see = 0; P.sway = -e * 2; }
    if (a === 'shoot') { P.shoot = 1; P.eyes = 'open'; P.see = 0; P.aL = 1.5; P.eL = S(t * 40) * .06; P.x = -abs(S(t * 20)) * .8; }
    if (a === 'hurt') { const u = min(1, t / .4); P.x = -3 * S(u * Math.PI); P.lean = -3 * S(u * Math.PI); P.eyes = 'shut'; arms(.7); }
    if (a === 'jump') { const u = abs(S(t * 5)); P.y = -7 * u; arms(.5 + u * 1.8); P.eL = P.eR = .2; P.mouth = 'open'; P.eyes = 'happy'; P.lL = P.lR = u * 1.6; P.sway = 1 - u * 2; }
    if (FOOD[a]) { const u = t % 1.1; P.aL = P.aR = .95; P.eL = P.eR = -2.1; P.food = a; P.lift = u > .45 && u < .8 ? 1 : 0; P.bite = min(FOOD[a].length - 1, Math.floor((t + .45) / 1.1)); P.mouth = P.lift ? 'open' : 'chew'; P.free = 1; }
    if (a === 'drink') { const u = t % 1.4; P.aL = P.aR = .95; P.eL = P.eR = -2.1; P.cup = max(0, 4 - Math.floor((t + .5) / 1.4)); P.lift = u > .4 ? 1 : 0; P.eyes = P.lift ? 'shut' : P.eyes; P.free = 1; }
    if (a === 'climb') { const s = S(t * 8); P.aL = 2.75 + s * .3; P.aR = 2.75 - s * .3; P.eL = -s * .5; P.eR = s * .5; P.lL = max(0, s) * 2.6; P.lR = max(0, -s) * 2.6; P.lean = s; P.free = 1; }
    if (a === 'dangle') { P.aL = 2.1 + S(t * 5) * .25; P.aR = 2.1 + S(t * 5 + 1.3) * .25; P.eL = P.eR = .3 + S(t * 6) * .3; P.lL = 1.4 + S(t * 7) * 1.4; P.lR = 1.4 - S(t * 7) * 1.4; P.eyes = 'open'; P.mouth = 'open'; P.free = 1; }
    if (a === 'bed') { P.eyes = 'shut'; P.free = 1; arms(.1); }
    if (a === 'sleep') { P.sit = 1; P.hy = 1 + b * .9; P.eyes = 'shut'; P.z = 1; P.free = 1; P.lean = 1.5; }
    if (a === 'danceA') { const s = S(t * 6.5); P.x = s * 3; P.y = -abs(C(t * 6.5)) * 2.4; P.aL = 1.5 + s * .9; P.aR = 1.5 - s * .9; P.eL = .5; P.eR = .5; P.lL = max(0, s) * 3; P.lR = max(0, -s) * 3; P.free = 1; P.eyes = 'happy'; P.mouth = 'open'; P.sway = -s * 2; P.lean = s * 1.6; }
    if (a === 'love') { P.eyes = 'happy'; P.mouth = 'open'; P.heart = 1; P.lean = S(t * 5) * 1.6; P.x = S(t * 5); arms(.62); P.eL = P.eR = -1.5; P.free = 1; }
    if (a === 'paint') { P.aR = 1.75 + S(t * 5) * .4; P.eR = .2 + C(t * 5) * .3; P.dab = 1; P.lean = S(t * 2.5); P.brush = 1; P.free = 1; }
    if (a === 'strum') { P.aR = .75; P.eR = -1.7 + S(t * 12) * .2; P.aL = .9; P.eL = .5; P.lean = S(t * 3) * 1.6; P.x = S(t * 3); P.eyes = 'happy'; P.mouth = 'smile'; P.note = 1; P.lute = 1; P.free = 1; }
    if (a === 'cook') { P.aR = 1.2 + S(t * 7) * .16; P.eR = .25; P.steam = 1; P.free = 1; }
    if (a === 'read') { P.sit = 1; P.hy = 2; P.book = 1; P.eyes = t % 5 < .25 ? 'shut' : 'low'; P.free = 1; }
    if (a === 'watch') { P.sit = 1; P.free = 1; }
    if (a === 'type') { const s = S(t * 14) * .14; P.aL = 1 + s; P.aR = 1 - s; P.eL = P.eR = .4; P.hy = 1.4; P.free = 1; }
    if (a === 'water') { P.aR = 1.25 + b * .08; P.eR = .2; P.drip = 1; P.free = 1; }
    if (a === 'dream') { P.lean = S(t * 1.2) * 1.4; P.star = 1; P.mouth = 'smile'; P.free = 1; }
    return P;
  }

  /* The ragdoll. Every joint is on a soft spring: it chases the pose, swings past it and settles, and being moved, dropped or carried throws it around.
     g belongs to one DIITO and is kept by whoever draws it. g.at is where that DIITO is, g.held says a finger has it by the head. */
  const JOINT = { aL: [170, 9], aR: [170, 9], eL: [120, 7], eR: [120, 7], lean: [70, 6], hy: [150, 9], sway: [55, 5], lL: [240, 17], lR: [240, 17] };
  function flop(g, P) {
    const now = performance.now() / 1000, dt = min(.05, now - (g.t ?? now)); g.t = now; const s = g.s ??= {}, v = g.v ??= {}, [x, y] = g.at || [0, 0], far = !g.was || abs(x - g.was[0]) + abs(y - g.was[1]) > 1.2;
    const vx = far || !dt ? 0 : (x - g.was[0]) / dt, vy = far || !dt ? 0 : (y - g.was[1]) / dt, ax = max(-60, min(60, (vx - (g.vx || 0)) / max(dt, .008))), hit = (g.vy || 0) < -2.2 && vy > -.6 ? -g.vy : 0; g.was = [x, y]; g.vx = vx; g.vy = vy;
    const flap = max(-1, min(1.5, -vy * .28)), to = { ...P, aL: P.aL + flap, aR: P.aR + flap, bend: 0, sq: 0 };
    const step = (k, K, D, push = 0) => { if (s[k] === undefined || !dt) { s[k] ??= to[k]; v[k] ??= 0; return s[k]; } for (let i = 0; i < 3; i++) { v[k] += ((to[k] - s[k]) * K - v[k] * D + push) * dt / 3; s[k] += v[k] * dt / 3; } return s[k]; };
    for (const k in JOINT) P[k] = step(k, ...JOINT[k], k === 'aL' ? ax * 1.1 : k === 'aR' ? -ax * 1.1 : k === 'sway' ? -ax * 1.6 : 0);
    if (g.poke) { v.bend = (v.bend || 0) + g.poke; g.poke = 0; } if (hit) { v.sq = (v.sq || 0) + min(4.2, hit * .62); v.hy += hit * 6; } P.bend = max(-9, min(9, step('bend', g.held ? 45 : 95, g.held ? 2.6 : 5.5, -ax * 6))); P.sq = max(-.12, min(.24, step('sq', 260, 13))); P.held = g.held; P.air = g.air; P.lL = max(-1, P.lL); P.lR = max(-1, P.lR);
  }
  // the whole doll bends like it is stuffed: feet stay put when it stands, the head stays put when it is held up
  const soft = new Uint32Array(N * N);
  function bendIt(P, F) {
    const b = P.bend || 0, q = P.sq || 0; if (abs(b) < .5 && abs(q) < .02) return; soft.set(main); main.fill(0); const sy = 1 - q, sx = 1 + q * .7, top = F - 34;
    for (let y = 0; y < N; y++) { const from = Math.round(F - (F - y) / sy); if (from < 0 || from >= N) continue; const k = P.held ? max(0, (from - top - 12) / 22) ** 1.3 : max(0, (F - from) / 32) ** 1.5, go = Math.round(b * k); for (let x = 0; x < N; x++) { const u = Math.round(24 + (x - go - 24) / sx); if (u >= 0 && u < N) main[y * N + x] = soft[from * N + u]; } }
  }

  /* Hair is worked out square by square. v, w: how far it stands off the head on top and at the sides. fr: the fringe over the face as [height, depth, how many points, slope].
     sl, bl: how far down it reaches beside the face and at the back. back: it also hangs behind the shoulders. */
  const HAIR = {
    Buzz: { v: .3, w: 0, shave: -4.6, fr: [-5.2, 0, 1, 0], sl: 1.5, bl: 5 }, Fade: { v: 2.2, w: .2, curl: 1, shave: -6.5, fr: [-6, .9, 4, 0], sl: 1.5, bl: 5 }, 'High top': { v: .3, w: 0, flat: 1, shave: -6.5, fr: [-6, 0, 1, 0], sl: 1.5, bl: 5 },
    Bowl: { v: 2.4, w: 2.4, bowl: 1, fr: [-1.2, 0, 1, 0], sl: -1.2, bl: 5 }, 'Short locs': { v: 1.2, w: 1, loc: 1, rope: 5, fr: [-6, 1, 1, 0], sl: 0, bl: 4 }, Locs: { v: 1, w: .7, loc: 1, rope: 15, fr: [-5.6, 1.4, 1, 0], sl: 0, bl: 4, back: 1 }, Braids: { v: .9, w: .5, plait: 1, fr: [-5.4, 2, 1, 0], sl: 1, bl: 4 },
    Short: { v: 1.6, w: .9, fr: [-3.6, 3, 2.5, 2], sl: 2, bl: 5, tuft: [[3, -10.5, 3, 2.3]] }, Curl: { v: 2, w: 1, fr: [-4.4, 3, 2, 2], sl: 2.5, bl: 5, tuft: [[4, -10.5, 4, 2.3]] }, Fringe: { v: 1.8, w: 1.2, fr: [-.8, 2.4, 3.5, 1], sl: 4.5, bl: 6 }, Bob: { v: 1.8, w: 1.5, fr: [-1.6, .8, 6, 0], sl: 8, bl: 8 }, Long: { v: 1.8, w: 1.5, fr: [-3.5, 3, 1.6, 0], sl: 11, bl: 14, back: 1 },
    Afro: { v: 5, w: 4.6, curl: 1, puff: 1, fr: [-4.5, 1.2, 3, 0], sl: 4, bl: 7 }, Curls: { v: 2.8, w: 2.2, curl: 1, puff: .6, fr: [-3, 2, 4, 1], sl: 4.5, bl: 6 }, Bun: { v: 1.2, w: .7, bun: 1, fr: [-5, 2, 1, 0], sl: 1.5, bl: 4 }, 'Space buns': { v: 1.2, w: .8, bun: 2, fr: [-3, 1.6, 4, 0], sl: 2.5, bl: 5 },
    Ponytail: { v: 1.2, w: .7, fr: [-3.4, 3, 2, 2], sl: 2, bl: 4 }, Pigtails: { v: 1.2, w: .7, fr: [-3.2, 2, 2, 0], sl: 2, bl: 4 }, Mohawk: { hawk: 1 }, Spikes: { v: 1, w: .7, fr: [-3.2, 2.6, 3, 0], sl: 1.5, bl: 4, tuft: [[-7, -7, 4.5, -2.5], [-3.5, -9, 5.5, -2.85], [0, -9.6, 6, 3.14], [3.5, -9, 5.5, 2.85], [7, -7, 4.5, 2.5]] },
  };
  // hats that sit down on the hair press it flat: nothing sticks out above the brim, and whatever is long or full comes out underneath
  const COVER = /^(Beanie|Cap|Bucket|Beret|Top hat)$/, HATTED = {}, pressed = name => HATTED[name] ??= (H => H && { ...H, v: .3, w: min(H.w, .7), wide: min(H.w || 0, 3), tuft: 0, flat: 0, bun: 0, bowl: 0, low: 1 })(HAIR[name]);
  const tri = q => abs((q % 1 + 1) % 1 * 2 - 1);
  const strand = (H, T, dx, dy) => { // which tone a hair takes: long soft bands, a band of light over the crown, darker toward the tips
    if (H.curl) { const q = S(dx * 1.25 + S(dy * .9) * 1.4) + C(dy * 1.35 + S(dx * .8)); return T[q > 1.1 ? (dy < 0 ? 4 : 3) : q > -.2 ? 2 : q > -1.1 ? 1 : 0]; }
    if (H.loc) { const q = ((dx + S(dy * .35) * .5) % 3 + 3) % 3; return T[q < .9 ? 0 : (dy + Math.floor(dx / 3) * 2 + 60) % 5 < 1 ? 3 : q < 2 ? 2 : 1]; }
    const s = S(dx * 1.05 + S(dy * .22) * 1.2) * .6 + S(dx * 2.3 + 1) * .3, l = .2 - dx * .05 - dy * .034 + s * .42; if (abs(dy + 6.2 - dx * dx * .045) < 1.1 && dx > -8 && dx < 6 && s > -.45) return T[4]; return T[l > .5 ? 3 : l > -.08 ? 2 : l > -.55 ? 1 : 0];
  };
  function hair(name, X, Y, d, T, P, low) {
    const H = low ? pressed(name) : HAIR[name]; if (!H || (low && H.hawk)) return; const f = d === 1 || d === 2;
    if (H.hawk) { for (let k = -5; k <= (d > 2 ? 9 : 4); k++) limb(X + (d === 2 ? k * 1.1 : f ? k * .4 : 0), Y - 8 + (d > 2 ? k + 4 : abs(k) * .3), Math.PI - (d === 2 ? k * .1 : 0) + P.sway * .06, d > 2 ? 6 : 8 - abs(k) * .4, d === 2 ? 3 : 5, T, 1.5); return; }
    if (H.bun === 1) oval(X - (d === 2 ? 5 : d === 1 ? 2 : 0), Y - 12.5, 3.8, 3.4, T); if (H.bun === 2) for (const s of [-1, 1]) oval(X + s * (d === 2 ? 5.4 : 8), Y - 12.4, 3.6, 3.4, T);
    if (name === 'Ponytail') { const s = d && d < 4 ? -1 : 1, k = P.sway * .08, y = low ? -1 : -5; if (d === 4) { limb(X, Y + y, k, 13, 5, T, 2); box(X - 2, Y + y, 4, 1.6, RED); } else { const e = limb(X + s * 8, Y + y, s * 1.2, 3.4, 3.6, T, 4.6); limb(e[0], e[1], s * .16 + k, 10, 4.8, T, 1.6); } }
    if (name === 'Pigtails') for (const s of d === 2 ? [-1] : [-1, 1]) { const x = X + s * (d === 2 ? 7 : 9.5), y = low ? 0 : -1; limb(x + s * 1.4, Y + y, s * .28 + P.sway * .07, 10, 4.6, T, 1.4); oval(x, Y + y, 1.5, 1.5, RED); }
    for (const [x, y, n, a] of H.tuft || []) limb(X + x, Y + y, a + P.sway * .05, n, 4, T, .8);
    const L = [-8, -4.5, .5, 9, 99][d], R = d === 0 ? 8 : 40, [fb, fa, fn, fs] = H.fr;
    for (let dy = -10 - Math.ceil(H.v || 0); dy <= max(H.sl, d > 1 ? H.bl : 0) + 2; dy++) for (let dx = -18; dx <= 18; dx++) {
      const hw = H.low && dy > -5 ? H.wide : H.w, rx = (d === 2 && dx > 0 && !H.bowl ? 9 + hw * .5 : 10 + hw) - (H.puff ? max(0, dy - 1) * H.puff * .7 : 0), ry = 10.5 + H.v, u = dx / rx, v = (dy + .5) / ry, bend = dy > 4 ? P.sway * (dy - 4) * .05 : 0, X1 = dx - bend, tip = abs(((dx * 2 + 41) % 5) - 2) * .9;
      const cap = H.bowl && dy > -4 ? abs(dx) <= rx : dy <= 2 ? abs(u) ** 2.3 + abs(v) ** 2.3 <= 1 : abs(X1) <= rx - max(0, dy - 9) * .1; if (!cap) continue;
      const side = d === 0 ? abs(dx) >= 7.4 : dx < L; if (dy > 2 && !side && d < 4) continue; if (dy > (d > 2 || (f && dx < L - (d === 1 ? 2 : 0)) ? H.bl : H.sl) - tip * (H.curl ? .4 : 1)) continue;
      if (H.shave && dy > H.shave - (H.curl || H.flat ? 0 : 9)) { // cut so short that the skin shows through, more and more toward the neck
        if (d === 0 ? dy > H.fr[0] && abs(dx) < 8.4 : dx > L && dx < R && dy > H.fr[0]) continue; const under = main[Math.round(Y + dy) * N + Math.round(X + dx)]; if (under && under !== LINE) put(X + dx, Y + dy, pack(mix(un(under), un(strand(H, T, dx, dy)), max(.3, min(.82, .62 - dy * .045))))); continue; }
      if (H.bowl && dy > -3) { if (dy <= -1.2) put(X + dx, Y + dy, T[dy > -2 ? 0 : 1]); else if (d > 2 && dy < 4 && abs(dx) < 8) put(X + dx, Y + dy, T[0]); continue; }
      if (dx > L && dx < R && dy > -9) { const q = (dx - L) / (d === 0 ? 16 : 14), e = fb + fa * (tri(q * fn + .25) - .5) + fs * (q - .5); if (dy > e) continue; put(X + dx, Y + dy, dy > e - 1.2 ? T[1] : strand(H, T, dx, dy)); continue; }
      put(X + dx, Y + dy, strand(H, T, X1, dy));
    }
    if (H.flat) for (let y = -19; y <= -8; y++) for (let x = -9; x <= 9; x++) if (abs(x) < 9 - (y === -19 ? 1 : 0) - (y > -10 ? .6 : 0)) put(X + x, Y + y, strand({ curl: 1 }, T, x, y));
    if (H.rope) ropes(H, X, Y, d, T, P); if (H.plait) for (const s of d === 2 ? [-1] : [-1, 1]) { const x = X + s * (d === 2 ? 5 : d === 4 ? 6 : 10.5); for (let j = 0; j < 8; j++) { const k = P.sway * j * .16; oval(x + k + (j % 2 ? .6 : -.6), Y + 1 + j * 2.1, 2.7, 1.7, (u, v) => T[v > .35 ? 0 : u + v < -.5 ? 4 : j % 2 ? 2 : 3]); } const k = P.sway * 1.28; box(x + k - 2, Y + 17, 4, 1.6, GOLD); oval(x + k, Y + 20, 1.8, 2, T); }
    if (name === 'Curl' && d < 3 && !low) { const x = X + (d ? 5 : 1); limb(x, Y - 8, .5, 4, 2.6, T); limb(x + 2, Y - 5, -.7, 3.4, 2.2, T, 1); }
  }
  // locs: separate ropes with a dark line between them, all a little different in length, and a gold cuff here and there
  const rope = (x, y, a, n, T, cuff) => { limb(x, y, a, n + .4, 4.2, pack(mix(un(T[0]), [0, 0, 0], .6)), 3.6); const e = limb(x, y, a, n, 2.6, q => q * n % 3 < 1 ? [T[1], T[1], T[2], T[3]] : [T[2], T[2], T[3], T[4]], 2.2); if (cuff) { const c = n - 3; box(x + S(a) * c - 1.4, y + C(a) * c, 3, 1.8, GOLD); } return e; };
  function ropes(H, X, Y, d, T, P) {
    const n = H.rope, sw = P.sway * .04; if (n < 10) { for (const [x, y, a] of H.low ? (d === 2 ? [[-9, -2, -.3], [-6, 0, -.1], [-3, -2, 0]] : d === 4 ? [[-9, -2, -.3], [9, -2, .3], [-6, 0, -.1], [6, 0, .1], [-2, 0, 0], [2, 0, 0]] : [[-9.6, -2, -.3], [9.6, -2, .3]]) : d === 4 ? [[-10, -3, -.3], [10, -3, .3], [-7, -1, -.15], [7, -1, .15], [-3.4, 0, 0], [3.4, 0, 0], [0, -1, 0]] : d === 2 ? [[-10, -4, -.35], [-7, -1, -.15], [-3.6, -2, 0], [2, -9, .25], [6, -9, .45]] : [[-10.4, -3, -.25], [10.4, -3, .25], [-7, -9, -.35], [-3.2, -10, -.12], [.8, -10, .06], [5, -9.6, .25]]) rope(X + x, Y + y, a + sw, n - (abs(x) % 2), T, 0); return; }
    const L = d === 0 ? [-12, 12, -8.4, 8.6] : d === 1 ? [10.6, -12, -8.4, -5] : d === 2 ? [-10, -7.2, -4.4, -1.6] : d === 3 ? [9, -10.8, -8, -5, -2, 1, 4] : [-10.8, 10.8, -8, 8, -5, 5, -2, 2]; // where they hang from, those farther away first
    L.forEach((x, i) => rope(X + x, Y - 3 - (i % 2), (d === 2 ? x * .012 : x * .009) + sw, n - [0, 3, 1.4, 2.4][i % 4], T, i % 3 === 1)); for (const [x, a, k] of d < 2 && !H.low ? [[-4.6, -.55, 5], [-1.6, -.2, 3.6], [2.2, .35, 4], [5.4, .6, 5.4]] : []) rope(X + x, Y - 9, a, k, T, 0);
  }
  function behind(name, X, Y, T, P) { const H = HAIR[name]; if (!H || !H.back) return; if (H.rope) { for (const x of [-7, 7, -4, 4]) rope(X + x, Y, x * .02 + P.sway * .04, H.rope - 4 - abs(x) % 2 * 2, [T[0], T[0], T[0], T[1], T[1]], 0); return; } for (let dy = 2; dy < H.bl; dy++) { const w = 11 + H.w * .5 - max(0, dy - 16) * .25, b = P.sway * dy * .05; for (let dx = -Math.floor(w); dx <= w; dx++) if (dy < H.bl - abs(((dx * 2 + 41) % 5) - 2) * 1.1) put(X + dx + b, Y + dy, H.loc ? strand(H, [T[0], T[0], T[1], T[2], T[2]], dx, dy) : T[S(dx * 1.05 + S(dy * .2)) > .2 ? 1 : 0]); } }

  // every hat is cut to the head: one square wider than it, or two when there is hair under it. up: how far the hair lifts whatever stands on top of it
  function hat(name, X, Y, d, T, P, under) {
    const H = HAIR[under], r = H && !H.hawk && !H.shave ? 10.6 : 9.6, up = !H ? 0 : H.flat ? 8 : H.hawk ? 1 : Math.round(H.v), out = H && H.w > 1.5 ? H.w - 1 : 0, side = d === 2, row = (y, w, c, dx = 0) => { for (let x = -Math.round(w); x <= Math.round(w); x++) put(X + x + dx, Y + y, typeof c === 'function' ? c(x) : c); };
    const dome = (top, low) => { for (let y = -top; y <= low; y++) { const v = (y - low) / (top + low + .6); row(y, r * (1 - abs(v) ** 2.7) ** (1 / 2.3), x => round(T, x / r, v)); } }, ear = f => { for (const s of [-1, 1]) f(X + s * (side ? s > 0 ? 4 : 2 : 6), s); };
    if (name === 'Beanie') { oval(X, Y - 13, 2, 1.8, [T[1], T[2], T[3], T[4], T[4]]); dome(11, -6); for (const y of [-5, -4]) row(y, r, x => T[(x + 40) % 3 ? 1 : 0]); }
    if (name === 'Cap') { dome(11, -5); if (d > 2) row(-4, 5, T[0]); else for (const y of [-4, -3]) row(y, [y < -3 ? 9 : 7, 6, 5][d], T[y < -3 ? 1 : 0], [0, 5, 9][d]); }
    if (name === 'Bucket') { dome(11, -7); row(-7, r, T[0]); for (let j = 0; j < 3; j++) row(-6 + j, r + j * 1.2, x => T[j > 1 ? 0 : x > 6 ? 1 : 2]); }
    if (name === 'Beret') { oval(X - (d > 2 ? 1 : -1) * (side ? -1 : 1), Y - 8.4, r + .4, 3.3, (u, v) => round(T, u, v)); row(-5, r - 1.4, T[0]); box(X, Y - 13, 1, 2, T[1]); }
    if (name === 'Top hat') { for (let y = -17; y <= -8; y++) row(y, 5, x => y > -10 ? RED : T[x > 2 ? 1 : x < -3 ? 4 : 2]); row(-7, 9, x => T[x > 5 ? 1 : 2]); row(-6, 8, T[1]); }
    if (name === 'Cat ears') ear((x, s) => { ['..#..', '.##..', '.###.', '####.', '#####', '#####'].forEach((q, j) => [...q].forEach((c, i) => c === '#' && put(x + s * (2 - i), Y - 14 - up + j, d < 3 && j > 2 && i > 0 && i < 3 ? PINK : T[2]))); });
    if (name === 'Bunny ears') ear((x, s) => { const a = Math.PI + s * -.14 - P.sway * .04 * s, y = Y - 7 - up; limb(x - s * 2, y, a, 8, 3.6, T, 2.6); if (d < 3) limb(x - s * 2, y - 2, a, 4.4, 1, PINK, 1); });
    if (name === 'Headphones') { const w = 10 + (H ? min(H.w || 0, 2.4) * .8 : 0), h = 9.6 + (H ? min(H.v || 0, 8) : 0); for (let a = side ? -.5 : -1.5; a <= (side ? .5 : 1.5); a += .03) for (const k of [0, 1]) put(X + (side ? S(a) * 3 : S(a) * (w - k * .6)), Y - C(a) * (h - k), T[1 + k]); if (side) { box(X - 1, Y - h + 1, 2, h, T[1]); oval(X, Y + 1, 2.8, 3.4, T); } else for (const s of [-1, 1]) oval(X + s * w, Y + 1, 1.8, 3.4, T); }
    if (name === 'Flower') { const x = X + (side ? -2 : 6 + min(out, 3)), y = Y - 7 - min(up, 3) * .6; for (let k = 0; k < 5; k++) oval(x + S(k * 1.257) * 2.2, y - C(k * 1.257) * 2.2, 1.5, 1.5, T, 2); oval(x, y, 1.1, 1.1, GOLD, 2); }
    if (name === 'Crown') { const y = Y - 8 - min(up, 7); for (let x = -5; x <= 5; x++) { const h = [5, 3, 2, 3, 5][abs(x + 5) % 5] || 3; box(X + x, y - h, 1, h, T[x > 3 ? 1 : x < -3 ? 3 : 2]); } row(y - Y, 5, T[0]); for (const x of [-3, 0, 3]) put(X + x, y - 1, WHITE); }
  }
  /* The little friends. Each animal belongs to one or two colors of the magic, and always wears that color.
     c is the color, a darker, b a shade, e lighter. w white, k an eye, K black, p pink, r red, y gold, o orange, n antler, v a see-through wing that flaps, q ink black, 1 to 6 a rainbow.
     move: how it holds itself. fly hangs in the air, swim sways, hop jumps now and then. The rest stand and breathe */
  const ZOO = {
    Spider: ['hop', '..c.........c..', '.c.c..ccc..c.c.', 'c..c.ccccc.c..c', 'c.c.ccccccc.c.c', '..ccckkckkccc..', '.c.cckkckkcc.c.', 'c..cccccccccc.c', 'c.c..ccccc..c.c', 'c.c.c.....c.c.c', '..c.........c..'],
    Vulture: ['', '..........ppp...', '.........ppkpy..', '.........ppppyy.', '..........p..y..', '........www.....', '......ccwwww....', '....ccccccww....', '...cccccccc.....', '..ccbccbccc.....', '.cccccccccc.....', 'ccbccbcccc......', 'cc..ccccc.......', '.....y.y........', '.....y.y........', '....yy.yy.......'],
    Bull: ['', '..........w....w', '..........ww..ww', '...........cccc.', '.........ccccccc', '.cccccccccckcckc', 'c.cccccccccccccc', 'c.cccccccccppppp', 'c.cccccccccpKpKp', '..ccccccccccppp.', '..cccccccccc....', '..cc.cc..cc.cc..', '..cc.cc..cc.cc..', '..aa.aa..aa.aa..'],
    Octopus: ['swim', '.....ccccc.....', '...ccccccccc...', '..ccccccccccc..', '..ccccccccccc..', '..cckccccckcc..', '..cckccccckcc..', '..ccpccccpccc..', '...ccccccccc...', '..cc.cc.cc.cc..', '.cc.cc..cc..cc.', 'cc..cc...cc..cc', 'c.c..cc.cc..c.c'],
    Seagull: ['', '.........www....', '........wwwww...', '........wwkwwyy.', '........wwwwwyr.', '......wwwwww....', '..cccccccwww....', 'cccccccccwww....', 'KKcccccccww.....', '...wwwwwww......', '.....y..y.......', '.....y..y.......', '....yy.yy.......'],
    Deer: ['', '.........n..n.n..', '.........nn.nnn..', '..........nnn....', '.........c.cccc..', '..........cckccc.', '..........ccccccK', '..........ccc....', '.ww......cccc....', '.ccccccccccc.....', '..cwccwccccc.....', '..cccccccccc.....', '..cc.cc.cc.c.....', '..c...c.c..c.....', '..c...c.c..c.....', '..K...K.K..K.....'],
    Fox: ['', '..........c...c..', '..........cc.cc..', 'ww........ccccc..', 'www......ckcckcc.', 'cccc.....ccccccKK', 'ccccc....wwccww..', '.cccc.....wwww...', '..cccccccccww....', '..cccccccccww....', '...ccccccccc.....', '...cc.cc.cc......', '...cc.cc.cc......', '...KK.KK.KK......'],
    Heron: ['', '.........cccc....', '.......bb.ckcyyyy', '..........ccc....', '..........cc.....', '.........cc......', '.........cc......', '..........cc.....', '....cccccccc.....', '..cccccccccc.....', '.ccbccbcccc......', 'cc..ccccc........', '.....y.y.........', '.....y.y.........', '.....y..y........', '.....y..y........', '....yy.yy........'],
    Lion: ['', '..........aaaaa..', '.........aaaaaaa.', '..a.....aaeeeeeaa', '.aa.....aaekekeaa', '.c......aaeeKeeaa', '.c......aaaeeeaa.', '.c.cccccaaaaaaa..', '.cccccccccaaaa...', '..ccccccccccc....', '..ccccccccccc....', '..cc.cc..cc.cc...', '..cc.cc..cc.cc...', '..ee.ee..ee.ee...'],
    Falcon: ['', '.......ccccc....', '......ccccccc...', '......cckcckyy..', '......wwwwwwy...', '......wKwwww....', '.....ccwwwww....', '....ccccwKww....', '....ccccwwww....', '...cccbcwKww....', '...ccccbwww.....', '..ccc..y.y......', '..cc..yy.yy.....'],
    Dragonfly: ['fly', '....vv...vv.....', '...vvvv.vvvv....', '....vvvv.vvv....', '.....vvvvvv.....', 'ccccccccccccck..', 'cbcbcbccccccckk.', '.....vvvvvv.....', '....vvvv.vvv....', '...vvvv.vvvv....'],
    Monkey: ['', '....ccccccc....', '...ccccccccc...', '.eecceeeeeccee.', '.eeceekeekecee.', '...ceeeeeeec...', '...ceeeKeeec...', '....ceeeeec....', '.....ccccc.....', 'cc..ccccccc....', '.c.cccceeccc...', '.c.cc.eeee.cc..', '.ccc.ceeecc.c..', '....ccc.ccc....', '....ee...ee....'],
    Cricket: ['hop', '...........K..K.', '............KK..', '.....c....cccc..', '....ccc..ccckcc.', '...cc.cc.cccccc.', '..ccccccccccccc.', '.cccccbccccccc..', '..ccccccccccc...', '.cc.cc.c..c.....', 'cc...cc.c..c....', 'c....c..c..c....'],
    Salamander: ['', '............cccc.', '...........ccckcc', '...........cccccc', '.....cccccccccpp.', 'c...cycccycccc...', 'cc.ccccccccccc...', '.cccc.cc...cc....', '.....cc...cc.....'],
    Tortoise: ['', '....aaaaaa......', '...accaccca.....', '..accaaccaca.ee.', '..aaaccaaaaaekee', '.acccaaccccaeeee', '.aaaaaaaaaaaeee.', '..eeeeeeeeeee...', '..ee.ee..ee.....', '..ee.ee..ee.....'],
    Eel: ['swim', '...........cccc..', '..........cckccc.', '.....y....ccccccc', '....yy....cccc...', '...yyy.....ccc...', '....y.....cccc...', '...cccc..cccc..y.', '..cccccccccc..yy.', '.ccc.ccccc....y..', '.cc..............', '..cc.............', '...c.............'],
    Mouse: ['', '.........cc..cc..', '........cppccppc.', '........cppccppc.', '.........cccccc..', '...cccccccckcckc.', '..cccccccccccccpp', 'p.cccccccccccccc.', 'p.ccccccccccccc..', '.pccccccccccc....', '...pp.....pp.....'],
    Bear: ['', '..cc.....cc....', '.cccc...cccc...', '..ccccccccc....', '..ccccccccc....', '..cckccckcc....', '..ccewwwecc....', '..ccewKwecc....', '...cewwwec.....', '..ccccccccc....', '.ccceeeeeccc...', '.cc.eeeee.cc...', '.cc.eeeee.cc...', '...cceeecc.....', '..ccc...ccc....', '..eee...eee....'],
    Rabbit: ['hop', '....cc...cc....', '....cp...pc....', '....cp...pc....', '....cp...pc....', '....cp...pc....', '....ccccccc....', '...ccccccccc...', '...cckccckcc...', '...ccccwcccc...', '....ccwwwcc....', '.wwccccccccc...', '.wwccceeeccc...', '...ccceeeccc...', '...ccc...ccc...'],
    Armadillo: ['', '......cacac......', '....ccacacacc.cc.', '...cacacacacaccp.', '..ccacacacaccccc.', '..cacacacacackccc', '.ccacacacacaccccc', 'cccccccccccccc...', 'c..ee.ee..ee.....', '...ee.ee..ee.....'],
    Jellyfish: ['swim', '....ccccccc....', '..ccccccccccc..', '.cceccccccccccc', '.cceccccccccccc', '.ccckcccckcccc.', '.ccckcccckcccc.', '.ccccccccccccc.', '.c.cc.ccc.cc.c.', '...c..e.c..e...', '...e..c.e..c...', '...c..e.c..e...', '....c..e.c.....', '....c....c.....'],
    Moth: ['fly', '....e.....e....', '.....e...e.....', 'cccc..ewe..cccc', 'ccccccewecccccc', 'cccaacewecaaccc', '.ccaacewecaacc.', '..ccccewecccc..', '..ccccewecccc..', '..cccc.w.cccc..', '...cc.....cc...'],
    Weasel: ['', '.........c.c....', '.........cccc...', '........cckcck..', '........cccccKK.', '........cwwww...', '........cwww....', '.......ccww.....', '......cccww.....', '.....ccccww.....', '....cccccwc.....', '...cccccccc.....', 'K..ccccccc......', 'KK.cccccc.......', '.cccc.cc........', '...cc..cc.......'],
    Snake: ['', '.........cccc....', '........cckccc...', '........ccccccrr.', '.........ccc..r..', '........cccc.....', '.......cccc......', '...ccccaccc......', '..cacccccccacc...', '.cccacccccacccc..', '.aaaaaaaaaaaaac..', 'cccccaccccacccc..', '.cccacccccaccc...'],
    Tiger: ['', '..........c...c..', '..........ccccc..', '..........cocoo..', 'o.........wKwKwc.', '.c.......cwwpww..', '.o.......ccwwwc..', '.c.ocococoocc....', '.cocococococ.....', '..ocococococ.....', '..cccccccccc.....', '..cc.cc..cc.c....', '..oo.oo..oo.o....', '..ww.ww..ww.w....'],
    Shark: ['swim', '.......c.........', '......cc.........', '.....ccc.........', 'c...ccccccccc....', 'cc.cccccccccccc..', '.ccccccccccckcccc', '.cccccccbcbcccccc', 'cc.wwwwwwwwwKwKw.', 'c....wwwwwwwwww..', '......cc.........', '.......c.........'],
    Pony: ['', '...........c.c...', '..........wccc...', '.........wwckcc..', '.........wwccccc.', '........wwccccpp.', '........wwccc....', 'w.cccccccwccc....', 'wwcccccccccc.....', 'w.cccccccccc.....', 'w.cccccccccc.....', '..cc.cc.cc.cc....', '..cc.cc.cc.cc....', '..ww.ww.ww.ww....'],
    Unicorn: ['', '..............y..', '.............yy..', '...........c.y...', '..........1ccc...', '.........21ckcc..', '.........32cccccc', '........43cccccpp', '........54ccc....', '1.ccccccc5ccc....', '32cccccccccc.....', '43cccccccccc.....', '5.cccccccccc.....', '..cc.cc.cc.cc....', '..cc.cc.cc.cc....', '..yy.yy.yy.yy....'],
    Iguana: ['', '......e.e.e......', '.....e.e.e.eccc..', '....cccccccccckcc', '..ccccccccccccccc', '.ccccccccccccccc.', '.cc.cc....cceee..', 'cc.cc....cc..e...', 'c..............  '],
    Dragon: ['', '..........y..y...', '...........cccc..', '..b......ccckcccc', '.bbb.....cccccccc', 'bbbbb....ccc..ro.', 'bb.bbb..cccc..yoo', 'b...bbbcccee.....', '....ccccccee.....', 'c..cccccccee.....', 'cc.cccccceec.....', '.cccccccceec.....', '..cc.ccc.ccc.....', '.....ee..ee......'] };
  const HUED = ['#ff1f3d', '#ff8a00', '#ffd60a', '#19d86b', '#3a8dff', '#b52bff'].map(hex), WING = hex('#e6f6ff'), ORANGE = hex('#f08a2c'), ANTLER = hex('#8a6242'), COAL = hex('#17171d');
  const put0 = put, oval0 = oval, box0 = box;
  function friend(name, t, T, go) {
    ox = 1; const hop = go ? abs(S(t * 9)) * 1.5 : 0, w = S(t * 5), eye = (x, y) => box(x, t % 4.3 < .13 ? y + 1 : y, 1, t % 4.3 < .13 ? 1 : 2, INK), eye0 = eye, pale = lum(un(T[2])) < 105, Z = ZOO[name];
    if (Z) {
      const [how, ...Q] = Z, W = Math.max(...Q.map(r => r.length)), R = Q.map(r => [...r.padEnd(W, '.')].reverse().join('')), n = R.length, x0 = max(0, 7 - (W >> 1)), /* turned around, so its face is not behind the DIITO */ shut = t % 4.3 < .13, beat = S(t * 26) > 0, up = how === 'fly' ? 8 + S(t * 2.1) * 2.4 : how === 'swim' ? 3 + S(t * 1.7) * 1.8 : how === 'hop' ? (go ? abs(S(t * 8)) * 5 : max(0, S(t * 1.5) - .7) * 13) : hop, y0 = 45 - n - up, mid = R.findIndex(r => /[ck]/.test(r) && r.includes('k'));
      const C1 = { a: T[0], b: T[1], e: T[4], w: WHITE, K: INK, p: PINK, r: RED, y: GOLD, o: ORANGE, n: ANTLER, v: WING, q: COAL }, full = (i, j) => R[j] && R[j][i] && !'. '.includes(R[j][i]);
      R.forEach((r, j) => [...r].forEach((c, i) => {
        if (c === '.' || c === ' ') return; let y = y0 + j, x = x0 + i; if (!how && !go && j < n * .6) y += S(t * 2.4) > .35 ? 1 : 0; if (how === 'swim') { if (n - j < 6) x += S(t * 4 + j * .9) * .8; } if (how === 'fly' && name === 'Moth' && !beat && abs(i - 7) > 1) x = x0 + 7 + (i - 7) * .7; if (c === 'v' && !beat) y = y0 + mid + (j - mid) * .75;
        put(x, y, c === 'k' ? (shut ? T[1] : pale ? WHITE : INK) : c === 'c' ? (!full(i, j - 1) && !full(i - 1, j) ? T[4] : !full(i + 1, j) || !full(i, j + 1) ? T[1] : T[2]) : c >= '1' && c <= '6' ? HUED[c - 1] : C1[c]);
      })); return;
    }
    if (name === 'Frog') { const h = go ? abs(S(t * 7)) * 5 : max(0, S(t * 1.3) - .9) * 40, y = 41 - h; for (const k of [3, 15]) oval(k, y + 3, 3, 1.6, T); oval(9, y, 6.6, 4.4, (u, v) => round(T, u, v)); for (const k of [5, 13]) { oval(k, y - 5, 2.2, 2.2, T); eye(k, y - 6); } box(6, y, 7, 1, T[0]); }
    if (name === 'Fish') { const y = 32 + S(t * 1.8) * 2, k = S(t * 8), put = (a, b, c) => put0(16 - a, b, c), oval = (a, ...q) => oval0(16 - a, ...q), box = (a, b, w, h, c) => box0(16 - a, b, w, h, c), eye = (a, b) => eye0(16 - a, b); for (let j = -3; j <= 3; j++) for (let i = 0; i < 5; i++) if (abs(j) <= i * .8) put(3 - i + 1 + k * .5, y + j, T[1]); oval(9, y, 6, 4.2, (u, v) => round(T, u, v)); for (const i of [6, 9]) box(i, y - 2, 1, 5, T[1]); eye(12, y - 1); }
    if (name === 'Bee') { const x = 36 + S(t * 1.3) * 2.6, y = 12 + S(t * 2.7) * 4, f = abs(S(t * 22)); for (const s of [-1, 1]) oval(x + s * 1.6, y - 4 - f, 1.8, 2.6, hex('#e6f6ff')); oval(x, y, 4.6, 3.2, (u, v, i) => Math.floor(i - x + 40) % 3 ? round(T, u, v) : INK); box(x + 2, y - 1, 1, 2, INK); put(x - 5, y, INK); }
    if (name === 'Butterfly') { const x = 36 + S(t * 1.1) * 2, y = 10 + S(t * 1.9) * 5, f = .25 + .75 * abs(S(t * 9)); for (const s of [-1, 1]) { oval(x + s * 3.2 * f, y - 2, 3.4 * f, 3, T); oval(x + s * 2.6 * f, y + 2.4, 2.6 * f, 2.2, [T[0], T[0], T[1], T[2], T[2]]); } box(x, y - 3, 1, 7, INK); }
  }

  /* Relics and armor. A relic is a small drawing that turns around the hand; its colors come from its level. See gear.js */
  const STEEL = tone('#b9bfce'), WOOD = hex('#8a5a35'), DARKW = hex('#3a3248');
  function relic(n, level, hue, x, z, turn, t, flip) {
    const { rows, gx, gy } = Gear.of(n), T = tone(hue), c = level > 1 ? T : STEEL, s = S(turn), k = C(turn), shine = level > 3 && !calm;
    const ink1 = { m: SILVER, h: level > 2 ? DARKW : WOOD, '@': level > 2 ? DARKW : WOOD, g: GOLD, w: WHITE, k: hex('#2b3550'), 2: SILVER, 3: T[2], 4: GOLD };
    for (let j = -26; j <= 26; j++) for (let i = -26; i <= 26; i++) { // every square asks which square of the drawing it is
      const a = Math.round(i * k + j * s) * (flip ? -1 : 1) + gx, b = Math.round(-i * s + j * k) + gy, q = rows[b] && rows[b][a]; if (!q || q === '.' || +q > level) continue;
      put(x + i, z + j, q === 'c' ? c[rows[b][a + 1] === '.' || !rows[b][a + 1] || (a + b) % 7 === 0 ? 1 : 2] : shine && q === 'm' && Math.floor(a + b * 2 - t * 9) % 11 === 0 ? HUED[(b + 60 | 0) % 6] : ink1[q]);
    }
  }
  function helm(L, X, Y, d, T) { // a helmet that hugs the head and leaves the face open
    const n = L.helmet, side = d === 2, f = d === 1 ? 2 : 0, top = -11, trim = n > 2 ? GOLD : SILVER;
    for (let y = top; y <= 4; y++) { const v = y < -1 ? (y + 1) / 10.6 : 0, w = Math.round(10.4 * (1 - abs(v) ** 2.7) ** (1 / 2.3)) - (y > 2 ? y - 2 : 0); for (let x = -w; x <= w; x++) if (d > 2 || y < -4 || (side ? x < 1 : abs(x - f) > 7)) put(X + x, Y + y, y === 4 || (y === -5 && (d > 2 || !side || x > 0)) ? (n > 2 ? GOLD : T[0]) : round(T, x / 10.4, v)); }
    if (n > 1) { if (side) for (let x = -7; x < 8; x++) put(X + x, Y + top + (abs(x) > 5 ? 1 : 0), trim); else for (let y = top; y <= (d > 2 ? 3 : -6); y++) box(X + f - 1, Y + y, 2, 1, trim); }
    if (n > 2) for (const q of side ? [-1] : [-1, 1]) limb(X + q * (side ? 2 : 9), Y - 6, Math.PI - q * .75, 4.4, 3, [T[1], T[1], T[2], T[3], T[4]], 1); // horns
    if (n > 3) { for (let i = 0; i < 6; i++) { const h = [2, 3, 4, 4, 3, 2][i]; box(X + (side ? i * 2 - 6 : i * .5 - 1.5 + f), Y + top - h, side ? 2 : 1, h, HUED[i]); } if (d < 3) box(X + (side ? 8 : f - 1), Y - 7, 2, 2, WHITE); } // a crest of every color
  }
  function plate(L, X, B, d, T) { // the chest plate, over the clothes
    const n = L.chest, side = d === 2, away = d > 2, W = side ? 4 : 5; for (let j = 0; j < 8; j++) for (let x = -W; x <= W; x++) put(X + x, B + 1 + j, T[x > W - 2 ? 1 : x < -W + 2 && j < 4 ? 4 : 2]);
    if (!away) { const m = X + (side ? 2 : d === 1 ? 1 : 0); if (n < 3) box(m, B + 2, 1, 6, T[0]); else { box(m - 1, B + 3, 3, 3, GOLD); put(m, B + 4, n > 3 ? WHITE : T[0]); } box(X - W + 1, B + 6, W * 2 - 1, 1, T[0]); } else box(X, B + 2, 1, 6, T[0]);
    if (n > 1) for (const q of side ? [0] : [-1, 1]) { const x = X + q * 6; oval(x, B + 2.4, n > 2 ? 3.4 : 2.7, n > 2 ? 2.8 : 2.2, (u, v) => v > .35 ? (n > 2 ? GOLD : SILVER) : round(T, u, v)); if (n > 3 && q) limb(x + q, B + 1, Math.PI - q * .8, 4, 3, [WHITE, WHITE, WHITE, WHITE], .8); }
  }
  // half the width of every row, from the top down. The head is an acorn, widest at the ears just under halfway
  const HEAD = [4, 6, 7, 7, 8, 8, 8, 8, 9, 9, 9, 8, 6, 5, 4], SIDE = [4, 6, 7, 7, 8, 8, 8, 8, 8, 8, 8, 7, 6, 5, 4];
  // still: leaves blinking to whoever asks, so a loop of a few drawings runs without a jump. 'shut' is a blink
  function render(look, a, t, d, dark, still, rag) {
    const L = { ...PLAIN, ...look }, P = pose(a, t), R = Math.round, G = L.gear, W0 = G && Gear.of(G.n), armed = G && G.weapon && W0.held !== 'face';
    if (G) { if (G.helmet) L.hat = 'None'; if (G.legs) { L.legs = 'Pants'; L.legsC = G.hue; } if (armed) { if (P.aR < 1 && !P.free) { P.aR = .98; P.eR = .3; } if (W0.held === 'both' && P.aL < 1 && !P.free) { P.aL = .98; P.eL = .3; } } } P.t = t; if (rag) flop(rag, P); for (const k of ['x', 'y', 'lean']) P[k] = R(P[k]); P.hy = R(P.hy * .6); P.lL = R(P.lL * .7); P.lR = R(P.lR * .7);
    if (still) { P.see = 0; if (P.eyes === 'open' || (P.eyes === 'shut' && !/sleep|bed|drink/.test(a))) P.eyes = still === 'shut' ? 'shut' : 'open'; if (a === 'idle' && !rag) P.sway = S(t * 2.3) * .8; }
    const sit = P.sit ? 3 : 0, X = 24 + P.x, F = 45 + P.y, B = F - 14 + sit, HX = X + P.lean, HY = B - 6 + P.hy;
    const sk = tone(L.skin), hr = tone(L.hairC), tp = tone(L.topC), lg = tone(L.legsC), cp = tone(L.capeC), side = d === 2, away = d > 2, f = d === 1 || side, cami = L.top === 'Cami', mark = lum(nums(L.topC)) < 140 ? WHITE : LINE, sleeve = cami ? sk : tp; main.fill(0);
    const cape = () => layer(() => {
      if (L.cape === 'Wings') { const k = S(t * 3.2) * .16; for (const s of side ? [-1] : [-1, 1]) for (let i = 3; i >= 0; i--) limb(X + s * 2, B + 3, s * (2.1 - i * .34 + k * (1 - i * .15)), 15 - i * 2.4, 3.8, i % 2 ? [cp[1], cp[1], cp[1], cp[1]] : cp, 2); return; }
      const w = S(t * 3.4) * (P.y < -1 ? 2 : 1), sides = side ? [-1] : [-1, 1];
      if (L.cape === 'Bat wings') { for (const s of sides) ['#.........', '##......#.', '####..####', '##########', '#########.', '.########.', '.##.###.#.', '..#..#....'].forEach((r, j) => [...r].forEach((q, i) => q === '#' && put(X + s * (13 - i), B - 1 + j + w * (1 - i / 10) * 1.6, cp[i % 3 === 1 ? 1 : 2]))); return; }
      if (L.cape === 'Butterfly wings') { for (const s of sides) { oval(X + s * 9, B + 1 + w * .5, 6 - abs(w) * .7, 5.4, (u, v) => hyp(u, v) > .62 ? cp[1] : cp[2]); oval(X + s * 7.4, B + 8.4 + w * .4, 4.4 - abs(w) * .5, 4, (u, v) => hyp(u, v) > .62 ? cp[1] : cp[2]); oval(X + s * 10, B + w * .5, 1.4, 1.4, WHITE); } return; }
      if (L.cape === 'Shell') { oval(X + (side ? -3 : 0), B + 5.5, side ? 5.4 : 8.6, 7.6, (u, v, x, y) => away && (((x - X + 60) % 5 === 0) || ((y - B + 60) % 5 === 0)) ? cp[0] : round(cp, u, v)); return; }
      if (L.cape === 'Backpack') { oval(X + (side ? -4.5 : 0), B + 5, side ? 4 : 6.6, 5.6, (u, v) => away && v > .25 && v < .5 ? cp[0] : round(cp, u, v), 3); return; }
      if (L.cape === 'Jetpack') { for (const s of side ? [-1] : [-1, 1]) { const x = X + s * (side ? 4 : 4.6); box(x - 2, B, 4, 9, cp[2]); box(x + 1, B, 1, 9, cp[1]); box(x - 1, B - 1, 2, 1, RED); box(x - 1, B + 9, 2, 1, cp[0]); if (P.air) { box(x - 1, B + 10, 2, 3 + (t * 14 & 1), GOLD); put(x, B + 13 + (t * 14 & 1), RED); } } return; }
      if (L.cape === 'Tail') { const s = side ? -1 : 1, k = P.sway * .16 + S(t * 3) * .12, e = limb(X + s * 2, B + 9, s * (1.35 + k), 8, 3, cp, 2.8); limb(e[0], e[1], s * (2.7 + k * 2), 6, 2.8, cp, 1.6); return; }
      if (L.cape === 'Bow') { for (const s of sides) { oval(X + s * (side ? 4 : 6), B + 3, 5, 3.8, (u, v) => round(cp, u, v)); limb(X + s * 2, B + 6, s * (.5 + P.sway * .06), 8, 3, cp, 2.4); } if (away) oval(X, B + 4, 2, 2, cp[1]); return; }
      const n = P.sit ? 8 : L.cape === 'Cloak' ? 13 : 11, w0 = side ? 2.5 : 5; for (let i = 1; i < n; i++) { const w = w0 + i * (side ? .16 : .3) + (L.cape === 'Cloak' ? 1 : 0), m = X + (side ? -2 - i * .12 : 0) + P.sway * i * .09 - (side ? P.wind * i * .3 : 0); for (let x = -w; x <= w; x++) put(m + x, B + i, cp[S(x * .95 + S(i * .16 + t * 2) * .8) > -.7 ? 2 : 1]); }
    });
    const caped = L.cape !== 'None' && L.cape !== 'Scarf', collar = /^(Cape|Cloak)$/.test(L.cape); if (caped && !away) cape(); if (!away) layer(() => behind(L.hair, HX - (f ? 2 : 0), HY, hr, P));
    let grip = [X + 7, B + 9], grip2 = [X - 7, B + 9]; const GT = G && tone(G.hue), carry = (x, z, left) => relic(G.n, G.weapon, G.hue, x, z, (P.turn || 0) * (left ? -1 : 1), t, left);
    if (armed && away) layer(() => { carry(X + 10, B + 6); if (W0.held === 'both') carry(X - 10, B + 6, 1); });
    const arm = (s, q, bend, far) => layer(() => { // shoulder, elbow, hand
      const x = side ? X : X + s * 4.6, g = side ? q < 1 ? P.swing * (far ? .8 : -.8) : q : s * q, SL = s > 0 || side ? [sleeve[1], sleeve[1], sleeve[2], sleeve[2]] : [sleeve[2], sleeve[2], sleeve[2], sleeve[2]], e = limb(x, B + 2.6, g, 3, 2.6, SL, 2.6), w = limb(e[0], e[1], g + (side && q < 1 ? .3 : s * bend), 2.6, 2.4, SL, 2.2); oval(w[0] + S(g) * .4, w[1] + C(g) * .4, 1.4, 1.4, sk[2]);
      if (P.claws) { const u = g + s * bend; for (let i = -1; i <= 1; i++) put(w[0] + S(u + i * .6) * 2.8, w[1] + C(u + i * .6) * 2.8, NAILS[i + 1 + (s > 0 ? 1 : 0)]); } if (s > 0 && !far) grip = w; else if (s < 0) grip2 = w;
    });
    const up = q => q >= 1, near = d === 1 ? -1 : 1; for (const s of side ? [-1] : [-1, 1]) { const q = s < 0 ? P.aL : P.aR; if (!up(q) && !P.food && P.cup === undefined) arm(s, q, s < 0 ? P.eL : P.eR, side); }
    const bare = /^(Shorts|Skirt|Tutu|Long skirt|Socks)$/.test(L.legs), shorts = L.legs === 'Shorts' || L.legs === 'Socks', boot = hex('#4a3226'), cloth = (j, i, s) => { // one square of a leg: j down, i across, 0 to 2
      if (bare) return shorts && j < 1 ? lg[2] : L.legs === 'Socks' && j > 1 ? (j & 1 ? WHITE : lg[2]) : sk[i > 1 ? 1 : 2]; const k = L.legs;
      if (k === 'Cuffs' && j === 3) return lg[1]; if (k === 'Boots' && j > 1) return boot; if (k === 'Track' && i === (s < 0 ? 0 : 2)) return WHITE; if (k === 'Checks') return lg[(i + j) & 1 ? 0 : 2]; return lg[i > 1 ? 1 : 2]; }, leg = s => { // rounded at the foot, and part of the body, so no line runs across the hips
      const n = 4 - (s < 0 ? P.lL : P.lR); for (let j = 0; j < n; j++) { const x = side ? X - 1 + R(P.swing * s * 2 * (j + 1) / n) : X + (s < 0 ? -4 : 2) + (P.held ? s : 0), w = (L.legs === 'Baggy' ? 1 : 0) + (L.legs === 'Flares' ? max(0, j - 1) : 0) + (L.legs === 'Boots' && j > 1 ? 1 : 0); for (let i = 0; i < 3 + w; i++) put(x + (s < 0 && !side ? i - w : i), B + 10 + j, cloth(j, min(2, i), s)); }
    };
    if (P.sit) layer(() => { for (const s of side ? [1] : [-1, 1]) { const K = bare ? sk : L.legs === 'Boots' ? [boot, boot, boot] : lg; box(side ? X + 1 : X + (s < 0 ? -5 : 2), B + 8, side ? 6 : 4, 3, K[2]); } }); else if (side) layer(() => leg(-1));
    layer(() => { // body
      const W = side ? [2, 3, 3, 3, 3, 3, 3, 3, 3] : [4, 4, 4, 4, 4, 4, 4, 4, 4], g = d === 1 ? 1 : 0, row = (j, c) => { for (let x = -W[j]; x <= W[j]; x++) { const q = typeof c === 'function' ? c(x) : c; put(X + x, B + 1 + j, Array.isArray(q) ? q[x >= W[j] - (side ? 0 : 1) || j < 1 ? 1 : 2] : q); } };
      if (!P.sit) { if (!side) leg(-1); leg(1); } for (let j = 0; j < 9; j++) row(j, j > 7 && !bare ? lg : tp); if (cami) { row(0, sk); row(1, sk); for (const x of side ? [0] : [-3, 3]) box(X + x, B + 1, 1, 2, tp[2]); }
      if (L.top === 'Stripe') for (const j of [2, 4, 6]) row(j, mark); const mx = X + g; if (!away && !side) {
        if (L.top === 'O') art(mx - 2, B + 3, ['.###.', '#...#', '#...#', '#...#', '.###.'], mark); if (L.top === 'II') { box(mx - 2, B + 3, 2, 5, mark); box(mx + 1, B + 3, 2, 5, mark); } if (L.top === 'Heart') art(mx - 2, B + 4, ['.#.#.', '#####', '.###.', '..#..'], RED); if (L.top === 'Star') art(mx - 2, B + 3, ['..#..', '#####', '.###.', '.#.#.'], mark);
        if (L.top === 'Hoodie') { box(mx - 2, B + 6, 5, 2, tp[1]); for (const x of [-1, 1]) box(mx + x, B + 2, 1, 3, WHITE); } if (L.top === 'Jacket') { for (let j = 1; j < 9; j++) box(mx - 1, B + j, 3, 1, j < 2 ? sk[1] : WHITE); box(mx + 3, B + 5, 1, 1, GOLD); } if (L.top === 'Suit') { art(mx - 2, B + 1, ['wwwww', '.www.', '..w..'], WHITE); box(mx, B + 2, 1, 4, RED); for (const j of [6, 8]) put(mx, B + j, mark); } }
      if (L.top === 'Sweater') for (let x = -W[0]; x <= W[0]; x++) { put(X + x, B + 4 + ((x + 40) & 1), mark); put(X + x, B + 7 - ((x + 40) & 1), mark); } if (L.top === 'Hoodie' && away) oval(X, B + 3, 4, 2.6, tp[1]);
      if (L.top === 'Overalls') { for (let j = 4; j < 9; j++) row(j, lg); for (const x of side ? [0] : [-3, 3]) box(X + x, B + 1, 1, 4, lg[2]); if (!away && !side) for (const x of [-3, 3]) put(X + x, B + 5, GOLD); }
      if (L.legs === 'Skirt') for (let j = 0; j < 4; j++) { const w = (side ? 3 : 4) + j * .7; for (let x = -R(w); x <= w; x++) put(X + x, B + 8 + j, lg[(x + 40) % 3 ? 2 : 1]); }
      if (L.legs === 'Tutu') for (let j = 0; j < 4; j++) { const w = (side ? 4 : 6) + [0, 1, 2, 1][j]; for (let x = -w; x <= w; x++) if (j < 3 || (x + 40) % 3) put(X + x, B + 8 + j, lg[(x + j + 40) % 3 ? j ? 2 : 4 : 1]); }
      if (L.legs === 'Long skirt') for (let j = 0; j < (P.sit ? 4 : 7); j++) { const w = (side ? 3 : 4) + j * .45; for (let x = -R(w); x <= w; x++) put(X + x + P.sway * j * .08, B + 7 + j, lg[(x + 40) % 4 ? 2 : 1]); }
      if (L.neck === 'Pendant' && L.top === 'Cami' && !away) { for (const [x, y] of [[-2, 1], [2, 1], [-1, 2], [1, 2], [0, 3], [0, 4]]) put(mx + x, B + y, SILVER); }
      if (!away && /^(Backpack|Jetpack)$/.test(L.cape)) for (const x of side ? [0] : [-3, 3]) box(X + x, B + 1, 1, 5, cp[2]);
    });
    if (G && G.legs > 1 && !P.sit) layer(() => { const n = G.legs; for (const s of side ? [1] : [-1, 1]) { const x = side ? X - 1 + R(P.swing * s) : X + (s < 0 ? -4 : 2), y = B + 10 - R((s < 0 ? P.lL : P.lR) * .6); box(x, y + 1, 3, 1, n > 2 ? GOLD : SILVER); if (n > 2) box(x - (s < 0 ? 1 : 0), y + 3, 4, 1, GOLD); if (n > 3) { put(x + (s < 0 ? -1 : 3), y + 1, WHITE); put(x + (s < 0 ? -2 : 4), y, WHITE); } } box(X - (side ? 3 : 4), B + 9, side ? 7 : 9, 1, n > 2 ? GOLD : SILVER); }, true);
    if (G && G.chest) layer(() => plate(G, X, B, d, GT));
    if (!side && !P.food && P.cup === undefined) layer(() => { if (G && G.chest) return; for (const s of [-1, 1]) if (!up(s < 0 ? P.aL : P.aR)) box(X + s * 5, B + 2, 1, 4, sleeve[s > 0 ? 1 : 2]); }, true);
    if (side && !up(P.aR) && !P.food && P.cup === undefined) arm(1, P.aR, P.eR);
    if (caped) { if (away) cape(); else if (collar) layer(() => { oval(X, B + 1.4, side ? 3.4 : 5, 1.4, cp[2]); put(X + (d === 1 ? 1 : 0), B + 2, GOLD); }); }
    if (L.neck === 'Turtleneck' && /^(O|II)$/.test(L.top)) layer(() => box(X - (side ? 3 : 4), B, side ? 6 : 9, 2, tp[2]));
    layer(() => (d === 2 ? SIDE : HEAD).forEach((w, j) => { for (let x = -w; x <= w; x++) put(HX + x, HY - 9 + j, round(sk, (x + .5) / 9.4, (j - 6.5) / 8.6)); })); // head
    if (d < 3) layer(() => { // face: two eyes, low down
      const skin = nums(L.skin), line = lum(skin) < 62 ? WHITE : LINE, dom = L.mask === 'Domino' || L.mask === 'Visor', E = [[-4, 4], [-1, 6], [5]][d];
      if (dom) { const k = tone(L.maskC), v = L.mask === 'Visor'; for (let y = v ? 1 : 0; y <= (v ? 3 : 4); y++) { const w = HEAD[y + 9]; for (let x = d === 2 ? 1 : d ? -5 : -w; x <= w; x++) if (v || (y && y < 4) || abs(abs(x - (d ? 3 : 0)) - 4) < 3) put(HX + x, HY + y, v && y === 1 && x > 1 && x < w - 1 ? k[4] : k[2]); } }
      E.forEach((x, i) => { const last = i === 1 || side, z = HX + x + (d ? min(0, P.see) : P.see), c = L.eyeC ? hex(L.eyeC) : L.mask === 'Domino' ? (lum(nums(L.maskC)) < 140 ? WHITE : LINE) : line, q = HX + x, F = P.eyes === 'happy' || (L.face === 'Happy' && P.eyes === 'open') ? 'Happy' : L.face; if (L.mask === 'Visor') return;
        if (P.eyes === 'shut' || (F === 'Wink' && last && P.eyes === 'open')) box(q - 1, HY + 3, 3, 1, c); else if (F === 'Happy') { put(q - 1, HY + 3, c); put(q, HY + 2, c); put(q + 1, HY + 3, c); } else if (P.eyes === 'low' || F === 'Sleepy') box(z, HY + 2, 1, 2, c), put(z - 1, HY + 2, c), put(z + 1, HY + 2, c); else if (F === 'Sparkle') { box(z - (last ? 0 : 1), HY, 2, 4, c); put(z - (last ? 0 : 1), HY, lum(un(c)) > 140 ? LINE : WHITE); } else if (F === 'Big') box(z - (last ? 0 : 1), HY, 2, 4, c); else if (F === 'Hearts') art(q - 1, HY + 1, ['#.#', '###', '.#.'], RED); else box(z, HY + 1, 1, 3, c);
        if (F === 'Angry' || F === 'Worried') { const o = (last ? -1 : 1) * (F === 'Angry' ? 1 : -1); for (const k of [-1, 0, 1]) put(q + k, HY - 1 + k * o * .6, c); } if (F === 'Blush') box(q + (last ? 1 : -2), HY + 4, 2, 1, PINK); if (F === 'Freckles') { put(q - 1, HY + 4, sk[0]); put(q + 1, HY + 5, sk[0]); } if (F === 'Tear' && last) { const y = (t * .7 % 1) * 2; put(q + 1, HY + 4 + y, hex('#4db5f0')); put(q + 1, HY + 3 + y, hex('#a6dcff')); }
        const gk = tone(L.maskC), rim = (fill, cut) => { for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const e = !i || !j || i > 3 || j > 3; if (cut && e && (i === 0 || i === 4) && (j === 0 || j === 4)) continue; if (e) put(q - 2 + i, HY + j, gk[2]); else if (fill) put(q - 2 + i, HY + j, i === 1 && j === 1 ? WHITE : fill); } }, one = side || last;
        const shades = (rows, c = gk[2]) => { art(q - 2, HY, rows, c); put(q - 1, HY + 1, gk[4]); }, join = () => { if (!one) for (let x = 3; x < (d === 1 ? 5 : 6); x++) put(q + x, HY + 1, gk[2]); };
        if (L.mask === 'Glasses') { rim(); join(); } if (L.mask === 'Round') { rim(0, 1); join(); } if (L.mask === 'Shades') { shades(['#####', '#####', '#####', '.###.']); join(); } if (L.mask === 'Heart shades') { shades(['##.##', '#####', '#####', '.###.', '..#..']); join(); } if (L.mask === 'Star shades') { shades(['..#..', '#####', '#####', '.###.', '##.##']); join(); }
        if (L.mask === 'Goggles') { if (!i) for (let x = -HEAD[11]; x <= HEAD[11]; x++) box(HX + x, HY + 1, 1, 2, gk[1]); rim(hex('#9fe3ff'), 1); } if (L.mask === '3D') { for (let j = 0; j < 4; j++) for (let k = 0; k < 5; k++) put(q - 2 + k, HY + j, !k || k > 3 || !j || j > 2 ? WHITE : hex(last && !side ? '#19c8ff' : '#ff3048')); if (!one) for (let x = 3; x < 6; x++) put(q + x, HY, WHITE); }
        if (L.mask === 'Monocle' && one) { rim(0, 1); for (let j = 5; j < 8; j++) put(q + 2, HY + j, GOLD); } if (L.mask === 'Eyepatch' && one) { box(q - 1, HY, 4, 4, gk[2]); put(q, HY + 4, gk[2]); put(q + 1, HY + 4, gk[2]); for (let x = -9; x < 9; x++) if (HX + x < q) put(HX + x, HY - 1 - (q - HX - x) * .3, gk[2]); } });
      const m = HX + [0, 3, 7][d]; if (P.mouth === 'open' && (P.food || a === 'eat')) { box(m - 1, HY + 3, 3, 3, LINE); put(m, HY + 5, RED); } else if (P.mouth === 'chew') box(m - (t * 8 & 1), HY + 5, 2, 1, line);
    }, true);
    const low = COVER.test(L.hat) || !!(G && G.helmet); layer(() => hair(L.hair, HX, HY, d, hr, P, low), false, true); if (L.hat !== 'None') layer(() => hat(L.hat, HX, HY, d, tone(L.hatC), P, L.hair)); if (G && G.helmet) layer(() => helm(G, HX, HY, d, GT));
    if (L.halo) { let y = 0; const q = R(HX); while (y < 44 && !main.subarray(y * N + q - 6, y * N + q + 7).some(Boolean)) y++; crown = [q, y]; }
    if (G && G.weapon && W0.held === 'face' && !away) layer(() => { relic(G.n, G.weapon, G.hue, HX + [0, 3, 7][d], HY + (G.n ? 2 : 3), 0, t); if (side) for (let y = 0; y < N; y++) for (let x = HX + 11; x < N; x++) lay[y * N + x] = 0; });
    if (L.cape === 'Scarf') layer(() => { limb(X - 3, B + 1, -.12 - P.sway * .06, 7, 2.4, q => q > .85 ? cp[1] : cp[2], 3); oval(X, B + .4, side ? 4 : 5.4, 1.3, cp[2]); });
    if (P.shoot) arm(-1, [1.05, 1.3, 1.55, 2.1, 2.5][d], P.eL); else if (up(P.aL) && !side) arm(-1, P.aL, P.eL); if (up(P.aR)) arm(1, P.aR, P.eR);
    if (armed && !away) { const hand = (q, left) => { layer(() => carry(q[0] + (W0.held === 'front' ? 1 : 0), q[1], left)); if (W0.held === 'hand') layer(() => box(q[0] - 1, q[1] - 1, 2, 2, sk[2]), true); }; hand(grip); if (W0.held === 'both' && !side) hand(grip2, 1); }
    const [x, z] = grip, dk = tone('#4a4a5c');
    if (P.food || P.cup !== undefined) { // held in both hands, up to the face for every bite
      const y = B + 3 - P.lift * 2, m = X + [0, 3, 4][min(2, d)]; layer(() => { if (P.food) FOOD[P.food][P.bite].forEach((r, j) => [...r].forEach((q, i) => q !== '.' && put(m - 2 + i, y + j - 1, SNACK[q]))); else for (let j = 0; j < 6; j++) box(m - 2, y + j - 1, 5, 1, j >= 6 - P.cup - 1 ? hex('#4db5f0') : hex('#e6f6ff')); });
      layer(() => { for (const s of [-1, 1]) { box(m + s * 4 - 1, y + 2, 2, 2, sk[2]); limb(X + s * 4.6, B + 3, s * -.1, max(0, y + 1 - B), 2, [sleeve[2], sleeve[2], sleeve[2], sleeve[2]]); } });
    }
    if (P.brush) layer(() => { limb(x, z + 2, 2.9, 9, 1.2, tone('#b07a42')); limb(x + 2.4, z - 7, 2.9, 3, 2.4, cp, 1); });
    if (P.lute) layer(() => { const g = tone('#d98a2b'); oval(X - 2, B + 7, 4, 3, g[2]); put(X - 2, B + 7, LINE); limb(X + 1, B + 6, 1.95, 9, 1.4, dk); });
    if (P.book) layer(() => { for (const s of [-1, 1]) for (let i = 0; i < 6; i++) box(X + s * i - (s < 0 ? 1 : 0), B + 3, 1, 5, i === 5 ? hex('#7a4a2a') : i ? WHITE : SILVER); });
    const drift = (n, c, rows, sp = .35) => layer(() => { for (let i = 0; i < n; i++) { const u = (t * sp + i / n) % 1; art(X - 2 + (i % 2 ? 14 : -15) + S(i * 3 + t * 2) * 2, 24 - u * 22, rows, Array.isArray(c) ? c[i % c.length] : c); } }, true);
    if (P.heart) drift(4, [RED, PINK], ['.#.#.', '#####', '#####', '.###.', '..#..'], .45); if (P.note) drift(3, [hex('#5b7fd1'), hex('#d98a2b')], ['..##', '..##', '..#.', '###.', '###.']); if (P.dab) drift(4, ['#dc3a30', '#f0b429', '#2f8f5b', '#2266d6'].map(hex), ['.#.', '###', '.#.']); if (P.steam) drift(3, SILVER, ['..#', '.#.', '.#.', '#..', '.#.']); if (P.star) drift(3, GOLD, ['..#..', '..#..', '#####', '..#..', '..#..'], .2);
    if (P.drip) layer(() => { limb(x, z, 1.3, 3, 3, tone('#6f8fc8')); for (let i = 0; i < 4; i++) { const u = (t * .9 + i / 4) % 1; put(x + 5 + (i % 3), z + 1 + u * 10, hex('#78c4f0')); } });
    bendIt(P, 45); if (L.halo) { const q = abs(P.sq || 0) < .02 ? 0 : P.sq, b = abs(P.bend || 0) < .5 ? 0 : P.bend, up = 45 - crown[1]; crown = [24 + (crown[0] - 24) * (1 + q * .7) + b * (P.held ? 0 : max(0, up / 32) ** 1.5), 45 - up * (1 - q)]; } // the halo goes where the head went
    // one line around the whole of it: black, or white when the ground behind is black
    lay.set(main); const rim = dark ? WHITE : LINE; for (let i = 0; i < N * N; i++) if (!lay[i]) { const q = i % N; if ((q && lay[i - 1]) || (q < N - 1 && lay[i + 1]) || lay[i - N] || lay[i + N]) main[i] = rim; }
    if (P.z && a !== 'bed') for (let i = 0; i < 2; i++) { const u = (t * .28 + i / 2) % 1; ['####', '..#.', '.#..', '####'].forEach((r, j) => [...r].forEach((q, k) => { const x = R(X + 11 + i * 3 + k), y = R(16 - u * 12 + j); if (q === '#' && y >= 0 && x < N) main[y * N + x] = rim; })); }
  }
  // the picture of a DIITO as plain numbers. Every call hands back its own, so one DIITO can never show up in another one's place
  function data(look, anim = 'idle', t = 1, dir = 0, dark, still, rag) {
    const flip = dir > 4, im = new ImageData(N, N), out = new Uint32Array(im.data.buffer); render(look, anim, still ? t : Math.floor(t * 24) / 24, flip ? 8 - dir : dir, dark, still, rag);
    if (flip) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) out[y * N + x] = main[y * N + N - 1 - x]; else out.set(main); return im;
  }
  /* A friend lies on a sheet three times as fine as a DIITO, so it can be small and still have all of its squares. The animals use two of the fine squares for
     one of theirs. MOZOW's own friends are the two mascots from the title, square for square. They float, and now and then a few glitchy pixels in rainbow colors slip out from behind them.
     burst: which drawing of the glitch to show, 0 for none, for whoever keeps the drawings. Without it, the clock decides */
  let night = false; // is the page around it black
  let crown = [24, 14]; // where the top of the head was in the last drawing
  const FINE = 3, F = N * FINE, MINI = { 'DIITO O': DIITOS.O, 'DIITO II': DIITOS.II }, cut = new Map(), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const glitch = pal => { if (!MINI[pal] || calm) return 0; const c = performance.now() / 6800 + (pal === 'DIITO O' ? 0 : .5), q = c % 1 * 6.8; return q < 1.3 ? (Math.floor(c) % 8) * 16 + 1 + Math.floor(q * 9) : 0; }; // which burst, and how far along it is, from 1 to 12
  const RAIN = [...Array(12)].map((_, i) => { const f = n => { const k = (n + i) % 12; return Math.round(255 * (1 - max(0, min(1, min(k - 3, 9 - k))))); }; return pack([f(0), f(8), f(4)]); });
  const outlined = dark => { const o = new Uint32Array(N * N), line = dark ? WHITE : LINE; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x; o[i] = lay[i] || ((x && lay[i - 1]) || (x < N - 1 && lay[i + 1]) || (y && lay[i - N]) || (y < N - 1 && lay[i + N]) ? line : 0); } return o; };
  function pet(look, a, t, dark, still, burst) {
    const name = look.pal, kind = MINI[name], go = a === 'walk'; if (!name || name === 'None') return null; const out = new Uint32Array(F * F), put = (x, y, c) => { if (x >= 0 && y >= 0 && x < F && y < F) out[y * F + x] = c; };
    if (!kind) {
      lay.fill(0); ox = 0; friend(name, t, tone(look.palC), go); ox = 0; const s = outlined(dark), high = name === 'Bee' || name === 'Butterfly', X = high ? 33 : 7, Y = high ? 12 : F - 3 * FINE - 90;
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const c = s[y * N + x]; if (c) for (const i of [0, 1]) for (const j of [0, 1]) put(X + x * 2 + i, Y + y * 2 + j, c); } return out;
    }
    const kept = burst !== undefined, now = kept ? t : performance.now() / 1000 + (kind === DIITOS.O ? 0 : 1.7), q = now % 9, see = still === 'shut' && kept || /sleep|bed/.test(a) || (!kept && now % 4.3 < .13) ? 'z' : kept || go ? '' : q < 2.4 ? '>' : q < 4 ? '<' : '', line = kind === DIITOS.O ? (dark ? '#fff' : '') : dark ? '' : '#000', k = name + line + see;
    let m = cut.get(k); if (!m) { const c = DIITOS.mascot(kind, line, see); m = { w: c.width, h: c.height, px: new Uint32Array(c.getContext('2d').getImageData(0, 0, c.width, c.height).data.buffer) }; cut.set(k, m); }
    const x0 = 12, y0 = F - 26 - m.h - Math.round(calm ? 0 : S(now * 2.3) * 5), g = burst ?? glitch(name);
    if (g) { // each one leaves from behind an edge at its own moment, moves out in little jumps and is gone
      const run = g >> 4, step = g & 15, rnd = n => { const v = S(n * 127.1 + run * 311.7) * 43758.5; return v - Math.floor(v); };
      for (let n = 0; n < 7; n++) { const age = step - 1 - Math.floor(rnd(n) * 6); if (age < 0 || age > 5 || (age === 3 && rnd(n + 9) < .5)) continue; const s = n % 2 ? 1 : -1, x = (s > 0 ? x0 + m.w - 3 : x0 + 1) + s * Math.round(age * (.8 + rnd(n + 20) * .6)), y = y0 + 3 + Math.round(rnd(n + 30) * (m.h - 9)) - (age >> 1), w = age < 4 ? 2 : 1; for (let i = 0; i < w; i++) for (let e = 0; e < w; e++) put(x + i, y + e, RAIN[(n * 5 + run) % 12]); }
    }
    for (let j = 0; j < m.h; j++) for (let i = 0; i < m.w; i++) { const c = m.px[j * m.w + i]; if (c) put(x0 + i, y0 + j, c); } return out;
  }
  /* everything on the fine sheet: the friend, and the halo of somebody MOZOW picked. MOZOW's own have two rings */
  function mini(look, a = 'idle', t = 1, dark, still, burst) {
    let o = pet(look, a, t, dark, still, burst); if (!/^#[0-9a-f]{6}$/.test(look.halo)) return o; o ??= new Uint32Array(F * F);
    const c = nums(look.halo), own = pack(c), grey = max(...c) - min(...c) < 30, n = look.halos === 2 ? 2 : 1, tall = n === 2 ? 6.6 : 7.9, hole = n === 2 ? 2.3 : 2.9, gap = 13, cx = Math.round(crown[0] * FINE + 1), low = max((n - 1) * gap + 8, Math.round(crown[1] * FINE - 9 + (calm ? 0 : S(t * 2.3) * 1.4))), now = calm ? 2 : performance.now() / 1000;
    const oval = (x, y, a, b) => b > 0 && (x / a) ** 2 + (y / b) ** 2 <= 1, ring = (x, y, d = 0) => oval(x, y, 26.5 + d, tall + d) && !oval(x, y, 19.5 - d, hole - d), core = (x, y) => ring(x - 1, y) && ring(x + 1, y) && ring(x, y - 1) && ring(x, y + 1);
    // the glow behind it, in five steps that breathe. Black and white ones glow in whatever shows up on the page they are on
    const lit = pack(!grey ? c : look.glow === 'flip' ? (lum(c) < 128 ? [255, 255, 255] : [0, 0, 0]) : night ? [255, 255, 255] : [0, 0, 0]) & 0xffffff, breath = calm ? 1 : .86 + .14 * S(now * 2.1), glow = [.62, .42, .27, .15, .07].map(a => a * breath * (grey && lum(c) < 128 === !(lit & 255) ? .72 : 1.1));
    for (let k = 0; k < n; k++) for (let y = -13; y <= 13; y++) for (let x = -32; x <= 32; x++) { const X = cx + x, Y = low - k * gap + y, q = Y * F + X; if (X < 0 || Y < 0 || X >= F || Y >= F || ring(x, y)) continue; const d = [1, 2, 3, 4, 5].find(d => ring(x, y, d)); if (!d) continue; const a = Math.round(glow[d - 1] * 255); if (!o[q] || o[q] >>> 24 < min(255, a)) o[q] = (a << 24 | lit) >>> 0; }
    for (let k = 0; k < n; k++) for (let y = -8; y <= 8; y++) for (let x = -27; x <= 27; x++) { // one solid color, with what its magic is made of moving inside
      const X = cx + x, Y = low - k * gap + y; if (X < 0 || Y < 0 || X >= F || Y >= F || !ring(x, y)) continue;
      const q = core(x, y) && look.halom >= 0 ? Stuff.speck(look.halom, (x + 32) % 16, y > 0 ? y + 4 : y + 12, now) : null; o[Y * F + X] = q ? pack(q.map(Math.round)) : own;
    } return o;
  }
  // a DIITO with its friend beside it, always in front, so nothing covers it. The picture is finer when there is a friend
  function full(look, anim, t, dir = 0, dark, still, rag, burst) {
    const im = data(look, anim, t, dir, dark, still, rag), m = mini(look, anim, t, dark, still, burst); if (!m && !look.fine) return im; // fine: the finer picture even without a friend, for an aura
    const big = new ImageData(F, F), o = new Uint32Array(big.data.buffer), s = new Uint32Array(im.data.buffer); for (let y = 0; y < F; y++) { const v = Math.floor(y / FINE) * N; for (let x = 0; x < F; x++) { const q = m ? m[y * F + (dir > 4 ? F - 1 - x : x)] : 0, b = s[v + Math.floor(x / FINE)]; o[y * F + x] = q >>> 24 === 255 ? q : b || q; } } return big; // a glow stays behind the DIITO
  }
  const show = (cv, ...a) => { const im = full(...a); if (cv.width !== im.width) cv.width = cv.height = im.width; cv.getContext('2d').putImageData(im, 0, 0); };
  // the same on a canvas of its own. Some phones draw late, so a canvas that is used again too soon would show the wrong DIITO
  function draw(...a) { const c = document.createElement('canvas'); c.width = c.height = N; c.getContext('2d').putImageData(data(...a), 0, 0); return c; }
  // one choice in the wardrobe, as a picture of this DIITO wearing it. head: only the head, close up
  const seen = new Map(); function thumb(look, head, dark) { const k = JSON.stringify([look, head, dark]); if (seen.has(k)) return seen.get(k); if (seen.size > 160) seen.clear(); const c = document.createElement('canvas'), n = head ? 30 : 44; c.width = c.height = n; c.getContext('2d').drawImage(draw(look, 'idle', 1.6, 0, dark, 'on'), head ? -9 : -2, head ? -5 : -4); const u = c.toDataURL(); seen.set(k, u); return u; }
  // a friend on its own, for its button
  const buddy = (name, c, dark) => { const k = 'pal' + name + c + dark; if (seen.has(k)) return seen.get(k);
    if (MINI[name]) { const c = document.createElement('canvas'), O = name === 'DIITO O', p = DIITOS.mascot(MINI[name], O ? (dark ? '#fff' : '') : dark ? '' : '#000'); c.width = c.height = 48; c.getContext('2d').drawImage(p, 14, Math.round((48 - p.height) / 2)); const q = c.toDataURL(); seen.set(k, q); return q; }
    lay.fill(0); ox = 0; friend(name, 1.2, tone(c), false); ox = 0; const o = new Uint32Array(N * N); let l = N, r = 0, u = N, d = 0; const line = dark ? WHITE : LINE; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x; o[i] = lay[i] || ((x && lay[i - 1]) || (x < N - 1 && lay[i + 1]) || (y && lay[i - N]) || (y < N - 1 && lay[i + N]) ? line : 0); if (o[i]) { l = min(l, x); r = max(r, x); u = min(u, y); d = max(d, y); } }
    const a = document.createElement('canvas'), b = document.createElement('canvas'), n = 24; a.width = a.height = N; b.width = b.height = n; a.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(o.buffer), N, N), 0, 0); b.getContext('2d').drawImage(a, Math.round((n - (r - l + 1)) / 2) - l, Math.round((n - (d - u + 1)) / 2) - u); const q = b.toDataURL(); seen.set(k, q); return q; };
  // a relic on its own, for its button and for when it flies. 28 squares each way, the grip in the middle when it is thrown
  const lone = new Map(); function relicArt(n, level, hue, dark, thrown) {
    const k = [n, level, hue, dark, thrown].join(); if (lone.has(k)) return lone.get(k); const { rows, gx, gy } = Gear.of(n), w = Math.max(...rows.map(q => q.length)), M = 28, c = document.createElement('canvas'); lay.fill(0); ox = 0; relic(n, level, hue, 24 - (w >> 1) + gx, 24 - (rows.length >> 1) + gy, 0, 0);
    const o = outlined(dark), im = new ImageData(M, M), q = new Uint32Array(im.data.buffer); for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) q[y * M + x] = o[(y + 10) * N + x + 10]; c.width = c.height = M; c.getContext('2d').putImageData(im, 0, 0); lone.set(k, c); return c;
  }
  // one snack, as a picture for a button, whole or after some bites
  const bits = {}; const snack = (k, n = 0) => bits[k + n] ??= (() => { const r = FOOD[k][Math.min(n, FOOD[k].length - 1)], c = document.createElement('canvas'), x = c.getContext('2d'), im = x.createImageData(9, 9), o = new Uint32Array(im.data.buffer), a = 1, on = (i, j) => r[j - a] && r[j - a][i - a - 1] && r[j - a][i - a - 1] !== '.'; c.width = c.height = 9; for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) if (on(i, j)) o[j * 9 + i] = SNACK[r[j - a][i - a - 1]]; else if (on(i - 1, j) || on(i + 1, j) || on(i, j - 1) || on(i, j + 1)) o[j * 9 + i] = LINE; x.putImageData(im, 0, 0); return c.toDataURL(); })();
  const shots = {};
  function portrait(look) {
    const k = JSON.stringify(look); if (shots[k]) return shots[k]; const c = document.createElement('canvas'); c.width = c.height = 200; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.fillStyle = '#fff'; x.fillRect(0, 0, 200, 200);
    x.drawImage(draw({ ...look, pal: 'None' }, 'idle', 1.6), 9, 9, 30, 30, 0, 0, 200, 200); return shots[k] = c.toDataURL();
  }
  return { relicArt, PARTS, LOCKS, PLAIN, FOODS: Object.keys(FOOD), data, mini, full, glitch, FINE, show, draw, thumb, buddy, snack, portrait, N, look(v) { gaze = v; }, get night() { return night; }, set night(v) { night = v; } };
})();
