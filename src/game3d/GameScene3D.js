// Scene chiến đấu 3D (HD-2D). Giữ nguyên giao diện hàm mà SystemUI và main.js đang gọi trên SideScrollScene
// (startAct, syncPlayerState, tryMeleeAttack, trySkill1..3, setPaused...), cùng công thức sát thương/hồi chiêu của bản 2D.
import * as THREE from 'three';
import { getRealmInfo, MAJOR_REALMS } from '../data/realms.js';
import { MASTERY_TIERS } from '../data/skills.js';
import { WEAPONS } from '../data/items.js';
import { STORY_ACTS, CHARACTER_PROFILES } from '../data/story.js';
import { soundEngine } from '../audio/soundEngine.js';
import { getHeroRealmStyle } from '../game/SpriteFactory.js';
import { ENEMY_VISUALS, NPC_VISUALS } from '../game/SideScrollScene.js';
import { computeEffectiveStats, computeMaxMp } from '../game/combatStats.js';
import { Engine3D } from './Engine3D.js';
import { SheetLibrary } from './SheetLibrary.js';
import { Actor3D } from './Actor3D.js';
import { Vfx3D } from './Vfx3D.js';
import { AuraRig } from './AuraRig.js';
import { World3D, styleForAct } from './World3D.js';
import { CameraRig } from './CameraRig.js';
import { Overlay3D, TouchJoystick } from './Overlay3D.js';
import { createPortal, createChest, createChicken } from './Props3D.js';
import { createBody, stepBody, supportAt } from './physics3D.js';
import { createFlameMaterial } from './shaders.js';
import { PX, WORLD, LEDGES, LEDGE_Z, QUALITY_ORDER, clamp, damp, randRange } from './constants.js';
import '../styles/game3d.css';

const W = WORLD.width;
const PORTAL_Z = -0.5;
const ENDLESS_TYPES = ['ma_van', 'son_tac_elite', 'than_lien', 'yeu_thu', 'boss_act5'];
const TIER_COLORS = ['#67e8f9', '#67e8f9', '#7dd3fc', '#fde047', '#c4b5fd', '#fde047'];
const flameGeo = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0);

const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _scr = { x: 0, y: 0, visible: false };

function isTyping(target) {
  const tag = target?.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || target?.isContentEditable;
}

function planarDist(a, b) {
  return Math.hypot(a.x - b.x, a.z - b.z);
}

export class GameScene3D {
  constructor(container, arenaEl, bridge) {
    this.bridge = bridge;
    this.engine = new Engine3D(container);
    this.overlay = new Overlay3D(arenaEl, this.engine);
    this.vfx = new Vfx3D(this.engine);
    this.world = new World3D(this.engine);
    this.cameraRig = new CameraRig(this.engine.camera);
    this.sheets = new SheetLibrary(this.engine.renderer);

    // ===== Trạng thái tương thích SideScrollScene =====
    this.playerState = null;
    this.currentAct = STORY_ACTS[0];
    this.waveIndex = 0;
    this.endlessWave = 0;
    this.isPaused = false;
    this.stageActive = false;
    this.hp = 120;
    this.maxHp = 120;
    this.mp = 100;
    this.maxMp = 100;
    this.facing = 1;
    this.aim = new THREE.Vector3(1, 0, 0);
    this.jumpsLeft = 1;
    this.attackAnimUntil = 0;
    this.nextMeleeAt = 0;
    this.meleeBufferedUntil = 0;
    this.comboStep = 0;
    this.comboResetAt = 0;
    this.isCharging = false;
    this.stealthActive = false;
    this.stealthEndTime = 0;
    this.invulnUntil = 0;
    this.dashUntil = 0;
    this.dashVel = new THREE.Vector3();
    this.ghostAcc = 0;
    this.chargePulse = 0;
    this.cooldowns = { dash: 0, kiBlast: 0, skill1: 0, skill2: 0, skill3: 0, eye: 0, treasure: 0, stealth: 0 };
    this.heroTexKey = 'hero_realm_0';
    this.nearbyNpc = null;
    this.portals = [];
    this.nearbyPortal = null;
    this.isSafeZone = false;
    this.touchInput = { left: false, right: false, charge: false, meleeHold: false, kiHold: false };
    this.touchMove = { x: 0, z: 0 };
    this.keys = new Set();

    this.now = 0;
    this.slowMoUntil = 0;
    this.slowMoScale = 1;
    this.hitStopUntil = 0;
    this.timers = [];
    this.enemies = [];
    this.dying = [];
    this.npcs = [];
    this.chickens = [];
    this.projectiles = [];
    this.enemyProjectiles = [];
    this.pickups = [];
    this.chests = [];
    this.openingChests = [];
    this.platforms = [];
    this.transitioning = true;
    this.actToken = 0;
    this.worldBuilt = false;
    this.lastHudAt = -1000;
    this.fps = { acc: 0, frames: 0, adapted: false };
    this.portalWalk = null;

    this.heroBody = createBody(WORLD.heroStart.x, 0, WORLD.heroStart.z, { radius: 0.38 });
    const body = this.heroBody;
    this.player = {
      get x() { return body.pos.x; },
      get y() { return body.pos.y; },
      get z() { return body.pos.z; }
    };
    this.loop = this.loop.bind(this);
  }

  async init() {
    await this.sheets.preloadTemplates();
    this.hero = new Actor3D(this.engine.scene, this.requestHeroHandle(0), { scale: 1 });
    this.aura = new AuraRig(this.engine, this.vfx, this.hero);
    this.engine.onResize((e) => this.vfx.setViewport(e.height * e.pixelRatio, e.camera.fov));
    this.vfx.setViewport(this.engine.height * this.engine.pixelRatio, this.engine.camera.fov);
    this.setupToolbar();
    this.applyQuality();
    this.bindInput();
    this.patchHelpText();
    document.body.classList.add('g3d-mode');
    const tcLeft = document.querySelector('#touch-controls .tc-left');
    if (tcLeft) {
      this.joystick = new TouchJoystick(tcLeft, (x, z) => {
        this.touchMove.x = x;
        this.touchMove.z = z;
      });
    }
    this.lastFrame = performance.now();
    requestAnimationFrame(this.loop);
    // Chỉ khi chạy `npm run dev`: mở console và gõ __g3d để thử nhanh kỹ năng/cảnh giới.
    if (import.meta.env?.DEV) window.__g3d = this;
    this.bridge?.onSceneReady?.(this);
  }

  // ===== Tài nguyên nhân vật =====
  requestHeroHandle(major) {
    const style = getHeroRealmStyle(major);
    return this.sheets.request(`hero_realm_${major}`, 'hero', { ...style, auraColor: style.auraColor || '#38bdf8' });
  }

  requestEnemyHandle(type) {
    const cfg = ENEMY_VISUALS[type] || ENEMY_VISUALS.ac_no;
    return this.sheets.request(`enemy_${type}`, 'enemy', cfg);
  }

  requestNpcHandle(id) {
    return this.sheets.request(`npc_${id}`, 'hero', NPC_VISUALS[id]);
  }

  sheetRequestsForAct(act) {
    const types = new Set();
    if (act.isEndless) ENDLESS_TYPES.forEach((t) => types.add(t));
    (act.waves || []).forEach((w) => w.enemies.forEach((g) => types.add(g.type || 'ac_no')));
    const reqs = [...types].map((t) => ({ key: `enemy_${t}`, kind: 'enemy', cfg: ENEMY_VISUALS[t] || ENEMY_VISUALS.ac_no }));
    this.npcPlacements(act).forEach((p) => reqs.push({ key: `npc_${p.id}`, kind: 'hero', cfg: NPC_VISUALS[p.id] }));
    return reqs;
  }

  // ===== Giao diện phụ & input =====
  setupToolbar() {
    this.qualityBtn = this.overlay.addToolbarButton('', 'Đổi chất lượng đồ họa (phím G)', () => this.cycleQuality());
    this.overlay.addToolbarButton('2D', 'Chuyển về bản 2D cũ', () => {
      const u = new URL(window.location.href);
      u.searchParams.set('mode', '2d');
      window.location.href = u.toString();
    });
  }

  applyQuality() {
    const q = this.engine.quality;
    this.vfx.setQualityScale(q.particleScale);
    this.aura?.setLightEnabled(q.maxLights > 0);
    this.world.key.castShadow = q.shadows;
    if (this.qualityBtn) this.qualityBtn.textContent = `⚙ Đồ họa: ${q.label}`;
  }

  cycleQuality() {
    const idx = QUALITY_ORDER.indexOf(this.engine.quality.id);
    this.engine.setQuality(QUALITY_ORDER[(idx + 1) % QUALITY_ORDER.length]);
    this.applyQuality();
    this.floatAboveHero(`Đồ họa: ${this.engine.quality.label} (đầy đủ từ hồi kế tiếp)`, '#bae6fd', 13);
  }

  trackFps(realDt) {
    const f = this.fps;
    f.acc += realDt;
    f.frames += 1;
    if (f.acc < 3) return;
    const avg = f.frames / f.acc;
    f.acc = 0;
    f.frames = 0;
    if (f.adapted || this.engine.userChoseQuality || this.transitioning || this.isPaused) return;
    if (avg < 38 && this.engine.quality.id !== 'low') {
      f.adapted = true;
      const idx = QUALITY_ORDER.indexOf(this.engine.quality.id);
      this.engine.setQuality(QUALITY_ORDER[idx - 1], { remember: false });
      this.applyQuality();
      this.floatAboveHero('Tự hạ đồ họa để mượt hơn (phím G để đổi)', '#bae6fd', 13);
    }
  }

  patchHelpText() {
    const list = document.querySelector('#help-modal .help-list');
    if (!list) return;
    const items = list.querySelectorAll('li');
    if (items[0]) items[0].innerHTML = '<b>A / D, W / S hoặc phím mũi tên</b>: Di chuyển 8 hướng trong không gian 3D (trái/phải, vào sâu/ra gần).';
    if (items[1]) items[1].innerHTML = '<b>Space</b>: Nhảy lên mái lầu & bệ đá (học «Lưu Vân» để mở khóa Nhảy Kép).';
    if (items[2]) items[2].innerHTML = '<b>J / Z / Chuột Trái</b>: Chém Combo 3 đòn, tự khóa kẻ địch gần nhất; click chuột để chém về hướng con trỏ.';
    const li = document.createElement('li');
    li.innerHTML = '<b>G</b>: Đổi chất lượng đồ họa (Thấp / Vừa / Cao). Nút <b>2D</b> góc trái để chơi bản 2D cũ.';
    list.appendChild(li);
  }

  bindInput() {
    window.addEventListener('keydown', (e) => {
      if (isTyping(e.target)) return;
      const code = e.code;
      if (code === 'Space' || code.startsWith('Arrow')) e.preventDefault();
      const fresh = !this.keys.has(code);
      this.keys.add(code);
      if (e.repeat || !fresh) return;
      switch (code) {
        case 'Space': this.tryJump(); break;
        case 'KeyJ': case 'KeyZ': this.tryMeleeAttack(); break;
        case 'KeyK': case 'KeyX': this.tryKiBlast(); break;
        case 'KeyL': case 'ShiftLeft': case 'ShiftRight': this.tryDash(); break;
        case 'Digit1': case 'Numpad1': this.trySkill1(); break;
        case 'Digit2': case 'Numpad2': this.trySkill2(); break;
        case 'Digit3': case 'Numpad3': this.trySkill3(); break;
        case 'KeyQ': this.tryEyeOfInsight(); break;
        case 'KeyE': this.tryTreasureSeek(); break;
        case 'KeyR': this.tryStealth(); break;
        case 'KeyF': this.tryTalkNpc(); break;
        case 'KeyG': this.cycleQuality(); break;
        default: break;
      }
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => this.keys.clear());

    const canvas = this.engine.renderer.domElement;
    const ray = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const ndc = new THREE.Vector2();
    const hit = new THREE.Vector3();
    canvas.addEventListener('pointerdown', (e) => {
      if (this.isPaused || e.pointerType !== 'mouse' || e.button !== 0) return;
      const r = canvas.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, this.engine.camera);
      plane.constant = -(this.heroBody.pos.y + 1);
      if (ray.ray.intersectPlane(plane, hit)) {
        const dx = hit.x - this.heroBody.pos.x;
        const dz = hit.z - this.heroBody.pos.z;
        if (Math.hypot(dx, dz) > 0.2) {
          this.aim.set(dx, 0, dz).normalize();
          if (Math.abs(this.aim.x) > 0.1) this.facing = this.aim.x > 0 ? 1 : -1;
          this.hero.flip = this.facing < 0;
          this.mouseAimUntil = this.now + 250;
        }
      }
      this.tryMeleeAttack();
    });
  }

