/* II: INTERACTIVE INTELLIGENCE, or the WORLD WIDE WIIB: a web of research on making AI good. The findings are spiders. They are in wiib-data.js, and people's own
   come from the app. A question is a fly. It is stuck on the web until a spider with a source that answers it comes and wraps it in silk. Then it stays, so people can still see what was asked.
   Home is black or white. Inside a strand the whole screen takes that strand's color, the way a post takes its artist's. */
const Wiib = (() => {
  const KEYS = Object.keys(STRANDS), PX = 3;
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* on the whole web the findings are little spiders. They wander near their spot, run from a finger, and stop for a tap */
  let finger = null, drew = 0; const isBug = n => n.on && view.t === 'home' && n.el.classList.contains('dot');
  function crawl(n, dt) {
    if (feast && feast.s === n && !n.held) { const f = nodes.get(feast.id), dx = f.x - n.tx, dy = f.y - n.ty, far = Math.hypot(f.x - n.x, f.y - n.y); if (!feast.at && far < 24) feast.at = performance.now(); if (!feast.at) { n.gx = dx; n.gy = dy; } else { n.gx = n.cx; n.gy = n.cy; } n.rest = .4; n.run = .3; }
    else {
    n.cx ??= 0; n.cy ??= 0; n.gx ??= 0; n.gy ??= 0; n.rest = (n.rest ?? Math.random() * 4) - dt; if (n.held) { n.cx = n.cy = n.gx = n.gy = 0; n.run = 0; return; }
    if (finger) { const dx = n.tx + n.cx - finger.x, dy = n.ty + n.cy - finger.y, d = Math.hypot(dx, dy) || 1; if (d < finger.r && d > 15) { n.gx = n.cx + dx / d * 26; n.gy = n.cy + dy / d * 26; const m = Math.hypot(n.gx, n.gy); if (m > 34) { n.gx *= 34 / m; n.gy *= 34 / m; } n.run = .5; n.rest = 1.2; } else if (d <= 15) { n.gx = n.cx; n.gy = n.cy; n.rest = 1; } }
    if (n.rest < 0) { const a = Math.random() * 6.283, r = Math.random() * 10; n.gx = Math.cos(a) * r; n.gy = Math.sin(a) * r; n.rest = 1.5 + Math.random() * 5; }
    for (const o of nodes.values()) if (o !== n && (isBug(o) || isFly(o))) { const ax = n.x - o.x, ay = n.y - o.y, q = Math.hypot(ax, ay); if (q < (isFly(o) ? 36 : 27) * (W < 350 ? .8 : 1)) { n.gx += (q ? ax / q : .7) * 12 * dt; n.gy += (q ? ay / q : .7) * 12 * dt; } } // they give each other room
    }
    const dx = n.gx - n.cx, dy = n.gy - n.cy, d = Math.hypot(dx, dy), v = (n.run > 0 ? 130 : 11) * dt; n.run = Math.max(0, (n.run || 0) - dt); n.walks = d > 1; if (d > .5) { n.cx += dx * Math.min(1, v / d); n.cy += dy * Math.min(1, v / d); }
  }
  let X, el, stage, cv, panel, view = { t: 'home' }, W = 0, H = 0, raf = 0, last = 0, edges = [], rings = [], nodes = new Map();

  const added = () => X.added().filter(x => STRANDS[x.s] && /^https:\/\//.test(x.u)).map(x => ({ ...x, big: x.ok ? 'New' : '?', l: String(x.t).slice(0, 50) }));
  const all = () => FINDINGS.concat(added()), get = id => all().find(f => f.id === id);
  const threads = id => {
    const out = THREADS.filter(e => e[0] === id || e[1] === id).map(e => ({ id: e[0] === id ? e[1] : e[0], why: e[2] })), me = get(id);
    if (me && me.to && get(me.to)) out.push({ id: me.to, why: 'This was added as a follow-up to it.' });
    added().filter(x => x.to === id).forEach(x => out.push({ id: x.id, why: 'Added as a follow-up.' })); return out;
  };

  /* questions. One that was seen open and has been answered since is wrapped up while you watch */
  const SEEN = 'diito-flies'; let feast = null, seen = []; try { seen = JSON.parse(localStorage.getItem(SEEN) || '[]'); } catch (e) {}
  const asks = () => X.asks().filter(a => a.q), ask = id => asks().find(a => a.id === id), eaten = a => catchers(a)[0], isFly = n => n.on && n.el.classList.contains('fly'), wrapped = a => eaten(a) && !seen.includes(a.id);
  // everything that answered a question: the first one, then each approved source brought for it since. The ones somebody said no to are left out
  let caught = new Map(); const noes = a => String(a.no || '').split(',').filter(Boolean);
  function catchers(a) { let L = caught.get(a.id); if (!L) { const no = noes(a), first = a.ate && get(a.ate); L = [...(first ? [first] : []), ...added().filter(f => f.ok && f.ans === a.id && f.id !== a.ate && !no.includes(f.id)).sort((x, y) => x.at - y.at)]; caught.set(a.id, L); } return L; }
  const heads = a => new Set(catchers(a).map(f => f.by || '')).size, times = n => n === 1 ? 'Caught once' : `Caught ${n} times`;
  const wanted = L => L.sort((x, y) => heads(y) - heads(x) || catchers(y).length - catchers(x).length || y.at - x.at); // a question that more people bring sources for matters more, so it goes first
  const newest = L => L.sort((x, y) => y.at - x.at), flies = () => { const L = asks(); return [...newest(L.filter(a => !wrapped(a))).slice(0, 14), ...newest(L.filter(wrapped)).slice(0, 10)]; }; // the web has room for so many. The rest are in the lists
  const keep = L => { seen = L.slice(-60); try { localStorage.setItem(SEEN, JSON.stringify(seen)); } catch (e) {} };
  function hunt() { // send out the next spider that has an answer
    if (view.t !== 'home') { feast = null; return; } const L = asks(); for (const a of L) if (!eaten(a) && !seen.includes(a.id)) seen.push(a.id); keep(seen.filter(id => L.some(a => a.id === id)));
    if (feast) return; const a = L.find(q => eaten(q) && seen.includes(q.id)); if (!a) return; const s = nodes.get(eaten(a).id), f = nodes.get(a.id); if (still || !s || !s.on || !f || !f.on) { keep(seen.filter(id => id !== a.id)); if (f && f.on) layout(); return; } feast = { id: a.id, s, at: 0, from: performance.now() }; s.el.style.zIndex = 3; wake();
  }
  function digest() { const { id, s } = feast; feast = null; s.el.style.zIndex = ''; keep(seen.filter(q => q !== id)); layout(); words(); hunt(); }
  /* which findings might answer it: the words they share, where a rare word counts for more. Only a person says whether one really does */
  const PLAIN = new Set('a an the and or but if is are was were be been do does did can could will would should may might of to in on at for from with by as it its this that these those i me my we our you your they them their he she what which who whom whose when where why how not no than then there here have has had get gets got make makes made more most much many very just really about into out up down over any some all ever ai artificial intelligence model models chatbot use used using tell know think thing things people person one two way ways take takes give gives want need always never like good bad best'.split(' '));
  const KIN = [['water', 'energy', 'electric', 'power', 'carbon', 'climate', 'planet', 'environment', 'emission', 'pollut', 'sustain', 'earth'], ['lie', 'lying', 'truth', 'true', 'honest', 'hallucinat', 'accura', 'wrong', 'fact', 'guess', 'mistake'], ['art', 'artist', 'copyright', 'steal', 'stole', 'consent', 'scrap', 'cloak'], ['bias', 'racis', 'race', 'skin', 'gender', 'fair', 'unfair', 'discriminat'], ['doctor', 'medic', 'health', 'cancer', 'patient', 'hospital', 'disease'], ['school', 'teach', 'student', 'learn', 'tutor', 'kid', 'child', 'homework'], ['friend', 'lonel', 'love', 'relationship', 'companion'], ['job', 'work', 'worker', 'employ', 'replac'], ['agree', 'flatter', 'sycophan', 'please'], ['secret', 'hide', 'hidden', 'sneak', 'deceiv', 'decept', 'scheme', 'pretend'], ['transparen', 'open', 'inside', 'disclos', 'explain', 'interpret']];
  const stem = w => w.length > 4 ? w.replace(/(ations?|ings?|ed|es|ly|s)$/, '') : w.replace(/s$/, ''), bits = t => [...new Set(String(t).toLowerCase().replace(/[’']/g, '').split(/[^a-z0-9]+/).filter(w => w.length > 1 && !PLAIN.has(w)).map(stem))];
  const same = (a, b) => a === b || Math.min(a.length, b.length) > 3 && (a.startsWith(b) || b.startsWith(a)), kin = w => KIN.find(L => L.some(k => same(w, k) || k.length > 3 && w.startsWith(k)));
  function guess(q) {
    const Q = bits(q); if (!Q.length) return []; const L = all().map(f => ({ f, top: bits(f.t + ' ' + f.l), rest: bits(f.f + ' ' + (f.c || '') + ' ' + STRANDS[f.s].n) })), W = Q.map(w => { const fam = kin(w), hit = x => x.top.some(b => same(w, b)) ? 1 : x.rest.some(b => same(w, b)) ? .7 : fam && x.top.some(b => fam.some(k => same(b, k))) ? .5 : fam && x.rest.some(b => fam.some(k => same(b, k))) ? .25 : 0, h = L.map(hit), n = h.filter(v => v >= .7).length; return { h, w: Math.log(1 + L.length / (n + 1)) }; }), sum = W.reduce((a, q) => a + q.w, 0);
    return L.map((x, i) => [W.reduce((a, q) => a + q.w * q.h[i], 0) / sum, x.f]).filter(([v]) => v > .34).sort((a, b) => b[0] - a[0]).slice(0, 3).map(([, f]) => f);
  }

  /* the web: nodes on springs, joined by lines drawn in big pixels */
  function node(id, cls, html, label, tap) {
    let n = nodes.get(id); if (n) return n;
    const e = document.createElement('div'), b = document.createElement('button'); e.className = 'nd ' + cls; b.innerHTML = html; b.setAttribute('aria-label', label); e.append(b); stage.append(e);
    n = { id, el: e, base: 'nd ' + cls, x: W / 2, y: H / 2, vx: 0, vy: 0, tx: W / 2, ty: H / 2, on: false }; let d = null;
    b.onpointerdown = p => { d = { x: p.clientX, y: p.clientY, far: false }; b.setPointerCapture(p.pointerId); };
    b.onpointermove = p => { if (!d) return; const dx = p.clientX - d.x, dy = p.clientY - d.y; if (Math.hypot(dx, dy) > 7) d.far = true; if (d.far) { n.held = [n.tx + dx * .8, n.ty + dy * .8]; wake(); } };
    b.onpointerup = b.onpointercancel = () => { if (d && d.far) n.skip = true; n.held = null; d = null; wake(); setTimeout(() => { n.skip = false; }, 50); };
    b.onclick = p => { p.stopPropagation(); if (!n.skip) tap(); }; nodes.set(id, n); return n;
  }
  function place(n, x, y, cls) { if (!n.seen) { n.x = W / 2; n.y = H / 2; n.seen = 1; } n.on = true; n.tx = x; n.ty = y; n.el.className = n.base + ' ' + (cls || ''); }
  const strandNode = k => { const s = STRANDS[k], n = node('s:' + k, 'st', X.esc(s.n), s.n, () => open(k)); n.el.style.setProperty('--c', s.g); n.el.style.setProperty('--k', X.ink(s.g)); return n; };
  const findNode = f => node(f.id, `fd${f.by ? ' added' : ''}`, `<span class="b">${X.esc(f.big)}</span><span class="l">${X.esc(f.l)}</span>`, f.t, () => view.t === 'home' ? card(f.id) : open(f.id));
  const flyNode = a => { const n = node(a.id, 'fly', '<span class="caught"></span>', '', () => view.t === 'home' ? card(a.id) : open(a.id)), k = catchers(a).length, b = n.el.firstChild; b.setAttribute('aria-label', `Question: ${short(a.q, 140)}${k ? `. ${times(k)}` : ''}`); b.firstChild.textContent = k > 1 && view.t === 'home' ? k : ''; return n; };
  function layout() {
    W = stage.clientWidth; H = stage.clientHeight; if (!W) return; for (const n of nodes.values()) n.on = false; edges = []; rings = [];
    const cx = W / 2, cy = H / 2;
    if (view.t === 'home') {
      const rx = Math.min(W / 2 - 64, 250), ry = Math.min(H / 2 - 28, 280), at = (a, r) => [cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r];
      place(node('core', 'core', 'II', 'II, the middle of the web', () => {}), cx, cy);
      KEYS.forEach((k, i) => {
        const a = -Math.PI / 2 + i * Math.PI / 3; place(strandNode(k), ...at(a, 1)); edges.push(['core', 's:' + k, 2]);
        const list = all().filter(f => f.s === k).slice(-14);
        list.forEach((f, j) => { const row = j % 3, col = j / 3 | 0, cols = Math.ceil(list.length / 3), sp = cols > 1 ? (col / (cols - 1) - .5) * .66 : (row - 1) * .2; place(findNode(f), ...at(a + sp + (row === 1 ? .1 : -.06), [.42, .56, .69][row]), 'dot'); });
      });
      flies().forEach(a => { let h = 7; for (const c of a.id) h = h * 31 + c.charCodeAt(0) >>> 0; place(flyNode(a), ...at(-Math.PI / 2 + (h % 6 + .5) * Math.PI / 3 + ((h >> 4) % 9 - 4) * .05, .55 + (h >> 9) % 5 * .07), ''); }); // stuck between two strands
      // nudge the marks apart, and out from under the names and the middle
      const dots = [...all(), ...flies()].map(f => nodes.get(f.id)).filter(n => n && n.on);
      for (let r = 0; r < 80; r++) {
        dots.forEach((p, i) => dots.slice(i + 1).forEach(q => { const dx = q.tx - p.tx || .1, dy = q.ty - p.ty || .1, d = Math.hypot(dx, dy), o = ((isFly(p) || isFly(q) ? 36 : 27) * (W < 350 ? .8 : 1) - d) / 2; if (o > 0) { p.tx -= dx / d * o; p.ty -= dy / d * o; q.tx += dx / d * o; q.ty += dy / d * o; } }));
        for (const p of dots) {
          const d = Math.hypot(p.tx - cx, p.ty - cy) || 1; if (d < 50) { p.tx = cx + (p.tx - cx) / d * 50; p.ty = cy + (p.ty - cy) / d * 50; }
          for (const k of KEYS) { const s = nodes.get('s:' + k), half = STRANDS[k].n.length * 5 + 26; if (Math.abs(p.tx - s.tx) < half && Math.abs(p.ty - s.ty) < 34) p.ty = s.ty + (s.ty < cy ? 34 : -34); }
        }
      }
      flies().filter(wrapped).forEach(a => catchers(a).forEach(f => { const n = nodes.get(f.id); if (n && n.on) edges.push([a.id, f.id, 1]); })); // every catch ties the question to one more spider
      [.38, .56, .74, .92].forEach(r => { for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + i * Math.PI / 3, b = a + Math.PI / 3, m = at((a + b) / 2, r * .8); rings.push([at(a, r), m], [m, at(b, r)]); } });
    } else if (view.t === 'ask') {
      const a = view.a, eat = eaten(a), L = eat ? catchers(a).slice(0, 8) : guess(a.q), n = L.length, rx = Math.min(W / 2 - 58, 210), ry = Math.min(H / 2 - 60, 200); place(flyNode(a), cx, cy, 'hub');
      L.forEach((f, i) => { const g = -Math.PI / 2 + i * 2 * Math.PI / n; place(findNode(f), cx + Math.cos(g) * rx, cy + Math.sin(g) * ry, ''); edges.push([a.id, f.id, 2]); });
      [.35, .6, .85, 1.1].forEach(r => { for (let i = 0; i < 6; i++) { const p = -Math.PI / 2 + i * Math.PI / 3, q = p + Math.PI / 3, at = (g, k) => [cx + Math.cos(g) * rx * k, cy + Math.sin(g) * ry * k], m = at((p + q) / 2, r * .8); rings.push([at(p, r), m], [m, at(q, r)]); if (r > 1) rings.push([[cx, cy], at(p, r)]); } });
    } else {
      const strand = view.t === 'strand', hub = strand ? 's:' + view.k : view.f.id; place(strand ? strandNode(view.k) : findNode(view.f), cx, cy, 'hub');
      const ring = strand ? all().filter(f => f.s === view.k).slice(0, 8).map(f => [findNode(f), '', f]) : [[strandNode(view.f.s), 'edge'], ...threads(view.f.id).slice(0, 7).map(t => { const f = get(t.id); return [findNode(f), '', f]; })];
      const n = ring.length, rx = Math.min(W / 2 - 58, 230), ry = Math.min(H / 2 - 50, 260);
      ring.forEach(([nd, cls], i) => { const a = -Math.PI / 2 + (i + (strand && n % 2 === 0 ? .5 : 0)) * 2 * Math.PI / n; place(nd, cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, cls); edges.push([hub, nd.id, 2]); });
      ring.forEach(([, , f], i) => f && ring.slice(i + 1).forEach(([, , g]) => { if (g && threads(f.id).some(e => e.id === g.id)) edges.push([f.id, g.id, 1]); }));
    }
    for (const n of nodes.values()) if (!n.on) n.el.className = n.base + ' off';
    if (still) { for (const n of nodes.values()) if (n.on) { n.x = n.tx; n.y = n.ty; n.vx = n.vy = 0; } draw(); } else wake();
  }
  const LEGS = [[[2, -2], [3, -3], [3, -4]], [[2, -1], [3, -1], [4, -2]], [[2, 0], [3, 0], [4, 1]], [[2, 1], [3, 2], [3, 3]]];
  // a fly, stuck by its feet. It buzzes now and then, and silk goes around it when it is caught
  const FLY = ['.o...o.', '..ooo..', 'vv#o#vv', 'vvv#vvv', '.vv#vv.', 'o.o#o.o', '.o.#.o.'], BUZZ = ['.o...o.', '..ooo..', '..#o#..', 'vvv#vvv', 'vvv#vvv', 'o.o#o.o', '.o.#.o.'], SILK = ['..www..', '.wwwoo.', 'vwoowwv', 'voowwov', '.wwoow.', '.oowww.', '..www..'];
  function fly(x, n, now) {
    const hub = n.el.classList.contains('hub'), z = hub ? 3 : 1, a = ask(n.id), f = feast && feast.id === n.id && feast.at ? (now - feast.at) / 1500 : 0, done = !f && a && (hub ? eaten(a) : wrapped(a)), at = now / 1000 + n.id.charCodeAt(1), buzz = !still && !f && !done && at % 4.2 < 1.1, j = buzz ? (now / 60 | 0) % 2 : 0, rows = done ? SILK : f ? FLY.map((r, i) => i < f * 9 ? SILK[i] : r) : buzz && (now / 45 | 0) % 2 ? BUZZ : FLY;
    const ink = x.fillStyle, paper = getComputedStyle(el).backgroundColor, l = Math.round(n.x / PX) - (3.5 * z | 0) + (f && f < .8 ? (now / 50 | 0) % 2 : j), u = Math.round(n.y / PX) - (3.5 * z | 0);
    if (!hub && !f) { x.fillStyle = paper; x.globalAlpha = .8; x.fillRect(l - 1, u - 2, 9, 11); x.fillRect(l - 2, u - 1, 11, 9); x.globalAlpha = 1; }
    const lit = paper === 'rgb(255, 255, 255)' ? 46 : 62; rows.forEach((r, q) => [...r].forEach((c, i) => { if (c === '.') return; const hue = `hsl(${(i * 24 + q * 30 + (still ? 0 : at * 90)) % 360 | 0} 100% ${lit}%)`; if (c === 'w') { x.fillStyle = paper; x.fillRect(l + i * z, u + q * z, z, z); x.fillStyle = ink; x.globalAlpha = .3; } else { x.fillStyle = c === 'o' ? ink : hue; if (c === 'v') x.globalAlpha = .55; } x.fillRect(l + i * z, u + q * z, z, z); x.globalAlpha = 1; })); x.fillStyle = ink;
  }
  function draw() {
    const w = Math.ceil(W / PX), h = Math.ceil(H / PX), x = cv.getContext('2d'); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } x.clearRect(0, 0, w, h); x.fillStyle = getComputedStyle(el).color;
    const line = (ax, ay, bx, by, s) => { let i = ax / PX | 0, j = ay / PX | 0; const m = bx / PX | 0, n = by / PX | 0, dx = Math.abs(m - i), dy = -Math.abs(n - j), p = i < m ? 1 : -1, q = j < n ? 1 : -1; let e = dx + dy; for (let g = 0; g < 900; g++) { x.fillRect(i, j, s, s); if (i === m && j === n) break; const d = 2 * e; if (d >= dy) { e += dy; i += p; } if (d <= dx) { e += dx; j += q; } } };
    x.globalAlpha = .3; rings.forEach(([a, b]) => line(...a, ...b, 1)); x.globalAlpha = 1;
    for (const [i, j, s] of edges) { const a = nodes.get(i), b = nodes.get(j); line(a.x, a.y, b.x, b.y, s); }
    const now = performance.now();
    for (const n of nodes.values()) if (isBug(n)) { // a body and eight legs, one big pixel at a time
      const a = Math.round(n.x / PX), b = Math.round(n.y / PX), t = still || !n.walks ? 0 : (now / (n.run > 0 ? 45 : 130) | 0) % 2;
      LEGS.forEach((L, k) => { for (const s of [0, 1]) L.forEach(([i, j], q) => x.fillRect(a + (s ? i : -1 - i), b + j + (q === 2 && (k + s + t) % 2 ? k < 2 ? 1 : -1 : 0), 1, 1)); }); x.fillRect(a - 2, b - 2, 4, 4); x.fillRect(a - 1, b + 2, 2, 1);
    }
    for (const n of nodes.values()) if (isFly(n)) fly(x, n, now);
    for (const n of nodes.values()) if (n.on) n.el.style.transform = `translate(${Math.round(n.x)}px,${Math.round(n.y)}px)`;
  }
  function wake() { if (still && ![...nodes.values()].some(n => n.held)) return layoutStill(); if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } }
  function layoutStill() { for (const n of nodes.values()) if (n.on) { n.x = n.tx; n.y = n.ty; } draw(); }
  function step(now) {
    const dt = Math.min(.032, (now - last) / 1000 || .016); last = now; let busy = false, alive = false; if (el.hidden) { raf = 0; return; }
    for (const [i, j] of edges) { const a = nodes.get(i), b = nodes.get(j); for (const [p, q] of [[a, b], [b, a]]) if (p.held && !q.held) { q.vx += (p.x - p.tx) * 34 * dt; q.vy += (p.y - p.ty) * 34 * dt; } } // pull one and its neighbours follow
    for (const n of nodes.values()) {
      if (!n.on) continue; if (isFly(n)) alive = true; const bug = isBug(n); if (bug) { crawl(n, dt); alive = true; } const [gx, gy] = n.held || [n.tx + (bug ? n.cx : 0), n.ty + (bug ? n.cy : 0)], k = n.held ? 900 : 150, c = n.held ? 55 : 15;
      n.vx += ((gx - n.x) * k - n.vx * c) * dt; n.vy += ((gy - n.y) * k - n.vy * c) * dt; n.x += n.vx * dt; n.y += n.vy * dt;
      if (n.held || Math.abs(gx - n.x) + Math.abs(gy - n.y) + Math.abs(n.vx) + Math.abs(n.vy) > (bug ? 9 : .6)) busy = true;
    }
    if (feast && (feast.at ? now - feast.at > 1500 : now - feast.from > 9000)) digest();
    if (busy || now - drew > 45) { drew = now; draw(); } raf = busy || alive ? requestAnimationFrame(step) : 0;
  }

  /* the words under it */
  const bow = says => `<p class="wsay wbow"><canvas data-iidon="${says}" data-fat width="1200" height="92" role="img" aria-label="${says}"></canvas></p>`; // one line of rainbow letters. The app draws them
  const SM = `<i class="mk flym" aria-hidden="true"><svg viewBox="0 0 10 9" shape-rendering="crispEdges"><path d="M3 2h4v4h-4zM4 6h2v1h-2z${LEGS.flatMap(L => L.flatMap(([i, j]) => [`M${5 + i} ${4 + j}h1v1h-1z`, `M${4 - i} ${4 + j}h1v1h-1z`])).join('')}"/></svg></i>`;
  const row = (f, why) => `<li><button data-wg="${X.esc(f.id)}">${SM}<span><b>${X.wash(f.t)}</b>${why ? `<small>${X.esc(why)}</small>` : ''}</span></button></li>`;
  const pic = R => `<i class="mk flym" aria-hidden="true"><svg viewBox="0 0 7 7" shape-rendering="crispEdges">${R.map((r, y) => [...r].map((c, x) => c === '.' ? '' : `<path d="M${x} ${y}h1v1h-1z"${c === 'v' ? ' opacity=".45"' : c === 'w' ? ' opacity=".3"' : ''}/>`).join('')).join('')}</svg></i>`, FM = pic(FLY), WM = pic(SILK);
  const short = (t, n) => { t = String(t); if (t.length <= n) return t; const s = t.slice(0, n), i = s.lastIndexOf(' '); return (i > n * .6 ? s.slice(0, i) : s).replace(/[\s,.;:]+$/, '') + '…'; }; // a long question is cut in lists and cards. Its own page has all of it
  const arow = a => `<li><button data-wg="${X.esc(a.id)}">${eaten(a) ? WM : FM}<span><b>${X.wash(short(a.q, 140))}</b>${eaten(a) ? `<small>${times(catchers(a).length)}</small>` : ''}</span></button></li>`;
  const up = (id, t) => `<button class="wup" data-wg="${id}">${X.back}${X.esc(t)}</button>`;
  const WAIT = '<p class="note">A new catch for this one is waiting for MOZOW\'s yes.</p>';
  function words() {
    if (view.t === 'home') {
      const wait = X.boss() ? added().filter(f => !f.ok) : [], stuck = newest(asks().filter(a => !eaten(a))), done = wanted(asks().filter(eaten));
      panel.innerHTML = `<div class="row">${X.canAsk() ? '<button class="btn" data-wask>Ask a question</button>' : ''}<button class="btn line" data-wadd="">Add a spiider</button></div><p>Questions land on the web as fliies. Spiiders bring sources, and wrap up the fliies they can answer. Tap a fliie to catch it again with your own research. Every catch makes the web bigger.</p>
      ${stuck.length ? `<h3 class="wide">${stuck.length + ' fliies'} waiting</h3><ul class="wrows">${stuck.slice(0, 5).map(arow).join('')}</ul>` : ''}${done.length ? `<h3 class="wide">${done.length} answered</h3><ul class="wrows">${done.slice(0, 5).map(arow).join('')}</ul>${done.length > 5 ? '<button class="wlink" data-wdone>See all answered questions</button>' : ''}` : ''}<p>AI is already here, and we may be approaching the singularity: the point where it outsmarts us and keeps improving itself.</p><p>That is why we need II. People and machines think together, with people in charge, and we do our best to keep AI sustainable and ethical.</p><button class="wlink" data-wall>See all ${all().length} spiiders</button>
      ${wait.length ? `<h3 class="wide">Waiting for your yes</h3><ul class="wrows">${wait.map(f => row(f, STRANDS[f.s].n)).join('')}</ul>` : ''}`;
    } else if (view.t === 'strand') {
      const s = STRANDS[view.k], more = all().filter(f => f.s === view.k).slice(8);
      panel.innerHTML = `${up('', 'Whole web')}<h2 class="wide">${s.q}</h2><p>${s.p}</p><div class="wbox"><h3 class="wide">What you can do</h3><p>${s.d}</p></div>${more.length ? `<h3 class="wide">More</h3><ul class="wrows">${more.map(f => row(f)).join('')}</ul>` : ''}<div class="row"><button class="btn line" data-wadd="">Add a spiider</button></div>`;
    } else if (view.t === 'ask') {
      const a = view.a, eat = eaten(a), L = eat ? catchers(a) : guess(a.q), judge = X.boss() || X.mine(a.by), sent = added().some(f => !f.ok && f.ans === a.id);
      panel.innerHTML = `${up('', 'Whole web')}<h2 class="wide${a.q.length > 140 ? ' long' : ''}">${X.wash(a.q)}</h2><p class="note">Asked by ${X.esc(X.name(a.by))}.</p>
      ${eat ? `<h3 class="wide">${times(L.length)}</h3><div class="row"><button class="btn" data-wadd="" data-wans="${X.esc(a.id)}">Catch it again</button></div><p class="note">Know something they missed? Answer it with your own research and a source.</p>${sent ? WAIT : ''}<div class="wmaybe">${L.map(f => `<ul class="wrows">${row(f, f.f)}</ul>${judge ? `<button class="wlink" data-wspit="${X.esc(a.id)}" data-with="${X.esc(f.id)}">That did not answer it</button>` : ''}`).join('')}</div>`
      : `${L.length ? `<h3 class="wide">${L.length === 1 ? 'This spiider' : 'These spiiders'} might know</h3><div class="wmaybe">${L.map(f => `<ul class="wrows">${row(f, f.f)}</ul>${judge ? `<button class="btn" data-weat="${X.esc(a.id)}" data-with="${X.esc(f.id)}">Yes, this answers it</button>` : ''}`).join('')}</div>` : '<p>No spiider on the web knows this yet. The fliies stay until somebody brings a source.</p>'}
      ${sent ? WAIT : ''}<div class="row"><button class="btn line" data-wadd="" data-wans="${X.esc(a.id)}">Catch it with your own source</button></div>`}
      ${judge ? `<div class="row"><button class="btn line" data-wfree="${X.esc(a.id)}">Remove this question</button></div>` : ''}`;
    } else {
      const f = view.f, th = threads(f.id), ate = asks().filter(a => catchers(a).some(q => q.id === f.id)); let host = ''; try { host = new URL(f.u).hostname.replace(/^www\./, ''); } catch (e) {}
      panel.innerHTML = `${up(f.s, STRANDS[f.s].n)}<h2 class="wide">${X.wash(f.t)}</h2><p>${X.wash(f.f)}</p>${f.c ? `<div class="wbox"><h3 class="wide">The catch</h3><p>${X.esc(f.c)}</p></div>` : ''}
      <a class="btn" href="${X.esc(f.u)}" target="_blank" rel="noopener">Read the source</a><p class="note">${X.esc(host)}. ${X.wash((f.w || '').replace(/([^.])$/, '$1.'))}${f.by ? ` Added by ${X.esc(X.name(f.by))}.` : ''}</p>
      <p class="note">${f.by ? (f.ok ? 'MOZOW said yes to this one. Read the source yourself before you trust it.' : 'Only you and MOZOW can see this until MOZOW says yes.') : 'Compared with the linked page on 23 December 2026, not with the whole study behind it.'}</p>
      ${f.by && (X.boss() || X.mine(f.by)) ? `<div class="row">${X.boss() && !f.ok ? `<button class="btn" data-wok="${X.esc(f.id)}">Approve</button>` : ''}<button class="btn line" data-wdrop="${X.esc(f.id)}">Remove</button></div>` : ''}
      ${ate.length ? `<h3 class="wide">Questions it answered</h3><ul class="wrows">${ate.map(arow).join('')}</ul>` : ''}${th.length ? `<h3 class="wide">Threads</h3><p class="note">Claude's reading of how these connect, not a claim from the papers.</p><ul class="wrows">${th.map(t => row(get(t.id), t.why)).join('')}</ul>` : ''}<div class="row"><button class="btn line" data-wadd="${X.esc(f.id)}">Add a spiider to this</button></div>`;
    }
  }
  function open(id) { const f = get(id), a = ask(id); view = STRANDS[id] ? { t: 'strand', k: id } : a ? { t: 'ask', a } : f ? { t: 'find', f } : { t: 'home' }; el.scrollTop = 0; draw2(); const h = panel.querySelector('h2') || el.querySelector('h1'); h.tabIndex = -1; h.focus({ preventScroll: true }); }
  function card(id) { // what one of them is, before you go to its page
    const f = get(id), a = ask(id); if (a) { const e = eaten(a); X.show('Fliies', `<div class="bug">${e ? WM : FM}</div><p class="bugsay${a.q.length > 140 ? ' long' : ''}">${X.wash(short(a.q, 280))}</p><p class="note">A question from ${X.esc(X.name(a.by))}. ${e ? `${times(catchers(a).length)}.` : 'It waits for a spiider that knows.'}</p><button class="btn" data-wg="${X.esc(id)}">${e ? catchers(a).length > 1 ? 'See the answers' : 'See the answer' : 'See who might know'}</button><button class="btn line" data-wadd="" data-wans="${X.esc(id)}">${e ? 'Catch it again' : 'Catch it with your own source'}</button>`); }
    else if (f) X.show('Spiider', `<div class="bug">${SM}</div><p class="bugsay">${X.wash(f.t)}</p><p>${X.wash(f.f)}</p><p class="note">A finding about good AI, with a source. ${X.esc(STRANDS[f.s].n)}.</p><button class="btn" data-wg="${X.esc(id)}">Follow it</button>`);
  }
  const color = () => view.t === 'home' || view.t === 'ask' ? '' : STRANDS[view.k || view.f.s].g;
  function draw2() {
    caught = new Map();
    if (view.t === 'find') { const f = get(view.f.id); if (f) view.f = f; else view = { t: 'home' }; }
    if (view.t === 'ask') { const a = ask(view.a.id); if (a) view.a = a; else view = { t: 'home' }; }
    if (feast && !ask(feast.id)) feast = null; for (const [id, n] of nodes) if (!n.base.startsWith('nd st') && id !== 'core' && !get(id) && !ask(id)) { n.el.remove(); nodes.delete(id); }
    X.tint(color()); el.dataset.at = view.t; layout(); words(); setTimeout(hunt, 900);
  }
  return {
    short, caught: id => { const a = ask(id); return a ? catchers(a).map(f => f.id) : []; },
    KEYS, all, color, home: () => { view = { t: 'home' }; }, open,
    waiting: () => added().filter(f => !f.ok).length,
    answered: () => wanted(asks().filter(eaten)).map(arow).join(''),
    list: q => { const w = q.toLowerCase().split(/\s+/).filter(Boolean); return all().filter(f => w.every(x => [f.t, f.f, f.c, f.w, f.l, STRANDS[f.s].n].join(' ').toLowerCase().includes(x))).map(f => row(f, STRANDS[f.s].n)).join('') || '<li><p>Nothing here yet.</p></li>'; },
    draw(root, ctx) {
      X = ctx; el = root;
      if (!stage) { el.innerHTML = `<h1 class="wide" tabindex="-1">II: INTERACTIVE<br>INTELLIGENCE</h1>${bow("IT'S NOT AI, IT'S II")}<p class="wsay">WORLD WIDE WIIB</p><div class="wstage" role="group" aria-label="The web"><canvas aria-hidden="true"></canvas></div>${bow("LET'S USE THE AI TO END THE AI")}<p class="wsay wend">OR AT THE VERY LEAST MAKE IT ETHICAL</p><div class="wpanel"></div>`; stage = el.querySelector('.wstage'); cv = stage.querySelector('canvas'); panel = el.querySelector('.wpanel'); const at = (e, r) => { const q = stage.getBoundingClientRect(); finger = { x: e.clientX - q.left, y: e.clientY - q.top, r }; }; stage.addEventListener('pointermove', e => at(e, 44), { passive: true }); let hit = null; stage.addEventListener('click', () => { if (hit && view.t === 'home') card(hit); hit = null; }); stage.addEventListener('pointerdown', e => { const q = stage.getBoundingClientRect(); let low = 32; hit = null; for (const n of nodes.values()) if (isBug(n) || isFly(n)) { const d = Math.hypot(n.x - e.clientX + q.left, n.y - e.clientY + q.top); if (d < low) { low = d; hit = n.id; } } at(e, 80); if (e.pointerType !== 'mouse') setTimeout(() => { finger = null; }, 350); }, { passive: true }); stage.addEventListener('pointerleave', () => { finger = null; }); new ResizeObserver(() => { if (stage.clientWidth && (stage.clientWidth !== W || stage.clientHeight !== H)) layout(); }).observe(stage); }
      draw2();
    }
  };
})();
