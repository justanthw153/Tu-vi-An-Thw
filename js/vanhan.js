// Vận hạn: đại vận hiện tại, tiểu vận, nguyệt hạn, sao lưu năm và sao lưu đại vận.
// CHUẨN: tuvi.cohoc.net, kiểu Phổ biến. Ngoại lệ Sang chốt (A12, A13): lưu niên và nguyệt hạn theo thầy (24 VH-02, VH-05).
// "thangTheoTrang" giữ cách của trang để đối chiếu.
// Phụ thuộc: ansao.js, phutinh.js. Chi: Tý = 0. Can: Giáp = 0.
var TV = window.TV || {};
window.TV = TV;

(function () {
  function mod(a, n) { return ((a % n) + n) % n; }
  var m12 = function (x) { return mod(x, 12); };
  var LOC_TON = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
  var KHOI = [1, 0, 11, 11, 1, 0, 6, 6, 3, 3];
  var VIET = [7, 8, 9, 9, 7, 8, 2, 2, 5, 5];
  // Giáp ở Tý là theo trang; sách cổ thường ghi Tỵ (24-van-han.md).
  var LUU_XUONG = [0, 6, 8, 9, 8, 9, 11, 0, 2, 3];
  var LUU_KHUC = [9, 8, 6, 5, 6, 5, 3, 2, 0, 11];
  var TEN_HOA = ["Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Hóa Kỵ"];
  var CUNG_LUU = ["Mệnh", "P.Mẫu", "Phúc", "Điền", "Quan", "Nô", "Di", "Tật", "Tài", "Tử", "Thê", "Bào"];

  function themTheoCan(s, tienTo, can, viTriGoc) {
    var lt = LOC_TON[can];
    s[tienTo + "Lộc Tồn"] = lt;
    s[tienTo + "Kình Dương"] = m12(lt + 1);
    s[tienTo + "Đà La"] = m12(lt - 1);
    s[tienTo + "Thiên Khôi"] = KHOI[can];
    s[tienTo + "Thiên Việt"] = VIET[can];
    s[tienTo + "Văn Xương"] = LUU_XUONG[can];
    s[tienTo + "Văn Khúc"] = LUU_KHUC[can];
    TV.TU_HOA[can].forEach(function (sao, i) { s[tienTo + TEN_HOA[i]] = viTriGoc[sao]; });
  }

  // r: l.raw của anLaSo. namHan: năm âm lịch cần xem.
  function anVan(r, namHan) {
    var can = mod(namHan - 4, 10), chi = mod(namHan - 4, 12);
    var tuoi = namHan - r.namAm + 1;
    var thuan = (r.can % 2 === 0) === r.nam;
    var viTriGoc = r.viTriGoc;

    // Đại vận: cung có mốc lớn nhất không vượt tuổi. Chưa tới mốc đầu thì trang vẫn lấy cung Mệnh.
    var chuaVaoDaiVan = tuoi < r.soCuc;
    var buoc = Math.max(0, Math.floor((tuoi - r.soCuc) / 10));
    var cungDV = m12(r.menh + (thuan ? buoc : -buoc));

    // Tiểu vận: cung có tiểu hạn trùng chi năm xem
    var khoi = [10, 7, 4, 1][r.chi % 4];
    var cungTV = m12(r.nam ? khoi + (chi - r.chi) : khoi - (chi - r.chi));

    // Nguyệt hạn theo thầy (VH-05): cung tiểu vận là tháng 1, đếm thuận, không phân biệt nam nữ.
    // Theo trang: từ tiểu vận đếm nghịch tới tháng sinh, thuận tới giờ sinh là tháng 1.
    var t1Trang = m12(cungTV - (r.thang - 1) + r.gio);
    var thangTaiCung = {}, thangTheoTrang = {};
    for (var i = 0; i < 12; i++) {
      thangTaiCung[m12(cungTV + i)] = i + 1;
      thangTheoTrang[m12(t1Trang + i)] = i + 1;
    }

    // Tên cung lưu
    var tenDV = {}, tenTV = {};
    for (var j = 0; j < 12; j++) {
      tenDV[j] = CUNG_LUU[m12(j - cungDV)];
      tenTV[j] = CUNG_LUU[m12(j - cungTV)];
    }

    // Lưu niên theo thầy: mốc X ở cung đại vận; X+1 đối diện; X+2 lùi một cung; sau đó đếm tiến theo chiều đại vận
    var luuNien = null;
    if (!chuaVaoDaiVan) {
      var k = tuoi - (r.soCuc + 10 * buoc);
      var chieu = thuan ? 1 : -1, xung = m12(cungDV + 6);
      luuNien = k === 0 ? cungDV : k === 1 ? xung : m12(xung + chieu * (k - 3));
    }

    // Sao lưu năm
    var s = {};
    themTheoCan(s, "L.", can, viTriGoc);
    ["Thái Tuế", null, "Tang Môn", null, null, null, null, "Long Đức", "Bạch Hổ", "Phúc Đức"].forEach(function (t, i) {
      if (t) s["L." + t] = m12(chi + i);
    });
    s["L.Thiên Đức"] = m12(chi + 9);
    s["L.Nguyệt Đức"] = m12(chi + 5);
    s["L.Thiên Mã"] = [2, 11, 8, 5][chi % 4];
    s["L.Đào Hoa"] = [9, 6, 3, 0][chi % 4];
    s["L.Kiếp Sát"] = [5, 2, 11, 8][chi % 4];
    s["L.Hồng Loan"] = m12(3 - chi);
    s["L.Thiên Khốc"] = m12(6 - chi);
    s["L.Thiên Hư"] = m12(chi + 6);
    s["L.Hỉ Thần"] = m12(LOC_TON[can] + (thuan ? 7 : -7));
    s["L.Đẩu Quân"] = m12(chi - (r.thang - 1) + r.gio);

    // Sao lưu đại vận: theo can, chi của cung đại vận
    themTheoCan(s, "ĐV.", TV.canCung(r.can, cungDV), viTriGoc);
    s["ĐV.Thiên Mã"] = [2, 11, 8, 5][cungDV % 4];

    return {
      namHan: namHan, can: can, chi: chi, tuoi: tuoi,
      cungDaiVan: cungDV, chuaVaoDaiVan: chuaVaoDaiVan, cungTieuVan: cungTV, luuNien: luuNien,
      cungLuuThaiTue: chi, thangTaiCung: thangTaiCung, thangTheoTrang: thangTheoTrang, tenDaiVan: tenDV, tenTieuVan: tenTV,
      sao: s,
      luuTuan: [m12(chi - can + 10), m12(chi - can + 11)],
      luuTriet: [mod(8 - 2 * (can % 5), 10), m12(mod(8 - 2 * (can % 5), 10) + 1)]
    };
  }

  TV.anVan = anVan;
})();
