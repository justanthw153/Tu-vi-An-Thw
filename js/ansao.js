// An sao Tử vi: Mệnh, Thân, can cung, Cục, 14 chính tinh, độ sáng.
// CHUẨN: tuvi.cohoc.net, kiểu Phổ biến (Sang chốt 2026-11-08). Khớp 17 lá: tests/doichieu-cohoc.js.
// Quy ước và nguồn: So-tay-quy-tac/00-viec-can-chot.md, 19-kiem-an-sao.md. Công thức là [Cổ điển], thầy không dạy cách an.
// Phụ tinh, Tứ Hóa, vòng, đại vận ở phutinh.js (nạp trước file này). Phụ thuộc: lich.js (window.BT).
var TV = window.TV || {};
window.TV = TV;

(function () {
  var CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  var CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  var CUNG = ["Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc",
    "Thiên Di", "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ"];

  // 30 cặp nạp âm theo vòng 60 can chi, bắt đầu Giáp Tý.
  var NAP_AM = ["Hải Trung Kim", "Lư Trung Hỏa", "Đại Lâm Mộc", "Lộ Bàng Thổ", "Kiếm Phong Kim",
    "Sơn Đầu Hỏa", "Giản Hạ Thủy", "Thành Đầu Thổ", "Bạch Lạp Kim", "Dương Liễu Mộc",
    "Tuyền Trung Thủy", "Ốc Thượng Thổ", "Tích Lịch Hỏa", "Tùng Bách Mộc", "Trường Lưu Thủy",
    "Sa Trung Kim", "Sơn Hạ Hỏa", "Bình Địa Mộc", "Bích Thượng Thổ", "Kim Bạch Kim",
    "Phú Đăng Hỏa", "Thiên Hà Thủy", "Đại Trạch Thổ", "Thoa Xuyến Kim", "Tang Đố Mộc",
    "Đại Khê Thủy", "Sa Trung Thổ", "Thiên Thượng Hỏa", "Thạch Lựu Mộc", "Đại Hải Thủy"];

  var CUC = {
    "Thủy": { so: 2, ten: "Thủy Nhị Cục" },
    "Mộc": { so: 3, ten: "Mộc Tam Cục" },
    "Kim": { so: 4, ten: "Kim Tứ Cục" },
    "Thổ": { so: 5, ten: "Thổ Ngũ Cục" },
    "Hỏa": { so: 6, ten: "Hỏa Lục Cục" }
  };

  // Độ sáng [Cổ điển], khớp đủ 168 ô với tuvi.cohoc.net kiểu Phổ biến (19 mục H).
  // Thứ tự cột: Tý đến Hợi. M miếu, V vượng, Đ đắc, B bình, H hãm.
  var DO_SANG = {
    "Tử Vi": "B Đ M B V M M Đ M B V B",
    "Liêm Trinh": "V Đ V H M H V Đ V H M H",
    "Thiên Đồng": "V H M Đ H Đ H H M H H Đ",
    "Vũ Khúc": "V M V Đ M H V M V Đ M H",
    "Thái Dương": "H Đ V V V M M Đ H H H H",
    "Thiên Cơ": "Đ Đ H M M V Đ Đ V M M H",
    "Thiên Phủ": "M B M B V Đ M Đ M B V Đ",
    "Thái Âm": "V Đ H H H H H Đ V M M M",
    "Tham Lang": "H M Đ H V H H M Đ H V H",
    "Cự Môn": "V H V M H H V H Đ M H Đ",
    "Thiên Tướng": "V Đ M H V Đ V Đ M H V Đ",
    "Thiên Lương": "V Đ V V M H M Đ V H M H",
    "Thất Sát": "M Đ M H H V M Đ M H H V",
    "Phá Quân": "M V H H Đ H M V H H Đ H"
  };
  Object.keys(DO_SANG).forEach(function (k) { DO_SANG[k] = DO_SANG[k].split(" "); });

  function mod(a, n) { return ((a % n) + n) % n; }

  // Chỉ số trong vòng 60 từ can, chi (cùng tính chẵn lẻ).
  function viTri60(can, chi) {
    for (var i = 0; i < 60; i++) if (i % 10 === can && i % 12 === chi) return i;
    throw new Error("Can chi không hợp lệ: " + can + ", " + chi);
  }
  function napAm(can, chi) {
    var ten = NAP_AM[Math.floor(viTri60(can, chi) / 2)];
    return { ten: ten, hanh: ten.split(" ").pop() };
  }

  // Can năm, chi năm từ năm âm lịch.
  function canChiNam(namAm) {
    return { can: mod(namAm - 4, 10), chi: mod(namAm - 4, 12) };
  }

  // Ngũ Hổ Độn: can của cung Dần theo can năm, rồi đếm tiến từ Dần đến Sửu.
  function canCung(canNam, chi) {
    var canDan = [2, 4, 6, 8, 0][canNam % 5]; // Giáp Kỷ: Bính; Ất Canh: Mậu; Bính Tân: Canh; Đinh Nhâm: Nhâm; Mậu Quý: Giáp
    return mod(canDan + mod(chi - 2, 12), 10);
  }

  // Tháng nhuận: tính như tháng gốc, theo tuvi.cohoc.net. "chia15" chỉ để so sánh.
  function thangAn(thang, nhuan, ngay, quyUoc) {
    if (nhuan && quyUoc === "chia15" && ngay > 15) return thang === 12 ? 1 : thang + 1;
    return thang;
  }

  // Mệnh: từ Dần đếm thuận tới tháng, rồi đếm nghịch tới giờ. Thân: đếm thuận tới giờ.
  function anMenh(thang, gio) { return mod(2 + (thang - 1) - gio, 12); }
  function anThan(thang, gio) { return mod(2 + (thang - 1) + gio, 12); }

  // Tử Vi theo số Cục và ngày âm: tìm x nhỏ nhất để (ngày + x) chia hết cho Cục.
  // Từ Dần đếm tới thương số; x lẻ thì lùi x cung, x chẵn thì tiến x cung.
  function anTuVi(soCuc, ngay) {
    var x = mod(-ngay, soCuc);
    var q = (ngay + x) / soCuc;
    var pos = 2 + (q - 1);
    return mod(x % 2 === 1 ? pos - x : pos + x, 12);
  }

  // 14 chính tinh từ vị trí Tử Vi. Trả về { tên sao: chỉ số chi }.
  function anChinhTinh(tv) {
    var p = mod(4 - tv, 12); // Thiên Phủ đối xứng Tử Vi qua trục Dần, Thân
    var m = function (x) { return mod(x, 12); };
    return {
      "Tử Vi": tv, "Thiên Cơ": m(tv - 1), "Thái Dương": m(tv - 3), "Vũ Khúc": m(tv - 4),
      "Thiên Đồng": m(tv - 5), "Liêm Trinh": m(tv - 8),
      "Thiên Phủ": p, "Thái Âm": m(p + 1), "Tham Lang": m(p + 2), "Cự Môn": m(p + 3),
      "Thiên Tướng": m(p + 4), "Thiên Lương": m(p + 5), "Thất Sát": m(p + 6), "Phá Quân": m(p + 10)
    };
  }

  // Giờ đồng hồ sang chi giờ: 23h đến trước 1h là Tý.
  function chiGio(gioDongHo) { return mod(Math.floor((gioDongHo + 1) / 2), 12); }

  // Đổi ngày dương sang âm. Từ 23h tính sang ngày hôm sau, theo tuvi.cohoc.net.
  function duongSangAm(s) {
    var d = s.d, m = s.m, y = s.y;
    if (s.h >= 23 && s.tyMuon !== "cungNgay") {
      var next = new Date(Date.UTC(y, m - 1, d + 1));
      d = next.getUTCDate(); m = next.getUTCMonth() + 1; y = next.getUTCFullYear();
    }
    var l = BT.lich.solar2Lunar(d, m, y, 7);
    return { y: l.y, m: l.m, d: l.d, nhuan: !!l.leap };
  }

  // Đầu vào: { duong: {y,m,d,h} } hoặc { am: {y,m,d,nhuan}, gio: 0..11 };
  // gioiTinh: "nam" | "nu"; thangNhuan: "thangGoc" (mặc định) | "chia15".
  function anLaSo(input) {
    var am, gio;
    if (input.duong) {
      am = duongSangAm(input.duong);
      gio = chiGio(input.duong.h);
    } else {
      am = input.am;
      gio = input.gio;
      am.nhuan = !!am.nhuan;
    }
    if (!(gio >= 0 && gio <= 11)) throw new Error("Thiếu giờ sinh");
    if (input.gioiTinh !== "nam" && input.gioiTinh !== "nu") throw new Error("Thiếu giới tính");

    var nam = canChiNam(am.y);
    // Ngày dương của lá số, để lấy can chi ngày sinh.
    var duong = input.duong || window.BT.lich.lunar2Solar(am.d, am.m, am.y, am.nhuan, 7);
    var jd = duong ? window.BT.lich.jdFromDate(duong.d, duong.m, duong.y) : null;
    var thang = thangAn(am.m, am.nhuan, am.d, input.thangNhuan);
    var menh = anMenh(thang, gio), than = anThan(thang, gio);
    var canMenh = canCung(nam.can, menh);
    var napAmMenh = napAm(canMenh, menh);
    var cuc = CUC[napAmMenh.hanh];
    var tuVi = anTuVi(cuc.so, am.d);
    var viTri = anChinhTinh(tuVi);

    var cung = [];
    for (var i = 0; i < 12; i++) {
      cung.push({
        chi: CHI[i], can: CAN[canCung(nam.can, i)],
        ten: CUNG[mod(i - menh, 12)],
        laThan: i === than,
        sao: []
      });
    }
    Object.keys(viTri).forEach(function (s) {
      cung[viTri[s]].sao.push({ ten: s, doSang: DO_SANG[s][viTri[s]] });
    });

    var pt = TV.anPhuTinh({
      can: nam.can, chi: nam.chi, thang: thang, ngay: am.d, gio: gio, menh: menh, than: than,
      hanhCuc: napAmMenh.hanh, soCuc: cuc.so, nam: input.gioiTinh === "nam", chinhTinh: viTri
    });
    cung.forEach(function (c, i) {
      c.phu = [];
      c.truongSinh = pt.trangSinh[i];
      c.daiVan = pt.daiVan[i];
      c.tieuHan = CHI[pt.tieuHan[i]];
      c.tuan = pt.tuan.indexOf(i) >= 0;
      c.triet = pt.triet.indexOf(i) >= 0;
    });
    Object.keys(pt.sao).forEach(function (s) {
      var vt = pt.sao[s];
      cung[vt].phu.push({ ten: s, doSang: TV.doSangPhu(s, vt) });
    });

    var duongNam = nam.can % 2 === 0;
    return {
      amLich: am,
      nam: { can: CAN[nam.can], chi: CHI[nam.chi], amDuong: duongNam ? "Dương" : "Âm" },
      amDuongGioi: (duongNam ? "Dương " : "Âm ") + (input.gioiTinh === "nam" ? "nam" : "nữ"),
      banMenh: napAm(nam.can, nam.chi),
      gio: CHI[gio],
      menh: CHI[menh],
      than: CHI[than],
      thanCu: CUNG[mod(than - menh, 12)],
      canMenh: CAN[canMenh],
      cuc: { ten: cuc.ten, so: cuc.so, hanh: napAmMenh.hanh, napAm: napAmMenh.ten },
      boCuc: CHI[tuVi],
      menhChu: pt.menhChu,
      menhChuTheoNam: pt.menhChuTheoNam,
      thanChu: pt.thanChu,
      saoChuCuc: pt.saoChuCuc,
      cung: cung,
      raw: {
        can: nam.can, chi: nam.chi, namAm: am.y, thang: thang, gio: gio, menh: menh,
        soCuc: cuc.so, nam: input.gioiTinh === "nam",
        chiNgay: jd === null ? undefined : mod(jd + 1, 12), canNgay: jd === null ? undefined : mod(jd + 9, 10),
        viTriGoc: Object.assign({}, viTri, pt.sao)
      }
    };
  }

  TV.CAN = CAN; TV.CHI = CHI; TV.CUNG = CUNG; TV.DO_SANG = DO_SANG;
  TV.napAm = napAm; TV.canCung = canCung; TV.canChiNam = canChiNam; TV.chiGio = chiGio;
  TV.anMenh = anMenh; TV.anThan = anThan; TV.anTuVi = anTuVi; TV.anChinhTinh = anChinhTinh;
  TV.thangAn = thangAn; TV.duongSangAm = duongSangAm; TV.anLaSo = anLaSo;
})();
