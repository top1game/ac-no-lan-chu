// Đạo cụ có tương tác: cổng dịch chuyển (tam quan + xoáy không gian), bảo rương, gà phòng bếp.
import * as THREE from 'three';
import { createPortalMaterial } from './shaders.js';
import { roofGeometry } from './World3D.js';
import { roofTileTexture } from './textures.js';
import { clamp, easeOutCubic, randRange } from './constants.js';

const G = {
  box: new THREE.BoxGeometry(1, 1, 1),
  cyl: new THREE.CylinderGeometry(1, 1, 1, 14),
  plane: new THREE.PlaneGeometry(1, 1),
  torus: new THREE.TorusGeometry(1, 0.045, 10, 64),
  sphere: new THREE.SphereGeometry(1, 14, 10),
  cone: new THREE.ConeGeometry(1, 1, 8),
  lid: new THREE.CylinderGeometry(1, 1, 1, 14, 1, false, 0, Math.PI)
};
const portalRoof = roofGeometry(4.4, 1.0, 0.55, 0.35, 0.3, 14);

function hdr(c, k) {
  return new THREE.Color(c).multiplyScalar(k);
}

function mesh(geo, mat, x, y, z, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.scale.set(sx, sy, sz);
  m.castShadow = true;
  return m;
}

// ===== Cổng tam quan + xoáy dịch chuyển =====
export function createPortal(scene, vfx, { x, z, color, unlocked, style, withLight }) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  const mats = [];
  const lam = (c, extra = {}) => {
    const m = new THREE.MeshLambertMaterial({ color: c, ...extra });
    mats.push(m);
    return m;
  };
  const stone = lam(style.stone);
  const wood = lam(style.wood);
  const roofMat = lam(style.roof, { map: roofTileTexture(), side: THREE.DoubleSide });
  const trimMat = new THREE.MeshBasicMaterial({ color: hdr(style.trim, 1.6) });
  mats.push(trimMat);

  group.add(mesh(G.box, stone, 0, 0.12, 0, 4.6, 0.24, 1.6));
  [-1.65, 1.65].forEach((px) => {
    group.add(mesh(G.box, stone, px, 0.35, 0, 0.75, 0.5, 0.75));
    group.add(mesh(G.cyl, wood, px, 2.3, 0, 0.24, 4.0, 0.24));
    group.add(mesh(G.box, trimMat, px, 3.2, 0, 0.5, 0.08, 0.5));
  });
  group.add(mesh(G.box, wood, 0, 4.15, 0, 4.4, 0.32, 0.45));
  group.add(mesh(G.box, wood, 0, 3.5, 0, 3.6, 0.2, 0.35));
  group.add(mesh(G.box, trimMat, 0, 3.82, 0.2, 1.2, 0.42, 0.04));
  const roof = new THREE.Mesh(portalRoof, roofMat);
  roof.position.set(0, 4.3, 0);
  roof.castShadow = true;
  group.add(roof);

  const vortexMat = createPortalMaterial();
  mats.push(vortexMat);
  const vortex = new THREE.Mesh(G.plane, vortexMat);
  vortex.position.set(0, 1.85, 0.05);
  vortex.scale.set(2.6, 3.3, 1);
  vortex.renderOrder = 9;
  group.add(vortex);

  const ringMat = new THREE.MeshBasicMaterial({ color: hdr(color, 2), transparent: true, opacity: 0.9 });
  mats.push(ringMat);
  const ring = new THREE.Mesh(G.torus, ringMat);
  ring.position.set(0, 1.85, 0.06);
  ring.scale.set(1.32, 1.68, 1.32);
  group.add(ring);

  let light = null;
  if (withLight) {
    light = new THREE.PointLight(color, 8, 9, 2);
    light.position.set(0, 1.9, 1.2);
    group.add(light);
  }
  scene.add(group);

  const state = { unlocked, color, time: Math.random() * 10, acc: 0 };
  const apply = () => {
    const c = new THREE.Color(state.color);
    vortexMat.uniforms.color.value.copy(c);
    vortexMat.uniforms.color2.value.copy(c.clone().lerp(new THREE.Color('#ffffff'), 0.55));
    vortexMat.uniforms.opacity.value = state.unlocked ? 1 : 0.35;
    vortexMat.uniforms.spin.value = state.unlocked ? 0.35 : 0.08;
    ringMat.color.copy(hdr(state.color, state.unlocked ? 1.6 : 0.8));
    if (light) {
      light.color.set(state.color);
      light.intensity = state.unlocked ? 9 : 2.5;
    }
  };
  apply();

  return {
    group,
    center: new THREE.Vector3(x, 1.85, z),
    setUnlocked(on, newColor) {
      state.unlocked = on;
      if (newColor) state.color = newColor;
      apply();
      if (on) {
        vfx.burst(this.center, { count: 40, colors: [state.color, '#ffffff'], speed: 6, life: 0.8, size: 0.3 });
        vfx.ring({ pos: new THREE.Vector3(x, 0, z), from: 0.3, to: 4, color: state.color, duration: 0.6 });
      }
    },
    update(dt) {
      state.time += dt;
      vortexMat.uniforms.time.value = state.time;
      const pulse = 1 + Math.sin(state.time * (state.unlocked ? 4 : 1.5)) * 0.03;
      ring.scale.set(1.32 * pulse, 1.68 * pulse, 1.32);
      ring.rotation.z += dt * (state.unlocked ? 0.6 : 0.1);
      state.acc += dt * (state.unlocked ? 22 : 5) * vfx.scale;
      while (state.acc >= 1) {
        state.acc -= 1;
        const a = Math.random() * Math.PI * 2;
        const r = randRange(1.1, 1.5);
        const px = x + Math.cos(a) * r;
        const py = 1.85 + Math.sin(a) * r * 1.25;
        vfx.sparks.emit(px, py, z + 0.1, (x - px) * 1.6, (1.85 - py) * 1.6, 0.3, Math.random() < 0.3 ? '#ffffff' : state.color,
          { size: 0.16, sizeEnd: 0, life: 0.6, drag: 0.5, swirl: 2.5 });
      }
    },
    dispose() {
      scene.remove(group);
      mats.forEach((m) => m.dispose());
    }
  };
}

