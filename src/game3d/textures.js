// Texture procedural vẽ bằng canvas cho bản 3D (glow, pháp trận, noise, gạch đá...).
import * as THREE from 'three';
import { mulberry32 } from './constants.js';

const cache = new Map();

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function finish(canvas, { srgb = true, repeat = false, mipmaps = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
  }
  tex.generateMipmaps = mipmaps;
  tex.minFilter = mipmaps ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function cached(key, build) {
  if (!cache.has(key)) cache.set(key, build());
  return cache.get(key);
}

export function radialTexture() {
  return cached('radial', () => {
    const c = makeCanvas(128, 128);
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.25, 'rgba(255,255,255,0.75)');
    g.addColorStop(0.6, 'rgba(255,255,255,0.18)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return finish(c);
  });
}

export function sparkTexture() {
  return cached('spark', () => {
    const c = makeCanvas(64, 64);
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.18, 'rgba(255,255,255,0.85)');
    g.addColorStop(0.45, 'rgba(255,255,255,0.22)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath();
    ctx.moveTo(32, 2); ctx.lineTo(35, 29); ctx.lineTo(62, 32); ctx.lineTo(35, 35);
    ctx.lineTo(32, 62); ctx.lineTo(29, 35); ctx.lineTo(2, 32); ctx.lineTo(29, 29);
    ctx.closePath();
    ctx.fill();
    return finish(c);
  });
}

export function smokeTexture() {
  return cached('smoke', () => {
    const c = makeCanvas(128, 128);
    const ctx = c.getContext('2d');
    const rnd = mulberry32(77);
    for (let i = 0; i < 14; i++) {
      const x = 40 + rnd() * 48;
      const y = 40 + rnd() * 48;
      const r = 18 + rnd() * 26;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(255,255,255,0.32)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
    }
    return finish(c);
  });
}

// Noise lặp liền (tileable) cho shader lửa, sương, cổng xoáy. R và G là hai lớp noise độc lập.
export function noiseTexture() {
  return cached('noise', () => {
    const size = 256;
    const c = makeCanvas(size, size);
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(size, size);
    const layer = (seed) => {
      const rnd = mulberry32(seed);
      const octaves = [4, 8, 16, 32].map((cells, i) => {
        const grid = new Float32Array(cells * cells);
        for (let k = 0; k < grid.length; k++) grid[k] = rnd();
        return { cells, grid, amp: 0.5 / (1 << i) };
      });
      const out = new Float32Array(size * size);
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          let v = 0;
          for (const o of octaves) {
            const fx = (x / size) * o.cells;
            const fy = (y / size) * o.cells;
            const ix = Math.floor(fx);
            const iy = Math.floor(fy);
            let tx = fx - ix;
            let ty = fy - iy;
            tx = tx * tx * (3 - 2 * tx);
            ty = ty * ty * (3 - 2 * ty);
            const x0 = ix % o.cells;
            const y0 = iy % o.cells;
            const x1 = (ix + 1) % o.cells;
            const y1 = (iy + 1) % o.cells;
            const a = o.grid[y0 * o.cells + x0];
            const b = o.grid[y0 * o.cells + x1];
            const cc = o.grid[y1 * o.cells + x0];
            const d = o.grid[y1 * o.cells + x1];
            v += (a + (b - a) * tx + (cc - a) * ty + (a - b - cc + d) * tx * ty) * o.amp;
          }
          out[y * size + x] = v / 0.9375;
        }
      }
      return out;
    };
    const r = layer(11);
    const g = layer(97);
    for (let i = 0; i < size * size; i++) {
      img.data[i * 4] = Math.round(r[i] * 255);
      img.data[i * 4 + 1] = Math.round(g[i] * 255);
      img.data[i * 4 + 2] = 255;
      img.data[i * 4 + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return finish(c, { srgb: false, repeat: true });
  });
}

// Pháp trận Bát Quái với chữ phù văn, nền trong suốt, nét trắng để tô màu bằng shader/material.
export function sigilTexture() {
  return cached('sigil', () => {
    const S = 512;
    const c = makeCanvas(S, S);
    const ctx = c.getContext('2d');
    ctx.translate(S / 2, S / 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.shadowColor = 'rgba(255,255,255,0.9)';
    ctx.shadowBlur = 10;
    const circle = (r, w, a = 1) => {
      ctx.globalAlpha = a;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    };
    circle(246, 5);
    circle(232, 2, 0.8);
    circle(176, 3);
    circle(118, 2, 0.75);
    circle(56, 4);
    // Vòng chữ phù văn
    const runes = ['乾', '兌', '離', '震', '巽', '坎', '艮', '坤', '道', '劍', '殺', '靈', '氣', '天', '雷', '法'];
    ctx.font = 'bold 30px "KaiTi", "STKaiti", "SimSun", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    runes.forEach((ch, i) => {
      const a = (i / runes.length) * Math.PI * 2;
      ctx.save();
      ctx.rotate(a);
      ctx.translate(0, -204);
      ctx.fillText(ch, 0, 0);
      ctx.restore();
    });
    // Tám quẻ Bát Quái
    const trigrams = [[1, 1, 1], [0, 1, 1], [1, 0, 1], [0, 0, 1], [1, 1, 0], [0, 1, 0], [1, 0, 0], [0, 0, 0]];
    trigrams.forEach((bits, i) => {
      ctx.save();
      ctx.rotate((i / 8) * Math.PI * 2);
      bits.forEach((solid, k) => {
        const y = -160 + k * 15;
        if (solid) {
          ctx.fillRect(-26, y, 52, 8);
        } else {
          ctx.fillRect(-26, y, 21, 8);
          ctx.fillRect(5, y, 21, 8);
        }
      });
      ctx.restore();
    });
    // Bát giác tinh và tia
    ctx.lineWidth = 2.5;
    for (let o = 0; o < 2; o++) {
      ctx.beginPath();
      for (let i = 0; i <= 4; i++) {
        const a = (i / 4) * Math.PI * 2 + o * (Math.PI / 4);
        const x = Math.cos(a) * 118;
        const y = Math.sin(a) * 118;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    for (let i = 0; i < 24; i++) {
      ctx.save();
      ctx.rotate((i / 24) * Math.PI * 2);
      ctx.fillRect(-1.5, -240, 3, i % 3 === 0 ? 22 : 10);
      ctx.restore();
    }
    // Âm dương ở tâm
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -28, 28, -Math.PI / 2, Math.PI / 2);
    ctx.arc(0, 28, 28, -Math.PI / 2, Math.PI / 2, true);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -28, 6, 0, Math.PI * 2);
    ctx.arc(0, 28, 6, 0, Math.PI * 2);
    ctx.fill();
    return finish(c);
  });
}

