// 2D Side-Scrolling Action-RPG Scene phong cách Cậu Bé Rồng / Ngọc Rồng Online
import Phaser from 'phaser';
import { computeRealmStats, getRealmInfo } from '../data/realms.js';
import { MASTERY_TIERS } from '../data/skills.js';
import { WEAPONS } from '../data/items.js';
import { STORY_ACTS, CHARACTER_PROFILES } from '../data/story.js';
import { soundEngine } from '../audio/soundEngine.js';
import {
  generateHeroSheet,
  generateCharacterSheet,
  ensureAllCharacterAnims,
  generateWorldEffectsTextures,
  getHeroRealmStyle
} from './SpriteFactory.js';
import { buildXianxiaStage } from './StageBuilder.js';
import { isImportedCharacterTexture, preloadArtAssets } from './AssetRegistry.js';

export const ENEMY_VISUALS = {
  gia_dinh: { robe: '#57534e', trim: '#a8a29e', hair: '#1c1917', sword: '#94a3b8' },
  ac_no: { robe: '#9f1239', trim: '#fda4af', hair: '#18181b', sword: '#cbd5e1' },
  son_tac: { robe: '#78350f', trim: '#f59e0b', hair: '#292524', sword: '#d6d3d1' },
  son_tac_elite: { robe: '#9a3412', trim: '#fbbf24', hair: '#1c1917', hairRise: 3, sword: '#fde047', cape: true },
  thi_khoi: { robe: '#1e293b', trim: '#84cc16', hair: '#090d16', skin: '#cbd5e1', talisman: true, sword: null },
  boss_thi: { robe: '#0f172a', trim: '#4ade80', hair: '#0f172a', skin: '#94a3b8', talisman: true, hairRise: 6, cape: true, sword: '#4ade80' },
  ma_van: { robe: '#581c87', trim: '#c084fc', hair: '#090d16', sword: '#c084fc' },
  ma_van_elite: { robe: '#7f1d1d', trim: '#fb7185', hair: '#18181b', hairRise: 5, sword: '#fb7185', cape: true },
  than_lien: { robe: '#312e81', trim: '#818cf8', hair: '#1e1b4b', sword: '#a5b4fc' },
  yeu_thu: { robe: '#7c2d12', trim: '#fb923c', hair: '#451a03', skin: '#fdba74', hairRise: 4, sword: '#fb923c' },
  yeu_thu_boss: { robe: '#451a03', trim: '#fde047', hair: '#7c2d12', skin: '#fed7aa', hairRise: 10, sword: '#fde047', cape: true },
  boss_act1: { robe: '#881337', trim: '#fda4af', hair: '#3f3f46', hairRise: 3, sword: '#f43f5e', cape: true },
  boss_act2: { robe: '#7c2d12', trim: '#fbbf24', hair: '#1c1917', hairRise: 6, sword: '#fbbf24', cape: true },
  boss_act3: { robe: '#065f46', trim: '#34d399', hair: '#0f172a', hairRise: 7, sword: '#34d399', cape: true },
  boss_act4: { robe: '#4c0519', trim: '#fb7185', hair: '#18181b', hairRise: 9, sword: '#fb7185', cape: true },
  boss_act5: { robe: '#3b0764', trim: '#e879f9', hair: '#e2e8f0', hairRise: 10, sword: '#e879f9', cape: true },
  boss_act6: { robe: '#7f1d1d', trim: '#fde047', hair: '#090d16', hairRise: 12, sword: '#fbbf24', cape: true },
  boss_final: { robe: '#1e3a8a', trim: '#fde047', hair: '#f8fafc', hairRise: 15, sword: '#67e8f9', cape: true }
};

export const NPC_VISUALS = {
  tham_lam_thi: { name: 'Thẩm Lâm Thị', robe: '#6d28d9', trim: '#ddd6fe', hair: '#0f172a', line: 'Dục Nhi, cẩn thận thân thể! Đừng để ác nô ức hiếp.' },
  tieu_diep: { name: 'Tiểu Điệp', robe: '#14b8a6', trim: '#99f6e4', hair: '#1e1b2e', line: 'Nhị thiếu gia cứu mạng! Trương Viễn đang đuổi bắt nô tỳ trong hậu viện!' },
  thoi_moc_son: { name: 'Quản Sự Thôi Mộc Sơn', robe: '#78716c', trim: '#fbbf24', hair: '#44403c', line: 'Nhị thiếu gia, đây là đàn gà vịt phòng bếp... Ngài thật sự muốn thử chặt lấy 0.1 điểm sao?!' },
  xuan_nha_dong_nhi: { name: 'Xuân Nha & Đông Nhi', robe: '#10b981', trim: '#a7f3d0', hair: '#1e1b2e', line: 'Nhị thiếu gia cố lên! Chúng nô tỳ luôn ở phía sau ủng hộ ngài!' },
  chung_nguyen_tinh: { name: 'Chung Nguyên Tình', robe: '#9333ea', trim: '#f472b6', hair: '#0f172a', line: 'Thẩm nhị ca, bảo vệ Chung gia một năm, «Thần Mạch 13 Kiếm» này thuộc về huynh.' },
  ngu_tuyet_oanh: { name: 'Ngu Tuyết Oánh', robe: '#b45309', trim: '#fbbf24', hair: '#0f172a', sword: '#fbbf24', line: 'Thi biến Tiêu Huyền Không ở Tây Sơn rất nguy hiểm! Trấn Yêu Ti luôn chào đón ngươi!' },
  phong_uyen_nhi: { name: 'Phong Uyển Nhi', robe: '#db2777', trim: '#fbcfe8', hair: '#0f172a', line: 'Thẩm công tử, đây là Địa Nguyên Đan... Hả? Khí tức Nguyên Đan Cảnh?!' },
  tham_huy: { name: 'Đại Ca Thẩm Huy', robe: '#d97706', trim: '#fde047', hair: '#0f172a', sword: '#fde047', cape: true, line: 'Tiểu Dục! Huynh đệ ta cùng quét sạch Trấn Yêu Quan!' }
};

