/* MOZOW's system of magic, from TRUTH IIN TAROT. Everyone picks one of these instead of a hex code: its numeral becomes part of their name,
   its color fills their posts, and its magic is what their DIITO can do in ENTROPIIA. 37 is the wish and 38 is the weapon. */
const Magic = (() => {
  const roman = n => n === 0 ? 'O' : n === 37 ? '∞' : n === 38 ? '-∞' : 'X'.repeat(n / 10 | 0) + ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'][n % 10];
  // title | color | hex | second hex | magic | animal | stone | flower | button | what it does to somebody | how it looks | how it gets there | what the picker says
  const ALL = `The Void|Black|#000000|#ffffff|Webs, connection|Spider|Tourmaline|Dahlia|Webs|web|thread|Wraps someone up in a web
Death|Dark grey|#404040||Smoke, trust|Vulture, bull|Obsidian|Petunia|Smoke|smoke|puff|Hides someone in smoke
The World|White|#ffffff|#000000|Ink, waves, independence|Octopus|Opal|Tulip|Ink|ink|drop|Covers someone in ink
Birth|Light grey|#bfbfbf||Clouds, faith|Seagull, deer|Pearl|Lotus|Clouds|cloud|puff|Lifts someone up on a cloud
War, the Devil|Red|#ff0000||Blood, regeneration, karma|Fox|Ruby|Rose|Karma|heal|ring|Gives everyone close by new life
Conquest, the Star|Yellow|#ffff00||Fungus, vibrations|Bee|Citrine|Mushroom|Buzz|shake|ring|Shakes everyone close by
Death, the Moon|Blue|#0000ff||Water|Fish, heron|Lapis lazuli|Hydrangea|Water|push|ring|A wave that washes everyone back
The Sun|Orange|#ff7100||Fire|Lion, falcon|Sunstone|Sunflower|Fire|run|spark|Hot feet. They run in circles
The Emperor|Green|#00ff00||Plants|Frog|Emerald|Monstera|Plants|bloom|seed|Makes flowers grow all over someone
Famine, Queen of Wands|Violet|#6200ff||Hair, radio waves|Dragonfly|Amethyst|Lavender|Hair|hair|curl|Grows someone enormous hair
The Hermit|Vermillion|#ff2d00||Clay|Monkey|Cinnabar|Cuphea|Clay|stone|lump|Turns someone into clay
The Vagrant|Chartreuse|#aaff00||Slime|Cricket|Peridot|Euphorbia|Slime|melt|lump|Melts someone into a puddle
Queen of Cups|Indigo|#2a00ff||Mucus, duplicate|Salamander|Sugilite|Indigo|Double|double|drop|Makes three of someone
The Nomad|Amber|#ffc400||Sand|Tortoise|Amber|Cactus|Sand|sleep|puff|Puts someone to sleep
The Pirate|Cyan|#00ffff||Electricity|Eel|Aquamarine|Delphinium|Zap|zap|bolt|A shock that makes their hair stand up
Queen of Hearts|Magenta|#ff00ff||Brains, gamma|Butterfly|Fluorite|Cherry blossom|Gamma|grow|bolt|Makes someone gigantic
The Knight|Ochre|#ffa600||Gold|Mouse|Goldstone|Marigold|Gold|stone|coin|Turns someone into gold
The Chariot|Azure|#00aaff||Snow|Bear|Sapphire|Cornflower|Snow|freeze|flake|Freezes someone in a block of ice
The Empress|Amaranth|#ff0095||Gum|Rabbit|Spinel|Amaranth|Gum|bubble|lump|Floats someone off in a gum bubble
The Tower|Persimmon|#ff4c00||Magma|Armadillo|Jasper|Coneflower|Magma|launch|below|Shoots someone into the sky
The Odyssey|Teal|#00ffc8||Toxin|Jellyfish|Turquoise|Coral|Toxin|woozy|drop|Makes someone wobbly
Queen of Pentacles|Periwinkle|#bb00ff||X-rays|Moth|Morganite|Pansy|X-ray|xray|bolt|Shows someone's bones
The Hanged Man|Khaki|#ddc4a2||Wood|Weasel|Charcoal|Tree|Hang|flip|seed|Hangs someone upside down
The High Priestess|Purple|#8865e8||Thread|Snake|Purpurite|Lavender|Thread|pull|thread|Reels someone in
The Champion|Brown|#462810||Heat|Tiger|Zircon|Columbine|Heat|melt|spark|Melts someone in the heat
The Inventor|Navy|#122159||Cold|Shark|Iolite|Bluebell|Cold|freeze|flake|Freezes someone solid
Queen of Clubs|Pink|#ff80fe||Makeup|Pony, unicorn|Spinel|Peony|Makeup|makeover|puff|A new look, for a moment
King of Spades|Sage|#275b0a||Poisons|Iguana, dragon|Jade|Sage|Potion|shrink|drop|Shrinks someone down
The Marionette|White, clear|#ffffff|#bfe9ff|Glass|Cat|Clear quartz|Baby's breath|Glass|glass|shard|Turns someone to glass
The Machine|Dark grey, red|#404040|#ff0000|Magnetism, omnipotence|Wolf, bat|Obsidian|Rose|Magnet|pull|bolt|Pulls someone over
The Watcher|Black, clear|#000000|#8a8a96|Space, invisibility, portals|Elephant, owl|Clear quartz|Baby's breath|Portal|warp|below|Drops someone through a portal
The Monster|Light grey, blue|#bfbfbf|#0000ff|Matter, soul|Goat, parrot|Pearl|Hydrangea|Swap|swap|bolt|Trades places with someone
The Witch|Black, violet|#000000|#6200ff|Mind control|Swan|Tourmaline|Dahlia|Hypnotize|dance|curl|Makes someone dance
The Magician|Black, green|#000000|#00ff00|Omnibenevolence|Crow|Tourmaline|Dahlia|Kindness|heal|ring|Sends love to everyone close by
The Warrior|White, magenta|#ffffff|#ff00ff|Future vision|Dove|Opal|Lotus|Fortune|fate|star|Tells someone their future
The Mime|White, yellow|#ffffff|#ffff00|Omnimalevolence|Eagle|Opal|Lotus|Box|box|star|Traps someone in an invisible box
The Wizard|White, black|#ffffff|#000000|Omnific|Starfish|Hematite|Orchid|Dice|any|dice|Rolls the dice. Anything can happen
The Wish|Rainbow|#ffffff|rainbow|Bubbles, omnifarious|Alien|Diamond|Dandelion|Wish|bubble|star|Floats someone off in a rainbow bubble
The Weapon|Grey, chrome|#808080|chrome|Source, omnipresence, omniscience|Alien|Mercury|Orchid|Chrome|stone|shard|Turns someone to chrome`.split('\n').map((r, n) => { const [title, color, hex, two, magic, animal, stone, flower, word, fx, shot, says] = r.split('|'); return { n, num: roman(n), title, color, hex: hex.toUpperCase(), two, magic, animal, stone, flower, word, fx, shot, says }; });
  const ok = n => Number.isInteger(n) && n >= 0 && n < ALL.length;
  // the closest color for somebody who joined back when it was any hex. Hue counts most
  const hsl = h => { const v = parseInt(h.slice(1), 16), [r, g, b] = [v >> 16, v >> 8 & 255, v & 255].map(q => q / 255), M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m, l = (M + m) / 2; return [d ? (M === r ? (g - b) / d + 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4) % 6 * 60 : 0, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l]; }, known = {};
  const near = hex => known[hex] ??= (() => { const [h, s, l] = hsl(hex); let best = 0, low = 9; for (let i = 0; i < 28; i++) { const [a, b, c] = hsl(ALL[i].hex), dh = Math.min(Math.abs(h - a), 360 - Math.abs(h - a)) / 180, d = dh * 3 * Math.min(s, b) + Math.abs(s - b) + Math.abs(l - c) * (Math.min(s, b) > .3 ? 1.3 : 2); if (d < low) { low = d; best = i; } } return best; })();
  const of = a => ALL[ok(a.num) ? a.num : near(/^#[0-9a-f]{6}$/i.test(a.hex) ? a.hex : '#777777')];
  const RAIN = '#ff1f3d,#ff7a00,#ffd60a,#19d86b,#00c2ff,#3a4dff,#b52bff', SHINE = '#5d5d5d,#f2f2f2 45%,#8a8a8a 60%,#e8e8e8 80%,#6d6d6d';
  const fill = m => m.two === 'rainbow' ? `conic-gradient(${RAIN},#ff1f3d)` : m.two === 'chrome' ? `linear-gradient(100deg,${SHINE})` : m.n === 0 ? 'radial-gradient(circle,#fff 0 14%,#000 15% 30%,#fff 31% 46%,#000 47%)' : m.n === 2 ? 'linear-gradient(90deg,#fff 34%,#000 34% 45%,#fff 45% 55%,#000 55% 66%,#fff 66%)' : m.two ? `radial-gradient(circle,${m.two} 0 34%,${m.hex} 35%)` : m.hex;

  /* the chart, laid out like MOZOW's drawing: x, y and size of every circle, and where its numeral goes */
  const MAP = { 31: [615, 242, 31, 616, 188], 38: [615, 377, 52, 615, 302], 33: [529, 489, 31, 440, 489], 0: [615, 490, 47], 35: [702, 489, 31, 790, 489], 8: [616, 584, 31, 616, 636], 11: [540, 630, 31, 538, 580], 20: [691, 633, 31, 692, 581], 5: [455, 642, 31, 454, 592], 14: [771, 643, 31, 771, 591], 16: [417, 710, 31, 350, 692], 17: [806, 714, 31, 733, 717], 13: [352, 753, 31, 352, 804], 6: [869, 757, 31, 870, 810], 1: [948, 711, 31, 947, 657], 19: [356, 875, 31, 289, 877], 12: [865, 875, 31, 924, 877], 27: [616, 793, 31, 615, 744], 24: [528, 846, 31, 454, 846], 25: [703, 849, 31, 774, 851], 29: [615, 875, 31, 615, 927], 22: [519, 924, 31, 446, 926], 23: [711, 923, 31, 788, 924], 26: [615, 976, 31, 615, 1028], 7: [361, 1009, 31, 361, 957], 3: [288, 1062, 31, 288, 1115], 10: [435, 1055, 31, 437, 1003], 9: [864, 1000, 31, 865, 948], 21: [795, 1048, 31, 794, 996], 4: [480, 1123, 31, 481, 1175], 15: [750, 1119, 31, 750, 1172], 18: [616, 1126, 31, 615, 1076], 32: [528, 1224, 31, 447, 1224], 2: [617, 1224, 47], 34: [703, 1224, 31, 792, 1224], 28: [618, 1313, 31, 536, 1313], 37: [619, 1411, 52, 619, 1487], 30: [620, 1549, 31, 622, 1604], 36: [615, 694, 27, 533, 694] };
  const TIES = [[38, 0], [33, 0], [0, 35], [0, 8], [1, 6], [3, 7], [18, 2], [32, 2], [2, 34], [2, 28], [28, 37]], RING = [27, 25, 23, 26, 22, 24], X = 236, Y = 160, W = 768, H = 1472;
  const at = n => MAP[n], pc = (v, a) => (v / a * 100).toFixed(2) + '%';
  function chart(pick, taken = []) {
    const ring = RING.map((n, i) => `${i ? 'A97 92 0 0 1 ' : 'M'}${at(n)[0]} ${at(n)[1]}`).join('') + `A97 92 0 0 1 ${at(27)[0]} ${at(27)[1]}`, ties = TIES.map(([a, b]) => `M${at(a)[0]} ${at(a)[1]}L${at(b)[0]} ${at(b)[1]}`).join('') + ring;
    return `<div class="chart" role="group" aria-label="The magic of IIDON"><svg viewBox="${X} ${Y} ${W} ${H}" aria-hidden="true"><path class="tie" d="${ties}"/>${Object.values(MAP).map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}<path class="tie in" d="${ties}"/>${Object.values(MAP).map(([x, y, r]) => `<circle class="in" cx="${x}" cy="${y}" r="${r - 3.5}"/>`).join('')}${Object.entries(MAP).map(([n, [, , , x, y]]) => x ? `<text x="${x}" y="${y}">${roman(+n)}</text>` : '').join('')}</svg>${Object.entries(MAP).sort((a, b) => a[0] - b[0]).map(([n, [x, y, r]]) => { const m = ALL[n]; return `<button type="button" data-pnum="${n}" aria-pressed="${pick === +n}" ${taken.includes(+n) ? 'disabled' : ''} aria-label="${m.num}, ${m.title}, ${m.color}, ${m.magic}" style="left:${pc(x - X, W)};top:${pc(y - Y, H)};--r:${pc(r * 2, W)}"><i style="background:${fill(m)}"></i></button>`; }).join('')}</div>`;
  }
  return { ALL, ok, of, near, fill, chart, roman };
})();