export function clawTexture() {
  return cached('claw', () => {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    ctx.lineCap = 'round';
    for (let i = 0; i < 5; i++) {
      const off = (i - 2) * 30;
      ctx.shadowColor = 'rgba(255,255,255,1)';
      ctx.shadowBlur = 16;
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = i === 2 ? 20 : 14;
      ctx.beginPath();
      ctx.moveTo(28, 64 + off);
      ctx.quadraticCurveTo(128, 30 + off, 230, 150 + off);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(255,255,255,1)';
      ctx.lineWidth = i === 2 ? 6 : 4;
      ctx.stroke();
    }
    return finish(c);
  });
}

export function raysTexture() {
  return cached('rays', () => {
    const S = 512;
    const c = makeCanvas(S, S);
    const ctx = c.getContext('2d');
    ctx.translate(S / 2, S / 2);
    const rnd = mulberry32(5);
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2 + rnd() * 0.08;
      const len = 160 + rnd() * 90;
      const w = 0.035 + rnd() * 0.05;
      const g = ctx.createRadialGradient(0, 0, 20, 0, 0, len);
      g.addColorStop(0, 'rgba(255,255,255,0.55)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, len, a - w, a + w);
      ctx.closePath();
      ctx.fill();
    }
    const core = ctx.createRadialGradient(0, 0, 0, 0, 0, 90);
    core.addColorStop(0, 'rgba(255,255,255,0.7)');
    core.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = core;
    ctx.fillRect(-S / 2, -S / 2, S, S);
    return finish(c);
  });
}

