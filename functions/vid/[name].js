// Cloudflare Pages sends whole files only, but iPhones ask for a video in pieces and refuse to play it otherwise. This answers with the piece.
export async function onRequestGet({ request, env }) {
  const file = await env.ASSETS.fetch(new Request(request.url)), ask = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range') || ''), H = new Headers(file.headers);
  if (!file.ok) return file; H.set('accept-ranges', 'bytes'); H.set('cache-control', 'public, max-age=86400');
  if (!ask || (!ask[1] && !ask[2])) return new Response(file.body, { status: 200, headers: H });
  const all = await file.arrayBuffer(), n = all.byteLength, from = ask[1] ? +ask[1] : Math.max(0, n - ask[2]), to = ask[1] && ask[2] ? Math.min(+ask[2], n - 1) : n - 1;
  if (from > to || from >= n) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${n}` } });
  H.set('content-range', `bytes ${from}-${to}/${n}`); H.set('content-length', String(to - from + 1)); H.delete('etag'); return new Response(all.slice(from, to + 1), { status: 206, headers: H });
}
