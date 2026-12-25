/* What every magic is made of. Stuff paints a small round window onto it: blood runs, water rolls, fire flickers.
   Every canvas with data-stuff is painted, 16 by 16 pixels. Each kind says how bright one pixel is, from -3 (dark) to 3 (light). */
const Stuff = (() => {
  const N = 16, { sin, cos, floor, abs, min, max, hypot, atan2, PI } = Math;
  const NAMES = ['Webs', 'Smoke', 'Ink', 'Clouds', 'Blood', 'Fungus', 'Water', 'Fire', 'Plants', 'Radio waves', 'Clay', 'Slime', 'Mucus', 'Sand', 'Electricity', 'Brains', 'Gold', 'Snow', 'Gum', 'Magma', 'Toxin', 'X-rays', 'Wood', 'Thread', 'Heat', 'Cold', 'Makeup', 'Poison'];
  const hash = (a, b = 0) => { const v = sin(a * 127.1 + b * 311.7) * 43758.5453; return v - floor(v); }, blob = (x, y, t, s = .5) => sin(x * s + t) + sin(y * s * 1.2 - t * .8) + sin((x + y) * s * .7 + t * 1.3);
  // thick liquid running down the glass, slow or fast, with drops at the ends and a shine along the left
  const drip = (speed, long, thick) => (x, y, t) => { const c = floor(x / thick), r = hash(c, 3), head = (t * speed * (.5 + r) + r * 40) % 34 - 6, d = head - y, mid = x % thick; if (d >= -1 && d < 2 && thick > 1 && mid < thick - 1) return mid === 0 ? 2 : 1; if (d >= 2 && d < long) return mid === 0 ? 1 : 0; return y < 3 + sin(x * .9 + t) ? 0 : hash(x, y) > .93 ? -2 : -1; };
  const bubbles = (n, speed) => (x, y, t) => { for (let i = 0; i < n; i++) { const r = 1 + hash(i, 1) * 1.8, cx = 2 + hash(i, 2) * 12 + sin(t * 2 + i) * .6, cy = 18 - (t * speed * (.5 + hash(i, 4)) + hash(i, 5) * 22) % 22, d = hypot(x - cx, y - cy); if (d < r + .3) return d < r - .7 ? 1 : x < cx && y < cy ? 3 : 2; } return blob(x, y, t * .7) > 1 ? 0 : -1; };
  const puffs = speed => (x, y, t) => { const v = blob(x + t * speed, y, t * .3, .55) + sin((x + t * speed) * .3) * .8; return v > 1.6 ? 3 : v > .7 ? 2 : v > -.3 ? 1 : v > -1.3 ? 0 : -2; };
  const flame = (x, y, t) => { const h = 9 + sin(x * .9 + t * 7) * 2 + sin(x * 1.7 - t * 11) * 1.6 - abs(x - 7.5) * .5, v = 16 - y; return v > h ? -2 : v > h - 2 ? 0 : v > h - 5 ? 1 : v > h - 8 ? 2 : 3; };
  const flakes = (x, y, t) => { for (let i = 0; i < 9; i++) { const cx = floor((hash(i, 1) * 16 + sin(t + i) * 1.5 + 16) % 16), cy = floor((t * (2 + hash(i, 2) * 3) + hash(i, 3) * 18) % 18) - 1; if (x === cx && y === cy) return 9; if (i < 4 && abs(x - cx) + abs(y - cy) === 1) return 9; } return y > 12 + sin(x * .6) ? 9 : y > 9 ? 1 : 0; };
  const KINDS = [
    (x, y, t) => { const a = atan2(y - 7.5, x - 7.5), r = hypot(x - 7.5, y - 7.5) + sin(t * 2) * .4, k = (a / PI * 4 + 8) % 1; if (min(k, 1 - k) * r < .38) return 9; if (abs(r + abs(sin(a * 4)) * 1.1 - 3.4) < .45 || abs(r + abs(sin(a * 4)) * 1.4 - 6.8) < .45) return 9; const s = (t * 3) % 16; return x === 8 && y < s && s < 9 ? 9 : 0; },
    puffs(1.2), (x, y, t) => { const v = blob(x, y + t * 1.2, t * .5, .42); return v > .9 ? 8 : v > .6 ? -2 : 0; }, puffs(2.4), drip(5, 14, 3),
    (x, y, t) => { for (let i = 0; i < 3; i++) { const cx = [4, 11, 8][i], top = [7, 4, 10][i] + sin(t * 3 + i * 2) * .7, w = [3.4, 4, 3][i], dx = abs(x - cx); if (y >= top - 2 && y < top + 1.5 && dx < w - max(0, top - y) * .9) return (x + y * 2 + i) % 4 === 0 ? 3 : 0; if (y >= top + 1 && dx < 1) return 2; } return y > 14 ? -2 : hash(floor(x), floor(y + t * 2)) > .95 ? 2 : -1; },
    (x, y, t) => { const s = 4 + sin(x * .55 + t * 2.4) * 1.6; if (y < s - 1) return 2; if (y < s + .3) return 3; const v = sin(x * .7 - t * 2 + y * .9); return v > .82 ? 2 : v > .2 ? 1 : y > 11 ? -1 : 0; }, flame,
    (x, y, t) => { for (let i = 0; i < 4; i++) { const cx = 2 + i * 4 + sin(t * 1.5 + y * .3 + i) * 1.1, h = 3 + hash(i, 7) * 5; if (y > h && abs(x - cx) < .8) return -2; const k = floor((y - h) / 3), side = k % 2 ? 1 : -1, d = (x - cx) * side; if (y > h && d > 0 && d < 3 && (y - h) % 3 < 2) return d < 2 ? 2 : 1; } return -3; },
    (x, y, t) => { const r = hypot(x - 7.5, y - 13), k = (r - t * 5) % 5; return r < 1.6 ? 3 : (k + 5) % 5 < 1.6 ? 2 : -1; },
    (x, y, t) => { const v = sin(x * .5 + sin(t * .8) * 2) + sin(y * .7 + x * .2); return hash(x, y) > .9 ? -2 : v > .8 ? 2 : v > -.2 ? 1 : v > -1 ? 0 : -1; },
    drip(2.4, 12, 4), drip(1.4, 20, 5), (x, y, t) => { const h = 9 + sin(x * .5 + t * .6) * 2.2; if (y < h) return hash(floor(x - t * 9), y) > .9 ? 2 : -1; return hash(x, y) > .75 ? -1 : hash(y, x) > .7 ? 2 : y < h + 1 ? 2 : 1; },
    (x, y, t) => { const f = floor(t * 7); for (let i = 0; i < 2; i++) { let cx = 4 + hash(f, i) * 8; for (let k = 0; k <= y; k++) cx += (hash(f * 3 + k, i) - .5) * 2.6; if (hash(f, i + 9) > .25 && abs(x - cx) < .8) return 3; if (hash(f, i + 9) > .25 && abs(x - cx) < 1.7) return 2; } return hash(f, 5) > .8 ? 0 : -2; },
    (x, y, t) => { const v = sin(x * .9 + sin(y * .8) * 2 + sin(t * 2) * .4) * cos(y * .7 + sin(x * .6) * 1.6); return x === 8 ? -3 : abs(v) < .2 ? -2 : v > .7 ? 2 : abs(v) > .4 ? 1 : 0; },
    (x, y, t) => { const s = (x + y - t * 14) % 44, k = (s + 44) % 44; if (k < 2.4) return 3; if (k < 4.4) return 2; return (y % 5 === 0 || (x + (floor(y / 5) % 2) * 4) % 8 === 0) ? -2 : y % 5 === 1 ? 2 : 0; }, flakes,
    (x, y, t) => { const r = 3.6 + sin(t * 2.2) * 2.4, d = hypot(x - 7.5, y - 8); if (d < r) return d > r - 1 ? 1 : x < 7 && y < 7.4 && d > r - 2.6 ? 3 : 2; return blob(x, y, t * .4) > .6 ? 0 : -1; },
    (x, y, t) => { const v = blob(x, y + t * .8, t * .5, .6); return abs(v) < .35 ? 3 : abs(v) < .7 ? 1 : v > 0 ? -2 : -3; }, bubbles(6, 5),
    (x, y, t) => { const s = (t * 7) % 20 - 2; if (abs(y - s) < 1) return 3; if ((x === 7 || x === 8) && y > 1) return 2; if (y % 3 === 1 && abs(x - 7.5) < 6 - abs(y - 7) * .35 && y < 13) return 2; return -3; },
    (x, y, t) => { const d = hypot(x - 10, (y - 7) * .55) + sin(y * .5 + t * .7) * .35; return (d * 1.1) % 2.2 < .8 ? -2 : hash(floor(d), y) > .85 ? -1 : 1; },
    (x, y, t) => { const s = floor(t * 3), a = (x + y + s) % 6 < 3, b = (x - y + 64 + s) % 6 < 3; return a && b ? 2 : a ? 1 : b ? -1 : -3; },
    (x, y, t) => { const v = sin(y * .9 - t * 5 + sin(x * .7 + t * 2) * 1.4); return v > .75 ? 3 : v > .3 ? 1 : v > -.5 ? 0 : -1; },
    (x, y, t) => { const a = abs(x - 7.5), b = abs(y - 7.5), g = floor(t * 1.5) % 4; if (a < 1 || b < 1 || abs(a - b) < .8) return a + b < 5 + g ? 3 : 1; return abs(a + b - 7) < .7 ? 2 : hash(x, y) > .9 ? 1 : 0; },
    (x, y, t) => { for (let i = 0; i < 5; i++) { const p = (t * .8 + i / 5) % 1, cx = floor(hash(i, 1) * 13 + 1), cy = floor(hash(i, 2) * 13 + 1), d = abs(x - cx) + abs(y - cy); if (p < .5 && (d === 0 || d === 1 && p > .12 && p < .38)) return 3; } return (x * .8 + y + sin(t) * 2) % 8 < 4 ? 0 : 1; }, bubbles(9, 3)];
  const px = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), pal = {};
  const colors = n => pal[n] ??= (() => { const m = Magic.ALL[n], c = px(m.hex), l = (c[0] * .3 + c[1] * .59 + c[2] * .11) / 255; return Object.fromEntries([...[-3, -2, -1, 0, 1, 2, 3].map(k => [k, k < 0 ? mix(c, [0, 0, 0], -k * (l < .12 ? .2 : .2)) : mix(c, [255, 255, 255], k * (l < .3 ? .15 : .22))]), [8, px('#101014')], [9, n ? [255, 255, 255] : px('#ffffff')]]); })();
  function paint(cv, t) {
    const n = +cv.dataset.stuff, f = KINDS[n]; if (!f) return; if (cv.width !== N) cv.width = cv.height = N; const x = cv.getContext('2d'), im = cv._im ??= x.createImageData(N, N), C = colors(n);
    for (let b = 0; b < N; b++) for (let a = 0; a < N; a++) { const c = C[f(a, b, t)] || C[0], o = (b * N + a) * 4; im.data[o] = c[0]; im.data[o + 1] = c[1]; im.data[o + 2] = c[2]; im.data[o + 3] = hypot(a - 7.5, b - 7.5) < 8.1 ? 255 : 0; } x.putImageData(im, 0, 0);
  }
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches; let last = 0;
  function run(ms) { requestAnimationFrame(run); if (document.hidden || ms - last < (calm ? 900 : 90)) return; last = ms; for (const cv of document.querySelectorAll('canvas[data-stuff]')) if (cv.offsetParent) paint(cv, calm ? 2 : ms / 1000 + +cv.dataset.stuff); }
  requestAnimationFrame(run);
  return { NAMES, paint, of: a => NAMES[Magic.of(a).n], dot: n => `<canvas class="stuff" data-stuff="${n}" aria-hidden="true"></canvas>` };
})();

