// Chân dung nhân vật SVG phong cách Tu Tiên sắc nét cho Hội Thoại & Đồ Giám

const PALETTES = {
  tham_duc: { bg: '#0f172a', robe: '#0284c7', accent: '#38bdf8', hair: '#0f172a', skin: '#fde6d2', emblem: '⚔' },
  system: { bg: '#081b26', robe: '#0ea5e9', accent: '#fde047', hair: '#22d3ee', skin: '#cffafe', emblem: '◈' },
  ly_ha: { bg: '#27121b', robe: '#be123c', accent: '#fda4af', hair: '#1e1b18', skin: '#fde6d2', emblem: '☠' },
  truong_vien: { bg: '#231615', robe: '#9f1239', accent: '#f87171', hair: '#1c1917', skin: '#f5d0b5', emblem: '✖' },
  truong_cao: { bg: '#1e1918', robe: '#57534e', accent: '#ef4444', hair: '#52525b', skin: '#e7c6ab', emblem: '⛓' },
  xuan_nha_dong_nhi: { bg: '#0e2420', robe: '#10b981', accent: '#a7f3d0', hair: '#1e1b2e', skin: '#ffe4d6', emblem: '✿' },
  tham_lam_thi: { bg: '#1e1b2e', robe: '#6d28d9', accent: '#ddd6fe', hair: '#18181b', skin: '#fde6d2', emblem: '❀' },
  chung_nguyen_tinh: { bg: '#231029', robe: '#9333ea', accent: '#f472b6', hair: '#111827', skin: '#ffe4e6', emblem: '❄' },
  ngu_tuyet_oanh: { bg: '#1f1612', robe: '#b45309', accent: '#fbbf24', hair: '#18181b', skin: '#fde6d2', emblem: '🛡' },
  luu_quang: { bg: '#24170e', robe: '#7c2d12', accent: '#f97316', hair: '#292524', skin: '#e0b899', emblem: '🪓' },
  ly_that: { bg: '#0e241d', robe: '#047857', accent: '#34d399', hair: '#111827', skin: '#fde6d2', emblem: '💍' },
  doan_moc_thong: { bg: '#2b0912', robe: '#881337', accent: '#fb7185', hair: '#27272a', skin: '#e7c6ab', emblem: '🩸' },
  tham_huy: { bg: '#1f1610', robe: '#d97706', accent: '#fde047', hair: '#0f172a', skin: '#f5d0b5', emblem: '🔱' },
  tran_binh_an: { bg: '#0f1e2e', robe: '#1d4ed8', accent: '#fde047', hair: '#090d16', skin: '#fde6d2', emblem: '⚡' },
  tieu_diep: { bg: '#1e1b2e', robe: '#14b8a6', accent: '#99f6e4', hair: '#1e1b2e', skin: '#ffe4d6', emblem: '✿' },
  thoi_moc_son: { bg: '#1f1812', robe: '#78716c', accent: '#fbbf24', hair: '#44403c', skin: '#e7c6ab', emblem: '🍗' },
  phong_uyen_nhi: { bg: '#231126', robe: '#db2777', accent: '#fbcfe8', hair: '#0f172a', skin: '#ffe4e6', emblem: '💊' }
};

export function renderPortraitSvg(id) {
  const p = PALETTES[id] || PALETTES.tham_duc;
  if (id === 'system') {
    return `
      <svg viewBox="0 0 80 80" class="portrait-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="sysG" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.5"/>
            <stop offset="100%" stop-color="#04121c"/>
          </radialGradient>
        </defs>
        <rect width="80" height="80" rx="12" fill="url(#sysG)" stroke="${p.accent}" stroke-width="2"/>
        <polygon points="40,10 66,40 40,70 14,40" fill="none" stroke="#22d3ee" stroke-width="2.5"/>
        <circle cx="40" cy="40" r="14" fill="none" stroke="#fde047" stroke-width="2"/>
        <circle cx="40" cy="40" r="5" fill="#fde047"/>
      </svg>`;
  }

  return `
    <svg viewBox="0 0 80 80" class="portrait-svg" xmlns="http://www.w3.org/2000/svg">
      <rect width="80" height="80" rx="12" fill="${p.bg}" stroke="${p.accent}" stroke-width="2"/>
      <circle cx="40" cy="40" r="32" fill="${p.accent}" fill-opacity="0.12"/>
      <path d="M16 78 C18 56, 62 56, 64 78 Z" fill="${p.robe}"/>
      <path d="M31 56 L40 68 L49 56" fill="none" stroke="${p.accent}" stroke-width="2.5"/>
      <circle cx="40" cy="34" r="14" fill="${p.skin}"/>
      <path d="M25 32 C25 16, 55 16, 55 32 C50 24, 30 24, 25 32 Z" fill="${p.hair}"/>
      <circle cx="35" cy="34" r="1.8" fill="#0f172a"/>
      <circle cx="45" cy="34" r="1.8" fill="#0f172a"/>
      <path d="M36 41 Q40 44 44 41" fill="none" stroke="#7c2d12" stroke-width="1.5" stroke-linecap="round"/>
      <text x="64" y="20" text-anchor="middle" font-size="13" fill="${p.accent}">${p.emblem}</text>
    </svg>`;
}