// ===== Bảo rương =====
export function createChest(scene, vfx, { revealed }) {
  const group = new THREE.Group();
  const wood = new THREE.MeshLambertMaterial({ color: '#6b3a1c', transparent: true });
  const gold = new THREE.MeshLambertMaterial({ color: '#d9a03a', emissive: new THREE.Color('#7a4a10'), emissiveIntensity: 0.6, transparent: true });
  const lockMat = new THREE.MeshBasicMaterial({ color: hdr('#fde047', 2.4), transparent: true });
  const mats = [wood, gold, lockMat];
  group.add(mesh(G.box, wood, 0, 0.27, 0, 0.95, 0.54, 0.62));
  [-0.32, 0.32].forEach((bx) => group.add(mesh(G.box, gold, bx, 0.27, 0, 0.08, 0.56, 0.64)));
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.54, -0.31);
  const lid = new THREE.Mesh(G.lid, wood);
  lid.rotation.z = Math.PI / 2;
  lid.scale.set(0.31, 0.95, 0.31);
  lid.position.set(0, 0, 0.31);
  lid.castShadow = true;
  lidPivot.add(lid);
  const lidBand = new THREE.Mesh(G.lid, gold);
  lidBand.rotation.z = Math.PI / 2;
  lidBand.scale.set(0.325, 0.1, 0.325);
  lidBand.position.set(0, 0, 0.31);
  lidPivot.add(lidBand);
  group.add(lidPivot);
  group.add(mesh(G.box, lockMat, 0, 0.46, 0.32, 0.14, 0.16, 0.04));
  scene.add(group);

  const state = { revealed, opening: false, t: 0, shimmer: 0 };
  const setAlpha = (a) => mats.forEach((m) => { m.opacity = a; m.depthWrite = a > 0.95; });
  setAlpha(revealed ? 1 : 0.3);

  return {
    group,
    get revealed() { return state.revealed; },
    setRevealed(on) {
      state.revealed = on;
      setAlpha(on ? 1 : 0.3);
    },
    open() {
      state.opening = true;
      state.t = 0;
    },
    get opening() { return state.opening; },
    update(dt) {
      if (state.opening) {
        state.t += dt;
        const k = clamp(state.t / 0.5, 0, 1);
        lidPivot.rotation.x = -1.9 * easeOutCubic(k);
        if (state.t > 0.45) setAlpha(Math.max(0, 1 - (state.t - 0.45) / 0.35));
        return state.t < 0.85;
      }
      state.shimmer += dt * (state.revealed ? 8 : 1.5);
      while (state.shimmer >= 1) {
        state.shimmer -= 1;
        const p = group.position;
        vfx.sparks.emit(p.x + randRange(-0.5, 0.5), p.y + randRange(0.2, 0.8), p.z + randRange(-0.3, 0.3), 0, 0.8, 0, '#fde047',
          { size: 0.14, sizeEnd: 0, life: 0.7, drag: 0.5, alpha: state.revealed ? 1 : 0.4 });
      }
      return true;
    },
    dispose() {
      scene.remove(group);
      mats.forEach((m) => m.dispose());
    }
  };
}

