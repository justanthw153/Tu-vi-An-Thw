/* Luận một cung theo khung 5W2H: Là gì, Ai, Biểu hiện, Vì sao, Khi nào, Ở đâu, Làm thế nào, Mức độ.
   Chỉ lắp ghép câu đã có nguồn trong sổ tay (luận từng cung, vòng Tràng Sinh, cung chiếu); phần Mức độ chỉ đếm sự kiện thấy trên lá số. */
window.TV = window.TV || {};
(function (TV) {
  var CAT = ["Thiên Khôi", "Thiên Việt", "Tả Phù", "Hữu Bật", "Văn Xương", "Văn Khúc", "Lộc Tồn", "Thiên Mã"];
  var SAT = ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp"];
  var SANG = { M: "miếu", V: "vượng", Đ: "đắc", B: "bình", H: "hãm" };
  var LAM = /^(Nên|Hãy|Tập|Tìm|Đừng|Tránh|Làm|Dành|Biết|Giữ|Học|Kiểm|Đặt|Viết|Lên kế|Nói|Chia|Ghi)/;
  var LOC = /chưa có trong bài giảng|Phần riêng cho|Sao [^.]{2,20} ở đây:/;

  function cham(s) { return s && !/[.!?…]$/.test(s) ? s + "." : s; }
  function mot(x) { return Array.isArray(x) ? x[0] : x; }
  function sach(ds) { var da = {}; return (ds || []).map(mot).filter(function (s) { if (!s || s.length < 25 || /^[A-ZÀ-Ỹ0-9\-, ]+$/.test(s) || LOC.test(s) || da[s]) return false; da[s] = 1; return true; }); }
  function ten(c) { return c.ten + (c.doSang ? " (" + (SANG[c.doSang] || c.doSang) + ")" : ""); }
  function dem(n, nhan) { return n + " " + nhan; }

  function gocCung(la, i, tuoi) {
    var c = la.cung[i], d = TV.docCung ? TV.docCung(la, c.ten, tuoi) : { kq: [], nen: [], ghi: [] };
    var p = null;
    try { p = c.ten === "Mệnh" ? TV.luanMenh(la, tuoi) : c.ten === "Tật Ách" ? TV.luanTat(la, tuoi) : c.ten === "Quan Lộc" ? TV.luanQuan(la) : c.ten === "Tài Bạch" ? TV.luanTai(la) : c.ten === "Phu Thê" ? TV.luanPhu(la) : TV.luanCung(c.ten, la); } catch (e) { p = null; }
    var vi = [];
    if (p) { (p.sao && p.sao.length && p.sao[0].viSao ? p.sao : [p]).forEach(function (s) { (s.viSao || []).forEach(function (x) { vi.push(x); }); }); }
    var la0 = p && p.la ? mot(p.la) : p && p.chung ? mot(p.chung[0]) : "";
    return { d: d, vi: sach(vi), dinhNghia: la0 };
  }

  function nam2h(la, i, nangCao, tuoi) {
    var c = la.cung[i], R = TV.tongCung(la, i), G = gocCung(la, i, tuoi), L = TV.lienKet ? TV.lienKet(la, i, !!nangCao) : [];
    var hang = [];
    var them = function (nhan, goi, y) { y = (y || []).filter(Boolean); if (y.length) hang.push({ nhan: nhan, goi: goi, y: y }); };
    var phu = c.phu.filter(function (s) { return !/^Hóa /.test(s.ten); });
    var cat = phu.filter(function (s) { return CAT.indexOf(s.ten) >= 0; }), sat = phu.filter(function (s) { return SAT.indexOf(s.ten) >= 0; });
    var tenCung = c.ten;

    // Là gì
    var dn = G.dinhNghia ? G.dinhNghia.split(/(?<=\.)\s/)[0] : "Cung " + tenCung + " nói về " + R.linhVuc + ".";
    them("Là gì", "What", [cham(dn)]);

    // Ai: sao nào đang ở đây
    var ai = [];
    ai.push(c.sao.length ? "Chính tinh: " + c.sao.map(ten).join(", ") + "." : "Cung vô chính diệu, đọc bằng sao ở cung xung chiếu và hai cung giáp.");
    if (cat.length) ai.push("Sao hỗ trợ: " + cat.map(ten).join(", ") + ".");
    if (sat.length) ai.push("Sao cần lưu ý: " + sat.map(ten).join(", ") + ".");
    var hoa = c.sao.concat(c.phu).map(function (s) { return s.ten; }).filter(function (t) { return /^Hóa /.test(t); });
    if (hoa.length) ai.push("Tứ Hóa: " + hoa.join(", ") + ".");
    if (c.tuan || c.triet) ai.push("Có " + [c.tuan ? "Tuần" : "", c.triet ? "Triệt" : ""].filter(Boolean).join(" và ") + ".");
    them("Sao nào đang ở đây", "Who", ai);

    // Biểu hiện cụ thể
    var bh = G.d.kq.slice(0, 4);
    if (!bh.length) bh = ["Bài giảng chưa có mục riêng cho sao này ở cung " + tenCung + ", nên dưới đây là tính chất chung của sao."].concat(R.manh.slice(0, 2).map(function (s) { return "Mặt mạnh: " + cham(s); }), R.than.slice(0, 2).map(function (s) { return "Cần thận trọng: " + cham(s); }));
    if (bh.length === 1 && R.manh[0]) bh.push("Theo tính chất chung của sao: " + cham(R.manh[0]));
    them("Biểu hiện cụ thể", "What", bh);

    // Vì sao
    var vs = G.vi.slice(0, 2);
    var ts = L.filter(function (g) { return g.nhan === "Vòng Tràng Sinh"; })[0];
    if (ts) vs.push(ts.y[0]);
    var ghiTT = G.d.ghi.filter(function (s) { return /hãm|miếu|vượng|đắc|Tuần|Triệt|Kỵ|Quyền|Khoa|Lộc/.test(s); }).slice(0, 2);
    var khongLam = G.d.ghi.filter(function (s) { return !LAM.test(s) && ghiTT.indexOf(s) < 0; }).slice(0, 1);
    var cach = TV.cachDiCung ? TV.cachDiCung(la, i, !!nangCao, 2, true) : [];
    them("Vì sao", "Why", vs.concat(ghiTT, khongLam, cach.map(function (s) { return "Cách đi cùng nhau: " + s; })));

    // Khi nào
    var kn = [], bd = +c.daiVan, nay = tuoi || 0;
    if (bd >= 0 && bd <= 90) kn.push("Đại vận vào cung này lúc " + bd + "–" + (bd + 9) + " tuổi" + (nay >= bd && nay <= bd + 9 ? ", và bạn đang ở trong chặng này." : nay > bd + 9 ? ", chặng này đã qua." : ", chặng này chưa tới."));
    else if (bd > 90) kn.push("Đại vận không rơi vào cung này trong đoạn đời thường gặp; ảnh hưởng của nó đến chủ yếu qua tam hợp, xung chiếu và tiểu hạn từng năm.");
    if (tenCung === "Mệnh") kn.push("Tính của Mệnh rõ nhất trước 30 tuổi; sau 30 tính của cung Thân rõ dần.");
    if (c.laThan) kn.push("Cung này có Thân: càng về sau 30 tuổi càng rõ.");
    if (c.tuan) kn.push("Có Tuần: ứng rõ từ trung niên trở đi.");
    if (c.triet) kn.push("Có Triệt: ứng mạnh ở thời trẻ.");
    them("Khi nào rõ nhất", "When", kn);

    // Ở đâu
    var ch = L.filter(function (g) { return g.nhan === "Cung chiếu và cung giáp"; })[0];
    var tam = [la.cung[(i + 4) % 12], la.cung[(i + 8) % 12]], doi = la.cung[(i + 6) % 12];
    var tenSao = function (x) { return x.ten + " (" + (x.sao.length ? x.sao.map(function (s) { return s.ten; }).join(", ") : "vô chính diệu") + ")"; };
    var od = ["Tam hợp: " + tam.map(tenSao).join(", ") + ". Ba cung này cùng nhóm nên hỗ trợ hoặc kéo nhau."];
    if (ch) od = od.concat(ch.y.slice(0, 3));
    them("Liên quan tới đâu", "Where", od);

    // Làm thế nào
    var lam = G.d.nen.slice(0, 2);
    if (!lam.length && R.nenLam) lam.push(R.nenLam);
    var luu = G.d.ghi.filter(function (s) { return LAM.test(s) && !/hãm|miếu|vượng|đắc|Tuần|Triệt/.test(s); }).slice(0, 2);
    them("Làm thế nào", "How", lam.concat(luu));

    // Mức độ: số đếm trên lá số, không phải điểm tốt xấu
    var hoTro = cat.length + hoa.filter(function (h) { return h !== "Hóa Kỵ"; }).length, canLuu = sat.length + (hoa.indexOf("Hóa Kỵ") >= 0 ? 1 : 0);
    var md = ["Đếm trên lá số: " + hoTro + " sao hỗ trợ (cát tinh, Lộc, Quyền, Khoa) và " + canLuu + " sao cần lưu ý (sát tinh, Kỵ). Đây là số đếm, không phải điểm tốt xấu."];
    if (canLuu - hoTro >= 2) md.push("Sao cần lưu ý nhiều hơn hẳn: mảng này có nhiều thử thách hơn bình thường.");
    else if (hoTro - canLuu >= 2) md.push("Sao hỗ trợ nhiều hơn hẳn: mảng này có nhiều điểm tựa hơn bình thường.");
    else md.push("Hỗ trợ và thử thách gần cân nhau.");
    if (c.sao.length && c.sao.every(function (s) { return s.doSang === "H"; })) md.push("Chính tinh đều hãm nên kết quả lúc có lúc không.");
    them("Mức độ", "How much", md);
    return hang;
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function html(la, i, nangCao, tuoi) {
    return '<div class="w5">' + nam2h(la, i, nangCao, tuoi).map(function (h) {
      return '<section class="w5-h"><h5>' + esc(h.nhan) + ' <small>' + h.goi + '</small></h5><ul>' + h.y.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></section>";
    }).join("") + "</div>";
  }
  TV.nam2h = nam2h;
  TV.htmlNam2h = html;
})(window.TV);
