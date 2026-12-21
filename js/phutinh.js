// An phụ tinh, Tứ Hóa, vòng Trường Sinh, Tuần, Triệt, đại vận, tiểu hạn, Mệnh chủ, Thân chủ.
// CHUẨN: tuvi.cohoc.net, kiểu Phổ biến (Sang chốt 2026-11-08). Bảng rút từ dữ liệu trang, kiểm bằng tests/.
// Không phải bài giảng của thầy. Tên sao viết theo trang (Hỉ Thần, Thiên Hỉ, Trường Sinh).
// Chi: Tý = 0 ... Hợi = 11. Can: Giáp = 0 ... Quý = 9.
var TV = window.TV || {};
window.TV = TV;

(function () {
  function mod(a, n) { return ((a % n) + n) % n; }
  var m12 = function (x) { return mod(x, 12); };

  // Theo can năm
  var LOC_TON = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
  var THIEN_KHOI = [1, 0, 11, 11, 1, 0, 6, 6, 3, 3];
  var THIEN_VIET = [7, 8, 9, 9, 7, 8, 2, 2, 5, 5];
  var THIEN_QUAN = [7, 4, 5, 2, 3, 9, 11, 9, 10, 6];
  var THIEN_PHUC = [9, 8, 0, 11, 3, 2, 6, 5, 6, 5];
  var LUU_HA = [9, 10, 7, 4, 5, 6, 8, 3, 11, 2];
  var THIEN_TRU = [5, 6, 0, 5, 6, 8, 2, 6, 9, 10];
  var VAN_TINH = [5, 6, 8, 9, 8, 9, 11, 0, 9, 3];

  // Tứ Hóa: Lộc, Quyền, Khoa, Kỵ. Khớp 04 TH-HÓA-03.
  var TU_HOA = [
    ["Liêm Trinh", "Phá Quân", "Vũ Khúc", "Thái Dương"],
    ["Thiên Cơ", "Thiên Lương", "Tử Vi", "Thái Âm"],
    ["Thiên Đồng", "Thiên Cơ", "Văn Xương", "Liêm Trinh"],
    ["Thái Âm", "Thiên Đồng", "Thiên Cơ", "Cự Môn"],
    ["Tham Lang", "Thái Âm", "Hữu Bật", "Thiên Cơ"],
    ["Vũ Khúc", "Tham Lang", "Thiên Lương", "Văn Khúc"],
    ["Thái Dương", "Vũ Khúc", "Thái Âm", "Thiên Đồng"],
    ["Cự Môn", "Thái Dương", "Văn Khúc", "Văn Xương"],
    ["Thiên Lương", "Tử Vi", "Tả Phù", "Vũ Khúc"],
    ["Phá Quân", "Cự Môn", "Thái Âm", "Tham Lang"]
  ];
  var TEN_HOA = ["Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Hóa Kỵ"];
  // Dị bản can Canh và Nhâm [Tổng hợp]; mặc định là bảng ở trên. Sửa ngay trên mảng để mọi nơi đọc cùng một bảng.
  var TU_HOA_GOC = { 6: TU_HOA[6].slice(), 8: TU_HOA[8].slice() };
  var DI_BAN = { 6: ["Thái Dương", "Vũ Khúc", "Thiên Đồng", "Thái Âm"], 8: ["Thiên Lương", "Tử Vi", "Thiên Phủ", "Vũ Khúc"] };
  TV.datTuHoa = function (canh, nham) {
    [[6, canh], [8, nham]].forEach(function (x) { (x[1] ? DI_BAN : TU_HOA_GOC)[x[0]].forEach(function (s, i) { TU_HOA[x[0]][i] = s; }); });
  };

  var VONG_BAC_SI = ["Bác Sĩ", "Lực Sĩ", "Thanh Long", "Tiểu Hao", "Tướng Quân", "Tấu Thư",
    "Phi Liêm", "Hỉ Thần", "Bệnh Phù", "Đại Hao", "Phục Binh", "Quan Phủ"];
  var VONG_THAI_TUE = ["Thái Tuế", "Thiếu Dương", "Tang Môn", "Thiếu Âm", "Quan Phù", "Tử Phù",
    "Tuế Phá", "Long Đức", "Bạch Hổ", "Phúc Đức", "Điếu Khách", "Trực Phù"];
  var VONG_TRANG_SINH = ["Trường Sinh", "Mộc Dục", "Quan Đới", "Lâm Quan", "Đế Vượng", "Suy",
    "Bệnh", "Tử", "Mộ", "Tuyệt", "Thai", "Dưỡng"];
  var KHOI_TRANG_SINH = { "Thủy": 8, "Mộc": 11, "Kim": 5, "Thổ": 8, "Hỏa": 2 };

  // Mệnh chủ theo địa chi cung Mệnh như thầy dạy (Sang chốt); đây là ngoại lệ so với trang, trang tính theo chi năm.
  // Thân chủ theo chi năm sinh, như trang.
  var MENH_CHU = ["Tham Lang", "Cự Môn", "Lộc Tồn", "Văn Khúc", "Liêm Trinh", "Vũ Khúc",
    "Phá Quân", "Vũ Khúc", "Liêm Trinh", "Văn Khúc", "Lộc Tồn", "Cự Môn"];
  var THAN_CHU = ["Linh Tinh", "Thiên Tướng", "Thiên Lương", "Thiên Đồng", "Văn Xương", "Thiên Cơ",
    "Hỏa Tinh", "Thiên Tướng", "Thiên Lương", "Thiên Đồng", "Văn Xương", "Thiên Cơ"];
  var SAO_CHU_CUC = { "Thủy": "Phá Quân", "Mộc": "Tham Lang", "Kim": "Vũ Khúc", "Thổ": "Cự Môn", "Hỏa": "Liêm Trinh" };

  // Độ sáng phụ tinh theo trang, cột Tý đến Hợi. "-" là không ghi hoặc sao không vào cung đó.
  var DO_SANG_PHU = {
    "Bạch Hổ": "H H Đ Đ H H H H Đ Đ H H",
    "Tang Môn": "H H Đ Đ H H H H Đ Đ H H",
    "Thiên Hình": "H H Đ Đ H H H H Đ Đ H H",
    "Hỏa Tinh": "H H Đ Đ Đ Đ Đ H H H H H",
    "Linh Tinh": "H H Đ Đ Đ Đ Đ H H H H H",
    "Thiếu Dương": "H H Đ Đ Đ Đ Đ H H H H H",
    "Thiếu Âm": "Đ H H H H H H H Đ Đ Đ Đ",
    "Kình Dương": "H Đ - H Đ - H Đ - H Đ -",
    "Đà La": "- Đ H - Đ Đ - Đ H - Đ H",
    "Tiểu Hao": "H - Đ Đ - H H - Đ Đ - H",
    "Đại Hao": "H - Đ Đ - H H - Đ Đ - H",
    "Văn Khúc": "H Đ H H Đ Đ H Đ H H Đ Đ",
    "Văn Xương": "H Đ H H Đ Đ H Đ H H Đ Đ",
    "Địa Không": "H H Đ H H Đ H H Đ H H Đ",
    "Địa Kiếp": "H H Đ H H Đ H H Đ H H Đ",
    "Thiên Riêu": "H H Đ Đ H H H H H Đ Đ H",
    "Hóa Kỵ": "- Đ - - Đ - - Đ - - Đ -",
    "Thiên Khốc": "Đ - - - - - Đ - - - - -",
    "Thiên Hư": "Đ - - - - - Đ - - - - -",
    "Thiên Mã": "- - Đ - - Đ - - - - - -"
  };
  Object.keys(DO_SANG_PHU).forEach(function (k) { DO_SANG_PHU[k] = DO_SANG_PHU[k].split(" "); });

  // p: { can, chi, thang, ngay, gio, menh, than, hanhCuc, soCuc, nam (bool), chinhTinh: {ten: chi} }
  function anPhuTinh(p) {
    var c = p.can, y = p.chi, th = p.thang - 1, d = p.ngay, h = p.gio;
    var duongNam = c % 2 === 0;
    var thuan = duongNam === p.nam; // dương nam, âm nữ
    var s = {};

    // Theo can
    var lt = LOC_TON[c];
    s["Lộc Tồn"] = lt;
    s["Kình Dương"] = m12(lt + 1);
    s["Đà La"] = m12(lt - 1);
    s["Thiên Khôi"] = THIEN_KHOI[c];
    s["Thiên Việt"] = THIEN_VIET[c];
    s["Thiên Quan"] = THIEN_QUAN[c];
    s["Thiên Phúc"] = THIEN_PHUC[c];
    s["Lưu Hà"] = LUU_HA[c];
    s["Thiên Trù"] = THIEN_TRU[c];
    s["Văn Tinh"] = VAN_TINH[c];
    s["Quốc Ấn"] = m12(lt + 8);
    s["Đường Phù"] = m12(lt + 5);
    VONG_BAC_SI.forEach(function (t, i) { s[t] = m12(lt + (thuan ? i : -i)); });

    // Theo chi năm
    VONG_THAI_TUE.forEach(function (t, i) { s[t] = m12(y + i); });
    s["Thiên Không"] = m12(y + 1);
    s["Thiên Đức"] = m12(y + 9);
    s["Nguyệt Đức"] = m12(y + 5);
    s["Long Trì"] = m12(y + 4);
    s["Phượng Các"] = m12(10 - y);
    s["Giải Thần"] = m12(10 - y);
    s["Thiên Khốc"] = m12(6 - y);
    s["Thiên Hư"] = m12(y + 6);
    s["Hồng Loan"] = m12(3 - y);
    s["Thiên Hỉ"] = m12(9 - y);
    s["Đào Hoa"] = [9, 6, 3, 0][y % 4];
    s["Thiên Mã"] = [2, 11, 8, 5][y % 4];
    s["Hoa Cái"] = [4, 1, 10, 7][y % 4];
    s["Kiếp Sát"] = [5, 2, 11, 8][y % 4];
    s["Phá Toái"] = [5, 1, 9][y % 3];
    s["Cô Thần"] = [2, 2, 5, 5, 5, 8, 8, 8, 11, 11, 11, 2][y];
    s["Quả Tú"] = [10, 10, 1, 1, 1, 4, 4, 4, 7, 7, 7, 10][y];
    s["Thiên Tài"] = m12(p.menh + y);
    s["Thiên Thọ"] = m12(p.than + y);
    s["Đẩu Quân"] = m12(y - th + h);

    // Theo tháng
    var ta = m12(4 + th), huu = m12(10 - th);
    s["Tả Phù"] = ta;
    s["Hữu Bật"] = huu;
    s["Địa Giải"] = m12(7 + th);
    s["Thiên Giải"] = m12(8 + th);
    s["Thiên Hình"] = m12(9 + th);
    s["Thiên Riêu"] = m12(1 + th);
    s["Thiên Y"] = m12(1 + th);

    // Theo giờ
    var khuc = m12(4 + h), xuong = m12(10 - h);
    s["Văn Khúc"] = khuc;
    s["Văn Xương"] = xuong;
    s["Thai Phụ"] = m12(khuc + 2);
    s["Phong Cáo"] = m12(khuc - 2);
    s["Địa Không"] = m12(11 - h);
    s["Địa Kiếp"] = m12(11 + h);
    s["Hỏa Tinh"] = m12([2, 3, 1, 9][y % 4] + (thuan ? h : -h));
    s["Linh Tinh"] = m12([10, 10, 3, 10][y % 4] + (thuan ? -h : h));

    // Theo ngày
    s["Tam Thai"] = m12(ta + d - 1);
    s["Bát Tọa"] = m12(huu - d + 1);
    s["Ân Quang"] = m12(xuong + d - 2);
    s["Thiên Quý"] = m12(khuc - d + 2);

    // Theo Mệnh, cố định
    s["Thiên Sứ"] = m12(p.menh + 7);
    s["Thiên Thương"] = m12(p.menh + 5);
    s["Thiên La"] = 4;
    s["Địa Võng"] = 10;

    // Tứ Hóa
    TU_HOA[c].forEach(function (sao, i) {
      var vt = sao in s ? s[sao] : p.chinhTinh[sao];
      s[TEN_HOA[i]] = vt;
    });

    // Vòng Trường Sinh
    var ts = {};
    VONG_TRANG_SINH.forEach(function (t, i) {
      ts[m12(KHOI_TRANG_SINH[p.hanhCuc] + (thuan ? i : -i))] = t;
    });

    // Đại vận, tiểu hạn
    var daiVan = {}, tieuHan = {};
    var khoiTH = [10, 7, 4, 1][y % 4];
    for (var i = 0; i < 12; i++) {
      var buoc = mod(i - p.menh, 12);
      daiVan[i] = p.soCuc + 10 * (thuan ? buoc : mod(-buoc, 12));
      tieuHan[i] = m12(y + (p.nam ? i - khoiTH : khoiTH - i));
    }

    var tuan = m12(y - c + 10), triet = mod(8 - 2 * (c % 5), 10);

    return {
      sao: s, trangSinh: ts, daiVan: daiVan, tieuHan: tieuHan,
      tuan: [tuan, m12(tuan + 1)], triet: [triet, m12(triet + 1)],
      menhChu: MENH_CHU[p.menh], menhChuTheoNam: MENH_CHU[y], thanChu: THAN_CHU[y], saoChuCuc: SAO_CHU_CUC[p.hanhCuc]
    };
  }

  function doSangPhu(ten, chi) {
    var b = DO_SANG_PHU[ten];
    return b && b[chi] !== "-" ? b[chi] : "";
  }

  TV.anPhuTinh = anPhuTinh; TV.doSangPhu = doSangPhu; TV.TU_HOA = TU_HOA;
  TV.VONG_TRANG_SINH = VONG_TRANG_SINH; TV.DO_SANG_PHU = DO_SANG_PHU;
})();
