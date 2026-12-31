/* Hỏi nhanh theo chủ đề đời thực: mỗi mục trả lời 3–4 dòng theo sao của chính lá số, kèm tên sao làm dẫn chứng.
   Lời lấy từ các mô-đun luận sẵn có; phần ghép thêm (ngũ hành ra cơ quan, môi trường quanh nhà, ở xa hay gần) theo bản yêu cầu [Tổng hợp] và [Mình suy ra]. */
(function (goc) {
  var TV = goc.TV = goc.TV || {};
  var LV = { "Mệnh": "bản thân", "Phụ Mẫu": "cha mẹ, người trên", "Phúc Đức": "tinh thần, gốc rễ", "Điền Trạch": "nhà cửa", "Quan Lộc": "công việc", "Nô Bộc": "bạn bè, cộng sự",
    "Thiên Di": "ra ngoài, môi trường mới", "Tật Ách": "sức khỏe", "Tài Bạch": "tiền bạc", "Tử Tức": "con cái, người dưới", "Phu Thê": "tình cảm", "Huynh Đệ": "anh chị em" };
  var SAT = ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp"];
  var DO = ["Tả Phù", "Hữu Bật", "Thiên Khôi", "Thiên Việt", "Văn Xương", "Văn Khúc", "Lộc Tồn", "Hóa Lộc", "Hóa Quyền", "Hóa Khoa"];
  var DIEM = { M: 4, V: 3, "Đ": 2, B: 1, H: 0 };
  var CO_QUAN = { "Mộc": "gan, mật, thần kinh", "Hỏa": "tim mạch, mắt, huyết áp", "Thổ": "dạ dày, tiêu hóa", "Kim": "hô hấp, phổi, xương khớp", "Thủy": "thận, nội tiết, lưu thông máu" };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function m12(n) { return ((n % 12) + 12) % 12; }
  function chi(la, t) { for (var i = 0; i < 12; i++) if (la.cung[i].ten === t) return i; return 0; }
  function tatCa(c) { return c.sao.concat(c.phu).map(function (s) { return s.ten; }); }
  function loc(c, ds) { var t = tatCa(c); return ds.filter(function (s) { return t.indexOf(s) >= 0; }); }
  function chinh(la, i) { // vô chính diệu thì mượn cung xung chiếu
    var c = la.cung[i];
    if (c.sao.length) return { sao: c.sao, muon: false };
    return { sao: la.cung[m12(i + 6)].sao, muon: true };
  }
  function dan(la, i, them) {
    var c = la.cung[i], ct = chinh(la, i);
    var ds = ct.sao.map(function (s) { return s.ten + (s.doSang ? " " + s.doSang : ""); });
    if (ct.muon) ds = ["vô chính diệu, mượn " + (ds.join(", ") || "cung đối")];
    ds = ds.concat(them || []);
    if (c.tuan) ds.push("Tuần");
    if (c.triet) ds.push("Triệt");
    return c.ten + ": " + ds.join(", ");
  }
  function cham(s) { s = String(s || "").trim(); return s && !/[.!?…]$/.test(s) ? s + "." : s; }
  // Câu đầu trong lời luận sẵn có của một cung.
  function cau(la, ten, bo) {
    var p = TV.docCung(la, ten), ds = p.kq.concat(p.nen);
    for (var i = 0; i < ds.length; i++) if (!bo || bo.indexOf(ds[i]) < 0) return cham(ds[i]);
    return "";
  }
  function dong(nhan, chu, sao) { return { nhan: nhan, chu: chu, sao: sao || "" }; }

  /* ---------- 1. Quá khứ, hiện tại, tương lai ---------- */
  function namLuan(la, y) { var v = TV.anVan(la.raw, y), k = TV.luanVan(la, v); return k.truocSinh ? null : { y: y, v: v, k: k }; }
  function mocThoiGian(la, ten, nams) {
    var ds = nams.map(function (y) { return namLuan(la, y); }).filter(Boolean);
    if (!ds.length) return { ten: ten + " (trước năm sinh)", dong: [dong("Ghi chú", "Giai đoạn này chưa sinh nên không có vận.")] };
    var dv = [], tv = [], kho = [], cangNam = [], tot = [], sdv = [];
    ds.forEach(function (x) {
      var d = x.k.daiVan, i = x.v.cungDaiVan;
      if (d && dv.indexOf(d.ten) < 0) { dv.push(d.ten); sdv.push(dan(la, i)); }
      if (tv.indexOf(x.k.tieuVan.ten) < 0) tv.push(x.k.tieuVan.ten);
      var ky = x.v.sao["L.Hóa Kỵ"], lc = x.v.sao["L.Hóa Lộc"];
      var cang = (x.k.songSat || []).length || (x.k.luuNien && x.k.luuNien.anToan.length);
      if (ky >= 0) kho.push(x.y + " " + LV[la.cung[ky].ten]);
      if (cang) cangNam.push(x.y);
      if (lc >= 0) tot.push(x.y + " " + LV[la.cung[lc].ten]);
    });
    var chuDe = tv.map(function (t) { return LV[t]; });
    return {
      ten: ten + " · " + (nams.length > 1 ? ds[0].y + "–" + ds[ds.length - 1].y : ds[0].y),
      dong: [
        dong("Động lực chính", (dv.length ? "Đại vận đặt trọng tâm vào " + dv.map(function (t) { return LV[t]; }).join(" rồi ") + "; " : "Chưa vào đại vận; ") + "từng năm xoay quanh " + chuDe.join(", ") + ".", sdv.join(" · ")),
        dong("Thử thách", (kho.length ? "Vướng ở " + kho.join("; ") + "." : "Không có Lưu Kỵ nổi bật.") + (cangNam.length ? " Năm căng, giữ an toàn: " + cangNam.join(", ") + "." : ""), "Lưu Hóa Kỵ" + (cangNam.length ? ", sát tinh các tầng vận trùng nhau" : "")),
        dong("Cơ hội", tot.length ? "Thuận ở " + tot.join("; ") + "." : "Không có Lưu Lộc nổi bật; giữ nền là chính.", "Lưu Hóa Lộc")
      ]
    };
  }
  function thoiGian(la, nay) {
    var day = function (a, b) { var r = []; for (var y = a; y <= b; y++) r.push(y); return r; };
    return {
      id: "thoi-gian", ten: "Hiện tại – Quá khứ – Tương lai",
      cot: [mocThoiGian(la, "Đã qua", day(nay - 4, nay - 1)), mocThoiGian(la, "Hiện tại", [nay]), mocThoiGian(la, "Sắp tới", day(nay + 1, nay + 4))],
      ghi: "Mốc đã qua là chỗ để bạn đối chiếu với chuyện thật."
    };
  }

  /* ---------- 2. Tình duyên, bạn đời ---------- */
  // Năm có nhiều tín hiệu tình cảm: sao lưu Đào, Hồng, Hỉ, Lộc, Thái Tuế vào Phu Thê hoặc Mệnh, hay tiểu vận, lưu niên đi vào Phu Thê.
  function namDuyen(la, nay) {
    var P = chi(la, "Phu Thê"), M = chi(la, "Mệnh"), ra = [];
    for (var y = nay; y < nay + 12; y++) {
      if (y - la.amLich.y + 1 < 18) continue;
      var v = TV.anVan(la.raw, y), co = [];
      [["L.Đào Hoa", "Đào Hoa"], ["L.Hồng Loan", "Hồng Loan"], ["L.Hỉ Thần", "Hỉ Thần"], ["L.Hóa Lộc", "Hóa Lộc"], ["L.Thái Tuế", "Thái Tuế"]].forEach(function (s) {
        var i = v.sao[s[0]];
        if (i === P) co.push("lưu " + s[1] + " vào Phu Thê"); else if (i === M && s[1] !== "Thái Tuế") co.push("lưu " + s[1] + " vào Mệnh");
      });
      if (v.cungTieuVan === P) co.push("tiểu vận ở Phu Thê");
      if (v.luuNien === P) co.push("lưu niên ở Phu Thê");
      if (co.length) ra.push({ y: y, co: co });
    }
    return ra.sort(function (a, b) { return b.co.length - a.co.length || a.y - b.y; }).slice(0, 3).sort(function (a, b) { return a.y - b.y; });
  }
  // Nét ngoài: mượn lời ngoại hình của sao khi đóng Mệnh, áp cho sao ở Phu Thê [Mình suy ra].
  function netNguoi(la, P) {
    if (!TV.nhNgoaiHinh) return "";
    var c = la.cung[P], sao = chinh(la, P).sao;
    var gia = { banMenh: la.banMenh, raw: la.raw, cung: [{ ten: "Mệnh", chi: c.chi, can: c.can, laThan: false, sao: sao, phu: c.phu, tuan: c.tuan, triet: c.triet }] };
    var e = TV.nhNgoaiHinh(gia, false)[0];
    if (!e) return "";
    return cham(String(e.e.y[0] || "").replace(/^Theo luận,\s*/, "").replace(/người có [^.]{1,40}? ở Mệnh/, "người ấy").replace(/^./, function (x) { return x.toUpperCase(); }));
  }
  function tinhDuyen(la, nay) {
    var P = chi(la, "Phu Thê"), c = la.cung[P], d = [];
    var tuoi = nay - la.amLich.y + 1;
    if (tuoi < 18) return { id: "tinh-duyen", ten: "Tình duyên & Bạn đời", dong: [dong("Ghi chú", "Mục này dành cho người từ 18 tuổi.")] };
    var n = namDuyen(la, nay);
    d.push(dong("Thời điểm dễ gặp, dễ cưới", n.length ? n.map(function (x) { return x.y + " (" + x.co.join(", ") + ")"; }).join("; ") + "." : "12 năm tới không có năm nào nổi tín hiệu; duyên đến theo cách bạn chủ động.", "Sao lưu theo năm"));
    var phu = loc(c, ["Đào Hoa", "Hồng Loan", "Thiên Hỉ", "Văn Xương", "Văn Khúc", "Thiên Khôi", "Thiên Việt"].concat(SAT));
    d.push(dong("Dáng vẻ, thần thái", netNguoi(la, P) || cau(la, "Phu Thê") || "Chưa có mô tả riêng cho sao này.", dan(la, P, phu)));
    var cha = chi(la, "Huynh Đệ"), tai = chi(la, "Thiên Di"); // Phụ Mẫu và Tài Bạch tính từ cung Phu Thê
    var sang = function (i) { var s = chinh(la, i).sao; return s.length ? s.reduce(function (t, x) { return t + (DIEM[x.doSang] === undefined ? 1 : DIEM[x.doSang]); }, 0) / s.length : 1; };
    var do_ = function (i) { return loc(la.cung[i], DO).length - loc(la.cung[i], SAT).length; };
    var muc = function (i) { var x = sang(i) + do_(i) * 0.7; return x >= 3 ? "khá vững" : x >= 1.5 ? "vừa phải, có đỡ có vướng" : "mỏng, người ấy dễ phải tự gây dựng"; };
    d.push(dong("Gia cảnh, năng lực", "Gia đình phía người ấy " + muc(cha) + "; khả năng kiếm và giữ tiền " + muc(tai) + ".", "Phụ Mẫu của bạn đời = " + dan(la, cha) + " · Tài của bạn đời = " + dan(la, tai)));
    var t = TV.docCung(la, "Phu Thê"), giu = t.nen[0] || t.tieu[0] || "Nói rõ mong đợi sớm, đừng để dồn lại.";
    var xau = loc(c, ["Hóa Kỵ"].concat(SAT));
    d.push(dong("Giữ hòa khí", cham(giu), c.ten + ": " + (xau.join(", ") || "không có sát tinh, Hóa Kỵ")));
    return { id: "tinh-duyen", ten: "Tình duyên & Bạn đời", dong: d, ghi: "Năm nêu trên là năm nhiều tín hiệu, không phải lịch hẹn chắc chắn." };
  }

  /* ---------- 3. Sức khỏe ---------- */
  function sucKhoe(la) {
    var T = chi(la, "Tật Ách"), M = chi(la, "Mệnh"), d = [], da = {};
    [[T, "Tật Ách"], [M, "Mệnh"]].forEach(function (x) {
      var i = x[0], c = la.cung[i], ct = chinh(la, i), nhom = {};
      ct.sao.map(function (s) { return s; }).concat(c.phu.filter(function (s) { return SAT.indexOf(s.ten) >= 0 || s.ten === "Hóa Kỵ"; })).forEach(function (s) {
        var h = TV.hanhSao(s.ten);
        if (CO_QUAN[h]) (nhom[h] = nhom[h] || []).push(s.ten + (s.doSang === "H" ? " hãm" : ""));
      });
      Object.keys(nhom).forEach(function (h) {
        if (da[h]) return; da[h] = 1;
        var yeu = nhom[h].some(function (t) { return / hãm$|Kình|Đà|Hỏa|Linh|Không|Kiếp|Kỵ/.test(t); });
        d.push(dong("Hành " + h, (yeu ? "Chỗ dễ yếu rõ: " : "Nên để ý: ") + CO_QUAN[h] + ".", x[1] + ": " + nhom[h].join(", ") + (ct.muon ? " (mượn cung đối)" : "") + (nhom[h].some(function (t) { return /^Thiên Lương/.test(t); }) ? " · ⚠ có cách xem xếp Thiên Lương vào hành Thổ (dạ dày, tiêu hóa)" : "")));
      });
    });
    d = d.slice(0, 3);
    d.push(dong("Việc nên làm", "Khám định kỳ đúng những chỗ trên, ngủ đủ, có dấu hiệu lạ thì đi khám ngay."));
    return { id: "suc-khoe", ten: "Sức khỏe cần chú ý gì?", dong: d, ghi: "Đây là luận theo ngũ hành của sao, không phải chẩn đoán; thực tế quan trọng hơn." };
  }

  /* ---------- 4. Nhà cửa, đất đai ---------- */
  function nhaCua(la) {
    var D = chi(la, "Điền Trạch"), PM = chi(la, "Phụ Mẫu"), TB = chi(la, "Tài Bạch"), c = la.cung[D], ct = chinh(la, D);
    var sangNN = function (i) { return chinh(la, i).sao.filter(function (s) { return (s.ten === "Thái Dương" || s.ten === "Thái Âm") && s.doSang !== "H"; }).map(function (s) { return s.ten; }); };
    var trao = [], doi = [];
    [D, PM].forEach(function (i) { trao = trao.concat(loc(la.cung[i], ["Lộc Tồn", "Hóa Lộc", "Hóa Khoa", "Thiên Phủ", "Tả Phù", "Hữu Bật"]), sangNN(i)); });
    doi = loc(c, ["Địa Không", "Địa Kiếp", "Hóa Kỵ", "Phá Quân", "Thất Sát"]).concat(c.tuan ? ["Tuần"] : [], c.triet ? ["Triệt"] : []);
    var tu = !trao.length ? "Chủ yếu tự lực mua và gây dựng." : doi.length ? "Có nền từ gia đình nhưng dễ đổi, dễ hụt; phần giữ được phải do bạn bù vào." : "Dễ được gia đình trao hoặc đỡ một phần.";
    var tien = loc(la.cung[TB], ["Lộc Tồn", "Hóa Lộc"]).length ? " Tài Bạch có Lộc nên có sức tự mua thêm." : "";
    var manh = ct.sao.length ? ct.sao.reduce(function (t, s) { return t + (DIEM[s.doSang] === undefined ? 1 : DIEM[s.doSang]); }, 0) / ct.sao.length : 1;
    var co = manh >= 2.5 ? "Thế nhà có đà rộng và vững." : manh >= 1.5 ? "Nhà vừa phải, chắc dần theo năm." : "Nhà dễ nhỏ hoặc phải sửa, đổi vài lần.";
    var moi = [];
    var thuy = ct.sao.filter(function (s) { return TV.hanhSao(s.ten) === "Thủy"; }).map(function (s) { return s.ten; });
    var cho = loc(c, ["Vũ Khúc", "Thiên Mã", "Lộc Tồn", "Hóa Lộc"]);
    var tinh = loc(c, ["Hoa Cái", "Cô Thần", "Quả Tú", "Thiên Không", "Long Trì", "Phượng Các", "Bạch Hổ"]);
    if (thuy.length) moi.push("gần sông, hồ hoặc nơi có nước (" + thuy.join(", ") + ")");
    if (cho.length) moi.push("gần chợ, mặt phố sầm uất (" + cho.join(", ") + ")");
    if (tinh.length) moi.push("gần đình, đền, chùa hoặc chỗ yên tĩnh (" + tinh.join(", ") + ")");
    return { id: "nha-cua", ten: "Nhà cửa & Đất đai", dong: [
      dong("Thừa kế hay tự mua", tu + tien, dan(la, D, doi.filter(function (s) { return !/Tuần|Triệt|Phá Quân|Thất Sát/.test(s); })) + " · " + dan(la, PM) + " · " + dan(la, TB)),
      dong("Quy mô, kiểu nhà", co + " " + cau(la, "Điền Trạch"), dan(la, D)),
      dong("Môi trường quanh nhà", moi.length ? "Dễ ở " + moi.join("; ") + "." : "Sao ở Điền không chỉ rõ kiểu môi trường.", dan(la, D))
    ] };
  }

  /* ---------- 5. Phúc đức, gia tiên, ở xa hay gần ---------- */
  function doSang(la, i) {
    var s = chinh(la, i).sao;
    return s.length ? s.reduce(function (t, x) { return t + (DIEM[x.doSang] === undefined ? 1 : DIEM[x.doSang]); }, 0) / s.length : 1;
  }
  function phucDuc(la, nangCao) {
    var F = chi(la, "Phúc Đức"), c = la.cung[F], Di = chi(la, "Thiên Di"), d = [];
    var linh = loc(c, ["Long Trì", "Phượng Các", "Bạch Hổ", "Hoa Cái"]), do_ = loc(c, DO.concat(["Thiên Đức", "Phúc Đức", "Nguyệt Đức", "Long Đức"])), xau = loc(c, SAT.concat(["Hóa Kỵ"]));
    var muc = do_.length > xau.length ? "Phúc phần có chỗ đỡ." : xau.length > do_.length ? "Phúc phần đỡ ít, nhiều việc phải tự gánh." : "Phúc phần ở mức vừa, đỡ và vướng ngang nhau.";
    d.push(dong("Phúc đức", muc + " " + cau(la, "Phúc Đức"), dan(la, F, do_.concat(xau))));
    var gt = linh.length >= 2 ? "Phúc Đức có " + linh.join(", ") + ": nền gia tiên có nếp, trọng danh dự." : "Phúc Đức không hội đủ nhóm Tứ Linh để nói về nếp gia tiên.";
    if (c.tuan || c.triet) gt += " Có " + (c.tuan ? "Tuần" : "Triệt") + " ở đây: gốc rễ dễ đứt đoạn hoặc xa họ hàng lúc đầu.";
    if (nangCao && linh.length >= 2) gt += " Có quan niệm rằng nên giữ việc hương khói, thăm mộ phần đều đặn.";
    d.push(dong("Gia tiên", gt, c.ten + ": " + (linh.join(", ") || "không có Long, Phượng, Hổ, Cái")));
    var soi = [["Mệnh", chi(la, "Mệnh")], ["Điền", chi(la, "Điền Trạch")], ["Phụ Mẫu", chi(la, "Phụ Mẫu")]];
    var nha = soi.reduce(function (t, x) { return t + doSang(la, x[1]); }, 0) / 3, ngoai = doSang(la, Di);
    var ma = loc(la.cung[Di], ["Thiên Mã"]), nn = chinh(la, Di).sao.filter(function (s) { return (s.ten === "Thái Dương" || s.ten === "Thái Âm") && /[MVĐ]/.test(s.doSang); }).map(function (s) { return s.ten + " sáng"; });
    var xa = ngoai > nha && (ma.length || nn.length);
    d.push(dong("Ở xa hay gần", xa ? "Hợp lập nghiệp xa quê: Thiên Di sáng hơn phần gốc và có sao động." : ngoai > nha ? "Ra ngoài có lợi hơn ở nhà, nhưng chưa đủ sao động để phải đi hẳn xa." : "Gần gốc hợp hơn: Mệnh, Điền, Phụ Mẫu không kém Thiên Di.",
      dan(la, Di, ma.concat(nn)) + " · so với " + soi.map(function (x) { return dan(la, x[1]); }).join(" · ")));
    return { id: "phuc-duc", ten: "Phúc đức, Gia tiên & Nên ở xa hay gần?", dong: d };
  }

  /* ---------- 6. Bố mẹ, anh chị em ---------- */
  function hoaHop(c) {
    var d = loc(c, DO).length + c.sao.filter(function (s) { return /[MV]/.test(s.doSang); }).length, x = loc(c, SAT.concat(["Hóa Kỵ"])).length + c.sao.filter(function (s) { return s.doSang === "H"; }).length;
    if (d >= x + 2) return "Thuận, có thể nhận được hậu thuẫn rõ.";
    if (d > x) return "Khá thuận, có đỡ nhưng đừng trông hết vào đó.";
    if (x >= d + 2) return "Dễ căng hoặc xa cách; bạn chủ yếu tự lập.";
    return "Vừa đỡ vừa va chạm, cần nói rõ ranh giới.";
  }
  function giaDinh(la) {
    var PM = chi(la, "Phụ Mẫu"), HD = chi(la, "Huynh Đệ"), NB = chi(la, "Nô Bộc"), d = [];
    d.push(dong("Cha mẹ", hoaHop(la.cung[PM]) + " " + cau(la, "Phụ Mẫu"), dan(la, PM, loc(la.cung[PM], DO.concat(SAT, ["Hóa Kỵ"])))));
    d.push(dong("Anh chị em", hoaHop(la.cung[HD]) + " " + cau(la, "Huynh Đệ"), dan(la, HD, loc(la.cung[HD], DO.concat(SAT, ["Hóa Kỵ"])))));
    var co = function (a, b) { var x = tatCa(la.cung[PM]), y = tatCa(la.cung[HD]); return (x.indexOf(a) >= 0 && y.indexOf(b) >= 0) || (x.indexOf(b) >= 0 && y.indexOf(a) >= 0); };
    var giap = [["Tả Phù", "Hữu Bật", "Tả Hữu giáp Mệnh: người nhà và người thân cận kề vai."], ["Thiên Khôi", "Thiên Việt", "Khôi Việt giáp Mệnh: người trên mở lối."],
      ["Kình Dương", "Đà La", "Kình Đà giáp Mệnh: dễ thấy bị ép từ hai phía."], ["Địa Không", "Địa Kiếp", "Không Kiếp giáp Mệnh: chỗ dựa hay hụt, có khoản dự phòng."]].filter(function (g) { return co(g[0], g[1]); });
    d.push(dong("Hai cung kề Mệnh", giap.length ? giap.map(function (g) { return g[2]; }).join(" ") : "Không có cặp sao nào kẹp Mệnh rõ rệt.", "Giáp Mệnh: Phụ Mẫu và Huynh Đệ"));
    var rui = [];
    [HD, NB].forEach(function (i) { var x = loc(la.cung[i], ["Hóa Kỵ", "Địa Không", "Địa Kiếp", "Kình Dương"]); if (x.length) rui.push(la.cung[i].ten + ": " + x.join(", ")); });
    d.push(dong("Làm ăn chung", rui.length ? "Cẩn trọng: có hợp đồng, sổ sách rõ, không đứng tên hay bảo lãnh thay." : "Có thể làm chung nếu chia vai và chia lời rõ từ đầu.", rui.join(" · ") || "Huynh Đệ, Nô Bộc không có Kỵ, Không, Kiếp, Kình"));
    return { id: "gia-dinh", ten: "Bố mẹ & Anh chị em", dong: d };
  }

  function hoiNhanh(la, nangCao, nay) {
    return [thoiGian(la, nay), tinhDuyen(la, nay), sucKhoe(la), nhaCua(la), phucDuc(la, nangCao), giaDinh(la)];
  }
  function htmlDong(x) {
    return '<div class="hn-dong"><p><b>' + esc(x.nhan) + ":</b> " + esc(x.chu) + "</p>" + (x.sao ? '<p class="hn-sao">' + esc(x.sao) + "</p>" : "") + "</div>";
  }
  // Nội dung sáu chủ đề được đặt vào đúng mảng đời sống hoặc khối Nền tảng; dòng nào cũng phải có chỗ.
  var CHO = { "Phúc đức": "nen-tang", "Gia tiên": "nen-tang", "Ở xa hay gần": "su-nghiep", "Cha mẹ": "nen-tang", "Anh chị em": "nen-tang", "Hai cung kề Mệnh": "dung-nguoi", "Làm ăn chung": "dung-nguoi" };
  var THE = { "thoi-gian": "van-han", "tinh-duyen": "tinh-duyen", "suc-khoe": "suc-khoe", "nha-cua": "nha-dat" };
  function khoi(ten, than, ghi) { return '<div class="hn-them"><h5>' + esc(ten) + "</h5>" + than + (ghi ? '<p class="hn-ghi">' + esc(ghi) + "</p>" : "") + "</div>"; }
  function boSungThe(la, nangCao, nay) {
    var ra = {}, them = function (id, h) { ra[id] = (ra[id] || "") + h; };
    hoiNhanh(la, nangCao, nay || new Date().getFullYear()).forEach(function (m) {
      if (m.cot) {
        them(THE[m.id], khoi(m.ten, '<div class="hn-cot">' + m.cot.map(function (c) { return "<section><h6>" + esc(c.ten) + "</h6>" + c.dong.map(htmlDong).join("") + "</section>"; }).join("") + "</div>", m.ghi));
      } else if (THE[m.id]) them(THE[m.id], khoi(m.ten, m.dong.map(htmlDong).join(""), m.ghi));
      else {
        var nhom = {};
        m.dong.forEach(function (d) { var id = CHO[d.nhan] || "nen-tang"; nhom[id] = (nhom[id] || "") + htmlDong(d); });
        Object.keys(nhom).forEach(function (id) { them(id, khoi(m.ten, nhom[id], m.ghi)); });
      }
    });
    return ra;
  }
  TV.hoiNhanh = hoiNhanh; TV.boSungThe = boSungThe;
})(window);
