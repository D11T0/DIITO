// the TIIT chart: [x, y, radius, dot color, numeral x, numeral y], in the coordinates of the drawing
const CHART = {
  '-1': [616, 378, 52, 'chrome', 615, 302], 0: [616, 491, 47, '#000', 0, 0], 1: [948, 711, 31, '#404040', 947, 654], 2: [617, 1224, 47, '', 617, 1224], 3: [288, 1062, 31, '#bebebe', 288, 1122], 4: [480, 1123, 31, '#c64d3c', 481, 1172], 5: [455, 642, 31, '#feff80', 454, 592], 6: [869, 757, 31, '#2e3fdc', 870, 808], 7: [361, 1009, 31, '#d18d50', 361, 960], 8: [617, 584, 31, '#aef679', 616, 635], 9: [864, 1000, 31, '#7c2edc', 865, 951],
  10: [435, 1055, 31, '#cb5f3c', 437, 1003], 11: [540, 630, 31, '#dbf881', 539, 580], 12: [865, 875, 31, '#4117dd', 922, 877], 13: [352, 753, 31, '#dca35e', 352, 801], 14: [771, 643, 31, '#b0f4fa', 771, 591], 15: [750, 1119, 31, '#c650a8', 750, 1169], 16: [417, 710, 31, '#e0ba69', 481, 713], 17: [806, 714, 31, '#658fe5', 735, 717], 18: [616, 1126, 31, '#c64f77', 615, 1074], 19: [356, 875, 31, '#d79e5b', 292, 877], 20: [691, 633, 31, '#b1f5c4', 692, 581], 21: [795, 1048, 31, '#bd4ce4', 794, 998],
  22: [519, 924, 31, '#dabd95', 449, 926], 23: [711, 923, 31, '#a881de', 787, 924], 24: [528, 846, 31, '#7c5d2f', 454, 846], 25: [703, 849, 31, '#2c347c', 772, 851], 26: [615, 976, 31, '#daacc9', 615, 1028], 27: [616, 793, 31, '#5a813e', 615, 743], 28: [618, 1312, 31, '', 530, 1312], 29: [615, 875, 31, '#000', 615, 926], 30: [621, 1549, 31, 'ring#404040', 622, 1605], 31: [616, 243, 31, 'ring#bebebe', 616, 188],
  32: [528, 1224, 31, '', 449, 1224], 33: [529, 489, 31, '#000', 438, 487], 34: [703, 1224, 31, '', 790, 1224], 35: [702, 489, 31, '#000', 786, 490], 99: [619, 1411, 52, 'wish', 619, 1486] };
