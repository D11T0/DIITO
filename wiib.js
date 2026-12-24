/* WORLD WIDE WIIB: a web of research on making AI good. The findings are in wiib-data.js, and people's own come from the app.
   Home is black or white. Inside a strand the whole screen takes that strand's color, the way a post takes its artist's. */
const Wiib = (() => {
  const KEYS = Object.keys(STRANDS), KIND = { O: 'Pain to minimize', II: 'Good to maximize' }, PX = 3;
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const mark = k => `<i class="mk ${k}" aria-hidden="true"></i>`;
  /* on the whole web the findings are little bugs: O is a beetle, II is an ant. They wander near their spot, run from a finger, and stop for a tap */
  let finger = null, drew = 0; const isBug = n => n.on && view.t === 'home' && n.el.classList.contains('dot');
  function crawl(n, dt) {
    n.cx ??= 0; n.cy ??= 0; n.gx ??= 0; n.gy ??= 0; n.rest = (n.rest ?? Math.random() * 4) - dt; if (n.held) { n.cx = n.cy = n.gx = n.gy = 0; n.run = 0; return; }
    if (finger) { const dx = n.tx + n.cx - finger.x, dy = n.ty + n.cy - finger.y, d = Math.hypot(dx, dy) || 1; if (d < finger.r && d > 15) { n.gx = n.cx + dx / d * 26; n.gy = n.cy + dy / d * 26; const m = Math.hypot(n.gx, n.gy); if (m > 34) { n.gx *= 34 / m; n.gy *= 34 / m; } n.run = .5; n.rest = 1.2; } else if (d <= 15) { n.gx = n.cx; n.gy = n.cy; n.rest = 1; } }
    if (n.rest < 0) { const a = Math.random() * 6.283, r = Math.random() * 10; n.gx = Math.cos(a) * r; n.gy = Math.sin(a) * r; n.rest = 1.5 + Math.random() * 5; }
    for (const o of nodes.values()) if (o !== n && isBug(o)) { const ax = n.x - o.x, ay = n.y - o.y, q = Math.hypot(ax, ay); if (q < 25) { n.gx += (q ? ax / q : .7) * 12 * dt; n.gy += (q ? ay / q : .7) * 12 * dt; } } // they give each other room
    const dx = n.gx - n.cx, dy = n.gy - n.cy, d = Math.hypot(dx, dy), v = (n.run > 0 ? 130 : 11) * dt; n.run = Math.max(0, (n.run || 0) - dt); n.walks = d > 1; if (d > .5) { n.cx += dx * Math.min(1, v / d); n.cy += dy * Math.min(1, v / d); }
  }
  let X, el, stage, cv, panel, view = { t: 'home' }, side = null, W = 0, H = 0, raf = 0, last = 0, edges = [], rings = [], nodes = new Map();

  const added = () => X.added().filter(x => STRANDS[x.s] && KIND[x.k] && /^https:\/\//.test(x.u)).map(x => ({ ...x, big: x.ok ? 'New' : '?', l: String(x.t).slice(0, 50) }));
  const all = () => FINDINGS.concat(added()), get = id => all().find(f => f.id === id);
  const threads = id => {
    const out = THREADS.filter(e => e[0] === id || e[1] === id).map(e => ({ id: e[0] === id ? e[1] : e[0], why: e[2] })), me = get(id);
    if (me && me.to && get(me.to)) out.push({ id: me.to, why: 'This was added as a follow-up to it.' });
    added().filter(x => x.to === id).forEach(x => out.push({ id: x.id, why: 'Added as a follow-up.' })); return out;
  };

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
  const findNode = f => node(f.id, `fd ${f.k}${f.by ? ' mine' : ''}`, `${mark(f.k)}<span class="b">${X.esc(f.big)}</span><span class="l">${X.esc(f.l)}</span>`, `${f.t}. ${KIND[f.k]}.`, () => open(f.id));
  const dim = f => side && f.k !== side ? ' dim' : '';
  function layout() {
    W = stage.clientWidth; H = stage.clientHeight; if (!W) return; for (const n of nodes.values()) n.on = false; edges = []; rings = [];
    const cx = W / 2, cy = H / 2;
    if (view.t === 'home') {
      const rx = Math.min(W / 2 - 64, 250), ry = Math.min(H / 2 - 28, 280), at = (a, r) => [cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r];
      place(node('core', 'core', 'Good<br>AI', 'Good AI, the middle of the web', () => {}), cx, cy);
      KEYS.forEach((k, i) => {
        const a = -Math.PI / 2 + i * Math.PI / 3; place(strandNode(k), ...at(a, 1)); edges.push(['core', 's:' + k, 2]);
        const list = all().filter(f => f.s === k).slice(-14);
        list.forEach((f, j) => { const row = j % 3, col = j / 3 | 0, cols = Math.ceil(list.length / 3), sp = cols > 1 ? (col / (cols - 1) - .5) * .66 : (row - 1) * .2; place(findNode(f), ...at(a + sp + (row === 1 ? .1 : -.06), [.42, .56, .69][row]), 'dot' + dim(f)); });
      });
      // nudge the marks apart, and out from under the names and the middle
      const dots = all().map(f => nodes.get(f.id)).filter(n => n && n.on);
      for (let r = 0; r < 80; r++) {
        dots.forEach((p, i) => dots.slice(i + 1).forEach(q => { const dx = q.tx - p.tx || .1, dy = q.ty - p.ty || .1, d = Math.hypot(dx, dy), o = (25 - d) / 2; if (o > 0) { p.tx -= dx / d * o; p.ty -= dy / d * o; q.tx += dx / d * o; q.ty += dy / d * o; } }));
        for (const p of dots) {
          const d = Math.hypot(p.tx - cx, p.ty - cy) || 1; if (d < 50) { p.tx = cx + (p.tx - cx) / d * 50; p.ty = cy + (p.ty - cy) / d * 50; }
          for (const k of KEYS) { const s = nodes.get('s:' + k), half = STRANDS[k].n.length * 5 + 26; if (Math.abs(p.tx - s.tx) < half && Math.abs(p.ty - s.ty) < 34) p.ty = s.ty + (s.ty < cy ? 34 : -34); }
        }
      }
      [.38, .56, .74, .92].forEach(r => { for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + i * Math.PI / 3, b = a + Math.PI / 3, m = at((a + b) / 2, r * .8); rings.push([at(a, r), m], [m, at(b, r)]); } });
    } else {
      const strand = view.t === 'strand', hub = strand ? 's:' + view.k : view.f.id; place(strand ? strandNode(view.k) : findNode(view.f), cx, cy, 'hub');
      const ring = strand ? all().filter(f => f.s === view.k).slice(0, 8).map(f => [findNode(f), dim(f), f]) : [[strandNode(view.f.s), 'edge'], ...threads(view.f.id).slice(0, 7).map(t => { const f = get(t.id); return [findNode(f), '', f]; })];
      const n = ring.length, rx = Math.min(W / 2 - 58, 230), ry = Math.min(H / 2 - 50, 260);
      ring.forEach(([nd, cls], i) => { const a = -Math.PI / 2 + (i + (strand && n % 2 === 0 ? .5 : 0)) * 2 * Math.PI / n; place(nd, cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, cls); edges.push([hub, nd.id, 2]); });
      ring.forEach(([, , f], i) => f && ring.slice(i + 1).forEach(([, , g]) => { if (g && threads(f.id).some(e => e.id === g.id)) edges.push([f.id, g.id, 1]); }));
    }
    for (const n of nodes.values()) if (!n.on) n.el.className = n.base + ' off';
    if (still) { for (const n of nodes.values()) if (n.on) { n.x = n.tx; n.y = n.ty; n.vx = n.vy = 0; } draw(); } else wake();
  }
  function draw() {
    const w = Math.ceil(W / PX), h = Math.ceil(H / PX), x = cv.getContext('2d'); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } x.clearRect(0, 0, w, h); x.fillStyle = getComputedStyle(el).color;
    const line = (ax, ay, bx, by, s) => { let i = ax / PX | 0, j = ay / PX | 0; const m = bx / PX | 0, n = by / PX | 0, dx = Math.abs(m - i), dy = -Math.abs(n - j), p = i < m ? 1 : -1, q = j < n ? 1 : -1; let e = dx + dy; for (let g = 0; g < 900; g++) { x.fillRect(i, j, s, s); if (i === m && j === n) break; const d = 2 * e; if (d >= dy) { e += dy; i += p; } if (d <= dx) { e += dx; j += q; } } };
    x.globalAlpha = .3; rings.forEach(([a, b]) => line(...a, ...b, 1)); x.globalAlpha = 1;
    for (const [i, j, s] of edges) { const a = nodes.get(i), b = nodes.get(j); line(a.x, a.y, b.x, b.y, s); }
    for (const n of nodes.values()) if (isBug(n)) { // legs and feelers, one big pixel at a time
      const a = Math.round(n.x / PX), b = Math.round(n.y / PX), t = still || !n.walks ? 0 : (performance.now() / (n.run > 0 ? 45 : 130) | 0) % 2; x.globalAlpha = n.el.classList.contains('dim') ? .2 : 1;
      for (const [i, r] of [[0, -2], [1, 0], [2, 1]]) for (const s of [-1, 1]) { const up = (i + (s > 0) + t) % 2; x.fillRect(a + (s < 0 ? -3 : 2), b + r, 1, 1); if (i !== 1) x.fillRect(a + (s < 0 ? -4 : 3), b + r + (up ? -1 : 0), 1, 1); }
      const f = n.el.classList.contains('II'); if (f) { x.fillRect(a - 2, b - 4, 1, 2); x.fillRect(a + 1, b - 4, 1, 2); } else { x.fillRect(a - 1, b - 3, 2, 1); } x.globalAlpha = 1;
    }
    for (const n of nodes.values()) if (n.on) n.el.style.transform = `translate(${Math.round(n.x)}px,${Math.round(n.y)}px)`;
  }
  function wake() { if (still && ![...nodes.values()].some(n => n.held)) return layoutStill(); if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } }
  function layoutStill() { for (const n of nodes.values()) if (n.on) { n.x = n.tx; n.y = n.ty; } draw(); }
  function step(now) {
    const dt = Math.min(.032, (now - last) / 1000 || .016); last = now; let busy = false, alive = false; if (el.hidden) { raf = 0; return; }
    for (const [i, j] of edges) { const a = nodes.get(i), b = nodes.get(j); for (const [p, q] of [[a, b], [b, a]]) if (p.held && !q.held) { q.vx += (p.x - p.tx) * 34 * dt; q.vy += (p.y - p.ty) * 34 * dt; } } // pull one and its neighbours follow
    for (const n of nodes.values()) {
      if (!n.on) continue; const bug = isBug(n); if (bug) { crawl(n, dt); alive = true; } const [gx, gy] = n.held || [n.tx + (bug ? n.cx : 0), n.ty + (bug ? n.cy : 0)], k = n.held ? 900 : 150, c = n.held ? 55 : 15;
      n.vx += ((gx - n.x) * k - n.vx * c) * dt; n.vy += ((gy - n.y) * k - n.vy * c) * dt; n.x += n.vx * dt; n.y += n.vy * dt;
      if (n.held || Math.abs(gx - n.x) + Math.abs(gy - n.y) + Math.abs(n.vx) + Math.abs(n.vy) > (bug ? 9 : .6)) busy = true;
    }
    if (busy || now - drew > 45) { drew = now; draw(); } raf = busy || alive ? requestAnimationFrame(step) : 0;
  }

  /* the words under it */
  const row = (f, why) => `<li><button data-wg="${X.esc(f.id)}">${mark(f.k)}<span><b>${X.wash(f.t)}</b>${why ? `<small>${X.esc(why)}</small>` : ''}</span></button></li>`;
  const up = (id, t) => `<button class="wup" data-wg="${id}">${X.back}${X.esc(t)}</button>`;
  const keys = () => `<div class="wkey" role="group" aria-label="Show">${['O', 'II'].map(k => `<button data-wside="${k}" aria-pressed="${side === k}">${mark(k)}<span>${KIND[k]}</span></button>`).join('')}</div>`;
  function words() {
    if (view.t === 'home') {
      const wait = X.boss() ? added().filter(f => !f.ok) : [];
      panel.innerHTML = `<div class="wtwo"><section>${mark('O')}<h2 class="wide">Optimization</h2><p>Less waste, fewer mistakes, less harm. Every O on the web is a pain to minimize.</p></section><section>${mark('II')}<h2 class="wide">Interactive Intelligence</h2><p>A person and a machine thinking together, with the person in charge. Every II is a good to maximize.</p></section></div>
      <h2 class="wide">What makes AI good?</h2><p>${all().length} findings, each tied to a real source. Tap a strand to step inside, or tap a bug to read what it carries.</p>${keys()}
      ${wait.length ? `<h3 class="wide">Waiting for your yes</h3><ul class="wrows">${wait.map(f => row(f, STRANDS[f.s].n)).join('')}</ul>` : ''}<div class="row"><button class="btn" data-wadd="">Add to it</button><button class="btn line" data-wall>See all</button></div>`;
    } else if (view.t === 'strand') {
      const s = STRANDS[view.k], more = all().filter(f => f.s === view.k).slice(8);
      panel.innerHTML = `${up('', 'Whole web')}<h2 class="wide">${s.q}</h2><p>${s.p}</p>${keys()}<div class="wbox"><h3 class="wide">What you can do</h3><p>${s.d}</p></div>${more.length ? `<h3 class="wide">More</h3><ul class="wrows">${more.map(f => row(f)).join('')}</ul>` : ''}<div class="row"><button class="btn line" data-wadd="">Add to it</button></div>`;
    } else {
      const f = view.f, th = threads(f.id); let host = ''; try { host = new URL(f.u).hostname.replace(/^www\./, ''); } catch (e) {}
      panel.innerHTML = `${up(f.s, STRANDS[f.s].n)}<h2 class="wide">${X.wash(f.t)}</h2><p>${X.wash(f.f)}</p>${f.c ? `<div class="wbox"><h3 class="wide">The catch</h3><p>${X.esc(f.c)}</p></div>` : ''}
      <a class="btn" href="${X.esc(f.u)}" target="_blank" rel="noopener">Read the source</a><p class="note">${X.esc(host)}. ${X.wash((f.w || '').replace(/([^.])$/, '$1.'))}${f.by ? ` Added by ${X.esc(X.name(f.by))}.` : ''}</p>
      <p class="note">${f.by ? (f.ok ? 'MOZOW said yes to this one. Read the source yourself before you trust it.' : 'Only you and MOZOW can see this until MOZOW says yes.') : 'Compared with the linked page on 23 December 2026, not with the whole study behind it.'}</p>
      ${f.by && (X.boss() || X.mine(f.by)) ? `<div class="row">${X.boss() && !f.ok ? `<button class="btn" data-wok="${X.esc(f.id)}">Approve</button>` : ''}<button class="btn line" data-wdrop="${X.esc(f.id)}">Remove</button></div>` : ''}
      ${th.length ? `<h3 class="wide">Threads</h3><p class="note">Claude's reading of how these connect, not a claim from the papers.</p><ul class="wrows">${th.map(t => row(get(t.id), t.why)).join('')}</ul>` : ''}<div class="row"><button class="btn line" data-wadd="${X.esc(f.id)}">Add a follow-up</button></div>`;
    }
  }
  function open(id) { const f = get(id); view = STRANDS[id] ? { t: 'strand', k: id } : f ? { t: 'find', f } : { t: 'home' }; el.scrollTop = 0; draw2(); const h = panel.querySelector('h2'); h.tabIndex = -1; h.focus({ preventScroll: true }); }
  const color = () => view.t === 'home' ? '' : STRANDS[view.k || view.f.s].g;
  function draw2() {
    if (view.t === 'find') { const f = get(view.f.id); if (f) view.f = f; else view = { t: 'home' }; }
    for (const [id, n] of nodes) if (!n.base.startsWith('nd st') && id !== 'core' && !get(id)) { n.el.remove(); nodes.delete(id); }
    X.tint(color()); el.dataset.at = view.t; layout(); words();
  }
  return {
    KEYS, KIND, all, color, home: () => { view = { t: 'home' }; }, open,
    waiting: () => added().filter(f => !f.ok).length,
    list: q => { const w = q.toLowerCase().split(/\s+/).filter(Boolean); return all().filter(f => w.every(x => [f.t, f.f, f.c, f.w, f.l, STRANDS[f.s].n].join(' ').toLowerCase().includes(x))).map(f => row(f, STRANDS[f.s].n)).join('') || '<li><p>Nothing here yet.</p></li>'; },
    side: k => { side = side === k ? null : k; layout(); words(); },
    draw(root, ctx) {
      X = ctx; el = root;
      if (!stage) { el.innerHTML = '<h1 class="wide">World Wide WIIB</h1><p class="wsay">It\'s not just AI, it\'s O • II</p><div class="wstage" role="group" aria-label="The web"><canvas aria-hidden="true"></canvas></div><div class="wpanel"></div>'; stage = el.querySelector('.wstage'); cv = el.querySelector('canvas'); panel = el.querySelector('.wpanel'); const at = (e, r) => { const q = stage.getBoundingClientRect(); finger = { x: e.clientX - q.left, y: e.clientY - q.top, r }; }; stage.addEventListener('pointermove', e => at(e, 44), { passive: true }); stage.addEventListener('pointerdown', e => { at(e, 80); if (e.pointerType !== 'mouse') setTimeout(() => { finger = null; }, 350); }, { passive: true }); stage.addEventListener('pointerleave', () => { finger = null; }); new ResizeObserver(() => { if (stage.clientWidth && (stage.clientWidth !== W || stage.clientHeight !== H)) layout(); }).observe(stage); }
      draw2();
    }
  };
})();
