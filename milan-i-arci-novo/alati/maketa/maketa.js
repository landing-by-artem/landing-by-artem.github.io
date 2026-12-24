/* 3D maketa kafića Hlad. Model i pečeno svetlo prave se u Blenderu (alati/maketa).
   napravi(canvas, {baza, sat, rast, kamera, spreman}) -> {sat(h), rast(v), kamera({...}), pokreni(), stani(), unisti()} */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

const C = h => new THREE.Color(h);
/* sat: nebo (boja i jačina), sunce (boja i jačina), lampe, prozori */
export const DAN = [
  [6,    '#8fa3dc', .50, '#ff9a5c', 1.3, .35],
  [7.5,  '#aebfee', .68, '#ffcf94', 3.2, 0],
  [10,   '#b4c4f3', .72, '#ffedc8', 3.7, 0],
  [13,   '#b4c4f3', .74, '#fff3da', 3.8, 0],
  [16.5, '#b0bcea', .68, '#ffdca2', 3.7, 0],
  [18.7, '#a99fd6', .55, '#ff9f55', 2.9, .15],
  [20,   '#6c74c4', .42, '#ff7a4a', .7, .75],
  [21.2, '#4553b0', .30, '#5a6be0', .25, 1],
  [24,   '#3443a0', .24, '#5a6be0', .25, 1],
];
function uzmi(h) {
  h = Math.max(6, Math.min(24, h));
  let i = 0; while (i < DAN.length - 2 && h > DAN[i + 1][0]) i++;
  const a = DAN[i], b = DAN[i + 1], t = Math.min(1, Math.max(0, (h - a[0]) / (b[0] - a[0])));
  const l = k => a[k] + (b[k] - a[k]) * t;
  return { nebo: C(a[1]).lerp(C(b[1]), t).multiplyScalar(l(2)), sunce: C(a[3]).lerp(C(b[3]), t), jac: l(4), lampe: l(5) };
}
/* boja strane oko makete za svaki sat */
const POZ = [[6, '#D9C9EE'], [7.5, '#CBD8FC'], [10, '#B4C4F8'], [16.3, '#B9C5F4'], [18, '#F8C68C'], [19.2, '#F0A07E'], [20.2, '#7A6CC0'], [21.2, '#1E2C7E'], [24, '#151F60']];
export function pozadina(h) {
  h = Math.max(6, Math.min(24, h)); let i = 0; while (i < POZ.length - 2 && h > POZ[i + 1][0]) i++;
  const t = Math.min(1, (h - POZ[i][0]) / (POZ[i + 1][0] - POZ[i][0])), a = parseInt(POZ[i][1].slice(1), 16), b = parseInt(POZ[i + 1][1].slice(1), 16);
  const k = s => Math.round((a >> s & 255) + ((b >> s & 255) - (a >> s & 255)) * t); return `rgb(${k(16)},${k(8)},${k(0)})`;
}
function slucaj(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }

