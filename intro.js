/* The opening. Two eyes open in the dark: they are the II. They look around, blink, and get dizzy while D, T and O loop the loop past them,
   with color rising off every line like a mirage. Then it all falls into a small DIITO that is the same on both sides, the dark turns white and
   the letters black, and they burst into color that opens up onto the app. A tap goes straight to the burst.
   A slow phone draws the light in bigger pixels, and one without WebGL gets the letters on plain black and white. */
const Intro = (() => {
  const box = document.querySelector('#intro'); if (!box) return {};
  const [gc, cv] = box.querySelectorAll('canvas'), x = cv.getContext('2d'), say = box.querySelectorAll('b'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const LOOP = 1050, FALL = 2700, PALE = 4250, OUT = 5150, END = OUT + 1150, PI = Math.PI * 2, { sin, cos, min, max, round } = Math;
  const mix = (a, b, u) => a + (b - a) * u, cl = u => max(0, min(1, u)), at = (t, a, b) => cl((t - a) / (b - a)), soft = u => u * u * (3 - 2 * u), glide = u => 1 - (1 - u) ** 4;
  const land = u => u >= 1 ? 1 : 1 - (1 - u) ** 4 + .07 * sin(u * 11) * (1 - u); // goes a little past, then settles
  /* the letters are single lines, 4 thick, on a stage with 0,0 in its middle. II sits dead center, D weighs as much on the left as T and O on the right */
  const path = (...p) => { const n = 144, e = p.slice(1).map((b, i) => Math.hypot(b[0] - p[i][0], b[1] - p[i][1])), all = e.reduce((a, b) => a + b), o = [p[0]]; let left = n; e.forEach((l, i) => { const k = i === e.length - 1 ? left : round(n * l / all); left -= k; for (let j = 1; j <= k; j++) o.push([mix(p[i][0], p[i + 1][0], j / k), mix(p[i][1], p[i + 1][1], j / k)]); }); return o; };
  const ring = (l, r) => { const m = (l + r) / 2; return path([m, -6], [r - 2, -6], [r - 2, 6], [l + 2, 6], [l + 2, -6], [m, -6]); };
  const D = ring(-36, -10), T = path([10, -6], [22, -6], [16, -6], [16, 8]), O = ring(24, 36);
  // where each line runs while it is loose: two coils across the screen and a ring of loops around the eyes
  const coil = (dir, y, big, turns) => (u, s) => { const a = PI * turns * u * max(1, ex / 58) + s * 4.6, v = (u * 2 - 1) * (ex + big * 2) * dir; return [v + big * cos(a), y * ey + big * .9 * sin(a) + 7 * sin(v * .05 + s * 2)]; };
  const halo = (u, s) => { const a = PI * u - 1.57, b = a * 6 + s * 5, k = min(1, max(.72, ey / 88)); return [k * (30 * cos(a + s * .8) + 12 * cos(b)), k * (30 * sin(a + s * .8) + 12 * sin(b))]; };
  const lines = [[D, coil(1, -.56, 13, 4), 0], [T, coil(-1, .56, 15, 3.5), 130], [O, halo, 260]];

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

  let t = 0, last = 0, done = false, U, ex = 58, ey = 100, C = 2; // U: one stage unit in real pixels, C: how many drawn pixels it gets
  function size() {
    const d = min(devicePixelRatio || 1, 3), W = innerWidth * d, V = innerHeight * d; U = 2 * max(1, round(min(W, 540 * d, V * 1.1) / 116 / 2)); ex = W / U / 2; ey = V / U / 2;
    cv.width = 2 * Math.ceil(ex * C); cv.height = 2 * Math.ceil(ey * C); cv.style.cssText = `width:${cv.width * U / C / d}px;height:${cv.height * U / C / d}px;left:${(W - cv.width * U / C) / 2 / d}px;top:${(V - cv.height * U / C) / 2 / d}px`;
    const G = min(1 / d, Math.sqrt(420000 / (W * V))) * fine; gc.width = mk.width = round(W * G); gc.height = mk.height = round(V * G); if (gl) gl.viewport(0, 0, gc.width, gc.height); dirty = true;
    say.forEach((b, i) => { b.style.top = (V / 2 + 13 * U) / d + 'px'; b.style.fontSize = U * 8 / d + 'px'; b.style.left = (W / 2 + [-36, 0, 36][i] * U) / d + 'px'; });
  }
  const pen = (p, a, b, w) => { x.lineWidth = w; x.beginPath(); for (let i = max(0, a); i <= b; i++) x.lineTo(p[i][0], p[i][1]); x.stroke(); };
  function rope([goal, loose, late], s) {
    const grow = calm ? 1 : soft(at(s, LOOP + late, LOOP + late + 1000)), m = calm ? 1 : land(at(s, FALL + late, FALL + late + 950)); if (!grow) return;
    const n = goal.length - 1, e = round(n * grow); if (m === 1) return pen(goal, 0, n, 4);
    const p = goal.map((g, i) => { const a = loose(i / n, s / 1000); return [mix(a[0], g[0], m), mix(a[1], g[1], m)]; }), w = mix(5, 4, cl(m)), gap = 3.4 * (1 - cl(m * 1.15));
    // a line that crosses itself is cut a little on each side, so you can see which part is on top
    for (let i = 0; i < e; i += 4) { const z = min(e, i + 4); if (gap > .1) { x.globalCompositeOperation = 'destination-out'; pen(p, i, z, w + gap); x.globalCompositeOperation = 'source-over'; } pen(p, i - 3, z, w); }
  }
  function eyes(s) {
    const open = glide(at(s, 120, 420)), blink = u => 1 - .92 * sin(Math.PI * at(s, u, u + 170)), look = soft(at(s, 430, 540)) * -8 + soft(at(s, 640, 760)) * 16 - soft(at(s, 960, 1060)) * 8;
    const dizzy = soft(at(s, LOOP + 100, LOOP + 500)) * (1 - soft(at(s, FALL, FALL + 500))), a = s / 105, wow = 1 + .35 * dizzy, h = calm ? 8 : 8 * open * blink(560 - 20) * blink(850) * wow;
    [-1, 1].forEach(i => { const cx = i * 4 + (calm ? 0 : look + dizzy * 3.4 * cos(a * (i > 0 ? 1 : -1))), cy = calm ? 0 : dizzy * 3.4 * sin(a); if (h <= .1) return; if (dizzy) { x.globalCompositeOperation = 'destination-out'; x.fillRect(cx - 3.6, cy - h - 1.6, 7.2, h * 2 + 3.2); x.globalCompositeOperation = 'source-over'; } x.fillRect(cx - 2, cy - h, 4, h * 2); });
  }
  function draw() {
    const s = min(t, OUT), pale = soft(at(t, PALE, PALE + 520)), go = at(t, OUT, END), b = calm ? 0 : go, ink = round(255 * (1 - soft(at(t, PALE + 90, PALE + 560)))), tone = `rgb(${ink},${ink},${ink})`;
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height);
    if (!gl) { const n = round(255 * pale); gc.style.background = `rgb(${n},${n},${n})`; box.style.opacity = 1 - go; }
    if (calm) box.style.opacity = 1 - go;
    if (!b || !gl) { x.setTransform(C, 0, 0, C, cv.width / 2, cv.height / 2); x.fillStyle = x.strokeStyle = tone; x.lineJoin = 'miter'; x.miterLimit = 3; for (const l of lines) rope(l, s); eyes(s); }
    if (gl) glow(s, pale, b);
    say.forEach((e, i) => { const w = calm ? 1 : glide(at(s, FALL + 850 + i * 130, FALL + 1450 + i * 130)); e.style.color = tone; e.style.opacity = cl(w * 1.3) * (1 - cl(b * 9)); e.style.transform = `translate(${[0, -50, -100][i]}%, ${(1 - w) * 60}%)`; });
  }
  function glow(s, pale, b) {
    const k = gc.width / cv.width * (cv.width * U / C) / (innerWidth * min(devicePixelRatio || 1, 3)); // drawn pixels to light pixels
    if (!b && (dirty || s < PALE + 700)) { const w = cv.width * k, h = cv.height * k; mx.clearRect(0, 0, mk.width, mk.height); mx.drawImage(cv, (mk.width - w) / 2, (mk.height - h) / 2, w, h); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mk); dirty = false; }
    const up = calm ? 1 : soft(at(s, FALL + 350, FALL + 1250)), back = soft(at(s, PALE - 60, PALE + 420));
    gl.uniform2f(un.r, gc.width, gc.height); gl.uniform2f(un.h, gc.width / 2, gc.height / 2); gl.uniform1f(un.u, C * k); gl.uniform1f(un.t, calm ? 1 : t / 1000);
    gl.uniform1f(un.g, mix(mix(34, ey * .92, up), 3, back)); gl.uniform1f(un.a, cl((s - LOOP) / 500 + (calm ? 9 : 0)) * (1 - back)); gl.uniform1f(un.n, pale); gl.uniform1f(un.b, b); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function finish() { if (done) return; done = true; removeEventListener('resize', size); box.remove(); }
  function tick(ms) {
    if (done) return; requestAnimationFrame(tick);
    if (last) { beat = beat * .8 + min(ms - last, 90) * .2; if (beat > 42 && fine > .4 && t > 300 && t < PALE) { fine *= .6; beat = 0; size(); } } // a slow phone drops no part of it
    t += last ? min(ms - last, 50) : 0; last = ms; if (t >= END) return finish(); draw();
  }
  const skip = () => { if (t < OUT) { t = OUT; dirty = true; draw(); } };
  if (calm) t = FALL; light(); size(); draw(); addEventListener('resize', size); box.addEventListener('click', skip); requestAnimationFrame(tick);
  return { skip, finish, hold: ms => { done = true; t = ms; dirty = true; draw(); } };
})();
