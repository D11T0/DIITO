/* ENTROPIIA: a white sphere that grows as DIITO does. Each person has one identity in here at a time. You walk around as yours and fight with
   the others: with your relic, or with your power, which is your substance shot out of the other hand for as long as the button is held.
   Only people who are in here this moment have a DIITO on it. It goes when they do.
   Beat somebody and they burst into OMIINS that fly to you, and their DIITO goes back to its room. Losing costs nothing.
   Monsters come out of the ground for everybody at once (beast.js). They bleed rainbow, and whoever beats one gets its OMIINS.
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

  let cv, x, api = null, list = new Map(), me = '', aim = '', cam = { u: [0, 1, 0], f: [0, 0, -1] }, R = 4, last = 0, on = false, W = 0, H = 0, Z = 3, cx = 0, cy = 0, drag = null, loose = 0, keys = {}, spoke = 0, seenAt = {}, dots = [], ball = null;
  let mobs = new Map(), blood = [], slot = 0, met = {}; const find = id => list.get(id) || mobs.get(id);
  const FULL = 100, REST = 850, wear = d => { const g = api.gear(d.a), k = JSON.stringify(g); if (d.wk !== k) { d.wk = k; d.worn = g; } return d.worn; }, dress2 = d => { const g = wear(d); if (d.lk !== d.a.look || d.lg !== g) { d.lk = d.a.look; d.lg = g; d.full = { ...d.a.look, gear: g }; } return d.full; };
  const size = n => 2.5 + .55 * sqrt(max(1, n));

  /* ---------- who lives here ---------- */
  function crowd() {
    const L = api.people(), ids = new Set(L.map(a => a.id)); for (const k of [...list.keys()]) if (!ids.has(k)) list.delete(k); if (aim && !find(aim)) { aim = ''; if (on) api.aim(null); }
    for (const a of L) { const d = list.get(a.id); if (d) { d.a = a; continue; } list.set(a.id, { id: a.id, a, p: home(a.id), to: null, dir: 0, goo: [], act: '', until: 0, say: '', sayTo: 0, hp: FULL, safe: performance.now() + 4000, tick: seedOf(a.id) % 97 / 10 }); }
    const r = size(api.total()); if (abs(r - R) > .01) { R = r; const n = round(R * R * 5); dots = Array.from({ length: n }, (_, i) => { const y = 1 - 2 * (i + .5) / n, q = sqrt(1 - y * y), t = i * 2.39996; return [q * cos(t), y, q * sin(t)]; }); ball = null; }
  }
  const speak = (d, w) => { d.say = w; d.sayTo = performance.now() + 2200; };
  const does = (d, a, ms) => { d.act = a; d.until = performance.now() + ms; d.to = null; };

  /* ---------- powers: everybody shoots small squares of their own substance. They fly over, stick to whoever they hit, and wear off ---------- */
  // z: how big a square is, arc: how high it flies, wob: how much it wavers, life: how long it stays on somebody, fall and rise: where it goes meanwhile, jag: it zigzags
  const WAYS = { web: { z: 2, life: 3200 }, thread: { z: 2, life: 3200 }, puff: { z: 4, wob: 4, life: 900, rise: 14 }, drop: { z: 3, arc: 9, life: 2200, fall: 9 }, heart: { z: 3, arc: 9, life: 2200, fall: 9 }, zing: { z: 2, wob: 4, jag: 4, arc: 4, life: 1100, fall: 12 }, spark: { z: 3, wob: 3, life: 800, rise: 14 }, seed: { z: 3, arc: 7, life: 2800 }, wave: { z: 2, wob: 8, life: 900 }, lump: { z: 3, arc: 8, life: 3200, fall: 5 }, bolt: { z: 2, jag: 6, life: 600 }, coin: { z: 3, arc: 9, life: 2200, fall: 6 }, flake: { z: 2, wob: 6, life: 2800 } };
  const wayOf = m => WAYS[m.shot] || WAYS.drop, FLOW = { full: 2400, rest: 3600, beat: 400, tap: 360, reach: 3.6 }; // how long a full power lasts, how long it takes to come back, how often it hurts, the shortest shot, and how far it goes
  const HANDS = [[-13, -13], [-13, -14], [10, -18], [-11, -25], [-9, -27], [11, -25], [-10, -18], [13, -14]]; // where the free hand is, for each way of facing
  let flow = [], soaks = [], fuel = 1, hot = false, held = false, atLeast = 0, beatAt = 0, shownFuel = '';
  const pouring = (d, ms) => d.pour && ms < d.pour.till;
  function aimed(d, p) { if (apart(d.p, p) * R < .1) return; face3(d, p); if (d.dir % 2) d.dir = d.dir < 4 ? 2 : 6; } // it shoots left, right, up or down, so the hand always points the right way
  function hold(v) { held = v; if (v) atLeast = performance.now() + FLOW.tap; } // the button goes down, or up again
  function pour(d, dt, ms) { // your own power, every moment
    if (keys.x || keys.y) d.want = 0; const go = (held || ms < atLeast || d.want) && !hot && !d.out, o = go ? target() : null; let on = go; if (d.want && !o) d.want = 0;
    if (go && o && apart(o.p, d.p) * R > FLOW.reach) { if (!aim) { aim = o.id; api.aim(o.a); } on = false; const to = step(o.p, side(o.p, d.p), (FLOW.reach - .5) / R), old = d.to; d.until = 0; d.to = to; d.want = 1; if (!old || (apart(old, to) * R > .8 && ms - toldAt > 250)) tell(); } // too far: walk closer first
    if (on) {
      if (d.want) { d.want = 0; atLeast = ms + FLOW.tap; }       if (d.to) { d.to = null; tell(); } d.chase = ''; d.safe = 0; fuel -= dt * 1000 / FLOW.full; if (o) aimed(d, o.p); d.pour = { to: o ? o.id : '', till: ms + 160 };
      if (ms - beatAt >= FLOW.beat) { beatAt = ms; if (o) soak(d, o); send({ t: 'pour', to: o ? o.id : '' }); } if (fuel <= 0) { fuel = 0; hot = true; atLeast = 0; }
    } else { fuel = min(1, fuel + dt * 1000 / FLOW.rest); if (fuel >= 1) hot = false; }
    const k = round(fuel * 50) + (hot ? 'h' : ''); if (k !== shownFuel) { shownFuel = k; api.fuel(fuel, hot); }
  }
  const soak = (from, to) => soaks.push({ from, to, at: performance.now() + 260 });
  function soaked(q, ms) { // it arrives. Everybody works out on their own phone what it did to them
    const d = q.to; if (d.mob) return d.out ? 0 : wound(d, Gear.armed(Magic.of(q.from.a).n) ? 5 : 9, q.from); if (!list.has(d.id) || d.out || ms < (d.safe || 0)) return; if (!pouring(d, ms) && !(ms < d.until && d.act === 'slash')) { d.act = 'hurt'; d.until = ms + 260; d.cut = ms; }
    if (d.id !== me || apart(q.from.p, d.p) * R > FLOW.reach + 1.6) return; hurt(d, max(1, round((Gear.armed(Magic.of(q.from.a).n) ? 5 : 9) * (.85 + rnd() * .3) * Gear.guard(wear(d)))), q.from); // whoever has no relic hits harder with their power
  }

  /* ---------- fighting: a relic swings or flies, and whoever is hit works out on their own phone what it did ---------- */
  let blows = [], pops = [];
  function swing(from, to, n) {
    const ms = performance.now(), g = wear(from), q = Gear.of(g.n); from.act = 'slash'; from.until = ms + 420; from.cut = ms; from.to = null; from.safe = 0; if (!to) return; if (apart(from.p, to.p) * R > .1) face3(from, to.p);
    blows.push({ from, to, a: from.p, at: ms + 130, for: q.hits === 'throw' ? 90 + apart(from.p, to.p) * R * 70 : 60, g, q, n });
  }
  const face3 = (d, p) => { const s = side(d.p, p), r = cross(cam.f, cam.u); d.dir = (round(Math.atan2(dot(s, r), -dot(s, cam.f)) / (PI / 4)) + 8) % 8; };
  function land(b, ms) {
    const d = b.to; if (d.mob) { // everybody counts the same, so a monster is as hurt on one phone as on another. Something swung up close hits the whole group
      if (d.out || !Gear.armed(b.g.n) || apart(b.from.p, d.p) * R > Gear.REACH[b.q.hits] + 1.6) return; const n = max(1, round(Gear.damage(b.g, (b.n % 100) / 100))), near = b.q.hits === 'near' ? [...mobs.values()].filter(o => o !== d && !o.out && o.up > .4 && apart(o.p, d.p) * R < 1) : []; wound(d, n, b.from); for (const o of near) wound(o, max(1, round(n * .6)), b.from); return; }
    if (!list.has(d.id) || d.out) return; if (ms < d.until && d.act === 'slash') ; else if (ms > (d.safe || 0)) { d.act = 'hurt'; d.until = ms + 260; d.cut = ms; }
    if (d.id !== me || !Gear.armed(b.g.n)) return; if (ms < d.safe) return; if (apart(b.from.p, d.p) * R > Gear.REACH[b.q.hits] + 1.6) return; hurt(d, max(1, round(Gear.damage(b.g, (b.n % 100) / 100) * Gear.guard(wear(d)))), b.from);
  }
  function health(d, v) { const was = d.hp; d.hp = v; const n = round(was - v); if (abs(n) > 1 && !(n < 0 && abs(n) < 5)) pops.push({ d, n, at: performance.now() }); }
  function hurt(d, n, from) { // only ever about yourself
    if (d.out) return; health(d, max(0, min(FULL, d.hp - n))); if (n > 0) d.hitAt = performance.now(); if (d.hp > 0) return tellHp();
    d.out = 1; send({ t: 'ko', by: from ? from.id : '' }); gone(d, from); api.lost(from && from.a); }
  let hpAt = 0, hpNext = 0; function tellHp() { if (hpNext) return; const go = () => { hpNext = 0; hpAt = performance.now(); const d = on && mine(); if (d && !d.out) send({ t: 'hp', v: max(1, round(d.hp)) }); }, w = 250 - (performance.now() - hpAt); if (w <= 0) go(); else hpNext = setTimeout(go, w); }
  // the DIITO is gone, and a handful of OMIINS jumps out, lands around it, and flies to whoever won
  let bursts = []; function gone(d, by) { d.out = 1; d.to = d.pour = null; d.goo = []; d.goneAt = performance.now(); bursts.push({ p: d.p, by, at: d.goneAt, coins: Array.from({ length: 14 }, (_, i) => ({ x: sin(i * 2.4) * (12 + i % 4 * 6), y: cos(i * 2.4) * (5 + i % 3 * 4), up: 20 + rnd() * 22, late: i * 38, tint: i })) }); if (aim === d.id) { aim = ''; api.aim(null); } }

  /* ---------- monsters. Every phone moves them by itself, by the same rules. Whoever is bitten works that out for themselves, like every other hit ---------- */
  const turned = (p, a) => { const s = side(p, [.3, 1, .2]), q = cross(p, s); return add(by(s, cos(a)), q, sin(a)); };
  function rise(now) { // the clock says what comes and when
    const n = floor(now / Beast.SLOT); if (n === slot) return; const first = !slot; slot = n; if (first || mobs.size > 14) return;
    for (let lane = 0; lane < 1 + min(3, floor((list.size - 1) / 3)); lane++) for (const w of Beast.wave(n, lane)) put(w); }
  function put(w) { const K = Beast.KINDS[w.kind], at = unit(w.at), p = w.off ? step(at, turned(at, w.turn), w.off / R) : at; mobs.set(w.id, { id: w.id, mob: w.kind, K, a: { mob: K.name }, p, hole: p, k: w.k, pick: w.pick, born: w.born, hp: K.hp, up: 0, h: 0, goo: [], bitAt: 0, on: '', prey: '', coils: K.coils ? Array(K.coils).fill(p) : null, hs: K.coils ? Array(K.coils).fill(0) : null }); }
  const alive = o => o && !o.out;
  function prowl(m, dt, ms, now) {
    const K = m.K, age = now - m.born; if (age < 0) return; m.up = min(1, age / 900); if (!met[m.mob]) { met[m.mob] = 1; api.say(`${K.many}! Beat them for OMIINS.`); }
    if (m.dig || (age > Beast.LIFE && !m.on) || age > Beast.LIFE * 1.6) { m.dig ??= now; if (m.on) { m.on = ''; m.coils = m.coils.map(() => m.p); } m.hole = m.p; m.up = max(0, 1 - (now - m.dig) / 800); m.h *= 1 - min(1, dt * 6); if (!m.up) { mobs.delete(m.id); if (aim === m.id) { aim = ''; api.aim(null); } } return; }
    let o = list.get(m.prey); if (!alive(o)) { const L = [...list.values()].filter(alive).sort((a, b) => a.id < b.id ? -1 : 1); o = L[m.pick % L.length]; m.prey = o ? o.id : ''; m.on = ''; } if (!o || age < 1000) return;
    const far = apart(m.p, o.p) * R, to = side(m.p, o.p), q = cross(m.p, to), go = (d, v) => { m.p = step(m.p, unit(d), min(v * dt, 1) / R); }, calm = o.safe && ms < o.safe; let bites = false;
    if (m.mob === 'worm') {
      if (m.on) { m.p = o.p; bites = true; }
      else if (far > .4) go(add(to, q, sin(age / 260 + m.k) * .8), K.fast * (.6 + .5 * abs(sin(age / 230 + m.k)))); else if (!calm && [...mobs.values()].filter(w => w.on === o.id).length < 6) { m.on = o.id; m.bitAt = now; } else bites = true;
    } else if (m.mob === 'fly') { // it circles, comes down to bite, and goes back up
      const c = (age / 1000 + m.k) % 3.1, dive = c > 2.1, a = age / 620 + m.k, want = dive ? o.p : step(o.p, turned(o.p, a), 1.5 / R), w = apart(m.p, want) * R; if (w > .05) go(side(m.p, want), min(K.fast * (dive ? 1.5 : 1), w * 5)); m.h += ((dive ? 12 : 27 + 4 * sin(age / 180)) - m.h) * min(1, dt * 6); bites = dive && far < .6;
    } else { const c = (age / 1000 + m.k) % 9; m.air = c > 6.4; if (far > .75) go(add(to, q, sin(age / 420 + m.k) * .55), K.fast * (m.air ? 1.7 : 1)); m.h += ((m.air ? 20 : 0) - m.h) * min(1, dt * 5); bites = far < 1; }
    if (m.coils) { const C = m.coils, g = K.gap; C[0] = m.p; m.hs[0] = m.h; for (let i = 1; i < C.length; i++) { if (apart(C[i], C[i - 1]) * R > g) C[i] = step(C[i - 1], side(C[i - 1], C[i]), g / R); m.hs[i] += (m.hs[i - 1] - m.hs[i]) * min(1, dt * 14); } }
    if (!bites || calm || now - m.bitAt < K.rest) return; m.bitAt = now; if (o.id !== me) return;
    if (m.mob !== 'worm' && !pouring(o, ms) && !(ms < o.until && o.act === 'slash')) { o.act = 'hurt'; o.until = ms + 220; o.cut = ms; } hurt(o, max(1, round(K.bite * (m.mob === 'worm' ? 1 : .85 + rnd() * .3) * Gear.guard(wear(o)))), { id: '', a: m.a });
  }
  const bleed = (m, n, big) => { for (let i = 0; i < n && blood.length < 320; i++) { const a = rnd() * 2 * PI, v = (18 + rnd() * 52) * (big ? 1.35 : 1); blood.push({ p: m.p, y: m.on ? 20 : m.K.tall + m.h * .8, x: (rnd() - .5) * 8, vx: cos(a) * v, vy: 30 + rnd() * 70, g: sin(a) * 9, c: RAIN[floor(rnd() * 7)], z: rnd() < .3 ? 3 : 2, at: performance.now(), life: 2200 + rnd() * 1800 }); } };
  function wound(m, n, from) {
    if (m.out || m.up < .4) return; m.hp -= n; m.hitAt = performance.now(); pops.push({ d: m, n, at: m.hitAt }); bleed(m, 7 + min(12, n)); if (!m.on && from && from !== m && apart(m.p, from.p) * R > .1) m.p = step(m.p, side(m.p, from.p), -.22 / R); if (m.hp <= 0) slay(m, from); }
  function slay(m, from) {
    if (m.out) return; const won = from && from.id === me, pays = won && api.dry() ? 0 : m.K.pays, ms = performance.now(); m.out = 1; mobs.delete(m.id); bleed(m, m.mob === 'roach' ? 60 : m.mob === 'fly' ? 34 : 18, true); if (aim === m.id) { aim = ''; api.aim(null); }
    bursts.push({ p: m.p, by: from, at: ms, small: 1, coins: Array.from({ length: pays }, (_, i) => ({ x: sin(i * 2.4 + m.k) * (7 + i % 4 * 5), y: cos(i * 2.4 + m.k) * (3 + i % 3 * 3), up: 12 + rnd() * 18, late: i * 38, tint: i + m.pick })) });
    if (won) { send({ t: 'slay', k: m.id }); setTimeout(() => { if (!on) return; const d = mine(); if (d && pays) pops.push({ d, gain: pays, at: performance.now() }); }, 1200 + pays * 20); api.loot(pays, m.K); }
  }
  function critter(m, ms, t, on2) {
    const now = Date.now(), g = on2(m.p), bit = cl(1 - (now - m.bitAt) / 260), host = m.on && list.get(m.on); if (m.up < 1 && !m.on) { const h = on2(m.hole); if (h) Beast.hole(x, h[0], h[1], m.mob === 'worm' ? 6 : m.mob === 'fly' ? 10 : 12, min(1, sin(m.up * PI) * 1.7), t, m.k); }
    if (!g || now < m.born || (m.mob !== 'roach' && m.up < .35)) { m.at = null; return; } if (m.on && !(host && host.at)) return;
    const shake = ms - (m.hitAt || 0) < 130 ? (floor(ms / 30) % 2 ? 2 : -2) : 0, H = m.h * .8; m.at = [g[0], g[1] - H - m.K.tall, 0, 1];
    if (aim === m.id) { x.strokeStyle = '#000'; x.lineWidth = 2; x.setLineDash([4, 3]); x.lineDashOffset = -t * 12; x.beginPath(); x.ellipse(g[0], g[1], m.mob === 'worm' ? 11 : 16, m.mob === 'worm' ? 5 : 7, 0, 0, 7); x.stroke(); x.setLineDash([]); }
    if (m.mob === 'fly') { const pr = list.get(m.prey), left = !(pr && pr.at) || pr.at[0] < g[0]; x.fillStyle = 'rgb(0 0 0/.22)'; x.beginPath(); x.ellipse(g[0], g[1], 9 - m.h * .1, 3.4, 0, 0, 7); x.fill(); Beast.buzz(x, g[0] + shake, g[1] - (H + 6) * m.up, t, m.k, left, bit); m.at[1] = g[1] - (H + 6) * m.up; }
    else if (host) { // it hangs on by its mouth and the rest of it wriggles
      const a0 = (m.k % 1) * 2 * PI, ox = cos(a0) * 9, oy = -9 - (m.k * 7.3 % 1) * 24, out = ox < 0 ? PI : 0, L = [spot(host, ox, oy)]; for (let i = 1; i < 7; i++) { const w = out + sin(t * 9 + i * .7 + m.k) * .55 * (ox < 0 ? -1 : 1); L.push(spot(host, ox + cos(w) * i * 2.7, oy + sin(w) * i * 2.7 + i * .4)); } L[0][0] += shake; m.at = [L[0][0], L[0][1], 0, 1]; Beast.worm(x, L, t, m.k, bit); }
    else {
      const L = []; m.coils.forEach((c, i) => { if (i && m.up < 1 && apart(c, m.hole) * R < .1 + (1 - m.up) * .3) return; const v = on2(c); if (!v) return; const hh = m.hs[i] * .8, lift = m.mob === 'worm' ? 3 + (i ? abs(sin(t * 8 - i * .8 + m.k)) * 4 : 4 + 2 * sin(t * 6 + m.k)) : 5 + (i ? 0 : 1); L.push([v[0] + shake + (m.mob === 'worm' && i ? sin(t * 9 + i + m.k) * 1.2 : 0), v[1] - hh - lift]); if (m.mob === 'roach' && i % 2 === 0) { x.fillStyle = 'rgb(0 0 0/.16)'; x.beginPath(); x.ellipse(v[0], v[1], 7, 3, 0, 0, 7); x.fill(); } }); if (!L.length) return; if (m.dig && m.up < .7) L.length = max(1, round(L.length * m.up)); if (L.length === 1 && m.mob === 'roach') L.push([L[0][0], L[0][1] + 5]); Beast[m.mob](x, L, t, m.k, bit, m.h > 4); m.at = [L[0][0], L[0][1], 0, 1]; }
    if (m.hp < m.K.hp) { const w = m.mob === 'roach' ? 26 : m.mob === 'fly' ? 18 : 12, [a, b] = m.at, h = b - (m.mob === 'worm' ? 11 : m.mob === 'fly' ? 17 : 15); box2('#000', a - w / 2 - 1, h, w + 2, 4); box2('#fff', a - w / 2, h + 1, w, 2); box2('#ff3dbb', a - w / 2, h + 1, max(1, w * m.hp / m.K.hp), 2); }
  }
  function drips(ms, on2) { blood = blood.filter(q => { // it flies, lands, and dries up
    const u = (ms - q.at) / 1000; if (ms - q.at > q.life) return false; const g = on2(q.p); if (!g) return true; const land = (q.vy + sqrt(q.vy * q.vy + 2 * 260 * q.y)) / 260, w = min(u, land), z = max(1, round(q.z * min(1, (q.life - ms + q.at) / 500))), h = max(0, q.y + q.vy * w - 130 * w * w); box2(q.c, g[0] + q.x + q.vx * w * .6, g[1] + q.g * min(1, w / land) - h, u > land ? z + 1 : z, z); return true; }); }

  /* ---------- talking to everybody else who is here ---------- */
  const send = m => { if (api && api.net) api.net.send({ ...m, id: me }); }, r3 = p => p.map(v => round(v * 1000) / 1000);
  let toldAt = 0, asked = 0; const answer = () => { if (asked) return; asked = setTimeout(() => { asked = 0; tell(); }, 100 + rnd() * 900); }; function tell() { const d = on && !document.hidden && list.get(me); if (!d) return; toldAt = performance.now(); send({ t: 'at', p: r3(d.p), to: d.to ? r3(d.to) : null, h: round(d.hp) }); }
  const place = v => Array.isArray(v) && v.length === 3 && v.every(Number.isFinite) && abs(hypot(...v) - 1) < .05 ? unit(v) : null;
  function heard(m) { // whatever arrives was written on somebody else's phone, so only what makes sense gets through
    if (!on || !m || typeof m !== 'object') return; if (m.t === 'who') return answer(); if (typeof m.id !== 'string' || m.id === me || api.own(m.id)) return; const ms = performance.now(), was = list.has(m.id);
    const q = seenAt[m.id] ??= { n: 0, at: ms }; if (ms - q.at > 5000) { q.n = 0; q.at = ms; } if (++q.n > 60 && m.t !== 'ko') return; if (!api.heard(m)) { if (was) crowd(); return; } if (!was) crowd(); const d = list.get(m.id); if (!d) return;
    if (!was) { const p = place(m.p); if (p) d.p = p; does(d, 'wave', 1500); }
    if (m.t === 'hi') { const p = place(m.p); if (p) d.p = p; if (d.out) { d.out = 0; d.hp = FULL; } answer(); }
    if (m.t === 'hi' || m.t === 'at') { if (Number.isFinite(m.h)) d.hp = max(1, min(FULL, m.h)); }
    if (m.t === 'at') { const p = place(m.p), to = place(m.to); if (p) { const far = apart(p, d.p) * R; if (far > 3) d.p = p; else if (far > .05) d.slip = p; } d.to = to; }
    if (m.t === 'hit' && ms - (d.blow || 0) > REST - 250) { d.blow = ms; const o = find(m.to); if (!d.out && Gear.armed(wear(d).n)) swing(d, o && o !== d ? o : null, abs(m.n | 0) % 997); }
    if (m.t === 'slay' && typeof m.k === 'string' && m.k.length < 24) { const b = mobs.get(m.k); if (b) slay(b, d); }
    if (m.t === 'hp' && Number.isFinite(m.v)) health(d, max(1, min(FULL, m.v)));
    if (m.t === 'ko' && !d.out) { health(d, 0); gone(d, list.get(m.by)); if (m.by === me) api.won(d.a); else { const w = list.get(m.by); if (w) speak(w, 'Win!'); } }
    if (m.t === 'pour' && !d.out && ms - (d.beat || 0) > FLOW.beat - 120) { // nobody can shoot for longer than a full power lasts
      d.heat = max(0, (d.heat || 0) - (ms - (d.beat || 0)) / FLOW.rest) + FLOW.beat / FLOW.full; d.beat = ms; if (d.heat > 2.4) return; const o = find(m.to), to = o && o !== d && !o.out ? o : null; d.to = null; d.safe = 0; if (to) { aimed(d, to.p); soak(d, to); } d.pour = { to: to ? to.id : '', till: ms + FLOW.beat + 220 }; }
    if (m.t === 'hug') { const o = list.get(m.to); if (o && o !== d) hug(d, o); }
    if (m.t === 'do') { if (m.a === 'say') speak(d, WORDS[abs(m.n | 0) % WORDS.length]); else if (m.a === 'wave' || m.a === 'danceA') does(d, m.a, m.a === 'wave' ? 1800 : 3600); }
  }
  function hug(a, b) { const s = side(b.p, a.p); a.p = step(b.p, s, .75 / R); a.to = b.to = null; does(a, 'love', 2400); does(b, 'love', 2400); for (const d of [a, b]) if (d.id === me && d.hp < FULL) hurt(d, -10); }

  /* ---------- your own turn ---------- */
  const mine = () => list.get(me);
  function nearest(folk) { const d = mine(); let best = null, low = 9; if (!folk) { for (const o of mobs.values()) if (!o.out && o.up > .5) { const a = apart(o.p, d.p) - (o.on === me ? .01 : 0); if (a < low) { low = a; best = o; } } if (low * R < 4.5) return best; best = null; low = 9; } // whatever bites comes first
    for (const o of list.values()) if (o !== d && !o.out) { const a = apart(o.p, d.p); if (a < low) { low = a; best = o; } } return low * R < 6 ? best : null; }
  const target = folk => { const o = folk ? list.get(aim) : find(aim); return o && !o.out ? o : nearest(folk); };
  // your relic: walks up to whoever you chose if they are too far, then hits
  let struck = 0; function strike() {
    const d = mine(), ms = performance.now(); if (!d || d.out || ms - struck < REST || !Gear.armed(wear(d).n)) return; const o = target(); if (!o || o.out) { if (!o) api.say('Nobody is close enough. Tap somebody first.'); struck = ms; swing(d, null, 0); send({ t: 'hit', to: '', n: 0 }); return; }
    if (!aim) { aim = o.id; api.aim(o.a); } if (apart(o.p, d.p) * R > Gear.REACH[Gear.of(wear(d).n).hits]) { d.chase = o.id; d.until = 0; return; }
    struck = ms; d.chase = ''; const n = floor(rnd() * 997); swing(d, o, n); send({ t: 'hit', to: o.id, n }); }
  function chase(d) { const o = find(d.chase); if (!o || o.out || keys.x || keys.y) { d.chase = ''; return; } if (apart(o.p, d.p) * R <= Gear.REACH[Gear.of(wear(d).n).hits] * .92) { d.to = null; tell(); strike(); return; } const to = step(o.p, side(o.p, d.p), .8 / R), old = d.to; d.to = to; if (!old || apart(old, to) * R > .8) { if (performance.now() - toldAt > 250) tell(); } }
  function act(k) {
    const d = mine(), ms = performance.now(); if (!d || d.out) return; d.chase = ''; if (ms - spoke < 500) return; spoke = ms;
    if (k === 'hug') { const o = target(1); if (!o) return api.say('Nobody is close enough to hug.'); if (apart(o.p, d.p) * R > 1.4) { d.to = step(o.p, side(o.p, d.p), .75 / R); d.then = o.id; tell(); return; } hug(d, o); send({ t: 'hug', to: o.id }); return; }
    const n = floor(rnd() * WORDS.length); if (k === 'say') speak(d, WORDS[n]); else does(d, k, k === 'wave' ? 1800 : 3600); send({ t: 'do', a: k, n });
  }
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
  const art = (rows, c, w = '#ffffff') => { const h = document.createElement('canvas'), q = h.getContext('2d'); h.width = rows[0].length; h.height = rows.length; rows.forEach((r, j) => [...r].forEach((v, i) => { if (v !== '.') { q.fillStyle = v === '#' ? '#000000' : v === 'w' ? w : c; q.fillRect(i, j, 1, 1); } })); return h; }, arts = {};
  const SHAPE = { drop: ['...#...', '..#c#..', '..#c#..', '.#ccc#.', '#cwccc#', '#ccccc#', '.#####.'], seed: ['..###..', '.#c#c#.', '#cc#cc#', '#c###c#', '.##c##.', '..###..'], star: ['...#...', '..#c#..', '###c###', '#ccwcc#', '.#ccc#.', '#cc#cc#', '##...##'] };
  const pict = (k, c) => arts[k + c] ??= art(SHAPE[k] || SHAPE.star, c), tone = m => /^#/.test(m.two) && /^#(000000|ffffff|bfbfbf|404040)$/i.test(m.hex) && m.n > 2 ? m.two : m.hex;
  const stamp = (k, c, a, b, s = 1) => { const p = pict(k, c); x.drawImage(p, round(a - p.width * s / 2), round(b - p.height * s / 2), p.width * s, p.height * s); };

  const box2 = (c, a, b, w, h) => { x.fillStyle = c; x.fillRect(round(a), round(b), round(w), round(h)); };
  // little squares with one black line around all of them together
  const squares = L => { x.fillStyle = '#000'; for (const [, a, b, z] of L) x.fillRect(round(a - z / 2) - 1, round(b - z / 2) - 1, z + 2, z + 2); for (const [c, a, b, z] of L) { x.fillStyle = c; x.fillRect(round(a - z / 2), round(b - z / 2), z, z); } };
  // OMIINS: small round coins in every color, turning around
  const RAIN = ['#ff2d3d', '#ff9d00', '#ffe600', '#19e06b', '#00c2ff', '#8a4dff', '#ff3dbb'], FACES = [['###', '#c#', '#c#', '#c#', '#c#', '#c#', '###'], ['..###..', '.#ccc#.', '#ccccc#', '#ccccc#', '#ccccc#', '.#ccc#.', '..###..'], ['.###.', '#ccc#', '#ccc#', '#ccc#', '#ccc#', '#ccc#', '.###.']], minted = {};
  const omiin = (face, tint) => minted[face + '|' + tint] ??= (() => { const r = FACES[face], c = document.createElement('canvas'), q = c.getContext('2d'); c.width = r[0].length; c.height = r.length; r.forEach((w, j) => [...w].forEach((v, i) => { if (v !== '.') { q.fillStyle = v === '#' ? '#000' : i + j === 3 ? '#fff' : RAIN[(i + j + tint) % 7]; q.fillRect(i, j, 1, 1); } })); return c; })();
  const coin = (a, b, ms, k) => { const p = omiin([1, 1, 1, 2, 0, 2][floor(ms / 90 + k) % 6], (floor(ms / 110) + k) % 7), z = 1.36; x.drawImage(p, round(a - p.width * z / 2), round(b - p.height * z / 2), p.width * z, p.height * z); };
  function person(d, ms, t) {
    const v = see(d.p); if (v[2] < -.9 || d.out) return; const X = cx + v[0] * R * PX, Y = cy - v[1] * R * PX, lean = Math.atan2(v[0], max(v[1], -.1) + .8), big = .86 + .14 * cl(v[2] + .3);
    const acts = ms < d.until, anim = acts && d.act === 'slash' ? 'slash' : pouring(d, ms) ? 'shoot' : acts ? d.act : d.to ? 'walk' : 'idle', T = anim === 'slash' || anim === 'hurt' ? min(.43, (ms - (d.cut || 0)) / 1000) : anim === 'walk' ? (d.gone || 0) * .52 : t + d.tick;
    if (d.id === aim) { x.strokeStyle = '#000'; x.lineWidth = 2; x.setLineDash([4, 3]); x.lineDashOffset = -t * 12; x.beginPath(); x.ellipse(X, Y, 19, 9, 0, 0, 7); x.stroke(); x.setLineDash([]); }
    x.fillStyle = d.id === me ? 'rgb(0 0 0/.42)' : 'rgb(0 0 0/.2)'; x.beginPath(); x.ellipse(X, Y, 11, 4.5, 0, 0, 7); x.fill();
    x.save(); x.translate(X, Y); x.rotate(lean); x.scale(big, big); x.globalAlpha = ms < d.safe && floor(ms / 140) % 2 ? .45 : 1; x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(body(d, dress2(d), anim, d.dir, T), -N / 2 * TALL, (3 - N) * TALL, N * TALL, N * TALL); x.imageSmoothingEnabled = false; x.globalAlpha = 1;
    if (api.aura) Aura.draw(x, api.aura(d.a), t + d.tick);
    if (d.goo.length) { d.goo = d.goo.filter(q => ms - q.at < q.w.life); squares(d.goo.map(q => { const u = (ms - q.at) / q.w.life; return [q.c, q.x, q.y + (q.w.fall || 0) * u - (q.w.rise || 0) * u, max(1, round(q.w.z * min(1, (1 - u) * 3)))]; })); }
    x.restore(); d.at = [X, Y, lean, big];
    if (d.hp < FULL || d.id === aim) { x.save(); x.translate(X, Y); x.rotate(lean); const w = 30 * big; box2('#000', -w / 2 - 1, 5, w + 2, 5); box2('#fff', -w / 2, 6, w, 3); box2(d.hp > 50 ? '#19c85f' : d.hp > 25 ? '#ff9d00' : '#ff1f3d', -w / 2, 6, max(1, w * d.hp / FULL), 3); x.restore(); }
  }
  const spot = (d, a, b) => { const [X, Y, l, k] = d.at; return [X + (a * cos(l) - b * sin(l)) * k, Y + (a * sin(l) + b * cos(l)) * k]; }; // a place on somebody, 0,0 is between the feet
  function powers(ms, dt) {
    for (const d of list.values()) if (pouring(d, ms) && d.at) { // new squares leave the hand
      const n = Magic.of(d.a).n, o = d.pour.to ? find(d.pour.to) || null : null, way = wayOf(Magic.ALL[n]); d.drip = (d.drip || 0) + dt * (still ? 14 : way.z > 3 ? 44 : 62); const far = o && o.at ? hypot(o.at[0] - d.at[0], o.at[1] - d.at[1]) : 70;
      while (d.drip > 1) { d.drip--; if (flow.length < 420) flow.push({ from: d, to: o, way, c: Stuff.shades(n)[floor(rnd() * 4)], at: ms - rnd() * 16, for: 130 + far * 2.6, x: (rnd() - .5) * (o && o.mob ? 8 : 17), y: o && o.mob ? (rnd() - .5) * 7 : -10 - rnd() * 32, k: rnd() * 7, dir: d.dir }); }
    }
    const L = []; flow = flow.filter(q => {
      const u = (ms - q.at) / q.for, w = q.way; if (!q.from.at || (q.to && (!q.to.at || q.to.out))) return false; if (u >= 1) { if (q.to && !q.to.mob) { q.to.goo.push({ x: abs(q.y) > 24 ? q.x : q.x * .6, y: q.y, c: q.c, w, at: ms }); if (q.to.goo.length > 28) q.to.goo.shift(); } return false; }
      if (see(q.from.p)[2] < -.15 || (q.to && see(q.to.p)[2] < -.15)) return true; const A = spot(q.from, ...HANDS[q.dir]), a = q.dir * PI / 4, B = q.to ? spot(q.to, q.x, q.y) : [A[0] + sin(a) * 74 + q.x, A[1] + cos(a) * 60 + q.x * .8], l = hypot(B[0] - A[0], B[1] - A[1]) || 1, s = (sin(u * 9 + q.k) * (w.wob || 0) + (w.jag ? ((floor(u * 7) + floor(q.at / 90)) % 2 ? 1 : -1) * w.jag : 0)) * sin(u * PI);
      L.push([q.c, A[0] + (B[0] - A[0]) * u - (B[1] - A[1]) / l * s, A[1] + (B[1] - A[1]) * u + (B[0] - A[0]) / l * s - sin(u * PI) * (w.arc || 0), q.to || u < .6 ? w.z : max(1, round(w.z * (1 - u) * 2.5))]); return true;
    }); squares(L);
  }
  function spoils(ms, on2) {
    bursts = bursts.filter(b => {
      const t = ms - b.at, g = on2(b.p); if (t > 2300) return false; if (!g) return true; const w = b.by && list.has(b.by.id) && !b.by.out && b.by.at ? spot(b.by, 0, -22) : null;
      if (t < 160 && !b.small) { for (let i = 0; i < 10; i++) { const a = i * .63, z = 8 + t / 9; box2('#000', g[0] + sin(a) * z - 2, g[1] - 22 + cos(a) * z - 2, 5, 5); box2(RAIN[i % 7], g[0] + sin(a) * z - 1, g[1] - 22 + cos(a) * z - 1, 3, 3); } }
      b.coins.forEach((q, i) => {
        const u = cl(t / 560), hop = u < .7 ? sin(u / .7 * PI * .5 + PI * .5 * (u / .7)) * q.up : sin((u - .7) / .3 * PI) * 5, a = g[0] + q.x * u, h = g[1] + q.y * u - 22 * (1 - u) - max(0, hop); if (!w) { if (t < 1700 || floor(t / 80) % 2) coin(a, h, ms, q.tint); return; }
        const f = cl((t - 780 - q.late) / 420); if (f >= 1) { if (t - 1200 - q.late < 120) box2(RAIN[i % 7], w[0] + q.x * .5 - 1, w[1] + q.y - 1, 3, 3); return; } const e = f * f; coin(a + (w[0] - a) * e, h + (w[1] - h) * e - sin(f * PI) * 16, ms, q.tint);
      }); return true;
    });
  }
  let signs = [];
  function label(d, ms) {
    const v = see(d.p); if (v[2] < -.6 || !d.at || d.out) return; const [X, Y, lean, big] = d.at, h = (50 + (d.a.look.halo ? 9 : 0)) * big * Z, px = X * Z + sin(lean) * h, py = Y * Z - cos(lean) * h, f = max(16, round(W / Z < 200 ? 16 : 17)) * (Z / 1.5) * .8, talk = ms < d.sayTo && d.say, name = d.id === aim || d.id === me || list.size < 40;
    x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.font = `400 ${f}px "Jersey 15", "Jersey 10", monospace`; let y = max(f * 1.4, py - 4 * Z);
    const plate = (s, a, b, c, g) => { const w = x.measureText(s).width + f * .7, l = max(2, min(W - w - 2, a - w / 2)); for (let i = 0; i < 6 && signs.some(q => abs(q[0] - l - w / 2) < (q[1] + w) / 2 + 4 && abs(q[2] - b) < f * 1.6); i++) b = max(f * 1.2, b - f * .8); signs.push([l + w / 2, w, b]); y = b; x.fillStyle = c; x.fillRect(round(l - Z * .8), round(b - f * 1.02 - Z * .8), round(w + Z * 1.6), round(f * 1.32 + Z * 1.6)); x.fillStyle = g; x.fillRect(round(l), round(b - f * 1.02), round(w), round(f * 1.32)); x.fillStyle = c; x.fillText(s, l + w / 2, b); };
    if (name) { plate(api.name(d.a).toUpperCase(), px, y, d.id === me ? '#ffffff' : '#000000', d.id === me ? '#000000' : '#ffffff'); y -= f * 1.75; } if (talk) plate(d.say.toUpperCase(), px, max(f * 1.2, y), '#000000', '#ffd60a');
  }

  function tagged(m) { if (!m.at || m.out || m.on) return; const f = max(16, round(W / Z < 200 ? 16 : 17)) * (Z / 1.5) * .8, s = m.K.name, X = m.at[0] * Z, Y = (m.at[1] - (m.mob === 'worm' ? 15 : 21)) * Z; x.font = `400 ${f}px "Jersey 15", "Jersey 10", monospace`; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; const w = x.measureText(s).width + f * .7; x.fillStyle = '#fff'; x.fillRect(round(X - w / 2 - Z * .8), round(Y - f * 1.02 - Z * .8), round(w + Z * 1.6), round(f * 1.32 + Z * 1.6)); x.fillStyle = '#000'; x.fillRect(round(X - w / 2), round(Y - f * 1.02), round(w), round(f * 1.32)); x.fillStyle = '#fff'; x.fillText(s, X, Y); }

  function move(d, dt, ms) {
    if (d.id === me && !d.out) { if (d.hp < FULL && ms - (d.hitAt || 0) > 6000) { const b = d.hp; d.hp = min(FULL, d.hp + dt * 4); if (floor(b / 10) !== floor(d.hp / 10)) send({ t: 'hp', v: round(d.hp) }); } if (d.chase) chase(d); pour(d, dt, ms); }
    if (d.out) { if (ms - d.goneAt > 2600 && d.id !== me) list.delete(d.id); return; }
    if (d.slip) { const a = apart(d.p, d.slip), k = dt * 5 / R; if (d.to || a <= k) { if (!d.to) d.p = d.slip; d.slip = null; } else d.p = step(d.p, side(d.p, d.slip), k); }
    if (ms < d.until || pouring(d, ms)) return;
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
    // on a short phone the sphere sinks a little, so your name never sits on the title
    const you = list.get(me), top = cv.clientWidth ? 60 * sw / cv.clientWidth : 0; if (you) cy = max(cy, top + 66 + (you.a.look.halo ? 9 : 0) + RR * cos(TILT));
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H); x.imageSmoothingEnabled = false; x.setTransform(Z, 0, 0, Z, 0, 0);
    const now = Date.now(); rise(now); for (const m of [...mobs.values()]) prowl(m, dt, ms, now);
    const L = [...list.values(), ...mobs.values()].map(q => [see(q.p)[2] + (q.on ? .0005 : 0), q]).sort((a, c) => a[0] - c[0]).slice(-190); for (const [z, q] of L) if (z < 0) q.mob ? q.at = null : person(q, ms, t);
    ball ??= sphere(); x.drawImage(ball, cx - ball.width / 2, cy - ball.height / 2);
    x.fillStyle = '#b9b9c2'; for (const p of dots) { const v = see(p); if (v[2] > .08) x.fillRect(cx + v[0] * RR, cy - v[1] * RR, 1.5, 1 + v[2]); }
    const on2 = (p, q) => { const v = see(p); return v[2] > -.1 ? [cx + v[0] * RR, cy - v[1] * RR - (q || 0) * .8, v] : null; };
    for (const [z, q] of L) if (z >= 0) q.mob ? critter(q, ms, t, on2) : person(q, ms, t); drips(ms, on2);
    soaks = soaks.filter(q => ms < q.at || soaked(q, ms)); powers(ms, dt);
    blows = blows.filter(b => {
      const u = (ms - b.at) / b.for; if (u < 0) return true; const a = apart(b.a, b.to.p), dd = side(b.a, b.to.p), high = b.to.mob ? (b.to.on ? 24 : b.to.h + b.to.K.tall) : 26; if (u >= 1) { const p = on2(b.to.p, 26); land(b, ms); if (p) pops.push({ hit: 1, x: 0, d: b.to, at: ms, c: tone(Magic.ALL[b.g.n]) }); return false; }
      if (!b.q.flies) return true; const p = on2(step(b.a, dd, a * u), mix(24, high, u) + sin(u * PI) * 5), s = on2(b.from.p, 24); if (!p) return true; const c = b.g.n === 0 ? '#ffffff' : tone(Magic.ALL[b.g.n]);
      if (b.q.flies === 'line' && s) { for (const [wd, col] of [[4.4, '#000'], [2.4, c]]) { x.strokeStyle = col; x.lineWidth = wd; x.beginPath(); x.moveTo(s[0], s[1]); x.quadraticCurveTo((s[0] + p[0]) / 2, s[1] - 18, p[0], p[1]); x.stroke(); } }
      else if (b.q.flies === 'me') { const q = Sprite.relicArt(b.g.n, b.g.weapon, b.g.hue, false, 1), n = on2(step(b.a, dd, a * min(1, u + .05))) || p, spin = /Boom|Shur/.test(b.q.name) ? ms / 45 : Math.atan2(n[1] - p[1] - (n[1] - p[1]) * .5, n[0] - p[0]) + (b.q.name[0] === 'B' ? 0 : PI / 2); x.save(); x.translate(p[0], p[1]); x.rotate(spin); x.drawImage(q, -17, -17, 34, 34); x.restore(); }
      else stamp(b.q.flies === 'wave' ? 'star' : b.q.flies, c, p[0], p[1], 1.5); return true; });
    pops = pops.filter(q => { const u = (ms - q.at) / (q.hit ? 200 : 900); if (u >= 1 || !q.d.at) return false; const [X, Y0, l, k] = q.d.at, Y = Y0 + (q.d.mob ? 24 * k : 0); if (q.hit) { for (let i = 0; i < 7; i++) { const w = i * .9, z = 6 + u * 16; box2('#000', X + sin(w) * z - 2, Y - 24 * k + cos(w) * z - 2, 5, 5); box2(i % 2 ? '#fff' : q.c, X + sin(w) * z - 1, Y - 24 * k + cos(w) * z - 1, 3, 3); } return true; } return true; });
    spoils(ms, on2); x.setTransform(1, 0, 0, 1, 0, 0); signs = [];
    x.textAlign = 'center'; for (const q of pops) if (!q.hit && q.d.at) { const [X, Y, l, k] = q.d.at, u = (ms - q.at) / 900, z = 26 * Z / 1.5; x.font = `400 ${z}px "Jersey 10", "Jersey 15", monospace`; x.globalAlpha = cl((1 - u) * 3); const t1 = q.gain ? '+' + q.gain : q.n > 0 ? '-' + q.n : '+' + -q.n, a = (X + (q.d.mob ? 9 : 20) * k) * Z, b = (Y - (q.d.mob ? 6 : 34) * k - u * 22) * Z; x.lineWidth = z / 5; x.lineJoin = 'round'; x.strokeStyle = '#000'; x.strokeText(t1, a, b); x.fillStyle = q.gain ? RAIN[floor(ms / 90) % 7] : q.n > 0 ? '#fff' : '#19e06b'; x.fillText(t1, a, b); x.globalAlpha = 1; } for (const [z, q] of L.reverse()) if (!q.mob) label(q, ms); else if (q.id === aim) tagged(q);
  }

  /* ---------- fingers and keys ---------- */
  const pt = e => { const b = cv.getBoundingClientRect(), k = W / b.width / Z; return [(e.clientX - b.left) * k, (e.clientY - b.top) * k]; };
  const ground = (X, Y) => { const a = (X - cx) / (R * PX), b = (cy - Y) / (R * PX), d = a * a + b * b; if (d > 1) return null; const c = sqrt(1 - d); return unit(add(add(by(axes[0], a), axes[1], b), axes[2], c)); };
  function who(X, Y) { let best = null, low = 26; for (const d of list.values()) { if (d.id === me || d.out || !d.at || see(d.p)[2] < -.1) continue; const [a, b, l, k] = d.at, h = 22 * k, u = hypot((X - a - sin(l) * h) * 1.25, (Y - b + cos(l) * h) * .85); if (u < low) { low = u; best = d; } } for (const m of mobs.values()) if (m.at && !m.out && m.up > .4) { const u = hypot(X - m.at[0], Y - m.at[1]) * (m.mob === 'worm' ? 1.3 : .95); if (u < low) { low = u; best = m; } } return best; }
  function down(e) { if (!axes) return; drag = { x: e.clientX, y: e.clientY, far: 0 }; try { cv.setPointerCapture(e.pointerId); } catch (q) {} }
  function moved(e) { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.far += hypot(dx, dy); drag.x = e.clientX; drag.y = e.clientY; if (drag.far < 9) return; const k = W / cv.getBoundingClientRect().width / Z / (R * PX), r = axes[0]; cam.u = unit(add(add(cam.u, r, -dx * k), cam.f, dy * k)); cam.f = side(cam.u, add(cam.u, cam.f)); loose = performance.now() + 2500; }
  function up(e) {
    const g = drag; drag = null; if (!g || g.far >= 9 || e.type !== 'pointerup') return; const [X, Y] = pt(e), d = mine(), o = who(X, Y); if (!d) return; loose = 0;
    if (o) { aim = aim === o.id ? '' : o.id; face(d, o.p); api.aim(aim && o.a); return; } const p = ground(X, Y); if (!p) { aim = ''; api.aim(null); return; } d.until = 0; d.then = ''; d.chase = ''; d.want = 0; if (d.out) return; d.to = p; tell();
  }
  const KEY = { ArrowLeft: ['x', -1], ArrowRight: ['x', 1], ArrowUp: ['y', 1], ArrowDown: ['y', -1] };
  const press = e => { if (!on || document.querySelector('dialog[open]') || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return; const k = KEY[e.key]; if (!k) return; e.preventDefault(); const v = e.type === 'keydown' ? k[1] : 0, was = keys[k[0]]; keys[k[0]] = v; if (v && was !== v) setTimeout(tell, 60); };
  addEventListener('keydown', press); addEventListener('keyup', press); addEventListener('blur', () => { keys = {}; held = false; });
  document.addEventListener('visibilitychange', () => { if (!on) return; if (document.hidden) send({ t: 'bye' }); else hello(); }); addEventListener('pagehide', () => { if (on) send({ t: 'bye' }); });
  const hello = () => { const d = mine(); if (d) send({ t: 'hi', p: r3(d.p), h: round(d.hp) }); };

  /* a: { people, own, heard, name, say, aim, fuel, net } */
  function enter(canvas, id, a) {
    leave(); cv = canvas; x = cv.getContext('2d'); api = a; me = id; aim = ''; R = 0; flow = []; soaks = []; bursts = []; blows = []; pops = []; mobs = new Map(); blood = []; slot = 0; met = {}; fuel = 1; hot = held = false; atLeast = beatAt = 0; shownFuel = ''; struck = 0; keys = {}; seenAt = {}; drag = null; loose = 0; crowd(); const d = mine(); if (!d) return; d.to = d.pour = null; d.goo = []; d.out = 0; d.want = 0; d.chase = ''; d.hp = FULL; d.safe = performance.now() + 4000; cam.u = d.p; cam.f = side(d.p, [.1, 1, .2]); on = true; last = 0;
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
  return { enter, leave, hold, strike, act, crowd: () => { if (on) crowd(); }, peek, get on() { return on; }, get me() { return me; }, debug: { list, size, heard, get mobs() { return mobs; }, put, beat: (id, by) => slay(mobs.get(id), list.get(by)), get R() { return R; }, aim: id => { aim = id; }, cam } };
})();
