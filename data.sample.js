/* ==========================================================================
   DỮ LIỆU MẪU (SAMPLE DATA) — XE KHÁCH HOÀNG LINH
   Tuyến 2 chiều: Quận 7 · Nhà Bè · Cần Giờ ⇄ Nhơn Trạch – Long Thành ⇄ Đà Lạt
   --------------------------------------------------------------------------
   - `COMPANY_INFO`: dữ liệu thật từ Hồ sơ năng lực Hoàng Linh (HSNL).
   - Các mục có `isSample: true` là DỮ LIỆU MẪU phục vụ giao diện front-end.
   ========================================================================== */

window.HOANG_LINH_DATA = {
  META: {
    hasSampleData: true,
    sampleNotice: 'Lịch chạy 2 chiều, giá vé, điểm đón/trả và trạng thái ghế đang dùng dữ liệu mẫu.'
  },

  /* DỮ LIỆU THẬT TỪ HỒ SƠ NĂNG LỰC HOÀNG LINH */
  COMPANY_INFO: {
    isSample: false,
    brand: 'Vận tải Hoàng Linh',
    hotlines: ['0982 92 60 79', '0985 20 45 45'],
    zaloUrl: 'https://zalo.me/0982926079',
    officeNhonTrach: 'Ấp Bến Cam, xã Phước Thiền, Nhơn Trạch, Đồng Nai',
    website: 'xekhachhoanglinh.com'
  },

  /* CÁC ĐIỂM ĐÓN & TRẢ 2 CHIỀU (KHU NAM + ĐIỂM GIỮA NHƠN TRẠCH – LONG THÀNH) */
  STOPS: [
    {
      id: 'quan-7',
      zone: 'south',
      short: 'Quận 7',
      name: 'Quận 7 (Nguyễn Văn Linh)',
      gateway: 'Đón & trả 2 chiều · Trục Nguyễn Văn Linh',
      isSample: true
    },
    {
      id: 'nha-be',
      zone: 'south',
      short: 'Nhà Bè',
      name: 'Nhà Bè (Nguyễn Văn Tạo)',
      gateway: 'Đón & trả 2 chiều · Nút giao Cao tốc mới',
      isSample: true
    },
    {
      id: 'can-gio',
      zone: 'south',
      short: 'Cần Giờ',
      name: 'Cần Giờ (Rừng Sác – Bình Khánh)',
      gateway: 'Đón & trả 2 chiều · Kết nối Nhà Bè & Cao tốc',
      isSample: true
    },
    {
      id: 'nhontrach-longthanh',
      zone: 'mid',
      short: 'Nhơn Trạch – Long Thành',
      name: 'Nhơn Trạch – Long Thành (Điểm giữa)',
      gateway: 'Điểm trung gian 2 chiều · Đi Khu Nam & lên Đà Lạt',
      isSample: false
    }
  ],

  /* ĐIỂM ĐẾN CHÍNH 2 CHIỀU: ĐÀ LẠT & CÁC TRẠM DỌC TUYẾN */
  DESTINATIONS: [
    { id: 'dalat', name: 'Đà Lạt (Trung tâm)', highway: 'Điểm đến chính · Qua Nhơn Trạch – Long Thành', duration: '~5g30', isSample: true },
    { id: 'ductrong', name: 'Đức Trọng – Liên Khương', highway: 'Đón/trả 2 chiều dọc tuyến Đà Lạt', duration: '~5g00', isSample: true },
    { id: 'baoloc', name: 'Bảo Lộc – Di Linh', highway: 'Đón/trả 2 chiều dọc tuyến Đà Lạt', duration: '~3g30', isSample: true }
  ],

  /* BẢNG CHUYẾN XE 2 CHIỀU (BAO GỒM CHẶNG TRUNG GIAN NHƠN TRẠCH – LONG THÀNH) */
  TRIPS: [
    {
      id: 'HL-DL-01',
      direction: 'outbound',
      tags: ['outbound', 'mid'],
      origin: 'Quận 7 (Nguyễn Văn Linh)',
      originShort: 'Quận 7 · Nhà Bè',
      via: 'Qua Nhơn Trạch – Long Thành',
      destination: 'Đà Lạt (Trung tâm)',
      destShort: 'Đà Lạt',
      departTime: '06:30',
      arriveTime: '12:00',
      duration: '5g30',
      vehicleKey: 'limo16',
      vehicleLabel: 'Limousine 16 chỗ',
      luggage: '20kg hành lý',
      price: '290.000đ',
      isSample: true
    },
    {
      id: 'HL-MID-01',
      direction: 'mid',
      tags: ['mid', 'outbound'],
      origin: 'Nhà Bè (Nguyễn Văn Tạo)',
      originShort: 'Q7 · Nhà Bè · Cần Giờ',
      via: 'Cao tốc Bến Lức – Long Thành',
      destination: 'Nhơn Trạch – Long Thành (Điểm giữa)',
      destShort: 'Nhơn Trạch – Long Thành',
      departTime: '07:30',
      arriveTime: '08:30',
      duration: '1g00',
      vehicleKey: 'limo16',
      vehicleLabel: 'Limousine 9–16 chỗ',
      luggage: 'Chặng 2 chiều',
      price: '90.000đ',
      isSample: true
    },
    {
      id: 'HL-MID-02',
      direction: 'mid',
      tags: ['mid', 'outbound'],
      origin: 'Nhơn Trạch – Long Thành (Điểm giữa)',
      originShort: 'Nhơn Trạch – Long Thành',
      via: 'Cao tốc mới đi thẳng',
      destination: 'Đà Lạt (Trung tâm)',
      destShort: 'Đà Lạt',
      departTime: '09:00',
      arriveTime: '13:30',
      duration: '4g30',
      vehicleKey: 'limo16',
      vehicleLabel: 'Limousine 16 chỗ',
      luggage: '20kg hành lý',
      price: '240.000đ',
      isSample: true
    },
    {
      id: 'HL-DL-02',
      direction: 'outbound',
      tags: ['outbound', 'mid'],
      origin: 'Cần Giờ (Rừng Sác – Bình Khánh)',
      originShort: 'Cần Giờ · Nhà Bè · Q7',
      via: 'Qua Nhơn Trạch – Long Thành',
      destination: 'Đà Lạt (Trung tâm)',
      destShort: 'Đà Lạt',
      departTime: '22:00',
      arriveTime: '03:30',
      duration: '5g30',
      vehicleKey: 'sleeper34',
      vehicleLabel: 'Giường nằm 34 giường',
      luggage: '25kg + Ký gửi',
      price: '290.000đ',
      isSample: true
    },
    {
      id: 'HL-SG-01',
      direction: 'inbound',
      tags: ['inbound', 'mid'],
      origin: 'Đà Lạt (Trung tâm)',
      originShort: 'Đà Lạt',
      via: 'Qua Nhơn Trạch – Long Thành',
      destination: 'Quận 7 (Nguyễn Văn Linh)',
      destShort: 'Trả Q7 · Nhà Bè · Cần Giờ',
      departTime: '08:00',
      arriveTime: '13:30',
      duration: '5g30',
      vehicleKey: 'limo16',
      vehicleLabel: 'Limousine 16 chỗ',
      luggage: '20kg hành lý',
      price: '290.000đ',
      isSample: true
    },
    {
      id: 'HL-SG-02',
      direction: 'inbound',
      tags: ['inbound', 'mid'],
      origin: 'Đà Lạt (Trung tâm)',
      originShort: 'Đà Lạt',
      via: 'Qua Nhơn Trạch – Long Thành',
      destination: 'Nhà Bè (Nguyễn Văn Tạo)',
      destShort: 'Trả Nhà Bè · Cần Giờ · Q7',
      departTime: '22:30',
      arriveTime: '04:00',
      duration: '5g30',
      vehicleKey: 'sleeper34',
      vehicleLabel: 'Giường nằm 34 giường',
      luggage: '25kg + Ký gửi',
      price: '290.000đ',
      isSample: true
    }
  ],

  /* ĐỘI XE & SƠ ĐỒ GHẾ/GIƯỜNG TRỰC QUAN */
  FLEET: {
    sleeper34: {
      key: 'sleeper34',
      tabLabel: '34 giường',
      title: 'Xe Giường Nằm Hoàng Linh 34 giường',
      subtitle: 'Giường 2 tầng có rèm riêng · Tuyến đêm Q7 · Nhà Bè · Cần Giờ ⇄ Nhơn Trạch – Long Thành ⇄ Đà Lạt.',
      image: './assets/images/hsnl-sleeper.jpg',
      imageFit: 'cover',
      specs: {
        vehicle: '34 giường 2 tầng',
        schedule: 'Chuyến đêm 2 chiều',
        luggage: '25kg + Ký gửi hàng',
        pickup: 'Q7 · Nhà Bè · Cần Giờ · Nhơn Trạch'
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
      subtitle: 'Đưa đón đoàn đi Đà Lạt, sân bay Long Thành, công nhân theo ca & tour sự kiện 2 chiều.',
      image: './assets/images/hsnl-coach-red.png',
      imageFit: 'contain',
      specs: {
        vehicle: '29 · 35 · 45 ghế ngả',
        schedule: 'Theo lịch đoàn 2 chiều',
        luggage: 'Khoang gầm rộng',
        pickup: 'Q7 · Nhà Bè · Cần Giờ · Long Thành'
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
    },
    limo16: {
      key: 'limo16',
      tabLabel: '9–16 chỗ',
      title: 'Limousine VIP 9–16 chỗ',
      subtitle: 'Ghế da ngả thương gia · Chạy nhanh 2 chiều Khu Nam ⇄ Nhơn Trạch – Long Thành ⇄ Đà Lạt.',
      image: './assets/images/hsnl-limousine.png',
      imageFit: 'contain',
      specs: {
        vehicle: 'Limousine 9–16 chỗ',
        schedule: 'Sáng & chiều 2 chiều',
        luggage: '15–20kg / khách',
        pickup: 'Q7 · Nhà Bè · Cần Giờ · Nhơn Trạch'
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
    }
  },

  /* FAQ 2 CHIỀU QUA NHƠN TRẠCH – LONG THÀNH */
  FAQS: [
    {
      q: 'Lộ trình từ Quận 7, Nhà Bè, Cần Giờ đi Đà Lạt có ghé Nhơn Trạch – Long Thành không?',
      a: 'Có. Xe xuất phát từ Quận 7, Nhà Bè, Cần Giờ qua Cao tốc mới đến điểm trung gian Nhơn Trạch – Long Thành rồi đi thẳng lên Đà Lạt, phục vụ đón và trả khách 2 chiều ở tất cả các điểm.'
    },
    {
      q: 'Tôi có thể chỉ đi chặng Nhơn Trạch – Long Thành đi Quận 7/Nhà Bè/Cần Giờ hoặc lên Đà Lạt không?',
      a: 'Được. Nhơn Trạch – Long Thành là điểm đón/trả 2 chiều ở giữa tuyến, bạn có thể đặt chặng về Khu Nam TP.HCM hoặc chặng lên Đà Lạt đều thuận tiện.'
    },
    {
      q: 'Tôi có thể chọn trước giường tầng dưới hoặc đặt xe đoàn 29–45 chỗ không?',
      a: 'Có. Bạn chọn trực tiếp vị trí ghế/giường trên sơ đồ xe hoặc ghi chú khi đặt; với đoàn công ty, Hoàng Linh bố trí xe 16–45 chỗ theo lịch hẹn riêng.'
    },
    {
      q: 'Chính sách đổi giờ chạy và hủy vé được hỗ trợ ra sao?',
      a: 'Liên hệ Hotline/Zalo 0982 92 60 79 trước giờ xe khởi hành để được điều phối kiểm tra chuyến kế tiếp và hướng dẫn đổi hủy rõ ràng.'
    },
    {
      q: 'Nhà xe có nhận ký gửi hàng hóa 2 chiều và xuất hóa đơn VAT không?',
      a: 'Có. Vận tải Hoàng Linh nhận ký gửi hàng hóa 2 chiều dọc tuyến và hỗ trợ xuất hóa đơn điện tử VAT.'
    }
  ]
};
