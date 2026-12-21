// Bảng Cảnh Giới Tu Hành chuẩn nguyên tác "Bắt Đầu Ác Nô Lấn Chủ: Ta Có Giết Chóc Hệ Thống"

export const MAJOR_REALMS = [
  {
    id: 'doan_the',
    name: 'Đoán Thể Cảnh',
    short: 'Đoán Thể',
    color: '#94a3b8',
    glow: 'rgba(148, 163, 184, 0.45)',
    baseHp: 120,
    baseAtk: 16,
    baseDef: 6,
    baseSpeed: 220,
    costBase: 10,
    costStep: 5,
    breakthroughCost: 50,
    kpReward: 10,
    swordCount: 1,
    desc: 'Rèn luyện gân cốt, tẩy kinh phạt tủy sơ cấp.'
  },
  {
    id: 'ngung_khi',
    name: 'Ngưng Khí Cảnh',
    short: 'Ngưng Khí',
    color: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.5)',
    baseHp: 320,
    baseAtk: 42,
    baseDef: 16,
    baseSpeed: 245,
    costBase: 50,
    costStep: 20,
    breakthroughCost: 220,
    kpReward: 35,
    swordCount: 2,
    desc: 'Dẫn linh khí nhập thể, ngưng tụ chân khí trong đan điền.'
  },
  {
    id: 'thong_mach',
    name: 'Thông Mạch Cảnh',
    short: 'Thông Mạch',
    color: '#34d399',
    glow: 'rgba(52, 211, 153, 0.55)',
    baseHp: 850,
    baseAtk: 105,
    baseDef: 38,
    baseSpeed: 270,
    costBase: 220,
    costStep: 70,
    breakthroughCost: 900,
    kpReward: 200,
    swordCount: 3,
    desc: 'Đả thông kỳ kinh bát mạch, cao thủ đỉnh cấp tại Vân Mộc Huyện.'
  },
  {
    id: 'khi_hai',
    name: 'Khí Hải Cảnh',
    short: 'Khí Hải',
    color: '#a78bfa',
    glow: 'rgba(167, 139, 250, 0.55)',
    baseHp: 2400,
    baseAtk: 260,
    baseDef: 85,
    baseSpeed: 295,
    costBase: 1000,
    costStep: 400,
    breakthroughCost: 8000,
    kpReward: 1500,
    swordCount: 5,
    desc: 'Chân khí hóa hải cuồn cuộn bất tuyệt, đủ sức diệt một phương đại phái.'
  },
  {
    id: 'nguyen_dan',
    name: 'Nguyên Đan Cảnh',
    short: 'Nguyên Đan',
    color: '#fbbf24',
    glow: 'rgba(251, 191, 36, 0.6)',
    baseHp: 7000,
    baseAtk: 680,
    baseDef: 210,
    baseSpeed: 320,
    costBase: 8500,
    costStep: 2500,
    breakthroughCost: 35000,
    kpReward: 8000,
    swordCount: 7,
    desc: 'Kết thành Kim Đan trong cơ thể, trường thọ trăm năm, uy áp một phủ.'
  },
  {
    id: 'nguyen_than',
    name: 'Nguyên Thần Cảnh',
    short: 'Nguyên Thần',
    color: '#f472b6',
    glow: 'rgba(244, 114, 182, 0.6)',
    baseHp: 20000,
    baseAtk: 1750,
    baseDef: 520,
    baseSpeed: 345,
    costBase: 36000,
    costStep: 9000,
    breakthroughCost: 130000,
    kpReward: 32000,
    swordCount: 9,
    desc: 'Nguyên thần xuất khiếu, thần thức phủ trùm trăm dặm, đỉnh phong Trấn Yêu Ti.'
  },
  {
    id: 'phap_tuong',
    name: 'Pháp Tướng Cảnh',
    short: 'Pháp Tướng',
    color: '#fb7185',
    glow: 'rgba(251, 113, 133, 0.65)',
    baseHp: 58000,
    baseAtk: 4400,
    baseDef: 1200,
    baseSpeed: 365,
    costBase: 140000,
    costStep: 35000,
    breakthroughCost: 480000,
    kpReward: 120000,
    swordCount: 9,
    desc: 'Ngưng tụ Thiên Địa Pháp Tướng cao trăm trượng, một chưởng hủy thành.'
  },
  {
    id: 'thong_thien',
    name: 'Thông Thiên Cảnh',
    short: 'Thông Thiên',
    color: '#22d3ee',
    glow: 'rgba(34, 211, 238, 0.7)',
    baseHp: 165000,
    baseAtk: 11500,
    baseDef: 3000,
    baseSpeed: 385,
    costBase: 500000,
    costStep: 120000,
    breakthroughCost: 1800000,
    kpReward: 450000,
    swordCount: 9,
    desc: 'Câu thông thiên địa chi kiều, giơ tay nhấc chân dẫn động lôi kiếp.'
  },
  {
    id: 'ban_than',
    name: 'Bán Thần Cảnh',
    short: 'Bán Thần',
    color: '#fde047',
    glow: 'rgba(253, 224, 71, 0.85)',
    baseHp: 500000,
    baseAtk: 32000,
    baseDef: 8000,
    baseSpeed: 410,
    costBase: 2000000,
    costStep: 600000,
    breakthroughCost: 99999999,
    kpReward: 1500000,
    swordCount: 9,
    desc: 'Chí cường giả đứng trên đỉnh phong thiên địa, một kiếm chém phá phong tỏa!'
  }
];

