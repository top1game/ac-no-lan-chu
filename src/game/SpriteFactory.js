import Phaser from 'phaser';
import { createArtSpriteSheet } from './AssetRegistry.js';

// Bộ Vẽ Nhân Vật Hoạt Hình 2D Đa Khung Hình (Sprite Sheet Generator) phong cách Ngọc Rồng / Cổ Trang Tu Tiên
// Mỗi frame 96x96 px:
// Frame 0-1: Idle (thở, áo bay)
// Frame 2-5: Run (chạy bước chân, tay đánh kiếm)
// Frame 6-7: Jump / Fall
// Frame 8-10: Melee Combo Slash (vung kiếm 3 tư thế)
// Frame 11-12: Ki Charge (gồng tụ khí như Cậu Bé Rồng!)
// Frame 13: Hurt

const HERO_REALM_STYLES = [
  // 0: Đoán Thể
  { robe: '#475569', trim: '#94a3b8', hair: '#0f172a', hairRise: 0, eye: '#0f172a', sword: '#cbd5e1', auraColor: null, name: 'Thẩm Gia Áo Vải' },
  // 1: Ngưng Khí
  { robe: '#0369a1', trim: '#38bdf8', hair: '#0f172a', hairRise: 1, eye: '#0ea5e9', sword: '#38bdf8', auraColor: '#38bdf8', name: 'Ngưng Khí Lam Bào' },
  // 2: Thông Mạch
  { robe: '#047857', trim: '#34d399', hair: '#0f172a', hairRise: 3, eye: '#10b981', sword: '#22d3ee', auraColor: '#34d399', name: 'Thông Mạch Ngọc Y' },
  // 3: Khí Hải
  { robe: '#6d28d9', trim: '#c084fc', hair: '#1e1b4b', hairRise: 6, eye: '#c084fc', sword: '#a78bfa', auraColor: '#a855f7', name: 'Khí Hải Tử Quang' },
  // 4: Nguyên Đan
  { robe: '#b45309', trim: '#fde047', hair: '#1c1917', hairRise: 8, eye: '#fbbf24', sword: '#fde047', auraColor: '#fbbf24', name: 'Nguyên Đan Hoàng Kim' },
  // 5: Nguyên Thần
  { robe: '#be185d', trim: '#f472b6', hair: '#3b0764', hairRise: 10, eye: '#f472b6', sword: '#f472b6', auraColor: '#ec4899', name: 'Nguyên Thần Huyễn Ảnh' },
  // 6: Pháp Tướng
  { robe: '#9f1239', trim: '#fb7185', hair: '#450a0a', hairRise: 12, eye: '#fb7185', sword: '#fb923c', auraColor: '#fb7185', name: 'Pháp Tướng Chiến Giáp' },
  // 7: Thông Thiên
  { robe: '#0e7490', trim: '#67e8f9', hair: '#e0f2fe', hairRise: 14, eye: '#22d3ee', sword: '#67e8f9', auraColor: '#22d3ee', name: 'Thông Thiên Lôi Đế' },
  // 8: Bán Thần
  { robe: '#e2e8f0', trim: '#fde047', hair: '#fef08a', hairRise: 16, eye: '#fde047', sword: '#fef08a', auraColor: '#fde047', name: 'Bán Thần Chí Tôn' }
];

export function getHeroRealmStyle(majorRealm) {
  return HERO_REALM_STYLES[Math.min(majorRealm, HERO_REALM_STYLES.length - 1)];
}

function drawRoundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function drawCartoonHumanoid(ctx, frameIdx, cfg) {
  const cx = 48;
  const cy = 54;
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Animation offsets per frame
  let bobY = 0;
  let legL = 0;
  let legR = 0;
  let armAng = 0.35;
  let swordAng = -0.6;
  let lean = 0;
  let charging = false;
  let hurting = false;

  if (frameIdx >= 0 && frameIdx <= 3) {
    // 4-frame smooth breathing idle
    const b = [0, 1.2, 2.0, 1.0][frameIdx];
    bobY = b;
    armAng = 0.32 + b * 0.06;
  } else if (frameIdx >= 4 && frameIdx <= 7) {
    // 4-frame energetic run cycle
    const phase = [0, 1, 0, -1][frameIdx - 4];
    bobY = Math.abs(phase) * -2.5;
    legL = phase * 10;
    legR = -phase * 10;
    armAng = 0.25 + phase * 0.45;
    lean = 0.1;
  } else if (frameIdx === 8 || frameIdx === 9) {
    // Jump & Fall
    bobY = frameIdx === 8 ? -4 : 2;
    legL = -5;
    legR = 6;
    armAng = -0.4;
    swordAng = -1.1;
  } else if (frameIdx === 10 || frameIdx === 11) {
    // Combo 1: Horizontal Forward Slash
    lean = frameIdx === 10 ? 0.05 : 0.24;
    armAng = frameIdx === 10 ? -0.9 : 0.45;
    swordAng = frameIdx === 10 ? -1.4 : 0.85;
    legL = -4;
    legR = 6;
  } else if (frameIdx === 12 || frameIdx === 13) {
    // Combo 2: Rising Uppercut Slash
    lean = frameIdx === 12 ? 0.18 : -0.05;
    armAng = frameIdx === 12 ? 0.9 : -1.15;
    swordAng = frameIdx === 12 ? 1.1 : -0.55;
    bobY = frameIdx === 13 ? -3 : 1;
  } else if (frameIdx === 14 || frameIdx === 15) {
    // Combo 3: Heavy Overhead Lunge Slam
    lean = frameIdx === 14 ? -0.1 : 0.34;
    armAng = frameIdx === 14 ? -1.55 : 0.72;
    swordAng = frameIdx === 14 ? -1.7 : 0.5;
    legL = -7;
    legR = 8;
  } else if (frameIdx === 16 || frameIdx === 17) {
    // Skill Cast: Forward Sword Thrust / Ki Channeling
    lean = 0.2;
    armAng = frameIdx === 16 ? -0.35 : -0.05;
    swordAng = frameIdx === 16 ? 1.3 : 1.55;
    bobY = frameIdx === 17 ? -2 : 0;
  } else if (frameIdx === 18 || frameIdx === 19) {
    // Dragon-Boy Ki Charge
    charging = true;
    bobY = frameIdx === 19 ? 2 : 0;
    legL = -7;
    legR = 7;
    armAng = 1.05;
    swordAng = -1.35;
  } else if (frameIdx === 20) {
    // Hurt recoil
    hurting = true;
    lean = -0.24;
    bobY = -2;
  }

  ctx.translate(cx, cy + bobY);
  ctx.rotate(lean);

  // Shadow under feet (bản 3D tự vẽ bóng trên mặt đất nên tắt bằng cfg.noShadow)
  if (!cfg.noShadow) {
    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.beginPath();
    ctx.ellipse(0, 34 - bobY, 16, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Flowing back scarf/cape for high realms or bosses
  if (cfg.cape || (cfg.hairRise && cfg.hairRise >= 6)) {
    ctx.fillStyle = cfg.trim;
    ctx.beginPath();
    ctx.moveTo(-6, -8);
    ctx.quadraticCurveTo(-24, 6 + (frameIdx % 2) * 3, -20, 26);
    ctx.lineTo(-4, 18);
    ctx.closePath();
    ctx.fill();
  }

  // Legs + Boots
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#090d16';
  const drawLeg = (ox) => {
    ctx.fillStyle = '#1e293b';
    drawRoundRect(ctx, ox - 4, 12, 8, 17, 3);
    ctx.fill();
    ctx.stroke();
    // Boot
    ctx.fillStyle = '#0f172a';
    drawRoundRect(ctx, ox - 4.5, 25, 11, 7, 3);
    ctx.fill();
    ctx.stroke();
  };
  drawLeg(-6 + legL);
  drawLeg(5 + legR);

  // Torso / Xianxia Robe
  ctx.fillStyle = cfg.robe;
  ctx.beginPath();
  ctx.moveTo(-12, -8);
  ctx.lineTo(12, -8);
  ctx.lineTo(15, 19);
  ctx.lineTo(-15, 19);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Collar & Sash (Cổ áo chéo cổ trang + đai lưng)
  ctx.strokeStyle = cfg.trim;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-7, -7);
  ctx.lineTo(2, 5);
  ctx.lineTo(8, -7);
  ctx.stroke();

  ctx.fillStyle = cfg.trim;
  ctx.fillRect(-12, 8, 24, 4);

  // Head (Chibi Dragon-Boy proportions: large expressive head)
  ctx.save();
  ctx.translate(0, -21);

  // Back spiky / flowing hair (raises with realm level like Super Saiyan!)
  const rise = cfg.hairRise || 0;
  ctx.fillStyle = cfg.hair;
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-15, 2);
  ctx.lineTo(-22 - rise * 0.35, -8 - rise * 0.5);
  ctx.lineTo(-12, -13 - rise * 0.7);
  ctx.lineTo(-6, -21 - rise);
  ctx.lineTo(1, -15 - rise * 0.65);
  ctx.lineTo(9, -22 - rise);
  ctx.lineTo(14, -13 - rise * 0.6);
  ctx.lineTo(20 + rise * 0.3, -7 - rise * 0.3);
  ctx.lineTo(15, 3);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Face
  ctx.fillStyle = cfg.skin || '#fde6d2';
  drawRoundRect(ctx, -12, -10, 24, 21, 9);
  ctx.fill();
  ctx.stroke();

  // Front hair bangs
  ctx.fillStyle = cfg.hair;
  ctx.beginPath();
  ctx.moveTo(-13, -4);
  ctx.quadraticCurveTo(-8, -14, 0, -11);
  ctx.quadraticCurveTo(8, -14, 13, -4);
  ctx.lineTo(8, -2);
  ctx.lineTo(3, -7);
  ctx.lineTo(0, -1);
  ctx.lineTo(-5, -7);
  ctx.lineTo(-9, -2);
  ctx.closePath();
  ctx.fill();

  // Hairband / Crown for high realms
  ctx.fillStyle = cfg.trim;
  ctx.fillRect(-11, -9, 22, 3);

  // Expressive Anime Eyes (facing right by default)
  if (hurting) {
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-4, -1); ctx.lineTo(0, 2); ctx.lineTo(-4, 4);
    ctx.moveTo(8, -1); ctx.lineTo(4, 2); ctx.lineTo(8, 4);
    ctx.stroke();
  } else {
    // Left & Right Eyes
    [-2, 7].forEach((ex) => {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(ex, 1, 3.2, 3.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = cfg.eye || '#0f172a';
      ctx.beginPath();
      ctx.arc(ex + 0.8, 1.2, 2.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ex + 1.4, 0.2, 0.8, 0, Math.PI * 2);
      ctx.fill();
    });
    // Determined eyebrows (Dragon Ball vibe!)
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-6, -4); ctx.lineTo(1, -2.5);
    ctx.moveTo(10, -4); ctx.lineTo(4, -2.5);
    ctx.stroke();
  }

  // Mouth
  ctx.strokeStyle = '#7c2d12';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  if (charging) {
    ctx.arc(3, 6.5, 2.2, 0, Math.PI * 2);
  } else {
    ctx.moveTo(0, 6.5);
    ctx.quadraticCurveTo(3, 8, 6, 6);
  }
  ctx.stroke();

  // Cương thi bùa chú trên trán nếu là zombie
  if (cfg.talisman) {
    ctx.fillStyle = '#fde047';
    ctx.fillRect(0, -10, 5, 11);
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 1;
    ctx.strokeRect(0, -10, 5, 11);
  }

  ctx.restore();

  // Front Arm + Weapon
  ctx.save();
  ctx.translate(6, -3);
  ctx.rotate(armAng);
  ctx.fillStyle = cfg.robe;
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 2;
  drawRoundRect(ctx, -4, 0, 8, 14, 4);
  ctx.fill();
  ctx.stroke();

  // Hand
  ctx.fillStyle = cfg.skin || '#fde6d2';
  ctx.beginPath();
  ctx.arc(0, 14, 3.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Weapon held in hand
  if (cfg.sword) {
    ctx.translate(0, 14);
    ctx.rotate(swordAng);
    // Hilt
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-5, -2, 10, 3);
    ctx.fillStyle = '#78350f';
    ctx.fillRect(-1.5, 1, 3, 6);
    // Blade
    ctx.fillStyle = cfg.sword;
    ctx.beginPath();
    ctx.moveTo(-2.5, -2);
    ctx.lineTo(0, -30);
    ctx.lineTo(2.5, -2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.restore();

  ctx.restore();
}

export function generateHeroSheet(scene, majorRealm = 0) {
  const key = `hero_realm_${majorRealm}`;
  if (scene.textures.exists(key)) return key;

  const style = getHeroRealmStyle(majorRealm);
  if (createArtSpriteSheet(scene, key, 'hero_art_sheet')) return key;
  const frames = 21;
  const fw = 96;
  const fh = 96;
  const canvas = document.createElement('canvas');
  canvas.width = fw * frames;
  canvas.height = fh;
  const ctx = canvas.getContext('2d');

  for (let i = 0; i < frames; i++) {
    ctx.save();
    ctx.translate(i * fw, 0);
    drawCartoonHumanoid(ctx, i, { ...style, cape: majorRealm >= 2 });
    ctx.restore();
  }

  scene.textures.addSpriteSheet(key, canvas, { frameWidth: fw, frameHeight: fh });
  return key;
}

export function generateCharacterSheet(scene, key, cfg) {
  if (scene.textures.exists(key)) return key;
  if (key === 'enemy_sheet_ac_no' && createArtSpriteSheet(scene, key, 'enemy_art_sheet')) return key;
  const frames = 21;
  const fw = 96;
  const fh = 96;
  const canvas = document.createElement('canvas');
  canvas.width = fw * frames;
  canvas.height = fh;
  const ctx = canvas.getContext('2d');

  for (let i = 0; i < frames; i++) {
    ctx.save();
    ctx.translate(i * fw, 0);
    drawCartoonHumanoid(ctx, i, cfg);
    ctx.restore();
  }
  scene.textures.addSpriteSheet(key, canvas, { frameWidth: fw, frameHeight: fh });
  return key;
}

export function ensureAllCharacterAnims(scene, textureKey) {
  const anims = [
    { name: `${textureKey}_idle`, start: 0, end: 3, rate: 5, repeat: -1 },
    { name: `${textureKey}_run`, start: 4, end: 7, rate: 11, repeat: -1 },
    { name: `${textureKey}_jump`, start: 8, end: 9, rate: 5, repeat: 0 },
    { name: `${textureKey}_atk1`, start: 10, end: 11, rate: 14, repeat: 0 },
    { name: `${textureKey}_atk2`, start: 12, end: 13, rate: 14, repeat: 0 },
    { name: `${textureKey}_atk3`, start: 14, end: 15, rate: 14, repeat: 0 },
    { name: `${textureKey}_cast`, start: 16, end: 17, rate: 12, repeat: 0 },
    { name: `${textureKey}_atk`, start: 10, end: 15, rate: 16, repeat: 0 },
    { name: `${textureKey}_charge`, start: 18, end: 19, rate: 9, repeat: -1 },
    { name: `${textureKey}_hurt`, start: 20, end: 20, rate: 8, repeat: 0 }
  ];
  anims.forEach((a) => {
    if (!scene.anims.exists(a.name)) {
      scene.anims.create({
        key: a.name,
        frames: scene.anims.generateFrameNumbers(textureKey, { start: a.start, end: a.end }),
        frameRate: a.rate,
        repeat: a.repeat
      });
    }
  });
}

export function generateWorldEffectsTextures(scene) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false });

  // Crescent Sword Slash Arc. An imported SVG can replace only this texture;
  // all remaining gameplay textures still receive the procedural fallback.
  if (!scene.textures.exists('slash_arc')) {
    g.fillStyle(0x38bdf8, 0.9);
    g.slice(32, 32, 30, Phaser.Math.DegToRad(-65), Phaser.Math.DegToRad(65), false);
    g.fillPath();
    g.fillStyle(0xffffff, 0.95);
    g.slice(28, 32, 24, Phaser.Math.DegToRad(-50), Phaser.Math.DegToRad(50), false);
    g.fillPath();
    g.generateTexture('slash_arc', 64, 64);
    g.clear();
  }

  // Ki / Chân Thủy Flying Sword Projectile
  g.fillStyle(0x38bdf8, 1);
  g.fillTriangle(34, 10, 6, 3, 6, 17);
  g.fillStyle(0xe0f2fe, 1);
  g.fillTriangle(31, 10, 10, 6, 10, 14);
  g.fillStyle(0xfbbf24, 1);
  g.fillRect(3, 5, 4, 10);
  g.generateTexture('chan_thuy_proj', 38, 20);
  g.clear();

  // Orbiting Chân Thủy Sword
  g.fillStyle(0x38bdf8, 1);
  g.fillTriangle(10, 0, 16, 22, 4, 22);
  g.fillStyle(0xffffff, 0.9);
  g.fillTriangle(10, 3, 13, 20, 7, 20);
  g.fillStyle(0xfbbf24, 1);
  g.fillRect(5, 22, 10, 3);
  g.generateTexture('orbit_sword', 20, 28);
  g.clear();

  // Enemy Ki Blast
  g.fillStyle(0xf43f5e, 1);
  g.fillCircle(12, 12, 9);
  g.fillStyle(0xfef2f2, 1);
  g.fillCircle(12, 12, 4);
  g.generateTexture('enemy_blast', 24, 24);
  g.clear();

  // Chicken texture (Easter egg 0.1 Điểm Giết Chóc!)
  g.fillStyle(0xfef3c7, 1);
  g.fillEllipse(18, 18, 18, 13);
  g.fillCircle(26, 11, 6);
  g.fillStyle(0xef4444, 1);
  g.fillTriangle(24, 4, 27, 7, 22, 7);
  g.fillStyle(0xf59e0b, 1);
  g.fillTriangle(31, 10, 35, 12, 31, 13);
  g.generateTexture('chicken_npc', 38, 30);
  g.clear();

  // Treasure Chest
  g.fillStyle(0x78350f, 1);
  g.fillRoundedRect(4, 10, 32, 24, 4);
  g.lineStyle(2.5, 0xfbbf24, 1);
  g.strokeRoundedRect(4, 10, 32, 24, 4);
  g.fillStyle(0xfde047, 1);
  g.fillRect(17, 17, 6, 7);
  g.generateTexture('chest_item', 40, 38);
  g.clear();

  // Orbs
  g.fillStyle(0x22d3ee, 1);
  g.fillCircle(10, 10, 7);
  g.lineStyle(2, 0xffffff, 1);
  g.strokeCircle(10, 10, 7);
  g.generateTexture('kp_orb', 20, 20);
  g.clear();

  g.fillStyle(0xef4444, 1);
  g.fillCircle(10, 10, 7);
  g.fillStyle(0xffffff, 1);
  g.fillRect(8, 6, 4, 8);
  g.fillRect(6, 8, 8, 4);
  g.generateTexture('hp_orb', 20, 20);
  g.clear();

  // Kim Đan / Spirit Core Orb
  g.fillStyle(0xffffff, 0.95);
  g.fillCircle(10, 10, 5);
  g.lineStyle(2, 0xfde047, 0.85);
  g.strokeCircle(10, 10, 8);
  g.generateTexture('kim_dan_orb', 20, 20);
  g.clear();

  // Lightweight fallback for imported Qi spark particles.
  if (!scene.textures.exists('qi_spark')) {
    g.fillStyle(0x22d3ee, 0.22);
    g.fillCircle(16, 16, 13);
    g.fillStyle(0xffffff, 0.95);
    g.fillTriangle(16, 2, 20, 16, 16, 30);
    g.fillTriangle(2, 16, 16, 12, 30, 16);
    g.generateTexture('qi_spark', 32, 32);
    g.clear();
  }

  g.destroy();

  // === LUMINOUS DRAGON-BOY KI AURA & XIANXIA HALO TEXTURES ===
  if (!scene.textures.exists('aura_flame')) {
    const c = document.createElement('canvas');
    c.width = 160;
    c.height = 180;
    const ctx = c.getContext('2d');

    // Soft outer radial energy glow (white-tinted so Phaser setTint colors it vibrantly!)
    const grad = ctx.createRadialGradient(80, 105, 8, 80, 98, 72);
    grad.addColorStop(0, 'rgba(255,255,255,0.82)');
    grad.addColorStop(0.45, 'rgba(255,255,255,0.34)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 160, 180);

    // Jagged rising Ki flame tongues (Super Saiyan / Dragon-Boy style)
    const tongues = [
      { x: 80, top: 10, w: 32, a: 0.72 },
      { x: 52, top: 28, w: 22, a: 0.56 },
      { x: 108, top: 28, w: 22, a: 0.56 },
      { x: 34, top: 54, w: 18, a: 0.42 },
      { x: 126, top: 54, w: 18, a: 0.42 },
      { x: 65, top: 18, w: 18, a: 0.65 },
      { x: 95, top: 18, w: 18, a: 0.65 }
    ];
    tongues.forEach((t) => {
      const fg = ctx.createLinearGradient(t.x, 152, t.x, t.top);
      fg.addColorStop(0, `rgba(255,255,255,${t.a * 0.4})`);
      fg.addColorStop(0.5, `rgba(255,255,255,${t.a})`);
      fg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.moveTo(t.x - t.w, 150);
      ctx.quadraticCurveTo(t.x - t.w * 0.45, (150 + t.top) * 0.5, t.x, t.top);
      ctx.quadraticCurveTo(t.x + t.w * 0.45, (150 + t.top) * 0.5, t.x + t.w, 150);
      ctx.closePath();
      ctx.fill();
    });
    scene.textures.addCanvas('aura_flame', c);
  }

  if (!scene.textures.exists('aura_halo')) {
    const c = document.createElement('canvas');
    c.width = 148;
    c.height = 148;
    const ctx = c.getContext('2d');
    ctx.translate(74, 74);

    // Outer glowing ring
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, 58, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, 44, 0, Math.PI * 2);
    ctx.stroke();

    // Eight-Trigram / Sacred Rune Rays
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.save();
      ctx.rotate(a);
      ctx.strokeStyle = 'rgba(255,255,255,0.8)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(44, 0);
      ctx.lineTo(66, 0);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.fillRect(49, -3, 5, 6);
      ctx.restore();
    }

    // Inner Octagram Star
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 1.5;
    for (let offset = 0; offset < 2; offset++) {
      ctx.beginPath();
      for (let i = 0; i <= 4; i++) {
        const a = (i * Math.PI) / 2 + offset * (Math.PI / 4);
        const rx = Math.cos(a) * 44;
        const ry = Math.sin(a) * 44;
        if (i === 0) ctx.moveTo(rx, ry);
        else ctx.lineTo(rx, ry);
      }
      ctx.stroke();
    }
    scene.textures.addCanvas('aura_halo', c);
  }

  if (!scene.textures.exists('aura_ground_glow')) {
    const c = document.createElement('canvas');
    c.width = 140;
    c.height = 44;
    const ctx = c.getContext('2d');
    const g2 = ctx.createRadialGradient(70, 22, 4, 70, 22, 66);
    g2.addColorStop(0, 'rgba(255,255,255,0.85)');
    g2.addColorStop(0.5, 'rgba(255,255,255,0.35)');
    g2.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, 140, 44);
    scene.textures.addCanvas('aura_ground_glow', c);
  }

  if (!scene.textures.exists('breakthrough_pillar')) {
    const c = document.createElement('canvas');
    c.width = 120;
    c.height = 480;
    const ctx = c.getContext('2d');
    const lg = ctx.createLinearGradient(0, 0, 120, 0);
    lg.addColorStop(0, 'rgba(255,255,255,0)');
    lg.addColorStop(0.3, 'rgba(255,255,255,0.45)');
    lg.addColorStop(0.5, 'rgba(255,255,255,0.95)');
    lg.addColorStop(0.7, 'rgba(255,255,255,0.45)');
    lg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = lg;
    ctx.fillRect(0, 0, 120, 480);
    scene.textures.addCanvas('breakthrough_pillar', c);
  }

  // === DISTINCT SKILL VFX TEXTURES ===
  // 1. Huyết Thi Trảo: 5 Crimson Claw Marks
  if (!scene.textures.exists('claw_slash')) {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.strokeStyle = '#fb7185';
    ctx.lineCap = 'round';
    for (let i = 0; i < 5; i++) {
      const off = (i - 2) * 16;
      ctx.lineWidth = i === 2 ? 7 : 5;
      ctx.beginPath();
      ctx.moveTo(16, 30 + off);
      ctx.quadraticCurveTo(64, 18 + off, 114, 72 + off);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.strokeStyle = '#fb7185';
    }
    scene.textures.addCanvas('claw_slash', c);
  }

  // 2. Cửu Kiếm Trảm Thiên Trận: Giant Divine Descending Blade
  if (!scene.textures.exists('heaven_sword')) {
    const c = document.createElement('canvas');
    c.width = 48;
    c.height = 136;
    const ctx = c.getContext('2d');
    // Aura glow
    const grad = ctx.createLinearGradient(0, 0, 48, 0);
    grad.addColorStop(0, 'rgba(34,211,238,0)');
    grad.addColorStop(0.5, 'rgba(34,211,238,0.6)');
    grad.addColorStop(1, 'rgba(34,211,238,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 10, 48, 120);
    // Blade body
    ctx.fillStyle = '#e0f2fe';
    ctx.beginPath();
    ctx.moveTo(24, 132);
    ctx.lineTo(14, 34);
    ctx.lineTo(34, 34);
    ctx.closePath();
    ctx.fill();
    // Hilt
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(10, 28, 28, 7);
    ctx.fillRect(21, 8, 6, 20);
    scene.textures.addCanvas('heaven_sword', c);
  }

  // 3. Thần Mạch 13 Kiếm: Golden-Cyan Crescent Sword Wave
  if (!scene.textures.exists('crescent_wave')) {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 88;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.moveTo(14, 6);
    ctx.quadraticCurveTo(64, 44, 14, 82);
    ctx.quadraticCurveTo(36, 44, 14, 6);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    scene.textures.addCanvas('crescent_wave', c);
  }

  // 4. Thông Thiên / Bán Thần Lightning Arc
  if (!scene.textures.exists('lightning_arc')) {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 96;
    const ctx = c.getContext('2d');
    ctx.strokeStyle = '#67e8f9';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(32, 4);
    ctx.lineTo(16, 30);
    ctx.lineTo(42, 46);
    ctx.lineTo(18, 72);
    ctx.lineTo(36, 92);
    ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    scene.textures.addCanvas('lightning_arc', c);
  }
}
