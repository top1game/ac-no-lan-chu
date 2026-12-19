// Công Pháp, Võ Kỹ, Bí Pháp, Thần Thông chuẩn theo cốt truyện

export const MASTERY_TIERS = [
  { id: 0, name: 'Chưa Nhập Môn', mult: 0, color: '#64748b' },
  { id: 1, name: 'Nhập Môn', mult: 1.0, color: '#94a3b8' },
  { id: 2, name: 'Tinh Thông', mult: 1.25, color: '#38bdf8' },
  { id: 3, name: 'Tiểu Thành', mult: 1.55, color: '#34d399' },
  { id: 4, name: 'Đại Thành', mult: 1.95, color: '#a78bfa' },
  { id: 5, name: 'Viên Mãn', mult: 2.5, color: '#fbbf24' }
];

export const SKILLS_CATALOG = {
  // CÔNG PHÁP (Passive cultivation & core scaling)
  liet_duong_cong: {
    id: 'liet_duong_cong',
    category: 'cong_phap',
    name: '«Liệt Dương Công»',
    grade: 'Phàm Cấp (Gia Truyền Thẩm Gia)',
    desc: 'Công pháp tổ truyền Thẩm gia, tối đa chỉ tu tới Thông Mạch nhất trọng. Tăng nhẹ sinh lực & công kích.',
    baseCost: 25,
    costScale: 2.0,
    effectPerTier: '+12% Công Kích & +10% Sinh Lực',
    unlockedByDefault: true,
    defaultTier: 2 // Tinh Thông như nguyên tác C1
  },
  ngu_thuy_dan_cong: {
    id: 'ngu_thuy_dan_cong',
    category: 'cong_phap',
    name: '«Ngự Thủy Đan Công»',
    grade: 'Nguyên Đan Cấp',
    desc: 'Công pháp từ Tân Thủ Gói Quà! Tăng mạnh sát thương Chân Thủy Cửu Kiếm và tốc độ hồi phục.',
    baseCost: 120,
    costScale: 2.4,
    effectPerTier: '+28% Sát thương Kiếm Khí & +1 Chân Thủy Kiếm phụ trợ',
    unlockedByDefault: false,
    defaultTier: 0
  },
  long_tuong_doan_the: {
    id: 'long_tuong_doan_the',
    category: 'cong_phap',
    name: '«Long Tượng Đoán Thể Quyết»',
    grade: 'Linh Cấp Luyện Thể',
    desc: 'Công pháp luyện thể thu được từ hệ thống, giúp nhục thân cường hãn như Long Tượng, giảm sát thương nhận vào.',
    baseCost: 180,
    costScale: 2.3,
    effectPerTier: '+30% Giáp & +25% Sinh Lực Tối Đa',
    unlockedByDefault: false,
    defaultTier: 0
  },

  // VÕ KỸ (Active combat skills)
  luu_van: {
    id: 'luu_van',
    category: 'vo_ky',
    name: '«Lưu Vân Thân Pháp»',
    grade: 'Huyền Cấp Thân Pháp',
    hotkey: 'Shift / L',
    desc: 'Lướt đi như mây trôi, mở khóa Nhảy Kép (Double Jump) và để lại tàn ảnh né đòn.',
    baseCost: 80,
    costScale: 2.2,
    effectPerTier: 'Giảm hồi chiêu Lướt & +10% Tốc Độ Di Chuyển',
    unlockedByDefault: false,
    defaultTier: 0
  },
  than_mach_13_kiem: {
    id: 'than_mach_13_kiem',
    category: 'vo_ky',
    name: '«Thần Mạch Thập Tam Kiếm»',
    grade: 'Tứ Giai Kiếm Pháp',
    hotkey: '1',
    desc: 'Trảm xuất 13 đạo kiếm quang hình bán nguyệt xuyên phá hàng loạt kẻ địch phía trước.',
    baseCost: 150,
    costScale: 2.4,
    effectPerTier: '+35% Sát thương Thập Tam Kiếm & mở rộng phạm vi',
    unlockedByDefault: false,
    defaultTier: 0
  },
  huyet_thi_trao: {
    id: 'huyet_thi_trao',
    category: 'vo_ky',
    name: '«Huyết Thi Trảo»',
    grade: 'Ma Đạo Võ Kỹ',
    hotkey: '2',
    desc: 'Tà công đoạt từ Ma Vân Giáo (được hệ thống tẩy sạch tà khí). Tụ huyết trảo chấn vỡ hộ thể địch & hút sinh lực.',
    baseCost: 260,
    costScale: 2.3,
    effectPerTier: 'Gây choáng, phá giáp & hút 15% sát thương thành Sinh Lực',
    unlockedByDefault: false,
    defaultTier: 0
  },
  cuu_kiem_tram_thien: {
    id: 'cuu_kiem_tram_thien',
    category: 'vo_ky',
    name: '«Cửu Kiếm Trảm Thiên Trận»',
    grade: 'Tuyệt Kỹ Linh Binh',
    hotkey: '3',
    desc: 'Thôi động toàn bộ Chân Thủy Chín Kiếm hợp thành kiếm trận xoay tròn nghiền nát toàn màn hình!',
    baseCost: 500,
    costScale: 2.6,
    effectPerTier: 'Tăng số đợt kiếm vũ & sát thương bạo kích trận pháp',
    unlockedByDefault: false,
    defaultTier: 0
  },

  // BÍ PHÁP & THẦN THÔNG
  doan_than_quyet: {
    id: 'doan_than_quyet',
    category: 'bi_phap',
    name: '«Đoán Thần Quyết»',
    grade: 'Thần Thức Bí Pháp',
    desc: 'Rèn luyện thần thức, giúp điều khiển nhiều thanh Chân Thủy Kiếm cùng lúc và tăng tỷ lệ Bạo Kích.',
    baseCost: 200,
    costScale: 2.3,
    effectPerTier: '+8% Tỷ Lệ Bạo Kích & +20% Sát Thương Bạo Kích',
    unlockedByDefault: false,
    defaultTier: 0
  },
  an_khi_quyet: {
    id: 'an_khi_quyet',
    category: 'bi_phap',
    name: '«Ẩn Khí Quyết (Lão Lục Chi Đạo)»',
    grade: 'Bí Pháp Ẩn Tàng',
    hotkey: 'R',
    desc: 'Che giấu tu vi thật sự khiến kẻ địch khinh địch lao vào. Đòn đánh đầu tiên phá ẩn gây 250% sát thương chí mạng!',
    baseCost: 150,
    costScale: 2.2,
    effectPerTier: 'Tăng thời gian ẩn thân & hệ số sát thương đánh lén',
    unlockedByDefault: false,
    defaultTier: 0
  },
  nhin_ro_chi_nhan: {
    id: 'nhin_ro_chi_nhan',
    category: 'than_thong',
    name: '«Nhìn Rõ Chi Nhãn»',
    grade: 'Thiên Đạo Thần Thông',
    hotkey: 'Q',
    desc: 'Soi thấu Tên, Tuổi, Tu Vi, Căn Cốt, Hảo Cảm, Thân Phận của mục tiêu và làm lộ điểm yếu (+25% sát thương nhận vào).',
    baseCost: 300,
    costScale: 2.5,
    effectPerTier: 'Tăng thời gian suy yếu địch & phạm vi soi thấu',
    unlockedByDefault: false,
    defaultTier: 0
  },
  tam_bao_than_thong: {
    id: 'tam_bao_than_thong',
    category: 'than_thong',
    name: '«Tầm Bảo Thần Thông»',
    grade: 'Thần Thông Cảm Ứng',
    hotkey: 'E',
    desc: 'Quét địa đồ trăm dặm tìm ra Bảo Rương, Bí Tịch, Linh Thạch và Dư Nghiệt ẩn giấu trong màn chơi!',
    baseCost: 320,
    costScale: 2.4,
    effectPerTier: 'Tăng bán kính quét & tỷ lệ rơi vật phẩm hiếm từ rương',
    unlockedByDefault: false,
    defaultTier: 0
  }
};

export function getSkillUpgradeCost(skillId, currentTier) {
  const s = SKILLS_CATALOG[skillId];
  if (!s || currentTier >= 5) return Infinity;
  if (currentTier === 0) return s.baseCost;
  return Math.round(s.baseCost * Math.pow(s.costScale, currentTier));
}
