// Phaser 3 Action-RPG Combat & Cultivation Scene
import Phaser from 'phaser';
import { computeRealmStats, getRealmInfo } from '../data/realms.js';
import { SKILLS_CATALOG, MASTERY_TIERS } from '../data/skills.js';
import { WEAPONS } from '../data/items.js';
import { STORY_ACTS, CHARACTER_PROFILES } from '../data/story.js';
import { soundEngine } from '../audio/soundEngine.js';

export class ArenaScene extends Phaser.Scene {
  constructor() {
    super({ key: 'ArenaScene' });
    this.bridge = null; // injected from main.js
    this.playerState = null;
    this.currentAct = STORY_ACTS[0];
    this.waveIndex = 0;
    this.endlessWave = 0;
    this.isPaused = false;
    this.autoFire = true;
    this.stealthActive = false;
    this.stealthEndTime = 0;
    this.invulnUntil = 0;
    this.lastFireTime = 0;
    this.cooldowns = {
      dash: 0,
      skill1: 0,
      skill2: 0,
      skill3: 0,
      eye: 0,
      treasure: 0,
      stealth: 0
    };
    this.orbitSwords = [];
    this.orbitAngle = 0;
    this.hp = 120;
    this.maxHp = 120;
    this.stageActive = false;
    this.worldW = 1400;
    this.worldH = 920;
    this.scanLabels = [];
  }

  init(data) {
    if (data && data.bridge) this.bridge = data.bridge;
  }

  create() {
    this.createTextures();
    this.physics.world.setBounds(40, 40, this.worldW - 80, this.worldH - 80);

    // Arena floor group
    this.bgLayer = this.add.container(0, 0);
    this.drawArenaFloor(this.currentAct.theme);

    // Groups
    this.chests = this.physics.add.group();
    this.pickups = this.physics.add.group();
    this.projectiles = this.physics.add.group();
    this.enemyProjectiles = this.physics.add.group();
    this.enemies = this.physics.add.group();

    // Player sprite
    this.player = this.physics.add.sprite(this.worldW / 2, this.worldH / 2, 'hero_tham_duc');
    this.player.setCollideWorldBounds(true);
    this.player.setDepth(20);
    this.player.body.setSize(28, 32);

    this.playerAura = this.add.circle(this.player.x, this.player.y, 28, 0x38bdf8, 0.16);
    this.playerAura.setStrokeStyle(1.5, 0x38bdf8, 0.5);
    this.playerAura.setDepth(15);

    // Camera
    this.cameras.main.setBounds(0, 0, this.worldW, this.worldH);
    this.cameras.main.startFollow(this.player, true, 0.12, 0.12);
    this.cameras.main.setZoom(1);

    // Orbiting Chân Thủy Cửu Kiếm sprites
    for (let i = 0; i < 9; i++) {
      const s = this.add.image(this.player.x, this.player.y, 'chan_thuy_sword');
      s.setDepth(22);
      s.setVisible(false);
      this.orbitSwords.push(s);
    }

    // Input setup
    this.keys = this.input.keyboard.addKeys({
      w: Phaser.Input.Keyboard.KeyCodes.W,
      a: Phaser.Input.Keyboard.KeyCodes.A,
      s: Phaser.Input.Keyboard.KeyCodes.S,
      d: Phaser.Input.Keyboard.KeyCodes.D,
      up: Phaser.Input.Keyboard.KeyCodes.UP,
      down: Phaser.Input.Keyboard.KeyCodes.DOWN,
      left: Phaser.Input.Keyboard.KeyCodes.LEFT,
      right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
      space: Phaser.Input.Keyboard.KeyCodes.SPACE,
      one: Phaser.Input.Keyboard.KeyCodes.ONE,
      two: Phaser.Input.Keyboard.KeyCodes.TWO,
      three: Phaser.Input.Keyboard.KeyCodes.THREE,
      q: Phaser.Input.Keyboard.KeyCodes.Q,
      e: Phaser.Input.Keyboard.KeyCodes.E,
      r: Phaser.Input.Keyboard.KeyCodes.R,
      f: Phaser.Input.Keyboard.KeyCodes.F
    });

    this.input.keyboard.on('keydown-SPACE', () => this.tryDash());
    this.input.keyboard.on('keydown-ONE', () => this.trySkill1());
    this.input.keyboard.on('keydown-TWO', () => this.trySkill2());
    this.input.keyboard.on('keydown-THREE', () => this.trySkill3());
    this.input.keyboard.on('keydown-Q', () => this.tryEyeOfInsight());
    this.input.keyboard.on('keydown-E', () => this.tryTreasureSeek());
    this.input.keyboard.on('keydown-R', () => this.tryStealth());
    this.input.keyboard.on('keydown-F', () => {
      this.autoFire = !this.autoFire;
      this.spawnFloatingText(
        this.player.x,
        this.player.y - 36,
        this.autoFire ? 'Tự Động Ngự Kiếm: BẬT' : 'Tự Động Ngự Kiếm: TẮT',
        '#38bdf8'
      );
      if (this.bridge?.onAutoFireToggle) this.bridge.onAutoFireToggle(this.autoFire);
    });

    // Collisions
    this.physics.add.overlap(this.projectiles, this.enemies, this.onProjectileHitEnemy, null, this);
    this.physics.add.overlap(this.player, this.enemies, this.onPlayerTouchEnemy, null, this);
    this.physics.add.overlap(this.player, this.enemyProjectiles, this.onEnemyProjectileHitPlayer, null, this);
    this.physics.add.overlap(this.player, this.pickups, this.onCollectPickup, null, this);
    this.physics.add.overlap(this.player, this.chests, this.onOpenChest, null, this);

    // Notify ready
    if (this.bridge?.onSceneReady) {
      this.bridge.onSceneReady(this);
    }
  }

