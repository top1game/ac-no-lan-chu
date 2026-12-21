// Nạp sprite sheet SVG anime xianxia, tô lại màu theo từng nhân vật/cảnh giới và raster hóa thành atlas độ phân giải cao.
// Nếu SVG lỗi, dùng hình procedural của SpriteFactory làm fallback.
import * as THREE from 'three';
import { drawCartoonHumanoid } from '../game/SpriteFactory.js';
import { SHEET, mixHex } from './constants.js';

const TEMPLATE_URLS = {
  hero: './assets/xianxia/characters/hero/hero-sheet.svg',
  enemy: './assets/xianxia/characters/enemies/ac-no-sheet.svg'
};

const WHITE = '#ffffff';
const BLACK = '#000000';

function heroPalette(cfg) {
  const robe = cfg.robe || '#164e83';
  const trim = cfg.trim || '#38bdf8';
  const hair = cfg.hair || '#07152d';
  const eye = cfg.eye || '#0891b2';
  const sword = cfg.sword || '#7dd3fc';
  const aura = cfg.auraColor || trim;
  const map = {
    '#102a56': mixHex(robe, BLACK, 0.35),
    '#164e83': robe,
    '#0b1835': mixHex(robe, BLACK, 0.6),
    '#67e8f9': mixHex(trim, WHITE, 0.35),
    '#38bdf8': trim,
    '#2563eb': mixHex(trim, BLACK, 0.35),
    '#b6f4ff': mixHex(trim, WHITE, 0.65),
    '#082c5a': mixHex(robe, BLACK, 0.45),
    '#0b1d40': mixHex(robe, BLACK, 0.55),
    '#071a37': mixHex(robe, BLACK, 0.72),
    '#102449': mixHex(robe, BLACK, 0.5),
    '#0c1c3b': mixHex(robe, BLACK, 0.6),
    '#07152d': hair,
    '#0a2345': mixHex(hair, WHITE, 0.12),
    '#0891b2': eye,
    '#7dd3fc': mixHex(sword, WHITE, 0.2),
    '#a5f3fc': mixHex(sword, WHITE, 0.45),
    '#22d3ee': aura
  };
  if (cfg.skin) {
    map['#fff7ed'] = mixHex(cfg.skin, WHITE, 0.45);
    map['#f3c7aa'] = cfg.skin;
    map['#c77e72'] = mixHex(cfg.skin, BLACK, 0.35);
  }
  return map;
}

function enemyPalette(cfg) {
  const robe = cfg.robe || '#7f1d3f';
  const trim = cfg.trim || '#fb7185';
  const hair = cfg.hair || '#170b23';
  const map = {
    '#32152e': mixHex(robe, BLACK, 0.5),
    '#7f1d3f': robe,
    '#180d25': mixHex(robe, BLACK, 0.75),
    '#fecdd3': mixHex(trim, WHITE, 0.55),
    '#fb7185': trim,
    '#be123c': mixHex(trim, BLACK, 0.35),
    '#e11d48': mixHex(trim, BLACK, 0.15),
    '#fff1f2': mixHex(trim, WHITE, 0.85),
    '#170d26': mixHex(robe, BLACK, 0.78),
    '#251333': mixHex(robe, BLACK, 0.62),
    '#1d102e': mixHex(robe, BLACK, 0.7),
    '#3f102b': mixHex(robe, BLACK, 0.5),
    '#170b23': hair,
    '#2e102e': mixHex(hair, WHITE, 0.15)
  };
  if (cfg.skin) {
    map['#fef2f2'] = mixHex(cfg.skin, WHITE, 0.5);
    map['#d9a2a7'] = cfg.skin;
    map['#8f4f68'] = mixHex(cfg.skin, BLACK, 0.4);
  }
  return map;
}

