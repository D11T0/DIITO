/* The DIITO: a little person about 28 squares wide and 46 tall on a 64 by 64 grid. Everything is shaded in five tones instead of outlined:
   a layer drawn over another leaves a soft shadow, and the edge pixels turn a little toward the ground they stand on.
   What tells people apart is hair, clothes and a dot or two. It can face eight ways: 0 is toward you, 2 is right, 4 is away, 6 is left. */
const Sprite = (() => {
  const PARTS = { hair: ['None', 'Short', 'Bob', 'Long', 'Curls', 'Bun', 'Spikes', 'Fringe', 'Curl', 'Locs', 'Ponytail', 'Pigtails', 'Space buns', 'Mohawk', 'Afro'], hat: ['None', 'Beanie', 'Cap', 'Cat ears', 'Bunny ears', 'Headphones', 'Flower', 'Crown', 'Halo'], face: ['Calm', 'Happy', 'Sparkle', 'Smile', 'Wink', 'Sleepy', 'Serious', 'Grin', 'Pout'], top: ['Plain', 'O', 'II', 'Stripe', 'Heart', 'Star', 'Overalls', 'Cami'], neck: ['None', 'Turtleneck', 'Pendant'], legs: ['Pants', 'Shorts', 'Skirt', 'Long skirt'], cape: ['None', 'Cape', 'Cloak', 'Scarf', 'Wings'], mask: ['None', 'Domino', 'Visor'], prop: ['None', 'Brush', 'Pan', 'Mic', 'Camera', 'Balloon'], pal: ['None', 'Cat', 'Dog', 'Chick', 'Snail', 'Butterfly'] };
  const LOCKS = { 'mask:Visor': 15, 'cape:Scarf': 25, 'hair:Spikes': 40, 'pal:Butterfly': 50, 'prop:Camera': 60, 'hat:Crown': 80, 'cape:Wings': 100, 'hat:Halo': 150 };
  const PLAIN = { v: 8, skin: '#ffffff', face: 'Calm', hair: 'None', hairC: '#1c1a22', top: 'Plain', topC: '#ffffff', neck: 'None', legs: 'Pants', legsC: '#ffffff', cape: 'None', capeC: '#1c1a22', mask: 'None', maskC: '#1c1a22', prop: 'None', eyeC: '', hat: 'None', hatC: '#e8542f', pal: 'None', palC: '#f0a040' }; // no eye color means one that shows up against the face or mask
  const N = 64, main = new Uint32Array(N * N), lay = new Uint32Array(N * N), S = Math.sin, C = Math.cos, abs = Math.abs, max = Math.max, min = Math.min;
  const nums = h => { const n = parseInt(/^#[0-9a-f]{6}$/i.test(h) ? h.slice(1) : '888888', 16); return [n >> 16, n >> 8 & 255, n & 255]; };
  const pack = c => (255 << 24 | c[2] << 16 | c[1] << 8 | c[0]) >>> 0, un = v => [v & 255, v >> 8 & 255, v >> 16 & 255], lum = c => c[0] * .3 + c[1] * .59 + c[2] * .11, mix = (c, t, k) => c.map((v, i) => Math.round(v + (t[i] - v) * k));
  const hex = h => pack(nums(h)), WHITE = hex('#ffffff'), INK = hex('#211c2e'), GOLD = hex('#f3be46'), SILVER = hex('#e4e2f0'), PINK = hex('#f590a4'), RED = hex('#e2475f'), tones = {};
  // deep, shade, base, light, shine. Shadows lean violet and lights lean warm. Near-black is lifted so its folds still show
  const tone = h => { if (tones[h]) return tones[h]; let c = nums(h); if (lum(c) < 46) c = mix(c, [78, 74, 104], .5 - lum(c) / 200); const w = lum(c) > 205; return tones[h] = [mix(c, [44, 24, 78], w ? .36 : .52), mix(c, [58, 34, 96], w ? .17 : .28), c, mix(c, [255, 246, 214], .26), mix(c, [255, 252, 238], lum(c) < 120 ? .36 : .6)].map(pack); };
  const put = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (c && x >= 0 && y >= 0 && x < N && y < N) lay[y * N + x] = c; };
  const box = (x, y, w, h, c) => { x = Math.round(x); y = Math.round(y); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(x + i, y + j, c); };
  const art = (x, y, rows, c) => rows.forEach((r, j) => [...r].forEach((q, i) => q !== '.' && put(Math.round(x) + i, Math.round(y) + j, Array.isArray(c) ? c[+q || 0] : c)));
  // light falls from the upper left
  const lit = (T, u, v = 0) => T[u + v * .7 > .95 ? 0 : u + v * .6 > .5 ? 1 : u + v * .5 < -.62 ? 3 : 2];
  function oval(cx, cy, rx, ry, c, p = 2.2) { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const u = (x - cx) / rx, v = (y - cy) / ry; if (abs(u) ** p + abs(v) ** p <= 1) put(x, y, typeof c === 'function' ? c(u, v, x, y) : Array.isArray(c) ? lit(c, u, v) : c); } }
  // a line with thickness, a = 0 hangs down and grows toward the right. w can taper to w2. c is five tones or a picker by how far along it is
  function limb(x, y, a, len, w, c, w2 = w) { const dx = S(a), dy = C(a); for (let i = 0; i <= len; i += .4) { const h = (w + (w2 - w) * i / len) / 2, T = typeof c === 'function' ? c(i / len) : c; for (let k = -h; k <= h; k += .4) { const side = k * dy > h * .35 ? 1 : k * dy < -h * .45 ? 3 : 2; put(x + dx * i + dy * k, y + dy * i - dx * k, Array.isArray(T) ? T[side] : T); } } return [x + dx * len, y + dy * len]; }
  const shadow = c => pack(mix(un(c), [40, 20, 70], .3));
  function layer(fn, flat) {
    lay.fill(0); fn(); if (!flat) for (let i = N; i < N * N - N; i++) if (!lay[i] && main[i] && (lay[i - N] || lay[i - 1] || lay[i + 1])) main[i] = shadow(main[i]);
    for (let i = 0; i < lay.length; i++) if (lay[i]) main[i] = lay[i];
  }
  const NAILS = ['#c9a2f2', '#8fc4f5', '#a4e0a8', '#f7e27a', '#f59aa8'].map(hex); let gaze = null; // -1 left, 0 ahead, 1 right: where the eyes go when a finger is near

  /* aL, aR: arm angle out from the body, at rest below 1. eL, eR: how much the elbow bends. lL, lR: leg lift. swing: arms and legs seen from the side. sway: hair and cloth trailing behind. */
  function pose(a, t) {
    const b = S(t * 2.3), P = { x: 0, y: 0, by: b * .45, hy: .5 + S(t * 2.3 - .5) * .7, aL: .24 + b * .03, aR: .24 + b * .03, eL: -.16, eR: -.16, lL: 0, lR: 0, swing: 0, eyes: t % 3.7 < .13 ? 'shut' : 'open', mouth: '', wind: 0, sway: S(t * 1.6) * .8, lean: 0, see: gaze ?? (t % 6.1 < .9 ? -1 : t % 6.1 > 3 && t % 6.1 < 3.9 ? 1 : 0) }, arms = (l, r = l) => { P.aL = l; P.aR = r; };
    if (a === 'glad') { P.mouth = 'smile'; P.lean = S(t * 1.7) * .8; const u = t % 7; if (u < .5) P.y = -4 * S(u / .5 * Math.PI); }
    if (a === 'walk') { const s = S(t * 9); P.swing = s; P.lL = max(0, s) * 3.2; P.lR = max(0, -s) * 3.2; P.y = -abs(C(t * 9)) * 1.7; P.hy = S(t * 18 + 1) * .5; P.aL = .22 - s * .1; P.aR = .22 + s * .1; P.wind = 1; P.sway = -1.4 + S(t * 18) * .5; }
    if (a === 'low') { P.hy = 2 + b * .3; P.eyes = 'low'; P.mouth = 'sad'; arms(.08); }
    if (a === 'wave') { P.aR = 2.35 + S(t * 9) * .12; P.eR = .35 + S(t * 9) * .45; P.mouth = 'open'; P.lean = 1; }
    if (a === 'claws') { arms(1.9 + S(t * 8) * .14); P.eL = P.eR = 1; P.claws = 1; }
    if (a === 'jump') { const u = abs(S(t * 5)); P.y = -7 * u; arms(.5 + u * 1.8); P.eL = P.eR = .2; P.mouth = 'open'; P.eyes = 'happy'; P.lL = P.lR = u * 1.6; P.sway = 1 - u * 2; }
    if (a === 'eat') { const u = .5 + .5 * S(t * 7); P.aR = .9 + u * .35; P.eR = 1.7; P.food = 1; P.mouth = u > .5 ? 'open' : 'smile'; P.free = 1; }
    if (a === 'sleep') { P.sit = 1; P.hy = 1 + b * .9; P.eyes = 'shut'; P.z = 1; P.free = 1; P.lean = 1.5; }
    if (a === 'wash') { const s = S(t * 12) * .25; P.aL = 2.2 + s; P.aR = 2.2 - s; P.eL = P.eR = .9; P.bub = 1; P.free = 1; P.eyes = 'happy'; P.mouth = 'smile'; }
    if (a === 'danceA') { const s = S(t * 6.5); P.x = s * 3; P.y = -abs(C(t * 6.5)) * 2.4; P.aL = 1.5 + s * .9; P.aR = 1.5 - s * .9; P.eL = .5; P.eR = .5; P.lL = max(0, s) * 3; P.lR = max(0, -s) * 3; P.free = 1; P.eyes = 'happy'; P.mouth = 'open'; P.sway = -s * 2; P.lean = s * 1.6; }
    if (a === 'love') { P.eyes = 'happy'; P.mouth = 'open'; P.heart = 1; P.lean = S(t * 5) * 1.6; P.x = S(t * 5); arms(.62); P.eL = P.eR = -1.5; P.free = 1; }
    if (a === 'paint') { P.aR = 1.75 + S(t * 5) * .4; P.eR = .2 + C(t * 5) * .3; P.dab = 1; P.lean = S(t * 2.5); P.brush = 1; P.free = 1; }
    if (a === 'strum') { P.aR = .75; P.eR = -1.7 + S(t * 12) * .2; P.aL = .9; P.eL = .5; P.lean = S(t * 3) * 1.6; P.x = S(t * 3); P.eyes = 'happy'; P.mouth = 'smile'; P.note = 1; P.lute = 1; P.free = 1; }
    if (a === 'cook') { P.aR = 1.2 + S(t * 7) * .16; P.eR = .25; P.steam = 1; P.free = 1; }
    if (a === 'read') { P.sit = 1; P.hy = 2; P.book = 1; P.eyes = t % 5 < .25 ? 'shut' : 'low'; P.free = 1; }
    if (a === 'watch') { P.sit = 1; P.free = 1; }
    if (a === 'type') { const s = S(t * 14) * .14; P.aL = 1 + s; P.aR = 1 - s; P.eL = P.eR = .4; P.hy = 1.4; P.free = 1; }
    if (a === 'water') { P.aR = 1.25 + b * .08; P.eR = .2; P.drip = 1; P.free = 1; }
    if (a === 'dream') { P.lean = S(t * 1.2) * 1.4; P.star = 1; P.mouth = 'smile'; P.free = 1; }
    return P;
  }

  /* Hair is worked out square by square. v, w: how far it stands off the head on top and at the sides. fr: the fringe over the face as [height, depth, how many points, slope].
     sl, bl: how far down it reaches beside the face and at the back. back: it also hangs behind the shoulders. */
  const HAIR = {
    Short: { v: 2, w: 1.4, fr: [-3, 3.6, 2.5, 2], sl: 3.5, bl: 6, tuft: [[-8, -7, 5, -2.1], [3, -11, 5, 2.4], [10, 1, 4, .9]] }, Bob: { v: 2, w: 2, fr: [-1.6, 1, 6, 0], sl: 10, bl: 10 }, Long: { v: 2, w: 1.8, fr: [-3.5, 3.6, 1.6, 0], sl: 12, bl: 26, back: 1 },
    Curls: { v: 3.6, w: 3, curl: 1, fr: [-2.5, 2.4, 4, 1], sl: 6, bl: 8 }, Bun: { v: 1.4, w: .9, fr: [-5, 2.6, 1, 0], sl: 2, bl: 5 }, Spikes: { v: 1.8, w: 1.4, fr: [-2, 5, 3.5, 0], sl: 3, bl: 6, tuft: [[-9, -5, 7, -2], [-6, -9, 8, -2.6], [-1, -10, 8, 3.1], [4, -10, 8, 2.7], [8, -6, 7, 2.1]] },
    Fringe: { v: 2.2, w: 1.7, fr: [-.8, 3, 3.5, 1], sl: 7, bl: 8, tuft: [[-10, 3, 4, -.6], [10, 4, 4, .6]] }, Curl: { v: 2.8, w: 1.3, fr: [-4.5, 3.4, 2, 2], sl: 3.5, bl: 7, tuft: [[5, -11, 5, 2.2], [9, -4, 5, 1.6]] }, Locs: { v: 1.9, w: 1.8, loc: 1, fr: [-4.5, 2, 1, 0], sl: 14, bl: 24, back: 1 },
    Ponytail: { v: 1.5, w: 1, fr: [-3, 4, 2, 2], sl: 5, bl: 5, tuft: [[-8, -7, 5, -2.2]] }, Pigtails: { v: 1.6, w: 1.1, fr: [-3, 3, 2, 0], sl: 4, bl: 5 }, 'Space buns': { v: 1.6, w: 1.2, fr: [-2.5, 2, 4, 0], sl: 5, bl: 6 }, Mohawk: { hawk: 1 }, Afro: { v: 6, w: 5.4, curl: 1, fr: [-4.5, 1.4, 3, 0], sl: 7, bl: 9 },
  };
  const tri = q => abs((q % 1 + 1) % 1 * 2 - 1);
  const strand = (H, T, dx, dy) => { // which tone a hair takes: long soft bands, a band of light over the crown, darker toward the tips
    if (H.curl) { const q = S(dx * 1.25 + S(dy * .9) * 1.4) + C(dy * 1.35 + S(dx * .8)); return T[q > 1.1 ? (dy < 0 ? 4 : 3) : q > -.2 ? 2 : q > -1.1 ? 1 : 0]; }
    if (H.loc) { const q = ((dx + S(dy * .35) * .5) % 3 + 3) % 3; return T[q < .9 ? 0 : (dy + Math.floor(dx / 3) * 2 + 60) % 5 < 1 ? 3 : q < 2 ? 2 : 1]; }
    const s = S(dx * 1.05 + S(dy * .22) * 1.2) * .6 + S(dx * 2.3 + 1) * .3, l = .2 - dx * .05 - dy * .034 + s * .42; if (abs(dy + 6.2 - dx * dx * .045) < 1.1 && dx > -8 && dx < 6 && s > -.45) return T[4]; return T[l > .5 ? 3 : l > -.08 ? 2 : l > -.55 ? 1 : 0];
  };
  function hair(name, X, Y, d, T, P) {
    const H = HAIR[name]; if (!H) return; const f = d === 1 || d === 2;
    if (H.hawk) { for (let k = -5; k <= (d > 2 ? 9 : 4); k++) limb(X + (d === 2 ? k * 1.1 : f ? k * .4 : 0), Y - 8 + (d > 2 ? k + 4 : abs(k) * .3), Math.PI - (d === 2 ? k * .1 : 0) + P.sway * .06, d > 2 ? 6 : 8 - abs(k) * .4, d === 2 ? 3 : 5, T, 1.5); return; }
    if (name === 'Bun') oval(X - (f ? 3 : 0), Y - 14, 4.5, 4, T); if (name === 'Space buns') for (const s of [-1, 1]) oval(X + s * 8, Y - 13, 4.6, 4.4, T);
    if (name === 'Ponytail') { const s = d && d < 4 ? -1 : 1, x = X + s * (d === 4 ? 2 : 10), k = d === 4 ? P.sway * .1 : s * (.35 + P.sway * s * .09); limb(x, Y - 6, k + s * .5, 7, 5, T, 6); limb(x + s * 3, Y - 2, k, 17, 6, T, 1.5); }
    if (name === 'Pigtails') for (const s of d === 2 ? [-1] : [-1, 1]) { const x = X + s * (d === 2 ? 8 : 11); oval(x, Y + 1, 2, 2, RED); limb(x + s, Y + 3, s * .22 + P.sway * .08, 14, 6, T, 1.5); }
    for (const [x, y, n, a] of H.tuft || []) limb(X + x, Y + y, a + P.sway * .05, n, 4, T, .8);
    const L = [-8, -4.5, .5, 9, 99][d], R = d === 0 ? 8 : 40, [fb, fa, fn, fs] = H.fr;
    for (let dy = -10 - Math.ceil(H.v); dy <= max(H.sl, d > 1 ? H.bl : 0) + 2; dy++) for (let dx = -18; dx <= 18; dx++) {
      const rx = 10 + H.w, ry = 10.5 + H.v, u = dx / rx, v = (dy + .5) / ry, bend = dy > 4 ? P.sway * (dy - 4) * .05 : 0, X1 = dx - bend, tip = abs(((dx * 2 + 41) % 5) - 2) * .9;
      const cap = dy <= 2 ? abs(u) ** 2.3 + abs(v) ** 2.3 <= 1 : abs(X1) <= rx - max(0, dy - 9) * .1; if (!cap) continue;
      const side = d === 0 ? abs(dx) >= 7.4 : dx < L; if (dy > 2 && !side && d < 4) continue; if (dy > (d > 2 || (f && dx < L - (d === 1 ? 2 : 0)) ? H.bl : H.sl) - tip * (H.curl ? .4 : 1)) continue;
      if (dx > L && dx < R && dy > -9) { const q = (dx - L) / (d === 0 ? 16 : 14), e = fb + fa * (tri(q * fn + .25) - .5) + fs * (q - .5); if (dy > e) continue; put(X + dx, Y + dy, dy > e - 1.2 ? T[1] : strand(H, T, dx, dy)); continue; }
      put(X + dx, Y + dy, strand(H, T, X1, dy));
    }
    if (name === 'Curl' && d < 3) { const x = X + (d ? 5 : 1); limb(x, Y - 8, .5, 4, 2.6, T); limb(x + 2, Y - 5, -.7, 3.4, 2.2, T, 1); }
  }
  function behind(name, X, Y, T, P) { const H = HAIR[name]; if (!H || !H.back) return; for (let dy = 2; dy < H.bl; dy++) { const w = 11 + H.w * .5 - max(0, dy - 16) * .25, b = P.sway * dy * .05; for (let dx = -Math.floor(w); dx <= w; dx++) if (dy < H.bl - abs(((dx * 2 + 41) % 5) - 2) * 1.1) put(X + dx + b, Y + dy, H.loc ? strand(H, [T[0], T[0], T[1], T[2], T[2]], dx, dy) : T[S(dx * 1.05 + S(dy * .2)) > .2 ? 1 : 0]); } }

  function hat(name, X, Y, d, T, P) {
    const dome = top => oval(X, Y - 3, 12, top, (u, v) => v > -.02 ? 0 : lit(T, u, v), 2.3), ear = f => { for (const s of [-1, 1]) f(X + s * (d === 2 ? s > 0 ? 5 : 3 : 7), s); };
    if (name === 'Beanie') { oval(X, Y - 16, 3, 2.8, [T[1], T[2], T[3], T[4], T[4]]); dome(11.5); for (let x = -12; x <= 12; x++) box(X + x, Y - 5, 1, 3, T[(x + 40) % 3 ? 1 : 0]); }
    if (name === 'Cap') { dome(11); put(X, Y - 14, T[0]); put(X + 1, Y - 14, T[0]); if (d < 3) oval(X + [0, 7, 10][d], Y - 3, d ? 9 : 11, 2, (u, v) => T[v < -.2 ? 1 : 0]); else box(X - 5, Y - 4, 10, 1, T[0]); }
    if (name === 'Cat ears') ear((x, s) => { for (let j = 0; j < 8; j++) for (let i = -j * .5; i <= j * .5; i++) put(x + s * (1.5 - j * .2) + i, Y - 17 + j, d < 3 && j > 3 && abs(i) < j * .5 - 1.4 ? PINK : T[i > j * .2 ? 1 : 2]); });
    if (name === 'Bunny ears') ear((x, s) => { const a = Math.PI + s * -.16 - P.sway * .05 * s, e = limb(x - s * 2, Y - 9, a, 11, 5, T, 3.4); if (d < 3) limb(x - s * 2, Y - 11, a, 7, 1.6, PINK, 1); return e; });
    if (name === 'Headphones') { for (let a = -1.62; a <= 1.62; a += .04) { put(X + S(a) * 12.4, Y - C(a) * 13, T[1]); put(X + S(a) * 11.6, Y - C(a) * 12.2, T[2]); } if (d === 2) oval(X - 1, Y + 2, 3.6, 4.4, T); else for (const s of [-1, 1]) oval(X + s * 12, Y + 2, 2.6, 4.4, T); }
    if (name === 'Flower') { for (let k = 0; k < 5; k++) oval(X + 8 + S(k * 1.257) * 2.7, Y - 8 - C(k * 1.257) * 2.7, 1.8, 1.8, T, 2); oval(X + 8, Y - 8, 1.4, 1.4, GOLD, 2); }
    if (name === 'Crown') { for (let x = -7; x <= 7; x++) { const h = 4 + tri(x / 7 + .5) * 4.5; box(X + x, Y - 9 - h, 1, h, T[x > 4 ? 1 : x < -4 ? 3 : 2]); } box(X - 7, Y - 10, 15, 1, T[0]); for (const x of [-4, 0, 4]) box(X + x, Y - 12, 1, 2, WHITE); }
    if (name === 'Halo') { const y = Y - 18 + S(P.t * 2) * .7; for (let a = 0; a < 6.3; a += .05) { put(X + S(a) * 7.5, y + C(a) * 2.2, C(a) > 0 ? GOLD : hex('#ffe49a')); } }
  }
  // the little friend that follows along
  function friend(name, t, T, go) {
    const hop = go ? abs(S(t * 9)) * 1.5 : 0, br = S(t * 2.6) * .3, w = S(t * 5), leg = (x, k) => limb(x, 57 - hop, go ? S(t * 9 + k) * .5 : 0, 3.4, 2, [T[1], T[1], T[1], T[2]]), eye = (x, y) => box(x, t % 4.3 < .13 ? y + 1 : y, 1, t % 4.3 < .13 ? 1 : 2, INK);
    if (name === 'Cat' || name === 'Dog') {
      const cat = name === 'Cat', hx = 14, hy = 49 - hop + br; limb(4, 55 - hop, Math.PI + (cat ? -.35 : -.7) + w * (cat ? .3 : .5), cat ? 9 : 6, 2.4, T, 1.4); leg(5, 0); leg(12, 2); oval(9, 55 - hop, 6.4, 3.8, T); leg(7, 3.1); leg(14, 5); if (cat) for (const x of [6, 9]) box(x, 52 - hop, 1, 2, T[0]);
      if (cat) for (const s of [-1, 1]) for (let j = 0; j < 4; j++) for (let i = 0; i <= j; i++) put(hx + s * 2.6 + (i - j / 2), hy - 6 + j, T[s > 0 ? 1 : 2]); oval(hx, hy, 4.7, 4, T); if (!cat) { limb(hx - 3.4, hy - 2, -.2 + w * .1, 5, 3, [T[0], T[0], T[1], T[1]], 2); oval(hx + 2.5, hy + 1.6, 2.4, 1.7, [T[2], T[3], T[4], T[4], T[4]]); }
      eye(hx - 1, hy - 1); eye(hx + 3, hy - 1); put(hx + (cat ? 1 : 4), hy + 1, cat ? PINK : INK);
    }
    if (name === 'Chick') { const y = 55 - hop; limb(8, y + 3, 0, 3, 1, GOLD); limb(11, y + 3, 0, 3, 1, GOLD); oval(9, y, 5, 4.4, T); oval(12, y - 5 + br, 3.6, 3.4, T); limb(6, y - 1, -.9 + w * .12, 4, 3, [T[0], T[0], T[1], T[1]], 1); eye(13, y - 6 + br); box(16, y - 4 + br, 2, 1, GOLD); }
    if (name === 'Snail') { const s = go ? w : w * .3; limb(3, 60, 1.571, 14 + s, 2.4, [T[3], T[3], T[4], T[4]]); limb(15 + s, 60, 2.9, 5, 2.4, [T[3], T[3], T[4], T[4]]); put(16 + s, 53, INK); oval(8, 55, 5, 4.8, T); for (let a = 0; a < 9; a += .2) put(8 + S(a) * a * .36, 55 + C(a) * a * .36, T[0]); }
    if (name === 'Butterfly') { const x = 52 + S(t * 1.1) * 4, y = 14 + S(t * 1.9) * 5, f = .25 + .75 * abs(S(t * 9)); for (const s of [-1, 1]) { oval(x + s * 3.2 * f, y - 2, 3.4 * f, 3, T); oval(x + s * 2.6 * f, y + 2.4, 2.6 * f, 2.2, [T[0], T[0], T[1], T[2], T[2]]); } box(x, y - 3, 1, 7, INK); }
  }

  // still: keeps the head and body on whole squares and leaves blinking to whoever asks, so a loop of a few drawings runs without a jump. 'shut' is a blink
  function render(look, a, t, d, dark, still) {
    const L = { ...PLAIN, ...look }, P = pose(a === 'wave' && L.face === 'Pout' ? 'claws' : a, t); P.t = t; if (still) { for (const k of ['x', 'y', 'lean']) P[k] = Math.round(P[k]); P.by = Math.round(P.by * .5) * 2; P.hy = Math.round(P.hy); P.see = 0; if (P.eyes === 'open' || a !== 'sleep' && P.eyes === 'shut') P.eyes = still === 'shut' ? 'shut' : 'open'; if (a === 'idle') P.sway = S(t * 2.3) * .8; } const sit = P.sit ? 8 : 0, X = 32 + P.x, B = 39 + P.y + P.by * .5 + sit, F = 61 + P.y, HX = X + P.lean, HY = B - 11 + P.hy;
    const sk = tone(L.skin), hr = tone(L.hairC), tp = tone(L.topC), lg = tone(L.legsC), cp = tone(L.capeC), side = d === 2, away = d > 2, f = d === 1 || side, cami = L.top === 'Cami', mark = lum(nums(L.topC)) < 140 ? WHITE : INK, sleeve = cami ? sk : tp; main.fill(0);
    if (L.pal !== 'None') layer(() => friend(L.pal, t, tone(L.palC), a === 'walk'));
    const cape = () => layer(() => {
      if (L.cape === 'Wings') { const k = S(t * 3.2) * .16; for (const s of side ? [-1] : [-1, 1]) for (let i = 4; i >= 0; i--) limb(X + s * 2, B + 3, s * (2.15 - i * .3 + k * (1 - i * .15)), 19 - i * 2.4, 4.4, i % 2 ? [cp[0], cp[1], cp[2], cp[2]] : cp, 2); return; }
      const n = P.sit ? 13 : L.cape === 'Cloak' ? 21 : 18, w0 = side ? 3.5 : 6; for (let i = 0; i < n; i++) { const w = w0 + i * (side ? .16 : .26) + (L.cape === 'Cloak' ? 1.4 : 0), m = X + (side ? -2 - i * .12 : 0) + P.sway * i * .09 - (side ? P.wind * i * .3 : 0); for (let x = -w; x <= w; x++) { const q = S(x * .95 + S(i * .16 + t * 2) * .8); put(m + x, B + i, cp[i > n - 2 ? 0 : q > .6 ? 3 : q > -.25 ? 2 : q > -.8 ? 1 : 0]); } }
    });
    const caped = /^(Cape|Cloak|Wings)$/.test(L.cape); if (caped && !away) cape(); if (!away) layer(() => behind(L.hair, HX - (f ? 2 : 0), HY, hr, P));
    let grip = [X + 9, B + 12];
    const arm = (s, q, bend, far) => layer(() => { // shoulder, elbow, hand
      const c = far ? [sleeve[0], sleeve[0], sleeve[1], sleeve[2]] : sleeve, h = far ? [sk[0], sk[0], sk[1], sk[2]] : sk, x = side ? X - .5 : X + s * (d === 1 || d === 3 ? 5.4 : 6.1), g = side && q < 1 ? P.swing * (far ? .75 : -.75) : s * q, e = limb(x, B + 2.6, g, 5.4, 4, c, 3.6), w = limb(e[0], e[1], g + (side && q < 1 ? .3 : s * bend), 4.4, 3.6, c, 3.4); oval(w[0] + S(g) * .8, w[1] + C(g) * .8, 2, 2, h); if (!cami) put(w[0], w[1] - .4, c[0]);
      if (P.claws) { const u = g + s * bend; for (let i = -1; i <= 2; i++) put(w[0] + S(u + i * .5 - .2) * 3.6, w[1] + C(u + i * .5 - .2) * 3.6, NAILS[i + 1 + (s > 0 ? 1 : 0)]); } if (s > 0 && !far) grip = w;
    });
    const up = q => q >= 1, near = d === 1 ? -1 : 1; if (side) arm(-1, P.aL, P.eL, true); else if (d === 1 || d === 3) { const s = -near, q = s < 0 ? P.aL : P.aR; if (!up(q)) arm(s, q, s < 0 ? P.eL : P.eR, true); }
    // legs and shoes
    const bare = L.legs !== 'Pants' && L.legs !== 'Overalls', shorts = L.legs === 'Shorts', leg = (s, back) => layer(() => {
      const up2 = s < 0 ? P.lL : P.lR, x = side ? X - .5 : X + s * 3, g = side ? P.swing * s * .5 : 0, n = F - B - 14 - up2, T = back ? [lg[0], lg[0], lg[1], lg[1]] : lg, K = back ? [sk[0], sk[0], sk[1], sk[1]] : sk, e = limb(x, B + 11.5, g, n, 4.8, q => bare && !(shorts && q < .55) ? K : T, 4.2), toe = side ? 1.4 : d === 1 ? .8 : d === 3 ? .4 : s * .3; oval(e[0] + toe, e[1] + 1.2, 3.3, 2, (u, v) => v > .45 ? lg[0] : lit([lg[0], lg[0], lg[1], lg[2]], u, v)); if (!away) put(e[0] + toe - 1, e[1] + .2, lg[3]);
    });
    if (P.sit) layer(() => { for (const s of side ? [1] : [-1, 1]) { const T = bare ? sk : lg, e = limb(X + s * 2, B + 11, side ? 1.35 : s * 1.12, side ? 9 : 6.5, 4.8, T, 4.4); if (!away) oval(e[0], e[1] + .6, 2.8, 2.4, [lg[0], lg[0], lg[1], lg[2]]); } }); else { leg(side ? -1 : 1, side); leg(side ? 1 : -1); }
    layer(() => { // body
      const W = side ? [3.4, 4.2, 4.6, 4.8, 4.8, 4.6, 4.5, 4.4, 4.4, 4.5, 4.6, 4.7, 4.6] : [4.6, 5.8, 6.4, 6.4, 6.1, 5.8, 5.6, 5.5, 5.5, 5.7, 5.9, 6, 5.8], g = d === 1 ? still ? 1 : 1.4 : 0, row = (j, c) => { const w = W[j] * (d === 1 || d === 3 ? .95 : 1); for (let x = -w; x <= w; x++) put(X + x, B + j, typeof c === 'function' ? c(x / w, x) : c); };
      for (let j = 0; j < 13; j++) row(j, u => j === 12 ? tp[0] : (j === 6 && u > .1 && u < .7) || (j === 8 && u < -.2 && u > -.7) ? tp[1] : lit(tp, u, j / 13 - .55)); if (!away && L.neck !== 'Turtleneck') { box(X + g - 2, B, 5, 1, sk[1]); box(X + g - 1, B + 1, 3, 1, sk[1]); }
      if (cami) { for (const j of [0, 1, 2, 9, 10]) row(j, u => lit(sk, u, 0)); for (const x of side ? [0] : [-4, 4]) box(X + x, B, 1, 4, tp[1]); if (!away) for (const [x, y] of side ? [[2, 5], [1, 7]] : [[-3, 5], [-1, 7], [2, 6], [4, 4], [3, 8]]) put(X + x, B + y, SILVER); }
      if (L.top === 'Stripe') for (const j of [3, 6, 9]) row(j, mark); const mx = X + g; if (!away && !side) {
        if (L.top === 'O') oval(mx, B + 6, 3.4, 3.4, (u, v) => u * u + v * v > .3 ? mark : 0, 2.4); if (L.top === 'II') { box(mx - 2, B + 3, 2, 7, mark); box(mx + 1, B + 3, 2, 7, mark); } if (L.top === 'Heart') art(mx - 3, B + 4, ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'], RED); if (L.top === 'Star') art(mx - 3, B + 3, ['...#...', '...#...', '#######', '.#####.', '..###..', '.##.##.', '.#...#.'], mark); }
      if (L.top === 'Overalls') { for (let j = 5; j < 13; j++) row(j, u => j > 9 || (!away && abs(u) < .72) || j > 8 ? lit(lg, u, j / 13 - .5) : lit(tp, u, 0)); for (const x of side ? [0] : [-4, 4]) box(X + x, B, 1, 6, lg[1]); if (!away && !side) { put(X - 4 + g, B + 5, GOLD); put(X + 4, B + 5, GOLD); box(mx - 1, B + 7, 4, 2, lg[1]); } }
      if (L.legs === 'Skirt') for (let j = 0; j < 7; j++) { const w = (side ? 4.6 : 6) + j * .45; for (let x = -w; x <= w; x++) put(X + x + P.sway * j * .06, B + 10 + j, lg[j === 6 ? 0 : S(x * 1.3) > .4 ? 3 : S(x * 1.3) > -.5 ? 2 : 1]); }
      if (L.legs === 'Long skirt') for (let j = 0; j < (P.sit ? 6 : 11); j++) { const w = (side ? 4.6 : 6) + j * .3; for (let x = -w; x <= w; x++) put(X + x + P.sway * j * .08, B + 10 + j, lg[(x * 2 + j * 3 + 90) % 11 < 1 ? 4 : S(x * 1.1 + j * .1) > .5 ? 3 : S(x * 1.1 + j * .1) > -.5 ? 2 : 1]); }
      if (L.neck === 'Pendant' && !away) { put(mx - 2, B + 1, SILVER); put(mx + 2, B + 1, SILVER); put(mx - 1, B + 2, SILVER); put(mx + 1, B + 2, SILVER); box(mx, B + 3, 1, 2, SILVER); }
    });
    for (const s of side ? [] : d === 1 || d === 3 ? [near] : [-1, 1]) { const q = s < 0 ? P.aL : P.aR; if (!up(q)) arm(s, q, s < 0 ? P.eL : P.eR); } if (side && !up(P.aR)) arm(1, P.aR, P.eR);
    if (caped) { if (away) cape(); else if (L.cape !== 'Wings') layer(() => { oval(X, B + .5, 6.4, 1.7, cp); oval(X + (d === 1 ? 2 : 0), B + 1.5, 1.3, 1.3, GOLD); }); }
    if (L.neck === 'Turtleneck') layer(() => oval(X, B - .4, side ? 4 : 5, 2.2, tp));
    layer(() => { // head
      const ear = x => { oval(HX + x, HY + 2, 1.9, 2.6, sk); put(HX + x, HY + 2, sk[1]); put(HX + x, HY + 3, sk[1]); }; if (d === 0 || d === 4) { ear(-10); ear(10); }
      oval(HX, HY, 10, 10, (u, v) => v > .3 && abs(u) > 1 - (v - .3) * .42 ? 0 : v > .84 || u > .78 ? sk[1] : u < -.4 && v < .5 && v > -.2 && u > -.8 ? sk[3] : sk[2], 2.5); if (side) put(HX + 10, HY + 4, sk[2]); if (f) ear(side ? -1.5 : -5.5); if (d === 3) ear(6);
    });
    if (d < 3) layer(() => { // face
      const skin = nums(L.skin), soft = pack(mix(skin, lum(skin) < 70 ? [255, 235, 225] : [92, 30, 48], .62)), blush = pack(mix(skin, [236, 92, 112], .36)), line = lum(skin) < 62 ? WHITE : INK, dom = L.mask !== 'None', E = [[-5, 4], [-2, 6], [5]][d], mx = HX + [0, 3, 7][d];
      if (dom) { const k = tone(L.maskC), l = [-9.4, -6, 1][d], r = 9.4, v = L.mask === 'Visor'; for (let x = l; x <= r; x++) for (let y = v ? 0 : -1; y <= (v ? 4 : 5); y++) if (v || y < 5 || abs(abs(x - (d ? 3 : 0)) - 4.5) < 3) put(HX + x, HY + y, v && y === 1 && x < r - 3 ? k[4] : k[y > 3 ? 1 : 2]); }
      E.forEach((x, i) => { const last = i === 1 || side, z = HX + x + (d ? min(0, P.see) : P.see), c = L.eyeC ? hex(L.eyeC) : L.mask === 'Domino' ? (lum(nums(L.maskC)) < 140 ? WHITE : INK) : line, low = pack(mix(un(c), skin, .34)), F = P.eyes === 'happy' || (L.face === 'Happy' && P.eyes === 'open') ? 'Happy' : L.face, q = HX + x;
        if (L.mask !== 'Visor') {
          if (P.eyes === 'shut' || (F === 'Wink' && last && P.eyes === 'open')) { box(q - (last ? 0 : 1), HY + 3, 3, 1, c); }
          else if (F === 'Happy') { put(q - 1, HY + 3, c); box(q, HY + 2, 2, 1, c); put(q + 2, HY + 3, c); }
          else if (P.eyes === 'low' || F === 'Sleepy') { box(q - (last ? 0 : 1), HY + 2, 3, 1, c); box(q, HY + 3, 2, 2, low); }
          else if (F === 'Sparkle') { box(z - (last ? 0 : 1), HY - 1, 3, 6, c); box(z - (last ? 0 : 1), HY + 4, 3, 1, low); box(z - (last ? 0 : 1), HY, 1, 2, WHITE); put(z + (last ? 2 : 1), HY + 3, WHITE); }
          else { box(z, HY, 2, 5, c); box(z, HY + 4, 2, 1, low); } }
        if (L.face === 'Serious') put(q + i, HY + 7, line); else if (L.face === 'Grin') put(q + (last ? 2 : -1), HY + 6, lum(skin) > 215 ? INK : WHITE); if (L.face !== 'Serious') box(q + (last ? 1 : -2), HY + 5, side ? 2 : 3, 1, blush); });
      const y = HY + 7, g = P.mouth; if (L.face === 'Pout') { put(mx, HY + 5, GOLD); box(mx - 1, y, 3, 1, pack(mix(skin, [214, 60, 96], .72))); if (g === 'open') box(mx - 1, y + 1, 3, 1, INK); }
      else if (g === 'open' || P.eyes === 'happy' || L.face === 'Happy') { box(mx - 1, y - 1, 3, 1, hex('#6b2038')); box(mx - 1, y, 3, 1, RED); } else if (g === 'sad') { box(mx, y, 2, 1, soft); put(mx - 1, y + 1, soft); put(mx + 2, y + 1, soft); }
      else if (g === 'smile' || /Smile|Sparkle|Wink|Grin/.test(L.face)) { put(mx - 2, y - 1, soft); box(mx - 1, y, 3, 1, soft); put(mx + 2, y - 1, soft); } else box(mx, y, L.face === 'Serious' ? 3 : 2, 1, soft);
    }, true);
    layer(() => hair(L.hair, HX, HY, d, hr, P)); if (L.hat !== 'None') layer(() => hat(L.hat, HX, HY, d, tone(L.hatC), P));
    if (L.cape === 'Scarf') layer(() => { limb(X - 3, B + 1, side ? -1.1 - P.sway * .1 : -.12 - P.sway * .06, 12, 4, q => q > .85 ? cp[3] : cp, 4.6); oval(X, B, side ? 5 : 7, 2.6, cp); });
    if (up(P.aL) && !side) arm(-1, P.aL, P.eL); if (up(P.aR)) arm(1, P.aR, P.eR);
    const [x, z] = grip, hold = P.brush ? 'Brush' : P.free || P.claws || away ? 'None' : L.prop, dk = tone('#4a4a5c'), wd = tone('#b07a42');
    if (hold !== 'None') layer(() => {
      if (hold === 'Brush') { limb(x, z + 3, 2.9, 12, 1.4, wd); limb(x + 3, z - 9, 2.9, 4, 3, cp, 1); } if (hold === 'Pan') { limb(x, z, 1.4, 5, 1.6, dk); oval(x + 9, z + .5, 5, 2, dk); oval(x + 9, z - .5, 3, 1.2, WHITE); put(x + 9, z - 1, GOLD); }
      if (hold === 'Mic') { limb(x, z + 2, 2.9, 6, 1.8, dk); oval(x + 1.4, z - 5, 2.4, 2.4, tone('#b6bcca')); } if (hold === 'Camera') { box(x - 2, z - 3, 9, 6, dk[2]); box(x - 2, z - 3, 9, 1, dk[3]); oval(x + 2.5, z, 2.3, 2.3, tone('#7fb7e0')); box(x, z - 5, 3, 2, dk[1]); }
      if (hold === 'Balloon') { const s = S(t * 1.6) * 1.6; for (let i = 0; i < 18; i++) put(x + 1 + s * i / 18, z - i, SILVER); oval(x + 1 + s, z - 24, 5, 6, tone('#e2475f')); put(x - 1 + s, z - 27, WHITE); }
    });
    if (P.food) layer(() => { oval(x - 1, z - 2, 3, 3, tone('#dc3a30')); limb(x - 1, z - 5, 3.5, 2, 1, tone('#468c3c')); });
    if (P.lute) layer(() => { const g = tone('#d98a2b'); oval(X - 2, B + 9, 5.5, 4.2, g); oval(X - 2, B + 9, 1.6, 1.6, g[0]); limb(X + 2, B + 7, 1.95, 13, 2, dk); });
    if (P.book) layer(() => { for (const s of [-1, 1]) for (let i = 0; i < 8; i++) box(X + s * i - (s < 0 ? 1 : 0), B + 4 - i * .2, 1, 7, i === 7 ? hex('#7a4a2a') : i ? WHITE : SILVER); for (const [q, y] of [[-6, 6], [-6, 8], [2, 6], [2, 8]]) box(X + q, B + y, 4, 1, hex('#b9b4c8')); });
    const drift = (n, c, rows, sp = .35) => layer(() => { for (let i = 0; i < n; i++) { const u = (t * sp + i / n) % 1; art(X - 2 + (i % 2 ? 17 : -20) + S(i * 3 + t * 2) * 3, 32 - u * 29, rows, Array.isArray(c) ? c[i % c.length] : c); } }, true);
    if (P.heart) drift(4, [RED, PINK], ['.#.#.', '#####', '#####', '.###.', '..#..'], .45); if (P.note) drift(3, [hex('#5b7fd1'), hex('#d98a2b')], ['..##', '..##', '..#.', '###.', '###.']); if (P.dab) drift(4, ['#dc3a30', '#f0b429', '#2f8f5b', '#2266d6'].map(hex), ['.#.', '###', '.#.']); if (P.steam) drift(3, SILVER, ['..#', '.#.', '.#.', '#..', '.#.']); if (P.star) drift(3, GOLD, ['..#..', '..#..', '#####', '..#..', '..#..'], .2); if (P.z) drift(2, hex('#8fa4e8'), ['####', '..#.', '.#..', '####'], .28);
    if (P.drip) layer(() => { limb(x, z, 1.3, 4, 4, tone('#6f8fc8')); for (let i = 0; i < 5; i++) { const u = (t * .9 + i / 5) % 1; put(x + 6 + (i % 3), z + 1 + u * 18, hex('#78c4f0')); } });
    if (P.bub) layer(() => { for (let i = 0; i < 9; i++) { const u = (t * .45 + i / 9) % 1, r = 1.5 + i % 3; oval(32 + S(i * 2.3 + t) * 22, 58 - u * 52, r, r, (p, q) => p * p + q * q > .5 ? hex('#a9dcf7') : p < 0 && q < 0 ? WHITE : hex('#d6f0fd'), 2); } }, true);
    // the edge leans toward what is behind it, so white shows on white and black on black without a line around it
    lay.set(main); for (let i = N; i < N * N - N; i++) if (lay[i] && (!lay[i - 1] || !lay[i + 1] || !lay[i - N] || !lay[i + N])) { const c = un(lay[i]), l = lum(c); main[i] = pack(dark ? l < 80 ? mix(c, [168, 164, 206], .2) : c : l > 165 ? mix(c, [84, 62, 118], .4) : mix(c, [34, 18, 58], .2)); }
  }
  const small = document.createElement('canvas'); small.width = small.height = N; const sx = small.getContext('2d'), im = sx.createImageData(N, N), im32 = new Uint32Array(im.data.buffer);
  const cv = document.createElement('canvas'); cv.width = cv.height = N; const cx = cv.getContext('2d'); cx.imageSmoothingEnabled = false;
  // returns a shared N by N canvas: copy it before drawing the next one. dark says the ground behind it is black
  function draw(look, anim = 'idle', t = 1, dir = 0, dark, still) {
    const flip = dir > 4; render(look, anim, still ? t : Math.floor(t * 24) / 24, flip ? 8 - dir : dir, dark, still); im32.set(main); sx.putImageData(im, 0, 0);
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, N, N); if (flip) cx.setTransform(-1, 0, 0, 1, N, 0); cx.drawImage(small, 0, 0); return cv;
  }
  const shots = {};
  function portrait(look) {
    const k = JSON.stringify(look); if (shots[k]) return shots[k]; const c = document.createElement('canvas'); c.width = c.height = 200; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.fillStyle = '#fff'; x.fillRect(0, 0, 200, 200);
    x.drawImage(draw({ ...look, pal: 'None' }, 'idle', 1.6), 12, 10, 40, 40, 0, 0, 200, 200); return shots[k] = c.toDataURL();
  }
  return { PARTS, LOCKS, PLAIN, draw, portrait, N, look(v) { gaze = v; } };
})();
