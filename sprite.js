/* The DIITO: a little person about 16 squares wide and 25 tall on a 32 by 32 grid. Round head, two line eyes, sloped arms, short legs.
   What tells people apart is hair, clothes and a dot or two. It can face eight ways: 0 is toward you, 2 is right, 4 is away, 6 is left. */
const Sprite = (() => {
  const PARTS = { hair: ['None', 'Short', 'Bob', 'Long', 'Curls', 'Bun', 'Spikes', 'Fringe', 'Curl', 'Locs', 'Ponytail', 'Pigtails', 'Space buns', 'Mohawk', 'Afro'], hat: ['None', 'Beanie', 'Cap', 'Cat ears', 'Bunny ears', 'Headphones', 'Flower', 'Crown', 'Halo'], face: ['Calm', 'Happy', 'Sparkle', 'Smile', 'Wink', 'Sleepy', 'Serious', 'Grin', 'Pout'], top: ['Plain', 'O', 'II', 'Stripe', 'Heart', 'Star', 'Overalls', 'Cami'], neck: ['None', 'Turtleneck', 'Pendant'], legs: ['Pants', 'Shorts', 'Skirt', 'Long skirt'], cape: ['None', 'Cape', 'Cloak', 'Scarf', 'Wings'], mask: ['None', 'Domino', 'Visor'], prop: ['None', 'Brush', 'Pan', 'Mic', 'Camera', 'Balloon'], pal: ['None', 'Cat', 'Dog', 'Chick', 'Snail', 'Butterfly'] };
  const LOCKS = { 'mask:Visor': 15, 'cape:Scarf': 25, 'hair:Spikes': 40, 'pal:Butterfly': 50, 'prop:Camera': 60, 'hat:Crown': 80, 'cape:Wings': 100, 'hat:Halo': 150 };
  const PLAIN = { v: 8, skin: '#ffffff', face: 'Calm', hair: 'None', hairC: '#1c1a22', top: 'Plain', topC: '#ffffff', neck: 'None', legs: 'Pants', legsC: '#ffffff', cape: 'None', capeC: '#1c1a22', mask: 'None', maskC: '#1c1a22', prop: 'None', eyeC: '', hat: 'None', hatC: '#e8542f', pal: 'None', palC: '#f0a040' }; // no eye color means one that shows up against the face or mask
  const N = 64, G = 32, main = new Uint32Array(G * G), lay = new Uint32Array(G * G), S = Math.sin, C = Math.cos;
  const nums = h => { const n = parseInt(/^#[0-9a-f]{6}$/i.test(h) ? h.slice(1) : '888888', 16); return [n >> 16, n >> 8 & 255, n & 255]; };
  const pack = c => (255 << 24 | c[2] << 16 | c[1] << 8 | c[0]) >>> 0, lum = c => c[0] * .3 + c[1] * .59 + c[2] * .11, mix = (c, t, k) => c.map((v, i) => Math.round(v + (t[i] - v) * k));
  const LINE = pack([0, 0, 0]), WHITE = pack([255, 255, 255]), tones = {};
  // base, shade, light. Near-black is lifted a little so it does not melt into the line
  const tone = h => { if (tones[h]) return tones[h]; let c = nums(h); if (lum(c) < 34) c = mix(c, [88, 88, 104], .34); return tones[h] = [pack(c), pack(mix(c, [34, 24, 62], lum(c) > 215 ? .2 : .3)), pack(mix(c, [255, 252, 240], .32))]; };
  const put = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < G && y < G) lay[y * G + x] = c; };
  const box = (x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(x + i, y + j, c); };
  const art = (x, y, rows, c) => rows.forEach((r, j) => [...r].forEach((q, i) => q !== '.' && put(x + i, y + j, Array.isArray(c) ? c[+q || 0] : c)));
  function edge(src, dst, line) { // a line on every empty square that touches a painted one
    for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) { const i = y * G + x; if (!src[i] && ((x && src[i - 1]) || (x < G - 1 && src[i + 1]) || (y && src[i - G]) || (y < G - 1 && src[i + G]))) dst.push(i); }
    return dst;
  }
  function layer(fn, bare) { lay.fill(0); fn(); if (!bare) for (const i of edge(lay, [])) main[i] = LINE; for (let i = 0; i < lay.length; i++) if (lay[i]) main[i] = lay[i]; }

  let gaze = null; // -1 left, 0 ahead, 1 right: where the eyes go when a finger is near
  const NAILS = ['#c9a2f2', '#8fc4f5', '#a4e0a8', '#f7e27a', '#f59aa8'].map(h => pack(nums(h))), GOLD = pack([240, 190, 70]), SILVER = pack([228, 226, 240]);
  /* aL, aR: arm angle out from the body, at rest below 1. lL, lR: leg lift. swing: arm and leg swing seen from the side. */
  function pose(a, t) {
    const b = S(t * 2.4) > .2 ? 1 : 0, P = { x: 0, y: 0, hy: b, aL: 0, aR: 0, lL: 0, lR: 0, swing: 0, eyes: t % 3.7 < .14 ? 'shut' : 'open', mouth: '', wind: 0, see: gaze ?? (t % 6.1 < .9 ? -1 : t % 6.1 > 3 && t % 6.1 < 3.9 ? 1 : 0) };
    if (a === 'glad') { P.mouth = 'smile'; P.hy = S(t * 3.4) > 0 ? 1 : 0; if (t % 8 < .5) P.y = -1; }
    if (a === 'walk') { const s = S(t * 10); P.lL = s > .3 ? 1 : 0; P.lR = s < -.3 ? 1 : 0; P.hy = Math.abs(s) > .6 ? 0 : 1; P.swing = Math.round(s * 2); P.wind = 1; P.y = Math.abs(s) > .75 ? -1 : 0; }
    if (a === 'low') { P.hy = 1; P.eyes = 'low'; P.mouth = 'sad'; }
    if (a === 'wave') { P.aR = 2.5 + S(t * 11) * .35; P.mouth = 'open'; }
    if (a === 'claws') { P.claws = S(t * 9) > 0 ? 1 : 2; P.hy = 0; }
    if (a === 'jump') { const u = Math.abs(S(t * 5)); P.y = -Math.round(u * 3); P.aL = P.aR = u > .4 ? 2.2 : 0; P.mouth = 'open'; P.eyes = 'shut'; P.hy = 0; }
    if (a === 'eat') { const u = S(t * 7) > 0; P.aR = u ? 2.4 : 1.7; P.food = 1; P.mouth = u ? 'open' : ''; P.hy = u ? 0 : 1; P.free = 1; }
    if (a === 'sleep') { P.sit = 1; P.y = 3; P.hy = b; P.eyes = 'shut'; P.z = 1; P.free = 1; }
    if (a === 'wash') { const s = S(t * 13) * .4; P.aL = 2.5 + s; P.aR = 2.5 - s; P.bub = 1; P.free = 1; P.eyes = 'shut'; }
    if (a === 'danceA') { const s = S(t * 7); P.x = Math.round(s * 2); P.y = Math.abs(s) > .6 ? -1 : 0; P.aL = 1.5 + s; P.aR = 1.5 - s; P.lL = s > .5 ? 1 : 0; P.lR = s < -.5 ? 1 : 0; P.free = 1; P.eyes = 'shut'; P.mouth = 'open'; P.wind = s; }
    // what it does by itself around the house
    if (a === 'love') { P.eyes = 'happy'; P.mouth = 'smile'; P.heart = 1; P.x = Math.round(S(t * 5)); P.hy = 1; P.free = 1; }
    if (a === 'paint') { P.aR = 1.9 + S(t * 6) * .45; P.dab = ['#dc3a30', '#f0b429', '#2f8f5b', '#2266d6']; P.hy = S(t * 3) > 0 ? 1 : 0; P.free = 1; }
    if (a === 'strum') { P.aR = 1.15 + S(t * 13) * .2; P.aL = 1.7; P.x = Math.round(S(t * 3.2)); P.eyes = 'happy'; P.note = 1; P.lute = 1; P.free = 1; }
    if (a === 'cook') { P.aR = 1.5 + S(t * 8) * .3; P.steam = 1; P.free = 1; }
    if (a === 'read') { P.sit = 1; P.y = 3; P.hy = 1; P.book = 1; P.eyes = t % 5 < .3 ? 'shut' : 'low'; P.free = 1; }
    if (a === 'watch') { P.sit = 1; P.y = 3; P.hy = t % 4 < .4 ? 0 : 1; P.free = 1; }
    if (a === 'type') { const s = S(t * 15) > 0; P.aL = s ? 1.3 : 1.5; P.aR = s ? 1.5 : 1.3; P.hy = 1; P.free = 1; }
    if (a === 'water') { P.aR = 1.6; P.drip = 1; P.free = 1; }
    if (a === 'dream') { P.hy = b; P.star = 1; P.mouth = 'smile'; P.free = 1; }
    return P;
  }
  const HEAD = ['..000000..', '.00000000.', '0000000000', '0000000000', '0000000000', '0000000000', '0000000000', '0000000001', '0000000001', '.11111111.'];
  // side, back: the last row hair reaches there. fringe: the last row over the face, square by square. up: how far it rises
  const HAIR = {
    Short: { side: 4, back: 7, up: 1, fringe: '2323322323' }, Bob: { side: 9, back: 9, up: 1, fringe: '3333333333' }, Long: { side: 14, back: 15, up: 1, fringe: '3322112233' },
    Curls: { side: 6, back: 8, up: 2, wide: 1, fringe: '3233232332' }, Bun: { side: 3, back: 6, up: 1, fringe: '2211111122' }, Spikes: { side: 5, back: 7, up: 1, fringe: '3132313231' },
    Fringe: { side: 7, back: 8, up: 1, fringe: '3323342333' }, Curl: { side: 5, back: 8, up: 2, fringe: '2214521122' }, Locs: { side: 11, back: 12, up: 1, fringe: '4331111334', loc: 1 },
    Ponytail: { side: 3, back: 6, up: 1, fringe: '3221111122' }, Pigtails: { side: 4, back: 6, up: 1, fringe: '3322112233' }, 'Space buns': { side: 4, back: 6, up: 1, fringe: '3232332323' }, Mohawk: { side: -2, back: -2, up: 0, fringe: '0000000000' }, Afro: { side: 7, back: 9, up: 3, wide: 2, fringe: '2222222222' },
  };
  const FACE = [[1, 8], [3, 10], [6, 10], [9, 10], [99, 99], [0, 0], [0, 0], [0, 0]]; // the columns of the head where the face shows, for each way it can turn
  function hair(name, x, y, d, c) {
    const H = HAIR[name]; if (!H) return; const [f0, f1] = FACE[d], w = H.wide || 0;
    if (name === 'Bun') { box(x + 3, y - 4, 4, 3, c[0]); put(x + 4, y - 4, c[2]); box(x + 4, y - 5, 2, 1, c[0]); }
    if (name === 'Spikes') for (const [i, h] of [[0, 2], [2, 3], [4, 3], [6, 4], [8, 3], [9, 2]]) box(x + i, y - h, 1, h, c[0]);
    if (name === 'Ponytail') { const a = d === 1 || d === 2 || d === 3 ? x - 3 : x + 10; box(a, y, 3, 3, c[0]); box(a, y + 3, 2, 6, c[0]); box(a + 1, y + 3, 1, 5, c[1]); }
    if (name === 'Pigtails') for (const a of d === 2 ? [x - 2] : [x - 3, x + 10]) { box(a, y + 3, 3, 6, c[0]); box(a + 1, y + 9, 1, 1, c[0]); box(a + 1, y + 4, 1, 4, c[1]); }
    if (name === 'Space buns') for (const a of [x - 1, x + 7]) { box(a, y - 3, 4, 4, c[0]); put(a + 1, y - 2, c[2]); }
    if (name === 'Mohawk') { box(x + 3, y - 4, 4, d > 2 ? 11 : 6, c[0]); box(x + 4, y - 5, 2, 1, c[0]); box(x + 4, y - 3, 1, 4, c[2]); }
    if (name === 'Curl') { box(x + 5, y - 3, 3, 1, c[0]); put(x + 10, y - 1, c[0]); }
    for (let j = -H.up; j <= H.back; j++) for (let i = -1 - w; i <= 10 + w; i++) {
      const in1 = j < 0 ? (H.up > 1 && j === -H.up ? i > 2 && i < 7 : i > 1 - w && i < 8 + w) : j === 0 ? i > 0 - w && i < 9 + w : 1; if (!in1 || (w && (j < 0 || j > H.side - 1) && (i < 0 || i > 9))) continue;
      const face = i >= f0 && i <= f1, end = face ? +H.fringe[Math.max(0, Math.min(9, d === 1 ? i - 2 : i))] - (d > 1 ? 1 : 0) : d === 4 || d === 3 || i < f0 ? (d === 0 ? H.side : H.back) : H.side; if (j > end - (H.loc && !face && (i & 1) ? 1 : 0)) continue;
      const k = H.loc ? (i + 20) % 3 : (i * 2 + j + 40) % 7; put(x + i, y + j, H.loc ? (k === 0 ? c[1] : k === 1 && (j + i + 20) % 4 === 0 ? c[2] : c[0]) : name === 'Curls' ? c[(i + j + 40) % 3 === 0 ? 2 : (i * 2 + j + 40) % 5 === 0 ? 1 : 0] : k === 0 && j > 0 && j < 4 ? c[2] : k === 3 && j > 1 || j === end && j > 3 ? c[1] : c[0]);
    }
  }
  const PINK = pack([240, 128, 150]), RED = pack([224, 62, 84]);
  function hat(name, x, y, d, c) {
    if (name === 'Beanie') { box(x + 1, y - 2, 8, 1, c[0]); box(x, y - 1, 10, 2, c[0]); box(x, y + 1, 10, 1, c[1]); box(x + 4, y - 4, 2, 2, c[2]); }
    if (name === 'Cap') { box(x + 1, y - 2, 8, 1, c[0]); box(x, y - 1, 10, 2, c[0]); if (d < 3) box(d ? x + 6 : x - 1, y + 1, d ? 7 : 12, 1, c[1]); put(x + 4, y - 3, c[1]); }
    if (name === 'Cat ears') { art(x, y - 3, ['#..', '##.', '###'], c[0]); art(x + 7, y - 3, ['..#', '.##', '###'], c[0]); if (d < 3) { put(x + 1, y - 1, PINK); put(x + 8, y - 1, PINK); } }
    if (name === 'Bunny ears') for (const a of [x + 1, x + 6]) { box(a, y - 5, 3, 6, c[0]); if (d < 3) box(a + 1, y - 4, 1, 4, PINK); }
    if (name === 'Headphones') { box(x + 1, y - 2, 8, 1, c[1]); for (const a of [x - 1, x + 10]) box(a, y - 1, 1, 5, c[1]); for (const a of d === 2 ? [x + 3] : [x - 2, x + 10]) { box(a, y + 4, 2, 4, c[0]); put(a, y + 5, c[2]); } }
    if (name === 'Flower') { art(x + 7, y - 1, ['.#.', '###', '.#.'], c[0]); put(x + 8, y, GOLD); }
    if (name === 'Crown') { art(x + 1, y - 3, ['#..##..#', '########', '########'], c[0]); box(x + 1, y - 1, 8, 1, c[1]); put(x + 4, y - 2, c[2]); put(x + 5, y - 2, c[2]); }
    if (name === 'Halo') { box(x + 2, y - 5, 6, 1, GOLD); put(x + 1, y - 4, GOLD); put(x + 8, y - 4, GOLD); box(x + 2, y - 3, 6, 1, GOLD); }
  }
  // the little friend that follows along
  function friend(name, t, c, go) {
    const w = S(t * 6) > 0, y = go && S(t * 12) > 0 ? 22 : 23;
    if (name === 'Cat') { art(0, y, [w ? '#.....#.#' : '......#.#', w ? '#.....###' : '#.....###', '#....####', '#########', '.#######.', '.##...##.'], c[0]); put(6, y + 2, LINE); put(8, y + 2, LINE); for (const i of [2, 4]) put(i, y + 3, c[1]); }
    if (name === 'Dog') { art(0, y, ['.....###.', w ? '#...#####' : '....#####', '#...#####', '########.', '.#######.', '.##...##.'], c[0]); box(4, y + 1, 1, 3, c[1]); put(6, y + 1, LINE); put(8, y + 2, LINE); }
    if (name === 'Chick') { art(2, y + 1, ['.###.', '#####', '#####', '.###.'], c[0]); put(5, y + 2, LINE); box(7, y + 3, 1, 1, GOLD); if (w) put(2, y + 3, c[1]); }
    if (name === 'Snail') { art(1, y + 1, ['.###...', '#####.#', '#####.#', '.######'], c[0]); box(2, y + 2, 3, 1, c[1]); put(3, y + 3, c[1]); box(1, y + 5, 7, 1, c[2]); }
    if (name === 'Butterfly') { const a = 25 + Math.round(S(t * 1.3) * 2), b = 6 + Math.round(S(t * 2.1) * 3); art(a, b, S(t * 14) > 0 ? ['##.##', '#####', '.#.#.'] : ['.#.#.', '.###.', '.#.#.'], c[0]); box(a + 2, b, 1, 3, LINE); }
  }
  function render(look, a, t, d) {
    const L = { ...PLAIN, ...look }, P = pose(a === 'wave' && L.face === 'Pout' ? 'claws' : a, t), X = 16 + P.x, Y = P.y, B = 18 + Y, hx = X - 5, hy = 7 + Y + P.hy, sk = tone(L.skin), hr = tone(L.hairC), tp = tone(L.topC), lg = tone(L.legsC), cp = tone(L.capeC);
    const side = d === 2, away = d > 2, half = side ? 3 : 4, cami = L.top === 'Cami', sv = cami ? sk : tp, m = lum(nums(L.topC)) < 140 ? WHITE : LINE; main.fill(0); if (L.pal !== 'None') layer(() => friend(L.pal, t, tone(L.palC), a === 'walk'));
    const cape = () => layer(() => {
      if (L.cape === 'Wings') { const f = S(t * 5) > .3 ? 1 : 0; for (const s of side ? [-1] : [-1, 1]) [8, 8, 7, 6, 4].forEach((w, i) => { for (let k = 0; k < w; k++) put(X - (s < 0 ? 1 : 0) + s * (3 + k), B + i - f - (k > 4 ? 1 : 0), i % 2 || k === w - 1 ? cp[1] : cp[0]); }); return; }
      const wide = L.cape === 'Cloak' ? 1 : 0; for (let i = 0; i < (P.sit ? 6 : 10); i++) { const w = (side ? 2 : 4 + wide) + (i >> (side ? 2 : 1)), sw = Math.round(-P.wind * i * .15) - (side ? 2 : 0); for (let x = -w; x < w; x++) put(X + x + sw, B + i, (x + 40) % 4 === 0 && i > 2 ? cp[1] : cp[0]); }
    });
    const caped = /^(Cape|Cloak|Wings)$/.test(L.cape); if (caped && !away) cape();
    if (L.hair === 'Long' || L.hair === 'Locs') if (!away && !side) layer(() => box(hx, hy + 6, 10, HAIR[L.hair].side - 6, hr[1]));
    const arm = (s, q, far) => { // at rest it slopes away from the shoulder, raised it is a short line
      if (P.claws) return; const at = o => X + (s < 0 ? -1 - o : o), v = far ? [sv[1], sv[1]] : sv, h = far ? sk[1] : sk[0];
      if (q >= 1) { layer(() => { const x0 = at(half - 1), y0 = B + 1; for (let i = 0; i < 7; i++) { const x = Math.round(x0 + s * S(q) * i), y = Math.round(y0 + C(q) * i); box(Math.min(x, x - s), y, 2, 2, i > 4 ? h : v[0]); } }); return; }
      if (side) { layer(() => { for (let i = 0; i < 6; i++) box(X - 1 + Math.round(P.swing * i / 5), B + 1 + i, 2, 1, i > 3 ? h : v[0]); }, true); for (let i = 1; i < 5; i++) { const x = X - 2 + Math.round(P.swing * i / 5); main[(B + 1 + i) * G + x] = tp[1]; } return; }
      [[4], [4, 5], [4, 5, 6], [4, 5, 6], [5, 6], [5, 6]].forEach((r, i) => r.forEach(o => put(at(o - (far ? 1 : 0)), B + 1 + i, i > 3 ? h : o === 4 && i > 1 ? v[1] : v[0])));
    };
    const near = d === 1 ? -1 : 1, diag = d === 1 || d === 3, body = () => layer(() => {
      // legs, with the dark gap between them
      const bare = L.legs !== 'Pants', c = bare ? sk : lg, shoe = bare ? lg[1] : lg[0]; if (!P.sit) for (const [s, up] of [[-1, P.lL], [1, P.lR]]) { const x = side ? X - 2 + (s < 0 ? P.swing : -P.swing) : s < 0 ? X - 4 : X + 1; box(x, B + 7, 3, 5 - up, c[side && s < 0 ? 1 : 0]); box(s < 0 ? x + 2 : x, B + 7, 1, 4 - up, c[1]); if (L.legs === 'Shorts') box(x, B + 7, 3, 2, lg[0]); box(x + (side ? 1 : s < 0 ? -1 : 1), B + 11 - up, 3, 1, shoe); }
      box(X - half, B + 1, half * 2, 6, tp[0]); box(X - half + 1, B, half * 2 - 2, 1, tp[0]); box(X - half, B + 6, half * 2, 1, tp[1]);
      if (cami) { box(X - half + 1, B, half * 2 - 2, 1, sk[0]); box(X - half, B + 1, half * 2, 1, sk[0]); for (const o of side ? [0] : [-3, 2]) box(X + o, B, 1, 2, tp[0]); box(X - half, B + 5, half * 2, 1, sk[0]); if (!away) for (const [x, y] of side ? [[1, 3]] : [[-2, 3], [-1, 4], [0, 3], [2, 4], [2, 2]]) put(X + x, B + y, SILVER); }
      if (L.legs === 'Skirt') for (let y = 0; y < 3; y++) box(X - half - (y > 0), B + 6 + y, half * 2 + (y > 0) * 2, 1, lg[y === 2 ? 1 : 0]);
      if (L.legs === 'Long skirt') for (let y = 0; y < (P.sit ? 3 : 6); y++) { const w = half + (y > 0); for (let x = -w; x < w; x++) put(X + x, B + 6 + y, (x + y * 2 + 60) % 5 === 0 ? lg[2] : y % 2 ? lg[1] : lg[0]); }
      const g = d === 1 ? 1 : 0; if (!away && !side) { if (L.top === 'O') art(X - 2 + g, B + 2, ['.##.', '#..#', '#..#', '.##.'], m); if (L.top === 'II') art(X - 2 + g, B + 2, ['#..#', '#..#', '#..#', '#..#'], m); if (L.top === 'Heart') art(X - 2 + g, B + 2, ['#..#', '####', '.##.'], m); if (L.top === 'Star') art(X - 3 + g, B + 1, ['..#..', '#####', '.###.', '.#.#.'], m); if (L.neck === 'Pendant') { box(X - 1 + g, B + 1, 2, 1, SILVER); } }
      if (L.top === 'Overalls') { if (!away) box(X - half + 1, B + 3, half * 2 - 2, 4, lg[0]); box(X - half, B + 5, half * 2, 2, lg[0]); for (const o of side ? [0] : [-3, 2]) box(X + o, B, 1, 4, lg[1]); if (!away && !side) { put(X - 2, B + 3, GOLD); put(X + 1, B + 3, GOLD); } }
      if (L.top === 'Stripe') for (const y of [2, 4]) box(X - half, B + y, half * 2, 1, m);
      if (!side && !diag) for (const s of [-1, 1]) if ((s < 0 ? P.aL : P.aR) < 1) arm(s, 0);
      if (diag) arm(near, 0);
    });
    if (diag && P.aR < 1) layer(() => arm(-near, 0, true)); body();
    if (!P.sit && !side && !/kirt/.test(L.legs)) for (let y = 7; y < 11; y++) for (const o of [-1, 0]) if (B + y < G) main[(B + y) * G + X + o] = LINE;
    if (side && P.aR < 1) arm(1, 0);
    if (L.neck === 'Turtleneck') box2(X - 3, B - 1, 6, tp[1]);
    if (caped && away) cape();
    layer(() => {
      art(hx, hy, HEAD, sk); if (!side && !diag) for (const x of [-1, 10]) box(hx + x, hy + 6, 1, 2, x < 0 ? sk[0] : sk[1]); if (d === 1 || d === 2) box(hx + 10, hy + 6, 1, 2, sk[0]);
      if (side || diag) { const e = d === 1 ? 1 : d === 2 ? 4 : 7; put(hx + e, hy + 6, sk[1]); put(hx + e, hy + 7, sk[1]); put(hx + e + 1, hy + 5, sk[1]); }
      const line = lum(nums(L.skin)) < 60 ? WHITE : LINE, blush = pack(mix(nums(L.skin), [222, 92, 112], .38)), dom = L.mask !== 'None', E = d === 0 ? [2, 7] : d === 1 ? [4, 9] : d === 2 ? [8] : [], mid = d === 0 ? 4 : d === 1 ? 6 : 9;
      if (dom && E.length) { const k = tone(L.maskC); box(hx + (d === 0 ? 0 : d === 1 ? 2 : 5), hy + 4, d === 0 ? 10 : d === 1 ? 9 : 6, L.mask === 'Visor' ? 3 : 4, k[0]); if (L.mask === 'Visor') box(hx + E[0], hy + 5, 3, 1, k[2]); }
      for (const x of E) {
        if (L.mask !== 'Visor') { const c = L.eyeC ? pack(nums(L.eyeC)) : L.mask === 'Domino' ? (lum(nums(L.maskC)) < 140 ? WHITE : LINE) : line; const wide = x === E[0] && E[1] ? 1 : 0, z = hx + x + (d === 1 ? Math.min(0, P.see) : P.see), F = P.eyes === 'happy' || L.face === 'Happy' && P.eyes === 'open' ? 'Happy' : L.face;
          if (P.eyes === 'shut' || F === 'Wink' && x === E[1] && P.eyes === 'open') box(hx + x - wide, hy + 7, 2, 1, c);
          else if (F === 'Happy') { put(hx + x - 1, hy + 7, c); put(hx + x, hy + 6, c); put(hx + x + 1, hy + 7, c); }
          else if (P.eyes === 'low') box(hx + x, hy + 6, 1, 2, c);
          else if (F === 'Sparkle') { box(z - wide, hy + 5, 2, 3, c); put(z - wide + (P.see > 0 ? 1 : 0), hy + 5, c === WHITE ? LINE : WHITE); }
          else if (F === 'Sleepy') { box(hx + x - wide, hy + 6, 2, 1, c); put(hx + x, hy + 7, c); }
          else box(z, hy + 5, 1, 3, c); }
        const out = d === 2 ? 0 : x === E[0] ? -1 : 1; if (L.face === 'Serious') put(hx + x, hy + 9, pack(mix(nums(L.skin), [0, 0, 0], .7))); else if (L.face === 'Grin') put(hx + x + out, hy + 8, WHITE); else { put(hx + x + out, hy + 8, blush); if (d < 2) put(hx + x, hy + 8, blush); }
      }
      if (d < 2) { if (L.face === 'Pout') put(hx + mid, hy + 7, GOLD);
        if (P.mouth === 'open') box(hx + mid, hy + 8, 2, 1, LINE); else if (L.face === 'Pout') box(hx + mid, hy + 8, 2, 1, pack(mix(nums(L.skin), [226, 80, 110], .7))); else if (L.face === 'Grin') box(hx + mid, hy + 8, 2, 1, LINE); else if (P.mouth === 'sad') box(hx + mid, hy + 9, 2, 1, line); else if (P.eyes === 'happy' || L.face === 'Happy') { box(hx + mid, hy + 8, 2, 1, LINE); box(hx + mid, hy + 9, 2, 1, RED); } else if (P.mouth === 'smile' || /Smile|Sparkle|Wink/.test(L.face)) box(hx + mid, hy + 8, 2, 1, line); }
      hair(L.hair, hx, hy, d, hr);
    });
    if (L.hat !== 'None') layer(() => hat(L.hat, hx, hy, d, tone(L.hatC)));
    if (L.cape === 'Scarf') layer(() => { box(X - 4, B - 1, 8, 2, cp[0]); box(X - 3, B, 6, 1, cp[1]); for (let i = 0; i < 5; i++) box(X - 5 - (P.wind > 0 ? i : 0), B + 1 + (P.wind > 0 ? 0 : i), 2, 1, cp[i % 3 === 2 ? 2 : 0]); });
    if (P.aL >= 1) arm(-1, P.aL); if (P.aR >= 1) arm(1, P.aR);
    // both hands up like claws, each nail its own pastel
    if (P.claws) for (const s of [-1, 1]) layer(() => { const at = o => X + (s < 0 ? -1 - o : o), y = B - 6 + (P.claws - 1), bx = (o, y, w, h, c) => { for (let i = 0; i < w; i++) box(at(o + i), y, 1, h, c); }; bx(3, B + 1, 6, 2, sk[0]); bx(3, B + 2, 5, 1, sk[1]); bx(8, y + 2, 2, B + 1 - y, sk[0]); bx(7, y, 4, 3, sk[0]); [7, 8, 9, 10].forEach((o, i) => put(at(o), y - (i % 3 ? 2 : 1), NAILS[(i + (s > 0 ? 3 : 0)) % 5])); bx(8, y - 1, 2, 1, sk[0]); });
    const q = P.aR, x = q >= 1 ? Math.round(X + 3 + S(q) * 7) : side ? X + P.swing : X + 5, z = q >= 1 ? Math.round(B + 1 + C(q) * 7) : B + 6, hold = P.free || P.claws || away ? 'None' : L.prop, dark = tone('#3a3a46');
    if (hold !== 'None') layer(() => {
      if (hold === 'Brush') { box(x + 1, z - 5, 1, 7, pack([176, 122, 66])); box(x, z - 7, 3, 2, cp[0]); }
      if (hold === 'Pan') { box(x, z, 2, 1, dark[2]); box(x + 2, z, 5, 2, dark[0]); box(x + 3, z - 1, 3, 1, WHITE); put(x + 4, z - 1, GOLD); }
      if (hold === 'Mic') { box(x, z - 1, 1, 3, dark[0]); box(x - 1, z - 4, 3, 3, pack([176, 182, 196])); }
      if (hold === 'Balloon') { box(x + 1, z - 8, 1, 9, WHITE); art(x - 1, z - 14, ['.###.', '#####', '#####', '#####', '.###.'], RED); put(x, z - 13, WHITE); }
      if (hold === 'Camera') { box(x - 1, z - 2, 6, 4, dark[0]); box(x + 1, z - 1, 2, 2, pack([127, 183, 224])); put(x, z - 3, dark[2]); }
    });
    if (P.food) layer(() => { box(x, z - 2, 3, 3, pack([220, 58, 48])); put(x, z - 2, WHITE); put(x + 1, z - 3, pack([70, 140, 60])); });
    if (P.lute) layer(() => { const g = tone('#d98a2b'); box(X - 5, B + 3, 6, 4, g[0]); box(X - 4, B + 2, 4, 1, g[0]); box(X - 3, B + 4, 2, 2, LINE); box(X + 1, B + 3, 5, 1, dark[0]); });
    if (P.book) layer(() => { box(X - 5, B + 2, 10, 4, WHITE); box(X, B + 2, 1, 4, dark[2]); for (const o of [-4, 2]) { box(X + o, B + 3, 2, 1, dark[2]); } });
    const drift = (n, c, rows, sp = .4) => layer(() => { for (let i = 0; i < n; i++) { const u = (t * sp + i / n) % 1; art(Math.round(X - 1 + (i % 2 ? 9 : -11) + S(i * 3 + t * 2) * 2), Math.round(15 - u * 14), rows, Array.isArray(c) ? c[i % c.length] : c); } });
    if (P.heart) drift(4, [RED, PINK], ['#.#', '###', '.#.'], .55); if (P.note) drift(3, WHITE, ['.##', '.#.', '##.']); if (P.dab) drift(4, P.dab.map(h => pack(nums(h))), ['##', '##']); if (P.steam) drift(3, WHITE, ['.#', '#.', '.#']); if (P.star) drift(3, GOLD, ['.#.', '###', '.#.'], .25);
    if (P.drip) layer(() => { for (let i = 0; i < 4; i++) { const u = (t * .9 + i / 4) % 1; put(X + 11 + i % 2, B + 1 + u * 9, pack([120, 196, 240])); } });
    if (P.bub) layer(() => { for (let i = 0; i < 8; i++) { const u = (t * .5 + i / 8) % 1; box(16 + S(i * 2.3 + t) * 12, 29 - u * 27, 1 + i % 2, 1 + i % 2, pack([196, 236, 255])); } }, true);
    if (P.z) layer(() => { for (let i = 0; i < 2; i++) { const u = (t * .3 + i / 2) % 1; art(Math.round(X + 8 + u * 3), Math.round(10 - u * 8), ['###', '.#.', '###'], WHITE); } }, true);
  }
  function box2(x, y, w, c) { for (let i = 0; i < w; i++) main[y * G + x + i] = c; }
  const small = document.createElement('canvas'); small.width = small.height = G; const sx = small.getContext('2d'), im = sx.createImageData(G, G), im32 = new Uint32Array(im.data.buffer);
  const cv = document.createElement('canvas'); cv.width = cv.height = N; const cx = cv.getContext('2d'); cx.imageSmoothingEnabled = false;
  // returns a shared N by N canvas: copy it before drawing the next one. rim adds a white line outside the dark one, for black grounds
  function draw(look, anim = 'idle', t = 1, dir = 0, rim) {
    const flip = dir > 4; render(look, anim, Math.floor(t * 12) / 12, flip ? 8 - dir : dir); if (rim) for (const i of edge(main, [])) main[i] = WHITE; im32.set(main); sx.putImageData(im, 0, 0);
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, N, N); if (flip) cx.setTransform(-1, 0, 0, 1, N, 0); cx.drawImage(small, 0, 0, N, N); return cv;
  }
  const shots = {};
  function portrait(look) {
    const k = JSON.stringify(look); if (shots[k]) return shots[k]; const c = document.createElement('canvas'); c.width = c.height = 200; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.fillStyle = '#fff'; x.fillRect(0, 0, 200, 200);
    x.drawImage(draw({ ...look, pal: 'None' }, 'idle', 1.6), 12, 8, 40, 40, 0, 0, 200, 200); return shots[k] = c.toDataURL();
  }
  return { PARTS, LOCKS, PLAIN, draw, portrait, N, look(v) { gaze = v; } };
})();
