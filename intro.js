/* The opening: II shoots up and down past the edges of the screen, D, T and O stretch out from it, and every line snaps back into DIITO.
   LESS IS MORE draws together underneath, then the camera flies through the hole in the O and the app is there. A tap goes straight to that part. */
const Intro = (() => {
  const box = document.querySelector('#intro'); if (!box) return {};
  const cv = box.querySelector('canvas'), x = cv.getContext('2d'), say = box.querySelector('p'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const OUT = calm ? 1500 : 3300, END = OUT + 700, mix = (a, b, u) => a + (b - a) * u, cl = u => Math.max(0, Math.min(1, u)), at = (t, a, b) => cl((t - a) / (b - a));
  const glide = u => 1 - (1 - u) ** 4;
  const land = (a, b, u) => a === b ? b : mix(a, b, 1 - (1 - u) ** 5) + Math.sign(b - a) * 10 * Math.sin(u * 12.566) * (1 - u) ** 2; // arrives fast, goes a little past, then settles
  // where every letter ends up, on a stage 104 wide: left, width
  const D = [6, 30], I1 = [39, 5], I2 = [47, 5], T = [55, 26], O = [84, 14], H = 24;
  let t = 0, last = 0, done = false, W, V, U, cx, cy, hx, hy, sx, zoom = 1, farX, farY;
  const X = a => { const v = cx + (a - 52) * U; return zoom > 1 ? sx + (v - hx) * zoom : Math.round(v); }, Y = b => { const v = cy + b * U; return zoom > 1 ? hy + (v - hy) * zoom : Math.round(v); };
  const rect = (l, u, r, b) => { if (r <= l || b <= u) return; const p = X(l), q = Y(u); x.fillRect(p, q, X(r) - p, Y(b) - q); };
  function size() { const d = Math.min(devicePixelRatio || 1, 3); W = cv.width = Math.round(innerWidth * d); V = cv.height = Math.round(innerHeight * d); U = Math.min(W, 520 * d, V * .9) / 104; cx = W / 2; cy = V * .46; hx = cx + (O[0] + O[1] / 2 - 52) * U; hy = cy; farX = W / U / 2 + 14; farY = V / U; say.style.top = (cy + 18 * U) / d + 'px'; say.style.fontSize = U * 12.6 / d + 'px'; }
  function draw() {
    const out = at(t, OUT, END), s = calm ? 3200 : Math.min(t, 3290), h = H / 2; zoom = out ? 1 + 90 * out ** 3 : 1; sx = mix(hx, cx, out * out * (3 - 2 * out));
    x.fillStyle = '#000'; x.fillRect(0, 0, W, V); x.fillStyle = '#fff';
    // II: each bar grows from the middle past both edges, then snaps to its size
    [I1, I2].forEach((i, n) => { const y = land(farY * glide(at(s, 80 + n * 90, 620 + n * 90)), h, at(s, 900 + n * 70, 1650 + n * 70)), w = mix(1.6, i[1], glide(at(s, 780 + n * 70, 1500 + n * 70))), m = i[0] + i[1] / 2; if (s > 80 + n * 90) rect(m - w / 2, -y, m + w / 2, y); });
    // D: two lines race out of II to the left edge, and pull its back in with them
    const a = glide(at(s, 380, 900)), b = at(s, 1040, 1780), r = D[0] + D[1], l = land(mix(r, 52 - farX, a), D[0], b);
    if (a) { rect(l + 1, -h, r - 1, 3.6 - h); rect(l + 1, h - 3.6, r - 1, h); rect(r - 6, 1 - h, r, h - 1); rect(l, -h, l + 6, h); }
    // T: its bar runs off to the right and its stem off the bottom
    const c = glide(at(s, 480, 1000)), e = at(s, 1140, 1860), q = land(mix(T[0], 52 + farX, c), T[0] + T[1], e), g = land(mix(-h, farY, glide(at(s, 620, 1060))), h, e), m = T[0] + T[1] / 2;
    if (c) { rect(T[0], -h, q, 4.4 - h); rect(m - 2.8, -h, m + 2.8, g); }
    // O: comes in as wide as the screen and closes into a ring
    const z = land(52 + farX * 2.4, O[0] + O[1], at(s, 1300, 2050)), f = land(52 + farX, O[0], at(s, 1240, 1900));
    if (s > 1240) { rect(f + 1, -h, z - 1, 3.6 - h); rect(f + 1, h - 3.6, z - 1, h); rect(f, 1 - h, f + 3.6, h - 1); rect(z - 3.6, 1 - h, z, h - 1); }
    if (out) { const w = (O[1] - 7.2) * U * zoom, v = (H - 7.2) * U * zoom; x.clearRect(sx - w / 2, hy - v / 2, w, v); }
    const w = glide(at(s, 1850, 2650)); say.style.opacity = cl(w * 1.6) * (1 - cl(out * 4)); say.style.letterSpacing = mix(1.5, .05, w) + 'em'; say.style.textIndent = mix(1.5, .05, w) + 'em';
  }
  function finish() { if (done) return; done = true; removeEventListener('resize', size); box.remove(); }
  function tick(ms) { if (done) return; requestAnimationFrame(tick); t += last ? Math.min(ms - last, 50) : 0; last = ms; if (t >= END) return finish(); draw(); } // a slow phone drops no part of it
  const skip = () => { if (t < OUT) t = OUT; };
  size(); draw(); addEventListener('resize', size); box.addEventListener('click', skip); requestAnimationFrame(tick);
  return { skip, finish, hold: ms => { done = true; t = ms; draw(); } };
})();
