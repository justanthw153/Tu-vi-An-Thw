// Lá số dùng chung cho Tử Vi, Bát Tự, Hợp Tham. Chỉ lưu trong trình duyệt (localStorage).
// Bản ghi chuẩn: {id, ten, y, m, d (dương lịch), h, mi, cx (biết đúng phút), gioi: "nam"|"nu", kd (kinh độ, 0 là chưa chọn),
//   kg (không rõ giờ), lich: "duong"|"am", am: {d, m, y, nhuan} hoặc null, luc}
(function () {
  var DS = "ml.laso", DANG = "ml.dang", TOI_DA = 50;
  function doc(k, mac) { try { var v = JSON.parse(localStorage.getItem(k) || "null"); return v === null ? mac : v; } catch (e) { return mac; } }
  function viet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function khoa(x) { return [x.y, x.m, x.d, x.kg ? "x" : x.h, !x.kg && x.cx ? x.mi : "", x.gioi].join("-"); }

  // Đổi từ giờ đại diện khi chỉ biết canh giờ.
  function giuaCanh(c) { return c === 0 || c === 23 ? { h: c, mi: 30 } : { h: c + 1, mi: 0 }; }
  function canhCua(h) { return h === 23 ? 23 : h === 0 ? 0 : h % 2 ? h : h - 1; }

  function duongTu(lich, d, m, y, nhuan) {
    if (lich !== "am") return { y: +y, m: +m, d: +d };
    var s = window.BT && BT.lich && BT.lich.lunar2Solar(+d, +m, +y, nhuan ? 1 : 0, 7);
    return s ? { y: s.y, m: s.m, d: s.d } : null;
  }

  // Trang Tử Vi: {ten, lich, ngay, thang, nam, nhuan, gio (mốc canh), gioi, gioChinh "hh:mm", kinhDo}
  function tuTuVi(f) {
    var s = duongTu(f.lich, f.ngay, f.thang, f.nam, f.nhuan); if (!s) return null;
    var cx = !!f.gioChinh, hm = cx ? f.gioChinh.split(":") : null;
    var g = cx ? { h: +hm[0], mi: +hm[1] } : giuaCanh(+f.gio);
    return { ten: f.ten || "", y: s.y, m: s.m, d: s.d, h: g.h, mi: g.mi, cx: cx, gioi: f.gioi, kd: +f.kinhDo || 0, kg: f.gio === "" || f.gio === undefined,
      lich: f.lich === "am" ? "am" : "duong", am: f.lich === "am" ? { d: +f.ngay, m: +f.thang, y: +f.nam, nhuan: !!f.nhuan } : null };
  }
  function sangTuVi(x) {
    var am = x.lich === "am" && x.am;
    var p = function (n) { return (n < 10 ? "0" : "") + n; };
    return { id: x.id, ten: x.ten || "", lich: am ? "am" : "duong", ngay: String(am ? x.am.d : x.d), thang: String(am ? x.am.m : x.m), nam: String(am ? x.am.y : x.y),
      nhuan: !!(am && x.am.nhuan), gio: x.kg ? "" : String(am && x.h === 23 ? 0 : canhCua(x.h)), gioi: x.gioi, gioChinh: !x.kg && x.cx ? p(x.h) + ":" + p(x.mi) : "", kinhDo: x.kd ? String(x.kd) : "", luc: x.luc };
  }

  // Trang Bát Tự: đối số của BT.ls.lapLaSo
  function tuBatTu(i) {
    return { ten: i.ten || "", y: +i.y, m: +i.m, d: +i.d, h: +i.h || 0, mi: +i.mi || 0, cx: true, gioi: i.gioiTinh, kd: +i.kinhDo || 0, kg: !!i.khongGio,
      lich: "duong", am: null, bt: { tz: i.tz, tyMuon: i.tyMuon, gioMatTroi: !!i.gioMatTroi } };
  }
  function sangBatTu(x) {
    var b = x.bt || {};
    return { ten: x.ten || "", gioiTinh: x.gioi, y: x.y, m: x.m, d: x.d, h: x.kg ? 12 : x.h, mi: x.kg ? 0 : x.mi, tz: b.tz === undefined ? 7 : b.tz,
      khongGio: !!x.kg, gioMatTroi: !!b.gioMatTroi, kinhDo: x.kd || 105.8, tyMuon: b.tyMuon || "sau", lichNhap: "duong" };
  }

  // Gộp bản mới vào bản cũ cùng khóa, giữ các trường trang kia đã ghi.
  function gop(cu, moi) {
    var r = {}, k;
    for (k in cu) r[k] = cu[k];
    for (k in moi) if (moi[k] !== undefined && !(k === "kd" && !moi[k]) && !(k === "ten" && !moi[k])) r[k] = moi[k];
    if (moi.lich === "duong" && cu && cu.lich === "am") { r.lich = "am"; r.am = cu.am; }
    return r;
  }
  function chuyenCu() {
    if (doc(DS, null) !== null) return;
    var ra = [], them = function (x) { if (x && x.d && x.m && x.y && !ra.some(function (y) { return khoa(y) === khoa(x); })) { x.id = x.id || "l" + Date.now().toString(36) + ra.length; ra.push(x); } };
    doc("tuvi.dsla", []).forEach(function (f) { var x = tuTuVi(f); if (x) { x.luc = f.luc; them(x); } });
    doc("battu.laso.v1", []).forEach(function (e) { if (e && e.input) them(tuBatTu(e.input)); });
    viet(DS, ra.slice(0, TOI_DA));
  }
  function ds() { chuyenCu(); return doc(DS, []); }
  // Thay toàn bộ danh sách; mỗi bản được gộp với bản cũ cùng khóa.
  function ghi(a) {
    var cu = ds(), thay = {};
    var ra = a.filter(Boolean).map(function (x, i) {
      var c = cu.filter(function (y) { return khoa(y) === khoa(x); })[0], r = gop(c || {}, x);
      r.id = (c && c.id) || x.id || "l" + Date.now().toString(36) + i;
      return r;
    }).filter(function (x) { var k = khoa(x); if (thay[k]) return false; thay[k] = 1; return true; });
    return viet(DS, ra.slice(0, TOI_DA));
  }

  function tham(x) {
    var p = ["d=" + x.d, "m=" + x.m, "y=" + x.y];
    if (x.kg) p.push("kg=1"); else { p.push("h=" + x.h); if (x.cx) p.push("mi=" + x.mi); }
    p.push("g=" + x.gioi);
    if (x.kd) p.push("kd=" + x.kd);
    return "?" + p.join("&");
  }
  // Đọc lá số từ đường dẫn; trả null nếu thiếu hoặc sai. Tên không đi theo đường dẫn.
  function tuDuongDan(chuoi) {
    var q = new URLSearchParams(chuoi), so = function (k, a, b) { var v = q.get(k); if (v === null || v === "") return null; v = +v; return v >= a && v <= b && v % 1 === 0 ? v : null; };
    var d = so("d", 1, 31), m = so("m", 1, 12), y = so("y", 1900, 2100), g = q.get("g");
    if (d === null || m === null || y === null || (g !== "nam" && g !== "nu")) return null;
    var t = new Date(Date.UTC(y, m - 1, d));
    if (t.getUTCMonth() !== m - 1) return null;
    var h = so("h", 0, 23), mi = so("mi", 0, 59), kd = +q.get("kd") || 0;
    var kg = q.get("kg") === "1" || h === null;
    var gc = h !== null && mi === null ? giuaCanh(canhCua(h)) : { h: h, mi: mi };
    return { ten: "", y: y, m: m, d: d, h: kg ? 12 : gc.h, mi: kg ? 0 : gc.mi, cx: !kg && mi !== null, gioi: g, kd: kd >= 100 && kd <= 112 ? kd : 0, kg: kg, lich: "duong", am: null };
  }
  function datDang(x) { if (x) viet(DANG, x); }
  function dang() { return doc(DANG, null); }
  function baoLinkSai() {
    if (!window.document || !document.body || document.getElementById("ml-link-sai")) return;
    var b = document.createElement("button");
    b.id = "ml-link-sai"; b.type = "button"; b.setAttribute("role", "alert");
    b.textContent = "Đường dẫn lá số này không đúng (ngày sinh không có thật hoặc thiếu thông tin). Bấm để đóng.";
    b.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:999;padding:12px;border:1px solid #b93a2c;border-radius:10px;background:#fff4f2;color:#8a2418;font:inherit";
    b.onclick = function () { b.remove(); };
    document.body.appendChild(b);
  }
  // Lá số cần mở khi vào trang: ưu tiên đường dẫn, sau đó là lá số đang xem.
  function moDau() {
    var u = window.location ? tuDuongDan(window.location.search) : null;
    if (u) { datDang(u); return u; }
    if (window.location && /[?&]y=/.test(window.location.search || "")) baoLinkSai();
    return dang();
  }
  function lienKet() { var x = dang(); return x ? window.location.origin + window.location.pathname + tham(x) : ""; }

  window.MLStore = { khoa: khoa, ds: ds, ghi: ghi, dang: dang, datDang: datDang, moDau: moDau, lienKet: lienKet, tham: tham, tuDuongDan: tuDuongDan, tuTuVi: tuTuVi, sangTuVi: sangTuVi, tuBatTu: tuBatTu, sangBatTu: sangBatTu };
})();