  readMoveInput() {
    const k = this.keys;
    let x = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    let z = (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0) - (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0);
    x += (this.touchInput.right ? 1 : 0) - (this.touchInput.left ? 1 : 0) + this.touchMove.x;
    z += this.touchMove.z;
    const len = Math.hypot(x, z);
    if (len > 1) {
      x /= len;
      z /= len;
    }
    return { x, z, len: Math.min(1, len) };
  }

  // ===== API cho SystemUI =====
  setTouchInput(key, active) {
    this.touchInput[key] = !!active;
  }

  resetTouchInputs() {
    this.touchInput.left = false;
    this.touchInput.right = false;
    this.touchInput.charge = false;
    this.touchInput.meleeHold = false;
    this.touchInput.kiHold = false;
    this.meleeBufferedUntil = 0;
    this.joystick?.reset();
  }

  setPaused(paused) {
    this.isPaused = paused;
    if (paused) this.resetTouchInputs();
  }

  getEffectiveStats() {
    return computeEffectiveStats(this.playerState);
  }

  healPercent(pct) {
    const heal = Math.round(this.maxHp * pct);
    this.hp = Math.min(this.maxHp, this.hp + heal);
    this.floatAboveHero(`+${heal} Sinh Lực`, '#34d399', 15);
    const feet = this.heroBody.pos.clone();
    this.vfx.ring({ pos: feet, from: 0.2, to: 2.2, color: '#34d399', duration: 0.5 });
    this.vfx.burst(feet.clone().setY(feet.y + 0.4), { count: 26, colors: ['#34d399', '#bbf7d0'], speed: 1.5, up: 3.2, life: 0.9, size: 0.22, drag: 1.2, radius: 0.5 });
    this.emitHud();
  }

  // UI gọi hàm này với toạ độ 2D cũ; bản 3D luôn neo chữ trên đầu Thẩm Dục.
  spawnFloatingText(x, y, text, color = '#ffffff', fontSize = '13px') {
    this.floatAboveHero(text, color, parseInt(fontSize, 10) || 13);
  }

  floatAboveHero(text, color, size = 13) {
    const p = this.heroBody.pos;
    this.overlay.addText(_v.set(p.x, p.y + 2.7, p.z), text, color, size, { life: 1.2 });
  }

  floatAt(pos, text, color, size = 13, opts = {}) {
    this.overlay.addText(pos, text, color, size, opts);
  }

  syncPlayerState(state, resetHp = false) {
    const prevMajor = this.playerState ? this.playerState.majorRealm : -1;
    const prevSub = this.playerState ? this.playerState.subRealm : -1;
    this.playerState = state;

    const stats = this.getEffectiveStats();
    const prevMax = this.maxHp || stats.maxHp;
    const prevMaxMp = this.maxMp || 100;
    this.maxHp = stats.maxHp;
    this.maxMp = computeMaxMp(state);
    if (resetHp) {
      this.hp = this.maxHp;
      this.mp = this.maxMp;
    } else {
      this.hp = Math.min(this.maxHp, Math.max(1, Math.round((this.hp / prevMax) * this.maxHp)));
      this.mp = Math.min(this.maxMp, Math.max(10, Math.round((this.mp / prevMaxMp) * this.maxMp)));
    }

    if (prevMajor !== state.majorRealm && this.hero) {
      this.heroTexKey = `hero_realm_${state.majorRealm}`;
      this.hero.setHandle(this.requestHeroHandle(state.majorRealm));
    }
    if (this.aura) {
      this.aura.setSwordColor((WEAPONS[state.equippedWeapon] || WEAPONS.pham_kiem).color);
      this.aura.setRealm(state.majorRealm, stats.swordCount);
    }
    if (prevMajor !== -1 && (state.majorRealm > prevMajor || (state.majorRealm === prevMajor && state.subRealm > prevSub))) {
      this.playBreakthroughVfx(state.majorRealm, state.majorRealm > prevMajor);
    }
    this.emitHud();
  }

  energyColor() {
    const r = this.playerState?.majorRealm || 0;
    return r === 0 ? '#38bdf8' : MAJOR_REALMS[r].color;
  }

  playBreakthroughVfx(majorRealm, isMajorBreak) {
    const style = getHeroRealmStyle(majorRealm);
    const col = style.auraColor || '#38bdf8';
    const feet = this.heroBody.pos.clone();
    const chest = feet.clone().setY(feet.y + 1.1);
    this.vfx.pillar({ pos: feet, radius: isMajorBreak ? 1.35 : 0.9, height: 24, color: isMajorBreak ? '#fde047' : col, duration: isMajorBreak ? 1.4 : 0.85, intensity: 1.5 });
    this.vfx.sigil({ pos: feet.clone().setY(feet.y + 0.05), radius: isMajorBreak ? 5.2 : 3.2, color: isMajorBreak ? '#fde047' : col, duration: 1.3, spin: 2.2 });
    if (isMajorBreak) {
      this.vfx.sigil({ pos: feet.clone().setY(feet.y + 7), radius: 4.2, color: col, duration: 1.5, spin: -1.6, intensity: 1.4 });
      this.slowMo(0.4, 700);
      this.cameraRig.focus(feet, 1.3, 0.72);
      this.overlay.flash('#fde68a', 0.28, 420);
    } else {
      this.overlay.flash(col, 0.12, 260);
    }
    const rings = isMajorBreak ? 3 : 1;
    for (let i = 0; i < rings; i++) {
      this.vfx.add(this.delayFx(i * 0.12, () => this.vfx.ring({ pos: feet, from: 0.4, to: (isMajorBreak ? 9 : 5) + i * 2.5, color: i % 2 ? '#ffffff' : col, duration: 0.6, width: 0.5 })));
    }
    this.vfx.burst(chest, { count: isMajorBreak ? 90 : 40, colors: [col, '#ffffff', '#fde047'], speed: isMajorBreak ? 12 : 7, up: 2, life: 0.9, size: 0.3, drag: 1.8 });
    this.cameraRig.addTrauma(isMajorBreak ? 0.65 : 0.3);
    this.aura?.pulse(1.5);
  }

  delayFx(sec, fn) {
    let t = 0;
    return {
      update: (dt) => {
        t += dt;
        if (t >= sec) {
          fn();
          return false;
        }
        return true;
      },
      dispose: () => {}
    };
  }

  later(ms, fn) {
    this.timers.push({ at: this.now + ms, fn });
  }

  processTimers() {
    if (this.timers.length === 0) return;
    const due = [];
    this.timers = this.timers.filter((t) => {
      if (t.at <= this.now) {
        due.push(t);
        return false;
      }
      return true;
    });
    due.forEach((t) => t.fn());
  }

  slowMo(scale, ms) {
    this.slowMoScale = scale;
    this.slowMoUntil = performance.now() + ms;
  }

  hitStop(ms) {
    this.hitStopUntil = Math.max(this.hitStopUntil, performance.now() + ms);
  }

  // ===== Chuyển Hồi (màn che + camera hạ xuống) =====
  startAct(act, opts = {}) {
    this.currentAct = act;
    this.waveIndex = 0;
    this.endlessWave = 0;
    this.isPaused = false;
    this.attackAnimUntil = 0;
    this.nextMeleeAt = 0;
    this.meleeBufferedUntil = 0;
    this.resetTouchInputs();
    const alreadyCleared = Boolean(this.playerState?.clearedActs?.includes(act.id));
    this.isSafeZone = Boolean(alreadyCleared && !opts.forceCombat && !act.isEndless);
    this.stageActive = false;
    this.transitioning = true;
    this.actPending = true;
    const token = ++this.actToken;
    this.runActTransition(act, token);
  }

  async runActTransition(act, token) {
    try {
      const st = styleForAct(act);
      if (!this.overlay.covered) await this.overlay.cover(this.worldBuilt ? 380 : 0, st.accent);
      if (token !== this.actToken) return;
      await this.sheets.ensure(this.sheetRequestsForAct(act), 2500);
      if (token !== this.actToken) return;

      this.clearStageObjects();
      const { platforms } = this.world.build(act, this.engine.quality);
      this.platforms = platforms;
      this.worldBuilt = true;
      this.applyQuality();

      const b = this.heroBody;
      b.pos.set(WORLD.heroStart.x, 0, WORLD.heroStart.z);
      b.vel.set(0, 0, 0);
      b.gravity = true;
      this.aim.set(1, 0, 0);
      this.facing = 1;
      this.hero.flip = false;
      this.hero.setOpacity(1);
      this.hero.setVisible(true);
      this.stealthActive = false;
      this.portalWalk = null;
      if (this.playerState) this.syncPlayerState(this.playerState, true);

      this.stageActive = !this.isSafeZone;
      this.spawnStageNpcs(act);
      if (act.id === 'act_1') this.spawnChickens(3);
      this.spawnTreasureChests(act.isEndless ? 4 : 3);
      this.spawnStagePortals(act);

      this.cameraRig.snap();
      this.cameraRig.playIntro(1.6);
      this.transitioning = false;
      this.actPending = false;

      if (this.isSafeZone) {
        this.bridge?.onWaveUpdate?.('✓ Khu An Toàn (Đã Thông Quan) — Vào Cửa Phải đi tiếp hoặc bấm Tái Chiến', 'An Toàn', '✓');
        this.floatAboveHero('Khu An Toàn • Không có địch tập kích', '#34d399', 13);
      } else {
        this.spawnCurrentWave();
      }
      this.emitHud();
      this.overlay.reveal(850);
      this.overlay.showTitle(act.isEndless ? 'VÔ TẬN BÍ CẢNH' : `HỒI ${act.number}`, act.title, act.location);
    } catch (err) {
      console.error('[3D] Lỗi dựng Hồi', err);
      this.transitioning = false;
      this.actPending = false;
      this.overlay.reveal(300);
    }
  }

  clearStageObjects() {
    this.enemies.forEach((e) => this.disposeEnemy(e));
    this.dying.forEach((d) => d.actor.dispose());
    this.npcs.forEach((n) => { n.actor.dispose(); n.label.dispose(); });
    this.portals.forEach((p) => { p.visual.dispose(); p.label.dispose(); });
    this.chickens.forEach((c) => c.prop.dispose());
    this.projectiles.forEach((p) => p.obj.dispose());
    this.enemyProjectiles.forEach((p) => p.obj.dispose());
    this.pickups.forEach((p) => p.obj.dispose());
    this.chests.forEach((c) => c.prop.dispose());
    this.openingChests.forEach((c) => c.prop.dispose());
    this.enemies = [];
    this.dying = [];
    this.npcs = [];
    this.portals = [];
    this.chickens = [];
    this.projectiles = [];
    this.enemyProjectiles = [];
    this.pickups = [];
    this.chests = [];
    this.openingChests = [];
    this.timers = [];
    this.nearbyPortal = null;
    this.nearbyNpc = null;
    this.vfx.clear();
    this.overlay.clearTransient();
  }

