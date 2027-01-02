// the rules that powers live by: who gets hit, what it does to them, how everybody moves and how it is drawn. The picker and IIDON both use it
(() => {
const { Pen, AB, over, under, bones, hs, burst } = FX, S = Math.sin, K = Math.cos, R = Math.random, mix = FX.mix
const SHOT = .58, HOLD = { 0: [1.2, 1, 1.15], 2: [1.2, 1, 1.15], 4: [1, .95, 1.5], 6: [1.35, 1, 1.5], 7: [1.4, 1, 1.85], 11: [1.25, 1, 1.5], 13: [1.3, 1.1, 1.6], 14: [1.1, 1.1, 1.8], 15: [1.4, 1, 1.75], 16: [1.05, 1.25, 1.4], 17: [1, 1.3, 1.2], 18: [1.1, 1.5, 1.9], 19: [1.3, 1.1, 1.85], 20: [1, 1.25, 1.3], 21: [1.2, 1.15, 1.4] }
const WT = [.14, .36, .48, .6, .85, 1.15], CD = [1.6, 4, 7] // seconds between uses
const LOCK = ['web', 'silk', 'held', 'root', 'gold', 'ice', 'nap', 'clay', 'bub', 'ball', 'float', 'gum'], SLOW = { ink: .5, slow: .5, slime: .38, sink: .3, zap: .2, tiny: .8, big: .85, ride: 1.9, hide: 1.35, panic: 1.5 }
const KIND = ['heal', 'hide', 'ride', 'shield', 'big'], say = { slow: 'Slowed down', heal: 'Feeling good', web: 'Webbed', silk: 'Wrapped in silk', ink: 'Inked', blind: 'Blinded', slime: 'Slimed', clay: 'Stuck in clay', gum: 'Gummed', root: 'Rooted', held: 'Grabbed', ice: 'Frozen', panic: 'Too hot', zap: 'Zapped', nap: 'Asleep', dizzy: 'Dizzy', scram: 'Scrambled', dance: 'Dancing', puppet: 'Mind controlled', copy: 'Copying', gold: 'Solid gold', float: 'Floating', tiny: 'Tiny', big: 'Huge', xray: 'See-through', sink: 'Sinking', slip: 'Slipping', bub: 'In a bubble', ball: 'Rolled up', hop: 'Jumping', hurt: 'Hit', hide: 'Hidden', ride: 'Cloud riding', shield: 'Shielded' }
class Ent {
  constructor(o) { Object.assign(this, { x: 0, z: 0, y: 0, vx: 0, vz: 0, a: 0, aim: 0, n: 0, k: 0, st: {}, t: R() * 5, at: 0, size: 1, mx: 0, mz: 0, cd: [0, 0, 0], cast: null, alt: 0, hp_: 0, seed: R() * 9 }, o) }
  // where a palm is right now
  hand(h) { const c = this.cast, s = this.skin, H = c && s && s.hand && s.hand[c.sheet]; let v = [h ? -8 : 8, 30, 8]; if (H) { const f = H[Math.min(H.length - 1, c.fi || 0)], i = c.m === 's' ? h : c.sheet === 'b' ? 0 : 1; v = f[i] } return this.out(v) }
  mouth() { const c = this.cast, H = c && this.skin && this.skin.hand && this.skin.hand[c.sheet]; return this.out(H ? H[Math.min(H.length - 1, c.fi || 0)][2] : [0, 48, 10]) }
  out(v) { const y = this.yaw ?? this.a, s = this.size; return [this.x + (v[0] * K(y) + v[2] * S(y)) * s, this.y + v[1] * s, this.z + (v[2] * K(y) - v[0] * S(y)) * s] }
  dir(o) { if (this.foe) { const e = this.foe, d = [e.x - o[0], e.y + 37 - o[1], e.z - o[2]], m = Math.hypot(d[0], d[2]) || 1; return [d[0] / m, Math.max(-.5, Math.min(.5, d[1] / m)), d[2] / m] } return [S(this.aim), 0, K(this.aim)] }
  has(k) { return this.st[k] > 0 }
  get stuck() { return LOCK.some(k => this.st[k] > 0) }
}
class World {
  constructor() { this.ents = []; this.fx = []; this.walls = []; this.sh = 0; this.t = 0; this.size = 1e9 }
  add(f) { this.fx.push(f); return f }
  shake(k) { this.sh = Math.max(this.sh, k) }
  ok(e, me) { return e !== me && !e.gone && !(me && me.foe && e === me.foe ? 0 : 0) }
  hit(p, r, me) { return this.ents.filter(e => this.ok(e, me) && Math.hypot(e.x - p[0], e.z - p[2]) < r + 7 && (p[1] || 0) < e.y + 74 * e.size) }
  hit2(o, d, b, w, me) { const q = []; for (const e of this.ents) if (this.ok(e, me)) { const x = e.x - o[0], z = e.z - o[2], f = x * d[0] + z * d[2], s = Math.abs(x * d[2] - z * d[0]); if (f > -4 && f - 6 < b && s < w + 7 * Math.max(1, e.size)) q.push({ e, at: Math.max(0, f - 5) }) } return q.sort((a, b) => a.at - b.at) }
  near(p, r, me, j = 0) { const L = this.ents.filter(e => this.ok(e, me)).map(e => [Math.hypot(e.x - p[0], e.z - p[2]), e]).filter(q => q[0] < r).sort((a, b) => a[0] - b[0]); return L.length ? L[j % Math.min(L.length, 2)][1] : null }
  wall(p, me) { return this.walls.some(w => { if (w.me === me) return false; const x = p[0] - w.c[0], z = p[2] - w.c[2], s = x * w.s[0] + z * w.s[2], f = x * w.s[2] - z * w.s[0]; return Math.abs(s) < w.l && Math.abs(f) < 6 && p[1] < 38 }) }
  wallAt(o, d, b, me) { for (let s = 6; s < b; s += 5)if (this.wall([o[0] + d[0] * s, o[1] - 8, o[2] + d[2] * s], me)) return s; return b }
  push(e, x, z) { if (e.has('shield') || e.has('gold') && Math.hypot(x, z) < 150) return; e.vx += x; e.vz += z }
  st(e, k, d, by) { if (by && by !== e && e.has('shield') && !KIND.includes(k)) { this.add(new FX.Fx({ life: .25, zz: e.z + 9, draw(L) { L.ring([e.x, e.y + 32, e.z + 6], 39, '#fff', .8) } })); return } if (d === 0) { e.st[k] = 0; return } const fresh = !(e.st[k] > 0); e.st[k] = Math.max(e.st[k] || 0, d); if (k === 'held') e.st.heldBy = by && by.n; if (by) e['by_' + k] = by; if (fresh && this.note) this.note(e, k, by, say[k]) }
  // start a power: 0 and 1 are the basics, 2 is the special
  use(e, i, free) { if (e.cast || !free && e.cd[i] > 0 || e.stuck && i < 2 && !free) return false; e.cd[i] = CD[i]; e.cast = { i, m: 'abs'[i], sheet: e.skin && e.skin.hand && !e.skin.hand['abs'[i]] ? 'a' : 'abs'[i], t: 0, hold: (HOLD[e.n] || [1, 1, 1.25])[i], done: 0, fi: 0 }; return true }
  tick(e, dt) {
    e.t += dt; for (const k in e.st) if (e.st[k] > 0) e.st[k] -= dt; for (let i = 0; i < 3; i++)e.cd[i] = Math.max(0, e.cd[i] - dt)
    const c = e.cast; if (c) { c.t += dt; const back = .85, q = c.t < back ? c.t : c.t < back + c.hold - 1 ? back : c.t - c.hold + 1; c.q = q; if (c.t >= SHOT && !c.done) { c.done = 1; this.frame(e); AB[e.n][c.i][2](e, this) } if (q > 1.4) e.cast = null }
    let x = e.mx, z = e.mz; const by = k => e['by_' + k]
    if (e.has('puppet') && by('puppet')) { const b = by('puppet'), dx = b.x - e.x, dz = b.z - e.z, m = Math.hypot(dx, dz) || 1; x = z = 0; if (m > 42) x = dx / m * .7, z = dz / m * .7; else e.pup = 1 } else e.pup = 0
    if (e.has('copy') && by('copy')) { const b = by('copy'); x = b.mx; z = b.mz; if (b.cast && !e.cast && b.cast.t < .05) e.a = b.a }
    if (e.has('dizzy') || e.has('scram')) { const w = S(e.t * 2.3 + e.seed * 4) * 1.4 + Math.PI * (e.has('scram') ? 1 : .6), X = x * K(w) + z * S(w); z = z * K(w) - x * S(w); x = X }
    if (e.has('panic')) { const w = e.t * 3 + e.seed * 7; x = S(w) * .9; z = K(w * 1.3) * .9 }
    let v = 74 * (e.fast || 1); for (const k in SLOW) if (e.has(k)) v *= SLOW[k]; if (e.stuck || e.has('dance') || e.pup || c && c.t < c.hold) v = 0; if (c && c.hold < 99) v *= .35
    e.wx = x * v; e.wz = z * v; const on = Math.hypot(e.wx, e.wz); if (on > 6 && !c) { const T = Math.atan2(x, z), D = Math.atan2(S(T - e.a), K(T - e.a)); e.a += D * Math.min(1, dt * 14) } if (!c) e.aim = e.a
    const fr = e.has('slip') ? 1.3 : e.has('float') ? 1.8 : 5; e.x += (e.wx + e.vx) * dt; e.z += (e.wz + e.vz) * dt; e.vx *= Math.exp(-fr * dt); e.vz *= Math.exp(-fr * dt); e.go = on > 6
    let y = 0; if (e.has('float')) y = 15 + 3 * S(e.t * 3); else if (e.has('bub')) y = 9; else if (e.has('ride')) y = 7 + S(e.t * 5); else if (e.has('sink')) y = -9; if (e.has('hop')) y = Math.max(y, Math.abs(S(e.t * 9)) * 15); if (e.has('dance')) y = Math.abs(S(e.t * 8)) * 6; if (e.pup) y = Math.abs(S(e.t * 6)) * 5; e.y = mix(e.y, y, Math.min(1, dt * 14))
    e.size = mix(e.size, e.has('tiny') ? .5 : e.has('big') ? 1.65 : 1, Math.min(1, dt * 9)); this.frame(e)
  }
  // which picture of the sheet belongs to this moment
  frame(e) {
    const s = e.skin, c = e.cast; if (!s) return; let m = 'idle', t = e.t, A = s.anims
    if (c) { const a = A[c.sheet], q = Math.min(1.39, c.q ?? c.t); c.fi = s.cue ? s.cue(q) : a[1] === 6 ? Math.max(0, WT.findLastIndex(w => w <= q)) : Math.min(a[1] - 1, q / a[2] * a[1] | 0); e.m = c.sheet; e.f = a[0] + c.fi; return }
    if (e.has('gold') || e.has('ice') || e.has('web') || e.has('clay')) { e.m = 'idle'; e.f = A.idle[0]; return }
    if (['dizzy', 'scram', 'float', 'panic', 'dance', 'zap', 'bub', 'slip', 'held', 'sink'].some(k => e.has(k)) || e.pup || Math.hypot(e.vx, e.vz) > 90) m = 'hit'; else if (e.go) { m = e.alt && A.alt && !e.has('ride') ? 'alt' : e.has('ride') ? 'idle' : 'run'; t = e.t * Math.min(1.2, Math.max(.75, Math.hypot(e.wx, e.wz) / 74)) } else if (e.alt && e.hover && A.alt) m = 'alt'
    const a = A[m]; e.m = m; e.f = a[0] + (t / a[2] * a[1] | 0) % a[1]
  }
  step(dt) { this.t += dt; this.sh = Math.max(0, this.sh - dt * 9); for (const e of this.ents) this.tick(e, dt); for (const f of this.fx) { f.t += dt; f.step && f.step(dt) } this.fx = this.fx.filter(f => f.t < f.life) }
  // everything from back to front
  draw(L, tags, props = []) {
    const Q = []; for (const e of this.ents) Q.push([e.z, 0, e]); for (const f of this.fx) if (f.t > 0) Q.push([f.zz, 1, f]); for (const p of props) Q.push([p.z, 2, p]); Q.sort((a, b) => a[0] - b[0])
    for (const e of this.ents) { const p = L.P([e.x, 0, e.z]), w = 9 * e.size * L.s * (1 - Math.min(.5, e.y / 60)); L.g.fillStyle = 'rgba(24,22,34,.16)'; for (let y = -Math.ceil(w * .42); y <= w * .42; y++) { const q = w * Math.sqrt(1 - (y / (w * .44)) ** 2); L.g.fillRect(Math.round(p[0] - q), Math.round(p[1] + y), Math.round(q * 2), 1) } }
    for (const [, k, o] of Q) k === 0 ? this.body(L, o) : k === 1 ? o.draw(L) : o.draw(L, o)
    if (tags) tags(Q)
  }
  body(L, e) {
    const s = e.skin; under(L, e, this.t); if (!s) return; const q = s.pic(e), [im, sx, sy, w, h] = q; if (!im) return; const g = L.g, p = L.P([e.x, e.y, e.z]), z = e.size * L.s / s.s, x = Math.round(p[0] + s.ox * z), y = Math.round(p[1] + s.oy * z), W = Math.round(w * z), H = Math.round(h * z)
    const tint = e.has('gold') ? 'gold' : e.has('xray') ? 'xray' : e.has('hurt') && (this.t * 20 | 0) % 2 ? 'white' : e.has('zap') && (this.t * 16 | 0) % 2 ? 'white' : 0, hid = e.has('hide') ? (e.me ? .45 : .14) : 1
    let src = im, X = sx, Y = sy; if (tint) { const c = World.c || (World.c = document.createElement('canvas')), t = c.getContext('2d'); c.width = w; c.height = h; t.drawImage(im, sx, sy, w, h, 0, 0, w, h); if (tint === 'gold') { t.globalCompositeOperation = 'color'; t.fillStyle = hs(44, 90, 52); t.fillRect(0, 0, w, h); t.globalCompositeOperation = 'overlay'; t.fillStyle = hs(46, 90, 58); t.globalAlpha = .6; t.fillRect(0, 0, w, h); t.globalAlpha = 1; t.globalCompositeOperation = 'destination-in'; t.drawImage(im, sx, sy, w, h, 0, 0, w, h) } else { t.globalCompositeOperation = 'source-atop'; t.globalAlpha = tint === 'xray' ? .84 : .8; t.fillStyle = tint === 'xray' ? '#22246a' : '#fff'; t.fillRect(0, 0, w, h); t.globalAlpha = 1 } t.globalCompositeOperation = 'source-over'; src = c; X = Y = 0 }
    g.globalAlpha = hid; g.imageSmoothingEnabled = false; const sink = e.has('sink') ? 9 * z * s.s / 1 : 0
    if (e.has('ball')) { g.globalAlpha = 1; return } if (e.has('scram')) { const n = 9, b = this.t * 14 | 0; for (let j = 0; j < n; j++) { const a = h * j / n | 0, c = (h * (j + 1) / n | 0) - a, k = FX.rn(b * 7 + j), d = k < .45 ? 0 : Math.round((k - .72) * 22); g.drawImage(src, X, Y + a, w, c, x + d, y + Math.round(a * z), W, Math.ceil(c * z)) } } else if (sink) { const c = Math.round(h * .86); g.drawImage(src, X, Y, w, c, x, y, W, Math.round(c * z)) } else if (e.flip) { g.save(); g.translate(Math.round(p[0]) * 2, 0); g.scale(-1, 1); g.drawImage(src, X, Y, w, h, x, y, W, H); g.restore() } else g.drawImage(src, X, Y, w, h, x, y, W, H)
    g.globalAlpha = 1; if (tint === 'xray') { const k = L.s; L.s = k; bones(L, e, this.t) } over(L, e, this.t)
  }
}
// ---- pages color the raw pictures themselves: material + shade + outline number + depth, any number of layers
const SH = [1, .93, .815, .69], CO = [.985, .98, 1.05], FA = [0, .38, .62, .92]
function paint(D, w, h, layers, pal, tex) { // layers: [{d: raw rgba, W: its width, x, y, sx, sy, w, h, pal?, tex?, bias}]
  const N = w * h, I = paint.I && paint.I.length === N ? paint.I : (paint.I = new Int16Array(N)), Z = paint.Z && paint.Z.length === N ? paint.Z : (paint.Z = new Float32Array(N)), M = paint.M && paint.M.length === N ? paint.M : (paint.M = new Uint8Array(N)), Q = paint.Q && paint.Q.length === N ? paint.Q : (paint.Q = new Uint8Array(N)); I.fill(-1); Z.fill(-1e9)
  layers.forEach((l, li) => { for (let y = 0; y < l.h; y++) { const Y = y + l.y; if (Y < 0 || Y >= h) continue; for (let x = 0; x < l.w; x++) { const X = x + l.x; if (X < 0 || X >= w) continue; const o = ((l.sy + y) * l.W + l.sx + x) * 4, id = l.d[o + 1]; if (!id) continue; const z = l.d[o + 2] / 3.2 + (l.bias || 0), i = Y * w + X; if (z > Z[i]) { Z[i] = z; I[i] = id - 1 + (l.add || 0); M[i] = l.d[o]; Q[i] = li } } } })
  for (let i = 0; i < N; i++) {
    const me = I[i], o = i * 4, x = i % w; let e = 0
    for (let k = 0; k < 4; k++) { const j = k === 0 ? (x < w - 1 ? i + 1 : -1) : k === 1 ? (x ? i - 1 : -1) : k === 2 ? i + w : i - w; if (j < 0 || j >= N || I[j] < 0) continue; const q = I[j]; if (me < 0) e = Math.max(e, (q >> 4) === 1 ? .95 : .82); else { const dz = Z[j] - Z[i]; if (dz > 1.6 && (me >> 4) !== (q >> 4)) e = Math.max(e, .62); else if (dz > 1.8) e = Math.max(e, .45); else if (dz > .35 && (me & 15) !== (q & 15)) e = Math.max(e, .34); else if (dz > .1 && (M[i] & 15) !== (M[j] & 15)) e = Math.max(e, .3) } }
    if (me < 0) { if (!e) { D[o + 3] = 0; continue } D[o] = 24 * e + 110 * (1 - e); D[o + 1] = 22 * e + 108 * (1 - e); D[o + 2] = 34 * e + 120 * (1 - e); D[o + 3] = 255; continue }
    const m = M[i] & 15, t = M[i] >> 4 & 3, f = FA[M[i] >> 6], l = layers[Q[i]], P = l.pal || pal, T = l.tex || tex; let c = P[m]; if (T && m > 2 && m < 7 && T[m]) c = T[m](x, i / w | 0)
    for (let n = 0; n < 3; n++) { let v = Math.min(255, c[n] * SH[t] * (1 + (CO[n] - 1) * t)); if (f) v = v * (1 - f) + P[12][n] * f; D[o + n] = v * (1 - e) + [24, 22, 34][n] * e } D[o + 3] = 255
  }
}
// clothes: one color becomes four, and a pattern says which goes where
const rgb2hls = ([r, g, b]) => { r /= 255; g /= 255; b /= 255; const M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m; if (!d) return [0, l, 0]; const s = l > .5 ? d / (2 - M - m) : d / (M + m); return [((M === r ? (g - b) / d + 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4) % 6) / 6, l, s] }
const hls2rgb = (h, l, s) => { h = ((h % 1) + 1) % 1; l = Math.min(1, Math.max(0, l)); s = Math.min(1, Math.max(0, s)); const f = n => { const k = (n + h * 12) % 12; return Math.round(255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)))) }; return [f(0), f(8), f(4)] }
const ramp = (c, acc, k) => { const [h, l, s] = rgb2hls(c), q = (dh, dl, ds = 1) => hls2rgb(h + dh / 360, Math.min(.97, Math.max(.07, l + dl * k)), Math.min(1, s * ds)), w = (a, b, u) => a.map((v, i) => v * u + b[i] * (1 - u)); return l > .55 ? [q(0, 0), q(-14, -.13, 1.25), q(12, -.22, 1.1), w(acc, q(0, -.05), .55)] : [q(0, 0), q(14, .13, 1.1), q(-12, l > .2 ? -.08 : .2, 1.1), w(acc, q(6, .30), .6)] }
const load = src => new Promise((ok, no) => { const i = new Image; i.onload = () => ok(i); i.onerror = no; i.src = src }), rawOf = async src => { const i = await load(src), c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0); return { d: g.getImageData(0, 0, c.width, c.height).data, W: c.width } }
let PT; const patterns = () => PT || (PT = rawOf('art/patterns.png').then(p => (k, c, acc, kk, z = 1) => { const C = ramp(c, acc, kk), y0 = k * 204; return (x, y) => C[p.d[((y0 + ((y * z | 0) + 20) % 204) * p.W + ((x * z | 0) + 30) % 216) * 4]] }))
// ---- the pixel rainbow from DIITO, inside letters
const BOW = (() => { const K_ = [[255, 45, 85], [255, 140, 0], [255, 214, 0], [25, 216, 107], [0, 190, 255], [90, 61, 255], [255, 45, 208]]; return Array.from({ length: 42 }, (_, i) => { const k = Math.floor(i / 6), f = i % 6 / 6; return K_[k].map((c, n) => Math.round((c + (K_[(k + 1) % 7][n] - c) * f) * .88)) }) })()
function rainbow(cv, text, px = 64, lw = 3) { const g = cv.getContext('2d'), c = document.createElement('canvas'), m = c.getContext('2d'), f = document.createElement('canvas'), q = f.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches; let ready = 0; const draw = t => { if (!ready) return; const W = c.width, H = c.height; f.width = Math.ceil(W / 5); f.height = Math.ceil(H / 5); const im = q.createImageData(f.width, f.height); for (let j = 0; j < f.height; j++)for (let i = 0; i < f.width; i++) { const b = BOW[((Math.floor(i * .55 + j * .5 - (still ? 0 : t / 160)) % 42) + 42) % 42], o = (j * f.width + i) * 4; im.data[o] = b[0]; im.data[o + 1] = b[1]; im.data[o + 2] = b[2]; im.data[o + 3] = 255 } q.putImageData(im, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); g.imageSmoothingEnabled = false; g.drawImage(f, 0, 0, f.width * 5, f.height * 5); g.globalCompositeOperation = 'destination-in'; g.drawImage(c, 0, 0) }
  const face = `400 ${px}px "Jersey 10"`; document.fonts.load(face).then(() => { m.font = face; const sp = px * .07; cv.width = c.width = Math.ceil(m.measureText(text).width + text.length * sp) + 8; cv.height = c.height = Math.ceil(px * .76); m.font = face; m.lineWidth = lw; m.lineJoin = 'miter'; let at = 4; for (const l of text) { m.fillText(l, at, px * .68); m.strokeText(l, at, px * .68); at += m.measureText(l).width + sp } ready = 1; draw(0); if (!still) setInterval(() => document.hidden || cv.offsetParent && draw(performance.now()), 80) }) }
