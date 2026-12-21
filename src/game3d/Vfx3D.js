// Quản lý hiệu ứng 3D: vệt chém, sóng xung kích, cột sáng, pháp trận, sét, tàn ảnh, hồn phách bay về, hạt.
// Mỗi hiệu ứng có thời gian sống rõ ràng và tự giải phóng khi kết thúc.
import * as THREE from 'three';
import { ParticleSystem } from './Particles3D.js';
import { createArcMaterial, createRingMaterial, createPillarMaterial, createCharacterMaterial } from './shaders.js';
import { radialTexture, sparkTexture, smokeTexture, sigilTexture, clawTexture } from './textures.js';
import { sharedGeometry } from './Actor3D.js';
import { clamp, easeOutCubic, randRange } from './constants.js';

const UP = new THREE.Vector3(0, 1, 0);
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _col = new THREE.Color();

const arcCache = new Map();
function arcGeometry(inner, a0, a1, segments = 40) {
  const key = `${inner.toFixed(2)}|${a0.toFixed(2)}|${a1.toFixed(2)}`;
  if (arcCache.has(key)) return arcCache.get(key);
  const pos = [];
  const uv = [];
  const idx = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const a = a0 + (a1 - a0) * t;
    const c = Math.cos(a);
    const s = Math.sin(a);
    pos.push(c * inner, s * inner, 0, c, s, 0);
    uv.push(t, 0, t, 1);
    if (i < segments) {
      const k = i * 2;
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  arcCache.set(key, g);
  return g;
}

function hdr(color, mult) {
  return new THREE.Color(color).multiplyScalar(mult);
}

export function basisFromDir(dir, planeUp, tilt = 0) {
  const x = _a.set(dir.x, 0, dir.z).normalize();
  if (x.lengthSq() < 1e-6) x.set(1, 0, 0);
  const y = _b.copy(planeUp).projectOnPlane(x).normalize();
  if (tilt !== 0) y.applyQuaternion(_q.setFromAxisAngle(x, tilt));
  const z = _c.crossVectors(x, y).normalize();
  return new THREE.Matrix4().makeBasis(x.clone(), y.clone(), z.clone());
}

export class Vfx3D {
  constructor(engine) {
    this.engine = engine;
    this.scene = engine.scene;
    this.effects = [];
    this.scale = 1;
    this.time = 0;
    this.sparks = new ParticleSystem(this.scene, sparkTexture(), { capacity: 3200, additive: true, renderOrder: 12 });
    this.glows = new ParticleSystem(this.scene, radialTexture(), { capacity: 900, additive: true, renderOrder: 11 });
    this.smoke = new ParticleSystem(this.scene, smokeTexture(), { capacity: 700, additive: false, renderOrder: 9 });

    this.groundGeo = new THREE.PlaneGeometry(2, 2);
    this.groundGeo.rotateX(-Math.PI / 2);
    this.planeGeo = new THREE.PlaneGeometry(1, 1);
    this.cylGeo = new THREE.CylinderGeometry(1, 1, 1, 36, 1, true);
    this.cylGeo.translate(0, 0.5, 0);
    this.bladeGeo = new THREE.OctahedronGeometry(1, 0);
    this.bladeGeo.scale(0.09, 0.05, 0.62);
    this.hiltGeo = new THREE.BoxGeometry(0.24, 0.05, 0.06);
    this.orbGeo = new THREE.IcosahedronGeometry(0.16, 1);
    this.clawFlipped = clawTexture().clone();
    this.clawFlipped.wrapS = THREE.RepeatWrapping;
    this.clawFlipped.repeat.set(-1, 1);
    this.clawFlipped.offset.set(1, 0);
    this.clawFlipped.needsUpdate = true;
  }

  setQualityScale(s) {
    this.scale = s;
  }

  setViewport(heightPx, fov) {
    this.sparks.setViewportScale(heightPx, fov);
    this.glows.setViewportScale(heightPx, fov);
    this.smoke.setViewportScale(heightPx, fov);
  }

  add(effect) {
    this.effects.push(effect);
    return effect;
  }

  update(dt) {
    this.time += dt;
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const e = this.effects[i];
      if (!e.update(dt)) {
        e.dispose();
        this.effects.splice(i, 1);
      }
    }
    this.sparks.update(dt);
    this.glows.update(dt);
    this.smoke.update(dt);
  }

  clear() {
    this.effects.forEach((e) => e.dispose());
    this.effects = [];
    this.sparks.clear();
    this.glows.clear();
    this.smoke.clear();
  }

  count(n) {
    return Math.max(1, Math.round(n * this.scale));
  }

  // ===== Hạt =====
  burst(pos, {
    count = 16, color = '#ffffff', colors = null, speed = 5, up = 0, life = 0.5, lifeJitter = 0.35,
    size = 0.25, sizeEnd = 0, drag = 2.2, gravity = 0, swirl = 0, radius = 0, system = 'sparks', alpha = 1,
    dir = null, cone = 0.6, flat = false
  } = {}) {
    const sys = this[system];
    const n = this.count(count);
    for (let i = 0; i < n; i++) {
      let dx;
      let dy;
      let dz;
      if (dir) {
        dx = dir.x + randRange(-cone, cone);
        dy = (dir.y || 0) + randRange(-cone, cone) * 0.7;
        dz = (dir.z || 0) + randRange(-cone, cone);
      } else {
        const th = Math.random() * Math.PI * 2;
        const ph = Math.acos(randRange(-1, 1));
        dx = Math.sin(ph) * Math.cos(th);
        dy = flat ? randRange(-0.15, 0.25) : Math.cos(ph);
        dz = Math.sin(ph) * Math.sin(th);
      }
      const len = Math.hypot(dx, dy, dz) || 1;
      const sp = speed * randRange(0.35, 1);
      const c = colors ? colors[i % colors.length] : color;
      const ox = radius ? randRange(-radius, radius) : 0;
      const oy = radius ? randRange(-radius, radius) * 0.6 : 0;
      const oz = radius ? randRange(-radius, radius) : 0;
      sys.emit(pos.x + ox, pos.y + oy, pos.z + oz, (dx / len) * sp, (dy / len) * sp + up, (dz / len) * sp, c, {
        alpha,
        size: size * randRange(0.7, 1.3),
        sizeEnd,
        life: life * randRange(1 - lifeJitter, 1 + lifeJitter),
        drag,
        gravity,
        swirl
      });
    }
  }

  // Hạt hội tụ về tâm (tụ khí, triệu hồi).
  converge(center, { count = 6, radius = 2.6, color = '#ffffff', life = 0.45, size = 0.18, height = 1.1 } = {}) {
    const n = this.count(count);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = radius * randRange(0.7, 1.1);
      const sx = center.x + Math.cos(a) * r;
      const sz = center.z + Math.sin(a) * r * 0.8;
      const sy = center.y + randRange(0, height * 1.6);
      const tx = center.x;
      const ty = center.y + height;
      const tz = center.z;
      this.sparks.emit(sx, sy, sz, (tx - sx) / life, (ty - sy) / life, (tz - sz) / life, color, {
        size, sizeEnd: size * 0.3, life, drag: 0
      });
    }
  }

  dust(pos, { count = 8, color = '#8b8f9c', speed = 2.2, size = 0.9, life = 0.7, alpha = 0.45 } = {}) {
    this.burst(pos, { count, color, speed, up: 0.6, life, size, sizeEnd: size * 2.2, drag: 3.5, system: 'smoke', alpha, flat: true });
  }

  // ===== Vệt chém hình cung =====
  slash({ origin, dir, mode = 'sweep', radius = 2.2, inner = 0.62, color = '#38bdf8', core = '#ffffff', duration = 0.18, intensity = 1.6, tail = 0.65, side = 1, tilt = 0.18, sparks = true }) {
    let a0;
    let a1;
    let planeUp;
    if (mode === 'sweep') {
      planeUp = _c.set(-dir.z, 0, dir.x).multiplyScalar(side).clone();
      a0 = -1.25; a1 = 1.3;
    } else if (mode === 'rise') {
      planeUp = UP; a0 = -0.9; a1 = 1.45;
    } else if (mode === 'slam') {
      planeUp = UP; a0 = 2.0; a1 = -0.55;
    } else {
      planeUp = _c.set(-dir.z, 0, dir.x).clone();
      a0 = 0; a1 = Math.PI * 2;
    }
    const basis = basisFromDir(dir, planeUp, mode === 'sweep' ? tilt : 0);
    const mat = createArcMaterial();
    mat.uniforms.color.value = hdr(color, 1);
    mat.uniforms.core.value = hdr(core, 1);
    mat.uniforms.intensity.value = intensity;
    mat.uniforms.tail.value = tail;
    const mesh = new THREE.Mesh(arcGeometry(inner, a0, a1), mat);
    mesh.quaternion.setFromRotationMatrix(basis);
    mesh.position.copy(origin);
    mesh.scale.setScalar(radius);
    mesh.renderOrder = 15;
    this.scene.add(mesh);
    let t = 0;
    const tip = new THREE.Vector3();
    return this.add({
      update: (dt) => {
        t += dt;
        const k = clamp(t / duration, 0, 1);
        const p = easeOutCubic(k);
        mat.uniforms.progress.value = p * (1 + tail);
        mat.uniforms.opacity.value = k > 0.65 ? 1 - (k - 0.65) / 0.35 : 1;
        if (sparks && k < 0.85) {
          const a = a0 + (a1 - a0) * Math.min(1, p);
          tip.set(Math.cos(a) * radius, Math.sin(a) * radius, 0).applyMatrix4(basis).add(origin);
          this.sparks.emit(tip.x, tip.y, tip.z, randRange(-2, 2), randRange(-0.5, 2.5), randRange(-2, 2), core, {
            size: 0.22, sizeEnd: 0, life: 0.28, drag: 3
          });
        }
        return t < duration;
      },
      dispose: () => {
        this.scene.remove(mesh);
        mat.dispose();
      }
    });
  }

  // Mesh trăng lưỡi liềm bay (Thần Mạch 13 Kiếm, kiếm khí). Gameplay tự di chuyển và gọi dispose.
  createCrescent({ dir, color = '#fde047', core = '#ffffff', radius = 1.2, intensity = 1.5 }) {
    const mat = createArcMaterial();
    mat.uniforms.symmetric.value = 1;
    mat.uniforms.progress.value = 1;
    mat.uniforms.color.value = hdr(color, 1);
    mat.uniforms.core.value = hdr(core, 1);
    mat.uniforms.intensity.value = intensity;
    const mesh = new THREE.Mesh(arcGeometry(0.55, -1.05, 1.05), mat);
    mesh.quaternion.setFromRotationMatrix(basisFromDir(dir, UP));
    mesh.scale.setScalar(radius);
    mesh.renderOrder = 15;
    this.scene.add(mesh);
    return {
      mesh,
      material: mat,
      dispose: () => {
        this.scene.remove(mesh);
        mat.dispose();
      }
    };
  }

  // Phi kiếm Chân Thủy (projectile & kiếm bay quanh người).
  createBlade({ color = '#38bdf8', length = 1, glow = true, glowSize = null }) {
    const group = new THREE.Group();
    const bladeMat = new THREE.MeshBasicMaterial({ color: hdr(color, 2.0), fog: false });
    const blade = new THREE.Mesh(this.bladeGeo, bladeMat);
    blade.scale.setScalar(length);
    group.add(blade);
    const hiltMat = new THREE.MeshBasicMaterial({ color: hdr('#fbbf24', 1.6), fog: false });
    const hilt = new THREE.Mesh(this.hiltGeo, hiltMat);
    hilt.position.z = -0.6 * length;
    hilt.scale.setScalar(length);
    group.add(hilt);
    let glowSprite = null;
    if (glow) {
      glowSprite = new THREE.Sprite(new THREE.SpriteMaterial({
        map: radialTexture(), color: hdr(color, 1.0), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true, opacity: 0.6
      }));
      const gs = glowSize ?? Math.min(1.6, 1.5 * length);
      glowSprite.scale.set(gs, gs, 1);
      group.add(glowSprite);
    }
    this.scene.add(group);
    return {
      group,
      setColor: (c) => {
        bladeMat.color.copy(hdr(c, 2.0));
        if (glowSprite) glowSprite.material.color.copy(hdr(c, 1.0));
      },
      dispose: () => {
        this.scene.remove(group);
        bladeMat.dispose();
        hiltMat.dispose();
        if (glowSprite) glowSprite.material.dispose();
      }
    };
  }

  createOrb({ color = '#22d3ee', size = 1 }) {
    const group = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color: hdr(color, 2.2), fog: false });
    const core = new THREE.Mesh(this.orbGeo, mat);
    core.scale.setScalar(size);
    group.add(core);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: radialTexture(), color: hdr(color, 1.3), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true
    }));
    glow.scale.set(1.3 * size, 1.3 * size, 1);
    group.add(glow);
    this.scene.add(group);
    return {
      group,
      dispose: () => {
        this.scene.remove(group);
        mat.dispose();
        glow.material.dispose();
      }
    };
  }

  // ===== Sóng xung kích trên mặt đất =====
  ring({ pos, from = 0.2, to = 3, color = '#38bdf8', duration = 0.4, width = 0.28, intensity = 1.6, fill = 0.1, y = null }) {
    const mat = createRingMaterial();
    mat.uniforms.color.value = hdr(color, 1);
    mat.uniforms.intensity.value = intensity;
    mat.uniforms.fill.value = fill;
    const mesh = new THREE.Mesh(this.groundGeo, mat);
    mesh.position.set(pos.x, (y ?? pos.y) + 0.06, pos.z);
    mesh.scale.set(to, 1, to);
    mesh.renderOrder = 6;
    this.scene.add(mesh);
    let t = 0;
    return this.add({
      update: (dt) => {
        t += dt;
        const k = clamp(t / duration, 0, 1);
        const e = easeOutCubic(k);
        mat.uniforms.radius.value = (from + (to - from) * e) / to;
        mat.uniforms.width.value = (width * (1 - k * 0.5)) / to;
        mat.uniforms.opacity.value = 1 - k * k;
        return t < duration;
      },
      dispose: () => {
        this.scene.remove(mesh);
        mat.dispose();
      }
    });
  }

  // Vòng đỏ cảnh báo trước khi địch tung chiêu.
  telegraph({ pos, radius = 1.6, duration = 0.5, color = '#ef4444', follow = null }) {
    const outer = createRingMaterial();
    outer.uniforms.color.value = hdr(color, 1);
    outer.uniforms.radius.value = 0.94;
    outer.uniforms.width.value = 0.06;
    outer.uniforms.fill.value = 0;
    const inner = createRingMaterial();
    inner.uniforms.color.value = hdr(color, 1);
    inner.uniforms.width.value = 0.05;
    inner.uniforms.fill.value = 0.35;
    inner.uniforms.intensity.value = 1.4;
    const m1 = new THREE.Mesh(this.groundGeo, outer);
    const m2 = new THREE.Mesh(this.groundGeo, inner);
    [m1, m2].forEach((m) => {
      m.scale.set(radius, 1, radius);
      m.renderOrder = 6;
      this.scene.add(m);
    });
    let t = 0;
    return this.add({
      update: (dt) => {
        t += dt;
        const p = follow ? follow() : pos;
        m1.position.set(p.x, p.y + 0.07, p.z);
        m2.position.set(p.x, p.y + 0.08, p.z);
        const k = clamp(t / duration, 0, 1);
        inner.uniforms.radius.value = 0.94 * k;
        const pulse = 0.65 + Math.sin(t * 30) * 0.35;
        outer.uniforms.opacity.value = pulse;
        inner.uniforms.opacity.value = 0.9;
        return t < duration;
      },
      dispose: () => {
        this.scene.remove(m1);
        this.scene.remove(m2);
        outer.dispose();
        inner.dispose();
      }
    });
  }

  // ===== Cột sáng =====
  pillar({ pos, radius = 0.8, height = 14, color = '#38bdf8', duration = 0.9, intensity = 1.8, grow = 0.12 }) {
    const mat = createPillarMaterial();
    mat.uniforms.color.value = hdr(color, 1);
    mat.uniforms.intensity.value = intensity;
    const mesh = new THREE.Mesh(this.cylGeo, mat);
    mesh.position.copy(pos);
    mesh.renderOrder = 14;
    this.scene.add(mesh);
    let t = 0;
    return this.add({
      update: (dt) => {
        t += dt;
        const k = clamp(t / duration, 0, 1);
        const g = clamp(t / grow, 0, 1);
        const r = radius * (0.25 + 0.75 * easeOutCubic(g)) * (1 - k * 0.65);
        mesh.scale.set(r, height * easeOutCubic(g), r);
        mat.uniforms.time.value = t;
        mat.uniforms.opacity.value = 1 - k * k;
        return t < duration;
      },
      dispose: () => {
        this.scene.remove(mesh);
        mat.dispose();
      }
    });
  }

  // ===== Quầng sáng (sprite) =====
  glow({ pos, size = 2, color = '#ffffff', duration = 0.25, intensity = 1.0, grow = 1.4, follow = null }) {
    const mat = new THREE.SpriteMaterial({
      map: radialTexture(), color: hdr(color, intensity), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true
    });
    const s = new THREE.Sprite(mat);
    s.position.copy(pos);
    s.renderOrder = 16;
    this.scene.add(s);
    let t = 0;
    return this.add({
      update: (dt) => {
        t += dt;
        const k = clamp(t / duration, 0, 1);
        if (follow) s.position.copy(follow());
        const sc = size * (1 + (grow - 1) * easeOutCubic(k));
        s.scale.set(sc, sc, 1);
        mat.opacity = 0.7 * (1 - k);
        return t < duration;
      },
      dispose: () => {
        this.scene.remove(s);
        mat.dispose();
      }
    });
  }

  // ===== Pháp trận (nằm ngang trên đất hoặc đứng trên trời) =====
  createSigilMesh({ color = '#38bdf8', intensity = 1.6, vertical = false }) {
    const mat = new THREE.MeshBasicMaterial({
      map: sigilTexture(), color: hdr(color, intensity), blending: THREE.AdditiveBlending,
      transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(vertical ? this.planeGeo : this.groundGeo, mat);
    if (!vertical) mesh.scale.setScalar(0.5);
    mesh.renderOrder = 7;
    return { mesh, mat };
  }

  sigil({ pos, radius = 3, color = '#38bdf8', duration = 1, spin = 1.2, intensity = 1.6, fadeIn = 0.15, grow = 0.25, vertical = false, follow = null, tiltX = 0 }) {
    const { mesh, mat } = this.createSigilMesh({ color, intensity, vertical });
    const holder = new THREE.Group();
    holder.add(mesh);
    holder.position.copy(pos);
    if (tiltX) holder.rotation.x = tiltX;
    this.scene.add(holder);
    let t = 0;
    return this.add({
      update: (dt) => {
        t += dt;
        const k = clamp(t / duration, 0, 1);
        if (follow) holder.position.copy(follow());
        const g = easeOutCubic(clamp(t / grow, 0, 1));
        const size = radius * (0.4 + 0.6 * g);
        if (vertical) {
          mesh.scale.set(size * 2, size * 2, 1);
          mesh.rotation.z += spin * dt;
        } else {
          mesh.scale.set(size, 1, size);
          mesh.rotation.y += spin * dt;
        }
        const fin = clamp(t / fadeIn, 0, 1);
        mat.opacity = fin * (k > 0.7 ? 1 - (k - 0.7) / 0.3 : 1);
        return t < duration;
      },
      dispose: () => {
        this.scene.remove(holder);
        mat.dispose();
      }
    });
  }

  // ===== Vết trảo (Huyết Thi Trảo) =====
  claw({ pos, side = 1, color = '#fb7185', scale = 1, duration = 0.3 }) {
    const mat = new THREE.SpriteMaterial({
      map: side > 0 ? clawTexture() : this.clawFlipped, color: hdr(color, 2.2), blending: THREE.AdditiveBlending,
      depthWrite: false, fog: false, transparent: true
    });
    const s = new THREE.Sprite(mat);
    s.position.copy(pos);
    s.renderOrder = 16;
    this.scene.add(s);
    let t = 0;
    const start = pos.clone();
    return this.add({
      update: (dt) => {
        t += dt;
        const k = clamp(t / duration, 0, 1);
        const sc = 2.6 * scale * (1 + 0.3 * easeOutCubic(k));
        s.scale.set(sc, sc, 1);
        s.position.set(start.x + side * 0.8 * easeOutCubic(k), start.y, start.z);
        mat.opacity = k < 0.15 ? k / 0.15 : 1 - (k - 0.15) / 0.85;
        return t < duration;
      },
      dispose: () => {
        this.scene.remove(s);
        mat.dispose();
      }
    });
  }

  // ===== Chùm tia (Nhìn Rõ Chi Nhãn) =====
  beamCone({ origin, dir, length = 12, radius = 3.2, color = '#22d3ee', duration = 0.45 }) {
    const geo = new THREE.ConeGeometry(radius, length, 28, 1, true);
    geo.translate(0, -length / 2, 0);
    const mat = new THREE.MeshBasicMaterial({
      color: hdr(color, 1.6), transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide, fog: false
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(origin);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), new THREE.Vector3(dir.x, 0, dir.z).normalize());
    mesh.renderOrder = 15;
    this.scene.add(mesh);
    let t = 0;
    return this.add({
      update: (dt) => {
        t += dt;
        const k = clamp(t / duration, 0, 1);
        const s = 0.3 + 0.7 * easeOutCubic(Math.min(1, k * 2.5));
        mesh.scale.set(s, 1, s);
        mat.opacity = 0.32 * (1 - k);
        return t < duration;
      },
      dispose: () => {
        this.scene.remove(mesh);
        geo.dispose();
        mat.dispose();
      }
    });
  }

  // ===== Sét (ribbon zigzag luôn quay về phía camera) =====
  lightning({ from, to, color = '#67e8f9', duration = 0.16, width = 0.09, jag = 0.45, segments = 10 }) {
    const pts = [];
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const p = new THREE.Vector3().lerpVectors(from, to, t);
      if (i > 0 && i < segments) {
        p.x += randRange(-jag, jag);
        p.y += randRange(-jag, jag) * 0.6;
        p.z += randRange(-jag, jag) * 0.5;
      }
      pts.push(p);
    }
    const cam = this.engine.camera.position;
    const pos = new Float32Array((segments + 1) * 2 * 3);
    const idx = [];
    for (let i = 0; i <= segments; i++) {
      const p = pts[i];
      const next = pts[Math.min(segments, i + 1)];
      const prev = pts[Math.max(0, i - 1)];
      const tan = _a.subVectors(next, prev).normalize();
      const toCam = _b.subVectors(cam, p).normalize();
      const side = _c.crossVectors(tan, toCam).normalize().multiplyScalar(width * (i === 0 || i === segments ? 0.4 : 1));
      pos.set([p.x + side.x, p.y + side.y, p.z + side.z, p.x - side.x, p.y - side.y, p.z - side.z], i * 6);
      if (i < segments) {
        const k = i * 2;
        idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setIndex(idx);
    const mat = new THREE.MeshBasicMaterial({
      color: hdr(color, 3), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.renderOrder = 17;
    this.scene.add(mesh);
    let t = 0;
    return this.add({
      update: (dt) => {
        t += dt;
        mat.opacity = Math.random() < 0.25 ? 0.25 : 1 - t / duration;
        return t < duration;
      },
      dispose: () => {
        this.scene.remove(mesh);
        geo.dispose();
        mat.dispose();
      }
    });
  }

  // ===== Tàn ảnh (afterimage) của nhân vật =====
  ghost({ actor, color = '#38bdf8', duration = 0.3, alpha = 0.55, emissive = 1.2, scale = 1 }) {
    const mat = createCharacterMaterial({ additive: true });
    mat.uniforms.map.value = actor.material.uniforms.map.value;
    mat.uniforms.uvRect.value.copy(actor.uvRect);
    mat.uniforms.flip.value = actor.flip ? 1 : 0;
    mat.uniforms.tint.value.set(color);
    mat.uniforms.emissive.value = emissive;
    const mesh = new THREE.Mesh(sharedGeometry(), mat);
    mesh.position.copy(actor.group.position);
    mesh.rotation.y = actor.group.rotation.y;
    mesh.scale.setScalar(actor.scale * scale);
    mesh.renderOrder = 4;
    this.scene.add(mesh);
    let t = 0;
    return this.add({
      update: (dt) => {
        t += dt;
        mat.uniforms.opacity.value = alpha * (1 - t / duration);
        return t < duration;
      },
      dispose: () => {
        this.scene.remove(mesh);
        mat.dispose();
      }
    });
  }

  // ===== Hồn phách / huyết cầu bay về mục tiêu theo đường cong =====
  homing({ from, getTarget, color = '#22d3ee', count = 4, duration = 0.65, size = 0.55, onArrive = null }) {
    const items = [];
    for (let i = 0; i < count; i++) {
      const mat = new THREE.SpriteMaterial({
        map: radialTexture(), color: hdr(color, 2), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true
      });
      const s = new THREE.Sprite(mat);
      s.scale.set(size, size, 1);
      s.renderOrder = 18;
      this.scene.add(s);
      items.push({
        s,
        mat,
        delay: i * 0.05,
        ctrl: new THREE.Vector3(from.x + randRange(-2, 2), from.y + randRange(1.5, 3.5), from.z + randRange(-1.5, 1.5)),
        done: false
      });
    }
    const start = from.clone();
    let t = 0;
    let arrived = 0;
    const tmp = new THREE.Vector3();
    return this.add({
      update: (dt) => {
        t += dt;
        const target = getTarget();
        items.forEach((it) => {
          if (it.done) return;
          const k = clamp((t - it.delay) / duration, 0, 1);
          const e = k * k * (3 - 2 * k);
          const u = 1 - e;
          tmp.set(
            u * u * start.x + 2 * u * e * it.ctrl.x + e * e * target.x,
            u * u * start.y + 2 * u * e * it.ctrl.y + e * e * target.y,
            u * u * start.z + 2 * u * e * it.ctrl.z + e * e * target.z
          );
          it.s.position.copy(tmp);
          this.sparks.emit(tmp.x, tmp.y, tmp.z, 0, 0.3, 0, color, { size: size * 0.5, sizeEnd: 0, life: 0.22, drag: 0 });
          if (k >= 1) {
            it.done = true;
            it.s.visible = false;
            arrived++;
            if (onArrive) onArrive(arrived === count);
          }
        });
        return arrived < count;
      },
      dispose: () => {
        items.forEach((it) => {
          this.scene.remove(it.s);
          it.mat.dispose();
        });
      }
    });
  }

  // ===== Hiệu ứng tổng hợp khi đòn mạnh chạm đất =====
  impact({ pos, color = '#38bdf8', radius = 2.4, sparks = 26, dust = 8, pillar = false, height = 6 }) {
    this.ring({ pos, from: 0.2, to: radius, color, duration: 0.42, width: 0.35 });
    this.ring({ pos, from: 0.1, to: radius * 0.6, color: '#ffffff', duration: 0.28, width: 0.2, intensity: 1.6 });
    this.glow({ pos: _a.set(pos.x, pos.y + 0.6, pos.z).clone(), size: radius * 0.8, color, duration: 0.22 });
    this.burst(_b.set(pos.x, pos.y + 0.3, pos.z).clone(), { count: sparks, color, colors: [color, '#ffffff'], speed: 9, up: 3, life: 0.5, gravity: 9, size: 0.22, flat: true });
    if (dust) this.dust(pos, { count: dust });
    if (pillar) this.pillar({ pos, radius: radius * 0.28, height, color, duration: 0.4, grow: 0.06, intensity: 1.1 });
  }

  colorOf(hex) {
    return _col.set(hex);
  }
}
