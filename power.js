/* What every magic does in ENTROPIIA, and what comes of two of them meeting. This file only says what they are. ent.js makes them happen. */
const Power = (() => {
  /* fly: how it leaves the hand. string: one line of squares that holds on. spray: many small squares. bolt: a line that jumps about. rings: circles that grow. beam: a straight line. ball: one big lump
     does: what happens to whoever it hits, for ms. hold: cannot walk. mute: cannot shoot. pace: how fast they walk meanwhile. dye: a color over the body, and how strong. say: what they read
     z: how big a square is, arc: how high it flies, wob: how much it wavers, leaves: it stays on the ground for a while */
  const ALL = [
    { fly: 'string', z: 2, does: 'pull', ms: 10000, say: 'Webbed! They can pull you.' }, // webs
    { fly: 'spray', z: 5, wob: 5, does: 'hide', ms: 6000, say: 'Smoke. Nobody can see you.' }, // smoke
    { fly: 'string', z: 5, wob: 5, does: 'ink', ms: 6000, hold: 1, mute: 1, dye: ['#0c0c12', .94], say: 'Inked! Stuck for 6 seconds.' }, // ink
    { fly: 'spray', z: 5, wob: 4, does: 'float', ms: 5000, say: 'Carried off by a cloud.' }, // clouds
    { fly: 'spray', z: 3, arc: 9, does: 'heal', ms: 4000, pace: 1.35, say: 'Healed. You are free.' }, // blood
    { fly: 'spray', z: 2, wob: 6, jag: 4, arc: 4, does: 'hop', ms: 1300, hold: 1, say: 'Zing! Sparks.' }, // sparks
    { fly: 'spray', z: 3, arc: 10, does: 'slip', ms: 2300, hold: 1, mute: 1, leaves: 1, say: 'You slipped!' }, // water
    { fly: 'spray', z: 4, wob: 4, does: 'panic', ms: 3200, mute: 1, pace: 2, dye: ['#ff5a00', .3], leaves: 1, say: 'Hot! Hot! Hot!' }, // fire
    { fly: 'string', z: 3, wob: 4, does: 'vine', ms: 4500, hold: 1, say: 'Wrapped up in a vine.' }, // plants
    { fly: 'rings', does: 'dance', ms: 4200, hold: 1, say: 'Good song. Time to dance.' }, // radio waves
    { fly: 'ball', z: 9, arc: 16, does: 'statue', ms: 4000, hold: 1, mute: 1, dye: ['#c4502c', .82], say: 'You are a clay statue.' }, // clay
    { fly: 'string', z: 4, wob: 3, does: 'slow', ms: 6000, pace: .35, leaves: 1, say: 'Slimed! So sticky.' }, // slime
    { fly: 'ball', z: 6, arc: 20, does: 'size', ms: 7000, say: 'The potion works.' }, // potions
    { fly: 'spray', z: 2, wob: 4, does: 'sink', ms: 3600, hold: 1, leaves: 1, say: 'Sinking in sand.' }, // sand
    { fly: 'bolt', z: 2, does: 'zap', ms: 1500, hold: 1, mute: 1, dye: ['#ffffff', .5], say: 'Zapped! It can spread.' }, // electricity
    { fly: 'rings', does: 'mirror', ms: 6000, say: 'Mind trick. Left is right.' }, // brains
    { fly: 'spray', z: 3, arc: 9, does: 'statue', ms: 4000, hold: 1, mute: 1, dye: ['#ffb400', .8], say: 'Solid gold. Do not move.' }, // gold
    { fly: 'ball', z: 9, arc: 14, does: 'roll', ms: 2000, hold: 1, mute: 1, leaves: 1, say: 'Snowballed!' }, // snow
    { fly: 'string', z: 4, wob: 2, does: 'leash', ms: 6000, leaves: 1, say: 'Gum. You snap back.' }, // gum
    { fly: 'spray', z: 4, arc: 8, does: 'panic', ms: 3200, mute: 1, pace: 2, dye: ['#ff4c00', .35], leaves: 1, say: 'The floor is lava!' }, // magma
    { fly: 'spray', z: 2, arc: 3, does: 'nap', ms: 3600, hold: 1, mute: 1, say: 'Stung. All numb.' }, // sting
    { fly: 'beam', z: 2, does: 'bones', ms: 6000, dye: ['#07070c', .95], say: 'We can see your bones.' }, // x-rays
    { fly: 'ball', z: 6, arc: 12, does: 'fence', ms: 4000, hold: 1, say: 'Fenced in.' }, // wood
    { fly: 'string', z: 1, does: 'yank', ms: 800, say: 'Reeled in on a thread.' }, // thread
    { fly: 'rings', does: 'fast', ms: 6000, pace: 2, dye: ['#ff7a1a', .18], say: 'Heat. You are fast.' }, // heat
    { fly: 'spray', z: 2, wob: 6, does: 'ice', ms: 4000, hold: 1, mute: 1, dye: ['#9fdcff', .6], say: 'Frozen solid.' }, // cold
    { fly: 'spray', z: 3, wob: 5, does: 'glam', ms: 7000, dye: ['#ff80fe', .3], say: 'Makeover! Amazing.' }, // makeup
    { fly: 'spray', z: 3, arc: 7, does: 'dizzy', ms: 5000, pace: .8, dye: ['#62c22b', .4], say: 'Poisoned. So dizzy.' }, // poison
  ];

  /* What two magics make: name, the pairs that make it, how it looks and what it does to whoever walks into it. */
  const MIX = Object.fromEntries(`glass|13+14 7+13 13+19 13+24|art|shatter
steam|6+7 5+6 6+24|air|float
ice|6+25|floor|slip
stone|6+19 19+25|art|crumble
puddle|7+17 17+24 7+25|floor|slip
sandcastle|6+13|art|crumble
mud|6+10|floor|slow
pot|7+10 10+24|art|shatter
flower|6+8|art|glow
roses|4+8|art|glow
campfire|7+22 5+22 14+22|art|dance
rain|3+6|air|slip
storm|3+14 3+5|air|zap
snowfall|3+25 3+17|air|slow
fog|1+3 1+6|air|hide
wifi|0+9|art|dance
trampoline|0+18 11+18|art|bounce
dreamcatcher|0+23|art|nap
watercolor|2+6|floor|glam
tattoo|2+26|art|glow
book|2+22|art|glow
cotton candy|3+18|art|snack
idea|14+15 5+15|art|glow
disco ball|14+16 9+16|art|dance
tv|9+21 14+21|art|dance
glitter|5+26 16+26|air|glam
boom|7+12 5+12 12+19|air|bounce
antidote|12+27 4+27|art|heal
jellyfish|6+20|art|zap
crown|7+16 16+19|art|crown
snowman|10+17 17+22|art|crumble
fireworks|1+5 5+7|air|glow`.split('\n').map(r => { const [k, of, as, does] = r.split('|'); return [k, { k, of: of.split(' ').map(q => q.split('+').map(Number)), as, does }]; }));
  const pairs = {}; for (const m of Object.values(MIX)) for (const [a, b] of m.of) pairs[a * 100 + b] = pairs[b * 100 + a] = m.k;
  const mix = (a, b) => pairs[a * 100 + b] || '';

  // one letter for each color
  const INK = { k: '#101014', W: '#ffffff', w: '#d9dde6', g: '#8d919c', b: '#2f6bff', c: '#8fe3ff', C: '#d6f6ff', r: '#ff2d3d', R: '#a3121f', o: '#ff8a00', y: '#ffd60a', G: '#19c95b', d: '#0b7a38', p: '#ff80d0', P: '#ff3dbb', n: '#7a4a22', N: '#4c2c12', t: '#ecc98a', T: '#c99b55', v: '#9b5cff', a: '#c4502c', A: '#93361a' };
  const ART = {
    glass: ['wwwwwwwww', 'wCCcccccw', 'wCcccccCw', 'wcccccCCw', 'wccccCCcw', 'wcccCCccw', 'wccCCcccw', 'wcCCccccw', 'wCCcccccw', 'wwwwwwwww'],
    stone: ['...ggg...', '..gwwgg..', '.gwggggg.', '.gggggkg.', 'gggkggggg', 'ggggggkgg', 'gkggggggg'],
    sandcastle: ['....r....', '....rr...', 't.t.k.t.t', 'ttt.t.ttt', 'tTttttttT', '.ttttttt.', '.tTtktTt.', '.tttkttt.', 'ttttktttt'],
    pot: ['..aaaaa..', '...AAA...', '..aaaaa..', '.aaoaaaa.', '.aoaaaaA.', '.akakaka.', '.aaaaaaA.', '..aaaaA..', '...AAA...'],
    flower: ['...ppp...', '..ppppp..', '.pppyppp.', '.ppyyypp.', '.pppyppp.', '..ppppp..', '...ppp...', '....d....', '.GG.d.GG.', '..GGdGG..', '....d....'],
    roses: ['.rr......', 'rRrr..rr.', 'rrRr.rRrr', '.rr..rrRr', '.d.rr.rr.', '.drRrrd..', '..drRrd..', '.GdrrdG..', '..GddG...', '...dd....'],
    campfire: ['....r....', '...rr....', '...ror.r.', '..roorrr.', '..rooyor.', '..oyyyor.', '..oyWyo..', '.nnyyynn.', 'nNnnnnnNn', '.Nn...nN.'],
    wifi: ['..bbbbb..', '.bb...bb.', 'b..bbb..b', '..b...b..', '....b....', '...bbb...', '....b....', '....g....', '....g....', '..ggggg..'],
    trampoline: ['.PPPPPPPPP.', 'PpppppppppP', '.PPPPPPPPP.', '.g..g.g..g.', '.g.g...g.g.', 'gg.......gg'],
    dreamcatcher: ['..TTTTT..', '.TW.W.WT.', 'TW.W.W.WT', 'T.W.r.W.T', 'TW.W.W.WT', '.TW.W.WT.', '..TTTTT..', '..t.t.t..', '..c.W.c..', '..c.W.c..'],
    tattoo: ['.rr...rr.', 'rrrr.rrrr', 'rrrrrrrrr', 'yyyyyyyyy', 'ykykykyky', 'yyyyyyyyy', '..rrrrr..', '...rrr...', '....r....'],
    book: ['.WWW.WWW.', 'WWWWkWWWW', 'WggWkWggW', 'WWWWkWWWW', 'WggWkWggW', 'WWWWkWWWW', 'WggWkWggW', 'nnnnnnnnn'],
    'cotton candy': ['..ppp....', '.ppWppc..', 'pWpppccc.', 'pppppcCcc', '.ppppcccc', '..pppccc.', '....W....', '....W....', '....W....'],
    idea: ['..yyyyy..', '.yyWWyyy.', '.yWyyyyy.', '.yyoyoyy.', '.yyyoyyy.', '..yyoyy..', '...yoy...', '...ggg...', '...ggg...', '....g....'],
    'disco ball': ['....g....', '....g....', '..WcWpW..', '.cWgWgWp.', 'WgpWcWgWg', 'gWgcWpWgW', 'WcWgWgpWg', '.WgWcWgW.', '..gWgWg..'],
    tv: ['..k...k..', '...k.k...', 'nnnnnnnnn', 'nccWccnyn', 'ncWWWcnnn', 'nccWccnyn', 'ncccccnnn', 'nnnnnnnnn', '.N.....N.'],
    antidote: ['...ttt...', '...tTt...', '...CCC...', '..CCCCC..', '.CGGGGGC.', '.CGWGGGC.', '.CGGGWGC.', '.CGGGGGC.', '..CCCCC..'],
    jellyfish: ['..vvvvv..', '.vWWvvvv.', '.vWvvvvv.', 'vvkvvvkvv', 'vvvvvvvvv', '.v.v.v.v.', '.p.v.p.v.', 'p..p..p..', '.p..p..p.'],
    crown: ['y...y...y', 'yy.yyy.yy', 'yyyyyyyyy', 'yryybyyGy', 'yyyyyyyyy'],
    snowman: ['...kkk...', '...kkk...', '..kkkkk..', '...WWW...', '..WkWkW..', '..WWoow..', '..rrrrr..', '.WWWWrWw.', 'nWWkWWWwn', '.WWWWWWw.', '..WkWWw..'],
  }, SKY = { steam: ['#ffffff', '#e3e9f2'], fog: ['#c3c7d1', '#8d919c'], rain: ['#8d919c', '#c3c7d1'], storm: ['#4a4d59', '#6d7180'], snowfall: ['#ffffff', '#d9dde6'] };
  const kept = {};
  function art(k) { // the picture as a canvas, one square of black around it
    if (kept[k]) return kept[k]; const a = ART[k]; if (!a) return null; const Q = 3, w = Math.max(...a.map(r => r.length)), c = document.createElement('canvas'); c.width = w * Q + 2; c.height = a.length * Q + 2; const x = c.getContext('2d'), all = (o, e) => a.forEach((r, j) => [...r].forEach((q, i) => { if (q === '.') return; x.fillStyle = e || INK[q]; x.fillRect(i * Q + 1 - o, j * Q + 1 - o, Q + 2 * o, Q + 2 * o); })); all(1, '#000'); all(0); return kept[k] = c;
  }
  return { ALL, MIX, mix, art, SKY, FLOOR: { ice: ['#d6f6ff', '#8fe3ff', '#ffffff'], puddle: ['#5aa2ff', '#8fc4ff', '#2f6bff'], mud: ['#7a4a22', '#4c2c12', '#8d5a2c'], watercolor: ['#ff80d0', '#8fe3ff', '#ffd60a', '#9b5cff', '#19c95b'] }, ALLMIX: Object.keys(MIX) };
})();
