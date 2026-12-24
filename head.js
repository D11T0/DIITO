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
  // BETA for now, in a rainbow that slides along
  const BETA = ['###..####.#####..##.', '#..#.#......#...#..#', '###..###....#...####', '#..#.#......#...#..#', '###..####...#...#..#'];
  function beta(t, y, line) {
    const P = 1.3, each = f => BETA.forEach((r, j) => [...r].forEach((c, i) => c === '#' && f(62.5 + i * P, y + j * P, i, j)));
    x.fillStyle = line; each((a, b) => rect(a - .5, b - .5, P + 1, P + 1)); each((a, b, i, j) => { x.fillStyle = `hsl(${(i * 16 + j * 8 - (calm ? 0 : t / 14)) % 360} 100% 58%)`; rect(a, b, P, P); });
  }
  const PACE = [[11, 0, 7.3, .1], [8.3, .15, 6.1, .55], [9.1, .5, 6.9, .2], [12.1, .35, 7.9, .7], [7.7, .75, 5.9, .4]];
  let spots = [43, 62, 69, 88, 108]; // where the middle of each letter was last drawn
  function word(t, mid, ink, dx = 0, mod = []) { // D, I, I, T, O. Each has its own height and stroke, and together they always span the same width
    const Z = big ? 1.8 : 1, L = PACE.map(([a, b, c, d]) => ({ h: (9 + 5 * wave(t, a, b)) * Z, s: wave(t, c, d) })); // the same calm motion on every page
    const wI = q => 4 + (calm ? 0 : q.s * 3.6 - 1.6), wO = 9 + (L[4].h / Z - 9) * .32, room = 84 - wI(L[1]) - wI(L[2]) - wO, lean = .5 + (wave(t, 13, .3) - (calm ? 0 : .5)) * .14, w = [room * lean, wI(L[1]), wI(L[2]), room * (1 - lean), wO], gap = [3, 2, 3, 2, 0]; let X = X0 + dx; x.fillStyle = ink;
    L.forEach((q, i) => {
      const m = mod[i] || {}, h = q.h * (m.sy ?? 1), y = mid + q.h / 2 - h + (m.dy || 0), z = w[i] * (m.sx ?? 1), was = X; spots[i] = X + w[i] / 2; X += m.dx || 0; const k = calm ? 3 : Math.min(1.6 + q.s * 4.2, h * .34), v = calm ? 4 : 2 + q.s * 5;
      if (i === 0) { rect(X, y, v, h); rect(X, y, z - 1, k); rect(X, y + h - k, z - 1, k); rect(X + z - v - 1.5, y + 1, v + 1.5, h - 2); }
      else if (i < 3) rect(X, y, z, h);
      else if (i === 3) { rect(X, y, z, k + .6); rect(X + z / 2 - v / 2, y, v, h); }
      else { const b = Math.min(calm ? 3 : 1.6 + q.s * 3, z * .34); rect(X, y + 1, b, h - 2); rect(X + z - b, y + 1, b, h - 2); rect(X + 1, y, z - 2, Math.min(b, h * .34)); rect(X + 1, y + h - Math.min(b, h * .34), z - 2, Math.min(b, h * .34)); }
      X = was + w[i] + gap[i];
    });
  }
  function paint(t, hit) {
    const H = big ? 38 : 26, mid = big ? 15.5 : 8.5, ink = dark ? '#ffffff' : '#000000', other = dark ? '#000000' : '#ffffff', bob = calm ? 0 : Math.round(Math.sin(t / 700)), R = Math.random, w = 150 * K, h = H * K;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } x.imageSmoothingEnabled = false; x.clearRect(0, 0, w, h);
    if (hit && R() < .5) { word(t, mid, other, R() < .5 ? -1.5 : 1.5); }
    const A = big && skit ? skit.f(Math.min(1, (t - skit.at) / skit.ms), t) : null, puppet = (rows, px, p = {}) => { const c = mascot(rows, p.x ? other : rows === O ? (dark ? '#fff' : '') : dark ? '' : '#000'), sy = p.sy ?? 1, h = c.height * sy; x.drawImage(c, Math.round((px + (p.x || 0)) * K), Math.round((6 + c.height - h + (p.y || 0) + (p.x ? 0 : rows === O ? bob : -bob)) * K), c.width * K, Math.round(h * K)); };
    if (A && A.behind) puppet(A.behind === 'o' ? O : II, A.behind === 'o' ? 4 : 126, A[A.behind]);
    word(t, mid, ink, 0, A ? A.L : []); beta(t, big ? 30.5 : 18.5, ink);
    if (big) { if (!A || A.behind !== 'o') puppet(O, 4, A ? A.o : {}); if (!A || A.behind !== 'i') puppet(II, 126, A ? A.i : {}); }
    if (!hit) return;
    for (let k = 0; k < 3; k++) { const y = (R() * H | 0) * K, b = Math.min((1 + (R() * 3 | 0)) * K, h - y), d = (R() < .5 ? -1 : 1) * (1 + (R() * 2 | 0)) * K, s = x.getImageData(0, y, w, b); x.clearRect(0, y, w, b); x.putImageData(s, d, y); }
    for (let k = 0; k < 3; k++) { x.fillStyle = k < 2 ? ink : other; x.fillRect((X0 + R() * (W - 12) | 0) * K, (R() * H | 0) * K, (2 + R() * 10 | 0) * K, K); }
  }
  /* little acts between the mascots and the letters, only while somebody looks at 2D, 3D or 4D. Each gets u from 0 to 1 and says where everyone is */
  const ease = u => u * u * (3 - 2 * u), hop = u => Math.sin(Math.max(0, Math.min(1, u)) * Math.PI), step = t => -Math.abs(Math.sin(t / 70)) * 1.4, out = u => u < .4 ? ease(u / .4) : u < .6 ? 1 : ease((1 - u) / .4);
  const duck = at => spots.map(s => { const n = Math.max(0, 1 - Math.abs(s - at) / 17); return { sy: 1 - .6 * n }; });
  const ACTS = [
    // II runs over to O, the letters duck, and they bump into each other
    [4200, (u, t) => { const k = out(u), m = k > 0 && k < 1, px = -102 * k; return { i: { x: px, y: m ? step(t) : u > .5 ? 0 : step(t * 1.6) }, o: { sy: k === 1 ? .9 + .1 * Math.cos(t / 60) : 1 }, L: duck(136 + px) }; }],
    // O runs the other way
    [4200, (u, t) => { const k = out(u), px = 102 * k; return { o: { x: px, y: k < 1 ? step(t) : step(t * 1.6) }, i: { sy: k === 1 ? .9 + .1 * Math.cos(t / 60) : 1 }, L: duck(14 + px) }; }],
    // II leans on the title until it squashes, then it springs back
    [3000, (u, t) => { const p = u < .55 ? ease(u / .55) : 0, w = u >= .55 ? Math.sin((u - .55) * 38) * (1 - u) * 7 : 0, q = -13 * p; return { i: { x: u < .55 ? q : -13 * Math.max(0, 1 - (u - .55) * 6), y: u < .55 ? step(t * .7) * .5 : -4 * hop((u - .55) * 4), sy: 1 }, L: spots.map((s, n) => ({ dx: q * [.05, .25, .4, .55, .95][n] + w, sx: n === 0 || n === 3 ? 1 - .12 * p : 1, sy: 1 + .12 * p })) }; }],
    // O taps the first letter and a hop travels down the word until II hops too
    [2600, u => ({ o: { x: 7 * hop(u * 4), sy: 1 }, L: spots.map((s, n) => ({ dy: -5 * hop((u - .16 - n * .09) * 4.2), sy: 1 - .15 * hop((u - .36 - n * .09) * 7) })), i: { y: -5 * hop((u - .62) * 4) } })],
    // II hides behind the title and peeks out of the middle
    [4600, (u, t) => { const k = out(u); return { behind: 'i', i: { x: -57 * k, y: k === 1 ? 3 * Math.sin(t / 170) : step(t) }, o: { y: k === 1 ? -3 * hop((t % 500) / 500) : 0 }, L: k === 1 ? [{}, { dx: -3 }, { dx: -3 }, { dx: 4, sy: .8 }, {}] : [] }; }],
    // both jump, and the word bounces when they land
    [1900, u => { const j = hop(u * 2.6), l = u > .385 ? Math.sin((u - .385) * 26) * (1 - u) * 1.4 : 0, sq = u < .08 ? .85 : 1; return { o: { y: -6 * j, sy: sq }, i: { y: -6 * j, sy: sq }, L: spots.map((s, n) => ({ sy: 1 - l * (n === 2 ? .3 : .22), dy: 0 })) }; }]];
  let skit = null, rest = 1500, playing = false, prev = -1;
  function acts(ms) {
    if (skit && (ms - skit.at > skit.ms || !big)) { skit = null; rest = ms + 2500 + Math.random() * 3500; }
    if (!skit && playing && big && ms > rest) { let n; do n = Math.random() * ACTS.length | 0; while (n === prev); prev = n; skit = { at: ms, ms: ACTS[n][0], f: ACTS[n][1] }; }
  }
  function play(on) { if (on && !playing) rest = performance.now() + 900; playing = on; }
  function set(isBig, isDark) { if (big === isBig && dark === isDark) return; big = isBig; dark = isDark; cv.classList.toggle('big', isBig); paint(performance.now(), false); }
  function tick(ms) {
    requestAnimationFrame(tick); const hit = ms < burst; if (big === null || document.hidden || ms - last < (hit ? 80 : 30)) return; last = ms; acts(ms);
    if (ms > next) { burst = ms + 200 + Math.random() * 200; next = burst + 4500 + Math.random() * 4500; } paint(ms, hit);
  }
  if (!calm) requestAnimationFrame(tick);
  return { set, play, act: n => { skit = { at: performance.now(), ms: ACTS[n][0], f: ACTS[n][1] }; } };
})();
