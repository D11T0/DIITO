/* Public beta only: gives the app its shared accounts, posts and files from Supabase, in the shape app.js expects. */
window.cloud = (() => {
  const { url, key } = window.DIITO, K = 'diito-session', T = { people: 1, posts: 1, frats: 1, ideas: 1, reports: 1 };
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
  const wrap = (c, r) => { const d = { ...r.doc }; if (c === 'people' && (r.strikes || r.banned)) d.accounts = (d.accounts || []).map(a => ({ ...a, strikes: r.strikes, banned: r.banned })); return { id: r.id, exists: true, data: () => d }; };
  async function pull(c) { const rows = await call(`/rest/v1/${c}?select=*&order=${c === 'people' ? 'updated_at' : 'created_at'}.desc&limit=${c === 'posts' ? 300 : 1000}`), s = JSON.stringify(rows); if (s === last[c]) return; last[c] = s; const snap = { metadata: { fromCache: false }, docs: rows.map(r => wrap(c, r)) }; (subs[c] || []).forEach(f => f(snap)); }
  const db = {
    collection: c => ({ onSnapshot(ok, no) { if (!T[c]) return; (subs[c] = subs[c] || []).push(ok); pull(c).catch(e => no && no(e)); } }),
    doc(path) { const [c, id] = path.split('/'); return {
      get: async () => ({ exists: false, data: () => undefined }),
      // a new row is added; one that exists is updated, so each goes through its own rule
      set: async doc => { const q = `/rest/v1/${c}?id=eq.${encodeURIComponent(id)}`, had = await call(q + '&select=id').catch(() => []); if (had && had.length) { const r = await call(q, { method: 'PATCH', json: { doc }, headers: { prefer: 'return=representation' } }); if (!r || !r.length) throw new Error('not allowed'); } else await call('/rest/v1/' + c, { method: 'POST', json: { id, doc }, headers: { prefer: 'return=minimal' } }); pull(c).catch(() => {}); },
      delete: async () => { await call(`/rest/v1/${c}?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' }); pull(c).catch(() => {}); } }; },
  };
  setInterval(() => { if (!document.hidden) Object.keys(subs).forEach(c => pull(c).catch(() => {})); }, 20000);
  const assets = { async upload(blob) { const ext = { 'image/jpeg': 'jpg', 'video/mp4': 'mp4', 'video/webm': 'webm' }[blob.type]; if (!ext) throw new Error('type'); const p = `${ses.id}/${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}.${ext}`; await call('/storage/v1/object/m/' + p, { method: 'POST', body: blob, headers: { 'content-type': blob.type, 'cache-control': 'max-age=31536000' } }); return { id: 'm/' + p }; } };
  const api = {
    get user() { return ses && ses.id; }, admin: false, prompt: null,
    media: id => /^m\/[a-z0-9-]+\/[a-z0-9]+\.(jpg|mp4|webm)$/.test(id) ? `${url}/storage/v1/object/public/${id}` : '',
    async login(phone, password) { const r = await fetch(url + '/auth/v1/token?grant_type=password', { method: 'POST', headers: { apikey: key, 'content-type': 'application/json' }, body: JSON.stringify({ email: phone + '@phone.diito.invalid', password }) }); if (!r.ok) throw new Error(r.status === 429 ? 'Too many tries. Wait a minute.' : 'That number and password do not match.'); take(await r.json()); const mine = await call(`/rest/v1/people?id=eq.${ses.id}&select=id`); if (!mine.length) await call('/rest/v1/people', { method: 'POST', json: { id: ses.id, doc: {} } }); },
    async signup(phone, password) { const r = await fetch(url + '/functions/v1/join', { method: 'POST', headers: { apikey: key, authorization: 'Bearer ' + key, 'content-type': 'application/json' }, body: JSON.stringify({ phone, password, adult13: true }) }); if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'Sign-up is not working right now. Try again soon.'); await api.login(phone, password); },
    async reset(phone, code, password) { const r = await fetch(url + '/functions/v1/reset', { method: 'POST', headers: { apikey: key, authorization: 'Bearer ' + key, 'content-type': 'application/json' }, body: JSON.stringify({ phone, code, password }) }); if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'That did not work. Try again soon.'); await api.login(phone, password); },
    code: () => call('/rest/v1/rpc/new_code', { method: 'POST', json: {} }),
    logout() { keepS(null); }, takeDown: id => call('/rest/v1/rpc/take_down', { method: 'POST', json: { post_id: id, ai: true } }), removeMe: () => call('/rest/v1/rpc/delete_me', { method: 'POST', json: {} }).then(() => keepS(null)),
  };
  const ready = ses ? call('/rest/v1/rpc/is_admin', { method: 'POST', json: {} }).then(v => { api.admin = v === true; }).catch(() => {}) : Promise.resolve();
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); api.prompt = e; });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  window.claude = { use: async n => { await ready; return { db, assets: ses ? assets : null, user: { id: async () => ses && ses.id, isOwner: async () => api.admin } }[n] || null; } };
  return api;
})();
