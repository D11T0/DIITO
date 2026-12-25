/* The opening. An O and two I's: a small round face, asleep. A tap wakes it, or it wakes by itself (browsers only allow sound after a tap).
   It looks around and blinks, then D and T slide out of the II, the O slides over to its place, and DIITO stands there the same on both sides
   with color rising off it like a mirage. The dark turns white and the letters black, they puff up, and they pop into color that opens up onto the app.
   A tap after that goes straight to the pop. A slow phone draws the light in bigger pixels, and one without WebGL gets the letters on plain black and white. */
// on an iPhone's home screen, the system says the page is one status bar shorter than the screen, which leaves a strip at the bottom. This takes the whole screen
const whole = () => { const s = document.documentElement.style, gap = screen.height - innerHeight; if (!navigator.standalone) return; if (innerWidth < innerHeight && gap >= 0 && gap <= 70) { s.setProperty('--full', screen.height + 'px'); s.setProperty('--gap', gap + 'px'); } else if (innerWidth > innerHeight) { s.removeProperty('--full'); s.removeProperty('--gap'); } };
whole(); addEventListener('resize', whole);
const Intro = (() => {
  const box = document.querySelector('#intro'); if (!box) return {};
  const [gc, cv] = box.querySelectorAll('canvas'), x = cv.getContext('2d'), [tap, ...say] = box.querySelectorAll('b'), line = box.querySelector('p'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const FALL = 1500, PALE = 3550, OUT = 4500, END = OUT + 1150, NAP = 2600, PI = Math.PI * 2, { sin, cos, min, max, round } = Math;
  const mix = (a, b, u) => a + (b - a) * u, cl = u => max(0, min(1, u)), at = (t, a, b) => cl((t - a) / (b - a)), soft = u => u * u * (3 - 2 * u), glide = u => 1 - (1 - u) ** 4;
  const land = u => u >= 1 ? 1 : 1 - (1 - u) ** 4 + .07 * sin(u * 11) * (1 - u); // goes a little past, then settles
  /* the letters are single lines, 4 thick, on a stage with 0,0 in its middle. II sits dead center, D weighs as much on the left as T and O on the right */
  const path = (...p) => { const n = 144, e = p.slice(1).map((b, i) => Math.hypot(b[0] - p[i][0], b[1] - p[i][1])), all = e.reduce((a, b) => a + b), o = [p[0]]; let left = n; e.forEach((l, i) => { const k = i === e.length - 1 ? left : round(n * l / all); left -= k; for (let j = 1; j <= k; j++) o.push([mix(p[i][0], p[i + 1][0], j / k), mix(p[i][1], p[i + 1][1], j / k)]); }); return o; };
  const ring = (l, r) => { const m = (l + r) / 2; return path([m, -6], [r - 2, -6], [r - 2, 6], [l + 2, 6], [l + 2, -6], [m, -6]); };
  const D = ring(-36, -10), T = path([10, -6], [22, -6], [16, -6], [16, 8]), O = ring(24, 36);
  // where every point of a line starts and how long it waits. The side that leads goes first, so the letter stretches as it travels
  const lines = [
    [O, (g, i, n) => { const a = PI * i / n - PI / 4; return [21 * cos(a), 21 * sin(a)]; }, g => (36 - g[0]) * 17],
    [D, g => [-4, g[1] * 1.33], g => 150 + (g[0] + 36) * 11],
    [T, g => [4, g[1]], g => 330 + (22 - g[0]) * 14 + (g[1] + 6) * 9]];

  // the light. First every point looks down for the lines below it, and how far away they are picks its color. In the burst it looks toward the middle instead
  const NOTE = `precision highp float; uniform sampler2D m; uniform vec2 r, h; uniform float u, t, g, a, n, b;
    vec3 hue(float k) {
      k *= 7.; vec3 q = mix(vec3(1., .10, .16), vec3(1., .38, .02), clamp(k, 0., 1.)); q = mix(q, vec3(1., .80, .05), clamp(k - 1., 0., 1.)); q = mix(q, vec3(.12, .92, .38), clamp(k - 2., 0., 1.));
      q = mix(q, vec3(0., .78, 1.), clamp(k - 3., 0., 1.)); q = mix(q, vec3(.14, .30, 1.), clamp(k - 4., 0., 1.)); q = mix(q, vec3(.56, .16, 1.), clamp(k - 5., 0., 1.)); return mix(q, vec3(1., .20, .78), clamp(k - 6., 0., 1.));
    }
    void main() {
      vec2 f = vec2(gl_FragCoord.x, r.y - gl_FragCoord.y), p = f - h, s; vec3 l = vec3(0); float c = 0., k, w, j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
      if (b > 0.) {
        float px = u * 3.; vec2 e = (floor(p / px) + .5) * px; float an = atan(e.y, e.x), d = length(e * vec2(1., .86)) / length(h) + .035 * sin(an * 5. + t * 3.) + .02 * sin(an * 9. - t * 5.), o = 1.25 * pow(max(b - .3, 0.) / .7, 1.7);
        if (o > 0. && d < o) { gl_FragColor = vec4(0); return; }
        float E = 26. * pow(min(b * 1.5, 1.), 1.8);
        for (int i = 0; i < 72; i++) { k = (float(i) + j) / 72.; float z = pow(1. + E, k), y = an + .22 * k * sin(t * 2. + k * 5.) * min(b * 3., 1.) - an; s = mat2(cos(y), sin(y), -sin(y), cos(y)) * p / z; w = texture2D(m, (s + h) / r).a; l += w * hue(fract(k * .98 + 1. - b * .35)); c += w; }
        l = mix(vec3(1), l / max(c, .001), 1. - exp(-c * 1.1));
        float q = (d - o) / .3; if (o > 0.) l = mix(l, hue(clamp(q, 0., 1.)), 1. - smoothstep(.55, 1., q));
        gl_FragColor = vec4(l, 1); return;
      }
      for (int i = 0; i < 72; i++) {
        k = (float(i) + j) / 72.; float y = p.y / u;
        s.x = p.x / (1. + k * .25) + u * k * (5. * sin(y * .085 + t * 1.8 + k * 3.) + 1.8 * sin(y * .31 - t * 2.6 + k * 5.)); s.y = p.y + u * k * g;
        w = texture2D(m, (s + h) / r).a * (1. - k * .55) * smoothstep(1., .72, k); l += w * hue(clamp(k * 1.12, 0., 1.)); c += w;
      }
      l = l / max(c, .001); float v = (1. - exp(-c * (g + 10.) / 240.)) * a; gl_FragColor = vec4(mix(vec3(n), l, v) + (j - .5) / 120., 1);
    }`;
  const mk = document.createElement('canvas'), mx = mk.getContext('2d'), un = {}; let gl, dirty = true, fine = 1, beat = 0;
  function light() {
    try {
      gl = gc.getContext('webgl', { antialias: false, depth: false, powerPreference: 'high-performance' }); if (!gl) return;
      const pr = gl.createProgram(); for (const [k, c] of [[gl.VERTEX_SHADER, 'attribute vec2 p; void main() { gl_Position = vec4(p, 0, 1); }'], [gl.FRAGMENT_SHADER, NOTE]]) { const o = gl.createShader(k); gl.shaderSource(o, c); gl.compileShader(o); gl.attachShader(pr, o); }
      gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.log('intro light', gl.getProgramInfoLog(pr)); gl = null; return; }
      gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const p = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      for (const k of 'r h u t g a n b'.split(' ')) un[k] = gl.getUniformLocation(pr, k); gc.addEventListener('webglcontextlost', () => { gl = null; });
    } catch { gl = null; }
  }

  /* the sounds, all made here: two blips as the eyes open, a small question to each side, a slide for each letter, a plink for each word,
     a bubble blowing up, and the pop. Each one is [when, play] */
  let au, mouth, cue = 0;
  function note(c, out, w, f, len, { to = f, type = 'sine', vol = .3, wob = 0, pan = 0, rise = .012 } = {}) {
    const o = c.createOscillator(), g = c.createGain(), p = c.createStereoPanner ? c.createStereoPanner() : c.createGain(); o.type = type; o.frequency.setValueAtTime(f, w); o.frequency.exponentialRampToValueAtTime(to, w + len * .8);
    if (wob) { const v = c.createOscillator(), d = c.createGain(); v.frequency.value = 11; d.gain.value = f * wob; v.connect(d).connect(o.frequency); v.start(w); v.stop(w + len); }
    g.gain.setValueAtTime(.0001, w); g.gain.exponentialRampToValueAtTime(vol, w + rise); g.gain.exponentialRampToValueAtTime(.0001, w + len); if (p.pan) p.pan.value = pan; o.connect(g).connect(p).connect(out); o.start(w); o.stop(w + len + .02);
  }
  const plink = (f, pan) => (c, o, w) => { note(c, o, w, f, .45, { vol: .22, pan, rise: .004 }); note(c, o, w, f * 4, .09, { vol: .07, pan, rise: .003 }); };
  function pop(c, o, w) {
    const n = c.createBuffer(1, c.sampleRate * .09 | 0, c.sampleRate), d = n.getChannelData(0), s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 5;
    s.buffer = n; f.type = 'bandpass'; f.frequency.setValueAtTime(2600, w); f.frequency.exponentialRampToValueAtTime(700, w + .07); f.Q.value = .8; g.gain.value = 1.5; s.connect(f).connect(g).connect(o); s.start(w);
    note(c, o, w, 1150, .085, { to: 170, vol: .85, rise: .002 }); note(c, o, w + .055, 520, .05, { to: 1300, vol: .16, rise: .004 }); // the snap, and the little wet click after it
    [1047, 1319, 1568, 2093].forEach((h, i) => note(c, o, w + .1 + i * .055, h, .5, { vol: .07, rise: .004, pan: i % 2 ? .5 : -.5 }));
  }
  const cues = [
    [60, (c, o, w) => { note(c, o, w, 330, .11, { to: 720, vol: .26, pan: -.2 }); note(c, o, w + .09, 440, .13, { to: 960, vol: .26, pan: .2 }); }],
    [340, (c, o, w) => { note(c, o, w, 370, .24, { to: 300, type: 'triangle', vol: .3, wob: .05, pan: -.6 }); }],
    [650, (c, o, w) => { note(c, o, w, 330, .3, { to: 560, type: 'triangle', vol: .3, wob: .06, pan: .6 }); }],
    [950, (c, o, w) => note(c, o, w, 1500, .04, { to: 900, vol: .16 })], [1230, (c, o, w) => note(c, o, w, 1700, .04, { to: 1000, vol: .16 })],
    [FALL, (c, o, w) => note(c, o, w, 260, .42, { to: 780, vol: .24, wob: .03, pan: .5 })], [FALL + 170, (c, o, w) => note(c, o, w, 220, .4, { to: 620, vol: .22, wob: .03, pan: -.6 })], [FALL + 340, (c, o, w) => note(c, o, w, 330, .36, { to: 930, vol: .2, wob: .03, pan: .2 })],
    [FALL + 920, plink(784, -.5)], [FALL + 1050, plink(659, 0)], [FALL + 1180, plink(1047, .5)],
    [PALE + 420, (c, o, w) => note(c, o, w, 150, .56, { to: 520, type: 'triangle', vol: .24, wob: .035, rise: .3 })], [OUT, pop]];
  const room = c => { const g = c.createGain(), f = c.createBiquadFilter(), k = c.createDynamicsCompressor(); g.gain.value = .5; f.type = 'lowpass'; f.frequency.value = 7000; g.connect(f).connect(k).connect(c.destination); return g; };
  if (!calm) try { au = new (window.AudioContext || window.webkitAudioContext)(); mouth = room(au); } catch { au = null; }
  const heard = () => au && au.state === 'running';

  let wake = NAP, doze = calm ? NAP + 1 : 0, t = 0, last = 0, done = false, U, ex = 58, ey = 100, C = 2; // U: one stage unit in real pixels, C: how many drawn pixels it gets
  function size() {
    const d = min(devicePixelRatio || 1, 3), W = innerWidth * d, V = (box.clientHeight || innerHeight) * d; U = 2 * max(1, round(min(W, 540 * d, V * 1.1) / 116 / 2)); ex = W / U / 2; ey = V / U / 2;
    cv.width = 2 * Math.ceil(ex * C); cv.height = 2 * Math.ceil(ey * C); cv.style.cssText = `width:${cv.width * U / C / d}px;height:${cv.height * U / C / d}px;left:${(W - cv.width * U / C) / 2 / d}px;top:${(V - cv.height * U / C) / 2 / d}px`;
    const G = min(1 / d, Math.sqrt(420000 / (W * V))) * fine; gc.width = mk.width = round(W * G); gc.height = mk.height = round(V * G); if (gl) gl.viewport(0, 0, gc.width, gc.height); dirty = true;
line.style.top = (V / 2 + 13 * U) / d + 'px'; line.style.fontSize = U * 8 / d + 'px';
  }
  const pen = (p, a, b, w) => { x.lineWidth = w; x.beginPath(); for (let i = max(0, a); i <= b; i++) x.lineTo(p[i][0], p[i][1]); x.stroke(); };
  const puff = s => calm ? 1 : 1 + .16 * at(s, PALE + 480, OUT) ** 2;
  function rope([goal, from, wait], s, o) {
    if (o || calm || s > FALL) pen(calm ? goal : goal.map((g, i) => { const a = from(g, i, goal.length - 1), m = land(at(s, FALL + wait(g), FALL + wait(g) + 720)), k = o ? 1 - (1 - o) * (1 - cl(m)) : 1; return [mix(a[0] * k, g[0], m), mix(a[1] * k, g[1], m)]; }), 0, goal.length - 1, 4);
  }
  function eyes(s, o) {
    const blink = u => 1 - .9 * sin(Math.PI * at(s, u, u + 170)), look = soft(at(s, 330, 430)) * -6 + soft(at(s, 640, 760)) * 12 - soft(at(s, 1080, 1180)) * 6;
    const wide = 1 + .2 * sin(Math.PI * at(s, FALL - 60, FALL + 420)), h = calm ? 8 : o * mix(1, 8, glide(at(s, 60, 240))) * blink(950) * blink(1230) * wide, cut = calm ? 0 : at(s, FALL, FALL + 60) * (1 - at(s, FALL + 700, FALL + 900));
    [-4, 4].forEach(i => { const cx = i + (calm ? 0 : look), cy = 0; if (cut) { x.globalCompositeOperation = 'destination-out'; x.fillRect(cx - 2 - 1.6 * cut, cy - h - 1.6, 4 + 3.2 * cut, h * 2 + 3.2); x.globalCompositeOperation = 'source-over'; } x.fillRect(cx - 2, cy - h, 4, h * 2); });
  }
  function draw() {
    const s = min(t, OUT), pale = soft(at(t, PALE, PALE + 520)), back = round(255 * pale); document.documentElement.style.background = `rgb(${back},${back},${back})`; const go = at(t, OUT, END), b = calm ? 0 : go, ink = round(255 * (1 - soft(at(t, PALE + 90, PALE + 560)))), tone = `rgb(${ink},${ink},${ink})`;
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height);
    if (!gl) { const n = round(255 * pale); gc.style.background = `rgb(${n},${n},${n})`; box.style.opacity = 1 - go; }
    if (calm) box.style.opacity = 1 - go;
    if (!b || !gl) { const z = puff(s) * C, o = calm ? 1 : land(at(doze, 60, 620)) * (1 + .035 * sin(doze / 420) * (1 - at(s, 0, 200))); x.setTransform(z, 0, 0, z, cv.width / 2, cv.height / 2); x.fillStyle = x.strokeStyle = tone; x.lineJoin = 'miter'; x.miterLimit = 3; lines.forEach((l, i) => rope(l, s, i ? 0 : o)); eyes(s, cl(o)); }
    if (gl) glow(s, pale, b);
    tap.style.opacity = calm ? 0 : at(doze, 500, 900) * (.65 + .35 * cos(doze / 260)) * (1 - at(t, 0, 120));
    say.forEach((e, i) => { const w = calm ? 1 : glide(at(s, FALL + 900 + i * 130, FALL + 1450 + i * 130)); e.style.color = tone; e.style.opacity = cl(w * 1.3) * (1 - cl(b * 9)); e.style.transform = `translateY(${(1 - w) * 60}%)`; });
  }
  function glow(s, pale, b) {
    const k = gc.width / cv.width * (cv.width * U / C) / (innerWidth * min(devicePixelRatio || 1, 3)); // drawn pixels to light pixels
    if (!b && (dirty || s < OUT)) { const w = cv.width * k, h = cv.height * k; mx.clearRect(0, 0, mk.width, mk.height); mx.drawImage(cv, (mk.width - w) / 2, (mk.height - h) / 2, w, h); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mk); dirty = false; }
    const up = calm ? 1 : soft(at(s, FALL + 550, FALL + 1450)), back = soft(at(s, PALE - 60, PALE + 420));
    gl.uniform2f(un.r, gc.width, gc.height); gl.uniform2f(un.h, gc.width / 2, gc.height / 2); gl.uniform1f(un.u, C * k); gl.uniform1f(un.t, calm ? 1 : t / 1000);
    gl.uniform1f(un.g, mix(mix(30, ey * .92, up), 3, back)); gl.uniform1f(un.a, cl((s - 60) / 500 + (calm ? 9 : 0)) * (1 - back)); gl.uniform1f(un.n, pale); gl.uniform1f(un.b, b); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function finish() { if (done) return; done = true; if (au) setTimeout(() => au.close().catch(() => {}), 1200); document.documentElement.style.background = ''; removeEventListener('resize', size); box.remove(); }
  function tick(ms) {
    if (done) return; requestAnimationFrame(tick);
    if (last) { beat = beat * .8 + min(ms - last, 90) * .2; if (beat > 42 && fine > .4 && doze > 500 && t < PALE) { fine *= .6; beat = 0; size(); } } // a slow phone drops no part of it
    const dt = last ? min(ms - last, 50) : 0; last = ms; doze += dt; if (t || doze > wake || (heard() && doze > 650)) t += dt;
    for (; cue < cues.length && t && t >= cues[cue][0]; cue++) if (heard()) cues[cue][1](au, mouth, au.currentTime + .01);
    if (t >= END) return finish(); draw();
  }
  const skip = () => { if (t < OUT) { t = OUT; cue = cues.length - 1; dirty = true; draw(); } };
  const poke = () => { if (au && !heard()) au.resume().catch(() => {}); if (t) skip(); else { doze = max(doze, 660); wake = min(wake, doze + 300); } }; // the first tap wakes it, the next one skips
  if (calm) t = FALL; light(); size(); draw(); addEventListener('resize', size); box.addEventListener('click', poke); requestAnimationFrame(tick);
  return { cues, room, END, skip, finish, hold: ms => { done = true; t = ms; doze = 700; dirty = true; draw(); } };
})();
