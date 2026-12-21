// Camera 3/4 bám theo Thẩm Dục: trễ mềm, nhìn trước theo hướng chạy, tự lùi khi đông địch,
// rung theo mức "trauma" giảm dần và các cảnh quay ngắn (hạ xuống khi vào màn, lao vào cổng, lực cận boss).
import * as THREE from 'three';
import { clamp, damp, easeInOutCubic, easeOutCubic } from './constants.js';

export class CameraRig {
  constructor(camera) {
    this.camera = camera;
    this.target = new THREE.Vector3();
    this.pos = new THREE.Vector3();
    this.look = new THREE.Vector3();
    this.trauma = 0;
    this.time = 0;
    this.zoom = 1;
    this.lookAhead = 0;
    this.cine = null;
    this.snapNext = true;
    this.baseFov = camera.fov;
  }

  addTrauma(amount) {
    this.trauma = clamp(this.trauma + amount, 0, 1);
  }

  // Tương thích shake(duration, intensity) của Phaser: 0.0025 nhẹ, 0.01 mạnh.
  shake(intensity) {
    this.addTrauma(clamp(intensity * 55, 0.05, 0.75));
  }

  offsetFor(aspect) {
    const dist = clamp(13.2 * Math.pow(1.6 / Math.max(0.4, aspect), 0.6), 11.5, 24);
    return { dist, height: dist * 0.43 };
  }

  snap() {
    this.snapNext = true;
  }

  playIntro(duration = 1.5) {
    this.cine = { type: 'intro', t: 0, duration };
  }

  playDive(point, duration = 0.7) {
    this.cine = { type: 'dive', t: 0, duration, point: point.clone(), from: this.camera.position.clone() };
  }

  focus(point, duration = 1.4, zoom = 0.75) {
    this.cine = { type: 'focus', t: 0, duration, point: point.clone(), zoom };
  }

  update(dt, heroPos, facing, { aspect = 1.6, crowd = 0, boss = false, dramatic = 0 } = {}) {
    this.time += dt;
    const { dist, height } = this.offsetFor(aspect);
    this.lookAhead = damp(this.lookAhead, facing * 1.5, 2.5, dt);
    const tx = heroPos.x + this.lookAhead;
    const ty = heroPos.y * 0.6 + 1.35;
    const tz = heroPos.z * 0.7;
    const targetZoom = 1 + clamp(crowd * 0.025, 0, 0.18) + (boss ? 0.08 : 0) - dramatic * 0.18;
    this.zoom = damp(this.zoom, targetZoom, 2, dt);

    if (this.snapNext) {
      this.target.set(tx, ty, tz);
    } else {
      this.target.x = damp(this.target.x, tx, 6, dt);
      this.target.y = damp(this.target.y, ty, 4, dt);
      this.target.z = damp(this.target.z, tz, 4.5, dt);
    }
    const desired = new THREE.Vector3(this.target.x, this.target.y + height * this.zoom, this.target.z + dist * this.zoom);
    let look = this.target.clone();

    if (this.cine) {
      const c = this.cine;
      c.t += dt;
      const k = clamp(c.t / c.duration, 0, 1);
      if (c.type === 'intro') {
        const e = easeInOutCubic(k);
        desired.y += (1 - e) * 11;
        desired.z += (1 - e) * 9;
        desired.x -= (1 - e) * 4;
      } else if (c.type === 'dive') {
        const e = easeInOutCubic(k);
        desired.lerpVectors(c.from, new THREE.Vector3(c.point.x, c.point.y + 0.4, c.point.z + 1.6), e);
        look = new THREE.Vector3().lerpVectors(this.target, c.point, e);
      } else if (c.type === 'focus') {
        const w = k < 0.25 ? easeOutCubic(k / 0.25) : k > 0.75 ? 1 - easeOutCubic((k - 0.75) / 0.25) : 1;
        const fp = new THREE.Vector3(c.point.x, c.point.y + 1.2, c.point.z);
        const fd = new THREE.Vector3(fp.x, fp.y + height * c.zoom * 0.8, fp.z + dist * c.zoom);
        desired.lerp(fd, w);
        look.lerp(fp, w);
      }
      if (k >= 1) this.cine = null;
    }

    if (this.snapNext) {
      this.pos.copy(desired);
      this.look.copy(look);
      this.snapNext = false;
    } else {
      const lambda = this.cine && this.cine.type === 'dive' ? 20 : 5.5;
      this.pos.x = damp(this.pos.x, desired.x, lambda, dt);
      this.pos.y = damp(this.pos.y, desired.y, lambda * 0.8, dt);
      this.pos.z = damp(this.pos.z, desired.z, lambda * 0.8, dt);
      this.look.x = damp(this.look.x, look.x, lambda * 1.2, dt);
      this.look.y = damp(this.look.y, look.y, lambda, dt);
      this.look.z = damp(this.look.z, look.z, lambda, dt);
    }

    // Rung camera: dùng tổng nhiều sóng sin lệch pha thay cho noise.
    const s = this.trauma * this.trauma;
    const t = this.time * 32;
    const ox = (Math.sin(t * 1.1) + Math.sin(t * 2.3 + 1.7) * 0.5) * 0.35 * s;
    const oy = (Math.sin(t * 1.3 + 3.1) + Math.sin(t * 2.9) * 0.5) * 0.3 * s;
    const roll = Math.sin(t * 0.9 + 0.5) * 0.035 * s;
    this.trauma = Math.max(0, this.trauma - dt * 1.8);

    this.camera.position.set(this.pos.x + ox, this.pos.y + oy, this.pos.z);
    this.camera.up.set(Math.sin(roll), Math.cos(roll), 0);
    this.camera.lookAt(this.look.x + ox * 0.3, this.look.y + oy * 0.3, this.look.z);
    const fovTarget = this.baseFov * (1 - dramatic * 0.06);
    this.camera.fov = damp(this.camera.fov, fovTarget, 4, dt);
    this.camera.updateProjectionMatrix();
  }
}
