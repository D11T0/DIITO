/* The monsters of ENTROPIIA: MIITES, PARASIITES, FLIIES and ROACHIIS. This file knows what they are, when they come and how they look. ent.js moves them and fights them.
   Nobody sends them to anybody. When they come, where, and how many is worked out from the clock, the same way on every phone, so everybody meets the same ones. */
const Beast = (() => {
  const { sin, cos, round, floor, min, max, PI, hypot } = Math;
  // hp: health, bite: what one bite takes, rest: time between bites, fast: how quick it is, pays: OMIINS, tall: where its middle is above the ground
  const KINDS = {
    mite: { name: 'MIITE', many: 'MIITES', hp: 5, bite: 1, rest: 1700, fast: 1.6, pays: 1, tall: 3 },
    worm: { name: 'PARASIITE', many: 'PARASIITES', hp: 10, bite: 2, rest: 1400, fast: 1.35, pays: 2, tall: 6, coils: 7, gap: .11 },
    fly: { name: 'FLII', many: 'FLIIES', hp: 30, bite: 5, rest: 2300, fast: 2.9, pays: 4, tall: 24 },
    roach: { name: 'ROACHII', many: 'ROACHIIS', hp: 110, bite: 12, rest: 1900, fast: 1.75, pays: 15, tall: 7, coils: 9, gap: .2 },
  };
  const SLOT = 11000, LIFE = 42000; // how often something may come up, and how long it stays if nobody beats it
  const seed = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const dice = n => () => { n = n + 0x6D2B79F5 | 0; let t = Math.imul(n ^ n >>> 15, 1 | n); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  // what comes out of the ground in one stretch of time: mostly up to 6 miites, often up to 4 parasiites, sometimes a flii or two, now and then a roachii, always alone
  function wave(slot, lane = 0) {
    const r = dice(seed(`diito ${slot} ${lane}`)), v = r(), kind = v < .12 ? '' : v < .5 ? 'mite' : v < .76 ? 'worm' : v < .93 ? 'fly' : 'roach'; if (!kind) return [];
    const n = kind === 'mite' ? 2 + floor(r() * 5) : kind === 'worm' ? 1 + floor(r() * 4) : kind === 'fly' ? 1 + (r() < .35) : 1, z = r() * 2 - 1, a = r() * 2 * PI, q = Math.sqrt(1 - z * z), at = [q * cos(a), z, q * sin(a)], born = slot * SLOT + r() * 4000;
    return Array.from({ length: n }, (_, i) => ({ id: `~${slot.toString(36)}.${lane}.${i}`, kind, at, turn: r() * 2 * PI, off: i ? .25 + r() * .55 : 0, born: born + i * (160 + r() * 260), k: r() * 100, pick: floor(r() * 1e6) }));
  }

  /* ---------- drawings, made of the same squares as everything else in there ---------- */
  const kept = {}, make = (key, w, h, f) => kept[key] ??= (() => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); return c; })();
  // a disc of squares with one line around it
  const disc = (r, c, line) => make(`d${r}|${c}|${line}`, 2 * r + 3, 2 * r + 3, q => { const m = r + 1; for (let j = 0; j < 2 * r + 3; j++) for (let i = 0; i < 2 * r + 3; i++) { const d = hypot(i - m, j - m); if (d <= r + .4) { q.fillStyle = c; q.fillRect(i, j, 1, 1); } else if (line && d <= r + 1.35) { q.fillStyle = line; q.fillRect(i, j, 1, 1); } } });
  const put = (x, p, a, b) => x.drawImage(p, round(a - p.width / 2), round(b - p.height / 2)), sq = (x, c, a, b, w, h = w) => { x.fillStyle = c; x.fillRect(round(a), round(b), w, h); };
  // less is more: a white dot, a black wiggle with eyes, a white circle with eyes and two wings, and a row of black and white dots
  const oval = (w, h) => make(`o${w}|${h}`, w + 2, h + 2, q => { for (let j = 0; j < h + 2; j++) for (let i = 0; i < w + 2; i++) { const e = (a, b) => ((i - (w + 1) / 2) / a) ** 2 + ((j - (h + 1) / 2) / b) ** 2; if (e(w / 2, h / 2) <= 1) { q.fillStyle = '#fff'; q.fillRect(i, j, 1, 1); } else if (e(w / 2 + 1, h / 2 + 1) <= 1) { q.fillStyle = '#000'; q.fillRect(i, j, 1, 1); } } });
  const eyes = (x, c, a, b, w, gap) => { for (const e of [0, gap]) sq(x, c, a + e, b - 1, w, w + 1); };
  const wings = (x, a, b, t, k) => { const up = floor(t * 24 + k) % 2, w = oval(up ? 5 : 8, up ? 9 : 6); x.drawImage(w, round(a - (up ? 6 : 9)), round(b - (up ? 11 : 7))); x.drawImage(w, round(a), round(b - (up ? 11 : 7))); }; // two petals on its back, up and half down
  // L: where each piece of it is on the screen, head first. t: seconds
  function worm(x, L) { for (const [c, r] of [['#fff', 3], ['#000', 2]]) for (const [i, [a, b]] of L.entries()) put(x, disc(i ? r : r + 2, c), a, b); // a thin white line keeps it readable on somebody dark
    eyes(x, '#fff', L[0][0] - (L[1] && L[0][0] < L[1][0] ? 2 : 1), L[0][1], 1, 3); }
  function mite(x, a, b, t, k) { const s = floor(t * 14 + k) % 2; for (const e of [-2, 1]) sq(x, '#000', a + e + s, b + 3, 1, 2); put(x, disc(2, '#fff', '#000'), a, b); }
  function roach(x, L, t, k, bit, flying) {
    for (let i = L.length - 1; i > 0; i--) { const [a, b] = L[i], s = floor(t * 10 + i) % 2; sq(x, '#000', a, b + 5, 1, 2 + s); put(x, disc(4, i % 2 ? '#fff' : '#000', '#000'), a, b); }
    if (flying && L[3]) wings(x, L[3][0], L[3][1] - 4, t, k); put(x, disc(5, '#000', '#000'), ...L[0]); }
  function buzz(x, a, b, t, k, left) { // the flii, with 0,0 at its middle. The wings sit on its back, away from where it is going
    const o = left ? 1 : -1, up = floor(t * 24 + k) % 2; for (const [i, j] of up ? [[4, -9], [8, -6]] : [[8, -4], [8, 1]]) put(x, oval(7, 5), a + i * o, b + j); put(x, disc(6, '#fff', '#000'), a, b); eyes(x, '#000', a - (left ? 5 : 1), b - 1, 2, 4); }
  // the hole it comes out of. u: 0 closed, 1 open
  function hole(x, a, b, big, u, t, k) {
    const w = round(big * u); if (w < 2) return; for (let j = -3; j <= 3; j++) { const l = round(w * Math.sqrt(1 - (j / 3.6) ** 2)); sq(x, '#000', a - l, b + j, 2 * l, 1); }
    if (u > .15 && u < 1) for (let i = 0; i < 5; i++) { const q = i * 1.26 + k, h = (t * 2.2 + i * .37) % 1; sq(x, '#000', a + cos(q) * (w * .5 + h * 12), b - sin(h * PI) * (8 + i % 3 * 3), 2); }
  }
  return { KINDS, SLOT, LIFE, wave, mite, worm, roach, buzz, hole };
})();