  spawnStagePortals(act) {
    const idx = STORY_ACTS.findIndex((a) => a.id === act.id);
    const nextAct = act.isEndless ? STORY_ACTS[0] : (STORY_ACTS[idx + 1] || STORY_ACTS[0]);
    const leftTarget = act.id === 'act_1' ? STORY_ACTS.find((a) => a.id === 'endless') : STORY_ACTS[0];
    const leftTitle = act.id === 'act_1' ? '◀ Vô Tận Bí Cảnh' : '◀ Về Thẩm Phủ\n(Khu An Toàn)';
    this.createPortalGate(85 / PX, leftTarget.id, leftTitle, true, '#38bdf8');

    const rightUnlocked = this.isSafeZone || act.isEndless;
    const rightShort = act.isEndless ? 'Về Thẩm Phủ' : `Hồi ${nextAct.number}`;
    const rightTitle = rightUnlocked
      ? `▶ Sang ${rightShort}\n(${nextAct.title.split(':')[0]})`
      : '🔒 Khóa Phong Ấn\n(Diệt hết địch để mở)';
    this.createPortalGate(W - 85 / PX, nextAct.id, rightTitle, rightUnlocked, rightUnlocked ? '#34d399' : '#f43f5e', true, rightShort);
  }

  createPortalGate(x, targetActId, labelText, unlocked, color, isRightExit = false, shortLabel = '') {
    const visual = createPortal(this.engine.scene, this.vfx, { x, z: PORTAL_Z, color, unlocked, style: this.world.style, withLight: false });
    const label = this.overlay.createLabel(labelText, unlocked ? 'portal' : 'portal locked');
    this.portals.push({
      x,
      z: PORTAL_Z,
      targetActId,
      unlocked,
      isRightExit,
      color,
      shortLabel: shortLabel || (targetActId === 'act_1' ? 'Thẩm Phủ' : 'Vô Tận'),
      visual,
      label,
      labelPos: new THREE.Vector3(x, 5.2, PORTAL_Z)
    });
  }

  unlockRightPortal() {
    const p = this.portals.find((x) => x.isRightExit);
    if (!p) return;
    p.unlocked = true;
    p.color = '#34d399';
    p.visual.setUnlocked(true, '#34d399');
    p.label.setText(`▶ Cửa Đã Mở!\nSang ${p.shortLabel}`);
    p.label.setClass('portal');
    this.emitHud();
  }

  npcPlacements(act) {
    if (act.id === 'act_1') {
      return [
        { id: 'tham_lam_thi', x: 4.1, z: 2.4 },
        { id: 'tieu_diep', ledge: 0 },
        { id: 'thoi_moc_son', x: 15.0, z: -0.9 },
        { id: 'xuan_nha_dong_nhi', ledge: 1 }
      ];
    }
    if (act.id === 'act_2') return [{ id: 'chung_nguyen_tinh', x: 4.6, z: 2.2 }, { id: 'ngu_tuyet_oanh', ledge: 1 }];
    if (act.id === 'act_4') return [{ id: 'phong_uyen_nhi', x: 4.6, z: 2.2 }];
    if (act.id === 'act_6') return [{ id: 'tham_huy', x: 4.8, z: 2.2 }];
    return [{ id: 'xuan_nha_dong_nhi', x: 4.6, z: 2.2 }];
  }

  spawnStageNpcs(act) {
    this.npcPlacements(act).forEach((p) => {
      const cfg = NPC_VISUALS[p.id];
      if (!cfg) return;
      const actor = new Actor3D(this.engine.scene, this.requestNpcHandle(p.id), { scale: 0.95 });
      const pos = p.ledge !== undefined
        ? new THREE.Vector3(LEDGES[p.ledge].x, LEDGES[p.ledge].top, LEDGE_Z.center)
        : new THREE.Vector3(p.x, 0, p.z);
      actor.play('idle');
      const label = this.overlay.createLabel(cfg.name);
      this.npcs.push({ actor, npcId: p.id, npcMeta: cfg, pos, label });
    });
  }

  spawnChickens(count) {
    for (let i = 0; i < count; i++) {
      const body = createBody(randRange(9, 30), 0, randRange(-1, 3.4), { radius: 0.25 });
      const ang = Math.random() * Math.PI * 2;
      const dir = { x: Math.cos(ang), z: Math.sin(ang) };
      this.chickens.push({ prop: createChicken(this.engine.scene), body, dir, turnAt: this.now + randRange(1500, 3500), hp: 10 });
    }
  }

  spawnTreasureChests(count) {
    const spots = [0, 1, 3, 4];
    const hasEye = (this.playerState?.skills?.tam_bao_than_thong || 0) > 0;
    for (let i = 0; i < Math.min(count, spots.length); i++) {
      const l = LEDGES[spots[i]];
      const prop = createChest(this.engine.scene, this.vfx, { revealed: false });
      if (hasEye) prop.group.traverse((o) => { if (o.material) o.material.opacity = 0.45; });
      const body = createBody(l.x + randRange(-1.2, 1.2), l.top + 0.8, LEDGE_Z.center + randRange(-0.4, 0.4), { radius: 0.4 });
      this.chests.push({ prop, body });
    }
  }

  // ===== Đợt quái =====
  spawnCurrentWave() {
    if (!this.stageActive) return;
    if (this.currentAct.isEndless) {
      this.endlessWave += 1;
      const stats = this.getEffectiveStats();
      const mult = 1 + (this.endlessWave - 1) * 0.25;
      const realmInfo = getRealmInfo(this.playerState.majorRealm, this.playerState.subRealm);
      const kpBase = Math.max(15, Math.round(realmInfo.major.kpReward * 0.9 * mult));
      const count = Math.min(10, 4 + Math.floor(this.endlessWave * 0.8));
      const types = ['ma_van', 'son_tac_elite', 'than_lien', 'yeu_thu'];
      for (let i = 0; i < count; i++) {
        this.spawnEnemy({
          type: types[i % types.length],
          name: `Hư Vô Đạo Tặc Tầng ${this.endlessWave}`,
          hp: Math.round(stats.atk * 5 * mult),
          atk: Math.round(stats.maxHp * 0.12 * mult),
          speed: 135 + Math.min(90, this.endlessWave * 5),
          kp: kpBase
        });
      }
      if (this.endlessWave % 3 === 0) {
        const boss = this.spawnEnemy({
          type: 'boss_act5',
          name: `Khí Vận Chi Tử Tầng ${this.endlessWave}`,
          hp: Math.round(stats.atk * 16 * mult),
          atk: Math.round(stats.maxHp * 0.2 * mult),
          speed: 170,
          kp: kpBase * 5,
          isBoss: true
        });
        this.bossIntro(boss);
      }
      this.bridge?.onWaveUpdate?.(`Vô Tận Bí Cảnh — Đợt ${this.endlessWave}`, this.endlessWave, '∞');
      return;
    }

    const waves = this.currentAct.waves;
    if (this.waveIndex >= waves.length) {
      this.stageActive = false;
      this.unlockRightPortal();
      soundEngine.playBreakthrough();
      this.celebrateClear();
      this.bridge?.onWaveUpdate?.('✓ Đã Dọn Sạch! Đi qua Cửa Phải ▶ để sang hồi tiếp theo', waves.length, waves.length);
      this.bridge?.onActCleared?.(this.currentAct);
      return;
    }

    const wave = waves[this.waveIndex];
    let boss = null;
    wave.enemies.forEach((group) => {
      for (let i = 0; i < group.count; i++) {
        const e = this.spawnEnemy(group);
        if (group.isBoss && !boss) boss = e;
      }
    });
    this.bridge?.onWaveUpdate?.(wave.label, this.waveIndex + 1, waves.length);
    this.floatAboveHero(wave.label, '#fde047', 14);
    if (boss) this.bossIntro(boss);
  }

  celebrateClear() {
    const p = this.heroBody.pos.clone();
    this.vfx.ring({ pos: p, from: 0.3, to: 10, color: '#fde047', duration: 0.9, width: 0.6 });
    this.vfx.burst(p.clone().setY(p.y + 1.2), { count: 70, colors: ['#fde047', '#ffffff', '#34d399'], speed: 9, up: 4, life: 1.1, gravity: 6, size: 0.3 });
    this.overlay.flash('#fde68a', 0.2, 400);
  }

  bossIntro(boss) {
    if (!boss) return;
    this.overlay.showBossBanner(boss.cfg.name);
    this.cameraRig.focus(boss.body.pos, 1.7, 0.8);
    this.slowMo(0.35, 1400);
  }

  spawnEnemy(cfg) {
    const hp = this.heroBody.pos;
    // Chọn phía còn chỗ để quái không bị kẹp ngay trên đầu nhân vật ở mép màn.
    const dist = randRange(360, 720) / PX;
    let side = Math.random() < 0.5 ? 1 : -1;
    const minX = 260 / PX;
    const maxX = W - 120 / PX;
    if (Math.abs(clamp(hp.x + dist * side, minX, maxX) - hp.x) < 6) side = -side;
    const x = clamp(hp.x + dist * side, minX, maxX);
    const z = randRange(-1.0, 3.6);
    const type = cfg.type || 'ac_no';
    const scale = cfg.isBoss ? 1.35 : cfg.isMiniBoss ? 1.15 : 1;
    const actor = new Actor3D(this.engine.scene, this.requestEnemyHandle(type), { scale });
    actor.play('idle');
    const body = createBody(x, supportAt(x, z, 50, this.platforms), z, { radius: 0.38 * scale });
    const e = {
      actor,
      body,
      cfg,
      texKey: type,
      maxHp: cfg.hp,
      hp: cfg.hp,
      atk: cfg.atk,
      moveSpeed: cfg.speed || 120,
      kpReward: cfg.kp || 10,
      isBoss: !!cfg.isBoss,
      isMiniBoss: !!cfg.isMiniBoss,
      weakenedUntil: 0,
      stunnedUntil: 0,
      knockbackUntil: 0,
      nextJumpAt: this.now + randRange(1800, 4200),
      nextRangedAt: this.now + randRange(1600, 3000),
      active: true,
      rising: 0.55,
      casting: false,
      scale,
      displayPos: new THREE.Vector3()
    };
    const barW = e.isBoss ? 72 : e.isMiniBoss ? 54 : 40;
    e.bar = this.overlay.createBar({ width: barW, color: e.isBoss ? '#f59e0b' : '#ef4444', boss: e.isBoss });
    if (e.isBoss || e.isMiniBoss) e.nameLabel = this.overlay.createLabel(cfg.name, e.isBoss ? 'boss' : 'elite');
    if (e.isBoss || e.isMiniBoss) {
      const sig = this.vfx.createSigilMesh({ color: e.isBoss ? '#ef4444' : '#fb7185', intensity: e.isBoss ? 1.2 : 0.8 });
      e.sigil = sig;
      this.engine.scene.add(sig.mesh);
    }
    if (e.isBoss) {
      const mat = createFlameMaterial();
      mat.uniforms.color.value.set('#dc2626');
      mat.uniforms.core.value.set('#fecaca');
      mat.uniforms.intensity.value = 0.6;
      e.flame = new THREE.Mesh(flameGeo, mat);
      e.flame.renderOrder = 3;
      this.engine.scene.add(e.flame);
    }
    // Triệu hồi: pháp trận đỏ + khói, quái trồi lên từ mặt đất
    const feet = body.pos.clone();
    this.vfx.sigil({ pos: feet.clone().setY(feet.y + 0.05), radius: 1.6 * scale, color: e.isBoss ? '#f59e0b' : '#e11d48', duration: 0.9, spin: 3 });
    this.vfx.dust(feet, { count: 6, color: '#3b1f33', size: 1.0, alpha: 0.55 });
    if (e.isBoss) this.vfx.pillar({ pos: feet, radius: 1.2, height: 16, color: '#dc2626', duration: 0.9 });
    this.enemies.push(e);
    return e;
  }

  disposeEnemy(e) {
    e.actor.dispose();
    e.bar?.dispose();
    e.nameLabel?.dispose();
    e.scanTag?.dispose();
    if (e.sigil) {
      this.engine.scene.remove(e.sigil.mesh);
      e.sigil.mat.dispose();
    }
    if (e.flame) {
      this.engine.scene.remove(e.flame);
      e.flame.material.dispose();
    }
  }

