/* The word of the day: six letters, six tries. Finding it, or running out of tries, opens Explore, and the word becomes that day's art prompt.
   It changes at midnight where you are, and today's tries stay on this device. */
const Word = (() => {
  const LIST = 'WINTER MIRROR PUDDLE DRAGON CANDLE SHADOW GUITAR ISLAND BUBBLE ROCKET FLOWER PIRATE CASTLE SPIRAL TEACUP JUNGLE BRIDGE WINDOW COCOON THREAD PLANET MONKEY VELVET HIDDEN ANCHOR SPIDER CIRCUS POCKET GOLDEN MUSEUM SUNSET PARROT TANGLE BOUNCE SECRET LETTER MEADOW ROBOTS NEEDLE COFFEE STATUE GLITCH FOREST TICKLE HELMET COSMIC BUTTON CANYON VIOLET ESCAPE RABBIT MELODY LADDER FROZEN WIZARD PEPPER SUBWAY INSECT MEMORY PUPPET ORANGE STREAM TEMPLE GIGGLE FOSSIL TUNNEL COMICS SPRING BOTTLE HEROES SILENT MOSAIC CHERRY MOTION KITTEN DESERT RIBBON FRIEND SPLASH PILLOW KNIGHT MAGNET LEAVES CAMERA BROKEN TURTLE BREEZE DOODLE FUTURE MARKET CIRCLE BANANA RITUAL VOYAGE STREET SQUARE NATURE COOKIE SCREAM WINGED PIXELS GARDEN SAILOR GINGER SIGNAL DREAMS TOMATO BRIGHT SAFARI STAIRS LEGEND NECTAR MASKED YELLOW FABRIC WONDER BASKET ENGINE BEETLE FLIGHT CORNER MOTHER ARCADE CHEESE GALAXY STRIPE MITTEN VALLEY SPIRIT INVENT PURPLE WOBBLE JACKET SUMMER POLLEN BALLET ORIGIN DINNER FALLEN SKETCH GROWTH ANIMAL SANDAL RHYTHM MELTED PEOPLE THORNS SILVER VIOLIN CHANGE KETTLE STATIC FATHER LAYERS PICKLE ENERGY AUTUMN SHRINE GENTLE ACORNS HARBOR POSTER FIERCE MUFFIN SISTER DOUBLE BRANCH HUMANS MYSTIC GARAGE TENDER CANVAS'.split(' ');
  const N = 6, KEY = 'diito-word', now = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
  const today = () => LIST[(((now() - 20811) % LIST.length) + LIST.length) % LIST.length]; // the first word was on 24 December 2026
  const blank = () => ({ day: now(), tries: [], end: '', seen: false, run: 0, won: 0 });
  let st = blank(), typed = '', X = null, shake = false, fresh = -1; try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && Array.isArray(s.tries)) st = { ...blank(), ...s, tries: s.tries.filter(q => /^[A-Z]{6}$/.test(q)).slice(0, N) }; } catch (e) {}
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const roll = () => { if (st.day !== now()) { st = { ...blank(), run: st.run, won: st.won }; typed = ''; } };
  // 2 is the right spot, 1 is in the word somewhere else, 0 is not in it
  function score(g) { const w = [...today()], r = [...g].map((c, i) => c === w[i] ? (w[i] = '', 2) : 0); [...g].forEach((c, i) => { const j = r[i] ? -1 : w.indexOf(c); if (j >= 0) { r[i] = 1; w[j] = ''; } }); return r; }
  const open = () => { roll(); return !!st.end && st.seen; }, found = () => { roll(); return !!st.end; };
  const NAME = ['not in the word', 'in the word, wrong spot', 'right spot'];
  const row = (g, i) => { const done = i < st.tries.length, r = done ? score(g) : []; return `<div class="wr ${!done && i === st.tries.length && shake ? 'no' : ''} ${i === fresh ? 'flip' : ''}">${Array.from({ length: N }, (_, k) => `<b class="${done ? 's' + r[k] : g[k] ? 'on' : ''}" style="--n:${k}"${done ? ` aria-label="${g[k]}, ${NAME[r[k]]}"` : ''}>${g[k] || ''}</b>`).join('')}</div>`; };
  function html(ctx) {
    X = ctx; roll(); const w = today(), n = st.tries.length;
    if (st.end) return `<div class="word over"><canvas data-twin class="wpal" aria-hidden="true"></canvas><p>${st.end === 'won' ? `You got it in ${n}${st.run > 1 ? `. ${st.run} days in a row` : ''}` : 'That\'s okay. The word was'}</p><h1 class="wide">${w}</h1><p>Now make it. Draw it, write it, film it, build it.</p><div class="stack"><button class="btn" data-word="make">Make it</button><button class="btn line" data-word="go">Explore</button><button class="btn line" data-word="share">Share your tries</button></div></div>`;
    const best = {}; st.tries.forEach(g => score(g).forEach((v, i) => { best[g[i]] = Math.max(best[g[i]] ?? 0, v); }));
    return `<div class="word"><div class="whead"><canvas data-twin class="wpal" aria-hidden="true"></canvas><div><h1 class="wide">Word of the day</h1><p>Guess it to open Explore. Six letters, six tries.</p></div></div>
      <div class="wrows6" role="group" aria-label="Your tries">${Array.from({ length: N }, (_, i) => row(st.tries[i] || (i === n ? typed : ''), i)).join('')}</div>
      <div class="wleg"><span><b class="s2">A</b>Right spot</span><span><b class="s1">A</b>Wrong spot</span></div>
      <div class="keys">${['QWERTYUIOP', 'ASDFGHJKL', '+ZXCVBNM-'].map(r => `<div>${[...r].map(c => c === '+' ? '<button data-key="Enter" class="big">Enter</button>' : c === '-' ? '<button data-key="Backspace" class="big" aria-label="Delete letter">Del</button>' : `<button data-key="${c}" class="${best[c] === undefined ? '' : 's' + best[c]}">${c}</button>`).join('')}</div>`).join('')}</div>${n ? '<button class="wskip" data-word="skip">Just show me</button>' : ''}</div>`;
  }
  function again() { X.draw(); shake = false; fresh = -1; }
  function end(how) { st.end = how; if (how === 'won') { st.run = st.won === now() - 1 ? st.run + 1 : 1; st.won = now(); } else st.run = 0; keep(); X.ended(how, st.tries.length); }
  function press(k) {
    roll(); if (st.end) return false;
    if (k === 'Backspace') typed = typed.slice(0, -1); else if (/^[a-z]$/i.test(k)) { if (typed.length < N) typed += k.toUpperCase(); }
    else if (k === 'Enter') {
      if (typed.length < N || st.tries.includes(typed)) { shake = true; X.say(typed.length < N ? 'Six letters.' : 'You tried that one.'); return again(), true; }
      const g = typed; st.tries.push(g); typed = ''; fresh = st.tries.length - 1; keep(); const win = g === today(), lost = !win && st.tries.length === N; X.react(win ? 'win' : lost ? 'lost' : score(g).filter(Boolean).length > 1 ? 'warm' : 'cold');
      again(); if (win || lost) { const d = st.day; st.wait = 1; setTimeout(() => { st.wait = 0; if (st.day === d && !st.end) { end(win ? 'won' : 'lost'); X.draw(); } }, X.still ? 300 : 1500); } return true;
    } else return false;
    again(); return true;
  }
  function tap(d) {
    if (d.key) { if (!st.wait) press(d.key); return true; }
    if (d.word === 'skip') { if (!st.wait) { end('shown'); X.draw(); } return true; }
    if (d.word === 'go' || d.word === 'make') { st.seen = true; keep(); X.draw(); if (d.word === 'make') X.make(); return true; }
    if (d.word === 'share') { X.share(`DIITO word of the day, ${st.end === 'won' ? st.tries.length : 'X'}/6\n${st.tries.map(g => score(g).map(v => '⬜🔲⬛'.match(/./gu)[v]).join('')).join('\n')}`); return true; }
    return false;
  }
  // closed the app after the last try but before the answer: finish it now
  if (st.day === now() && !st.end && (st.tries.includes(today()) || st.tries.length >= N)) { const w = st.tries.includes(today()); st.end = w ? 'won' : 'lost'; if (w) { st.run = st.won === now() - 1 ? st.run + 1 : 1; st.won = now(); } else st.run = 0; keep(); }
  return { LIST, typing: () => !!typed, today, id: now, open, found, html, press: k => !st.wait && press(k), tap };
})();
