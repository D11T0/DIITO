/* MOZOW's system of magic, from TRUTH IIN TAROT. Everyone picks one of these instead of a hex code: its numeral becomes part of their name,
   its color fills their posts, and its magic is what their DIITO can do in ENTROPIIA. */
const Magic = (() => {
  const roman = n => n === 0 ? 'O' : 'X'.repeat(n / 10 | 0) + ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'][n % 10];
  // title | color | hex | second hex | magic | animal | stone | flower | how it flies in ENTROPIIA
  const ALL = `The Void|Black|#000000|#ffffff|Webs, connection|Spider|Tourmaline|Dahlia|web
Death|Dark grey|#404040||Smoke, trust|Vulture, bull|Obsidian|Petunia|puff
The World|White|#ffffff|#000000|Ink, waves, independence|Octopus|Opal|Tulip|drop
Birth|Light grey|#bfbfbf||Clouds, faith|Seagull, deer|Pearl|Lotus|puff
War, the Devil|Red|#ff0000||Blood, regeneration, karma|Fox|Ruby|Rose|heart
Conquest, the Star|Yellow|#ffff00||Sparks|Bee|Citrine|Mushroom|zing
Death, the Moon|Blue|#0000ff||Water|Fish, heron|Lapis lazuli|Hydrangea|drop
The Sun|Orange|#ff7100||Fire|Lion, falcon|Sunstone|Sunflower|spark
The Emperor|Green|#00ff00||Plants|Frog|Emerald|Monstera|seed
Famine, Queen of Wands|Violet|#6200ff||Radio waves|Dragonfly|Amethyst|Lavender|wave
The Hermit|Vermillion|#ff2d00||Clay|Monkey|Cinnabar|Cuphea|lump
The Vagrant|Chartreuse|#aaff00||Slime|Cricket|Peridot|Euphorbia|lump
Queen of Cups|Indigo|#2a00ff||Potions|Salamander|Sugilite|Indigo|drop
The Nomad|Amber|#ffc400||Sand|Tortoise|Amber|Cactus|puff
The Pirate|Cyan|#00ffff||Electricity|Eel|Aquamarine|Delphinium|bolt
Queen of Hearts|Magenta|#ff00ff||Brains, gamma|Butterfly|Fluorite|Cherry blossom|bolt
The Knight|Ochre|#ffa600||Gold|Mouse|Goldstone|Marigold|coin
The Chariot|Azure|#00aaff||Snow|Bear|Sapphire|Cornflower|flake
The Empress|Amaranth|#ff0095||Gum|Rabbit|Spinel|Amaranth|lump
The Tower|Persimmon|#ff4c00||Magma|Armadillo|Jasper|Coneflower|spark
The Odyssey|Teal|#00ffc8||Sting|Jellyfish|Turquoise|Coral|drop
Queen of Pentacles|Periwinkle|#bb00ff||X-rays|Moth|Morganite|Pansy|bolt
The Hanged Man|Khaki|#ddc4a2||Wood|Weasel|Charcoal|Tree|seed
The High Priestess|Purple|#8865e8||Thread|Snake|Purpurite|Lavender|thread
The Champion|Brown|#462810||Heat|Tiger|Zircon|Columbine|spark
The Inventor|Navy|#122159||Cold|Shark|Iolite|Bluebell|flake
Queen of Clubs|Pink|#ff80fe||Makeup|Pony, unicorn|Spinel|Peony|puff
King of Spades|Sage|#275b0a||Poisons|Iguana, dragon|Jade|Sage|drop`.split('\n').map((r, n) => { const [title, color, hex, two, magic, animal, stone, flower, shot] = r.split('|'); return { n, num: roman(n), title, color, hex: hex.toUpperCase(), two, magic, animal, stone, flower, shot }; });
  // three more that only MOZOW has. They have two colors, and they are not on the chart
  const MORE = Object.fromEntries(`29|The Machine|Dark grey, red|#404040|#ff0000|Magnetism, omnipotence|Wolf, bat|Obsidian|Rose|bolt
31|The Monster|Light grey, blue|#bfbfbf|#0000ff|Matter, soul, omnivorous|Goat, parrot|Pearl|Hydrangea|lump
36|The Wizard|White, black|#ffffff|#000000|Omnific|Starfish|Hematite|Orchid|zing`.split('\n').map(r => { const [n, title, color, hex, two, magic, animal, stone, flower, shot] = r.split('|'); return [n, { n: +n, num: roman(+n), title, color, hex: hex.toUpperCase(), two, magic, animal, stone, flower, shot }]; }));
  const get = n => ALL[n] || MORE[n], ok = n => Number.isInteger(n) && !!get(n), rare = n => !!MORE[n];
  // the closest color for somebody who joined back when it was any hex. Hue counts most
  const hsl = h => { const v = parseInt(h.slice(1), 16), [r, g, b] = [v >> 16, v >> 8 & 255, v & 255].map(q => q / 255), M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m, l = (M + m) / 2; return [d ? (M === r ? (g - b) / d + 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4) % 6 * 60 : 0, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l]; }, known = {};
  const near = hex => known[hex] ??= (() => { const [h, s, l] = hsl(hex); let best = 0, low = 9; for (let i = 0; i < 28; i++) { const [a, b, c] = hsl(ALL[i].hex), dh = Math.min(Math.abs(h - a), 360 - Math.abs(h - a)) / 180, d = dh * 3 * Math.min(s, b) + Math.abs(s - b) + Math.abs(l - c) * (Math.min(s, b) > .3 ? 1.3 : 2); if (d < low) { low = d; best = i; } } return best; })();
  const of = a => get(ok(a.num) ? a.num : near(/^#[0-9a-f]{6}$/i.test(a.hex) ? a.hex : '#777777'));
  const fill = m => m.hex;
  // the friends somebody can have: the animals of their color. The little DIITO O and DIITO II follow nobody but MOZOW
  const cap = w => w[0].toUpperCase() + w.slice(1), friends = a => { const m = of(a), own = a.name === 'MOZOW' && (m.n === 0 ? 'DIITO O' : m.n === 2 ? 'DIITO II' : ''); return [...(own ? [own] : []), ...m.animal.split(', ').map(cap)]; };
  // a friend that no longer fits its color makes room for one that does, and every friend wears the color
  const befriend = a => { const L = a.look; if (!L) return a; const F = friends(a); if (L.pal && L.pal !== 'None' && !F.includes(L.pal)) L.pal = F[0]; L.palC = fill(of(a)).toLowerCase(); return a; };

  /* the chart, laid out like MOZOW's drawing: x, y and size of every circle, and where its numeral goes */
  const MAP = { 0: [615, 490, 47], 8: [616, 584, 31, 616, 636], 11: [540, 630, 31, 538, 580], 20: [691, 633, 31, 692, 581], 5: [455, 642, 31, 454, 592], 14: [771, 643, 31, 771, 591], 16: [417, 710, 31, 350, 692], 17: [806, 714, 31, 733, 717], 13: [352, 753, 31, 352, 804], 6: [869, 757, 31, 870, 810], 1: [948, 711, 31, 947, 657], 19: [356, 875, 31, 289, 877], 12: [865, 875, 31, 924, 877], 27: [616, 793, 31, 615, 744], 24: [528, 846, 31, 454, 846], 25: [703, 849, 31, 774, 851], 22: [519, 924, 31, 446, 926], 23: [711, 923, 31, 788, 924], 26: [615, 976, 31, 615, 1028], 7: [361, 1009, 31, 361, 957], 3: [288, 1062, 31, 288, 1115], 10: [435, 1055, 31, 437, 1003], 9: [864, 1000, 31, 865, 948], 21: [795, 1048, 31, 794, 996], 4: [480, 1123, 31, 481, 1175], 15: [750, 1119, 31, 750, 1172], 18: [616, 1126, 31, 615, 1076], 2: [617, 1224, 47] };
  const TIES = [[0, 8], [1, 6], [3, 7], [18, 2]], RING = [27, 25, 23, 26, 22, 24], X = 236, Y = 424, W = 768, H = 872;
  const at = n => MAP[n], pc = (v, a) => (v / a * 100).toFixed(2) + '%';
  function chart(pick, taken = []) {
    const ring = RING.map((n, i) => `${i ? 'A97 92 0 0 1 ' : 'M'}${at(n)[0]} ${at(n)[1]}`).join('') + `A97 92 0 0 1 ${at(27)[0]} ${at(27)[1]}`, ties = TIES.map(([a, b]) => `M${at(a)[0]} ${at(a)[1]}L${at(b)[0]} ${at(b)[1]}`).join('') + ring;
    return `<div class="chart" role="group" aria-label="The magic of IIDON"><svg viewBox="${X} ${Y} ${W} ${H}" aria-hidden="true"><path class="tie" d="${ties}"/>${Object.values(MAP).map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}<path class="tie in" d="${ties}"/>${Object.values(MAP).map(([x, y, r]) => `<circle class="in" cx="${x}" cy="${y}" r="${r - 3.5}"/>`).join('')}${Object.entries(MAP).map(([n, [, , , x, y]]) => x ? `<text x="${x}" y="${y}">${roman(+n)}</text>` : '').join('')}</svg>${Object.entries(MAP).sort((a, b) => a[0] - b[0]).map(([n, [x, y, r]]) => { const m = ALL[n]; return `<button type="button" data-pnum="${n}" aria-pressed="${pick === +n}" ${taken.includes(+n) ? 'disabled' : ''} aria-label="${m.num}, ${m.title}, ${m.color}, ${m.magic}" style="left:${pc(x - X, W)};top:${pc(y - Y, H)};--r:${pc(r * 2, W)}"><i style="background:${fill(m)}"></i></button>`; }).join('')}</div>`;
  }
  return { ALL, get, rare, ok, of, near, fill, friends, befriend, chart, roman };
})();