// the same letters as the IIDON title in DIITO: the size, the spacing, the big squares of rainbow and the little glitch
function title(cv, text) {
  const face = '400 120px "Jersey 10"', c = document.createElement('canvas'), m = c.getContext('2d'), f = document.createElement('canvas'), q = f.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches; f.width = 400; f.height = 16; const im = q.createImageData(400, 16)
  const draw = t => {
    const W = c.width, H = c.height, x = cv.getContext('2d'); m.globalCompositeOperation = 'source-over'; m.clearRect(0, 0, W, H); m.font = face; m.lineWidth = 4; m.lineJoin = 'miter'; m.fillText(text, 22, 82); m.strokeText(text, 22, 82)
    for (let j = 0; j < 16; j++) for (let i = 0; i < 400; i++) { const b = BOW[((Math.floor(i * .8 + j * .5 - (still ? 0 : t / 160)) % 42) + 42) % 42], o = (j * 400 + i) * 4; for (let n = 0; n < 3; n++) im.data[o + n] = b[n] * .955; im.data[o + 3] = 255 } q.putImageData(im, 0, 0)
    m.globalCompositeOperation = 'source-in'; m.imageSmoothingEnabled = false; m.drawImage(f, 0, 0, 2400, 96); x.clearRect(0, 0, W, H)
    const g = t % 2900, bad = !still && (g < 330 || g > 1650 && g < 1820), beat = Math.floor(t / 80); if (!bad) return x.drawImage(c, 0, 0)
    for (let i = 0; i < 6; i++) { const y = Math.round(H * i / 6), h = Math.round(H * (i + 1) / 6) - y, k = Math.abs(Math.sin(beat * 12.9 + i * 78.2) * 43758.5) % 1; x.drawImage(c, 0, y, W, h, k < .5 ? 0 : Math.round((k - .75) * 84), y, W, h) }
  }
  document.fonts.load(face).then(() => { m.font = face; cv.width = c.width = Math.ceil(m.measureText(text).width) + 44; cv.height = c.height = 92; draw(600); if (!still) setInterval(() => document.hidden || cv.offsetParent && draw(performance.now()), 80) })
}
window.WORLD = { World, Ent, CD, SHOT, paint, patterns, ramp, rawOf, load, rainbow, title, say, KIND }
})()
