/* Kvadrat: kuća koja se zida. Kuca.napravi(canvas, {area, fl, mat, p, az}) -> {faza(p), mere({area,fl,mat}), pokreni(), stani()}
   p: 0 prazan plac, 1 temelj, 2 zidovi, 3 krov, 4 prozori i fasada, 5 završeno */
import * as THREE from 'three';
const C = h => new THREE.Color(h), mek = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(1 - x, 3), MAT = ['#dfe7f3', '#d9a066', '#c4583a'], FAS = ['#f7f5ef', '#e0ad72', '#d2694a'];
function ivice(m, boja, jac) { // bele ivice kao na nacrtu, iz UV koordinata
  m.onBeforeCompile = s => {
    s.uniforms.uIv = { value: C(boja) }; s.uniforms.uJac = { value: jac };
    s.vertexShader = 'varying vec2 vI;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvI=uv;');
    s.fragmentShader = 'varying vec2 vI;uniform vec3 uIv;uniform float uJac;\n' + s.fragmentShader.replace('#include <opaque_fragment>', '#include <opaque_fragment>\nvec2 q=min(vI,1.-vI)/max(fwidth(vI),1e-5);float e=1.-smoothstep(.6,1.7,min(q.x,q.y));gl_FragColor.rgb=mix(gl_FragColor.rgb,uIv,e*uJac);');
  }; m.customProgramCacheKey = () => boja + jac; return m;
}
export function napravi(cv, o = {}) {
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.localClippingEnabled = true;
  const S = new THREE.Scene(), K = new THREE.PerspectiveCamera(24, 1, 1, 200), st = { area: 148, fl: 2, mat: 0, p: 5, az: -32, zaz: -32, h: 6, ...o, area2: 0 };
  S.add(new THREE.HemisphereLight('#cfe0ff', '#4a68b0', 2.1)); const sun = new THREE.DirectionalLight('#fff3df', 3.1); sun.position.set(-14, 22, 17); sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); sun.shadow.normalBias = .03; sun.shadow.bias = -.0005; Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 1, far: 70 }); S.add(sun);
  const kut = new THREE.BoxGeometry(1, 1, 1), clip = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
  let G = null, D = [], blok = null, bl = [], fas = [], H = 6;
  const mm = (c, x) => new THREE.MeshLambertMaterial({ color: c, ...x });
  function kutija(x, y, z, a, b, c, m, t0, dur = .3, nacin = 'pad', rz = 0, rx = 0) { const n = new THREE.Mesh(kut, m); n.position.set(x, y, z); n.scale.set(a, b, c); n.rotation.set(rx, 0, rz); n.castShadow = n.receiveShadow = true; G.add(n); D.push({ n, y, t0, dur, nacin, s: n.scale.clone() }); return n }
  function gradi() {
    if (G) { S.remove(G); G.traverse(n => { if (n.geometry && n.geometry !== kut) n.geometry.dispose() }) }
    G = new THREE.Group(); S.add(G); D = []; bl = []; fas = [];
    const fa = st.area / st.fl, w = Math.sqrt(fa * 1.4), d = fa / w, hs = 2.75, top = .5 + hs * st.fl, x0 = -w / 2, z0 = -d / 2; H = top + d * .42;
    const bet = ivice(mm('#b9c6de'), '#ffffff', .9), zid = ivice(mm(MAT[st.mat]), st.mat ? '#5b2c17' : '#6f8fc9', .55), drv = ivice(mm('#e0a05c'), '#8a5323', .5), krov = ivice(mm('#ff7a1a', { side: 2 }), '#c4530a', .5), bela = mm('#ffffff'), tam = mm('#1c2434'), staklo = mm('#22365f', { emissive: '#ffb25e', emissiveIntensity: 0 });
    G.userData.staklo = staklo;
    // 0: plac, šipovi, armatura, ploča
    const plac = new THREE.Mesh(new THREE.CircleGeometry(1, 72), new THREE.ShadowMaterial({ opacity: .28, color: '#04153f' })); plac.rotation.x = -Math.PI / 2; plac.scale.setScalar(26); plac.position.y = .01; plac.receiveShadow = true; G.add(plac);
    for (let i = 0; i <= 4; i++) for (let k = 0; k <= 2; k++) kutija(x0 + w * i / 4, .02, z0 + d * k / 2, .42, .3, .42, bet, .02 + i * .05 + k * .04, .25);
    const arm = mm('#ff9a4a'); for (let i = 0; i < 9; i++) kutija(x0 + w * (i + .5) / 9, .22, 0, .05, .05, d + .3, arm, .3 + i * .03, .2, 'x'); for (let i = 0; i < 7; i++) kutija(0, .27, z0 + d * (i + .5) / 7, w + .3, .05, .05, arm, .42 + i * .03, .2, 'x');
    kutija(0, .28, 0, w + .5, .42, d + .5, bet, .68, .3, 'x');
    // otvori: [strana, centar, y, sirina, visina, vrata]
    const OT = [], nx = Math.max(2, Math.round(w / 3.6)); for (let f = 0; f < st.fl; f++) {
      const y = .5 + f * hs; for (let i = 0; i < nx; i++) { const c = x0 + w * (i + .5) / nx; if (!f && i === (nx > 2 ? 1 : 0)) OT.push([0, c, y, 1.15, 2.15, 1]); else OT.push([0, c, y + .85, 1.5, 1.4, 0]); OT.push([1, c, y + .85, 1.5, 1.4, 0]) }
      OT.push([2, 0, y + .85, 1.7, 1.4, 0], [3, 0, y + .85, 1.7, 1.4, 0]);
    }
    const rupa = (s, c, y) => OT.some(t => t[0] === s && Math.abs(c - t[1]) < t[3] / 2 + .02 && y > t[2] - .02 && y < t[2] + t[4]);
    // 1: blokovi
    const bh = st.mat === 1 ? .25 : .3, L = st.mat === 1 ? 1.4 : .62, redova = Math.round(hs * st.fl / bh), D0 = .34;
    for (let r = 0; r < redova; r++) for (let s = 0; s < 4; s++) {
      const du = s < 2 ? w : d - D0 * 2, n = Math.max(1, Math.round(du / L)), l = du / n, y = .5 + (r + .5) * (hs * st.fl / redova);
      for (let i = 0; i < n; i++) { const c = -du / 2 + (i + .5) * l; if (rupa(s, c, y)) continue; const u = (s === 0 ? i / n : s === 2 ? 1 + i / n : s === 1 ? 2 + (1 - i / n) : 3 + (1 - i / n)) / 4;
        bl.push({ x: s < 2 ? c : (s === 2 ? -1 : 1) * -(w / 2 - D0 / 2), y, z: s === 0 ? d / 2 - D0 / 2 : s === 1 ? -d / 2 + D0 / 2 : c, a: s < 2 ? l * .985 : D0, c: s < 2 ? D0 : l * .985, b: hs * st.fl / redova * .97, t0: 1 + (r + u) / redova * .82 }) }
    }
    blok = new THREE.InstancedMesh(kut, zid, bl.length); blok.castShadow = blok.receiveShadow = true; blok.frustumCulled = false; G.add(blok);
    const cb = new THREE.Color(); bl.forEach((b, i) => { const q = Math.sin(i * 12.9898) * 43758.5453, f = q - Math.floor(q); blok.setColorAt(i, cb.set('#fff').multiplyScalar(.88 + f * .12)) });
    // 2: tavanice, rogovi, krov
    for (let f = 1; f <= st.fl; f++) kutija(0, .5 + f * hs + .06, 0, w + .1, .2, d + .1, bet, f < st.fl ? 1.45 : 2.0, .22, 'x');
    const nag = d * .42, an = Math.atan2(nag, d / 2), du = Math.hypot(nag, d / 2) + .75, nr = Math.max(5, Math.round(w / 1.1)), ky = top + .2;
    for (let i = 0; i <= nr; i++) for (const s of [-1, 1]) { const x = x0 + w * i / nr; kutija(x, ky + nag / 2 - .13, s * (d / 4 + .16), .1, .2, du - .1, drv, 2.18 + i / nr * .3, .22, 'pad', 0, s * an) }
    kutija(0, ky + nag - .02, 0, w + .5, .2, .14, drv, 2.5, .2);
    const nk = 6; for (let i = 0; i < nk; i++) for (const s of [-1, 1]) { const t = (i + .5) / nk, lz = s * (d / 2 + .34) * (1 - t), yy = ky + .12 + (nag + .24) * t - .2; kutija(0, yy + .1, lz, w + 1, .09, du / nk * 1.06, krov, 2.6 + i / nk * .26, .16, 'pad', 0, s * (an + .05)) }
    const zab = new THREE.Shape([[-d / 2, 0], [d / 2, 0], [0, nag]].map(p => new THREE.Vector2(...p))), zg = new THREE.ExtrudeGeometry(zab, { depth: .3, bevelEnabled: false }); for (const s of [-1, 1]) { const n = new THREE.Mesh(zg, mm(FAS[st.mat])); n.rotation.y = Math.PI / 2; n.position.set(s > 0 ? w / 2 - .3 : -w / 2, ky - .04, 0); n.castShadow = n.receiveShadow = true; G.add(n); D.push({ n, y: ky - .04, t0: 2.42, dur: .25, nacin: 'y', s: new THREE.Vector3(1, 1, 1) }) }
    const cig = ivice(mm('#e9e4d8'), '#8b8371', .5); kutija(w * .24, ky + nag * .72 + .5, -d * .14, .7, 1.9, .7, cig, 2.8, .18); kutija(w * .24, ky + nag * .72 + 1.5, -d * .14, .88, .14, .88, tam, 2.88, .1);
    // 3: fasada, prozori, vrata
    const fm = mm(FAS[st.mat], { clippingPlanes: [clip], side: 2 });
    for (let s = 0; s < 4; s++) { const du2 = (s < 2 ? w : d) + .1, sh = new THREE.Shape(); sh.moveTo(-du2 / 2, .5); sh.lineTo(du2 / 2, .5); sh.lineTo(du2 / 2, top + .1); sh.lineTo(-du2 / 2, top + .1); OT.filter(t => t[0] === s).forEach(t => { const h = new THREE.Path(), c = s === 1 || s === 2 ? -t[1] : t[1]; h.moveTo(c - t[3] / 2, t[2]); h.lineTo(c - t[3] / 2, t[2] + t[4]); h.lineTo(c + t[3] / 2, t[2] + t[4]); h.lineTo(c + t[3] / 2, t[2]); sh.holes.push(h) });
      const n = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .06, bevelEnabled: false }), fm); n.rotation.y = [0, Math.PI, -Math.PI / 2, Math.PI / 2][s]; n.position.set(s < 2 ? 0 : (s === 2 ? -1 : 1) * (w / 2 + .0), 0, s === 0 ? d / 2 : s === 1 ? -d / 2 : 0); n.receiveShadow = n.castShadow = true; G.add(n); fas.push(n) }
    OT.forEach((t, i) => { const s = t[0], b = 3.08 + (i % 7) * .05, y = t[2] + t[4] / 2, put = (dx, dy, a, h, e, m, k) => { const u = s < 2; const iz = (u ? d : w) / 2 - .1 + e; kutija(u ? t[1] + dx : (s === 2 ? -1 : 1) * iz, y + dy, u ? (s === 0 ? 1 : -1) * iz : t[1] + dx, u ? a : .06, h, u ? .06 : a, m, b + k, .22, 'z') };
      if (t[5]) { put(0, 0, t[3], t[4], 0, krov, .1); put(t[3] * .34, 0, .08, .5, .06, bela, .2) } else { put(0, 0, t[3], t[4], 0, staklo, 0); put(0, 0, .08, t[4], .05, bela, .1); for (const q of [-1, 1]) { put(q * t[3] / 2, 0, .1, t[4] + .1, .06, bela, .08); put(0, q * t[4] / 2, t[3] + .1, .1, .06, bela, .08) } } });
    const vr = OT.find(t => t[5]); kutija(vr[1], 2.95, d / 2 + .55, 2, .1, 1.1, krov, 3.6, .2, 'z');
    // 4: stepenik, staza, ograda, drveće
    kutija(vr[1], .2, d / 2 + .65, 2, .4, 1, bet, 4.02, .2); for (let i = 0; i < 6; i++) kutija(vr[1] + Math.sin(i * .5) * .5, .05, d / 2 + 1.7 + i * .85, 1.5, .08, .66, bet, 4.1 + i * .05, .2);
    const og = mm('#ffffff'), W = w / 2 + 3, Z = d / 2 + 6.2; for (let i = 0; i <= 26; i++) { const x = -W + 2 * W * i / 26; if (Math.abs(x - vr[1] - .3) < 1.1) continue; kutija(x, .5, Z, .13, 1, .06, og, 4.35 + i * .012, .16) }
    for (const s of [-1, 1]) for (const y of [.35, .75]) { const a = s < 0 ? -W : vr[1] + 1.4, b = s < 0 ? vr[1] - .8 : W; kutija((a + b) / 2, y, Z - .05, b - a, .08, .05, og, 4.5, .2, 'x') }
    const deb = mm('#8a5a36'), kr = mm('#6fc27e'); [[-W + .6, 2.4, 1.25], [W - .4, 1, .95], [-W + .2, -d / 2 - .6, 1.05]].forEach(([x, z, r], i) => { kutija(x, r * .9, z, .22, r * 1.8, .22, deb, 4.5 + i * .08, .2); [[0, 2.2, 0, 1], [.5, 1.75, .3, .72], [-.45, 1.85, -.25, .75]].forEach(k => { const n = new THREE.Mesh(new THREE.IcosahedronGeometry(r * k[3], 2), kr); n.position.set(x + k[0] * r, k[1] * r, z + k[2] * r); n.castShadow = n.receiveShadow = true; G.add(n); D.push({ n, y: k[1] * r, t0: 4.6 + i * .08, dur: .25, nacin: 'z', s: new THREE.Vector3(1, 1, 1) }) }) });
    zadnje = -1;
  }
  let zadnje = -1; const mx = new THREE.Matrix4(), q0 = new THREE.Quaternion(), v1 = new THREE.Vector3(), v2 = new THREE.Vector3();
  function faza(p) {
    if (Math.abs(p - zadnje) < .0005) return; zadnje = p;
    for (const e of D) { const t = mek((p - e.t0) / e.dur); e.n.visible = t > .001; if (!e.n.visible) continue; const k = Math.max(.001, t); if (e.nacin === 'pad') { e.n.position.y = e.y + (1 - t) * 3.2; e.n.scale.copy(e.s).multiplyScalar(.4 + .6 * k) } else if (e.nacin === 'x') { e.n.scale.set(e.s.x * k, e.s.y, e.s.z * (e.s.x > e.s.z ? 1 : k)) } else if (e.nacin === 'y') e.n.scale.set(1, k, 1); else e.n.scale.copy(e.s).multiplyScalar(k) }
    bl.forEach((b, i) => { const t = mek((p - b.t0) / .09); v1.set(b.x, b.y + (1 - t) * 2.4, b.z); v2.set(b.a, b.b, b.c).multiplyScalar(t < .001 ? 0 : 1); blok.setMatrixAt(i, mx.compose(v1, q0, v2)) }); blok.instanceMatrix.needsUpdate = true;
    const f = Math.min(1, Math.max(0, (p - 3) / .55)); clip.constant = .3 + f * (H + 1); fas.forEach(n => n.visible = f > 0); G.userData.staklo.emissiveIntensity = Math.min(1, Math.max(0, (p - 4.3) / .5)) * .95; R.shadowMap.needsUpdate = true;
  }
  let W = 0, HH = 0;
  function crtaj() {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; if (w !== W || h !== HH) { W = w; HH = h; R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.setSize(w, h, false) }
    const a = st.az * Math.PI / 180, r = Math.hypot(Math.sqrt(st.area / st.fl * 1.4) + 5, H) * 2.5 * Math.max(1, 1.18 / (w / h)), e = .30; K.aspect = w / h; K.position.set(Math.sin(a) * Math.cos(e) * r, H * .4 + Math.sin(e) * r, Math.cos(a) * Math.cos(e) * r); K.lookAt(0, H * .4, 0.6); K.updateProjectionMatrix(); R.render(S, K);
  }
  let ide = false, vidi = false, raf = 0, z = 0, cp = st.p; const mir = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const petlja = ms => { raf = 0; if (!ide || !vidi) return; const dt = Math.min(.05, (ms - (z || ms)) / 1000); z = ms; const k = A.brzina ? Math.sign(cp - st.p) * Math.min(Math.abs(cp - st.p), dt * A.brzina) : (cp - st.p) * Math.min(1, dt * 7); st.p += k; if (Math.abs(cp - st.p) < .001) st.p = cp; st.zaz += (x0 === null ? (st.okret || 0) * dt : 0); st.az += (st.zaz - st.az) * Math.min(1, dt * 5); faza(st.p); crtaj(); raf = requestAnimationFrame(petlja) };
  let x0 = null; cv.style.touchAction = 'pan-y'; cv.addEventListener('pointerdown', e => { x0 = e.clientX; try { cv.setPointerCapture(e.pointerId) } catch (_) { } }); cv.addEventListener('pointermove', e => { if (x0 === null) return; st.zaz += (e.clientX - x0) * .4; x0 = e.clientX; if (mir) { st.az = st.zaz; crtaj() } }); for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { x0 = null });
  const A = { st, crtaj, faza(p, odmah) { cp = p; if (odmah || mir) { st.p = p; faza(p); crtaj() } }, mere(m) { Object.assign(st, m); gradi(); faza(st.p); if (mir || !ide) crtaj() }, kreni() { new IntersectionObserver(l => { vidi = l[0].isIntersecting; z = 0; if (vidi && !raf && !mir) raf = requestAnimationFrame(petlja) }).observe(cv); ide = true; if (mir) crtaj() } };
  gradi(); faza(st.p); return A;
}
