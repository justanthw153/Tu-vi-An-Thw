/* Cầu nối lá số của app với cachCuc.js và careers.js, và khối hiển thị trong mục Luận giải. */
(function (goc) {
  var TV = goc.TV;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // la.cung[i].chi trùng i (0 = Tý), nên giữ nguyên thứ tự.
  function mapPalaces(la) {
    return la.cung.map(function (c, i) {
      var sang = {}; c.sao.concat(c.phu).forEach(function (s) { sang[s.ten] = s.doSang; });
      return { chiIndex: i, truongSinh: c.truongSinh ? [c.truongSinh] : [], chinhTinh: c.sao.map(function (s) { return s.ten; }), phuTinh: c.phu.map(function (s) { return s.ten; }), hasTuan: !!c.tuan, hasTriet: !!c.triet, doSang: sang };
    });
  }
  function xetNghe(la) {
    var P = mapPalaces(la), vt = function (t) { return la.cung.findIndex(function (c) { return c.ten === t; }); };
    var M = vt("Mệnh"), Q = vt("Quan Lộc"), than = la.cung.findIndex(function (c) { return c.laThan; });
    var cach = TV.evaluateCachCuc(P, M, Q, { banMenh: la.banMenh && la.banMenh.hanh }), co = function (m) { return cach.some(function (x) { return x.code === m; }); };
    return { cach: cach, nghe: TV.suggestCareers(P, M, Q, vt("Tài Bạch"), than, { topN: 3, noIdx: vt("Nô Bộc"), dienIdx: vt("Điền Trạch"), locPha: co("LOC_PHUNG_XUNG_PHA") && !co("TU_DUC") }) };
  }

  // Cách có trong cả hai bộ: bộ cũ (Hồ sơ nhanh) xét chặt hơn hoặc theo cách kể khác thì nói ra, không để hai chỗ lặng lẽ khác nhau.
  var DOI = { TU_DUC: ["tu-duc"], TAM_GIAI: ["tam-giai"], TAM_KY_GIA_HOI: ["tam-ky", "tam-hoa"], TAM_HOA_LIEN_CHAU: ["lien-chau"], DAC_TAM_KHONG: ["tam-khong", "tam-khong-hop"], KIEN_NGO_TAM_KHONG: ["tam-khong-kien", "tam-khong-ngo"], MINH_CHAU_XUAT_HAI: ["minh-chau"], NHAT_NGUYET_TINH_MINH: ["tinh-minh"], TOA_QUY_HUONG_QUY: ["toa-quy"], TAM_MINH: ["tam-minh"], HINH_KY_GIAP_AN: ["hinh-ky"], MA_DAU_DOI_KIEM: ["ma-dau"] };
  function khacBoCu(la, cach) {
    if (!TV.cachDacBiet) return {};
    var cu = {}, ra = {}; TV.cachDacBiet(la).forEach(function (x) { cu[x.id] = 1; });
    cach.forEach(function (x) { if (DOI[x.code] && !DOI[x.code].some(function (i) { return cu[i]; })) ra[x.code] = 1; });
    return ra;
  }

  var LUU_Y_CB = "Lưu ý: Các tổ hợp dưới đây chỉ phản ánh vùng nhạy cảm hoặc xu hướng rủi ro tiềm ẩn theo kinh nghiệm cổ học, không phải kết luận chắc chắn. Thực tế còn phụ thuộc môi trường sống và sự lựa chọn của mỗi người.";
  function xetCanhBao(la, nam) {
    var vt = function (t) { return la.cung.findIndex(function (c) { return c.ten === t; }); }, M = vt("Mệnh");
    var dv2 = la.cung.findIndex(function (c) { return c.daiVan === la.cung[M].daiVan + 10; });
    var k = TV.evaluateCanhBao(mapPalaces(la), M, { dv2Idx: dv2, tatIdx: vt("Tật Ách"), dienIdx: vt("Điền Trạch"), phuMauIdx: vt("Phụ Mẫu"), phuIdx: vt("Phu Thê"), tuIdx: vt("Tử Tức"), quanIdx: vt("Quan Lộc"), taiIdx: vt("Tài Bạch"),
      nguoiLon: (nam || new Date().getFullYear()) - la.amLich.y + 1 >= 18 });
    var tuoi = function (i) { return la.cung[i].daiVan + "–" + (la.cung[i].daiVan + 9) + " tuổi"; };
    k.ds.forEach(function (x) {
      x.cung = x.neo.map(function (i) { return la.cung[i].ten; });
      x.giaiDoan = [];
      if (x.neo.indexOf(M) >= 0) x.giaiDoan.push("Tại Mệnh: theo suốt đời, rõ ở đại vận 1 (" + tuoi(M) + ")");
      if (dv2 >= 0 && x.neo.indexOf(dv2) >= 0) x.giaiDoan.push("Tại " + la.cung[dv2].ten + ": đại vận 2 (" + tuoi(dv2) + ")");
    });
    return k;
  }
  function htmlCanhBao(la) {
    var k = xetCanhBao(la), ds = k.ds.filter(function (x) { return x.code !== "THAI_PHUC_MUU_LUOC"; });
    if (!ds.length) return "";
    var the = ds.map(function (x) {
      return '<details class="cach-tag hung" data-ma="' + x.code + '"><summary>' + esc(x.ten) + "</summary><p>" + esc(x.y) + "</p>" +
        (x.giaiDoan.length ? '<p class="cb-doan">' + esc(x.giaiDoan.join(". ")) + ".</p>" : "") +
        '<p class="cd-nhan">Xét tại ' + esc(x.cung.join(", ")) + ": " + esc(x.canCu) + "</p></details>";
    }).join("");
    return '<details class="cb-khoi"><summary>Cảnh báo các cách xấu / nhạy cảm (' + ds.length + ")</summary>" + '<p class="cb-luu-y">' + LUU_Y_CB + "</p>" + '<div class="cach-hang">' + the + "</div>" +
      '<p class="cb-cuu"><b>Sao cứu giải đi kèm:</b> ' + esc(k.cuuGiai.length ? k.cuuGiai.join("; ") : "không thấy") + ".</p></details>";
  }

  function htmlNghe(la, nangCao) {
    var k = xetNghe(la), khac = khacBoCu(la, k.cach), n = k.nghe, loc = k.cach.some(function (x) { return x.code === "LOC_PHUNG_XUNG_PHA"; });
    var the = function (x) {
      return '<details class="cach-tag ' + x.type + '"><summary>' + esc(x.ten) + (x.type === "cat" && x.flag_pha_cach ? ' <span class="cach-pha">bị giảm lực</span>' : "") + "</summary><p>" + esc(x.y) + "</p>" +
        (x.phaCach.length ? "<p><b>Điều làm giảm lực:</b> " + esc(x.phaCach.join("; ")) + ".</p>" : "") +
        (khac[x.code] ? "<p>⚠ Hai cách xem khác điều kiện: phần Cách đặc biệt ở khối Bốn nét chính xét chặt hơn nên không tính cách này.</p>" : "") +
        (nangCao ? '<p class="cd-nhan">Căn cứ: ' + esc(x.canCu) + ". Nguồn: [Tổng hợp]</p>" : "") + "</details>";
    };
    var muu = xetCanhBao(la).ds.filter(function (x) { return x.code === "THAI_PHUC_MUU_LUOC"; }).map(function (x) {
      return '<details class="cach-tag cat" data-ma="' + x.code + '"><summary>Thai Phục Vượng Tướng: thế mưu lược</summary><p>' + esc(x.y) + "</p>" + (nangCao ? '<p class="cd-nhan">Căn cứ: ' + esc(x.canCu) + ". Nguồn: [Tổng hợp]</p>" : "") + "</details>";
    });
    var nhom = function (loai, ten) { var ds = k.cach.filter(function (x) { return x.type === loai; }).map(the).concat(loai === "cat" ? muu : []); return ds.length ? '<h4>' + ten + '</h4><div class="cach-hang">' + ds.join("") + "</div>" : ""; };
    var h = '<section class="khoi nghe-khoi"><h3>Cách cục và hướng nghề</h3>' + (k.cach.length || muu.length ? nhom("cat", "Cách tốt") + nhom("hung", "Cách cần để ý") : "<p>Không thấy cách nào trong danh sách này; lá số đi theo thế thường, không có nghĩa là kém.</p>");
    h += htmlCanhBao(la);
    h += "<h4>Ba nhóm ngành nổi hơn cả</h4><ol class=\"nghe-luoi\">" + n.topCareers.map(function (x) {
      return "<li><b>" + esc(x.name) + "</b><p>" + esc(x.note) + (x.subNote ? " " + esc(x.subNote) : "") + '</p><p class="nghe-vi">Vì có: ' + esc(x.lyDo.join(", ")) + ".</p></li>";
    }).join("") + "</ol>";
    var m = n.workMode, bac = ["chuyen_gia", "hybrid", "lam_chu"];
    h += '<h4>Xu hướng làm việc</h4><div class="nghe-thang">' + ["Chuyên gia", "Kết hợp", "Làm chủ"].map(function (t, i) { return "<span" + (bac[i] === m.mode ? ' class="nghe-chon" aria-current="true"' : "") + ">" + t + "</span>"; }).join("") + "</div>" +
      "<p><b>" + esc(m.label) + ".</b> " + esc(m.reasons.join("; ")) + ".</p>";
    if (n.sat.loai === "dung_sat") h += "<p>Sát tinh sáng (" + esc(n.sat.sao.join(", ")) + ") đi với chính tinh cứng: áp lực có thể thành tay nghề, hợp việc khó và gấp.</p>";
    if (n.sat.loai === "bi_sat") h += "<p>" + (n.sat.sao.length ? "Sát tinh tối (" + esc(n.sat.sao.join(", ")) + ") đè lên chính tinh mềm" : "Lộc bị phá mà không có Khoa, sao giải hay Tứ Đức đỡ") + ": nghề nặng áp lực, nhiều rủi ro dễ làm bạn kiệt sức hoặc hao hụt, nên các nhóm đó đã được xếp lùi.</p>";
    if (loc && (m.mode !== "chuyen_gia" || n.topCareers.some(function (x) { return x.code === "CRYPTO_DAU_TU_MAO_HIEM"; }))) h += "<p>Lộc bị phá nên nếu tự làm hoặc làm nghề nhiều biến động, hãy có người giữ sổ sách và khoản dự phòng trước khi mở rộng.</p>";
    if (n.menhIsVCD) h += '<p class="nghe-vi">Mệnh không có chính tinh nên đã mượn sao cung Thiên Di, tính nhẹ hơn.</p>';
    return h + '<p class="ghi-nho">Tính từ Quan Lộc, Mệnh, Thân, Tài Bạch, Thiên Di rồi so với mặt bằng chung các lá số. Năng lực, sở thích và điều kiện thật của bạn quan trọng hơn sao.</p></section>';
  }
  TV.mapPalaces = mapPalaces; TV.xetNghe = xetNghe; TV.khacBoCu = khacBoCu; TV.htmlNghe = htmlNghe; TV.xetCanhBao = xetCanhBao; TV.htmlCanhBao = htmlCanhBao; TV.LUU_Y_CB = LUU_Y_CB; TV._DOI_CACH = DOI;
})(window);