const TIES = [[-1, 0], [0, 8], [0, 33], [0, 35], [1, 6], [3, 7], [18, 2], [2, 32], [2, 34], [2, 28], [28, 99]], RING = [27, 25, 23, 26, 22, 24];
// not in DIITO yet
const LATER = { '-1': ['-∞', 'The Weapon', 'Grey / Chrome'], 22: ['XXII', 'The Hanged Man', 'Khaki'], 23: ['XXIII', 'The High Priestess', 'Purple'], 24: ['XXIV', 'The Champion', 'Brown'], 25: ['XXV', 'The Inventor', 'Navy'], 26: ['XXVI', 'Queen of Clubs', 'Pink'], 27: ['XXVII', 'King of Spades', 'Sage'], 28: ['XXVIII', 'The Marionette', 'White / Clear'], 29: ['XXIX', 'The Machine', 'Dark grey / Red'], 30: ['XXX', 'The Watcher', 'Black / Clear'], 31: ['XXXI', 'The Monster', 'Light grey / Blue'], 32: ['XXXII', 'The Witch', ''], 33: ['XXXIII', 'The Magician', ''], 34: ['XXXIV', 'The Warrior', ''], 35: ['XXXV', 'The Mime', ''], 99: ['∞', 'The Wish', 'Rainbow'] };
const VIEW = [246, 164, 742, 1464];
// fat numerals, drawn here so that they need no font: black behind, white in front
const GLYPH = { I: [7.4, 'M0 0H7.4V23H0Z'], V: [21, 'M0 0H7.6L10.5 13L13.4 0H21L14.6 23H6.4Z'], X: [21, 'M0 0H7.8L10.5 6.6L13.2 0H21L15 11.5L21 23H13.2L10.5 16.4L7.8 23H0L6 11.5Z'], '-': [11, 'M0 9.5H11V14.5H0Z'], '∞': [35, 'M11 0A11.5 11.5 0 1 0 17.5 21A11.5 11.5 0 1 0 17.5 2A11.5 11.5 0 0 0 11 0Z'] };
function numeral(s, x, y) {
  let w = -3.4, d = ''; for (const c of s) w += GLYPH[c][0] + 3.4;
  let px = x - w / 2; for (const c of s) { d += `<path transform="translate(${px.toFixed(1)} ${(y - 11.5).toFixed(1)})" d="${GLYPH[c][1]}"/>`; px += GLYPH[c][0] + 3.4; }
  const eyes = s.includes('∞') ? [11.5, 23.5].map(v => `<circle cx="${(x + w / 2 - 35 + v).toFixed(1)}" cy="${y}" r="3" fill="#fff" stroke="#000" stroke-width="3"/>`).join('') : '';
  return `<g class="no">${d}</g><g class="nf">${d}</g>${eyes}`;
}
function chart() {
  const at = n => CHART[n], ln = (x, y) => `M${x[0]} ${x[1]}L${y[0]} ${y[1]}`, A = Object.entries(CHART), num = n => TIITS[n] ? TIITS[n].num : LATER[n][0];
  const ties = TIES.map(([a, b]) => ln(at(a), at(b))).join('') + RING.map((n, i) => `${i ? 'A97 92 0 0 1 ' : 'M'}${at(n)[0]} ${at(n)[1]}`).join('') + `A97 92 0 0 1 ${at(27)[0]} ${at(27)[1]}`;
  const dot = ([n, [x, y, r, c]]) => {
    if (n === '0') return `<circle cx="${x}" cy="${y}" r="30"/><circle cx="${x}" cy="${y}" r="12.5" fill="#fff"/><circle cx="${x}" cy="${y}" r="4.6"/>`;
    if (c === 'chrome') return `<circle cx="${x}" cy="${y}" r="37" fill="url(#chrome)"/>`;
    if (c === 'wish') return `<image href="wish.jpg" x="${x - 38}" y="${y - 38}" width="76" height="76" clip-path="url(#wish)"/>`;
    if (c.startsWith('ring')) return `<circle cx="${x}" cy="${y}" r="29.5" fill="${c.slice(4)}"/><circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="#000" stroke-width="3.2"/>`;
    return c ? `<circle class="dot" data-d="${n}" cx="${x}" cy="${y}" r="13" fill="${c}"/>` : '';
  };
  const pc = (v, a) => (v / a * 100).toFixed(2) + '%', [X, Y, W, H] = VIEW;
  return `<svg viewBox="${VIEW.join(' ')}" aria-hidden="true"><defs><linearGradient id="chrome"><stop offset="0" stop-color="#7d7d7d"/><stop offset=".5" stop-color="#dcdcdc"/><stop offset="1" stop-color="#7d7d7d"/></linearGradient><clipPath id="wish"><circle cx="619" cy="1411" r="37"/></clipPath></defs>
  <path class="tie" d="${ties}"/>${A.map(([, [x, y, r]]) => `<circle cx="${x}" cy="${y}" r="${r + 1.6}"/>`).join('')}<path class="tie in" d="${ties}"/>${A.map(([, [x, y, r]]) => `<circle class="in" cx="${x}" cy="${y}" r="${r - 1.6}"/>`).join('')}
  <circle id="sel" r="0"/>${A.map(dot).join('')}${A.map(([n, [, , , , x, y]]) => n === '2' ? '<path d="M605.5 1212H614.5V1236H605.5ZM619.5 1212H628.5V1236H619.5Z"/>' : x ? numeral(num(n), x, y) : '').join('')}</svg>${A.sort((a, b) => a[0] - b[0]).map(([n, [x, y, r]]) => { const t = TIITS[n], l = LATER[n]; return `<button data-n="${n}" aria-label="${t ? `${t.num}: ${t.title}, ${t.color}, ${t.power}` : `${l[0]}: ${l[1]}, ${l[2]}, not in DIITO yet`}" style="left:${pc(x - X, W)};top:${pc(y - Y, H)};width:${pc((r + 7) * 2, W)}"></button>`; }).join('')}`;
}
