// Vật phẩm, Binh Khí, Đan Dược & Bể Rút Thưởng Hệ Thống

export const WEAPONS = {
  pham_kiem: {
    id: 'pham_kiem',
    name: 'Thiết Kiếm Phủ Thẩm',
    grade: 'Phổ Thông Binh Khí',
    color: '#94a3b8',
    atkBonus: 15,
    critBonus: 0.02,
    desc: 'Thanh kiếm sắt thông thường trong kho Thẩm phủ.'
  },
  chan_thuy_cuu_kiem: {
    id: 'chan_thuy_cuu_kiem',
    name: 'Chân Thủy Chín Kiếm',
    grade: 'Linh Binh Cực Phẩm',
    color: '#38bdf8',
    atkBonus: 120,
    critBonus: 0.12,
    desc: 'Linh binh từ Tân Thủ Gói Quà! Do 9 chuôi tiểu kiếm thủy hệ hợp thành, linh động truy sát kẻ địch.'
  },
  huyen_thien_bao_kiem: {
    id: 'huyen_thien_bao_kiem',
    name: 'Huyền Thiên Bảo Kiếm',
    grade: 'Bảo Binh Thượng Phẩm',
    color: '#a78bfa',
    atkBonus: 650,
    critBonus: 0.18,
    desc: 'Bảo binh khắc trận văn cổ xưa, kiếm khí lạnh thấu xương, chém vỡ hộ thể Nguyên Đan.'
  },
  thien_dao_than_kiem: {
    id: 'thien_dao_than_kiem',
    name: 'Thiên Đạo Cửu Kiếm (Thần Hóa)',
    grade: 'Cực Phẩm Bảo Binh',
    color: '#fbbf24',
    atkBonus: 3200,
    critBonus: 0.25,
    desc: 'Chân Thủy Cửu Kiếm sau khi hấp thu linh mạch bí cảnh tiến hóa thành Chí Bảo, nhất kiếm trảm Thông Thiên!'
  }
};

export const ITEMS_CATALOG = {
  tan_thu_goi_qua: {
    id: 'tan_thu_goi_qua',
    name: 'Tân Thủ Gói Quà Lớn',
    type: 'chest',
    rarity: 'legendary',
    color: '#fbbf24',
    icon: 'gift',
    desc: 'Quà mở khóa Giết Chóc Hệ Thống: Căn Cốt Đan x1, Nhẫn Trữ Vật 1000m³, «Ngự Thủy Đan Công», Chân Thủy Chín Kiếm, Tu Vi Tăng Lên Thẻ x1.'
  },
  can_cot_dan: {
    id: 'can_cot_dan',
    name: 'Căn Cốt Đan',
    type: 'consumable',
    rarity: 'epic',
    color: '#a78bfa',
    icon: 'sparkles',
    desc: 'Cải thiện tự thân căn cốt lên một bậc, tăng vĩnh viễn toàn bộ thuộc tính cơ bản!'
  },
  tu_vi_tang_the: {
    id: 'tu_vi_tang_the',
    name: 'Tu Vi Tăng Lên Thẻ',
    type: 'consumable',
    rarity: 'legendary',
    color: '#fbbf24',
    icon: 'zap',
    desc: 'Đẩy cảnh giới tiểu trọng hiện tại thẳng lên Cửu Trọng đỉnh phong (hoặc đột phá 1 đại cảnh giới nếu đã Cửu Trọng)!'
  },
  vien_man_vo_ky_the: {
    id: 'vien_man_vo_ky_the',
    name: 'Viên Mãn Võ Kỹ Thẻ',
    type: 'consumable',
    rarity: 'legendary',
    color: '#f472b6',
    icon: 'award',
    desc: 'Nâng cấp trực tiếp một Công Pháp / Võ Kỹ bất kỳ lên cấp độ Viên Mãn ngay lập tức!'
  },
  dia_nguyen_dan: {
    id: 'dia_nguyen_dan',
    name: 'Địa Nguyên Đan',
    type: 'consumable',
    rarity: 'rare',
    color: '#34d399',
    icon: 'flame',
    desc: 'Linh đan Phong Uyển Nhi tặng: hồi đầy 100% Sinh Lực và ban thưởng +350 Điểm Giết Chóc quy đổi.'
  },
  hoi_huyet_dan: {
    id: 'hoi_huyet_dan',
    name: 'Hồi Huyết Đan',
    type: 'consumable',
    rarity: 'common',
    color: '#f87171',
    icon: 'heart',
    desc: 'Đan dược trị thương cấp tốc, hồi phục 60% Sinh Lực tối đa giữa trận chiến.'
  },
  khi_van_dan: {
    id: 'khi_van_dan',
    name: 'Khí Vận Đan',
    type: 'consumable',
    rarity: 'epic',
    color: '#22d3ee',
    icon: 'crown',
    desc: 'Linh đan đoạt từ Khí Vận Chi Tử: nhận ngay +2.500 Điểm Giết Chóc để hệ thống hấp thu!'
  },
  sach_luu_van: {
    id: 'sach_luu_van',
    name: 'Bí Tịch «Lưu Vân»',
    type: 'book',
    skillId: 'luu_van',
    rarity: 'rare',
    color: '#38bdf8',
    icon: 'book-open',
    desc: 'Lĩnh ngộ thân pháp «Lưu Vân», mở khóa kỹ năng Lướt [Space].'
  },
  sach_than_mach: {
    id: 'sach_than_mach',
    name: 'Bí Tịch «Thần Mạch 13 Kiếm»',
    type: 'book',
    skillId: 'than_mach_13_kiem',
    rarity: 'epic',
    color: '#38bdf8',
    icon: 'swords',
    desc: 'Kiếm pháp Tứ Giai từ Chung Nguyên Tình, mở khóa chiêu [1].'
  },
  sach_huyet_thi: {
    id: 'sach_huyet_thi',
    name: 'Bí Tịch «Huyết Thi Trảo»',
    type: 'book',
    skillId: 'huyet_thi_trao',
    rarity: 'epic',
    color: '#fb7185',
    icon: 'skull',
    desc: 'Tà điển đoạt từ Ma Vân Giáo, mở khóa chiêu [2] hút máu.'
  },
  sach_doan_than: {
    id: 'sach_doan_than',
    name: 'Bí Pháp «Đoán Thần Quyết»',
    type: 'book',
    skillId: 'doan_than_quyet',
    rarity: 'epic',
    color: '#a78bfa',
    icon: 'brain',
    desc: 'Tăng mạnh thần thức & tỷ lệ bạo kích.'
  },
  sach_an_khi: {
    id: 'sach_an_khi',
    name: 'Bí Pháp «Ẩn Khí Quyết»',
    type: 'book',
    skillId: 'an_khi_quyet',
    rarity: 'rare',
    color: '#94a3b8',
    icon: 'eye-off',
    desc: 'Che giấu tu vi làm Lão Lục, mở khóa chiêu [R] đánh lén 2.5x sát thương.'
  },
  sach_long_tuong: {
    id: 'sach_long_tuong',
    name: '«Long Tượng Đoán Thể Quyết»',
    type: 'book',
    skillId: 'long_tuong_doan_the',
    rarity: 'epic',
    color: '#f59e0b',
    icon: 'shield',
    desc: 'Công pháp luyện thể thượng thừa.'
  },
  sach_nhin_ro: {
    id: 'sach_nhin_ro',
    name: 'Thần Thông «Nhìn Rõ Chi Nhãn»',
    type: 'book',
    skillId: 'nhin_ro_chi_nhan',
    rarity: 'legendary',
    color: '#22d3ee',
    icon: 'eye',
    desc: 'Mở khóa [Q] soi thấu tin tức nhân vật & điểm yếu Boss.'
  },
  sach_tam_bao: {
    id: 'sach_tam_bao',
    name: 'Thần Thông «Tầm Bảo Thần Thông»',
    type: 'book',
    skillId: 'tam_bao_than_thong',
    rarity: 'legendary',
    color: '#fbbf24',
    icon: 'compass',
    desc: 'Mở khóa [E] quét bản đồ tìm bảo rương & bí cảnh.'
  },
  sach_cuu_kiem: {
    id: 'sach_cuu_kiem',
    name: '«Cửu Kiếm Trảm Thiên Trận»',
    type: 'book',
    skillId: 'cuu_kiem_tram_thien',
    rarity: 'legendary',
    color: '#fbbf24',
    icon: 'sparkles',
    desc: 'Mở khóa Tuyệt Kỹ [3] điều khiển 9 thanh phi kiếm quét sạch chiến trường.'
  }
};