  // ===== Vòng lặp =====
  loop(ts) {
    requestAnimationFrame(this.loop);
    const realDt = Math.min(0.05, Math.max(0, (ts - this.lastFrame) / 1000));
    this.lastFrame = ts;
    this.trackFps(realDt);
    const scale = ts < this.slowMoUntil ? this.slowMoScale : 1;
    const frozen = ts < this.hitStopUntil;
    const active = !this.isPaused && !this.transitioning && this.playerState && this.hero;
    const dt = active && !frozen ? realDt * scale : 0;
    if (dt > 0) {
      this.now += dt * 1000;
      this.processTimers();
      this.updateGameplay(dt);
    }
    if (this.hero) this.updateVisuals(dt, realDt, ts);
    this.engine.render();
  }

  updateGameplay(dt) {
    const deltaMs = dt * 1000;
    const time = this.now;
    const stats = this.getEffectiveStats();
    const b = this.heroBody;
    const onGround = b.onGround;
    if (onGround) this.jumpsLeft = (this.playerState.skills.luu_van || 0) > 0 ? 2 : 1;
    const inAtkAnim = time < this.attackAnimUntil;
    const dashing = time < this.dashUntil;
    const input = this.readMoveInput();
    const speed = stats.speed / PX;

    this.isCharging = (this.keys.has('KeyC') || this.touchInput.charge) && onGround && !inAtkAnim && !dashing;
    if (this.isCharging) {
      b.vel.x = damp(b.vel.x, 0, 18, dt);
      b.vel.z = damp(b.vel.z, 0, 18, dt);
      if (this.hero.currentAnim !== 'charge') this.hero.play('charge', true);
      this.mp = Math.min(this.maxMp, this.mp + deltaMs * 0.08);
      this.hp = Math.min(this.maxHp, this.hp + Math.max(0.3 * (deltaMs / 16.7), this.maxHp * 0.00025 * deltaMs));
      this.chargePulse += dt;
      if (this.chargePulse >= 0.5) {
        this.chargePulse = 0;
        this.vfx.ring({ pos: b.pos, from: 0.3, to: 2.6, color: this.energyColor(), duration: 0.45, width: 0.3, intensity: 1.6 });
        this.cameraRig.addTrauma(0.06);
      }
    } else {
      this.chargePulse = 0.4;
      this.mp = Math.min(this.maxMp, this.mp + deltaMs * 0.015);
      if (!dashing) {
        const k = onGround ? 16 : 6;
        b.vel.x = damp(b.vel.x, input.x * speed, k, dt);
        b.vel.z = damp(b.vel.z, input.z * speed * 0.85, k, dt);
      }
      if (Math.abs(input.x) > 0.2) this.facing = input.x > 0 ? 1 : -1;
      if (input.len > 0.25 && !(this.mouseAimUntil > time)) this.aim.set(input.x, 0, input.z).normalize();
      this.hero.flip = this.facing < 0;
      if (!inAtkAnim && !dashing) {
        const planar = Math.hypot(b.vel.x, b.vel.z);
        if (!onGround) this.hero.play('jump', true);
        else if (planar > 0.6) this.hero.play('run', true);
        else this.hero.play('idle', true);
      }
    }

    if (dashing) {
      b.vel.x = this.dashVel.x;
      b.vel.z = this.dashVel.z;
      b.vel.y = Math.max(b.vel.y, 0);
      this.ghostAcc += dt;
      if (this.ghostAcc >= 0.026) {
        this.ghostAcc = 0;
        this.vfx.ghost({ actor: this.hero, color: this.dashColor || '#38bdf8', duration: 0.3, alpha: 0.55 });
        this.vfx.burst(_v.set(b.pos.x, b.pos.y + 1, b.pos.z), { count: 3, color: '#e0f2fe', speed: 2, life: 0.3, size: 0.16, dir: _v2.set(-this.dashVel.x, 0, -this.dashVel.z).normalize(), cone: 0.3 });
      }
    } else if (this.wasDashing) {
      b.gravity = true;
      b.vel.x *= 0.35;
      b.vel.z *= 0.35;
    }
    this.wasDashing = dashing;

    stepBody(b, dt, this.platforms);
    if (b.landSpeed > 7) {
      this.hero.land(clamp(b.landSpeed / 16, 0.3, 1.3));
      this.vfx.dust(b.pos, { count: Math.round(4 + b.landSpeed / 3), size: 0.8 });
      if (b.landSpeed > 15) {
        this.cameraRig.addTrauma(0.12);
        this.vfx.ring({ pos: b.pos, from: 0.2, to: 1.8, color: '#e2e8f0', duration: 0.3, width: 0.2, intensity: 1 });
      }
    }
    const planarSpeed = Math.hypot(b.vel.x, b.vel.z);
    if (b.onGround && planarSpeed > 3.5 && Math.random() < dt * 7) {
      this.vfx.dust(b.pos, { count: 1, size: 0.45, alpha: 0.28, speed: 0.8, life: 0.5 });
    }

    // Giữ phím để đánh liên tục + bộ đệm combo
    if (this.keys.has('KeyJ') || this.keys.has('KeyZ') || this.touchInput.meleeHold || time < this.meleeBufferedUntil) {
      if (time >= this.nextMeleeAt) {
        this.meleeBufferedUntil = 0;
        this.tryMeleeAttack();
      }
    } else if (this.keys.has('KeyK') || this.keys.has('KeyX') || this.touchInput.kiHold) {
      if (time >= this.cooldowns.kiBlast) this.tryKiBlast();
    }

    if (this.stealthActive && time > this.stealthEndTime) {
      this.stealthActive = false;
      this.hero.setOpacity(1);
    }

    this.nearbyPortal = null;
    this.portals.forEach((p) => {
      if (Math.hypot(b.pos.x - p.x, b.pos.z - p.z) < 2.4 && b.pos.y < 1.5) this.nearbyPortal = p;
    });
    this.nearbyNpc = null;
    this.npcs.forEach((n) => {
      if (Math.hypot(b.pos.x - n.pos.x, (b.pos.y - n.pos.y) * 0.8, b.pos.z - n.pos.z) < 2.4) this.nearbyNpc = n;
    });

    this.updateChickens(dt);
    this.updateEnemies(dt, time);
    this.updateProjectiles(dt);
    this.updateEnemyProjectiles(dt);
    this.updatePickups(dt);
    this.updateChests(dt);

    if (time - this.lastHudAt >= 120) {
      this.lastHudAt = time;
      this.emitHud();
    }
  }

  updateChickens(dt) {
    this.chickens.forEach((c) => {
      if (this.now > c.turnAt || c.body.blockedX || Math.abs(c.body.pos.z - WORLD.zMin) < 0.05 || Math.abs(c.body.pos.z - WORLD.zMax) < 0.05) {
        const ang = Math.random() * Math.PI * 2;
        c.dir = { x: Math.cos(ang), z: Math.sin(ang) };
        c.turnAt = this.now + randRange(1500, 3500);
      }
      c.body.vel.x = c.dir.x * 1.25;
      c.body.vel.z = c.dir.z * 1.25;
      stepBody(c.body, dt, this.platforms);
    });
  }

  updateEnemies(dt, time) {
    const hp = this.heroBody.pos;
    for (let i = 0; i < this.enemies.length; i++) {
      const e = this.enemies[i];
      const b = e.body;
      if (e.rising > 0) {
        e.rising -= dt;
        stepBody(b, dt, this.platforms);
        continue;
      }
      if (e.knockbackUntil > time) {
        e.actor.play('hurt', true);
        if (b.onGround) {
          b.vel.x = damp(b.vel.x, 0, 6, dt);
          b.vel.z = damp(b.vel.z, 0, 6, dt);
        }
      } else if (e.stunnedUntil > time) {
        b.vel.x = damp(b.vel.x, 0, 12, dt);
        b.vel.z = damp(b.vel.z, 0, 12, dt);
        e.actor.play('hurt', true);
      } else {
        const dx = hp.x - b.pos.x;
        const dz = hp.z - b.pos.z;
        const dist = Math.hypot(dx, dz) || 0.0001;
        const spd = (this.stealthActive ? e.moveSpeed * 0.35 : e.moveSpeed) / PX;
        let sx = 0;
        let sz = 0;
        for (let j = 0; j < this.enemies.length; j++) {
          if (j === i) continue;
          const o = this.enemies[j].body.pos;
          const ox = b.pos.x - o.x;
          const oz = b.pos.z - o.z;
          const d = Math.hypot(ox, oz);
          if (d > 0.001 && d < 1.1) {
            sx += (ox / d) * (1.1 - d);
            sz += (oz / d) * (1.1 - d);
          }
        }
        if (dist > 0.95 && !e.casting) {
          b.vel.x = damp(b.vel.x, (dx / dist) * spd + sx * 2.5, 8, dt);
          b.vel.z = damp(b.vel.z, (dz / dist) * spd * 0.9 + sz * 2.5, 8, dt);
          e.actor.flip = dx < 0;
          e.actor.play('run', true);
        } else {
          b.vel.x = damp(b.vel.x, sx * 2.5, 10, dt);
          b.vel.z = damp(b.vel.z, sz * 2.5, 10, dt);
          e.actor.flip = dx < 0;
          if (!e.casting) e.actor.play('idle', true);
        }
        if (hp.y - b.pos.y > 1.75 && b.onGround && time > e.nextJumpAt && dist < 7) {
          b.vel.y = 590 / PX;
          e.nextJumpAt = time + randRange(1800, 3200);
        }
        if ((e.isBoss || e.isMiniBoss) && !this.stealthActive && !e.casting && time > e.nextRangedAt && Math.abs(dx) < 620 / PX) {
          e.nextRangedAt = time + (e.isBoss ? 2200 : 3200);
          e.casting = true;
          e.actor.play('cast', false);
          this.vfx.telegraph({ pos: b.pos, radius: 1.4 * e.scale, duration: 0.45, follow: () => b.pos });
          this.vfx.glow({ pos: _v.set(b.pos.x, b.pos.y + 1.4 * e.scale, b.pos.z).clone(), size: 1.6, color: '#f43f5e', duration: 0.45, grow: 1.6, follow: () => _v2.set(b.pos.x, b.pos.y + 1.4 * e.scale, b.pos.z) });
          this.later(450, () => {
            e.casting = false;
            if (e.active) this.fireEnemyOrb(e);
          });
        }
      }
      stepBody(b, dt, this.platforms);

      if (time >= this.invulnUntil && Math.hypot(hp.x - b.pos.x, hp.z - b.pos.z) < 0.85 && Math.abs(hp.y - b.pos.y) < 1.3) {
        this.takeDamage(e.atk);
      }
    }
  }

  fireEnemyOrb(e) {
    const b = e.body;
    const hp = this.heroBody.pos;
    const dir = new THREE.Vector3(hp.x - b.pos.x, 0, hp.z - b.pos.z);
    if (dir.lengthSq() < 1e-4) dir.set(e.actor.flip ? -1 : 1, 0, 0);
    dir.normalize();
    const obj = this.vfx.createOrb({ color: '#f43f5e', size: e.isBoss ? 1.4 : 1 });
    const pos = new THREE.Vector3(b.pos.x + dir.x * 0.6, b.pos.y + 1.2 * e.scale, b.pos.z + dir.z * 0.6);
    obj.group.position.copy(pos);
    this.enemyProjectiles.push({ obj, pos, vel: dir.multiplyScalar(340 / PX), atk: e.atk, life: 2 });
    this.vfx.glow({ pos: pos.clone(), size: 1.8, color: '#fb7185', duration: 0.2 });
  }

