/* The room: a low-poly cube seen from above one corner, so only the floor, the left wall and the right wall show.
   x runs along the right wall and z along the left wall, both from the far corner (-S) to the open edge (S). */
const Room = (() => {
  const T = window.THREE, S = 2.8, H = 4.3, UNIT = 26; // half the floor, wall height, canvas pixels to one unit
  // name: [label, size across, size deep, on the wall?, starting color]
  const KINDS = { bed: ['Bed', 1.5, 2.3, 0, '#5b7fd1'], desk: ['Desk', 1.6, .8, 0, '#9a6a3e'], chair: ['Chair', .7, .7, 0, '#c8683e'], sofa: ['Sofa', 2, .9, 0, '#7a4a72'], shelf: ['Shelf', 1.2, .45, 0, '#8a5a34'], table: ['Table', 1.3, .9, 0, '#b98a55'], tv: ['Screen', 1.4, .4, 0, '#1c1c22'], easel: ['Easel', .9, .6, 0, '#e0483a'], stove: ['Stove', .95, .8, 0, '#e9e9ee'], tub: ['Bath', 1.5, 1.5, 0, '#f3f1ec'], guitar: ['Guitar', .6, .4, 0, '#d98a2b'], plant: ['Plant', .6, .6, 0, '#c8683e'], lamp: ['Lamp', .5, .5, 0, '#f5d27a'], rug: ['Rug', 2.2, 1.6, 0, '#e0483a'], window: ['Window', 1.7, 0, 1, '#7fc4ea'], poster: ['Poster', .9, 0, 1, '#f5c518'], door: ['Door', 1, 0, 1, '#a8713d'] };
  // r is the quarter turn of a floor item. On a wall item 0 is the right wall (placed by x) and 1 the left wall (placed by z).
  const START = () => [['bed', -1.45, .75, 1], ['window', .1, 0, 0], ['poster', 0, .7, 1], ['easel', -.1, -2.05, 0], ['tub', 1.75, -1.75, 0], ['plant', -2.25, -2.25, 0], ['rug', 1.1, 1, 0]].map(([k, x, z, r]) => ({ k, x, z, r, c: KINDS[k][4] }));
  const bad = { ok: false, KINDS, START, UNIT, draw() {}, pick: () => -1, floor: () => null, hit: () => false };
  if (!T) return bad; let gl;
  try { gl = new T.WebGLRenderer({ antialias: false, alpha: true, preserveDrawingBuffer: true }); } catch (e) { return bad; }
  gl.setPixelRatio(1); gl.setClearColor(0, 0);
  const mat = (c, o) => new T.MeshLambertMaterial({ color: c, flatShading: true, ...o });
  const mesh = (g, m, x = 0, y = 0, z = 0, p) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); p.add(o); return o; };
  const cyl = (a, b, h, s = 7) => new T.CylinderGeometry(a, b, h, s), box = (x, y, z) => new T.BoxGeometry(x, y, z), ball = (r, w = 7, h = 5) => new T.SphereGeometry(r, w, h);
  const mix = (a, b, k) => new T.Color(a).lerp(new T.Color(b), k), lum = h => { const c = new T.Color(h); return .3 * c.r + .59 * c.g + .11 * c.b; };
  const legs = (g, w, d, h, m) => { for (const a of [-1, 1]) for (const b of [-1, 1]) mesh(box(.09, h, .09), m, a * w, h / 2, b * d, g); };
  const MAKE = {
    bed(g, c, W) { mesh(box(1.4, .3, 2.2), W.wood, 0, .22, 0, g); mesh(box(1.3, .2, 2.1), W.white, 0, .44, 0, g); mesh(box(1.36, .13, 1.3), c, 0, .51, .4, g); mesh(box(1.46, .9, .12), W.wood, 0, .5, -1.08, g); mesh(box(.9, .17, .42), W.white, 0, .6, -.75, g); },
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
  const scene = new T.Scene(), cam = new T.OrthographicCamera(-1, 1, 1, -1, .1, 60), C30 = Math.cos(Math.PI / 6);
  scene.add(new T.HemisphereLight('#ffffff', '#8c8796', 2.2)); const sun = new T.DirectionalLight('#fff4e2', 2.4); sun.position.set(1.6, 4.5, 4); scene.add(sun);
  const tcv = document.createElement('canvas'); tcv.width = tcv.height = Sprite.N; const tx = tcv.getContext('2d'), tex = new T.CanvasTexture(tcv); tex.magFilter = tex.minFilter = T.NearestFilter; tex.generateMipmaps = false; tex.colorSpace = T.SRGBColorSpace;
  const hero = new T.Mesh(new T.PlaneGeometry(Sprite.N / UNIT, Sprite.N / UNIT / C30), new T.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: .5 })); hero.rotation.y = Math.PI / 4; scene.add(hero);
  const sh = new T.Mesh(new T.CircleGeometry(.5, 12), new T.MeshBasicMaterial({ color: 0, transparent: true, opacity: .3, depthWrite: false })); sh.rotation.x = -Math.PI / 2; scene.add(sh);
  const free = o => o.traverse(n => { n.geometry && n.geometry.dispose(); if (n.material) n.material.dispose(); });

  function build(L, hex) {
    const G = new T.Group(), dk = lum(hex) < .3, wall = L.wall || '#' + mix(hex, dk ? '#8a8a96' : '#55505c', dk ? .3 : .12).getHexString(), fl = L.floor || '#' + mix(hex, dk ? '#c9c4bc' : '#4a4038', dk ? .4 : .34).getHexString();
    const f = new T.Color(fl), w = new T.Color(wall), trim = mat('#f3f1ec'), n = 8, p = S * 2 / n;
    for (let i = 0; i < n; i++) mesh(box(p, .22, S * 2), mat(f.clone().multiplyScalar(i % 2 ? 1 : .86)), -S + p * (i + .5), -.11, 0, G);
    mesh(box(S * 2 + .2, H + .22, .2), mat(w), .1 - .2, H / 2 - .11, -S - .1, G); mesh(box(.2, H + .22, S * 2), mat(w.clone().multiplyScalar(.82)), -S - .1, H / 2 - .11, 0, G);
    mesh(box(S * 2, .16, .08), trim, 0, .08, -S + .04, G); mesh(box(.08, .16, S * 2), trim, -S + .04, .08, 0, G); mesh(box(S * 2 + .2, .1, .2), trim, -.1, H + .05, -S - .1, G); mesh(box(.2, .1, S * 2), trim, -S - .1, H + .05, 0, G);
    G.items = L.items.map((it, i) => { const K = KINDS[it.k]; if (!K) return null; const W = { wood: mat('#9a6a3e'), white: mat('#f3f1ec'), dark: mat('#25232c'), glow: mat('#8fd0ee', { emissive: '#3f86a8', emissiveIntensity: .5 }), red: mat('#dc3a30'), gold: mat('#f0b429'), leaf: mat('#3f8f4d'), leaf2: mat('#2f7540'), metal: mat('#8d939c'), sun: mat('#ffffff', { emissive: '#ffffff', emissiveIntensity: .7 }) }; const g = new T.Group(); MAKE[it.k](g, mat(it.c), W); g.traverse(n => n.userData.i = i); const left = K[3] && it.r % 2; g.position.set(left ? -S + .06 : it.x, 0, K[3] && !left ? -S + .06 : it.z); g.rotation.y = (K[3] ? it.r % 2 : it.r) * Math.PI / 2; if (!K[3]) g.scale.setScalar(1.1); G.add(g); return g; });
    return G;
  }
  const sets = new Map(); let last = null;
  function set(key, f) { if (sets.has(key)) return sets.get(key); if (sets.size > 7) { const [k, v] = sets.entries().next().value; sets.delete(k); scene.remove(v); free(v); } const v = f(); sets.set(key, v); scene.add(v); return v; }
  // the true isometric view: every edge of the cube falls on a clean two by one pixel line
  function look(cv) { const w = cv.width / UNIT / 2, h = cv.height / UNIT / 2; cam.left = -w; cam.right = w; cam.top = h; cam.bottom = -h; cam.position.set(20 * C30 * Math.SQRT1_2, H / 2 + 10, 20 * C30 * Math.SQRT1_2); cam.lookAt(0, H / 2, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
  function draw(cv, o, t) { // o: { look, anim, dir, x, z, y, air, scale, roll, hex, room, sel }
    if (!cv.width || !cv.height) return; const Z = set(o.hex + JSON.stringify(o.room), () => build(o.room, o.hex));
    sets.forEach(s => s.visible = s === Z); last = Z; Z.items.forEach((g, i) => g && (g.position.y = o.sel === i ? .08 + Math.abs(Math.sin(t * 4)) * .1 : 0));
    tx.clearRect(0, 0, Sprite.N, Sprite.N); tx.drawImage(Sprite.draw(o.look, o.anim, t, o.dir), 0, 0); tex.needsUpdate = true;
    look(cv); const k = o.scale || 1; hero.scale.setScalar(k); hero.rotation.z = o.roll || 0; hero.position.set(o.x || 0, Sprite.N / UNIT / C30 * .46 * k + (o.y || 0), o.z || 0); sh.position.set(o.x || 0, .05, o.z || 0); sh.visible = !o.y || !!o.air;
    gl.setSize(cv.width, cv.height, false); gl.render(scene, cam); const c = cv.getContext('2d'); c.clearRect(0, 0, cv.width, cv.height); c.drawImage(gl.domElement, 0, 0);
  }
  const ray = new T.Raycaster(), P = (x, y, z, d) => new T.Plane(new T.Vector3(x, y, z), d), plane = P(0, 1, 0, 0), right = P(0, 0, 1, S), leftW = P(1, 0, 0, S), v = new T.Vector3();
  const aim = (cv, e) => { const r = cv.getBoundingClientRect(); look(cv); ray.setFromCamera(new T.Vector2((e.clientX - r.x) / r.width * 2 - 1, 1 - (e.clientY - r.y) / r.height * 2), cam); };
  function pick(cv, e) { aim(cv, e); if (!last) return -1; const h = ray.intersectObjects(last.items.filter(Boolean), true)[0]; return h ? h.object.userData.i : -1; }
  function hit(cv, e) { aim(cv, e); const h = ray.intersectObject(hero)[0]; return !!h && h.uv.x > .2 && h.uv.x < .8 && h.uv.y < .92; } // is the finger on the little person?
  // where a finger lands: a spot on the floor, or for wall items a spot along whichever wall is under it
  function floor(cv, e, wall) { aim(cv, e); if (!wall) return ray.ray.intersectPlane(plane, v) ? { x: v.x, z: v.z } : null; ray.ray.intersectPlane(right, v); if (v.x >= -S) return { r: 0, x: v.x, z: 0 }; ray.ray.intersectPlane(leftW, v); return { r: 1, x: 0, z: v.z }; }
  return { ok: true, KINDS, START, UNIT, SPAN: [S * 2 * Math.SQRT2 + .5, H * C30 + S * Math.SQRT2 + .7], draw, pick, hit, floor };
})();