export async function napravi(canvas, o = {}) {
  const baza = o.baza || '';
  const mali = o.mali ?? Math.min(innerWidth, innerHeight) < 560;
  const R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!o.snimanje });
  R.setClearColor(0, 0); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.shadowMap.autoUpdate = false;
  const S = new THREE.Scene(), K = new THREE.PerspectiveCamera(26, 1, 1, 120);
  const sunce = new THREE.DirectionalLight('#fff', 3); sunce.castShadow = true;
  sunce.shadow.mapSize.set(mali ? 1536 : 2560, mali ? 1536 : 2560); sunce.shadow.bias = -.0006; sunce.shadow.normalBias = .02; sunce.shadow.radius = 2.2;
  Object.assign(sunce.shadow.camera, { left: -11.5, right: 11.5, top: 11.5, bottom: -11.5, near: 1, far: 60 });
  S.add(sunce, sunce.target);
  const U = { uNebo: { value: C('#bcd') }, uLampe: { value: C('#ffbf6b') }, uRast: { value: 1 }, uT: { value: 0 } };

  const L = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), TL = new THREE.TextureLoader();
  const tex = u => TL.loadAsync(baza + u).then(t => { t.flipY = false; t.anisotropy = 4; return t });
  const [g, tz, tk, tacke] = await Promise.all([L.loadAsync(baza + 'hlad.glb'), tex('svetlo-zemlja.webp'), tex('svetlo-kuca.webp'), fetch(baza + 'tacke.json').then(r => r.json())]);

  /* izdizanje iz ravnog plana: talas od sredine ka obodu */
  const RAST = `
    float uTalas = clamp(uRast*1.7 - length(RP.xz)*.07, 0., 1.);
    uTalas = uTalas*uTalas*(3.-2.*uTalas);`;
  function dopuni(m, senka, pecena) {
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, U); if (pecena) s.uniforms.uPec = { value: pecena };
      s.vertexShader = 'uniform float uRast;' + (pecena ? 'varying vec2 vPec;' : '') + '\n' + s.vertexShader
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          { vec3 RP = position; ${RAST} if(transformed.y>.06) transformed.y = .06+(transformed.y-.06)*mix(.004,1.,uTalas); ${pecena ? 'vPec=uv;' : ''} }`);
      if (pecena) s.fragmentShader = 'uniform vec3 uNebo,uLampe;uniform sampler2D uPec;varying vec2 vPec;\n' + s.fragmentShader
        .replace('#include <lights_fragment_maps>', `{ vec2 p = texture2D(uPec,vPec).rg; irradiance += PI*(uNebo*p.r*1.25 + uLampe*p.g*p.g*2.1); }`);
    };
    m.customProgramCacheKey = () => 'mk' + senka + !!pecena; return m;
  }
  const cvor = {}; g.scene.updateMatrixWorld(true);
  g.scene.traverse(n => {
    if (!n.isMesh) return; cvor[n.name] = n; const a = n.geometry.attributes.position, f = new Float32Array(a.count * 3), v = new THREE.Vector3();
    for (let i = 0; i < a.count; i++) v.fromBufferAttribute(a, i).applyMatrix4(n.matrixWorld).toArray(f, i * 3);
    n.geometry.setAttribute('position', new THREE.BufferAttribute(f, 3));
  });
  for (const n of Object.values(cvor)) { n.removeFromParent(); n.position.set(0, 0, 0); n.quaternion.identity(); n.scale.set(1, 1, 1); n.updateMatrix() }
  const staklo = dopuni(new THREE.MeshLambertMaterial({ color: '#27356e' }), 0), sij = dopuni(new THREE.MeshLambertMaterial({ color: '#fff1c9' }), 0);
  const dub = dopuni(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), 1);
  cvor.zemlja.material = dopuni(new THREE.MeshLambertMaterial({ vertexColors: true }), 0, tz);
  cvor.kuca.material = dopuni(new THREE.MeshLambertMaterial({ vertexColors: true }), 0, tk);
  cvor.staklo.material = staklo; cvor.sijalice.material = sij;
  for (const n of Object.values(cvor)) { n.receiveShadow = n.name !== 'sijalice'; n.castShadow = n.name === 'kuca'; n.customDepthMaterial = dub; n.frustumCulled = false; S.add(n) }

  /* krošnja */
  const r = slucaj(11), N = mali ? 5200 : 7600, list = new THREE.BufferGeometry();
  list.setAttribute('position', new THREE.Float32BufferAttribute([0,0,-.5, .3,.05,0, 0,.0,.5, -.3,.05,0, 0,-.05,0], 3));
  list.setIndex([0,4,1, 1,4,2, 2,4,3, 3,4,0]); list.computeVertexNormals();
  const lisce = new THREE.InstancedMesh(list, null, N), mx = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), sc = new THREE.Vector3(), nn = new Float32Array(N * 3);
  const suma = tacke.krosnja.reduce((a, b) => a + b[3] ** 2, 0), boje = ['#3f8a4d', '#4f9d52', '#6bb05a', '#357a48', '#8abf5e'].map(C), bj = new THREE.Color();
  for (let i = 0; i < N; i++) {
    let z = r() * suma, b; for (b of tacke.krosnja) { z -= b[3] ** 2; if (z < 0) break }
    const u = r() * 2 - 1, f = r() * 6.2832, d = b[3] * (.62 + .42 * Math.sqrt(r())), k = Math.sqrt(1 - u * u);
    const nx = k * Math.cos(f), ny = u, nz = k * Math.sin(f);
    p.set(b[0] + nx * d, b[2] + ny * d * .8, -b[1] + nz * d);
    e.set((r() - .5) * 1.9, r() * 6.28, (r() - .5) * 1.9); q.setFromEuler(e); const s = .30 + r() * .26; sc.set(s, s, s);
    lisce.setMatrixAt(i, mx.compose(p, q, sc));
    nn.set([nx, ny * .8 + .25, nz], i * 3);
    const dub2 = Math.min(1, Math.max(0, (d / b[3] - .6) / .45)), vis = Math.min(1, Math.max(0, (p.y - 5.2) / 4));
    lisce.setColorAt(i, bj.copy(boje[r() * boje.length | 0]).multiplyScalar((.55 + .45 * dub2) * (.62 + .5 * vis)));
  }
  list.setAttribute('nn', new THREE.InstancedBufferAttribute(nn, 3));
  const krdop = (m, senka) => {
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, U);
      s.vertexShader = 'uniform float uRast,uT;attribute vec3 nn;varying float vVis;\n' + s.vertexShader
        .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = normalize(nn);')
        .replace('#include <defaultnormal_vertex>', 'vec3 transformedNormal = normalMatrix * objectNormal;')
        .replace('#include <begin_vertex>', `vec3 transformed = position;
          vec3 IP = instanceMatrix[3].xyz; { vec3 RP = vec3(-4.4,0.,1.6); ${RAST} transformed *= .62+.38*uTalas; }`)
        .replace('#include <project_vertex>', `
          vec4 mvPosition = instanceMatrix*vec4(transformed,1.);
          { vec3 RP = vec3(-4.4,0.,1.6); ${RAST}
            mvPosition.y *= mix(.012,1.,uTalas); mvPosition.y += .07; mvPosition.xz = mix(vec2(-4.8,1.6)+(mvPosition.xz-vec2(-4.8,1.6))*.9, mvPosition.xz, uTalas);
            float w = sin(uT*1.1+IP.x*.9+IP.z*.6)*.05+sin(uT*2.3+IP.y*2.+IP.x)*.03; mvPosition.xz += w*uTalas; mvPosition.y += w*.5*uTalas; }
          vVis = instanceMatrix[3].y; vec4 KW = mvPosition; mvPosition = modelViewMatrix*mvPosition; gl_Position = projectionMatrix*mvPosition;`);
      if (!senka) {
        s.vertexShader = s.vertexShader.replace('#include <worldpos_vertex>', 'vec4 worldPosition = modelMatrix*KW;');
        s.fragmentShader = 'uniform vec3 uNebo,uLampe;varying float vVis;\n' + s.fragmentShader
          .replace('#include <lights_fragment_maps>', 'irradiance += PI*(uNebo*1.05 + uLampe*(.04+.42*smoothstep(8.2,4.8,vVis)));')
          .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal; float faceDirection = 1.;');
      }
    }; m.customProgramCacheKey = () => 'kr' + senka; return m;
  };
  lisce.material = krdop(new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), 0);
  lisce.customDepthMaterial = krdop(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }), 1);
  lisce.castShadow = true; lisce.receiveShadow = true; lisce.frustumCulled = false; S.add(lisce);

  /* sjaj sijalica */
  const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x2 = cv.getContext('2d'), gr = x2.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,214,140,.95)'); gr.addColorStop(.22, 'rgba(255,180,90,.38)'); gr.addColorStop(1, 'rgba(255,160,70,0)'); x2.fillStyle = gr; x2.fillRect(0, 0, 64, 64);
  const pg = new THREE.BufferGeometry(), pp = tacke.sijalice.concat([[7, -3.6, 3.85], [-7.9, 1.5, 3.85], [-3.575, 2.1, 2.6]]).flatMap(t => [t[0], t[2], -t[1]]);
  pg.setAttribute('position', new THREE.Float32BufferAttribute(pp, 3));
  const sjaj = new THREE.Points(pg, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(cv), size: 1.15, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); S.add(sjaj);

  /* početna strana: igla sa mape i stalak za ocene na stolu (o.usluge) */
  let igla = null, stalak = null, telefon = null;
  if (o.usluge) {
    const crv = new THREE.MeshLambertMaterial({ color: '#E8432D', emissive: '#E8432D', emissiveIntensity: .28 }), tk2 = [];
    for (let i = 0; i <= 40; i++) { const t = i / 40, a = -Math.PI / 2 + t * Math.PI; tk2.push(a < -.42 ? null : new THREE.Vector2(Math.cos(a) * 1.55, 3.9 + Math.sin(a) * 1.55)) }
    const prof = [new THREE.Vector2(0, 0), new THREE.Vector2(.1, .06), ...tk2.filter(Boolean)]; prof[prof.length - 1].x = 0;
    igla = new THREE.Group(); const telo = new THREE.Mesh(new THREE.LatheGeometry(prof, 48), crv); telo.castShadow = true; igla.add(telo);
    const oko = new THREE.Mesh(new THREE.SphereGeometry(.86, 40, 24), new THREE.MeshLambertMaterial({ color: '#fff', emissive: '#fff', emissiveIntensity: .35 })); oko.position.set(0, 3.98, 1.02); oko.scale.z = .7; igla.add(oko);
    igla.position.set(.1, 40, -1.2); igla.visible = false; S.add(igla);

    const slika = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t };
    const zvezda = (x, cx, cy, r, b) => { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; x[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * q, cy + Math.sin(a) * q) } x.closePath(); x.fillStyle = b; x.fill() };
    const pun = (x, a, b, w, h, r, c) => { x.beginPath(); x.roundRect(a, b, w, h, r); x.fillStyle = c; x.fill() };
    const kart = slika(620, 874, (x, w, h) => {
      x.fillStyle = '#FFF8E6'; x.fillRect(0, 0, w, h); x.fillStyle = '#F2E3BE'; x.fillRect(0, 0, w, 430);
      x.strokeStyle = '#fff'; x.lineCap = 'round'; for (const [a, b, c, d, l] of [[-20, 120, 640, 70, 34], [-20, 330, 640, 280, 34], [150, -20, 210, 450, 30], [430, -20, 470, 450, 30], [-20, 230, 640, 190, 14], [310, -20, 330, 450, 14]]) { x.lineWidth = l; x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke() }
      x.strokeStyle = '#9DB8F5'; x.lineWidth = 46; x.beginPath(); x.moveTo(-20, 420); x.bezierCurveTo(200, 330, 380, 470, 640, 360); x.stroke();
      x.fillStyle = '#E8432D'; x.beginPath(); x.arc(320, 170, 74, Math.PI * .86, Math.PI * .14); x.quadraticCurveTo(372, 248, 320, 316); x.quadraticCurveTo(268, 248, 252, 200); x.fill(); x.beginPath(); x.arc(320, 170, 28, 0, 7); x.fillStyle = '#fff'; x.fill();
      x.fillStyle = '#16226B'; x.fillRect(0, 430, w, h - 430); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '900 104px Unbounded,sans-serif'; x.fillText('HLAD', w / 2, 566);
      for (let i = 0; i < 5; i++) zvezda(x, 110 + i * 100, 646, 42, '#FFD02B');
      x.strokeStyle = '#fff'; x.lineWidth = 11; for (const r of [26, 52, 78]) { x.beginPath(); x.arc(w / 2 - 38, 782, r, -.85, .85); x.stroke() }
    });
    const ekran = pune => slika(360, 740, (x, w, h) => {
      x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = '#FFD02B'; x.fillRect(0, 0, w, 250); x.fillStyle = '#16226B'; x.textAlign = 'center'; x.font = '900 66px Unbounded,sans-serif'; x.fillText('HLAD', w / 2, 158);
      for (let i = 0; i < 5; i++) zvezda(x, 52 + i * 64, 350, 30, i < pune ? '#F5A300' : '#D9DBE4');
      pun(x, 30, 430, 300, 20, 10, '#E4E6EE'); pun(x, 30, 470, 250, 20, 10, '#E4E6EE'); pun(x, 30, 510, 280, 20, 10, '#E4E6EE'); pun(x, 30, 610, 300, 78, 39, pune ? '#1F35B8' : '#D9DBE4'); });
    const ek = [0, 1, 2, 3, 4, 5].map(ekran);
    stalak = new THREE.Group(); stalak.position.set(1.6, .815, 3.5); stalak.rotation.y = .46; stalak.scale.setScalar(1.3); stalak.visible = false; S.add(stalak);
    const akril = new THREE.MeshLambertMaterial({ color: '#cfe3ff', transparent: true, opacity: .55 }), nosac = new THREE.Group();
    const osn = new THREE.Mesh(new THREE.BoxGeometry(.56, .025, .34), akril); osn.position.set(0, .013, .1); stalak.add(osn);
    const ledja = new THREE.Mesh(new THREE.BoxGeometry(.56, .79, .02), akril), lice = new THREE.Mesh(new THREE.PlaneGeometry(.53, .747), new THREE.MeshBasicMaterial({ map: kart })); ledja.position.y = lice.position.y = .4; lice.position.z = .014; nosac.add(ledja, lice); nosac.rotation.x = -.2; stalak.add(nosac);
    telefon = new THREE.Group(); const ob = new THREE.Shape(), rr = .06, tw = .19, th = .39; ob.moveTo(-tw + rr, -th); ob.lineTo(tw - rr, -th); ob.quadraticCurveTo(tw, -th, tw, -th + rr); ob.lineTo(tw, th - rr); ob.quadraticCurveTo(tw, th, tw - rr, th); ob.lineTo(-tw + rr, th); ob.quadraticCurveTo(-tw, th, -tw, th - rr); ob.lineTo(-tw, -th + rr); ob.quadraticCurveTo(-tw, -th, -tw + rr, -th);
    const kut = new THREE.Mesh(new THREE.ExtrudeGeometry(ob, { depth: .03, bevelEnabled: true, bevelSize: .008, bevelThickness: .008, bevelSegments: 2 }), new THREE.MeshLambertMaterial({ color: '#0d0f1c' })); kut.position.z = -.04;
    const ekr = new THREE.Mesh(new THREE.PlaneGeometry(.35, .72), new THREE.MeshBasicMaterial({ map: ek[0] })); ekr.position.z = .001; telefon.add(kut, ekr); telefon.scale.setScalar(.84); telefon.ekran = i => { ekr.material.map = ek[i] }; stalak.add(telefon);
  }
  /* QR meni: tablica sa kodom na svakom stolu, uvećana da se vidi iz daljine */
  const tablice = [];
  if (o.usluge) {
    const c = document.createElement('canvas'); c.width = 420; c.height = 560; const x = c.getContext('2d'), n = 21, u = 320 / n;
    x.fillStyle = '#FFF8E6'; x.fillRect(0, 0, 420, 560); x.fillStyle = '#16226B'; let r = 7;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { r = (r * 1103515245 + 12345) % 2147483648; const ug = (i < 8 && j < 8) || (i < 8 && j > n - 9) || (i > n - 9 && j < 8); if (!ug && r / 2147483648 > .5) x.fillRect(50 + j * u, 46 + i * u, u + .5, u + .5) }
    for (const [i, j] of [[0, 0], [0, n - 7], [n - 7, 0]]) { x.fillStyle = '#16226B'; x.fillRect(50 + j * u, 46 + i * u, 7 * u, 7 * u); x.fillStyle = '#FFF8E6'; x.fillRect(50 + (j + 1) * u, 46 + (i + 1) * u, 5 * u, 5 * u); x.fillStyle = '#16226B'; x.fillRect(50 + (j + 2) * u, 46 + (i + 2) * u, 3 * u, 3 * u) }
    x.fillRect(0, 410, 420, 150); x.fillStyle = '#FFD02B'; x.textAlign = 'center'; x.font = '900 84px Unbounded,sans-serif'; x.fillText('HLAD', 210, 514);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const li = new THREE.MeshBasicMaterial({ map: t }), te = new THREE.MeshLambertMaterial({ color: '#dfe6f7' });
    for (const [a, b] of [[-4.6, -5], [-1.9, -4.4], [1.7, -3.6], [4.6, -4.6], [-1.6, -1], [1.6, -.2], [4.2, -1.3]]) {
      const g = new THREE.Group(), k = new THREE.Mesh(new THREE.BoxGeometry(.75, 1, .07), te), f = new THREE.Mesh(new THREE.PlaneGeometry(.7, .933), li), f2 = f.clone();
      k.position.y = .5; k.castShadow = true; f.position.set(0, .5, .037); f2.position.set(0, .5, -.037); f2.rotation.y = Math.PI; g.add(k, f, f2); g.position.set(a, .81, -b); g.visible = false; S.add(g); tablice.push(g) }
  }
  function meni(q, ms) { tablice.forEach((g, i) => { const t = Math.min(1, Math.max(0, (q - i * .09) / .46)), e = t ? 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2) : 0; g.visible = t > 0; g.scale.setScalar(Math.max(.001, e) * 1.5); g.rotation.y = st.az * Math.PI / 180 + (1 - t) * 2.4 }) }
  /* v: 0 = igla je visoko van kadra, 1 = zabodena; t: 0 = telefon daleko, 1 = uz stalak; z: broj zvezdica */
  function usluge(v, t, z, ms = 0, q = 0) {
    if (!igla) return; meni(q, ms); igla.visible = v > .002; const p = 1 - v, sk = v < .72 ? Math.pow(1 - v / .72, 2) * 16 : Math.sin((v - .72) / .28 * Math.PI) * .7;
    igla.position.y = .1 + sk + (v === 1 ? Math.max(0, Math.sin(ms * 1.6)) * .22 : 0); igla.rotation.y = st.az * Math.PI / 180 + p * 5; igla.scale.setScalar(1.18);
    stalak.visible = t > .002; const u = Math.min(1, Math.max(0, t));
    telefon.position.set(.53 + (1 - u) * 1.1, .4 + (1 - u) * .5, .2 + (1 - u) * .7); telefon.rotation.set(-.16, -.2 - (1 - u) * .7, -.09 - (1 - u) * .3); telefon.ekran(z | 0);
  }

  const st = { h: 10, rast: 1, az: 24, el: 24, d: 47, tx: -.2, ty: 2.6, tz: -.2, fov: 26, px: 0, py: 0, pomX: 0, pomY: 0 };
  let W = 0, H = 0, senkaTreba = true;
  function pravac(h) {
    const dan = (Math.min(20.2, Math.max(5.6, h)) - 5.6) / 14.6, az = THREE.MathUtils.degToRad(66 - 200 * dan), el = THREE.MathUtils.degToRad(11 + 50 * Math.pow(Math.max(0, Math.sin(Math.PI * dan)), .6));
    return new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
  }
  /* da li je tačka (x, y, z u koordinatama scene) u senci krošnje, kuće ili tende u h sati */
  function uHladu(x, y, z, h) {
    const o = new THREE.Vector3(x, y, z), d = pravac(h), c = new THREE.Vector3(), w = new THREE.Vector3();
    for (const b of tacke.krosnja) { c.set(b[0], b[2], -b[1]); const t = w.copy(c).sub(o).dot(d); if (t > 0 && w.copy(o).addScaledVector(d, t).distanceTo(c) < b[3] * .92) return true }
    if (d.z < 0) { const t = (-2.6 - z) / d.z, yy = y + d.y * t, xx = x + d.x * t; if (yy < 4.9 && xx > -6.2 && xx < 5.6) return true }
    const t = (3.3 - y) / d.y, xx = x + d.x * t, zz = z + d.z * t; return xx > 1.35 && xx < 5.45 && zz < -.75 && zz > -2.5;
  }
  function svetlo() {
    const v = uzmi(st.h);
    if (st.h < 20.6) sunce.position.copy(pravac(st.h)).multiplyScalar(30); else sunce.position.set(12, 24, 14);
    sunce.color.copy(v.sunce); sunce.intensity = v.jac;
    U.uNebo.value.copy(v.nebo); U.uLampe.value.set('#ffb65e').multiplyScalar(v.lampe * 1.5);
    staklo.emissive.set('#ffb545').multiplyScalar(v.lampe * .95); staklo.color.set('#27356e').multiplyScalar(1 - v.lampe * .8);
    sij.emissive.set('#ffd98f').multiplyScalar(v.lampe * 1.2); sjaj.material.opacity = v.lampe * .9 * Math.max(0, st.rast * 2 - 1); sjaj.visible = v.lampe > .02;
    U.uRast.value = st.rast; senkaTreba = true;
  }
  function kadar() {
    const a = THREE.MathUtils.degToRad(st.az + st.px), b = THREE.MathUtils.degToRad(st.el + st.py), odnos = W / H;
    const d = st.d * (odnos < 1.15 && !st.fiksno ? 1.15 / odnos : 1); K.fov = st.fov; K.aspect = odnos;
    K.position.set(st.tx + Math.sin(a) * Math.cos(b) * d, st.ty + Math.sin(b) * d, st.tz + Math.cos(a) * Math.cos(b) * d); K.lookAt(st.tx, st.ty, st.tz); K.near = Math.max(.2, d - 25); K.far = d + 40; if (st.pomX || st.pomY) K.setViewOffset(W, H, -st.pomX * W, -st.pomY * H, W, H); else K.clearViewOffset(); K.updateProjectionMatrix();
  }
  function velicina() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h || (w === W && h === H)) return;
    W = w; H = h; R.setPixelRatio(Math.min(devicePixelRatio || 1, mali ? 1.75 : 2)); R.setSize(w, h, false);
  }
  let broj = 0;
  function crtaj(t = 0) {
    velicina(); if (!W) return; U.uT.value = t; kadar();
    if (senkaTreba || broj++ % 3 === 0) { R.shadowMap.needsUpdate = true; senkaTreba = false }
    R.render(S, K);
  }
  let ide = false, raf = 0; const mirno = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const petlja = ms => { if (!ide) return; crtaj(ms / 1000); raf = requestAnimationFrame(petlja) };
  const A = {
    st, crtaj, mirno, R, S, uHladu, usluge,
    /* tačka scene -> piksel na platnu */
    mesto(x, y, z) { velicina(); kadar(); K.updateMatrixWorld(); const p = new THREE.Vector3(x, y, z).project(K); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H] },
    sat(h) { if (Math.abs(h - st.h) > .001) { st.h = h; svetlo() } return A },
    rast(v) { st.rast = v; svetlo(); return A },
    kamera(k) { Object.assign(st, k); return A },
    pokreni() { if (ide) return; if (mirno) { crtaj(0); return } ide = true; raf = requestAnimationFrame(petlja) },
    stani() { ide = false; cancelAnimationFrame(raf) },
    unisti() { A.stani(); R.dispose() },
  };
  if (o.sat) st.h = o.sat; if (o.rast != null) st.rast = o.rast; if (o.kamera) Object.assign(st, o.kamera);
  svetlo(); R.compile(S, K); return A;
}