export class SideScrollScene extends Phaser.Scene {
  constructor() {
    super({ key: 'SideScrollScene' });
    this.bridge = null;
    this.playerState = null;
    this.currentAct = STORY_ACTS[0];
    this.waveIndex = 0;
    this.endlessWave = 0;
    this.isPaused = false;
    this.stageActive = false;

    this.worldW = 2200;
    this.worldH = 680;
    this.groundY = 600;

    this.hp = 120;
    this.maxHp = 120;
    this.mp = 100;
    this.maxMp = 100;

    this.facing = 1; // 1 right, -1 left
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

    this.cooldowns = {
      dash: 0,
      kiBlast: 0,
      skill1: 0,
      skill2: 0,
      skill3: 0,
      eye: 0,
      treasure: 0,
      stealth: 0
    };

    this.orbitSwords = [];
    this.orbitAngle = 0;
    this.heroTexKey = 'hero_realm_0';
    this.nearbyNpc = null;
    this.portals = [];
    this.nearbyPortal = null;
    this.isSafeZone = false;
    this.touchInput = { left: false, right: false, charge: false, meleeHold: false, kiHold: false };
  }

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
  }

  init(data) {
    if (data && data.bridge) this.bridge = data.bridge;
  }

  preload() {
    preloadArtAssets(this);
  }

  create() {
    generateWorldEffectsTextures(this);

    // Pre-generate enemy sheets
    Object.entries(ENEMY_VISUALS).forEach(([k, cfg]) => {
      const tk = `enemy_sheet_${k}`;
      generateCharacterSheet(this, tk, cfg);
      ensureAllCharacterAnims(this, tk);
    });
    Object.entries(NPC_VISUALS).forEach(([k, cfg]) => {
      const tk = `npc_sheet_${k}`;
      generateCharacterSheet(this, tk, cfg);
      ensureAllCharacterAnims(this, tk);
    });

    this.physics.world.setBounds(0, 0, this.worldW, this.worldH);
    this.physics.world.gravity.y = 1150;

    this.bgLayer = this.add.container(0, 0).setDepth(0);
    this.platforms = this.physics.add.staticGroup();
    this.npcs = this.physics.add.group({ allowGravity: true });
    this.chickens = this.physics.add.group({ allowGravity: true });
    this.chests = this.physics.add.group({ allowGravity: true });
    this.pickups = this.physics.add.group({ allowGravity: true });
    this.projectiles = this.physics.add.group({ allowGravity: false });
    this.enemyProjectiles = this.physics.add.group({ allowGravity: false });
    this.enemies = this.physics.add.group({ allowGravity: true });

    // Hero Luminous Dragon-Boy Ki Aura & Sacred Halo Layers
    this.auraGround = this.add.image(300, 535, 'aura_ground_glow')
      .setDepth(15).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0);
    this.auraHalo = this.add.image(300, 492, 'aura_halo')
      .setDepth(16).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0);
    this.auraFlameBack = this.add.image(300, 488, 'aura_flame')
      .setDepth(17).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0);
    this.auraFlameFront = this.add.image(300, 492, 'aura_flame')
      .setDepth(23).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0);
    this.kimDanOrb = this.add.image(300, 470, 'kim_dan_orb')
      .setDepth(24).setBlendMode(Phaser.BlendModes.ADD).setVisible(false);
    this.auraMotes = Array.from({ length: 10 }, () => this.add.image(300, 470, 'qi_spark')
      .setDepth(24).setBlendMode(Phaser.BlendModes.ADD).setVisible(false));

    // Hero Sprite
    this.heroTexKey = generateHeroSheet(this, 0);
    ensureAllCharacterAnims(this, this.heroTexKey);

    // Nguyên Thần / Pháp Tướng Giant Spirit Avatar behind Hero (unlocks at Nguyên Thần Cảnh+)
    this.spiritAvatar = this.add.sprite(240, 460, this.heroTexKey, 0)
      .setDepth(17).setScale(1.75).setAlpha(0).setBlendMode(Phaser.BlendModes.ADD);

    this.player = this.physics.add.sprite(240, 480, this.heroTexKey, 0).setDepth(22);
    this.player.setCollideWorldBounds(true);
    this.player.body.setSize(34, 68);
    this.player.body.setOffset(31, 20);
    this.player.play(`${this.heroTexKey}_idle`);
    this.applyHeroArtTint();

    // Orbiting Chân Thủy Swords behind hero
    for (let i = 0; i < 9; i++) {
      const s = this.add.image(this.player.x, this.player.y, 'orbit_sword').setDepth(20).setVisible(false);
      this.orbitSwords.push(s);
    }

    // NPC interaction prompt
    this.npcPrompt = this.add.text(0, 0, '[F] Nói chuyện', {
      fontFamily: 'Inter, sans-serif',
      fontSize: '12px',
      fontStyle: 'bold',
      backgroundColor: 'rgba(15, 23, 42, 0.9)',
      color: '#fde047',
      padding: { x: 8, y: 4 }
    }).setOrigin(0.5).setDepth(45).setVisible(false);

    // Camera
    this.cameras.main.setBounds(0, 0, this.worldW, this.worldH);
    this.cameras.main.startFollow(this.player, true, 0.14, 0.14);
    this.input.addPointer(2);
    this.updateCameraZoom();
    this.scale.on('resize', () => this.updateCameraZoom());

    // Colliders
    this.physics.add.collider(this.player, this.platforms);
    this.physics.add.collider(this.enemies, this.platforms);
    this.physics.add.collider(this.npcs, this.platforms);
    this.physics.add.collider(this.chickens, this.platforms);
    this.physics.add.collider(this.chests, this.platforms);
    this.physics.add.collider(this.pickups, this.platforms);

    this.physics.add.overlap(this.projectiles, this.enemies, this.onProjHitEnemy, null, this);
    this.physics.add.overlap(this.projectiles, this.chickens, this.onHitChicken, null, this);
    this.physics.add.overlap(this.player, this.enemies, this.onPlayerTouchEnemy, null, this);
    this.physics.add.overlap(this.player, this.enemyProjectiles, this.onEnemyOrbHitPlayer, null, this);
    this.physics.add.overlap(this.player, this.pickups, this.onCollectPickup, null, this);
    this.physics.add.overlap(this.player, this.chests, this.onOpenChest, null, this);

    // Keyboard Controls
    this.keys = this.input.keyboard.addKeys({
      a: Phaser.Input.Keyboard.KeyCodes.A,
      d: Phaser.Input.Keyboard.KeyCodes.D,
      w: Phaser.Input.Keyboard.KeyCodes.W,
      s: Phaser.Input.Keyboard.KeyCodes.S,
      left: Phaser.Input.Keyboard.KeyCodes.LEFT,
      right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
      up: Phaser.Input.Keyboard.KeyCodes.UP,
      down: Phaser.Input.Keyboard.KeyCodes.DOWN,
      space: Phaser.Input.Keyboard.KeyCodes.SPACE,
      j: Phaser.Input.Keyboard.KeyCodes.J,
      z: Phaser.Input.Keyboard.KeyCodes.Z,
      k: Phaser.Input.Keyboard.KeyCodes.K,
      x: Phaser.Input.Keyboard.KeyCodes.X,
      c: Phaser.Input.Keyboard.KeyCodes.C,
      l: Phaser.Input.Keyboard.KeyCodes.L,
      shift: Phaser.Input.Keyboard.KeyCodes.SHIFT,
      one: Phaser.Input.Keyboard.KeyCodes.ONE,
      two: Phaser.Input.Keyboard.KeyCodes.TWO,
      three: Phaser.Input.Keyboard.KeyCodes.THREE,
      q: Phaser.Input.Keyboard.KeyCodes.Q,
      e: Phaser.Input.Keyboard.KeyCodes.E,
      r: Phaser.Input.Keyboard.KeyCodes.R,
      f: Phaser.Input.Keyboard.KeyCodes.F
    });

    this.input.keyboard.on('keydown-W', () => this.tryJump());
    this.input.keyboard.on('keydown-UP', () => this.tryJump());
    this.input.keyboard.on('keydown-SPACE', () => this.tryJump());
    this.input.keyboard.on('keydown-J', () => this.tryMeleeAttack());
    this.input.keyboard.on('keydown-Z', () => this.tryMeleeAttack());
    this.input.keyboard.on('keydown-K', () => this.tryKiBlast());
    this.input.keyboard.on('keydown-X', () => this.tryKiBlast());
    this.input.keyboard.on('keydown-L', () => this.tryDash());
    this.input.keyboard.on('keydown-SHIFT', () => this.tryDash());
    this.input.keyboard.on('keydown-ONE', () => this.trySkill1());
    this.input.keyboard.on('keydown-TWO', () => this.trySkill2());
    this.input.keyboard.on('keydown-THREE', () => this.trySkill3());
    this.input.keyboard.on('keydown-Q', () => this.tryEyeOfInsight());
    this.input.keyboard.on('keydown-E', () => this.tryTreasureSeek());
    this.input.keyboard.on('keydown-R', () => this.tryStealth());
    this.input.keyboard.on('keydown-F', () => this.tryTalkNpc());

    this.input.on('pointerdown', (pointer) => {
      if (this.isPaused) return;
      // On touch devices, virtual controls handle movement & combat; only tap-to-slash on desktop or upper arena area
      if (pointer.wasTouch && pointer.y > this.scale.height * 0.56) return;
      if (!pointer.wasTouch && pointer.leftButtonDown()) {
        const wp = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
        this.facing = wp.x >= this.player.x ? 1 : -1;
        this.player.setFlipX(this.facing < 0);
        this.tryMeleeAttack();
      }
    });

    if (this.bridge?.onSceneReady) {
      this.bridge.onSceneReady(this);
    }
  }

  updateCameraZoom() {
    const w = this.scale.width;
    const h = this.scale.height;
    if (w < 520) {
      this.cameras.main.setZoom(0.66);
    } else if (w < 920 || h < 450) {
      this.cameras.main.setZoom(0.8);
    } else {
      this.cameras.main.setZoom(1);
    }
  }

  buildStageEnvironment(act) {
    buildXianxiaStage(this, act);
  }

  applyHeroArtTint() {
    if (!this.player || !isImportedCharacterTexture(this, this.heroTexKey)) return;
    const realm = this.playerState?.majorRealm || 0;
    const style = getHeroRealmStyle(realm);
    const tint = realm > 0 && style.auraColor
      ? Phaser.Display.Color.HexStringToColor(style.auraColor).color
      : 0xffffff;
    this.player.setTint(tint);
    this.spiritAvatar?.setTint(tint);
  }

  syncPlayerState(state, resetHp = false) {
    const prevMajor = this.playerState ? this.playerState.majorRealm : -1;
    const prevSub = this.playerState ? this.playerState.subRealm : -1;
    this.playerState = state;

    const stats = this.getEffectiveStats();
    const prevMax = this.maxHp || stats.maxHp;
    const prevMaxMp = this.maxMp || 100;
    this.maxHp = stats.maxHp;
    this.maxMp = 100 + state.majorRealm * 85 + state.subRealm * 12 + (state.skills.doan_than_quyet || 0) * 35;

    if (resetHp) {
      this.hp = this.maxHp;
      this.mp = this.maxMp;
    } else {
      const ratio = this.hp / prevMax;
      this.hp = Math.min(this.maxHp, Math.max(1, Math.round(ratio * this.maxHp)));
      const mpRatio = this.mp / prevMaxMp;
      this.mp = Math.min(this.maxMp, Math.max(10, Math.round(mpRatio * this.maxMp)));
    }

    // Update Hero Animated Form / Transformation Costume when Major Realm changes!
    if (prevMajor !== state.majorRealm) {
      this.heroTexKey = generateHeroSheet(this, state.majorRealm);
      ensureAllCharacterAnims(this, this.heroTexKey);
      this.player.setTexture(this.heroTexKey, 0);
      this.player.play(`${this.heroTexKey}_idle`);
      if (this.spiritAvatar) {
        this.spiritAvatar.setTexture(this.heroTexKey, 0);
      }
      this.applyHeroArtTint();
    }

    // Play dramatic Breakthrough Aura Pillar when Tu Vi increases!
    if (prevMajor !== -1 && (state.majorRealm > prevMajor || (state.majorRealm === prevMajor && state.subRealm > prevSub))) {
      this.playBreakthroughVfx(state.majorRealm, state.majorRealm > prevMajor);
    }

    this.updateRealmAuraVisuals();
    this.updateOrbitSwordCount();
    this.emitHud();
  }

  updateRealmAuraVisuals() {
    if (!this.playerState) return;
    const r = this.playerState.majorRealm;
    const style = getHeroRealmStyle(r);
    if (style.auraColor) {
      const col = Phaser.Display.Color.HexStringToColor(style.auraColor).color;
      const baseScale = 0.62 + r * 0.1;
      this.auraFlameBack.setTint(col).setAlpha(Math.min(0.85, 0.35 + r * 0.065)).setScale(baseScale);
      this.auraFlameFront.setTint(0xffffff).setAlpha(Math.min(0.42, 0.12 + r * 0.035)).setScale(baseScale * 0.78);
      this.auraGround.setTint(col).setAlpha(Math.min(0.9, 0.4 + r * 0.06)).setScale(0.75 + r * 0.08);
      if (r >= 3) {
        this.auraHalo.setTint(col).setAlpha(Math.min(0.85, 0.3 + (r - 2) * 0.09)).setScale(0.72 + (r - 3) * 0.09);
      } else {
        this.auraHalo.setAlpha(0);
      }
      this.kimDanOrb.setVisible(r >= 4).setTint(col);
      if (this.spiritAvatar) {
        this.spiritAvatar.setTint(col).setAlpha(r >= 5 ? Math.min(0.42, 0.22 + (r - 5) * 0.05) : 0);
      }
    } else {
      this.auraFlameBack.setAlpha(0);
      this.auraFlameFront.setAlpha(0);
      this.auraGround.setAlpha(0);
      this.auraHalo.setAlpha(0);
      this.kimDanOrb.setVisible(false);
      if (this.spiritAvatar) this.spiritAvatar.setAlpha(0);
    }
  }

  playBreakthroughVfx(majorRealm, isMajorBreak) {
    if (!this.player) return;
    const style = getHeroRealmStyle(majorRealm);
    const colHex = style.auraColor || '#38bdf8';
    const col = Phaser.Display.Color.HexStringToColor(colHex).color;
    const px = this.player.x;
    const py = this.player.y;

    // 1. Heavenly Pillar of Light shooting skyward
    const pillar = this.add.image(px, py - 180, 'breakthrough_pillar')
      .setDepth(38).setBlendMode(Phaser.BlendModes.ADD).setTint(col)
      .setScale(isMajorBreak ? 1.5 : 0.9, 1.3).setAlpha(0.95);
    this.tweens.add({
      targets: pillar,
      scaleX: 0.15,
      alpha: 0,
      duration: isMajorBreak ? 950 : 600,
      ease: 'Cubic.easeOut',
      onComplete: () => pillar.destroy()
    });

    // Rotating breakthrough sigil gives the realm-up effect a clear focal point.
    const sigil = this.add.image(px, py - 78, 'aura_halo')
      .setDepth(39).setBlendMode(Phaser.BlendModes.ADD)
      .setTint(isMajorBreak ? 0xfde047 : col)
      .setScale(isMajorBreak ? 1.65 : 1.05, 0.52)
      .setAlpha(0.82);
    this.tweens.add({
      targets: sigil,
      angle: isMajorBreak ? 180 : -140,
      scaleX: 0.25,
      alpha: 0,
      duration: isMajorBreak ? 820 : 560,
      ease: 'Cubic.easeOut',
      onComplete: () => sigil.destroy()
    });

    // 2. Expanding Shockwave Rings
    const ringCount = isMajorBreak ? 2 : 1;
    for (let i = 0; i < ringCount; i++) {
      const ring = this.add.circle(px, py, 24, col, 0.25).setDepth(37).setBlendMode(Phaser.BlendModes.ADD);
      ring.setStrokeStyle(isMajorBreak ? 4 : 2.5, 0xffffff, 0.95);
      this.tweens.add({
        targets: ring,
        radius: (isMajorBreak ? 240 : 140) + i * 70,
        alpha: 0,
        delay: i * 110,
        duration: 550,
        onComplete: () => ring.destroy()
      });
    }

    // 3. Radial Energy Sparks
    const sparkCount = isMajorBreak ? 24 : 12;
    for (let i = 0; i < sparkCount; i++) {
      const ang = (i * Math.PI * 2) / sparkCount;
      const dist = isMajorBreak ? 145 : 90;
      const sp = this.add.image(px, py, 'qi_spark')
        .setDepth(39).setBlendMode(Phaser.BlendModes.ADD)
        .setTint(i % 2 === 0 ? col : 0xffffff)
        .setScale(isMajorBreak ? 0.28 : 0.2).setAlpha(0.95);
      this.tweens.add({
        targets: sp,
        x: px + Math.cos(ang) * dist,
        y: py + Math.sin(ang) * dist - 20,
        alpha: 0,
        scale: 0.04,
        duration: 520,
        ease: 'Cubic.easeOut',
        onComplete: () => sp.destroy()
      });
    }

    this.cameras.main.shake(isMajorBreak ? 220 : 100, isMajorBreak ? 0.008 : 0.003);
  }

  getEffectiveStats() {
    const s = this.playerState;
    if (!s) return { maxHp: 120, atk: 20, def: 6, speed: 240, crit: 0.1, swordCount: 1, realmScale: 1 };
    const base = computeRealmStats(s.majorRealm, s.subRealm, s.boneRootIdx);
    const weapon = WEAPONS[s.equippedWeapon] || WEAPONS.pham_kiem;

    const tierLietDuong = s.skills.liet_duong_cong || 0;
    const tierNguThuy = s.skills.ngu_thuy_dan_cong || 0;
    const tierLongTuong = s.skills.long_tuong_doan_the || 0;
    const tierLuuVan = s.skills.luu_van || 0;
    const tierDoanThan = s.skills.doan_than_quyet || 0;

    // Weapon scales up with Tu Vi so every breakthrough boosts Công Lực dramatically!
    const weaponScale = 1 + s.majorRealm * 0.45 + s.subRealm * 0.08;
    const scaledWeaponAtk = Math.round(weapon.atkBonus * weaponScale);

    const hpMult = 1 + tierLietDuong * 0.1 + tierLongTuong * 0.25;
    const atkMult = 1 + tierLietDuong * 0.12 + tierNguThuy * 0.28;
    const defMult = 1 + tierLongTuong * 0.3;
    const speedBonus = tierLuuVan * 18;
    const crit = Math.min(0.75, 0.08 + weapon.critBonus + tierDoanThan * 0.08);
    const swordCount = Math.min(9, base.swordCount + (tierNguThuy > 0 ? Math.min(4, tierNguThuy) : 0));

    return {
      maxHp: Math.round(base.maxHp * hpMult),
      atk: Math.round((base.atk + scaledWeaponAtk) * atkMult),
      def: Math.round(base.def * defMult),
      speed: Math.min(470, base.speed + 40 + speedBonus),
      crit,
      swordCount,
      realmScale: 1 + s.majorRealm * 0.075
    };
  }

  updateOrbitSwordCount() {
    const count = this.getEffectiveStats().swordCount;
    for (let i = 0; i < 9; i++) {
      this.orbitSwords[i].setVisible(i < count);
    }
  }

  startAct(act, opts = {}) {
    this.currentAct = act;
    this.waveIndex = 0;
    this.endlessWave = 0;
    this.isPaused = false;
    this.attackAnimUntil = 0;
    this.nextMeleeAt = 0;
    this.meleeBufferedUntil = 0;
    this.resetTouchInputs();
    this.clearStageObjects();
    this.buildStageEnvironment(act);
    this.player.setPosition(260, this.groundY - 60);
    this.player.setVelocity(0, 0);
    this.syncPlayerState(this.playerState, true);

    const alreadyCleared = Boolean(this.playerState?.clearedActs?.includes(act.id));
    this.isSafeZone = Boolean(alreadyCleared && !opts.forceCombat && !act.isEndless);
    this.stageActive = !this.isSafeZone;

    this.spawnStageNpcs(act);
    if (act.id === 'act_1') this.spawnChickens(3);
    this.spawnTreasureChests(act.isEndless ? 4 : 3);
    this.spawnStagePortals(act);

    if (this.isSafeZone) {
      this.bridge?.onWaveUpdate?.('✓ Khu An Toàn (Đã Thông Quan) — Vào Cửa Phải đi tiếp hoặc bấm Tái Chiến', 'An Toàn', '✓');
      this.spawnFloatingText(this.player.x, this.player.y - 70, 'Khu An Toàn • Không có địch tập kích', '#34d399');
    } else {
      this.spawnCurrentWave();
    }
    this.emitHud();
  }

  clearStageObjects() {
    this.enemies.getChildren().forEach((e) => {
      e.hpBarBg?.destroy();
      e.hpBarFg?.destroy();
      e.nameTxt?.destroy();
    });
    this.enemies.clear(true, true);
    this.npcs.getChildren().forEach((n) => n.nameTxt?.destroy());
    this.npcs.clear(true, true);
    this.portals.forEach((p) => {
      p.outer?.destroy();
      p.inner?.destroy();
      p.ring?.destroy();
      p.label?.destroy();
    });
    this.portals = [];
    this.nearbyPortal = null;
    this.chickens.clear(true, true);
    this.projectiles.clear(true, true);
    this.enemyProjectiles.clear(true, true);
    this.pickups.clear(true, true);
    this.chests.clear(true, true);
  }

  spawnStagePortals(act) {
    const idx = STORY_ACTS.findIndex((a) => a.id === act.id);
    const nextAct = act.isEndless ? STORY_ACTS[0] : (STORY_ACTS[idx + 1] || STORY_ACTS[0]);

    // Left Portal: Return to Thẩm Phủ (Safe Zone) or enter Vô Tận Bí Cảnh if already at Thẩm Phủ
    const leftTarget = act.id === 'act_1' ? STORY_ACTS.find((a) => a.id === 'endless') : STORY_ACTS[0];
    const leftTitle = act.id === 'act_1' ? '◀ Vô Tận Bí Cảnh' : '◀ Về Thẩm Phủ\n(Khu An Toàn)';
    this.createPortalGate(85, leftTarget.id, leftTitle, true, 0x38bdf8);

    // Right Portal: Advance to Next Story Act (unlocked when cleared or Endless)
    const rightUnlocked = this.isSafeZone || act.isEndless;
    const rightShort = act.isEndless ? 'Về Thẩm Phủ' : `Hồi ${nextAct.number}`;
    const rightTitle = rightUnlocked
      ? `▶ Sang ${rightShort}\n(${nextAct.title.split(':')[0]})`
      : `🔒 Khóa Phong Ấn\n(Diệt hết địch để mở)`;
    this.createPortalGate(this.worldW - 85, nextAct.id, rightTitle, rightUnlocked, rightUnlocked ? 0x34d399 : 0xf43f5e, true, rightShort);
  }

  createPortalGate(x, targetActId, labelText, unlocked, colorHex, isRightExit = false, shortLabel = '') {
    const y = this.groundY - 62;
    const outer = this.add.ellipse(x, y, 62, 118, colorHex, unlocked ? 0.16 : 0.08).setDepth(7);
    outer.setStrokeStyle(3, colorHex, unlocked ? 0.9 : 0.45);
    const inner = this.add.ellipse(x, y, 40, 86, colorHex, unlocked ? 0.25 : 0.06).setDepth(8).setBlendMode(Phaser.BlendModes.ADD);
    const ring = this.add.image(x, y, 'aura_halo').setDepth(8).setScale(0.65).setTint(colorHex).setAlpha(unlocked ? 0.65 : 0.15);
    const label = this.add.text(x, y - 78, labelText, {
      fontFamily: 'Inter, sans-serif',
      fontSize: '11px',
      fontStyle: 'bold',
      color: unlocked ? '#fde047' : '#fda4af',
      backgroundColor: 'rgba(9, 14, 26, 0.85)',
      padding: { x: 7, y: 4 },
      align: 'center'
    }).setOrigin(0.5).setDepth(25);

    this.portals.push({
      x,
      y,
      targetActId,
      unlocked,
      isRightExit,
      shortLabel: shortLabel || (targetActId === 'act_1' ? 'Thẩm Phủ' : 'Vô Tận'),
      outer,
      inner,
      ring,
      label
    });
  }

  unlockRightPortal() {
    const p = this.portals.find((x) => x.isRightExit);
    if (!p) return;
    p.unlocked = true;
    const col = 0x34d399;
    p.outer.setFillStyle(col, 0.22).setStrokeStyle(3, col, 0.95);
    p.inner.setFillStyle(col, 0.35);
    p.ring.setTint(col).setAlpha(0.85);
    p.label.setText(`▶ Cửa Đã Mở!\nSang ${p.shortLabel}`).setColor('#fde047');
    this.emitHud();
  }

  spawnStageNpcs(act) {
    const placements = [];
    if (act.id === 'act_1') {
      placements.push({ id: 'tham_lam_thi', x: 140, y: this.groundY - 60 });
      placements.push({ id: 'tieu_diep', x: 420, y: 400 });
      placements.push({ id: 'thoi_moc_son', x: 640, y: this.groundY - 60 });
      placements.push({ id: 'xuan_nha_dong_nhi', x: 780, y: 310 });
    } else if (act.id === 'act_2') {
      placements.push({ id: 'chung_nguyen_tinh', x: 160, y: this.groundY - 60 });
      placements.push({ id: 'ngu_tuyet_oanh', x: 780, y: 310 });
    } else if (act.id === 'act_4') {
      placements.push({ id: 'phong_uyen_nhi', x: 160, y: this.groundY - 60 });
    } else if (act.id === 'act_6') {
      placements.push({ id: 'tham_huy', x: 180, y: this.groundY - 60 });
    } else {
      placements.push({ id: 'xuan_nha_dong_nhi', x: 130, y: this.groundY - 60 });
    }

    placements.forEach((p) => {
      const cfg = NPC_VISUALS[p.id];
      const tk = `npc_sheet_${p.id}`;
      const npc = this.npcs.create(p.x, p.y, tk, 0).setDepth(16);
      npc.body.setSize(34, 68);
      npc.body.setOffset(31, 20);
      npc.play(`${tk}_idle`);
      npc.npcId = p.id;
      npc.npcMeta = cfg;
      npc.nameTxt = this.add.text(p.x, p.y - 46, cfg.name, {
        fontFamily: 'Inter, sans-serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#a7f3d0',
        stroke: '#000',
        strokeThickness: 3
      }).setOrigin(0.5).setDepth(25);
    });
  }

  spawnChickens(count) {
    for (let i = 0; i < count; i++) {
      const x = Phaser.Math.Between(360, 1200);
      const ch = this.chickens.create(x, this.groundY - 30, 'chicken_npc').setDepth(16);
      ch.setCollideWorldBounds(true);
      ch.setVelocityX(Phaser.Math.Between(-50, 50) || 40);
      ch.hp = 10;
    }
  }

  spawnTreasureChests(count) {
    const spots = [
      { x: 420, y: 420 },
      { x: 780, y: 330 },
      { x: 1560, y: 315 },
      { x: 1920, y: 415 }
    ];
    const hasEye = (this.playerState?.skills?.tam_bao_than_thong || 0) > 0;
    for (let i = 0; i < Math.min(count, spots.length); i++) {
      const c = this.chests.create(spots[i].x, spots[i].y, 'chest_item').setDepth(14);
      c.setAlpha(hasEye ? 0.45 : 0.3);
      c.revealed = false;
    }
  }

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
        this.spawnEnemy({
          type: 'boss_act5',
          name: `Khí Vận Chi Tử Tầng ${this.endlessWave}`,
          hp: Math.round(stats.atk * 16 * mult),
          atk: Math.round(stats.maxHp * 0.2 * mult),
          speed: 170,
          kp: kpBase * 5,
          isBoss: true
        });
      }
      this.bridge?.onWaveUpdate?.(`Vô Tận Bí Cảnh — Đợt ${this.endlessWave}`, this.endlessWave, '∞');
      return;
    }

    const waves = this.currentAct.waves;
    if (this.waveIndex >= waves.length) {
      this.stageActive = false;
      this.unlockRightPortal();
      soundEngine.playBreakthrough();
      this.bridge?.onWaveUpdate?.('✓ Đã Dọn Sạch! Đi qua Cửa Phải ▶ để sang hồi tiếp theo', waves.length, waves.length);
      this.bridge?.onActCleared?.(this.currentAct);
      return;
    }

    const wave = waves[this.waveIndex];
    wave.enemies.forEach((group) => {
      for (let i = 0; i < group.count; i++) {
        this.spawnEnemy(group);
      }
    });
    this.bridge?.onWaveUpdate?.(wave.label, this.waveIndex + 1, waves.length);
    this.spawnFloatingText(this.player.x, this.player.y - 75, wave.label, '#fde047');
  }

  spawnEnemy(cfg) {
    const offset = Phaser.Math.Between(360, 720) * (Math.random() < 0.5 ? 1 : -1);
    const x = Phaser.Math.Clamp(this.player.x + offset, 260, this.worldW - 120);
    const y = this.groundY - 70;
    const tk = `enemy_sheet_${cfg.type || 'ac_no'}`;
    const enemy = this.enemies.create(x, y, tk, 0).setDepth(20);
    enemy.setCollideWorldBounds(true);
    enemy.body.setSize(36, 68);
    enemy.body.setOffset(30, 20);
    if (cfg.isBoss) enemy.setScale(1.22);
    else if (cfg.isMiniBoss) enemy.setScale(1.1);

    enemy.texKey = tk;
    enemy.cfg = cfg;
    enemy.maxHp = cfg.hp;
    enemy.hp = cfg.hp;
    enemy.atk = cfg.atk;
    enemy.moveSpeed = cfg.speed || 120;
    enemy.kpReward = cfg.kp || 10;
    enemy.isBoss = !!cfg.isBoss;
    enemy.isMiniBoss = !!cfg.isMiniBoss;
    enemy.weakenedUntil = 0;
    enemy.stunnedUntil = 0;
    enemy.knockbackUntil = 0;
    enemy.nextJumpAt = this.time.now + Phaser.Math.Between(1800, 4200);
    enemy.nextRangedAt = this.time.now + Phaser.Math.Between(1600, 3000);
    enemy.play(`${tk}_idle`);

    const barW = enemy.isBoss ? 72 : enemy.isMiniBoss ? 54 : 40;
    enemy.hpBarBg = this.add.rectangle(x, y - 48, barW, 5, 0x0f172a, 0.9).setDepth(28);
    enemy.hpBarFg = this.add.rectangle(x, y - 48, barW, 5, enemy.isBoss ? 0xf59e0b : 0xef4444, 1).setDepth(29);
    enemy.hpBarW = barW;

    if (enemy.isBoss || enemy.isMiniBoss) {
      enemy.nameTxt = this.add.text(x, y - 62, cfg.name, {
        fontFamily: 'Inter, sans-serif',
        fontSize: enemy.isBoss ? '13px' : '11px',
        fontStyle: 'bold',
        color: enemy.isBoss ? '#fde047' : '#fda4af',
        stroke: '#000',
        strokeThickness: 3
      }).setOrigin(0.5).setDepth(29);
    }
  }

  setPaused(paused) {
    this.isPaused = paused;
    if (paused) {
      this.resetTouchInputs();
      this.physics.pause();
    } else {
      this.physics.resume();
    }
  }

  healPercent(pct) {
    const heal = Math.round(this.maxHp * pct);
    this.hp = Math.min(this.maxHp, this.hp + heal);
    this.spawnFloatingText(this.player.x, this.player.y - 55, `+${heal} Sinh Lực`, '#34d399');
    this.emitHud();
  }

  update(time, delta) {
    if (this.isPaused || !this.playerState || !this.player?.body) return;

    const stats = this.getEffectiveStats();
    const majorR = this.playerState.majorRealm;
    const style = getHeroRealmStyle(majorR);
    const auraCol = style.auraColor ? Phaser.Display.Color.HexStringToColor(style.auraColor).color : 0x38bdf8;
    const onGround = this.player.body.blocked.down || this.player.body.touching.down;
    if (onGround) {
      const hasLuuVan = (this.playerState.skills.luu_van || 0) > 0;
      this.jumpsLeft = hasLuuVan ? 2 : 1;
    }

    const inAtkAnim = time < this.attackAnimUntil;

    // Dragon-Boy Ki Charging [C] (Keyboard or Virtual Touch)
    this.isCharging = (this.keys.c.isDown || this.touchInput.charge) && onGround && !inAtkAnim;
    if (this.isCharging) {
      this.player.setVelocityX(0);
      if (this.player.anims.currentAnim?.key !== `${this.heroTexKey}_charge`) {
        this.player.play(`${this.heroTexKey}_charge`, true);
      }
      this.mp = Math.min(this.maxMp, this.mp + delta * 0.08);
      this.hp = Math.min(this.maxHp, this.hp + Math.max(0.3, this.maxHp * 0.00025 * delta));
      const pulse = (0.95 + majorR * 0.09) + Math.sin(time * 0.03) * 0.14;
      this.auraFlameBack.setTint(auraCol).setAlpha(0.88).setScale(pulse, pulse * 1.15);
      this.auraFlameFront.setTint(0xffffff).setAlpha(0.45).setScale(pulse * 0.8);
      this.auraGround.setTint(auraCol).setAlpha(0.95).setScale(1.1 + majorR * 0.07);
      if (Math.random() < 0.32) {
        const spark = this.add.image(
          this.player.x + Phaser.Math.Between(-36, 36),
          this.player.y + 30,
          'qi_spark'
        ).setDepth(24).setBlendMode(Phaser.BlendModes.ADD)
          .setTint(auraCol).setScale(0.22).setAlpha(0.9);
        this.tweens.add({
          targets: spark,
          y: spark.y - 88,
          scale: 0.05,
          alpha: 0,
          duration: 380,
          onComplete: () => spark.destroy()
        });
      }
    } else {
      // Passive MP regen
      this.mp = Math.min(this.maxMp, this.mp + delta * 0.015);

      // Horizontal Movement (Keyboard + Touch) — never locked during attacks!
      let vx = 0;
      if (this.keys.a.isDown || this.keys.left.isDown || this.touchInput.left) {
        vx = -stats.speed;
        this.facing = -1;
      } else if (this.keys.d.isDown || this.keys.right.isDown || this.touchInput.right) {
        vx = stats.speed;
        this.facing = 1;
      }
      this.player.setVelocityX(vx);
      this.player.setFlipX(this.facing < 0);

      if (!inAtkAnim) {
        if (!onGround) {
          this.player.play(`${this.heroTexKey}_jump`, true);
        } else if (vx !== 0) {
          this.player.play(`${this.heroTexKey}_run`, true);
        } else {
          this.player.play(`${this.heroTexKey}_idle`, true);
        }
      }

      // Dynamic flickering Dragon-Boy Ki Aura when at Ngưng Khí+
      if (majorR >= 1) {
        const baseScale = 0.62 + majorR * 0.1;
        const flick = 1 + Math.sin(time * 0.018) * 0.07;
        const flick2 = 1 + Math.cos(time * 0.024) * 0.09;
        this.auraFlameBack.setScale(baseScale * flick, baseScale * flick2);
        this.auraFlameFront.setScale(baseScale * 0.78 * flick2, baseScale * 0.82 * flick);
        this.auraGround.setScale((0.75 + majorR * 0.08) * flick);
        // Rising luminous qi sparks at Khí Hải+ (majorR >= 3)
        if (majorR >= 3 && Math.random() < 0.06 + majorR * 0.02) {
          const sp = this.add.image(
            this.player.x + Phaser.Math.Between(-28, 28),
            this.player.y + 26,
            'qi_spark'
          ).setDepth(24).setBlendMode(Phaser.BlendModes.ADD)
            .setTint(majorR >= 7 ? 0xffffff : auraCol).setScale(0.16).setAlpha(0.85);
          this.tweens.add({
            targets: sp,
            y: sp.y - 68,
            scale: 0.03,
            alpha: 0,
            duration: 420,
            onComplete: () => sp.destroy()
          });
        }
        // Crackling Heavenly Lightning at Thông Thiên / Bán Thần (majorR >= 7)
        if (majorR >= 7 && Math.random() < 0.08) {
          const bolt = this.add.image(
            this.player.x + Phaser.Math.Between(-36, 36),
            this.player.y + Phaser.Math.Between(-28, 12),
            'lightning_arc'
          ).setDepth(25).setBlendMode(Phaser.BlendModes.ADD)
            .setTint(majorR >= 8 ? 0xfde047 : 0x67e8f9)
            .setScale(0.65).setRotation(Phaser.Math.FloatBetween(-0.5, 0.5));
          this.tweens.add({ targets: bolt, alpha: 0, duration: 150, onComplete: () => bolt.destroy() });
        }
      }
    }

    // Mirror Nguyên Thần / Pháp Tướng Giant Spirit Avatar behind Thẩm Dục
    if (this.spiritAvatar && majorR >= 5) {
      this.spiritAvatar.setPosition(this.player.x - this.facing * 12, this.player.y - 26);
      this.spiritAvatar.setFlipX(this.facing < 0);
      this.spiritAvatar.setFrame(this.player.frame.name);
      this.spiritAvatar.setScale(majorR >= 6 ? 1.95 : 1.7);
    }

    // Smooth hold-to-attack & buffered combo execution
    if (this.keys.j.isDown || this.keys.z.isDown || this.touchInput.meleeHold || time < this.meleeBufferedUntil) {
      if (time >= this.nextMeleeAt) {
        this.meleeBufferedUntil = 0;
        this.tryMeleeAttack();
      }
    } else if (this.keys.k.isDown || this.keys.x.isDown || this.touchInput.kiHold) {
      if (time >= this.cooldowns.kiBlast) {
        this.tryKiBlast();
      }
    }

    // Position Luminous Aura & Sacred Halo layers around hero
    this.auraGround.setPosition(this.player.x, this.player.y + 34);
    this.auraFlameBack.setPosition(this.player.x, this.player.y - 10);
    this.auraFlameFront.setPosition(this.player.x, this.player.y - 6);
    this.auraHalo.setPosition(this.player.x, this.player.y - 6);
    this.auraHalo.setRotation(time * 0.0014);
    if (majorR >= 3) {
      const haloPulse = 1 + Math.sin(time * 0.0034) * 0.06;
      const haloScale = (0.72 + (majorR - 3) * 0.09) * haloPulse;
      this.auraHalo.setScale(haloScale, haloScale * (0.92 + Math.sin(time * 0.0021) * 0.04));
    }
    this.auraFlameBack.setRotation(Math.sin(time * 0.0013) * 0.035);
    this.auraFlameFront.setRotation(-Math.cos(time * 0.0017) * 0.05);

    const moteCount = majorR >= 5 ? 10 : majorR >= 3 ? 8 : majorR >= 1 ? 5 : 0;
    this.auraMotes.forEach((mote, index) => {
      if (index >= moteCount) {
        mote.setVisible(false);
        return;
      }
      const angle = time * (0.0012 + index * 0.00004) + index * (Math.PI * 2 / moteCount);
      const radius = 28 + (index % 3) * 7 + majorR * 1.5;
      mote.setVisible(true)
        .setPosition(
          this.player.x + Math.cos(angle) * radius,
          this.player.y - 18 + Math.sin(angle * 1.7) * (20 + majorR)
        )
        .setTint(auraCol)
        .setScale(0.12 + (index % 3) * 0.025)
        .setAlpha(0.38 + (Math.sin(time * 0.004 + index) + 1) * 0.16);
    });

    if (this.kimDanOrb.visible) {
      const kAng = time * 0.004;
      this.kimDanOrb.setPosition(
        this.player.x + Math.cos(kAng) * 34,
        this.player.y - 14 + Math.sin(kAng * 2) * 10
      );
    }

    // Stealth timeout
    if (this.stealthActive && time > this.stealthEndTime) {
      this.stealthActive = false;
      this.player.setAlpha(1);
    }

    // Orbiting Chân Thủy Swords arranged in a fan arc behind hero!
    this.orbitAngle += delta * 0.003;
    const count = stats.swordCount;
    for (let i = 0; i < count; i++) {
      const spread = (i - (count - 1) / 2) * 0.28;
      const sx = this.player.x - this.facing * 28 + Math.sin(spread) * 26;
      const sy = this.player.y - 16 - Math.cos(spread) * 28 + Math.sin(this.orbitAngle + i) * 4;
      this.orbitSwords[i].setPosition(sx, sy);
      this.orbitSwords[i].setRotation(this.facing > 0 ? 0.35 + spread * 0.5 : -0.35 - spread * 0.5);
    }

    // Check nearby Portal Gate & NPC
    this.nearbyPortal = null;
    this.portals.forEach((p) => {
      if (p.unlocked && p.ring) p.ring.rotation += delta * 0.0022;
      if (Phaser.Math.Distance.Between(this.player.x, this.player.y, p.x, p.y) < 95) {
        this.nearbyPortal = p;
      }
    });

    this.nearbyNpc = null;
    this.npcs.getChildren().forEach((n) => {
      if (!n.active) return;
      n.nameTxt?.setPosition(n.x, n.y - 46);
      if (Phaser.Math.Distance.Between(this.player.x, this.player.y, n.x, n.y) < 95) {
        this.nearbyNpc = n;
      }
    });

    if (this.nearbyPortal) {
      const msg = this.nearbyPortal.unlocked ? `[F] Vào Cửa → ${this.nearbyPortal.shortLabel}` : '🔒 Diệt hết địch để mở cửa!';
      this.npcPrompt.setText(msg).setPosition(this.nearbyPortal.x, this.nearbyPortal.y - 115).setVisible(true);
    } else if (this.nearbyNpc) {
      this.npcPrompt.setText('[F] Nói chuyện').setPosition(this.nearbyNpc.x, this.nearbyNpc.y - 68).setVisible(true);
    } else {
      this.npcPrompt.setVisible(false);
    }

    // Chicken wandering (safe body guard)
    this.chickens.getChildren().forEach((ch) => {
      if (!ch.active || !ch.body) return;
      if (ch.body.blocked.left) ch.setVelocityX(55);
      else if (ch.body.blocked.right) ch.setVelocityX(-55);
      ch.setFlipX(ch.body.velocity.x < 0);
    });

    // Enemy Side-Scrolling AI (safe body guard + knockback/hurt animation!)
    this.enemies.getChildren().forEach((e) => {
      if (!e.active || !e.body) return;
      if (e.knockbackUntil > time) {
        e.play(`${e.texKey}_hurt`, true);
      } else if (e.stunnedUntil > time) {
        e.setVelocityX(0);
        e.play(`${e.texKey}_hurt`, true);
      } else {
        const dx = this.player.x - e.x;
        const dy = this.player.y - e.y;
        const spd = this.stealthActive ? e.moveSpeed * 0.35 : e.moveSpeed;
        if (Math.abs(dx) > 36) {
          e.setVelocityX(dx > 0 ? spd : -spd);
          e.setFlipX(dx < 0);
          e.play(`${e.texKey}_run`, true);
        } else {
          e.setVelocityX(0);
          e.play(`${e.texKey}_idle`, true);
        }

        // Jump up toward player if player is on elevated roof/platform
        if (dy < -70 && (e.body.blocked.down || e.body.touching.down) && time > e.nextJumpAt) {
          e.setVelocityY(-590);
          e.nextJumpAt = time + Phaser.Math.Between(1800, 3200);
        }

        // Ranged Ki attack for bosses/elites
        if ((e.isBoss || e.isMiniBoss) && !this.stealthActive && time > e.nextRangedAt && Math.abs(dx) < 620) {
          e.nextRangedAt = time + (e.isBoss ? 2200 : 3200);
          const orb = this.enemyProjectiles.create(e.x, e.y - 6, 'enemy_blast').setDepth(24);
          if (orb?.body) {
            orb.atk = e.atk;
            const dir = dx >= 0 ? 1 : -1;
            orb.setVelocityX(dir * 340);
            this.time.delayedCall(2000, () => { if (orb.active) orb.destroy(); });
          }
        }
      }

      e.hpBarBg?.setPosition(e.x, e.y - 48);
      if (e.hpBarFg) {
        const ratio = Math.max(0, e.hp / e.maxHp);
        e.hpBarFg.setPosition(e.x - (e.hpBarW * (1 - ratio)) / 2, e.y - 48);
        e.hpBarFg.width = Math.max(1, e.hpBarW * ratio);
      }
      e.nameTxt?.setPosition(e.x, e.y - 62);
    });

    // Pickups magnet
    this.pickups.getChildren().forEach((p) => {
      if (!p.active || !p.body) return;
      if (Phaser.Math.Distance.Between(p.x, p.y, this.player.x, this.player.y) < 180) {
        this.physics.moveToObject(p, this.player, 380);
      }
    });

    if (Math.floor(time / 120) !== Math.floor((time - delta) / 120)) {
      this.emitHud();
    }
  }

  tryJump() {
    if (this.isPaused || !this.playerState || this.jumpsLeft <= 0 || !this.player?.body) return;
    this.jumpsLeft -= 1;
    this.player.setVelocityY(-610);
    soundEngine.playSwordSlash();
  }

  // Cận chiến vung kiếm combo 3 đòn mượt mà — Auto-face địch gần + Hitbox rộng + An toàn tuyệt đối
  tryMeleeAttack() {
    if (this.isPaused || !this.playerState || !this.player?.body) return;
    const now = this.time.now;
    if (now < this.nextMeleeAt) {
      this.meleeBufferedUntil = now + 150;
      return;
    }

    // Auto-face nearest enemy within 150px if player isn't holding left/right
    const holdingDir = this.keys.a.isDown || this.keys.left.isDown || this.touchInput.left ||
      this.keys.d.isDown || this.keys.right.isDown || this.touchInput.right;
    if (!holdingDir) {
      let nearest = null;
      let bestDist = 155;
      this.enemies.getChildren().forEach((e) => {
        if (!e.active) return;
        const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, e.x, e.y);
        if (d < bestDist) {
          bestDist = d;
          nearest = e;
        }
      });
      if (nearest) {
        this.facing = nearest.x >= this.player.x ? 1 : -1;
        this.player.setFlipX(this.facing < 0);
      }
    }

    if (now > this.comboResetAt) {
      this.comboStep = 0;
    }
    const step = this.comboStep;
    this.comboStep = (this.comboStep + 1) % 3;
    this.comboResetAt = now + 850;
    this.nextMeleeAt = now + (step === 2 ? 230 : 165);
    this.attackAnimUntil = now + 220;

    const animName = step === 0 ? `${this.heroTexKey}_atk1` : step === 1 ? `${this.heroTexKey}_atk2` : `${this.heroTexKey}_atk3`;
    this.player.play(animName, true);
    soundEngine.playSwordSlash();

    // Subtle forward lunge on ground
    this.player.x = Phaser.Math.Clamp(this.player.x + this.facing * (step === 2 ? 14 : 7), 30, this.worldW - 30);

    const stats = this.getEffectiveStats();
    const reachX = this.player.x + this.facing * 48;
    const reachY = this.player.y;

    // Distinct crescent slash arc scaling with Tu Vi!
    const slashScale = (step === 2 ? 1.55 : 1.25) * stats.realmScale;
    const slash = this.add.image(reachX, reachY - (step === 1 ? 8 : 0), 'slash_arc')
      .setDepth(26).setBlendMode(Phaser.BlendModes.ADD);
    slash.setFlipX(this.facing < 0);
    slash.setRotation(step === 1 ? -0.45 * this.facing : step === 2 ? 0.35 * this.facing : 0);
    slash.setScale(slashScale);
    slash.setTint(step === 2 ? 0xfde047 : step === 1 ? 0x67e8f9 : 0x38bdf8);
    this.tweens.add({ targets: slash, alpha: 0, scale: slashScale * 1.25, duration: 180, onComplete: () => slash.destroy() });

    const maxReach = (step === 2 ? 145 : 128) * Math.min(1.5, stats.realmScale);

    // Snapshot array so destroying killed enemies mid-loop NEVER breaks iteration or calls setVelocityX on destroyed body!
    this.enemies.getChildren().slice().forEach((e) => {
      if (!e.active || !e.body) return;
      const dx = (e.x - this.player.x) * this.facing;
      const dy = Math.abs(e.y - this.player.y);
      if (dx >= -34 && dx <= maxReach && dy <= 96) {
        const mult = step === 2 ? 1.65 : step === 1 ? 1.25 : 1.05;
        this.applyHeroDamage(e, Math.round(stats.atk * mult), true);
        // CRITICAL: check e.active && e.body AFTER applyHeroDamage in case enemy died!
        if (e.active && e.body) {
          e.knockbackUntil = now + (step === 2 ? 260 : 180);
          e.setVelocityX(this.facing * (step === 2 ? 230 : 145));
          e.setVelocityY(step === 2 ? -170 : -90);
        }
      }
    });

    this.chickens.getChildren().slice().forEach((ch) => {
      if (!ch.active || !ch.body) return;
      const dx = (ch.x - this.player.x) * this.facing;
      const dy = Math.abs(ch.y - this.player.y);
      if (dx >= -34 && dx <= maxReach && dy <= 96) {
        this.onHitChicken(null, ch);
      }
    });
  }

  // Phóng Chân Thủy Phi Kiếm (K / X)
  tryKiBlast() {
    if (this.isPaused || !this.playerState) return;
    const now = this.time.now;
    if (now < this.cooldowns.kiBlast) return;
    if (this.mp < 10) {
      this.spawnFloatingText(this.player.x, this.player.y - 54, 'Hết Linh Lực! Giữ [C] Tụ Khí', '#38bdf8');
      this.cooldowns.kiBlast = now + 450;
      return;
    }
    this.cooldowns.kiBlast = now + 320;
    this.mp -= 10;
    this.attackAnimUntil = now + 200;

    this.player.play(`${this.heroTexKey}_cast`, true);
    soundEngine.playSwordSlash();
    const stats = this.getEffectiveStats();
    const shotCount = stats.swordCount >= 6 ? 2 : 1;
    for (let i = 0; i < shotCount; i++) {
      const yOff = shotCount === 2 ? (i === 0 ? -14 : 6) : -6;
      const proj = this.projectiles.create(this.player.x + this.facing * 32, this.player.y + yOff, 'chan_thuy_proj').setDepth(24);
      proj.setFlipX(this.facing < 0);
      proj.setVelocityX(this.facing * 740);
      proj.damage = Math.round(stats.atk * (shotCount === 2 ? 0.85 : 1.2));
      proj.pierce = stats.swordCount >= 5 ? 2 : 1;
      proj.hitSet = new Set();
      this.time.delayedCall(1200, () => { if (proj.active) proj.destroy(); });
    }
    this.emitHud();
  }

  tryDash() {
    if (this.isPaused || !this.playerState) return;
    const tier = this.playerState.skills.luu_van || 0;
    if (tier <= 0) {
      this.spawnFloatingText(this.player.x, this.player.y - 50, 'Chưa học «Lưu Vân»!', '#94a3b8');
      return;
    }
    const now = this.time.now;
    if (now < this.cooldowns.dash) return;
    this.cooldowns.dash = now + Math.max(750, 1900 - tier * 220);
    this.invulnUntil = now + 450;
    this.attackAnimUntil = now + 180;

    for (let i = 0; i < 4; i++) {
      const ghost = this.add.image(this.player.x, this.player.y, this.heroTexKey, 4)
        .setFlipX(this.facing < 0).setAlpha(0.48 - i * 0.1).setTint(0x38bdf8).setDepth(19);
      this.tweens.add({ targets: ghost, alpha: 0, duration: 240, onComplete: () => ghost.destroy() });
      this.player.x = Phaser.Math.Clamp(this.player.x + this.facing * 46, 30, this.worldW - 30);
    }
    soundEngine.playSwordSlash();
  }

  trySkill1() {
    if (this.isPaused || !this.playerState) return;
    const tier = this.playerState.skills.than_mach_13_kiem || 0;
    if (tier <= 0) {
      this.spawnFloatingText(this.player.x, this.player.y - 50, 'Chưa học «Thần Mạch 13 Kiếm»!', '#94a3b8');
      return;
    }
    const now = this.time.now;
    if (now < this.cooldowns.skill1) return;
    if (this.mp < 20) {
      this.spawnFloatingText(this.player.x, this.player.y - 54, 'Thiếu Linh Lực (20)!', '#38bdf8');
      return;
    }
    this.cooldowns.skill1 = now + 3800;
    this.mp -= 20;
    this.attackAnimUntil = now + 320;
    this.invulnUntil = Math.max(this.invulnUntil, now + 280);

    soundEngine.playSkillBurst();
    const stats = this.getEffectiveStats();
    const mult = MASTERY_TIERS[tier].mult * 1.45;
    this.player.play(`${this.heroTexKey}_cast`, true);

    // 2 Shadow-clone forward dash slashes!
    for (let g = 0; g < 2; g++) {
      const clone = this.add.image(this.player.x + this.facing * (g * 26), this.player.y, this.heroTexKey, 16)
        .setFlipX(this.facing < 0).setAlpha(0.55).setTint(0xfde047).setDepth(21).setBlendMode(Phaser.BlendModes.ADD);
      this.tweens.add({ targets: clone, alpha: 0, x: clone.x + this.facing * 40, duration: 240, onComplete: () => clone.destroy() });
    }
    this.player.x = Phaser.Math.Clamp(this.player.x + this.facing * 55, 30, this.worldW - 30);

    // 13 Fan-Shaped Golden-Cyan Crescent Sword Waves (Thần Mạch Thập Tam Kiếm!)
    for (let i = -6; i <= 6; i++) {
      const ang = (this.facing > 0 ? 0 : Math.PI) + i * 0.085;
      const proj = this.projectiles.create(this.player.x + this.facing * 28, this.player.y - 6, 'crescent_wave')
        .setDepth(25).setBlendMode(Phaser.BlendModes.ADD);
      proj.setScale((0.75 + Math.abs(i) * 0.03) * Math.min(1.4, stats.realmScale));
      proj.setRotation(ang);
      proj.damage = Math.round(stats.atk * mult * 0.72);
      proj.pierce = 4;
      proj.hitSet = new Set();
      this.physics.velocityFromRotation(ang, 820, proj.body.velocity);
      this.time.delayedCall(750, () => { if (proj.active) proj.destroy(); });
    }
    this.spawnFloatingText(this.player.x, this.player.y - 62, 'Thần Mạch Thập Tam Kiếm!', '#fde047');
    this.cameras.main.shake(140, 0.005);
    this.emitHud();
  }

  trySkill2() {
    if (this.isPaused || !this.playerState) return;
    const tier = this.playerState.skills.huyet_thi_trao || 0;
    if (tier <= 0) {
      this.spawnFloatingText(this.player.x, this.player.y - 50, 'Chưa học «Huyết Thi Trảo»!', '#94a3b8');
      return;
    }
    const now = this.time.now;
    if (now < this.cooldowns.skill2) return;
    if (this.mp < 25) {
      this.spawnFloatingText(this.player.x, this.player.y - 54, 'Thiếu Linh Lực (25)!', '#38bdf8');
      return;
    }
    this.cooldowns.skill2 = now + 5200;
    this.mp -= 25;
    this.attackAnimUntil = now + 290;
    this.player.play(`${this.heroTexKey}_atk3`, true);

    soundEngine.playSkillBurst();
    const stats = this.getEffectiveStats();
    const radius = 240 + tier * 25;

    // 5 Crimson Claw Slash Marks tearing both sides + Crimson Shockwave!
    [1, -1].forEach((dir) => {
      const claw = this.add.image(this.player.x + dir * 68, this.player.y - 6, 'claw_slash')
        .setDepth(27).setFlipX(dir < 0).setScale(1.15 * Math.min(1.4, stats.realmScale)).setBlendMode(Phaser.BlendModes.ADD);
      this.tweens.add({ targets: claw, x: claw.x + dir * 32, alpha: 0, scale: claw.scale * 1.25, duration: 280, onComplete: () => claw.destroy() });
    });

    const ring = this.add.circle(this.player.x, this.player.y, 26, 0xf43f5e, 0.35).setDepth(24);
    ring.setStrokeStyle(3.5, 0xfb7185, 0.95);
    this.tweens.add({ targets: ring, radius, alpha: 0, duration: 360, onComplete: () => ring.destroy() });

    let heal = 0;
    this.enemies.getChildren().slice().forEach((e) => {
      if (!e.active) return;
      if (Phaser.Math.Distance.Between(this.player.x, this.player.y, e.x, e.y) <= radius) {
        const ex = e.x;
        const ey = e.y;
        const dmg = Math.round(stats.atk * (1.95 + tier * 0.45));
        e.stunnedUntil = now + 1400;
        e.knockbackUntil = now + 220;
        this.applyHeroDamage(e, dmg, false, true);
        heal += Math.round(dmg * 0.16);
        // Blood-steal orbs flying back to Thẩm Dục!
        const bOrb = this.add.circle(ex, ey, 6, 0xf43f5e, 0.95).setDepth(28).setBlendMode(Phaser.BlendModes.ADD);
        this.tweens.add({ targets: bOrb, x: this.player.x, y: this.player.y, duration: 320, onComplete: () => bOrb.destroy() });
      }
    });
    if (heal > 0) this.hp = Math.min(this.maxHp, this.hp + Math.min(heal, Math.round(this.maxHp * 0.35)));
    this.spawnFloatingText(this.player.x, this.player.y - 62, 'Huyết Thi Trảo • Đoạt Huyết!', '#fb7185');
    this.emitHud();
  }

  trySkill3() {
    if (this.isPaused || !this.playerState) return;
    const tier = this.playerState.skills.cuu_kiem_tram_thien || 0;
    if (tier <= 0) {
      this.spawnFloatingText(this.player.x, this.player.y - 50, 'Chưa mở «Cửu Kiếm Trảm Thiên Trận»!', '#94a3b8');
      return;
    }
    const now = this.time.now;
    if (now < this.cooldowns.skill3) return;
    if (this.mp < 40) {
      this.spawnFloatingText(this.player.x, this.player.y - 54, 'Thiếu Linh Lực (40)!', '#38bdf8');
      return;
    }
    this.cooldowns.skill3 = now + 8500;
    this.mp -= 40;
    this.attackAnimUntil = now + 380;
    this.player.play(`${this.heroTexKey}_cast`, true);

    soundEngine.playBreakthrough();
    const stats = this.getEffectiveStats();
    const dmg = Math.round(stats.atk * (2.65 + tier * 0.7));
    this.spawnFloatingText(this.player.x, this.player.y - 70, 'CỬU KIẾM TRẢM THIÊN TRẬN!', '#22d3ee');
    this.cameras.main.shake(260, 0.01);

    // Rotating Sacred Sky Formation Array overhead
    const skyArray = this.add.image(this.player.x, 95, 'aura_halo')
      .setDepth(25).setBlendMode(Phaser.BlendModes.ADD).setTint(0xfde047).setScale(4.2, 0.9).setAlpha(0.9);
    this.tweens.add({ targets: skyArray, angle: 120, alpha: 0, duration: 950, onComplete: () => skyArray.destroy() });

    // 9 Giant Heaven Blades crashing down and exploding into light pillars!
    for (let i = 0; i < 9; i++) {
      this.time.delayedCall(i * 60, () => {
        if (!this.scene || !this.scene.isActive()) return;
        const sx = this.player.x + (i - 4) * 90;
        const proj = this.projectiles.create(sx, 85, 'heaven_sword').setDepth(26).setBlendMode(Phaser.BlendModes.ADD);
        proj.setScale(1.15 * Math.min(1.35, stats.realmScale));
        proj.damage = dmg;
        proj.pierce = 6;
        proj.hitSet = new Set();
        proj.setVelocityY(950);
        this.time.delayedCall(620, () => {
          if (proj.active) {
            const burst = this.add.image(proj.x, this.groundY - 120, 'breakthrough_pillar')
              .setDepth(24).setBlendMode(Phaser.BlendModes.ADD).setTint(0x22d3ee).setScale(0.45, 0.5).setAlpha(0.75);
            this.tweens.add({ targets: burst, scaleX: 0.05, alpha: 0, duration: 260, onComplete: () => burst.destroy() });
            proj.destroy();
          }
        });
      });
    }
    this.emitHud();
  }

  tryEyeOfInsight() {
    if (this.isPaused || !this.playerState) return;
    const tier = this.playerState.skills.nhin_ro_chi_nhan || 0;
    if (tier <= 0) {
      this.spawnFloatingText(this.player.x, this.player.y - 50, 'Chưa mở «Nhìn Rõ Chi Nhãn»!', '#94a3b8');
      return;
    }
    const now = this.time.now;
    if (now < this.cooldowns.eye) return;
    this.cooldowns.eye = now + 7000;
    soundEngine.playScanEye();

    // Eye-Beam Sweep Triangle from Thẩm Dục's eyes
    const beam = this.add.triangle(this.player.x + this.facing * 240, this.player.y - 20, 0, 80, 480, 0, 480, 160, 0x22d3ee, 0.25)
      .setDepth(30).setBlendMode(Phaser.BlendModes.ADD);
    if (this.facing < 0) beam.setFlipX(true);
    this.tweens.add({ targets: beam, alpha: 0, duration: 420, onComplete: () => beam.destroy() });

    const scanned = [];
    this.enemies.getChildren().forEach((e) => {
      if (!e.active) return;
      e.weakenedUntil = now + 8000;
      const lock = this.add.circle(e.x, e.y, 26, 0xef4444, 0.15).setDepth(31);
      lock.setStrokeStyle(2, 0x22d3ee, 0.9);
      this.tweens.add({ targets: lock, scale: 1.5, alpha: 0, duration: 550, onComplete: () => lock.destroy() });

      const tag = this.add.text(e.x, e.y - 86, `[Soi Thấu] ${e.cfg.name}\nHP: ${e.hp}/${e.maxHp} • Yếu Điểm +25%`, {
        fontFamily: 'Inter, sans-serif',
        fontSize: '10px',
        backgroundColor: 'rgba(8, 27, 38, 0.88)',
        color: '#22d3ee',
        padding: { x: 6, y: 3 },
        align: 'center'
      }).setOrigin(0.5).setDepth(35);
      this.time.delayedCall(3200, () => tag.destroy());
      if (e.cfg.profileId && CHARACTER_PROFILES[e.cfg.profileId]) scanned.push(e.cfg.profileId);
    });
    if (scanned.length > 0) this.bridge?.onScanProfiles?.(scanned);
    this.spawnFloatingText(this.player.x, this.player.y - 62, 'Nhìn Rõ Chi Nhãn: Lộ Yếu Điểm!', '#22d3ee');
  }

  tryTreasureSeek() {
    if (this.isPaused || !this.playerState) return;
    const tier = this.playerState.skills.tam_bao_than_thong || 0;
    if (tier <= 0) {
      this.spawnFloatingText(this.player.x, this.player.y - 50, 'Chưa mở «Tầm Bảo Thần Thông»!', '#94a3b8');
      return;
    }
    const now = this.time.now;
    if (now < this.cooldowns.treasure) return;
    this.cooldowns.treasure = now + 11000;
    soundEngine.playTreasurePing();

    const wave = this.add.circle(this.player.x, this.player.y, 24, 0xfbbf24, 0.1).setDepth(28);
    wave.setStrokeStyle(3, 0xfde047, 0.9);
    this.tweens.add({ targets: wave, radius: 680, alpha: 0, duration: 650, onComplete: () => wave.destroy() });

    let found = 0;
    this.chests.getChildren().forEach((c) => {
      if (!c.active) return;
      c.setAlpha(1);
      c.revealed = true;
      found++;
      const pillar = this.add.image(c.x, c.y - 110, 'breakthrough_pillar')
        .setDepth(24).setBlendMode(Phaser.BlendModes.ADD).setTint(0xfde047).setScale(0.35, 0.55).setAlpha(0.8);
      this.tweens.add({ targets: pillar, alpha: 0, duration: 1100, onComplete: () => pillar.destroy() });
    });
    if (found === 0) this.spawnTreasureChests(2);
    this.spawnFloatingText(this.player.x, this.player.y - 62, 'Tầm Bảo Thần Thông: Hiện Bảo Rương!', '#fde047');
  }

  tryStealth() {
    if (this.isPaused || !this.playerState) return;
    const tier = this.playerState.skills.an_khi_quyet || 0;
    if (tier <= 0) {
      this.spawnFloatingText(this.player.x, this.player.y - 50, 'Chưa học «Ẩn Khí Quyết»!', '#94a3b8');
      return;
    }
    const now = this.time.now;
    if (now < this.cooldowns.stealth) return;
    this.cooldowns.stealth = now + 9500;
    this.stealthActive = true;
    this.stealthEndTime = now + 4500 + tier * 700;
    this.player.setAlpha(0.38);

    // Ink-smoke veil burst around Thẩm Dục
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI * 2) / 8;
      const sm = this.add.circle(this.player.x, this.player.y, 12, 0x334155, 0.65).setDepth(26);
      this.tweens.add({
        targets: sm,
        x: this.player.x + Math.cos(ang) * 42,
        y: this.player.y + Math.sin(ang) * 42,
        alpha: 0,
        scale: 1.5,
        duration: 360,
        onComplete: () => sm.destroy()
      });
    }
    soundEngine.playStealth();
    this.spawnFloatingText(this.player.x, this.player.y - 62, 'Ẩn Khí Quyết: Lão Lục (2.5x Crit)!', '#94a3b8');
  }

  tryTalkNpc() {
    if (this.isPaused) return;
    if (this.nearbyPortal) {
      this.tryUsePortal();
      return;
    }
    if (!this.nearbyNpc) return;
    const npc = this.nearbyNpc;
    soundEngine.playSystemPing();
    this.bridge?.onNpcTalk?.(npc.npcId, npc.npcMeta.line);
  }

  tryUsePortal() {
    if (this.isPaused || !this.nearbyPortal) return;
    if (!this.nearbyPortal.unlocked) {
      this.spawnFloatingText(this.player.x, this.player.y - 60, 'Hãy hạ gục toàn bộ địch trước khi qua cửa!', '#fb7185');
      return;
    }
    soundEngine.playTreasurePing();
    this.bridge?.onUsePortal?.(this.nearbyPortal.targetActId);
  }

  onProjHitEnemy(proj, enemy) {
    if (!proj.active || !enemy.active) return;
    if (proj.hitSet && proj.hitSet.has(enemy)) return;
    if (proj.hitSet) proj.hitSet.add(enemy);

    this.applyHeroDamage(enemy, proj.damage, false);
    proj.pierce = (proj.pierce || 1) - 1;
    if (proj.pierce <= 0) proj.destroy();
  }

  applyHeroDamage(enemy, rawAmount, isMelee, forceCrit = false) {
    if (!enemy.active) return;
    const stats = this.getEffectiveStats();
    let dmg = rawAmount;
    let isCrit = forceCrit || Math.random() < stats.crit;

    if (this.stealthActive) {
      this.stealthActive = false;
      this.player.setAlpha(1);
      dmg = Math.round(dmg * 2.5);
      isCrit = true;
      this.spawnFloatingText(enemy.x, enemy.y - 60, 'LÃO LỤC ÁM SÁT!', '#fde047');
    } else if (isCrit && !forceCrit) {
      dmg = Math.round(dmg * 1.75);
    }

    if (enemy.weakenedUntil > this.time.now) {
      dmg = Math.round(dmg * 1.25);
    }

    enemy.hp -= dmg;
    soundEngine.playHit();
    const hitSpark = this.add.image(enemy.x, enemy.y - 12, 'qi_spark')
      .setDepth(32).setBlendMode(Phaser.BlendModes.ADD)
      .setTint(isCrit ? 0xfde047 : 0xffffff)
      .setScale(isCrit ? 0.42 : 0.26).setAlpha(0.9);
    this.tweens.add({
      targets: hitSpark,
      x: enemy.x + Phaser.Math.Between(-8, 8),
      y: enemy.y - (isCrit ? 30 : 22),
      scale: 0.04,
      alpha: 0,
      duration: isCrit ? 220 : 150,
      onComplete: () => hitSpark.destroy()
    });
    enemy.setTintFill(0xffffff);
    this.time.delayedCall(75, () => { if (enemy.active) enemy.clearTint(); });

    // Lý Thất (Hồi 3 Boss) kích hoạt Thương Lão Tàn Hồn khi dưới 50% HP!
    if (enemy.active && enemy.cfg?.profileId === 'ly_that' && !enemy.thuongLaoAwakened && enemy.hp > 0 && enemy.hp <= enemy.maxHp * 0.5) {
      enemy.thuongLaoAwakened = true;
      enemy.atk = Math.round(enemy.atk * 1.35);
      enemy.moveSpeed = Math.round(enemy.moveSpeed * 1.2);
      const aura = this.add.circle(enemy.x, enemy.y, 48, 0x34d399, 0.3).setDepth(24);
      this.tweens.add({ targets: aura, radius: 130, alpha: 0, duration: 500, onComplete: () => aura.destroy() });
      this.spawnFloatingText(enemy.x, enemy.y - 82, 'THƯƠNG LÃO TÀN HỒN HỘ THÂN!', '#34d399', '14px');
    }

    this.spawnFloatingText(
      enemy.x + Phaser.Math.Between(-12, 12),
      enemy.y - 36,
      isCrit ? `${dmg}!` : `${dmg}`,
      isCrit ? '#fde047' : '#ffffff',
      isCrit ? '16px' : '13px'
    );

    if (isMelee) this.cameras.main.shake(60, 0.0025);

    if (enemy.hp <= 0) {
      this.killEnemy(enemy);
    }
  }

  onHitChicken(proj, ch) {
    if (proj && proj.active) proj.destroy();
    if (!ch.active) return;
    ch.destroy();
    soundEngine.playSystemPing();
    this.spawnFloatingText(ch.x, ch.y - 24, 'ĐỐT! +0.1 Điểm Giết Chóc (Gia súc)', '#fbbf24');
    this.bridge?.onCollectKp?.(0.1);
  }

  killEnemy(enemy) {
    const x = enemy.x;
    const y = enemy.y;
    const kp = enemy.kpReward || 10;
    const isBoss = enemy.isBoss;
    const cfg = enemy.cfg;

    enemy.hpBarBg?.destroy();
    enemy.hpBarFg?.destroy();
    enemy.nameTxt?.destroy();
    enemy.destroy();

    soundEngine.playKill();

    const orb = this.pickups.create(x, y - 10, 'kp_orb').setDepth(18);
    orb.setVelocity(Phaser.Math.Between(-40, 40), -180);
    orb.kind = 'kp';
    orb.amount = kp;

    if (isBoss || Math.random() < 0.3) {
      const hpOrb = this.pickups.create(x + 14, y - 10, 'hp_orb').setDepth(18);
      hpOrb.setVelocity(Phaser.Math.Between(-40, 40), -200);
      hpOrb.kind = 'hp';
      hpOrb.amount = Math.round(this.maxHp * 0.2);
    }

    this.bridge?.onKillEnemy?.(cfg, kp);

    if (this.enemies.countActive(true) === 0 && this.stageActive) {
      this.time.delayedCall(900, () => {
        if (!this.stageActive) return;
        if (!this.currentAct.isEndless) this.waveIndex += 1;
        this.spawnCurrentWave();
      });
    }
  }

  onCollectPickup(player, orb) {
    if (!orb.active) return;
    const { kind, amount } = orb;
    orb.destroy();
    if (kind === 'kp') {
      soundEngine.playSystemPing();
      this.spawnFloatingText(player.x, player.y - 52, `+${amount} Điểm Giết Chóc`, '#22d3ee');
      this.bridge?.onCollectKp?.(amount);
    } else if (kind === 'hp') {
      this.hp = Math.min(this.maxHp, this.hp + amount);
      this.spawnFloatingText(player.x, player.y - 52, `+${amount} HP`, '#34d399');
    }
    this.emitHud();
  }

  onOpenChest(player, chest) {
    if (!chest.active) return;
    const revealed = chest.revealed;
    chest.destroy();
    soundEngine.playTreasurePing();
    const realmInfo = getRealmInfo(this.playerState.majorRealm, this.playerState.subRealm);
    const kpBonus = Math.round(realmInfo.major.kpReward * (revealed ? 3.5 : 2));
    this.spawnFloatingText(player.x, player.y - 60, `Mở Bảo Rương! +${kpBonus} Điểm`, '#fbbf24');
    this.bridge?.onTreasureFound?.(kpBonus, revealed);
  }

  onPlayerTouchEnemy(player, enemy) {
    if (!enemy.active || this.time.now < this.invulnUntil) return;
    this.takeDamage(enemy.atk);
  }

  onEnemyOrbHitPlayer(player, orb) {
    if (!orb.active) return;
    const atk = orb.atk || 15;
    orb.destroy();
    if (this.time.now < this.invulnUntil) return;
    this.takeDamage(atk);
  }

  takeDamage(rawAtk) {
    const stats = this.getEffectiveStats();
    const dmg = Math.max(2, Math.round(rawAtk - stats.def * 0.45));
    this.hp = Math.max(0, this.hp - dmg);
    this.invulnUntil = this.time.now + 600;
    this.player.setTintFill(0xf43f5e);
    this.time.delayedCall(120, () => { if (this.player.active) this.player.clearTint(); });
    this.spawnFloatingText(this.player.x, this.player.y - 44, `-${dmg}`, '#f87171');
    this.cameras.main.shake(90, 0.004);
    this.emitHud();

    if (this.hp <= 0 && this.stageActive) {
      this.stageActive = false;
      this.setPaused(true);
      this.bridge?.onPlayerDefeated?.();
    }
  }

  spawnFloatingText(x, y, text, color = '#ffffff', fontSize = '13px') {
    const txt = this.add.text(x, y, text, {
      fontFamily: 'Inter, sans-serif',
      fontSize,
      fontStyle: 'bold',
      color,
      stroke: '#020617',
      strokeThickness: 3
    }).setOrigin(0.5).setDepth(45);
    this.tweens.add({
      targets: txt,
      y: y - 38,
      alpha: 0,
      duration: 850,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy()
    });
  }

  emitHud() {
    if (!this.bridge?.onHudUpdate) return;
    const now = this.time.now;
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
}
