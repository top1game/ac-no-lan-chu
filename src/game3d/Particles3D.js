// Hệ hạt dùng chung (một draw call), tái sử dụng bộ nhớ cố định để FPS ổn định khi đông hiệu ứng.
import * as THREE from 'three';
import { createParticleMaterial } from './shaders.js';

const tmpColor = new THREE.Color();

export class ParticleSystem {
  constructor(scene, texture, { capacity = 3000, additive = true, renderOrder = 10 } = {}) {
    this.capacity = capacity;
    this.count = 0;
    this.pos = new Float32Array(capacity * 3);
    this.vel = new Float32Array(capacity * 3);
    this.col = new Float32Array(capacity * 4);
    this.rgba = new Float32Array(capacity * 4);
    this.sizes = new Float32Array(capacity);
    this.size0 = new Float32Array(capacity);
    this.size1 = new Float32Array(capacity);
    this.life = new Float32Array(capacity);
    this.maxLife = new Float32Array(capacity);
    this.drag = new Float32Array(capacity);
    this.gravity = new Float32Array(capacity);
    this.swirl = new Float32Array(capacity);

    const geo = new THREE.BufferGeometry();
    this.posAttr = new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage);
    this.colAttr = new THREE.BufferAttribute(this.rgba, 4).setUsage(THREE.DynamicDrawUsage);
    this.sizeAttr = new THREE.BufferAttribute(this.sizes, 1).setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('position', this.posAttr);
    geo.setAttribute('pcolor', this.colAttr);
    geo.setAttribute('size', this.sizeAttr);
    geo.setDrawRange(0, 0);
    this.material = createParticleMaterial(texture, { additive });
    this.points = new THREE.Points(geo, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = renderOrder;
    scene.add(this.points);
    this.emitScale = 1;
  }

  setViewportScale(heightPx, fovDeg) {
    this.material.uniforms.scale.value = heightPx / (2 * Math.tan(THREE.MathUtils.degToRad(fovDeg) / 2));
  }

  emit(x, y, z, vx, vy, vz, color, { alpha = 1, size = 0.3, sizeEnd = 0, life = 0.6, drag = 1.5, gravity = 0, swirl = 0 } = {}) {
    if (this.count >= this.capacity) return;
    const i = this.count++;
    const i3 = i * 3;
    const i4 = i * 4;
    this.pos[i3] = x; this.pos[i3 + 1] = y; this.pos[i3 + 2] = z;
    this.vel[i3] = vx; this.vel[i3 + 1] = vy; this.vel[i3 + 2] = vz;
    tmpColor.set(color);
    this.col[i4] = tmpColor.r; this.col[i4 + 1] = tmpColor.g; this.col[i4 + 2] = tmpColor.b; this.col[i4 + 3] = alpha;
    this.size0[i] = size;
    this.size1[i] = sizeEnd;
    this.life[i] = life;
    this.maxLife[i] = life;
    this.drag[i] = drag;
    this.gravity[i] = gravity;
    this.swirl[i] = swirl;
  }

  copyFrom(dst, src) {
    const d3 = dst * 3; const s3 = src * 3; const d4 = dst * 4; const s4 = src * 4;
    this.pos[d3] = this.pos[s3]; this.pos[d3 + 1] = this.pos[s3 + 1]; this.pos[d3 + 2] = this.pos[s3 + 2];
    this.vel[d3] = this.vel[s3]; this.vel[d3 + 1] = this.vel[s3 + 1]; this.vel[d3 + 2] = this.vel[s3 + 2];
    this.col[d4] = this.col[s4]; this.col[d4 + 1] = this.col[s4 + 1]; this.col[d4 + 2] = this.col[s4 + 2]; this.col[d4 + 3] = this.col[s4 + 3];
    this.size0[dst] = this.size0[src]; this.size1[dst] = this.size1[src];
    this.life[dst] = this.life[src]; this.maxLife[dst] = this.maxLife[src];
    this.drag[dst] = this.drag[src]; this.gravity[dst] = this.gravity[src]; this.swirl[dst] = this.swirl[src];
  }

  update(dt) {
    let i = 0;
    while (i < this.count) {
      this.life[i] -= dt;
      if (this.life[i] <= 0) {
        this.count--;
        if (i !== this.count) this.copyFrom(i, this.count);
        continue;
      }
      const i3 = i * 3;
      const k = Math.exp(-this.drag[i] * dt);
      let vx = this.vel[i3] * k;
      let vy = this.vel[i3 + 1] * k - this.gravity[i] * dt;
      let vz = this.vel[i3 + 2] * k;
      if (this.swirl[i] !== 0) {
        const s = this.swirl[i] * dt;
        const nx = vx * Math.cos(s) - vz * Math.sin(s);
        vz = vx * Math.sin(s) + vz * Math.cos(s);
        vx = nx;
      }
      this.vel[i3] = vx; this.vel[i3 + 1] = vy; this.vel[i3 + 2] = vz;
      this.pos[i3] += vx * dt;
      this.pos[i3 + 1] += vy * dt;
      this.pos[i3 + 2] += vz * dt;
      const t = 1 - this.life[i] / this.maxLife[i];
      const fade = Math.min(1, t * 8) * (1 - t * t);
      const i4 = i * 4;
      this.rgba[i4] = this.col[i4];
      this.rgba[i4 + 1] = this.col[i4 + 1];
      this.rgba[i4 + 2] = this.col[i4 + 2];
      this.rgba[i4 + 3] = this.col[i4 + 3] * fade;
      this.sizes[i] = this.size0[i] + (this.size1[i] - this.size0[i]) * t;
      i++;
    }
    const geo = this.points.geometry;
    geo.setDrawRange(0, this.count);
    this.posAttr.needsUpdate = true;
    this.colAttr.needsUpdate = true;
    this.sizeAttr.needsUpdate = true;
  }

  clear() {
    this.count = 0;
    this.points.geometry.setDrawRange(0, 0);
  }
}
