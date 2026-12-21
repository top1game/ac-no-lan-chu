// Renderer WebGL + hậu kỳ (bloom, tone mapping ACES) + 3 mức chất lượng đồ họa.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { QUALITY_PRESETS } from './constants.js';

const STORAGE_KEY = 'acno3d_quality';

export class Engine3D {
  constructor(container) {
    this.container = container;
    this.renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', stencil: false });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.domElement.className = 'g3d-canvas';
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(38, 1, 0.1, 900);
    this.width = 1;
    this.height = 1;
    this.pointScale = 600;
    this.bloomStrength = 0.85;
    this.listeners = new Set();
    this.userChoseQuality = Boolean(this.readSaved());
    this.quality = QUALITY_PRESETS[this.readSaved() || this.detectQuality()];
    this.renderer.shadowMap.enabled = this.quality.shadows;
    this.setupComposer();

    const resize = () => this.resize();
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(container);
    window.addEventListener('resize', resize);
    window.visualViewport?.addEventListener('resize', resize);
    this.resize();
  }

  readSaved() {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      return QUALITY_PRESETS[v] ? v : null;
    } catch {
      return null;
    }
  }

  detectQuality() {
    const coarse = window.matchMedia?.('(pointer: coarse)').matches;
    return coarse ? 'medium' : 'high';
  }

  onResize(fn) {
    this.listeners.add(fn);
  }

  setQuality(id, { remember = true } = {}) {
    if (!QUALITY_PRESETS[id]) return;
    this.quality = QUALITY_PRESETS[id];
    if (remember) {
      this.userChoseQuality = true;
      try { localStorage.setItem(STORAGE_KEY, id); } catch { /* bỏ qua */ }
    }
    this.renderer.shadowMap.enabled = this.quality.shadows;
    this.setupComposer();
    this.resize();
  }

  setupComposer() {
    if (this.composer) {
      this.composer.renderTarget1.dispose();
      this.composer.renderTarget2.dispose();
      this.bloom?.dispose();
    }
    this.composer = null;
    this.bloom = null;
    if (!this.quality.bloom) return;
    const rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: this.quality.msaa });
    this.composer = new EffectComposer(this.renderer, rt);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    // Ngưỡng cao + bán kính nhỏ: chỉ phần thật sáng mới tỏa, tránh phủ trắng khi nhiều chiêu chồng nhau.
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), this.bloomStrength, 0.4, 0.92);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
  }

  setAtmosphere({ exposure = 1, bloom = 0.85 }) {
    this.renderer.toneMappingExposure = exposure;
    this.bloomStrength = bloom * 0.65;
    if (this.bloom) this.bloom.strength = this.bloomStrength;
  }

  resize() {
    const w = Math.max(1, this.container.clientWidth || window.innerWidth);
    const h = Math.max(1, this.container.clientHeight || window.innerHeight);
    const pr = Math.min(window.devicePixelRatio || 1, this.quality.pixelRatio);
    this.width = w;
    this.height = h;
    this.pixelRatio = pr;
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    if (this.composer) {
      this.composer.setPixelRatio(pr);
      this.composer.setSize(w, h);
    }
    this.pointScale = (h * pr) / (2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov) / 2));
    this.listeners.forEach((fn) => fn(this));
  }

  render() {
    if (this.composer) this.composer.render();
    else this.renderer.render(this.scene, this.camera);
  }
}
