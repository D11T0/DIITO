/* The ground of IIDON: what everybody has drawn on the ball today, and what happens where two substances touch.
   The ball is cut into small squares, six sides of 128 by 128. Every square holds one thing: nothing, one of the 28 substances, or something two of them made.
   Strokes are played back in the order they were drawn, so everybody ends up with the same picture. It is wiped clean at midnight in New York. */
const Paint = (() => {
  const N = 128, F = N * N, ALL = F * 6, { PI, min, max, abs, sin, cos, tan, atan, floor, round, sqrt, hypot } = Math, hash = new Uint8Array(ALL);
  const cell = new Uint8Array(ALL), show = new Uint8Array(ALL), col = new Uint32Array(ALL), C = new Float32Array(ALL * 3), near = new Int32Array(ALL * 4), SMALL = .042, BIG = .1;
  const LUT = Uint8Array.from({ length: 2049 }, (_, i) => min(N - 1, floor((atan(i / 1024 - 1) * 4 / PI + 1) / 2 * N)));
  // which square a place on the ball is in
  const at = (x, y, z) => { const a = abs(x), b = abs(y), c = abs(z); let f, u, v; if (a >= b && a >= c) { f = x > 0 ? 0 : 1; u = y / a; v = z / a; } else if (b >= c) { f = y > 0 ? 2 : 3; u = x / b; v = z / b; } else { f = z > 0 ? 4 : 5; u = x / c; v = y / c; } return f * F + LUT[(v + 1) * 1024 | 0] * N + LUT[(u + 1) * 1024 | 0]; };
  for (let i = 0; i < ALL; i++) { const f = i / F | 0, r = i % F, u = tan(((r % N + .5) / N * 2 - 1) * PI / 4), v = tan(((floor(r / N) + .5) / N * 2 - 1) * PI / 4), s = f % 2 ? -1 : 1, p = f < 2 ? [s, u, v] : f < 4 ? [u, s, v] : [u, v, s], l = hypot(...p); C[i * 3] = p[0] / l; C[i * 3 + 1] = p[1] / l; C[i * 3 + 2] = p[2] / l; let h = Math.imul(i + 1, 2654435761); h ^= h >>> 15; h = Math.imul(h, 2246822519); hash[i] = (h ^ h >>> 13) & 255; }
  for (let i = 0; i < ALL; i++) { const r = i % F, a = r % N, b = floor(r / N), o = i - r, go = (p, q) => { if (p >= 0 && q >= 0 && p < N && q < N) return o + q * N + p; const f = o / F, e = 1 + 1 / N, u = p < 0 ? -e : p >= N ? e : tan(((p + .5) / N * 2 - 1) * PI / 4), v = q < 0 ? -e : q >= N ? e : tan(((q + .5) / N * 2 - 1) * PI / 4), s = f % 2 ? -1 : 1; return f < 2 ? at(s, u, v) : f < 4 ? at(u, s, v) : at(u, v, s); }; near.set([go(a - 1, b), go(a + 1, b), go(a, b - 1), go(a, b + 1)], i * 4); }

  /* What grows along the edge where two substances touch: name | pairs | dark, middle, middle, light | how it moves */
  const MADE = `mud|13+6 10+6|#3d2410 #6b431f #7d5228 #94683a|
dead plants|8+7 8+19 8+27 8+24 8+25|#2e2013 #59432a #6e5735 #8a7047|
ash|22+7 22+19 0+7 0+19 23+7 23+19 26+7 1+7|#1f1f24 #4a4a52 #62626b #85858f|
steam|6+7 6+24 17+24 3+7|#b9c2d2 #e6ebf3 #ffffff #ffffff|wave
stone|6+19 19+25 17+19 11+19|#35373f #646873 #7d828e #a2a7b3|
glass|13+7 13+14 13+19 13+24|#7fb9cc #c9eef7 #e4f9ff #ffffff|glint
ice|6+25 4+25 11+25|#6fb7e0 #b5e6fb #d6f4ff #ffffff|glint
slush|6+17 17+7 4+17|#6f9cc9 #a8cdf0 #c6e2fa #f2faff|wave
flowers|8+6|#1e7a35 #37a84c #ff80d0 #ffd60a|
roses|8+4|#0b5a2a #19843f #ff2d3d #ff6b78|
moss|8+22 8+10 8+13|#2c4a16 #4d7a25 #649636 #8abb52|
pottery|10+7 10+19 10+24|#6e2a14 #b5532b #c9683b #e59467|
pastel water|6+2 6+26|#9b5cff #ff80d0 #8fe3ff #ffd60a|wave
live water|6+14 6+5 20+14|#1a5cff #49a0ff #8fe3ff #ffff66|flash
toxic water|6+27 4+27 11+27 12+27|#1d3b06 #5d9a12 #8ed11c #d8ff4a|wave
melted gold|16+7 16+19 16+24|#a85400 #ffa000 #ffc420 #fff0a0|wave
burnt gum|15+7 15+19 15+24|#4a1028 #8f2450 #b93a6c #e0709a|
cotton candy|15+3|#d977b4 #ffb0dc #b5e2ff #ffffff|
smog|1+3 1+27 1+6 1+20|#3c3e48 #6a6d79 #8a8d98 #a9acb6|wave
glitter|26+5 26+16 26+14|#d143b9 #ff80fe #ffd60a #ffffff|flash
embers|5+7 5+22 5+19 5+1|#7a1200 #ff5a00 #ffb000 #fff29a|flash
crystal|12+25 12+13 12+17 12+10|#4a28b8 #8f6bff #b79fff #f0e9ff|glint
bubbles|12+6 12+11 11+6|#3f9e86 #86dcc2 #b4f2df #ffffff|glint
potion fire|12+7 12+19 12+24|#5a1fbf #a33cff #ff4fd8 #ffd0ff|flash
jellyfish|20+6 20+11|#5d37b5 #9b7bf0 #ff9ae0 #ffe0f7|wave
static|9+14 9+21 18+14 21+14|#101014 #5c5c66 #c9c9d2 #ffffff|flash
neon|9+5 9+15 9+26 18+21 18+9|#5a00d6 #b030ff #ff3dbb #7dfff0|flash
snowy mud|17+13 17+10|#5b4630 #8c7356 #b9a58c #f4f2ee|`.split('\n').map(r => { const [name, of, c, move] = r.split('|'); return { name, of: of.split(' ').map(q => q.split('+').map(Number)), c: c.split(' '), move }; });
  const PAIR = new Uint8Array(28 * 28); MADE.forEach((m, i) => m.of.forEach(([a, b]) => { PAIR[a * 28 + b] = PAIR[b * 28 + a] = 29 + i; })); const makes = (a, b) => a > 0 && b > 0 && a < 29 && b < 29 ? PAIR[(a - 1) * 28 + b - 1] : 0;
  const MOVES = { 3: 'wave', 5: 'flash', 6: 'wave', 7: 'flash', 9: 'flash', 11: 'wave', 12: 'wave', 14: 'flash', 19: 'wave', 20: 'wave', 24: 'flash', 18: 'wave', 16: 'glint', 25: 'glint', 26: 'glint' }, LOOK = { 0: '#101014 #1c1c24 #b4b8c9 #ffffff', 1: '#33333c #55555f #6b6b76 #85858f', 2: '#9ea5c2 #ffffff #ffffff #ccd2e4', 3: '#aab4cc #e4e9f4 #f4f7fc #ffffff', 4: '#8f0f18 #e0202e #f04450 #ff9098', 6: '#1438d8 #2f6bff #4f8bff #a4ccff', 7: '#d92a00 #ff6a00 #ff9a1a #ffe04a', 8: '#0d5f22 #1f9a3c #35b84c #7fe06a', 17: '#9dbbe0 #e6f1fc #ffffff #ffffff', 19: '#4a0d00 #e83a00 #ff6a0a #ffd23a', 13: '#a8772c #e0b25a #efc676 #ffe2a4', 22: '#6e5233 #a98355 #c29b6a #e0bf90' };
  const abgr = h => { const v = parseInt(h.slice(1), 16); return (255 << 24 | (v & 255) << 16 | v & 0xff00 | v >> 16) >>> 0; }, skins = [];
  const skin = v => skins[v] ??= (() => { const m = v > 28 ? MADE[v - 29] : null, [a, b, , c] = m || LOOK[v - 1] ? [] : Stuff.shades(v - 1), L = (m ? m.c : LOOK[v - 1] ? LOOK[v - 1].split(' ') : [c, a, a, Stuff.shades(v - 1)[2]]).map(abgr); return { L, move: m ? m.move : MOVES[v - 1] || '', holes: v === 1 || v === 3 || v === 24 }; })();
  let T = 0, moving = new Set(), any = 0, turn = 0, wait = [];
  function tint(i) { // one square: dark along the outside, and grains, waves or sparks inside
    const v = show[i]; if (!v) { col[i] = 0; return; } const { L, move, holes } = skin(v), h = hash[i], n = i * 4, r = i % F, a = r % N, b = floor(r / N);
    if (show[near[n]] !== v || show[near[n + 1]] !== v || show[near[n + 2]] !== v || show[near[n + 3]] !== v) { col[i] = L[0]; return; }
    if (holes) { const d = (a + b) % 6, e = (a - b + N * 6) % 6; col[i] = v === 1 || v === 3 ? d === 0 || e === 0 ? L[1] : L[3] : d < 2 ? L[1] : d < 4 ? L[2] : L[3]; return; }
    let k = h < 26 ? 0 : h < 120 ? 1 : h < 236 ? 2 : 3; if (move === 'wave') { const w = sin(C[i * 3] * 62 + T * 1.3 + sin(C[i * 3 + 2] * 40 + T)) + sin(C[i * 3 + 1] * 55 - T * .9); k = w > 1.45 ? 3 : w > .2 ? 2 : w > -1.5 ? 1 : 0; } else if (move === 'flash') k = (h + floor(T * 5) * (41 + h % 60) & 255) >> 6; else if (move === 'glint') k = (h + floor(T * 2) * 53 & 255) > 246 ? 3 : h < 90 ? 1 : h < 226 ? 2 : 3; col[i] = L[k];
  }
  function put(i, v) { const was = show[i]; if (was === v) return; any += !!v - !!was; show[i] = v; if (v && skin(v).move) moving.add(i); else moving.delete(i); tint(i); for (let d = 0; d < 4; d++) tint(near[i * 4 + d]); turn++; }
  const later = (i, v, t) => { cell[i] = v; if (t) wait.push([i, v, t]); else put(i, v); };
  // every square within r of a place
  function disk(c, r) { const x = C[c * 3], y = C[c * 3 + 1], z = C[c * 3 + 2], had = new Set([c]), L = [c]; for (let n = 0; n < L.length; n++) for (let d = 0; d < 4; d++) { const j = near[L[n] * 4 + d]; if (had.has(j)) continue; had.add(j); const q = 2 * Math.asin(min(1, hypot(C[j * 3] - x, C[j * 3 + 1] - y, C[j * 3 + 2] - z) / 2)); if (q < r * (.84 + hash[j] / 1000)) L.push(j); } return L; }
  function stamp(k, c, z, t = 0) { // substance k lands on square c. t: when it is seen, 0 is right away
    const v = k + 1, L = disk(c, z === 2 ? BIG : SMALL), edge = []; for (const i of L) if (cell[i] !== v) later(i, v, t);
    for (const i of L) for (let d = 0; d < 4; d++) { const j = near[i * 4 + d], m = makes(v, cell[j]); if (m) edge.push([i, m, 0], [j, m, 0]); }
    for (let n = 0; n < edge.length; n++) { const [i, m, far] = edge[n], was = cell[i]; if (was === m || was > 28 || !was) continue; later(i, m, t && t + 260 + far * 320 + hash[i]); if (far < 2) for (let d = 0; d < 4; d++) { const j = near[i * 4 + d]; if (cell[j] === was && hash[j] < (far ? 120 : 235)) edge.push([j, m, far + 1]); } }
  }
  const draw = (k, L, z, t = 0, gap = 0) => L.forEach((c, n) => stamp(k, c, z, t && t + n * gap));
  function clear() { cell.fill(0); show.fill(0); col.fill(0); moving.clear(); wait = []; any = 0; turn++; }
  let beat = 0; function step(ms, still) { if (wait.length) wait = wait.filter(([i, v, t]) => { if (t > ms) return true; if (cell[i] === v || v < 29) put(i, v); return false; }); if (!still && moving.size && ms - beat > 170) { beat = ms; T = ms / 1000 % 1000; for (const i of moving) tint(i); turn++; } }

  /* the picture: for every two by two pixels of the ball, which square is under it */
  let map = null, key = '', cvs = [], flip = 0, seen = ''; const PX = 2;
  function look(w, h, cx, cy, r, SP, CP) { // the middle of the ball on the screen, and how wide it is
    const k = [w, h, round(cx), round(cy), round(r * 2)].join(); if (k === key) return; key = k; const W = Math.ceil(w / PX), H = Math.ceil(h / PX), I = [], V = []; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const u = ((i + .5) * PX - cx) / r, v = ((j + .5) * PX - cy) / r, d = u * u + v * v; if (d >= .995) continue; const e = sqrt(1 - d); I.push(j * W + i); V.push(u, e * SP - v * CP, v * SP + e * CP); } map = { W, H, I: Int32Array.from(I), V: Float32Array.from(V) };
    cvs = [0, 1].map(() => { const c = document.createElement('canvas'); c.width = W; c.height = H; c.im = c.getContext('2d').createImageData(W, H); c.px = new Uint32Array(c.im.data.buffer); return c; }); seen = '';
  }
  function pic(w, h, cx, cy, r, SP, CP, X, U, Z) { // X, U, Z: what is right, up and to the front on the ball right now
    if (!any) return null; look(w, h, cx, cy, r, SP, CP); const s = [...X, ...U, ...Z].map(v => v.toFixed(4)).join() + turn; if (s === seen) return cvs[flip]; seen = s; flip ^= 1; const c = cvs[flip], o = c.px, { I, V } = map, [a, b, d] = X, [e, f, g] = U, [m, n, q] = Z; for (let i = 0, j = 0; i < I.length; i++, j += 3) { const x = V[j], y = V[j + 1], z = V[j + 2]; o[I[i]] = col[at(a * x + e * y + m * z, b * x + f * y + n * z, d * x + g * y + q * z)]; } c.getContext('2d').putImageData(c.im, 0, 0); return c;
  }
  const clock = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }), day = () => clock.format(new Date());
  const ok = (k, L, z) => Number.isInteger(k) && k >= 0 && k < 28 && (z === 1 || z === 2) && Array.isArray(L) && L.length > 0 && L.length <= 80 && L.every(c => Number.isInteger(c) && c >= 0 && c < ALL), where = c => [C[c * 3], C[c * 3 + 1], C[c * 3 + 2]];
  return { at, where, draw, clear, step, pic, day, ok, PX, MADE, get any() { return any; }, what: c => { const v = cell[c]; return !v ? '' : v > 28 ? MADE[v - 29].name : v - 1; }, debug: { cell, show, near } };
})();
