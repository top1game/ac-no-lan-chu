// Nhân vật sprite đứng trong không gian 3D (billboard trục Y), có animation, bóng đổ, squash & stretch, nháy trúng đòn và tan biến.
import * as THREE from 'three';
import { ANIMS, SHEET, clamp, damp } from './constants.js';
import { createCharacterMaterial } from './shaders.js';
import { frameUvRect } from './SheetLibrary.js';
import { radialTexture } from './textures.js';

let planeGeo = null;
let shadowGeo = null;
let shadowMat = null;

export function sharedGeometry() {
  if (!planeGeo) {
    planeGeo = new THREE.PlaneGeometry(SHEET.planeSize, SHEET.planeSize);
    planeGeo.translate(0, SHEET.planeSize / 2 - SHEET.feetFromBottom, 0);
    shadowGeo = new THREE.PlaneGeometry(1, 1);
    shadowGeo.rotateX(-Math.PI / 2);
    shadowMat = new THREE.MeshBasicMaterial({
      map: radialTexture(),
      color: 0x000000,
      transparent: true,
      opacity: 0.55,
      depthWrite: false
    });
  }
  return planeGeo;
}

export class Actor3D {
  constructor(scene, handle, { scale = 1, shadow = true, additive = false } = {}) {
    this.scene = scene;
    this.scale = scale;
    this.group = new THREE.Group();
    this.pivot = new THREE.Group();
    this.material = createCharacterMaterial({ additive });
    this.mesh = new THREE.Mesh(sharedGeometry(), this.material);
    this.mesh.scale.setScalar(scale);
    this.mesh.renderOrder = additive ? 5 : 0;
    this.pivot.add(this.mesh);
    this.group.add(this.pivot);
    scene.add(this.group);

    this.shadow = null;
    if (shadow) {
      this.shadowMaterial = shadowMat.clone();
      this.shadow = new THREE.Mesh(shadowGeo, this.shadowMaterial);
      this.shadow.renderOrder = 1;
      scene.add(this.shadow);
    }

    this.uvRect = this.material.uniforms.uvRect.value;
    this.anim = 'idle';
    this.animTime = 0;
    this.frame = 0;
    this.playing = true;
    this.flip = false;
    this.flash = 0;
    this.flashColor = this.material.uniforms.flashColor.value;
    this.squash = 1;
    this.squashVel = 0;
    this.lean = 0;
    this.visible = true;
    this.handle = null;
    this._onSwap = (tex) => { this.material.uniforms.map.value = tex; };
    this.setHandle(handle);
    this.setFrame(0);
  }

  setHandle(handle) {
    if (this.handle === handle) return;
    if (this.handle) this.handle.listeners.delete(this._onSwap);
    this.handle = handle;
    if (handle) {
      handle.listeners.add(this._onSwap);
      this.material.uniforms.map.value = handle.texture;
    }
  }

  setFrame(i) {
    this.frame = i;
    frameUvRect(i, this.uvRect);
  }

  // Giống Phaser play(key, ignoreIfPlaying): không phát lại nếu đang chạy cùng animation.
  play(name, ignoreIfPlaying = true) {
    if (!ANIMS[name]) return;
    if (ignoreIfPlaying && this.anim === name && this.playing) return;
    this.anim = name;
    this.animTime = 0;
    this.playing = true;
    this.setFrame(ANIMS[name].start);
  }

  get currentAnim() {
    return this.anim;
  }

  hit(color = 0xffffff, amount = 1) {
    this.flashColor.set(color);
    this.flash = amount;
  }

  land(strength = 1) {
    this.squash = 1 - 0.2 * clamp(strength, 0, 1.4);
  }

  stretch() {
    this.squash = 1.14;
  }

  setOpacity(v) {
    this.material.uniforms.opacity.value = v;
    this.material.transparent = v < 0.999 || this.material.blending === THREE.AdditiveBlending;
    this.material.depthWrite = !this.material.transparent;
  }

  setTint(color) {
    this.material.uniforms.tint.value.set(color);
  }

  setVisible(v) {
    this.visible = v;
    this.group.visible = v;
    if (this.shadow) this.shadow.visible = v;
  }

  update(dt, camera, position, { supportY = 0, velX = 0, speedRef = 8 } = {}) {
    const a = ANIMS[this.anim];
    if (this.playing && a) {
      this.animTime += dt;
      const count = a.end - a.start + 1;
      let idx = Math.floor(this.animTime * a.fps);
      if (idx >= count) {
        if (a.loop) idx %= count;
        else {
          idx = count - 1;
          this.playing = false;
        }
      }
      const f = a.start + idx;
      if (f !== this.frame) this.setFrame(f);
    }

    this.group.position.copy(position);
    this.group.rotation.y = Math.atan2(camera.position.x - position.x, camera.position.z - position.z);
    this.material.uniforms.flip.value = this.flip ? 1 : 0;

    // Squash & stretch dạng lò xo + nghiêng người theo hướng chạy
    const k = 140;
    const c = 14;
    this.squashVel += (-(this.squash - 1) * k - this.squashVel * c) * dt;
    this.squash += this.squashVel * dt;
    const sy = clamp(this.squash, 0.7, 1.3);
    this.pivot.scale.set(1 + (1 - sy) * 0.6, sy, 1);
    this.lean = damp(this.lean, -clamp(velX / speedRef, -1, 1) * 0.07, 10, dt);
    this.pivot.rotation.z = this.lean;

    if (this.flash > 0) {
      this.flash = Math.max(0, this.flash - dt * 9);
    }
    this.material.uniforms.flashAmount.value = this.flash;

    if (this.shadow) {
      const height = Math.max(0, position.y - supportY);
      const s = this.scale * 1.25 * (1 - clamp(height / 7, 0, 0.55));
      this.shadow.position.set(position.x, supportY + 0.03, position.z);
      this.shadow.scale.set(s, 1, s * 0.62);
      this.shadowMaterial.opacity = 0.55 * (1 - clamp(height / 8, 0, 0.7)) * this.material.uniforms.opacity.value;
    }
  }

  dispose() {
    if (this.handle) this.handle.listeners.delete(this._onSwap);
    this.scene.remove(this.group);
    this.material.dispose();
    if (this.shadow) {
      this.scene.remove(this.shadow);
      this.shadowMaterial.dispose();
    }
  }
}
