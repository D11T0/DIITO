/* The monsters of ENTROPIIA: PARASIITES, FLIIES and ROACHIIS. This file knows what they are, when they come and how they look. ent.js moves them and fights them.
   Nobody sends them to anybody. When they come, where, and how many is worked out from the clock, the same way on every phone, so everybody meets the same ones. */
const Beast = (() => {
  const { sin, cos, round, floor, min, max, PI, hypot } = Math;
  // hp: health, bite: what one bite takes, rest: time between bites, fast: how quick it is, pays: OMIINS, tall: where its middle is above the ground
  const KINDS = {
    worm: { name: 'PARASIITE', many: 'PARASIITES', hp: 10, bite: 1, rest: 1100, fast: 1.35, pays: 1, tall: 6, coils: 8, gap: .1 },
    fly: { name: 'FLII', many: 'FLIIES', hp: 30, bite: 5, rest: 2300, fast: 2.9, pays: 4, tall: 24 },
    roach: { name: 'ROACHII', many: 'ROACHIIS', hp: 110, bite: 12, rest: 1900, fast: 1.75, pays: 15, tall: 7, coils: 11, gap: .165 },
  };
  const SLOT = 11000, LIFE = 42000; // how often something may come up, and how long it stays if nobody beats it
  const seed = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const dice = n => () => { n = n + 0x6D2B79F5 | 0; let t = Math.imul(n ^ n >>> 15, 1 | n); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  // what comes out of the ground in one stretch of time: mostly a group of parasiites, sometimes a flii or two, now and then a roachii
  function wave(slot, lane = 0) {
    const r = dice(seed(`diito ${slot} ${lane}`)), v = r(), kind = v < .16 ? '' : v < .73 ? 'worm' : v < .93 ? 'fly' : 'roach'; if (!kind) return [];
    const n = kind === 'worm' ? 2 + floor(r() * r() * 6) : kind === 'fly' ? 1 + (r() < .35) : 1, z = r() * 2 - 1, a = r() * 2 * PI, q = Math.sqrt(1 - z * z), at = [q * cos(a), z, q * sin(a)], born = slot * SLOT + r() * 4000;
    return Array.from({ length: n }, (_, i) => ({ id: `~${slot.toString(36)}.${lane}.${i}`, kind, at, turn: r() * 2 * PI, off: i ? .25 + r() * .55 : 0, born: born + i * (160 + r() * 260), k: r() * 100, pick: floor(r() * 1e6) }));
  }

  /* ---------- drawings, made of the same squares as everything else in there ---------- */
  const kept = {}, make = (key, w, h, f) => kept[key] ??= (() => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); return c; })();
  // a disc of squares with one line around it
  const disc = (r, c, line) => make(`d${r}|${c}|${line}`, 2 * r + 3, 2 * r + 3, q => { const m = r + 1; for (let j = 0; j < 2 * r + 3; j++) for (let i = 0; i < 2 * r + 3; i++) { const d = hypot(i - m, j - m); if (d <= r + .4) { q.fillStyle = c; q.fillRect(i, j, 1, 1); } else if (line && d <= r + 1.35) { q.fillStyle = line; q.fillRect(i, j, 1, 1); } } });
  const put = (x, p, a, b) => x.drawImage(p, round(a - p.width / 2), round(b - p.height / 2)), sq = (x, c, a, b, w, h = w) => { x.fillStyle = c; x.fillRect(round(a), round(b), w, h); };
  // one wing, open or half closed. Thin enough to see through
  const WING = [['....wwww..', '..wwwwwwww', '.wwwgwwwww', 'wwgwwgwwww', 'wwwwgwwww.', '.wwwwww...'], ['..........', '..........', '....wwwwww', '.wwwggwwww', 'wwwwwwwww.', '...www....']];
  const wing = (open, flip) => make('w' + open + flip, 12, 8, q => { const R = WING[open], on = (i, j) => (R[j] || '')[i] && R[j][i] !== '.'; q.translate(flip ? 12 : 0, 0); q.scale(flip ? -1 : 1, 1); for (let j = -1; j < 7; j++) for (let i = -1; i < 11; i++) { if (on(i, j)) { q.fillStyle = R[j][i] === 'g' ? 'rgb(120 126 150/.75)' : 'rgb(226 231 246/.82)'; q.fillRect(i + 1, j + 1, 1, 1); } else if (on(i - 1, j) || on(i + 1, j) || on(i, j - 1) || on(i, j + 1)) { q.fillStyle = '#000'; q.fillRect(i + 1, j + 1, 1, 1); } } });
  // a thick white horsefly, looking left. It is all belly and eyes
  const FLY = ['......bbbbb.........', '....bbwwwwwbbbbbb...', '..bbwbwwwwwwbwwwwbb.', '.bBBBbwwwwwwbwgwwwwb', 'bBBBBBbwwwwwbwgwwgwb', 'bBwBBBbwwwwbwwgwwgwb', 'bBBBBBbwwwwbwwgwwgwb', '.bBBBbwwwwwbwwgwwgb.', '..bbbwbwwwbwwwgwwb..', '..bb.bbbbbbbwwwbb...', '..b...b..b..bbb.....', '.....b..b..b..b.....'];
  const fly = (flip, red) => make('f' + flip + red, 20, 12, q => { q.translate(flip ? 20 : 0, 0); q.scale(flip ? -1 : 1, 1); FLY.forEach((r, j) => [...r].forEach((v, i) => { if (v !== '.') { q.fillStyle = v === 'w' ? '#fff' : v === 'g' ? '#b9bdcc' : v === 'B' ? red ? '#ff1f3d' : '#1a1a22' : '#000'; q.fillRect(i, j, 1, 1); } })); });

  // L: where each piece of it is on the screen, head first. t: seconds. bit: 0 to 1, how far its mouth is open
  function worm(x, L, t, k, bit) {
    for (const [c, r] of [['#fff', 1], ['#000', 0]]) for (let i = L.length - 1; i >= 0; i--) { const [a, b] = L[i], z = i === 0 ? 4 : i > L.length - 3 ? 2 : 3; put(x, disc(z + r, c), a, b); } // a thin white line keeps it readable on somebody dark
    for (let i = 1; i < L.length - 1; i += 2) sq(x, '#55555f', L[i][0] - 1, L[i][1] - 2, 2, 1);
    const [a, b] = L[0], [c, d] = L[1] || [a, b + 1], left = a < c, o = bit > .1; for (const e of [-3, 1]) sq(x, '#fff', a + e, b - 2, 2); // two small eyes, and a mouth that is all teeth
    const m = left ? -4 : 0; if (o) { sq(x, '#ff1f3d', a + m, b + 1, 5, 4); for (let i = 0; i < 5; i += 2) { sq(x, '#fff', a + m + i, b, 1, 2); sq(x, '#fff', a + m + i, b + 4, 1, 1); } } else for (let i = 0; i < 4; i += 2) sq(x, '#fff', a - 2 + i, b + 2, 1);
  }
  function roach(x, L, t, k, bit, flying) {
    const dirOf = i => { const p = L[max(0, i - 1)], n = L[min(L.length - 1, i + 1)], l = hypot(p[0] - n[0], p[1] - n[1]) || 1; return [(p[0] - n[0]) / l, (p[1] - n[1]) / l]; };
    for (let i = 1; i < L.length; i++) { const [a, b] = L[i], [u, v] = dirOf(i), s = sin(t * (flying ? 26 : 17) + i * 1.5) * 2.2; for (const e of [-1, 1]) for (let q = 3; q < 9; q += 1) sq(x, '#000', a - v * e * q + u * s * e * (q / 8), b + u * e * q + v * s * e * (q / 8) + (q > 6 ? 1 : 0), q > 6 ? 1 : 2, q > 6 ? 2 : 1); }
    for (let i = L.length - 1; i > 0; i--) { const z = i === L.length - 1 ? 3 : i > L.length - 4 ? 4 : 5; put(x, disc(z, i % 2 ? '#fff' : '#111116', '#000'), ...L[i]); if (i % 2) sq(x, '#c9ccd8', L[i][0] - 1, L[i][1] + 2, 3, 1); else sq(x, '#6d6d7a', L[i][0] - 1, L[i][1] - 3, 3, 1); }
    const [a, b] = L[0], [u, v] = dirOf(0), jaw = 1.6 + bit * 3;
    for (const e of [-1, 1]) for (let q = 5; q < 15; q++) { const w = e * (2 + (q - 5) * .55 + sin(t * 7 + q * .5 + e) * .8); sq(x, '#000', a + u * q - v * w, b + v * q + u * w - (q - 5) * .3, 1); } // feelers
    for (const e of [-1, 1]) for (let q = 4; q < 9; q++) { const w = e * (q < 7 ? jaw + 1 : jaw - (q - 6)); sq(x, '#000', a + u * q - v * w - 1, b + v * q + u * w - 1, 3); sq(x, '#fff', a + u * q - v * w, b + v * q + u * w, 1); }
    put(x, disc(5, '#111116', '#000'), a, b); for (const e of [-1, 1]) { sq(x, '#fff', a + u - v * e * 3 - 1, b + v + u * e * 3 - 1, 3); sq(x, '#ff1f3d', a + u * 1.6 - v * e * 3, b + v * 1.6 + u * e * 3, 1); }
    if (flying) { const f = floor(t * 24) % 2; for (const i of [2, 4]) if (L[i]) { x.drawImage(wing(f, false), round(L[i][0] - 12), round(L[i][1] - 9 + f)); x.drawImage(wing(f, true), round(L[i][0]), round(L[i][1] - 9 + f)); } }
  }
  function buzz(x, a, b, t, k, left, bit) { // the flii, with 0,0 at its middle
    const f = floor(t * 26 + k) % 2; x.drawImage(wing(f, !left), round(a - (left ? 1 : 10)), round(b - 13 + f * 3)); if (bit > .1) for (let i = 0; i < 5; i++) sq(x, i > 2 ? '#ff1f3d' : '#000', a + (left ? -9 : 7), b + 4 + i, 2, 1);
    x.drawImage(fly(!left, bit > .1), round(a - 10), round(b - 6)); x.drawImage(wing(1 - f, !left), round(a - (left ? -1 : 12)), round(b - 11 + (1 - f) * 3));
  }
  // the hole it comes out of. u: 0 closed, 1 open
  function hole(x, a, b, big, u, t, k) {
    const w = round(big * u), RIM = '#3b3b45'; if (w < 2) return; for (let j = -3; j <= 3; j++) { const l = round(w * Math.sqrt(1 - (j / 3.6) ** 2)); sq(x, '#000', a - l, b + j, 2 * l, 1); }
    for (let i = 0; i < 9; i++) { const q = i * .7 + k; sq(x, i % 3 ? '#000' : RIM, a + cos(q) * (w + 2), b + sin(q) * 4.6 - 1, 2); if (u > .15 && u < 1) { const h = (t * 2.4 + i * .37) % 1; sq(x, i % 2 ? '#000' : '#8d8d99', a + cos(q) * (w * .5 + h * 13), b - sin(h * PI) * (9 + i % 4 * 3), 2); } }
  }
  return { KINDS, SLOT, LIFE, wave, worm, roach, buzz, hole };
})();