  updateProjectiles(dt) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      p.pos.addScaledVector(p.vel, dt);
      let remove = false;
      if (p.kind === 'heaven') {
        p.obj.group.position.copy(p.pos);
        if (p.pos.y <= p.groundY + 0.3) {
          this.heavenImpact(p);
          remove = true;
        }
      } else {
        p.obj.group.position.copy(p.pos);
        if (p.kind === 'blade') {
          p.obj.group.lookAt(_v.copy(p.pos).add(p.vel));
          if (Math.random() < 0.8) this.vfx.sparks.emit(p.pos.x, p.pos.y, p.pos.z, 0, 0, 0, p.color, { size: 0.2, sizeEnd: 0, life: 0.22, drag: 0 });
        } else if (p.kind === 'crescent') {
          p.obj.material.uniforms.opacity.value = Math.min(1, p.life / 0.15);
          if (p.trail && Math.random() < 0.5) this.vfx.sparks.emit(p.pos.x, p.pos.y + randRange(-0.5, 0.5), p.pos.z, 0, 0, 0, p.color, { size: 0.22, sizeEnd: 0, life: 0.3, drag: 0 });
        }
        for (let j = 0; j < this.enemies.length && !remove; j++) {
          const e = this.enemies[j];
          if (!e.active || e.rising > 0 || p.hitSet.has(e)) continue;
          const eb = e.body.pos;
          if (planarDist(eb, p.pos) < p.radius + 0.45 * e.scale && Math.abs(eb.y + 1.0 * e.scale - p.pos.y) < 1.5 * e.scale) {
            p.hitSet.add(e);
            this.vfx.burst(p.pos, { count: 8, color: p.color, speed: 5, life: 0.3, size: 0.2 });
            this.applyHeroDamage(e, p.damage, false);
            p.pierce -= 1;
            if (p.pierce <= 0) remove = true;
          }
        }
        for (let j = 0; j < this.chickens.length && !remove; j++) {
          const c = this.chickens[j];
          if (planarDist(c.body.pos, p.pos) < 0.6 && p.pos.y < 1.4) {
            this.onHitChicken(c);
            remove = true;
          }
        }
      }
      if (p.life <= 0) remove = true;
      if (remove) {
        p.obj.dispose();
        this.projectiles.splice(i, 1);
      }
    }
  }

  heavenImpact(p) {
    const at = new THREE.Vector3(p.pos.x, p.groundY, p.pos.z);
    this.vfx.impact({ pos: at, color: p.visualOnly ? '#a5f3fc' : '#22d3ee', radius: p.visualOnly ? 1.2 : 2.6, sparks: p.visualOnly ? 8 : 26, dust: p.visualOnly ? 2 : 8, pillar: !p.visualOnly, height: 7 });
    if (p.visualOnly) return;
    this.cameraRig.addTrauma(0.22);
    let hitAny = false;
    this.enemies.slice().forEach((e) => {
      if (!e.active || e.rising > 0 || p.hitSet.has(e)) return;
      if (planarDist(e.body.pos, at) <= 2.3 + 0.3 * e.scale && Math.abs(e.body.pos.y - at.y) < 3) {
        p.hitSet.add(e);
        hitAny = true;
        this.applyHeroDamage(e, p.damage, false);
      }
    });
    if (hitAny) this.hitStop(30);
  }

  updateEnemyProjectiles(dt) {
    const hp = this.heroBody.pos;
    for (let i = this.enemyProjectiles.length - 1; i >= 0; i--) {
      const o = this.enemyProjectiles[i];
      o.life -= dt;
      o.pos.addScaledVector(o.vel, dt);
      o.obj.group.position.copy(o.pos);
      if (Math.random() < 0.7) this.vfx.sparks.emit(o.pos.x, o.pos.y, o.pos.z, randRange(-0.3, 0.3), randRange(-0.3, 0.3), randRange(-0.3, 0.3), '#fb7185', { size: 0.26, sizeEnd: 0, life: 0.3, drag: 0 });
      let remove = o.life <= 0;
      if (!remove && planarDist(o.pos, hp) < 0.75 && Math.abs(o.pos.y - (hp.y + 1.0)) < 1.3) {
        remove = true;
        this.vfx.burst(o.pos, { count: 14, colors: ['#f43f5e', '#ffe4e6'], speed: 5, life: 0.35, size: 0.24 });
        if (this.now >= this.invulnUntil) this.takeDamage(o.atk || 15);
      }
      if (remove) {
        o.obj.dispose();
        this.enemyProjectiles.splice(i, 1);
      }
    }
  }

  updatePickups(dt) {
    const hp = this.heroBody.pos;
    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const p = this.pickups[i];
      const target = _v.set(hp.x, hp.y + 1.0, hp.z);
      const d = p.body.pos.distanceTo(target);
      if (d < 4.5 && p.age > 0.25) {
        p.body.gravity = false;
        p.body.vel.copy(_v2.subVectors(target, p.body.pos).normalize().multiplyScalar(380 / PX));
        p.body.pos.addScaledVector(p.body.vel, dt);
      } else {
        p.body.gravity = true;
        stepBody(p.body, dt, this.platforms);
        if (p.body.landSpeed > 2) p.body.vel.y = p.body.landSpeed * 0.45;
        if (p.body.onGround) {
          p.body.vel.x = damp(p.body.vel.x, 0, 4, dt);
          p.body.vel.z = damp(p.body.vel.z, 0, 4, dt);
        }
      }
      p.age += dt;
      if (d < 0.9) {
        this.onCollectPickup(p);
        p.obj.dispose();
        this.pickups.splice(i, 1);
      }
    }
  }

  updateChests(dt) {
    const hp = this.heroBody.pos;
    for (let i = this.chests.length - 1; i >= 0; i--) {
      const c = this.chests[i];
      stepBody(c.body, dt, this.platforms);
      if (planarDist(c.body.pos, hp) < 1.1 && Math.abs(c.body.pos.y - hp.y) < 1.3) {
        this.chests.splice(i, 1);
        this.onOpenChest(c);
      }
    }
  }

  // ===== Hành động của người chơi =====
  canAct() {
    return !this.isPaused && this.playerState && !this.transitioning && this.hero;
  }

  nearestEnemy(maxDist) {
    let best = null;
    let bestD = maxDist;
    const hp = this.heroBody.pos;
    this.enemies.forEach((e) => {
      if (!e.active || e.rising > 0) return;
      const d = Math.hypot(e.body.pos.x - hp.x, (e.body.pos.y - hp.y) * 0.5, e.body.pos.z - hp.z);
      if (d < bestD) {
        bestD = d;
        best = e;
      }
    });
    return best;
  }

  autoAim(maxDist) {
    const input = this.readMoveInput();
    if (input.len > 0.25 || this.mouseAimUntil > this.now) return;
    const e = this.nearestEnemy(maxDist);
    if (!e) return;
    const hp = this.heroBody.pos;
    this.aim.set(e.body.pos.x - hp.x, 0, e.body.pos.z - hp.z);
    if (this.aim.lengthSq() < 1e-4) this.aim.set(this.facing, 0, 0);
    this.aim.normalize();
    if (Math.abs(this.aim.x) > 0.1) this.facing = this.aim.x > 0 ? 1 : -1;
    this.hero.flip = this.facing < 0;
  }

  tryJump() {
    if (!this.canAct() || this.jumpsLeft <= 0) return;
    const b = this.heroBody;
    const second = !b.onGround;
    this.jumpsLeft -= 1;
    b.vel.y = 610 / PX;
    this.hero.stretch();
    soundEngine.playSwordSlash();
    if (second) {
      this.vfx.ring({ pos: b.pos, from: 0.2, to: 1.7, color: this.energyColor(), duration: 0.35, width: 0.25, y: b.pos.y });
      this.vfx.burst(b.pos, { count: 12, color: '#e0f2fe', speed: 3, life: 0.35, size: 0.18, flat: true });
    } else {
      this.vfx.dust(b.pos, { count: 4, size: 0.6 });
    }
  }

  tryMeleeAttack() {
    if (!this.canAct()) return;
    const now = this.now;
    if (now < this.nextMeleeAt) {
      this.meleeBufferedUntil = now + 150;
      return;
    }
    this.autoAim(155 / PX);
    if (now > this.comboResetAt) this.comboStep = 0;
    const step = this.comboStep;
    this.comboStep = (this.comboStep + 1) % 3;
    this.comboResetAt = now + 850;
    this.nextMeleeAt = now + (step === 2 ? 230 : 165);
    this.attackAnimUntil = now + 220;
    this.hero.play(step === 0 ? 'atk1' : step === 1 ? 'atk2' : 'atk3', false);
    soundEngine.playSwordSlash();

    const b = this.heroBody;
    const aim = this.aim;
    b.vel.x += aim.x * (step === 2 ? 6 : 3.5);
    b.vel.z += aim.z * (step === 2 ? 6 : 3.5);

    const stats = this.getEffectiveStats();
    const rs = Math.min(1.5, stats.realmScale);
    const realm = this.playerState.majorRealm;
    const energy = this.energyColor();
    const origin = new THREE.Vector3(b.pos.x, b.pos.y + (step === 0 ? 1.05 : 0.95), b.pos.z);
    const colors = [energy, '#a5f3fc', '#fde047'];
    if (step === 0) {
      this.vfx.slash({ origin, dir: aim, mode: 'sweep', radius: 2.0 * rs, color: colors[0], duration: 0.16, side: this.facing, tilt: 0.22 });
    } else if (step === 1) {
      this.vfx.slash({ origin: origin.clone().addScaledVector(aim, 0.2), dir: aim, mode: 'rise', radius: 2.1 * rs, color: colors[1], duration: 0.17 });
    } else {
      this.vfx.slash({ origin, dir: aim, mode: 'slam', radius: 2.4 * rs, color: colors[2], duration: 0.2, intensity: 2.8 });
      const impactAt = new THREE.Vector3(b.pos.x + aim.x * 1.8 * rs, b.pos.y, b.pos.z + aim.z * 1.8 * rs);
      this.vfx.add(this.delayFx(0.1, () => {
        this.vfx.ring({ pos: impactAt, from: 0.2, to: 2.2 * rs, color: colors[2], duration: 0.32, width: 0.3 });
        this.vfx.dust(impactAt, { count: 5, size: 0.7 });
      }));
    }
    if (realm >= 3) {
      this.vfx.add(this.delayFx(0.04, () => this.vfx.slash({
        origin, dir: aim, mode: step === 0 ? 'sweep' : step === 1 ? 'rise' : 'slam', radius: 2.5 * rs, inner: 0.75,
        color: energy, duration: 0.2, intensity: 1.4, side: -this.facing, tilt: -0.3, sparks: false
      })));
    }
    if (realm >= 5 && step === 2) {
      const cres = this.vfx.createCrescent({ dir: aim, color: energy, radius: 1.3, intensity: 2 });
      const pos = origin.clone().addScaledVector(aim, 0.8);
      cres.mesh.position.copy(pos);
      let t = 0;
      this.vfx.add({
        update: (dt) => {
          t += dt;
          pos.addScaledVector(aim, dt * 16);
          cres.mesh.position.copy(pos);
          cres.material.uniforms.opacity.value = 1 - t / 0.35;
          return t < 0.35;
        },
        dispose: () => cres.dispose()
      });
    }
    this.aura.pulse(0.4);

    const maxReach = ((step === 2 ? 145 : 128) / PX) * rs;
    let hitAny = false;
    this.enemies.slice().forEach((e) => {
      if (!e.active || e.rising > 0) return;
      const dx = e.body.pos.x - b.pos.x;
      const dz = e.body.pos.z - b.pos.z;
      const dist = Math.hypot(dx, dz);
      const along = dx * aim.x + dz * aim.z;
      const lateral = Math.abs(dx * aim.z - dz * aim.x);
      const dy = Math.abs(e.body.pos.y - b.pos.y);
      if (dist <= maxReach + 0.3 * e.scale && (along >= -0.85 || dist < 0.9) && lateral <= 1.7 && dy <= 96 / PX) {
        const mult = step === 2 ? 1.65 : step === 1 ? 1.25 : 1.05;
        hitAny = true;
        this.applyHeroDamage(e, Math.round(stats.atk * mult), true);
        if (e.active) {
          e.knockbackUntil = now + (step === 2 ? 260 : 180);
          e.body.vel.x = aim.x * ((step === 2 ? 230 : 145) / PX);
          e.body.vel.z = aim.z * ((step === 2 ? 230 : 145) / PX);
          e.body.vel.y = (step === 2 ? 170 : 90) / PX;
        }
      }
    });
    if (hitAny) this.hitStop(step === 2 ? 70 : 40);
    this.chickens.slice().forEach((c) => {
      const dx = c.body.pos.x - b.pos.x;
      const dz = c.body.pos.z - b.pos.z;
      if (Math.hypot(dx, dz) <= maxReach && dx * aim.x + dz * aim.z >= -0.85) this.onHitChicken(c);
    });
  }

  tryKiBlast() {
    if (!this.canAct()) return;
    const now = this.now;
    if (now < this.cooldowns.kiBlast) return;
    if (this.mp < 10) {
      this.floatAboveHero('Hết Linh Lực! Giữ [C] Tụ Khí', '#38bdf8');
      this.cooldowns.kiBlast = now + 450;
      return;
    }
    this.cooldowns.kiBlast = now + 320;
    this.mp -= 10;
    this.attackAnimUntil = now + 200;
    this.hero.play('cast', false);
    soundEngine.playSwordSlash();
    this.autoAim(12);
    const stats = this.getEffectiveStats();
    const shotCount = stats.swordCount >= 6 ? 2 : 1;
    const b = this.heroBody;
    const aim = this.aim.clone();
    const side = new THREE.Vector3(-aim.z, 0, aim.x);
    const color = this.aura.swordColor;
    for (let i = 0; i < shotCount; i++) {
      const yOff = shotCount === 2 ? (i === 0 ? 0.35 : -0.1) : 0.12;
      const lat = shotCount === 2 ? (i === 0 ? -0.25 : 0.25) : 0;
      const obj = this.vfx.createBlade({ color, length: 1.05 });
      const pos = new THREE.Vector3(b.pos.x, b.pos.y + 1.0 + yOff, b.pos.z).addScaledVector(aim, 0.8).addScaledVector(side, lat);
      obj.group.position.copy(pos);
      this.projectiles.push({
        kind: 'blade', obj, pos, vel: aim.clone().multiplyScalar(740 / PX), color,
        damage: Math.round(stats.atk * (shotCount === 2 ? 0.85 : 1.2)),
        pierce: stats.swordCount >= 5 ? 2 : 1, hitSet: new Set(), life: 1.2, radius: 0.55
      });
    }
    const muzzle = new THREE.Vector3(b.pos.x, b.pos.y + 1.05, b.pos.z).addScaledVector(aim, 0.7);
    this.vfx.glow({ pos: muzzle, size: 1.4, color, duration: 0.14 });
    this.vfx.burst(muzzle, { count: 6, color, speed: 6, life: 0.22, size: 0.16, dir: aim, cone: 0.4 });
    this.aura.pulse(0.25);
    this.emitHud();
  }

  tryDash() {
    if (!this.canAct()) return;
    const tier = this.playerState.skills.luu_van || 0;
    if (tier <= 0) {
      this.floatAboveHero('Chưa học «Lưu Vân»!', '#94a3b8');
      return;
    }
    const now = this.now;
    if (now < this.cooldowns.dash) return;
    this.cooldowns.dash = now + Math.max(750, 1900 - tier * 220);
    this.invulnUntil = now + 450;
    this.attackAnimUntil = now + 180;
    const input = this.readMoveInput();
    const dir = input.len > 0.25 ? new THREE.Vector3(input.x, 0, input.z).normalize() : this.aim.clone();
    this.dashVel.copy(dir).multiplyScalar(4.6 / 0.16);
    this.dashUntil = now + 160;
    this.dashColor = tier >= 5 ? '#fde047' : tier >= 3 ? '#a78bfa' : '#38bdf8';
    this.heroBody.gravity = false;
    this.heroBody.vel.y = Math.max(0, this.heroBody.vel.y);
    this.ghostAcc = 1;
    this.hero.play('run', false);
    this.vfx.dust(this.heroBody.pos, { count: 6, size: 0.7 });
    this.vfx.ring({ pos: this.heroBody.pos, from: 0.2, to: 1.6, color: this.dashColor, duration: 0.3, width: 0.2, y: this.heroBody.pos.y });
    soundEngine.playSwordSlash();
  }

  trySkill1() {
    if (!this.canAct()) return;
    const tier = this.playerState.skills.than_mach_13_kiem || 0;
    if (tier <= 0) {
      this.floatAboveHero('Chưa học «Thần Mạch 13 Kiếm»!', '#94a3b8');
      return;
    }
    const now = this.now;
    if (now < this.cooldowns.skill1) return;
    if (this.mp < 20) {
      this.floatAboveHero('Thiếu Linh Lực (20)!', '#38bdf8');
      return;
    }
    this.cooldowns.skill1 = now + 3800;
    this.mp -= 20;
    this.attackAnimUntil = now + 320;
    this.invulnUntil = Math.max(this.invulnUntil, now + 280);
    soundEngine.playSkillBurst();
    const stats = this.getEffectiveStats();
    const mult = MASTERY_TIERS[tier].mult * 1.45;
    this.hero.play('cast', false);
    this.autoAim(14);

    const b = this.heroBody;
    const aim = this.aim.clone();
    for (let g = 0; g < 2; g++) this.vfx.ghost({ actor: this.hero, color: '#fde047', duration: 0.24 + g * 0.08, alpha: 0.6 });
    b.vel.x += aim.x * 20;
    b.vel.z += aim.z * 20;

    const color = TIER_COLORS[tier];
    const baseAng = Math.atan2(aim.z, aim.x);
    const rs = Math.min(1.4, stats.realmScale);
    for (let i = -6; i <= 6; i++) {
      const ang = baseAng + i * 0.085;
      const dir = new THREE.Vector3(Math.cos(ang), 0, Math.sin(ang));
      const obj = this.vfx.createCrescent({ dir, color, radius: (0.75 + Math.abs(i) * 0.03) * rs * 1.3, intensity: 1.1 + tier * 0.12 });
      const pos = new THREE.Vector3(b.pos.x, b.pos.y + 1.0, b.pos.z).addScaledVector(dir, 0.7);
      obj.mesh.position.copy(pos);
      this.projectiles.push({
        kind: 'crescent', obj: { ...obj, group: obj.mesh }, pos, vel: dir.multiplyScalar(820 / PX), color, trail: tier >= 3,
        damage: Math.round(stats.atk * mult * 0.72), pierce: 4, hitSet: new Set(), life: 0.75, radius: 0.85
      });
    }
    const origin = new THREE.Vector3(b.pos.x, b.pos.y + 1.0, b.pos.z).addScaledVector(aim, 0.8);
    this.vfx.glow({ pos: origin, size: 3, color, duration: 0.25 });
    this.vfx.ring({ pos: b.pos, from: 0.3, to: 3, color, duration: 0.35 });
    if (tier >= 3) this.vfx.sigil({ pos: origin.clone(), radius: 1.6, color, duration: 0.5, spin: 4, vertical: true });
    if (tier >= 5) this.overlay.flash('#fde68a', 0.16, 260);
    this.floatAboveHero('Thần Mạch Thập Tam Kiếm!', '#fde047', 15);
    this.cameraRig.shake(0.005);
    this.aura.pulse(0.8);
    this.emitHud();
  }

  trySkill2() {
    if (!this.canAct()) return;
    const tier = this.playerState.skills.huyet_thi_trao || 0;
    if (tier <= 0) {
      this.floatAboveHero('Chưa học «Huyết Thi Trảo»!', '#94a3b8');
      return;
    }
    const now = this.now;
    if (now < this.cooldowns.skill2) return;
    if (this.mp < 25) {
      this.floatAboveHero('Thiếu Linh Lực (25)!', '#38bdf8');
      return;
    }
    this.cooldowns.skill2 = now + 5200;
    this.mp -= 25;
    this.attackAnimUntil = now + 290;
    this.hero.play('atk3', false);
    soundEngine.playSkillBurst();
    const stats = this.getEffectiveStats();
    const radius = (240 + tier * 25) / PX;
    const b = this.heroBody;
    const feet = b.pos.clone();
    const rs = Math.min(1.4, stats.realmScale);

    [1, -1].forEach((side) => {
      this.vfx.claw({ pos: new THREE.Vector3(b.pos.x + side * 1.7, b.pos.y + 1.0, b.pos.z + 0.2), side, color: '#fb7185', scale: 1.15 * rs, duration: 0.3 });
    });
    const rings = 1 + Math.floor(tier / 2);
    for (let k = 0; k < rings; k++) {
      this.vfx.add(this.delayFx(k * 0.09, () => this.vfx.ring({ pos: feet, from: 0.4, to: radius * (1 - k * 0.12), color: k % 2 ? '#ffe4e6' : '#f43f5e', duration: 0.42, width: 0.5 })));
    }
    this.vfx.burst(feet.clone().setY(feet.y + 0.8), { count: 34, colors: ['#be123c', '#fb7185', '#ffe4e6'], speed: 8, up: 1.5, life: 0.5, size: 0.26, flat: true, gravity: 4 });
    if (tier >= 5) this.vfx.sigil({ pos: feet.clone().setY(feet.y + 0.05), radius: radius * 0.7, color: '#e11d48', duration: 1.1, spin: -2.5 });
    this.overlay.flash('#7f1d1d', 0.14, 240);
    this.cameraRig.shake(0.006);

    let heal = 0;
    this.enemies.slice().forEach((e) => {
      if (!e.active || e.rising > 0) return;
      if (Math.hypot(e.body.pos.x - b.pos.x, (e.body.pos.y - b.pos.y) * 0.5, e.body.pos.z - b.pos.z) <= radius) {
        const from = new THREE.Vector3(e.body.pos.x, e.body.pos.y + 1.1 * e.scale, e.body.pos.z);
        const dmg = Math.round(stats.atk * (1.95 + tier * 0.45));
        e.stunnedUntil = now + 1400;
        e.knockbackUntil = now + 220;
        this.applyHeroDamage(e, dmg, false, true);
        heal += Math.round(dmg * 0.16);
        this.vfx.homing({ from, getTarget: () => _v2.set(b.pos.x, b.pos.y + 1.0, b.pos.z), color: '#f43f5e', count: 2, duration: 0.45, size: 0.5 });
      }
    });
    if (heal > 0) this.hp = Math.min(this.maxHp, this.hp + Math.min(heal, Math.round(this.maxHp * 0.35)));
    this.floatAboveHero('Huyết Thi Trảo • Đoạt Huyết!', '#fb7185', 15);
    this.aura.pulse(0.8);
    this.emitHud();
  }

  trySkill3() {
    if (!this.canAct()) return;
    const tier = this.playerState.skills.cuu_kiem_tram_thien || 0;
    if (tier <= 0) {
      this.floatAboveHero('Chưa mở «Cửu Kiếm Trảm Thiên Trận»!', '#94a3b8');
      return;
    }
    const now = this.now;
    if (now < this.cooldowns.skill3) return;
    if (this.mp < 40) {
      this.floatAboveHero('Thiếu Linh Lực (40)!', '#38bdf8');
      return;
    }
    this.cooldowns.skill3 = now + 8500;
    this.mp -= 40;
    this.attackAnimUntil = now + 380;
    this.hero.play('cast', false);
    soundEngine.playBreakthrough();
    const stats = this.getEffectiveStats();
    const dmg = Math.round(stats.atk * (2.65 + tier * 0.7));
    this.floatAboveHero('CỬU KIẾM TRẢM THIÊN TRẬN!', '#22d3ee', 16);
    this.cameraRig.shake(0.01);
    this.overlay.flash('#a5f3fc', 0.12, 300);

    const b = this.heroBody;
    const center = b.pos.clone();
    this.vfx.sigil({ pos: new THREE.Vector3(center.x, center.y + 8.5, center.z), radius: 6.5 + tier * 0.4, color: '#fde047', duration: 1.7, spin: 1.4, intensity: 1.5 });
    this.vfx.sigil({ pos: center.clone().setY(center.y + 0.05), radius: 5.5, color: '#22d3ee', duration: 1.5, spin: -0.9, intensity: 1.2 });
    const R = 4.2 + tier * 0.25;
    const spots = [new THREE.Vector3(center.x, 0, center.z)];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      spots.push(new THREE.Vector3(center.x + Math.cos(a) * R, 0, clamp(center.z + Math.sin(a) * R * 0.75, WORLD.zMin, WORLD.zMax)));
    }
    const bladeLen = 3.0 * Math.min(1.35, stats.realmScale);
    spots.forEach((s, i) => {
      this.later(i * 60, () => this.spawnHeavenSword(s, dmg, bladeLen, false));
    });
    if (tier >= 4) {
      for (let i = 0; i < 14; i++) {
        const s = new THREE.Vector3(center.x + randRange(-8, 8), 0, randRange(WORLD.zMin, WORLD.zMax));
        this.later(200 + i * 45, () => this.spawnHeavenSword(s, 0, 1.2, true));
      }
    }
    this.aura.pulse(1.2);
    this.emitHud();
  }

  spawnHeavenSword(spot, damage, length, visualOnly) {
    const groundY = supportAt(spot.x, spot.z, 50, this.platforms);
    const obj = this.vfx.createBlade({ color: visualOnly ? '#a5f3fc' : '#67e8f9', length, glowSize: visualOnly ? 0.8 : 1.8 });
    obj.group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, -1, 0));
    const pos = new THREE.Vector3(spot.x, groundY + 12, spot.z);
    obj.group.position.copy(pos);
    if (!visualOnly) this.vfx.telegraph({ pos: new THREE.Vector3(spot.x, groundY, spot.z), radius: 2.3, duration: 0.5, color: '#22d3ee' });
    this.projectiles.push({ kind: 'heaven', obj, pos, vel: new THREE.Vector3(0, -950 / PX, 0), damage, groundY, hitSet: new Set(), life: 2, visualOnly, color: '#22d3ee' });
  }

  tryEyeOfInsight() {
    if (!this.canAct()) return;
    const tier = this.playerState.skills.nhin_ro_chi_nhan || 0;
    if (tier <= 0) {
      this.floatAboveHero('Chưa mở «Nhìn Rõ Chi Nhãn»!', '#94a3b8');
      return;
    }
    const now = this.now;
    if (now < this.cooldowns.eye) return;
    this.cooldowns.eye = now + 7000;
    soundEngine.playScanEye();
    const b = this.heroBody;
    this.vfx.beamCone({ origin: new THREE.Vector3(b.pos.x, b.pos.y + 1.6, b.pos.z), dir: this.aim, length: 12, radius: 3.4, color: '#22d3ee', duration: 0.45 });
    const scanned = [];
    this.enemies.forEach((e) => {
      if (!e.active) return;
      e.weakenedUntil = now + 8000;
      this.vfx.ring({ pos: e.body.pos, from: 0.3, to: 1.3 * e.scale, color: '#22d3ee', duration: 0.55, width: 0.15 });
      this.vfx.sigil({ pos: new THREE.Vector3(e.body.pos.x, e.body.pos.y + 1.1 * e.scale, e.body.pos.z), radius: 0.9 * e.scale, color: '#22d3ee', duration: 0.7, spin: 4, vertical: true, intensity: 1.2 });
      e.scanTag?.dispose();
      e.scanTag = this.overlay.createLabel(`[Soi Thấu] ${e.cfg.name}\nHP: ${e.hp}/${e.maxHp} • Yếu Điểm +25%`, 'scan');
      e.scanUntil = now + 3200;
      if (e.cfg.profileId && CHARACTER_PROFILES[e.cfg.profileId]) scanned.push(e.cfg.profileId);
    });
    if (scanned.length > 0) this.bridge?.onScanProfiles?.(scanned);
    this.floatAboveHero('Nhìn Rõ Chi Nhãn: Lộ Yếu Điểm!', '#22d3ee', 14);
  }

  tryTreasureSeek() {
    if (!this.canAct()) return;
    const tier = this.playerState.skills.tam_bao_than_thong || 0;
    if (tier <= 0) {
      this.floatAboveHero('Chưa mở «Tầm Bảo Thần Thông»!', '#94a3b8');
      return;
    }
    const now = this.now;
    if (now < this.cooldowns.treasure) return;
    this.cooldowns.treasure = now + 11000;
    soundEngine.playTreasurePing();
    const b = this.heroBody;
    this.vfx.ring({ pos: b.pos, from: 0.3, to: 17, color: '#fde047', duration: 0.85, width: 0.6, fill: 0.04 });
    let found = 0;
    this.chests.forEach((c) => {
      c.prop.setRevealed(true);
      found++;
      this.vfx.pillar({ pos: c.body.pos.clone(), radius: 0.6, height: 9, color: '#fde047', duration: 1.2 });
    });
    if (found === 0) this.spawnTreasureChests(2);
    this.floatAboveHero('Tầm Bảo Thần Thông: Hiện Bảo Rương!', '#fde047', 14);
  }

  tryStealth() {
    if (!this.canAct()) return;
    const tier = this.playerState.skills.an_khi_quyet || 0;
    if (tier <= 0) {
      this.floatAboveHero('Chưa học «Ẩn Khí Quyết»!', '#94a3b8');
      return;
    }
    const now = this.now;
    if (now < this.cooldowns.stealth) return;
    this.cooldowns.stealth = now + 9500;
    this.stealthActive = true;
    this.stealthEndTime = now + 4500 + tier * 700;
    this.hero.setOpacity(0.38);
    const p = this.heroBody.pos;
    this.vfx.burst(_v.set(p.x, p.y + 1, p.z), { count: 18, color: '#1e293b', speed: 3, life: 0.7, size: 1.2, sizeEnd: 2.6, alpha: 0.7, system: 'smoke', flat: true, drag: 3 });
    soundEngine.playStealth();
    this.floatAboveHero('Ẩn Khí Quyết: Lão Lục (2.5x Crit)!', '#94a3b8', 14);
  }

  tryTalkNpc() {
    if (this.isPaused || this.transitioning) return;
    if (this.nearbyPortal) {
      this.tryUsePortal();
      return;
    }
    if (!this.nearbyNpc) return;
    soundEngine.playSystemPing();
    this.bridge?.onNpcTalk?.(this.nearbyNpc.npcId, this.nearbyNpc.npcMeta.line);
  }

  tryUsePortal() {
    if (this.isPaused || this.transitioning || !this.nearbyPortal) return;
    const portal = this.nearbyPortal;
    if (!portal.unlocked) {
      this.floatAboveHero('Hãy hạ gục toàn bộ địch trước khi qua cửa!', '#fb7185', 14);
      return;
    }
    soundEngine.playTreasurePing();
    this.transitioning = true;
    const center = portal.visual.center.clone();
    this.portalWalk = { from: this.heroBody.pos.clone(), to: new THREE.Vector3(portal.x, 0, portal.z + 0.2), t: 0 };
    this.cameraRig.playDive(center, 0.75);
    this.vfx.burst(center, { count: 50, colors: [portal.color, '#ffffff'], speed: 7, life: 0.7, size: 0.3 });
    this.overlay.flash(portal.color, 0.2, 300);
    const token = this.actToken;
    this.overlay.cover(700, portal.color).then(() => {
      if (token !== this.actToken) return;
      this.bridge?.onUsePortal?.(portal.targetActId);
      setTimeout(() => {
        if (token === this.actToken && !this.actPending) {
          this.transitioning = false;
          this.portalWalk = null;
          this.hero.setVisible(true);
          this.overlay.reveal(400);
        }
      }, 700);
    });
  }

  // ===== Sát thương / tiêu diệt =====
  applyHeroDamage(enemy, rawAmount, isMelee, forceCrit = false) {
    if (!enemy.active) return;
    const stats = this.getEffectiveStats();
    let dmg = rawAmount;
    let isCrit = forceCrit || Math.random() < stats.crit;
    const head = new THREE.Vector3(enemy.body.pos.x, enemy.body.pos.y + 2.2 * enemy.scale, enemy.body.pos.z);

    if (this.stealthActive) {
      this.stealthActive = false;
      this.hero.setOpacity(1);
      dmg = Math.round(dmg * 2.5);
      isCrit = true;
      this.floatAt(head.clone().setY(head.y + 0.6), 'LÃO LỤC ÁM SÁT!', '#fde047', 16, { crit: true });
      this.overlay.flash('#fde68a', 0.12, 200);
    } else if (isCrit && !forceCrit) {
      dmg = Math.round(dmg * 1.75);
    }
    if (enemy.weakenedUntil > this.now) dmg = Math.round(dmg * 1.25);

    enemy.hp -= dmg;
    soundEngine.playHit();
    enemy.actor.hit(0xffffff, 1);
    const chest = new THREE.Vector3(enemy.body.pos.x, enemy.body.pos.y + 1.1 * enemy.scale, enemy.body.pos.z);
    this.vfx.burst(chest, { count: isCrit ? 14 : 7, colors: isCrit ? ['#fde047', '#ffffff'] : ['#ffffff', this.energyColor()], speed: isCrit ? 8 : 5, life: 0.3, size: isCrit ? 0.3 : 0.22 });
    this.vfx.glow({ pos: chest, size: isCrit ? 1.6 : 1.0, color: isCrit ? '#fde047' : '#ffffff', duration: 0.12 });

    if (enemy.active && enemy.cfg?.profileId === 'ly_that' && !enemy.thuongLaoAwakened && enemy.hp > 0 && enemy.hp <= enemy.maxHp * 0.5) {
      enemy.thuongLaoAwakened = true;
      enemy.atk = Math.round(enemy.atk * 1.35);
      enemy.moveSpeed = Math.round(enemy.moveSpeed * 1.2);
      this.vfx.ring({ pos: enemy.body.pos, from: 0.5, to: 3.4, color: '#34d399', duration: 0.5 });
      this.vfx.pillar({ pos: enemy.body.pos.clone(), radius: 1.1, height: 10, color: '#34d399', duration: 0.9 });
      this.floatAt(head.clone().setY(head.y + 0.9), 'THƯƠNG LÃO TÀN HỒN HỘ THÂN!', '#34d399', 15);
    }

    this.floatAt(head, isCrit ? `${dmg}!` : `${dmg}`, isCrit ? '#fde047' : '#ffffff', isCrit ? 19 : 14, { crit: isCrit, life: 0.85 });
    if (isMelee) this.cameraRig.shake(isCrit ? 0.004 : 0.0025);
    if (enemy.hp <= 0) this.killEnemy(enemy);
  }

  onHitChicken(c) {
    const idx = this.chickens.indexOf(c);
    if (idx < 0) return;
    this.chickens.splice(idx, 1);
    const p = c.body.pos.clone();
    c.prop.dispose();
    soundEngine.playSystemPing();
    this.vfx.burst(p.setY(p.y + 0.4), { count: 14, color: '#f5efe0', speed: 3, up: 2, life: 0.8, size: 0.25, gravity: 3, system: 'smoke', alpha: 0.9 });
    this.floatAt(p.clone().setY(p.y + 1.2), 'ĐỐT! +0.1 Điểm Giết Chóc (Gia súc)', '#fbbf24', 13);
    this.bridge?.onCollectKp?.(0.1);
  }

  killEnemy(enemy) {
    const idx = this.enemies.indexOf(enemy);
    if (idx < 0) return;
    this.enemies.splice(idx, 1);
    enemy.active = false;
    const pos = enemy.body.pos.clone();
    const kp = enemy.kpReward || 10;
    const isBoss = enemy.isBoss;
    const cfg = enemy.cfg;

    enemy.bar?.dispose();
    enemy.nameLabel?.dispose();
    enemy.scanTag?.dispose();
    if (enemy.sigil) {
      this.engine.scene.remove(enemy.sigil.mesh);
      enemy.sigil.mat.dispose();
    }
    if (enemy.flame) {
      this.engine.scene.remove(enemy.flame);
      enemy.flame.material.dispose();
    }
    enemy.actor.play('hurt', false);
    this.dying.push({ actor: enemy.actor, pos, t: 0, scale: enemy.scale });
    soundEngine.playKill();

    const chest = pos.clone().setY(pos.y + 1.1 * enemy.scale);
    this.vfx.burst(chest, { count: isBoss ? 60 : 22, colors: ['#e11d48', '#fda4af', '#ffffff'], speed: isBoss ? 10 : 6, up: 2, life: 0.6, size: 0.26, gravity: 6 });
    this.vfx.ring({ pos, from: 0.3, to: isBoss ? 6 : 2.4, color: '#fb7185', duration: 0.45 });
    this.vfx.homing({
      from: chest,
      getTarget: () => _v2.set(this.heroBody.pos.x, this.heroBody.pos.y + 1.1, this.heroBody.pos.z),
      color: '#22d3ee',
      count: isBoss ? 8 : 3,
      duration: 0.7,
      size: 0.5,
      onArrive: (last) => { if (last) this.aura.pulse(0.5); }
    });

    this.spawnPickup('kp', kp, pos);
    if (isBoss || Math.random() < 0.3) this.spawnPickup('hp', Math.round(this.maxHp * 0.2), pos);

    if (isBoss) {
      this.slowMo(0.25, 900);
      this.hitStop(90);
      this.cameraRig.addTrauma(0.7);
      this.cameraRig.focus(pos, 1.1, 0.75);
      this.vfx.pillar({ pos, radius: 2, height: 22, color: '#fde047', duration: 1.2 });
      this.overlay.flash('#ffffff', 0.25, 380);
    }

    this.bridge?.onKillEnemy?.(cfg, kp);

    if (this.enemies.length === 0 && this.stageActive) {
      this.later(900, () => {
        if (!this.stageActive) return;
        if (!this.currentAct.isEndless) this.waveIndex += 1;
        this.spawnCurrentWave();
      });
    }
  }

  spawnPickup(kind, amount, at) {
    const obj = this.vfx.createOrb({ color: kind === 'kp' ? '#22d3ee' : '#ef4444', size: 1 });
    const body = createBody(at.x + randRange(-0.3, 0.3), at.y + 1.0, at.z + randRange(-0.3, 0.3), { radius: 0.2 });
    body.vel.set(randRange(-1, 1), 180 / PX + (kind === 'hp' ? 0.5 : 0), randRange(-1, 1));
    obj.group.position.copy(body.pos);
    this.pickups.push({ kind, amount, obj, body, age: 0 });
  }

  onCollectPickup(p) {
    const hp = this.heroBody.pos;
    if (p.kind === 'kp') {
      soundEngine.playSystemPing();
      this.floatAboveHero(`+${p.amount} Điểm Giết Chóc`, '#22d3ee', 13);
      this.bridge?.onCollectKp?.(p.amount);
    } else {
      this.hp = Math.min(this.maxHp, this.hp + p.amount);
      this.floatAboveHero(`+${p.amount} HP`, '#34d399', 13);
    }
    this.vfx.burst(_v.set(hp.x, hp.y + 1, hp.z), { count: 8, color: p.kind === 'kp' ? '#22d3ee' : '#34d399', speed: 2.5, up: 1.5, life: 0.4, size: 0.2 });
    this.emitHud();
  }

  onOpenChest(c) {
    const revealed = c.prop.revealed;
    c.prop.open();
    this.openingChests.push(c);
    soundEngine.playTreasurePing();
    const p = c.body.pos.clone();
    this.vfx.burst(p.clone().setY(p.y + 0.6), { count: 30, colors: ['#fde047', '#ffffff', '#fbbf24'], speed: 5, up: 3, life: 0.8, gravity: 6, size: 0.24 });
    this.vfx.pillar({ pos: p, radius: 0.7, height: 6, color: '#fde047', duration: 0.7 });
    const realmInfo = getRealmInfo(this.playerState.majorRealm, this.playerState.subRealm);
    const kpBonus = Math.round(realmInfo.major.kpReward * (revealed ? 3.5 : 2));
    this.floatAboveHero(`Mở Bảo Rương! +${kpBonus} Điểm`, '#fbbf24', 14);
    this.bridge?.onTreasureFound?.(kpBonus, revealed);
  }

  takeDamage(rawAtk) {
    const stats = this.getEffectiveStats();
    const dmg = Math.max(2, Math.round(rawAtk - stats.def * 0.45));
    this.hp = Math.max(0, this.hp - dmg);
    this.invulnUntil = this.now + 600;
    this.hero.hit(0xf43f5e, 1);
    this.floatAboveHero(`-${dmg}`, '#f87171', 15);
    this.cameraRig.shake(0.004);
    this.overlay.flash('#7f1d1d', 0.16, 220);
    const p = this.heroBody.pos;
    this.vfx.burst(_v.set(p.x, p.y + 1.1, p.z), { count: 8, colors: ['#f43f5e', '#ffffff'], speed: 4, life: 0.3, size: 0.22 });
    this.emitHud();
    if (this.hp <= 0 && this.stageActive) {
      this.stageActive = false;
      this.hero.play('hurt', false);
      this.setPaused(true);
      this.bridge?.onPlayerDefeated?.();
    }
  }

  emitHud() {
    if (!this.bridge?.onHudUpdate) return;
    const now = this.now;
    this.bridge.onHudUpdate({
      hp: Math.round(this.hp),
      maxHp: this.maxHp,
      mp: Math.round(this.mp),
      maxMp: this.maxMp,
      hasNearbyNpc: !!this.nearbyNpc,
      hasUnlockedPortal: Boolean(this.nearbyPortal && this.nearbyPortal.unlocked),
      nearbyPortalLabel: this.nearbyPortal?.shortLabel || '',
      isSafeZone: this.isSafeZone,
      cooldowns: {
        dash: Math.max(0, this.cooldowns.dash - now),
        kiBlast: Math.max(0, this.cooldowns.kiBlast - now),
        skill1: Math.max(0, this.cooldowns.skill1 - now),
        skill2: Math.max(0, this.cooldowns.skill2 - now),
        skill3: Math.max(0, this.cooldowns.skill3 - now),
        eye: Math.max(0, this.cooldowns.eye - now),
        treasure: Math.max(0, this.cooldowns.treasure - now),
        stealth: Math.max(0, this.cooldowns.stealth - now)
      }
    });
  }

  // ===== Cập nhật hình ảnh mỗi khung =====
  updateVisuals(dt, realDt) {
    const cam = this.engine.camera;
    const b = this.heroBody;

    if (this.portalWalk) {
      const w = this.portalWalk;
      w.t = Math.min(1, w.t + realDt / 0.6);
      b.pos.lerpVectors(w.from, w.to, w.t * w.t);
      this.hero.play('run', true);
      this.hero.setOpacity(1 - w.t * 0.8);
    }

    let crowd = 0;
    let boss = false;
    this.enemies.forEach((e) => {
      if (planarDist(e.body.pos, b.pos) < 10) crowd++;
      if (e.isBoss) boss = true;
    });
    const dramatic = performance.now() < this.slowMoUntil ? 1 : 0;
    this.cameraRig.update(realDt, b.pos, this.facing, { aspect: this.engine.width / this.engine.height, crowd, boss, dramatic });

    const animDt = this.portalWalk ? realDt : dt;
    this.hero.update(animDt, cam, b.pos, { supportY: b.supportY, velX: b.vel.x, speedRef: 8 });
    this.aura.update(dt, {
      pos: b.pos,
      supportY: b.supportY,
      facing: this.facing,
      charging: this.isCharging && !this.isPaused,
      stealth: this.stealthActive,
      cameraYaw: this.hero.group.rotation.y,
      visible: this.hero.visible && !this.portalWalk
    });

    this.npcs.forEach((n) => {
      n.actor.flip = b.pos.x < n.pos.x;
      n.actor.update(dt, cam, n.pos, { supportY: n.pos.y });
      this.overlay.project(_v.set(n.pos.x, n.pos.y + 2.55, n.pos.z), _scr);
      n.label.place(_scr.x, _scr.y, _scr.visible);
    });

    this.enemies.forEach((e) => {
      const bp = e.body.pos;
      e.displayPos.copy(bp);
      if (e.rising > 0) e.displayPos.y -= (e.rising / 0.55) * 2.4 * e.scale;
      e.actor.update(dt, cam, e.displayPos, { supportY: e.body.supportY, velX: e.body.vel.x, speedRef: 5 });
      const top = bp.y + 2.3 * e.scale;
      this.overlay.project(_v.set(bp.x, top, bp.z), _scr);
      const vis = _scr.visible && e.rising <= 0;
      e.bar.setRatio(e.hp / e.maxHp);
      e.bar.tick(realDt);
      e.bar.place(_scr.x, _scr.y, vis);
      e.nameLabel?.place(_scr.x, _scr.y - 4, vis);
      if (e.scanTag) {
        if (this.now > e.scanUntil) {
          e.scanTag.dispose();
          e.scanTag = null;
        } else {
          e.scanTag.place(_scr.x, _scr.y - (e.nameLabel ? 22 : 8), vis);
        }
      }
      if (e.sigil) {
        e.sigil.mesh.position.set(bp.x, e.body.supportY + 0.05, bp.z);
        e.sigil.mesh.scale.set(0.9 * e.scale, 1, 0.75 * e.scale);
        e.sigil.mesh.rotation.y += dt * 1.2;
        e.sigil.mat.opacity = e.casting ? 0.95 : 0.55;
      }
      if (e.flame) {
        const yaw = e.actor.group.rotation.y;
        e.flame.position.set(bp.x - Math.sin(yaw) * 0.2, bp.y - 0.1, bp.z - Math.cos(yaw) * 0.2);
        e.flame.rotation.y = yaw;
        e.flame.scale.set(2.6 * e.scale, 3.4 * e.scale, 1);
        e.flame.material.uniforms.time.value += dt;
        e.flame.material.uniforms.intensity.value = e.casting ? 0.95 : 0.55;
      }
    });

    for (let i = this.dying.length - 1; i >= 0; i--) {
      const d = this.dying[i];
      d.t += dt;
      const k = d.t / 0.6;
      d.actor.material.uniforms.dissolve.value = Math.min(1, k * 1.05);
      d.actor.update(dt, cam, d.pos, { supportY: d.pos.y });
      if (dt > 0 && Math.random() < 0.6) {
        this.vfx.sparks.emit(d.pos.x + randRange(-0.4, 0.4), d.pos.y + randRange(0.2, 2) * d.scale, d.pos.z, 0, 1.5, 0, '#fb7185', { size: 0.2, sizeEnd: 0, life: 0.5, drag: 0.5 });
      }
      if (k >= 1) {
        d.actor.dispose();
        this.dying.splice(i, 1);
      }
    }

    this.chickens.forEach((c) => {
      c.prop.group.position.copy(c.body.pos);
      c.prop.update(dt, c.body.vel.x, c.body.vel.z);
    });
    this.pickups.forEach((p) => {
      p.obj.group.position.copy(p.body.pos);
      p.obj.group.position.y += 0.25 + Math.sin(performance.now() * 0.006 + p.amount) * 0.08;
    });
    this.chests.forEach((c) => {
      c.prop.group.position.copy(c.body.pos);
      if (dt > 0) c.prop.update(dt);
    });
    for (let i = this.openingChests.length - 1; i >= 0; i--) {
      const c = this.openingChests[i];
      if (!c.prop.update(dt || realDt)) {
        c.prop.dispose();
        this.openingChests.splice(i, 1);
      }
    }
    this.portals.forEach((p) => {
      p.visual.update(realDt);
      this.overlay.project(p.labelPos, _scr);
      p.label.place(_scr.x, _scr.y, _scr.visible);
    });

    if (this.nearbyPortal && !this.transitioning) {
      const p = this.nearbyPortal;
      const msg = p.unlocked ? `[F] Vào Cửa → ${p.shortLabel}` : '🔒 Diệt hết địch để mở cửa!';
      this.overlay.setPrompt(msg, this.overlay.project(_v.set(p.x, 6.4, p.z), _scr));
    } else if (this.nearbyNpc && !this.transitioning) {
      const n = this.nearbyNpc;
      this.overlay.setPrompt('[F] Nói chuyện', this.overlay.project(_v.set(n.pos.x, n.pos.y + 3.0, n.pos.z), _scr));
    } else {
      this.overlay.setPrompt(null);
    }

    this.vfx.update(dt);
    this.world.update(realDt, b.pos, cam, dt > 0 ? this.vfx : null);
    this.overlay.update(dt > 0 ? dt : realDt * 0.5);
    const ratio = this.hp / Math.max(1, this.maxHp);
    this.overlay.setVignette(ratio < 0.3 ? ((0.3 - ratio) / 0.3) * (0.75 + Math.sin(performance.now() * 0.006) * 0.25) : 0);
  }
}