  createTextures() {
    if (this.textures.exists('hero_tham_duc')) return;

    // Hero texture
    const g = this.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0x0284c7, 1);
    g.fillCircle(24, 26, 15);
    g.lineStyle(2.5, 0x38bdf8, 1);
    g.strokeCircle(24, 26, 15);
    g.fillStyle(0xfde6d2, 1);
    g.fillCircle(24, 18, 9);
    g.fillStyle(0x0f172a, 1);
    g.fillEllipse(24, 13, 18, 9);
    g.fillStyle(0xfde047, 1);
    g.fillRect(17, 11, 14, 3);
    g.generateTexture('hero_tham_duc', 48, 48);
    g.clear();

    // Sword projectile
    g.fillStyle(0x22d3ee, 1);
    g.fillTriangle(28, 8, 6, 3, 6, 13);
    g.fillStyle(0xffffff, 1);
    g.fillTriangle(26, 8, 10, 5, 10, 11);
    g.generateTexture('sword_beam', 32, 16);
    g.clear();

    // Orbiting Chân Thủy Sword
    g.fillStyle(0x38bdf8, 1);
    g.fillTriangle(10, 0, 16, 18, 4, 18);
    g.fillStyle(0xe0f2fe, 1);
    g.fillTriangle(10, 2, 13, 16, 7, 16);
    g.fillStyle(0xfbbf24, 1);
    g.fillRect(6, 18, 8, 3);
    g.generateTexture('chan_thuy_sword', 20, 24);
    g.clear();

    // Enemy projectile
    g.fillStyle(0xf43f5e, 1);
    g.fillCircle(8, 8, 6);
    g.fillStyle(0xfda4af, 1);
    g.fillCircle(8, 8, 3);
    g.generateTexture('enemy_orb', 16, 16);
    g.clear();

    // Pickups
    g.fillStyle(0x22d3ee, 1);
    g.fillCircle(10, 10, 7);
    g.lineStyle(2, 0xffffff, 0.9);
    g.strokeCircle(10, 10, 7);
    g.generateTexture('kp_orb', 20, 20);
    g.clear();

    g.fillStyle(0xef4444, 1);
    g.fillCircle(10, 10, 7);
    g.fillStyle(0xfecaca, 1);
    g.fillRect(8, 6, 4, 8);
    g.fillRect(6, 8, 8, 4);
    g.generateTexture('hp_orb', 20, 20);
    g.clear();

    // Treasure chest
    g.fillStyle(0x92400e, 1);
    g.fillRoundedRect(4, 8, 28, 22, 4);
    g.lineStyle(2, 0xfbbf24, 1);
    g.strokeRoundedRect(4, 8, 28, 22, 4);
    g.fillStyle(0xfde047, 1);
    g.fillRect(15, 15, 6, 6);
    g.generateTexture('treasure_chest', 36, 36);
    g.clear();

    // Enemy textures by archetype
    const enemyConfigs = [
      { key: 'gia_dinh', body: 0x64748b, rim: 0x94a3b8, r: 15 },
      { key: 'ac_no', body: 0x9f1239, rim: 0xfb7185, r: 16 },
      { key: 'son_tac', body: 0x78350f, rim: 0xf59e0b, r: 16 },
      { key: 'son_tac_elite', body: 0x9a3412, rim: 0xfbbf24, r: 19 },
      { key: 'thi_khoi', body: 0x365314, rim: 0x84cc16, r: 17 },
      { key: 'boss_thi', body: 0x1e293b, rim: 0x4ade80, r: 24 },
      { key: 'ma_van', body: 0x581c87, rim: 0xc084fc, r: 16 },
      { key: 'ma_van_elite', body: 0x7f1d1d, rim: 0xf43f5e, r: 20 },
      { key: 'than_lien', body: 0x312e81, rim: 0x818cf8, r: 17 },
      { key: 'yeu_thu', body: 0x7c2d12, rim: 0xfb923c, r: 18 },
      { key: 'yeu_thu_boss', body: 0x451a03, rim: 0xfde047, r: 23 },
      { key: 'boss_act1', body: 0x881337, rim: 0xfda4af, r: 24 },
      { key: 'boss_act2', body: 0x7c2d12, rim: 0xfbbf24, r: 25 },
      { key: 'boss_act3', body: 0x065f46, rim: 0x34d399, r: 24 },
      { key: 'boss_act4', body: 0x4c0519, rim: 0xfb7185, r: 27 },
      { key: 'boss_act5', body: 0x3b0764, rim: 0xd8b4fe, r: 27 },
      { key: 'boss_act6', body: 0x7f1d1d, rim: 0xfde047, r: 28 },
      { key: 'boss_final', body: 0x1e3a8a, rim: 0xfde047, r: 29 }
    ];

    enemyConfigs.forEach((cfg) => {
      const sz = (cfg.r + 6) * 2;
      const c = cfg.r + 6;
      g.fillStyle(cfg.body, 1);
      g.fillCircle(c, c, cfg.r);
      g.lineStyle(3, cfg.rim, 1);
      g.strokeCircle(c, c, cfg.r);
      g.fillStyle(0xfef2f2, 0.9);
      g.fillCircle(c - 5, c - 3, 2.5);
      g.fillCircle(c + 5, c - 3, 2.5);
      g.generateTexture(cfg.key, sz, sz);
      g.clear();
    });