// Gạch đá lát sân (grayscale, tô màu bằng material.color theo từng Hồi).
export function flagstoneTexture() {
  return cached('flagstone', () => {
    const S = 512;
    const c = makeCanvas(S, S);
    const ctx = c.getContext('2d');
    const rnd = mulberry32(31);
    ctx.fillStyle = '#5a5a5a';
    ctx.fillRect(0, 0, S, S);
    const rows = 6;
    const rh = S / rows;
    for (let r = 0; r < rows; r++) {
      let x = r % 2 === 0 ? 0 : -rh * 0.6;
      while (x < S) {
        const w = rh * (0.9 + rnd() * 0.9);
        const tone = 150 + Math.floor(rnd() * 60);
        ctx.fillStyle = `rgb(${tone},${tone},${tone - 4})`;
        const y = r * rh;
        ctx.fillRect(x + 3, y + 3, w - 6, rh - 6);
        // Vân đá
        for (let k = 0; k < 18; k++) {
          const sx = x + 3 + rnd() * (w - 6);
          const sy = y + 3 + rnd() * (rh - 6);
          const v = tone + Math.floor((rnd() - 0.5) * 40);
          ctx.fillStyle = `rgba(${v},${v},${v},0.5)`;
          ctx.fillRect(sx, sy, 2 + rnd() * 6, 1 + rnd() * 3);
        }
        // Rêu ở mép
        if (rnd() < 0.35) {
          ctx.fillStyle = 'rgba(70,110,80,0.35)';
          ctx.fillRect(x + 3, y + rh - 10, w * rnd(), 6);
        }
        x += w;
      }
    }
    // Lặp liền theo chiều ngang bằng cách vẽ lại mép
    ctx.drawImage(c, S - 4, 0, 4, S, 0, 0, 4, S);
    return finish(c, { repeat: true });
  });
}

// Ngói âm dương cho mái nhà.
export function roofTileTexture() {
  return cached('roofTile', () => {
    const S = 256;
    const c = makeCanvas(S, S);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#6a6a6a';
    ctx.fillRect(0, 0, S, S);
    const cols = 16;
    const cw = S / cols;
    for (let i = 0; i < cols; i++) {
      const x = i * cw;
      const g = ctx.createLinearGradient(x, 0, x + cw, 0);
      g.addColorStop(0, '#3c3c3c');
      g.addColorStop(0.5, '#b4b4b4');
      g.addColorStop(1, '#3c3c3c');
      ctx.fillStyle = g;
      ctx.fillRect(x + 1, 0, cw - 2, S);
    }
    for (let r = 0; r < 8; r++) {
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.fillRect(0, r * (S / 8), S, 3);
    }
    return finish(c, { repeat: true });
  });
}

// Cửa sổ song gỗ (khung trắng trên nền trong suốt) cho ánh đèn hắt ra.
export function latticeTexture() {
  return cached('lattice', () => {
    const S = 128;
    const c = makeCanvas(S, S);
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 10, 64, 64, 80);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(1, 'rgba(255,255,255,0.55)');
    ctx.fillStyle = g;
    ctx.fillRect(6, 6, S - 12, S - 12);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0,0,0,1)';
    for (let i = 1; i < 5; i++) {
      ctx.fillRect(6 + i * 23, 6, 4, S - 12);
      ctx.fillRect(6, 6 + i * 23, S - 12, 4);
    }
    return finish(c);
  });
}

// Dải phù văn dọc cho cột đá / tế đàn.
export function runeStripTexture() {
  return cached('runeStrip', () => {
    const c = makeCanvas(64, 512);
    const ctx = c.getContext('2d');
    ctx.font = 'bold 40px "KaiTi", "STKaiti", "SimSun", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(255,255,255,1)';
    ctx.shadowColor = 'rgba(255,255,255,1)';
    ctx.shadowBlur = 12;
    const chars = ['封', '魔', '鎮', '妖', '殺', '訣', '天', '道'];
    chars.forEach((ch, i) => ctx.fillText(ch, 32, 36 + i * 62));
    return finish(c);
  });
}

export function disposeTextureCache() {
  cache.forEach((t) => t.dispose());
  cache.clear();
}
