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

  // Hai sao có lời giống hệt nhau (chỉ khác tên) thì gộp thành một câu.
  function gopSao(ds) {
    var ra = [], o = {};
    ds.forEach(function (s) {
      var m = /^(\S+ \S+)( [^:]*?)?(: | thuộc )(.*)$/.exec(s), k = m ? (m[2] || "") + m[3] + m[4] : s;
      if (o[k] === undefined) { o[k] = ra.length; ra.push(s); }
      else if (m) ra[o[k]] = ra[o[k]].replace(/^(\S+ \S+)/, "$1 và " + m[1]);
    });
    return ra;
  }
  // Xếp các câu về sao phụ thành ba nhóm đỡ, cản, đổi sắc thái, mở đầu bằng một câu cân hai bên.
  // Mình suy ra: cách xếp nhóm theo bảng ở js/tong-luan.js; sao chưa phân loại vào nhóm sắc thái.
  function xepSao(ds, c, toiDa) {
    var PHU = TV.TONG_LUAN.PHU, mang = TV.TONG_LUAN.DOMAIN[c.ten][0];
    var co = c.phu.map(function (s) { return s.ten; });
    var cua = function (k) { return co.filter(function (t) { return (PHU[t] ? PHU[t][0] : "t") === k; }); };
    ds = ds.filter(function (s) { return !/chưa có bài riêng/.test(s); });
    var nhom = { c: [], s: [], t: [] };
    ds.forEach(function (s) {
      var dau = null, vt = 1e9;
      co.forEach(function (t) { var j = s.indexOf(t); if (j >= 0 && j < vt) { vt = j; dau = t; } });
      nhom[dau && PHU[dau] ? PHU[dau][0] : "t"].push(s);
    });
    var ra = nhom.c.map(function (s) { return "Đỡ: " + s; })
      .concat(nhom.s.map(function (s) { return "Cần để ý: " + s; }), nhom.t.map(function (s) { return "Sắc thái: " + s; })).slice(0, toiDa);
    if (!ra.length) return ra;
    var d = cua("c"), k = cua("s"), lech = d.length > k.length + 1 ? "nghiêng về đỡ" : k.length > d.length + 1 ? "nghiêng về phía phải giữ gìn" : "khá cân bằng";
    var ke = function (a) { return a.slice(0, 4).join(", ") + (a.length > 4 ? " và " + (a.length - 4) + " sao nữa" : ""); };
    if (d.length || k.length) ra.unshift("Với " + mang + ", các sao nhỏ " + lech + ": " + [d.length ? "đỡ có " + ke(d) : "", k.length ? "cản có " + ke(k) : ""].filter(Boolean).join("; ") + ".");
    return ra;
  }
  function nam2h(la, i, nangCao, tuoi) {
    var c = la.cung[i], R = TV.tongCung(la, i), G = gocCung(la, i, tuoi), L = TV.lienKet ? TV.lienKet(la, i, !!nangCao) : [];
    var S = TV.luanSau ? TV.luanSau(la, i, nangCao) : { goc: "", nhom: "", ban: [], nguoi: [], xa: [], the: [], combo: [] };
    var hang = [];
    var them = function (nhan, goi, y) { y = (y || []).filter(Boolean); if (y.length) hang.push({ nhan: nhan, goi: goi, y: y }); };
    var phu = c.phu.filter(function (s) { return !/^Hóa /.test(s.ten); });
    var cat = phu.filter(function (s) { return CAT.indexOf(s.ten) >= 0; }), sat = phu.filter(function (s) { return SAT.indexOf(s.ten) >= 0; });
    var tenCung = c.ten;
    var hoa = c.sao.concat(c.phu).map(function (s) { return s.ten; }).filter(function (t) { return /^Hóa /.test(t); });

    // 1. Cung này nói gì về bạn
    var TL = TV.tongLuan(la, i);
    // Phần "Phía đỡ, Phía dễ vướng" đã nêu đủ ở mục kết hợp bên dưới, không lặp ở đầu.
    them("Nhìn chung cung này", "What", TL.chot.filter(function (s) { return !/^(Phía |Phát huy|Đề phòng)/.test(s); })); // chỗ đỡ, chỗ vướng đã giải ở mục ngay dưới
    them("Cung này nói gì về bạn", "What", [S.goc || cham("Cung " + tenCung + " nói về " + R.linhVuc), S.nhom]);

    them("Sao và thế kết hợp lại", "Why", TL.ban.concat(TL.gap));

    // 3. Với sao này, bạn ra sao
    var ban = S.ban.concat(G.d.kq.filter(function (s) { return !trungY(s, S.ban); })).slice(0, nangCao ? 8 : 5);
    if (ban.length && ban.length < 3 && R.manh[0]) ban.push("Theo tính chất chung của sao: " + cham(R.manh[0]) + (R.than[0] ? " Cần thận trọng: " + cham(R.than[0]) : ""));
    if (!ban.length) ban = ["Bài giảng chưa có mục riêng cho sao này ở cung " + tenCung + ", nên dưới đây là tính chất chung của sao."].concat(R.manh.slice(0, 2).map(function (s) { return "Mặt mạnh: " + cham(s); }), R.than.slice(0, 2).map(function (s) { return "Cần thận trọng: " + cham(s); }));
    them("Với sao này, bạn ra sao", "What", ban.concat(S.combo));

    // Bỏ vế "; gặp <sao> thì …" khi sao đó không có trong cung đang xem.
    var tai = c.sao.concat(c.phu).map(function (s) { return s.ten; });
    var phuHien = xepSao(gopSao(S.phu.filter(function (s) { return !trungY(s, ban); })), c, nangCao ? 14 : 7).map(function (s) {
      return s.replace(/; gặp ([^;.]+?) thì [^;.]*/g, function (m, sao) { return tai.indexOf(sao) < 0 ? "" : m; });
    });
    them("Phụ tinh và sao đi cùng nói thêm", "What", phuHien);

    // 4. Người xung quanh cung này
    var nguoi = S.nguoi.slice();
    if (PEOPLE[tenCung]) {
      G.d.kq.concat(G.d.ghi).forEach(function (s) { if (RX_NGUOI.test(s) && nguoi.indexOf(s) < 0 && !trungY(s, nguoi) && !trungY(s, ban)) nguoi.push(s); });
      if (!nguoi.length && !ban.some(function (s) { return RX_NGUOI.test(s); })) nguoi = nguoi.concat(S.giap(la, i, PEOPLE[tenCung].toLowerCase()));
      them(PEOPLE[tenCung], "Who", nguoi.filter(function (s) {
        var y = s.split(": ").pop().replace(/\.$/, "");
        return !phuHien.some(function (p) { return p.indexOf(y) >= 0; });
      }));
    }

    // 5. Cách xả, cách giải quyết
    them("Khi áp lực, bạn xả và giải quyết thế nào", "How", S.xa);

    // 6. Gặp Tuần, Triệt, sát tinh, cát tinh thì sao
    var sao2 = G.d.ghi.filter(function (s) { return /sát|Kỵ|Quyền|Khoa|Lộc|Khôi|Việt/.test(s) && !/Tuần|Triệt/.test(s); }).slice(0, 3);
    them("Sao đi cùng, Tuần và Triệt", "Why", S.the.concat(sao2));

    // 7. Vì sao
    var vs = G.vi.slice(0, 2);
    var ts = L.filter(function (g) { return g.nhan === "Vòng Tràng Sinh"; })[0];
    if (ts) vs.push(ts.y[0]);
    var cach = TV.cachDiCung ? TV.cachDiCung(la, i, !!nangCao, 2, true) : [];
    them("Vì sao đọc như vậy", "Why", vs.concat(cach.map(function (s) { return "Cách đi cùng nhau: " + s; })));

    // 8. Khi nào
    var kn = [], bd = +c.daiVan, nay = tuoi || 0;
    if (bd >= 0 && bd <= 90) kn.push("Đại vận vào cung này lúc " + bd + "–" + (bd + 9) + " tuổi" + (nay >= bd && nay <= bd + 9 ? ", và bạn đang ở trong chặng này." : nay > bd + 9 ? ", chặng này đã qua." : ", chặng này chưa tới."));
    if (tenCung === "Mệnh") kn.push("Tính của Mệnh rõ nhất trước 30 tuổi; sau 30 tính của cung Thân rõ dần.");
    if (c.laThan) kn.push("Cung này có Thân: càng về sau 30 tuổi càng rõ.");
    them("Khi nào rõ nhất", "When", kn);

    // 9. Liên quan cung khác: nêu cung nào, qua đường nào, gây việc gì
    var od = TL.lien.slice();
    (REL[tenCung] || []).forEach(function (r) { var k = la.cung.filter(function (x) { return x.ten === r[0]; })[0]; if (k) od.push(r[1] + " " + (k.sao.length ? k.sao.map(function (s) { return s.ten; }).join(", ") : "vô chính diệu") + "."); });
    them("Liên quan tới cung nào", "Where", od);
    // 10. Làm thế nào
    var lam = G.d.nen.slice(0, 2);
    if (!lam.length && R.nenLam) lam.push(R.nenLam);
    var luu = G.d.ghi.filter(function (s) { return LAM.test(s) && !/hãm|miếu|vượng|đắc|Tuần|Triệt/.test(s); }).slice(0, 2);
    them("Nên làm gì", "How", lam.concat(luu));
    // Cùng một câu đến từ hai nguồn thì chỉ giữ lần đầu.
    var daCo = {};
    hang.forEach(function (h) {
      h.y = h.y.filter(function (s) { var k = s.replace(/^(Đỡ|Cần để ý|Sắc thái): /, ""); return daCo[k] ? false : (daCo[k] = true); });
    });
    return hang.filter(function (h) { return h.y.length; });
  }
  var RX_NGUOI = /dòng họ|họ hàng|ông bà|anh em|cha mẹ|bạn bè|đồng nghiệp|trưởng bối|cấp trên|người trong nhà|người đi trước|người ngoài|người kia|người đối diện|cấp dưới|trong nhà|người sống cạnh|người bên cạnh|người xung quanh|con hoặc/;
  var REL = {
    "Phúc Đức": [["Tật Ách", "Phúc Đức là sức chịu đựng về tinh thần, còn Tật Ách là sức chịu đựng về thể xác và thế giới nội tâm: hai cung cho thấy bạn chịu áp lực bằng tinh thần hay bằng cơ thể. Tật Ách của bạn:"], ["Tài Bạch", "Kiếm tiền là việc của Tài Bạch, còn quản lý tiền là việc của Phúc Đức. Tài Bạch của bạn:"]],
    "Tật Ách": [["Phúc Đức", "Tật Ách là sức chịu đựng về thể xác, còn Phúc Đức là sức chịu đựng về tinh thần và cách bạn nhìn sự việc. Phúc Đức của bạn:"]],
    "Tài Bạch": [["Phúc Đức", "Kiếm tiền là việc của Tài Bạch, còn quản lý tiền là việc của Phúc Đức. Phúc Đức của bạn:"], ["Huynh Đệ", "Tài Bạch là tài sản, còn Huynh Đệ là tiền mặt. Huynh Đệ của bạn:"]],
    "Huynh Đệ": [["Tài Bạch", "Huynh Đệ là tiền mặt, còn Tài Bạch là tài sản. Tài Bạch của bạn:"]]
  };
  var PEOPLE = { "Phu Thê": "Người thân cận nhất", "Phúc Đức": "Họ hàng, dòng họ", "Phụ Mẫu": "Cha mẹ, trưởng bối, cấp trên", "Huynh Đệ": "Anh em, người sát cạnh", "Nô Bộc": "Bạn bè, đồng nghiệp", "Tử Tức": "Con cái, cấp dưới", "Điền Trạch": "Nhà cửa, người trong nhà", "Thiên Di": "Môi trường và người bên ngoài" };
  function trungY(s, ds) { var w = s.toLowerCase().split(/\s+/).filter(function (x) { return x.length > 3; }); return ds.some(function (d) { var e = d.toLowerCase(); var n = w.filter(function (x) { return e.indexOf(x) >= 0; }).length; return w.length && n / w.length > 0.6; }); }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function html(la, i, nangCao, tuoi) {
    return '<div class="w5">' + nam2h(la, i, nangCao, tuoi).map(function (h) {
      return '<section class="w5-h"><h5>' + esc(h.nhan) + ' <small>' + h.goi + '</small></h5><ul>' + h.y.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></section>";
    }).join("") + "</div>";
  }
  TV.nam2h = nam2h;
  TV.htmlNam2h = html;
})(window.TV);
