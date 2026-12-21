// Dựng thế giới 3D cho từng Hồi: bầu trời, núi xa, sương, tường phủ/thành, đền đài mái cong, cây, đèn lồng,
// bệ đá/lầu có thể nhảy lên và ánh sáng. Mesh tĩnh được gộp theo material để giảm draw call.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { WORLD, LEDGES, LEDGE_Z, mulberry32, mixHex } from './constants.js';
import { flagstoneTexture, roofTileTexture, latticeTexture, runeStripTexture, radialTexture, sigilTexture } from './textures.js';
import { createSkyMaterial, createMistMaterial, createBannerMaterial, createFlameMaterial, createParticleMaterial } from './shaders.js';

const W = WORLD.width;

export const ACT_STYLES = {
  act_1: {
    kind: 'manor', sky: ['#050a1f', '#1a2b5c', '#0b1530'], moon: '#fff1c1', moonDir: [0.32, 0.36, -1], moonSize: 0.05, stars: 1,
    fog: '#121d3a', fogDensity: 0.016, exposure: 1.05, bloom: 0.85, hemi: ['#8aa2ff', '#2a1c24', 1.1], key: ['#c8d6ff', 1.9],
    ground: '#6d7486', lane: '#8d93a3', wall: '#2c3854', stone: '#4c5468', wood: '#7a2630', roof: '#2a3a58', trim: '#d4a24c',
    window: '#ffc56b', lantern: '#ff5a3c', pine: '#1d4a3e', leaf: '#2f6b4a', blossom: '#e27aa3',
    mountain: ['#16234d', '#111d42', '#0e1838'], mist: '#8fa6d8', accent: '#38bdf8',
    particles: { type: 'fireflies', colors: ['#bdf3ff', '#ffe29a'] }
  },
  act_2: {
    kind: 'fortress', sky: ['#120a24', '#7a3a2a', '#24140e'], moon: '#ffb070', moonDir: [-0.5, 0.12, -1], moonSize: 0.07, stars: 0.35,
    fog: '#3a2218', fogDensity: 0.018, exposure: 1.0, bloom: 0.8, hemi: ['#ffb68a', '#2a1a12', 1.0], key: ['#ffc89a', 2.1],
    ground: '#7a6a58', lane: '#8c7c68', wall: '#5a4c40', stone: '#6a5a4c', wood: '#5a3418', roof: '#3a2a22', trim: '#f59e0b',
    window: '#ffb35a', lantern: '#ff7a2a', pine: '#2a3a26', leaf: '#3a4a2a', banner: '#b91c1c',
    mountain: ['#4a2a1a', '#3a2014', '#2a1810'], mist: '#c08a6a', accent: '#f59e0b',
    particles: { type: 'embers', colors: ['#ffb347', '#ff7a2a'] }
  },
  act_3: {
    kind: 'forest', sky: ['#020910', '#0c2a3a', '#06141e'], moon: '#d8f6ff', moonDir: [0.1, 0.45, -1], moonSize: 0.04, stars: 0.8,
    fog: '#0b2230', fogDensity: 0.028, exposure: 1.1, bloom: 0.9, hemi: ['#7fd8ff', '#0f1a16', 1.0], key: ['#b8ecff', 1.6],
    ground: '#4f5f58', lane: '#606e66', wall: '#26343a', stone: '#3e4a4a', wood: '#4a2e22', roof: '#1e3440', trim: '#22d3ee',
    window: '#9ff0ff', lantern: '#5ee7ff', pine: '#123a30', leaf: '#1d4a3a',
    mountain: ['#0e2a36', '#0a222c', '#071a22'], mist: '#7ab8c8', accent: '#22d3ee',
    particles: { type: 'fireflies', colors: ['#7ff3ff', '#c4fff0'] }
  },
  act_4: {
    kind: 'altar', sky: ['#0e0208', '#4a0c1e', '#1a0610'], moon: '#ff4a62', moonDir: [-0.2, 0.4, -1], moonSize: 0.09, stars: 0.4,
    fog: '#2a0a14', fogDensity: 0.022, exposure: 1.0, bloom: 0.95, hemi: ['#ff7a8a', '#1a0a0e', 1.0], key: ['#ff9aa8', 1.7],
    ground: '#5c3c42', lane: '#6c484a', wall: '#3a1e24', stone: '#4a2e34', wood: '#3a1418', roof: '#3a0d18', trim: '#fb7185',
    window: '#ff6a7a', lantern: '#ff3a4a', pine: '#2a1a1e', leaf: '#3a1a22',
    mountain: ['#36101c', '#2a0a16', '#1e0610'], mist: '#a04a5a', accent: '#fb7185',
    particles: { type: 'embers', colors: ['#ff4a5a', '#ff9a6a'] }
  },
  act_5: {
    kind: 'realm', sky: ['#0a0520', '#3a1d6e', '#120a2a'], moon: '#e6d0ff', moonDir: [0.4, 0.5, -1], moonSize: 0.12, stars: 1,
    fog: '#1c1238', fogDensity: 0.014, exposure: 1.1, bloom: 1.0, hemi: ['#c4a8ff', '#1a1230', 1.15], key: ['#e0d0ff', 1.8],
    ground: '#6a6488', lane: '#7e78a2', wall: '#3a3260', stone: '#5a5282', wood: '#4a3a7a', roof: '#2e2458', trim: '#a78bfa',
    window: '#d8c4ff', lantern: '#c084fc', pine: '#2a2a5a', leaf: '#4a3a8a', crystal: '#a78bfa',
    mountain: ['#22164e', '#1a1040', '#140c30'], mist: '#a08ad8', accent: '#a78bfa',
    particles: { type: 'motes', colors: ['#d8c4ff', '#a78bfa'] }
  },
  act_6: {
    kind: 'fortress', sky: ['#100604', '#6a2410', '#1e0c06'], moon: '#ff8a3c', moonDir: [0.5, 0.15, -1], moonSize: 0.08, stars: 0.2,
    fog: '#2e140a', fogDensity: 0.02, exposure: 1.0, bloom: 0.9, hemi: ['#ff9a6a', '#1e0e08', 1.0], key: ['#ffb07a', 2.0],
    ground: '#6e5a4a', lane: '#806a56', wall: '#4e3e34', stone: '#5e4c40', wood: '#4a2a14', roof: '#3a2218', trim: '#fb923c',
    window: '#ff9a4a', lantern: '#ff6a1a', pine: '#2a2a1e', leaf: '#3a3a22', banner: '#f59e0b',
    mountain: ['#40200e', '#2e160a', '#200e06'], mist: '#b0704a', accent: '#fb923c',
    particles: { type: 'embers', colors: ['#ffb347', '#ff5a1a'] }
  },
  act_7: {
    kind: 'realm', sky: ['#0c2238', '#4a7090', '#1c2e40'], moon: '#fff4b0', moonDir: [0.2, 0.6, -1], moonSize: 0.08, stars: 0.3,
    fog: '#2a4058', fogDensity: 0.012, exposure: 1.15, bloom: 1.0, hemi: ['#fff2c0', '#2a3040', 1.3], key: ['#fff0c8', 2.3],
    ground: '#8c8c7e', lane: '#a29e8a', wall: '#5a6070', stone: '#7a7c80', wood: '#8a6a2a', roof: '#3a4a5a', trim: '#fde047',
    window: '#fff0a0', lantern: '#fde047', pine: '#2a4a40', leaf: '#3a6a50', crystal: '#fde047',
    mountain: ['#2c4258', '#24384f', '#1e3048'], mist: '#d8e0f0', accent: '#fde047',
    particles: { type: 'motes', colors: ['#fff3b0', '#fde047'] }
  },
  endless: {
    kind: 'void', sky: ['#01030a', '#0a1636', '#030614'], moon: '#9ad8ff', moonDir: [-0.3, 0.5, -1], moonSize: 0.06, stars: 1.2,
    fog: '#060c1e', fogDensity: 0.018, exposure: 1.05, bloom: 1.0, hemi: ['#7ab8ff', '#0a0e1a', 1.0], key: ['#a8d0ff', 1.7],
    ground: '#3c4460', lane: '#4c5672', wall: '#1e2638', stone: '#2e364a', wood: '#2a3450', roof: '#1e2a44', trim: '#22d3ee',
    window: '#7ff3ff', lantern: '#22d3ee', pine: '#1a2a3a', leaf: '#1e3a4a', crystal: '#22d3ee',
    mountain: ['#0e1a38', '#0a1430', '#060e24'], mist: '#4a6aa8', accent: '#22d3ee',
    particles: { type: 'motes', colors: ['#7ff3ff', '#a5b4fc'] }
  }
};

