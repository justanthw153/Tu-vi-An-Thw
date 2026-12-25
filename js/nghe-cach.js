/* Cầu nối lá số của app với cachCuc.js và careers.js, và khối hiển thị trong mục Luận giải. */
(function (goc) {
  var TV = goc.TV;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // la.cung[i].chi trùng i (0 = Tý), nên giữ nguyên thứ tự.
  function mapPalaces(la) {
    return la.cung.map(function (c, i) {
      var sang = {}; c.sao.concat(c.phu).forEach(function (s) { sang[s.ten] = s.doSang; });
      return { chiIndex: i, chinhTinh: c.sao.map(function (s) { return s.ten; }), phuTinh: c.phu.map(function (s) { return s.ten; }), hasTuan: !!c.tuan, hasTriet: !!c.triet, doSang: sang };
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

  function htmlNghe(la, nangCao) {
    var k = xetNghe(la), khac = khacBoCu(la, k.cach), n = k.nghe, loc = k.cach.some(function (x) { return x.code === "LOC_PHUNG_XUNG_PHA"; });
    var the = function (x) {
      return '<details class="cach-tag ' + x.type + '"><summary>' + esc(x.ten) + (x.type === "cat" && x.flag_pha_cach ? ' <span class="cach-pha">bị giảm lực</span>' : "") + "</summary><p>" + esc(x.y) + "</p>" +
        (x.phaCach.length ? "<p><b>Điều làm giảm lực:</b> " + esc(x.phaCach.join("; ")) + ".</p>" : "") +
        (khac[x.code] ? "<p>⚠ Hai cách xem khác điều kiện: phần Cách đặc biệt ở Hồ sơ nhanh xét chặt hơn nên không tính cách này.</p>" : "") +
        (nangCao ? '<p class="cd-nhan">Căn cứ: ' + esc(x.canCu) + ". Nguồn: [Tổng hợp]</p>" : "") + "</details>";
    };
    var nhom = function (loai, ten) { var ds = k.cach.filter(function (x) { return x.type === loai; }); return ds.length ? '<h4>' + ten + '</h4><div class="cach-hang">' + ds.map(the).join("") + "</div>" : ""; };
    var h = '<section class="khoi nghe-khoi"><h3>Cách cục và hướng nghề</h3>' + (k.cach.length ? nhom("cat", "Cách tốt") + nhom("hung", "Cách cần để ý") : "<p>Không thấy cách nào trong danh sách này; lá số đi theo thế thường, không có nghĩa là kém.</p>");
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
    return h + '<p class="ghi-nho">Tính từ Quan Lộc, Mệnh, Thân, Tài Bạch, Thiên Di rồi so với mặt bằng chung các lá số. Đây là xu hướng để tham khảo; năng lực, sở thích và điều kiện thật của bạn quan trọng hơn.</p></section>';
  }
  TV.mapPalaces = mapPalaces; TV.xetNghe = xetNghe; TV.khacBoCu = khacBoCu; TV.htmlNghe = htmlNghe; TV._DOI_CACH = DOI;
})(window);
