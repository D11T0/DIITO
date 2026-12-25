/* What a DIITO carries in ENTROPIIA, and nowhere else: the relic of its magic, from TRUTH IIN TAROT, and armor in its magic's color.
   Everybody has their relic from the start, and it can be upgraded three times. A helmet, a chest plate and leggings are bought with OMIINS and upgraded three times.
   A drawing points straight up and is held at the @. m metal, c the color of the magic, h handle, g gold, w white, k dark.
   2, 3 and 4 only show from that level on, so every upgrade adds something. The color comes in at level 2, a dark grip at 3, a rainbow shine at 4. */
const Gear = (() => {
  const up = (n, r) => Array(n).fill(r);
  // name | how it hits: near, far, or thrown | what flies: '' for nothing, me for the relic itself | where it goes: hand, both hands, or face
  const RELICS = [
    ['Mask', 'throw', 'web', 'face', ['4.........4', '33.......33', 'ccccccccccc', 'cwwcccccwwc', 'cwwwcccwwwc', '.cwwcccwwc.', '.cccc@cccc.', '..ccc2ccc..', '...cc2cc...']],
    ['Scythe', 'far', '', 'hand', ['hhmmmmmm4...', 'hhmmmmmmmm4.', 'hhmccccccmmm', '3h....3cccmm', '.h......3cmm', '.h........mm', '.h.........4', ...up(6, '.h..........'), '.@..........', ...up(3, '.h..........'), '.2..........']],
    ['Goggles', 'throw', 'drop', 'face', ['4.2222222.4', '3mmmmmmmmm3', 'mcccmmmcccm', 'mckcmmmckcm', 'mckcm@mckcm', 'mcccm.mcccm', '.mmm...mmm.']],
    ['Shield', 'near', '', 'front', ['4mmmm3mmmm4', 'mccccmccccm', 'mccccmccccm', 'mccccmccccm', 'mm2mmgmm2mm', 'mccccgccccm', 'mcccc@ccccm', '3mcccmcccm3', '.mcccmcccm.', '..mccmccm..', '...mmmmm...', '....4m4....']],
    ['Axe', 'near', '', 'hand', ['...4.......', '..hh.mmm3..', '2.hhmmccmm3', '22hhmcccmmm', '22hhmcccmmm', '22hhmcccmmm', '2.hhmmccmm3', '..hh.mmm3..', ...up(4, '..hh.......'), '..@h.......', '..hh.......', '..34.......']],
    ['Hammer', 'near', '', 'hand', ['..4..44..4..', '.mmmmmmmmmm.', '3mccccccccm3', '3mccccccccm3', '3mccccccccm3', '.mmmmmmmmmm.', '....2hh2....', ...up(5, '.....hh.....'), '.....@h.....', '.....hh.....', '.....34.....']],
    ['Saber', 'near', '', 'hand', ['.......mm4', '......mmc.', '.....mmc..', '.....mc3..', '....mmc...', '....mc3...', '...mmc....', '...mc3....', '..mmc.....', '..mc......', '..mc......', 'ggggg2....', '..@.2.....', '..h2......', '..4.......']],
    ['Longsword', 'near', '', 'hand', ['....m....', '...mcm...', ...up(10, '...mcm...'), '.3.mcm.3.', '.ggggggg.', '4...@...4', '....h....', '...2g2...']],
    ['Staff', 'throw', 'seed', 'hand', ['...4c4...', '..3ccc3..', '..ccwcc..', '.4ccccc4.', '..ccccc..', '..3ccc3..', '...hhh...', '....h2...', '....h....', '...2h....', ...up(6, '....h....'), '....@....', ...up(4, '....h....')]],
    ['Wand', 'throw', 'wave', 'hand', ['....c....', '4...c...4', '3cccwccc3', '..ccccc..', '..cc.cc..', '..2...2..', ...up(5, '....h....'), '....@....', '....h....', '....4....']],
    ['Gloves', 'near', '', 'both', ['.4.4.4.', '.33333.', 'ccccccc', 'cwccccc', 'ccc@ccc', 'ccccccc', '.ccccc.', '.22222.']],
    ['Rope darts', 'throw', 'me', 'hand', ['...m....', '..mmm...', '..mcm...', '.3mcm3..', '.4.m.4..', '...h....', '..h.....', '..h.....', '...h....', '...@2...', '..h.h...', '..h..h..', '...hh...']],
    ['Scepter', 'throw', 'drop', 'hand', ['...4g4...', '..3ccc3..', '..cwccc..', '..ccccc..', '..3ccc3..', '..ggggg..', '...mmm...', ...up(6, '....h....'), '....@....', '....h....', '...2g2...']],
    ['Flail', 'near', '', 'hand', ['.mmmm......', '.m...m.....', '.h....m....', '.h...3.3...', '.h..4ccc4..', '.h.3cwccc3.', '.h..ccccc..', '.h.3ccccc3.', '.h..4ccc4..', '.@...3.3...', '.h.........', '.2.........']],
    ['Trident', 'far', '', 'hand', ['4..m..4', 'm..m..m', 'm..m..m', 'mc.m.cm', 'mcmmmcm', '.mmcmm.', '..3c3..', '..2h2..', ...up(7, '...h...'), '...@...', ...up(4, '...h...')]],
    ['Javelin', 'throw', 'me', 'hand', ['...m...', '..mmm..', '..mcm..', '.3mcm3.', '..2c2..', ...up(3, '...h...'), '...c...', ...up(4, '...h...'), '...@...', ...up(3, '...h...'), '..4c4..']],
    ['Broadsword', 'near', '', 'hand', ['...mmm...', '..mmcmm..', ...up(8, '..mmcmm..'), '3.mmcmm.3', '3ggggggg3', '4...@...4', '....h....', '...2g2...']],
    ['Spear', 'far', '', 'hand', ['....m....', '...mcm...', '..mcccm..', '..mcccm..', '.4mcccm4.', '...mcm...', '...3g3...', '...2h2...', '...2h....', ...up(6, '....h....'), '....@....', ...up(4, '....h....')]],
    ['Bow and arrow', 'throw', 'me', 'hand', ['c3......', 'wcc.....', 'w.cc....', 'w..cc4..', 'w...cc..', 'w...cc2.', 'hhhh@hmm', 'w...cc2.', 'w...cc..', 'w..cc4..', 'w.cc....', 'wcc.....', 'c3......']],
    ['Pick', 'near', '', 'hand', ['.....44.....', '..mmmmmmmm..', '.mmccccccmm.', 'mm3.2hh2.3mm', 'm3...hh...3m', '4....hh....4', ...up(6, '.....hh.....'), '.....@h.....', '.....hh.....', '.....22.....']],
    ['Whip', 'far', 'line', 'hand', ['.....ccc..', '....c...c.', '....c...c4', '.....c..c.', 'h......c3.', 'h.....c...', 'h....c3...', 'h...c.....', 'hccc......', '@.........', 'h.........', '2.........']],
    ['Needle', 'far', '', 'hand', ['...m....', ...up(9, '...m....'), '..2m2...', '..mmm...', '..m.mc..', '..m@m.c.', '..m.m.c.', '..mmmc3.', '...cc...', '..4.....']],
    ['Fans', 'near', '', 'both', ['..3c3c3..', '.cmcmcmc.', '4cmcmcmc4', '2ccmmmcc2', '..cmmmc..', '...ccc...', '....@....', '....g....']],
    ['Boomerangs', 'throw', 'me', 'hand', ['..cccc3...', '.ccwcccc3.', '.cc...cccc', '.cc4...4cc', '.ccc......', '..ccc.....', '...cc2....', '...@c.....', '...mm.....']],
    ['Brass knuckles', 'near', '', 'both', ['.4.4.4.', '.3.3.3.', 'ggggggg', 'gcgcgcg', 'ggg@ggg', '.2...2.', '.ggggg.']],
    ['Shurikens', 'throw', 'me', 'hand', ['....m....', '.4..m..4.', '..3mcm3..', '..mcccm..', 'mmcc@ccmm', '..mcccm..', '..3mcm3..', '.4..m..4.', '....m....']],
    ['Club', 'near', '', 'hand', ['..3ccc3..', '.4ccccc4.', '..cwccc..', '3ccccccc3', '..ccccc..', '.4ccccc4.', '..2ccc2..', '...ccc...', '...ccc...', '...hhh...', '....h....', '....@....', '....h....', '...hhh...']],
    ['Katana', 'near', '', 'hand', ['......m4', '.....mm.', '.....mc.', '....mmc.', '....mc3.', '....mc..', '...mmc3.', '...mc...', '...mc3..', '...mc...', '..mmc...', '..mc....', '.ggg2...', '..h4....', '..@.....', '..h4....', '..h.....']],
  ].map(([name, hits, flies, held, rows]) => { const gy = rows.findIndex(r => r.includes('@')); return { name, hits, flies, held, rows, gx: rows[gy].indexOf('@'), gy }; });
  // how far a relic reaches and how hard it hits. Reaching farther hits softer
  const REACH = { near: 1.7, far: 2.7, throw: 5 }, HARD = { near: 1, far: .88, throw: .68 }, POWER = [0, 12, 15, 19, 24], MAX = 4, SLOTS = ['weapon', 'helmet', 'chest', 'legs'], NAMES = { helmet: 'Helmet', chest: 'Chest', legs: 'Leggings' };
  const PRICE = { weapon: [0, 100, 250, 600], helmet: [40, 80, 160, 320], chest: [60, 120, 240, 480], legs: [50, 100, 200, 400] }; // the same numbers are in the database, which has the last word
  const lv = (q, k) => Math.max(k === 'weapon' ? 1 : 0, Math.min(MAX, Math.floor(+(q && q[k]) || 0)));
  const armed = n => n !== 0 && n !== 2; // the Void and the World fight with their magic alone
  // what an identity wears: its levels, without what it has taken off
  const worn = (a, own) => { const m = Magic.of(a), off = a.off && typeof a.off === 'object' ? a.off : {}; return { n: m.n, hue: m.hex.toLowerCase(), weapon: armed(m.n) ? lv(own, 'weapon') : 0, ...Object.fromEntries(['helmet', 'chest', 'legs'].map(k => [k, off[k] ? 0 : lv(own, k)])) }; };
  const price = (own, k) => { const n = lv(own, k); return n >= MAX ? 0 : PRICE[k][n]; };
  const damage = (w, luck = .5) => POWER[w.weapon] * HARD[RELICS[w.n].hits] * (.85 + luck * .3), guard = w => 1 - .03 * (w.helmet + w.chest + w.legs);
  return { armed, RELICS, REACH, SLOTS, NAMES, MAX, lv, worn, price, damage, guard, of: n => RELICS[n] || RELICS[0], title: (a, k) => k === 'weapon' ? RELICS[Magic.of(a).n].name : NAMES[k] };
})();