    g.destroy();
  }

  drawArenaFloor(theme) {
    this.bgLayer.removeAll(true);
    const gfx = this.add.graphics();
    gfx.fillStyle(Phaser.Display.Color.HexStringToColor(theme.floorA).color, 1);
    gfx.fillRect(0, 0, this.worldW, this.worldH);

    // Tile grid
    const tile = 70;
    const altColor = Phaser.Display.Color.HexStringToColor(theme.floorB).color;
    const lineColor = Phaser.Display.Color.HexStringToColor(theme.border).color;
    for (let x = 0; x < this.worldW; x += tile) {
      for (let y = 0; y < this.worldH; y += tile) {
        if (((x / tile) + (y / tile)) % 2 === 0) {
          gfx.fillStyle(altColor, 0.55);
          gfx.fillRect(x, y, tile, tile);
        }
      }
    }

    // Martial Formation Circle in center
    const accentColor = Phaser.Display.Color.HexStringToColor(theme.accent).color;
    gfx.lineStyle(2, accentColor, 0.25);
    gfx.strokeCircle(this.worldW / 2, this.worldH / 2, 160);
    gfx.strokeCircle(this.worldW / 2, this.worldH / 2, 320);
    gfx.lineStyle(1, lineColor, 0.4);
    gfx.strokeRect(40, 40, this.worldW - 80, this.worldH - 80);

    // Decorative corner runes
    [[140, 140], [this.worldW - 140, 140], [140, this.worldH - 140], [this.worldW - 140, this.worldH - 140]].forEach(([cx, cy]) => {
      gfx.lineStyle(2, accentColor, 0.28);
      gfx.strokeCircle(cx, cy, 48);
    });

    this.bgLayer.add(gfx);
  }

  syncPlayerState(state, resetHp = false) {
    this.playerState = state;
    const stats = this.getEffectiveStats();
    const prevMax = this.maxHp || stats.maxHp;
    this.maxHp = stats.maxHp;
    if (resetHp) {
      this.hp = this.maxHp;
    } else {
      const ratio = this.hp / prevMax;
      this.hp = Math.min(this.maxHp, Math.max(1, Math.round(ratio * this.maxHp)));
    }
    const realmInfo = getRealmInfo(state.majorRealm, state.subRealm);
    const col = Phaser.Display.Color.HexStringToColor(realmInfo.major.color).color;
    this.playerAura.setFillStyle(col, 0.16);
    this.playerAura.setStrokeStyle(1.8, col, 0.65);

    this.updateOrbitSwordCount();
    this.emitHud();
  }

  getEffectiveStats() {
    const s = this.playerState;
    if (!s) return { maxHp: 120, atk: 20, def: 6, speed: 220, crit: 0.1, swordCount: 1 };
    const base = computeRealmStats(s.majorRealm, s.subRealm, s.boneRootIdx);
    const weapon = WEAPONS[s.equippedWeapon] || WEAPONS.pham_kiem;

    const tierLietDuong = s.skills.liet_duong_cong || 0;
    const tierNguThuy = s.skills.ngu_thuy_dan_cong || 0;
    const tierLongTuong = s.skills.long_tuong_doan_the || 0;
    const tierLuuVan = s.skills.luu_van || 0;
    const tierDoanThan = s.skills.doan_than_quyet || 0;

    const hpMult = 1 + tierLietDuong * 0.1 + tierLongTuong * 0.25;
    const atkMult = 1 + tierLietDuong * 0.12 + tierNguThuy * 0.28;
    const defMult = 1 + tierLongTuong * 0.3;
    const speedBonus = tierLuuVan * 14;
    const crit = Math.min(0.75, 0.08 + weapon.critBonus + tierDoanThan * 0.08);
    const swordCount = Math.min(9, base.swordCount + (tierNguThuy > 0 ? Math.min(4, tierNguThuy) : 0));

    return {
      maxHp: Math.round(base.maxHp * hpMult),
      atk: Math.round((base.atk + weapon.atkBonus) * atkMult),
      def: Math.round(base.def * defMult),
      speed: base.speed + speedBonus,
      crit,
      swordCount
    };
  }

  updateOrbitSwordCount() {
    const stats = this.getEffectiveStats();
    const count = stats.swordCount;
    for (let i = 0; i < 9; i++) {
      this.orbitSwords[i].setVisible(i < count);
    }
  }

  startAct(act) {
    this.currentAct = act;
    this.waveIndex = 0;
    this.endlessWave = 0;
    this.stageActive = true;
    this.isPaused = false;
    this.clearStageObjects();
    this.drawArenaFloor(act.theme);
    this.player.setPosition(this.worldW / 2, this.worldH / 2);
    this.syncPlayerState(this.playerState, true);

    // Spawn hidden treasure chests (revealed brightly by Tầm Bảo Thần Thông!)
    this.spawnTreasureChests(act.isEndless ? 4 : 3);
    this.spawnCurrentWave();
  }

  clearStageObjects() {
    this.enemies.getChildren().forEach((e) => {
      if (e.hpBarBg) e.hpBarBg.destroy();
      if (e.hpBarFg) e.hpBarFg.destroy();
      if (e.nameTxt) e.nameTxt.destroy();
    });
    this.enemies.clear(true, true);
    this.projectiles.clear(true, true);
    this.enemyProjectiles.clear(true, true);
    this.pickups.clear(true, true);
    this.chests.clear(true, true);
    this.scanLabels.forEach((l) => l.destroy());
    this.scanLabels = [];
  }

  spawnTreasureChests(count) {
    const hasTreasureEye = (this.playerState?.skills?.tam_bao_than_thong || 0) > 0;
    for (let i = 0; i < count; i++) {
      const x = Phaser.Math.Between(140, this.worldW - 140);
      const y = Phaser.Math.Between(140, this.worldH - 140);
      const chest = this.chests.create(x, y, 'treasure_chest');
      chest.setDepth(12);
      // Faint until Tầm Bảo Thần Thông pings!
      chest.setAlpha(hasTreasureEye ? 0.35 : 0.25);
      chest.revealed = false;
    }
  }

  spawnCurrentWave() {
    if (!this.stageActive) return;

    if (this.currentAct.isEndless) {
      this.endlessWave += 1;
      const stats = this.getEffectiveStats();
      const waveMult = 1 + (this.endlessWave - 1) * 0.24;
      const realmInfo = getRealmInfo(this.playerState.majorRealm, this.playerState.subRealm);
      const kpBase = Math.max(15, Math.round(realmInfo.major.kpReward * 0.9 * waveMult));
      const count = Math.min(14, 5 + Math.floor(this.endlessWave * 1.1));
      const types = ['ma_van', 'son_tac_elite', 'than_lien', 'yeu_thu'];
      for (let i = 0; i < count; i++) {
        const t = types[i % types.length];
        this.spawnEnemy({
          type: t,
          name: `Hư Vô Đạo Tặc Tầng ${this.endlessWave}`,
          hp: Math.round(stats.atk * 5.2 * waveMult),
          atk: Math.round(stats.maxHp * 0.12 * waveMult),
          speed: 135 + Math.min(95, this.endlessWave * 5),
          kp: kpBase
        });
      }
      if (this.endlessWave % 3 === 0) {
        this.spawnEnemy({
          type: 'boss_act5',
          name: `Khí Vận Chi Tử Tầng ${this.endlessWave}`,
          hp: Math.round(stats.atk * 18 * waveMult),
          atk: Math.round(stats.maxHp * 0.22 * waveMult),
          speed: 175,
          kp: kpBase * 5,
          isBoss: true
        });
      }
      if (this.bridge?.onWaveUpdate) {
        this.bridge.onWaveUpdate(`Vô Tận Bí Cảnh — Đợt ${this.endlessWave}`, this.endlessWave, '∞');
      }
      return;
    }

    const waves = this.currentAct.waves;
    if (this.waveIndex >= waves.length) {
      this.stageActive = false;
      soundEngine.playBreakthrough();
      if (this.bridge?.onActCleared) {
        this.bridge.onActCleared(this.currentAct);
      }
      return;
    }

    const wave = waves[this.waveIndex];
    wave.enemies.forEach((group) => {
      for (let i = 0; i < group.count; i++) {
        this.spawnEnemy(group);
      }
    });

    if (this.bridge?.onWaveUpdate) {
      this.bridge.onWaveUpdate(wave.label, this.waveIndex + 1, waves.length);
    }
    this.spawnFloatingText(this.player.x, this.player.y - 60, wave.label, '#fde047');
  }

  spawnEnemy(cfg) {
    // Spawn around perimeter away from player
    let x = 100;
    let y = 100;
    for (let attempt = 0; attempt < 8; attempt++) {
      x = Phaser.Math.Between(90, this.worldW - 90);
      y = Phaser.Math.Between(90, this.worldH - 90);
      if (Phaser.Math.Distance.Between(x, y, this.player.x, this.player.y) > 260) break;
    }

    const enemy = this.enemies.create(x, y, cfg.type || 'ac_no');
    enemy.setDepth(18);
    enemy.setCollideWorldBounds(true);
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
    enemy.nextRangedAt = this.time.now + Phaser.Math.Between(1400, 2800);

    const barW = enemy.isBoss ? 68 : enemy.isMiniBoss ? 52 : 36;
    enemy.hpBarBg = this.add.rectangle(x, y - (enemy.isBoss ? 38 : 26), barW, 5, 0x0f172a, 0.85).setDepth(25);
    enemy.hpBarFg = this.add.rectangle(x, y - (enemy.isBoss ? 38 : 26), barW, 5, enemy.isBoss ? 0xf59e0b : 0xef4444, 1).setDepth(26);
    enemy.hpBarW = barW;

    if (enemy.isBoss || enemy.isMiniBoss) {
      enemy.nameTxt = this.add.text(x, y - (enemy.isBoss ? 52 : 39), cfg.name, {
        fontFamily: 'Inter, sans-serif',
        fontSize: enemy.isBoss ? '13px' : '11px',
        fontStyle: 'bold',
        color: enemy.isBoss ? '#fde047' : '#fda4af',
        stroke: '#000000',
        strokeThickness: 3
      }).setOrigin(0.5).setDepth(26);
    }
  }

  setPaused(paused) {
    this.isPaused = paused;
    if (paused) {
      this.physics.pause();
    } else {
      this.physics.resume();
    }
  }

  healPercent(pct) {
    const heal = Math.round(this.maxHp * pct);
    this.hp = Math.min(this.maxHp, this.hp + heal);
    this.spawnFloatingText(this.player.x, this.player.y - 35, `+${heal} Sinh Lực`, '#34d399');
    this.emitHud();
  }

  update(time, delta) {
    if (this.isPaused || !this.playerState) return;

    const stats = this.getEffectiveStats();
    // Movement
    let vx = 0;
    let vy = 0;
    if (this.keys.a.isDown || this.keys.left.isDown) vx -= 1;
    if (this.keys.d.isDown || this.keys.right.isDown) vx += 1;
    if (this.keys.w.isDown || this.keys.up.isDown) vy -= 1;
    if (this.keys.s.isDown || this.keys.down.isDown) vy += 1;

    if (vx !== 0 || vy !== 0) {
      const len = Math.hypot(vx, vy);
      this.player.setVelocity((vx / len) * stats.speed, (vy / len) * stats.speed);
    } else {
      this.player.setVelocity(0, 0);
    }

    this.playerAura.setPosition(this.player.x, this.player.y);

    // Stealth visual check
    if (this.stealthActive && time > this.stealthEndTime) {
      this.stealthActive = false;
      this.player.setAlpha(1);
    }

    // Orbiting Chân Thủy Swords
    this.orbitAngle += delta * 0.0032;
    const count = stats.swordCount;
    for (let i = 0; i < count; i++) {
      const ang = this.orbitAngle + (i * Math.PI * 2) / count;
      const sx = this.player.x + Math.cos(ang) * 42;
      const sy = this.player.y + Math.sin(ang) * 42;
      this.orbitSwords[i].setPosition(sx, sy);
      this.orbitSwords[i].setRotation(ang + Math.PI / 2);
    }

    // Fire Chân Thủy Sword Beams
    const pointerDown = this.input.activePointer.isDown;
    const fireInterval = Math.max(150, 340 - stats.swordCount * 16);
    if ((this.autoFire || pointerDown) && time - this.lastFireTime >= fireInterval) {
      const targetAngle = this.getTargetAngle(pointerDown);
      if (targetAngle !== null) {
        this.fireSwordProjectile(targetAngle, stats);
        this.lastFireTime = time;
      }
    }

    // Enemy AI + HP bar updates
    this.enemies.getChildren().forEach((e) => {
      if (!e.active) return;
      if (e.stunnedUntil > time) {
        e.setVelocity(0, 0);
      } else {
        const dist = Phaser.Math.Distance.Between(e.x, e.y, this.player.x, this.player.y);
        // If player is in Lão Lục Stealth, enemies wander slightly slower / drop aggro slightly
        const speedMult = this.stealthActive ? 0.45 : 1;
        if (dist > 26) {
          this.physics.moveToObject(e, this.player, e.moveSpeed * speedMult);
        } else {
          e.setVelocity(0, 0);
        }

        // Boss/Elite ranged qi projectiles
        if ((e.isBoss || e.isMiniBoss) && !this.stealthActive && time > e.nextRangedAt && dist < 520) {
          e.nextRangedAt = time + (e.isBoss ? 1900 : 2800);
          const ang = Phaser.Math.Angle.Between(e.x, e.y, this.player.x, this.player.y);
          const shots = e.isBoss ? [-0.22, 0, 0.22] : [0];
          shots.forEach((off) => {
            const orb = this.enemyProjectiles.create(e.x, e.y, 'enemy_orb');
            orb.setDepth(19);
            orb.atk = e.atk;
            this.physics.velocityFromRotation(ang + off, 270, orb.body.velocity);
            this.time.delayedCall(2600, () => { if (orb.active) orb.destroy(); });
          });
        }
      }

      // Update UI bars
      const yOff = e.isBoss ? 38 : 26;
      e.hpBarBg.setPosition(e.x, e.y - yOff);
      const ratio = Math.max(0, e.hp / e.maxHp);
      e.hpBarFg.setPosition(e.x - (e.hpBarW * (1 - ratio)) / 2, e.y - yOff);
      e.hpBarFg.width = Math.max(1, e.hpBarW * ratio);
      if (e.nameTxt) e.nameTxt.setPosition(e.x, e.y - (e.isBoss ? 52 : 39));
    });

    // Magnetic pickup pull
    this.pickups.getChildren().forEach((p) => {
      if (!p.active) return;
      const d = Phaser.Math.Distance.Between(p.x, p.y, this.player.x, this.player.y);
      if (d < 210) {
        this.physics.moveToObject(p, this.player, 340);
      }
    });

    // Passive Ngự Thủy Đan Công HP regen
    const regenTier = this.playerState.skills.ngu_thuy_dan_cong || 0;
    if (regenTier > 0 && this.hp < this.maxHp && Math.random() < 0.02) {
      this.hp = Math.min(this.maxHp, this.hp + Math.max(1, Math.round(this.maxHp * 0.004 * regenTier)));
    }

    // Periodic HUD cooldown sync
    if (Math.floor(time / 120) !== Math.floor((time - delta) / 120)) {
      this.emitHud();
    }
  }

  getTargetAngle(preferMouse) {
    if (preferMouse) {
      const wp = this.cameras.main.getWorldPoint(this.input.activePointer.x, this.input.activePointer.y);
      return Phaser.Math.Angle.Between(this.player.x, this.player.y, wp.x, wp.y);
    }
    let nearest = null;
    let bestD = 560;
    this.enemies.getChildren().forEach((e) => {
      if (!e.active) return;
      const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, e.x, e.y);
      if (d < bestD) {
        bestD = d;
        nearest = e;
      }
    });
    if (!nearest) return null;
    return Phaser.Math.Angle.Between(this.player.x, this.player.y, nearest.x, nearest.y);
  }

  fireSwordProjectile(angle, stats) {
    soundEngine.playSwordSlash();
    const multiCount = stats.swordCount >= 7 ? 3 : stats.swordCount >= 3 ? 2 : 1;
    const spread = 0.14;
    for (let i = 0; i < multiCount; i++) {
      const off = (i - (multiCount - 1) / 2) * spread;
      const proj = this.projectiles.create(this.player.x, this.player.y, 'sword_beam');
      proj.setDepth(21);
      proj.setRotation(angle + off);
      proj.damage = Math.round(stats.atk * (multiCount > 1 ? 0.78 : 1.0));
      proj.pierce = stats.swordCount >= 5 ? 2 : 1;
      proj.hitSet = new Set();
      this.physics.velocityFromRotation(angle + off, 560, proj.body.velocity);
      this.time.delayedCall(1250, () => { if (proj.active) proj.destroy(); });
    }
  }

  tryDash() {
    if (this.isPaused || !this.playerState) return;
    const tier = this.playerState.skills.luu_van || 0;
    if (tier <= 0) {
      this.spawnFloatingText(this.player.x, this.player.y - 34, 'Chưa học «Lưu Vân»!', '#94a3b8');
      return;
    }
    const now = this.time.now;
    const cd = Math.max(900, 2200 - tier * 240);
    if (now < this.cooldowns.dash) return;
    this.cooldowns.dash = now + cd;
    this.invulnUntil = now + 450;

    const wp = this.cameras.main.getWorldPoint(this.input.activePointer.x, this.input.activePointer.y);
    let ang = Phaser.Math.Angle.Between(this.player.x, this.player.y, wp.x, wp.y);
    if (this.keys.a.isDown || this.keys.d.isDown || this.keys.w.isDown || this.keys.s.isDown) {
      const vx = (this.keys.d.isDown ? 1 : 0) - (this.keys.a.isDown ? 1 : 0);
      const vy = (this.keys.s.isDown ? 1 : 0) - (this.keys.w.isDown ? 1 : 0);
      if (vx !== 0 || vy !== 0) ang = Math.atan2(vy, vx);
    }

    // Afterimages
    for (let i = 0; i < 4; i++) {
      const ghost = this.add.image(this.player.x, this.player.y, 'hero_tham_duc').setAlpha(0.45 - i * 0.1).setTint(0x38bdf8).setDepth(19);
      this.tweens.add({ targets: ghost, alpha: 0, duration: 280, onComplete: () => ghost.destroy() });
      this.player.x = Phaser.Math.Clamp(this.player.x + Math.cos(ang) * 34, 60, this.worldW - 60);
      this.player.y = Phaser.Math.Clamp(this.player.y + Math.sin(ang) * 34, 60, this.worldH - 60);
    }
    soundEngine.playSwordSlash();
  }

  trySkill1() {
    if (this.isPaused || !this.playerState) return;
    const tier = this.playerState.skills.than_mach_13_kiem || 0;
    if (tier <= 0) {
      this.spawnFloatingText(this.player.x, this.player.y - 34, 'Chưa học «Thần Mạch 13 Kiếm»!', '#94a3b8');
      return;
    }
    const now = this.time.now;
    if (now < this.cooldowns.skill1) return;
    this.cooldowns.skill1 = now + 4200;

    soundEngine.playSkillBurst();
    const stats = this.getEffectiveStats();
    const baseAng = this.getTargetAngle(true) || 0;
    const mult = MASTERY_TIERS[tier].mult * 1.45;
    for (let i = -6; i <= 6; i++) {
      const ang = baseAng + i * 0.11;
      const proj = this.projectiles.create(this.player.x, this.player.y, 'sword_beam');
      proj.setScale(1.35).setTint(0xfde047).setDepth(22);
      proj.setRotation(ang);
      proj.damage = Math.round(stats.atk * mult);
      proj.pierce = 3;
      proj.hitSet = new Set();
      this.physics.velocityFromRotation(ang, 640, proj.body.velocity);
      this.time.delayedCall(900, () => { if (proj.active) proj.destroy(); });
    }
    this.spawnFloatingText(this.player.x, this.player.y - 45, 'Thần Mạch Thập Tam Kiếm!', '#fde047');
    this.cameras.main.shake(120, 0.005);
  }

  trySkill2() {
    if (this.isPaused || !this.playerState) return;
    const tier = this.playerState.skills.huyet_thi_trao || 0;
    if (tier <= 0) {
      this.spawnFloatingText(this.player.x, this.player.y - 34, 'Chưa học «Huyết Thi Trảo»!', '#94a3b8');
      return;
    }
    const now = this.time.now;
    if (now < this.cooldowns.skill2) return;
    this.cooldowns.skill2 = now + 6000;

    soundEngine.playSkillBurst();
    const stats = this.getEffectiveStats();
    const radius = 210 + tier * 20;
    const ring = this.add.circle(this.player.x, this.player.y, 20, 0xf43f5e, 0.35).setDepth(17);
    ring.setStrokeStyle(3, 0xfb7185, 0.9);
    this.tweens.add({ targets: ring, radius, alpha: 0, duration: 360, onComplete: () => ring.destroy() });

    let totalHeal = 0;
    this.enemies.getChildren().forEach((e) => {
      if (!e.active) return;
      if (Phaser.Math.Distance.Between(this.player.x, this.player.y, e.x, e.y) <= radius) {
        const dmg = Math.round(stats.atk * (1.8 + tier * 0.45));
        e.stunnedUntil = now + 1300;
        this.damageEnemy(e, dmg, true);
        totalHeal += Math.round(dmg * 0.12);
      }
    });
    if (totalHeal > 0) {
      this.hp = Math.min(this.maxHp, this.hp + Math.min(totalHeal, Math.round(this.maxHp * 0.35)));
    }
    this.spawnFloatingText(this.player.x, this.player.y - 45, 'Huyết Thi Trảo • Đoạt Huyết!', '#fb7185');
    this.cameras.main.shake(140, 0.006);
  }

  trySkill3() {
    if (this.isPaused || !this.playerState) return;
    const tier = this.playerState.skills.cuu_kiem_tram_thien || 0;
    if (tier <= 0) {
      this.spawnFloatingText(this.player.x, this.player.y - 34, 'Chưa mở «Cửu Kiếm Trảm Thiên Trận»!', '#94a3b8');
      return;
    }
    const now = this.time.now;
    if (now < this.cooldowns.skill3) return;
    this.cooldowns.skill3 = now + 10000;

    soundEngine.playBreakthrough();
    const stats = this.getEffectiveStats();
    const mult = 2.6 + tier * 0.7;
    this.spawnFloatingText(this.player.x, this.player.y - 52, 'CỬU KIẾM TRẢM THIÊN TRẬN!', '#22d3ee');
    this.cameras.main.shake(260, 0.01);

    // 3 waves of 9 homing/radial sword strikes
    for (let wave = 0; wave < 3; wave++) {
      this.time.delayedCall(wave * 180, () => {
        if (!this.scene || !this.scene.isActive()) return;
        for (let i = 0; i < 9; i++) {
          const ang = (i * Math.PI * 2) / 9 + wave * 0.25;
          const proj = this.projectiles.create(this.player.x, this.player.y, 'sword_beam');
          proj.setScale(1.6).setTint(0x22d3ee).setDepth(23);
          proj.setRotation(ang);
          proj.damage = Math.round(stats.atk * mult);
          proj.pierce = 5;
          proj.hitSet = new Set();
          this.physics.velocityFromRotation(ang, 720, proj.body.velocity);
          this.time.delayedCall(1000, () => { if (proj.active) proj.destroy(); });
        }
      });
    }
  }

  tryEyeOfInsight() {
    if (this.isPaused || !this.playerState) return;
    const tier = this.playerState.skills.nhin_ro_chi_nhan || 0;
    if (tier <= 0) {
      this.spawnFloatingText(this.player.x, this.player.y - 34, 'Chưa thức tỉnh «Nhìn Rõ Chi Nhãn»!', '#94a3b8');
      return;
    }
    const now = this.time.now;
    if (now < this.cooldowns.eye) return;
    this.cooldowns.eye = now + 7000;

    soundEngine.playScanEye();
    const ring = this.add.circle(this.player.x, this.player.y, 30, 0x22d3ee, 0.12).setDepth(28);
    ring.setStrokeStyle(2.5, 0x22d3ee, 0.95);
    this.tweens.add({ targets: ring, radius: 540, alpha: 0, duration: 500, onComplete: () => ring.destroy() });

    const scannedProfiles = [];
    this.enemies.getChildren().forEach((e) => {
      if (!e.active) return;
      e.weakenedUntil = now + 8000 + tier * 1000;
      const tag = this.add.text(e.x, e.y + 24, `[Soi Thấu] ${e.cfg.name}\nHP: ${e.hp}/${e.maxHp} • Yếu Điểm +25%`, {
        fontFamily: 'Inter, sans-serif',
        fontSize: '10px',
        backgroundColor: 'rgba(8, 27, 38, 0.85)',
        color: '#22d3ee',
        padding: { x: 5, y: 3 },
        align: 'center'
      }).setOrigin(0.5, 0).setDepth(30);
      this.scanLabels.push(tag);
      this.time.delayedCall(3200, () => tag.destroy());

      if (e.cfg.profileId && CHARACTER_PROFILES[e.cfg.profileId]) {
        scannedProfiles.push(e.cfg.profileId);
      }
    });

    if (scannedProfiles.length > 0 && this.bridge?.onScanProfiles) {
      this.bridge.onScanProfiles(scannedProfiles);
    }
    this.spawnFloatingText(this.player.x, this.player.y - 45, 'Nhìn Rõ Chi Nhãn: Lộ Yếu Điểm!', '#22d3ee');
  }

  tryTreasureSeek() {
    if (this.isPaused || !this.playerState) return;
    const tier = this.playerState.skills.tam_bao_than_thong || 0;
    if (tier <= 0) {
      this.spawnFloatingText(this.player.x, this.player.y - 34, 'Chưa mở «Tầm Bảo Thần Thông»!', '#94a3b8');
      return;
    }
    const now = this.time.now;
    if (now < this.cooldowns.treasure) return;
    this.cooldowns.treasure = now + 12000;

    soundEngine.playTreasurePing();
    const ring = this.add.circle(this.player.x, this.player.y, 40, 0xfbbf24, 0.1).setDepth(28);
    ring.setStrokeStyle(3, 0xfde047, 0.9);
    this.tweens.add({ targets: ring, radius: 780, alpha: 0, duration: 700, onComplete: () => ring.destroy() });

    let found = 0;
    this.chests.getChildren().forEach((c) => {
      if (!c.active) return;
      c.setAlpha(1);
      c.revealed = true;
      found++;
      const beam = this.add.circle(c.x, c.y, 26, 0xfde047, 0.28).setDepth(11);
      this.tweens.add({ targets: beam, scale: 1.5, alpha: 0, duration: 900, repeat: 2, onComplete: () => beam.destroy() });
    });
    if (found === 0) {
      this.spawnTreasureChests(1);
      this.chests.getChildren().forEach((c) => { c.setAlpha(1); c.revealed = true; });
    }
    this.spawnFloatingText(this.player.x, this.player.y - 45, 'Tầm Bảo Thần Thông: Hiện Bảo Rương!', '#fde047');
  }

  tryStealth() {
    if (this.isPaused || !this.playerState) return;
    const tier = this.playerState.skills.an_khi_quyet || 0;
    if (tier <= 0) {
      this.spawnFloatingText(this.player.x, this.player.y - 34, 'Chưa học «Ẩn Khí Quyết»!', '#94a3b8');
      return;
    }
    const now = this.time.now;
    if (now < this.cooldowns.stealth) return;
    this.cooldowns.stealth = now + 9500;
    this.stealthActive = true;
    this.stealthEndTime = now + 4500 + tier * 700;
    this.player.setAlpha(0.42);
    soundEngine.playStealth();
    this.spawnFloatingText(this.player.x, this.player.y - 45, 'Ẩn Khí Quyết: Lão Lục Đánh Lén (2.5x Crit)!', '#94a3b8');
  }

  onProjectileHitEnemy(proj, enemy) {
    if (!proj.active || !enemy.active) return;
    if (proj.hitSet && proj.hitSet.has(enemy)) return;
    if (proj.hitSet) proj.hitSet.add(enemy);

    const stats = this.getEffectiveStats();
    let dmg = proj.damage;
    let isCrit = Math.random() < stats.crit;

    // Lão Lục Stealth Ambush!
    if (this.stealthActive) {
      this.stealthActive = false;
      this.player.setAlpha(1);
      dmg = Math.round(dmg * 2.5);
      isCrit = true;
      this.spawnFloatingText(enemy.x, enemy.y - 42, 'LÃO LỤC ÁM SÁT!', '#fde047');
    } else if (isCrit) {
      dmg = Math.round(dmg * 1.75);
    }

    this.damageEnemy(enemy, dmg, isCrit);

    proj.pierce = (proj.pierce || 1) - 1;
    if (proj.pierce <= 0) {
      proj.destroy();
    }
  }

  damageEnemy(enemy, amount, isCrit) {
    if (!enemy.active) return;
    const now = this.time.now;
    let finalDmg = amount;
    if (enemy.weakenedUntil > now) {
      finalDmg = Math.round(finalDmg * 1.25);
    }
    enemy.hp -= finalDmg;
    soundEngine.playHit();

    enemy.setTintFill(0xffffff);
    this.time.delayedCall(65, () => {
      if (enemy.active) enemy.clearTint();
    });

    this.spawnFloatingText(
      enemy.x + Phaser.Math.Between(-12, 12),
      enemy.y - 18,
      isCrit ? `${finalDmg}!` : `${finalDmg}`,
      isCrit ? '#fde047' : '#f8fafc',
      isCrit ? '15px' : '12px'
    );

    if (enemy.hp <= 0) {
      this.killEnemy(enemy);
    }
  }

  killEnemy(enemy) {
    const x = enemy.x;
    const y = enemy.y;
    const kp = enemy.kpReward || 10;
    const isBoss = enemy.isBoss;
    const cfg = enemy.cfg;

    if (enemy.hpBarBg) enemy.hpBarBg.destroy();
    if (enemy.hpBarFg) enemy.hpBarFg.destroy();
    if (enemy.nameTxt) enemy.nameTxt.destroy();
    enemy.destroy();

    soundEngine.playKill();

    // Drop KP orb(s)
    const orb = this.pickups.create(x, y, 'kp_orb');
    orb.setDepth(14);
    orb.kind = 'kp';
    orb.amount = kp;

    if (isBoss || Math.random() < 0.25) {
      const hpOrb = this.pickups.create(x + 16, y + 8, 'hp_orb');
      hpOrb.setDepth(14);
      hpOrb.kind = 'hp';
      hpOrb.amount = Math.round(this.maxHp * 0.2);
    }

    if (this.bridge?.onKillEnemy) {
      this.bridge.onKillEnemy(cfg, kp);
    }

    // Check wave completion
    if (this.enemies.countActive(true) === 0 && this.stageActive) {
      this.time.delayedCall(900, () => {
        if (!this.stageActive) return;
        if (!this.currentAct.isEndless) {
          this.waveIndex += 1;
        }
        this.spawnCurrentWave();
      });
    }
  }

  onCollectPickup(player, orb) {
    if (!orb.active) return;
    const kind = orb.kind;
    const amount = orb.amount;
    orb.destroy();

    if (kind === 'kp') {
      soundEngine.playSystemPing();
      this.spawnFloatingText(player.x, player.y - 30, `+${amount} Điểm Giết Chóc`, '#22d3ee');
      if (this.bridge?.onCollectKp) this.bridge.onCollectKp(amount);
    } else if (kind === 'hp') {
      this.hp = Math.min(this.maxHp, this.hp + amount);
      this.spawnFloatingText(player.x, player.y - 30, `+${amount} HP`, '#34d399');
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
    this.spawnFloatingText(player.x, player.y - 42, `Mở Bảo Rương! +${kpBonus} Điểm`, '#fbbf24');
    if (this.bridge?.onTreasureFound) {
      this.bridge.onTreasureFound(kpBonus, revealed);
    }
  }

  onPlayerTouchEnemy(player, enemy) {
    if (!enemy.active || this.time.now < this.invulnUntil) return;
    this.takeDamage(enemy.atk);
  }

  onEnemyProjectileHitPlayer(player, orb) {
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
    this.invulnUntil = this.time.now + 550;
    this.player.setTintFill(0xf43f5e);
    this.time.delayedCall(120, () => { if (this.player.active) this.player.clearTint(); });
    this.spawnFloatingText(this.player.x, this.player.y - 26, `-${dmg}`, '#f87171');
    this.cameras.main.shake(90, 0.004);
    this.emitHud();

    if (this.hp <= 0 && this.stageActive) {
      this.stageActive = false;
      this.setPaused(true);
      if (this.bridge?.onPlayerDefeated) {
        this.bridge.onPlayerDefeated();
      }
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
    }).setOrigin(0.5).setDepth(40);
    this.tweens.add({
      targets: txt,
      y: y - 34,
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
      hp: this.hp,
      maxHp: this.maxHp,
      autoFire: this.autoFire,
      stealthActive: this.stealthActive,
      cooldowns: {
        dash: Math.max(0, this.cooldowns.dash - now),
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
