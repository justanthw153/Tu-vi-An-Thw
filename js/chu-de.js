/* Gom các cung đã an thành 10 thẻ chủ đề đời sống và một Hồ sơ nhanh.
   Chỉ sắp xếp lại lời luận đã có (tong-cung, luan-tonghop, luan-van, luan-nhhx); không thêm lý thuyết. */
window.TV = window.TV || {};
(function (TV) {
  var LV = {
    "Mệnh": "con người bạn", "Phụ Mẫu": "cha mẹ, người trên", "Phúc Đức": "đời sống tinh thần", "Điền Trạch": "nhà cửa, chỗ ở", "Quan Lộc": "công việc",
    "Nô Bộc": "bạn bè, người cộng tác", "Thiên Di": "ra ngoài, môi trường mới", "Tật Ách": "sức khỏe, cách qua khó khăn", "Tài Bạch": "tiền bạc",
    "Tử Tức": "con cái, người dưới", "Phu Thê": "tình cảm, hôn nhân", "Huynh Đệ": "anh em, người sát cạnh"
  };
  var SAO_TEN = "Hóa (?:Lộc|Quyền|Khoa|Kỵ)|Thiên Khôi|Thiên Việt|Tả Phù|Hữu Bật|Văn Xương|Văn Khúc|Lộc Tồn|Thiên Mã|Kình Dương|Đà La|Hỏa Tinh|Linh Tinh|Địa Không|Địa Kiếp";
  var SAT = ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp"];
  // Việc phòng ngừa theo từng sát tinh và Hóa Kỵ, rút từ câu cảnh báo tương ứng trong tong-cung.js.
  var PHONG = {
    "Kình Dương": "Lời nói: chờ nguội rồi mới phản hồi, tránh đối đầu trực diện.",
    "Đà La": "Giấy tờ, tiến độ: đặt hạn chót rõ và chừa thời gian dự phòng.",
    "Hỏa Tinh": "Đi lại, thao tác: đừng làm vội khi đang nóng.",
    "Linh Tinh": "Tinh thần: viết nỗi lo ra và hỏi lại cho rõ, đừng nghĩ một mình.",
    "Địa Không": "Kế hoạch: luôn có phương án dự phòng.",
    "Địa Kiếp": "Tiền bạc: đặt mức dừng trước, đừng cố theo quá đà.",
    "Hóa Kỵ": "Giấy tờ, lời hứa: đọc kỹ và kiểm tra lại trước khi ký hay nhận lời."
  };
  var LUU_Y_KHOE = "Đây là luận để đối chiếu, thực tế quan trọng hơn: có dấu hiệu bất thường hãy đi khám.";

  function hoa(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ""; }
  function chu(x) { return Array.isArray(x) ? x[0] : x || ""; }

  // Bỏ tên sao, tên cung ở đầu câu để mức Cơ bản đọc như lời nói thường. Căn cứ nằm ở cuối thẻ.
  function thuongNgay(s) {
    s = String(chu(s) || "");
    s = s.replace(/^Mượn cung đối, /, "")
      .replace(/^Được cung [^:]+ đỡ thêm: /, "")
      .replace(/^Cung [^:]+ chiếu về: /, "")
      .replace(/^Cung này có [^.]+\. /, "")
      .replace(/^Những gì đang đỡ cho bạn ở đây: /, "")
      .replace(new RegExp("(^|[.;] )(?:Có )?(?:" + SAO_TEN + "): (.)", "g"), function (_, truoc, dau) { return truoc + dau.toUpperCase(); })
      .replace(/^[Mm]ảng này dễ/, "Dễ")
      .replace(/^(?:Tuần, Triệt|Tuần|Triệt) giảm bớt phần bất lợi của sao hãm/, "Phần bất lợi được giảm bớt")
      .replace(/^(?:Tuần, Triệt|Tuần|Triệt): /, "")
      .replace(/^[^:]*hãm: /, "")
      .replace(/^[^:]{2,30} ở (Mệnh|Phụ Mẫu|Phúc Đức|Điền Trạch|Quan Lộc|Nô Bộc|Thiên Di|Tật Ách|Tài Bạch|Tử Tức|Phu Thê|Huynh Đệ): /,
        function (_, c) { return "Về " + LV[c] + ": "; })
      .replace(/sao không mất năng lực mà chỉ không ổn định/i, "điểm này không mất đi nhưng chưa ổn định")
      .replace(/^Theo luận,\s*/, "")
      .replace(/^người có .{1,40}? (?:thường )/, "bạn thường ");
    return hoa(s);
  }
  function cham(s) { return s && !/[.!?…]$/.test(s) ? s + "." : s; }
  function noi() {
    var ra = [];
    Array.prototype.forEach.call(arguments, function (s) { s = cham(thuongNgay(s)); if (s && ra.indexOf(s) < 0) ra.push(s); });
    return ra.join(" ");
  }
  function duyNhat(ds, toiDa) {
    var ra = [];
    ds.forEach(function (s) { s = cham(thuongNgay(s)); if (s && ra.indexOf(s) < 0 && ra.length < toiDa) ra.push(s); });
    return ra;
  }

  function chiSo(la, ten) { for (var i = 0; i < 12; i++) if (la.cung[i].ten === ten) return i; return 0; }
  // Mã quy tắc và nhãn nguồn nằm lại trong dữ liệu để truy, không đưa ra cho người xem.
  var MA = /^(?:[A-ZĐ][A-ZĐ0-9]*-)+\d+$/;
  function boMa(s) {
    return String(s).replace(/ ?\(([^()<>]*)\)/g, function (ca, trong) {
      var phan = trong.split(/[;,]/).map(function (x) { return x.trim(); }), con = phan.filter(function (x) { return !MA.test(x); });
      return con.length === phan.length ? ca : con.length ? " (" + con.join(", ") + ")" : "";
    });
  }
  function boSuyRa(s) { return String(s || "").split(";").map(function (x) { return x.trim(); }).filter(function (x) { return x && x.indexOf("Mình suy ra") < 0; }).join("; "); }

  function canCuCung(la, i) {
    var c = la.cung[i], hoaTinh = TV.TU_HOA[la.raw.can], ds = c.sao.map(function (s) { return s.ten + (s.doSang ? " (" + s.doSang + ")" : ""); });
    if (!ds.length) ds.push("vô chính diệu");
    var co = c.sao.concat(c.phu).map(function (s) { return s.ten; });
    ["Lộc", "Quyền", "Khoa", "Kỵ"].forEach(function (h, k) { if (co.indexOf(hoaTinh[k]) >= 0) ds.push("Hóa " + h); });
    c.phu.forEach(function (p) { if (SAT.indexOf(p.ten) >= 0 || p.ten === "Lộc Tồn") ds.push(p.ten); });
    if (c.tuan) ds.push("Tuần");
    if (c.triet) ds.push("Triệt");
    return c.ten + ": " + ds.join(", ");
  }

  // Lấy lời luận riêng theo cung từ các mô-đun luận (luan-quan, luan-tai, luan-phu, luan-tat, luan-menh, luan-than, luan-cung).
  var TIEU_CUC = /\b(dễ|hay) (lo|nóng|bực|giận|ôm|mệt|hao|bị|cãi|nản|căng|sa|nghĩ nhiều|ấm ức)|khó |không (ổn|thuận|bền|cố định)|xa cách|bất đồng|ấm ức|rắc rối|thiệt|hao |tán|lo lắng|áp lực|bấp bênh|nặng nề|ngại|tránh/i;
  function docCung(la, ten, tuoi) {
    var p = null;
    try {
      if (ten === "Mệnh") p = TV.luanMenh(la, tuoi);
      else if (ten === "Tật Ách") p = TV.luanTat(la, tuoi);
      else if (ten === "Quan Lộc") p = TV.luanQuan(la);
      else if (ten === "Tài Bạch") p = TV.luanTai(la);
      else if (ten === "Phu Thê") p = TV.luanPhu(la);
      else p = TV.luanCung(ten, la);
    } catch (e) { p = null; }
    var kq = [], nen = [], ghi = [];
    if (p) {
      var nguon = p.sao && p.sao.length && p.sao[0].ketQua ? p.sao : [p];
      nguon.forEach(function (s) {
        (s.ketQua || []).forEach(function (x) { kq.push(chu(x)); });
        (s.nenLam || []).forEach(function (x) { nen.push(chu(x)); });
        (s.ghi || []).forEach(function (x) { ghi.push(chu(x)); });
      });
    }
    var sach = function (a) { return a.filter(function (s) { return s && !/chưa có trong bài giảng|Phần riêng cho|Sao [^.]{2,20} ở đây:/.test(s); }); };
    kq = sach(kq); nen = sach(nen); ghi = sach(ghi);
    return {
      kq: kq, nen: nen, ghi: ghi,
      tich: kq.filter(function (s) { return !TIEU_CUC.test(s); }), tieu: kq.filter(function (s) { return TIEU_CUC.test(s); })
    };
  }

  // Hồ sơ nhanh 30 giây: lấy từ bộ sao, Mệnh và Thân, cung Quan Lộc
  function hoSo(la) {
    var d = TV.luanTongHop(la), q = docCung(la, "Quan Lộc"), m = docCung(la, "Mệnh");
    var bo = d.bo && d.bo.ten ? d.bo : null;
    var ra = [
      ["Tính cách cốt lõi", noi(bo ? bo.la : m.kq[0])],
      ["Khí chất nổi bật", noi(d.menhThan && d.menhThan[0] ? d.menhThan[0] : m.kq[1])],
      ["Hướng phát triển chính", noi(bo ? bo.manh : q.kq[0], q.kq[0] === (bo && bo.manh && bo.manh[0]) ? "" : q.kq[0])]
    ];
    var vuong = bo ? bo.vuong : (m.tieu[0] ? [m.tieu[0]] : null);
    if (vuong) ra.push(["Điều dễ vướng", noi(vuong)]);
    return ra;
  }

  function chuDe(la, van, nangCao) {
    var idx = function (t) { return chiSo(la, t); };
    var iThan = TV.CHI.indexOf(la.than);
    var tuoi = van && van.tuoi || 25;
    var P = {}, R = {}, used = {};
    ["Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Thiên Di", "Tật Ách", "Tài Bạch", "Phu Thê", "Nô Bộc"].forEach(function (t) { P[t] = docCung(la, t, tuoi); R[t] = TV.tongCung(la, idx(t)); });
    var d = TV.luanTongHop(la);
    var deY = d.deY.map(function (x) { return x[0]; });
    var hutNB = R["Nô Bộc"].maNguon.indexOf("QS-01") >= 0;
    // Lời riêng của cung trước; chưa có thì dùng bản chung theo sao.
    var dung = function (s) { if (!s || used[s]) return ""; used[s] = 1; return s; };
    var rieng = function (t, loai) { var ds = P[t][loai] || []; for (var j = 0; j < ds.length; j++) if (!used[ds[j]]) return dung(ds[j]); return ""; };
    var cc = function () {
      var ds = [];
      Array.prototype.forEach.call(arguments, function (i) { var s = canCuCung(la, i); if (ds.indexOf(s) < 0) ds.push(s); });
      return ds;
    };
    var the = [];
    var CUNG_THE = { "ngoai-hinh": "Mệnh", "tinh-cach": "Mệnh", "su-nghiep": "Quan Lộc", "tien-tai": "Tài Bạch", "nha-dat": "Điền Trạch", "tinh-duyen": "Phu Thê", "suc-khoe": "Tật Ách", "van-han": "Mệnh", "rui-ro": "Mệnh", "tong-ket": "Mệnh" };
    var trong = function (x) { return !x || (Array.isArray(x) && !x.length); };
    var them = function (id, ten, dacDiem, coHoi, luuY, canCu, lien) {
      var g = R[CUNG_THE[id]] || R["Mệnh"], thay = function (x, ...ds) { if (!trong(x)) return x; for (var j = 0; j < ds.length; j++) if (ds[j]) return noi(ds[j]); return "Mục này chưa có dữ kiện riêng cho lá số của bạn trong bài giảng."; };
      dacDiem = thay(dacDiem, g.manh[0], g.manh[1]); coHoi = thay(coHoi, g.manh[1], g.manh[0], g.goiY); luuY = thay(luuY, g.than[0], g.goiY, g.canTranh && g.canTranh[0]);
      the.push({ id: id, ten: ten, dacDiem: dacDiem, coHoi: coHoi, luuY: luuY, canCu: canCu, lienKet: lien || [] }); };
    var lk = function (t) { return TV.lienKet ? TV.lienKet(la, idx(t), !!nangCao) : []; };

    // 1. Ngoại hình: lấy từ bài giảng (tải sau); chưa có thì nói rõ, không tự bịa.
    var nh = TV.nhNgoaiHinh ? TV.nhNgoaiHinh(la, false) : null;
    var nhM = nh && nh.filter(function (x) { return x.cung === "Mệnh"; })[0], nhT = nh && nh.filter(function (x) { return x.cung === "Thân"; })[0];
    var cauNH = function (x, k) { return x && x.e.y[k] ? x.e.y[k] : ""; };
    var cho = nh ? "Bài giảng chưa có mục ngoại hình riêng cho lá số này." : "Đang tải phần ngoại hình…";
    them("ngoai-hinh", "Đặc điểm & Ngoại hình",
      noi(cauNH(nhM, 0)) || cho,
      noi(cauNH(nhM, 1), cauNH(nhT, 0)) || noi(dung(R["Mệnh"].manh[0])),
      noi(hutNB ? dung(R["Nô Bộc"].manh[0]) : "", "Vóc dáng còn phụ thuộc di truyền, nếp sống và sức khỏe; hãy xem đây là nét để đối chiếu"),
      cc(idx("Mệnh"), iThan, idx("Phụ Mẫu")).concat("Bản mệnh " + la.banMenh.ten), []);

    var mau = mauNguoi(la);
    them("tinh-cach", "Tính cách & Nội tâm",
      noi(rieng("Mệnh", "kq", 0), rieng("Phúc Đức", "kq", 0)) + (mau ? " " + mau.dac : ""),
      noi(rieng("Mệnh", "tich", 0) || dung(R["Mệnh"].manh[0]), rieng("Phúc Đức", "tich", 0) || dung(R["Phúc Đức"].manh[0])),
      noi(rieng("Mệnh", "tieu", 0) || dung(R["Mệnh"].than[0]), rieng("Tật Ách", "tieu", 0), rieng("Mệnh", "nen", 0)) + (mau ? " " + mau.yeu : ""),
      cc(idx("Mệnh"), idx("Phúc Đức"), idx("Tật Ách")).concat(baVong(la, idx("Mệnh")).map(function (x) { return "Ba vòng sao ở Mệnh: " + x; })).concat(mau ? ["Vòng Thái Tuế: " + mau.sao + " ở Mệnh, mẫu " + mau.ten + " (nguồn Nam Việt, chưa có trong bài giảng chính)"] : []), lk("Mệnh"));

    them("su-nghiep", "Sự nghiệp & Hướng phát triển",
      noi(rieng("Quan Lộc", "kq", 0)),
      noi(rieng("Quan Lộc", "tich", 1) || rieng("Quan Lộc", "kq", 1), rieng("Thiên Di", "tich", 0) || dung(R["Thiên Di"].manh[0])),
      noi(rieng("Quan Lộc", "tieu", 0) || dung(R["Quan Lộc"].than[0]), rieng("Quan Lộc", "nen", 0) || dung(R["Quan Lộc"].goiY)),
      cc(idx("Quan Lộc"), idx("Mệnh"), iThan, idx("Thiên Di")), lk("Quan Lộc"));

    var coHao = la.cung[idx("Tài Bạch")].phu.some(function (p) { return /^(Địa Không|Địa Kiếp|Đại Hao|Tiểu Hao)$/.test(p.ten); });
    them("tien-tai", "Tiền tài & Vật chất",
      noi(rieng("Tài Bạch", "kq", 0)),
      noi(rieng("Tài Bạch", "tich", 1) || rieng("Tài Bạch", "kq", 1), rieng("Phúc Đức", "tich", 0)),
      noi(rieng("Tài Bạch", "tieu", 0) || dung(R["Tài Bạch"].than[0]), coHao ? "Có dấu hiệu dễ hao: đặt mức dừng cho các khoản chi và cho vay" : "", rieng("Tài Bạch", "nen", 0) || dung(R["Tài Bạch"].goiY)),
      cc(idx("Tài Bạch"), idx("Phúc Đức"), idx("Mệnh")), lk("Tài Bạch"));

    them("nha-dat", "Đất đai & Tài sản tích lũy",
      noi(rieng("Điền Trạch", "kq", 0)), noi(rieng("Điền Trạch", "tich", 1) || dung(R["Điền Trạch"].manh[0]), rieng("Tài Bạch", "tich", 0)),
      noi(rieng("Điền Trạch", "tieu", 0) || dung(R["Điền Trạch"].than[0]), rieng("Điền Trạch", "nen", 0) || dung(R["Điền Trạch"].goiY)),
      cc(idx("Điền Trạch"), idx("Tài Bạch"), idx("Phúc Đức")), lk("Điền Trạch"));

    them("tinh-duyen", "Tình duyên & Hôn nhân",
      noi(rieng("Phu Thê", "kq", 0)), noi(rieng("Phu Thê", "tich", 1) || dung(R["Phu Thê"].manh[0]), rieng("Phúc Đức", "tich", 0)),
      noi(rieng("Phu Thê", "tieu", 0) || dung(R["Phu Thê"].than[0]), rieng("Phu Thê", "nen", 0) || dung(R["Phu Thê"].goiY)),
      cc(idx("Phu Thê"), idx("Phúc Đức"), idx("Mệnh"), iThan), lk("Phu Thê"));

    var sk = TV.nhSucKhoe ? TV.nhSucKhoe(la, idx("Tật Ách"), false).concat(TV.nhSucKhoe(la, idx("Mệnh"), false)) : [];
    var deYKhoe = sk.map(function (e) { return e.t.replace(/^[^:]*:\s*/, ""); }).filter(function (x, i, a) { return a.indexOf(x) === i; }).slice(0, 2);
    them("suc-khoe", "Bệnh tật & Sức khỏe",
      noi(rieng("Tật Ách", "kq", 0)) + (deYKhoe.length ? " Nên để ý: " + deYKhoe.join("; ") + "." : ""),
      noi(rieng("Tật Ách", "tich", 1) || dung(R["Tật Ách"].manh[0]), dung(R["Tật Ách"].goiY)),
      noi(sk[0] && sk[0].u ? sk[0].u : rieng("Tật Ách", "nen", 0) || dung(R["Mệnh"].than[0])) + " " + LUU_Y_KHOE, cc(idx("Tật Ách"), idx("Mệnh")), lk("Tật Ách"));

    var kq = van && TV.luanVan ? TV.luanVan(la, van) : null;
    var vDac = "Năm này trước năm sinh nên chưa có vận.", vCo = "", vLuu = "", vCC = [];
    if (kq && !kq.truocSinh) {
      var dv = kq.daiVan, ln = kq.luuNien;
      vDac = (dv ? "Chặng " + dv.tuTuoi + "–" + dv.denTuoi + " tuổi (" + dv.tuNam + "–" + dv.denNam + ") xoay quanh " + LV[dv.ten] + ". " : "Chưa vào đại vận. ") + noi(kq.tieuVan.cau[0]);
      vCo = noi(dv && dv.tua && dv.tua[0], ln && ln.ketQua && ln.ketQua[0]) || noi(kq.tieuVan.them && kq.tieuVan.them[0]);
      vLuu = noi(ln && ln.anToan && ln.anToan[0], dv && dv.ghi && dv.ghi[0]) || "Giữ nhịp đều, việc lớn thì kiểm tra hai lần.";
      vCC = cc(van.cungTieuVan).concat(dv ? canCuCung(la, van.cungDaiVan) : [], ln ? canCuCung(la, van.luuNien) : []);
    }
    var lienVan = [];
    if (kq && !kq.truocSinh && kq.daiVan && TV.chieuGiap) lienVan.push({ nhan: "Cung chiếu của đại vận", y: TV.chieuGiap(la, van.cungDaiVan).slice(0, 1) });
    them("van-han", "Vận hạn: đại vận & năm " + (kq ? kq.nam : ""), vDac, vCo || "Năm này chưa có điểm tựa riêng trong phần luận.", vLuu, vCC, lienVan);

    // 9. Rủi ro: sát tinh, Hóa Kỵ, Tuần, Triệt ở tam phương tứ chính của Mệnh và ở Tài, Điền.
    var iM = idx("Mệnh"), vung = [iM, (iM + 4) % 12, (iM + 8) % 12, (iM + 6) % 12, idx("Điền Trạch")];
    var kyTen = TV.TU_HOA[la.raw.can][3], viec = [], ccRui = [], chan = [];
    la.cung.forEach(function (c, i) {
      var coKy = c.sao.concat(c.phu).some(function (s) { return s.ten === kyTen; });
      if (vung.indexOf(i) < 0 && !coKy) return;
      var thay = c.phu.map(function (p) { return p.ten; }).filter(function (t) { return SAT.indexOf(t) >= 0; });
      if (coKy) thay.push("Hóa Kỵ");
      thay.forEach(function (t) { if (viec.indexOf(PHONG[t]) < 0) viec.push(PHONG[t]); });
      if (c.tuan || c.triet) chan.push(LV[c.ten]);
      if (thay.length || c.tuan || c.triet) ccRui.push(canCuCung(la, i));
    });
    if (hutNB) viec.push(cham(dung(R["Nô Bộc"].than[0])) + " " + dung(R["Nô Bộc"].goiY));
    var lienRui = TV.chieuGiap ? [{ nhan: "Cung chiếu và cung giáp của Mệnh", y: TV.chieuGiap(la, iM) }] : [];
    them("rui-ro", "Hướng cần để ý (rủi ro)",
      noi(deY[0]) || "Không thấy điểm vấp nổi trội.",
      chan.length ? "Mảng " + chan.join("; ") + ": việc dễ chậm lúc đầu, kiên nhẫn thì gỡ được." : "Nhận ra sớm điểm yếu thì phòng được phần lớn.",
      viec.length ? viec : ["Giữ thói quen kiểm tra lại trước khi quyết việc lớn."], ccRui, lienRui);

    // Cách dụng người: ghép từ Quan Lộc, Thiên Di và mẫu người vòng Thái Tuế. Đây là cách ứng dụng của app, không phải một bài giảng riêng.
    them("dung-nguoi", "Cách dụng người",
      noi(rieng("Quan Lộc", "tich", 0) || dung(R["Quan Lộc"].manh[0]), dung(R["Thiên Di"].manh[0])),
      mau ? mau.giao : noi(dung(R["Quan Lộc"].goiY)),
      (mau ? mau.qua + " " : "") + "Đây là cách ghép của ứng dụng từ các ý đã có nguồn, chưa có bài giảng riêng về dụng người; chỉ dùng để gợi ý.",
      cc(idx("Quan Lộc"), idx("Thiên Di")).concat(mau ? ["Mẫu người vòng Thái Tuế: " + mau.ten] : []), []);

    them("tong-ket", "Tổng kết & Lời khuyên hành động",
      noi(dung(R["Mệnh"].goiY)),
      duyNhat([P["Mệnh"].tich[0], P["Quan Lộc"].tich[0], P["Tài Bạch"].tich[0], dung(R["Mệnh"].manh[0]), dung(R["Phúc Đức"].manh[0])], 3),
      duyNhat(deY.concat(P["Mệnh"].tieu, P["Tài Bạch"].tieu, P["Quan Lộc"].tieu, R["Mệnh"].than), 3),
      cc(idx("Mệnh"), idx("Quan Lộc"), idx("Tài Bạch")), []);
    return the;
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function y(x) { return Array.isArray(x) ? "<ul>" + x.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" : "<p>" + esc(x) + "</p>"; }
  // moSan: các id thẻ đang mở, để đổi năm xem không bị đóng lại.
  function lienKet(ds, nangCao) {
    if (!ds || !ds.length) return "";
    return '<details class="cd-lk"><summary>Các cung và sao liên kết với nhau</summary>' + ds.map(function (g) { return "<h6>" + esc(g.nhan) + "</h6>" + y(g.y); }).join("") + "</details>";
  }
  // Ngoại hình theo từng nét. Cơ bản giấu mã nguồn trong ngoặc; Nâng cao giữ.
  function bangNH(la, nangCao) {
    if (!TV.ngoaiHinh) return "";
    return '<dl class="nh-bang">' + TV.ngoaiHinh(la).map(function (m) {
      var y = m.y.map(function (s) { return nangCao ? s : s.replace(/\s*\([^()]*\b[A-Z0-9]{1,4}-[^()]*\)/g, ""); });
      return y.length ? "<dt>" + m.ten + "</dt><dd>" + y.map(esc).join("<br>") + "</dd>" : "";
    }).join("") + '</dl><p class="ghi-nho">Là xu hướng theo lá số để đối chiếu; vóc dáng, làn da còn phụ thuộc di truyền, nếp sống và sức khỏe. Chỗ hai sao tả khác nhau thì xem nét nào đúng với bạn hơn.</p>';
  }
  function htmlChuDe(la, van, nangCao, moSan, boSung) {
    return boMa(chuDe(la, van, nangCao).map(function (t, k) {
      var nhan = t.id === "tong-ket" ? ["Việc làm trước", "3 việc nên phát huy", "3 việc nên tiết chế"] : t.id === "dung-nguoi" ? ["Môi trường và vai trò hợp", "Cách giao việc, phản hồi", "Dấu hiệu quá tải"] : ["Đặc điểm chính", "Cơ hội / Điểm mạnh", "Lưu ý thực tế"];
      return '<details class="cd-the" data-cd="' + t.id + '"' + (moSan && moSan.indexOf(t.id) >= 0 ? " open" : "") + "><summary><span>" + (k + 1) + "</span>" + esc(t.ten) + "</summary>" +
        '<div class="cd-noi">' + (t.id === "ngoai-hinh" ? bangNH(la, nangCao) : "") + "<h5>" + nhan[0] + "</h5>" + y(t.dacDiem) + "<h5>" + nhan[1] + "</h5>" + y(t.coHoi) + "<h5>" + nhan[2] + "</h5>" + y(t.luuY) + ((boSung && boSung[t.id]) || "") + lienKet(t.lienKet, nangCao) +
        '<p class="cd-ph" data-ph="' + t.id + '"><span>Đoạn này có đúng với bạn không?</span><button type="button" data-v="dung">Đúng</button><button type="button" data-v="sai">Chưa đúng</button></p>' +
        '<details class="cd-cc"' + (nangCao ? " open" : "") + "><summary>Xem căn cứ sao</summary>" + t.canCu.map(function (s) { return '<span class="cd-nhan">' + esc(s) + "</span>"; }).join("") + "</details></div></details>";
    }).join(""));
  }
  // Cách đặc biệt: Cơ bản chỉ nêu tối đa 3 cách nổi bật; Nâng cao nêu đủ kèm nguồn và căn cứ.
  function htmlCach(la, nangCao) {
    if (!TV.cachDacBiet) return "";
    var ds = TV.cachDacBiet(la), dung = nangCao ? ds : ds.filter(function (x) { return x.muc <= 3; }).slice(0, 3);
    if (!dung.length) return '<div class="ho-so-cach"><h5>Cách đặc biệt</h5><p>Chưa thấy cách nào có tên nổi bật trên lá số này; điều đó không có nghĩa là kém, chỉ là lá số đi theo cách thường.</p></div>';
    return '<div class="ho-so-cach"><h5>Cách đặc biệt' + (nangCao || ds.length <= dung.length ? "" : " (nổi bật, còn " + (ds.length - dung.length) + " cách ở Nâng cao)") + "</h5><ul>" + dung.map(function (x) {
      var muc = function (nhan, v) { return v ? '<p class="cach-muc"><em>' + nhan + ":</em> " + esc(v) + "</p>" : ""; };
      return "<li><b>" + esc(x.ten) + "</b>: " + esc(x.y.join(" ")) + muc("Tốt cho việc gì", x.tot) +
        muc("Giảm lực ra sao trên lá số này", x.giam && x.giam.length ? x.giam.join(" ") : "Không thấy yếu tố làm giảm rõ ở các cung liên quan.") + muc("Lưu ý", x.luu) + (nangCao ? ' <span class="cd-nhan">' + esc(x.nguon) + (boSuyRa(x.canCu) ? "; " + esc(boSuyRa(x.canCu)) : "") + "</span>" : "") + "</li>";
    }).join("") + "</ul></div>";
  }
  function htmlHoSo(la, nangCao) {
    return hoSo(la).map(function (x) { return "<div><h5>" + x[0] + "</h5><p>" + esc(x[1]) + "</p></div>"; }).join("") + htmlCach(la, nangCao);
  }

  TV.docCung = docCung;
  TV.hoSo = hoSo;
  TV.htmlCach = htmlCach;
  // Gộp các mục một sao có lời giống hệt nhau (chỉ khác tên sao), ví dụ năm sao "bộ trí tuệ" ở Mệnh,
  // thành một mục nêu tên cả nhóm. Không đổi dữ liệu gốc, chỉ đổi cách hiển thị.
  function gomMucLap(ds) {
    var ra = [], theoKhoa = {};
    var doi = function (s, ten, moi) {
      var i = s.lastIndexOf(ten);
      return i < 0 ? s : s.slice(0, i) + moi + s.slice(i + ten.length);
    };
    ds.forEach(function (e) {
      if (!e.s || e.s.length !== 1) { ra.push(e); return; }
      var ten = e.s[0], khoa = (e.c || []).join(",") + "|" + (e.l || "") + "|" + (e.k || "") + "|" + (e.u || "") + "|" + e.y.join("||").split(ten).join("#") + "|" + e.t.split(ten).join("#");
      var g = theoKhoa[khoa];
      if (!g) { g = theoKhoa[khoa] = { goc: e, ten: [ten] }; ra.push(g); }
      else if (g.ten.indexOf(ten) < 0) g.ten.push(ten);
    });
    return ra.map(function (x) {
      if (!x.goc || x.ten.length < 2) return x.goc || x;
      var e = x.goc, ten = e.s[0], nhom = x.ten.join(", "), r = {};
      for (var k in e) r[k] = e[k];
      r.t = e.t.replace(ten, nhom);
      r.y = e.y.map(function (s) { return doi(s, ten, nhom); });
      return r;
    });
  }

  // Mẫu người theo vòng Thái Tuế: sao vòng Thái Tuế đóng ở Mệnh cho biết Mệnh thuộc tam hợp nào
  // (bốn tam hợp, bốn mẫu người). Lời lấy từ nguồn Nam Việt (NV-TTU-01..06), không phải bài giảng chính.
  var VONG_TUE = ["Thái Tuế", "Thiếu Dương", "Tang Môn", "Thiếu Âm", "Quan Phù", "Tử Phù", "Tuế Phá", "Long Đức", "Bạch Hổ", "Phúc Đức", "Điếu Khách", "Trực Phù"];
  var MAU_NGUOI = [
    { ten: "Tuế Hổ Phù", dac: "Mẫu người đi thẳng đúng làn: chính trực, có nguyên tắc, coi trọng kỷ luật và làm tròn bổn phận.", yeu: "Khi quá giữ quy tắc thì dễ khép kín, cố chấp, khó thay đổi theo hoàn cảnh mới.", duong: "đi thẳng đúng làn", giao: "Giao việc có quy trình, mục tiêu và thời hạn rõ; ghi nhận sự đáng tin cậy; báo trước khi có thay đổi lớn.", qua: "Cứng nhắc, khép kín, bực khi quy tắc bị phá." },
    { ten: "Dương Tử Phúc (Đào Không Sát)", dac: "Mẫu người tài năng, khôn ngoan, dám cạnh tranh và biết tìm đường tắt; thường thành công sớm, ham được ngưỡng mộ.", yeu: "Dễ lên nhanh rồi xuống nhanh nếu không biết dừng; đi đường lách khi gặp vận khó thì dễ vướng thị phi. Điểm yếu này lại là điểm mạnh của ba mẫu còn lại: kỷ luật, từng trải, nhẫn nhịn.", duong: "tìm đường tắt, tìm kẽ hở", giao: "Giao việc có thử thách và để họ tự chọn cách làm; ghi nhận thành quả; đặt ranh giới rõ về pháp lý và uy tín từ đầu.", qua: "Đi đường lách, ham danh, thiếu điểm dừng." },
    { ten: "Tang Tuế Điếu", dac: "Mẫu người nặng tình, đồng cảm với người ở vị thế thấp hơn, từng trải và dám đổi; lúc bình thường làm cầm chừng, khi bị so sánh hay gặp thất bại mới bung sức.", yeu: "Dễ lan man, làm nhiều việc một lúc, tự ái, tính ăn thua; để tình cảm lẫn vào công việc thì kém chuyên nghiệp.", duong: "rong chơi rồi tăng tốc khi bị vượt", giao: "Nói rõ ý nghĩa của việc và tin tưởng họ; tránh dàn trải nhiều việc một lúc; so sánh nhẹ hoặc ghi nhận đúng lúc để họ bung sức.", qua: "Lan man, tự ái, làm quên ngày đêm rồi nghỉ dài." },
    { ten: "Âm Long Trực", dac: "Mẫu người nhẫn nhịn, kiên trì, ít nói và biết lắng nghe; ẩn mình nhưng vẫn có toan tính riêng, giỏi thu phục lòng người.", yeu: "Đi sau để học kinh nghiệm người đi trước thì ít rủi ro nhưng cũng giảm phần thành công; hay do dự, đa nghi, dễ lỡ cơ hội.", duong: "để người khác đi trước thử đường", giao: "Cho thời gian chuẩn bị và hỏi ý kiến trước khi giao; không thúc ép quyết ngay; khuyến khích họ chốt sớm khi thông tin đã đủ.", qua: "Do dự kéo dài, đa nghi, bỏ lỡ cơ hội." }
  ];
  function mauNguoi(la) {
    var i = 0, k = -1;
    for (var a = 0; a < 12; a++) if (la.cung[a].ten === "Mệnh") i = a;
    la.cung[i].phu.forEach(function (p) { var j = VONG_TUE.indexOf(p.ten); if (j >= 0) k = j; });
    if (k < 0) return null;
    // tam hợp theo thứ tự vòng: 0,4,8 Tuế Hổ Phù; 1,5,9 Dương Tử Phúc; 2,6,10 Tang Tuế Điếu; 3,7,11 Âm Long Trực
    var m = MAU_NGUOI[k % 4];
    return { ten: m.ten, dac: m.dac, yeu: m.yeu, duong: m.duong, giao: m.giao, qua: m.qua, nhom: k % 4, sao: VONG_TUE[k] };
  }
  // Ba vòng sao (tam luân) ở một cung: mỗi vòng trả lời một câu hỏi khác nhau (nguồn: bài giảng B30, K3 buổi 14).
  var VONG_LOC = ["Bác Sĩ", "Lực Sĩ", "Thanh Long", "Tiểu Hao", "Tướng Quân", "Tấu Thư", "Phi Liêm", "Hỉ Thần", "Bệnh Phù", "Đại Hao", "Phục Binh", "Quan Phủ"];
  var Y_LOC = { "Bác Sĩ": "uyên bác, giải quyết việc người khác khó làm", "Lực Sĩ": "nỗ lực, xông xáo", "Thanh Long": "tin mừng", "Tiểu Hao": "đam mê, khả năng chuyển đổi", "Tướng Quân": "uy vũ, đứng ra tổ chức", "Tấu Thư": "được người khác yêu thích, giỏi văn thư trình bày", "Phi Liêm": "nhanh, lao đi", "Hỉ Thần": "duyên, tin vui", "Bệnh Phù": "nhìn ra vấn đề và hay lo", "Đại Hao": "đam mê lớn, dễ thành năng lực buôn bán", "Phục Binh": "biết xung quanh đang cần gì" };
  var Y_SINH = { "Đế Vượng": "nơi tự hào nhất, đã ở đỉnh", "Suy": "cố quá sức nên mệt, hao tâm sức", "Bệnh": "hay lo, thấy nơi này chưa ổn", "Tử": "phớt lờ khía cạnh này, tìm giải pháp ở chỗ khác" };
  function baVong(la, i) {
    var c = la.cung[i], tue = "", loc = "";
    c.phu.forEach(function (p) { if (VONG_TUE.indexOf(p.ten) >= 0) tue = p.ten; if (VONG_LOC.indexOf(p.ten) >= 0 && !loc) loc = p.ten; });
    var s = c.truongSinh;
    var ra = [];
    if (tue) ra.push("Vòng Thái Tuế (thiên thời, cách quản trị và đối nhân xử thế): " + tue + "; bốn góc của vòng ngang giá trị, mỗi góc hợp một loại tình thế");
    if (s) ra.push("Vòng Trường Sinh (mức năng lượng, tâm sức dành cho cung này): " + s + (Y_SINH[s] ? ", " + Y_SINH[s] : ""));
    if (loc) ra.push("Vòng Lộc Tồn (tài lực, tài năng thiên phú, chu trình gieo rồi nhận; không chỉ là tiền): " + loc + (Y_LOC[loc] ? ", " + Y_LOC[loc] : ""));
    return ra;
  }
  TV.baVong = baVong;
  TV.mauNguoi = mauNguoi;
  TV.gomMucLap = gomMucLap;
  TV.hoSoNhanh = hoSo;
  TV.chuDe = chuDe;
  TV.htmlChuDe = htmlChuDe;
  TV.htmlHoSo = htmlHoSo;
})(window.TV);
