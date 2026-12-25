/* The cubes: every identity has a small room inside a toy cube, seen from the front like a little screen with three buttons.
   Somebody's cubes snap together, up to two across and two high, so a DIITO can walk or jump from one into the next.
   Inside a cube x runs left to right (-S to S), z from the back wall to the glass (-D to D) and y is up. */
const Room = (() => {
  const T = window.THREE, S = 2.1, D = 1.25, H = 3.1, UNIT = 20, B = .3, LOW = .72, DX = 2 * S + 2 * B, DY = H + B + LOW, TILT = .27, CT = Math.cos(TILT), ST = Math.sin(TILT); // canvas pixels to one unit, side and top of the case, bottom of the case, one cube to the next, how far the view looks down
  // name: [label, size across, size deep, on the wall?, starting color]
  const KINDS = { bed: ['Bed', 2.4, 1.5, 0, '#5b7fd1'], fridge: ['Fridge', 1, .8, 0, '#dfeaf0'], desk: ['Desk', 1.6, .8, 0, '#9a6a3e'], chair: ['Chair', .7, .7, 0, '#c8683e'], sofa: ['Sofa', 2, .9, 0, '#7a4a72'], shelf: ['Shelf', 1.2, .45, 0, '#8a5a34'], table: ['Table', 1.3, .9, 0, '#b98a55'], tv: ['Screen', 1.4, .4, 0, '#1c1c22'], easel: ['Easel', .9, .6, 0, '#e0483a'], stove: ['Stove', .95, .8, 0, '#e9e9ee'], tub: ['Bath', 1.5, 1.5, 0, '#f3f1ec'], guitar: ['Guitar', .6, .4, 0, '#d98a2b'], plant: ['Plant', .6, .6, 0, '#c8683e'], lamp: ['Lamp', .5, .5, 0, '#f5d27a'], rug: ['Rug', 2.2, 1.6, 0, '#e0483a'], window: ['Window', 1.7, 0, 1, '#7fc4ea'], poster: ['Poster', .9, 0, 1, '#f5c518'], door: ['Door', 1, 0, 1, '#a8713d'] };
  const NEED = ['bed', 'fridge'], BED = () => ({ k: 'bed', x: -.82, z: -.42, r: 0, c: KINDS.bed[4] }), COLD = () => ({ k: 'fridge', x: 1.5, z: -.75, r: 0, c: KINDS.fridge[4] });
  const START = () => [BED(), COLD(), { k: 'window', x: .1, z: 0, r: 0, c: KINDS.window[4] }];
  const lim = (v, m) => Math.round(Math.max(-m, Math.min(m, +v || 0)) * 100) / 100, wide = it => it.k === 'bed' ? KINDS.bed[1] : it.r % 2 ? KINDS[it.k][2] : KINDS[it.k][1], keep = it => { const w = KINDS[it.k][3]; it.x = lim(it.x, S - wide(it) / 2 + .05); it.z = w ? 0 : lim(it.z, D - .55); return it; };
  // rooms from before the cubes were seen from above one corner. Everything stays as far left or right as it looked
  function fromCorner(it) { const w = KINDS[it.k][3]; return keep({ ...it, x: w ? (it.r % 2 ? -(it.z + 2.8) : it.x + 2.8) * .4 : (it.x - it.z) * .5, z: w ? 0 : (it.x + it.z) * .3 - .2, r: 0 }); }
  // a bed to sleep in and a fridge to eat from are always there
  function furnish(L) { for (const k of NEED) if (!L.some(i => i.k === k)) L.unshift(k === 'bed' ? BED() : COLD()); return L; }
  // where a cube sits: two side by side, then a second floor
  const spot = i => [i % 2, i >> 1], size = n => [n > 1 ? 2 : 1, Math.ceil(n / 2)], span = n => { const [c, r] = size(n); return [c * DX + .35, (r * DY) * CT + 2 * D * ST + .55]; };
  const base = { KINDS, NEED, START, UNIT, S, D, H, DX, DY, spot, size, span, keep, fromCorner, furnish, wide };
  const bad = { ...base, ok: false, draw() {}, pick: () => null, at: () => null };
  if (!T) return bad; let gl;
  try { gl = new T.WebGLRenderer({ antialias: false, alpha: true, preserveDrawingBuffer: true }); } catch (e) { return bad; }
  gl.setPixelRatio(1); gl.setClearColor(0, 0);
  const mat = (c, o) => new T.MeshLambertMaterial({ color: c, flatShading: true, ...o });
  const mesh = (g, m, x = 0, y = 0, z = 0, p) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); p.add(o); return o; };
  const cyl = (a, b, h, s = 7) => new T.CylinderGeometry(a, b, h, s), box = (x, y, z) => new T.BoxGeometry(x, y, z), ball = (r, w = 7, h = 5) => new T.SphereGeometry(r, w, h);
  const mix = (a, b, k) => new T.Color(a).lerp(new T.Color(b), k), lum = h => { const c = new T.Color(h); return .3 * c.r + .59 * c.g + .11 * c.b; };
  const legs = (g, w, d, h, m) => { for (const a of [-1, 1]) for (const b of [-1, 1]) mesh(box(.09, h, .09), m, a * w, h / 2, b * d, g); };
  const MAKE = {
    bed(g, c, W) { mesh(box(1.4, .3, 2.3), W.wood, 0, .22, 0, g); mesh(box(1.3, .2, 2.2), W.white, 0, .44, 0, g); g.made = mesh(box(1.38, .13, 1.4), c, 0, .53, .42, g); mesh(box(1.46, 1.05, .12), W.wood, 0, .53, -1.14, g); mesh(box(.95, .18, .46), W.white, 0, .6, -.78, g); g.cover = new T.Group(); mesh(box(1.42, .6, 1.22), c, 0, .77, .55, g.cover); mesh(box(1.42, .16, 1.22), c, 0, 1.15, .55, g.cover); g.cover.visible = false; g.add(g.cover); },
    fridge(g, c, W) { mesh(box(.98, 1.95, .7), c, 0, 1, -.04, g); mesh(box(.86, 1.05, .02), W.glow, 0, .78, .32, g); for (const [x, y, m] of [[-.22, .52, W.red], [.05, .5, W.gold], [.24, .55, W.leaf], [-.15, .98, W.white], [.18, .96, W.wood]]) mesh(box(.17, .2, .06), m, x, y, .35, g); mesh(box(.98, .05, .03), W.dark, 0, 1.4, .33, g); mesh(box(.07, .3, .06), W.dark, .34, 1.66, .35, g); g.lid = new T.Group(); g.lid.position.set(-.49, .72, .33); mesh(box(.98, 1.3, .09), c, .49, 0, .04, g.lid); mesh(box(.07, .5, .07), W.dark, .83, .3, .11, g.lid); g.add(g.lid); for (const s of [-1, 1]) mesh(box(.14, .06, .14), W.dark, s * .36, .02, .2, g); },
    desk(g, c, W) { mesh(box(1.6, .1, .75), c, 0, .82, 0, g); legs(g, .7, .3, .8, W.dark); mesh(box(.75, .48, .05), W.dark, -.1, 1.18, -.18, g); mesh(box(.67, .4, .02), W.glow, -.1, 1.18, -.145, g); mesh(box(.5, .03, .18), W.white, -.1, .88, .14, g); mesh(cyl(.07, .06, .15), W.red, .6, .94, .1, g); },
    chair(g, c, W) { mesh(box(.6, .1, .6), c, 0, .5, 0, g); legs(g, .24, .24, .48, W.dark); mesh(box(.6, .65, .09), c, 0, .85, -.27, g); },
    sofa(g, c, W) { mesh(box(2, .4, .85), c, 0, .3, 0, g); mesh(box(2, .6, .25), c, 0, .7, -.32, g); for (const s of [-1, 1]) mesh(box(.24, .36, .85), c, s * .9, .62, 0, g); mesh(box(.4, .34, .14), W.white, -.5, .66, -.1, g).rotation.z = .2; },
    shelf(g, c, W) { for (const s of [-1, 1]) mesh(box(.08, 2, .4), c, s * .56, 1, 0, g); for (let i = 0; i < 4; i++) mesh(box(1.14, .07, .4), c, 0, .15 + i * .6, 0, g); const B = [W.red, W.white, W.glow, W.gold, W.leaf]; for (let i = 0; i < 15; i++) mesh(box(.09, .34 + i % 3 * .05, .26), B[i * 7 % 5], -.42 + i % 5 * .14 + (i / 5 | 0) * .1, .38 + (i / 5 | 0) * .6, .02, g); },
    table(g, c, W) { mesh(cyl(.72, .72, .09, 10), c, 0, .74, 0, g); mesh(cyl(.09, .09, .7), W.dark, 0, .36, 0, g); mesh(cyl(.38, .42, .06, 8), W.dark, 0, .04, 0, g); mesh(cyl(.24, .15, .13, 8), W.white, .1, .85, 0, g); mesh(ball(.1), W.red, .06, .95, 0, g); mesh(ball(.1), W.gold, .2, .94, .04, g); },
    tv(g, c, W) { mesh(box(1.4, .36, .4), W.wood, 0, .2, 0, g); mesh(box(1.3, .8, .1), c, 0, .86, 0, g); mesh(box(1.18, .68, .02), W.glow, 0, .86, .06, g); },
    easel(g, c, W) { for (const s of [-1, 0, 1]) { const q = mesh(cyl(.035, .035, 1.7, 4), W.wood, s * .25, .8, s ? .06 : -.2, g); q.rotation.set(s ? -.08 : .2, 0, -s * .1); } mesh(box(.85, .95, .06), W.white, 0, 1.15, .13, g); mesh(box(.42, .4, .02), c, -.13, 1.24, .17, g); mesh(cyl(.16, .16, .02, 8), W.glow, .2, .98, .17, g).rotation.x = 1.57; },
    stove(g, c, W) { mesh(box(.95, .95, .75), c, 0, .48, 0, g); mesh(box(.7, .42, .03), W.dark, 0, .42, .38, g); mesh(box(.95, .3, .08), c, 0, 1.1, -.34, g); for (const s of [-1, 1]) { mesh(cyl(.17, .17, .03, 8), W.dark, s * .23, .97, 0, g); mesh(cyl(.05, .05, .05), W.red, s * .25, .82, .39, g).rotation.x = 1.57; } mesh(cyl(.2, .17, .2, 8), W.metal, -.23, 1.08, 0, g); },
    tub(g, c, W) { mesh(new T.CylinderGeometry(.76, .58, .6, 10), c, 0, .3, 0, g); mesh(cyl(.66, .66, .04, 10), W.glow, 0, .59, 0, g); mesh(cyl(.04, .04, 1.1, 5), W.metal, 0, .75, -.74, g); mesh(box(.1, .08, .4), W.metal, 0, 1.28, -.57, g); },
    guitar(g, c, W) { const q = new T.Group(); q.rotation.x = -.18; g.add(q); for (const [y, r] of [[.34, .3], [.68, .22]]) mesh(cyl(r, r, .14, 9), c, 0, y, 0, q).rotation.x = 1.57; mesh(cyl(.09, .09, .15, 8), W.dark, 0, .55, .01, q).rotation.x = 1.57; mesh(box(.08, .8, .06), W.dark, 0, 1.15, .06, q); mesh(box(.15, .2, .06), W.wood, 0, 1.6, .06, q); },
    plant(g, c, W) { mesh(cyl(.26, .18, .4), c, 0, .2, 0, g); for (let i = 0; i < 7; i++) { const a = i * .9, q = mesh(new T.ConeGeometry(.12, .9, 4), i % 2 ? W.leaf : W.leaf2, Math.sin(a) * .16, .76, Math.cos(a) * .16, g); q.rotation.set(Math.cos(a) * .45, 0, -Math.sin(a) * .45); } },
    lamp(g, c, W) { mesh(cyl(.2, .22, .06, 8), W.dark, 0, .03, 0, g); mesh(cyl(.03, .03, 1.5, 5), W.dark, 0, .78, 0, g); mesh(cyl(.17, .32, .36, 8), new T.MeshLambertMaterial({ color: c.color, emissive: c.color, emissiveIntensity: .55, flatShading: true }), 0, 1.6, 0, g); },
    rug(g, c, W) { mesh(cyl(1.12, 1.12, .03, 12), W.white, 0, .02, 0, g).scale.z = .74; mesh(cyl(.92, .92, .035, 12), c, 0, .023, 0, g).scale.z = .72; },
    window(g, c, W) { mesh(box(1.7, 1.5, .1), W.white, 0, 2.3, 0, g); mesh(box(1.5, 1.3, .12), new T.MeshLambertMaterial({ color: c.color, emissive: c.color, emissiveIntensity: .35 }), 0, 2.3, .01, g); mesh(ball(.19), W.sun, .4, 2.6, .05, g); mesh(box(.07, 1.3, .14), W.white, 0, 2.3, .03, g); mesh(box(1.5, .07, .14), W.white, 0, 2.3, .03, g); },
    poster(g, c, W) { mesh(box(.86, 1.16, .04), W.dark, 0, 2.2, 0, g); mesh(box(.78, 1.08, .05), c, 0, 2.2, .01, g); mesh(cyl(.22, .22, .02, 8), W.dark, 0, 2.32, .04, g).rotation.x = 1.57; mesh(box(.5, .08, .02), W.dark, 0, 1.86, .04, g); },
    door(g, c, W) { mesh(box(1.12, 2.3, .1), W.white, 0, 1.15, 0, g); mesh(box(.94, 2.16, .12), c, 0, 1.08, .02, g); mesh(ball(.06), W.gold, .34, 1.05, .11, g); },
  };
  const scene = new T.Scene(), cam = new T.OrthographicCamera(-1, 1, 1, -1, .1, 80);
  scene.add(new T.HemisphereLight('#ffffff', '#a8a4b0', 2.3)); const sun = new T.DirectionalLight('#fff8ec', 1.9); sun.position.set(-2, 5, 6); scene.add(sun);
  const free = o => o.traverse(n => { n.geometry && n.geometry.dispose(); if (n.material) n.material.dispose(); });
  // one flat picture for each DIITO on show, each with a canvas of its own
  const cast = []; function actor(i) {
    if (cast[i]) return cast[i]; const c = document.createElement('canvas'); c.width = c.height = Sprite.N; const tex = new T.CanvasTexture(c); tex.magFilter = tex.minFilter = T.NearestFilter; tex.generateMipmaps = false; tex.colorSpace = T.SRGBColorSpace;
    const m = new T.Mesh(new T.PlaneGeometry(Sprite.N / UNIT, Sprite.N / UNIT), new T.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: .5 })), sh = new T.Mesh(new T.CircleGeometry(.42, 12), new T.MeshBasicMaterial({ color: 0, transparent: true, opacity: .28, depthWrite: false })); m.rotation.x = -TILT; sh.rotation.x = -Math.PI / 2; scene.add(m, sh); return cast[i] = { x: c.getContext('2d'), tex, m, sh };
  }

  // one cube: the case in its person's color, the black edge around the glass, and the room behind it. open says which sides lead somewhere
  function build(C, open) {
    const G = new T.Group(), L = C.room, dk = lum(C.hex) < .12, tint = (k, to = '#ffffff') => '#' + mix(C.hex, to, k).getHexString(), wall = new T.Color(L.wall || (dk ? '#b9b9c2' : tint(.72))), fl = new T.Color(L.floor || (dk ? '#77777f' : tint(.35, '#cfc6ba')));
    const shell = mat(dk ? '#2b2b33' : C.hex), edge = mat('#0a0a0c'), W0 = DX, F = D + .1;
    mesh(box(W0, H + B, .16), mat(wall), 0, H / 2 + B / 2, -D - .08, G); for (let i = 0; i < 6; i++) mesh(box(W0 / 6, .1, D * 2 + .1), mat(fl.clone().multiplyScalar(i % 2 ? 1 : .9)), -W0 / 2 + W0 / 6 * (i + .5), -.05, 0, G);
    mesh(box(S * 2, .12, .05), mat('#ffffff'), 0, .06, -D + .03, G);
    mesh(box(W0, B, D * 2 + .5), shell, 0, H + B / 2, .15, G); mesh(box(W0, LOW, D * 2 + .5), shell, 0, -LOW / 2, .15, G);
    for (const s of [-1, 1]) { const hole = open[s < 0 ? 'l' : 'r'], y = hole ? 1.95 : 0; mesh(box(B, H - y, .5), shell, s * (S + B / 2), y + (H - y) / 2, F, G); mesh(box(.1, H - y, .52), edge, s * (S - .02), y + (H - y) / 2, F + .02, G); if (hole) { mesh(box(B + .08, .1, .53), edge, s * (S + B / 2 - .02), y, F + .02, G); } else mesh(box(B, H, D * 2), shell, s * (S + B / 2), H / 2, 0, G); }
    mesh(box(S * 2, .1, .52), edge, 0, H - .03, F + .02, G); mesh(box(open.l || open.r ? W0 : S * 2 + .08, .1, .52), edge, 0, .02, F + .02, G);
    G.keys = [-1, 0, 1].map(i => mesh(box(.95, .26, .14), mat('#c9c9cf'), i * 1.2, -.4, F + .33, G)); for (const s of [-1, 1]) mesh(ball(.07, 6, 4), mat('#d9d9df'), s * (S + .12), H + .14, F + .26, G);
    for (const [w, h, x, y] of [[.05, H + B + LOW, -DX / 2 + .025, (H + B - LOW) / 2], [.05, H + B + LOW, DX / 2 - .025, (H + B - LOW) / 2], [DX, .06, 0, H + B - .02], [DX, .06, 0, -LOW + .02]]) mesh(box(w, h, .06), edge, x, y, F + .29, G); for (const s of [-1, 1]) mesh(box(.05, .05, D * 2 + .5), edge, s * (DX / 2 - .025), H + B, .15, G); // the lines that make each one a cube of its own
    if (open.d) mesh(box(1.3, .04, .8), edge, 0, .012, -.2, G); if (open.u) mesh(box(1.3, .04, .8), edge, 0, H - .02, -.2, G);
    G.items = L.items.map((it, i) => { const K = KINDS[it.k]; if (!K) return null; const W = { wood: mat('#9a6a3e'), white: mat('#f3f1ec'), dark: mat('#25232c'), glow: mat('#8fd0ee', { emissive: '#3f86a8', emissiveIntensity: .5 }), red: mat('#dc3a30'), gold: mat('#f0b429'), leaf: mat('#3f8f4d'), leaf2: mat('#2f7540'), metal: mat('#8d939c'), sun: mat('#ffffff', { emissive: '#ffffff', emissiveIntensity: .7 }) }; const g = new T.Group(); MAKE[it.k](g, mat(it.c), W); g.traverse(n => { n.userData.i = i; }); g.position.set(it.x, K[3] && it.k !== 'door' ? -.42 : 0, K[3] ? -D + .06 : it.z); g.rotation.y = (it.k === 'bed' ? 1 + (it.r % 2) * 2 : K[3] ? 0 : it.r) * Math.PI / 2; if (it.k === 'bed') g.scale.setScalar(1.02); G.add(g); return g; });
    return G;
  }
  const sets = new Map(); let shown = [], count = 1;
  function set(key, f) { let v = sets.get(key); if (v) { sets.delete(key); sets.set(key, v); return v; } if (sets.size > 11) { const [k, o] = sets.entries().next().value; sets.delete(k); scene.remove(o); free(o); } v = f(); sets.set(key, v); scene.add(v); return v; }
  function look(cv) { const w = cv.width / UNIT / 2, h = cv.height / UNIT / 2, [c, r] = size(count), X = (c - 1) * DX / 2, Y = (r - 1) * DY / 2 + (H + B - LOW) / 2; cam.left = -w; cam.right = w; cam.top = h; cam.bottom = -h; cam.position.set(X, Y + ST * 30, CT * 30); cam.lookAt(X, Y, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
  const flat = document.createElement('canvas'), fx = flat.getContext('2d');
  // o: { cubes: [{ hex, room, sel, fridge, abed }], folk: [{ look, anim, t, dir, cell, x, y, z, roll, scale, lid, mark }], dark }
  function draw(cv, o) {
    if (!cv.width || !cv.height) return; const n = count = o.cubes.length, has = (x, y) => x >= 0 && x < 2 && y >= 0 && y * 2 + x < n; sets.forEach(s => { s.visible = false; });
    shown = o.cubes.map((C, i) => { const [gx, gy] = spot(i), open = { l: has(gx - 1, gy), r: has(gx + 1, gy), u: has(gx, gy + 1), d: has(gx, gy - 1) }, G = set(i + JSON.stringify([C.hex, C.room, open]), () => build(C, open)); G.visible = true; G.position.set(gx * DX, gy * DY, 0); G.items.forEach((g, k) => { if (!g) return; g.position.y = (g.base ??= g.position.y) + (C.sel === k ? .06 + Math.abs(Math.sin(o.t * 4)) * .1 : 0); if (g.lid) g.lid.rotation.y = C.fridge ? -1.9 : 0; if (g.cover) { g.cover.visible = !!C.abed; g.made.visible = !C.abed; } }); G.keys.forEach((k, q) => { k.position.z = D + .43 - (C.key === q ? .1 : 0); }); return G; });
    cast.forEach(a => { a.m.visible = a.sh.visible = false; });
    o.folk.forEach((p, i) => { const a = actor(i), [gx, gy] = spot(p.cell), k = p.scale || 1; a.x.putImageData(Sprite.data(p.look, p.anim, p.t, p.dir || 0, false, p.lid || 'on'), 0, 0); a.tex.needsUpdate = true; a.m.visible = true; a.m.scale.setScalar(k); a.m.rotation.z = p.roll || 0; const up = p.lie ? 0 : 21 / UNIT * k; a.m.position.set(gx * DX + p.x, gy * DY + p.y + up * CT, p.z + up * -ST); a.m.renderOrder = 2; a.sh.visible = !p.lie && p.y < 1.6; a.sh.position.set(gx * DX + p.x, gy * DY + .03 + (p.on || 0), p.z); });
    look(cv); gl.setSize(cv.width, cv.height, false); gl.render(scene, cam); const c = cv.getContext('2d'), w = cv.width, h = cv.height; c.clearRect(0, 0, w, h); c.imageSmoothingEnabled = false;
    // the same black line around the cubes that the DIITOs have
    if (flat.width !== w || flat.height !== h) { flat.width = w; flat.height = h; } fx.globalCompositeOperation = 'source-over'; fx.clearRect(0, 0, w, h); fx.drawImage(gl.domElement, 0, 0); fx.globalCompositeOperation = 'source-in'; fx.fillStyle = o.dark ? '#ffffff' : '#000000'; fx.fillRect(0, 0, w, h);
    for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) c.drawImage(flat, x, y); c.drawImage(gl.domElement, 0, 0);
    for (const p of o.folk) { const [X, Y] = screen(cv, p); if (p.lie) for (let i = 0; i < 2; i++) { const u = (o.t * .35 + i / 2) % 1; c.fillStyle = '#000'; ['####', '..#.', '.#..', '####'].forEach((r, j) => [...r].forEach((q, k) => { if (q === '#') c.fillRect(Math.round(X - 8 + u * 8 + i * 2) + k, Math.round(Y - 14 - u * 20) + j, 1, 1); })); } if (p.mark) { c.fillStyle = '#000'; const y = Math.round(Y - 38 - (p.scale || 1) * 2 + Math.abs(Math.sin(o.t * 3)) * 2); for (let j = 0; j < 4; j++) c.fillRect(Math.round(X) - 3 + j, y + j, 7 - j * 2, 1); } }
  }
  const v = new T.Vector3(); function screen(cv, p) { const [gx, gy] = spot(p.cell); v.set(gx * DX + p.x, gy * DY + p.y, p.z).project(cam); return [(v.x + 1) / 2 * cv.width, (1 - v.y) / 2 * cv.height]; }
  const ray = new T.Raycaster(), glass = new T.Plane(new T.Vector3(0, 0, 1), -D), ground = new T.Plane(new T.Vector3(0, 1, 0), 0), aim = (cv, e) => { const r = cv.getBoundingClientRect(); look(cv); ray.setFromCamera(new T.Vector2((e.clientX - r.x) / r.width * 2 - 1, 1 - (e.clientY - r.y) / r.height * 2), cam); };
  // what a finger is on: which cube, where in it, and the thing, the button or the DIITO there
  function at(cv, e) {
    aim(cv, e); if (!ray.ray.intersectPlane(glass, v)) return null; const gx = Math.round(v.x / DX), gy = Math.round((v.y - (H + B - LOW) / 2) / DY), cell = gy * 2 + gx, x = v.x - gx * DX, y = v.y - gy * DY; if (gx < 0 || gx > 1 || gy < 0 || cell >= count) return null;
    ground.constant = -gy * DY; ray.ray.intersectPlane(ground, v); const z = Math.max(-D + .4, Math.min(D - .4, v.z)), key = y < -.1 && y > -.72 ? Math.max(0, Math.min(2, Math.round(x / 1.2) + 1)) : -1; return { cell, x: Math.max(-S, Math.min(S, x)), y: Math.max(0, y), z, key };
  }
  function pick(cv, e) { const p = at(cv, e); if (!p) return null; const h = ray.intersectObjects(shown[p.cell].items.filter(Boolean), true)[0]; p.i = h ? h.object.userData.i : -1; return p; }
  function hit(cv, e, folk) { const r = cv.getBoundingClientRect(), X = (e.clientX - r.x) / r.width * cv.width, Y = (e.clientY - r.y) / r.height * cv.height; let best = -1, low = 99; folk.forEach((p, i) => { const [a, b] = screen(cv, p), dx = Math.abs(X - a), dy = Math.abs(Y - (p.lie ? b : b - 16)); if (dx < 15 && dy < 21 && dx + dy < low) { low = dx + dy; best = i; } }); return best; }
  return { ...base, ok: true, draw, pick, at, hit };
})();
