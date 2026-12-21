// Hào quang tu tiên theo 9 đại cảnh giới, gắn quanh Thẩm Dục.
// 0 Đoán Thể: chưa có hào quang • 1 Ngưng Khí: lửa khí • 2 Thông Mạch: thêm lõi sáng
// 3 Khí Hải: pháp trận dưới chân + vầng sau đầu • 4 Nguyên Đan: kim đan bay quanh • 5 Nguyên Thần: pháp tướng sau lưng
// 6 Pháp Tướng: pháp tướng lớn hơn • 7 Thông Thiên: sét quanh thân • 8 Bán Thần: thần quang vàng.
import * as THREE from 'three';
import { createFlameMaterial, createCharacterMaterial } from './shaders.js';
import { radialTexture, raysTexture } from './textures.js';
import { sharedGeometry } from './Actor3D.js';
import { MAJOR_REALMS } from '../data/realms.js';
import { damp, randRange } from './constants.js';

const flameGeo = new THREE.PlaneGeometry(1, 1);
flameGeo.translate(0, 0.5, 0);

function hdr(c, k) {
  return new THREE.Color(c).multiplyScalar(k);
}

export class AuraRig {
  constructor(engine, vfx, hero) {
    this.engine = engine;
    this.vfx = vfx;
    this.hero = hero;
    this.scene = engine.scene;
    this.realm = -1;
    this.color = '#94a3b8';
    this.swordColor = '#38bdf8';
    this.time = 0;
    this.kick = 0;
    this.charge = 0;
    this.moteAcc = 0;
    this.boltAcc = 0;

    this.groundMat = new THREE.MeshBasicMaterial({ map: radialTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    this.ground = new THREE.Mesh(vfx.groundGeo, this.groundMat);
    this.ground.renderOrder = 6;
    this.scene.add(this.ground);

    const sig = vfx.createSigilMesh({ color: '#38bdf8', intensity: 1.2 });
    this.sigil = sig.mesh;
    this.sigilMat = sig.mat;
    this.scene.add(this.sigil);

    this.flameBackMat = createFlameMaterial();
    this.flameBack = new THREE.Mesh(flameGeo, this.flameBackMat);
    this.flameBack.renderOrder = 3;
    this.scene.add(this.flameBack);
    this.flameCoreMat = createFlameMaterial();
    this.flameCore = new THREE.Mesh(flameGeo, this.flameCoreMat);
    this.flameCore.renderOrder = 8;
    this.scene.add(this.flameCore);

    const halo = vfx.createSigilMesh({ color: '#38bdf8', intensity: 1.1, vertical: true });
    this.halo = halo.mesh;
    this.haloMat = halo.mat;
    this.haloHolder = new THREE.Group();
    this.haloHolder.add(this.halo);
    this.scene.add(this.haloHolder);

    this.kimDan = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTexture(), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true }));
    this.kimDan.scale.set(0.55, 0.55, 1);
    this.kimDan.renderOrder = 18;
    this.scene.add(this.kimDan);

    this.avatarMat = createCharacterMaterial({ additive: true });
    this.avatar = new THREE.Mesh(sharedGeometry(), this.avatarMat);
    this.avatar.renderOrder = 2;
    this.scene.add(this.avatar);

    this.rays = new THREE.Sprite(new THREE.SpriteMaterial({ map: raysTexture(), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true }));
    this.rays.renderOrder = 1;
    this.scene.add(this.rays);

    this.swords = [];
    this.swordCount = 0;

    this.light = new THREE.PointLight(0x38bdf8, 0, 7.5, 2);
    this.scene.add(this.light);
    this.lightEnabled = true;

