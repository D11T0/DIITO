/* IIDON: a white ball with nothing on it, where everybody meets. The more people are in it, the bigger it is. Each person has one identity in here at a time.
   You walk with the stick, use the power of your TIIT, talk out loud and use emotes. How powers look and what they do is in fx.js, and what two of them make together in power.js.
   Only people who are inside right now are on it. A finger on the ground sprays the substance of your TIIT there (ground.js), and what is drawn stays until midnight in New York.
   Places on the ball are arrows of length 1 from its middle. The powers live on a flat plane around you (a DIITO is 67 tall), and the pen bends that plane onto the ball. */
const Ent = (() => {
  const { sin, cos, min, max, abs, PI, round, hypot, sqrt, floor, random: rnd } = Math, still = matchMedia('(prefers-reduced-motion:reduce)').matches, { World, Ent: Body, CD, KIND, say: SAYS } = WORLD;
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], by = (a, k) => [a[0] * k, a[1] * k, a[2] * k], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = a => { const l = hypot(...a); return l > 1e-6 ? by(a, 1 / l) : [0, 1, 0]; }, cl = (v, a = 0, b = 1) => max(a, min(b, v)), hash = (a, b = 0) => { const v = sin(a * 127.1 + b * 311.7) * 43758.5453; return v - floor(v); };
  const side = (p, to) => { const s = add(to, p, -dot(p, to)); return hypot(...s) < 1e-5 ? unit(cross(p, abs(p[1]) < .9 ? [0, 1, 0] : [1, 0, 0])) : unit(s); }; // which way along the ground
  const seedOf = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }, home = id => { const h = seedOf(id), z = (h % 1000) / 500 - 1, a = (h >>> 10) % 1000 / 1000 * 2 * PI, r = sqrt(1 - z * z); return unit([r * cos(a), z, r * sin(a)]); };
  const PHI = 52 * PI / 180, SP = sin(PHI), CP = cos(PHI), TALL = 67, KIN = { 22: 8, 23: 0, 24: 7, 25: 17, 26: 18, 27: 12 }, RAIN = ['#ff2d3d', '#ff9d00', '#ffe600', '#19e06b', '#00c2ff', '#8a4dff', '#ff3dbb'];
  const big = (all, here) => 150 + 22 * sqrt(max(1, all)) + 28 * sqrt(max(1, here)); // how wide the ball is, from everybody who lives on it and everybody who is in right now
  const nOf = e => Magic.of(e.acc).n, kin = n => KIN[n] ?? n;

  /* ---------- the pen, bent over the ball ---------- */
  class Ball extends FX.Pen {
    constructor(g) { super(g); this.s = 2; this.sp = SP; this.cp = .98; this.R = 300; }
    at(x, z) { const d = hypot(x, z), a = min(d / this.R, PI), k = d > .001 ? sin(a) / d : 1 / this.R; return [x * k, cos(a), z * k]; } // from the middle of the ball: right, up, to the front
    P(w) { const q = this.at(w[0] - this.x, w[2] - this.z), R = this.R; return [this.cx + q[0] * R * this.s, this.cy + (q[2] * R * SP + R * (1 - q[1]) * CP - w[1] * this.cp) * this.s]; }
    see(x, z) { const q = this.at(x - this.x, z - this.z); return q[1] * SP + q[2] * CP; } // above 0 is this side of the ball
  }
  /* ---------- what somebody looks like ---------- */
  const ANIMS = Object.fromEntries(['idle', 'run', 'hit', 'a', 's', 'web', 'webs', 'wave', 'yay', 'eat'].map(k => [k, [0, Fig.ANIM[k].f, Fig.LONG[k]]])), glow = new WeakMap();
  const light = e => { const n = nOf(e); return n === 0 ? '#3a3a44' : n === 2 ? '#9aa3b5' : Magic.fill(Magic.get(n)); };
  function holo(c, col) { // a hologram: in the color of its magic, with lines missing
    let m = glow.get(c); if (m && m.col === col) return m; m = document.createElement('canvas'); m.width = c.width; m.height = c.height; m.x = c.x; m.y = c.y; m.col = col; const q = m.getContext('2d'); q.globalAlpha = .82; q.drawImage(c, 0, 0); q.globalAlpha = .36; q.globalCompositeOperation = 'source-atop'; q.fillStyle = col; q.fillRect(0, 0, m.width, m.height); q.globalCompositeOperation = 'destination-out'; q.globalAlpha = .6; for (let y = floor(-c.y) % 6; y < m.height; y += 6) q.fillRect(0, y, m.width, 2); glow.set(c, m); return m;
  }
  class Skin {
    constructor() { this.anims = ANIMS; this.s = 2; this.ox = this.oy = 0; }
    pic(e) {
      const l = e.acc.look, F = Fig.of(l); this.hand = HANDS[F.b]; const mood = e.has('nap') || e.act === 'nap' ? 'Sleepy' : e.has('hurt') || e.has('zap') || e.has('float') || e.has('panic') ? 'Wow' : e.has('heal') ? 'Grin' : e.has('dance') || e.act === 'laugh' ? 'Laugh' : '';
      const q = Fig.frame(l, e.m, e.me || W.ents.length < 9 || Doll.ANIM[e.m].cast ? e.f : e.f - e.f % (W.ents.length < 20 ? 2 : 4), e.dirn || 0, mood); e.shown = !!q; if (!q) return []; const c = e.holo ? holo(q.c, light(e)) : q.c; e.flip = q.flip; this.ox = c.x; this.oy = c.y; return [c, 0, 0, c.width, c.height];
    }
  }
  const DO = { wave: 1.8, danceA: 4.2, jump: 1.9, snack: 4.4, nap: 6, love: 2.2, laugh: 2.2 }, MOVE = { wave: 'wave', jump: 'yay', snack: 'eat', love: 'yay', laugh: 'yay' }; // emotes, and how long they last
  class Ground extends World {
    add(f) { f.by ??= this.cur; return super.add(f); } // everything remembers who made it, so what happens behind the ball stays there
    tick(e, dt) { this.cur = e; super.tick(e, dt); }
    step(dt) {
      this.t += dt; this.sh = max(0, this.sh - dt * 9); for (const e of this.ents) this.tick(e, dt); for (const f of this.fx) { this.cur = f.by; f.t += dt; if (f.step) f.step(dt); } this.cur = null; this.fx = this.fx.filter(f => f.t < f.life && f.by && !f.by.gone); if (this.fx.length > 90) this.fx.splice(0, this.fx.length - 90);
    }
    st(e, k, d, who) {
      if (e === me && who && who !== me) { if (me.safe > 0 && !KIND.includes(k)) return; d = min(d, k === 'scram' ? 4 : 2.2); clearTimeout(me.sf); me.sf = setTimeout(() => { if (me) { me.safe = 6; tell(); } }, d * 1000); soon(); } // a moment of peace after every hit
      if (e.safe > 0 && e !== me && who && who !== e && !KIND.includes(k)) return; super.st(e, k, d, who);
    }
    frame(e) {
      super.frame(e); const c = e.cast; if (c) { c.fi = Doll.cue(c.q ?? c.t); e.m = c.sheet in ANIMS ? c.sheet : 'a'; e.f = c.fi; return; }
      if (e.act !== e.act1) { e.act1 = e.act; e.t2 = e.t; } if (e.act && e.m === 'idle' && MOVE[e.act]) { const m = MOVE[e.act], a = ANIMS[m]; e.m = m; e.f = floor((max(0, e.t - e.t2) / a[2] % 1) * a[1]); }
      if (e.spray > 0 && !e.go && e.m === 'idle') { e.m = 'a'; e.f = 3; } // the palm stays out while something comes out of it
      if (still && e.m === 'idle') e.f = 0;
    }
    body(L, e) {
      const was = e.st.scram; if (e.tear > 0 || e.holo && !still && hash(floor(this.t * 4), e.seed) > .94) e.st.scram = 1; const a = e.act, up = a === 'jump' ? abs(sin(e.t * 6)) * 22 : a === 'laugh' ? abs(sin(e.t * 9)) * 3 : 0; if (up && !still) e.y += up; super.body(L, e); e.st.scram = was; if (e.shown && a === 'snack' && e.m === 'eat') { const p = L.P([e.x, e.y, e.z]); Fig.food(L.g, { m: 'eat', f: e.f, d: e.dirn > 1 && e.dirn < 5 ? 1 : e.dirn === 7 || e.dirn > 4 ? 7 : e.dirn, flip: e.flip }, 'pizza', e.t % 3.2, p[0], p[1], 1); }
      if (e.shown && api.aura && !e.holo && !e.has('hide')) { const u = api.aura(e.acc); if (u) { const p = L.P([e.x, e.y, e.z]), g = L.g; g.save(); g.translate(round(p[0]), round(p[1])); g.scale(2, 2); Aura.draw(g, u, this.t + e.seed); g.restore(); } }
      if (e.crown > 0) { const q = Power.art('crown'), p = L.P([e.x, e.y + TALL * e.size, e.z]), g = L.g; g.drawImage(q, round(p[0] - q.width), round(p[1] - q.height - 4), q.width * 2, q.height * 2); } if (up && !still) e.y -= up;
    }
  }

  let cv, hi, g, h, L, W = null, api = null, me = null, on = false, list = new Map(), aim = '', R = 0, goal = 300, X = [1, 0, 0], F = [0, 0, 1], w = 0, hh = 0, px = .667, dpr = 1, last = 0, seenAt = {}, keys = {}, dots = [], floorPic = null, floorKey = '', things = [], casts = [], signs = [], glitch = 0, sx = 0, sz = 0, toldAt = 0, toldP = null, toldGo = 0, shown = '', spoke = 0;
  // ---- from the ball to the plane around me and back. X is to the right of me, F to the front
  const plane = u => { const c = cl(dot(me.u, u), -1, 1), a = Math.acos(c); if (a < 1e-5) return [me.x, me.z]; const s = add(u, me.u, -c), l = hypot(...s) || 1; return [me.x + dot(s, X) / l * a * R, me.z + dot(s, F) / l * a * R]; };
  function shift(e, dx, dz) { // somebody walked on the plane: take them along on the ball
    const l = hypot(dx, dz); if (l < 1e-4) return; const c = cl(dot(me.u, e.u), -1, 1), a = Math.acos(c); let d = add(by(X, dx / l), F, dz / l); if (a > 1e-4) { const v = by(add(e.u, me.u, -c), 1 / sin(a)), n = cross(me.u, v), p = dot(d, v), q = dot(d, n); d = add(by(add(by(me.u, -sin(a)), v, cos(a)), p), n, q); } const k = l / R; e.u = unit(add(by(e.u, cos(k)), unit(d), sin(k)));
  }
  function mine(dx, dz) { const l = hypot(dx, dz); if (l < 1e-5) return; const k = l / R, d = unit(add(by(X, dx / l), F, dz / l)), u = unit(add(by(me.u, cos(k)), d, sin(k))), d2 = add(by(d, cos(k)), me.u, -sin(k)), turn = v => { const p = dot(v, d); return add(add(v, d, -p), d2, p); }; X = turn(X); F = turn(F); me.u = u; X = side(u, X); F = cross(X, u); }
  const near = (a, b) => Math.acos(cl(dot(a, b), -1, 1)) * R;

  /* ---------- who lives here ---------- */
  function crowd() {
    const here = api.people(), all = here.map(a => [a, 0]), ids = new Set(all.map(q => q[0].id)); for (const [k, e] of list) if (!ids.has(k)) { e.gone = 1; list.delete(k); } if (aim && !list.has(aim)) { aim = ''; api.aim(null); }
    for (const [a, ho] of all) {
      let e = list.get(a.id); if (e) { e.acc = a; e.n = kin(nOf(e)); if (e.holo !== ho) { e.holo = ho; e.tear = .8; e.to = null; e.st = {}; e.cast = null; e.act = ''; } continue; }
      e = new Body({ id: a.id, acc: a, holo: ho, u: home(a.id), remote: a.id === api.me, seed: seedOf(a.id) % 97 / 10, skin: new Skin(), remote2: 1 }); e.remote = a.id === api.me ? 0 : 1; e.n = kin(nOf(e)); e.a = 0; e.t = e.seed; list.set(a.id, e);
    }
    goal = big(api.total(), here.length); if (!R) R = goal; if (W) { W.ents = [...list.values()]; if (me) { const q = list.get(me.id); if (q && q !== me) me = q; } } spread();
  }
  function spread() { const n = round(4 * PI * goal * goal / 1250); if (abs(n - dots.length) < 9) return; dots = Array.from({ length: n }, (_, i) => { const y = 1 - 2 * (i + .5) / n, q = sqrt(1 - y * y), t = i * 2.39996; return [q * cos(t), y, q * sin(t)]; }); }
  const speak = (e, t) => { e.say = t; e.sayT = performance.now() + 2600 + t.length * 75; };

  /* ---------- telling everybody else, and hearing them ---------- */
  const send = m => { if (api && api.net) api.net.send({ ...m, id: me.id }); }, r3 = p => p.map(v => round(v * 1000) / 1000);
  let asked = 0, later = 0; const answer = () => { if (!asked) asked = setTimeout(() => { asked = 0; tell(); }, 100 + rnd() * 900); }, soon = () => { if (!later) later = setTimeout(() => { later = 0; tell(); }, 60); };
  function tell() { // where I am, where I am going, and what holds me
    if (!on || document.hidden || !me) return; toldAt = performance.now(); toldP = me.u; toldGo = me.go; const st = {}; for (const k in me.st) if (me.st[k] > .1 && SAYS[k]) st[k] = round(me.st[k] * 10) / 10; let to = null; if (me.go) { const l = hypot(me.wx, me.wz) || 1, d = unit(add(by(X, me.wx / l), F, me.wz / l)); to = unit(add(by(me.u, cos(.5)), d, sin(.5))); } send({ t: 'at', p: r3(me.u), to: to && r3(to), v: round(hypot(me.wx, me.wz)), st, sf: me.safe > 0 ? 1 : 0 });
  }
  const place = v => Array.isArray(v) && v.length === 3 && v.every(Number.isFinite) && abs(hypot(...v) - 1) < .05 ? unit(v) : null;
  function face(e, o) { const x = o.x - e.x, z = o.z - e.z; if (hypot(x, z) < 1) return; e.a = e.aim = Math.atan2(x, z); }
  function heard(m) { // whatever arrives was written on somebody else's phone, so only what makes sense gets through
    if (!on || !m || typeof m !== 'object') return; if (m.t === 'who') return answer(); if (typeof m.id !== 'string' || m.id === me.id || api.own(m.id)) return; const ms = performance.now(), was = list.has(m.id) && !list.get(m.id).holo;
    const q = seenAt[m.id] ??= { n: 0, at: ms }; if (ms - q.at > 5000) { q.n = 0; q.at = ms; } if (++q.n > 60) return; if (!api.heard(m)) { if (was) crowd(); return; } if (!was) crowd(); const e = list.get(m.id); if (!e || e.holo) return;
    const p = place(m.p); if (!was) { if (p) { e.u = p; e.to = null; put(e); } emote(e, 'wave'); } if (m.t === 'hi') { if (p) { e.u = p; put(e); } answer(); }
    if (m.t === 'at' && p) { const to = place(m.to), v = cl(Number.isFinite(m.v) ? m.v : 90, 20, 190); if (near(p, e.u) > 190) { e.u = p; put(e); } e.to = { u: to ? unit(add(p, side(p, to), v * .3 / R)) : p, go: !!to, v }; if (to) e.act = ''; e.safe = m.sf === 1 ? 1.5 : 0;
      if (m.st && typeof m.st === 'object') for (const k in SAYS) { const s = Object.hasOwn(m.st, k) && +m.st[k] > 0 ? min(6, +m.st[k]) : 0; if (s || e.st[k] > .3) e.st[k] = s; } }
    if (m.t === 'say' && m.spoken) { const t = api.clean(m.w); if (t) speak(e, t); return; }
    if (m.t === 'cast') { const i = [0, 1, 2].includes(m.i) ? m.i : 0, o = list.get(m.to); if (e.cast || e.cd[i] > 1.2) return; e.act = ''; e.foe = null; if (o && o !== e && near(o.u, e.u) < 260) { e.foe = o; face(e, o); } else if (p) { const [x, z] = plane(p); face(e, { x, z }); } e.r = cl(+m.r || 0); W.use(e, i, true); meet(e, o); }
    if (m.t === 'draw') { if (Paint.ok(m.k, m.c, m.z) && m.k === nOf(e)) { if (!e.to || !e.to.go) { const [x, z] = plane(Paint.where(m.c[0])); if (!e.cast) face(e, { x, z }); } lay(e, m.k, m.c, m.z, false, min(30, 280 / m.c.length), m.z === 2 ? 300 : 0); } return; }
    if (m.t === 'cut') { if (e.tow) e.tow.cut(); return; }
    if (m.t === 'mix' && Object.hasOwn(Power.MIX, m.k) && p && ms - (e.mixAt || -1e9) > 900) { const b = list.get(m.b), a = nOf(e); if (!Power.MIX[m.k].of.some(([x, y]) => (x === a && (!b || nOf(b) === y)) || (y === a && (!b || nOf(b) === x)))) return; e.mixAt = ms; create(m.k, p, e, b); }
    if (m.t === 'hug' || m.t === 'five') { const o = list.get(m.to); if (o && o !== e) both(e, o, m.t); } if (m.t === 'do' && Object.hasOwn(DO, m.a)) emote(e, m.a);
  }
  const put = e => { [e.x, e.z] = plane(e.u); };

  /* ---------- emotes ---------- */
  function emote(e, k) { e.act = k; e.actT = DO[k]; e.icon = k; e.iconT = 2.2; if (k === 'danceA') { e.st.dance = DO[k]; } }
  let bits = []; const spark = (x, z, n, C = RAIN, up = 34) => { const f = { by: me, life: .7, zz: z + 6, draw(L) { const u = this.t / this.life; for (let i = 0; i < n; i++) { const a = i * 2.4 + 1, v = 10 + hash(i) * 20; L.dot([x + cos(a) * v * u, up + sin(a) * v * u - 20 * u * u, z], C[i % C.length], u > .7 ? .8 : 1.5); } } }; W.add(new FX.Fx(f)); };
  function both(a, b, k) { face(a, b); b.a = b.aim = a.a + PI; const d = k === 'hug' ? 13 : 25; a.close = { o: b, d, t: .9 }; for (const e of [a, b]) { e.act = k === 'hug' ? 'love' : 'wave'; e.actT = k === 'hug' ? 2.4 : 1.1; e.icon = k; e.iconT = 2; } if (k === 'five') setTimeout(() => { if (on) spark((a.x + b.x) / 2, (a.z + b.z) / 2, 12, RAIN, 50); }, 420); }
  const target = (far = 200) => { const o = list.get(aim); if (o && o !== me && near(o.u, me.u) < far * 1.6) return o; let b = null, l = far; for (const e of list.values()) if (e !== me && !e.has('hide')) { const d = near(e.u, me.u) + (e.holo ? 30 : 0); if (d < l) { l = d; b = e; } } return b; };
  function act(k) {
    const ms = performance.now(); if (!me || ms - spoke < 350) return; spoke = ms; if (me.stuck) return api.say('You are stuck.');
    if (k === 'hug' || k === 'five') { const o = target(150); if (!o) return api.say('Walk up to somebody first.'); both(me, o, k); send({ t: k, to: o.id }); return; } if (DO[k]) { emote(me, k); send({ t: 'do', a: k }); }
  }

  /* ---------- drawing on the ground ---------- */
  let pen = null, batch = [], batchAt = 0, store = [], storeAt = 0, recent = [], today = '', loads = 0, loading = 0; const GAP = .03;
  function under(x, y) { // the place on the ball under a point of the screen
    const r = L.R * L.s, u = (x - L.cx) / r, v = (y - L.cy - r * CP) / r, d = u * u + v * v; if (d > .97) return null; const e = sqrt(1 - d); return unit(add(add(by(X, u), me.u, e * SP - v * CP), F, v * SP + e * CP));
  }
  const spot = e => { const b = hi.getBoundingClientRect(); return [(e.clientX - b.left) / px, (e.clientY - b.top) / px]; }, dyes = n => n === 0 ? ['#000000', '#343446'] : n === 2 ? ['#777b90', '#ffffff'] : [Stuff.shades(n)[3], Stuff.shades(n)[0], Stuff.shades(n)[2]];
  function squirt(e, list, gap = 0) { // what flies from the palm to where it lands
    e.spray = max(e.spray || 0, .35 + list.length * gap / 1000); let f = e.jet; if (!f || f.t >= f.life) { e.jet = f = W.add(new FX.Fx({ by: e, life: 1, P: [], step() { this.life = this.P.length ? this.t + 1 : 0; this.zz = e.z + (sin(e.a) ** 2 > .9 || cos(e.a) > 0 ? 5 : -5); const ms = performance.now(); this.P = this.P.filter(p => ms < p.at + 230); }, draw(L) {
      const ms = performance.now(), C = dyes(nOf(e)); for (const p of this.P) { if (ms < p.at) continue; p.from ??= e.hand(0); const [x, z] = plane(p.u), q = (ms - p.at) / 230; for (let i = 0; i < 4; i++) { const u = cl(q - i * .07), s = hash(p.c, i); if (q - i * .07 < 0) continue; L.dot([p.from[0] + (x - p.from[0]) * u + (s - .5) * 5 * u, p.from[1] * (1 - u) + sin(u * PI) * 12, p.from[2] + (z - p.from[2]) * u], C[i % C.length], 2.4 - i * .4); } } } })); }
    const ms = performance.now(); list.forEach((c, n) => f.P.push({ c, u: Paint.where(c), at: ms + n * gap })); if (f.P.length > 40) f.P.splice(0, f.P.length - 40);
  }
  function lay(e, k, list, z, mine, gap = 0, hold = 0) { const ms = performance.now(); if (hold) setTimeout(() => { if (on) Paint.draw(k, list, z, performance.now()); }, hold); else { squirt(e, z === 2 ? list.slice(0, 1) : list, gap); Paint.draw(k, list, z, ms + 200, gap); } recent.push([ms, k, z, list]); if (recent.length > 400) recent.shift(); if (mine) { batch.push([k, z, list]); } }
  function flush(all) { // the others see it right away, and it is kept for whoever comes later
    const ms = performance.now(); if (batch.length && (all || ms - batchAt > 300)) { batchAt = ms; for (const [k, z, c] of pack(batch)) { send({ t: 'draw', k, z, c }); store.push([k, z, c]); } batch = []; }
    if (store.length && (all || ms - storeAt > 1500)) { storeAt = ms; const Q = pack(store); store = []; for (const [k, z, c] of Q) api.ground && api.ground.save(me.id, k, z, c); }
  }
  const pack = L => { const out = []; for (const [k, z, c] of L) { const q = out[out.length - 1]; if (q && q[0] === k && q[1] === z && q[2].length + c.length <= 60) q[2].push(...c); else out.push([k, z, [...c]]); } return out; };
  function spraying(ms, dt) {
    if (today !== Paint.day()) { if (today) { Paint.clear(); recent = []; batch = []; store = []; api.say('A new day. The ground is clean again.', 5000); } today = Paint.day(); }
    for (const e of W.ents) e.spray = max(0, (e.spray || 0) - dt); flush(); if (!pen || !pen.go || me.stuck || me.cast) return; const u = under(pen.x, pen.y); if (!u) return; const was = pen.u, list = []; let a = was ? Math.acos(cl(dot(was, u), -1, 1)) : 0;
    if (!was || a > .5) { list.push(Paint.at(...u)); pen.u = u; } else { let p = was; for (let n = 0; n < 14 && a > GAP; n++) { const d = side(p, u); p = unit(add(by(p, cos(GAP)), d, sin(GAP))); list.push(Paint.at(...p)); a -= GAP; } pen.u = p; }
    if (!me.go) { const [x, z] = plane(u); face(me, { x, z }); } me.spray = max(me.spray || 0, .2); me.act = ''; if (list.length) lay(me, nOf(me), list, 1, true); else if (ms - (pen.drip || 0) > 110) { pen.drip = ms; squirt(me, [Paint.at(...u)]); }
  }
  async function reload() { // everything that was drawn today, in order
    if (loading || !api.ground) return; loading = 1; const n = ++loads, a = api; let L = null; try { L = await a.ground.load(); } catch (e) {} loading = 0; if (!on || api !== a || n !== loads || !L) return; const ms = performance.now(); Paint.clear(); for (const [k, z, c] of L) if (Paint.ok(k, c, z)) Paint.draw(k, c, z); for (const [t, k, z, c] of recent) if (ms - t < 8000) Paint.draw(k, c, z);
  }
  function pens(el) {
    const end = e => { if (!pen || e.pointerId !== pen.id) return; const q = pen; pen = null; if (e.type === 'pointerup' && !q.go) q.who ? choose(q.who) : (pen = q, q.go = 1, me.act = '', spraying(performance.now(), 0), pen = null); };
    el.addEventListener('pointerdown', e => { if (!me || pen || e.button > 0) return; e.preventDefault(); const [x, y] = spot(e), who = touched(x, y); pen = { id: e.pointerId, x, y, x0: x, y0: y, who, go: !who }; try { el.setPointerCapture(e.pointerId); } catch (q) {} });
    el.addEventListener('pointermove', e => { if (!pen || e.pointerId !== pen.id) return; [pen.x, pen.y] = spot(e); if (!pen.go && hypot(pen.x - pen.x0, pen.y - pen.y0) > 16) pen.go = 1; }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(t, end);
  }

  /* ---------- powers ---------- */
  function power(i = 0) { // everybody has one power, out of one hand: the first one of their TIIT
    if (me && me.tow && me.tow.t < .5) return false; if (me && me.tow) { me.tow.cut(); send({ t: 'cut' }); return true; }
    if (!me || me.cast || me.cd[i] > 0) return false; if (me.stuck) { api.say('You are stuck.'); return false; } me.act = ''; me.st.dance = 0; let o = list.get(aim); if (!o || near(o.u, me.u) > 170 || o.has('hide')) { o = null; let low = 1e9; for (const e of list.values()) { if (e === me || e.has('hide')) continue; const x = e.x - me.x, z = e.z - me.z, d = hypot(x, z), a = abs(Math.atan2(sin(Math.atan2(x, z) - me.a), cos(Math.atan2(x, z) - me.a))); if (d > 150 || a > (me.go ? .75 : 1.6)) continue; const q = d * (1 + a) + (e.holo ? 40 : 0); if (q < low) { low = q; o = e; } } }
    me.foe = null; if (o) { me.foe = o; face(me, o); } else me.aim = me.a; if (!W.use(me, i)) return false; const d = unit(add(by(X, sin(me.aim)), F, cos(me.aim))), p = o ? o.u : unit(add(by(me.u, cos(.2)), d, sin(.2))); send({ t: 'cast', to: o ? o.id : '', p: r3(p), r: round(rnd() * 100) / 100, i }); meet(me, o);
    if (!o) { const k = 82 / R; lay(me, nOf(me), [Paint.at(...unit(add(by(me.u, cos(k)), d, sin(k))))], 2, true, 0, 620); } // with nobody in the way it lands on the ground
    if (o && o.holo && rnd() < .5 && Power.mix(nOf(me), nOf(o)) && !o.cast) { o.foe = me; face(o, me); W.use(o, 0, true); meet(o, me); } return true; // a hologram answers when its magic goes with yours
  }
  // two powers that meet make something new. Only the phones of the two who did it decide
  function meet(e, o) {
    const ms = performance.now(), c = { from: e, to: o, n: nOf(e), at: ms }; casts = casts.filter(q => ms - q.at < 1700); const q = casts.find(q => q.from !== e && !q.off && (e === me || q.from === me || e.holo) && Power.mix(q.n, c.n) && (q.to === e || o === q.from || (o && q.to === o))); casts.push(c); if (!q) return; c.off = q.off = 1;
    const k = Power.mix(c.n, q.n), p = o === q.from || q.to === e ? unit(add(e.u, q.from.u)) : o.u; setTimeout(() => { if (!on) return; create(k, p, e, q.from); send({ t: 'mix', k, p: r3(p), b: (e === me ? q.from : e).id }); }, 900);
  }
  function create(k, u, a, b) { const ms = performance.now(); if (things.some(t => t.k === k && ms - t.at < 2500 && near(t.u, u) < 60)) return; things = things.filter(t => near(t.u, u) > 24); things.push({ k, u, at: ms, till: ms + 16000, in: new Set() }); if (things.length > 10) things.shift(); if (a === me || b === me) api.made(k); const [x, z] = plane(u); spark(x, z, 22); }
  const TOUCH = { slip: ['slip', 1.6], slow: ['slime', 1.8], hop: ['hop', 1.3], bounce: ['hop', 1.6], dance: ['dance', 3], float: ['float', 2.6], zap: ['zap', 1.2], hide: ['hide', 5], nap: ['nap', 2.4], heal: ['heal', 2.5] };
  function touch(t, e) { const k = Power.MIX[t.k].does, [x, z] = plane(t.u); if (k === 'shatter' || k === 'crumble') { t.till = 0; spark(x, z, 24, ['#d6f6ff', '#8fe3ff', '#8d919c', '#ffffff'], 16); } else if (k === 'crown') { t.till = 0; e.crown = 40; spark(x, z, 14, ['#ffd60a'], 50); } else if (k === 'snack') { t.till = 0; emote(e, 'snack'); } else if (TOUCH[k]) { if (k === 'heal') t.till = 0; W.st(e, ...TOUCH[k], null); if (e === me) soon(); } else spark(x, z, 16); }

  /* ---------- friends: they walk around by themselves, close to their DIITO. Only what is seen on this phone ---------- */
  const petPic = new Map(), beside = r => { const a = rnd() * 7; return [cos(a) * r, sin(a) * r * .8 + 6]; };
  function pet(e, dt, ms) {
    const l = e.acc.look; if (!l.pal || l.pal === 'None') { e.pal = null; return; } const p = e.pal ??= { of: e, d: beside(22), x: e.x + 20, z: e.z + 8, next: ms + rnd() * 3000, todo: [], right: 1 }; p.walk = 0; if (e.x0 !== undefined) { p.x += e.x - e.x1; p.z += e.z - e.z1; p.x -= e.mx2 || 0; p.z -= e.mz2 || 0; } if (still) { p.x = e.x + 20; p.z = e.z + 8; return; }
    const far = hypot(p.x - e.x, p.z - e.z); if (far > 170) { const b = beside(22); p.x = e.x + b[0]; p.z = e.z + b[1]; p.todo = []; return; } if (p.act) { if (ms < p.until) return; p.act = ''; p.next = ms + 300 + rnd() * 1500; } if (far > 42 && !p.todo.length) { p.todo = [beside(22)]; p.fast = far > 60; }
    const to = p.todo[0]; if (to) { const x = e.x + to[0] - p.x, z = e.z + to[1] - p.z, d = hypot(x, z), k = dt * (far > 46 || p.fast ? 118 : 46); p.walk = 1; if (d <= k) { p.x += x; p.z += z; p.todo.shift(); if (!p.todo.length) { p.fast = 0; if (p.then) { Pals.begin(p, p.then, ms); p.then = ''; } } } else { if (abs(x) > d * .2) p.right = x > 0; p.x += x / d * k; p.z += z / d * k; } return; }
    p.right = e.x > p.x; if (ms < p.next) return; p.next = ms + 400 + rnd() * 1800; const r = rnd(), a0 = rnd() * 7; if (r < .35) Pals.begin(p, Pals.any(), ms); else if (r < .65) { p.fast = 1; p.todo = Array.from({ length: 11 }, (_, i) => [cos(a0 + i * .8) * 24, sin(a0 + i * .8) * 18]); } else if (r < .8) { p.fast = 1; p.todo = [beside(36), beside(12)]; p.then = Pals.any(); } else { p.todo = [beside(16 + rnd() * 18)]; p.then = Pals.any(); }
  }
  function drawPet(p, ms) {
    const e = p.of, q = Pals.pic(p, ms), l = e.acc.look, f = 10, T = still ? 0 : floor((q.act || q.trick ? q.w : q.t % 1.2) * f) / f, gl = Sprite.glitch(l.pal), k = [l.pal, l.palC, q.trick, q.walk, q.right, q.look, T, gl, e.holo && light(e)].join(); let c = petPic.get(k);
    if (!c) { const n = 144, one = Sprite.solo({ pal: l.pal, palC: l.palC }, false, { ...q, t: T, w: T }); if (!one) return; const a = document.createElement('canvas'); a.width = a.height = n; a.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(one.buffer), n, n), 0, 0); c = document.createElement('canvas'); c.width = c.height = n * 3; c.x = c.y = 0; const o = c.getContext('2d'); Fig.friendly(o, a, l.pal); if (e.holo) c = holo(c, light(e)); petPic.set(k, c); if (petPic.size > 160) petPic.delete(petPic.keys().next().value); } else { petPic.delete(k); petPic.set(k, c); }
    const P = L.P([p.x, 0, p.z]), S = 216, y = round(P[1] - S + 7); g.fillStyle = 'rgba(24,22,34,.14)'; g.beginPath(); const m = Sprite.small(l.pal) ? .67 : 1; g.ellipse(round(P[0]), round(P[1]), 12 * m, 5 * m, 0, 0, 7); g.fill(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(c, round(P[0] - S / 2), y, S, S); g.imageSmoothingEnabled = false;
  }

  /* ---------- the picture ---------- */
  const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  function floor0() { // the ball: white, a black edge, and a little shade made of single squares
    const r = round(L.R * L.s), key = [w, hh, r, L.cy].join(); if (floorPic && (key === floorKey || (abs(floorPic.r - r) < 3 && floorPic.width === w && floorPic.height === hh && R !== goal))) return floorPic; floorKey = key; const c = floorPic ||= document.createElement('canvas'); c.width = w; c.height = hh; c.r = r; const q = c.getContext('2d'), im = q.createImageData(w, hh), o = new Uint32Array(im.data.buffer), cx = w / 2, cy = L.cy + r * CP, r1 = (r + 2) ** 2, r0 = r * r;
    for (let j = 0; j < hh; j++) { const b = j - cy; for (let i = 0; i < w; i++) { const a = i - cx, d = a * a + b * b; if (d > r1) continue; if (d > r0) { o[j * w + i] = 0xff221618; continue; } const u = a / r, v = b / r, l = cl((u * .5 + v * .62 + 1.12 - sqrt(1 - d / r0)) * .62 - .42); o[j * w + i] = l * 16 > BY[(j & 3) * 4 + (i & 3)] + .5 ? 0xffd6cece : 0xffffffff; } }
    q.putImageData(im, 0, 0); return c;
  }
  // little squares with one black line around all of them together
  const squares = A => { g.fillStyle = '#000'; for (const [, a, b, z] of A) g.fillRect(round(a - z / 2) - .5, round(b - z / 2) - .5, z + 1, z + 1); for (const [c, a, b, z] of A) { g.fillStyle = c; g.fillRect(round(a - z / 2), round(b - z / 2), z, z); } };
  function thing(q, ms) { // what two powers made
    const [X0, Y0] = L.P([q.x, 0, q.z]), a = (ms - q.at) / 1000, left = (q.till - ms) / 1000, e = min(1, a * 4, left * 1.5), M = Power.MIX[q.k], A = [], pic = M.as === 'art' && Power.art(q.k); if (left < 2.5 && floor(left * 7) % 3 === 0) return; g.save(); g.translate(round(X0), round(Y0)); g.scale(2, 2);
    if (M.as === 'floor') { const C = Power.FLOOR[q.k]; for (let i = 0; i < 44; i++) { const b = i * 2.4, r = sqrt(i / 44) * 22 * e; A.push([C[floor(hash(i, 3) * C.length)], cos(b) * r, sin(b) * r * .75, 5]); } }
    else if (pic) { const z = e < 1 ? e * (1 + sin(e * PI) * .35) : 1; g.fillStyle = 'rgb(0 0 0/.16)'; g.beginPath(); g.ellipse(0, 0, pic.width * .45, 4.5, 0, 0, 7); g.fill(); g.drawImage(pic, round(-pic.width / 2 * z), round(-pic.height * z + 3), round(pic.width * z), round(pic.height * z)); if (q.k === 'campfire') for (let i = 0; i < 6; i++) { const u = (a * .9 + hash(i)) % 1; A.push([i % 2 ? '#ffd60a' : '#ff5a00', (hash(i, 2) - .5) * 14, -20 - u * 24, u > .6 ? 1 : 2]); } if (q.k === 'disco ball') for (let i = 0; i < 8; i++) { const b = a * 1.3 + i * PI / 4; A.push([RAIN[i % 7], cos(b) * 30, -14 + sin(b) * 20, 3]); } }
    else { const C = Power.SKY[q.k] || RAIN; if (q.k === 'glitter') for (let i = 0; i < 12; i++) { const u = (a * .7 + hash(i)) % 1, k = floor(a * .7 + hash(i)), z = u < .2 || u > .7 ? 1 : 2, c = ['#ff80fe', '#ffd60a', '#ffffff', '#8fe3ff'][i % 4], x1 = (hash(i, k) - .5) * 54, y1 = -4 - hash(k, i) * 50; A.push([c, x1 - z, y1, z], [c, x1 + z, y1, z], [c, x1, y1 - z, z], [c, x1, y1 + z, z]); }
      else if (q.k === 'boom' || q.k === 'fireworks') for (let b = 0; b < 3; b++) { const u = (a * .75 + b / 3) % 1, k = floor(a * .75 + b / 3), x1 = (hash(b, k) - .5) * 40, y1 = q.k === 'boom' ? -14 : -40 - hash(k, b) * 26; for (let i = 0; i < 12; i++) { const v = i * PI / 6; A.push([RAIN[(i + b + k) % 7], x1 + cos(v) * u * 24, y1 + sin(v) * u * 22 + u * u * 8, u > .65 ? 1 : 3]); } }
      else if (q.k === 'steam' || q.k === 'fog') for (let i = 0; i < 16; i++) { const fog = q.k === 'fog', u = (a * (fog ? .1 : .4) + hash(i)) % 1; A.push([C[i % 2], (hash(i, 2) - .5) * (fog ? 60 : 26 + u * 22) + sin(a + i) * 3, fog ? -4 - hash(i, 5) * 26 : -u * 58, max(2, round((fog ? 11 : 9) * sin(PI * u) * e))]); }
      else { const snow = q.k === 'snowfall'; for (let i = 0; i < 9; i++) { const u = (a * 1.3 + hash(i)) % 1; A.push([snow ? '#ffffff' : '#5aa2ff', (hash(i, 2) - .5) * 40 + (snow ? sin(a * 2 + i) * 4 : 0), -54 + u * 54, snow ? 3 : 2]); } for (let i = 0; i < 11; i++) A.push([C[i % 2], (i - 5) * 4.6 * e, -60 + sin(i * 1.9 + a) * 2 - (2 - abs(i - 5) * .4) * 2, 10 - abs(i - 5)]); } } if (A.length) squares(A); g.restore();
  }
  function draw(ms) {
    const u = W.sh > .3 && !still ? (rnd() - .5) * W.sh * 2 : 0; L.R = R; L.cx = round(w / 2); L.cy = round(hh * (hh * px < 640 ? .56 : .49)); L.x = me.x; L.z = me.z; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, hh); g.imageSmoothingEnabled = false; if (u) g.translate(round(u), round(u));
    const Q = []; for (const e of W.ents) { const v = L.see(e.x, e.z); e.v = v; if (v > -.45) Q.push([e.z, v, 0, e]); if (e.pal) { const k = L.see(e.pal.x, e.pal.z); if (k > -.4 && !e.has('hide')) Q.push([e.pal.z, k, 3, e.pal]); } } for (const f of W.fx) if (f.t > 0 && f.by && f.by.v > .05) Q.push([f.zz, 1, 1, f]); for (const t of things) { [t.x, t.z] = plane(t.u); t.v = L.see(t.x, t.z); if (t.v > 0) Q.push([Power.MIX[t.k].as === 'floor' ? -1e5 : t.z, t.v, 2, t]); } Q.sort((a, b) => a[0] - b[0]);
    const one = ([, , k, o]) => k === 0 ? W.body(L, o) : k === 1 ? o.draw(L) : k === 2 ? thing(o, ms) : drawPet(o, ms), foot = ([, v, k, e]) => { if (k || e.has('hide') && e !== me) return; const p = L.P([e.x, 0, e.z]); if (e.holo) { g.fillStyle = light(e); for (let i = 0; i < 12; i++) { const a = i * PI / 6 + ms / 1400; g.globalAlpha = i % 2 ? .9 : .45; g.fillRect(round(p[0] + cos(a) * 24) - 1, round(p[1] + sin(a) * 13) - 1, 4, 3); } g.globalAlpha = 1; } else { g.fillStyle = e === me ? 'rgba(24,22,34,.3)' : 'rgba(24,22,34,.16)'; g.beginPath(); g.ellipse(round(p[0]), round(p[1]), 19 * e.size * (1 - min(.5, e.y / 60)), 9 * e.size * (1 - min(.5, e.y / 60)), 0, 0, 7); g.fill(); } if (e.id === aim) { g.strokeStyle = '#000'; g.lineWidth = 2; g.setLineDash([7, 5]); g.lineDashOffset = -ms / 60; g.beginPath(); g.ellipse(p[0], p[1], 32, 17, 0, 0, 7); g.stroke(); g.setLineDash([]); } };
    for (const q of Q.filter(q => q[1] <= 0).sort((a, b) => a[1] - b[1])) one(q); g.drawImage(floor0(), 0, 0); { const c = Paint.pic(w, hh, L.cx, L.cy + R * L.s * CP, R * L.s, SP, CP, X, me.u, F); if (c) g.drawImage(c, 0, 0, c.width * Paint.PX, c.height * Paint.PX); }
    const s = L.s, k = R * s; g.fillStyle = '#b4b4c0'; for (const p of dots) { const up = dot(p, me.u), f = dot(p, F), v = up * SP + f * CP; if (v < .05) continue; const a = L.cx + dot(p, X) * k, b = L.cy + f * k * SP + k * (1 - up) * CP; if (a > -2 && b > -2 && a < w && b < hh) g.fillRect(round(a), round(b), 2, v > .5 ? 2 : 1); }
    for (const q of Q) if (q[1] > 0) foot(q); for (const q of Q) if (q[1] > 0) one(q);
    if (glitch > 0 && !still) { const b = ms / 90 | 0; for (let j = 0; j < 7; j++) { const y = hash(b + j * 7) * hh | 0, n = 4 + hash(b * 3 + j) * 26 | 0; g.drawImage(cv, 0, y, w, n, (hash(b + j * 3) - .5) * 60 | 0, y, w, n); } } tags(ms);
  }
  const ICON = { wave: ['.#.#.#.', '.#.#.##', '.######', '######.', '.#####.', '..###..'], love: ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'], five: ['...#...', '.#.#.#.', '..###..', '#######', '..###..', '.#.#.#.'], laugh: ['.#...#.', '#.#.#.#', '.......', '#######', '.#####.', '..###..'], danceA: ['..#####', '..#...#', '..#...#', '###.###', '###.###', '.......'], nap: ['#####..', '...#...', '..#....', '.#..###', '#####.#', '....###'] }, ICOL = { love: '#ff2d63', five: '#ffb000', danceA: '#a638ff', nap: '#2d6bff' }; ICON.hug = ICON.love; ICOL.hug = ICOL.love;
  const head = e => { const l = e.acc.look, p = L.P([e.x, e.y + (TALL + (l.halo2 ? 17 : l.halo ? 11 : 0) + (e.crown > 0 ? 9 : 0)) * e.size, e.z]); return [p[0] * px * dpr, p[1] * px * dpr]; };
  function tags(ms) {
    const W1 = hi.width, H1 = hi.height, f = round(16 * dpr), x = h; x.clearRect(0, 0, W1, H1); x.textAlign = 'center'; x.textBaseline = 'alphabetic'; signs = []; const bad = glitch > 0, few = W.ents.length < 40;
    for (const e of [...W.ents].filter(e => e.shown && e.v > -.12 && !(e.has('hide') && e !== me)).sort((a, b) => b.z - a.z)) {
      const [X1, Y1] = head(e); if (X1 < -80 || X1 > W1 + 80 || Y1 < -20 || Y1 > H1 + 60) continue; x.font = `400 ${f}px "Jersey 15", "Jersey 10", monospace`; let y = Y1 - 7 * dpr; if (e === me || e.id === aim || few && (!e.holo || e.v > .25)) { let s = api.name(e.acc).toUpperCase(); if (bad || e.has('scram')) s = [...s].map(c => rnd() < .5 ? '#%?/=+X'[rnd() * 7 | 0] : c).join(''); const tw = x.measureText(s).width + f * .7, l = cl(X1 - tw / 2, 2, max(2, W1 - tw - 2)), E = max(1, round(1.5 * dpr)); for (let i = 0; i < 6 && signs.some(q => abs(q[0] - l - tw / 2) < (q[1] + tw) / 2 + 4 && abs(q[2] - y) < f * 1.6); i++) y -= f * .8; signs.push([l + tw / 2, tw, y]); x.globalAlpha = e.holo && e.id !== aim ? .55 : 1; x.fillStyle = '#000'; x.fillRect(round(l) - E, round(y - f * 1.02) - E, round(tw) + 2 * E, round(f * 1.32) + 2 * E); if (e !== me) { x.fillStyle = '#fff'; x.fillRect(round(l), round(y - f * 1.02), round(tw), round(f * 1.32)); } x.fillStyle = e === me ? '#fff' : '#000'; x.fillText(s, l + tw / 2, y); x.globalAlpha = 1; y -= f * 1.7; }
      if (ms < (e.sayT || 0)) y = bubble(e.say.toUpperCase(), X1, max(f * 1.6, y), f) - f * .5;
      if (e.iconT > 0 && ICON[e.icon]) { const I = ICON[e.icon], z = round(4 * dpr), b = round(abs(sin(e.iconT * 6)) * 6 * dpr), x0 = round(X1 - 3.5 * z), y0 = round(y - 5 * z - b); for (const [c, o] of [['#fff', 2 * dpr], [ICOL[e.icon] || '#000', 0]]) { x.fillStyle = c; I.forEach((r, j) => [...r].forEach((q, i) => { if (q === '#') x.fillRect(x0 + i * z - o, y0 + j * z - o, z + 2 * o, z + 2 * o); })); } }
    }
    for (const t of things) { const a = ms - t.at; if (a > 2300 || t.v < 0) continue; const p = L.P([t.x, 0, t.z]), s = t.k.toUpperCase() + '!', F1 = round(30 * dpr); x.font = `400 ${F1}px "Jersey 10", monospace`; const tw = x.measureText(s).width, X2 = cl(p[0] * px * dpr, tw / 2 + 6, W1 - tw / 2 - 6), Y = max(F1 * 2, p[1] * px * dpr - (76 + min(1, a / 300) * 18) * dpr), o = round(2 * dpr); x.fillStyle = '#000'; for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [-1, 1], [1, -1]]) x.fillText(s, X2 + i * o, Y + j * o); x.fillStyle = RAIN[floor(a / 110) % 7]; x.fillText(s, X2, Y); }
  }
  function bubble(t, a, b, f) { // words in a white box with a little tail
    const x = h, W1 = hi.width, most = min(W1 * .74, f * 13), A = ['']; for (let q of t.split(' ')) { while (x.measureText(q).width > most) { let n = q.length; while (n > 1 && x.measureText(q.slice(0, n)).width > most) n--; if (A[A.length - 1]) A.push(''); A[A.length - 1] = q.slice(0, n); q = q.slice(n); A.push(''); } const l = A[A.length - 1], k = l ? l + ' ' + q : q; if (x.measureText(k).width <= most) A[A.length - 1] = k; else A.push(q); }
    const K = A.filter(Boolean).slice(0, 5), lh = f * 1.12, bw = max(...K.map(q => x.measureText(q).width)) + f * 1.1, bh = K.length * lh + f * .6, l = cl(a - bw / 2, 4, max(4, W1 - bw - 4)), e = round(1.6 * dpr); let y = b + f * .1; for (let i = 0; i < 12 && signs.some(q => abs(q[0] - l - bw / 2) < (q[1] + bw) / 2 + 4 && q[2] > y - bh - 4 && q[2] - (q[3] || f) - 4 < y); i++) y -= f * .6; y = max(bh + f * .5, y); signs.push([l + bw / 2, bw, y, bh]);
    x.fillStyle = '#000'; x.fillRect(round(l) - e, round(y - bh) - e, round(bw) + 2 * e, round(bh) + 2 * e); x.fillStyle = '#fff'; x.fillRect(round(l), round(y - bh), round(bw), round(bh)); const p = cl(a, l + f * .4, l + bw - f * .8); for (let i = 0; i < 4; i++) { const z = (4 - i) * e; x.fillStyle = '#000'; x.fillRect(round(p - z / 2) - e, round(y) + i * e + (i ? e : 0), round(z) + 2 * e, e); x.fillStyle = '#fff'; x.fillRect(round(p - z / 2), round(y) + i * e, round(z), e); } x.fillStyle = '#000'; K.forEach((q, i) => x.fillText(q, l + bw / 2, y - bh + f * .3 + lh * i + f * .86)); return y - bh;
  }

  /* ---------- every moment ---------- */
  function step(dt, ms) {
    R = abs(goal - R) < .5 ? goal : R + (goal - R) * min(1, dt * 1.6); let x = sx + (keys.x || 0), z = sz + (keys.y || 0); const l = hypot(x, z); if (l > 1) { x /= l; z /= l; } me.mx = x; me.mz = z; me.fast = 1.3; me.safe = max(0, (me.safe || 0) - dt); if (!me.cast) me.foe = null; if (l > .15 && !me.cast) { me.act = ''; me.close = null; if (me.st.dance > 0 && !me.by_dance) me.st.dance = 0; }
    for (const e of W.ents) {
      if (e !== me) { put(e); e.mx = e.mz = 0; e.rv = 0; if (!e.cast) e.foe = null; const to = e.holo && !e.to ? { u: home(e.id), v: 40 } : e.to; if (to && !e.close) { const [a, b] = plane(to.u), q = hypot(a - e.x, b - e.z); if (q > 4 || to.go && q > 1) { if (!e.stuck || !e.holo) { e.mx = (a - e.x) / q; e.mz = (b - e.z) / q; e.rv = to.go || e.holo ? cl(q / .3, 30, to.v * 1.6) : cl(q * 4, 24, 190); } } } e.safe = max(0, (e.safe || 0) - dt); }
      e.x1 = e.x; e.z1 = e.z; if (e.close) { const c = e.close; c.t -= dt; const a = e.x - c.o.x, b = e.z - c.o.z, d = hypot(a, b) || 1, k = min(1, dt * 8); e.x += (c.o.x + a / d * c.d - e.x) * k; e.z += (c.o.z + b / d * c.d - e.z) * k; if (c.t < 0) e.close = null; }
      if (e.act) { e.actT -= dt; if (e.actT <= 0) e.act = ''; } e.iconT = max(0, (e.iconT || 0) - dt); e.tear = max(0, (e.tear || 0) - dt); e.crown = max(0, (e.crown || 0) - dt);
    }
    spraying(ms, dt); Paint.step(ms, still); W.step(dt); const mx = me.x - me.x1, mz = me.z - me.z1; for (const e of W.ents) { if (e !== me) shift(e, e.x - e.x1, e.z - e.z1); { const q = e.a / (PI / 4) - (e.dirn || 0), off = q - 8 * round(q / 8); if (e.dirn === undefined || abs(off) > .34) e.dirn = ((round(e.a / (PI / 8)) / 2 % 8) + 8) % 8; /* sixteen ways to look, so a turn is smooth */ } e.yaw = e.dirn * PI / 4; } for (const e of W.ents) pet(e, dt, ms); mine(mx, mz);
    for (const t of things) if (ms > t.at + 400) for (const e of W.ents) { const a = near(e.u, t.u); if (a > 26) t.in.delete(e.id); else if (a < 15 && !t.in.has(e.id)) { t.in.add(e.id); touch(t, e); } } things = things.filter(t => ms < t.till);
    glitch = max(0, glitch - dt, me.has('scram') ? .1 : 0); api.glitch && api.glitch(glitch > 0);
    if (ms - toldAt > (me.go || !toldP || near(toldP, me.u) > 3 ? 330 : 20000) || me.go !== toldGo && ms - toldAt > 90) tell(); const c = me.cd.map(v => Math.ceil(v * 5)).join(); if (c !== shown) { shown = c; api.cool([[me.cd[0], me.cd[0] / CD[0]]]); }
  }
  function fit() { const b = cv.getBoundingClientRect(); if (!b.width) return false; dpr = min(3, devicePixelRatio || 1); const k = max(1, round(dpr * .67)), even = abs(k / dpr - .667) < .12; px = even ? k / dpr : dpr < 1.3 ? 1 : .667; const a = Math.ceil(b.width / px), c = Math.ceil(b.height / px); if (a !== w || c !== hh || cv.width !== a) { w = cv.width = a; hh = cv.height = c; cv.style.imageRendering = even || dpr < 1.3 ? 'pixelated' : 'auto'; hi.width = round(b.width * dpr); hi.height = round(b.height * dpr); } cv.style.width = w * px + 'px'; cv.style.height = hh * px + 'px'; return true; }
  function frame(ms) { if (!on) return; requestAnimationFrame(frame); if (document.hidden) { last = ms; return; } const dt = min(.05, (ms - last) / 1000); if (dt < .011) return; last = ms; if (!fit()) return; step(dt, ms); draw(ms); }

  /* ---------- fingers and keys ---------- */
  function touched(X1, Y1) { let o = null, low = 46; for (const q of W.ents) { if (q === me || !q.shown || q.v < -.05 || q.has('hide')) continue; const p = L.P([q.x, q.y + 34, q.z]), d = hypot((X1 - p[0]) * 1.2, (Y1 - p[1]) * .75); if (d < low) { low = d; o = q; } } return o; }
  function choose(o) { if (o.gone) return; aim = aim !== o.id ? o.id : ''; api.aim(aim ? o.acc : null); }
  function stick(el) {
    const nub = el.firstElementChild; let id = null; const mv = e => { const b = el.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2, m = hypot(x, y) || 1, q = min(1, b.width * .33 / m); nub.style.transform = `translate(${x * q}px,${y * q}px)`; const k = m < 9 ? 0 : min(1, m / (b.width * .3)); sx = x / m * k; sz = y / m * k; }, up = e => { if (e.pointerId !== id) return; id = null; sx = sz = 0; nub.style.transform = ''; };
    el.addEventListener('pointerdown', e => { e.preventDefault(); id = e.pointerId; try { el.setPointerCapture(id); } catch (x) {} mv(e); }); el.addEventListener('pointermove', e => { if (e.pointerId === id) mv(e); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(t, up);
  }
  const KEY = { ArrowLeft: ['x', -1], ArrowRight: ['x', 1], ArrowUp: ['y', -1], ArrowDown: ['y', 1] }; const press = e => { if (!on || document.querySelector('dialog[open]') || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return; if (e.type === 'keydown' && /^[123]$/.test(e.key)) { power(); return; } const k = KEY[e.key]; if (!k) return; e.preventDefault(); if (e.type === 'keydown') keys[k[0]] = k[1]; else if (keys[k[0]] === k[1]) keys[k[0]] = 0; };
  addEventListener('keydown', press); addEventListener('keyup', press); addEventListener('blur', () => { keys = {}; sx = sz = 0; });
  document.addEventListener('visibilitychange', () => { if (!on) return; if (document.hidden) { pen = null; flush(true); send({ t: 'bye' }); } else hello(); }); addEventListener('pagehide', () => { if (on) send({ t: 'bye' }); });
  const hello = () => { if (me) { send({ t: 'hi', p: r3(me.u) }); if (performance.now() - asked2 > 6000) { asked2 = performance.now(); reload(); } } }; let asked2 = 0;

  /* a: { people, total, own, heard, name, say, aim, cool, glitch, made, net, aura, clean, stick } */
  function enter(canvas, id, a) {
    leave(); cv = canvas; g = cv.getContext('2d'); hi = canvas.nextElementSibling; h = hi.getContext('2d'); api = a; api.me = id; list = new Map(); aim = ''; R = 0; things = []; casts = []; keys = {}; sx = sz = 0; seenAt = {}; shown = ''; toldP = null; glitch = 0; L = new Ball(g); W = new Ground(); me = null; crowd(); me = list.get(id); if (!me) return; me.me = 1; me.x = me.z = 0; X = side(me.u, [.9, .1, .4]); F = cross(X, me.u); me.tear = .8; emote(me, 'wave'); pen = null; batch = []; store = []; recent = []; loading = 0; loads++; today = Paint.day(); Paint.clear(); asked2 = performance.now();
    W.note = (e, k, who, s) => { if (e === me) { if (who && who !== me) api.say(`${who.acc.name} got you. ${s}.`, 2200); else if (KIND.includes(k)) api.say(s + '.', 1800); } else if (who === me && k !== 'hurt' && k !== 'hop') api.say(`${e.acc.name}: ${s}.`, 1800); }; W.glitch = s => { glitch = max(glitch, s); };
    for (const e of W.ents) { if (e !== me) put(e); Fig.load(e.acc.look, (e.holo ? 'h' : 'hi') + (nOf(e) === 0 ? 'w' : '')); } on = true; last = performance.now(); pens(hi); reload(); if (a.stick) stick(a.stick); if (api.net) api.net.open(heard, hello); requestAnimationFrame(frame);
  }
  function leave() { if (!on) return; if (me) flush(true); pen = null; send({ t: 'bye' }); on = false; if (me) clearTimeout(me.sf); clearTimeout(later); later = 0; if (api.net) api.net.close(); }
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
  const names = id => { const a = Magic.ok(id) ? FX.AB[kin(id)] : []; return a.slice(0, 1).map(q => [q[0], q[1]]); }; // what the power of a TIIT is called
  return { enter, leave, power, act, names, talk: t => { if (me) speak(me, t); }, crowd: () => { if (on) crowd(); }, peek, get on() { return on; }, get me() { return me ? me.id : ''; }, debug: { heard, under, pens: () => pen, get list() { return list; }, get W() { return W; }, get mine() { return me; }, get L() { return L; }, get R() { return R; }, step, draw, create } };
})();