export const GACHA_POOL_STANDARD = [
  { itemId: 'hoi_huyet_dan', qty: 2, weight: 28, tier: 'Phổ Thông' },
  { itemId: 'dia_nguyen_dan', qty: 1, weight: 20, tier: 'Hiếm' },
  { itemId: 'sach_luu_van', qty: 1, weight: 9, tier: 'Hiếm', fallbackKp: 180 },
  { itemId: 'sach_an_khi', qty: 1, weight: 9, tier: 'Hiếm', fallbackKp: 180 },
  { itemId: 'sach_doan_than', qty: 1, weight: 8, tier: 'Sử Thi', fallbackKp: 280 },
  { itemId: 'sach_long_tuong', qty: 1, weight: 7, tier: 'Sử Thi', fallbackKp: 300 },
  { itemId: 'can_cot_dan', qty: 1, weight: 7, tier: 'Sử Thi' },
  { itemId: 'sach_nhin_ro', qty: 1, weight: 4, tier: 'Truyền Thuyết', fallbackKp: 450 },
  { itemId: 'sach_tam_bao', qty: 1, weight: 4, tier: 'Truyền Thuyết', fallbackKp: 450 },
  { itemId: 'tu_vi_tang_the', qty: 1, weight: 2, tier: 'Truyền Thuyết' },
  { itemId: 'vien_man_vo_ky_the', qty: 1, weight: 2, tier: 'Truyền Thuyết' }
];

export const GACHA_POOL_ELITE = [
  { itemId: 'dia_nguyen_dan', qty: 3, weight: 20, tier: 'Hiếm' },
  { itemId: 'khi_van_dan', qty: 1, weight: 22, tier: 'Sử Thi' },
  { itemId: 'can_cot_dan', qty: 1, weight: 16, tier: 'Sử Thi' },
  { itemId: 'sach_cuu_kiem', qty: 1, weight: 10, tier: 'Truyền Thuyết', fallbackKp: 1800 },
  { itemId: 'sach_than_mach', qty: 1, weight: 8, tier: 'Truyền Thuyết', fallbackKp: 1200 },
  { itemId: 'sach_huyet_thi', qty: 1, weight: 8, tier: 'Truyền Thuyết', fallbackKp: 1200 },
  { itemId: 'tu_vi_tang_the', qty: 1, weight: 8, tier: 'Truyền Thuyết' },
  { itemId: 'vien_man_vo_ky_the', qty: 1, weight: 8, tier: 'Truyền Thuyết' }
];