export function styleForAct(act) {
  return ACT_STYLES[act?.id] || ACT_STYLES.act_1;
}

function hdr(c, k) {
  return new THREE.Color(c).multiplyScalar(k);
}

// Mái cong kiểu đình chùa: mái lõm, có nóc chạy dọc và góc mái vểnh lên.
export function roofGeometry(w, d, h, overhang, upturn, seg = 18) {
  const hw = w / 2 + overhang;
  const hd = d / 2 + overhang;
  const ridgeHalf = Math.max(0, hw - hd);
  const pos = [];
  const uv = [];
  const idx = [];
  for (let iz = 0; iz <= seg; iz++) {
    for (let ix = 0; ix <= seg; ix++) {
      const u = (ix / seg) * 2 - 1;
      const v = (iz / seg) * 2 - 1;
      const x = u * hw;
      const z = v * hd;
      const dz = Math.abs(z) / hd;
      const dx = Math.max(0, Math.abs(x) - ridgeHalf) / hd;
      const s = Math.min(1, Math.max(dx, dz));
      let y = h * Math.pow(1 - s, 1.7);
      const corner = Math.min(1, dx) * Math.min(1, dz);
      y += upturn * Math.pow(corner, 3) + upturn * 0.22 * Math.pow(s, 6);
      pos.push(x, y, z);
      uv.push(x * 0.55, z * 0.55);
    }
  }
  for (let iz = 0; iz < seg; iz++) {
    for (let ix = 0; ix < seg; ix++) {
      const a = iz * (seg + 1) + ix;
      const b = a + 1;
      const c = a + seg + 1;
      const d2 = c + 1;
      idx.push(a, c, b, b, c, d2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// Dãy núi xa dạng dải, đỉnh sáng hơn chân (vertex color).
function ridgeGeometry(width, height, seg, rnd, topColor, baseColor) {
  const pos = [];
  const col = [];
  const idx = [];
  const phase = rnd() * 10;
  const tc = new THREE.Color(topColor);
  const bc = new THREE.Color(baseColor);
  for (let i = 0; i <= seg; i++) {
    const t = i / seg;
    const x = -width / 2 + t * width;
    const n = Math.sin(t * 9 + phase) * 0.35 + Math.sin(t * 23 + phase * 2) * 0.18 + Math.sin(t * 51 + phase) * 0.07;
    const peak = Math.pow(Math.abs(Math.sin(t * 6.3 + phase * 0.7)), 1.6);
    const y = height * (0.35 + 0.4 * peak + 0.25 * (n + 0.6));
    pos.push(x, y, 0, x, -6, 0);
    col.push(tc.r, tc.g, tc.b, bc.r, bc.g, bc.b);
    if (i < seg) {
      const k = i * 2;
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  return g;
}

// Gom hình học tĩnh theo material rồi gộp thành một mesh mỗi loại.
class Batcher {
  constructor() {
    this.buckets = new Map();
    this.dummy = new THREE.Object3D();
  }

  add(geometry, material, x, y, z, { sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0, shadow = true } = {}) {
    this.dummy.position.set(x, y, z);
    this.dummy.rotation.set(rx, ry, rz);
    this.dummy.scale.set(sx, sy, sz);
    this.dummy.updateMatrix();
    let g = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    g.applyMatrix4(this.dummy.matrix);
    Object.keys(g.attributes).forEach((name) => {
      if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
    });
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    const key = `${material.uuid}|${shadow ? 1 : 0}`;
    if (!this.buckets.has(key)) this.buckets.set(key, { material, shadow, geos: [] });
    this.buckets.get(key).geos.push(g);
  }

  build(parent, shadows) {
    const out = [];
    this.buckets.forEach(({ material, shadow, geos }) => {
      const merged = mergeGeometries(geos, false);
      geos.forEach((g) => g.dispose());
      if (!merged) return;
      const mesh = new THREE.Mesh(merged, material);
      mesh.castShadow = shadows && shadow;
      mesh.receiveShadow = shadows;
      parent.add(mesh);
      out.push(mesh);
    });
    this.buckets.clear();
    return out;
  }
}

export class World3D {
  constructor(engine) {
    this.engine = engine;
    this.scene = engine.scene;
    this.root = null;
    this.platforms = [];
    this.animated = [];
    this.flames = [];
    this.glowPoints = [];
    this.disposables = [];
    this.style = ACT_STYLES.act_1;
    this.time = 0;
    this.emitAcc = 0;

    this.skyMat = createSkyMaterial();
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 18), this.skyMat);
    this.sky.renderOrder = -1000;
    this.sky.frustumCulled = false;
    this.scene.add(this.sky);

    this.hemi = new THREE.HemisphereLight(0xffffff, 0x222222, 1);
    this.scene.add(this.hemi);
    this.key = new THREE.DirectionalLight(0xffffff, 2);
    this.key.shadow.camera.left = -18;
    this.key.shadow.camera.right = 18;
    this.key.shadow.camera.top = 14;
    this.key.shadow.camera.bottom = -10;
    this.key.shadow.camera.near = 1;
    this.key.shadow.camera.far = 60;
    this.key.shadow.bias = -0.0006;
    this.key.shadow.normalBias = 0.03;
    this.scene.add(this.key);
    this.scene.add(this.key.target);

    this.geo = {
      box: new THREE.BoxGeometry(1, 1, 1),
      cyl: new THREE.CylinderGeometry(1, 1, 1, 12),
      cylLow: new THREE.CylinderGeometry(1, 1, 1, 8),
      cone: new THREE.ConeGeometry(1, 1, 9),
      cone4: new THREE.ConeGeometry(1, 1, 4),
      sphere: new THREE.SphereGeometry(1, 12, 9),
      dodeca: new THREE.DodecahedronGeometry(1, 0),
      octa: new THREE.OctahedronGeometry(1, 0),
      plane: new THREE.PlaneGeometry(1, 1),
      torus: new THREE.TorusGeometry(1, 0.05, 8, 48)
    };
    this.flameGeo = new THREE.PlaneGeometry(1, 1);
    this.flameGeo.translate(0, 0.5, 0);
  }

  // ===== Material dùng trong một lần dựng Hồi =====
  lambert(key, color, extra = {}) {
    const k = `L|${key}|${color}|${extra.emissive ? `#${extra.emissive.getHexString()}` : ''}`;
    if (!this.mats.has(k)) {
      const m = new THREE.MeshLambertMaterial({ color, ...extra });
      this.mats.set(k, m);
      this.disposables.push(m);
    }
    return this.mats.get(k);
  }

  glowMat(key, color, intensity = 2.2, extra = {}) {
    const k = `G|${key}|${color}|${intensity}`;
    if (!this.mats) this.mats = new Map();
    if (!this.mats.has(k)) {
      const m = new THREE.MeshBasicMaterial({ color: hdr(color, intensity), ...extra });
      this.mats.set(k, m);
      this.disposables.push(m);
    }
    return this.mats.get(k);
  }

  // ===== Dựng Hồi =====
  build(act, quality) {
    this.dispose();
    this.style = styleForAct(act);
    const st = this.style;
    this.quality = quality;
    this.root = new THREE.Group();
    this.scene.add(this.root);
    this.mats = new Map();
    this.batch = new Batcher();
    this.rnd = mulberry32(act.number * 7919 + 13);
    this.animated = [];
    this.flames = [];
    this.glowPoints = [];
    this.lightSpots = [];

    this.applyAtmosphere(st);
    this.buildGround(st);
    this.buildMountains(st);
    if (quality.mist) this.buildMist(st);

    if (st.kind === 'manor') this.buildManor(st);
    else if (st.kind === 'fortress') this.buildFortress(st);
    else if (st.kind === 'forest') this.buildForest(st);
    else if (st.kind === 'altar') this.buildAltar(st);
    else if (st.kind === 'realm') this.buildRealm(st);
    else this.buildVoid(st);

    this.buildLedges(st);
    this.buildForeground(st);

    this.batch.build(this.root, quality.shadows);
    this.buildGlowPoints();
    this.buildLights(st, quality);

    this.platforms = LEDGES.map((l) => ({
      minX: l.x - l.w / 2, maxX: l.x + l.w / 2, minZ: LEDGE_Z.min, maxZ: LEDGE_Z.max, top: l.top
    }));
    return { platforms: this.platforms, style: st };
  }

  applyAtmosphere(st) {
    const sky = this.skyMat.uniforms;
    sky.top.value.set(st.sky[0]);
    sky.mid.value.set(st.sky[1]);
    sky.bottom.value.set(st.sky[2]);
    sky.moonColor.value.set(st.moon);
    sky.moonDir.value.set(...st.moonDir).normalize();
    sky.moonSize.value = st.moonSize;
    sky.starAmount.value = st.stars;
    this.scene.fog = new THREE.FogExp2(st.fog, st.fogDensity);
    this.scene.background = new THREE.Color(st.fog);
    this.hemi.color.set(st.hemi[0]);
    this.hemi.groundColor.set(st.hemi[1]);
    this.hemi.intensity = st.hemi[2];
    this.key.color.set(st.key[0]);
    this.key.intensity = st.key[1];
    this.engine.setAtmosphere({ exposure: st.exposure, bloom: st.bloom });
  }

  buildGround(st) {
    const tex = flagstoneTexture();
    const groundTex = tex.clone();
    groundTex.repeat.set(55, 27);
    groundTex.needsUpdate = true;
    this.disposables.push(groundTex);
    const groundMat = new THREE.MeshLambertMaterial({ color: st.ground, map: groundTex });
    this.disposables.push(groundMat);
    const groundGeo = new THREE.PlaneGeometry(220, 110);
    groundGeo.rotateX(-Math.PI / 2);
    this.disposables.push(groundGeo);
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.position.set(W / 2, 0, -20);
    ground.receiveShadow = this.quality.shadows;
    this.root.add(ground);

    // Làn đường chính sáng hơn để người chơi thấy rõ khu vực di chuyển
    const laneTex = tex.clone();
    laneTex.repeat.set((W + 40) / 3.2, 9.6 / 3.2);
    laneTex.needsUpdate = true;
    this.disposables.push(laneTex);
    const laneMat = new THREE.MeshLambertMaterial({ color: st.lane, map: laneTex, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
    this.disposables.push(laneMat);
    const laneGeo = new THREE.PlaneGeometry(W + 40, 9.6);
    laneGeo.rotateX(-Math.PI / 2);
    this.disposables.push(laneGeo);
    const lane = new THREE.Mesh(laneGeo, laneMat);
    lane.position.set(W / 2, 0.005, 0);
    lane.receiveShadow = this.quality.shadows;
    this.root.add(lane);

    // Bờ đá phía trước làn
    const curb = this.lambert('curb', st.stone);
    this.batch.add(this.geo.box, curb, W / 2, 0.12, WORLD.zMax + 0.75, { sx: W + 40, sy: 0.24, sz: 0.5 });

    if (st.kind === 'realm' || st.kind === 'void') {
      const mat = new THREE.MeshBasicMaterial({
        map: sigilTexture(), color: hdr(st.accent, 0.55), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: true
      });
      this.disposables.push(mat);
      const decal = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), mat);
      this.disposables.push(decal.geometry);
      decal.scale.set(11, 1, 9);
      decal.position.set(W / 2, 0.02, 0);
      decal.renderOrder = 2;
      this.root.add(decal);
      this.animated.push((dt) => { decal.rotation.y += dt * 0.05; });
    }
  }

  buildMountains(st) {
    const layers = [
      { z: -70, h: 20, color: st.mountain[0] },
      { z: -110, h: 32, color: st.mountain[1] },
      { z: -165, h: 48, color: st.mountain[2] }
    ];
    if (st.kind === 'void') layers.length = 1;
    layers.forEach((l, i) => {
      const geo = ridgeGeometry(420, l.h, 140, this.rnd, mixHex(l.color, '#ffffff', 0.08), mixHex(l.color, '#000000', 0.35));
      const mat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: true });
      this.disposables.push(geo, mat);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(W / 2 + (i - 1) * 20, 0, l.z);
      this.root.add(mesh);
    });
  }

  buildMist(st) {
    const layers = [
      { z: -7.5, y: 1.2, w: 140, h: 5, opacity: 0.22, speed: 0.012 },
      { z: -24, y: 3, w: 220, h: 12, opacity: 0.3, speed: 0.008 },
      { z: -55, y: 6, w: 320, h: 24, opacity: 0.4, speed: 0.005 }
    ];
    if (st.kind === 'forest') layers.forEach((l) => { l.opacity *= 1.5; });
    layers.forEach((l) => {
      const mat = createMistMaterial();
      mat.uniforms.color.value.set(st.mist);
      mat.uniforms.opacity.value = l.opacity;
      mat.uniforms.speed.value = l.speed;
      mat.uniforms.scale.value.set(l.w / 40, l.h / 12);
      const geo = new THREE.PlaneGeometry(l.w, l.h);
      this.disposables.push(mat, geo);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(W / 2, l.y, l.z);
      mesh.renderOrder = 3;
      this.root.add(mesh);
      this.animated.push((dt, t) => { mat.uniforms.time.value = t; });
    });
  }

  // ===== Kiến trúc =====
  addRoof(x, y, z, w, d, h, color, { overhang = 0.45, upturn = 0.35, ry = 0, trim = null } = {}) {
    const geo = roofGeometry(w, d, h, overhang, upturn);
    const tex = roofTileTexture();
    const mat = this.mats.get(`roof|${color}`) || (() => {
      const m = new THREE.MeshLambertMaterial({ color, map: tex, side: THREE.DoubleSide });
      this.mats.set(`roof|${color}`, m);
      this.disposables.push(m);
      return m;
    })();
    this.batch.add(geo, mat, x, y, z, { ry });
    geo.dispose();
    const ridgeLen = Math.max(0.4, w - d + 0.6);
    const ridgeMat = this.lambert('ridge', mixHex(color, '#000000', 0.35));
    this.batch.add(this.geo.box, ridgeMat, x, y + h + 0.06, z, { sx: ridgeLen, sy: 0.2, sz: 0.22, ry });
    if (trim) {
      const orn = this.lambert('orn', trim);
      [-1, 1].forEach((s) => {
        const ox = Math.cos(ry) * s * ridgeLen / 2;
        const oz = -Math.sin(ry) * s * ridgeLen / 2;
        this.batch.add(this.geo.cone, orn, x + ox, y + h + 0.32, z + oz, { sx: 0.12, sy: 0.45, sz: 0.12, rz: -s * 0.5 });
      });
    }
  }

  addLantern(x, y, z, color, size = 1) {
    const body = this.glowMat('lanternBody', color, 2.4);
    const cap = this.lambert('lanternCap', '#2a1a14');
    this.batch.add(this.geo.cylLow, cap, x, y + 0.42 * size, z, { sx: 0.012, sy: 0.5 * size, sz: 0.012, shadow: false });
    this.batch.add(this.geo.sphere, body, x, y, z, { sx: 0.22 * size, sy: 0.28 * size, sz: 0.22 * size, shadow: false });
    this.batch.add(this.geo.cylLow, cap, x, y + 0.27 * size, z, { sx: 0.13 * size, sy: 0.06 * size, sz: 0.13 * size, shadow: false });
    this.batch.add(this.geo.cylLow, cap, x, y - 0.27 * size, z, { sx: 0.11 * size, sy: 0.06 * size, sz: 0.11 * size, shadow: false });
    this.glowPoints.push({ x, y, z, color, size: 1.8 * size });
    this.lightSpots.push({ x, y, z, color });
  }

  addStoneLantern(x, z, st) {
    const stone = this.lambert('stone', st.stone);
    const lamp = this.lambert('lamp', st.stone, { emissive: new THREE.Color(st.window), emissiveIntensity: 0.75 });
    this.batch.add(this.geo.box, stone, x, 0.12, z, { sx: 0.6, sy: 0.24, sz: 0.6 });
    this.batch.add(this.geo.box, stone, x, 0.55, z, { sx: 0.2, sy: 0.65, sz: 0.2 });
    this.batch.add(this.geo.box, lamp, x, 1.05, z, { sx: 0.42, sy: 0.34, sz: 0.42 });
    this.batch.add(this.geo.cone4, stone, x, 1.42, z, { sx: 0.48, sy: 0.4, sz: 0.48, ry: Math.PI / 4 });
    this.glowPoints.push({ x, y: 1.05, z, color: st.window, size: 0.9 });
  }

  addHall(x, z, s, st, tiers = 1) {
    const w = 5.2 * s;
    const d = 3.4 * s;
    const bodyH = 2.5 * s;
    const stone = this.lambert('stone', st.stone);
    const wall = this.lambert('wall', st.wall);
    const wood = this.lambert('wood', st.wood);
    this.batch.add(this.geo.box, stone, x, 0.22, z, { sx: w + 0.9, sy: 0.44, sz: d + 0.9 });
    this.batch.add(this.geo.box, wall, x, 0.44 + bodyH / 2, z, { sx: w, sy: bodyH, sz: d });
    const cols = 4;
    for (let i = 0; i < cols; i++) {
      const px = x - w / 2 + (i / (cols - 1)) * w;
      this.batch.add(this.geo.cyl, wood, px, 0.44 + bodyH / 2, z + d / 2 + 0.12, { sx: 0.14 * s, sy: bodyH, sz: 0.14 * s });
    }
    const win = this.windowMat(st);
    [-0.3, 0.3].forEach((f) => {
      this.batch.add(this.geo.plane, win, x + f * w, 0.44 + bodyH * 0.55, z + d / 2 + 0.02, { sx: 0.95 * s, sy: 1.05 * s, shadow: false });
    });
    this.batch.add(this.geo.plane, this.lambert('door', '#120a08'), x, 0.44 + bodyH * 0.38, z + d / 2 + 0.015, { sx: 0.9 * s, sy: bodyH * 0.72, shadow: false });
    this.batch.add(this.geo.box, wood, x, 0.44 + bodyH, z, { sx: w + 0.3, sy: 0.18, sz: d + 0.3 });
    const roofY = 0.44 + bodyH + 0.08;
    this.addRoof(x, roofY, z, w, d, 1.45 * s, st.roof, { overhang: 0.6 * s, upturn: 0.42 * s, trim: st.trim });
    if (tiers > 1) {
      const w2 = w * 0.62;
      const d2 = d * 0.62;
      const h2 = bodyH * 0.55;
      const y2 = roofY + 0.75 * s;
      this.batch.add(this.geo.box, wall, x, y2 + h2 / 2, z, { sx: w2, sy: h2, sz: d2 });
      this.batch.add(this.geo.plane, win, x, y2 + h2 * 0.5, z + d2 / 2 + 0.02, { sx: 0.9 * s, sy: 0.7 * s, shadow: false });
      this.addRoof(x, y2 + h2 + 0.05, z, w2, d2, 1.1 * s, st.roof, { overhang: 0.5 * s, upturn: 0.36 * s, trim: st.trim });
    }
    [-1, 1].forEach((side) => this.addLantern(x + side * (w / 2 + 0.25), 0.44 + bodyH - 0.35, z + d / 2 + 0.75, st.lantern, s));
  }

  addPagoda(x, z, s, st, tiers = 5) {
    const stone = this.lambert('stone', st.stone);
    const wall = this.lambert('wall', st.wall);
    const win = this.windowMat(st);
    let y = 0;
    this.batch.add(this.geo.box, stone, x, 0.4 * s, z, { sx: 5 * s, sy: 0.8 * s, sz: 5 * s });
    y = 0.8 * s;
    for (let i = 0; i < tiers; i++) {
      const k = 1 - i * 0.13;
      const w = 3.6 * s * k;
      const h = 1.9 * s * k;
      this.batch.add(this.geo.box, wall, x, y + h / 2, z, { sx: w, sy: h, sz: w });
      this.batch.add(this.geo.plane, win, x, y + h * 0.5, z + w / 2 + 0.02, { sx: w * 0.3, sy: h * 0.45, shadow: false });
      y += h;
      this.addRoof(x, y, z, w, w, 0.9 * s * k, st.roof, { overhang: 0.75 * s * k, upturn: 0.45 * s * k });
      y += 0.55 * s * k;
    }
    this.batch.add(this.geo.cone, this.glowMat('spire', st.trim, 1.6), x, y + 0.9 * s, z, { sx: 0.18 * s, sy: 2 * s, sz: 0.18 * s });
  }

  windowMat(st) {
    const k = `win|${st.window}`;
    if (!this.mats.has(k)) {
      const m = new THREE.MeshBasicMaterial({ map: latticeTexture(), color: hdr(st.window, 2.0), transparent: true, alphaTest: 0.2, side: THREE.DoubleSide });
      this.mats.set(k, m);
      this.disposables.push(m);
    }
    return this.mats.get(k);
  }

  addPine(x, z, s, st) {
    const trunk = this.lambert('trunk', '#3a2418');
    const leafA = this.lambert('pineA', st.pine);
    const leafB = this.lambert('pineB', mixHex(st.pine, '#ffffff', 0.08));
    this.batch.add(this.geo.cylLow, trunk, x, 1.1 * s, z, { sx: 0.16 * s, sy: 2.2 * s, sz: 0.16 * s });
    [[1.6, 1.5, 2.1], [2.6, 1.15, 1.8], [3.5, 0.8, 1.5]].forEach(([y, r, h], i) => {
      this.batch.add(this.geo.cone, i % 2 ? leafB : leafA, x, y * s, z, { sx: r * s, sy: h * s, sz: r * s, ry: this.rnd() * 3 });
    });
  }

  addBamboo(x, z, st) {
    const stalk = this.lambert('bamboo', mixHex(st.leaf, '#9ab87a', 0.4));
    const leaf = this.lambert('bambooLeaf', st.leaf);
    const n = 4 + Math.floor(this.rnd() * 3);
    for (let i = 0; i < n; i++) {
      const ox = x + (this.rnd() - 0.5) * 1.2;
      const oz = z + (this.rnd() - 0.5) * 0.8;
      const h = 4 + this.rnd() * 2.5;
      const tilt = (this.rnd() - 0.5) * 0.14;
      this.batch.add(this.geo.cylLow, stalk, ox, h / 2, oz, { sx: 0.055, sy: h, sz: 0.055, rz: tilt });
      for (let k = 0; k < 3; k++) {
        this.batch.add(this.geo.dodeca, leaf, ox - tilt * h * 0.5 + (this.rnd() - 0.5) * 0.6, h * (0.75 + k * 0.1), oz + (this.rnd() - 0.5) * 0.4,
          { sx: 0.45, sy: 0.18, sz: 0.3, ry: this.rnd() * 3, shadow: false });
      }
    }
  }

  addBlossomTree(x, z, st) {
    const bark = this.lambert('bark', '#3a2220');
    const petals = this.lambert('blossom', mixHex(st.blossom || '#e27aa3', '#3a1a2a', 0.25), { emissive: new THREE.Color(st.blossom || '#e27aa3'), emissiveIntensity: 0.08 });
    this.batch.add(this.geo.cylLow, bark, x, 1.0, z, { sx: 0.18, sy: 2.0, sz: 0.18, rz: 0.08 });
    this.batch.add(this.geo.cylLow, bark, x + 0.45, 2.2, z, { sx: 0.1, sy: 1.3, sz: 0.1, rz: -0.6 });
    this.batch.add(this.geo.cylLow, bark, x - 0.4, 2.3, z, { sx: 0.09, sy: 1.1, sz: 0.09, rz: 0.7 });
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const r = 0.55 + this.rnd() * 0.5;
      this.batch.add(this.geo.dodeca, petals, x + Math.cos(a) * r, 2.6 + this.rnd() * 0.9, z + Math.sin(a) * r * 0.55,
        { sx: 0.45 + this.rnd() * 0.15, sy: 0.32, sz: 0.4, ry: this.rnd() * 3 });
    }
    this.petalSpots = this.petalSpots || [];
    this.petalSpots.push({ x, z });
  }

  addRock(x, z, s, st) {
    this.batch.add(this.geo.dodeca, this.lambert('rock', mixHex(st.stone, '#000000', 0.15)), x, 0.3 * s, z,
      { sx: s, sy: 0.65 * s, sz: 0.85 * s, ry: this.rnd() * 6, rx: this.rnd() * 0.4 });
  }

  addCrystal(x, z, s, st) {
    const col = st.crystal || st.accent;
    const mat = this.lambert('crystal', col, { emissive: new THREE.Color(col), emissiveIntensity: 0.9 });
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + this.rnd();
      this.batch.add(this.geo.octa, mat, x + Math.cos(a) * 0.35 * s, 0.7 * s, z + Math.sin(a) * 0.25 * s,
        { sx: 0.28 * s, sy: (1 + this.rnd()) * s, sz: 0.28 * s, rz: Math.cos(a) * 0.35, rx: Math.sin(a) * 0.3 });
    }
    this.glowPoints.push({ x, y: 1.0 * s, z, color: col, size: 2.2 * s });
  }

  runeMat(st) {
    const k = `rune|${st.accent}`;
    if (!this.mats.has(k)) {
      const m = new THREE.MeshBasicMaterial({ map: runeStripTexture(), color: hdr(st.accent, 2.2), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
      this.mats.set(k, m);
      this.disposables.push(m);
    }
    return this.mats.get(k);
  }

  addRunePillar(x, z, h, st) {
    const stone = this.lambert('stone', st.stone);
    this.batch.add(this.geo.box, stone, x, h / 2, z, { sx: 0.75, sy: h, sz: 0.75 });
    this.batch.add(this.geo.box, stone, x, h + 0.15, z, { sx: 1.0, sy: 0.3, sz: 1.0 });
    this.batch.add(this.geo.plane, this.runeMat(st), x, h * 0.5, z + 0.385, { sx: 0.42, sy: h * 0.82, shadow: false });
    this.glowPoints.push({ x, y: h + 0.6, z, color: st.accent, size: 1.6 });
  }

  addBrazier(x, y, z, color, st, scale = 1) {
    const iron = this.lambert('iron', '#2a2422');
    this.batch.add(this.geo.cylLow, iron, x, y + 0.45 * scale, z, { sx: 0.08 * scale, sy: 0.9 * scale, sz: 0.08 * scale });
    this.batch.add(this.geo.cyl, iron, x, y + 0.95 * scale, z, { sx: 0.42 * scale, sy: 0.22 * scale, sz: 0.42 * scale });
    const mat = createFlameMaterial();
    mat.uniforms.color.value.copy(hdr(color, 1));
    mat.uniforms.core.value.copy(hdr('#fff2c4', 1));
    mat.uniforms.intensity.value = 1.1;
    mat.uniforms.speed.value = 1.4;
    this.disposables.push(mat);
    const flame = new THREE.Mesh(this.flameGeo, mat);
    flame.position.set(x, y + 0.98 * scale, z);
    flame.scale.set(1.0 * scale, 1.5 * scale, 1);
    flame.renderOrder = 8;
    this.root.add(flame);
    this.flames.push({ mesh: flame, mat, x, y: y + 1.4 * scale, z, color, phase: this.rnd() * 10 });
    this.glowPoints.push({ x, y: y + 1.35 * scale, z, color, size: 2.6 * scale });
    this.lightSpots.push({ x, y: y + 1.4 * scale, z, color });
  }

  addBanner(x, y, z, color) {
    const k = `banner|${color}`;
    if (!this.mats.has(k)) {
      const m = createBannerMaterial(color);
      this.mats.set(k, m);
      this.disposables.push(m);
      this.animated.push((dt, t) => { m.uniforms.time.value = t; });
    }
    const pole = this.lambert('pole', '#3a2a1a');
    this.batch.add(this.geo.cylLow, pole, x, y + 1.6, z, { sx: 0.05, sy: 3.2, sz: 0.05 });
    const geo = new THREE.PlaneGeometry(1.1, 2.4, 6, 10);
    geo.translate(0.55, 0, 0);
    this.batch.add(geo, this.mats.get(k), x + 0.05, y + 1.85, z, { shadow: false });
    geo.dispose();
  }

  addFloatingIsland(x, y, z, s, st) {
    const group = new THREE.Group();
    const rock = this.lambert('islandRock', mixHex(st.stone, '#000000', 0.25));
    const top = this.lambert('islandTop', st.lane);
    const m1 = new THREE.Mesh(this.geo.cone, rock);
    m1.scale.set(3.2 * s, 4.2 * s, 3.2 * s);
    m1.rotation.x = Math.PI;
    m1.position.y = -2.1 * s;
    const m2 = new THREE.Mesh(this.geo.cyl, top);
    m2.scale.set(3.3 * s, 0.5 * s, 3.3 * s);
    group.add(m1, m2);
    const ringMat = this.glowMat('islandRing', st.accent, 1.8);
    const ring = new THREE.Mesh(this.geo.torus, ringMat);
    ring.scale.set(3.6 * s, 3.6 * s, 3.6 * s);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.3 * s;
    group.add(ring);
    const crystal = this.lambert('crystal', st.crystal || st.accent, { emissive: new THREE.Color(st.crystal || st.accent), emissiveIntensity: 0.9 });
    const c = new THREE.Mesh(this.geo.octa, crystal);
    c.scale.set(0.5 * s, 1.6 * s, 0.5 * s);
    c.position.y = 1.4 * s;
    group.add(c);
    group.position.set(x, y, z);
    this.root.add(group);
    const phase = this.rnd() * 6;
    this.animated.push((dt, t) => {
      group.position.y = y + Math.sin(t * 0.5 + phase) * 0.6;
      group.rotation.y += dt * 0.03;
      c.rotation.y += dt * 0.6;
    });
  }

  // ===== Bố cục từng loại bối cảnh =====
  buildManor(st) {
    const wall = this.lambert('wall', st.wall);
    const stone = this.lambert('stone', st.stone);
    const wood = this.lambert('wood', st.wood);
    for (let x = -18; x < W + 18; x += 6) {
      this.batch.add(this.geo.box, wall, x + 3, 1.4, -5.6, { sx: 6, sy: 2.8, sz: 0.6 });
      this.batch.add(this.geo.box, stone, x + 3, 0.2, -5.6, { sx: 6.05, sy: 0.4, sz: 0.75 });
      this.batch.add(this.geo.box, wood, x, 1.5, -5.25, { sx: 0.4, sy: 3.0, sz: 0.4 });
      this.addRoof(x + 3, 2.85, -5.6, 6.1, 0.9, 0.42, st.roof, { overhang: 0.3, upturn: 0.12 });
      this.addLantern(x + 3, 2.25, -5.05, st.lantern, 0.8);
    }
    for (let x = -14, i = 0; x < W + 16; x += 9.5 + this.rnd() * 2, i++) {
      this.addHall(x, -11 - this.rnd() * 3, 0.95 + this.rnd() * 0.3, st, i % 3 === 1 ? 2 : 1);
      if (this.rnd() < 0.8) this.addPine(x + 4.6, -8 - this.rnd() * 1.5, 0.9 + this.rnd() * 0.4, st);
    }
    this.addPagoda(W * 0.3, -32, 1.6, st, 5);
    this.addPagoda(W * 0.8, -40, 1.9, st, 6);
    for (let x = -10; x < W + 10; x += 6 + this.rnd() * 4) this.addBamboo(x, -19 - this.rnd() * 4, st);
    [15, 34.3].forEach((x) => this.addBlossomTree(x, -4.75, st));
    [24.4, 43.5].forEach((x) => this.addStoneLantern(x, -4.6, st));
  }

  buildFortress(st) {
    const wall = this.lambert('wall', st.wall);
    const stone = this.lambert('stone', st.stone);
    for (let x = -18; x < W + 18; x += 6) {
      this.batch.add(this.geo.box, wall, x + 3, 2.3, -6.2, { sx: 6, sy: 4.6, sz: 1.6 });
      this.batch.add(this.geo.box, stone, x + 3, 0.25, -5.5, { sx: 6.05, sy: 0.5, sz: 0.4 });
      for (let m = 0; m < 4; m++) {
        this.batch.add(this.geo.box, stone, x + 0.75 + m * 1.5, 4.9, -5.55, { sx: 0.75, sy: 0.7, sz: 0.35 });
      }
    }
    for (let x = -6; x < W + 10; x += 14) {
      this.batch.add(this.geo.box, wall, x, 3.8, -7.2, { sx: 3.4, sy: 7.6, sz: 3.4 });
      this.addRoof(x, 7.6, -7.2, 3.6, 3.6, 1.6, st.roof, { overhang: 0.6, upturn: 0.35, trim: st.trim });
      this.batch.add(this.geo.plane, this.windowMat(st), x, 5.8, -5.48, { sx: 0.7, sy: 0.9, shadow: false });
    }
    for (let x = 2; x < W; x += 7) this.addBanner(x, 4.6, -5.45, st.banner || st.accent);
    for (let x = 4.5; x < W; x += 11) this.addBrazier(x, 0, -4.75, st.lantern, st);
    for (let x = -14, i = 0; x < W + 16; x += 12 + this.rnd() * 3, i++) {
      this.addHall(x, -16 - this.rnd() * 4, 1.1, st, i % 2 ? 2 : 1);
    }
    for (let i = 0; i < 18; i++) this.addPine(-20 + this.rnd() * (W + 40), -24 - this.rnd() * 10, 1.2 + this.rnd() * 0.6, st);
  }

  buildForest(st) {
    for (let i = 0; i < 70; i++) {
      const x = -20 + this.rnd() * (W + 40);
      const z = -6.2 - this.rnd() * 26;
      this.addPine(x, z, 1.0 + this.rnd() * 1.1, st);
    }
    for (let x = -10, i = 0; x < W + 10; x += 16 + this.rnd() * 6, i++) this.addHall(x, -9.5 - this.rnd() * 2, 0.85, st, 1);
    for (let i = 0; i < 16; i++) this.addRock(-10 + this.rnd() * (W + 20), -5 - this.rnd() * 5, 0.5 + this.rnd() * 0.9, st);
    [15, 24.4, 34.3, 43.5].forEach((x) => this.addStoneLantern(x, -4.6, st));
  }

  buildAltar(st) {
    const wall = this.lambert('wall', st.wall);
    for (let x = -18; x < W + 18; x += 6) {
      if (this.rnd() < 0.25) continue;
      const h = 1.8 + this.rnd() * 1.6;
      this.batch.add(this.geo.box, wall, x + 3, h / 2, -6, { sx: 5.2, sy: h, sz: 0.8, rz: (this.rnd() - 0.5) * 0.06 });
    }
    for (let x = 1; x < W; x += 8) this.addRunePillar(x, -5.0, 4.2 + this.rnd() * 1.6, st);
    for (let x = 5; x < W; x += 13) this.addBrazier(x, 0, -4.7, st.lantern, st);
    for (let x = -12, i = 0; x < W + 16; x += 11 + this.rnd() * 3, i++) this.addHall(x, -13 - this.rnd() * 4, 1.05, st, i % 2 ? 2 : 1);
    this.addPagoda(W * 0.55, -36, 2.0, st, 7);
    const pool = new THREE.MeshBasicMaterial({ map: radialTexture(), color: hdr('#b0102a', 1.6), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    this.disposables.push(pool);
    for (let i = 0; i < 7; i++) {
      const decal = new THREE.Mesh(this.geo.plane, pool);
      decal.rotation.x = -Math.PI / 2;
      const s = 1.5 + this.rnd() * 2;
      decal.scale.set(s, s * 0.7, 1);
      decal.position.set(this.rnd() * W, 0.02, -3.5 + this.rnd() * 7.5);
      decal.renderOrder = 2;
      this.root.add(decal);
    }
  }

  buildRealm(st) {
    for (let x = 2; x < W; x += 9) this.addCrystal(x + this.rnd() * 3, -5.2 - this.rnd() * 1.5, 1.2 + this.rnd() * 0.6, st);
    for (let x = 0; x < W; x += 12) this.addRunePillar(x + 4, -6.5, 5.5, st);
    for (let i = 0; i < 6; i++) {
      this.addFloatingIsland(-10 + this.rnd() * (W + 20), 7 + this.rnd() * 9, -22 - this.rnd() * 34, 0.9 + this.rnd() * 0.8, st);
    }
    for (let x = -12; x < W + 16; x += 15) this.addHall(x, -14 - this.rnd() * 5, 1.0, st, 2);
    this.addPagoda(W * 0.45, -45, 2.2, st, 7);
  }

  buildVoid(st) {
    for (let x = 0; x < W; x += 7) this.addRunePillar(x + 2, -5.6 - this.rnd() * 2, 3.5 + this.rnd() * 3, st);
    for (let i = 0; i < 9; i++) {
      this.addFloatingIsland(-12 + this.rnd() * (W + 24), 4 + this.rnd() * 12, -16 - this.rnd() * 40, 0.6 + this.rnd() * 0.9, st);
    }
    for (let i = 0; i < 10; i++) this.addCrystal(-5 + this.rnd() * (W + 10), -8 - this.rnd() * 8, 1 + this.rnd(), st);
  }

  // ===== Bệ/lầu có thể đứng lên (collider tách riêng ở physics) =====
  buildLedges(st) {
    const depth = LEDGE_Z.max - LEDGE_Z.min;
    const zc = (LEDGE_Z.max + LEDGE_Z.min) / 2;
    const bodyColor = st.kind === 'forest' ? mixHex(st.stone, '#000000', 0.1) : st.kind === 'realm' || st.kind === 'void' ? st.stone : st.wall;
    const body = this.lambert('ledgeBody', bodyColor);
    const deck = this.lambert('ledgeDeck', st.kind === 'manor' || st.kind === 'fortress' ? mixHex(st.wood, '#c8a070', 0.35) : st.lane);
    const post = this.lambert('wood', st.wood);
    const edge = this.glowMat('ledgeEdge', st.accent, 1.5);
    LEDGES.forEach((l) => {
      const h = l.top - 0.28;
      this.batch.add(this.geo.box, body, l.x, h / 2, zc, { sx: l.w - 0.2, sy: h, sz: depth - 0.15 });
      this.batch.add(this.geo.box, deck, l.x, l.top - 0.14, zc, { sx: l.w + 0.3, sy: 0.28, sz: depth + 0.3 });
      this.batch.add(this.geo.box, edge, l.x, l.top - 0.02, LEDGE_Z.max + 0.16, { sx: l.w + 0.3, sy: 0.04, sz: 0.04, shadow: false });
      [-1, 1].forEach((sx) => {
        [LEDGE_Z.min, LEDGE_Z.max].forEach((pz) => {
          this.batch.add(this.geo.box, post, l.x + sx * (l.w / 2), h / 2, pz, { sx: 0.3, sy: h, sz: 0.3 });
        });
      });
      if (st.kind === 'manor' || st.kind === 'fortress' || st.kind === 'forest') {
        const win = this.windowMat(st);
        const rows = l.top > 5 ? 2 : 1;
        for (let r = 0; r < rows; r++) {
          [-0.25, 0.25].forEach((f) => {
            this.batch.add(this.geo.plane, win, l.x + f * l.w, 1.2 + r * 2.2, LEDGE_Z.max + 0.01, { sx: 0.9, sy: 1.0, shadow: false });
          });
        }
        // Lan can phía sau và hai bên
        this.batch.add(this.geo.box, post, l.x, l.top + 0.45, LEDGE_Z.min + 0.05, { sx: l.w + 0.3, sy: 0.08, sz: 0.08 });
        [-1, 1].forEach((sx) => {
          this.batch.add(this.geo.box, post, l.x + sx * (l.w / 2 + 0.1), l.top + 0.45, zc, { sx: 0.08, sy: 0.08, sz: depth });
          this.batch.add(this.geo.box, post, l.x + sx * (l.w / 2 + 0.1), l.top + 0.25, LEDGE_Z.min + 0.05, { sx: 0.08, sy: 0.5, sz: 0.08 });
        });
        this.addLantern(l.x - l.w / 2 + 0.2, l.top - 0.6, LEDGE_Z.max + 0.35, st.lantern, 0.75);
        this.addLantern(l.x + l.w / 2 - 0.2, l.top - 0.6, LEDGE_Z.max + 0.35, st.lantern, 0.75);
      } else {
        this.batch.add(this.geo.plane, this.runeMat(st), l.x, h * 0.5, LEDGE_Z.max + 0.01, { sx: 0.5, sy: h * 0.8, shadow: false });
        if (st.kind !== 'altar') this.addCrystal(l.x + l.w / 2 - 0.6, LEDGE_Z.min + 0.6, 0.55, st);
      }
    });
  }

  buildForeground(st) {
    const bush = this.lambert('bush', mixHex(st.leaf, '#000000', 0.25));
    for (let x = -6; x < W + 8; x += 5 + this.rnd() * 6) {
      const z = 6.2 + this.rnd() * 2.2;
      if (this.rnd() < 0.55) {
        this.batch.add(this.geo.dodeca, bush, x, 0.35, z, { sx: 0.9 + this.rnd() * 0.6, sy: 0.45 + this.rnd() * 0.3, sz: 0.7, ry: this.rnd() * 6 });
      } else {
        this.addRock(x, z, 0.5 + this.rnd() * 0.5, st);
      }
    }
    if (st.kind === 'manor') {
      for (let x = 5; x < W; x += 16) this.addStoneLantern(x, 5.3, st);
    }
  }

  // Một Points tĩnh cho toàn bộ quầng sáng đèn lồng/tinh thể (1 draw call).
  buildGlowPoints() {
    const pts = this.glowPoints.filter((p) => p.x > -60);
    if (pts.length === 0) return;
    const pos = new Float32Array(pts.length * 3);
    const col = new Float32Array(pts.length * 4);
    const size = new Float32Array(pts.length);
    const c = new THREE.Color();
    pts.forEach((p, i) => {
      pos.set([p.x, p.y, p.z], i * 3);
      c.set(p.color);
      col.set([c.r, c.g, c.b, 0.4], i * 4);
      size[i] = p.size;
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('pcolor', new THREE.BufferAttribute(col, 4));
    geo.setAttribute('size', new THREE.BufferAttribute(size, 1));
    const mat = createParticleMaterial(radialTexture(), { additive: true });
    mat.uniforms.scale.value = this.engine.pointScale;
    this.glowMaterial = mat;
    this.disposables.push(geo, mat);
    const points = new THREE.Points(geo, mat);
    points.renderOrder = 5;
    points.frustumCulled = false;
    this.root.add(points);
    this.animated.push((dt, t) => {
      mat.uniforms.boost.value = 1.2 + Math.sin(t * 3.1) * 0.1 + Math.sin(t * 7.3) * 0.05;
      mat.uniforms.scale.value = this.engine.pointScale;
    });
  }

  buildLights(st, quality) {
    // Một đèn dành cho hào quang nhân vật, phần còn lại chia đều dọc màn chơi.
    const budget = Math.max(0, quality.maxLights - 1);
    this.key.castShadow = quality.shadows;
    if (quality.shadows) {
      this.key.shadow.mapSize.set(quality.shadowSize, quality.shadowSize);
      if (this.key.shadow.map) {
        this.key.shadow.map.dispose();
        this.key.shadow.map = null;
      }
    }
    const spots = this.lightSpots.filter((s) => s.z > -7.5 && s.x > -2 && s.x < W + 2);
    for (let i = 0; i < budget && spots.length > 0; i++) {
      const targetX = (W * (i + 0.5)) / budget;
      let best = null;
      let bestD = Infinity;
      spots.forEach((s) => {
        const d = Math.abs(s.x - targetX);
        if (d < bestD) { bestD = d; best = s; }
      });
      if (!best) break;
      spots.splice(spots.indexOf(best), 1);
      const light = new THREE.PointLight(best.color, 10, 11, 2);
      light.position.set(best.x, best.y, best.z + 0.4);
      this.root.add(light);
      const phase = this.rnd() * 10;
      this.animated.push((dt, t) => { light.intensity = 10 + Math.sin(t * 6 + phase) * 1.2 + Math.sin(t * 13 + phase) * 0.6; });
    }
  }

  // ===== Cập nhật mỗi khung hình =====
  update(dt, heroPos, camera, vfx) {
    this.time += dt;
    const t = this.time;
    this.sky.position.copy(camera.position);
    this.skyMat.uniforms.time.value = t;
    this.key.position.set(heroPos.x - 9, heroPos.y + 16, heroPos.z + 11);
    this.key.target.position.set(heroPos.x, heroPos.y, heroPos.z);
    this.animated.forEach((fn) => fn(dt, t));
    this.flames.forEach((f) => {
      f.mesh.rotation.y = Math.atan2(camera.position.x - f.x, camera.position.z - f.z);
      f.mat.uniforms.time.value = t + f.phase;
      if (vfx && Math.random() < 0.18 * vfx.scale) {
        vfx.sparks.emit(f.x + (Math.random() - 0.5) * 0.3, f.y, f.z, (Math.random() - 0.5) * 0.6, 1.5 + Math.random() * 1.5, (Math.random() - 0.5) * 0.4, f.color,
          { size: 0.14, sizeEnd: 0, life: 0.9, drag: 0.6 });
      }
    });
    if (vfx) this.emitAmbient(dt, heroPos, vfx);
  }

  emitAmbient(dt, heroPos, vfx) {
    const p = this.style.particles;
    const rate = (p.type === 'embers' ? 26 : p.type === 'motes' ? 18 : 10) * vfx.scale;
    this.emitAcc += rate * dt;
    while (this.emitAcc >= 1) {
      this.emitAcc -= 1;
      const color = p.colors[Math.floor(Math.random() * p.colors.length)];
      const x = heroPos.x + (Math.random() - 0.5) * 30;
      const z = -7 + Math.random() * 13;
      if (p.type === 'embers') {
        vfx.sparks.emit(x, Math.random() * 1.5, z, (Math.random() - 0.3) * 0.8, 0.8 + Math.random() * 1.6, (Math.random() - 0.5) * 0.4, color,
          { size: 0.1 + Math.random() * 0.08, sizeEnd: 0, life: 3 + Math.random() * 2, drag: 0.15, swirl: (Math.random() - 0.5) * 0.8 });
      } else if (p.type === 'motes') {
        vfx.sparks.emit(x, 0.3 + Math.random() * 5, z, (Math.random() - 0.5) * 0.3, 0.2 + Math.random() * 0.5, (Math.random() - 0.5) * 0.3, color,
          { size: 0.12 + Math.random() * 0.14, sizeEnd: 0.02, life: 4 + Math.random() * 3, drag: 0.1 });
      } else {
        vfx.sparks.emit(x, 0.4 + Math.random() * 3.5, z, (Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.3, (Math.random() - 0.5) * 0.5, color,
          { size: 0.13 + Math.random() * 0.08, sizeEnd: 0.05, life: 3 + Math.random() * 3, drag: 0.05, swirl: (Math.random() - 0.5) * 1.2 });
      }
    }
    if (this.petalSpots && Math.random() < 0.6 * dt * 10 * vfx.scale) {
      const s = this.petalSpots[Math.floor(Math.random() * this.petalSpots.length)];
      vfx.smoke.emit(s.x + (Math.random() - 0.5) * 2, 3 + Math.random(), s.z + Math.random(), 0.4 + Math.random() * 0.5, -0.4, Math.random() * 0.6, this.style.blossom,
        { alpha: 0.9, size: 0.12, sizeEnd: 0.1, life: 4, drag: 0.2, swirl: 1.2 });
    }
  }

  dispose() {
    if (this.root) {
      this.scene.remove(this.root);
      this.root.traverse((o) => {
        if (o.isMesh && o.geometry && !Object.values(this.geo).includes(o.geometry) && o.geometry !== this.flameGeo) o.geometry.dispose();
      });
    }
    this.disposables.forEach((d) => d.dispose && d.dispose());
    this.disposables = [];
    this.root = null;
    this.petalSpots = null;
    this.animated = [];
    this.flames = [];
  }
}
