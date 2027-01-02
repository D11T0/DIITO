/* Public beta only: gives the app its shared accounts, posts and files from Supabase, in the shape app.js expects. */
window.cloud = (() => {
  const { url, key } = window.DIITO, K = 'diito-session', T = { people: 1, posts: 1, frats: 1, ideas: 1, finds: 1, asks: 1, samples: 1, reports: 1, gear: 1, reach: 1, honors: 1, shouts: 1 };
  let ses = null; try { ses = JSON.parse(localStorage.getItem(K)); } catch (e) {}
  const keepS = s => { ses = s; try { s ? localStorage.setItem(K, JSON.stringify(s)) : localStorage.removeItem(K); } catch (e) {} };
  const take = j => keepS({ at: j.access_token, rt: j.refresh_token, exp: Date.now() + (j.expires_in - 90) * 1000, id: j.user.id });
  let busy = null;
  async function token() {
    if (!ses) return key; if (Date.now() < ses.exp) return ses.at;
    busy = busy || fetch(url + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: key, 'content-type': 'application/json' }, body: JSON.stringify({ refresh_token: ses.rt }) }).then(async r => { if (r.ok) take(await r.json()); else if (r.status < 500) { keepS(null); location.reload(); } }).finally(() => { busy = null; });
    await busy; return ses ? ses.at : key;
  }
  async function call(path, o = {}) {
    const r = await fetch(url + path, { ...o, headers: { apikey: key, authorization: 'Bearer ' + await token(), ...(o.json ? { 'content-type': 'application/json' } : {}), ...o.headers }, body: o.json ? JSON.stringify(o.json) : o.body });
    const t = await r.text(); let j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {} if (!r.ok) throw new Error((j && (j.message || j.error || j.msg)) || 'failed ' + r.status); return j;
  }
  const subs = {}, last = {};
  // hidden people, saved posts and tastes live in a row only their owner can read, and are put back together here
  let mine = null; const PRIV = ['saves', 'taste'];
  const split = doc => { const pub = { ...doc, accounts: (doc.accounts || []).map(a => { const b = { ...a }; PRIV.forEach(k => delete b[k]); return b; }) }, own = { blocked: doc.blocked || {}, heroes: Object.fromEntries((doc.accounts || []).map(a => [a.id, Object.fromEntries(PRIV.map(k => [k, a[k] || {}]))])) }; delete pub.blocked; return [pub, own]; };
  const whole = doc => mine ? { ...doc, blocked: mine.blocked || {}, accounts: (doc.accounts || []).map(a => ({ ...a, ...((mine.heroes || {})[a.id] || {}) })) } : doc;
  async function keepMine(own) { if (JSON.stringify(own) === JSON.stringify(mine)) return; await call('/rest/v1/mine?on_conflict=id', { method: 'POST', json: { id: ses.id, doc: own }, headers: { prefer: 'resolution=merge-duplicates,return=minimal' } }); mine = own; }
  const wrap = (c, r) => { const d = { ...(c === 'people' && ses && r.id === ses.id ? whole(r.doc) : r.doc) }; if (c === 'people' && (r.strikes || r.banned)) d.accounts = (d.accounts || []).map(a => ({ ...a, strikes: r.strikes, banned: r.banned })); if (r.hid) d.hid = true; return { id: r.id, exists: true, data: () => d }; };
  // people change often and are the biggest list: everybody once, then only whoever changed since. Everybody again every ten minutes, or when somebody left
  const all = new Map(); let upto = '', whenAll = 0, line = Promise.resolve();
  const crowd = () => line = line.catch(() => {}).then(async () => {
    const full = !upto || Date.now() - whenAll > 600000, from = full ? '' : `&updated_at=gte.${encodeURIComponent(new Date(Date.parse(upto) - 5000).toISOString())}`, got = [];
    for (let n = 0; n < 20; n++) { const L = await call(`/rest/v1/people?select=*&order=updated_at.desc,id.asc&limit=1000&offset=${n * 1000}${from}`); got.push(...L); if (L.length < 1000) break; }
    if (full) { all.clear(); whenAll = Date.now(); } got.forEach(r => all.set(r.id, r)); if (got.length) upto = got[0].updated_at; return [...all.values()].sort((a, b) => a.updated_at < b.updated_at ? 1 : a.updated_at > b.updated_at ? -1 : a.id < b.id ? -1 : 1);
  });
  async function pull(c) {
    if (c === 'people') {
      if (ses && !mine) { const m = await call(`/rest/v1/mine?id=eq.${ses.id}&select=doc`); if (m.length) mine = m[0].doc; }
    }
    const rows = c === 'people' ? await crowd() : await call(`/rest/v1/${c}?select=*&order=created_at.desc&limit=${c === 'posts' ? 300 : 1000}`), s = JSON.stringify(rows); if (s === last[c]) return; last[c] = s; const snap = { metadata: { fromCache: false }, docs: rows.map(r => wrap(c, r)) }; (subs[c] || []).forEach(f => f(snap)); }
  const db = {
    collection: c => ({ onSnapshot(ok, no) { if (!T[c]) return; (subs[c] = subs[c] || []).push(ok); pull(c).catch(e => no && no(e)); } }),
    doc(path) { const [c, id] = path.split('/'); return {
      get: async () => ({ exists: false, data: () => undefined }),
      // a new row is added; one that exists is updated, so each goes through its own rule
      set: async full => { let doc = full; if (c === 'people') { const [pub, own] = split(full); doc = pub; await keepMine(own); } const q = `/rest/v1/${c}?id=eq.${encodeURIComponent(id)}`, had = await call(q + '&select=id').catch(() => []); if (had && had.length) { const r = await call(q, { method: 'PATCH', json: { doc }, headers: { prefer: 'return=representation' } }); if (!r || !r.length) throw new Error('not allowed'); } else await call('/rest/v1/' + c, { method: 'POST', json: { id, doc }, headers: { prefer: 'return=minimal' } }); pull(c).catch(() => {}); },
      delete: async () => { if (c === 'posts') await wipe(filesOf(id)); await call(`/rest/v1/${c}?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' }); pull(c).catch(() => {}); } }; },
  };
  // one small question every 20 seconds: which lists changed? Only those are read again. View counts change all the time, so they wait a minute
  const saw = {}, slow = { reach: 0, shouts: 0 };
  async function look() {
    let L; try { L = await call('/rest/v1/changes?select=*'); } catch (e) { return Object.keys(subs).forEach(c => pull(c).catch(() => {})); }
    const now = Object.fromEntries(L.map(r => [r.c, r]));
    for (const c of Object.keys(subs)) { const r = now[c]; if (!r) { if (c !== 'reports' || api.admin) pull(c).catch(() => {}); continue; } const was = saw[c]; if (was && was.n === r.n) continue; if (c in slow) { if (Date.now() - slow[c] < 60000) continue; slow[c] = Date.now(); } if (c === 'people' && was && was.gone !== r.gone) whenAll = 0; saw[c] = r; pull(c).catch(() => { delete saw[c]; }); }
  }
  setInterval(() => { if (!document.hidden) look(); }, 20000);
  // files go when the post or the account they belong to goes
  const filesOf = id => { const p = (JSON.parse(last.posts || '[]').find(r => r.id === id) || {}).doc || {}; return [...new Set([p.media, p.poster, ...(Array.isArray(p.snaps) ? p.snaps : [])])].filter(m => typeof m === 'string'); };
  const wipe = async L => { const names = L.filter(m => /^m\//.test(m || '')).map(m => m.slice(2)); if (names.length) await call('/storage/v1/object/m', { method: 'DELETE', json: { prefixes: names } }).catch(() => {}); };
  // messages: only what is new since the last look, more often while the app is open on them
  let box = [], since = '', onMail = null, looking = false;
  async function post() { if (!ses || !onMail || looking) return; looking = true; try { const rows = await call('/rest/v1/messages?select=id,doc,created_at' + (since ? `&created_at=gt.${encodeURIComponent(since)}&order=created_at.asc&limit=200` : '&order=created_at.desc&limit=200')); if (!since) rows.reverse(); if (rows.length) { since = rows[rows.length - 1].created_at; const had = new Set(box.map(m => m.id)); box = [...box, ...rows.filter(r => !had.has(r.id)).map(r => ({ ...r.doc, id: r.id, at: Date.parse(r.created_at) }))]; } onMail(box); } finally { looking = false; } }
  // frat chats: the same idea, one list for each frat this person is in. The one on the screen is asked for more often
  const halls = {}; let onHall = null;
  async function hall(f) { const h = halls[f] ??= { box: [], since: '' }; if (!ses || h.busy) return; h.busy = true; try { const full = Date.now() - (h.full || 0) > 60000, rows = await call(`/rest/v1/halls?frat=eq.${encodeURIComponent(f)}&select=id,doc,created_at` + (h.since && !full ? `&created_at=gt.${encodeURIComponent(h.since)}&order=created_at.asc&limit=200` : '&order=created_at.desc&limit=200')); const L = rows.map(r => ({ ...r.doc, id: r.id, at: Date.parse(r.created_at) })); if (h.since && !full) { const had = new Set(h.box.map(m => m.id)); h.box = [...h.box, ...L.filter(m => !had.has(m.id))].slice(-300); if (rows.length) h.since = rows[rows.length - 1].created_at; } else { h.box = L.reverse(); h.full = Date.now(); if (rows.length) h.since = rows[0].created_at; } onHall && onHall(f, h.box); } finally { h.busy = false; } }
  let beat = 0; setInterval(() => { if (document.hidden) return; const all = ++beat % 5 === 0; if (document.body.dataset.view === 'chat' || all) post().catch(() => {}); (all ? api.rooms() : [api.room].filter(Boolean)).forEach(f => hall(f).catch(() => {})); }, 4000);
  const assets = { async upload(blob, tell) { const ext = { 'image/jpeg': 'jpg', 'video/mp4': 'mp4', 'video/webm': 'webm' }[blob.type]; if (!ext) throw new Error('type'); const p = `${ses.id}/${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}.${ext}`; const H = { 'content-type': blob.type, 'cache-control': 'max-age=31536000' }; if (!tell) await call('/storage/v1/object/m/' + p, { method: 'POST', body: blob, headers: H }); else { const t = await token(); await new Promise((ok, no) => { const x = new XMLHttpRequest(); x.open('POST', url + '/storage/v1/object/m/' + p); for (const [k, v] of Object.entries({ apikey: key, authorization: 'Bearer ' + t, ...H })) x.setRequestHeader(k, v); x.upload.onprogress = e => e.lengthComputable && tell(e.loaded / e.total); x.onload = () => x.status < 300 ? ok() : no(new Error('failed ' + x.status)); x.onerror = x.onabort = () => no(new Error('network')); x.send(blob); }); } return { id: 'm/' + p }; } };
  const api = {
    get user() { return ses && ses.id; }, admin: false, prompt: null,
    media: id => /^m\/[a-z0-9-]+\/[a-z0-9]+\.(jpg|mp4|webm)$/.test(id) ? `${url}/storage/v1/object/public/${id}` : '',
    async login(phone, password) { const r = await fetch(url + '/auth/v1/token?grant_type=password', { method: 'POST', headers: { apikey: key, 'content-type': 'application/json' }, body: JSON.stringify({ email: phone + '@phone.diito.invalid', password }) }); if (!r.ok) throw new Error(r.status === 429 ? 'Too many tries. Wait a minute.' : 'That number and password do not match.'); take(await r.json()); const mine = await call(`/rest/v1/people?id=eq.${ses.id}&select=id`); if (!mine.length) await call('/rest/v1/people', { method: 'POST', json: { id: ses.id, doc: {} } }); },
    async signup(phone, password) { const r = await fetch(url + '/functions/v1/join', { method: 'POST', headers: { apikey: key, authorization: 'Bearer ' + key, 'content-type': 'application/json' }, body: JSON.stringify({ phone, password, adult13: true }) }); if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'Sign-up is not working right now. Try again soon.'); await api.login(phone, password); },
    async reset(phone, code, password) { const r = await fetch(url + '/functions/v1/reset', { method: 'POST', headers: { apikey: key, authorization: 'Bearer ' + key, 'content-type': 'application/json' }, body: JSON.stringify({ phone, code, password }) }); if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'That did not work. Try again soon.'); await api.login(phone, password); },
    maySay: words => call('/rest/v1/rpc/may_say', { method: 'POST', json: { words } }),
    code: () => call('/rest/v1/rpc/new_code', { method: 'POST', json: {} }),
    mail(f) { onMail = f; post().catch(() => {}); }, async send(m) { await call('/rest/v1/messages', { method: 'POST', json: m, headers: { prefer: 'return=minimal' } }); await post().catch(() => {}); },
    async unsend(id) { await call('/rest/v1/messages?id=eq.' + encodeURIComponent(id), { method: 'DELETE' }); box = box.filter(m => m.id !== id); onMail && onMail(box); },
    room: '', rooms: () => [], hall, halls(f) { onHall = f; }, async hallSend(f, m) { await call('/rest/v1/halls', { method: 'POST', json: { id: m.id, frat: f, doc: m.doc }, headers: { prefer: 'return=minimal' } }); if (halls[f]) halls[f].busy = false; await hall(f).catch(() => {}); }, async hallDrop(f, id) { const r = await call('/rest/v1/halls?id=eq.' + encodeURIComponent(id), { method: 'DELETE', headers: { prefer: 'return=representation' } }); if (!r || !r.length) throw new Error('not allowed'); if (halls[f]) { halls[f].box = halls[f].box.filter(m => m.id !== id); onHall && onHall(f, halls[f].box); } },
    note: n => call('/functions/v1/feedback', { method: 'POST', json: n }), notes: () => call('/rest/v1/feedback?select=*&order=id.desc&limit=200'), clearNote: id => call('/rest/v1/feedback?id=eq.' + encodeURIComponent(id), { method: 'DELETE' }),
    logout() { keepS(null); }, bank: (n, json) => call('/rest/v1/rpc/' + n, { method: 'POST', json: json || {} }), packs: () => call('/rest/v1/packs?select=*&order=coins'), look: c => pull(c).catch(() => {}), labelAI: id => call('/rest/v1/rpc/label_ai', { method: 'POST', json: { post_id: id } }), async removeMe() { // every file first, while there is still an account to remove them with
      for (let n = 0; n < 50; n++) { const L = await call('/storage/v1/object/list/m', { method: 'POST', json: { prefix: ses.id, limit: 100, offset: 0 } }); if (!L.length) break; await call('/storage/v1/object/m', { method: 'DELETE', json: { prefixes: L.map(f => ses.id + '/' + f.name) } }); }
      await call('/rest/v1/rpc/delete_me', { method: 'POST', json: {} }); keepS(null); },
  };
  /* notifications: this phone's own address for them, kept under the account that is signed in. The flag here only remembers who said yes on this phone */
  api.push = (() => {
    const F = 'diito-push', can = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window, rpc = (n, json, o) => call('/rest/v1/rpc/' + n, { method: 'POST', json, ...o }), get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, put = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) {} };
    const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)); let end = '', told = 0, live = false; // live: the server is ready to send them. Until then the app does not offer them
    async function link() {
      const reg = await navigator.serviceWorker.ready, k = await rpc('push_key', {}); if (!k) throw new Error('no key'); live = true; let s = await reg.pushManager.getSubscription(); const had = s && s.options && s.options.applicationServerKey;
      if (had && String(new Uint8Array(had)) !== String(bytes(k))) { await s.unsubscribe(); s = null; } s = s || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(k) });
      const j = s.toJSON(); await rpc('push_on', { endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth, tz: new Date().getTimezoneOffset() }); end = j.endpoint; told = Date.now();
    }
    const here = looking => { if (!end || !ses) return; if (looking && Date.now() - told < 45000) return; told = looking ? Date.now() : 0; rpc('push_here', { endpoint: end, looking }, { keepalive: true }).catch(() => {}); }, clean = () => { if (navigator.clearAppBadge) navigator.clearAppBadge().catch(() => {}); };
    const P = {
      can, get live() { return live; }, get on() { return can && !!ses && Notification.permission === 'granted' && get(F) === ses.id; }, get ask() { return live && can && !!ses && !P.on && Notification.permission !== 'denied' && get(F + '-no') !== ses.id; }, quiet() { put(F + '-no', ses.id); },
      async start() { const p = await Notification.requestPermission(); if (p !== 'granted') return p === 'denied' ? 'no' : 'later'; await link(); put(F, ses.id); put(F + '-no', ''); return 'yes'; },
      async stop() { if (!P.on) return; const reg = await navigator.serviceWorker.ready, s = await reg.pushManager.getSubscription(); if (s) { await rpc('push_off', { endpoint: s.endpoint }); await s.unsubscribe(); } put(F, ''); P.quiet(); end = ''; },
    };
    if (P.on) link().catch(() => {}); else if (ses) rpc('push_key', {}).then(k => { live = !!k; }, () => {}); clean(); setInterval(() => { if (!document.hidden) here(true); }, 15000);
    document.addEventListener('visibilitychange', () => { here(!document.hidden); if (!document.hidden) clean(); }); return P;
  })();
  /* who is in IIDON right now: one private channel for people who are signed in. Whatever is sent goes straight to the others and is never kept */
  api.live = (() => {
    let ws = null, want = null, up = false, busy = false, n = 0, tick, again, tries = 0; const T = 'realtime:entropiia', SAID = 'realtime:entropiia-say', put = (event, payload, topic = T) => { if (ws && ws.readyState === 1) ws.send(JSON.stringify({ topic, event, payload, ref: String(++n), join_ref: '1' })); };
    async function dial() {
      busy = true; let at; try { at = await token(); } finally { busy = false; } if (!want) return; const s = ws = new WebSocket(`${url.replace('http', 'ws')}/realtime/v1/websocket?apikey=${encodeURIComponent(key)}&vsn=1.0.0`); let last = at;
      s.onopen = () => { put('phx_join', { access_token: at, config: { private: true, broadcast: { self: false, ack: false }, presence: { key: '' }, postgres_changes: [] } }); put('phx_join', { access_token: at, config: { private: true, broadcast: { self: false, ack: false }, presence: { key: '' }, postgres_changes: [] } }, SAID); clearInterval(tick); tick = setInterval(async () => { put('heartbeat', {}, 'phoenix'); const now = await token(); if (now !== last) { last = now; put('access_token', { access_token: now }); put('access_token', { access_token: now }, SAID); } }, 25000); };
      s.onmessage = e => { if (s !== ws || !want) return; let m; try { m = JSON.parse(e.data); } catch (x) { return; } if (m.topic === SAID) { const q = m.event === 'broadcast' && m.payload && m.payload.payload; if (q && q.t === 'say') want.heard({ ...q, spoken: 1 }); return; } if (m.topic !== T) return; if (m.event === 'phx_reply' && !up && m.payload) { if (m.payload.status === 'ok') { up = true; tries = 0; want.hello(); } else s.close(); } if (m.event === 'broadcast' && m.payload && m.payload.event === 'm') want.heard({ ...m.payload.payload, spoken: 0 }); if (m.event === 'phx_close' || m.event === 'phx_error') s.close(); };
      s.onclose = () => { if (s !== ws) return; up = false; clearInterval(tick); if (want) { clearTimeout(again); again = setTimeout(() => dial().catch(() => {}), Math.min(30000, 1000 * 2 ** tries++)); } };
    }
    return { open(heard, hello) { want = { heard, hello }; tries = 0; if (ws) { if (up) hello(); } else if (!busy) dial().catch(() => {}); } /* one line at a time: whoever opens it next takes it over */, send(m) { if (up) put('broadcast', { type: 'broadcast', event: 'm', payload: m }); }, close() { want = null; up = false; clearTimeout(again); clearInterval(tick); const s = ws; ws = null; if (s) setTimeout(() => s.close(), 150); } };
  })();
  const ready = ses ? call('/rest/v1/rpc/is_admin', { method: 'POST', json: {} }).then(v => { api.admin = v === true; }).catch(() => {}) : Promise.resolve();
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); api.prompt = e; });
  // an app left open, or opened from the home screen, moves to the newest version by itself, but never while somebody is writing
  let asked = 0; const loadedAs = (/[?&]v=(\d+)/.exec((document.currentScript || {}).src || '') || [])[1]; /* the version this page was loaded as, from its own address, so the two can never disagree */ const newest = async () => { if (document.hidden || !loadedAs || document.querySelector('#intro') || Date.now() - asked < 60000) return; asked = Date.now(); const v = await fetch('version.txt', { cache: 'no-store' }).then(r => r.ok ? r.text() : '').catch(() => ''); if (!/^\d+$/.test(v) || v === loadedAs) return; const busy = document.querySelector('dialog[open]') || /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName); let was = v; try { was = sessionStorage.getItem('moved'); if (!busy) sessionStorage.setItem('moved', v); } catch (e) {} if (!busy && was !== v) { try { sessionStorage.setItem('opened', '1'); } catch (e) {} /* the opening plays once, not again after this */ location.reload(); } };
  document.addEventListener('visibilitychange', newest); setInterval(newest, 120000); setTimeout(newest, 4000);
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  window.claude = { use: async n => { await ready; return { db, assets: ses ? assets : null, user: { id: async () => ses && ses.id, isOwner: async () => api.admin } }[n] || null; } };
  return api;
})();
