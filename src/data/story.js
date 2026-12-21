// Cốt truyện 8 Hồi chuẩn nguyên tác "Bắt Đầu Ác Nô Lấn Chủ: Ta Có Giết Chóc Hệ Thống" (383 Chương)

export const CHARACTER_PROFILES = {
  tham_duc: {
    id: 'tham_duc',
    name: 'Thẩm Dục',
    age: '14 tuổi',
    realm: 'Biến đổi theo tu vi',
    bone: 'Thức tỉnh Căn Cốt',
    affinity: 'Kí chủ',
    role: 'Thẩm Gia Nhị Thiếu Gia (Người Xuyên Không)',
    bio: 'Từ Lam Tinh xuyên không vào thân xác thiếu niên 14 tuổi bị ác nô bắt nạt. Thức tỉnh Giết Chóc Hệ Thống, ẩn nhẫn làm "Lão Lục", giết địch tích điểm vô hạn thăng cấp.'
  },
  ly_ha: {
    id: 'ly_ha',
    name: 'Lý Hà',
    age: '16 tuổi',
    realm: 'Đoán Thể Tứ Trọng',
    bone: 'Phàm Cốt',
    affinity: '-90 (Ác Độc)',
    role: 'Nha Hoàn Phản Chủ / Con Gái Lý Tứ',
    bio: 'Từng câu dẫn Thẩm Dục bất thành nên ghi hận. Khi Thẩm Phong ngã xuống, mang cơm thừa canh cặn ép Thẩm Dục liếm giày — trở thành mục tiêu Thủ Sát x10 điểm!'
  },
  truong_vien: {
    id: 'truong_vien',
    name: 'Trương Viễn',
    age: '15 tuổi',
    realm: 'Đoán Thể Thất Trọng',
    bone: 'Hạ Phẩm',
    affinity: '-85 (Kiêu Ngạo)',
    role: 'Con Trai Quản Gia Trương Cao',
    bio: 'Đánh trọng thương tiền thân Thẩm Dục, lại ngang nhiên truy đuổi nha hoàn Tiểu Điệp trong hậu viện. Bị Thẩm Dục một kiếm trảm thủ.'
  },
  truong_cao: {
    id: 'truong_cao',
    name: 'Trương Cao & Lý Tứ',
    age: '45 tuổi',
    realm: 'Ngưng Khí Nhất Trọng',
    bone: 'Hạ Phẩm',
    affinity: '-100 (Phản Bội)',
    role: 'Ác Nô Quản Gia & Hộ Vệ Thẩm Phủ',
    bio: 'Hai kẻ phản trắc nhân lúc Thẩm Phong tử nạn trong mộ Tiêu Huyền Không liền giam lỏng Thẩm Lâm Thị, âm mưu chiếm đoạt gia sản Thẩm gia.'
  },
  xuan_nha_dong_nhi: {
    id: 'xuan_nha_dong_nhi',
    name: 'Xuân Nha & Đông Nhi',
    age: '15 tuổi',
    realm: 'Đoán Thể Ngũ Trọng → Thông Mạch',
    bone: 'Trung Phẩm',
    affinity: '+95 (Tuyệt Đối Trung Thành)',
    role: 'Nhị Đại Thiếp Thân Nha Hoàn Thẩm Dục',
    bio: 'Hai nha hoàn trung thành từng bị Lý Hà đuổi đi. Sau khi Thẩm Dục đoạt lại quyền lực liền đón về, truyền công pháp bồi dưỡng thành trợ thủ đắc lực.'
  },
  tham_lam_thi: {
    id: 'tham_lam_thi',
    name: 'Thẩm Lâm Thị',
    age: '36 tuổi',
    realm: 'Phàm Nhân',
    bone: 'Thư Hương Môn Đệ',
    affinity: '+100 (Mẫu Tử Tình Thâm)',
    role: 'Đại Phu Nhân Thẩm Gia',
    bio: 'Mẫu thân của Thẩm Huy và Thẩm Dục. Dịu dàng nhưng kiên cường, luôn lo lắng bảo vệ Thẩm Dục giữa thời loạn.'
  },
  chung_nguyen_tinh: {
    id: 'chung_nguyen_tinh',
    name: 'Chung Nguyên Tình',
    age: '15 tuổi (Kiếp trước 300+)',
    realm: 'Bí Ẩn (Nguyên Thần Đại Lão Trùng Sinh)',
    bone: 'Thượng Phẩm → Tuyệt Phẩm',
    affinity: '+65 (Hôn Ước & Giao Dịch)',
    role: 'Chung Gia Tiểu Thư • Vị Hôn Thê Danh Nghĩa',
    bio: 'Nữ đế Nguyên Thần Cảnh trùng sinh về thiếu nữ. Đề nghị giao dịch với Thẩm Dục: bảo vệ Chung gia một năm đổi lấy công pháp Khí Hải và «Thần Mạch Thập Tam Kiếm».'
  },
  ngu_tuyet_oanh: {
    id: 'ngu_tuyet_oanh',
    name: 'Ngu Tuyết Oánh',
    age: '24 tuổi',
    realm: 'Nguyên Đan Cảnh Tam Trọng',
    bone: 'Thượng Phẩm',
    affinity: '+70 (Thưởng Thức)',
    role: 'Trấn Yêu Vệ Bách Hộ',
    bio: 'Nữ tướng lôi lệ phong hành của Trấn Yêu Ti, đến Vân Mộc Huyện trấn áp thi biến Tiêu Huyền Không và ra sức mời chào Thẩm Dục gia nhập Trấn Yêu Vệ.'
  },
  luu_quang: {
    id: 'luu_quang',
    name: 'Đại Trại Chủ Lưu Quảng',
    age: '39 tuổi',
    realm: 'Thông Mạch Nhất Trọng (Biệt hiệu Hắc Ưng)',
    bone: 'Hạ Phẩm',
    affinity: '-100 (Thù Địch)',
    role: 'Thủ Lĩnh Sơn Tặc Long Ưng Trại',
    bio: 'Lợi dụng Vân Mộc Huyện mất sạch cao thủ tại mộ Tiêu Huyền Không để dẫn 600 sơn tặc công thành. Bị Thẩm Dục san bằng cả sơn trại.'
  },
  ly_that: {
    id: 'ly_that',
    name: 'Lý Thất (Thiên Mệnh Chi Tử)',
    age: '17 tuổi',
    realm: 'Thông Mạch Thất Trọng (Có Thương Lão Hộ Thân)',
    bone: 'Thượng Phẩm + Khí Vận Gia Trì',
    affinity: '-100 (Sát Ý)',
    role: 'Thiên Mệnh Chi Tử Mang Nhẫn Lão Gia Gia',
    bio: 'Sở hữu tàn hồn Nguyên Thần "Thương Lão" trong nhẫn. Trúng mưu "Lão Lục" của Thẩm Dục, sau khi bị tiêu diệt giúp Giết Chóc Hệ Thống thăng cấp!'
  },
  doan_moc_thong: {
    id: 'doan_moc_thong',
    name: 'Đoan Mộc Thông',
    age: '48 tuổi',
    realm: 'Khí Hải Cảnh Thất Trọng',
    bone: 'Trung Phẩm',
    affinity: '-100 (Huyết Hải Thâm Cừu)',
    role: 'Đường Chủ Huyết Hải Đường • Ma Vân Giáo',
    bio: 'Cha của Đoan Mộc Thần. Luyện chế tà công giết hại bách tính, bị Thẩm Dục đơn thương độc mã đồ sát toàn bộ Huyết Hải Đường.'
  },
  tham_huy: {
    id: 'tham_huy',
    name: 'Thẩm Huy',
    age: '18 tuổi → 22 tuổi',
    realm: 'Thông Mạch → Nguyên Đan → Pháp Tướng',
    bone: 'Thượng Phẩm',
    affinity: '+100 (Huynh Đệ Tình Thâm)',
    role: 'Đại Thiếu Gia Thẩm Gia • Tướng Lĩnh Trấn Yêu Quan',
    bio: 'Thiên tài võ đạo từng đầu quân Trấn Yêu Quan lập công. Khi tái ngộ phát hiện đệ đệ mình còn yêu nghiệt hơn gấp bội!'
  },
  tran_binh_an: {
    id: 'tran_binh_an',
    name: 'Trần Bình An',
    age: '28 tuổi 3 tháng',
    realm: 'Thông Thiên Cảnh Tam Trọng',
    bone: 'Tuyệt Phẩm',
    affinity: '-60 (Kỳ Phùng Địch Thủ)',
    role: 'Chí Cường Giả Bí Cảnh Cuối Cùng',
    bio: 'Kiếm tu mang Cực Phẩm Bảo Binh từ đại thế giới phong tỏa. Trận quyết chiến định đoạt đỉnh cao Thông Thiên & Bán Thần Cảnh!'
  },
  tieu_diep: {
    id: 'tieu_diep',
    name: 'Tiểu Điệp',
    age: '16 tuổi',
    realm: 'Phàm Nhân',
    bone: 'Thường',
    affinity: '+85 (Cảm Kích)',
    role: 'Nha Hoàn Hầu Hạ Đại Phu Nhân Thẩm Lâm Thị',
    bio: 'Bị Trương Viễn truy đuổi trong hậu viện và được Thẩm Dục ra tay giải cứu kịp thời.'
  },
  thoi_moc_son: {
    id: 'thoi_moc_son',
    name: 'Quản Sự Thôi Mộc Sơn',
    age: '42 tuổi',
    realm: 'Phàm Nhân',
    bone: 'Thường',
    affinity: '+70 (Kính Sợ)',
    role: 'Quản Sự Phòng Bếp Thẩm Phủ',
    bio: 'Người trông coi khu nuôi gia súc phòng bếp. Từng run rẩy đưa dao cho Thẩm Dục chặt gà dê thử điểm hệ thống.'
  },
  phong_uyen_nhi: {
    id: 'phong_uyen_nhi',
    name: 'Phong Uyển Nhi',
    age: '20 tuổi',
    realm: 'Khí Hải Cảnh',
    bone: 'Thượng Phẩm',
    affinity: '+75 (Mời Chào)',
    role: 'Tiểu Thư Phong Gia • Vân Thủy Phủ',
    bio: 'Từng tốn trọng kim mua Địa Nguyên Đan tặng Thẩm Dục để chiêu mộ, không ngờ Thẩm Dục đã sớm đột phá Nguyên Đan Cảnh!'
  }
};