export const SUB_REALM_NAMES = [
  'Nhất Trọng',
  'Nhị Trọng',
  'Tam Trọng',
  'Tứ Trọng',
  'Ngũ Trọng',
  'Lục Trọng',
  'Thất Trọng',
  'Bát Trọng',
  'Cửu Trọng'
];

export const BONE_ROOT_TIERS = [
  { id: 'ha', name: 'Hạ Phẩm', mult: 1.0, color: '#94a3b8' },
  { id: 'trung', name: 'Trung Phẩm', mult: 1.2, color: '#38bdf8' },
  { id: 'thuong', name: 'Thượng Phẩm', mult: 1.45, color: '#a78bfa' },
  { id: 'cuc', name: 'Cực Phẩm', mult: 1.8, color: '#fbbf24' },
  { id: 'than', name: 'Thiên Địa Thần Cốt', mult: 2.35, color: '#fb7185' }
];

export function getRealmInfo(majorIdx, subIdx) {
  const m = MAJOR_REALMS[Math.min(majorIdx, MAJOR_REALMS.length - 1)];
  const s = Math.max(0, Math.min(8, subIdx));
  const subName = SUB_REALM_NAMES[s];
  return {
    major: m,
    majorIdx,
    subIdx: s,
    fullName: `${m.short} ${subName}`,
    fullTitle: `${m.name} • ${subName}`
  };
}

export function getNextRealmCost(majorIdx, subIdx) {
  const m = MAJOR_REALMS[majorIdx];
  if (!m) return Infinity;
  if (subIdx < 8) {
    return m.costBase + subIdx * m.costStep;
  }
  if (majorIdx >= MAJOR_REALMS.length - 1) return Infinity;
  return m.breakthroughCost;
}

export function computeRealmStats(majorIdx, subIdx, boneRootIdx = 0) {
  const m = MAJOR_REALMS[Math.min(majorIdx, MAJOR_REALMS.length - 1)];
  const bone = BONE_ROOT_TIERS[Math.min(boneRootIdx, BONE_ROOT_TIERS.length - 1)];
  const subFactor = 1 + subIdx * 0.22;
  return {
    maxHp: Math.round(m.baseHp * subFactor * bone.mult),
    atk: Math.round(m.baseAtk * subFactor * bone.mult),
    def: Math.round(m.baseDef * subFactor * bone.mult),
    speed: m.baseSpeed + subIdx * 4,
    swordCount: m.swordCount
  };
}

export function computeCombatPower(stats) {
  return Math.round(stats.atk * 5 + stats.maxHp * 0.6 + stats.def * 2.5 + (stats.swordCount || 1) * 45);
}
