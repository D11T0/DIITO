/* MORAL METAMORPHOSIIS's garden. A new suggestion is a caterpillar, one MOZOW is working on hangs in a cocoon, and a fulfilled one flies.
   Caterpillars and cocoons are white. A butterfly comes out in two random colors, the same two on every phone. Drawn in big pixels, PX to a cell; the list under it says the same in words. */
const Garden = (() => {
  const PX = 3, still = matchMedia('(prefers-reduced-motion:reduce)').matches, R = Math.random;
  // '#' is the outline, 'c' the color, 'd' the second color, 'b' the body
  const OPEN = ['.##.....##.', '#cc#.b.#cc#', '#ccc#b#ccc#', '.#cdcbcdc#.', '..#ddbdd#..', '.#dd#b#dd#.', '.##..b..##.'], HALF = ['...#...#...', '..#c#b#c#..', '..#ccbcc#..', '...#cbc#...', '...#dbd#...', '...#dbd#...', '....#b#....'];
  const SHELL = ['..##..', '.#cc#.', '#cccc#', '######', '#cccc#', '#cccc#', '######', '#cccc#', '.#cc#.', '..##..'];
  let cv, x, tap, ink = '#000', paper = '#fff', W = 0, H = 0, raf = 0, last = 0, bugs = new Map(), hand = null;
  const mid = () => Math.max(25, Math.round(H * .66)), sky = () => 4 + R() * (mid() - 10), branch = i => mid() + Math.round(Math.sin(i / 17) * 2), ground = () => H - 5;
  const HUES = ['#ff2d3d', '#ff7a00', '#ffd60a', '#19c95b', '#00d5c8', '#00a8ff', '#3a4dff', '#9b3cff', '#ff3dbb', '#ff80d0', '#b6f000', '#ff5a5a'];
  const hue = id => { let h = 2166136261; for (const q of String(id)) h = Math.imul(h ^ q.charCodeAt(0), 16777619); h ^= h >>> 13; h = Math.imul(h, 1540483477) >>> 0; const a = h % 12; return [HUES[a], HUES[(a + 2 + (h >>> 8) % 9) % 12]]; };
  const art = (rows, l, t, [c, d], ink) => rows.forEach((r, j) => [...r].forEach((v, i) => { if (v === '.') return; x.fillStyle = v === 'c' ? c : v === 'd' ? d : ink; x.fillRect(l + i, t + j, 1, 1); }));
  function aim(b) { b.wait = 0; if (b.s === 'Fulfilled') { b.gx = 7 + R() * (W - 14); b.gy = sky(); } else if (b.s === 'Waiting') b.gx = 10 + R() * (W - 20); }
  function move(b, dt, t) {
    if (b.s === 'Waiting') {
      b.y += (ground() - b.y) * Math.min(1, dt * 5); b.go = false; if (b.curl > 0) { b.curl -= dt; return; }
      if (b.wait > 0) { b.wait -= dt; return; } const d = b.gx - b.x; if (Math.abs(d) < 1) { b.wait = 1 + R() * 4; b.gx = 10 + R() * (W - 20); return; } b.dir = Math.sign(d); b.x += b.dir * dt * (3.2 + 1.6 * Math.sin(t * 5 + b.n)); b.go = true;
    } else if (b.s === 'Working') { b.x += (b.home - b.x) * Math.min(1, dt * 3); b.y += (branch(b.x) + 4 - b.y) * Math.min(1, dt * 3); b.curl = Math.max(0, b.curl - dt); }
    else { b.curl = Math.max(0, b.curl - dt); if (b.wait > 0) { b.wait -= dt; return; } const dx = b.gx - b.x, dy = b.gy - b.y, d = Math.hypot(dx, dy); if (d < 1.5) { b.wait = b.gy > mid() - 11 ? 1 + R() * 3 : R() * .6; b.gx = 7 + R() * (W - 14); b.gy = sky(); return; } const v = (b.curl > 0 ? 34 : 13) * dt; b.x += dx / d * v; b.y += dy / d * v + Math.sin(t * 7 + b.n) * .12; }
  }
  function show(b, t) {
    const l = Math.round(b.x), y = Math.round(b.y), T = still ? 0 : t;
    if (b.s === 'Waiting') { // five round pieces that ripple as it walks, or a tight ball when you poke it
      const P = b.curl > 0 ? [[-2, 0], [2, 0], [-2, -4], [2, -4], [0, -2]] : [0, 1, 2, 3, 4].map(i => [(i - 2) * 3 * b.dir, b.go ? -Math.round(Math.max(0, Math.sin(T * 9 - i * 1.25)) * 2) : 0]), at = ([a, c]) => [l + a - 2, y + c - 5];
      const K = '#000'; P.forEach(p => { const [a, c] = at(p); x.fillStyle = K; x.fillRect(a + 1, c, 3, 5); x.fillRect(a, c + 1, 5, 3); }); P.forEach((p, i) => { const [a, c] = at(p); x.fillStyle = '#fff'; x.fillRect(a + 1, c + 1, 3, 3); if (i % 2) { x.fillStyle = K; x.fillRect(a + 2, c + 2, 1, 1); } });
      if (b.curl <= 0) { const [a, c] = at(P[4]); x.fillStyle = ink; x.fillRect(a + 1, c - 2, 1, 2); x.fillRect(a + 3, c - 2, 1, 2); x.fillStyle = '#000'; x.fillRect(a + (b.dir > 0 ? 3 : 1), c + 2, 1, 1); }
    } else if (b.s === 'Working') { const k = Math.round(Math.sin(T * (b.curl > 0 ? 24 : 1.3) + b.n) * (b.curl > 0 ? 2 : 1)); x.fillStyle = ink; x.fillRect(l, y - 4, 1, 3); x.fillRect(l + (k >> 1), y - 1, 1, 1); art(SHELL, l - 3 + k, y, ['#fff', '#fff'], '#000'); }
    else art((b.wait > .3 ? Math.sin(T * 3 + b.n) > -.2 : Math.sin(T * 16 + b.n) > 0) ? OPEN : HALF, l - 5, y - 3, b.c, ink);
  }
  function scene(t) {
    x.clearRect(0, 0, W, H); x.fillStyle = ink; for (let i = 0; i < W; i++) { x.fillRect(i, branch(i), 1, 2); if (i % 23 === 9) { const y = branch(i), up = i % 2 ? -1 : 1; x.fillRect(i, y + (up < 0 ? -2 : 2), 1, 2); if (up < 0) { x.fillRect(i + 1, y - 4, 4, 2); x.fillRect(i + 2, y - 5, 2, 4); } } }
    for (let i = 0; i < W; i += 1) if (i % 2 || i % 7 < 3) x.fillRect(i, ground() + 1, 1, 1); for (let i = 4; i < W; i += 13) { x.fillRect(i, ground() - 1, 1, 2); x.fillRect(i + 2, ground() - 2, 1, 3); }
    if (!bugs.size) { const l = W >> 1, y = ground(); x.fillRect(l - 2, y - 7, 5, 8); x.fillRect(l - 3, y - 5, 7, 5); x.fillStyle = paper; x.fillRect(l - 1, y - 6, 3, 6); x.fillRect(l - 2, y - 4, 5, 3); } // an egg, until somebody suggests something
    for (const s of ['Working', 'Waiting', 'Fulfilled']) for (const b of bugs.values()) if (b.s === s) show(b, t);
  }
  function step(now) { raf = 0; if (!cv.isConnected || !cv.offsetParent) return; if (now - last > 40) { const dt = Math.min(.08, (now - last) / 1000); last = now; for (const b of bugs.values()) move(b, dt, now / 1000); scene(now / 1000); } raf = requestAnimationFrame(step); }
  function draw(canvas, list, o) {
    cv = canvas; x = cv.getContext('2d'); tap = o.tap; ink = o.ink; paper = o.paper; W = Math.max(60, Math.floor(cv.clientWidth / PX)); H = Math.floor(cv.clientHeight / PX); cv.width = W; cv.height = H;
    const old = bugs, hung = list.filter(i => i.s === 'Working'); bugs = new Map();
    list.slice(0, 36).forEach((i, n) => { // one that changes keeps its place, so you see the butterfly leave its cocoon
      const b = old.get(i.id) || { id: i.id, n: n * 1.7, x: 10 + R() * (W - 20), y: i.s === 'Fulfilled' ? 8 : i.s === 'Working' ? mid() - 5 : ground(), dir: R() < .5 ? -1 : 1, curl: 0, wait: R() * 2, s: '' }; const was = b.s; b.c = i.c; b.s = i.s; b.home = W * (hung.indexOf(i) + 1) / (hung.length + 1); if (was !== b.s) { b.curl = 0; aim(b); if (!was && b.s === 'Working') { b.x = b.home; b.y = branch(b.x) + 4; } } b.x = Math.min(W - 6, b.x); bugs.set(i.id, b);
      if (still) { if (b.s === 'Working') { b.x = b.home; b.y = branch(b.x) + 4; } else { b.x = W * (n + 1) / (list.length + 1); b.y = b.s === 'Waiting' ? ground() : Math.round(mid() / 2) - 3; } }
    });
    cv.onclick = e => { const r = cv.getBoundingClientRect(), a = (e.clientX - r.left) / PX, c = (e.clientY - r.top) / PX; let best = null, d = 13; for (const b of bugs.values()) { const q = Math.hypot(b.x - a, (b.s === 'Working' ? b.y + 5 : b.s === 'Waiting' ? b.y - 2 : b.y) - c); if (q < d) { d = q; best = b; } } if (!best) return; best.curl = 1.4; if (best.s === 'Fulfilled') aim(best); if (still) scene(0); tap(best.id); };
    // butterflies move away from a finger or a mouse, caterpillars curl up
    cv.onpointermove = e => { const r = cv.getBoundingClientRect(), a = (e.clientX - r.left) / PX, c = (e.clientY - r.top) / PX; for (const b of bugs.values()) if (b.s === 'Fulfilled' && b.curl <= 0 && Math.hypot(b.x - a, b.y - c) < 8) { b.curl = .7; aim(b); } };
    scene(0); if (!still && !raf) { last = performance.now(); raf = requestAnimationFrame(step); }
  }
  // one of them on its own, for the card that says what it is. It has its own white line around it, so it shows on black too
  function pic(s, c) {
    const was = [x, ink, W, H], o = document.createElement('canvas'), n = document.createElement('canvas'); o.width = n.width = 21; o.height = n.height = 14; x = o.getContext('2d'); ink = '#000'; show({ s, c, n: 0, x: 10, y: s === 'Waiting' ? 11 : s === 'Working' ? 3 : 6, dir: 1, curl: 0, wait: 1, go: false }, 0); [x, ink, W, H] = was;
    const q = n.getContext('2d'); for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) q.drawImage(o, i, j); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#fff'; q.fillRect(0, 0, 21, 14); q.globalCompositeOperation = 'source-over'; q.drawImage(o, 0, 0); return n.toDataURL();
  }
  return { draw, pic, hue };
})();