export const STORY_ACTS = [
  {
    id: 'act_1',
    number: 1,
    chapterRange: 'Chương 1 – 4',
    title: 'Thẩm Phủ Huyết Tẩy: Ác Nô Đền Tội',
    location: 'Thẩm Gia Phủ Đệ • Vân Mộc Huyện',
    theme: {
      floorA: '#131722',
      floorB: '#181e2c',
      accent: '#38bdf8',
      border: '#334155',
      fog: 0.12
    },
    recommendedRealm: 'Đoán Thể Nhất Trọng+',
    summary: 'Xuyên không thành nhị thiếu gia bị đánh trọng thương, thức tỉnh Giết Chóc Hệ Thống, nhận Tân Thủ Gói Quà và thanh trừng phản đồ Trương Cao – Lý Tứ!',
    introDialogue: [
      {
        speaker: 'tham_duc',
        text: 'Mình xuyên không rồi... Phụ thân Thẩm Phong cùng tinh nhuệ Thẩm gia đã tử nạn trong đại mộ Nguyên Đan Cảnh Tiêu Huyền Không. Hộ vệ Lý Tứ và quản gia Trương Cao đang giam lỏng mẫu thân!'
      },
      {
        speaker: 'system',
        text: '【ĐỐT! Giết Chóc Hệ Thống khóa lại thành công!】Kí chủ có thể tiêu diệt sinh linh để nhận Điểm Giết Chóc, trực tiếp tăng Tu Vi, Công Pháp và Rút Thưởng! Đã phát Tân Thủ Gói Quà Lớn vào Nhẫn Trữ Vật!'
      },
      {
        speaker: 'ly_ha',
        text: 'Tỉnh rồi thì mau ăn bát canh thừa này đi, phế vật Nhị thiếu gia! Hoặc là quỳ xuống liếm giày cho bản cô nương, bằng không đừng trách ta hạ thủ vô tình!'
      },
      {
        speaker: 'tham_duc',
        text: 'Tốt lắm... Không thể tùy tiện giết người vô tội, nhưng ác nô phản chủ tìm đường chết thì sao? Chuẩn bị mở Tân Thủ Gói Quà và đón nhận Thủ Sát x10 điểm!'
      }
    ],
    waves: [
      {
        label: 'Đợt 1: Thanh Trừng Nha Hoàn Phản Chủ',
        enemies: [
          { type: 'ac_no', name: 'Lý Hà (Thủ Sát x10)', count: 1, hp: 90, atk: 12, speed: 105, kp: 100, isMiniBoss: true, profileId: 'ly_ha' },
          { type: 'gia_dinh', name: 'Hộ Vệ Hậu Viện', count: 3, hp: 65, atk: 9, speed: 95, kp: 12 }
        ]
      },
      {
        label: 'Đợt 2: Hậu Viện Truy Sát Trương Viễn',
        enemies: [
          { type: 'ac_no', name: 'Trương Viễn (Đoán Thể Thất Trọng)', count: 1, hp: 160, atk: 18, speed: 125, kp: 45, isMiniBoss: true, profileId: 'truong_vien' },
          { type: 'gia_dinh', name: 'Ác Nô Tay Sai', count: 4, hp: 75, atk: 11, speed: 100, kp: 12 }
        ]
      },
      {
        label: 'Boss Hồi 1: Hai Đại Bạch Nhãn Lang Đền Tội',
        enemies: [
          { type: 'boss_act1', name: 'Quản Gia Trương Cao (Ngưng Khí)', count: 1, hp: 310, atk: 24, speed: 115, kp: 120, isBoss: true, profileId: 'truong_cao' },
          { type: 'boss_act1', name: 'Hộ Vệ Lý Tứ (Ngưng Khí)', count: 1, hp: 340, atk: 26, speed: 125, kp: 120, isBoss: true, profileId: 'truong_cao' }
        ]
      }
    ],
    outroDialogue: [
      {
        speaker: 'tham_lam_thi',
        text: 'Dục Nhi! Con không những bình an mà còn chém sạch đám phản tặc Trương Cao – Lý Tứ! May mà liệt tổ liệt tông phù hộ con thức tỉnh thể chất đặc thù!'
      },
      {
        speaker: 'xuan_nha_dong_nhi',
        text: 'Nhị thiếu gia! Xuân Nha và Đông Nhi nguyện suốt đời trung thành hầu hạ thiếu gia, bảo vệ Thẩm phủ!'
      }
    ],
    rewards: { kp: 150, items: [{ id: 'sach_luu_van', qty: 1 }, { id: 'hoi_huyet_dan', qty: 2 }], unlockCodex: ['tham_lam_thi', 'xuan_nha_dong_nhi'] },
    choiceEvent: {
      title: 'Sự Kiện Phủ Bếp Thẩm Gia (Chương 5)',
      desc: 'Quản sự phòng bếp Thôi Mộc Sơn dẫn bạn tới khu nuôi gia súc. Trong truyện, Thẩm Dục từng thử chém gà dê xem có được Điểm Giết Chóc không (kết quả: 0.1 điểm/con!).',
      choices: [
        { label: 'Chặt thử 10 con gà vịt (+1.0 điểm & Mở thành tựu Đồ Tể)', kp: 1, item: 'hoi_huyet_dan', log: 'ĐỐT! Chém 10 gia súc không linh tính, thu hoạch 1.0 Điểm Giết Chóc!' },
        { label: 'Tha cho bầy gà, dồn sức tuần tra Đông Thành Môn (+40 điểm)', kp: 40, log: 'Bạn giữ kiếm khí hướng về Đông Thành Môn đón đầu sơn tặc.' }
      ]
    }
  },
  {
    id: 'act_2',
    number: 2,
    chapterRange: 'Chương 5 – 17',
    title: 'Đông Thành Môn & San Bằng Long Ưng Trại',
    location: 'Đông Thành Môn → Ưng Chủy Nhai',
    theme: {
      floorA: '#1b1815',
      floorB: '#241f1a',
      accent: '#f59e0b',
      border: '#78350f',
      fog: 0.14
    },
    recommendedRealm: 'Ngưng Khí Tứ Trọng+',
    summary: 'Sơn tặc Long Ưng Trại thừa cơ Vân Mộc Huyện suy yếu kéo tới công thành. Kết giao Chung Nguyên Tình & Ngu Tuyết Oánh, đơn thân lên Ưng Chủy Nhai diệt sạch sơn tặc!',
    introDialogue: [
      {
        speaker: 'chung_nguyen_tinh',
        text: 'Thẩm nhị ca, chỉ cần trong một năm tới huynh bảo hộ Chung gia ta bình an, ta nguyện dâng công pháp Khí Hải và Tứ Giai Võ Kỹ «Thần Mạch Thập Tam Kiếm»!'
      },
      {
        speaker: 'ngu_tuyet_oanh',
        text: 'Mộ của Nguyên Đan Tiêu Huyền Không ở Tây Sơn sắp thi biến rồi! Cẩn thận cả đám sơn tặc Long Ưng Trại đang áp sát Đông Thành Môn!'
      },
      {
        speaker: 'tham_duc',
        text: 'Đúng lúc ta đang thiếu Điểm Giết Chóc! Đám sơn tặc này toàn bộ đều là điểm kinh nghiệm di động!'
      }
    ],
    waves: [
      {
        label: 'Đợt 1: Sơn Tặc Công Đông Thành Môn',
        enemies: [
          { type: 'son_tac', name: 'Sơn Tặc Tiên Phong', count: 6, hp: 160, atk: 20, speed: 120, kp: 25 },
          { type: 'son_tac_elite', name: 'Đầu Mục Lưu Nhị (Ngưng Khí)', count: 1, hp: 320, atk: 30, speed: 135, kp: 60, isMiniBoss: true }
        ]
      },
      {
        label: 'Đợt 2: Tây Sơn Mộ Huyệt Thi Biến',
        enemies: [
          { type: 'thi_khoi', name: 'Cương Thi Mộ Huyệt', count: 5, hp: 220, atk: 28, speed: 115, kp: 40 },
          { type: 'boss_thi', name: 'Tiêu Huyền Không Thi Biến (Tàn Thi)', count: 1, hp: 620, atk: 42, speed: 125, kp: 220, isMiniBoss: true }
        ]
      },
      {
        label: 'Boss Hồi 2: Tam Đại Trại Chủ Long Ưng Trại',
        enemies: [
          { type: 'son_tac_elite', name: 'Nhị Trại Chủ Trần Phong', count: 1, hp: 520, atk: 38, speed: 145, kp: 180, isMiniBoss: true },
          { type: 'son_tac_elite', name: 'Tam Trại Chủ Mã Nguyên', count: 1, hp: 500, atk: 40, speed: 140, kp: 180, isMiniBoss: true },
          { type: 'boss_act2', name: 'Đại Trại Chủ Lưu Quảng (Thông Mạch)', count: 1, hp: 980, atk: 54, speed: 145, kp: 420, isBoss: true, profileId: 'luu_quang' }
        ]
      }
    ],
    outroDialogue: [
      {
        speaker: 'tham_duc',
        text: 'Diệt sạch Long Ưng Trại, thu kho lương 10 vạn cân, hơn 1 vạn lượng hoàng kim và hàng ngàn Điểm Giết Chóc! Đủ để đột phá Thông Mạch Cảnh!'
      },
      {
        speaker: 'ngu_tuyet_oanh',
        text: 'Thẩm công tử tuổi trẻ tài cao, ta thay mặt Trấn Yêu Ti chính thức mời ngươi gia nhập Trấn Yêu Vệ!'
      }
    ],
    rewards: { kp: 650, items: [{ id: 'sach_than_mach', qty: 1 }, { id: 'sach_doan_than', qty: 1 }, { id: 'dia_nguyen_dan', qty: 2 }], unlockCodex: ['chung_nguyen_tinh', 'ngu_tuyet_oanh'] },
    choiceEvent: {
      title: 'Lời Mời Từ Trấn Yêu Vệ Ngu Tuyết Oánh (Chương 18)',
      desc: 'Ngu Tuyết Oánh mời bạn gia nhập Trấn Yêu Ti. Trong nguyên tác, Thẩm Dục chọn ở lại Vân Mộc Huyện làm "Lão Lục" để âm thầm cày Điểm Giết Chóc trước khi ra ngoài.',
      choices: [
        { label: 'Ở lại Vân Mộc Huyện làm Lão Lục, nhận Tín Vật Đính Hôn Chung Gia (+«Ẩn Khí Quyết»)', kp: 200, item: 'sach_an_khi', log: 'Bạn giữ thân phận tự do ở Thẩm gia, lĩnh ngộ «Ẩn Khí Quyết» chuẩn bị làm Lão Lục!' },
        { label: 'Nhận danh hiệu Trấn Yêu Vệ Dự Bị (+450 Điểm Giết Chóc & Hồi Huyết Đan)', kp: 450, item: 'hoi_huyet_dan', log: 'Ngu Tuyết Oánh ban thưởng tài nguyên Trấn Yêu Ti (+450 Điểm Giết Chóc)!' }
      ]
    }
  },
  {
    id: 'act_3',
    number: 3,
    chapterRange: 'Chương 18 – 32',
    title: 'Lão Lục Chi Đạo & Thiên Mệnh Chi Tử',
    location: 'Vân Mộc Huyện • Bắc Thành Khu & Hắc Lâm',
    theme: {
      floorA: '#111927',
      floorB: '#162032',
      accent: '#22d3ee',
      border: '#0e7490',
      fog: 0.18
    },
    recommendedRealm: 'Thông Mạch Tam Trọng+',
    summary: 'Sử dụng «Ẩn Khí Quyết» giả yếu làm Lão Lục, thức tỉnh «Nhìn Rõ Chi Nhãn» & «Tầm Bảo Thần Thông», săn sát giáo đồ Ma Vân Giáo và Thiên Mệnh Chi Tử Lý Thất!',
    introDialogue: [
      {
        speaker: 'tham_duc',
        text: 'Dùng «Ẩn Khí Quyết» ép khí tức xuống Ngưng Khí để đám Ma Vân Giáo khinh địch lao tới. Làm "Lão Lục" mới sống lâu được!'
      },
      {
        speaker: 'ly_that',
        text: 'Hừ, chỉ là một tên Thông Mạch cỏn con ở huyện nhỏ mà dám cản đường ta? Thương Lão trong nhẫn, trợ ta nghiền nát hắn!'
      }
    ],
    waves: [
      {
        label: 'Đợt 1: Phục Kích Ám Sát Ma Vân Giáo',
        enemies: [
          { type: 'ma_van', name: 'Giáo Đồ Ma Vân Giáo', count: 7, hp: 360, atk: 44, speed: 140, kp: 85 },
          { type: 'ma_van_elite', name: 'Đoan Mộc Thần (Thiếu Đường Chủ)', count: 1, hp: 900, atk: 65, speed: 165, kp: 350, isMiniBoss: true }
        ]
      },
      {
        label: 'Đợt 2: Hộ Pháp Trưởng Lão Hoàng Dương',
        enemies: [
          { type: 'ma_van', name: 'Huyết Vệ Ma Vân', count: 5, hp: 460, atk: 54, speed: 145, kp: 110 },
          { type: 'ma_van_elite', name: 'Hộ Pháp Hoàng Dương', count: 1, hp: 1450, atk: 88, speed: 155, kp: 600, isMiniBoss: true }
        ]
      },
      {
        label: 'Boss Hồi 3: Thiên Mệnh Chi Tử Lý Thất & Thương Lão',
        enemies: [
          { type: 'boss_act3', name: 'Lý Thất (Thiên Mệnh Chi Tử + Tàn Hồn)', count: 1, hp: 2400, atk: 115, speed: 175, kp: 1500, isBoss: true, profileId: 'ly_that' }
        ]
      }
    ],
    outroDialogue: [
      {
        speaker: 'system',
        text: '【ĐỐT! Đã tiêu diệt Thiên Mệnh Chi Tử Lý Thất! Hệ Thống hấp thu Khí Vận Chi Lực — Bắt đầu Thăng Cấp! Mở khóa Bể Rút Thưởng Cao Cấp & Bí Pháp cấp cao!】'
      }
    ],
    rewards: { kp: 1800, systemUpgrade: true, items: [{ id: 'sach_an_khi', qty: 1 }, { id: 'sach_nhin_ro', qty: 1 }, { id: 'sach_tam_bao', qty: 1 }, { id: 'khi_van_dan', qty: 1 }] }
  },
  {
    id: 'act_4',
    number: 4,
    chapterRange: 'Chương 33 – 42',
    title: 'Đồ Sát Huyết Hải Đường • Đột Phá Nguyên Đan',
    location: 'Nguyên Hà Thôn • Phân Đà Ma Vân Giáo',
    theme: {
      floorA: '#230f14',
      floorB: '#2d131a',
      accent: '#fb7185',
      border: '#881337',
      fog: 0.2
    },
    recommendedRealm: 'Khí Hải Tam Trọng+',
    summary: 'Truy sát tận gốc Huyết Hải Đường của Ma Vân Giáo, đối đầu Đường Chủ Đoan Mộc Thông (Khí Hải thất trọng), thu hoạch hơn 2 vạn Điểm Giết Chóc đột phá Nguyên Đan Cảnh!',
    introDialogue: [
      {
        speaker: 'doan_moc_thong',
        text: 'Thằng nhãi Thẩm Dục! Ngươi dám giết con trai ta Đoan Mộc Thần? Hôm nay Huyết Hải Đường sẽ lấy máu ngươi tế cờ!'
      },
      {
        speaker: 'tham_duc',
        text: '44 tên Thông Mạch, 4 tên Khí Hải... Cả phân đà này vừa khéo đủ giúp ta bước vào Nguyên Đan Cảnh!'
      }
    ],
    waves: [
      {
        label: 'Đợt 1: Phá Trận Huyết Hải Đường',
        enemies: [
          { type: 'ma_van', name: 'Huyết Hải Giáo Đồ', count: 8, hp: 780, atk: 85, speed: 155, kp: 200 },
          { type: 'ma_van_elite', name: 'Huyết Hải Đường Khí Hải Hộ Vệ', count: 2, hp: 1700, atk: 120, speed: 165, kp: 650, isMiniBoss: true }
        ]
      },
      {
        label: 'Boss Hồi 4: Đường Chủ Đoan Mộc Thông',
        enemies: [
          { type: 'ma_van_elite', name: 'Phó Đường Chủ Huyết Hải', count: 2, hp: 2100, atk: 140, speed: 165, kp: 900, isMiniBoss: true },
          { type: 'boss_act4', name: 'Đoan Mộc Thông (Khí Hải Thất Trọng)', count: 1, hp: 5200, atk: 210, speed: 185, kp: 4000, isBoss: true, profileId: 'doan_moc_thong' }
        ]
      }
    ],
    outroDialogue: [
      {
        speaker: 'phong_uyen_nhi',
        text: 'Thẩm công tử! Tiểu nữ mang hai viên Địa Nguyên Đan tới mời công tử đầu quân Phong gia... Hả?! Khí tức này... Ngài đã đột phá Nguyên Đan Cảnh rồi sao?!'
      },
      {
        speaker: 'tham_duc',
        text: 'Đa tạ Phong tiểu thư đề điểm! Đồ quang Huyết Hải Đường xong, tu vi của ta vừa khéo bước vào Nguyên Đan Cảnh!'
      }
    ],
    rewards: { kp: 4500, weaponUnlock: 'huyen_thien_bao_kiem', items: [{ id: 'sach_huyet_thi', qty: 1 }, { id: 'dia_nguyen_dan', qty: 2 }, { id: 'vien_man_vo_ky_the', qty: 1 }], unlockCodex: ['doan_moc_thong', 'phong_uyen_nhi'] }
  },
  {
    id: 'act_5',
    number: 5,
    chapterRange: 'Chương 43 – 150',
    title: 'Vân Thủy Phủ: Thần Liên Đạo & Ma Vân Bí Cảnh',
    location: 'Vân Thủy Phủ → Ma Vân Giáo Bí Cảnh',
    theme: {
      floorA: '#171126',
      floorB: '#211836',
      accent: '#a78bfa',
      border: '#5b21b6',
      fog: 0.16
    },
    recommendedRealm: 'Nguyên Đan Tam Trọng+',
    summary: 'Tiến vào Vân Thủy Phủ, đối đầu tà giáo Thần Liên Đạo và tiến công Ma Vân Giáo Bí Cảnh tranh đoạt truyền thừa Nguyên Thần!',
    introDialogue: [
      {
        speaker: 'ngu_tuyet_oanh',
        text: 'Thần Liên Đạo đang cấu kết với dư nghiệt Ma Vân Giáo mở ra Bí Cảnh cổ! Tông chủ và các Bách Hộ Trấn Yêu Ti đang bị vây khốn!'
      },
      {
        speaker: 'tham_duc',
        text: 'Đã tới lúc thi triển «Cửu Kiếm Trảm Thiên Trận»!'
      }
    ],
    waves: [
      {
        label: 'Đợt 1: Thánh Sứ Thần Liên Đạo',
        enemies: [
          { type: 'than_lien', name: 'Thần Liên Tín Đồ', count: 8, hp: 2200, atk: 240, speed: 170, kp: 1100 },
          { type: 'ma_van_elite', name: 'Thần Liên Hồng Y Sứ', count: 2, hp: 4800, atk: 340, speed: 185, kp: 2800, isMiniBoss: true }
        ]
      },
      {
        label: 'Boss Hồi 5: Bí Cảnh Thủ Hộ Giả (Nguyên Đan Đỉnh Phong)',
        enemies: [
          { type: 'boss_act5', name: 'Ma Vân Thái Thượng Trưởng Lão', count: 1, hp: 14500, atk: 480, speed: 195, kp: 12000, isBoss: true }
        ]
      }
    ],
    outroDialogue: [
      {
        speaker: 'chung_nguyen_tinh',
        text: 'Tốc độ tiến cảnh của huynh ngay cả kiếp trước ta cũng chưa từng thấy... Nguyên Thần Cảnh đang ở ngay trước mắt rồi.'
      }
    ],
    rewards: { kp: 14000, items: [{ id: 'sach_cuu_kiem', qty: 1 }, { id: 'sach_long_tuong', qty: 1 }, { id: 'tu_vi_tang_the', qty: 1 }] }
  },
  {
    id: 'act_6',
    number: 6,
    chapterRange: 'Chương 151 – 335',
    title: 'Trấn Yêu Quan Huyết Chiến & Huynh Đệ Trùng Phùng',
    location: 'Biên Cương Trấn Yêu Quan',
    theme: {
      floorA: '#1c1210',
      floorB: '#281916',
      accent: '#fb923c',
      border: '#9a3412',
      fog: 0.16
    },
    recommendedRealm: 'Nguyên Thần Ngũ Trọng+',
    summary: 'Hội ngộ đại ca Thẩm Huy tại Trấn Yêu Quan! Cùng Trấn Yêu Quân đánh lui Yêu Tộc đại quân và nghiền nát Khí Vận Chi Tử ngoại vực.',
    introDialogue: [
      {
        speaker: 'tham_huy',
        text: 'Tiểu Dục?! Đệ không những bảo toàn Thẩm gia mà tu vi còn đạt tới mức khiến cả đại ca cũng không nhìn thấu?!'
      },
      {
        speaker: 'tham_duc',
        text: 'Đại ca yên tâm, hôm nay huynh đệ ta kề vai sát cánh quét sạch thú triều Trấn Yêu Quan!'
      }
    ],
    waves: [
      {
        label: 'Đợt 1: Thú Triều Yêu Tộc Trấn Yêu Quan',
        enemies: [
          { type: 'yeu_thu', name: 'Huyết Lang Yêu Tướng', count: 9, hp: 7200, atk: 680, speed: 205, kp: 5000 },
          { type: 'yeu_thu_boss', name: 'Yêu Vương Bạch Hổ', count: 2, hp: 16000, atk: 920, speed: 215, kp: 14000, isMiniBoss: true }
        ]
      },
      {
        label: 'Boss Hồi 6: Yêu Hoàng Huyết Dực (Pháp Tướng Cảnh)',
        enemies: [
          { type: 'boss_act6', name: 'Yêu Hoàng Huyết Dực (Pháp Tướng)', count: 1, hp: 46000, atk: 1450, speed: 225, kp: 60000, isBoss: true }
        ]
      }
    ],
    outroDialogue: [
      {
        speaker: 'tham_huy',
        text: 'Yêu Hoàng đã đền tội! Tiếng tăm "Thẩm Dục" chấn động toàn bộ Đại Triều Khai Nguyên!'
      }
    ],
    rewards: { kp: 70000, items: [{ id: 'can_cot_dan', qty: 2 }, { id: 'khi_van_dan', qty: 2 }], unlockCodex: ['tham_huy'] }
  },
  {
    id: 'act_7',
    number: 7,
    chapterRange: 'Chương 336 – 383',
    title: 'Thiên Đạo Bí Cảnh: Thông Thiên & Bán Thần',
    location: 'Thượng Cổ Phong Tỏa Bí Cảnh',
    theme: {
      floorA: '#0d1926',
      floorB: '#122436',
      accent: '#fde047',
      border: '#ca8a04',
      fog: 0.1
    },
    recommendedRealm: 'Pháp Tướng Cửu Trọng → Thông Thiên',
    summary: 'Bước vào Bí Cảnh cuối cùng, hàng phục Pháp Tướng cường giả và quyết chiến kiếm tu Tuyệt Phẩm Trần Bình An (Thông Thiên Cảnh Tam Trọng)!',
    introDialogue: [
      {
        speaker: 'tran_binh_an',
        text: 'Chỉ là một vương triều nhỏ bé lại xuất hiện yêu nghiệt như ngươi! Rút kiếm đi, để xem Thông Thiên Cảnh Tam Trọng của ta mạnh hơn hay Giết Chóc Chi Đạo của ngươi mạnh hơn!'
      },
      {
        speaker: 'tham_duc',
        text: 'Chân Thủy Cửu Kiếm — Thần Hóa! Hôm nay ta sẽ bước qua ngươi, chứng đạo Bán Thần!'
      }
    ],
    waves: [
      {
        label: 'Đợt 1: Pháp Tướng Thủ Hộ Giả',
        enemies: [
          { type: 'than_lien', name: 'Cổ Tu Pháp Tướng', count: 5, hp: 32000, atk: 2400, speed: 225, kp: 35000 },
          { type: 'boss_act5', name: 'Bí Cảnh Kiếm Nô (Thông Thiên Nhất Trọng)', count: 2, hp: 75000, atk: 3400, speed: 235, kp: 95000, isMiniBoss: true }
        ]
      },
      {
        label: 'Đại Quyết Chiến: Trần Bình An (Thông Thiên Tam Trọng)',
        enemies: [
          { type: 'boss_final', name: 'Trần Bình An • Cực Phẩm Bảo Binh', count: 1, hp: 220000, atk: 5600, speed: 255, kp: 500000, isBoss: true, profileId: 'tran_binh_an' }
        ]
      }
    ],
    outroDialogue: [
      {
        speaker: 'system',
        text: '【ĐỐT! Chúc mừng Kí Chủ đánh bại Trần Bình An, đứng trên đỉnh phong thiên địa, tiến vào Bán Thần Cảnh!】Bạn đã hoàn thành toàn bộ cốt truyện 383 Chương, có thể tiếp tục chinh phục Vô Tận Bí Cảnh!'
      }
    ],
    rewards: { kp: 600000, weaponUnlock: 'thien_dao_than_kiem', items: [{ id: 'tu_vi_tang_the', qty: 2 }, { id: 'vien_man_vo_ky_the', qty: 2 }] }
  },
  {
    id: 'endless',
    number: 8,
    chapterRange: 'Vô Tận Luân Hồi',
    title: 'Vô Tận Bí Cảnh (Cày Điểm Giết Chóc)',
    location: 'Hư Vô Đạo Trường • Tùy Biến Theo Tu Vi',
    theme: {
      floorA: '#0b0f19',
      floorB: '#161b2e',
      accent: '#22d3ee',
      border: '#3b82f6',
      fog: 0.14
    },
    recommendedRealm: 'Mọi Cảnh Giới (Tự Cân Bằng Theo Kí Chủ)',
    summary: 'Bí cảnh vô tận tự động điều chỉnh sức mạnh kẻ địch theo cảnh giới hiện tại của Thẩm Dục! Rơi nhiều Điểm Giết Chóc, Bảo Rương và Khí Vận Chi Tử ngẫu nhiên.',
    isEndless: true,
    introDialogue: [],
    waves: [],
    outroDialogue: [],
    rewards: { kp: 0, items: [] }
  }
];
