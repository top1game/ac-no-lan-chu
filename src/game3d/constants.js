// Hằng số dùng chung cho bản 3D HD-2D.
// 1 đơn vị thế giới = 40 px của bản 2D, nên các chỉ số tốc độ/tầm đánh cũ được chia cho PX.
export const PX = 40;

export const WORLD = Object.freeze({
  width: 55,
  zMin: -4.2,
  zMax: 4.2,
  gravity: 28.75,
  heroStart: { x: 6.5, z: 1.0 }
});

// Các bậc mái/lầu có thể nhảy lên, giữ đúng vị trí và độ cao của bản 2D.
export const LEDGES = Object.freeze([
  { x: 10.5, w: 5.75, top: 3.52 },
  { x: 19.5, w: 6.25, top: 5.78 },
  { x: 29.5, w: 6.5, top: 3.65 },
  { x: 39.0, w: 6.25, top: 6.15 },
  { x: 48.0, w: 6.0, top: 3.65 }
]);
export const LEDGE_Z = Object.freeze({ min: -4.2, max: -1.6, center: -2.9 });

export const QUALITY_PRESETS = Object.freeze({
  low: { id: 'low', label: 'Thấp', pixelRatio: 1, bloom: false, shadows: false, shadowSize: 512, msaa: 0, maxLights: 0, particleScale: 0.45, mist: false },
  medium: { id: 'medium', label: 'Vừa', pixelRatio: 1.5, bloom: true, shadows: true, shadowSize: 1024, msaa: 0, maxLights: 3, particleScale: 0.75, mist: true },
  high: { id: 'high', label: 'Cao', pixelRatio: 2, bloom: true, shadows: true, shadowSize: 2048, msaa: 4, maxLights: 6, particleScale: 1, mist: true }
});
export const QUALITY_ORDER = ['low', 'medium', 'high'];

export const SHEET = Object.freeze({
  cell: 256,
  pad: 8,
  scale: 2.5,
  cols: 7,
  rows: 3,
  frames: 21,
  srcFrame: 96,
  // Kích thước plane trong thế giới: 1 ô 256px tương ứng 102.4px gốc = 2.56 đơn vị.
  planeSize: 2.56,
  // Bàn chân nằm ở y = 88/96 của frame gốc.
  feetFromBottom: 0.28
});

export const ANIMS = Object.freeze({
  idle: { start: 0, end: 3, fps: 5, loop: true },
  run: { start: 4, end: 7, fps: 11, loop: true },
  jump: { start: 8, end: 9, fps: 5, loop: false },
  atk1: { start: 10, end: 11, fps: 14, loop: false },
  atk2: { start: 12, end: 13, fps: 14, loop: false },
  atk3: { start: 14, end: 15, fps: 14, loop: false },
  cast: { start: 16, end: 17, fps: 12, loop: false },
  atk: { start: 10, end: 15, fps: 16, loop: false },
  charge: { start: 18, end: 19, fps: 9, loop: true },
  hurt: { start: 20, end: 20, fps: 8, loop: false }
});

export function damp(current, target, lambda, dt) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}

export function clamp(v, a, b) {
  return v < a ? a : v > b ? b : v;
}

export function randRange(a, b) {
  return a + Math.random() * (b - a);
}

export function easeOutCubic(t) {
  const k = 1 - t;
  return 1 - k * k * k;
}

export function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// Pha trộn màu hex trong không gian sRGB (dùng cho tô màu SVG và palette).
export function mixHex(a, b, t) {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const r = Math.round(((pa >> 16) & 255) * (1 - t) + ((pb >> 16) & 255) * t);
  const g = Math.round(((pa >> 8) & 255) * (1 - t) + ((pb >> 8) & 255) * t);
  const bl = Math.round((pa & 255) * (1 - t) + (pb & 255) * t);
  return `#${((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1)}`;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
