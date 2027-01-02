/* The DIITOs: two bodies, IIVE and ATOM. What somebody has on is kept here, and doll.js draws it: in workers of their own, so the page never waits, one picture for every step
   of a move, and every picture is kept for the next time around.
   It takes over the drawing of people from sprite.js. The little friends are still drawn there, square for square. */
const Fig = (() => {
  const { min, max, round, abs, floor, ceil } = Math;
  // ---- what there is. Each piece: its file and the name people see
  const sp = s => s.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/ ?(II|O)$/, ' $1').trim(), L = t => t.trim().split(/\s+/);
  const WEAR = {
    hair: ['', ...L('Buzz FlatTop Pixie Undercut SlickBack Pompadour Spikes Mohawk Frohawk Mullet Bowl Fringe Curl Curtain Bob Flip Wolf Long Hime Wave Ringlets Curls BigCurls Afro HighPuff Puffs Twists Locs LongLocs Cornrows Braids LongBraid SideBraid CrownBraid Pony SidePony TwinTails Pigtails Knot MessyBun Buns Mane ForeheadCurl Beehive Loops Bubbles Swoop')],
    face: L('Calm Serious Grin Pout Wow Sleepy Sly Sad Laugh Mad'),
    hat: ['', ...L('Beanie Cap Bucket Beret Headband Cowboy TopHat Wizard Party Headphones Earmuffs Bow Flowers CatEars BunnyEars Horns Crown Saturn Goggles Bobbles Astro Imperial Sunburst Diadem')],
    mask: ['', ...L('Round Shades Hearts Visor Domino EyePatch Mask Mustache Beard Relic')],
    top: L('Tee BigTee Tank Cami Hoodie CropHoodie Sweater Cardigan Turtleneck TurtleneckO TurtleneckII TrackJacket CropTrack Puffer Coat Overalls Romper Jumpsuit Dress Polo Shirt KnitVest Varsity Blazer Jersey OffShoulder PuffBlouse Poncho Raincoat Kimono PartyDress Astro ModDress Tunic CourtCoat RoyalGown RoyalRobe Armor'),
    bot: L('Slim Wide Baggy Flares Cargos Joggers TrackPants Balloon Shorts LongShorts Skirt LongSkirt Overalls Leggings BikeShorts Capris CuffedJeans RippedJeans CargoShorts LegWarmers PleatedSkirt TieredSkirt Bells'),
    shoe: ['', ...L('Sneakers Chunky HighTops Runners Platforms Loafers MaryJanes Sandals Slides AnkleBoots CombatBoots CowboyBoots RainBoots MoonBoots BunnySlippers RollerSkates KneeSocks GoGo')],
    back: ['', ...L('Cape Backpack Bow Balloon Skateboard FoxTail FishTail Bee Butterfly Feathers Jetpack Ermine FanCloak')],
    ears: ['', ...Object.keys(Doll.EARS)], wings: ['', ...Object.keys(Doll.WINGS)], tail: ['', ...Object.keys(Doll.TAIL)] }; // animal parts: nobody has any unless they pick one
  const ROYAL = { hat: L('Imperial Sunburst Diadem'), mask: ['Relic'], top: L('CourtCoat RoyalGown RoyalRobe Armor'), back: L('Ermine FanCloak') }, royal = (slot, n) => !!ROYAL[slot] && ROYAL[slot].includes(n), plainly = f => Object.keys(ROYAL).some(k => f[k] && royal(k, f[k].n)) ? { ...f, ...Object.fromEntries(Object.keys(ROYAL).filter(k => f[k] && royal(k, f[k].n)).map(k => [k, { ...f[k], n: '' }])) } : f; // only for the ones with a halo. plainly: the same look without them
  const NAME = { Astro: 'Space suit', ModDress: 'Mod dress', GoGo: 'Go-go boots', Bells: 'Bell bottoms', Bobbles: 'Bobble antennae', Goggles: 'Space goggles', Saturn: 'Saturn ring', Curl: 'Curl', CrownBraid: 'Halo braid', ForeheadCurl: 'Forehead curl', Hearts: 'Heart shades', Round: 'Glasses', EyePatch: 'Eye patch', TopHat: 'Top hat', Bee: 'Bee wings', Butterfly: 'Butterfly wings', Feathers: 'Feather wings', Hime: 'Long bangs', Pony: 'Ponytail', BigTee: 'Big tee', Tee: 'T-shirt', OffShoulder: 'Off the shoulder', PuffBlouse: 'Puff sleeves', MaryJanes: 'Mary Janes', KneeSocks: 'Socks', Imperial: 'Imperial crown', Sunburst: 'Sunburst crown', Relic: 'Relic mask', CourtCoat: 'Court coat', RoyalGown: 'Royal gown', RoyalRobe: 'Royal robe', Ermine: 'Fur cloak', FanCloak: 'Fan collar cloak' };
  const name = (slot, n) => slot === 'hat' && n === 'Astro' ? 'Space helmet' : slot === 'ears' && n ? sp(n) + (/Antennae|Fins|Gills|Feathers/.test(n) ? '' : /Moth|Cricket/.test(n) ? ' antennae' : n === 'Spider' ? ' eyes' : n === 'Jelly' ? 'fish cap' : ' ears') : slot === 'wings' && n ? sp(n).replace(/ (\w)/, q => q.toLowerCase()) + (/Legs|Stingers|Shell|Armor|Fluff/.test(n) ? '' : ' wings') : slot === 'tail' && n ? n + ' tail' : n ? NAME[n] || sp(n).replace(/(?<=\w )([A-Z])(?=[a-z])/g, c => c.toLowerCase()) : slot === 'shoe' ? 'Barefoot' : 'None';
  const SLOTS = { hair: 'Hair', face: 'Face', hat: 'Hats', mask: 'Glasses', top: 'Tops', bot: 'Bottoms', shoe: 'Shoes', back: 'Back', ears: 'Animal ears', wings: 'Animal wings and more', tail: 'Animal tails' };
  const LOCKS = { 'mask:Visor': 15, 'back:Cape': 25, 'hair:Spikes': 40, 'hat:Crown': 80, 'back:Feathers': 100 }; // these open with OMIINS somebody has earned
  const CUT = { hair: 1, hat: 1, mask: 1, top: 1, bot: 1, shoe: 1, back: 1, ears: 1, wings: 1, tail: 1 }; // what can have a color of its own
  const PATTERNS = Doll.PATTERNS, OKC = /^#[0-9a-f]{6}$/i, rgb = Doll.hx, lum = Doll.lumi, to = (c, t, k) => c.map((v, i) => round(v * (1 - k) + t[i] * k)), W = [255, 255, 255], K = [18, 16, 30], sh = (c, k) => lum(c) > .5 ? to(c, K, k) : to(c, W, k);
  const soft = h => Doll.toHex(Doll.soft(rgb(h))), second = Doll.second; // the color as it looks on somebody, and the trim that goes with it
  // ---- one look, in shape: b is the body, 0 for IIVE and 1 for ATOM. A piece is { n: which, c: color, c2: trim, p: pattern, ink: a print on the front, or with w: 1 cloth drawn all over, id: the design it was bought as }
  const INKOK = /^[A-Za-f.]{144}$/, hex = (v, d) => typeof v === 'string' && OKC.test(v) ? v.toLowerCase() : d, str = (v, n) => typeof v === 'string' ? v.slice(0, n) : '';
  const START = { hair: ['', '#1c1a22'], hat: ['', '#e8542f'], mask: ['', '#1c1a22'], top: ['Tee', '#ffffff'], bot: ['Slim', '#2b2b38'], shoe: ['Sneakers', '#ffffff'], back: ['', '#1c1a22'], ears: ['', ''], wings: ['', ''], tail: ['', ''] }; // animal parts without a color of their own have the color of the animal
  const piece = (slot, q) => { const d = START[slot], o = { n: WEAR[slot].includes(q && q.n) ? q.n : d[0], c: hex(q && q.c, d[1]) }; if (!q) return o; if (hex(q.c2)) o.c2 = hex(q.c2); if ((slot === 'top' || slot === 'bot') && q.p !== 'Plain' && Object.hasOwn(PATTERNS, q.p)) { o.p = q.p; } if (INKOK.test(q.ink) && /[^.]/.test(q.ink)) { o.ink = q.ink; if (slot !== 'top' || q.w) o.w = 1; } if (/^[\w-]{6,40}$/.test(q.id || '')) o.id = q.id; return o; };
  function tidy(f) { const o = { v: 1, b: f && f.b ? 1 : 0, skin: hex(f && f.skin, '#ffffff'), eye: hex(f && f.eye, ''), face: WEAR.face.includes(f && f.face) ? f.face : 'Calm', dots: f && /^[46]$/.test(f.dots) ? +f.dots : 0, dotC: hex(f && f.dotC, '#000000') }; for (const k in CUT) o[k] = piece(k, f && f[k]); return o; }
  // somebody who has not been to the DESIIGNER since these bodies came: everything they had on, as close as it gets
  const WAS = {
    hair: { Buzz: 'Buzz', Taper: 'Buzz', 'Crew cut': 'Buzz', Fade: 'Undercut', 'High top': 'FlatTop', Thinning: 'Buzz', 'French crop': 'Fringe', Short: 'Pixie', 'Side part': 'Undercut', 'Slick back': 'SlickBack', Quiff: 'Pompadour', Undercut: 'Undercut', Pixie: 'Pixie', Bowl: 'Bowl', Curl: 'Curl', Spikes: 'Spikes', Mohawk: 'Mohawk', Fringe: 'Fringe', Curtains: 'Curtain', Shag: 'Wolf', 'Wolf cut': 'Wolf', Mullet: 'Mullet', Bob: 'Bob', 'Side bob': 'Flip', Long: 'Long', 'Long bangs': 'Hime', 'Swept long': 'SidePony', 'Long waves': 'Wave', 'Half up': 'Knot', Curls: 'Curls', 'Curly crop': 'Curls', 'Curly bob': 'BigCurls', 'Long curls': 'Ringlets', Afro: 'Afro', 'Big afro': 'Afro', 'Afro puffs': 'Puffs', Frohawk: 'Frohawk', 'Short locs': 'Locs', Locs: 'LongLocs', Twists: 'Twists', Cornrows: 'Cornrows', 'Box braids': 'LongLocs', 'Bantu knots': 'Twists', Braids: 'Braids', 'Side braid': 'SideBraid', Ponytail: 'Pony', 'High pony': 'Pony', Pigtails: 'Pigtails', Bun: 'Knot', 'Low bun': 'Knot', 'Messy bun': 'MessyBun', 'Space buns': 'Buns' },
    hat: { Beanie: 'Beanie', Cap: 'Cap', 'Backwards cap': 'Cap', Bucket: 'Bucket', Beret: 'Beret', Headband: 'Headband', Bandana: 'Headband', Durag: 'Beanie', Headscarf: 'Beanie', Turban: 'Beanie', Hood: 'Beanie', Fedora: 'Cowboy', Cowboy: 'Cowboy', 'Straw hat': 'Cowboy', 'Top hat': 'TopHat', Graduate: 'TopHat', Chef: 'TopHat', 'Hard hat': 'Bucket', Sailor: 'Beret', Pirate: 'Cowboy', Wizard: 'Wizard', Party: 'Party', Santa: 'Beanie', Propeller: 'Cap', Headphones: 'Headphones', Earmuffs: 'Earmuffs', 'Cat ears': 'CatEars', 'Bear ears': 'CatEars', 'Bunny ears': 'BunnyEars', Horns: 'Horns', Antlers: 'Horns', Bow: 'Bow', Flower: 'Flowers', 'Flower crown': 'Flowers', Sprout: 'Flowers', Tiara: 'Crown', Crown: 'Crown' },
    mask: { Hero: 'Domino', Domino: 'Domino', Cowl: 'Domino', Ninja: 'Mask', Luchador: 'Domino', Masquerade: 'Domino', Butterfly: 'Domino', 'Half mask': 'Domino', Bandit: 'Mask', 'Face mask': 'Mask', Glasses: 'Round', Round: 'Round', 'Cat eye': 'Round', Shades: 'Shades', Aviators: 'Shades', 'Heart shades': 'Hearts', 'Star shades': 'Hearts', 'Pixel shades': 'Shades', '3D': 'Shades', Monocle: 'Round', Eyepatch: 'EyePatch', Goggles: 'Visor', 'Ski goggles': 'Visor', VR: 'Visor', Visor: 'Visor', Mustache: 'Mustache', Goatee: 'Beard', Beard: 'Beard', 'Long beard': 'Beard' },
    face: { Calm: 'Calm', Happy: 'Grin', Wink: 'Sly', Sleepy: 'Sleepy', Sparkle: 'Grin', Big: 'Calm', Wide: 'Wow', Lashes: 'Grin', Brows: 'Serious', Bored: 'Sleepy', Tired: 'Sleepy', Angry: 'Mad', Worried: 'Sad', Tear: 'Sad', Scar: 'Serious', Dizzy: 'Wow', 'Cat eyes': 'Sly' },
    top: { O: 'TurtleneckO', II: 'TurtleneckII', Tank: 'Tank', Cami: 'Cami', 'Button up': 'Shirt', Sweater: 'Sweater', Argyle: 'Sweater', Hoodie: 'Hoodie', Jacket: 'TrackJacket', Varsity: 'Varsity', Puffer: 'Puffer', Vest: 'KnitVest', Suit: 'Blazer', Overalls: 'Overalls', Jersey: 'Jersey' },
    legs: { Pants: 'Slim', Baggy: 'Baggy', Flares: 'Flares', Cuffs: 'Wide', Rolled: 'LongShorts', Cargo: 'Cargos', Track: 'TrackPants', Sweats: 'Joggers', Shorts: 'Shorts', Socks: 'Shorts', Skirt: 'Skirt', Kilt: 'Skirt', Layered: 'Skirt', Tutu: 'Skirt', 'Long skirt': 'LongSkirt' },
    cape: { Cape: 'Cape', 'Star cape': 'Cape', Cloak: 'Cape', Bow: 'Bow', Backpack: 'Backpack', Satchel: 'Backpack', Guitar: 'Backpack', Skateboard: 'Skateboard', Surfboard: 'Skateboard', Balloon: 'Balloon', Tail: 'FoxTail', 'Fluffy tail': 'FoxTail', Fin: 'FishTail', 'Fairy wings': 'Bee', 'Bat wings': 'Feathers', 'Dragon wings': 'Feathers', 'Butterfly wings': 'Butterfly', Wings: 'Feathers' } };
  const memo = new WeakMap();
  function of(l) {
    if (!l) return tidy(null); if (l.fig) { let q = memo.get(l.fig); if (!q) memo.set(l.fig, q = tidy(l.fig)); return q; } let q = memo.get(l); if (q) return q;
    const her = /Cami/.test(l.top) || /skirt|Tutu|Layered/i.test(l.legs) || /Butterfly|Fairy/.test(l.cape) || l.body === 'Curvy' || /^(Long|Bob|Side bob|Pigtails|Space buns|Messy bun|Half up|Afro puffs|Braids)/.test(l.hair), P = { Stripe: 'Stripes', Star: 'Stars', Heart: 'Hearts', 'Tie dye': 'Dots', Split: 'Checks', Camo: 'Dots' };
    q = tidy({ b: her ? 0 : 1, skin: l.skin, eye: l.eyeC, face: WAS.face[l.face], hair: { n: WAS.hair[l.hair] || '', c: l.hairC }, hat: { n: WAS.hat[l.hat] || '', c: l.hatC }, mask: { n: WAS.mask[l.mask] || '', c: l.maskC }, top: { n: WAS.top[l.top] || (her ? 'Tee' : 'BigTee'), c: l.topC, p: P[l.top] }, bot: { n: l.top === 'Overalls' ? 'Overalls' : WAS.legs[l.legs] || 'Slim', c: l.legsC, p: { Checks: 'Checks', Stripes: 'Pinstripes', Camo: 'Dots' }[l.legs] }, shoe: { n: /boots/i.test(l.legs) ? 'AnkleBoots' : 'Sneakers', c: /boots/i.test(l.legs) ? '#4a3226' : '#ffffff' }, back: { n: WAS.cape[l.cape] || '', c: l.capeC } });
    memo.set(l, q); return q;
  }
  // ---- getting the pictures, one at a time, from the workers
  const ANIM = {}, LONG = {}; for (const k in Doll.ANIM) { ANIM[k] = { f: Doll.ANIM[k].f }; LONG[k] = Doll.ANIM[k].sec; } LONG.idle = 3.2; LONG.a = LONG.s = LONG.web = LONG.webs = 1.4;
  const WHEN = Doll.WHEN, MOOD = { wave: 'Grin', yay: 'Laugh', sad: 'Sad', sleep: 'Sleepy' }, BOX = new Map(), LASTOK = new Map(), want = new Map(), sent = new Map(), crew = []; let moved = 0, nextId = 1, slow = null; const BOXMAX = 1100;
  const key = f => f._k || (Object.defineProperty(f, '_k', { value: JSON.stringify(f), configurable: true }), f._k);
  const SRC = (document.querySelector('script[src*="doll.js"]') || {}).src || 'doll.js';
  function hire() { if (crew.length || slow) return; try { for (let i = 0; i < ((navigator.hardwareConcurrency || 2) > 3 ? 2 : 1); i++) { const w = new Worker(SRC), q = { w, n: 0 }; w.onmessage = e => { q.n--; done(e.data.id, e.data.p); pump(); }; w.onerror = () => { if (!slow) { slow = 1; crew.length = 0; for (const [id, j] of sent) { sent.delete(id); want.set(j.k, j); } pump(); } }; crew.push(q); if (INKS) w.postMessage({ inks: INKS }); } } catch (e) { slow = 1; } }
  const edged = (p, k) => { // pixels become a canvas, with the ring around it, which turns white on a black page
    const { w, h, d } = p, c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').putImageData(new ImageData(d, w, h), 0, 0); const full = i => d[i * 4 + 3] > 0, edge = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (!full(i) && (x > 1 && full(i - 2) || x < w - 2 && full(i + 2) || y > 1 && full(i - 2 * w) || y < h - 2 && full(i + 2 * w))) edge.push(i); }
    c.edge = edge; c.x = p.x; c.y = p.y; c.hx0 = p.hx; c.hy0 = min(p.hy, p.top - 4); return c; };
  function done(id, p) { const j = sent.get(id); if (!j) return; sent.delete(id); moved++; if (j.ok) return j.ok(p); if (!p) return; const c = edged(p); BOX.set(j.k, c); LASTOK.delete(j.k0); LASTOK.set(j.k0, { c, flip: j.flip, a: j.a }); if (LASTOK.size > 90) LASTOK.delete(LASTOK.keys().next().value); while (BOX.size > BOXMAX) BOX.delete(BOX.keys().next().value); }
  // what is on screen now goes first, and what nobody has asked for again in a while is left out
  function pump() {
    hire(); const t = performance.now(); if (slow) { if (!pump.t && want.size) pump.t = setTimeout(() => { pump.t = 0; const j = best(t); if (j) { let p = null; try { p = Doll.picture(j.F, j.a, j.f, j.yaw, j.face, j.q); } catch (e) { /* nothing to show */ } sent.set(j.id = nextId++, j); done(j.id, p); } pump(); }, 4); return; }
    for (const q of crew) while (q.n < 2 && want.size) { const j = best(t); if (!j) return; j.id = nextId++; sent.set(j.id, j); q.n++; q.w.postMessage({ id: j.id, F: j.F, a: j.a, f: j.f, yaw: j.yaw, face: j.face, q: j.q }); }
  }
  function best(t) { let b = null; for (const [k, j] of want) { if (!j.keep && t - j.at > 2500) { want.delete(k); continue; } if (!b || j.at > b.at) b = j; } if (b) want.delete(b.k); return b; }
  const going = k => { for (const j of sent.values()) if (j.k === k) return true; return false; };
  function ask(j, late) { const o = want.get(j.k), at = performance.now() - (late || 0); if (o) { o.at = max(o.at, at); return; } if (!j.ok && going(j.k)) return; j.at = at; want.set(j.k, j); pump(); }
  // which pictures a move is made of, t seconds in: [move, picture, direction]. Nothing here depends on who it is
  const side = dir => { const d = (dir % 8 + 8) % 8; return d > 4 ? [8 - d, true] : [d, false]; };
  function pick(a, t, dir) { const A = ANIM[a], f = Doll.ANIM[a].cast ? Doll.cue(t) : floor((t % LONG[a] + LONG[a]) % LONG[a] / LONG[a] * A.f) % A.f; return [A, f, ...side(dir)]; }
  /* one picture of somebody: { c: a canvas, x, y: where it goes from the spot between the feet, flip }. null while it is still being drawn for the first time */
  function frame(l, a, f, dir, ms) { return shot(of(l), l && l.halo, l && l.halo2, a, f, dir, ms); }
  const job = (F, a, f, dir, mood) => { const [d, flip] = side(dir), face = mood || MOOD[a] || F.face, k0 = key(F); return { k: k0 + a + f + '|' + d + face, k0, F, a, f, d, yaw: d * 45, face, flip }; };
  // the rest of a move is drawn ahead of time, in order. Until it is there, the nearest picture of the same move stands in, so nobody ever jumps to something else
  const AHEAD = new Map(), stem = j => j.k0 + j.a + '|' + j.d + j.face, nth = (j, f) => j.k0 + j.a + f + '|' + j.d + j.face;
  function whole(j) { const n = ANIM[j.a].f, k = stem(j), t = performance.now(), was = AHEAD.get(k); if (was && t - was < 1500) return; AHEAD.delete(k); AHEAD.set(k, t); if (AHEAD.size > 400) AHEAD.delete(AHEAD.keys().next().value); for (let i = 1; i < n; i++) { const f = (j.f + i) % n, q = nth(j, f); if (!BOX.has(q)) ask({ ...j, f, k: q }, 300 + i); } }
  function close(j) { const n = ANIM[j.a].f; for (let i = 1; i <= n / 2; i++) { const c = BOX.get(nth(j, (j.f - i + n) % n)) || BOX.get(nth(j, (j.f + i) % n)); if (c) return c; } if (j.face !== j.F.face) { const o = { ...j, face: j.F.face }, c = BOX.get(nth(o, j.f)); if (c) return c; } return null; }
  function shot(F, halo, halo2, a, f, dir, mood) {
    const j = job(F, a, f, dir, mood); let c = BOX.get(j.k); whole(j); if (c) { BOX.delete(j.k); BOX.set(j.k, c); } else { ask(j); c = close(j); if (!c) { const w = LASTOK.get(j.k0); if (!w) return null; return { c: ringed(haloed(w.c, halo), halo, halo2), flip: w.flip, bare: w.c, old: 1 }; } }
    haloed(c, halo); return { c: ringed(c, halo, halo2), flip: j.flip, bare: c };
  }
  const haloed = (c, halo) => { if (halo) { c.hx = c.hx0; c.hy = c.hy0; } else c.hx = undefined; return c; };
  // the halo of somebody MOZOW picked: metal rings that float over the head, hair and hat, go up and down a little and catch the light. sprite.js draws them
  const RINGED = new Map(), bob = r => round(Math.sin(r.f / 30 * 2 * Math.PI) * 1.2); let ids = 0;
  function ringed(c, a, b) {
    if (c.hx === undefined || !/^#[0-9a-f]{6}$/.test(a || '')) return c; const r = Sprite.rim(a, b, document.documentElement.hasAttribute('data-night')), k = (c._id ||= ++ids) + r.k; let o = RINGED.get(k); if (o) return o;
    const x = c.hx - r.cx, y = c.hy - r.y + bob(r), x0 = min(c.x, x), y0 = min(c.y, y); o = document.createElement('canvas'); o.width = max(c.x + c.width, x + r.width) - x0; o.height = max(c.y + c.height, y + r.height) - y0; o.x = x0; o.y = y0; const g = o.getContext('2d'); g.drawImage(c, c.x - x0, c.y - y0); g.drawImage(r, x - x0, y - y0);
    RINGED.set(k, o); if (RINGED.size > 240) RINGED.delete(RINGED.keys().next().value); return o;
  }
  // the same line in white, for a black page
  const pale = c => { if (c.pale || !c.edge) return c.pale; const o = c.pale = document.createElement('canvas'); o.width = c.width; o.height = c.height; o.x = c.x; o.y = c.y; const g = o.getContext('2d'); g.fillStyle = '#fff'; for (const i of c.edge) g.fillRect(i % c.width, i / c.width | 0, 1, 1); return o; };
  const stamp = (g, q, x, y, z = 1) => { const { c, flip } = q; if (!flip) g.drawImage(c, x + c.x * z, y + c.y * z, c.width * z, c.height * z); else { g.save(); g.translate(x, 0); g.scale(-1, 1); g.drawImage(c, c.x * z, y + c.y * z, c.width * z, c.height * z); g.restore(); } };
  // ---- what the app asks for by its old names. Gives [move, seconds, direction, how high it is, mood]
  const FOODS = /^(apple|banana|cookie|pizza|donut|melon|snack)$/;
  function act(a, t, dir) {
    const hop = (n, h) => { const u = t * n % 1; return abs(Math.sin(u * Math.PI)) * h; };
    switch (a) {
      case 'walk': return ['walk', t * 1.25, dir, 0]; case 'run': return ['run', t, dir, 0]; case 'wave': return ['wave', t, dir, 0]; case 'low': return ['sad', t, dir, 0]; case 'glad': return ['idle', t, dir, 0, 'Grin'];
      case 'jump': return ['yay', t, dir, hop(1, 26)]; case 'hop': return ['yay', t, dir, hop(2.2, 9)]; case 'danceA': return [floor(t / 1.6) % 2 ? 'yay' : 'hit', t, [0, 1, 0, 7][floor(t * 2.4) % 4], hop(2.4, 4), 'Laugh']; case 'love': return ['yay', t * .7, dir, hop(1.4, 4)];
      case 'squat': return ['idle', t, dir, 0]; case 'faint': return t % 2.3 < .3 ? ['hit', t, dir, 0, 'Wow'] : ['idle', 2.3, dir, 0, 'Sleepy']; case 'claws': case 'shoot': return [a === 'claws' ? 's' : 'a', .2 + t % 1.6, dir, 0]; case 'grab': return ['a', min(.85, .15 + t * 1.1), dir, 0]; /* a hand goes into the fridge */ case 'special': return ['s', t, dir, 0];
      case 'dangle': return ['hit', t, dir, 0, 'Wow']; case 'climb': return ['yay', t * 1.4, 0, 0]; case 'sleep': case 'bed': return ['idle', 2.3, dir, 0, 'Sleepy']; case 'drink': return ['eat', t, abs(dir) > 1 ? dir > 4 ? 7 : 1 : dir, 0]; case 'nap': return ['idle', 2.3, dir, 0, 'Sleepy'];
    } if (FOODS.test(a)) return ['eat', t, dir > 4 ? 7 : dir > 1 ? 1 : dir, 0]; return ANIM[a] ? [a, t, dir, 0] : ['idle', t, dir, 0];
  }
  function now(l, a, t, dir = 0, lid) { const [m, T, d, up, mood] = act(a || 'idle', t, dir), [A, f] = pick(m, T, d), q = frame(l, m, f, d, mood); return q && { ...q, up, m, f, d }; }
  // where the hand that eats is, for the food: [from the front, turned a little]
  const BITE = Doll.bites();
  /* a whole portrait on 432 squares: a DIITO's own squares are two of them, a friend's are three. That makes a friend exactly as big as it always was */
  const BIG = 432, FOOT = 405, old = { show: Sprite.show, data: Sprite.data };
  // somebody with their friend, on a canvas of 432 squares. False while there is nothing of them to show yet. g._new: 0 when the picture is still the same one
  function into(g, l, a, t, dir, foot = FOOT, lid, force, bare) {
    const q = now(l, a, t, dir, lid), pal = l && l.pal && l.pal !== 'None', eats = q && q.m === 'eat'; if (!q) { g._new = 0; return g._l === l; } if (!force && !pal && !eats && g._c === q.c && g._f === q.flip && g._u === q.up && g._t === foot) { g._new = 0; return true; } Object.assign(g, { _pet: null, _l: l, _c: pal || eats ? null : q.c, _f: q.flip, _u: q.up, _t: foot, _new: 1 });
    g.imageSmoothingEnabled = false; g.clearRect(0, 0, BIG, BIG); const pt = pal ? pet(l, a, 0, bare) : null; if (pt && pt.back) friendly(g, pt.c, l.pal, foot, pt.x); stamp(g, bare && q.bare ? { ...q, c: q.bare } : q, BIG / 2, foot - q.up * 2, 2); g._q = q; if (bare && q.bare && pale(q.bare)) stamp(g, { c: q.bare.pale, flip: q.flip }, BIG / 2, foot - q.up * 2, 2); food(g, q, a, t, BIG / 2, foot, 2); if (pt && !pt.back) friendly(g, pt.c, l.pal, foot, pt.x); return true;
  }
  function show(cv, l, a = 'idle', t = 1, dir = 0, dark, lid) { if (!cv) return; if (cv.width !== BIG || cv.height !== BIG) cv.width = cv.height = BIG; const g = cv.getContext('2d'); if (!into(g, l, a, t, dir, FOOT, lid, 1, dark)) return g.clearRect(0, 0, BIG, BIG); if (!dark) return; // on black the line is white
    const q = g._q, b = q && q.bare; if (b && b.hx !== undefined && l.halo) { const h = Sprite.rim(l.halo, l.halo2, 1), s = q.flip ? -1 : 1; g.drawImage(h, BIG / 2 + (s < 0 ? -b.hx - h.width + h.cx : b.hx - h.cx) * 2, FOOT - q.up * 2 + (b.hy - h.y + bob(h)) * 2, h.width * 2, h.height * 2); } } // the rings shine by themselves and get no line
  const pic = {}; function snack(k, n) { const u = k + n; if (!pic[u]) { pic[u] = new Image(); pic[u].src = Sprite.snack(k, n); } return pic[u]; }
  setTimeout(() => { for (const k of Sprite.FOODS) for (let n = 0; n < 4; n++) snack(k, n); }, 1500); // ready before the first bite
  function food(g, q, a, t, x, y, z) { if (q.m !== 'eat' || q.old) return; const [bx, by] = BITE[q.d && q.d !== 8 ? 1 : 0][q.f], s = q.flip || q.d === 7 ? -1 : 1, X = x + s * bx * z, Y = y - by * z; if (a === 'drink') { g.fillStyle = '#181622'; g.fillRect(round(X - 5 * z), round(Y - 7 * z), 10 * z, 13 * z); g.fillStyle = '#e6f6ff'; g.fillRect(round(X - 4 * z), round(Y - 6 * z), 8 * z, 11 * z); g.fillStyle = '#4db5f0'; const h = max(2, 9 - floor(t) * 2); g.fillRect(round(X - 4 * z), round(Y + (5 - h) * z), 8 * z, h * z); return; } const im = snack(FOODS.test(a) && a !== 'snack' ? a : 'apple', min(3, floor(max(0, t) / 1.15))); if (im.complete && im.naturalWidth) { const w = im.naturalWidth * 2.5 * z, h = im.naturalHeight * 2.5 * z; g.drawImage(im, round(X - w / 2), round(Y - h / 2), w, h); } }
  // a FRIIEND goes onto a canvas of 432 from its 144 squares, every one of them as big as a square of a DIITO
  const friendly = (g, c, name, foot = FOOT, x = 0) => { const y = foot - FOOT; g.imageSmoothingEnabled = false; g.drawImage(c, BIG / 6 + x, y + 139, BIG * 2 / 3, BIG * 2 / 3); };
  // how high somebody reaches over their feet, halo and hat included
  const tall = l => { const q = now(l, 'idle', .1, 0); return q ? Math.ceil(-q.c.y * 2 / 12) * 12 : 330; };
  /* Every drawing of a friend is a canvas of its own that is never written over, made of filled squares. With one shared canvas an iPhone showed the friend of somebody else.
     q: what it is doing, as Sprite.solo takes it. It stands in the middle of its 144 squares */
  const petPics = new Map();
  function petPic(l, q, dark) {
    const T = floor((q.trick ? q.w : q.t % 1.2) * 10) / 10, k = [l.pal, l.palC, q.trick, q.walk, q.right, q.look, T, dark].join(); let c = petPics.get(k); if (c) { petPics.delete(k); petPics.set(k, c); return c; }
    const f = Sprite.solo({ pal: l.pal, palC: l.palC }, dark, { trick: q.trick, walk: q.walk, right: q.right, look: q.look, t: T, w: T }); if (!f) return null; c = document.createElement('canvas'); c.width = c.height = 144; const x = c.getContext('2d');
    for (let j = 0; j < 144; j++) for (let i = 0; i < 144;) { const v = f[j * 144 + i]; let n = i + 1; while (n < 144 && f[j * 144 + n] === v) n++; if (v) { x.fillStyle = `rgb(${v & 255},${v >> 8 & 255},${v >> 16 & 255})`; x.fillRect(i, j, n - i, 1); } i = n; }
    petPics.set(k, c); if (petPics.size > 400) petPics.delete(petPics.keys().next().value); return c;
  }
  // the friend in a portrait walks around its DIITO
  function pet(l, a, still, dark) { const q = Sprite.orbit(l.pal, a, still), c = petPic(l, q, !!dark); return c && { c, back: q.back, x: (q.cx - 72) * 2 }; }
  // ---- still pictures. They come when the pieces are there: whoever asked gets a canvas now and the picture a moment later
  const waits = new Set(); function still(cv, draw) { const go = () => { if (draw(cv)) { waits.delete(go); return true; } return false; }; if (!go()) waits.add(go); return cv; }
  let seen = -1; setInterval(() => { if (!waits.size || seen === moved) return; seen = moved; for (const f of [...waits]) f(); }, 120);
  // one person in a picture of their own, cut around the body, or only the head
  function portrait(l, { head, w = 120, dir = 1, a = 'idle' } = {}) { const c = document.createElement('canvas'); c.className = 'figpic'; c.width = head ? 64 : w; c.height = head ? 64 : 176; return still(c, cv => { const q = now(l, a, .1, dir); if (!q || q.old) return false; const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; g.clearRect(0, 0, cv.width, cv.height); stamp(g, q, cv.width / 2, head ? 138 : cv.height - 8); return true; }); }
  // the drawers of the DESIIGNER: every piece worn by whoever is looking, close up. Animal wings and tails and what goes on a back are shown from behind
  const PART = { face: [56, 66, 128, 138], hair: [46, 48, 138, 140], hat: [46, 42, 142, 138], mask: [56, 66, 128, 138], ears: [46, 42, 142, 138], top: [44, 114, 140, 210], bot: [50, 134, 134, 218], shoe: [64, 162, 120, 218], back: [26, 84, 158, 216], wings: [26, 72, 158, 204], tail: [32, 106, 142, 216] }, TH = new Map();
  function thumb(cv, slot, q, F) {
    const none = { n: '' }, bare = { hat: none, mask: none, back: none, ears: none, wings: none, tail: none }, L1 = { ...F, ...bare, ...(slot === 'face' ? { face: q.n } : { [slot]: { ...q } }) }; if (slot === 'hair') L1.hair = { ...q }; if (slot === 'bot' && /Dress|Gown|Robe|Coat|suit|Romper|Overalls|Kimono|Astro|Tunic/i.test(F.top.n)) L1.top = { n: 'Tank', c: F.top.c };
    const b = PART[slot], yaw = /back|wings|tail/.test(slot) ? 150 : slot === 'face' ? 20 : 30, k = 'th' + slot + JSON.stringify(L1), put = p => {
      let v = b; if (p && /hair|hat|ears|face|mask/.test(slot)) { const c = p.c, x = p.x + 92, y = p.y + 212, n = Math.min(b[3] - b[1], Math.max(62, Math.ceil(Math.max(b[3] - y, c.width)) + 4)), m = Math.round(x + c.width / 2); v = [m - (n >> 1), b[3] - n, m - (n >> 1) + n, b[3]]; } // as close as the piece allows
      cv.width = v[2] - v[0]; cv.height = v[3] - v[1]; if (p) cv.getContext('2d').drawImage(p.c, p.x + 92 - v[0], p.y + 212 - v[1]); };
    if (TH.has(k)) { put(TH.get(k)); return Promise.resolve(); } cv.width = b[2] - b[0]; cv.height = b[3] - b[1];
    return new Promise(ok => ask({ k: k + nextId++, k0: k, F: L1, a: 'idle', f: 2, yaw, face: slot === 'face' ? q.n : F.face, q: { box: b, flap: /wings|back/.test(slot) ? .3 : undefined }, keep: 1, ok: p => { if (p) { const o = { c: edged(p), x: p.x, y: p.y }; TH.set(k, o); if (TH.size > 500) TH.delete(TH.keys().next().value); put(o); } ok(); } }, 400));
  }
  // somebody's first pictures, ready before they come into sight
  const load = l => { const F = of(l); for (let f = 0; f < ANIM.idle.f; f += 1) { const j = job(F, 'idle', f, 0); if (!BOX.has(j.k)) ask({ ...j, keep: f < 1 }, 300 + f); } };
  const ready = l => { const j = job(of(l), 'idle', pick('idle', .1, 1)[1], 1); if (BOX.has(j.k)) return true; ask({ ...j, keep: 1 }, 200); return false; };
  let INKS = null; const ink = f => { INKS = {}; for (const c of 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdef') INKS[c] = rgb(f(c)); Doll.inks(INKS); for (const q of crew) q.w.postMessage({ inks: INKS }); };
  return { WEAR, ROYAL, royal, plainly, SLOTS, LOCKS, PATTERNS, CUT, ANIM, LONG, WHEN, START, name, tidy, piece, of, from: of, frame, shot, now, act, stamp, food, petPic, friendly, tall, into, show, portrait, still, thumb, load, ready, ink, rgb, lum, sh, soft, second, BIG, get moved() { return moved; } };
})();
