/* The top of the page: MOZOW's two mascots and the wordmark on one canvas. The mascots sit on a coarse grid, K fine squares to a pixel,
   while each letter slowly breathes in size and thickness on its own. Now and then it all glitches for a moment, in black and white only. */
const Head = (() => {
  // '#' is black, 'w' is white, '.' is nothing
  const ears = n => Array(n), II = [
    '...####....####...', ...ears(8).fill('..#wwww#..#wwww#..'), '..#ww########ww#..', '..#wwwwwwwwwwww#..', '.#wwwwwwwwwwwwww#.', '.#wwwwwwwwwwwwww#.', '.#wwww##ww##wwww#.', '.#wwww##ww##wwww#.', '.#wwww##ww##wwww#.', '.#wwww##ww##wwww#.', '#wwwww##ww##wwwww#', '#wwwww##ww##wwwww#', '#wwwwwwwwwwwwwwww#', '#ww#wwwwwwwwww#ww#', '#ww#wwwwwwwwww#ww#', '#ww#wwwwwwwwww#ww#', '#ww#ww######ww#ww#', '#ww#www#..#www#ww#', '####www#..#www####', '...#www#..#www#...', '...#www#..#www#...', '...#www#..#www#...', '...#www#..#www#...', '....###....###....'];
  const O = [
    '...####....####...', ...ears(8).fill('..######..######..'), '..###wwwwwwww###..', '..##############..', '.################.', '.######wwww######.', '.####wwwwwwww####.', '.####ww####ww####.', '.###ww######ww###.', '####ww######ww####', '####ww######ww####', '#####ww####ww#####', '#####wwwwwwww#####', '#######wwww#######', '##################', '###.##########.###', '###.##########.###', '###.##wwwwww##.###', '###.####..####.###', '.##.####..####.##.', '....####..####....', '....####..####....', '....####..####....', '....####..####....'];
  const cv = document.querySelector('#head'), x = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, K = 4, W = 94, X0 = 28;
  let big = null, dark = null, burst = 0, next = 2600, last = 0;
  // the mascots never change, so each is drawn once for a light and once for a dark ground
  const made = {}, mascot = (rows, line) => made[(rows === O) + line] ??= (() => {
    const c = document.createElement('canvas'), q = c.getContext('2d'), h = rows.length; c.width = 20; c.height = h + 2;
    if (line) { q.fillStyle = line; rows.forEach((r, j) => [...r].forEach((v, i) => v !== '.' && q.fillRect(i, j, 3, 3))); if (rows === II) rows.forEach((r, j) => { if (r.slice(8, 10) === '..') q.clearRect(9, j ? j + 1 : 0, 2, j === h - 1 ? 2 : j ? 1 : 2); }); }
    rows.forEach((r, j) => [...r].forEach((v, i) => { if (v !== '.') { q.fillStyle = v === '#' ? '#000' : '#fff'; q.fillRect(i + 1, j + 1, 1, 1); } })); return c;
  })();
  const rect = (a, b, w, h) => { const l = Math.round(a * K), t = Math.round(b * K); x.fillRect(l, t, Math.max(1, Math.round((a + w) * K) - l), Math.max(1, Math.round((b + h) * K) - t)); };
  const wave = (t, sec, at) => calm ? 0 : .5 - Math.cos((t / 1000 / sec + at) * 6.283) / 2; // a slow swell from 0 to 1
  const PACE = [[11, 0, 7.3, .1], [8.3, .15, 6.1, .55], [9.1, .5, 6.9, .2], [12.1, .35, 7.9, .7], [7.7, .75, 5.9, .4]];
  function word(t, H, ink, dx = 0) { // D, I, I, T, O. Each has its own height and stroke, and together they always span the same width
    const mid = H / 2, top = big ? 33 : 14, L = PACE.map(([a, b, c, d]) => ({ h: 9 + (top - 9) * wave(t, a, b), s: wave(t, c, d) }));
    const wI = q => 4 + (calm ? 0 : q.s * 3.6 - 1.6), wO = 9 + (L[4].h - 9) * .32, room = 84 - wI(L[1]) - wI(L[2]) - wO, lean = .5 + (wave(t, 13, .3) - (calm ? 0 : .5)) * .14, w = [room * lean, wI(L[1]), wI(L[2]), room * (1 - lean), wO], gap = [3, 2, 3, 2, 0]; let X = X0 + dx; x.fillStyle = ink;
    L.forEach((q, i) => {
      const y = mid - q.h / 2, h = q.h, k = calm ? 3 : Math.min(1.6 + q.s * 4.2, h * .34), v = calm ? 4 : 2 + q.s * 5, z = w[i];
      if (i === 0) { rect(X, y, v, h); rect(X, y, z - 1, k); rect(X, y + h - k, z - 1, k); rect(X + z - v - 1.5, y + 1, v + 1.5, h - 2); }
      else if (i < 3) rect(X, y, z, h);
      else if (i === 3) { rect(X, y, z, k + .6); rect(X + z / 2 - v / 2, y, v, h); }
      else { const b = Math.min(calm ? 3 : 1.6 + q.s * 3, z * .34); rect(X, y + 1, b, h - 2); rect(X + z - b, y + 1, b, h - 2); rect(X + 1, y, z - 2, Math.min(b, h * .34)); rect(X + 1, y + h - Math.min(b, h * .34), z - 2, Math.min(b, h * .34)); }
      X += z + gap[i];
    });
  }
  function paint(t, hit) {
    const H = big ? 38 : 17, ink = dark ? '#ffffff' : '#000000', other = dark ? '#000000' : '#ffffff', bob = calm ? 0 : Math.round(Math.sin(t / 700)), R = Math.random, w = 150 * K, h = H * K;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } x.imageSmoothingEnabled = false; x.clearRect(0, 0, w, h);
    if (hit && R() < .5) { word(t, H, other, R() < .5 ? -1.5 : 1.5); } word(t, H, ink);
    if (big) { const o = mascot(O, dark ? '#fff' : ''), i = mascot(II, dark ? '' : '#000'); x.drawImage(o, 4 * K, (3 + bob) * K, o.width * K, o.height * K); x.drawImage(i, 126 * K, (3 - bob) * K, i.width * K, i.height * K); }
    if (!hit) return;
    for (let k = 0; k < 3; k++) { const y = (R() * H | 0) * K, b = Math.min((1 + (R() * 3 | 0)) * K, h - y), d = (R() < .5 ? -1 : 1) * (1 + (R() * 2 | 0)) * K, s = x.getImageData(0, y, w, b); x.clearRect(0, y, w, b); x.putImageData(s, d, y); }
    for (let k = 0; k < 3; k++) { x.fillStyle = k < 2 ? ink : other; x.fillRect((X0 + R() * (W - 12) | 0) * K, (R() * H | 0) * K, (2 + R() * 10 | 0) * K, K); }
  }
  function set(isBig, isDark) { if (big === isBig && dark === isDark) return; big = isBig; dark = isDark; cv.classList.toggle('big', isBig); paint(performance.now(), false); }
  function tick(ms) {
    requestAnimationFrame(tick); const hit = ms < burst; if (big === null || document.hidden || ms - last < (hit ? 80 : 30)) return; last = ms;
    if (ms > next) { burst = ms + 200 + Math.random() * 200; next = burst + 4500 + Math.random() * 4500; } paint(ms, hit);
  }
  if (!calm) requestAnimationFrame(tick);
  return { set };
})();
