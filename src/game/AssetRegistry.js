// Central art asset configuration for the xianxia visual upgrade.
// Keep this file as the only switch between imported art and procedural fallback.

export const ART_ASSET_CONFIG = Object.freeze({
  enabled: true,
  frameWidth: 96,
  frameHeight: 96,
  assets: Object.freeze({
    heroSheet: './assets/xianxia/characters/hero/hero-sheet.svg',
    enemySheet: './assets/xianxia/characters/enemies/ac-no-sheet.svg',
    act1Sky: './assets/xianxia/backgrounds/acts/act-1-sky.svg',
    act1Mid: './assets/xianxia/backgrounds/acts/act-1-mid.svg',
    act1Ground: './assets/xianxia/backgrounds/acts/act-1-ground.svg',
    slashArc: './assets/xianxia/vfx/slash-arc.svg',
    auraFlame: './assets/xianxia/vfx/aura-flame.svg',
    auraHalo: './assets/xianxia/vfx/aura-halo.svg',
    auraGround: './assets/xianxia/vfx/aura-ground.svg',
    breakthroughPillar: './assets/xianxia/vfx/breakthrough-pillar.svg',
    qiSpark: './assets/xianxia/vfx/qi-spark.svg'
  })
});

export function preloadArtAssets(scene) {
  if (!ART_ASSET_CONFIG.enabled || !scene?.load) return;

  const { assets } = ART_ASSET_CONFIG;
  // Load sprite sheets as images first. SpriteFactory creates Phaser frame data
  // after the image is ready, which keeps the procedural fallback available.
  scene.load.image('hero_art_sheet', assets.heroSheet);
  scene.load.image('enemy_art_sheet', assets.enemySheet);
  scene.load.image('art_act1_sky', assets.act1Sky);
  scene.load.image('art_act1_mid', assets.act1Mid);
  scene.load.image('art_act1_ground', assets.act1Ground);
  scene.load.image('slash_arc', assets.slashArc);
  scene.load.image('aura_flame', assets.auraFlame);
  scene.load.image('aura_halo', assets.auraHalo);
  scene.load.image('aura_ground_glow', assets.auraGround);
  scene.load.image('breakthrough_pillar', assets.breakthroughPillar);
  scene.load.image('qi_spark', assets.qiSpark);
}

export function createArtSpriteSheet(scene, targetKey, sourceKey) {
  if (!ART_ASSET_CONFIG.enabled || scene.textures.exists(targetKey)) {
    return scene.textures.exists(targetKey);
  }

  if (!scene.textures.exists(sourceKey)) return false;
  const sourceTexture = scene.textures.get(sourceKey);
  const sourceImage = sourceTexture.getSourceImage?.();
  if (!sourceImage) return false;

  scene.textures.addSpriteSheet(targetKey, sourceImage, {
    frameWidth: ART_ASSET_CONFIG.frameWidth,
    frameHeight: ART_ASSET_CONFIG.frameHeight
  });

  scene.__artTextureKeys ??= new Set();
  scene.__artTextureKeys.add(targetKey);
  return scene.textures.exists(targetKey);
}

export function isImportedCharacterTexture(scene, textureKey) {
  return Boolean(scene.__artTextureKeys?.has(textureKey));
}

export function hasAct1Art(scene) {
  return ART_ASSET_CONFIG.enabled
    && scene.textures.exists('art_act1_sky')
    && scene.textures.exists('art_act1_mid')
    && scene.textures.exists('art_act1_ground');
}