    this.setRealm(0, 1);
  }

  setLightEnabled(on) {
    this.lightEnabled = on;
    this.light.visible = on;
  }

  setSwordColor(hex) {
    this.swordColor = hex;
    this.swords.forEach((s) => s.setColor(hex));
  }

  setRealm(r, swordCount) {
    const realm = Math.max(0, Math.min(8, r));
    this.realm = realm;
    this.color = realm === 0 ? '#94a3b8' : MAJOR_REALMS[realm].color;
    const col = this.color;
    this.groundMat.color.copy(hdr(col, realm === 0 ? 0.35 : 1.2));
    this.sigilMat.color.copy(hdr(col, 1.25));
    this.haloMat.color.copy(hdr(col, 1.15));
    this.flameBackMat.uniforms.color.value.copy(hdr(col, 1));
    // Lõi lửa chỉ sáng hơn màu cảnh giới một chút để không phủ trắng nhân vật.
    const core = new THREE.Color(col).lerp(new THREE.Color(realm >= 8 ? '#fff7c2' : '#ffffff'), 0.45);
    this.flameBackMat.uniforms.core.value.copy(core);
    this.flameCoreMat.uniforms.color.value.copy(hdr(col, 0.8));
    this.flameCoreMat.uniforms.core.value.copy(core);
    this.kimDan.material.color.copy(hdr(realm >= 8 ? '#fff3b0' : '#fde047', 2.2));
    this.avatarMat.uniforms.tint.value.copy(hdr(col, 1));
    this.avatarMat.uniforms.emissive.value = 0.6;
    this.rays.material.color.copy(hdr('#fde68a', 1.1));
    this.light.color.set(col);
    this.setSwordCount(swordCount);
  }

  setSwordCount(n) {
    const count = Math.max(0, Math.min(9, n || 0));
    while (this.swords.length < count) {
      this.swords.push(this.vfx.createBlade({ color: this.swordColor, length: 0.62, glow: false }));
    }
    this.swords.forEach((s, i) => { s.group.visible = i < count; });
    this.swordCount = count;
  }

  // Xung lực khi ra đòn: hào quang bùng sáng ngắn.
  pulse(amount = 0.6) {
    this.kick = Math.min(1.5, this.kick + amount);
  }

  update(dt, { pos, supportY, facing, charging, stealth, cameraYaw, visible }) {
    this.time += dt;
    const t = this.time;
    const r = this.realm;
    this.kick = Math.max(0, this.kick - dt * 3);
    this.charge = damp(this.charge, charging ? 1 : 0, 6, dt);
    const ch = this.charge;
    const alphaMul = (stealth ? 0.22 : 1) * (visible ? 1 : 0);
    const camBackX = Math.sin(cameraYaw);
    const camBackZ = Math.cos(cameraYaw);

    // Ánh sáng dưới chân
    const groundScale = (r === 0 ? 0.9 : 1.1 + r * 0.12) * (1 + ch * 0.5 + Math.sin(t * 4) * 0.04);
    this.ground.position.set(pos.x, supportY + 0.04, pos.z);
    this.ground.scale.set(groundScale, 1, groundScale * 0.8);
    this.groundMat.opacity = (r === 0 ? 0.25 + ch * 0.5 : Math.min(0.95, 0.45 + r * 0.06) + ch * 0.3) * alphaMul;

    // Pháp trận dưới chân từ Khí Hải, hoặc khi tụ khí ở cảnh giới thấp
    const showSigil = r >= 3 || ch > 0.05;
    this.sigil.visible = showSigil;
    if (showSigil) {
      const s = (r >= 3 ? 1.25 + (r - 3) * 0.12 : 1.0) * (1 + ch * 0.45);
      this.sigil.position.set(pos.x, supportY + 0.05, pos.z);
      this.sigil.scale.set(s, 1, s * 0.85);
      this.sigil.rotation.y += dt * (0.5 + ch * 2.8);
      this.sigilMat.opacity = (r >= 3 ? 0.55 + ch * 0.4 : ch * 0.7) * alphaMul;
    }

    // Lửa khí sau lưng
    const showFlame = r >= 1 || ch > 0.05;
    this.flameBack.visible = showFlame;
    if (showFlame) {
      const base = r >= 1 ? 0.85 + r * 0.09 : 0.75;
      const sc = base * (1 + ch * 0.4 + this.kick * 0.15);
      this.flameBack.position.set(pos.x - camBackX * 0.18, pos.y - 0.1, pos.z - camBackZ * 0.18);
      this.flameBack.rotation.y = cameraYaw;
      this.flameBack.scale.set(2.5 * sc, 3.3 * sc * (1 + Math.sin(t * 7) * 0.03), 1);
      this.flameBackMat.uniforms.time.value = t;
      this.flameBackMat.uniforms.speed.value = 0.8 + ch * 1.4 + r * 0.05;
      this.flameBackMat.uniforms.intensity.value = ((r >= 1 ? 0.3 + r * 0.05 : 0.18) + ch * 0.4 + this.kick * 0.25) * alphaMul;
    }
    const showCore = r >= 2 || ch > 0.3;
    this.flameCore.visible = showCore;
    if (showCore) {
      const sc = (0.75 + r * 0.05) * (1 + ch * 0.3);
      this.flameCore.position.set(pos.x + camBackX * 0.14, pos.y - 0.05, pos.z + camBackZ * 0.14);
      this.flameCore.rotation.y = cameraYaw;
      this.flameCore.scale.set(1.5 * sc, 2.4 * sc, 1);
      this.flameCoreMat.uniforms.time.value = t * 1.3 + 7;
      this.flameCoreMat.uniforms.speed.value = 1.2 + ch;
      this.flameCoreMat.uniforms.intensity.value = (0.05 + r * 0.01 + ch * 0.1) * alphaMul;
    }

    // Vầng pháp luân sau đầu từ Khí Hải
    this.haloHolder.visible = r >= 3;
    if (r >= 3) {
      this.haloHolder.position.set(pos.x - camBackX * 0.3, pos.y + 1.85, pos.z - camBackZ * 0.3);
      this.haloHolder.rotation.y = cameraYaw;
      const hs = (0.85 + (r - 3) * 0.1) * (1 + Math.sin(t * 2.4) * 0.04 + ch * 0.2);
      this.halo.scale.set(hs * 1.6, hs * 1.6, 1);
      this.halo.rotation.z += dt * (0.7 + ch * 2);
      this.haloMat.opacity = (0.55 + this.kick * 0.3) * alphaMul;
    }

    // Kim đan bay quanh từ Nguyên Đan
    this.kimDan.visible = r >= 4 && alphaMul > 0;
    if (r >= 4) {
      const a = t * 3.2;
      const kx = pos.x + Math.cos(a) * 1.05;
      const ky = pos.y + 1.15 + Math.sin(a * 2) * 0.25;
      const kz = pos.z + Math.sin(a) * 0.8;
      this.kimDan.position.set(kx, ky, kz);
      this.kimDan.material.opacity = alphaMul;
      if (Math.random() < 0.6) {
        this.vfx.sparks.emit(kx, ky, kz, 0, 0.2, 0, r >= 8 ? '#fff3b0' : '#fde047', { size: 0.22, sizeEnd: 0, life: 0.3, drag: 0 });
      }
    }

    // Pháp tướng sau lưng từ Nguyên Thần
    this.avatar.visible = r >= 5 && alphaMul > 0;
    if (r >= 5) {
      const hero = this.hero;
      this.avatarMat.uniforms.map.value = hero.material.uniforms.map.value;
      this.avatarMat.uniforms.uvRect.value.copy(hero.uvRect);
      this.avatarMat.uniforms.flip.value = hero.flip ? 1 : 0;
      const scale = (r >= 6 ? 1.95 : 1.7) * (1 + ch * 0.12);
      this.avatar.scale.setScalar(scale);
      this.avatar.position.set(pos.x - facing * 0.3 - camBackX * 0.6, pos.y - 0.35, pos.z - camBackZ * 0.6);
      this.avatar.rotation.y = cameraYaw;
      this.avatarMat.uniforms.opacity.value = Math.min(0.34, 0.18 + (r - 5) * 0.05 + ch * 0.1) * alphaMul * (0.85 + Math.sin(t * 2) * 0.15);
    }

    // Thần quang Bán Thần
    this.rays.visible = r >= 8 && alphaMul > 0;
    if (r >= 8) {
      this.rays.position.set(pos.x - camBackX * 0.8, pos.y + 1.3, pos.z - camBackZ * 0.8);
      const rs = 5.2 * (1 + Math.sin(t * 1.5) * 0.05 + ch * 0.2);
      this.rays.scale.set(rs, rs, 1);
      this.rays.material.rotation += dt * 0.25;
      this.rays.material.opacity = 0.55 * alphaMul;
    }

    // Phi kiếm bay quanh người
    const n = this.swordCount;
    for (let i = 0; i < n; i++) {
      const s = this.swords[i];
      s.group.visible = alphaMul > 0;
      const a = t * (1.4 + ch * 2.2) + (i / n) * Math.PI * 2;
      const R = 1.1 + (n > 5 ? 0.25 : 0) + ch * 0.35;
      const x = pos.x + Math.cos(a) * R;
      const y = pos.y + 1.25 + Math.sin(a * 2 + i) * 0.14;
      const z = pos.z + Math.sin(a) * R * 0.78;
      s.group.position.set(x, y, z);
      s.group.lookAt(pos.x + Math.cos(a + 0.4) * R, y, pos.z + Math.sin(a + 0.4) * R * 0.78);
    }

    // Hạt linh khí bay lên & tụ khí
    const rate = (r === 0 ? 0 : 3 + r * 2.4) * (stealth ? 0.2 : 1) + ch * 26;
    this.moteAcc += rate * dt;
    while (this.moteAcc >= 1) {
      this.moteAcc -= 1;
      const a = Math.random() * Math.PI * 2;
      const rr = randRange(0.2, 0.9);
      this.vfx.sparks.emit(
        pos.x + Math.cos(a) * rr, pos.y + randRange(0, 0.6), pos.z + Math.sin(a) * rr * 0.7,
        randRange(-0.2, 0.2), randRange(1.4, 3.2) * (1 + ch), randRange(-0.2, 0.2),
        Math.random() < 0.3 ? '#ffffff' : this.color,
        { size: randRange(0.12, 0.24), sizeEnd: 0, life: randRange(0.6, 1.0), drag: 0.8 }
      );
    }
    if (ch > 0.3 && Math.random() < ch * 0.5) {
      this.vfx.converge(pos, { count: 2, radius: 2.8, color: this.color, life: 0.42, height: 1.1 });
    }

    // Sét Thông Thiên / Bán Thần
    if (r >= 7 && alphaMul > 0) {
      this.boltAcc += dt * (2.2 + ch * 6);
      if (this.boltAcc >= 1) {
        this.boltAcc = 0;
        const a = Math.random() * Math.PI * 2;
        const from = new THREE.Vector3(pos.x + Math.cos(a) * 0.5, pos.y + randRange(0.6, 2.0), pos.z + Math.sin(a) * 0.4);
        const to = new THREE.Vector3(pos.x + Math.cos(a) * randRange(1.0, 1.8), pos.y + randRange(0, 2.4), pos.z + Math.sin(a) * 1.2);
        this.vfx.lightning({ from, to, color: r >= 8 ? '#fde047' : '#67e8f9', duration: 0.12, width: 0.05, jag: 0.25, segments: 6 });
      }
    }

    // Đèn hào quang chiếu xuống mặt đất
    if (this.lightEnabled) {
      this.light.position.set(pos.x, pos.y + 1.2, pos.z + 0.4);
      this.light.intensity = ((r === 0 ? 0 : 2 + r * 1.0) + ch * 7 + this.kick * 4) * (stealth ? 0.2 : 1);
    }
  }

  dispose() {
    [this.ground, this.sigil, this.flameBack, this.flameCore, this.haloHolder, this.kimDan, this.avatar, this.rays, this.light].forEach((o) => this.scene.remove(o));
    this.swords.forEach((s) => s.dispose());
    [this.groundMat, this.sigilMat, this.flameBackMat, this.flameCoreMat, this.haloMat, this.kimDan.material, this.avatarMat, this.rays.material].forEach((m) => m.dispose());
  }
}
