/* ==========================================================================
   DỮ LIỆU MẪU (SAMPLE DATA) — XE KHÁCH HOÀNG LINH
   Tuyến chính 2 chiều: Quận 7 · Nhà Bè · Cần Giờ ⇄ Đà Lạt (đi Cao tốc mới)
   --------------------------------------------------------------------------
   - `COMPANY_INFO`: dữ liệu thật từ Hồ sơ năng lực Hoàng Linh (HSNL).
   - `STOPS`, `DESTINATIONS`, `TRIPS`, `FLEET` có `isSample: true` là DỮ LIỆU MẪU
     phục vụ giao diện front-end, thay bằng lịch chạy & giá thật khi vận hành.
   ========================================================================== */

window.HOANG_LINH_DATA = {
  META: {
    hasSampleData: true,
    sampleNotice: 'Lịch chạy 2 chiều, giá vé, địa chỉ điểm đón/trả và trạng thái ghế đang dùng dữ liệu mẫu.'
  },

  /* DỮ LIỆU THẬT TỪ HỒ SƠ NĂNG LỰC HOÀNG LINH */
  COMPANY_INFO: {
    isSample: false,
    brand: 'Xe Khách Hoàng Linh',
    legalName: 'CÔNG TY TNHH DỊCH VỤ VẬN TẢI HÀNH KHÁCH HOÀNG LINH',
    taxId: '3502494982',
    hotlines: ['0982 92 60 79', '0985 20 45 45'],
    zaloUrl: 'https://zalo.me/0982926079',
    officeNhonTrach: 'Ấp Bến Cam, xã Phước Thiền, Nhơn Trạch, Đồng Nai',
    headquarters: 'Số 61 đường 27/4, TT. Phước Bửu, Xuyên Mộc, Bà Rịa – Vũng Tàu',
    website: 'xekhachhoanglinh.com'
  },

  /* 3 ĐIỂM XUẤT PHÁT & TRẢ KHÁCH 2 CHIỀU KHU NAM TP.HCM (DỮ LIỆU MẪU) */
  STOPS: [
    {
      id: 'quan-7',
      short: 'Quận 7',
      name: 'Điểm đón/trả Quận 7 (Nguyễn Văn Linh)',
      gateway: 'Đón & trả 2 chiều · Trục Nguyễn Văn Linh – Phú Mỹ Hưng',
      address: 'Khu vực Nguyễn Văn Linh, Quận 7 (địa chỉ mẫu)',
      isSample: true
    },
    {
      id: 'nha-be',
      short: 'Nhà Bè',
      name: 'Điểm đón/trả Nhà Bè (Nguyễn Văn Tạo)',
      gateway: 'Đón & trả 2 chiều · Nút giao Cao tốc Bến Lức – Long Thành',
      address: 'Khu vực Nguyễn Văn Tạo, Nhà Bè (địa chỉ mẫu)',
      isSample: true
    },
    {
      id: 'can-gio',
      short: 'Cần Giờ',
      name: 'Điểm đón/trả Cần Giờ (Rừng Sác – Bình Khánh)',
      gateway: 'Đón & trả 2 chiều · Kết nối trực tiếp Nhà Bè & Cao tốc mới',
      address: 'Khu vực Rừng Sác – Bình Khánh, Cần Giờ (địa chỉ mẫu)',
      isSample: true
    }
  ],

  /* ĐIỂM ĐẾN CHÍNH 2 CHIỀU: ĐÀ LẠT & CÁC TRẠM DỌC TUYẾN (DỮ LIỆU MẪU) */
  DESTINATIONS: [
    { id: 'dalat', name: 'Đà Lạt (Trung tâm TP. Đà Lạt)', highway: 'Tuyến chính 2 chiều · Cao tốc mới', duration: '~5g30', isSample: true },
    { id: 'ductrong', name: 'Đức Trọng – Sân bay Liên Khương', highway: 'Điểm đón/trả 2 chiều dọc tuyến Đà Lạt', duration: '~5g00', isSample: true },
    { id: 'baoloc', name: 'Bảo Lộc – Di Linh (Lâm Đồng)', highway: 'Điểm đón/trả 2 chiều dọc tuyến Đà Lạt', duration: '~3g30', isSample: true }
  ],

  /* BẢNG CHUYẾN XE 2 CHIỀU: QUẬN 7 · NHÀ BÈ · CẦN GIỜ ⇄ ĐÀ LẠT (DỮ LIỆU MẪU) */
  TRIPS: [
    {
      id: 'HL-DL-01',
      direction: 'outbound',
      directionLabel: 'Chiều đi Đà Lạt',
      stops: ['quan-7', 'nha-be', 'can-gio'],
      origin: 'Điểm đón/trả Quận 7 (Nguyễn Văn Linh)',
      originShort: 'Quận 7 · Nhà Bè',
      destination: 'Đà Lạt (Trung tâm TP. Đà Lạt)',
      destShort: 'Đà Lạt (Trung tâm)',
      departTime: '06:30',
      arriveTime: '12:00',
      duration: '5g30',
      highway: '2 chiều · Cao tốc mới',
      vehicleKey: 'limo16',
      vehicleLabel: 'Limousine 16 chỗ',
      luggage: '20kg hành lý',
      price: '290.000đ',
      isSample: true
    },
    {
      id: 'HL-DL-02',
      direction: 'outbound',
      directionLabel: 'Chiều đi Đà Lạt',
      stops: ['can-gio', 'nha-be', 'quan-7'],
      origin: 'Điểm đón/trả Cần Giờ (Rừng Sác – Bình Khánh)',
      originShort: 'Cần Giờ · Nhà Bè',
      destination: 'Đà Lạt (Trung tâm TP. Đà Lạt)',
      destShort: 'Đà Lạt (Trung tâm)',
      departTime: '13:00',
      arriveTime: '18:45',
      duration: '5g45',
      highway: '2 chiều · Cao tốc mới',
      vehicleKey: 'limo16',
      vehicleLabel: 'Limousine 9–16 chỗ',
      luggage: '20kg hành lý',
      price: '310.000đ',
      isSample: true
    },
    {
      id: 'HL-DL-03',
      direction: 'outbound',
      directionLabel: 'Chiều đi Đà Lạt',
      stops: ['nha-be', 'quan-7', 'can-gio'],
      origin: 'Điểm đón/trả Nhà Bè (Nguyễn Văn Tạo)',
      originShort: 'Nhà Bè · Quận 7 · Cần Giờ',
      destination: 'Đà Lạt (Trung tâm TP. Đà Lạt)',
      destShort: 'Đà Lạt (Trung tâm)',
      departTime: '22:00',
      arriveTime: '03:30',
      duration: '5g30',
      highway: 'Chuyến đêm · Cao tốc mới',
      vehicleKey: 'sleeper34',
      vehicleLabel: 'Giường nằm 34 giường',
      luggage: '25kg + Ký gửi hàng',
      price: '290.000đ',
      isSample: true
    },
    {
      id: 'HL-SG-01',
      direction: 'inbound',
      directionLabel: 'Chiều về Nam Sài Gòn',
      stops: ['quan-7', 'nha-be', 'can-gio'],
      origin: 'Đà Lạt (Trung tâm TP. Đà Lạt)',
      originShort: 'Đà Lạt (Trung tâm)',
      destination: 'Điểm đón/trả Quận 7 (Nguyễn Văn Linh)',
      destShort: 'Trả Quận 7 · Nhà Bè · Cần Giờ',
      departTime: '08:00',
      arriveTime: '13:30',
      duration: '5g30',
      highway: 'Chiều về · Cao tốc mới',
      vehicleKey: 'limo16',
      vehicleLabel: 'Limousine 16 chỗ',
      luggage: '20kg hành lý',
      price: '290.000đ',
      isSample: true
    },
    {
      id: 'HL-SG-02',
      direction: 'inbound',
      directionLabel: 'Chiều về Nam Sài Gòn',
      stops: ['nha-be', 'can-gio', 'quan-7'],
      origin: 'Đà Lạt (Trung tâm TP. Đà Lạt)',
      originShort: 'Đà Lạt (Trung tâm)',
      destination: 'Điểm đón/trả Nhà Bè (Nguyễn Văn Tạo)',
      destShort: 'Trả Nhà Bè · Cần Giờ · Q7',
      departTime: '22:30',
      arriveTime: '04:00',
      duration: '5g30',
      highway: 'Chuyến đêm · Cao tốc mới',
      vehicleKey: 'sleeper34',
      vehicleLabel: 'Giường nằm 34 giường',
      luggage: '25kg + Ký gửi hàng',
      price: '290.000đ',
      isSample: true
    }
  ],

  /* ĐỘI XE & SƠ ĐỒ GHẾ/GIƯỜNG TRỰC QUAN (ẢNH TỪ HSNL + TRẠNG THÁI MẪU) */
  FLEET: {
    limo16: {
      key: 'limo16',
      tabLabel: '9–16 chỗ',
      title: 'Limousine VIP 9–16 chỗ',
      subtitle: 'Ghế da ngả thương gia · Đón & trả 2 chiều Quận 7, Nhà Bè, Cần Giờ ⇄ Đà Lạt.',
      image: './assets/images/hsnl-limousine.png',
      imageFit: 'contain',
      specs: {
        vehicle: 'Limousine 9–16 chỗ',
        schedule: 'Chuyến sáng & chiều 2 chiều',
        luggage: '15–20kg / khách',
        pickup: 'Đón/trả Q7 · Nhà Bè · Cần Giờ'
      },
      layoutType: 'limo',
      deckNote: 'Sơ đồ ghế Limousine 16 chỗ (trạng thái mẫu)',
      seats: [
        { code: 'G01', row: 1, col: 1, status: 'booked' },
        { code: 'G02', row: 1, col: 3, status: 'available' },
        { code: 'G03', row: 2, col: 1, status: 'available' },
        { code: 'G04', row: 2, col: 2, status: 'available' },
        { code: 'G05', row: 2, col: 4, status: 'booked' },
        { code: 'G06', row: 3, col: 1, status: 'available' },
        { code: 'G07', row: 3, col: 2, status: 'available' },
        { code: 'G08', row: 3, col: 4, status: 'available' },
        { code: 'G09', row: 4, col: 1, status: 'booked' },
        { code: 'G10', row: 4, col: 2, status: 'available' },
        { code: 'G11', row: 4, col: 4, status: 'available' },
        { code: 'G12', row: 5, col: 1, status: 'available' },
        { code: 'G13', row: 5, col: 2, status: 'available' },
        { code: 'G14', row: 5, col: 3, status: 'available' },
        { code: 'G15', row: 5, col: 4, status: 'available' }
      ],
      isSample: true
    },
    sleeper34: {
      key: 'sleeper34',
      tabLabel: '34 giường',
      title: 'Xe Giường Nằm Hoàng Linh 34 giường',
      subtitle: 'Giường chia 2 tầng có rèm riêng tư · Chuyên tuyến đêm 2 chiều đi Đà Lạt.',
      image: './assets/images/hsnl-sleeper.jpg',
      imageFit: 'cover',
      specs: {
        vehicle: '34 giường chia tầng',
        schedule: 'Chuyến đêm 2 chiều Đà Lạt',
        luggage: '25kg + Ký gửi hàng',
        pickup: 'Đón/trả Q7 · Nhà Bè · Cần Giờ'
      },
      layoutType: 'sleeper',
      deckNote: 'Sơ đồ 2 tầng giường nằm (trạng thái mẫu)',
      decks: {
        lower: [
          { code: 'A01', status: 'booked' }, { code: 'A02', status: 'available' }, { code: 'A03', status: 'available' },
          { code: 'A04', status: 'available' }, { code: 'A05', status: 'booked' }, { code: 'A06', status: 'available' },
          { code: 'A07', status: 'available' }, { code: 'A08', status: 'available' }, { code: 'A09', status: 'booked' },
          { code: 'A10', status: 'available' }, { code: 'A11', status: 'available' }, { code: 'A12', status: 'available' },
          { code: 'A13', status: 'available' }, { code: 'A14', status: 'booked' }, { code: 'A15', status: 'available' }
        ],
        upper: [
          { code: 'B01', status: 'available' }, { code: 'B02', status: 'available' }, { code: 'B03', status: 'booked' },
          { code: 'B04', status: 'available' }, { code: 'B05', status: 'available' }, { code: 'B06', status: 'available' },
          { code: 'B07', status: 'booked' }, { code: 'B08', status: 'available' }, { code: 'B09', status: 'available' },
          { code: 'B10', status: 'available' }, { code: 'B11', status: 'available' }, { code: 'B12', status: 'booked' },
          { code: 'B13', status: 'available' }, { code: 'B14', status: 'available' }, { code: 'B15', status: 'available' }
        ]
      },
      isSample: true
    },
    coach45: {
      key: 'coach45',
      tabLabel: '29–45 chỗ',
      title: 'Xe Du Lịch & Hợp Đồng 29–45 chỗ',
      subtitle: 'Phục vụ đoàn đi Đà Lạt, đưa đón công ty, sân bay và tour sự kiện 2 chiều.',
      image: './assets/images/hsnl-coach-red.png',
      imageFit: 'contain',
      specs: {
        vehicle: '29 · 35 · 45 ghế ngả',
        schedule: 'Theo lịch đoàn 2 chiều',
        luggage: 'Khoang gầm cực rộng',
        pickup: 'Đón tận điểm Q7 · Nhà Bè · Cần Giờ'
      },
      layoutType: 'coach',
      deckNote: 'Sơ đồ ghế xe 45 chỗ (trạng thái mẫu)',
      seats: [
        { code: 'C01', status: 'booked' }, { code: 'C02', status: 'booked' }, { code: 'C03', status: 'available' }, { code: 'C04', status: 'available' },
        { code: 'C05', status: 'available' }, { code: 'C06', status: 'available' }, { code: 'C07', status: 'available' }, { code: 'C08', status: 'booked' },
        { code: 'C09', status: 'available' }, { code: 'C10', status: 'available' }, { code: 'C11', status: 'available' }, { code: 'C12', status: 'available' },
        { code: 'C13', status: 'booked' }, { code: 'C14', status: 'available' }, { code: 'C15', status: 'available' }, { code: 'C16', status: 'available' },
        { code: 'C17', status: 'available' }, { code: 'C18', status: 'available' }, { code: 'C19', status: 'available' }, { code: 'C20', status: 'available' }
      ],
      isSample: true
    }
  },

  /* FAQ CẬP NHẬT THEO 3 ĐIỂM ĐÓN/TRẢ 2 CHIỀU ĐI ĐÀ LẠT */
  FAQS: [
    {
      q: 'Hoàng Linh đón và trả khách 2 chiều ở những điểm nào tại Nam Sài Gòn?',
      a: 'Phục vụ 2 chiều trực tiếp tại 3 điểm xuất phát & trả khách: Quận 7 (trục Nguyễn Văn Linh), Nhà Bè (nút giao Nguyễn Văn Tạo) và Cần Giờ (khu vực Rừng Sác – Bình Khánh), chạy thẳng Cao tốc mới đi Đà Lạt và ngược lại.'
    },
    {
      q: 'Tôi ở Đà Lạt có thể đặt xe chiều về Quận 7, Nhà Bè hoặc Cần Giờ không?',
      a: 'Có. Cả 3 điểm Quận 7, Nhà Bè và Cần Giờ đều là điểm xuất phát kiêm điểm trả khách 2 chiều. Bạn chỉ cần bấm nút đảo chiều trên khung vé hoặc chọn tab “Chiều về Nam Sài Gòn”.'
    },
    {
      q: 'Tôi có thể chọn trước giường tầng dưới hoặc đặt xe đoàn 29–45 chỗ đi Đà Lạt không?',
      a: 'Có. Bạn chọn trực tiếp vị trí ghế/giường trên sơ đồ xe hoặc ghi chú khi đặt vé; với đoàn doanh nghiệp, Hoàng Linh bố trí xe 16–45 chỗ theo lịch trình riêng.'
    },
    {
      q: 'Chính sách đổi giờ chạy và hủy vé được hỗ trợ ra sao?',
      a: 'Liên hệ tổng đài 0982 92 60 79 hoặc Zalo trước giờ xe khởi hành để được điều phối kiểm tra chuyến kế tiếp và hướng dẫn đổi hủy rõ ràng.'
    },
    {
      q: 'Nhà xe có nhận ký gửi hàng hóa 2 chiều Đà Lạt và xuất hóa đơn VAT không?',
      a: 'Có. Công ty TNHH Dịch vụ Vận tải Hành khách Hoàng Linh (MST: 3502494982) nhận ký gửi hàng hóa 2 chiều theo chuyến và hỗ trợ xuất hóa đơn điện tử VAT.'
    }
  ]
};
