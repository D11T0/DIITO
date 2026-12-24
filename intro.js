/* The opening: II shoots up and down past the edges of the screen, D, T and O stretch out from it, and every line snaps back into DIITO.
   Light rises off the letters like a mirage, in every color, and LESS IS MORE lines up underneath. Then the camera flies through the hole in the O and the app is there. A tap goes straight to that part.
   A slow phone draws the light in bigger pixels, and one without WebGL gets the letters on plain black. */
const Intro = (() => {
  const box = document.querySelector('#intro'); if (!box) return {};
  const [gc, cv] = box.querySelectorAll('canvas'), x = cv.getContext('2d'), say = box.querySelectorAll('b'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const OUT = calm ? 2600 : 4300, END = OUT + 900, mix = (a, b, u) => a + (b - a) * u, cl = u => Math.max(0, Math.min(1, u)), at = (t, a, b) => cl((t - a) / (b - a));
  const glide = u => 1 - (1 - u) ** 4;
  const land = (a, b, u) => a === b ? b : mix(a, b, 1 - (1 - u) ** 5) + Math.sign(b - a) * 10 * Math.sin(u * 12.566) * (1 - u) ** 2; // arrives fast, goes a little past, then settles
  // where every letter ends up, on a stage 104 wide: left, width
  const D = [6, 30], I1 = [39, 5], I2 = [47, 5], T = [55, 26], O = [84, 14], H = 24;
  // the mirage: every point looks down for the letters below it, and how far away they are picks its color
  const NOTE = `precision highp float; uniform sampler2D m; uniform vec2 r, h, c; uniform vec4 o; uniform float u, z, t, g, w, a;
    vec3 hue(float k) {
      k *= 7.; vec3 q = mix(vec3(1., .10, .16), vec3(1., .38, .02), clamp(k, 0., 1.)); q = mix(q, vec3(1., .80, .05), clamp(k - 1., 0., 1.)); q = mix(q, vec3(.12, .92, .38), clamp(k - 2., 0., 1.));
      q = mix(q, vec3(0., .78, 1.), clamp(k - 3., 0., 1.)); q = mix(q, vec3(.14, .30, 1.), clamp(k - 4., 0., 1.)); q = mix(q, vec3(.56, .16, 1.), clamp(k - 5., 0., 1.)); return mix(q, vec3(1., .20, .78), clamp(k - 6., 0., 1.));
    }
    void main() {
      vec2 f = vec2(gl_FragCoord.x, r.y - gl_FragCoord.y), v = abs(f - h) - o.xy; if (o.z > 0. && max(v.x, v.y) < 0.) { gl_FragColor = vec4(0); return; }
      vec2 p = (c + (f - h) / z), s; vec3 l = vec3(0); float b = 0., j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
      for (int i = 0; i < 72; i++) {
        float k = (float(i) + j) / 72., y = p.y / u;
        s.x = r.x / 2. + (p.x - r.x / 2.) / (1. + k * .3) + u * k * (4.2 * sin(y * .085 + t * 1.5 + k * 3.) + 1.5 * sin(y * .31 - t * 2.3 + k * 5.));
        s.y = p.y + u * k * g;
        float n = texture2D(m, s / r).r * (1. - k * .55) * smoothstep(1., .72, k), x = clamp(k * 1.12, 0., 1.);
        l += n * hue(x); b += n;
      }
      l = l / max(b, .001) * (1. - exp(-b * a * (g + 10.) / 309.));
      // on the way out the same colors frame the O, so the app opens at the end of a rainbow
      if (w > 0.) { vec2 e = abs(f - h) - o.xy; float d = length(max(e, 0.)) / r.y; d += .012 * sin(atan(f.y - h.y, f.x - h.x) * 6. + t * 4.) * smoothstep(0., .2, d); l = mix(l, hue(clamp(d * 1.7, 0., 1.)) * smoothstep(1., .55, d * 1.3), w); }
       gl_FragColor = vec4(l + (j - .5) / 120., 1);
    }`;
  const mk = document.createElement('canvas'), mx = mk.getContext('2d'); let gl, un = {}, moved = true, G = 1, fine = 1, beat = 0;
  function light() {
    try {
      gl = gc.getContext('webgl', { antialias: false, depth: false, powerPreference: 'high-performance' }); if (!gl) return;
      const pr = gl.createProgram(); for (const [k, c] of [[gl.VERTEX_SHADER, 'attribute vec2 p; void main() { gl_Position = vec4(p, 0, 1); }'], [gl.FRAGMENT_SHADER, NOTE]]) { const o = gl.createShader(k); gl.shaderSource(o, c); gl.compileShader(o); gl.attachShader(pr, o); }
      gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { gl = null; return; }
      gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const p = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      for (const k of 'r h c o u z t g w a'.split(' ')) un[k] = gl.getUniformLocation(pr, k); gc.addEventListener('webglcontextlost', () => { gl = null; });
    } catch { gl = null; }
  }
  function glow(out) {
    if (!gl) return; const s = Math.min(t, OUT), up = calm ? 1 : glide(at(s, 1500, 3500)), k = G;
    if (zoom === 1 && (moved || t < 2300)) { mx.globalCompositeOperation = 'copy'; mx.drawImage(cv, 0, 0, mk.width, mk.height); mx.globalCompositeOperation = 'source-over'; gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mk); moved = false; }
    gl.uniform2f(un.r, gc.width, gc.height); gl.uniform2f(un.h, sx * k, hy * k); gl.uniform2f(un.c, hx * k, hy * k); gl.uniform4f(un.o, (O[1] - 6) / 2 * U * zoom * k, (H - 6) / 2 * U * zoom * k, out, 0);
    gl.uniform1f(un.u, U * k); gl.uniform1f(un.z, zoom); gl.uniform1f(un.t, calm ? 1 : t / 1000); gl.uniform1f(un.g, mix(30, farY * .7, up)); gl.uniform1f(un.w, cl(out * 2.2)); gl.uniform1f(un.a, mix(.5, 1, up) * (calm ? cl(t / 500) : cl(t / 400))); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  let t = 0, last = 0, done = false, W, V, U, cx, cy, hx, hy, sx, zoom = 1, farX, farY;
  const X = a => { const v = cx + (a - 52) * U; return zoom > 1 ? sx + (v - hx) * zoom : Math.round(v); }, Y = b => { const v = cy + b * U; return zoom > 1 ? hy + (v - hy) * zoom : Math.round(v); };
  const rect = (l, u, r, b) => { if (r <= l || b <= u) return; const p = X(l), q = Y(u); x.fillRect(p, q, X(r) - p, Y(b) - q); };
  function size() { const d = Math.min(devicePixelRatio || 1, 3); W = cv.width = Math.round(innerWidth * d); V = cv.height = Math.round(innerHeight * d); U = Math.min(W, 520 * d, V * .9) / 104; cx = W / 2; cy = V * .6; hx = cx + (O[0] + O[1] / 2 - 52) * U; hy = cy; farX = W / U / 2 + 14; farY = V / U; moved = true;
    G = Math.min(1 / d, Math.sqrt(420000 / (W * V))) * fine; gc.width = mk.width = Math.round(W * G); gc.height = mk.height = Math.round(V * G); if (gl) gl.viewport(0, 0, gc.width, gc.height);
    say.forEach((b, i) => { b.style.top = (cy + 16.5 * U) / d + 'px'; b.style.fontSize = U * 9 / d + 'px'; b.style.left = (cx + ([D[0], I1[0], O[0] + O[1]][i] - 52) * U) / d + 'px'; }); }
  function draw() {
    const go = at(t, OUT, END), out = calm ? 0 : go, s = calm ? 4200 : Math.min(t, OUT - 10), h = H / 2; zoom = out ? 1 + 90 * out ** 3 : 1; sx = mix(hx, cx, out * out * (3 - 2 * out));
    if (gl) x.clearRect(0, 0, W, V); else { x.fillStyle = '#000'; x.fillRect(0, 0, W, V); } x.fillStyle = '#fff';
    // II: each bar grows from the middle past both edges, then snaps to its size
    [I1, I2].forEach((i, n) => { const y = land(farY * glide(at(s, 80 + n * 90, 620 + n * 90)), h, at(s, 900 + n * 70, 1650 + n * 70)), w = mix(1.6, i[1], glide(at(s, 780 + n * 70, 1500 + n * 70))), m = i[0] + i[1] / 2; if (s > 80 + n * 90) rect(m - w / 2, -y, m + w / 2, y); });
    // D: two lines race out of II to the left edge, and pull its back in with them
    const a = glide(at(s, 380, 900)), b = at(s, 1040, 1780), r = D[0] + D[1], l = land(mix(r, 52 - farX, a), D[0], b);
    if (a) { rect(l + 1, -h, r - 1, 3.6 - h); rect(l + 1, h - 3.6, r - 1, h); rect(r - 6, 1 - h, r, h - 1); rect(l, -h, l + 6, h); }
    // T: its bar runs off to the right and its stem off the bottom
    const c = glide(at(s, 480, 1000)), e = at(s, 1140, 1860), q = land(mix(T[0], 52 + farX, c), T[0] + T[1], e), g = land(mix(-h, farY, glide(at(s, 620, 1060))), h, e), m = T[0] + T[1] / 2;
    if (c) { rect(T[0], -h, q, 4.4 - h); rect(m - 2.8, -h, m + 2.8, g); }
    // O: comes in as wide as the screen and closes into a ring
    const z = land(52 + farX * 2.4, O[0] + O[1], at(s, 1300, 2050)), f = land(52 + farX, O[0], at(s, 1240, 1900));
    if (s > 1240) { rect(f + 1, -h, z - 1, 3.6 - h); rect(f + 1, h - 3.6, z - 1, h); rect(f, 1 - h, f + 3.6, h - 1); rect(z - 3.6, 1 - h, z, h - 1); }
    if (out && !gl) { const w = (O[1] - 7.2) * U * zoom, v = (H - 7.2) * U * zoom; x.clearRect(sx - w / 2, hy - v / 2, w, v); }
    if (calm) box.style.opacity = 1 - go;
    glow(out);
    say.forEach((b, i) => { const w = calm ? 1 : glide(at(s, 2150 + i * 220, 3000 + i * 220)); b.style.opacity = cl(w * 1.3) * (1 - cl(out * 5)); b.style.transform = `translate(${i === 2 ? -100 : 0}%, ${(1 - w) * 60}%)`; });
  }
  function finish() { if (done) return; done = true; removeEventListener('resize', size); box.remove(); }
  function tick(ms) { if (done) return; requestAnimationFrame(tick); if (last) { beat = beat * .8 + Math.min(ms - last, 90) * .2; if (beat > 42 && fine > .4 && t > 300 && t < 2200) { fine *= .6; beat = 0; size(); } } t += last ? Math.min(ms - last, 50) : 0; last = ms; if (t >= END) return finish(); draw(); } // a slow phone drops no part of it
  const skip = () => { if (t < OUT) { t = OUT; moved = true; draw(); } };
  light(); size(); draw(); addEventListener('resize', size); box.addEventListener('click', skip); requestAnimationFrame(tick);
  return { skip, finish, hold: ms => { done = true; t = ms; moved = true; draw(); } };
})();
