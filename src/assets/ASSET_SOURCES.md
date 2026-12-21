# Asset sources

## Local xianxia art pack

The first art pack is authored for this private game project and stored locally under `public/assets/xianxia/`.

- `characters/hero/hero-sheet.svg`: original vector sprite sheet for the player character, 21 frames at 96x96.
- `characters/enemies/ac-no-sheet.svg`: original vector sprite sheet for the first enemy visual, 21 frames at 96x96.
- `backgrounds/acts/act-1-sky.svg`: original Act 1 sky and distant mountain layer.
- `backgrounds/acts/act-1-mid.svg`: original Act 1 temple and tree layer.
- `backgrounds/acts/act-1-ground.svg`: original Act 1 foreground ground layer.
- `vfx/slash-arc.svg`: original cyan sword slash effect.
- `vfx/aura-flame.svg`, `vfx/aura-halo.svg`, `vfx/aura-ground.svg`: layered Qi aura and cultivation sigil effects.
- `vfx/breakthrough-pillar.svg`: breakthrough light pillar.
- `vfx/qi-spark.svg`: reusable particle and hit sparkle.

These files are project-local art created for personal use. `src/game/AssetRegistry.js` is the single switch between this imported art and the existing procedural fallback.
