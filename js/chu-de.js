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

  // Hồ sơ nhanh 30 giây
  function hoSo(la) {
    var menh = TV.tongCung(la, chiSo(la, "Mệnh")), quan = TV.tongCung(la, chiSo(la, "Quan Lộc"));
    var than = TV.tongCung(la, TV.CHI.indexOf(la.than));
    return [
      ["Tính cách cốt lõi", noi(menh.manh[0])],
      ["Khí chất nổi bật", noi(than.ten === "Mệnh" || than.ten === "Quan Lộc" ? menh.manh[1] : than.manh[0])],
      ["Hướng phát triển chính", noi(quan.manh[0], quan.goiY)]
    ];
  }

  // van: kết quả TV.anVan của năm đang xem
  function chuDe(la, van) {
    var idx = function (t) { return chiSo(la, t); };
    var iThan = TV.CHI.indexOf(la.than);
    var R = {};
    ["Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Thiên Di", "Tật Ách", "Tài Bạch", "Phu Thê", "Nô Bộc"].forEach(function (t) { R[t] = TV.tongCung(la, idx(t)); });
    var than = TV.tongCung(la, iThan), d = TV.luanTongHop(la);
    var deY = d.deY.map(function (x) { return x[0]; });
    var hutNB = R["Nô Bộc"].maNguon.indexOf("QS-01") >= 0;
    var cc = function () {
      var ds = [];
      Array.prototype.forEach.call(arguments, function (i) { var s = canCuCung(la, i); if (ds.indexOf(s) < 0) ds.push(s); });
      return ds;
    };
    var the = [];
    var them = function (id, ten, dacDiem, coHoi, luuY, canCu) { the.push({ id: id, ten: ten, dacDiem: dacDiem, coHoi: coHoi, luuY: luuY, canCu: canCu }); };

    // 1. Ngoại hình: lấy từ bài giảng (tải sau); chưa có thì nói rõ, không tự bịa.
    var nh = TV.nhNgoaiHinh ? TV.nhNgoaiHinh(la, false) : null;
    var nhM = nh && nh.filter(function (x) { return x.cung === "Mệnh"; })[0], nhT = nh && nh.filter(function (x) { return x.cung === "Thân"; })[0];
    var cauNH = function (x, k) { return x && x.e.y[k] ? x.e.y[k] : ""; };
    var cho = nh ? "Bài giảng chưa có mục ngoại hình riêng cho lá số này." : "Đang tải phần ngoại hình…";
    them("ngoai-hinh", "Đặc điểm & Ngoại hình",
      noi(cauNH(nhM, 0)) || cho,
      noi(cauNH(nhM, 1), cauNH(nhT, 0)) || noi(R["Mệnh"].manh[0]),
      noi(hutNB ? R["Nô Bộc"].manh[0] : "", "Vóc dáng còn phụ thuộc di truyền, nếp sống và sức khỏe; hãy xem đây là nét để đối chiếu"),
      cc(idx("Mệnh"), iThan, idx("Phụ Mẫu")).concat("Bản mệnh " + la.banMenh.ten));

    them("tinh-cach", "Tính cách & Nội tâm",
      noi(R["Mệnh"].manh[0], R["Phúc Đức"].manh[0]), noi(R["Mệnh"].manh[1], R["Tật Ách"].manh[0]),
      noi(R["Mệnh"].than[0], R["Phúc Đức"].than[0]), cc(idx("Mệnh"), idx("Phúc Đức"), idx("Tật Ách")));

    them("su-nghiep", "Sự nghiệp & Hướng phát triển",
      noi(R["Quan Lộc"].manh[0]), noi(R["Quan Lộc"].manh[1], R["Thiên Di"].manh[0], than.ten !== "Mệnh" && than.ten !== "Quan Lộc" ? than.manh[0] : ""),
      noi(R["Quan Lộc"].than[0], R["Quan Lộc"].goiY), cc(idx("Quan Lộc"), idx("Mệnh"), iThan, idx("Thiên Di")));

    var coHao = la.cung[idx("Tài Bạch")].phu.some(function (p) { return /^(Địa Không|Địa Kiếp|Đại Hao|Tiểu Hao)$/.test(p.ten); });
    them("tien-tai", "Tiền tài & Vật chất",
      noi(R["Tài Bạch"].manh[0]), noi(R["Tài Bạch"].manh[1], R["Phúc Đức"].manh[0]),
      noi(R["Tài Bạch"].than[0], coHao ? "Có dấu hiệu dễ hao: đặt mức dừng cho các khoản chi và cho vay" : "", R["Tài Bạch"].goiY),
      cc(idx("Tài Bạch"), idx("Phúc Đức"), idx("Mệnh")));

    them("nha-dat", "Đất đai & Tài sản tích lũy",
      noi(R["Điền Trạch"].manh[0]), noi(R["Điền Trạch"].manh[1], R["Tài Bạch"].manh[0]),
      noi(R["Điền Trạch"].than[0], R["Điền Trạch"].goiY), cc(idx("Điền Trạch"), idx("Tài Bạch"), idx("Phúc Đức")));

    them("tinh-duyen", "Tình duyên & Hôn nhân",
      noi(R["Phu Thê"].manh[0]), noi(R["Phu Thê"].manh[1], R["Phúc Đức"].manh[0]),
      noi(R["Phu Thê"].than[0], R["Phu Thê"].goiY), cc(idx("Phu Thê"), idx("Phúc Đức"), idx("Mệnh"), iThan));

    var sk = TV.nhSucKhoe ? TV.nhSucKhoe(la, idx("Tật Ách"), false).concat(TV.nhSucKhoe(la, idx("Mệnh"), false)) : [];
    var deYKhoe = sk.map(function (e) { return e.t.replace(/^[^:]*:\s*/, ""); }).filter(function (x, i, a) { return a.indexOf(x) === i; }).slice(0, 2);
    them("suc-khoe", "Bệnh tật & Sức khỏe",
      deYKhoe.length ? "Nên để ý: " + deYKhoe.join("; ") + "." : noi(R["Tật Ách"].than[0]),
      noi(R["Tật Ách"].manh[0], R["Tật Ách"].goiY),
      noi(sk[0] && sk[0].u ? sk[0].u : R["Mệnh"].than[0]) + " " + LUU_Y_KHOE, cc(idx("Tật Ách"), idx("Mệnh")));

    var kq = van && TV.luanVan ? TV.luanVan(la, van) : null;
    var vDac = "Năm này trước năm sinh nên chưa có vận.", vCo = "", vLuu = "", vCC = [];
    if (kq && !kq.truocSinh) {
      var dv = kq.daiVan, ln = kq.luuNien;
      vDac = (dv ? "Chặng " + dv.tuTuoi + "–" + dv.denTuoi + " tuổi (" + dv.tuNam + "–" + dv.denNam + ") xoay quanh " + LV[dv.ten] + ". " : "Chưa vào đại vận. ") + noi(kq.tieuVan.cau[0]);
      vCo = noi(dv && dv.tua && dv.tua[0], ln && ln.ketQua && ln.ketQua[0]) || noi(kq.tieuVan.them && kq.tieuVan.them[0]);
      vLuu = noi(ln && ln.anToan && ln.anToan[0], dv && dv.ghi && dv.ghi[0]) || "Giữ nhịp đều, việc lớn thì kiểm tra hai lần.";
      vCC = cc(van.cungTieuVan).concat(dv ? canCuCung(la, van.cungDaiVan) : [], ln ? canCuCung(la, van.luuNien) : []);
    }
    them("van-han", "Vận hạn: đại vận & năm " + (kq ? kq.nam : ""), vDac, vCo || "Năm này chưa có điểm tựa riêng trong phần luận.", vLuu, vCC);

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
    if (hutNB) viec.push(cham(R["Nô Bộc"].than[0]) + " " + R["Nô Bộc"].goiY);
    them("rui-ro", "Hướng cần để ý (rủi ro)",
      noi(deY[0]) || "Không thấy điểm vấp nổi trội.",
      chan.length ? "Mảng " + chan.join("; ") + ": việc dễ chậm lúc đầu, kiên nhẫn thì gỡ được." : "Nhận ra sớm điểm yếu thì phòng được phần lớn.",
      viec.length ? viec : ["Giữ thói quen kiểm tra lại trước khi quyết việc lớn."], ccRui);

    them("tong-ket", "Tổng kết & Lời khuyên hành động",
      noi(R["Mệnh"].goiY),
      duyNhat([R["Mệnh"].manh[0], R["Quan Lộc"].manh[0], R["Tài Bạch"].manh[0], R["Mệnh"].manh[1], R["Phúc Đức"].manh[0]], 3),
      duyNhat(deY.concat(R["Mệnh"].than, R["Tài Bạch"].than, R["Quan Lộc"].than), 3),
      cc(idx("Mệnh"), idx("Quan Lộc"), idx("Tài Bạch")));
    return the;
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function y(x) { return Array.isArray(x) ? "<ul>" + x.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" : "<p>" + esc(x) + "</p>"; }
  // moSan: các id thẻ đang mở, để đổi năm xem không bị đóng lại.
  function htmlChuDe(la, van, nangCao, moSan) {
    return chuDe(la, van).map(function (t, k) {
      var nhan = t.id === "tong-ket" ? ["Việc làm trước", "3 việc nên phát huy", "3 việc nên tiết chế"] : ["Đặc điểm chính", "Cơ hội / Điểm mạnh", "Lưu ý thực tế"];
      return '<details class="cd-the" data-cd="' + t.id + '"' + (moSan && moSan.indexOf(t.id) >= 0 ? " open" : "") + "><summary><span>" + (k + 1) + "</span>" + esc(t.ten) + "</summary>" +
        '<div class="cd-noi"><h5>' + nhan[0] + "</h5>" + y(t.dacDiem) + "<h5>" + nhan[1] + "</h5>" + y(t.coHoi) + "<h5>" + nhan[2] + "</h5>" + y(t.luuY) +
        '<details class="cd-cc"' + (nangCao ? " open" : "") + "><summary>Xem căn cứ sao</summary>" + t.canCu.map(function (s) { return '<span class="cd-nhan">' + esc(s) + "</span>"; }).join("") + "</details></div></details>";
    }).join("");
  }
  function htmlHoSo(la) {
    return hoSo(la).map(function (x) { return "<div><h5>" + x[0] + "</h5><p>" + esc(x[1]) + "</p></div>"; }).join("");
  }

  TV.hoSoNhanh = hoSo;
  TV.chuDe = chuDe;
  TV.htmlChuDe = htmlChuDe;
  TV.htmlHoSo = htmlHoSo;
})(window.TV);
