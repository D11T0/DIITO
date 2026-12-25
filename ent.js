/* ENTROPIIA: a white sphere that grows as DIITO does. Each person has one identity in here at a time. You walk around as yours and use
   that identity's magic on the others. Only people who are in here this moment have a DIITO on it. It goes when they do.
   Everybody carries the relic of their magic. Beat somebody and their DIITO goes back to its room, and you get OMIINS. Losing costs nothing.
   Who beat whom is kept for a day so nobody is paid for it over and over. Nothing else here is saved. Places on the sphere are arrows of length 1 from its middle, and one unit is as wide as a DIITO is thick. */
const Ent = (() => {
  const { sin, cos, min, max, abs, PI, round, hypot, sqrt, floor, random: rnd } = Math, still = matchMedia('(prefers-reduced-motion:reduce)').matches, N = Sprite.N, PX = 26; // PX: small squares to one unit
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], by = (a, k) => [a[0] * k, a[1] * k, a[2] * k], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = a => { const l = hypot(...a); return l > 1e-6 ? by(a, 1 / l) : [0, 1, 0]; }, apart = (a, b) => Math.acos(max(-1, min(1, dot(a, b)))), cl = v => max(0, min(1, v)), mix = (a, b, u) => a + (b - a) * u;
  const side = (p, to) => { const s = add(to, p, -dot(p, to)); return hypot(...s) < 1e-5 ? unit(cross(p, abs(p[1]) < .9 ? [0, 1, 0] : [1, 0, 0])) : unit(s); }; // which way along the ground
  const step = (p, d, a) => unit(add(by(p, cos(a)), d, sin(a)));
  const seedOf = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const home = id => { const h = seedOf(id), z = (h % 1000) / 500 - 1, a = (h >>> 10) % 1000 / 1000 * 2 * PI, r = sqrt(1 - z * z); return unit([r * cos(a), z, r * sin(a)]); };
  const WORDS = ['Hi.', 'Boop!', 'Art!', 'Dance?', 'Wahoo!', 'Bleep.', 'Beans.', 'Hmm.', 'Boing!', 'Weee!', 'Snack?', 'Meep.'];
  const FATE = ['Good soup.', 'New shoes.', 'Big art.', 'A frog.', 'Soon.', 'Yes.', 'Ask again.', 'Pizza.', 'You win.', 'Two naps.'];

  let cv, x, api = null, list = new Map(), me = '', aim = '', cam = { u: [0, 1, 0], f: [0, 0, -1] }, R = 4, shots = [], last = 0, on = false, ready = 0, W = 0, H = 0, Z = 3, cx = 0, cy = 0, drag = null, loose = 0, keys = {}, spoke = 0, seenAt = {}, dots = [], ball = null;
  const FULL = 100, REST = 850, wear = d => { const g = api.gear(d.a), k = JSON.stringify(g); if (d.wk !== k) { d.wk = k; d.worn = g; } return d.worn; }, dress2 = d => { const g = wear(d); if (d.lk !== d.a.look || d.lg !== g) { d.lk = d.a.look; d.lg = g; d.full = { ...d.a.look, gear: g }; } return d.full; };
  const size = n => 2.5 + .55 * sqrt(max(1, n));

  /* ---------- who lives here ---------- */
  function crowd() {
    const L = api.people(), ids = new Set(L.map(a => a.id)); for (const k of [...list.keys()]) if (!ids.has(k)) list.delete(k); if (aim && !list.has(aim)) { aim = ''; if (on) api.aim(null); }
    for (const a of L) { const d = list.get(a.id); if (d) { d.a = a; continue; } list.set(a.id, { id: a.id, a, p: home(a.id), to: null, dir: 0, fx: null, act: '', until: 0, say: '', sayTo: 0, hp: FULL, safe: performance.now() + 4000, tick: seedOf(a.id) % 97 / 10 }); }
    const r = size(api.total()); if (abs(r - R) > .01) { R = r; const n = round(R * R * 5); dots = Array.from({ length: n }, (_, i) => { const y = 1 - 2 * (i + .5) / n, q = sqrt(1 - y * y), t = i * 2.39996; return [q * cos(t), y, q * sin(t)]; }); ball = null; }
  }
  const speak = (d, w) => { d.say = w; d.sayTo = performance.now() + 2200; };
  const does = (d, a, ms) => { d.act = a; d.until = performance.now() + ms; d.to = null; };

  /* ---------- magic: what each kind does to somebody. u runs from 0 to 1 while it lasts ---------- */
  const back = u => cl(min(u * 9, (1 - u) * 7)), HOLD = /^(cloud|stone|freeze|sleep|bubble|flip|box|launch|zap|warp|glass)$/; // these keep somebody in place
  const FX = { // [seconds, how the body changes]
    web: [4.5, () => ({ anim: 'claws' })], smoke: [4, (u, t) => ({ alpha: .25 })], ink: [5, () => ({ tint: ['', .86] })], cloud: [5, (u, t) => ({ y: 26 * back(u) + sin(t * 2.4) * 2, anim: 'glad' })],
    heal: [2.6, u => ({ anim: 'love' })], shake: [2.2, (u, t) => ({ x: sin(t * 55) * 2.4 * (1 - u), rot: sin(t * 40) * .07 * (1 - u), anim: 'low' })], push: [1.6, (u, t) => ({ anim: 'jump', rot: sin(t * 14) * .2 * (1 - u) })], run: [4, () => ({ anim: 'walk', fast: 1 })],
    bloom: [5, () => ({ anim: 'glad' })], hair: [6, () => ({ look: 'hair' })], stone: [4.5, u => ({ freeze: 1, tint: ['', .72] })], freeze: [4.5, () => ({ freeze: 1, tint: ['#9fe2ff', .45] })],
    melt: [4, (u, t) => ({ sy: 1 - .72 * back(u), sx: 1 + .7 * back(u), x: sin(t * 3), anim: 'low' })], double: [5, () => ({ copies: 1 })], sleep: [5, () => ({ anim: 'sleep' })], zap: [2.4, (u, t) => ({ x: (floor(t * 30) % 2 ? 1 : -1) * 1.6, tint: floor(t * 14) % 2 ? ['#000000', .9] : null, look: 'spikes', anim: 'claws' })],
    grow: [5, u => ({ sx: 1 + 1.1 * back(u), sy: 1 + 1.1 * back(u), anim: 'claws' })], shrink: [5, u => ({ sx: 1 - .62 * back(u), sy: 1 - .62 * back(u) })], bubble: [5, (u, t) => ({ y: 44 * back(u) + sin(t * 2) * 3, x: sin(t * 1.3) * 5 })],
    launch: [2.4, u => ({ y: 190 * sin(PI * cl(u * 1.1)), rot: u * 1.1 < 1 ? u * 14 : 0, anim: 'jump' })], woozy: [4.5, (u, t) => ({ rot: sin(t * 5) * .32 * back(u), x: sin(t * 3) * 6 * back(u), tint: ['', .22], anim: 'low' })], xray: [3.6, () => ({ bones: 1, freeze: 1 })],
    flip: [4.5, (u, t) => ({ rot: PI * back(u), y: 58 * back(u), sway: sin(t * 2) * .16 })], pull: [1.4, () => ({ anim: 'jump' })], makeover: [6, () => ({ look: 'new' })], glass: [4.5, () => ({ alpha: .4, freeze: 1 })],
    warp: [2, u => { const k = u < .4 ? u / .4 : u < .6 ? 1 : (1 - u) / .4; return { sy: 1 - k, sx: 1 - k * .5, y: -4 * k }; }], swap: [1.4, u => ({ sx: abs(cos(u * PI * 3)), tint: ['', .5] })], dance: [5, () => ({ anim: 'danceA' })], radio: [5, (u, t) => ({ anim: 'danceA', x: floor(t * 12) % 5 ? 0 : sin(t * 90) * 2 })], fate: [3.4, () => ({ anim: 'dream' })], box: [5, () => ({ anim: 'claws' })] };
  const ANY = Object.keys(FX);
  // looks somebody has only while the magic lasts
  const dressed = (d, how, c) => { const L = { ...Sprite.PLAIN, ...dress2(d) }, k = seedOf(d.id + (d.fx.at | 0)); if (how === 'hair') return { ...L, hair: 'Afro', hairC: c, hat: 'None' }; if (how === 'spikes') return { ...L, hair: 'Spikes', hat: 'None' }; const P = Sprite.PARTS, one = (q, i) => P[q][(k >>> i) % P[q].length], C = ['#ff80fe', '#ff1f3d', '#00c2ff', '#ffd60a', '#19d86b', '#b52bff']; return { ...L, hair: one('hair', 1), hairC: C[(k >>> 4) % 6], hat: one('hat', 7), top: one('top', 9), topC: C[(k >>> 12) % 6], legs: one('legs', 14), legsC: C[(k >>> 16) % 6], face: 'Sparkle' }; };
  function hit(d, m, from, dice) { // the magic arrives
    const ms = performance.now(), f = m.fx === 'any' ? ANY[dice % ANY.length] : m.fx; d.to = null; d.fx = { k: f, at: ms, for: FX[f][0] * 1000, m, dice };
    if (f === 'web') d.dir = 0; if (f === 'push' && from) { const w = by(side(d.p, from.p), -1); d.slide = { d: w, a: 2.6 / R, at: ms }; } if (f === 'pull' && from) d.slide = { d: side(d.p, from.p), a: max(0, apart(d.p, from.p) - 1.3 / R), at: ms };
    if (f === 'swap' && from) { const a = d.p, s = 700; setTimeout(() => { const b = from.p; from.p = a; d.p = b; from.to = d.to = null; if (d.id === me || from.id === me) tell(); }, s); from.fx = { ...d.fx }; }
    if (f === 'warp') setTimeout(() => { d.p = home(d.id + dice); if (d.id === me) { tell(); } }, 1000); if (f === 'fate') speak(d, FATE[dice % FATE.length]); if (f === 'launch') setTimeout(() => speak(d, 'Weee!'), 300); if (f === 'heal') { speak(d, 'Aww.'); if (d.id === me) hurt(d, -30); }
    if (d.id === me) setTimeout(tell, 1700);
  }
  // casting draws the magic on its way there, and it lands when it arrives
  function fly(from, to, m, dice) {
    does(from, 'claws', 800); const ms = performance.now(), r = cross(cam.f, cam.u), w = from.dir * PI / 4, past = to ? null : step(from.p, side(from.p, add(from.p, add(by(r, sin(w)), cam.f, -cos(w)))), 3.4 / R); // with nobody there it flies off ahead and fades
    shots.push({ from, to, past, a: from.p, m, at: ms, for: (m.shot === 'bolt' ? 200 : 300) + (to ? apart(from.p, to.p) * R : 3.4) * (m.shot === 'bolt' ? 20 : 75), dice });
  }

  /* ---------- fighting: a relic swings or flies, and whoever is hit works out on their own phone what it did ---------- */
  let blows = [], pops = [];
  function swing(from, to, n) {
    const ms = performance.now(), g = wear(from), q = Gear.of(g.n); from.act = 'slash'; from.until = ms + 420; from.cut = ms; from.to = null; from.safe = 0; if (!to) return; face3(from, to.p);
    blows.push({ from, to, a: from.p, at: ms + 130, for: q.hits === 'throw' ? 90 + apart(from.p, to.p) * R * 70 : 60, g, q, n });
  }
  const face3 = (d, p) => { const s = side(d.p, p), r = cross(cam.f, cam.u); d.dir = (round(Math.atan2(dot(s, r), -dot(s, cam.f)) / (PI / 4)) + 8) % 8; };
  function land(b, ms) {
    const d = b.to; if (!list.has(d.id)) return; if (d.fx && HOLD.test(d.fx.k)) d.fx = null; if (ms < d.until && d.act === 'slash') ; else if (ms > (d.safe || 0)) { d.act = 'hurt'; d.until = ms + 260; d.cut = ms; }
    if (d.id !== me || !Gear.armed(b.g.n)) return; if (ms < d.safe) return; if (apart(b.from.p, d.p) * R > Gear.REACH[b.q.hits] + 1.6) return; hurt(d, max(1, round(Gear.damage(b.g, (b.n % 100) / 100) * Gear.guard(wear(d)))), b.from);
  }
  function health(d, v) { const was = d.hp; d.hp = v; const n = round(was - v); if (abs(n) > 1 && !(n < 0 && abs(n) < 5)) pops.push({ d, n, at: performance.now() }); }
  function hurt(d, n, from) { // only ever about yourself
    if (d.out) return; health(d, max(0, min(FULL, d.hp - n))); if (n > 0) d.hitAt = performance.now(); if (d.hp > 0) return send({ t: 'hp', v: round(d.hp) });
    d.out = 1; send({ t: 'ko', by: from ? from.id : '' }); gone(d); api.lost(from && from.a); }
  function gone(d) { d.out = 1; d.to = null; d.fx = { k: 'launch', at: performance.now(), for: 2400, m: Magic.of(d.a), dice: 1 }; }

  /* ---------- talking to everybody else who is here ---------- */
  const send = m => { if (api && api.net) api.net.send({ ...m, id: me }); }, r3 = p => p.map(v => round(v * 1000) / 1000);
  let toldAt = 0, asked = 0; const answer = () => { if (asked) return; asked = setTimeout(() => { asked = 0; tell(); }, 100 + rnd() * 900); }; function tell() { const d = on && !document.hidden && list.get(me); if (!d) return; toldAt = performance.now(); send({ t: 'at', p: r3(d.p), to: d.to ? r3(d.to) : null, h: round(d.hp) }); }
  const place = v => Array.isArray(v) && v.length === 3 && v.every(Number.isFinite) && abs(hypot(...v) - 1) < .05 ? unit(v) : null;
  function heard(m) { // whatever arrives was written on somebody else's phone, so only what makes sense gets through
    if (!on || !m || typeof m !== 'object') return; if (m.t === 'who') return answer(); if (typeof m.id !== 'string' || m.id === me || api.own(m.id)) return; const ms = performance.now(), was = list.has(m.id);
    const q = seenAt[m.id] ??= { n: 0, at: ms }; if (ms - q.at > 5000) { q.n = 0; q.at = ms; } if (++q.n > 40) return; if (!api.heard(m)) { if (was) crowd(); return; } if (!was) crowd(); const d = list.get(m.id); if (!d) return;
    if (!was) { const p = place(m.p); if (p) d.p = p; does(d, 'wave', 1500); }
    if (m.t === 'hi') { const p = place(m.p); if (p) d.p = p; answer(); }
    if (m.t === 'hi' || m.t === 'at') { if (Number.isFinite(m.h)) d.hp = max(1, min(FULL, m.h)); }
    if (m.t === 'at') { const p = place(m.p), to = place(m.to); if (p && !d.slide) { const far = apart(p, d.p) * R; if (far > 3) d.p = p; else if (far > .05) d.slip = p; } d.to = to; }
    if (m.t === 'hit' && ms - (d.blow || 0) > REST - 250) { d.blow = ms; const o = list.get(m.to); if (!d.out && Gear.armed(wear(d).n)) swing(d, o && o !== d ? o : null, abs(m.n | 0) % 997); }
    if (m.t === 'hp' && Number.isFinite(m.v)) health(d, max(1, min(FULL, m.v)));
    if (m.t === 'ko' && !d.out) { health(d, 0); gone(d); if (m.by === me) api.won(d.a); else { const w = list.get(m.by); if (w) speak(w, 'Win!'); } }
    if (m.t === 'cast' && ms - (d.cast || 0) > 3000) { d.cast = ms; const o = list.get(m.to); fly(d, o && o !== d ? o : null, Magic.of(d.a), abs(m.n | 0) % 997); }
    if (m.t === 'hug') { const o = list.get(m.to); if (o && o !== d) hug(d, o); }
    if (m.t === 'do') { if (m.a === 'say') speak(d, WORDS[abs(m.n | 0) % WORDS.length]); else if (m.a === 'wave' || m.a === 'danceA') does(d, m.a, m.a === 'wave' ? 1800 : 3600); }
  }
  function hug(a, b) { const s = side(b.p, a.p); a.p = step(b.p, s, .75 / R); a.to = b.to = null; does(a, 'love', 2400); does(b, 'love', 2400); for (const d of [a, b]) if (d.id === me && d.hp < FULL) hurt(d, -10); }

  /* ---------- your own turn ---------- */
  const mine = () => list.get(me), stuck = d => d.fx && HOLD.test(d.fx.k);
  function nearest() { const d = mine(); let best = null, low = 9; for (const o of list.values()) if (o !== d) { const a = apart(o.p, d.p); if (a < low) { low = a; best = o; } } return low * R < 6 ? best : null; }
  const target = () => list.get(aim) || nearest();
  function cast() { const d = mine(), ms = performance.now(); if (!d || ms < ready) return; if (d.out) return; const m = Magic.of(d.a), o = target(), n = floor(rnd() * 997); ready = ms + 4000; if (o) face(d, o.p); fly(d, o, m, n); send({ t: 'cast', to: o ? o.id : '', n }); if (!o) api.say('Nobody is close enough. Tap somebody first.'); api.cool(4000); }
  // your relic: walks up to whoever you chose if they are too far, then hits
  let struck = 0; function strike() {
    const d = mine(), ms = performance.now(); if (!d || d.out || stuck(d) || ms - struck < REST || !Gear.armed(wear(d).n)) return; const o = target(); if (!o || o.out) { if (!o) api.say('Nobody is close enough. Tap somebody first.'); struck = ms; swing(d, null, 0); send({ t: 'hit', to: '', n: 0 }); return; }
    if (!aim) { aim = o.id; api.aim(o.a); } if (apart(o.p, d.p) * R > Gear.REACH[Gear.of(wear(d).n).hits]) { d.chase = o.id; d.until = 0; return; }
    struck = ms; d.chase = ''; const n = floor(rnd() * 997); swing(d, o, n); send({ t: 'hit', to: o.id, n }); }
  function chase(d) { const o = list.get(d.chase); if (!o || o.out || keys.x || keys.y) { d.chase = ''; return; } if (apart(o.p, d.p) * R <= Gear.REACH[Gear.of(wear(d).n).hits] * .92) { d.to = null; tell(); strike(); return; } const to = step(o.p, side(o.p, d.p), .8 / R), old = d.to; d.to = to; if (!old || apart(old, to) * R > .8) { if (performance.now() - toldAt > 250) tell(); } }
  function act(k) {
    const d = mine(), ms = performance.now(); if (!d || d.out || stuck(d)) return; d.chase = ''; if (ms - spoke < 500) return; spoke = ms;
    if (k === 'hug') { const o = target(); if (!o) return api.say('Nobody is close enough to hug.'); if (apart(o.p, d.p) * R > 1.4) { d.to = step(o.p, side(o.p, d.p), .75 / R); d.then = o.id; tell(); return; } hug(d, o); send({ t: 'hug', to: o.id }); return; }
    const n = floor(rnd() * WORDS.length); if (k === 'say') speak(d, WORDS[n]); else does(d, k, k === 'wave' ? 1800 : 3600); send({ t: 'do', a: k, n });
  }
  // eight ways to face. Somebody walking along the line between two keeps the one they have
  const face = (d, p) => { const s = side(d.p, p), r = cross(cam.f, cam.u), a = Math.atan2(dot(s, r), -dot(s, cam.f)) / (PI / 4), o = ((a - d.dir) % 8 + 12) % 8 - 4; if (abs(o) > .72) d.dir = (round(a) + 8) % 8; };

  /* ---------- the picture ---------- */
  const TILT = .72, shotsOf = new Map(); // drawings of a DIITO are kept, eight to a second, so a crowd stays quick
  const TALL = 1.36, keys2 = new WeakMap(), sig = l => { let k = keys2.get(l); if (!k) keys2.set(l, k = JSON.stringify(l)); return k; }; // drawn five times as big and then shrunk to fit, so a DIITO that leans or moves by less than a square stays steady
  const LOOP = { idle: [2 * PI / 2.3, 8], low: [2 * PI / 2.3, 8], glad: [2 * PI / 1.7, 16], dream: [2 * PI / 2.3, 8], walk: [2 * PI / 9, 8], wave: [2 * PI / 9, 8], claws: [2 * PI / 8, 8], danceA: [2 * PI / 6.5, 12], slash: [.44, 9], hurt: [.42, 4], jump: [PI / 5, 8] }; // how long each move takes to come back around, and in how many drawings
  const dye = (a, c, k) => { const v = /^#/.test(c) ? parseInt(c.slice(1), 16) : 0x9a9aa6, R = v >> 16, G = v >> 8 & 255, B = v & 255; for (let i = 0; i < a.length; i++) if (a[i] >>> 24) { const q = a[i]; a[i] = (0xff000000 | mix(q >> 16 & 255, B, k) << 16 | mix(q >> 8 & 255, G, k) << 8 | mix(q & 255, R, k)) >>> 0; } };
  function body(d, look, anim, dir, t, tint) {
    const l = LOOP[anim], n = l && (list.size > 24 ? l[1] / 2 : l[1]), f = l ? floor(((t / l[0]) % 1 + 1) % 1 * n) : floor(t * 10) % 600, at = l ? f / n * l[0] + (anim === 'glad' ? 2 * l[0] : 0) : f / 10, lid = (performance.now() / 1000 + d.tick) % 4.3 < .14 ? 'shut' : 'on', g = Sprite.glitch(look.pal), k = anim + dir + '|' + f + '|' + lid + '|' + sig(look) + (tint ? '|' + tint : '') + '|' + g; let c = shotsOf.get(k);
    if (!c) { // every drawing gets a canvas of its own that is never drawn on again
      const one = Sprite.full(look, anim, at, dir, false, lid, null, g), src = new Uint32Array(one.data.buffer), n1 = one.width, BIG = n1 > N ? 2 : 5, M = n1 * BIG, im = new ImageData(M, M), out = new Uint32Array(im.data.buffer); if (tint) dye(src, ...tint); for (let y = 0; y < M; y++) for (let q = 0; q < M; q++) out[y * M + q] = src[floor(y / BIG) * n1 + floor(q / BIG)];
      c = document.createElement('canvas'); c.width = c.height = M; c.getContext('2d').putImageData(im, 0, 0); shotsOf.set(k, c); if (shotsOf.size > 170) shotsOf.delete(shotsOf.keys().next().value);
    } else { shotsOf.delete(k); shotsOf.set(k, c); } return c; }
  let axes; const see = p => { const [r, U, D] = axes; return [dot(p, r), dot(p, U), dot(p, D)]; };
  function sphere() { // white, with a little shade made of single squares
    const r = round(R * PX), s = 2 * r + 4, c = document.createElement('canvas'); c.width = c.height = s; const q = c.getContext('2d'), im = q.createImageData(s, s), B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) { const u = (i - r - 1.5) / r, v = (j - r - 1.5) / r, d = u * u + v * v; if (d > 1.0) { if (d < (1 + 1.6 / r) ** 2) im.data.set([0, 0, 0, 255], (j * s + i) * 4); continue; } const l = cl((u * .5 + v * .62 + 1.12 - sqrt(1 - d)) * .62 - .42), k = l * 16 > B[j % 4 * 4 + i % 4] + .5 ? 206 : 255; im.data.set([k, k, k + (k < 255 ? 8 : 0), 255], (j * s + i) * 4); }
    q.putImageData(im, 0, 0); return c;
  }
  const art = (rows, c, w = '#ffffff') => { const h = document.createElement('canvas'), q = h.getContext('2d'); h.width = rows[0].length; h.height = rows.length; rows.forEach((r, j) => [...r].forEach((v, i) => { if (v !== '.') { q.fillStyle = v === '#' ? '#000000' : v === 'w' ? w : c; q.fillRect(i, j, 1, 1); } })); return h; }, arts = {};
  const SHAPE = { thread: ['..#..', '.#w#.', '#www#', '.#w#.', '..#..'], puff: ['..###..', '.#ccc#.', '#ccwcc#', '#ccccc#', '.#####.'], drop: ['...#...', '..#c#..', '..#c#..', '.#ccc#.', '#cwccc#', '#ccccc#', '.#####.'], spark: ['...#...', '..#c#..', '.#cc#..', '.#cwc#.', '#cwwwc#', '#cwwcc#', '.#####.'], seed: ['..###..', '.#c#c#.', '#cc#cc#', '#c###c#', '.##c##.', '..###..'], curl: ['.####..', '#cccc#.', '#c##cc#', '#c#.#c#', '.#.#cc#', '..#cc#.', '...##..'], lump: ['.####..', '#cwcc#.', '#ccccc#', '#ccccc#', '.#ccc#.', '..###..'], bolt: ['...##', '..#c#', '.#c#.', '#ccc#', '.#c#.', '#c#..', '##...'], coin: ['.####.', '#cwcc#', '#cwcc#', '#cccc#', '#cccc#', '.####.'], flake: ['...#...', '.#.c.#.', '..ccc..', '#ccwcc#', '..ccc..', '.#.c.#.', '...#...'], star: ['...#...', '..#c#..', '###c###', '#ccwcc#', '.#ccc#.', '#cc#cc#', '##...##'], shard: ['...#', '..#w', '.#w#', '#wc#', '#cc#', '.##.'], dice: ['#######', '#w#www#', '#wwwww#', '#ww#ww#', '#wwwww#', '#www#w#', '#######'], bee: ['..#.#..', '.#w#w#.', '.#ww#..', '#c#c#c#', '#c#c#c#', '.#####.'], heart: ['.##.##.', '#cc#cc#', '#cwccc#', '#ccccc#', '.#ccc#.', '..#c#..', '...#...'], bloom: ['.##.##.', '#cc#cc#', '#ccwcc#', '.#www#.', '#ccwcc#', '#cc#cc#', '.##.##.'], z: ['####', '..#.', '.#..', '####'] };
  const pict = (k, c) => arts[k + c] ??= art(SHAPE[k] || SHAPE.star, c), tone = m => m.two === 'rainbow' ? `hsl(${floor(performance.now() / 100) % 15 * 24} 100% 60%)` : /^#/.test(m.two) && /^#(000000|ffffff|bfbfbf|404040)$/i.test(m.hex) && m.n > 2 ? m.two : m.hex;
  const stamp = (k, c, a, b, s = 1) => { const p = pict(k, c); x.drawImage(p, round(a - p.width * s / 2), round(b - p.height * s / 2), p.width * s, p.height * s); };

  const box2 = (c, a, b, w, h) => { x.fillStyle = c; x.fillRect(round(a), round(b), round(w), round(h)); };
  // a small round web: eight threads and three rings
  function cobweb(a, b, r, turn) { if (r < 1) return; for (const [wd, col] of [[2.8, '#000'], [1.3, '#fff']]) { x.strokeStyle = col; x.lineWidth = wd; x.beginPath(); for (let i = 0; i < 8; i++) { const w = turn + i * PI / 4; x.moveTo(a, b); x.lineTo(a + sin(w) * r, b + cos(w) * r); } for (const q of [.38, .68, .95]) for (let i = 0; i <= 8; i++) { const w = turn + i * PI / 4, v = w - PI / 8; if (!i) x.moveTo(a + sin(w) * r * q, b + cos(w) * r * q); else x.quadraticCurveTo(a + sin(v) * r * q * .8, b + cos(v) * r * q * .8, a + sin(w) * r * q, b + cos(w) * r * q); } x.stroke(); } }
  function over(d, m, k, u, t) { // what is drawn on top of somebody. 0,0 is between the feet and up is negative
    const c = tone(m), B = back(u);
    if (k === 'web') cobweb(sin(d.dir * PI / 4) * 3, -28, 13 * back(u), 0);
    if (k === 'smoke') for (let i = 0; i < 9; i++) { const a = i * 2.4 + t * .7, r = 9 + i % 3 * 3; x.globalAlpha = .9 * B; x.fillStyle = i % 2 ? c : '#6a6a70'; x.beginPath(); x.arc(sin(a) * 11, -8 - i * 4.4 + cos(a) * 3, r, 0, 7); x.fill(); x.globalAlpha = 1; }
    if (k === 'cloud') for (const [a, r] of [[-13, 7], [-4, 10], [7, 9], [15, 6]]) { x.fillStyle = '#000'; x.beginPath(); x.arc(a, 1, r + 1, 0, 7); x.fill(); } if (k === 'cloud') for (const [a, r] of [[-13, 7], [-4, 10], [7, 9], [15, 6]]) { x.fillStyle = a > 0 ? '#e9e9ee' : '#fff'; x.beginPath(); x.arc(a, 1, r, 0, 7); x.fill(); }
    if (k === 'heal') for (let i = 0; i < 6; i++) { const v = (u * 2 + i / 6) % 1; stamp('heart', m.n === 4 ? '#ff0000' : c, sin(i * 2.3) * 20, -6 - v * 54); }
    if (k === 'shake') for (let i = 0; i < 3; i++) { x.strokeStyle = i % 2 ? '#000' : c; x.lineWidth = 2; x.beginPath(); x.ellipse(0, -22, 16 + ((t * 40 + i * 9) % 27), 22, 0, 0, 7); x.stroke(); }
    if (k === 'push' || k === 'ink') for (let i = 0; i < 7; i++) { const v = (t * .9 + i / 7) % 1; stamp('drop', k === 'ink' ? '#000000' : c, sin(i * 1.9) * 15, -40 + v * 42); }
    if (k === 'run') for (const i of [-6, 6]) stamp('spark', c, i, -3 - abs(sin(t * 16 + i)) * 3);
    if (k === 'bloom') for (let i = 0; i < 9; i++) if (u * 12 > i) { const a = i * 2.4, p = [sin(a) * (i < 3 ? 9 : 14), i < 3 ? -46 + i * 3 : -6 - i * 4]; box2('#2f8f4d', p[0], p[1], 1.5, 7); stamp('bloom', ['#ff5fa2', '#ffd60a', '#ffffff'][i % 3], p[0], p[1]); }
    if (k === 'freeze') { x.globalAlpha = .55 * B; box2('#c9f1ff', -19, -52, 38, 53); x.globalAlpha = B; box2('#fff', -15, -47, 3, 18); box2('#fff', -10, -47, 2, 8); x.strokeStyle = '#0a5f8a'; x.lineWidth = 1.6; x.strokeRect(-19, -52, 38, 53); x.globalAlpha = 1; }
    if (k === 'box') { x.strokeStyle = '#000'; x.lineWidth = 1.6; x.setLineDash([4, 3]); x.strokeRect(-21, -54, 42, 56); x.setLineDash([]); box2(c, -17, -49, 3, 14); }
    if (k === 'melt') { x.fillStyle = c; x.beginPath(); x.ellipse(0, 1, 24 * B, 6 * B, 0, 0, 7); x.fill(); }
    if (k === 'sleep') for (let i = 0; i < 3; i++) { const v = (t * .5 + i / 3) % 1; stamp('z', c, 13 + v * 14, -42 - v * 24, 1 + v); }
    if (k === 'zap') { x.strokeStyle = c; x.lineWidth = 2.4; x.beginPath(); for (let i = 0; i < 9; i++) x.lineTo(sin(i * 5 + floor(t * 18)) * 17, -52 + i * 6.4); x.stroke(); }
    if (k === 'bubble') { x.lineWidth = 2; x.strokeStyle = '#000'; x.fillStyle = c; x.beginPath(); x.arc(0, -22, 30, 0, 7); x.globalAlpha = .28; x.fill(); x.globalAlpha = 1; x.stroke(); box2('#fff', -18, -40, 7, 4); box2('#fff', -21, -36, 4, 7); }
    if (k === 'woozy') for (let i = 0; i < 4; i++) { const a = t * 4 + i * PI / 2; stamp('star', c, sin(a) * 17, -52 + cos(a) * 4); }
    if (k === 'grow' || k === 'shrink') for (let i = 0; i < 3; i++) { const v = (t * 1.6 + i / 3) % 1; stamp(k === 'grow' ? 'star' : 'drop', c, sin(i * 2.1) * 18, -v * 50); }
    if (k === 'dance') for (let i = 0; i < 3; i++) { x.strokeStyle = i % 2 ? '#000' : c; x.lineWidth = 2; x.beginPath(); x.ellipse(0, -52, 3 + (t * 9 + i * 5) % 15, 2 + ((t * 9 + i * 5) % 15) / 3, 0, 0, 7); x.stroke(); }
    if (k === 'radio') for (let i = 0; i < 3; i++) { const z = 5 + (t * 16 + i * 8) % 24; x.globalAlpha = B * cl((29 - z) / 9); for (const [wd, col] of [[4, '#000'], [2, c]]) { x.strokeStyle = col; x.lineWidth = wd; for (const w of [0, PI]) { x.beginPath(); x.arc(0, -34, z + 12, w - .55, w + .55); x.stroke(); } } x.globalAlpha = 1; }
    if (k === 'glass') { x.globalAlpha = B; box2('#fff', -8, -44, 2, 12); box2('#fff', 5, -24, 2, 9); x.globalAlpha = 1; }
    if (k === 'stone' && (m.fx === 'any' || m.n === 16 || m.n === 38)) for (let i = 0; i < 3; i++) if (floor(t * 3 + i) % 3 === 0) stamp('star', '#ffffff', sin(i * 4) * 13, -12 - i * 14);
  }
  // somebody's bones, for X-rays
  function bones(a) { const b = (l, u, w, h) => box2('#fff', l, u, w, h); box2('#101018', -13, -47, 26, 47); b(-8, -44, 16, 12); b(-5, -32, 10, 3); box2('#101018', -5, -39, 3, 4); box2('#101018', 2, -39, 3, 4); b(-1, -29, 2, 15); for (const y of [-27, -23, -19]) b(-7, y, 14, 2); b(-6, -14, 12, 3); b(-5, -11, 2, 10); b(3, -11, 2, 10); }
  function person(d, ms, t, ghost) {
    const v = see(d.p); if (v[2] < -.9) return; const k = PX, X = cx + v[0] * R * k, Y = cy - v[1] * R * k, lean = Math.atan2(v[0], max(v[1], -.1) + .8), f = d.fx, u = f ? (ms - f.at) / f.for : 0, m = f && f.m, F = f ? FX[f.k][1](u, t) : {}, big = .86 + .14 * cl(v[2] + .3);
    const hue = m && tone(m), look = F.look ? (f.look ??= dressed(d, F.look, hue)) : dress2(d), anim = F.anim || (ms < d.until ? d.act : d.to || d.slide ? 'walk' : 'idle'), T = F.freeze ? .4 : anim === 'slash' || anim === 'hurt' ? min(.43, (ms - (d.cut || 0)) / 1000) : anim === 'walk' && !F.anim ? (d.gone || 0) * .52 : t + d.tick;
    if (d.id === aim && !ghost) { x.strokeStyle = '#000'; x.lineWidth = 2; x.setLineDash([4, 3]); x.lineDashOffset = -t * 12; x.beginPath(); x.ellipse(X, Y, 19, 9, 0, 0, 7); x.stroke(); x.setLineDash([]); }
    if (!ghost) { x.fillStyle = d.id === me ? 'rgb(0 0 0/.42)' : 'rgb(0 0 0/.2)'; x.beginPath(); x.ellipse(X, Y, 11, 4.5, 0, 0, 7); x.fill(); }
    if (f && f.k === 'warp' || f && f.k === 'launch' && u < .3) { x.fillStyle = '#000'; x.beginPath(); x.ellipse(X, Y, 20 * back(u), 9 * back(u), 0, 0, 7); x.fill(); x.fillStyle = hue === '#8a8a96' ? '#3a3a55' : hue; x.beginPath(); x.ellipse(X, Y, 14 * back(u), 6 * back(u), 0, 0, 7); x.fill(); }
    x.save(); x.translate(X, Y); x.rotate(lean); x.scale(big, big); if (f && f.k === 'flip') { box2('#7a5a34', -16, -66, 32, 3); box2('#7a5a34', -1, -64, 2, 8); } x.translate(F.x || 0, -(F.y || 0));
    const one = (a, k2 = 1) => { x.save(); x.translate(a, 0); if (F.rot || F.sway) { x.translate(0, -22 * (f.k === 'flip' ? 0 : 1)); x.rotate((F.rot || 0) + (F.sway || 0)); x.translate(0, 22 * (f.k === 'flip' ? 0 : 1)); } x.scale(F.sx ?? 1, F.sy ?? 1); x.globalAlpha = (F.alpha ?? 1) * k2 * (ms < d.safe && floor(ms / 140) % 2 ? .45 : 1); if (F.bones) bones(); else { const c = body(d, look, anim, d.dir, F.fast ? T * 1.8 : T, F.tint && [F.tint[0] || (f.k === 'ink' ? '#101014' : m.two === 'chrome' ? '#b9b9c4' : hue), F.tint[1]]); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(c, -N / 2 * TALL, (3 - N) * TALL, N * TALL, N * TALL); x.imageSmoothingEnabled = false; } x.globalAlpha = 1; x.restore(); };
    if (F.copies) { const s = 25 * back(u); one(-s); one(s); } one(0); if (!ghost && api.aura && !F.bones) Aura.draw(x, api.aura(d.a), t + d.tick); if (f) over(d, m, f.k, u, t); x.restore();
    d.at = [X, Y, lean, big, F.y || 0];
    if (!ghost && (d.hp < FULL || d.id === aim) && !d.out) { x.save(); x.translate(X, Y); x.rotate(lean); const w = 30 * big; box2('#000', -w / 2 - 1, 5, w + 2, 5); box2('#fff', -w / 2, 6, w, 3); box2(d.hp > 50 ? '#19c85f' : d.hp > 25 ? '#ff9d00' : '#ff1f3d', -w / 2, 6, max(1, w * d.hp / FULL), 3); x.restore(); }
  }
  let signs = [];
  function label(d, ms) {
    const v = see(d.p); if (v[2] < -.1 || !d.at) return; const [X, Y, lean, big, up] = d.at, h = (50 * big + up) * Z, px = X * Z + sin(lean) * h, py = Y * Z - cos(lean) * h, f = max(16, round(W / Z < 200 ? 16 : 17)) * (Z / 1.5) * .8, talk = ms < d.sayTo && d.say, name = d.id === aim || d.id === me || list.size < 40;
    x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.font = `400 ${f}px "Jersey 15", "Jersey 10", monospace`; let y = max(f * 1.4, py - 4 * Z);
    const plate = (s, a, b, c, g) => { const w = x.measureText(s).width + f * .7, l = max(2, min(W - w - 2, a - w / 2)); for (let i = 0; i < 6 && signs.some(q => abs(q[0] - l - w / 2) < (q[1] + w) / 2 + 4 && abs(q[2] - b) < f * 1.6); i++) b = max(f * 1.2, b - f * .8); signs.push([l + w / 2, w, b]); y = b; x.fillStyle = c; x.fillRect(round(l - Z * .8), round(b - f * 1.02 - Z * .8), round(w + Z * 1.6), round(f * 1.32 + Z * 1.6)); x.fillStyle = g; x.fillRect(round(l), round(b - f * 1.02), round(w), round(f * 1.32)); x.fillStyle = c; x.fillText(s, l + w / 2, b); };
    if (name) { plate(api.name(d.a).toUpperCase(), px, y, d.id === me ? '#ffffff' : '#000000', d.id === me ? '#000000' : '#ffffff'); y -= f * 1.75; } if (talk) plate(d.say.toUpperCase(), px, max(f * 1.2, y), '#000000', '#ffd60a');
  }

  function move(d, dt, ms) {
    if (d.id === me && !d.out) { if (d.hp < FULL && ms - (d.hitAt || 0) > 6000) { const b = d.hp; d.hp = min(FULL, d.hp + dt * 4); if (floor(b / 10) !== floor(d.hp / 10)) send({ t: 'hp', v: round(d.hp) }); } if (d.chase) chase(d); }
    if (d.out) { if (d.fx && ms - d.fx.at > 1300) { d.p = [...d.p]; if (d.id !== me) list.delete(d.id); } return; }
    if (d.fx && ms - d.fx.at > d.fx.for) d.fx = null;
    if (d.slide) { const s = d.slide, k = min(s.a, dt * 6 / R); d.p = step(d.p, s.d, k); s.d = side(d.p, step(d.p, s.d, .1)); s.a -= k; if (s.a <= .001) d.slide = null; return; }
    if (d.fx && d.fx.k === 'run') { const r = side(d.p, cam.u), q = unit(cross(d.p, r)), a = ms / 220; const w = add(by(r, cos(a)), q, sin(a)); d.p = step(d.p, w, dt * 3.4 / R); face(d, step(d.p, w, .1)); return; }
    if (d.slip) { const a = apart(d.p, d.slip), k = dt * 5 / R; if (d.to || a <= k) { if (!d.to) d.p = d.slip; d.slip = null; } else d.p = step(d.p, side(d.p, d.slip), k); }
    if (stuck(d) || ms < d.until) return;
    if (d.id === me && (keys.x || keys.y)) { const r = cross(cam.f, cam.u), w = unit(add(by(r, keys.x || 0), cam.f, keys.y || 0)); d.to = step(d.p, side(d.p, add(d.p, w)), .5); d.key2 = 1; } else if (d.key2 && d.id === me) { d.key2 = 0; d.to = null; tell(); }
    if (d.to) { const a = apart(d.p, d.to), k = dt * 2.5 / R; face(d, d.to); if (a <= k) { d.p = d.to; d.to = null; d.dir = 0; if (d.then) { const o = list.get(d.then); d.then = ''; if (o && apart(o.p, d.p) * R < 2.2) { hug(d, o); send({ t: 'hug', to: o.id }); } } } else { d.p = step(d.p, side(d.p, d.to), k); d.gone = (d.gone || 0) + k * R; } return; }
  }
  function frame(ms) {
    if (!on) return; requestAnimationFrame(frame); if (document.hidden || ms - last < (still ? 90 : 12)) return; const dt = min(.1, (ms - last) / 1000); last = ms; const t = ms / 1000, dpr = min(devicePixelRatio || 1, 3), b = cv.getBoundingClientRect(); if (!b.width) return;
    const w = round(b.width * dpr), h = round(b.height * dpr); Z = max(.95, min(b.width / (min(R, 4.2) * 2 * PX + 34), b.height / (min(R, 4.2) * 2 * PX + 84), 2.6)) * dpr; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } W = w; H = h;
    for (const d of list.values()) move(d, dt, ms); const d = mine(); if (!d) return; if (ms - toldAt > 20000) tell();
    // the view follows you, unless your finger is turning the sphere
    if (!drag && ms > loose) { const a = apart(cam.u, d.p); if (a > .002) { const s = side(cam.u, d.p), u = step(cam.u, s, a * min(1, dt * 4)); cam.u = u; } } cam.f = side(cam.u, add(cam.u, cam.f));
    const r = cross(cam.f, cam.u); axes = [r, add(by(cam.u, cos(TILT)), cam.f, sin(TILT)), add(by(cam.u, sin(TILT)), cam.f, -cos(TILT))];
    const sw = W / Z, sh = H / Z, RR = R * PX, fits = cl((RR * 2 / min(sw, sh - 40) - .85) / .5), follow = sh * .56 + RR * cos(TILT); cx = sw / 2; cy = mix(max(sh - RR - 12, sh / 2 + 24), follow, fits * fits * (3 - 2 * fits));
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H); x.imageSmoothingEnabled = false; x.setTransform(Z, 0, 0, Z, 0, 0);
    const L = [...list.values()].map(q => [see(q.p)[2], q]).sort((a, c) => a[0] - c[0]).slice(-160); for (const [z, q] of L) if (z < 0) person(q, ms, t);
    ball ??= sphere(); x.drawImage(ball, cx - ball.width / 2, cy - ball.height / 2);
    x.fillStyle = '#b9b9c2'; for (const p of dots) { const v = see(p); if (v[2] > .08) x.fillRect(cx + v[0] * RR, cy - v[1] * RR, 1.5, 1 + v[2]); }
    const on2 = (p, q) => { const v = see(p); return v[2] > -.1 ? [cx + v[0] * RR, cy - v[1] * RR - (q || 0) * .8, v] : null; };
    for (const [z, q] of L) if (z >= 0) person(q, ms, t);
    // every power is shot from the hands: a beam that reaches out, or a stream of things flying over
    shots = shots.filter(g => {
      const u = (ms - g.at) / g.for, end = g.to ? g.to.p : g.past, a = apart(g.a, end), d = side(g.a, end), c = g.m.n === 0 ? '#ffffff' : g.m.fx === 'ink' ? '#26262e' : tone(g.m), kind = g.m.shot, beam = kind === 'thread' || kind === 'bolt', net = kind === 'web';
      if (u >= 1 && !g.done) { g.done = 1; if (g.to) hit(g.to, g.m, g.from, g.dice); } if (u >= (net ? 1 : beam ? 1.25 : 1.6)) return false;
      const at = v => on2(step(g.a, d, a * v), 22 + sin(v * PI) * min(beam ? 8 : 30, a * R * 6)), s = on2(g.from.p, 22), fade = g.to ? 1 : cl((1 - u) * 2.4);
      if (s && u < .5) { const z = 9 * (1 - u * 2); box2('#000', s[0] - z / 2 - 1, s[1] - z / 2 - 1, z + 2, z + 2); box2(c, s[0] - z / 2, s[1] - z / 2, z, z); }
      x.globalAlpha = fade;
      if (net) { const p = at(u); if (p && s) { for (const [wd, col] of [[2.4, '#000'], [1, '#fff']]) { x.strokeStyle = col; x.lineWidth = wd; x.beginPath(); x.moveTo(s[0], s[1]); x.lineTo(p[0], p[1] - 6 * u); x.stroke(); } cobweb(p[0], p[1] - 6 * u, 3 + 9 * u, u * 5); } }
      else if (beam) { const n = 9, k = min(1, u), jag = kind === 'bolt' ? 5 : 0; for (const [wd, col] of [[4.4, '#000'], [2.2, c]]) { x.strokeStyle = col; x.lineWidth = wd; x.beginPath(); let on1 = 0; for (let i = 0; i <= n; i++) { const p = at(k * i / n); if (!p) { on1 = 0; continue; } const w = i && i < n ? (floor(ms / 60) + i) % 2 ? jag : -jag : 0; if (on1) x.lineTo(p[0] + w, p[1] - w); else x.moveTo(p[0], p[1]); on1 = 1; } x.stroke(); } const p = at(k); if (p) stamp(kind, c, p[0], p[1], 1.5); }
      else for (let i = 4; i >= 0; i--) {
        const v = u - i * .14; if (v < 0 || v > 1) continue; const p = at(v); if (!p) continue;
        if (kind === 'wave') { const q = at(min(1, v + .04)) || p, b = at(max(0, v - .04)) || p, w = Math.atan2(q[1] - b[1], q[0] - b[0]), z = 6 + v * 13; for (const [wd, col] of [[4.6, '#000'], [2.4, c]]) { x.strokeStyle = col; x.lineWidth = wd; x.beginPath(); x.arc(p[0] - cos(w) * z * .6, p[1] - sin(w) * z * .6, z, w - .95, w + .95); x.stroke(); } }
        else stamp(kind, c, p[0] + sin(i * 2.4) * 3, p[1] + cos(i * 2.4) * 3, i ? 1.1 : 1.6);
      }
      x.globalAlpha = 1; return true;
    });
    blows = blows.filter(b => {
      const u = (ms - b.at) / b.for; if (u < 0) return true; const a = apart(b.a, b.to.p), dd = side(b.a, b.to.p); if (u >= 1) { land(b, ms); const p = on2(b.to.p, 26); if (p) pops.push({ hit: 1, x: 0, d: b.to, at: ms, c: tone(Magic.ALL[b.g.n]) }); return false; }
      if (!b.q.flies) return true; const p = on2(step(b.a, dd, a * u), 24 + sin(u * PI) * 5), s = on2(b.from.p, 24); if (!p) return true; const c = b.g.n === 0 ? '#ffffff' : tone(Magic.ALL[b.g.n]);
      if (b.q.flies === 'line' && s) { for (const [wd, col] of [[4.4, '#000'], [2.4, c]]) { x.strokeStyle = col; x.lineWidth = wd; x.beginPath(); x.moveTo(s[0], s[1]); x.quadraticCurveTo((s[0] + p[0]) / 2, s[1] - 18, p[0], p[1]); x.stroke(); } }
      else if (b.q.flies === 'me') { const q = Sprite.relicArt(b.g.n, b.g.weapon, b.g.hue, false, 1), n = on2(step(b.a, dd, a * min(1, u + .05))) || p, spin = /Boom|Shur/.test(b.q.name) ? ms / 45 : Math.atan2(n[1] - p[1] - (n[1] - p[1]) * .5, n[0] - p[0]) + (b.q.name[0] === 'B' ? 0 : PI / 2); x.save(); x.translate(p[0], p[1]); x.rotate(spin); x.drawImage(q, -17, -17, 34, 34); x.restore(); }
      else if (b.q.flies === 'web') cobweb(p[0], p[1], 7, ms / 90); else stamp(b.q.flies === 'wave' ? 'star' : b.q.flies, c, p[0], p[1], 1.5); return true; });
    pops = pops.filter(q => { const u = (ms - q.at) / (q.hit ? 200 : 900); if (u >= 1 || !q.d.at) return false; const [X, Y, l, k] = q.d.at; if (q.hit) { for (let i = 0; i < 7; i++) { const w = i * .9, z = 6 + u * 16; box2('#000', X + sin(w) * z - 2, Y - 24 * k + cos(w) * z - 2, 5, 5); box2(i % 2 ? '#fff' : q.c, X + sin(w) * z - 1, Y - 24 * k + cos(w) * z - 1, 3, 3); } return true; } return true; });
    x.setTransform(1, 0, 0, 1, 0, 0); signs = [];
    x.textAlign = 'center'; for (const q of pops) if (!q.hit && q.d.at) { const [X, Y, l, k] = q.d.at, u = (ms - q.at) / 900, z = 26 * Z / 1.5; x.font = `400 ${z}px "Jersey 10", "Jersey 15", monospace`; x.globalAlpha = cl((1 - u) * 3); const t1 = q.n > 0 ? '-' + q.n : '+' + -q.n, a = (X + 20 * k) * Z, b = (Y - 34 * k - u * 22) * Z; x.lineWidth = z / 5; x.lineJoin = 'round'; x.strokeStyle = '#000'; x.strokeText(t1, a, b); x.fillStyle = q.n > 0 ? '#fff' : '#19e06b'; x.fillText(t1, a, b); x.globalAlpha = 1; } for (const [z, q] of L.reverse()) label(q, ms);
  }

  /* ---------- fingers and keys ---------- */
  const pt = e => { const b = cv.getBoundingClientRect(), k = W / b.width / Z; return [(e.clientX - b.left) * k, (e.clientY - b.top) * k]; };
  const ground = (X, Y) => { const a = (X - cx) / (R * PX), b = (cy - Y) / (R * PX), d = a * a + b * b; if (d > 1) return null; const c = sqrt(1 - d); return unit(add(add(by(axes[0], a), axes[1], b), axes[2], c)); };
  function who(X, Y) { let best = null, low = 26; for (const d of list.values()) { if (d.id === me || !d.at || see(d.p)[2] < -.1) continue; const [a, b, l, k, up] = d.at, h = 22 * k + up, u = hypot((X - a - sin(l) * h) * 1.25, (Y - b + cos(l) * h) * .85); if (u < low) { low = u; best = d; } } return best; }
  function down(e) { if (!axes) return; drag = { x: e.clientX, y: e.clientY, far: 0 }; try { cv.setPointerCapture(e.pointerId); } catch (q) {} }
  function moved(e) { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.far += hypot(dx, dy); drag.x = e.clientX; drag.y = e.clientY; if (drag.far < 9) return; const k = W / cv.getBoundingClientRect().width / Z / (R * PX), r = axes[0]; cam.u = unit(add(add(cam.u, r, -dx * k), cam.f, dy * k)); cam.f = side(cam.u, add(cam.u, cam.f)); loose = performance.now() + 2500; }
  function up(e) {
    const g = drag; drag = null; if (!g || g.far >= 9 || e.type !== 'pointerup') return; const [X, Y] = pt(e), d = mine(), o = who(X, Y); if (!d) return; loose = 0;
    if (o) { aim = aim === o.id ? '' : o.id; face(d, o.p); api.aim(aim && o.a); return; } const p = ground(X, Y); if (!p) { aim = ''; api.aim(null); return; } if (stuck(d)) return; d.until = 0; d.then = ''; d.chase = ''; if (d.out) return; d.to = p; tell();
  }
  const KEY = { ArrowLeft: ['x', -1], ArrowRight: ['x', 1], ArrowUp: ['y', 1], ArrowDown: ['y', -1] };
  const press = e => { if (!on || document.querySelector('dialog[open]') || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return; const k = KEY[e.key]; if (!k) return; e.preventDefault(); const v = e.type === 'keydown' ? k[1] : 0, was = keys[k[0]]; keys[k[0]] = v; if (v && was !== v) setTimeout(tell, 60); };
  addEventListener('keydown', press); addEventListener('keyup', press); addEventListener('blur', () => { keys = {}; });
  document.addEventListener('visibilitychange', () => { if (!on) return; if (document.hidden) send({ t: 'bye' }); else hello(); }); addEventListener('pagehide', () => { if (on) send({ t: 'bye' }); });
  const hello = () => { const d = mine(); if (d) send({ t: 'hi', p: r3(d.p), h: round(d.hp) }); };

  /* a: { people, own, heard, name, say, aim, cool, net } */
  function enter(canvas, id, a) {
    leave(); cv = canvas; x = cv.getContext('2d'); api = a; me = id; aim = ''; R = 0; shots = []; blows = []; pops = []; struck = 0; keys = {}; seenAt = {}; ready = 0; drag = null; loose = 0; crowd(); const d = mine(); if (!d) return; d.to = d.fx = d.slide = null; d.out = 0; d.chase = ''; d.hp = FULL; d.safe = performance.now() + 4000; cam.u = d.p; cam.f = side(d.p, [.1, 1, .2]); on = true; last = 0;
    cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', moved); cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); does(d, 'wave', 1500); if (api.net) api.net.open(heard, hello); requestAnimationFrame(frame);
  }
  function leave() { if (!on) return; send({ t: 'bye' }); on = false; if (api.net) api.net.close(); }
  // the sphere on Explore: nobody on it, just a light that moves over it very slowly
  function peek(c) {
    const n = 132, r = 52, q = c.getContext('2d'), B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; c.width = c.height = n; let was = 0;
    const paint = ms => {
      if (!c.isConnected) return; if (!still) requestAnimationFrame(paint); if (document.hidden || !c.offsetParent || (was && ms - was < 90)) return; was = ms || 1;
      const t = ms / 1000, im = q.createImageData(n, n), o = new Uint32Array(im.data.buffer), a = still ? .5 : t * .35, lx = sin(a) * .62, ly = -.62 + sin(a * .7) * .12, lz = .5, glow = 7 + 3 * sin(t * .9), night = getComputedStyle(c).color.startsWith('rgb(255'), dot = night ? 0xffffffff : 0xff000000;
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const u = (i - n / 2 + .5) / r, v = (j - n / 2 + .5) / r, d = u * u + v * v, k = (B[j % 4 * 4 + i % 4] + .5) / 16; if (d < 1) { const l = u * lx + v * ly + sqrt(1 - d) * lz; if ((l * 1.6 + .52 > k) === night) o[j * n + i] = dot; } else { const e = 1 - (sqrt(d) - 1) * r / glow; if (e * .42 > k) o[j * n + i] = dot; } }
      q.putImageData(im, 0, 0);
    }; paint(performance.now());
  }
  return { enter, leave, cast, strike, act, crowd: () => { if (on) crowd(); }, peek, get on() { return on; }, get me() { return me; }, debug: { list, hit: (id, n, dice = 5) => hit(list.get(id), Magic.ALL[n], mine(), dice), fly: (id, n) => fly(mine(), list.get(id), Magic.ALL[n], 7), size, heard, FX, get R() { return R; }, aim: id => { aim = id; }, cam } };
})();
