// Trình Dựng Bối Cảnh 2D Cổ Trang Tu Tiên Đa Tầng (Parallax Sky, Mountains, Architecture, Lighting, Ambient Particles)
import Phaser from 'phaser';
import { hasAct1Art } from './AssetRegistry.js';

export function buildXianxiaStage(scene, act) {
  scene.bgLayer.removeAll(true);
  scene.parallaxLayers = [];
  scene.ambientParticles = [];
  scene.platforms.clear(true, true);

  const W = scene.worldW;
  const H = scene.worldH;
  const groundY = scene.groundY;
  const theme = act.theme;

  const colA = Phaser.Display.Color.HexStringToColor(theme.floorA).color;
  const colB = Phaser.Display.Color.HexStringToColor(theme.floorB).color;
  const colAccent = Phaser.Display.Color.HexStringToColor(theme.accent).color;
  const colBorder = Phaser.Display.Color.HexStringToColor(theme.border).color;

  if (act.id === 'act_1' && hasAct1Art(scene)) {
    buildAct1ArtStage(scene, colBorder, colAccent);
    return;
  }

  // 1. SKY + STARS + CELESTIAL BODY (scrollFactor 0.08)
  const skyLayer = scene.add.container(0, 0).setDepth(0).setScrollFactor(0.08);
  const skyGfx = scene.add.graphics();
  skyGfx.fillGradientStyle(colA, colA, colB, colBorder, 1);
  skyGfx.fillRect(-100, -50, W + 200, H + 100);

  // Twinkling stars
  for (let i = 0; i < 65; i++) {
    const sx = (i * 193) % (W * 0.65);
    const sy = 25 + ((i * 79) % 270);
    const sr = (i % 3 === 0) ? 1.8 : 1.0;
    skyGfx.fillStyle(0xffffff, 0.25 + (i % 5) * 0.12);
    skyGfx.fillCircle(sx, sy, sr);
  }

  // Moon / Blood Moon / Golden Sun depending on Act
  const moonX = 760;
  const moonY = 125;
  const moonColor = act.id === 'act_4' ? 0xfb7185 : act.id === 'act_6' ? 0xfb923c : act.id === 'act_7' ? 0xfde047 : 0xfef3c7;
  skyGfx.fillStyle(moonColor, 0.1);
  skyGfx.fillCircle(moonX, moonY, 118);
  skyGfx.fillStyle(moonColor, 0.22);
  skyGfx.fillCircle(moonX, moonY, 78);
  skyGfx.fillStyle(moonColor, 0.92);
  skyGfx.fillCircle(moonX, moonY, 48);
  skyLayer.add(skyGfx);

  // Drifting mist clouds
  for (let c = 0; c < 6; c++) {
    const cloud = scene.add.ellipse(140 + c * 260, 95 + (c % 3) * 42, 180 + (c % 2) * 60, 26, colAccent, 0.12);
    skyLayer.add(cloud);
    scene.tweens.add({
      targets: cloud,
      x: cloud.x + 80,
      duration: 7000 + c * 1100,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
  }
  scene.bgLayer.add(skyLayer);

  // 2. DISTANT MISTY MOUNTAINS & FLOATING ISLANDS (scrollFactor 0.28)
  const farLayer = scene.add.container(0, 0).setDepth(1).setScrollFactor(0.28);
  const farGfx = scene.add.graphics();
  farGfx.fillStyle(0x09101d, 0.78);
  for (let mx = -100; mx < W; mx += 260) {
    const peak = 210 + ((mx * 37) % 130);
    farGfx.fillTriangle(mx, groundY, mx + 140, peak, mx + 300, groundY);
    // Mist veil at mountain base
    farGfx.fillStyle(colAccent, 0.06);
    farGfx.fillEllipse(mx + 140, groundY - 40, 260, 75);
    farGfx.fillStyle(0x09101d, 0.78);
  }
  // Floating Secret-Realm rocks for Act 5 & Act 7 & Endless
  if (act.id === 'act_5' || act.id === 'act_7' || act.isEndless) {
    [320, 740, 1120].forEach((ix, idx) => {
      const iy = 180 + idx * 38;
      farGfx.fillStyle(0x1e293b, 0.85);
      farGfx.fillTriangle(ix - 55, iy, ix + 55, iy, ix, iy + 68);
      farGfx.fillStyle(colAccent, 0.65);
      farGfx.fillRect(ix - 55, iy - 4, 110, 5);
    });
  }
  farLayer.add(farGfx);
  scene.bgLayer.add(farLayer);

  // 3. MIDGROUND ARCHITECTURE & TREES (scrollFactor 0.62)
  const midLayer = scene.add.container(0, 0).setDepth(2).setScrollFactor(0.62);
  const midGfx = scene.add.graphics();
  for (let px = 80; px < W; px += 380) {
    if (act.id === 'act_1') {
      // Thẩm Phủ: Courtyard wall, red wooden pillars, curved tiled pagoda roof, swinging lanterns
      midGfx.fillStyle(0x151e30, 0.95);
      midGfx.fillRect(px + 20, groundY - 175, 220, 175);
      // Crimson pillars
      midGfx.fillStyle(0x7f1d1d, 0.95);
      midGfx.fillRect(px + 32, groundY - 175, 14, 175);
      midGfx.fillRect(px + 214, groundY - 175, 14, 175);
      // Warm glowing windows
      midGfx.fillStyle(0xfde68a, 0.35);
      midGfx.fillRect(px + 75, groundY - 130, 44, 58);
      midGfx.fillRect(px + 142, groundY - 130, 44, 58);
      // Curved Roof
      midGfx.fillStyle(0x0b1220, 1);
      midGfx.fillTriangle(px - 15, groundY - 170, px + 130, groundY - 245, px + 275, groundY - 170);
      midGfx.lineStyle(2.5, colAccent, 0.55);
      midGfx.strokeTriangle(px - 15, groundY - 170, px + 130, groundY - 245, px + 275, groundY - 170);
      // Hanging Red Lanterns with warm halo
      [px + 18, px + 242].forEach((lx) => {
        midGfx.fillStyle(0xef4444, 0.25);
        midGfx.fillCircle(lx, groundY - 150, 22);
        midGfx.fillStyle(0xf87171, 0.95);
        midGfx.fillCircle(lx, groundY - 150, 8);
      });
    } else if (act.id === 'act_2' || act.id === 'act_6') {
      // City Battlements / Trấn Yêu Quan Watchtowers + War Banners
      midGfx.fillStyle(0x1f1916, 0.95);
      midGfx.fillRect(px, groundY - 190, 180, 190);
      for (let b = 0; b < 4; b++) {
        midGfx.fillRect(px + b * 48, groundY - 210, 28, 22);
      }
      // Tall War Banner
      midGfx.fillStyle(0x78350f, 1);
      midGfx.fillRect(px + 230, groundY - 220, 5, 220);
      midGfx.fillStyle(act.id === 'act_6' ? 0xf59e0b : 0xdc2626, 0.9);
      midGfx.fillTriangle(px + 235, groundY - 215, px + 295, groundY - 195, px + 235, groundY - 170);
    } else {
      // Ma Vân Giáo Blood Altars / Ancient Daoist Stone Pillars with Glowing Runes
      midGfx.fillStyle(0x171426, 0.95);
      midGfx.fillRect(px + 30, groundY - 220, 34, 220);
      midGfx.fillRect(px + 180, groundY - 185, 30, 185);
      midGfx.lineStyle(2, colAccent, 0.75);
      midGfx.strokeRect(px + 38, groundY - 195, 18, 120);
      midGfx.fillStyle(colAccent, 0.35);
      midGfx.fillCircle(px + 47, groundY - 232, 16);
    }

    // Bamboo / Pine Trees between structures
    const tx = px + 305;
    midGfx.fillStyle(0x064e3b, 0.75);
    midGfx.fillRect(tx, groundY - 150, 6, 150);
    midGfx.fillRect(tx + 16, groundY - 125, 5, 125);
    midGfx.fillStyle(0x10b981, 0.28);
    midGfx.fillCircle(tx + 4, groundY - 150, 26);
    midGfx.fillCircle(tx + 18, groundY - 125, 20);
  }
  midLayer.add(midGfx);
  scene.bgLayer.add(midLayer);

  // 4. FOREGROUND GROUND & PLATFORMS WITH STONE/GRASS TEXTURE
  const fgGfx = scene.add.graphics().setDepth(4);
  // Textured stone ground top rim
  fgGfx.fillStyle(colBorder, 1);
  fgGfx.fillRect(0, groundY, W, H - groundY);
  fgGfx.fillStyle(colAccent, 0.55);
  fgGfx.fillRect(0, groundY, W, 4);
  // Brick/Tile seams
  fgGfx.lineStyle(1.5, 0x050811, 0.45);
  for (let gx = 0; gx < W; gx += 64) {
    fgGfx.lineBetween(gx, groundY + 4, gx, H);
    fgGfx.lineBetween(0, groundY + 34, W, groundY + 34);
  }
  scene.bgLayer.add(fgGfx);

  // Main Ground Collider
  addStyledPlatform(scene, W / 2, groundY + 40, W, 80, colBorder, colAccent, false);

  // Elevated Roof / Stone Platforms
  const ledges = [
    { x: 420, y: 470, w: 230 },
    { x: 780, y: 380, w: 250 },
    { x: 1180, y: 465, w: 260 },
    { x: 1560, y: 365, w: 250 },
    { x: 1920, y: 465, w: 240 }
  ];
  ledges.forEach((l) => addStyledPlatform(scene, l.x, l.y, l.w, 22, 0x1e293b, colAccent, true));

  // 5. FLOATING AMBIENT QI MOTES / EMBERS / FIREFLIES
  for (let i = 0; i < 24; i++) {
    const mote = scene.add.circle(
      Phaser.Math.Between(60, W - 60),
      Phaser.Math.Between(140, groundY - 20),
      Phaser.Math.FloatBetween(1.5, 3.2),
      colAccent,
      Phaser.Math.FloatBetween(0.25, 0.65)
    ).setDepth(6).setBlendMode(Phaser.BlendModes.ADD);
    scene.ambientParticles.push(mote);
    scene.tweens.add({
      targets: mote,
      y: mote.y - Phaser.Math.Between(25, 55),
      x: mote.x + Phaser.Math.Between(-30, 30),
      alpha: 0.1,
      duration: Phaser.Math.Between(2400, 4200),
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
  }
}

function buildAct1ArtStage(scene, floorColor, accentColor) {
  const W = scene.worldW;
  const H = scene.worldH;
  const groundY = scene.groundY;

  [
    { key: 'art_act1_sky', depth: 0, scrollFactor: 0.08 },
    { key: 'art_act1_mid', depth: 2, scrollFactor: 0.62 },
    { key: 'art_act1_ground', depth: 4, scrollFactor: 1 }
  ].forEach(({ key, depth, scrollFactor }) => {
    const layer = scene.add.image(0, 0, key)
      .setOrigin(0, 0)
      .setDepth(depth)
      .setScrollFactor(scrollFactor);
    scene.bgLayer.add(layer);
  });

  // Colliders remain independent from the art dimensions.
  addStyledPlatform(scene, W / 2, groundY + 40, W, 80, floorColor, accentColor, false, false);
  [
    { x: 420, y: 470, w: 230 },
    { x: 780, y: 380, w: 250 },
    { x: 1180, y: 465, w: 260 },
    { x: 1560, y: 365, w: 250 },
    { x: 1920, y: 465, w: 240 }
  ].forEach((ledge) => addStyledPlatform(scene, ledge.x, ledge.y, ledge.w, 22, 0x1e293b, accentColor, true));

  for (let i = 0; i < 24; i++) {
    const mote = scene.add.circle(
      Phaser.Math.Between(60, W - 60),
      Phaser.Math.Between(140, groundY - 20),
      Phaser.Math.FloatBetween(1.5, 3.2),
      accentColor,
      Phaser.Math.FloatBetween(0.25, 0.65)
    ).setDepth(6).setBlendMode(Phaser.BlendModes.ADD);
    scene.ambientParticles.push(mote);
    scene.tweens.add({
      targets: mote,
      y: mote.y - Phaser.Math.Between(25, 55),
      x: mote.x + Phaser.Math.Between(-30, 30),
      alpha: 0.1,
      duration: Phaser.Math.Between(2400, 4200),
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
  }
}

function addStyledPlatform(scene, x, y, w, h, fillCol, strokeCol, drawRoofDetail, visible = true) {
  const rect = scene.add.rectangle(x, y, w, h, fillCol, visible ? 1 : 0).setDepth(5);
  if (!visible) rect.setVisible(false);
  rect.setStrokeStyle(2, strokeCol, 0.72);
  if (drawRoofDetail) {
    const cap = scene.add.rectangle(x, y - h / 2 + 2, w + 8, 5, strokeCol, 0.75).setDepth(6);
    scene.bgLayer.add(cap);
  }
  scene.physics.add.existing(rect, true);
  scene.platforms.add(rect);
}
