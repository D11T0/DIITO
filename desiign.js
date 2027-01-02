/* DESIIGNER: what people make to wear or to put in a room, for themselves or to sell. A drawing is letters, one for each square: a dot is empty, and every letter is a color.
   A thing to wear and a piece of furniture are written as one line: which one | color | second color | pattern | 1 when the drawing goes all over | the 12 by 12 drawing.
   Whoever wears or places one keeps a copy of it next to its id, so everybody sees it right away. The server checks that the copy is true and was paid for. */
const Design = (() => {
  const LET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdef', COLORS = ['#ffffff', '#c9c9d2', '#8a8f98', '#4a4a56', '#121216', '#ff3b4e', '#a3162a', '#ff8a1f', '#c4541a', '#ffd21f', '#b98a12', '#fff0b3', '#35c46a', '#176b3a', '#b7f06a', '#22c7c7', '#0f6f78', '#8ff0ea', '#2f7bff', '#183a9e', '#9cc7ff', '#7a4dff', '#3d1f94', '#c9b3ff', '#ff6ec7', '#a81f77', '#ffc4e4', '#8a5a35', '#4c2e1a', '#c98d5e', '#f3d3b8', '#e0ff3d'];
  // name on its button, how many squares the drawing has, and what it is: worn, furniture, a picture on the wall, or a thing of squares
  const KINDS = { hair: ['Hair', 12, 'wear'], top: ['Top', 12, 'wear'], bot: ['Bottoms', 12, 'wear'], shoe: ['Shoes', 12, 'wear'], hat: ['Hat', 12, 'wear'], mask: ['Glasses or mask', 12, 'wear'], back: ['Back', 12, 'wear'], thing: ['Furniture', 12, 'thing'], art: ['Wall art', 16, 'art'], item: ['Object', 16, 'item'] };
  const wide = k => KINDS[k][1], size = k => wide(k) ** 2, empty = k => '.'.repeat(size(k)), sort = k => KINDS[k] ? KINDS[k][2] : '', SQ = /^[.A-Za-f]*$/, has = t => /[A-Za-f]/.test(t), color = c => COLORS[LET.indexOf(c)] || '';
  const LINE = /^([A-Za-z]{1,20})\|(#[0-9a-f]{6})\|(#[0-9a-f]{6})?\|([A-Za-z]{0,12})\|(1?)\|([A-Za-f.]{144})?$/;
  const write = (k, q) => sort(k) === 'wear' ? [q.n, q.c, q.c2 || '', q.p && q.p !== 'Plain' ? q.p : '', q.ink && (q.w || k !== 'top') ? 1 : '', q.ink || ''].join('|') : sort(k) === 'thing' ? [q.k, q.c, q.c2 || '', q.p && q.p !== 'Plain' ? q.p : '', '', q.ink || ''].join('|') : q.ink;
  function read(k, t) { const m = LINE.exec(t); if (!m) return null; const q = sort(k) === 'thing' ? { k: m[1], c: m[2] } : { n: m[1], c: m[2] }; if (m[3]) q.c2 = m[3]; if (m[4]) q.p = m[4]; if (m[5]) q.w = 1; if (m[6]) q.ink = m[6]; return q; }
  // a whole design, or not. Something to wear needs a second color or a drawing of its own, and furniture needs a drawing. The rest anybody can pick for free
  function ok(k, t) { const s = sort(k); if (!s || typeof t !== 'string') return false; if (s === 'art' || s === 'item') return t.length === size(k) && SQ.test(t) && has(t); const q = read(k, t); return !!q && (s === 'wear' ? Fig.WEAR[k].includes(q.n) && !Fig.royal(k, q.n) && !!(q.c2 || q.ink) : Object.hasOwn(Room.THINGS, q.k) && !(q.k in Room.ROYAL) && !!q.ink) && (!q.ink || has(q.ink)) && write(k, q) === t; }
  const gone = new Set(); // taken down for breaking the rules, so nobody sees it any more
  const tidy = (o, k) => o && typeof o === 'object' && typeof o.id === 'string' && /^[a-z0-9]{6,40}$/.test(o.id) && !gone.has(o.id) && typeof o.ink === 'string' && o.ink.length === 256 && SQ.test(o.ink) && has(o.ink) ? { id: o.id, ink: o.ink } : null;
  const worn = () => ({}); // from before the new bodies
  // the drawing on its own, one pixel to a square, with a line around it when it is a thing
  const kept = new Map(); function picture(k, ink, line) {
    const key = k + line + ink; if (kept.has(key)) return kept.get(key); if (kept.size > 200) kept.clear(); const W = wide(k), c = document.createElement('canvas'), x = c.getContext('2d'), a = line ? 1 : 0; c.width = c.height = W + 2 * a; const on = (i, j) => i >= 0 && j >= 0 && i < W && j < W && ink[j * W + i] !== '.';
    for (let j = -a; j < W + a; j++) for (let i = -a; i < W + a; i++) { const q = on(i, j) ? color(ink[j * W + i]) : a && (on(i - 1, j) || on(i + 1, j) || on(i, j - 1) || on(i, j + 1)) ? line : ''; if (q) { x.fillStyle = q; x.fillRect(i + a, j + a, 1, 1); } } kept.set(key, c); return c;
  }
  const framed = ink => { const key = 'framed' + ink; if (kept.has(key)) return kept.get(key); const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = 22; for (const [o, f] of [[0, '#000000'], [1, '#9a6a3e'], [2, '#ffffff']]) { x.fillStyle = f; x.fillRect(o, o, 22 - 2 * o, 22 - 2 * o); } x.drawImage(picture('art', ink), 3, 3); kept.set(key, c); return c; };
  return { LET, COLORS, KINDS, wide, size, empty, sort, ok, read, write, color, gone, tidy, worn, picture, framed };
})();
