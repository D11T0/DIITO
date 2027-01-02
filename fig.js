/* What somebody looks like: the DIITO with the big head and the two low eyes, drawn by sprite.js. This file keeps what a DIITO has on, in the shape the wardrobe and the
   designs use, and hands its pictures to the profile, the rooms and IIDON. For a few days other bodies stood in for it. What somebody had on then is still saved as it was, and is shown here as
   the closest thing in this wardrobe. */
const Fig = (() => {
  const { min, max, round, abs, floor } = Math, N = Sprite.N, P = Sprite.PARTS;
  // ---- the wardrobe. A piece has a name without spaces, because that is how designs are written
  const key = n => n === 'None' ? '' : n === '3D' ? 'ThreeD' : n.replace(/ (\w)/g, (_, c) => c.toUpperCase()), FIELD = { hair: 'hair', hat: 'hat', mask: 'mask', top: 'top', bot: 'legs', back: 'cape' }, REAL = {}, SHELF = {};
  const HEADS = { ...Sprite.GROUPS, top: { Plain: 'Tops' }, legs: { Pants: 'Bottoms' }, cape: { None: 'On your back' } };
  for (const s in FIELD) { const f = FIELD[s]; REAL[s] = {}; SHELF[s] = {}; let g = ''; for (const n of P[f]) { g = HEADS[f][n] || g; const k = key(n); REAL[s][k] = n; if (k) (SHELF[s][g] ||= []).push(k); } }
  // the pieces of the other bodies, each after the one here that comes closest
  const WAS = {}, was = (slot, t) => { WAS[slot] = {}; for (const r of t.split(';')) { const [n, l] = r.split(':'); for (const o of l.trim().split(' ')) WAS[slot][o] = n.trim(); } };
  was('hair', 'Fringe:MozowO WavyTop;Curl:MozowII ForeheadCurl Swoop;Curtains:MiddlePart Curtain;Slick back:SlickBack FingerWaves;Quiff:Pompadour;High top:FlatTop;Bob:FrenchBob;Shag:SoftShag;Wolf cut:Wolf;Side bob:Flip SideCut;Fade:CurlyFade;Curly bob:BigCurls;Long curls:LongCurls Ringlets Mane;Bun:HighPuff Knot Beehive;Afro puffs:Puffs;Short locs:LocFade;Locs:ThickLocs LongLocs LocBun;Bantu knots:BantuKnots;Box braids:BoxBraids GoddessBraids;Cornrows:DutchBraids;High pony:BraidedPony Bubbles;Side braid:JumboBraid LongBraid SideBraid;Braids:CrownBraid;Long waves:Wave Blowout;Swept long:ButterflyCut;Long bangs:Hime;Half up:HalfUp;Ponytail:Pony SidePony;Pigtails:TwinTails Loops;Low bun:LowBun;Messy bun:MessyBun;Space buns:Buns BunsAndStrands');
  was('hat', 'Backwards cap:BackCap;Headband:Scrunchie;Bandana:HairBandana;Headscarf:HeadWrap;Straw hat:SunHat;Top hat:TopHat;Flower crown:Flowers;Cat ears:CatEars;Bunny ears:BunnyEars;Space helmet:Astro;Propeller:Saturn Bobbles;Crown:Imperial Sunburst;Tiara:Diadem;Headphones:Goggles');
  was('mask', 'Glasses:Square;Shades:Slim;Cat eye:CatEye;Heart shades:Hearts;Face mask:Mask;Eyepatch:EyePatch;Masquerade:Relic');
  was('top', 'Plain:Tee BigTee CropTee BabyTee LongSleeve MeshTop Turtleneck Dress MiniDress SkaterDress SweaterDress Catsuit ModDress Tunic;O:TurtleneckO;II:TurtleneckII;Stripe:Ringer RugbyShirt;V neck:WrapTop Kimono;Button up:Polo Shirt Hawaiian PuffBlouse Boilersuit Jumpsuit Romper;Argyle:Flannel;Tank:Halter;Cami:Tube OffShoulder Corset LaceCorset Bustier CorsetBlouse CorsetDress SlipDress SunDress PartyDress VelvetGown RoyalGown;Hoodie:ZipHoodie CropHoodie HalfZip Poncho;Sweater:Crewneck CableKnit TeddyCoat;Vest:KnitVest SweaterVest;Puffer:CropPuffer LongPuffer PufferVest;Jacket:LeatherJacket MotoJacket Shearling DenimJacket WorkJacket Bomber TrackJacket CropTrack Bolero Cardigan Raincoat Astro;Suit:Blazer Coat TrenchCoat LeatherTrench CourtCoat;Hero:RoyalRobe Armor');
  was('bot', 'Pants:Jeans SkinnyJeans Slim PleatedPants MotoPants LeatherPants Overalls Leggings;Baggy:Wide Parachute Balloon;Flares:SplitFlares Bells;Ripped:RippedJeans;Cuffs:CuffedJeans;Cargo:Cargos CarpenterPants;Sweats:Joggers;Track:TrackPants;Socks:LegWarmers;Rolled:Capris;Shorts:MicroShorts Jorts LongShorts CargoShorts GymShorts BikeShorts;Skirt:MiniSkirt DenimSkirt PleatedSkirt TennisSkirt;Tutu:BubbleSkirt;Layered:TieredSkirt;Long skirt:SlipSkirt MaxiDenim LongSkirt');
  was('back', 'Satchel:Crossbody Tote;Wings:Feathers;Fluffy tail:FoxTail;Fin:FishTail;Fairy wings:Bee;Butterfly wings:Butterfly;Cloak:Ermine FanCloak');
  const WASFACE = { Serious: 'Calm', Grin: 'Happy', Pout: 'Calm', Wow: 'Wide', Sly: 'Wink', Sad: 'Worried', Laugh: 'Happy', Mad: 'Angry' }, GONE = { shoe: 1, neck: 1, ears: 1, wings: 1, tail: 1 }; // gone: kept for whoever has them, and not drawn
  const real = (slot, n) => Object.hasOwn(REAL[slot], n) ? REAL[slot][n] : Object.hasOwn(WAS[slot], n) ? WAS[slot][n] : P[FIELD[slot]][0];
  const WEAR = { ...Object.fromEntries(Object.keys(FIELD).map(s => [s, [...new Set([...Object.keys(REAL[s]), ...Object.keys(WAS[s])])]])), shoe: [''], face: P.face };
  const ROYAL = { hat: ['Imperial', 'Sunburst', 'Diadem'], mask: ['Relic'], top: ['CourtCoat', 'RoyalGown', 'RoyalRobe', 'Armor'], back: ['Ermine', 'FanCloak'] }, royal = (slot, n) => !!ROYAL[slot] && ROYAL[slot].includes(n); // only for the ones with a halo
  const NAME = { 'top:Plain': 'T-shirt', 'top:O': 'O', 'top:II': 'II', 'mask:ThreeD': '3D glasses', 'mask:Round': 'Round glasses' }, name = (slot, n) => !n ? 'None' : NAME[slot + ':' + n] || (slot in FIELD ? real(slot, n) : n);
  const SLOTS = { hair: 'Hair', face: 'Face', hat: 'Hats', mask: 'Glasses and masks', top: 'Tops', bot: 'Bottoms', back: 'On your back' }, LOCKS = { 'mask:Visor': 15, 'back:Scarf': 25, 'hair:Spikes': 40, 'hat:Crown': 80, 'back:Wings': 100 }; // these open with OMIINS somebody has earned
  const rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }, lum = c => (c[0] * .3 + c[1] * .59 + c[2] * .11) / 255;
  // ---- one look, in shape. A piece is { n: which, c: color, c2, p, ink: a drawing on it, or with w: 1 all over, id: the design it was bought as }
  const INKOK = /^[A-Za-f.]{144}$/, hex = (v, d) => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v.toLowerCase() : d, D0 = Sprite.PLAIN;
  const START = { hair: ['', D0.hairC], hat: ['', D0.hatC], mask: ['', D0.maskC], top: ['Plain', D0.topC], bot: ['Pants', D0.legsC], back: ['', D0.capeC] }, word = v => typeof v === 'string' && /^[A-Za-z]{0,20}$/.test(v) ? v : '';
  const piece = (slot, q) => { const d = START[slot], o = { n: WEAR[slot].includes(q && q.n) ? q.n : d[0], c: hex(q && q.c, d[1]) }; if (!q) return o; if (hex(q.c2)) o.c2 = hex(q.c2); if (word(q.p) && q.p !== 'Plain') o.p = q.p; if (word(q.f)) o.f = q.f; if (INKOK.test(q.ink) && /[^.]/.test(q.ink)) { o.ink = q.ink; if (slot !== 'top' || q.w) o.w = 1; } if (/^[\w-]{6,40}$/.test(q.id || '')) o.id = q.id; return o; };
  function tidy(f) {
    f = f || {}; const o = { v: f.v === 2 ? 2 : 1, b: f.b ? 1 : 0, skin: hex(f.skin, '#ffffff'), eye: hex(f.eye, ''), face: P.face.includes(f.face) || Object.hasOwn(WASFACE, f.face) ? f.face : 'Calm', dots: /^[46]$/.test(f.dots) ? +f.dots : 0, dotC: hex(f.dotC, '#000000') };
    for (const k in FIELD) o[k] = piece(k, f[k]); for (const k in GONE) if (f[k] && word(f[k].n)) { o[k] = { n: f[k].n, c: hex(f[k].c, '') }; } return o;
  }
  // what somebody has on. Who dressed up before the other bodies came gets exactly that back, until they change something
  const memo = new WeakMap(), ASK = ['hair', 'hat', 'mask', 'face', 'top', 'legs', 'cape'], dressed = l => ASK.some(k => l[k] && l[k] !== D0[k]);
  function of(l) {
    if (!l) return tidy({ v: 2 }); const s = l.fig || l; let q = memo.get(s); if (q && q.l === l.fig) return q.q; let o;
    if (l.fig && (l.fig.v === 2 || !dressed(l))) { o = tidy(l.fig); if (o.v !== 2) { o.face = WASFACE[o.face] || o.face; for (const k in FIELD) { if (k === 'top' && /^Turtleneck(O|II)$/.test(o.top.n)) o.neck = { n: 'Turtleneck', c: o.top.c }; if (!o[k].id && !royal(k, o[k].n)) o[k].n = key(real(k, o[k].n)) || START[k][0]; } } }
    else { o = tidy({ v: 2, b: l.fig && l.fig.b, skin: l.skin, eye: l.eyeC, face: l.face, dots: l.fig && l.fig.dots, dotC: l.fig && l.fig.dotC }); for (const k in FIELD) { const f = FIELD[k]; o[k] = { n: P[f].includes(l[f]) ? key(l[f]) : START[k][0], c: hex(l[f + 'C'], START[k][1]) }; } if (l.neck && l.neck !== 'None') o.neck = { n: l.neck, c: hex(l.neckC, '') }; }
    o.v = 2; if (!l.fig || l.fig.v === 2 || !dressed(l)) memo.set(s, { l: l.fig, q: o }); return o;
  }
  // the same as sprite.js wants it. A drawing of 12 squares goes onto the 9 across a body
  const LAST = new WeakMap(), nine = (ink, rows, from = 0, span = 12) => [...Array(rows * 9)].map((_, i) => ink[min(11, from + floor((i / 9 | 0) * span / rows)) * 12 + round(i % 9 * 11 / 8)]).join('');
  function bodyOf(l) {
    if (!l) return D0; let q = LAST.get(l); if (q) return q; const F = of(l); q = { ...D0, skin: F.skin, eyeC: F.eye, face: F.face, dots: F.dots, dotC: F.dotC, pal: l.pal || 'None', palC: l.palC, ...(l.halo ? { halo: l.halo } : {}), ...(l.halo2 ? { halo2: l.halo2 } : {}) };
    for (const k in FIELD) { q[FIELD[k]] = real(k, F[k].n); q[FIELD[k] + 'C'] = F[k].c; } if (F.neck && /^(Turtleneck|Pendant)$/.test(F.neck.n)) { q.neck = F.neck.n; if (F.neck.c) q.neckC = F.neck.c; }
    if (q.top === 'Plain' && F.top.p) q.top = /tripes$/.test(F.top.p) ? 'Stripe' : F.top.p === 'Checks' ? 'Argyle' : F.top.p === 'TieDye' ? 'Tie dye' : 'Plain'; if (q.legs === 'Pants' && F.bot.p) q.legs = /tripes$/.test(F.bot.p) ? 'Stripes' : F.bot.p === 'Checks' ? 'Checks' : 'Pants';
    const m = {}; if (F.top.ink) m.top = { ink: nine(F.top.ink, 9) }; if (F.bot.ink) m.legs = { ink: nine(F.bot.ink, 5) }; if (m.top || m.legs) q.made = m; LAST.set(l, q); return q;
  }
  // ---- moving. IIDON asks for a move by name and picture, ten a second
  const A = { idle: ['idle', 37, 3.7], walk: ['walk', 8, .8], run: ['walk', 8, .5], hit: ['dangle', 12, 1.2], a: ['shoot', 14, 1.4], s: ['shoot', 14, 1.4], web: ['shoot', 14, 1.4], webs: ['shoot', 14, 1.4], wave: ['wave', 21, 2.1], yay: ['hop', 4, .4], eat: ['pizza', 33, 3.3], sad: ['low', 27, 2.7] }, ANIM = {}, LONG = {}; for (const k in A) { ANIM[k] = { f: A[k][1] }; LONG[k] = A[k][2]; }
  const cue = q => max(0, min(13, floor(q * 10 + .001))), MOVES = { run: 'walk', nap: 'sleep', grab: 'shoot', special: 'claws', snack: 'apple', sad: 'low' }, whole = d => (round(d || 0) % 8 + 8) % 8, tenth = t => floor((t || 0) * 10 + .001) / 10, night = () => document.documentElement.hasAttribute('data-night');
  // where the hands and the mouth are while a power comes out: to the side, up, to the front
  const OUT = [[-2, 24, 15], [2, 24, 15], [0, 34, 12]], REST = [[-12, 15, 2], [12, 15, 2], [0, 34, 12]], HANDS = {}; for (const k of ['a', 's', 'web', 'webs']) HANDS[k] = [...Array(14)].map((_, f) => f > 0 ? OUT : REST); HANDS.idle = [REST];
  const pics = new Map(), ids = new WeakMap(); let idn = 0; const idOf = q => { let n = ids.get(q); if (!n) { const k = JSON.stringify({ ...q, pal: 0, palC: 0 }); n = idOf.k.get(k); if (!n) idOf.k.set(k, n = ++idn); ids.set(q, n); } return n; }; idOf.k = new Map();
  function frame(l, a, f, dir, mood) { // { c: a canvas, x, y: where it goes from the spot between the feet }
    const q = bodyOf(l), nap = mood === 'Sleepy' && a === 'idle', d = whole(dir), face = mood === 'Wow' ? 'Wide' : mood === 'Laugh' || mood === 'Grin' ? 'Happy' : '', k = [idOf(q), a, f, d, nap ? 'z' : face].join('|'); let c = pics.get(k);
    if (!c) {
      const [m, n, sec] = A[a] || A.idle, cast = m === 'shoot', im = Sprite.data({ ...q, pal: 'None', ...(face ? { face } : {}) }, nap ? 'sleep' : cast && f < 1 ? 'idle' : m, a === 'run' ? f * .1 : f / n * sec + .001, d, false, cast || nap ? 'on' : false), s = new Uint32Array(im.data.buffer); let x0 = N, x1 = 0, y0 = N, y1 = 0;
      for (let i = 0; i < N * N; i++) if (s[i]) { const x = i % N, y = i / N | 0; x0 = min(x0, x); x1 = max(x1, x); y0 = min(y0, y); y1 = max(y1, y); } const Z = 4, w = x1 - x0 + 1, h = y1 - y0 + 1; c = document.createElement('canvas'); c.width = w * Z; c.height = h * Z; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(sheet(im), x0, y0, w, h, 0, 0, w * Z, h * Z);
      c.x = (x0 - 24) * Z - 2; c.y = (y0 - 45) * Z; const [hx, hy] = Sprite.crown; c.hx = ((d > 4 ? N - 1 - hx : hx) - 24) * Z; c.hy = round((hy - 4.7 - 45) * Z); pics.set(k, c); if (pics.size > 420) pics.delete(pics.keys().next().value);
    } else { pics.delete(k); pics.set(k, c); }
    return { c: l && l.halo ? ringed(c, l.halo, l.halo2) : c, flip: false, bare: c };
  }
  const tmp = document.createElement('canvas'), tg = tmp.getContext('2d'); function sheet(im) { if (tmp.width !== im.width) tmp.width = tmp.height = im.width; tg.putImageData(im, 0, 0); return tmp; }
  const RINGED = new Map(); let rid = 0; function ringed(c, a, b) { // the halo of somebody MOZOW picked floats over the head
    const r = Sprite.rim(a, b, night()), k = (c._id ||= ++rid) + r.k; let o = RINGED.get(k); if (o) return o; const x = c.hx - r.cx, y = c.hy - r.y + round(Math.sin(r.f / 30 * 2 * Math.PI) * 1.2), x0 = min(c.x, x), y0 = min(c.y, y);
    o = document.createElement('canvas'); o.width = max(c.x + c.width, x + r.width) - x0; o.height = max(c.y + c.height, y + r.height) - y0; o.x = x0; o.y = y0; const g = o.getContext('2d'); g.drawImage(c, c.x - x0, c.y - y0); g.drawImage(r, x - x0, y - y0); RINGED.set(k, o); if (RINGED.size > 240) RINGED.delete(RINGED.keys().next().value); return o;
  }
  /* somebody with their friend on a canvas of 432 squares: 9 of them are one square of a DIITO, and 3 one of a friend. rag: the springs in the joints, kept by whoever draws them.
     g._new: 0 when the picture is still the same one */
  const BIG = 432, FOOT = 405, lone = new WeakMap(), alone = q => { let o = lone.get(q); if (!o) lone.set(q, o = { ...q, pal: 'None' }); return o; };
  function into(g, l, a, t, dir = 0, foot = FOOT, lid, force, dark, rag) {
    const q = bodyOf(l), m = MOVES[a] || a || 'idle', pal = q.pal !== 'None', im = Sprite.full(pal ? alone(q) : q, m, tenth(t), whole(dir), !!dark, lid || false, rag), s = new Uint32Array(im.data.buffer), o = g._s; let same = !force && !pal && g._w === s.length && g._t === foot; if (same) for (let i = 0; i < s.length; i++) if (o[i] !== s[i]) { same = false; break; }
    g._pet = null; if (same) { g._new = 0; return true; } g._s = s; g._w = s.length; g._t = foot; g._new = 1; g.imageSmoothingEnabled = false; g.clearRect(0, 0, BIG, BIG); const p = pal && pet(q, m, 0, dark); if (p && p.back) friendly(g, p.c, q.pal, foot, p.x); g.imageSmoothingEnabled = false; g.drawImage(sheet(im), 0, foot - FOOT, BIG, BIG); if (p && !p.back) friendly(g, p.c, q.pal, foot, p.x); return true;
  }
  function show(cv, l, a = 'idle', t = 1, dir = 0, dark, lid, rag) { if (!cv) return; if (cv.width !== BIG || cv.height !== BIG) { cv.width = cv.height = BIG; cv.getContext('2d')._w = 0; } into(cv.getContext('2d'), l, a, t, dir, FOOT, lid, 0, dark, rag); }
  // how far somebody reaches from the spot between their feet, in squares of that canvas: to the left, to the right and up, hat, wings and halo included
  function span(l) {
    const s = new Uint32Array(Sprite.full({ ...bodyOf(l), pal: 'None' }, 'idle', .1, 0, false, 'on').data.buffer), n = Math.sqrt(s.length), z = BIG / n; let x0 = n, x1 = 0, y0 = n; for (let i = 0; i < s.length; i++) if (s[i]) { const x = i % n, y = i / n | 0; x0 = min(x0, x); x1 = max(x1, x + 1); y0 = min(y0, y); } return [BIG / 2 - x0 * z, x1 * z - BIG / 2, FOOT - y0 * z];
  }
  const tall = l => span(l)[2];
  /* Every drawing of a friend is a canvas of its own that is never written over, made of filled squares. With one shared canvas an iPhone showed the friend of somebody else.
     q: what it is doing, as Sprite.solo takes it. It stands in the middle of its 144 squares */
  const petPics = new Map();
  function petPic(l, q, dark) {
    const T = floor((q.trick ? q.w : q.t % 1.2) * 10) / 10, k = [l.pal, l.palC, q.trick, q.walk, q.right, q.look, T, dark].join(); let c = petPics.get(k); if (c) { petPics.delete(k); petPics.set(k, c); return c; }
    const f = Sprite.solo({ pal: l.pal, palC: l.palC }, dark, { trick: q.trick, walk: q.walk, right: q.right, look: q.look, t: T, w: T }); if (!f) return null; c = document.createElement('canvas'); c.width = c.height = 144; const x = c.getContext('2d');
    for (let j = 0; j < 144; j++) for (let i = 0; i < 144;) { const v = f[j * 144 + i]; let n = i + 1; while (n < 144 && f[j * 144 + n] === v) n++; if (v) { x.fillStyle = `rgb(${v & 255},${v >> 8 & 255},${v >> 16 & 255})`; x.fillRect(i, j, n - i, 1); } i = n; }
    petPics.set(k, c); if (petPics.size > 400) petPics.delete(petPics.keys().next().value); return c;
  }
  const friendly = (g, c, name, foot = FOOT, x = 0) => { const y = foot - FOOT; g.imageSmoothingEnabled = false; g.drawImage(c, BIG / 6 + x, y + 139, BIG * 2 / 3, BIG * 2 / 3); };
  // the friend in a portrait walks around its DIITO
  function pet(l, a, still, dark) { const q = Sprite.orbit(l.pal, a, still), c = petPic(l, q, !!dark); return c && { c, back: q.back, x: (q.cx - 72) * 2 }; }
  // ---- still pictures
  function still(cv, draw) { let n = 0; const go = () => { if (!draw(cv) && ++n < 40) setTimeout(go, 120); }; go(); return cv; }
  const shot = (l, dir, lid = 'on') => sheet(Sprite.data({ ...bodyOf(l), pal: 'None' }, 'idle', 1.6, whole(dir), false, lid));
  function portrait(l, { head, w = 120, dir = 1 } = {}) { const c = document.createElement('canvas'), g = c.getContext('2d'); c.className = 'figpic'; c.width = head ? 120 : w; c.height = head ? 120 : 176; g.imageSmoothingEnabled = false; const s = shot(l, head ? 0 : dir); if (head) g.drawImage(s, 9, 7, 30, 30, 0, 0, 120, 120); else { const z = 4; g.drawImage(s, w / 2 - 24 * z - 2, 172 - 46 * z, N * z, N * z); } return c; }
  // the drawers: every piece worn by whoever is looking, close up. What goes on a back is shown from behind
  const PART = { face: [14, 19, 21], hair: [8, 5, 32], hat: [8, 3, 32], mask: [12, 14, 25], top: [13, 27, 22], bot: [16, 33, 16], back: [3, 7, 42] };
  function thumb(cv, slot, q, F) { const none = { n: '' }, l = { fig: { ...F, v: 2, hat: none, mask: none, back: none, ...(slot === 'face' ? { face: q.n } : { [slot]: { ...q } }) } }, [x, y, n] = PART[slot] || PART.back; cv.width = cv.height = n * 4; const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(shot(l, slot === 'back' ? 4 : 0), x, y, n, n, 0, 0, n * 4, n * 4); return Promise.resolve(); }
  const nope = () => {}, yes = () => true;
  return { WEAR, SHELF, ROYAL, royal, SLOTS, LOCKS, ANIM, LONG, START, HANDS, cue, name, tidy, piece, of, from: of, body: bodyOf, frame, food: nope, petPic, friendly, tall, span, into, show, portrait, still, thumb, load: nope, ready: yes, whenever: yes, ink: nope, rgb, lum, BIG };
})();