function recolor(svg, map) {
  return svg.replace(/#[0-9a-fA-F]{6}\b/g, (m) => map[m.toLowerCase()] ?? m);
}

function prepareSvg(svg) {
  const w = SHEET.srcFrame * SHEET.frames;
  return svg
    // Bỏ bóng vẽ sẵn dưới chân, bản 3D dùng bóng thật trên mặt đất.
    .replace(/<ellipse cx="48" cy="88"[^>]*\/>/g, '')
    .replace(`width="${w}" height="${SHEET.srcFrame}"`, `width="${w * SHEET.scale}" height="${SHEET.srcFrame * SHEET.scale}"`);
}

function createAtlasCanvas() {
  const c = document.createElement('canvas');
  c.width = SHEET.cols * SHEET.cell;
  c.height = SHEET.rows * SHEET.cell;
  return c;
}

async function rasterizeSvg(svgText) {
  const blob = new Blob([svgText], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);
  try {
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    await img.decode();
    const atlas = createAtlasCanvas();
    const ctx = atlas.getContext('2d');
    const src = SHEET.srcFrame * SHEET.scale;
    for (let i = 0; i < SHEET.frames; i++) {
      const col = i % SHEET.cols;
      const row = Math.floor(i / SHEET.cols);
      ctx.drawImage(img, i * src, 0, src, src, col * SHEET.cell + SHEET.pad, row * SHEET.cell + SHEET.pad, src, src);
    }
    return atlas;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function rasterizeProcedural(cfg) {
  const atlas = createAtlasCanvas();
  const ctx = atlas.getContext('2d');
  for (let i = 0; i < SHEET.frames; i++) {
    const col = i % SHEET.cols;
    const row = Math.floor(i / SHEET.cols);
    ctx.save();
    ctx.translate(col * SHEET.cell + SHEET.pad, row * SHEET.cell + SHEET.pad);
    ctx.scale(SHEET.scale, SHEET.scale);
    drawCartoonHumanoid(ctx, i, { ...cfg, noShadow: true });
    ctx.restore();
  }
  return atlas;
}

function toTexture(canvas, maxAnisotropy) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = Math.min(8, maxAnisotropy || 4);
  tex.needsUpdate = true;
  return tex;
}

// UV của frame i trong atlas (CanvasTexture flipY = true nên gốc v ở dưới).
export function frameUvRect(i, out) {
  const col = i % SHEET.cols;
  const row = Math.floor(i / SHEET.cols);
  const w = SHEET.cols * SHEET.cell;
  const h = SHEET.rows * SHEET.cell;
  out.set((col * SHEET.cell) / w, 1 - ((row + 1) * SHEET.cell) / h, SHEET.cell / w, SHEET.cell / h);
  return out;
}

export class SheetLibrary {
  constructor(renderer) {
    this.maxAniso = renderer.capabilities.getMaxAnisotropy();
    this.templates = {};
    this.handles = new Map();
  }

  async preloadTemplates() {
    await Promise.all(Object.entries(TEMPLATE_URLS).map(async ([kind, rel]) => {
      try {
        const res = await fetch(new URL(rel, document.baseURI));
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        this.templates[kind] = prepareSvg(await res.text());
      } catch (err) {
        console.warn(`[3D] Không tải được SVG ${kind}, dùng hình procedural.`, err);
        this.templates[kind] = null;
      }
    }));
  }

  // Trả về handle ngay (fallback procedural), sau đó nâng lên bản SVG khi raster xong.
  request(key, kind, cfg) {
    if (this.handles.has(key)) return this.handles.get(key);
    const handle = {
      key,
      texture: toTexture(rasterizeProcedural(cfg), this.maxAniso),
      ready: null,
      listeners: new Set(),
      swap(tex) {
        const old = this.texture;
        this.texture = tex;
        this.listeners.forEach((fn) => fn(tex));
        old.dispose();
      }
    };
    this.handles.set(key, handle);
    const template = this.templates[kind];
    handle.ready = template
      ? rasterizeSvg(recolor(template, kind === 'hero' ? heroPalette(cfg) : enemyPalette(cfg)))
        .then((canvas) => handle.swap(toTexture(canvas, this.maxAniso)))
        .catch((err) => console.warn(`[3D] Raster SVG ${key} lỗi, giữ fallback.`, err))
      : Promise.resolve();
    return handle;
  }

  async ensure(requests, timeoutMs = 2500) {
    const handles = requests.map(({ key, kind, cfg }) => this.request(key, kind, cfg));
    const all = Promise.all(handles.map((h) => h.ready));
    await Promise.race([all, new Promise((resolve) => setTimeout(resolve, timeoutMs))]);
    return handles;
  }
}
