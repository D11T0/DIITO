/* DIITO DESIIGNER: what people draw to wear or to put in a room. A drawing is letters, one for each square: a dot is empty, and every letter is a color.
   Whoever wears or places a drawing keeps a copy of it next to its id, so everybody sees it right away. The server checks that the copy is true and was paid for. */
const Design = (() => {
  const LET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdef', COLORS = ['#ffffff', '#c9c9d2', '#8a8f98', '#4a4a56', '#121216', '#ff3b4e', '#a3162a', '#ff8a1f', '#c4541a', '#ffd21f', '#b98a12', '#fff0b3', '#35c46a', '#176b3a', '#b7f06a', '#22c7c7', '#0f6f78', '#8ff0ea', '#2f7bff', '#183a9e', '#9cc7ff', '#7a4dff', '#3d1f94', '#c9b3ff', '#ff6ec7', '#a81f77', '#ffc4e4', '#8a5a35', '#4c2e1a', '#c98d5e', '#f3d3b8', '#e0ff3d'];
  // name on its button, squares across and down, and which squares are not part of it
  const KINDS = { top: ['Top', 9, 9, () => false], legs: ['Bottoms', 9, 5, (x, y) => y > 0 && x > 2 && x < 6], hat: ['Hat', 21, 16, () => false], item: ['Room item', 16, 16, () => false] };
  const wide = k => KINDS[k][1], tall = k => KINDS[k][2], size = k => wide(k) * tall(k), empty = k => '.'.repeat(size(k)), off = (k, x, y) => KINDS[k][3](x, y);
  const ok = (k, t) => !!KINDS[k] && typeof t === 'string' && t.length === size(k) && /^[.A-Za-f]*$/.test(t) && /[A-Za-f]/.test(t), color = c => COLORS[LET.indexOf(c)] || '';
  const gone = new Set(); // taken down for breaking the rules, so nobody sees it any more
  const tidy = (o, k) => o && typeof o === 'object' && typeof o.id === 'string' && /^[a-z0-9]{6,40}$/.test(o.id) && !gone.has(o.id) && ok(k, o.ink) ? { id: o.id, ink: o.ink } : null;
  const worn = m => { const r = {}; if (m && typeof m === 'object') for (const k of ['top', 'legs', 'hat']) { const q = tidy(m[k], k); if (q) r[k] = q; } return r; };
  // the drawing on its own, one pixel to a square, with a line around it when it is a thing
  const kept = new Map(); function picture(k, ink, line) {
    const key = k + line + ink; if (kept.has(key)) return kept.get(key); if (kept.size > 200) kept.clear(); const W = wide(k), H = tall(k), c = document.createElement('canvas'), x = c.getContext('2d'), a = line ? 1 : 0; c.width = W + 2 * a; c.height = H + 2 * a; const on = (i, j) => i >= 0 && j >= 0 && i < W && j < H && ink[j * W + i] !== '.';
    for (let j = -a; j < H + a; j++) for (let i = -a; i < W + a; i++) { const q = on(i, j) ? color(ink[j * W + i]) : a && (on(i - 1, j) || on(i + 1, j) || on(i, j - 1) || on(i, j + 1)) ? line : ''; if (q) { x.fillStyle = q; x.fillRect(i + a, j + a, 1, 1); } } kept.set(key, c); return c;
  }
  return { LET, COLORS, KINDS, wide, tall, size, empty, off, ok, color, gone, tidy, worn, picture };
})();
