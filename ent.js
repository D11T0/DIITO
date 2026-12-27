/* ENTROPIIA: a white sphere where everybody meets. It grows as DIITO does. Each person has one identity in here at a time. You walk around as yours, talk out loud,
   and do things together. Your substance can be splashed on people for as long as its button is held. It only colors them for a moment.
   Only people who are in here this moment have a DIITO on it. It goes when they do. Nothing here is saved. Places on the sphere are arrows of length 1 from its middle, and one unit is as wide as a DIITO is thick. */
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
    const L = api.people(), ids = new Set(L.map(a => a.id)); for (const k of [...list.keys()]) if (!ids.has(k)) list.delete(k); if (aim && !list.has(aim)) { aim = ''; if (on) api.aim(null); }
    for (const a of L) { const d = list.get(a.id); if (d) { d.a = a; continue; } list.set(a.id, { id: a.id, a, p: home(a.id), to: null, dir: 0, goo: [], act: '', until: 0, say: '', sayTo: 0, tick: seedOf(a.id) % 97 / 10 }); }
    const r = size(api.total()); if (abs(r - R) > .01) { R = r; const n = round(R * R * 5); dots = Array.from({ length: n }, (_, i) => { const y = 1 - 2 * (i + .5) / n, q = sqrt(1 - y * y), t = i * 2.39996; return [q * cos(t), y, q * sin(t)]; }); ball = null; }
  }
  const speak = (d, w) => { d.say = w; d.sayTo = performance.now() + 2600 + w.length * 75; }; // longer words stay up longer
  const does = (d, a, ms) => { d.act = a; d.until = performance.now() + ms; d.to = null; };

  /* ---------- powers: everybody shoots small squares of their own substance. They fly over, stick to whoever they hit, and wear off ---------- */
  // z: how big a square is, arc: how high it flies, wob: how much it wavers, life: how long it stays on somebody, fall and rise: where it goes meanwhile, jag: it zigzags
  const WAYS = { web: { z: 2, life: 3200 }, thread: { z: 2, life: 3200 }, puff: { z: 4, wob: 4, life: 900, rise: 14 }, drop: { z: 3, arc: 9, life: 2200, fall: 9 }, heart: { z: 3, arc: 9, life: 2200, fall: 9 }, zing: { z: 2, wob: 4, jag: 4, arc: 4, life: 1100, fall: 12 }, spark: { z: 3, wob: 3, life: 800, rise: 14 }, seed: { z: 3, arc: 7, life: 2800 }, wave: { z: 2, wob: 8, life: 900 }, lump: { z: 3, arc: 8, life: 3200, fall: 5 }, bolt: { z: 2, jag: 6, life: 600 }, coin: { z: 3, arc: 9, life: 2200, fall: 6 }, flake: { z: 2, wob: 6, life: 2800 } };
  const wayOf = m => WAYS[m.shot] || WAYS.drop, FLOW = { full: 2400, rest: 3600, beat: 400, tap: 360, reach: 3.6 }; // how long a full power lasts, how long it takes to come back, how often it hurts, the shortest shot, and how far it goes
  const HANDS = [[-13, -13], [-13, -14], [10, -18], [-11, -25], [-9, -27], [11, -25], [-10, -18], [13, -14]]; // where the free hand is, for each way of facing
  let flow = [], fuel = 1, hot = false, held = false, atLeast = 0, beatAt = 0, shownFuel = '';
  const pouring = (d, ms) => d.pour && ms < d.pour.till;
  function aimed(d, p) { if (apart(d.p, p) * R < .1) return; face3(d, p); if (d.dir % 2) d.dir = d.dir < 4 ? 2 : 6; } // it shoots left, right, up or down, so the hand always points the right way
  function hold(v) { held = v; if (v) atLeast = performance.now() + FLOW.tap; } // the button goes down, or up again
  function pour(d, dt, ms) { // your own power, every moment
    if (keys.x || keys.y) d.want = 0; const go = (held || ms < atLeast || d.want) && !hot, o = go ? target() : null; let on = go; if (d.want && !o) d.want = 0;
    if (go && o && apart(o.p, d.p) * R > FLOW.reach) { if (aim !== o.id) { aim = o.id; api.aim(o.a); } on = false; const to = step(o.p, side(o.p, d.p), (FLOW.reach - .5) / R), old = d.to; d.until = 0; d.to = to; d.want = 1; if (!old || (apart(old, to) * R > .8 && ms - toldAt > 250)) tell(); } // too far: walk closer first
    if (on) {
      if (d.want) { d.want = 0; atLeast = ms + FLOW.tap; }       if (d.to) { d.to = null; tell(); } fuel -= dt * 1000 / FLOW.full; if (o) aimed(d, o.p); d.pour = { to: o ? o.id : '', till: ms + 160 };
      if (ms - beatAt >= FLOW.beat) { beatAt = ms; send({ t: 'pour', to: o ? o.id : '' }); } if (fuel <= 0) { fuel = 0; hot = true; atLeast = 0; }
    } else { fuel = min(1, fuel + dt * 1000 / FLOW.rest); if (fuel >= 1) hot = false; }
    const k = round(fuel * 50) + (hot ? 'h' : ''); if (k !== shownFuel) { shownFuel = k; api.fuel(fuel, hot); }
  }
  const face3 = (d, p) => { const s = side(d.p, p), r = cross(cam.f, cam.u); d.dir = (round(Math.atan2(dot(s, r), -dot(s, cam.f)) / (PI / 4)) + 8) % 8; };


  /* ---------- talking to everybody else who is here ---------- */
  const send = m => { if (api && api.net) api.net.send({ ...m, id: me }); }, r3 = p => p.map(v => round(v * 1000) / 1000);
  let toldAt = 0, asked = 0; const answer = () => { if (asked) return; asked = setTimeout(() => { asked = 0; tell(); }, 100 + rnd() * 900); }; function tell() { const d = on && !document.hidden && list.get(me); if (!d) return; toldAt = performance.now(); send({ t: 'at', p: r3(d.p), to: d.to ? r3(d.to) : null }); }
  const place = v => Array.isArray(v) && v.length === 3 && v.every(Number.isFinite) && abs(hypot(...v) - 1) < .05 ? unit(v) : null;
  function heard(m) { // whatever arrives was written on somebody else's phone, so only what makes sense gets through
    if (!on || !m || typeof m !== 'object') return; if (m.t === 'who') return answer(); if (typeof m.id !== 'string' || m.id === me || api.own(m.id)) return; const ms = performance.now(), was = list.has(m.id);
    const q = seenAt[m.id] ??= { n: 0, at: ms }; if (ms - q.at > 5000) { q.n = 0; q.at = ms; } if (++q.n > 60) return; if (!api.heard(m)) { if (was) crowd(); return; } if (!was) crowd(); const d = list.get(m.id); if (!d) return;
    if (!was) { const p = place(m.p); if (p) d.p = p; does(d, 'wave', 1500); }
    if (m.t === 'hi') { const p = place(m.p); if (p) d.p = p; answer(); }
    if (m.t === 'at') { const p = place(m.p), to = place(m.to); if (p) { const far = apart(p, d.p) * R; if (far > 3) d.p = p; else if (far > .05) d.slip = p; } d.to = to; }
    if (m.t === 'say' && m.spoken) { const w = api.clean(m.w); if (w) speak(d, w); return; }
    if (m.t === 'pour' && ms - (d.beat || 0) > FLOW.beat - 120) { // nobody can shoot for longer than a full power lasts
      d.heat = max(0, (d.heat || 0) - (ms - (d.beat || 0)) / FLOW.rest) + FLOW.beat / FLOW.full; d.beat = ms; if (d.heat > 2.4) return; const o = list.get(m.to), to = o && o !== d ? o : null; d.to = null; if (to) aimed(d, to.p); d.pour = { to: to ? to.id : '', till: ms + FLOW.beat + 220 }; }
    if (m.t === 'hug') { const o = list.get(m.to); if (o && o !== d) hug(d, o); }
    if (m.t === 'five') { const o = list.get(m.to); if (o && o !== d) five(d, o); }
    if (m.t === 'do' && DO[m.a]) does(d, ...DO[m.a]);
  }
  // the little buttons: [the move, how long it lasts]
  const DO = { wave: ['wave', 1800], danceA: ['danceA', 4200], jump: ['jump', 1900], boo: ['claws', 1700], sing: ['strum', 4600], paint: ['paint', 4600], snack: ['pizza', 4400], nap: ['sleep', 6000] };
  function five(a, b) { const s = side(b.p, a.p); a.p = step(b.p, s, .8 / R); a.to = b.to = null; face3(a, b.p); face3(b, a.p); does(a, 'wave', 900); does(b, 'wave', 900); sparks.push({ a, b, at: performance.now() + 220 }); }
  let sparks = [];
  function hug(a, b) { const s = side(b.p, a.p); a.p = step(b.p, s, .75 / R); a.to = b.to = null; does(a, 'love', 2400); does(b, 'love', 2400); }

  /* ---------- your own turn ---------- */
  const mine = () => list.get(me);
  function nearest() { const d = mine(); let best = null, low = 9; for (const o of list.values()) if (o !== d) { const a = apart(o.p, d.p); if (a < low) { low = a; best = o; } } return low * R < 14 ? best : null; }
  const target = () => { const o = list.get(aim); return o && o !== mine() ? o : nearest(); };
  const both = { hug: [hug, .75], five: [five, .8] }; // done with somebody else: walk up to them first
  function act(k) {
    const d = mine(), ms = performance.now(); if (!d || ms - spoke < 350) return; spoke = ms;
    if (both[k]) { const o = target(); if (!o) return api.say('Nobody is close enough. Walk up to somebody.'); if (apart(o.p, d.p) * R > 1.4) { d.until = 0; d.to = step(o.p, side(o.p, d.p), both[k][1] / R); d.then = [o.id, k]; tell(); return; } both[k][0](d, o); send({ t: k, to: o.id }); return; }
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
  function person(d, ms, t) {
    const v = see(d.p); if (v[2] < -.9) return; const X = cx + v[0] * R * PX, Y = cy - v[1] * R * PX, lean = Math.atan2(v[0], max(v[1], -.1) + .8), big = .86 + .14 * cl(v[2] + .3);
    const acts = ms < d.until, anim = pouring(d, ms) ? 'shoot' : acts ? d.act : d.to ? 'walk' : 'idle', T = anim === 'walk' ? (d.gone || 0) * .52 : t + d.tick;
    if (d.id === aim) { x.strokeStyle = '#000'; x.lineWidth = 2; x.setLineDash([4, 3]); x.lineDashOffset = -t * 12; x.beginPath(); x.ellipse(X, Y, 19, 9, 0, 0, 7); x.stroke(); x.setLineDash([]); }
    x.fillStyle = d.id === me ? 'rgb(0 0 0/.42)' : 'rgb(0 0 0/.2)'; x.beginPath(); x.ellipse(X, Y, 11, 4.5, 0, 0, 7); x.fill();
    x.save(); x.translate(X, Y); x.rotate(lean); x.scale(big, big); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(body(d, d.a.look, anim, d.dir, T), -N / 2 * TALL, (3 - N) * TALL, N * TALL, N * TALL); x.imageSmoothingEnabled = false; x.globalAlpha = 1;
    if (api.aura) Aura.draw(x, api.aura(d.a), t + d.tick);
    if (d.goo.length) { d.goo = d.goo.filter(q => ms - q.at < q.w.life); squares(d.goo.map(q => { const u = (ms - q.at) / q.w.life; return [q.c, q.x, q.y + (q.w.fall || 0) * u - (q.w.rise || 0) * u, max(1, round(q.w.z * min(1, (1 - u) * 3)))]; })); }
    x.restore(); d.at = [X, Y, lean, big];
  }
  const spot = (d, a, b) => { const [X, Y, l, k] = d.at; return [X + (a * cos(l) - b * sin(l)) * k, Y + (a * sin(l) + b * cos(l)) * k]; }; // a place on somebody, 0,0 is between the feet
  function powers(ms, dt) {
    for (const d of list.values()) if (pouring(d, ms) && d.at) { // new squares leave the hand
      const n = Magic.of(d.a).n, o = d.pour.to ? list.get(d.pour.to) || null : null, way = wayOf(Magic.get(n)); d.drip = (d.drip || 0) + dt * (still ? 14 : way.z > 3 ? 44 : 62); const far = o && o.at ? hypot(o.at[0] - d.at[0], o.at[1] - d.at[1]) : 70;
      while (d.drip > 1) { d.drip--; if (flow.length < 420) flow.push({ from: d, to: o, way, c: Stuff.shades(n)[floor(rnd() * 4)], at: ms - rnd() * 16, for: 130 + far * 2.6, x: (rnd() - .5) * 17, y: -10 - rnd() * 32, k: rnd() * 7, dir: d.dir }); }
    }
    const L = []; flow = flow.filter(q => {
      const u = (ms - q.at) / q.for, w = q.way; if (!q.from.at || (q.to && !q.to.at)) return false; if (u >= 1) { if (q.to) { q.to.goo.push({ x: abs(q.y) > 24 ? q.x : q.x * .6, y: q.y, c: q.c, w, at: ms }); if (q.to.goo.length > 28) q.to.goo.shift(); } return false; }
      if (see(q.from.p)[2] < -.15 || (q.to && see(q.to.p)[2] < -.15)) return true; const A = spot(q.from, ...HANDS[q.dir]), a = q.dir * PI / 4, B = q.to ? spot(q.to, q.x, q.y) : [A[0] + sin(a) * 74 + q.x, A[1] + cos(a) * 60 + q.x * .8], l = hypot(B[0] - A[0], B[1] - A[1]) || 1, s = (sin(u * 9 + q.k) * (w.wob || 0) + (w.jag ? ((floor(u * 7) + floor(q.at / 90)) % 2 ? 1 : -1) * w.jag : 0)) * sin(u * PI);
      L.push([q.c, A[0] + (B[0] - A[0]) * u - (B[1] - A[1]) / l * s, A[1] + (B[1] - A[1]) * u + (B[0] - A[0]) / l * s - sin(u * PI) * (w.arc || 0), q.to || u < .6 ? w.z : max(1, round(w.z * (1 - u) * 2.5))]); return true;
    }); squares(L);
  }
  let signs = [];
  function label(d, ms) {
    const v = see(d.p); if (v[2] < -.6 || !d.at) return; const [X, Y, lean, big] = d.at, h = (50 + (d.a.look.halo2 ? 15 : d.a.look.halo ? 9 : 0)) * big * Z, px = X * Z + sin(lean) * h, py = Y * Z - cos(lean) * h, f = max(16, round(W / Z < 200 ? 16 : 17)) * (Z / 1.5) * .8, talk = ms < d.sayTo && d.say, name = d.id === aim || d.id === me || list.size < 40;
    x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.font = `400 ${f}px "Jersey 15", "Jersey 10", monospace`; let y = max(f * 1.4, py - 4 * Z);
    const plate = (s, a, b, c, g) => { const w = x.measureText(s).width + f * .7, l = max(2, min(W - w - 2, a - w / 2)); for (let i = 0; i < 6 && signs.some(q => abs(q[0] - l - w / 2) < (q[1] + w) / 2 + 4 && abs(q[2] - b) < f * 1.6); i++) b = max(f * 1.2, b - f * .8); signs.push([l + w / 2, w, b]); y = b; const e = max(1, round(Z * .8)); x.fillStyle = c; x.fillRect(round(l) - e, round(b - f * 1.02) - e, round(w) + 2 * e, round(f * 1.32) + 2 * e); x.fillStyle = g; x.fillRect(round(l), round(b - f * 1.02), round(w), round(f * 1.32)); x.fillStyle = c; x.fillText(s, l + w / 2, b); };
    if (name) { plate(api.name(d.a).toUpperCase(), px, y, d.id === me ? '#ffffff' : '#000000', d.id === me ? '#000000' : '#ffffff'); y -= f * 1.75; } if (talk) bubble(d.say.toUpperCase(), px, max(f * 1.6, y), f);
  }

  // words in a white box with a little tail, up to four lines
  function bubble(t, a, b, f) {
    const most = min(W * .74, f * 13), L = ['']; for (let w of t.split(' ')) { while (x.measureText(w).width > most) { let n = w.length; while (n > 1 && x.measureText(w.slice(0, n)).width > most) n--; if (L[L.length - 1]) L.push(''); L[L.length - 1] = w.slice(0, n); w = w.slice(n); L.push(''); } const l = L[L.length - 1], q = l ? l + ' ' + w : w; if (x.measureText(q).width <= most) L[L.length - 1] = q; else L.push(w); }
    const K = L.filter(Boolean).slice(0, 5), lh = f * 1.12, w = max(...K.map(q => x.measureText(q).width)) + f * 1.1, h = K.length * lh + f * .6, l = max(4, min(W - w - 4, a - w / 2)), e = round(Z * 1.4); let y = b + f * .1; for (let i = 0; i < 12 && signs.some(q => abs(q[0] - l - w / 2) < (q[1] + w) / 2 + 4 && q[2] > y - h - 4 && q[2] - (q[3] || f) - 4 < y); i++) y -= f * .6; y = max(h + f * .5, y); signs.push([l + w / 2, w, y, h]);
    x.fillStyle = '#000'; x.fillRect(round(l) - e, round(y - h) - e, round(w) + 2 * e, round(h) + 2 * e); x.fillStyle = '#fff'; x.fillRect(round(l), round(y - h), round(w), round(h)); const p = max(l + f * .4, min(l + w - f * .8, a)); for (let i = 0; i < 4; i++) { const z = (4 - i) * e; x.fillStyle = '#000'; x.fillRect(round(p - z / 2) - e, round(y) + i * e + (i ? e : 0), round(z) + 2 * e, e); x.fillStyle = '#fff'; x.fillRect(round(p - z / 2), round(y) + i * e, round(z), e); }
    x.fillStyle = '#000'; K.forEach((q, i) => x.fillText(q, l + w / 2, y - h + f * .3 + lh * i + f * .86));
  }

  function move(d, dt, ms) {
    if (d.id === me) pour(d, dt, ms);
    if (d.slip) { const a = apart(d.p, d.slip), k = dt * 5 / R; if (d.to || a <= k) { if (!d.to) d.p = d.slip; d.slip = null; } else d.p = step(d.p, side(d.p, d.slip), k); }
    if (ms < d.until || pouring(d, ms)) return;
    if (d.id === me && (keys.x || keys.y)) { const r = cross(cam.f, cam.u), w = unit(add(by(r, keys.x || 0), cam.f, keys.y || 0)); d.to = step(d.p, side(d.p, add(d.p, w)), .5); d.key2 = 1; } else if (d.key2 && d.id === me) { d.key2 = 0; d.to = null; tell(); }
    if (d.to) { const a = apart(d.p, d.to), k = dt * 2.5 / R; face(d, d.to); if (a <= k) { d.p = d.to; d.to = null; d.dir = 0; if (d.then) { const [id, k] = d.then, o = list.get(id); d.then = ''; if (o && apart(o.p, d.p) * R < 2.2) { both[k][0](d, o); send({ t: k, to: id }); } } } else { d.p = step(d.p, side(d.p, d.to), k); d.gone = (d.gone || 0) + k * R; } return; }
  }
  function frame(ms) {
    if (!on) return; requestAnimationFrame(frame); if (document.hidden || ms - last < (still ? 90 : 12)) return; const dt = min(.1, (ms - last) / 1000); last = ms; const t = ms / 1000, dpr = min(devicePixelRatio || 1, 3), b = cv.getBoundingClientRect(); if (!b.width) return;
    const w = round(b.width * dpr), h = round(b.height * dpr); Z = max(.95, min(b.width / (min(R, 4.2) * 2 * PX + 34), b.height / (min(R, 4.2) * 2 * PX + 84), 2.6)) * dpr; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } W = w; H = h;
    for (const d of list.values()) move(d, dt, ms); const d = mine(); if (!d) return; if (ms - toldAt > 20000) tell();
    // the view follows you, unless your finger is turning the sphere
    if (!drag && ms > loose) { const a = apart(cam.u, d.p); if (a > .002) { const s = side(cam.u, d.p), u = step(cam.u, s, a * min(1, dt * 4)); cam.u = u; } } cam.f = side(cam.u, add(cam.u, cam.f));
    const r = cross(cam.f, cam.u); axes = [r, add(by(cam.u, cos(TILT)), cam.f, sin(TILT)), add(by(cam.u, sin(TILT)), cam.f, -cos(TILT))];
    const sw = W / Z, sh = H / Z, RR = R * PX, fits = cl((RR * 2 / min(sw, sh - 40) - .85) / .5), follow = sh * .56 + RR * cos(TILT); cx = sw / 2; cy = mix(max(sh - RR - 12, sh / 2 + 24), follow, fits * fits * (3 - 2 * fits));
    // on a short phone the sphere sinks a little, so your name never sits on the title
    const you = list.get(me), top = cv.clientWidth ? 60 * sw / cv.clientWidth : 0; if (you) cy = max(cy, top + 86 + (you.a.look.halo2 ? 15 : you.a.look.halo ? 9 : 0) + RR * cos(TILT));
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H); x.imageSmoothingEnabled = false; x.setTransform(Z, 0, 0, Z, 0, 0);
    
    const L = [...list.values()].map(q => [see(q.p)[2], q]).sort((a, c) => a[0] - c[0]).slice(-190); for (const [z, q] of L) if (z < 0) person(q, ms, t);
    ball ??= sphere(); x.drawImage(ball, cx - ball.width / 2, cy - ball.height / 2);
    x.fillStyle = '#b9b9c2'; for (const p of dots) { const v = see(p); if (v[2] > .08) x.fillRect(cx + v[0] * RR, cy - v[1] * RR, 1.5, 1 + v[2]); }
        for (const [z, q] of L) if (z >= 0) person(q, ms, t); powers(ms, dt);
    sparks = sparks.filter(q => { const u = (ms - q.at) / 420; if (u < 0) return true; if (u >= 1 || !q.a.at || !q.b.at) return false; const X = (q.a.at[0] + q.b.at[0]) / 2, Y = (q.a.at[1] + q.b.at[1]) / 2 - 30; for (let i = 0; i < 9; i++) { const w = i * .7, z = 4 + u * 18; box2('#000', X + sin(w) * z - 2, Y + cos(w) * z - 2, 5, 5); box2(RAIN[i % 7], X + sin(w) * z - 1, Y + cos(w) * z - 1, 3, 3); } return true; });
    x.setTransform(1, 0, 0, 1, 0, 0); signs = []; for (const [, q] of L.reverse()) label(q, ms);
  }

  /* ---------- fingers and keys ---------- */
  const pt = e => { const b = cv.getBoundingClientRect(), k = W / b.width / Z; return [(e.clientX - b.left) * k, (e.clientY - b.top) * k]; };
  const ground = (X, Y) => { const a = (X - cx) / (R * PX), b = (cy - Y) / (R * PX), d = a * a + b * b; if (d > 1) return null; const c = sqrt(1 - d); return unit(add(add(by(axes[0], a), axes[1], b), axes[2], c)); };
  function who(X, Y) { let best = null, low = 26; for (const d of list.values()) { if (d.id === me || !d.at || see(d.p)[2] < -.1) continue; const [a, b, l, k] = d.at, h = 22 * k, u = hypot((X - a - sin(l) * h) * 1.25, (Y - b + cos(l) * h) * .85); if (u < low) { low = u; best = d; } } return best; }
  function down(e) { if (!axes) return; drag = { x: e.clientX, y: e.clientY, far: 0 }; try { cv.setPointerCapture(e.pointerId); } catch (q) {} }
  function moved(e) { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.far += hypot(dx, dy); drag.x = e.clientX; drag.y = e.clientY; if (drag.far < 9) return; const k = W / cv.getBoundingClientRect().width / Z / (R * PX), r = axes[0]; cam.u = unit(add(add(cam.u, r, -dx * k), cam.f, dy * k)); cam.f = side(cam.u, add(cam.u, cam.f)); loose = performance.now() + 2500; }
  function up(e) {
    const g = drag; drag = null; if (!g || g.far >= 9 || e.type !== 'pointerup') return; const [X, Y] = pt(e), d = mine(), o = who(X, Y); if (!d) return; loose = 0;
    if (o) { aim = aim === o.id ? '' : o.id; face(d, o.p); api.aim(aim && o.a); return; } const p = ground(X, Y); if (!p) { aim = ''; api.aim(null); return; } d.until = 0; d.then = ''; d.want = 0; d.to = p; tell();
  }
  const KEY = { ArrowLeft: ['x', -1], ArrowRight: ['x', 1], ArrowUp: ['y', 1], ArrowDown: ['y', -1] };
  const press = e => { if (!on || document.querySelector('dialog[open]') || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return; const k = KEY[e.key]; if (!k) return; e.preventDefault(); const v = e.type === 'keydown' ? k[1] : 0, was = keys[k[0]]; keys[k[0]] = v; if (v && was !== v) setTimeout(tell, 60); };
  addEventListener('keydown', press); addEventListener('keyup', press); addEventListener('blur', () => { keys = {}; held = false; });
  document.addEventListener('visibilitychange', () => { if (!on) return; if (document.hidden) send({ t: 'bye' }); else hello(); }); addEventListener('pagehide', () => { if (on) send({ t: 'bye' }); });
  const hello = () => { const d = mine(); if (d) send({ t: 'hi', p: r3(d.p) }); };

  /* a: { people, own, heard, name, say, aim, fuel, net } */
  function enter(canvas, id, a) {
    leave(); cv = canvas; x = cv.getContext('2d'); api = a; me = id; aim = ''; R = 0; flow = []; sparks = []; fuel = 1; hot = held = false; atLeast = beatAt = 0; shownFuel = ''; keys = {}; seenAt = {}; drag = null; loose = 0; crowd(); const d = mine(); if (!d) return; d.to = d.pour = null; d.goo = []; d.want = 0; cam.u = d.p; cam.f = side(d.p, [.1, 1, .2]); on = true; last = 0;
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
  return { enter, leave, hold, act, talk, crowd: () => { if (on) crowd(); }, peek, get on() { return on; }, get me() { return me; }, debug: { list, size, heard, get R() { return R; }, aim: id => { aim = id; }, cam } };
})();
