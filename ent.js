/* IIDON: a white sphere where everybody meets. It grows as DIITO does. Each person has one identity in here at a time. You walk around as yours, talk out loud,
   and play with your magic. What each magic does is in power.js. Two that meet make something new, and it stays on the ground for a while.
   Whoever is away has a glitchy hologram on the sphere. It never says anything. When they come in, they take it over. Nothing here is saved.
   Places on the sphere are arrows of length 1 from its middle, and one unit is as wide as a DIITO is thick. */
const Ent = (() => {
  const { sin, cos, min, max, abs, PI, round, hypot, sqrt, floor, random: rnd } = Math, still = matchMedia('(prefers-reduced-motion:reduce)').matches, N = Sprite.N, PX = 26; // PX: small squares to one unit
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], by = (a, k) => [a[0] * k, a[1] * k, a[2] * k], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = a => { const l = hypot(...a); return l > 1e-6 ? by(a, 1 / l) : [0, 1, 0]; }, apart = (a, b) => Math.acos(max(-1, min(1, dot(a, b)))), cl = v => max(0, min(1, v)), mix = (a, b, u) => a + (b - a) * u;
  const side = (p, to) => { const s = add(to, p, -dot(p, to)); return hypot(...s) < 1e-5 ? unit(cross(p, abs(p[1]) < .9 ? [0, 1, 0] : [1, 0, 0])) : unit(s); }; // which way along the ground
  const step = (p, d, a) => unit(add(by(p, cos(a)), d, sin(a)));
  const seedOf = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const home = id => { const h = seedOf(id), z = (h % 1000) / 500 - 1, a = (h >>> 10) % 1000 / 1000 * 2 * PI, r = sqrt(1 - z * z); return unit([r * cos(a), z, r * sin(a)]); };


  let cv, x, api = null, list = new Map(), me = '', aim = '', cam = { u: [0, 1, 0], f: [0, 0, -1] }, R = 4, last = 0, on = false, W = 0, H = 0, Z = 3, cx = 0, cy = 0, drag = null, loose = 0, keys = {}, spoke = 0, seenAt = {}, dots = [], ball = null;
  const size = n => 4.6 + .62 * sqrt(max(1, n));

  /* ---------- who lives here ---------- */
  function crowd() {
    const ms = performance.now(), here = api.people(), L = [...here.map(a => [a, 0]), ...api.ghosts().filter(a => !here.some(p => p.id === a.id)).map(a => [a, 1])], ids = new Set(L.map(q => q[0].id)); for (const k of [...list.keys()]) if (!ids.has(k)) list.delete(k); if (aim && !list.has(aim)) { aim = ''; if (on) api.aim(null); }
    for (const [a, holo] of L) { const d = list.get(a.id); if (d) { d.a = a; if (d.holo !== holo) { d.holo = holo; d.swap = ms; d.to = d.st = null; d.safe = 0; } continue; } list.set(a.id, { id: a.id, a, holo, p: home(a.id), to: null, dir: 0, act: '', until: 0, say: '', sayTo: 0, shot: 0, tick: seedOf(a.id) % 97 / 10 }); }
    const r = size(api.total()); if (abs(r - R) > .01) { R = r; const n = round(R * R * 5); dots = Array.from({ length: n }, (_, i) => { const y = 1 - 2 * (i + .5) / n, q = sqrt(1 - y * y), t = i * 2.39996; return [q * cos(t), y, q * sin(t)]; }); ball = null; }
  }
  const speak = (d, w) => { d.say = w; d.sayTo = performance.now() + 2600 + w.length * 75; }; // longer words stay up longer
  const does = (d, a, ms) => { d.act = a; d.until = performance.now() + ms; d.to = null; };

  /* ---------- powers: one tap is one shot. It flies over, does its thing to whoever it hits, and wears off. After that they have a moment of peace ---------- */
  const HANDS = [[-13, -13], [-13, -14], [10, -18], [-11, -25], [-9, -27], [11, -25], [-10, -18], [13, -14]]; // where the free hand is, for each way of facing
  const REACH = 3.6, FLY = 460, REST = 2400, PEACE = 2500, hash = (a, b = 0) => { const v = sin(a * 127.1 + b * 311.7) * 43758.5453; return v - floor(v); };
  let casts = [], things = [], bits = [], castAt = -1e9, shown = '', was = null;
  const near = (a, b) => apart(a, b) * R, nOf = d => Magic.of(d.a).n, state = (d, ms) => d.st && ms < d.st.till ? d.st : (d.st = null), hidden = (d, ms) => { const s = state(d, ms); return !!s && s.does === 'hide'; }, flat = q => !!q.in && (q.patch || Power.MIX[q.k].as === 'floor');
  function aimed(d, p) { if (near(d.p, p) < .1) return; face3(d, p); if (d.dir % 2) d.dir = d.dir < 4 ? 2 : 6; } // it shoots left, right, up or down, so the hand always points the right way
  function cast(d, o, p, r, ms) { const c = { from: d, to: o, p: o ? null : p, n: nOf(d), r, at: ms }; aimed(d, o ? o.p : p); d.shot = ms + 620; d.until = 0; d.to = null; casts.push(c); if (casts.length > 40) casts.shift(); return c; }
  const goal = c => c.to ? c.to.p : c.p, pulled = ms => [...list.values()].find(o => { const s = state(o, ms); return s && s.does === 'pull' && s.by === me; });
  function shoot() { // your own
    const d = mine(), ms = performance.now(); if (!d) return; const s = state(d, ms), q = pulled(ms); if (q) { q.st = null; q.safe = ms + PEACE; castAt = ms; send({ t: 'drop', to: q.id, p: r3(q.p) }); return; }
    if (s && s.mute) return api.say(s.say); if (ms - castAt < REST) return; const o = list.get(aim) || nearest(REACH + 1);
    if (o && near(o.p, d.p) > REACH) { d.want = 1; d.until = 0; if (!(s && s.hold)) { d.to = step(o.p, side(o.p, d.p), (REACH - .5) / R); tell(); } return; } // too far: walk closer first
    d.want = 0; castAt = ms; let p = null; if (!o) { if (d.dir % 2) d.dir = d.dir < 4 ? 2 : 6; const a = d.dir * PI / 4; p = step(d.p, side(d.p, add(d.p, unit(add(by(cross(cam.f, cam.u), sin(a)), cam.f, -cos(a))))), 2 / R); }
    const r = round(rnd() * 100) / 100, c = cast(d, o, p, r, ms); send({ t: 'cast', to: o ? o.id : '', p: r3(o ? o.p : p), r });
    if (o && ms < (o.safe || 0) && nOf(d) !== 4) api.say('Give them a moment.');
    if (!blend(c, ms) && o && o.holo && r < .55 && Power.mix(nOf(d), nOf(o))) meet(c, cast(o, d, null, r, ms), ms); // a hologram answers when its magic goes with yours
  }
  // two shots that meet, or one that lands on what another left on the ground. Only the phones of the two who did it decide
  function blend(c, ms) {
    const mine2 = c.from.id === me; for (const q of casts) if (q.from !== c.from && !q.off && !q.chain && !q.from.holo && ms - q.at < 1600 && (mine2 || q.from.id === me) && Power.mix(q.n, c.n) && (q.to === c.from || c.to === q.from || near(goal(q), goal(c)) < 1.6)) return meet(c, q, ms);
    if (mine2) { const t = things.find(t => t.patch && t.n !== c.n && near(t.p, goal(c)) < 1.3 && Power.mix(t.n, c.n)); if (t) { const k = Power.mix(t.n, c.n), p = t.p; create(k, p, c.from, null, ms); send({ t: 'mix', k, p: r3(p), b: '' }); return true; } } return false;
  }
  function meet(c, q, ms) { const k = Power.mix(c.n, q.n), A = c.from.p, B = q.from.p, p = q.to === c.from || c.to === q.from ? unit(add(A, B)) : goal(c); create(k, p, c.from, q.from, ms); send({ t: 'mix', k, p: r3(p), b: (c.from.id === me ? q : c).from.id }); return true; }
  function create(k, p, a, b, ms) { // both shots stop there, and something new is on the ground
    for (const c of casts) if ((c.from === a || c.from === b) && ms - c.at < 1700) { c.off = 1; c.to = null; c.p = p; }
    for (const o of list.values()) if (o.st && ms - o.st.at < 1700 && (o.st.by === a.id || (b && o.st.by === b.id))) { if (o.st.does !== 'heal') { o.st = null; o.until = 0; } o.safe = 0; }
    if (things.some(t => t.k === k && ms - t.at < 2500 && near(t.p, p) < 1.5)) return; const of = Power.MIX[k].of.flat(); things = things.filter(t => near(t.p, p) > (t.patch && of.includes(t.n) ? 1.3 : .7)); things.push({ k, p, at: ms + 380, till: ms + 16000, in: new Set() }); if (things.length > 14) things.shift(); if (a.id === me || (b && b.id === me)) api.made(k);
  }
  const T = Power.ALL, TOUCH = { slip: T[6], slow: { ...T[11], ms: 1800, n: 11 }, hop: { ...T[5], say: 'Ouch! Hot.' }, dance: T[9], float: T[3], zap: T[14], hide: T[1], glam: T[26], nap: T[20], heal: T[4], bounce: { does: 'bounce', ms: 1300, hold: 1, say: 'Boing!' } }, LEFT = { 6: 'slip', 7: 'hop', 11: 'slow', 17: 'slow', 18: 'slow', 19: 'hop' };
  function strike(d, S, o, n, r, ms, rest = PEACE) {
    if (S.does !== 'heal' && ms < (d.safe || 0)) return false; if (S.does === 'heal') d.safe = 0; d.st = { ...S, n, r, by: o ? o.id : '', from: o ? o.p : d.p, p: d.p, at: ms, till: ms + S.ms }; d.safe = S.does === 'heal' ? 0 : d.st.till + rest; d.until = 0; d.then = ''; if (S.hold || S.does === 'panic') { d.to = null; d.want = 0; } d.slip = null;
    const A = { dance: 'danceA', nap: 'sleep', hop: 'jump', bounce: 'jump' }[S.does]; if (A) { d.act = A; d.until = d.st.till; } if (d.id === me) api.say(S.say, S.ms); return true;
  }
  const pop = (p, C, k, ms) => { for (let i = 0; i < k; i++) bits.push({ p, c: C[i % C.length], x: rnd() * 2 - 1, y: .5 + rnd(), z: 2 + floor(rnd() * 3), at: ms }); if (bits.length > 160) bits.splice(0, bits.length - 160); };
  function touch(t, d, ms) { // somebody walked into it
    if (t.patch) { const k = LEFT[t.n]; if (k) strike(d, TOUCH[k], null, t.n, .3, ms, 900); return; } const k = Power.MIX[t.k].does, S = TOUCH[k], C = { glass: ['#d6f6ff', '#8fe3ff', '#ffffff'], stone: ['#8d919c', '#d9dde6'], sandcastle: ['#ecc98a', '#c99b55'], pot: ['#c4502c', '#93361a'], snowman: ['#ffffff', '#d9dde6'] }[t.k] || RAIN;
    if (k === 'shatter' || k === 'crumble') { t.till = ms; pop(t.p, C, 26, ms); } else if (k === 'crown') { t.till = ms; d.crown = ms + 40000; pop(t.p, ['#ffd60a'], 10, ms); } else if (k === 'snack') { t.till = ms; does(d, 'donut', 3600); } else if (k === 'glow') pop(t.p, RAIN, 16, ms); else if (S) { strike(d, S, null, Power.MIX[t.k].of[0][0], .3, ms, 900); if (k === 'heal') t.till = ms; }
  }
  function happen(ms) { // everything that lands, every moment
    for (const c of casts) if (!c.hit && ms - c.at >= FLY) {
      c.hit = 1; if (c.off || (c.to && !list.has(c.to.id))) continue; const S = T[c.n]; if (c.to) strike(c.to, S, c.from, c.n, c.r, ms); if (S.leaves && !c.chain) { const p = goal(c); things = things.filter(t => !(t.patch && near(t.p, p) < .5)); things.push({ patch: 1, n: c.n, p, at: ms, till: ms + 14000, in: new Set(c.to ? [c.to.id] : []) }); if (things.length > 14) things.shift(); }
      if (c.n === 14 && c.to && !c.chain) { let b = null, l = 2.6; for (const o of list.values()) if (o !== c.to && o !== c.from) { const a = near(o.p, c.to.p); if (a < l) { l = a; b = o; } } if (b) casts.push({ from: c.to, to: b, n: 14, r: c.r, at: ms, chain: 1 }); }
    }
    casts = casts.filter(c => ms - c.at < 1250 && list.has(c.from.id)); things = things.filter(t => ms < t.till);
    for (const t of things) if (ms >= t.at) { const first = !t.on; t.on = 1; for (const d of list.values()) { const a = near(d.p, t.p); if (a > .95) t.in.delete(d.id); else if (first || (a < .55 && !t.in.has(d.id))) { t.in.add(d.id); if (!first) touch(t, d, ms); } } }
  }
  function charge(d, ms) { // your button fills up again, and what held you lets go
    if (keys.x || keys.y) d.want = 0; if (d.want && !d.to && ms - castAt > REST) { d.want = 0; if (aim && list.has(aim)) shoot(); } else if (d.want && list.has(aim) && near(list.get(aim).p, d.p) < REACH - .3) shoot();
    const s = state(d, ms); if (was && !s) tell(); was = s; const n = min(1, (ms - castAt) / REST), q = pulled(ms), k = round(n * 40) + (q ? 'q' : '') + (s && s.mute ? 'm' : ''); if (k !== shown) { shown = k; api.fuel(n, !!(s && s.mute), !!q); }
  }
  const turned = (d, p) => { const s = state(d, performance.now()); return s && s.does === 'mirror' ? unit(add(by(d.p, 2 * dot(p, d.p)), p, -1)) : p; }; // a mind trick sends you the other way
  const face3 = (d, p) => { const s = side(d.p, p), r = cross(cam.f, cam.u); d.dir = (round(Math.atan2(dot(s, r), -dot(s, cam.f)) / (PI / 4)) + 8) % 8; };


  /* ---------- talking to everybody else who is here ---------- */
  const send = m => { if (api && api.net) api.net.send({ ...m, id: me }); }, r3 = p => p.map(v => round(v * 1000) / 1000);
  let toldAt = 0, asked = 0, dragAt = 0; const answer = () => { if (asked) return; asked = setTimeout(() => { asked = 0; tell(); }, 100 + rnd() * 900); }; function tell() { const d = on && !document.hidden && list.get(me); if (!d) return; toldAt = performance.now(); send({ t: 'at', p: r3(d.p), to: d.to ? r3(d.to) : null }); }
  const place = v => Array.isArray(v) && v.length === 3 && v.every(Number.isFinite) && abs(hypot(...v) - 1) < .05 ? unit(v) : null;
  function heard(m) { // whatever arrives was written on somebody else's phone, so only what makes sense gets through
    if (!on || !m || typeof m !== 'object') return; if (m.t === 'who') return answer(); if (typeof m.id !== 'string' || m.id === me || api.own(m.id)) return; const ms = performance.now(), was = list.has(m.id) && !list.get(m.id).holo;
    const q = seenAt[m.id] ??= { n: 0, at: ms }; if (ms - q.at > 5000) { q.n = 0; q.at = ms; } if (++q.n > 60) return; if (!api.heard(m)) { if (was) crowd(); return; } if (!was) crowd(); const d = list.get(m.id); if (!d || d.holo) return;
    if (!was) { const p = place(m.p); if (p) d.p = p; does(d, 'wave', 1500); }
    if (m.t === 'hi') { const p = place(m.p); if (p) d.p = p; answer(); }
    if (m.t === 'at') { const p = place(m.p), to = place(m.to); if (p) { const far = apart(p, d.p) * R; if (far > 3) d.p = p; else if (far > .05) d.slip = p; } d.to = to; }
    if (m.t === 'say' && m.spoken) { const w = api.clean(m.w); if (w) speak(d, w); return; }
    if (m.t === 'cast' && ms - (d.castAt || -1e9) > REST - 500) { const s = state(d, ms), o = list.get(m.to), p = place(m.p); if ((s && s.mute && s.till - ms > 700) || !((o && o !== d) || p)) return; d.castAt = ms; blend(cast(d, o && o !== d ? o : null, p, cl(+m.r || 0), ms), ms); }
    if (m.t === 'mix' && Power.MIX[m.k] && place(m.p) && ms - (d.mixAt || -1e9) > 900) { const b = list.get(m.b), of = Power.MIX[m.k].of, a = nOf(d); if (!of.some(([x, y]) => (x === a && (!b || nOf(b) === y)) || (y === a && (!b || nOf(b) === x)))) return; d.mixAt = ms; if (b && b.holo && !casts.some(c => c.from === b && ms - c.at < 1500)) cast(b, null, place(m.p), 0, ms); create(m.k, place(m.p), d, b, ms); }
    if (m.t === 'drop' || m.t === 'drag') { const o = list.get(m.to), p = place(m.p); if (o && o.st && o.st.by === d.id && o.st.does === 'pull') { if (o.holo && p) { if (m.t === 'drop') o.p = p; else o.slip = p; } if (m.t === 'drop') o.st = null; } }
    if (m.t === 'hug') { const o = list.get(m.to); if (o && o !== d) hug(d, o); }
    if (m.t === 'five') { const o = list.get(m.to); if (o && o !== d) five(d, o); }
    if (m.t === 'do' && DO[m.a]) does(d, ...DO[m.a]);
  }
  // the little buttons: [the move, how long it lasts]
  const DO = { wave: ['wave', 1800], danceA: ['danceA', 4200], jump: ['jump', 1900], snack: ['pizza', 4400], nap: ['sleep', 6000] };
  function five(a, b) { const s = side(b.p, a.p); a.p = step(b.p, s, .8 / R); a.to = b.to = null; face3(a, b.p); face3(b, a.p); does(a, 'wave', 900); does(b, 'wave', 900); sparks.push({ a, b, at: performance.now() + 220 }); }
  let sparks = [];
  function hug(a, b) { const s = side(b.p, a.p); a.p = step(b.p, s, .75 / R); a.to = b.to = null; does(a, 'love', 2400); does(b, 'love', 2400); }

  /* ---------- your own turn ---------- */
  const mine = () => list.get(me);
  function nearest(far = 14) { const d = mine(), ms = performance.now(); let best = null, low = 99; for (const o of list.values()) if (o !== d && !hidden(o, ms)) { const a = near(o.p, d.p) + (o.holo ? 1 : 0); if (a < low) { low = a; best = o; } } return low < far ? best : null; }
  const target = () => { const o = list.get(aim); return o && o !== mine() ? o : nearest(); };
  const stuck = d => { const s = state(d, performance.now()); if (s && s.hold) api.say(s.say); return s && s.hold; };
  const both = { hug: [hug, .75], five: [five, .8] }; // done with somebody else: walk up to them first
  function act(k) {
    const d = mine(), ms = performance.now(); if (!d || ms - spoke < 350) return; spoke = ms; if (stuck(d)) return;
    if (both[k]) { const o = target(); if (!o) return api.say('Walk up to somebody first.'); if (apart(o.p, d.p) * R > 1.4) { d.until = 0; d.to = step(o.p, side(o.p, d.p), both[k][1] / R); d.then = [o.id, k]; tell(); return; } both[k][0](d, o); send({ t: k, to: o.id }); return; }
    if (DO[k]) { d.then = ''; does(d, ...DO[k]); send({ t: 'do', a: k }); }
  }
  const talk = w => { const d = mine(); if (d) speak(d, w); };
  // eight ways to face. Somebody walking along the line between two keeps the one they have
  const face = (d, p) => { const s = side(d.p, p), r = cross(cam.f, cam.u), a = Math.atan2(dot(s, r), -dot(s, cam.f)) / (PI / 4), o = ((a - d.dir) % 8 + 12) % 8 - 4; if (abs(o) > .72) d.dir = (round(a) + 8) % 8; };

  /* ---------- the picture ---------- */
  const TILT = .72, shotsOf = new Map(); // drawings of a DIITO are kept, eight to a second, so a crowd stays quick
  const TALL = 1.36, keys2 = new WeakMap(), sig = l => { let k = keys2.get(l); if (!k) keys2.set(l, k = JSON.stringify(l)); return k; }; // drawn five times as big and then shrunk to fit, so a DIITO that leans or moves by less than a square stays steady
  const LOOP = { idle: [2 * PI / 2.3, 8], low: [2 * PI / 2.3, 8], glad: [2 * PI / 1.7, 16], dream: [2 * PI / 2.3, 8], walk: [2 * PI / 9, 8], wave: [2 * PI / 9, 8], claws: [2 * PI / 8, 8], danceA: [2 * PI / 6.5, 12], slash: [.44, 9], shoot: [PI / 10, 4], hurt: [.42, 4], jump: [PI / 5, 8] }; // how long each move takes to come back around, and in how many drawings
  function body(d, look, anim, dir, t) {
    const l = LOOP[anim], n = l && (list.size > 24 ? l[1] / 2 : l[1]), f = l ? floor(((t / l[0]) % 1 + 1) % 1 * n) : floor(t * 10) % 600, at = l ? f / n * l[0] + (anim === 'glad' ? 2 * l[0] : 0) : f / 10, lid = (performance.now() / 1000 + d.tick) % 4.3 < .14 ? 'shut' : 'on', g = Sprite.glitch(look.pal), k = anim + dir + '|' + f + '|' + lid + '|' + sig(look) + '|' + g; let c = shotsOf.get(k);
    if (!c) { // every drawing gets a canvas of its own that is never drawn on again
      const one = Sprite.full(look, anim, at, dir, false, lid, null, g), src = new Uint32Array(one.data.buffer), n1 = one.width, BIG = n1 > N ? 2 : 5, M = n1 * BIG, im = new ImageData(M, M), out = new Uint32Array(im.data.buffer); for (let y = 0; y < M; y++) for (let q = 0; q < M; q++) out[y * M + q] = src[floor(y / BIG) * n1 + floor(q / BIG)];
      c = document.createElement('canvas'); c.width = c.height = M; c.getContext('2d').putImageData(im, 0, 0); shotsOf.set(k, c); if (shotsOf.size > 170) shotsOf.delete(shotsOf.keys().next().value);
    } else { shotsOf.delete(k); shotsOf.set(k, c); } return c; }
  /* Friends walk around by themselves, close to their DIITO: they run rings around it, jump, dance and fall over. Only what is seen on this phone, so nothing about it is sent */
  const lone = new WeakMap(), alone = l => { let q = lone.get(l); if (!q) lone.set(l, q = { ...l, pal: 'None' }); return q; }, petShots = new Map();
  const beside = (d, a, r) => { const e = side(d.p, [.1, 1, .2]); return step(d.p, unit(add(by(e, cos(a)), cross(d.p, e), sin(a))), r / R); };
  function tag(d, dt, ms) {
    const l = d.a.look; if (!l.pal || l.pal === 'None') { d.pal = null; return; } const p = d.pal ??= { of: d, p: beside(d, rnd() * 7, .8), next: ms + rnd() * 3000, todo: [], right: 1 }; p.walk = 0; if (still) return;
    if (p.act) { if (ms < p.until) return; p.act = ''; p.next = ms + 300 + rnd() * 1500; } const far = near(p.p, d.p); if (far > 5) { p.p = beside(d, rnd() * 7, .8); p.todo = []; return; }
    if (far > 1.5) p.todo = [beside(d, rnd() * 7, .8)]; const to = p.todo[0];
    if (to) { const a = near(p.p, to), k = dt * (far > 1.3 || p.fast ? 3.6 : 1.5); p.walk = 1; if (a <= k || a < .01) { p.p = to; p.todo.shift(); if (!p.todo.length) { p.fast = 0; if (p.then) { Pals.begin(p, p.then, ms); p.then = ''; } } } else { const s = side(p.p, to), c = axes ? dot(s, axes[0]) : 0; if (abs(c) > .2) p.right = c > 0; p.p = step(p.p, s, k / R); } return; }
    if (axes) p.right = dot(add(d.p, p.p, -1), axes[0]) > 0; if (ms < p.next) return; p.next = ms + 400 + rnd() * 1800; const r = rnd(), a0 = rnd() * 7;
    if (r < .35) Pals.begin(p, Pals.any(), ms); else if (r < .65) { p.fast = 1; p.todo = Array.from({ length: 12 }, (_, i) => beside(d, a0 + i * .9, .85)); } else if (r < .8) { p.fast = 1; p.todo = [beside(d, a0, 1.3), beside(d, a0, .4)]; p.then = 'faint'; } else { p.todo = [beside(d, a0, .6 + rnd() * .7)]; p.then = Pals.any(); }
  }
  function friend(p, ms, t) {
    const d = p.of, v = see(p.p); if (v[2] < -.9 || hidden(d, ms)) return; const q = Pals.pic(p, ms), l = d.a.look, X = cx + v[0] * R * PX, Y = cy - v[1] * R * PX, lean = Math.atan2(v[0], max(v[1], -.1) + .8), big = .86 + .14 * cl(v[2] + .3);
    const f = 10, T = still ? 0 : floor((q.act || q.trick ? q.w : q.t % 1.2) * f) / f, g = Sprite.glitch(l.pal), k = [l.pal, l.palC, q.trick, q.walk, q.right, q.look, T, g].join(); let c = petShots.get(k);
    if (!c) { const n = N * Sprite.FINE, one = Sprite.solo({ pal: l.pal, palC: l.palC }, false, { ...q, t: T, w: T }); if (!one) return; const im = new ImageData(new Uint8ClampedArray(one.buffer), n, n), a = document.createElement('canvas'); a.width = a.height = n; a.getContext('2d').putImageData(im, 0, 0); c = document.createElement('canvas'); c.width = c.height = n * 2; const o = c.getContext('2d'); o.imageSmoothingEnabled = false; o.drawImage(a, 0, 0, n * 2, n * 2); petShots.set(k, c); if (petShots.size > 140) petShots.delete(petShots.keys().next().value); }
    else { petShots.delete(k); petShots.set(k, c); } const n0 = nOf(d), light = d.holo && (n0 === 0 ? '#3a3a44' : n0 === 2 ? '#9aa3b5' : Magic.fill(Magic.get(n0)));
    if (!light) { x.fillStyle = 'rgb(0 0 0/.2)'; x.beginPath(); x.ellipse(X, Y, 6, 2.5, 0, 0, 7); x.fill(); } else c = dyed(c, light, .34, 1);
    x.save(); x.translate(X, Y); x.rotate(lean); x.scale(big, big); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; if (light) x.globalAlpha = .8; const W1 = N * TALL; x.drawImage(c, -W1 / 2, (3 - N) * TALL, W1, W1); x.restore(); x.imageSmoothingEnabled = false;
  }
  let axes; const see = p => { const [r, U, D] = axes; return [dot(p, r), dot(p, U), dot(p, D)]; };
  function sphere() { // white, with a little shade made of single squares
    const r = round(R * PX), s = 2 * r + 4, c = document.createElement('canvas'); c.width = c.height = s; const q = c.getContext('2d'), im = q.createImageData(s, s), B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) { const u = (i - r - 1.5) / r, v = (j - r - 1.5) / r, d = u * u + v * v; if (d > 1.0) { if (d < (1 + 1.6 / r) ** 2) im.data.set([0, 0, 0, 255], (j * s + i) * 4); continue; } const l = cl((u * .5 + v * .62 + 1.12 - sqrt(1 - d)) * .62 - .42), k = l * 16 > B[j % 4 * 4 + i % 4] + .5 ? 206 : 255; im.data.set([k, k, k + (k < 255 ? 8 : 0), 255], (j * s + i) * 4); }
    q.putImageData(im, 0, 0); return c;
  }
  const box2 = (c, a, b, w, h) => { x.fillStyle = c; x.fillRect(round(a), round(b), round(w), round(h)); };
  // little squares with one black line around all of them together
  const squares = L => { x.fillStyle = '#000'; for (const [, a, b, z] of L) x.fillRect(round(a - z / 2) - 1, round(b - z / 2) - 1, z + 2, z + 2); for (const [c, a, b, z] of L) { x.fillStyle = c; x.fillRect(round(a - z / 2), round(b - z / 2), z, z); } };
  const RAIN = ['#ff2d3d', '#ff9d00', '#ffe600', '#19e06b', '#00c2ff', '#8a4dff', '#ff3dbb'];
  const dyes = new WeakMap(); // a drawing in another color, or as a hologram: kept as long as the drawing is
  function dyed(c, col, k, holo) {
    let m = dyes.get(c); if (!m) dyes.set(c, m = {}); const id = col + k + (holo || ''); if (m[id]) return m[id]; const o = m[id] = document.createElement('canvas'), M = o.width = o.height = c.width, q = o.getContext('2d'); q.drawImage(c, 0, 0); q.globalCompositeOperation = 'source-atop'; q.globalAlpha = k; q.fillStyle = col; q.fillRect(0, 0, M, M);
    if (holo) { q.globalCompositeOperation = 'destination-out'; q.globalAlpha = .6; const h = M / 48; for (let y = 0; y < 48; y += 3) q.fillRect(0, y * h, M, h); } return o;
  }
  const plus = (L, c, a, b, z) => { L.push([c, a - z, b, z], [c, a + z, b, z], [c, a, b - z, z], [c, a, b + z, z], [c, a, b, z]); }, heart = (L, c, a, b, z) => { for (const [i, j] of [[-1, -1], [1, -1], [-1, 0], [0, 0], [1, 0], [0, 1]]) L.push([c, a + i * z, b + j * z, z]); };
  // what a power looks like on somebody. 0, 0 is between their feet and up is less. u: seconds since, e: 0 to 1 while it comes and goes
  const ON = {
    pull(L, d, s, u) { for (const y of [-10, -18, -27]) for (let i = -4; i <= 4; i++) L.push([i % 3 ? '#ffffff' : '#c3c7d1', i * 3.2, y - 3 + i * i * .28 + sin(i + y) * .8, 2]); for (let i = 0; i < 9; i++) L.push(['#ffffff', (i - 4) * 1.3, -30 + i * 2.7, 2], ['#ffffff', (4 - i) * 1.3, -30 + i * 2.7, 2]); },
    ink(L, d, s, u, e) { for (let i = 0; i < 16; i++) { const v = min(1, u * (.4 + hash(i) * .7)); L.push(['#0c0c12', (hash(i, 2) - .5) * 25, -40 + hash(i, 4) * 26 + v * 14, 3 + floor(hash(i, 5) * 2)]); } for (let i = 0; i < 13; i++) L.push(['#0c0c12', (i - 6) * 2.7 * e, 1 + (i % 3) * 2 - 1, 4]); if (d.dir < 2 || d.dir > 6) { const k = (u + d.tick) % 2.6 < .14 ? 1 : 3; for (const a of [-6, 5]) L.push(['#ffffff', a, -28, k], ['#ffffff', a, -28 + k - 1, k]); } },
    float(L, d, s, u) { for (let i = 0; i < 9; i++) L.push([i % 3 ? '#ffffff' : '#d9dde6', (i - 4) * 4, 5 + sin(i * 1.7 + u * 2) * 1.4 - (i % 2) * 3, 10 - abs(i - 4)]); for (let i = 0; i < 5; i++) L.push(['#ffffff', (i - 2) * 5, 6, 7]); },
    heal(L, d, s, u) { for (let i = 0; i < 5; i++) { const v = (u * .8 + i / 5) % 1; heart(L, i % 2 ? '#ff2d3d' : '#ff6b78', (hash(i) - .5) * 30, -8 - v * 44, v > .8 ? 1 : 2); } },
    hop(L, d, s, u) { for (let i = 0; i < 12; i++) { const v = (u * 2.2 + hash(i)) % 1, a = i * 2.4; L.push([i % 2 ? '#ffd60a' : '#ffffff', cos(a) * v * 26, -20 + sin(a) * v * 24, v > .6 ? 2 : 3]); } },
    slip(L, d, s, u) { for (let i = 0; i < 9; i++) { const v = min(1, u * 1.6), a = i / 8 * PI; if (v < 1) L.push([i % 2 ? '#5aa2ff' : '#d6f6ff', cos(a) * v * 26, -sin(a) * v * 24 + v * v * 14, 3]); } },
    panic(L, d, s, u) { const C = s.n === 19 ? ['#ff4c00', '#a3121f', '#ffd60a'] : ['#ff5a00', '#ffb400', '#ffd60a']; for (let i = 0; i < 13; i++) { const v = (u * 1.9 + hash(i)) % 1; L.push([C[i % 3], (hash(i, 2) - .5) * 24, -14 - hash(i, 3) * 22 - v * 18, v > .6 ? 2 : 4]); } },
    vine(L, d, s, u, e) { const n = floor(34 * min(1, u * 2.4)); for (let i = 0; i < n; i++) { const a = i * .42, y = -2 - i * 1.05; if (cos(a) < -.15) continue; L.push([i % 4 ? '#0b7a38' : '#19c95b', sin(a) * 13, y + cos(a) * 1.5, 3]); if (i % 5 === 2) L.push(['#19c95b', sin(a) * 13 + 3, y - 3, 4]); if (i % 11 === 6) L.push(['#ff80d0', sin(a) * 13, y - 4, 4]); } },
    dance(L, d, s, u) { for (let i = 0; i < 4; i++) { const v = (u * .7 + i / 4) % 1, X = (i % 2 ? 1 : -1) * (15 + sin(v * 9) * 3), Y = -22 - v * 28, c = RAIN[(i * 2 + 1) % 7]; L.push([c, X, Y, 4], [c, X + 2, Y - 3, 2], [c, X + 2, Y - 5, 2], [c, X + 2, Y - 7, 2], [c, X + 4, Y - 7, 2]); } },
    statue(L, d, s, u) { if (s.n === 16) { const v = (u * .9) % 1.6; if (v < 1) plus(L, '#ffffff', 9 - v * 16, -34 + v * 24, 2); } else for (let i = 0; i < 6; i++) L.push(['#93361a', (hash(i) - .5) * 20, -8 - hash(i, 3) * 28, 2]); },
    slow(L, d, s, u) { const C = Stuff.shades(s.n); for (let i = 0; i < 15; i++) { const v = (u * .3 + hash(i)) % 1; L.push([C[i % 4], (hash(i, 2) - .5) * 24, -34 + hash(i, 4) * 14 + v * 22, 4 - floor(v * 2)]); } for (let i = 0; i < 9; i++) L.push([C[i % 4], (i - 4) * 3.4, 1 + i % 2 * 2, 4]); },
    size(L, d, s, u) { const C = Stuff.shades(12); for (let i = 0; i < 7; i++) { const v = (u * .6 + hash(i)) % 1; L.push([C[i % 4], (hash(i, 2) - .5) * 26, -6 - v * 44, 2 + i % 3]); } },
    sink(L, d, s, u, e) { for (let i = 0; i < 26; i++) { const a = hash(i) * 2 - 1; L.push([['#ffc400', '#ecc98a', '#c99b55'][i % 3], a * 20 * e, 1 - (1 - a * a) * 5 * hash(i, 2) + hash(i, 5) * 5, 4]); } },
    zap(L, d, s, u) { const f = floor(u * 11); for (let k = 0; k < 3; k++) { let X = (hash(f, k) - .5) * 30, Y = -44 + hash(f, k + 5) * 20; for (let i = 0; i < 6; i++) { L.push([i % 2 ? '#ffffff' : '#00ffff', X, Y, 2]); X += (hash(f + i, k) - .5) * 9; Y += 3; } } },
    mirror(L, d, s, u) { for (let i = 0; i < 9; i++) { const a = u * 4 + i * .55; L.push([i % 2 ? '#ff00ff' : '#ff9dff', cos(a) * (4 + i * 1.3), -44 + sin(a) * (2 + i * .5), 3]); } },
    dizzy(L, d, s, u) { for (let i = 0; i < 6; i++) { const a = u * 4 + i * 1.05; L.push([i % 2 ? '#62c22b' : '#275b0a', cos(a) * 15, -48 + sin(a) * 4, 3]); const v = (u * .7 + i / 6) % 1; L.push(['#b6f27c', (hash(i) - .5) * 22, -10 - v * 30, v > .7 ? 2 : 3]); } },
    roll(L, d, s, u) { for (let i = 0; i < 30; i++) { const a = i * 2.4, r = sqrt(i / 30) * 21; if (r < 7) continue; L.push([i % 4 ? '#ffffff' : '#d9e6f7', cos(a) * r, -20 + sin(a) * r, 7]); } },
    leash(L, d, s, u) { for (let i = 0; i < 9; i++) L.push([i % 3 ? '#ff80d0' : '#ff3dbb', (i - 4) * 3.2, 1 + (i % 2) * 2, 5]); for (let i = 0; i < 5; i++) L.push(['#ff80d0', (hash(i) - .5) * 20, -10 - hash(i, 3) * 22, 4]); },
    bones(L, d) { if (d.dir > 2 && d.dir < 6) return; const B = '#f4f6fb', r = (a, b, w, h) => { x.fillStyle = B; x.fillRect(a, b, w, h); }; r(-7, -37, 14, 9); r(-5, -28, 10, 3); x.fillStyle = '#07070c'; x.fillRect(-5, -34, 3, 4); x.fillRect(2, -34, 3, 4); x.fillRect(-1, -30, 2, 2); for (let i = -3; i < 4; i += 2) x.fillRect(i, -27, 1, 2); r(-1, -24, 2, 13); for (const [y, w] of [[-22, 7], [-19, 7], [-16, 5]]) r(-w, y, w * 2, 1.5); r(-5, -12, 10, 3); r(-5, -9, 2, 8); r(3, -9, 2, 8); r(-11, -22, 2, 9); r(9, -22, 2, 9); },
    fence(L, d, s, u, e) { for (let i = -2; i <= 2; i++) for (let j = 0; j < 8; j++) L.push([(i + j) % 3 ? '#a5723f' : '#7a4a22', i * 7.5, 3 - j * 3.2 + (1 - e) * 26, j === 7 ? 3 : 5]); for (const y of [-6, -16]) for (let i = -8; i <= 8; i++) L.push(['#7a4a22', i * 2.2, y + (1 - e) * 26, 3]); },
    fast(L, d, s, u) { for (let i = 0; i < 9; i++) { const v = (u * 1.5 + hash(i)) % 1; L.push([i % 2 ? '#ff7a1a' : '#ffd60a', (hash(i, 2) - .5) * 28 + sin(v * 9 + i) * 3, -v * 48, 2]); } },
    ice(L, d, s, u, e) { x.fillStyle = 'rgb(160 222 255/.5)'; x.fillRect(-17, -47, 34, 50); x.fillStyle = 'rgb(255 255 255/.75)'; x.fillRect(-13, -43, 3, 16); x.fillRect(-9, -43, 3, 7); x.fillRect(9, -12, 3, 9); for (let i = 0; i < 12; i++) L.push([i % 3 ? '#8fe3ff' : '#ffffff', -17 + (i < 6 ? 0 : 34), -44 + (i % 6) * 9, 4]); for (let i = 0; i < 8; i++) L.push([i % 3 ? '#ffffff' : '#8fe3ff', -15 + i * 4.3, -47, 5], [i % 2 ? '#8fe3ff' : '#d6f6ff', -15 + i * 4.3, 3, 4]); },
    glam(L, d, s, u) { for (let i = 0; i < 6; i++) { const v = (u * .9 + i / 6) % 1, k = floor(u * .9 + i / 6); if (v < .7) plus(L, ['#ff80fe', '#ffffff', '#ffd60a'][i % 3], (hash(i, k) - .5) * 36, -4 - hash(k, i) * 46, v < .15 || v > .5 ? 1 : 2); } },
    hide(L, d, s, u) { for (let i = 0; i < 12; i++) L.push([['#8d919c', '#5b5f6b', '#a9adb8'][i % 3], (hash(i) - .5) * 30 + sin(u * 1.3 + i) * 4, -4 - hash(i, 4) * 40 + cos(u + i * 2) * 3, 5 + i % 4 * 2]); },
  };
  function person(d, ms, t) {
    const v = see(d.p); if (v[2] < -.9) return; const X = cx + v[0] * R * PX, Y = cy - v[1] * R * PX, lean = Math.atan2(v[0], max(v[1], -.1) + .8), big = .86 + .14 * cl(v[2] + .3), s = state(d, ms), u = s ? (ms - s.at) / 1000 : 0, e = s ? cl(min(u * 5, (s.till - ms) / 220)) : 0, k = s ? s.does : '', swap = d.swap && ms - d.swap < 700 ? 1 - (ms - d.swap) / 700 : 0;
    const acts = ms < d.until, anim = k === 'ink' || k === 'ice' || k === 'statue' ? 'still' : ms < d.shot ? 'shoot' : acts ? d.act : d.to ? 'walk' : d.holo ? 'still' : 'idle', T = anim === 'walk' ? (d.gone || 0) * .52 : anim === 'still' ? 0 : t + d.tick;
    if (d.id === aim) { x.strokeStyle = '#000'; x.lineWidth = 2; x.setLineDash([4, 3]); x.lineDashOffset = -t * 12; x.beginPath(); x.ellipse(X, Y, 19, 9, 0, 0, 7); x.stroke(); x.setLineDash([]); }
    const n = nOf(d), light = d.holo && (n === 0 ? '#3a3a44' : n === 2 ? '#9aa3b5' : Magic.fill(Magic.get(n)));
    if (light) { const L = []; for (let i = 0; i < 10; i++) { const a = i * PI / 5 + t * .7; x.fillStyle = light; x.globalAlpha = i % 2 ? .9 : .45; x.fillRect(round(X + cos(a) * 14) - 1, round(Y + sin(a) * 6) - 1, 3, 2); } x.globalAlpha = 1; }
    else { x.fillStyle = d.id === me ? 'rgb(0 0 0/.42)' : 'rgb(0 0 0/.2)'; x.beginPath(); x.ellipse(X, Y, 11, 4.5, 0, 0, 7); x.fill(); }
    let rise = 0, spin = 0, zoom = 1, jit = 0; if (k === 'float') rise = 24 * e + sin(t * 2.6) * 2; if (k === 'bounce') rise = 52 * abs(sin(u / 1.3 * PI * 1.5)) * (u > .87 ? .35 : 1); if (k === 'slip') spin = (s.r < .5 ? 1 : -1) * 1.5 * e; if (k === 'size') zoom = 1 + (s.r < .5 ? -.5 : .75) * e; if (k === 'roll') spin = (s.r < .5 ? 1 : -1) * min(1, u / 1.4) ** .7 * PI * 4; if (k === 'dizzy') spin = sin(t * 5) * .16; if (k === 'zap') jit = floor(u * 16) % 2 ? 1.6 : -1.6; if (k === 'slip') rise = 5 * e;
    let c = body(d, alone(d.a.look), anim, d.dir, T); if (s && s.dye) c = dyed(c, ...s.dye); if (light) c = dyed(c, light, .34, 1);
    x.save(); x.translate(X, Y); x.rotate(lean); x.scale(big * zoom, big * zoom); x.translate(jit, -rise); if (spin) { const h = k === 'roll' ? -20 : 0; x.translate(0, h); x.rotate(spin); x.translate(0, -h); } if (k === 'sink') { x.beginPath(); x.rect(-60, -90, 120, 92); x.clip(); x.translate(0, 21 * e); }
    x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; const A = -N / 2 * TALL, B = (3 - N) * TALL, S = N * TALL, g = floor(ms / 85), torn = swap > 0 || (light && !still && hash(floor(g / 3), d.tick) > .86); x.globalAlpha = k === 'hide' ? 1 - (d.id === me ? .6 : .97) * e : light ? .74 + .1 * sin(t * 3 + d.tick) - (hash(g, d.tick) > .95 ? .3 : 0) : 1;
    if (torn) { const M = c.width, h = M / 8; for (let i = 0; i < 8; i++) { const o = (hash(g + i, d.tick) - .5) * (hash(i, g) > .45 ? 15 : 2) * (swap ? .5 + swap * 1.6 : 1); x.drawImage(c, 0, i * h, M, h, A + o, B + i * S / 8, S, S / 8); } } else x.drawImage(c, A, B, S, S);
    x.imageSmoothingEnabled = false; x.globalAlpha = 1; if (k === 'sink') x.translate(0, -21 * e); if (api.aura && !light && k !== 'hide') Aura.draw(x, api.aura(d.a), t + d.tick);
    if (ms < (d.crown || 0)) { const a = Power.art('crown'); x.drawImage(a, -a.width * .4, -53 - (d.a.look.hat && d.a.look.hat !== 'None' ? 6 : 0), a.width * .8, a.height * .8); }
    if (s && ON[k]) { const L = []; ON[k](L, d, s, u, e, t); if (L.length) squares(L); }
    if (torn) { const L = []; for (let i = 0; i < (swap ? 16 : 5); i++) L.push([swap ? RAIN[(i + g) % 7] : light, (hash(i, g) - .5) * 40, -hash(g, i) * 48, 2 + i % 2]); if (swap) squares(L); else for (const [q, a, b, z] of L) { x.fillStyle = q; x.fillRect(a, b, z * 2, 1.5); } }
    x.restore(); d.at = [X, Y - rise * big * cos(lean) * (k === 'float' ? 1 : 0), lean, big * zoom];
  }
  // what is on the ground: something a shot left behind, or something two shots made
  function thing(q, ms, t) {
    const v = see(q.p); if (v[2] < -.5 || ms < q.at) return; const X = cx + v[0] * R * PX, Y = cy - v[1] * R * PX, a = (ms - q.at) / 1000, left = (q.till - ms) / 1000, e = min(1, a * 4, left * 1.5), lean = Math.atan2(v[0], max(v[1], -.1) + .8), M = q.patch ? null : Power.MIX[q.k], L = [], pic = M && M.as === 'art' && Power.art(q.k); if (left < 2.5 && floor(left * 7) % 3 === 0) return;
    x.save(); x.translate(X, Y); if (!flat(q)) x.rotate(lean);
    if (flat(q)) { const C = q.patch ? Stuff.shades(q.n) : Power.FLOOR[q.k], w = q.patch ? 14 : 22, n = q.patch ? 24 : 44; for (let i = 0; i < n; i++) { const b = i * 2.4, r = sqrt(i / n) * w * e; L.push([C[floor(hash(i, 3) * C.length)], cos(b) * r, sin(b) * r * .5, q.patch ? 4 : 5]); } squares(L); L.length = 0; if (q.n === 7 || q.n === 19) for (let i = 0; i < 6; i++) { const u = (a * 1.4 + hash(i)) % 1; L.push([i % 2 ? '#ffd60a' : '#ff5a00', (hash(i, 2) - .5) * 20, -u * 13, u > .6 ? 2 : 3]); } if (q.k === 'ice') plus(L, '#ffffff', sin(a) * 9, cos(a * .7) * 4, 1); }
    else if (pic) { const z = e < 1 ? e * (1 + sin(e * PI) * .35) : 1; x.fillStyle = 'rgb(0 0 0/.2)'; x.beginPath(); x.ellipse(0, 0, pic.width * .45, 4.5, 0, 0, 7); x.fill(); x.drawImage(pic, round(-pic.width / 2 * z), round(-pic.height * z + 3), round(pic.width * z), round(pic.height * z)); if (q.k === 'campfire') for (let i = 0; i < 6; i++) { const u = (a * .9 + hash(i)) % 1; L.push([i % 2 ? '#ffd60a' : '#ff5a00', (hash(i, 2) - .5) * 14, -20 - u * 24, u > .6 ? 1 : 2]); } if (q.k === 'disco ball') for (let i = 0; i < 8; i++) { const b = a * 1.3 + i * PI / 4; L.push([RAIN[i % 7], cos(b) * 30, -14 + sin(b) * 20, 3]); } if (q.k === 'wifi' || q.k === 'tv') for (let i = 0; i < 9; i++) { const u = (a * .8) % 1, b = PI + i * PI / 8; L.push([RAIN[4], cos(b) * (16 + u * 16), -22 + sin(b) * (10 + u * 14), u > .7 ? 1 : 2]); } }
    else { const C = Power.SKY[q.k] || RAIN; if (q.k === 'glitter') for (let i = 0; i < 12; i++) { const u = (a * .7 + hash(i)) % 1, k = floor(a * .7 + hash(i)); plus(L, ['#ff80fe', '#ffd60a', '#ffffff', '#8fe3ff'][i % 4], (hash(i, k) - .5) * 54, -4 - hash(k, i) * 50, u < .2 || u > .7 ? 1 : 2); }
      else if (q.k === 'boom' || q.k === 'fireworks') for (let b = 0; b < 3; b++) { const u = (a * .75 + b / 3) % 1, k = floor(a * .75 + b / 3), px = (hash(b, k) - .5) * 40, py = q.k === 'boom' ? -14 : -40 - hash(k, b) * 26; for (let i = 0; i < 12; i++) { const w = i * PI / 6; L.push([RAIN[(i + b + k) % 7], px + cos(w) * u * 24, py + sin(w) * u * 22 + u * u * 8, u > .65 ? 1 : 3]); } }
      else if (q.k === 'steam' || q.k === 'fog') for (let i = 0; i < 16; i++) { const u = (a * (q.k === 'fog' ? .1 : .4) + hash(i)) % 1; L.push([C[i % 2], (hash(i, 2) - .5) * (q.k === 'fog' ? 60 : 26 + u * 22) + sin(a + i) * 3, q.k === 'fog' ? -4 - hash(i, 5) * 26 : -u * 58, max(2, round((q.k === 'fog' ? 11 : 9) * sin(PI * u) * e))]); }
      else { for (let i = 0; i < 9; i++) { const u = (a * 1.3 + hash(i)) % 1; L.push([q.k === 'snowfall' ? '#ffffff' : '#5aa2ff', (hash(i, 2) - .5) * 40 + (q.k === 'snowfall' ? sin(a * 2 + i) * 4 : 0), -54 + u * 54, q.k === 'snowfall' ? 3 : 2]); } for (let i = 0; i < 11; i++) L.push([C[i % 2], (i - 5) * 4.6 * e, -60 + sin(i * 1.9 + a) * 2 - (2 - abs(i - 5) * .4) * 2, 10 - abs(i - 5)]); if (q.k === 'storm' && a % 1.6 < .35) { let b = 0; for (let i = 0; i < 14; i++) { b += (hash(i, floor(a / 1.6)) - .5) * 9; L.push([i % 2 ? '#ffffff' : '#ffd60a', b, -52 + i * 4, 3]); } } } }
    if (L.length) squares(L); x.restore(); q.at2 = [X, Y];
  }
  function title(q, ms) { // its name, for a moment
    const a = ms - q.at; if (q.patch || a < 0 || a > 2300 || !q.at2) return; const f = max(24, 21 * Z * .85), X = q.at2[0] * Z, Y = max(f * 2.4, (q.at2[1] - 48 - min(1, a / 300) * 12) * Z), s = q.k.toUpperCase() + '!'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.font = `400 ${round(f)}px "Jersey 10", monospace`; const w = x.measureText(s).width, X2 = max(w / 2 + 6, min(W - w / 2 - 6, X)), o = max(2, round(Z)); x.fillStyle = '#000'; for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [-1, 1], [1, -1]]) x.fillText(s, X2 + i * o, Y + j * o); x.fillStyle = RAIN[floor(a / 110) % 7]; x.fillText(s, X2, Y);
  }
  const spot = (d, a, b) => { const [X, Y, l, k] = d.at; return [X + (a * cos(l) - b * sin(l)) * k, Y + (a * sin(l) + b * cos(l)) * k]; }; // a place on somebody, 0,0 is between the feet
  // a line of squares from one place to another. to: how much of it is out already, off: how much of it is gone again
  function string(L, A, B, S, n, to, off, t, slack) { const l = hypot(B[0] - A[0], B[1] - A[1]) || 1, C = Stuff.shades(n), m = min(70, floor(l / max(2, S.z * .85))); for (let i = 0; i <= m; i++) { const u = i / m; if (u > to || u < off) continue; const w = sin(u * PI) * (sin(u * 11 + t * 9) * (S.wob || 0)), g = sin(u * PI) * slack, a = A[0] + (B[0] - A[0]) * u - (B[1] - A[1]) / l * w, b = A[1] + (B[1] - A[1]) * u + (B[0] - A[0]) / l * w + g; L.push([C[i % 4], a, b, n === 2 || n === 11 ? S.z + (i % 5 === 0 ? 2 : 0) : S.z]); if (n === 8 && i % 4 === 1) L.push(['#19c95b', a, b + (i % 8 === 1 ? -4 : 4), 4]); if ((n === 11 || n === 2) && i % 7 === 3) L.push([C[1], a, b + 4 + (t * 22 + i * 5) % 9, 3]); } }
  const spotOf = p => { const v = see(p); return [cx + v[0] * R * PX, cy - v[1] * R * PX]; };
  function powers(ms, t) {
    const L = []; for (const d of list.values()) { const s = state(d, ms), o = s && list.get(s.by); if (!d.at || see(d.p)[2] < -.15) continue; if (s && o && o.at && (s.does === 'pull' || s.does === 'yank') && see(o.p)[2] > -.15) string(L, spot(o, 8, -16), spot(d, 0, -20), T[s.n], s.n, 1, 0, t, s.does === 'pull' ? max(0, 13 - near(d.p, o.p) * 9) : 0); if (s && s.does === 'leash') string(L, spotOf(s.p), spot(d, 0, -3), { z: 4 }, 18, 1, 0, t, 0); }
    for (const c of casts) {
      if (!c.from.at || see(c.from.p)[2] < -.15 || see(goal(c))[2] < -.15 || (c.to && !c.to.at)) continue; const S = T[c.n], a = ms - c.at, A = c.chain ? spot(c.from, 0, -20) : spot(c.from, ...HANDS[c.from.dir]), B = c.to ? spot(c.to, 0, -20) : spotOf(c.p), u = min(1, a / FLY), C = Stuff.shades(c.n), l = hypot(B[0] - A[0], B[1] - A[1]) || 1, after = max(0, a - FLY) / 480; if (!c.to) B[1] -= 5;
      if (S.fly === 'string') { if (!(c.hit && c.to && !c.off && (S.does === 'pull' || S.does === 'yank')) && after < 1) string(L, A, B, S, c.n, u, after, t, 0); }
      else if (S.fly === 'spray') for (let i = 0; i < 34; i++) { const v = (a - i * 15) / (FLY - 60); if (v < 0 || v > 1) continue; const h = hash(i, 2) - .5, j = S.jag ? (floor(v * 7 + i) % 2 ? 1 : -1) * S.jag : 0, w = (sin(v * 9 + i) * (S.wob || 0) + j) * sin(v * PI); L.push([C[i % 4], A[0] + (B[0] + h * 17 - A[0]) * v - (B[1] - A[1]) / l * w, A[1] + (B[1] + (hash(i, 7) - .5) * 24 - A[1]) * v + (B[0] - A[0]) / l * w - sin(v * PI) * (S.arc || 0), S.z + (i % 5 === 0 ? 1 : 0)]); }
      else if (S.fly === 'bolt') { if (a < FLY + 260) for (let k = 0; k < 2; k++) { const f = floor(ms / 70) + k * 9, m = 7, J = Array.from({ length: m + 1 }, (_, i) => { const w = i % m ? (hash(f, i) - .5) * 22 : 0; return [A[0] + (B[0] - A[0]) * i / m - (B[1] - A[1]) / l * w, A[1] + (B[1] - A[1]) * i / m + (B[0] - A[0]) / l * w]; }); for (let i = 0; i < m * u; i++) for (let q = 0; q < 5; q++) L.push([k ? '#ffffff' : C[0], J[i][0] + (J[i + 1][0] - J[i][0]) * q / 5, J[i][1] + (J[i + 1][1] - J[i][1]) * q / 5, k ? 2 : 3]); } }
      else if (S.fly === 'rings') for (let k = 0; k < 5; k++) { const v = (a - k * 90) / FLY; if (v < 0 || v > 1) continue; const r = 3 + v * 15; for (let i = 0; i < 14; i++) { const w = i * PI / 7; L.push([C[(i + k) % 4], A[0] + (B[0] - A[0]) * v + cos(w) * r, A[1] + (B[1] - A[1]) * v + sin(w) * r * .8, 2]); } }
      else if (S.fly === 'beam') { if (a < FLY + 340) for (let k = -1; k < 2; k++) for (let i = 0; i < l * u / 3; i++) { const q = i * 3 / l, w = k * (2 + q * 9); L.push([k ? C[2] : '#ffffff', A[0] + (B[0] - A[0]) * q - (B[1] - A[1]) / l * w, A[1] + (B[1] - A[1]) * q + (B[0] - A[0]) / l * w, k ? 2 : 3]); } }
      else if (a < FLY) for (let i = 0; i < 9; i++) { const v = max(0, u - (i > 4 ? (i - 4) * .05 : 0)), w = t * 14 + i * 1.6, r = i > 4 ? 1 : i ? S.z * .5 : 0; L.push([C[i % 4], A[0] + (B[0] - A[0]) * v + cos(w) * r, A[1] + (B[1] - A[1]) * v + sin(w) * r - sin(v * PI) * S.arc, i > 4 ? max(2, S.z - i) : S.z]); }
      if (a > FLY && a < FLY + 320 && !c.chain) { const v = (a - FLY) / 320; for (let i = 0; i < 9; i++) { const w = i * .7 + c.r * 9; L.push([C[i % 4], B[0] + cos(w) * v * 24, B[1] + sin(w) * v * 20 + v * v * 8, v > .6 ? 2 : 4]); } }
    }
    bits = bits.filter(b => { const u = (ms - b.at) / 800; if (u >= 1) return false; if (see(b.p)[2] < -.1) return true; const [X, Y] = spotOf(b.p); L.push([b.c, X + b.x * u * 34, Y - 12 - b.y * 40 * u + 52 * u * u, u > .7 ? max(1, b.z - 1) : b.z]); return true; });
    if (L.length) squares(L);
  }
  let signs = [];
  function label(d, ms) {
    const v = see(d.p); if (v[2] < -.6 || !d.at || (d.id !== me && hidden(d, ms))) return; const [X, Y, lean, big] = d.at, h = (50 + (d.a.look.halo2 ? 15 : d.a.look.halo ? 9 : 0)) * big * Z, px = X * Z + sin(lean) * h, py = Y * Z - cos(lean) * h, f = max(16, round(W / Z < 200 ? 16 : 17)) * (Z / 1.5) * .8, talk = ms < d.sayTo && d.say, name = d.id === aim || d.id === me || (d.holo ? v[2] > .45 && list.size < 26 : list.size < 40);
    x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.font = `400 ${f}px "Jersey 15", "Jersey 10", monospace`; let y = max(f * 1.4, py - 4 * Z);
    const plate = (s, a, b, c, g) => { const w = x.measureText(s).width + f * .7, l = max(2, min(W - w - 2, a - w / 2)); for (let i = 0; i < 6 && signs.some(q => abs(q[0] - l - w / 2) < (q[1] + w) / 2 + 4 && abs(q[2] - b) < f * 1.6); i++) b = max(f * 1.2, b - f * .8); signs.push([l + w / 2, w, b]); y = b; const e = max(1, round(Z * .8)); x.fillStyle = c; x.fillRect(round(l) - e, round(b - f * 1.02) - e, round(w) + 2 * e, round(f * 1.32) + 2 * e); x.fillStyle = g; x.fillRect(round(l), round(b - f * 1.02), round(w), round(f * 1.32)); x.fillStyle = c; x.fillText(s, l + w / 2, b); };
    if (name) { x.globalAlpha = d.holo && d.id !== aim ? .5 : 1; plate(api.name(d.a).toUpperCase(), px, y, d.id === me ? '#ffffff' : '#000000', d.id === me ? '#000000' : '#ffffff'); x.globalAlpha = 1; y -= f * 1.75; } if (talk) bubble(d.say.toUpperCase(), px, max(f * 1.6, y), f);
  }

  // words in a white box with a little tail, up to four lines
  function bubble(t, a, b, f) {
    const most = min(W * .74, f * 13), L = ['']; for (let w of t.split(' ')) { while (x.measureText(w).width > most) { let n = w.length; while (n > 1 && x.measureText(w.slice(0, n)).width > most) n--; if (L[L.length - 1]) L.push(''); L[L.length - 1] = w.slice(0, n); w = w.slice(n); L.push(''); } const l = L[L.length - 1], q = l ? l + ' ' + w : w; if (x.measureText(q).width <= most) L[L.length - 1] = q; else L.push(w); }
    const K = L.filter(Boolean).slice(0, 5), lh = f * 1.12, w = max(...K.map(q => x.measureText(q).width)) + f * 1.1, h = K.length * lh + f * .6, l = max(4, min(W - w - 4, a - w / 2)), e = round(Z * 1.4); let y = b + f * .1; for (let i = 0; i < 12 && signs.some(q => abs(q[0] - l - w / 2) < (q[1] + w) / 2 + 4 && q[2] > y - h - 4 && q[2] - (q[3] || f) - 4 < y); i++) y -= f * .6; y = max(h + f * .5, y); signs.push([l + w / 2, w, y, h]);
    x.fillStyle = '#000'; x.fillRect(round(l) - e, round(y - h) - e, round(w) + 2 * e, round(h) + 2 * e); x.fillStyle = '#fff'; x.fillRect(round(l), round(y - h), round(w), round(h)); const p = max(l + f * .4, min(l + w - f * .8, a)); for (let i = 0; i < 4; i++) { const z = (4 - i) * e; x.fillStyle = '#000'; x.fillRect(round(p - z / 2) - e, round(y) + i * e + (i ? e : 0), round(z) + 2 * e, e); x.fillStyle = '#fff'; x.fillRect(round(p - z / 2), round(y) + i * e, round(z), e); }
    x.fillStyle = '#000'; K.forEach((q, i) => x.fillText(q, l + w / 2, y - h + f * .3 + lh * i + f * .86));
  }

  function move(d, dt, ms) {
    const s = state(d, ms), go = 2.5 * (s && s.pace || 1);
    if (d.slip) { const a = apart(d.p, d.slip), k = dt * 5 / R; if (d.to || a <= k) { if (!d.to) d.p = d.slip; d.slip = null; } else d.p = step(d.p, side(d.p, d.slip), k); }
    if (s) {
      const o = list.get(s.by);
      if (s.does === 'pull' || s.does === 'yank') { if (!o) d.st = null; else { const far = s.does === 'pull' ? 1.35 : .9, a = near(d.p, o.p); if (a > far) { d.p = step(d.p, side(d.p, o.p), min(a - far, dt * (far > 1 ? 4.6 : 9)) / R); if (ms - dragAt > 450) { if (d.id === me) { dragAt = ms; tell(); } else if (d.holo && s.by === me) { dragAt = ms; send({ t: 'drag', to: d.id, p: r3(d.p) }); } } } } }
      if (s.does === 'roll') { const u = (ms - s.at) / 1100; if (u < 1) d.p = step(d.p, side(d.p, s.from), -dt * 4.5 * (1 - u) / R); }
      if (s.does === 'leash') { const a = near(d.p, s.p); if (a > 1.7) { s.back = 1; d.to = null; } if (s.back) { if (a < .15) s.back = 0; else d.p = step(d.p, side(d.p, s.p), min(a, dt * 9) / R); return; } }
      if (s.does === 'panic' && !d.to && (d.id === me || d.holo)) { s.i = (s.i || 0) + 1; const a = s.r * 97 + s.i * 2.4, e = side(d.p, [.1, 1, .2]); d.to = step(d.p, unit(add(by(e, cos(a)), cross(d.p, e), sin(a))), 1.4 / R); if (d.id === me) tell(); }
      if (s.hold) { d.to = null; return; }
    }
    if (ms < d.until || ms < d.shot) return;
    if (d.id === me && (keys.x || keys.y)) { const r = cross(cam.f, cam.u), w = unit(add(by(r, keys.x || 0), cam.f, keys.y || 0)); d.to = turned(d, step(d.p, side(d.p, add(d.p, w)), .5)); d.key2 = 1; } else if (d.key2 && d.id === me) { d.key2 = 0; d.to = null; tell(); }
    if (d.to) { const a = apart(d.p, d.to), k = dt * go / R; face(d, d.to); if (a <= k) { d.p = d.to; d.to = null; d.dir = 0; if (d.then) { const [id, k] = d.then, o = list.get(id); d.then = ''; if (o && near(o.p, d.p) < 2.2) { both[k][0](d, o); send({ t: k, to: id }); } } } else { const w = side(d.p, d.to); d.p = step(d.p, w, k); if (s && s.does === 'dizzy') d.p = step(d.p, cross(d.p, w), sin(ms / 190) * dt * 2.2 / R); d.gone = (d.gone || 0) + k * R; } return; }
  }
  function frame(ms) {
    if (!on) return; requestAnimationFrame(frame); if (document.hidden || ms - last < (still ? 90 : 12)) return; const dt = min(.1, (ms - last) / 1000); last = ms; const t = ms / 1000, dpr = min(devicePixelRatio || 1, 3), b = cv.getBoundingClientRect(); if (!b.width) return;
    const w = round(b.width * dpr), h = round(b.height * dpr); Z = max(.95, min(b.width / (min(R, 4.2) * 2 * PX + 34), b.height / (min(R, 4.2) * 2 * PX + 84), 2.6)) * dpr; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } W = w; H = h;
    for (const d of list.values()) { move(d, dt, ms); tag(d, dt, ms); } happen(ms); const d = mine(); if (!d) return; charge(d, ms); if (ms - toldAt > 20000) tell();
    // the view follows you, unless your finger is turning the sphere
    if (!drag && ms > loose) { const a = apart(cam.u, d.p); if (a > .002) { const s = side(cam.u, d.p), u = step(cam.u, s, a * min(1, dt * 4)); cam.u = u; } } cam.f = side(cam.u, add(cam.u, cam.f));
    const r = cross(cam.f, cam.u); axes = [r, add(by(cam.u, cos(TILT)), cam.f, sin(TILT)), add(by(cam.u, sin(TILT)), cam.f, -cos(TILT))];
    const sw = W / Z, sh = H / Z, RR = R * PX, fits = cl((RR * 2 / min(sw, sh - 40) - .85) / .5), follow = sh * .56 + RR * cos(TILT); cx = sw / 2; cy = mix(max(sh - RR - 12, sh / 2 + 24), follow, fits * fits * (3 - 2 * fits));
    // on a short phone the sphere sinks a little, so your name never sits on the title
    const you = list.get(me), top = cv.clientWidth ? 60 * sw / cv.clientWidth : 0; if (you) cy = max(cy, top + 86 + (you.a.look.halo2 ? 15 : you.a.look.halo ? 9 : 0) + RR * cos(TILT));
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H); x.imageSmoothingEnabled = false; x.setTransform(Z, 0, 0, Z, 0, 0);
    
    const L = [...list.values(), ...things, ...[...list.values()].flatMap(d => d.pal ? [d.pal] : [])].map(q => [see(q.p)[2], q]).sort((a, c) => a[0] - c[0]).slice(-190), show = q => q.of ? friend(q, ms, t) : q.in ? thing(q, ms, t) : person(q, ms, t); for (const [z, q] of L) if (z < 0 && !flat(q)) show(q);
    ball ??= sphere(); x.drawImage(ball, cx - ball.width / 2, cy - ball.height / 2);
    x.fillStyle = '#b9b9c2'; for (const p of dots) { const v = see(p); if (v[2] > .08) x.fillRect(cx + v[0] * RR, cy - v[1] * RR, 1.5, 1 + v[2]); }
    for (const [z, q] of L) if (z >= 0 && flat(q)) show(q); for (const [z, q] of L) if (z >= 0 && !flat(q)) show(q); powers(ms, t);
    sparks = sparks.filter(q => { const u = (ms - q.at) / 420; if (u < 0) return true; if (u >= 1 || !q.a.at || !q.b.at) return false; const X = (q.a.at[0] + q.b.at[0]) / 2, Y = (q.a.at[1] + q.b.at[1]) / 2 - 30; for (let i = 0; i < 9; i++) { const w = i * .7, z = 4 + u * 18; box2('#000', X + sin(w) * z - 2, Y + cos(w) * z - 2, 5, 5); box2(RAIN[i % 7], X + sin(w) * z - 1, Y + cos(w) * z - 1, 3, 3); } return true; });
    x.setTransform(1, 0, 0, 1, 0, 0); signs = []; for (const [, q] of L.reverse()) if (!q.in && !q.of) label(q, ms); for (const [, q] of L) if (q.in) title(q, ms);
  }

  /* ---------- fingers and keys ---------- */
  const pt = e => { const b = cv.getBoundingClientRect(), k = W / b.width / Z; return [(e.clientX - b.left) * k, (e.clientY - b.top) * k]; };
  const ground = (X, Y) => { const a = (X - cx) / (R * PX), b = (cy - Y) / (R * PX), d = a * a + b * b; if (d > 1) return null; const c = sqrt(1 - d); return unit(add(add(by(axes[0], a), axes[1], b), axes[2], c)); };
  function who(X, Y) { let best = null, low = 26; for (const d of list.values()) { if (d.id === me || !d.at || see(d.p)[2] < -.1 || hidden(d, performance.now())) continue; const [a, b, l, k] = d.at, h = 22 * k, u = hypot((X - a - sin(l) * h) * 1.25, (Y - b + cos(l) * h) * .85); if (u < low) { low = u; best = d; } } return best; }
  function down(e) { if (!axes) return; drag = { x: e.clientX, y: e.clientY, far: 0 }; try { cv.setPointerCapture(e.pointerId); } catch (q) {} }
  function moved(e) { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.far += hypot(dx, dy); drag.x = e.clientX; drag.y = e.clientY; if (drag.far < 9) return; const k = W / cv.getBoundingClientRect().width / Z / (R * PX), r = axes[0]; cam.u = unit(add(add(cam.u, r, -dx * k), cam.f, dy * k)); cam.f = side(cam.u, add(cam.u, cam.f)); loose = performance.now() + 2500; }
  function up(e) {
    const g = drag; drag = null; if (!g || g.far >= 9 || e.type !== 'pointerup') return; const [X, Y] = pt(e), d = mine(), o = who(X, Y); if (!d) return; loose = 0;
    if (o) { aim = aim === o.id ? '' : o.id; face(d, o.p); api.aim(aim && o.a); return; } const p = ground(X, Y); if (!p) { aim = ''; api.aim(null); return; } if (stuck(d)) return; d.until = 0; d.then = ''; d.want = 0; d.to = turned(d, p); tell();
  }
  const KEY = { ArrowLeft: ['x', -1], ArrowRight: ['x', 1], ArrowUp: ['y', 1], ArrowDown: ['y', -1] };
  const press = e => { if (!on || document.querySelector('dialog[open]') || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return; const k = KEY[e.key]; if (!k) return; e.preventDefault(); const v = e.type === 'keydown' ? k[1] : 0, was = keys[k[0]]; keys[k[0]] = v; if (v && was !== v) setTimeout(tell, 60); };
  addEventListener('keydown', press); addEventListener('keyup', press); addEventListener('blur', () => { keys = {}; });
  document.addEventListener('visibilitychange', () => { if (!on) return; if (document.hidden) send({ t: 'bye' }); else hello(); }); addEventListener('pagehide', () => { if (on) send({ t: 'bye' }); });
  const hello = () => { const d = mine(); if (d) send({ t: 'hi', p: r3(d.p) }); };

  /* a: { people, ghosts, own, heard, name, say, aim, fuel, made, net } */
  function enter(canvas, id, a) {
    leave(); cv = canvas; x = cv.getContext('2d'); api = a; me = id; aim = ''; R = 0; casts = []; things = []; bits = []; sparks = []; castAt = -1e9; shown = ''; was = null; keys = {}; seenAt = {}; drag = null; loose = 0; crowd(); const d = mine(); if (!d) return; d.to = d.st = null; d.want = d.shot = d.safe = 0; d.swap = performance.now(); cam.u = d.p; cam.f = side(d.p, [.1, 1, .2]); on = true; last = 0;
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
  return { enter, leave, shoot, act, talk, crowd: () => { if (on) crowd(); }, peek, get on() { return on; }, get me() { return me; }, debug: { list, size, heard, get R() { return R; }, aim: id => { aim = id; }, cam, get casts() { return casts; }, get things() { return things; }, state, cast, create } };
})();