// ===== Gà phòng bếp (0.1 Điểm Giết Chóc) =====
export function createChicken(scene) {
  const group = new THREE.Group();
  const body = new THREE.Group();
  const white = new THREE.MeshLambertMaterial({ color: '#f5efe0' });
  const orange = new THREE.MeshLambertMaterial({ color: '#f59e0b' });
  const red = new THREE.MeshLambertMaterial({ color: '#dc2626' });
  const black = new THREE.MeshBasicMaterial({ color: '#111111' });
  const mats = [white, orange, red, black];
  body.add(mesh(G.sphere, white, 0, 0.32, 0, 0.3, 0.24, 0.22));
  body.add(mesh(G.sphere, white, 0.24, 0.52, 0, 0.14, 0.14, 0.13));
  body.add(mesh(G.cone, white, -0.3, 0.42, 0, 0.1, 0.22, 0.1));
  body.children[2].rotation.z = 0.9;
  const beak = mesh(G.cone, orange, 0.4, 0.5, 0, 0.05, 0.12, 0.05);
  beak.rotation.z = -Math.PI / 2;
  body.add(beak);
  body.add(mesh(G.box, red, 0.24, 0.66, 0, 0.12, 0.06, 0.04));
  body.add(mesh(G.sphere, black, 0.32, 0.55, 0.09, 0.022, 0.022, 0.022));
  body.add(mesh(G.sphere, black, 0.32, 0.55, -0.09, 0.022, 0.022, 0.022));
  const legs = [-0.06, 0.06].map((lz) => {
    const leg = mesh(G.cyl, orange, 0, 0.1, lz, 0.018, 0.2, 0.018);
    body.add(leg);
    return leg;
  });
  group.add(body);
  scene.add(group);
  let t = Math.random() * 10;
  return {
    group,
    update(dt, vx, vz) {
      t += dt;
      const speed = Math.hypot(vx, vz);
      if (speed > 0.05) group.rotation.y = Math.atan2(-vz, vx);
      body.position.y = Math.abs(Math.sin(t * 9)) * 0.05 * Math.min(1, speed);
      body.rotation.z = Math.sin(t * 4) * 0.08;
      legs[0].rotation.z = Math.sin(t * 14) * 0.5 * Math.min(1, speed);
      legs[1].rotation.z = -Math.sin(t * 14) * 0.5 * Math.min(1, speed);
    },
    dispose() {
      scene.remove(group);
      mats.forEach((m) => m.dispose());
    }
  };
}