/* Looks that OMIINS buy: something that floats around a DIITO. Drawn over it in its own pixels, with its feet at 0, 0. Only for show. */
const Aura = (() => {
  const ALL = { sparkles: ['Sparkles', 150], hearts: ['Hearts', 200], snow: ['Snow', 250], storm: ['Storm', 300], fire: ['Fire', 400], glitch: ['Glitch', 800] }, { sin, cos, floor, PI } = Math, hash = (a, b) => { const v = sin(a * 91.7 + b * 47.3) * 9631.7; return v - floor(v); };
  const HEART = ['.#.#.', '#####', '#####', '.###.', '..#..'], RAIN = ['#ff2d3d', '#ff9d00', '#ffe600', '#19e06b', '#00c2ff', '#8a4dff', '#ff3dbb'];
  const DO = {
    sparkles(b, t) { for (let i = 0; i < 8; i++) { const p = (t * .7 + i / 8) % 1, k = floor(t * .7 + i / 8), a = hash(i, k) * PI * 2, x = cos(a) * (15 + hash(k, i) * 5), y = -21 + sin(a) * 22; const z = p < .2 || p > .7 ? 1 : 2; if (p > .85) continue; b('#000', x - z - 1, y - 1, z * 2 + 3, 3); b('#000', x - 1, y - z - 1, 3, z * 2 + 3); b(i % 2 ? '#ffe45c' : '#fff', x - z, y, z * 2 + 1, 1); b(i % 2 ? '#ffe45c' : '#fff', x, y - z, 1, z * 2 + 1); } },
    hearts(b, t) { for (let i = 0; i < 6; i++) { const p = (t * .32 + i / 6) % 1, s = i % 2 ? 1 : -1, x = s * (15 + (i % 3) * 2) + sin(p * 9 + i) * 2, y = -4 - p * 44; if (p > .92) continue; HEART.forEach((r, j) => [...r].forEach((c, k) => { if (c === '#') b('#000', x + k - 3, y + j - 1, 3, 3); })); HEART.forEach((r, j) => [...r].forEach((c, k) => { if (c === '#') b(j === 1 && k === 1 ? '#fff' : '#ff3d8b', x + k - 2, y + j, 1, 1); })); } },
    snow(b, t) { for (let i = 0; i < 12; i++) { const p = (t * (.18 + hash(i, 2) * .16) + hash(i, 1)) % 1, x = -20 + (i * 40 / 11) + sin(t + i) * 2, y = -47 + p * 46; if (Math.abs(x) < 11 && y > -44) continue; b('#3f78b5', x - 1, y - 1, 4, 4); b('#d6ecff', x, y, 2, 2); } },
    storm(b, t) { const y = -49 + Math.round(sin(t * 2)); b('#000', -16, y + 2, 32, 7); b('#000', -12, y - 1, 22, 5); b('#5b6474', -15, y + 3, 30, 5); b('#8b95a6', -11, y, 20, 4); for (let i = 0; i < 4; i++) { const p = (t * 1.6 + i / 4) % 1, x = [-17, 16, -14, 19][i]; b('#3aa0ff', x, y + 9 + p * 38, 1, 4); } if (floor(t * 2.3) % 3 === 0 && (t * 2.3) % 1 < .55) for (const [c, g] of [['#000', 1], ['#ffe600', 0]]) for (const [x0, y0, w, h] of [[16, 7, 3, 5], [14, 12, 3, 5], [16, 16, 4, 2], [17, 18, 2, 6]]) b(c, x0 - g, y + y0 - g, w + g * 2, h + g * 2); },
    fire(b, t) { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const x = s * (11 + i * 5), h = 15 - i * 3 + Math.round(sin(t * 9 + i * 2 + s) * 3), lean = Math.round(sin(t * 7 + i) * 1.4); for (const [c, g, k] of [['#000', 1, 1], ['#ff2d00', 0, 1], ['#ff9d00', -1, .7], ['#ffe45c', -2, .4]]) for (let y = 0; y < h * k + g; y++) { const w = Math.max(1, Math.round((1 - y / (h * k + 1)) * 6)) + g * 2; if (w > 0) b(c, x - w / 2 + (y > h * .5 ? lean : 0), -y - 1, w, 1); } } for (let i = 0; i < 6; i++) { const p = (t * .8 + i / 6) % 1; b(i % 2 ? '#ff9d00' : '#ff2d00', (i % 2 ? 1 : -1) * (13 + i) + sin(t * 4 + i) * 2, -16 - p * 28, p < .6 ? 2 : 1, p < .6 ? 2 : 1); } },
    glitch(b, t) { const f = floor(t * 9); for (let i = 0; i < 14; i++) { if (hash(f, i) < .35) continue; const s = i % 2 ? 1 : -1, x = s * (12 + hash(i, f) * 9), y = -44 + hash(f + i, 3) * 44, w = 2 + floor(hash(i, f + 1) * 6); b(RAIN[(i + f) % 7], x - w / 2, y, w, 1 + floor(hash(f, i + 5) * 2.4)); } },
  };
  const draw = (x, k, t) => { if (DO[k]) DO[k]((c, l, u, w, h) => { x.fillStyle = c; x.fillRect(Math.round(l), Math.round(u), Math.max(1, Math.round(w)), Math.max(1, Math.round(h))); }, t); };
  // the look an identity has on, if it is really its own
  const of = (a, own) => a && ALL[a.aura] && own && own.looks && typeof own.looks === 'object' && own.looks[a.aura] ? a.aura : '';
  const on = (cv, k, t) => { if (!k) return; const x = cv.getContext('2d'), F = cv.width / Sprite.N; x.setTransform(F, 0, 0, F, cv.width / 2, cv.height / 2 + 21 * F); draw(x, k, t); x.setTransform(1, 0, 0, 1, 0, 0); };
  return { ALL, draw, on, of };
})();
