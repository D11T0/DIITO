/* The opening: a black void, O arrives, II lands beside it, O leaps over II and the rest of DIITO unfolds.
   Then the camera flies through the hole in the last O and the app is there. A tap goes straight to that part. */
const Intro = (() => {
  const box = document.querySelector('#intro'); if (!box) return {};
  const cv = box.querySelector('canvas'), x = cv.getContext('2d'), say = box.querySelector('p'), parts = [...say.children], calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const OUT = calm ? 1500 : 5000, END = OUT + 750, mix = (a, b, u) => a + (b - a) * u, cl = u => Math.max(0, Math.min(1, u)), at = (t, a, b) => cl((t - a) / (b - a)), ease = u => u * u * (3 - 2 * u);
  const boing = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 - 2 ** (-9 * u) * Math.cos(15 * u); // overshoots, then settles
  // where every letter ends up, on a stage 104 wide: left, width
  const D = [6, 30], I1 = [39, 5], I2 = [47, 5], T = [55, 26], O = [84, 14], H = 24;
  const dust = Array.from({ length: 26 }, (_, i) => { const r = n => (Math.sin(i * 12.9 + n * 78.2) * 43758.5 % 1 + 1) % 1; return [r(1) * 104, r(2) * 180 - 85, 1 + i % 3 * .5, r(3) * 9]; });
  let t = 0, last = 0, done = false, W, V, U, cx, cy, zoom = 1, crisp = true;
  const X = a => { const v = cx + (a - 52) * U; return zoom > 1 ? sx + (v - hx) * zoom : Math.round(v); }, Y = b => { const v = cy + b * U; return zoom > 1 ? hy + (v - hy) * zoom : Math.round(v); };
  let hx = 0, hy = 0, sx = 0; const q = v => crisp ? Math.round(v * 2) / 2 : v;
  const rect = (a, b, w, h) => { if (w <= 0 || h <= 0) return; const l = X(q(a)), u = Y(q(b)); x.fillRect(l, u, X(q(a + w)) - l, Y(q(b + h)) - u); };
  // a ring with clipped corners, by its middle
  const ring = (mx, my, w, h, k) => { const l = mx - w / 2, u = my - h / 2, s = Math.min(k, w / 2.6), v = Math.min(k, h / 2.6); rect(l, u + 1, s, h - 2); rect(l + w - s, u + 1, s, h - 2); rect(l + 1, u, w - 2, v); rect(l + 1, u + h - v, w - 2, v); };
  function size() { const d = Math.min(devicePixelRatio || 1, 3); W = cv.width = Math.round(innerWidth * d); V = cv.height = Math.round(innerHeight * d); U = Math.min(W, 520 * d, V * .9) / 104; cx = W / 2; cy = V * .45; hx = cx + (O[0] + O[1] / 2 - 52) * U; hy = cy; say.style.top = (cy + 21 * U) / d + 'px'; say.style.fontSize = U * 9.6 / d + 'px'; }
  // O: pops out of one pixel spinning like a coin, gets bumped by II, looks at them, then jumps to the end of the word
  function ohAt(t) {
    const pop = boing(at(t, 350, 1150)), bump = ease(at(t, 1130, 1260)), up = at(t, 1950, 2550), land = at(t, 2550, 3050);
    const spin = Math.cos((1 - ease(at(t, 350, 1100))) * 9.42), crouch = ease(at(t, 1780, 1930)) * (1 - ease(at(t, 1950, 2050)));
    let w = 26 * pop, h = 26 * pop, mx = mix(52, 31, bump), my = 0;
    if (t > 1130 && t < 1800) { const u = at(t, 1130, 1700), s = Math.sin(u * 19) * (1 - u) * .28; w *= 1 - s; h *= 1 + s; }
    if (up > 0) { const e = ease(up); mx = mix(31, O[0] + O[1] / 2, e); my = -34 * Math.sin(up * Math.PI); w = mix(26, O[1], e); h = mix(26, H, e); }
    if (land > 0 && land < 1) { const s = Math.sin(land * 17) * (1 - land) * .3; w *= 1 + s; h *= 1 - s; my += (H - h) / 2; }
    h *= 1 - .35 * crouch; w *= 1 + .2 * crouch; my += crouch * 4.5;
    return { mx, my, w: Math.max(1.5, w * Math.max(.12, Math.abs(t < 1100 ? spin : 1)) * (up > 0 && up < 1 ? Math.max(.15, Math.abs(Math.cos(up * 6.283))) : 1)), h: Math.max(1.5, h), k: mix(5, 3.6, ease(up)) };
  }
  function draw() {
    const out = at(t, OUT, END); zoom = out ? 1 + 90 * out ** 3 : 1; crisp = !out; sx = mix(hx, cx, ease(out)); const s = calm ? 4900 : Math.min(t, 4990);
    x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#000'; x.fillRect(0, 0, W, V);
    dust.forEach(([a, b, z, p]) => { const g = .5 + .5 * Math.sin(s / 420 + p); if (g < .35) return; x.fillStyle = `rgba(255,255,255,${g * .55 * (1 - out)})`; rect(a + (calm ? 0 : s / 900), b, z, z); });
    const hit = Math.max(1 - Math.abs(s - 1190) / 70, 1 - Math.abs(s - 2590) / 70, 0); if (hit) x.translate(0, Math.round(hit * U * 1.6));
    const o = ohAt(s);
    // the leap leaves a rainbow behind
    if (s > 1960 && s < 2900) for (let n = 9; n > 0; n--) { const b = s - n * 34; if (b < 1960 || b > 2550) continue; const g = ohAt(b); x.fillStyle = `hsl(${(b / 2.2) % 360} 100% 58%)`; ring(g.mx, g.my, g.w, g.h, Math.max(1, 3.2 - n * .25)); }
    x.fillStyle = '#fff';
    // II: one bar falls, one rises, they wiggle like ears, then make room for the jump
    const a = boing(at(s, 1080, 1600)), b = boing(at(s, 1200, 1720)), m = boing(at(s, 2250, 2900)), wig = n => s > 1600 && s < 2000 ? Math.sin((s - 1600) / 400 * 12.566 + n * 3.14) * 3 : 0;
    const bar = (from, to, u, side, n) => { if (u <= 0) return; const w = mix(8, to[1], m), h = mix(28, H, m) + wig(n); rect(mix(from, to[0], m), side * 110 * (1 - u) + mix(14, H / 2, m) - h, w, h); };
    bar(56, I1, a, -1, 0); bar(69, I2, b, 1, 1);
    // D and T stretch out of II
    const d = boing(at(s, 2560, 3150)), e = boing(at(s, 2680, 3270));
    if (d > 0) { const w = D[1] * d, l = I1[0] - 3 - w, h = mix(3, H, boing(at(s, 2660, 3300))), k = 3.6; rect(l, -h / 2, 6, h); rect(l, -h / 2, w - 1, Math.min(k, h)); rect(l, h / 2 - Math.min(k, h), w - 1, Math.min(k, h)); rect(l + w - 6, 1 - h / 2, 6, h - 2); }
    if (e > 0) { const w = T[1] * e, h = H * boing(at(s, 2800, 3400)); rect(T[0], -H / 2, w, 4.4); rect(T[0] + w / 2 - 2.8, -H / 2, 5.6, h); }
    // when the words name them, O and II take a bow
    const bow = n => Math.sin(at(s, 4250 + n * 90, 4600 + n * 90) * Math.PI);
    if (!calm && bow(1) > 0) { x.fillStyle = '#000'; rect(I1[0] - .5, -H / 2 - 1, 14, H + 2); x.fillStyle = '#fff'; [I1, I2].forEach((i, n) => { const j = 5 * bow(n + 1); rect(i[0], -H / 2 - j, i[1], H); }); }
    if (s > 350) { const j = calm || s < 4200 ? 0 : 5 * bow(0); ring(o.mx, o.my - j, o.w, o.h, o.k); }
    // two short glitches, black and white only
    if (!calm && (hit > .1 || s > 3380 && s < 3500)) for (let n = 0; n < 5; n++) { const y = Math.max(0, cy + (Math.sin(s * 7 + n * 51) * 15) * U | 0), z = Math.ceil(U * (1 + n % 3)); x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(cv, 0, y, W, z, Math.round(Math.sin(s * 3 + n * 9) * 5 * U), y, W, z); }
    x.setTransform(1, 0, 0, 1, 0, 0);
    if (out) { const w = (O[1] - 7.2) * U * zoom, h = (H - 7.2) * U * zoom; x.clearRect(sx - w / 2, hy - h / 2, w, h); }
    // the line types itself
    const n1 = parts[0].dataset.t.length, n2 = parts[1].dataset.t.length; [[parts[0], at(s, 3250, 3900) * n1], [parts[1], at(s, 4050, 4400) * n2]].forEach(([p, n]) => { n = Math.round(n); if (p.n !== n) { p.n = n; p.firstChild.textContent = p.dataset.t.slice(0, n); p.lastChild.textContent = p.dataset.t.slice(n); } });
    say.style.opacity = 1 - cl(out * 4);
  }
  function finish() { if (done) return; done = true; removeEventListener('resize', size); box.remove(); }
  function tick(ms) { if (done) return; requestAnimationFrame(tick); t += last ? Math.min(ms - last, 50) : 0; last = ms; if (t >= END) return finish(); draw(); } // a slow phone drops no part of it
  const skip = () => { if (t < OUT) t = OUT; };
  size(); draw(); addEventListener('resize', size); box.addEventListener('click', skip); requestAnimationFrame(tick);
  return { skip, finish, hold: ms => { done = true; t = ms; draw(); } };
})();
