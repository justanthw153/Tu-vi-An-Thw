/* Cảnh báo biên giới dữ liệu ngày giờ sinh. Tính thuần, không đụng giao diện. Cần: lich.js, shared/gio.js.
   Đầu vào: bản ghi chuẩn {y, m, d, h, mi, cx (biết đúng phút), kd (kinh độ), kg (không rõ giờ)}. */
window.TV = window.TV || {};
(function (TV) {
  var HB = TV.hopBan = TV.hopBan || {};
  var CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  var CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  var NGUONG = 15; // phút

  function hai(n) { return (n < 10 ? "0" : "") + n; }
  function tenNam(y) { return CAN[(y + 6) % 10] + " " + CHI[(y + 8) % 12]; }

  // Sinh trước Lập Xuân của năm dương lịch đó (giờ Việt Nam).
  function truocLapXuan(x) {
    var L = window.BT.lich, moc = L.findSolarTerm(315, L.jdFromUT(x.y, 2, 4, 0));
    return L.jdFromUT(x.y, x.m, x.d, (x.kg ? 12 : x.h + (x.mi || 0) / 60) - 7) < moc;
  }

  // Khoảng cách tới mốc đổi canh giờ (các giờ lẻ), và hai canh ở hai bên mốc.
  function ranhGio(x) {
    var phut = x.h * 60 + (x.mi || 0), p = (phut + 60) % 120, truoc = p < 60;
    var cach = truoc ? p : 120 - p, moc = ((phut + (truoc ? -p : 120 - p)) % 1440 + 1440) % 1440;
    var canh = function (ph) { return CHI[Math.floor((((ph + 1440) % 1440) + 60) / 120) % 12]; };
    return { cach: cach, moc: hai(Math.floor(moc / 60)) + ":" + hai(moc % 60), tu: canh(moc - 1), sang: canh(moc) };
  }

  // Trả về [{loai, chu}]; loai: "lapxuan" | "ranh" | "tymuon" | "thieugio" | "thieuphut".
  function canhBaoGio(x, ten) {
    var ra = [];
    if (!x) return ra;
    var them = function (loai, chu) { ra.push({ loai: loai, chu: ten + ": " + chu }); };
    if (truocLapXuan(x)) {
      them("lapxuan", "sinh trước Lập Xuân " + x.y + ". Theo Bát Tự, năm sinh là " + tenNam(x.y - 1) + ", không phải " + tenNam(x.y) + ". Tử Vi đổi năm theo mùng 1 Tết nên lá Tử Vi có thể ghi năm khác.");
    }
    if (x.kg) { them("thieugio", "chưa rõ giờ sinh. Tử Vi không an được lá số; Bát Tự chỉ luận được ba trụ."); return ra; }
    if (x.h === 23) them("tymuon", "sinh giờ Tý muộn (23h). Đổi tùy chọn giờ Tý ở Nâng cao thì ngày âm, và cả lá số, có thể khác.");
    if (!x.cx) { them("thieuphut", "chỉ nhập canh giờ, chưa có phút nên chưa xét được có sát ranh hay không."); return ra; }
    var r = ranhGio(x);
    if (r.cach <= NGUONG) them("ranh", "sinh " + hai(x.h) + ":" + hai(x.mi || 0) + ", cách mốc đổi giờ " + r.tu + " → " + r.sang + " (" + r.moc + ") " + r.cach + " phút. Nên đối chiếu cả hai lá số.");
    if (x.kd && window.MLGio) {
      var g = window.MLGio.xet(x);
      if (g.doi) them("ranh", "tính theo giờ mặt trời nơi sinh là " + g.gioThuc + ", sang canh giờ khác. Nên đối chiếu cả hai lá số.");
      else if (g.cachRanh <= NGUONG && r.cach > NGUONG) them("ranh", "tính theo giờ mặt trời nơi sinh là " + g.gioThuc + ", sát mốc đổi canh giờ. Nên đối chiếu cả hai lá số.");
    }
    return ra;
  }

  HB.canhBaoGio = canhBaoGio; HB.truocLapXuan = truocLapXuan;
})(window.TV);
