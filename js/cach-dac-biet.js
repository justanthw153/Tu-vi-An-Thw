/* Cách đặc biệt trên lá số: gom các cách có tên, mỗi cách một câu dễ hiểu và nguồn.
   Điều kiện lấy từ sổ tay (TH4-08, 10, 11; VCD-06; LQL-05, 07; NV vòng Lộc Tồn). Ngưỡng nào sổ tay chưa nêu thì ghi "Mình suy ra".
   Không luận giàu nghèo: cách liên quan tiền chỉ nói về cách nghĩ và cách kiếm. */
window.TV = window.TV || {};
(function (TV) {
  function ten(la, i) { return la.cung[i].ten; }
  function cungCo(la, sao) {
    var ra = [];
    for (var i = 0; i < 12; i++) if (la.cung[i].sao.concat(la.cung[i].phu).some(function (s) { return s.ten === sao; })) ra.push(i);
    return ra;
  }
  function dem(la, ds, vung) { return ds.filter(function (s) { return cungCo(la, s).some(function (i) { return vung.indexOf(i) >= 0; }); }); }
  // Mỗi cách: [tốt cho việc gì, lưu ý gì, loại để giải nghĩa phần giảm lực]. Mình suy ra từ nghĩa của cách đã nêu, chờ người dùng duyệt.
  var Y = {
    "tam-hoa": ["Hợp việc cần cả nguồn lực, quyền quyết và uy tín: làm nghề chuyên môn, đứng tên một mảng, gọi người cùng làm.", "Được nhiều thứ cùng lúc dễ ôm quá nhiều; chọn một hướng chính.", "tien"],
    "song-loc": ["Thuận cho việc mở nguồn thu (giữ lại được hay không còn do cách bạn quản): nhận việc có thưởng theo kết quả, tích góp đều, mở thêm một nguồn phụ.", "Có nguồn vào không tự thành của để dành. Tách phần giữ lại ngay khi có thu, và đừng quyết món lớn trong lúc đang hứng.", "tien"],
    "minh-loc": ["Thuận cho việc có một nguồn chính và thêm nguồn phụ: nghề tay trái, hoa hồng, người giới thiệu.", "Ghi rõ từng nguồn, làm đúng giấy tờ và thuế.", "tien"],
    "tu-duc": ["Tốt khi gặp rắc rối: tranh chấp, bệnh, hỏng việc thường còn đường lùi hoặc có người giúp gỡ. Hợp việc giúp người, chăm sóc, hòa giải.", "Sao giải không ngăn chuyện xảy ra, chỉ giúp nó nhẹ và dễ qua; vẫn phải phòng từ đầu.", "giai"],
    "tam-giai": ["Tốt cho lúc kẹt: tìm được cách gỡ thủ tục, hiểu lầm, việc đang bế tắc.", "Đừng vì hay thoát được mà liều thêm.", "giai"],
    "luc-cat": ["Tốt cho học hành, thi cử, làm việc nhóm, được người trên tiến cử.", "Người giúp chỉ giúp khi mình nói rõ mình cần gì.", "nguoi"],
    "an-quy": ["Tốt cho quan hệ lâu dài: được người nhớ ơn, quý mến, nhờ đó có cơ hội.", "Giữ lời hứa; tiếng tốt mất thì cách này mất phần lớn.", "nguoi"],
    "quan-phuc": ["Tốt khi cần che chở: môi trường có tổ chức, có người bảo lãnh.", "Đừng chủ quan vì tin mình gặp may.", "giai"],
    "loc-ma-giao": ["Tốt cho việc phải đi lại, xoay chuyển: kinh doanh, giao dịch, làm xa.", "Càng ngồi yên cách này càng ít dùng được; đi thì tính trước đường lui.", "tien"],
    "loc-doi-ma": ["Tốt khi ra ngoài tìm cơ hội, nguồn thu đến qua di chuyển, giao tiếp.", "Cơ hội đến nhanh, cần chốt có kiểm tra.", "tien"],
    "tam-ky": ["Tốt cho việc ra ngoài lập danh: thi tuyển, nhận chức, làm thương hiệu cá nhân.", "Lực nâng không che được sát tinh; vẫn phải làm chắc.", "danh"]
  };
  var Y_CHUNG = ["Cách này nâng phần đã nêu ở trên khi bạn chủ động dùng.", "Tên cách chỉ là xu hướng; kết quả còn do cách làm và hoàn cảnh.", "danh"];
  var GIAM = {
    "Địa Không": { tien: "tiền và kế hoạch dễ hụt giữa đường, khó giữ", giai: "đường gỡ có nhưng hay đổi phút chót", nguoi: "người hứa giúp dễ lỡ hẹn", danh: "danh tiếng khó bền nếu thiếu nền" },
    "Địa Kiếp": { tien: "có khoản mất hoặc chi đột ngột, nhất là khi ham làm lớn", giai: "gỡ được nhưng phải trả giá", nguoi: "quan hệ dễ đứt đột ngột vì chuyện lợi", danh: "lên nhanh cũng dễ xuống nhanh" },
    "Kình Dương": { tien: "kiếm được nhưng kèm tranh chấp, va chạm", giai: "gỡ xong vẫn còn sứt mẻ", nguoi: "người giúp dễ thành đối đầu nếu nói gắt", danh: "được việc mà mất lòng" },
    "Đà La": { tien: "tiền về chậm, hay bị treo", giai: "gỡ lâu, phải theo tới cùng", nguoi: "giúp đỡ đến trễ", danh: "công nhận đến muộn" },
    "Hỏa Tinh": { tien: "dễ quyết vội rồi tiếc", giai: "nóng lên thì làm chuyện nhỏ thành lớn", nguoi: "giận là mất người giúp", danh: "bùng rồi nguội" },
    "Linh Tinh": { tien: "kiếm tiền kèm căng ngầm, khó ngủ yên", giai: "chuyện đã gỡ mà lòng còn lo", nguoi: "để bụng làm quan hệ nguội dần", danh: "áp lực âm ỉ khi đứng trước việc lớn" },
    "Tuần": { tien: "nguồn vào bị bó, đến chậm hơn", giai: "cứu giải chậm một nhịp", nguoi: "phải qua trung gian mới được giúp", danh: "phải làm lại một lần mới được nhận" },
    "Triệt": { tien: "nguồn vào đứt quãng, nhất là trước khoảng 30 tuổi", giai: "lúc trẻ khó trông vào cứu giải", nguoi: "lúc trẻ ít người đỡ", danh: "khởi đầu hay gãy, về sau khá hơn" },
    "Hóa Kỵ": { tien: "có tiền vẫn lo, dễ xót và nghĩ quẩn", giai: "hiểu lầm kéo dài hơn chuyện thật", nguoi: "nói thật quá làm người giúp phật ý", danh: "dễ bị hiểu sai ý" }
  };
  function cachDacBiet(la) {
    var ra = [], iM = la.raw.menh, tam = [iM, (iM + 4) % 12, (iM + 8) % 12], tamX = tam.concat([(iM + 6) % 12]);
    var them = function (id, tenCach, y, nguon, can) { ra.push({ id: id, ten: tenCach, y: y, nguon: nguon, canCu: can || "" }); };
    var ds = function (a) { return a.join(", "); };

    // 1. Các cách Hóa và Lộc đã có sẵn bộ dò ở luan-hoa.js: dùng lại để hai nơi không lệch nhau.
    var H = TV.TU_HOA[la.raw.can], hoaTen = function (k) { return H[k]; };
    var luanHoa = TV.luanTuHoa ? TV.luanTuHoa(la) : { cach: [] };
    (luanHoa.cach || []).forEach(function (c) {
      var ma = c[1], dau = String(c[0]);
      if (ma === "TH4-08" && /^Cách Tam Hóa/.test(dau)) them("tam-hoa", "Tam Hóa", ["Lộc, Quyền, Khoa cùng hội ở Mệnh, Tài Bạch, Quan Lộc: về cơ bản là tốt, nhưng Hóa chỉ làm tăng thêm chứ không bảo đảm gì; nhiều cát tinh thì giỏi thật, nhiều sát tinh thì có thể chỉ trông có vẻ giỏi."], "TH4-08 [Cổ điển, Bài giảng]", "Hóa Lộc " + hoaTen(0) + ", Hóa Quyền " + hoaTen(1) + ", Hóa Khoa " + hoaTen(2));
      else if (ma === "TH4-10") them("song-loc", "Song Lộc", [dau.replace(/^Cách Song Lộc: /, "").replace(/^Hóa Lộc và Lộc Tồn cùng một cung: /, "Hóa Lộc và Lộc Tồn cùng một cung. ")], "TH4-10 [Cổ điển, Bài giảng]", "Hóa Lộc ở " + (cungCo(la, hoaTen(0)).map(function (i) { return ten(la, i); }).join(", ")) + "; Lộc Tồn ở " + cungCo(la, "Lộc Tồn").map(function (i) { return ten(la, i); }).join(", "));
      else if (ma === "TH4-11") them("minh-loc", "Minh Lộc ám Lộc", ["Hóa Lộc và Lộc Tồn ở hai cung nhị hợp: có nguồn thu chính thức và thêm nguồn ngầm; ngầm ở đây không có nghĩa là mờ ám."], "TH4-11 [Cổ điển, Bài giảng]", "Hóa Lộc và Lộc Tồn ở hai cung nhị hợp");
    });

    // 2. Đắc Tam Không: Thiên Không, Địa Không và Tuần cùng ở một cung vô chính diệu; Triệt không tính (VCD-06).
    for (var i = 0; i < 12; i++) {
      var c = la.cung[i], co = c.sao.concat(c.phu).map(function (s) { return s.ten; });
      if (!c.sao.length && c.tuan && co.indexOf("Thiên Không") >= 0 && co.indexOf("Địa Không") >= 0)
        them("tam-khong", "Đắc Tam Không", ["Thiên Không, Địa Không và Tuần cùng ở cung " + c.ten + " (cung không có chính tinh). Sách cổ cho là cách khác thường; Triệt thì không tính vào cách này."], "VCD-06 [Bài giảng]", c.ten + ": Thiên Không, Địa Không, Tuần");
    }

    // 3. Tứ Đức và Tam Giải: nhóm sao giải ách. Sổ tay chưa nêu ngưỡng "đủ bộ", nên lấy tam hợp và xung chiếu Mệnh (Mình suy ra).
    var duc = dem(la, ["Thiên Đức", "Nguyệt Đức", "Phúc Đức", "Long Đức"], tamX);
    if (duc.length >= 3) them("tu-duc", "Tứ Đức", [(duc.length === 4 ? "Đủ bốn đức" : "Có " + duc.length + "/4 đức") + " hội về Mệnh: nhóm sao giải ách, giúp giảm bớt tai ương, gặp việc khó thường có người hoặc đường gỡ. Thiên Đức là đức của trời, Nguyệt Đức là đức hy sinh yêu thương, Phúc Đức là đức do mình tạo ra, Long Đức là đức của người đứng đầu."], "LQL-07 [Bài giảng]; ngưỡng ≥3 sao trong tam hợp và xung chiếu là Mình suy ra", ds(duc));
    var giai = dem(la, ["Thiên Giải", "Địa Giải", "Giải Thần"], tamX);
    if (giai.length >= 2) them("tam-giai", "Tam Giải", [(giai.length === 3 ? "Đủ ba sao giải" : "Có " + giai.length + "/3 sao giải") + " hội về Mệnh: nhóm sao giải ách trừ tai, việc xấu đến thì dễ có lối thoát."], "LQL-07 [Bài giảng]; ngưỡng ≥2 sao là Mình suy ra", ds(giai));

    // 4. Lục cát hội Mệnh Tài Quan (LQL-05).
    var cat = dem(la, ["Tả Phù", "Hữu Bật", "Văn Xương", "Văn Khúc", "Thiên Khôi", "Thiên Việt"], tam);
    if (cat.length >= 4) them("luc-cat", "Lục cát hội tụ", ["Mệnh, Tài, Quan hội " + cat.length + "/6 sao cát (Tả Hữu, Xương Khúc, Khôi Việt): được người giúp, có tài, gặp việc dễ có người nâng đỡ." + (cat.length === 6 ? " Đủ cả sáu sao thì sách cho là rất đẹp." : "")], "LQL-05 [Bài giảng]; ngưỡng ≥4 sao là Mình suy ra", ds(cat));

    // 5. Ân Quang Thiên Quý; Thiên Quan Thiên Phúc hội Mệnh Tài Quan: cát cách chưa đến đại thượng cách (LQL-05).
    var aq = dem(la, ["Ân Quang", "Thiên Quý"], tam), qp = dem(la, ["Thiên Quan", "Thiên Phúc"], tam);
    if (aq.length === 2) them("an-quy", "Ân Quang Thiên Quý", ["Hai sao Ân Quang và Thiên Quý cùng hội Mệnh, Tài, Quan: cát cách, hay được người giúp đỡ và quý mến, nhưng chưa tới mức đại thượng cách."], "LQL-05 [Bài giảng]", ds(aq));
    if (qp.length === 2) them("quan-phuc", "Thiên Quan Thiên Phúc", ["Thiên Quan và Thiên Phúc cùng hội Mệnh, Tài, Quan: cát cách, có phúc che chở, nhưng chưa tới mức đại thượng cách."], "LQL-05 [Bài giảng]", ds(qp));

    // 6. Lộc Mã: Lộc Tồn hoặc Hóa Lộc đồng cung hoặc đối cung Thiên Mã (Nam Việt dẫn cổ điển). Định nghĩa đồng cung, đối cung là Mình suy ra.
    var ma = cungCo(la, "Thiên Mã"), loc = cungCo(la, "Lộc Tồn").concat(cungCo(la, hoaTen(0)));
    ma.forEach(function (m) {
      var co = la.cung[m], xau = co.tuan || co.triet || ["Địa Không", "Địa Kiếp"].some(function (s) { return co.phu.some(function (p) { return p.ten === s; }); });
      loc.forEach(function (l) {
        if (l === m) them("loc-ma-giao", "Lộc Mã giao trì", ["Lộc và Mã cùng một cung " + co.ten + ": hợp buôn bán và nghề đi lại xa." + (xau ? " Gặp Tuần, Triệt hoặc Không, Kiếp ở cung này nên kiếm được mà khó giữ." : "")], "NV vòng Lộc Tồn [Cổ điển, Nam Việt dẫn]", co.ten);
        else if ((l + 6) % 12 === m) them("loc-doi-ma", "Lộc đối Mã", ["Lộc ở cung " + ten(la, l) + " đối với Mã ở cung " + co.ten + ": cách xem cổ cho rằng thành công thường đến khi làm ở xa."], "NV vòng Lộc Tồn [Cổ điển, Nam Việt dẫn]", ten(la, l) + " đối " + co.ten);
      });
    });

    // 7. Tử Vi hoặc Thiên Phủ hội Thiên Mã trong tam phương Mệnh: "kim dư giá" (LQL-05).
    var tp = dem(la, ["Tử Vi", "Thiên Phủ"], tamX), mt = dem(la, ["Thiên Mã"], tamX);
    if (tp.length && mt.length) them("kim-du-gia", "Kim dư giá", ["Tử Vi hoặc Thiên Phủ hội Thiên Mã trong tam phương Mệnh: sách cổ ví như ngựa quý kéo xe vua, cho là cách đẹp, nhất là khi Mã được các sao tốt đi kèm."], "LQL-05 [Bài giảng]; vùng tam phương (tam hợp và xung chiếu) là Mình suy ra", ds(tp.concat(mt)));
    // 8. Cách bổ sung từ tệp "Các Cách Cục Đặc Biệt Tử Vi" (bản tổng hợp từ sách và trang mạng, không phải bài giảng).
    // Các khẳng định về vị trí sao trong tệp đã được kiểm bằng bộ an sao của app. Lời bài giảng khác thì giữ cả hai, đánh dấu ⚠.
    var TH = "Tệp Các Cách Cục Đặc Biệt [Tổng hợp]";
    var m12 = function (x) { return ((x % 12) + 12) % 12; };
    var o = function (sao) { var r = cungCo(la, sao); return r.length ? r[0] : -1; };
    var coO = function (i, sao) { return cungCo(la, sao).indexOf(i) >= 0; };
    var trong = function (vung, i) { return vung.indexOf(i) >= 0; };
    var chi = function (i) { return la.cung[i].chi; };
    var sang = function (sao) { var r = ""; la.cung.forEach(function (c) { c.sao.forEach(function (s) { if (s.ten === sao) r = s.doSang; }); }); return r === "M" || r === "V" || r === "Đ"; };
    var giap = function (a, b, i) { return a >= 0 && b >= 0 && ((a === m12(i + 1) && b === m12(i - 1)) || (a === m12(i - 1) && b === m12(i + 1))); };
    var hoa = [0, 1, 2, 3].map(function (k) { return o(hoaTen(k)); }), vcd = !la.cung[iM].sao.length;
    // Điều làm giảm lực: xét tại chính các cung chứa sao của cách; Hóa Kỵ xét cả tam phương Mệnh.
    var giamLuc = function (cungs) {
      var r = [], cc = cungs.filter(function (x, i, a) { return x >= 0 && a.indexOf(x) === i; });
      if (trong(tamX, hoa[3]) || trong(cc, hoa[3])) r.push("Hóa Kỵ ở " + ten(la, hoa[3]));
      cc.forEach(function (i) {
        var c = la.cung[i], x = [];
        if (c.tuan) x.push("Tuần"); if (c.triet) x.push("Triệt");
        ["Địa Không", "Địa Kiếp", "Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh"].forEach(function (s) { if (coO(i, s)) x.push(s); });
        if (x.length) r.push(ds(x) + " ở " + c.ten);
      });
      return r;
    };
    var noiGiam = function (cungs) { var r = giamLuc(cungs); return r.length ? "Điều làm giảm lực trên lá số này: " + r.join("; ") + "." : "Không thấy yếu tố phá cách rõ ở các cung liên quan."; };
    // Cung cần soát phần giảm lực của từng cách: Mệnh và nơi đóng các sao làm nên cách.
    var oCua = function (a) { return a.map(function (t) { return o(t); }); };
    var LIEN = { "tam-hoa": hoa.slice(0, 3), "tam-ky": hoa.slice(0, 3), "song-loc": [hoa[0], o("Lộc Tồn")], "minh-loc": [hoa[0], o("Lộc Tồn")],
      "tu-duc": [iM].concat(oCua(["Thiên Đức", "Nguyệt Đức", "Phúc Đức", "Long Đức"])), "tam-giai": [iM].concat(oCua(["Thiên Giải", "Địa Giải", "Giải Thần"])),
      "hoa-tham": [o("Tham Lang")], "linh-tham": [o("Tham Lang")], "luc-cat": tam, "an-quy": tam, "quan-phuc": tam, "loc-ma-giao": [o("Thiên Mã")], "loc-doi-ma": [o("Thiên Mã")] };
    ra.forEach(function (x) {
      var y = Y[x.id] || Y_CHUNG, loai = y[2], cc = (LIEN[x.id] || [iM]).filter(function (v, k, a) { return v >= 0 && a.indexOf(v) === k; });
      x.tot = y[0]; x.luu = y[1];
      // Phần giảm lực đã tách thành mục riêng (x.giam), bỏ câu gộp trong lời chính.
      x.y = x.y.map(function (v) { return v.replace(/\s*(Điều làm giảm lực trên lá số này|Không thấy yếu tố phá cách rõ)[^.]*\./g, "").trim(); }).filter(Boolean);
      x.giam = [];
      cc.forEach(function (i) {
        var c = la.cung[i], co = ["Địa Không", "Địa Kiếp", "Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh"].filter(function (s) { return coO(i, s); });
        if (c.tuan) co.push("Tuần"); if (c.triet) co.push("Triệt");
        if (hoa[3] === i) co.push("Hóa Kỵ");
        if (co.length) x.giam.push(co.join(", ") + " ở " + c.ten + ": " + co.map(function (s) { return GIAM[s][loai]; }).filter(function (v, k, a) { return a.indexOf(v) === k; }).join("; ") + ".");
      });
    });

    // Tam Kỳ gồm cả Thiên Di; tam hợp đủ cả ba thì đã là Tam Hóa ở trên. Tam Hóa Liên Châu: ba Hóa cát ở Mệnh, Phụ Mẫu, Huynh Đệ, mỗi cung một sao.
    var catHoa = hoa.slice(0, 3), lien = [iM, m12(iM + 1), m12(iM - 1)];
    if (catHoa.every(function (i) { return trong(tamX, i); }) && !ra.some(function (x) { return x.id === "tam-hoa"; }))
      them("tam-ky", "Tam Kỳ Gia Hội", ["Lộc, Quyền, Khoa cùng hội về Mệnh, có tính cả cung Thiên Di: tài, quyền và danh cùng được nâng, nhất là khi ra ngoài. Ba Hóa là lực nâng chứ không phải lá chắn, không xóa được cách xấu sẵn có.", noiGiam(catHoa)], TH, catHoa.map(function (i, k) { return "Hóa " + ["Lộc", "Quyền", "Khoa"][k] + " ở " + ten(la, i); }).join(", "));
    if (catHoa.every(function (i, k) { return trong(lien, i) && catHoa.indexOf(i) === k; })) {
      var dut = trong(lien, hoa[3]) || lien.some(function (i) { return la.cung[i].tuan || la.cung[i].triet; });
      them("lien-chau", "Tam Hóa Liên Châu", ["Lộc, Quyền, Khoa nằm liền nhau ở Mệnh, Phụ Mẫu, Huynh Đệ: người thân cận như cha mẹ, anh em, đồng nghiệp cùng sáng và nâng đỡ bạn.", dut ? "Chuỗi bị đứt vì có Hóa Kỵ hoặc Tuần, Triệt chen vào ba cung này, nên sức nâng giảm rõ." : "Chuỗi không bị Hóa Kỵ hay Tuần, Triệt cắt ngang."], TH, catHoa.map(function (i, k) { return "Hóa " + ["Lộc", "Quyền", "Khoa"][k] + " ở " + ten(la, i); }).join(", "));
    }

    // Tam Không theo cách xem thứ hai: Mệnh vô chính diệu, ba sao Không chia ra các cung chiếu về Mệnh.
    if (vcd && !ra.some(function (x) { return x.id === "tam-khong" && x.canCu.indexOf("Mệnh:") === 0; })) {
      var tk = o("Thiên Không"), dk = o("Địa Không"), tuan = [];
      la.cung.forEach(function (c, i) { if (c.tuan) tuan.push(i); });
      var du = function (vung) { return trong(vung, tk) && trong(vung, dk) && tuan.some(function (i) { return trong(vung, i); }); };
      var thu = tk === iM || dk === iM || trong(tuan, iM), hanh = la.banMenh.hanh;
      var viTri = "Thiên Không ở " + ten(la, tk) + ", Địa Không ở " + ten(la, dk) + ", Tuần ở " + tuan.map(function (i) { return ten(la, i); }).join(" và ") + "; bản mệnh " + hanh;
      var khac = " ⚠ Bài giảng chỉ tính Đắc Tam Không khi ba sao cùng ở một cung không có chính tinh.";
      if (thu && du(tam)) them("tam-khong-hop", "Đắc Tam Không (thế hợp chiếu)", ["Mệnh không có chính tinh, một sao Không đóng ở Mệnh, các sao còn lại từ Tài Bạch, Quan Lộc chiếu về. Có cách xem cho rằng đây là thế bật lên đột ngột từ nền trống, biến khó thành dễ.",
        hanh === "Hỏa" ? "Bản mệnh Hỏa là hợp cách này nhất." : hanh === "Kim" ? "Bản mệnh Kim hợp cách này, chỉ sau mệnh Hỏa." : hanh === "Mộc" ? "Bản mệnh Mộc lại kém hợp, dễ hao sức vì chính cách này." : "Bản mệnh " + hanh + " không thuộc nhóm hợp nhất (Hỏa, rồi đến Kim), nên đừng trông vào sự đột phá.", khac.trim()], TH + "; khác VCD-06 [Bài giảng]", viTri);
      else if (thu && du(tamX)) them("tam-khong-kien", "Kiến Tam Không", ["Mệnh không có chính tinh, các sao Không rải ở Mệnh, Thiên Di, Tài Bạch, Quan Lộc. Cách này dễ làm việc tốt thành hụt: ý tưởng lớn mà khó giữ thành quả, có rồi lại trôi.", "Nên chốt từng phần nhỏ, có giấy tờ và người cùng giữ." + khac], TH + "; khác VCD-06 [Bài giảng]", viTri);
      else if (!thu && du(tamX)) them("tam-khong-ngo", "Ngộ Tam Không", ["Mệnh không có chính tinh, cả ba sao Không từ ngoài chiếu vào. Đây là thế khó nhất trong ba thế Tam Không: đường đời nhiều thăng trầm, dễ mất thứ tưởng đã chắc.", "Nên có khoản dự phòng và tránh dồn hết vào một chỗ." + khac], TH + "; khác VCD-06 [Bài giảng]", viTri);
    }

    // Lộc Mã: sao đi cùng Thiên Mã đổi sắc thái của cách.
    ra.forEach(function (x) {
      if (x.id !== "loc-ma-giao" && x.id !== "loc-doi-ma") return;
      var i = o("Thiên Mã"), y = [];
      if (coO(i, "Đà La")) y.push("Mã đi cùng Đà La gọi là Triết Túc Mã, ngựa đau chân: muốn đi mà hay bị kéo lại, dễ ham chơi hơn làm.");
      if (coO(i, "Hỏa Tinh") || coO(i, "Linh Tinh")) y.push("Mã đi cùng Hỏa Tinh hoặc Linh Tinh: có tiền nhờ bôn ba, lao lực.");
      if (coO(i, "Văn Xương") || coO(i, "Văn Khúc")) y.push("Mã đi cùng Văn Xương hoặc Văn Khúc: làm ra nhẹ nhàng hơn, nhờ chữ nghĩa và tài nghệ.");
      if (y.length) { x.y = x.y.concat(y); x.nguon += "; sao đi cùng Mã: " + TH; }
    });

    // Nhật Nguyệt: các thế có tên, xét tại Mệnh.
    var D = o("Thái Dương"), A = o("Thái Âm"), cM = chi(iM), nn = false;
    var nhat = function (id, t, y) { nn = true; them(id, t, [y], TH, "Mệnh ở " + cM + "; Thái Dương ở " + chi(D) + ", Thái Âm ở " + chi(A)); };
    if (vcd && cM === "Mùi" && chi(D) === "Mão" && chi(A) === "Hợi") nhat("minh-chau", "Minh Châu Xuất Hải", "Mệnh ở Mùi không có chính tinh, Thái Dương ở Mão và Thái Âm ở Hợi đều sáng, cùng chiếu về: học và làm đều dễ nổi, sôi nổi và có tiếng.");
    else if ((cM === "Sửu" && chi(D) === "Tỵ" && chi(A) === "Dậu") || (vcd && cM === "Ngọ" && chi(D) === "Dần" && chi(A) === "Tý")) nhat("tinh-minh", "Nhật Nguyệt Tịnh Minh", "Thái Dương và Thái Âm đều sáng, cùng chiếu về Mệnh: đầu óc sáng, học tốt, hợp vai trò phò tá, cố vấn cho người đứng đầu.");
    else if (vcd && trong(tamX, D) && trong(tamX, A) && sang("Thái Dương") && sang("Thái Âm")) nhat("hu-khong", "Nhật Nguyệt Chiếu Hư Không", "Mệnh không có chính tinh mà được Thái Dương, Thái Âm sáng chiếu về: thông minh, học một hiểu nhiều.");
    if (D === iM && cM === "Ngọ") nhat("nhat-le", "Nhật Lệ Trung Thiên", "Thái Dương ở Ngọ tại Mệnh, mặt trời giữa trưa: rực rỡ, dễ được chú ý; đi kèm là khó giấu mình và dễ quá tay.");
    if (D === iM && cM === "Mão") nhat("loi-mon", "Nhật Xuất Lôi Môn", "Thái Dương ở Mão tại Mệnh, mặt trời mới mọc: đang lên, danh tiếng khi đã vang thì vang rộng, cả tiếng tốt lẫn tiếng xấu.");
    if (A === iM && cM === "Hợi") nhat("thien-mon", "Nguyệt Lãng Thiên Môn", "Thái Âm ở Hợi tại Mệnh, trăng sáng ở cửa trời: vị trí sáng nhất của Thái Âm, tinh tế và sâu.");
    if (A === iM && cM === "Tý") nhat("thuong-hai", "Nguyệt Cư Thương Hải", "Thái Âm ở Tý tại Mệnh, trăng trên biển: nhạy cảm, tinh tế, nội tâm phong phú.");
    if (D === iM && coO(iM, "Cự Môn")) nhat("cu-nhat", "Cự Nhật đồng cung", "Cự Môn và Thái Dương cùng ở Mệnh tại " + cM + ": cá tính mạnh, nói giỏi, hợp truyền thông, luật, ngoại giao, giảng dạy." + (cM === "Thân" ? " Ở Thân mặt trời đã xế nên kém hơn ở Dần: hăng lúc đầu, dễ đuối về sau." : " Ở Dần mặt trời đang lên nên đẹp hơn ở Thân."));

    // Khôi Việt, Tả Hữu quanh Mệnh.
    var kh = o("Thiên Khôi"), vi = o("Thiên Việt");
    if ((kh === iM && vi === m12(iM + 6)) || (vi === iM && kh === m12(iM + 6))) them("toa-quy", "Tọa Quý Hướng Quý", ["Thiên Khôi và Thiên Việt, một sao ở Mệnh, một sao ở Thiên Di đối diện: ở nhà hay ra ngoài đều dễ gặp người bề trên nâng đỡ và mở cơ hội."], TH, "Khôi ở " + ten(la, kh) + ", Việt ở " + ten(la, vi));
    if (giap(kh, vi, iM)) them("giap-khoi-viet", "Khôi Việt giáp Mệnh", ["Thiên Khôi và Thiên Việt kẹp hai bên Mệnh: người lớn, cấp trên hay mở lối cho bạn."], TH, "Khôi ở " + ten(la, kh) + ", Việt ở " + ten(la, vi));
    if (giap(o("Tả Phù"), o("Hữu Bật"), iM)) them("giap-ta-huu", "Tả Hữu giáp Mệnh", ["Tả Phù và Hữu Bật kẹp hai bên Mệnh: có người kề vai, đồng đội và cấp dưới giúp sức."], TH, "Tả Phù ở " + ten(la, o("Tả Phù")) + ", Hữu Bật ở " + ten(la, o("Hữu Bật")));

    // Tam Minh và Song Long.
    var tmi = dem(la, ["Đào Hoa", "Hồng Loan", "Thiên Hỉ"], tamX);
    if (tmi.length === 3) {
      var iDao = cungCo(la, "Đào Hoa").concat(cungCo(la, "Hồng Loan")), am = ["Thiên Riêu", "Đà La", "Hóa Kỵ"].filter(function (s) { return iDao.some(function (i) { return s === "Hóa Kỵ" ? hoa[3] === i : coO(i, s); }); });
      them("tam-minh", "Tam Minh", ["Đào Hoa, Hồng Loan, Thiên Hỉ cùng hội về Mệnh: duyên dáng, dễ được mến, dễ nổi tiếng khi còn trẻ." + (iDao.some(function (i) { return coO(i, "Phục Binh"); }) ? " Đào Hồng đi cùng Phục Binh: tình cảm dễ có chuyện lén lút, người thứ ba." : "") + (am.length ? " Đào Hồng đi cùng " + ds(am) + ": dễ gặp lừa dối trong tình cảm." : "")], TH, ds(tmi));
    }
    if (coO(iM, "Long Đức") && coO(iM, "Thanh Long")) them("song-long", "Song Long", ["Long Đức và Thanh Long cùng ở Mệnh: hiền hòa, hay gặp may, việc khó thường có người gỡ."], TH, "Mệnh: Long Đức, Thanh Long");

    // Cách khó và cách hai mặt: nói thẳng, chỉ xét ở các cung chính.
    var CHINH = ["Mệnh", "Tài Bạch", "Quan Lộc"], cungChinh = function (i) { return i >= 0 && (CHINH.indexOf(ten(la, i)) >= 0 || la.cung[i].laThan); };
    var tt = o("Thiên Tướng"), ke = ["Kình Dương", "Thiên Hình"].filter(function (s) { return giap(o(s), hoa[3], tt); });
    if (ke.length && cungChinh(tt)) them("hinh-ky", "Hình Kỵ Giáp Ấn", ["Thiên Tướng (con dấu, quyền hạn) ở cung " + ten(la, tt) + " bị " + ds(ke) + " và Hóa Kỵ kẹp hai bên: quyền hạn dễ bị bó, dễ vướng giấy tờ, pháp lý hoặc thị phi nặng.", "Nên đọc kỹ trước khi ký, không đứng tên hay bảo lãnh thay người khác."], TH, ds(ke) + " và Hóa Kỵ giáp " + ten(la, tt));
    var tl = o("Tham Lang");
    ["Hỏa Tinh", "Linh Tinh"].forEach(function (s) {
      if (coO(tl, s) && cungChinh(tl)) them(s === "Hỏa Tinh" ? "hoa-tham" : "linh-tham", s === "Hỏa Tinh" ? "Hỏa Tham" : "Linh Tham", ["Tham Lang gặp " + s + " ở cung " + ten(la, tl) + ": dễ bứt phá nhanh và bất ngờ khi gặp thời." + (sang("Tham Lang") ? "" : " Tham Lang ở đây không sáng nên dễ thành nóng vội, lên nhanh xuống cũng nhanh."), noiGiam([tl].filter(function () { return hoa[3] === tl || coO(tl, "Địa Không") || coO(tl, "Địa Kiếp"); }))].slice(0, hoa[3] === tl || coO(tl, "Địa Không") || coO(tl, "Địa Kiếp") ? 2 : 1), TH, ten(la, tl) + ": Tham Lang, " + s);
    });
    var kd = o("Kình Dương"), chieu = [kd, m12(kd + 4), m12(kd + 8), m12(kd + 6)];
    if (chi(kd) === "Ngọ" && (ten(la, kd) === "Mệnh" || ten(la, kd) === "Quan Lộc") && trong(chieu, o("Thiên Hình")) && trong(chieu, o("Thiên Mã"))) {
      var tot = [["Hóa Lộc", hoa[0]], ["Lộc Tồn", o("Lộc Tồn")], ["Hóa Quyền", hoa[1]], ["Thiên Khôi", kh]].filter(function (x) { return trong(chieu, x[1]); }).map(function (x) { return x[0]; });
      them("ma-dau", "Mã Đầu Đới Kiếm", ["Kình Dương ở Ngọ tại cung " + ten(la, kd) + ", có Thiên Hình và Thiên Mã hội: một cách có hai kết cục. Có sao tốt đỡ thì gan góc, hợp nơi nguy hiểm, xa nhà, việc cần kỷ luật; không có thì dễ va chạm, thương tích.", tot.length ? "Lá số này có " + ds(tot) + " hội vào nên nghiêng về mặt mạnh, dù vẫn cần giữ an toàn." : "Lá số này không thấy sao Lộc, Quyền hay Khôi hội vào nên nghiêng về mặt khó: giữ an toàn khi đi lại và làm việc với máy móc, vật sắc. Đây là luận, thực tế quan trọng hơn."], TH, ten(la, kd) + " ở Ngọ: Kình Dương; hội Thiên Hình, Thiên Mã");
    }
    if (cungChinh(hoa[3]) && giap(o("Địa Không"), o("Địa Kiếp"), hoa[3])) them("khong-kiep-ky", "Không Kiếp giáp Kỵ", ["Hóa Kỵ ở cung " + ten(la, hoa[3]) + " bị Địa Không, Địa Kiếp kẹp hai bên: vất vả, dễ hao hụt lớn và bất ngờ.", "Nên giữ khoản dự phòng, tránh vay nặng và tránh quyết định vội."], TH, "Địa Không, Địa Kiếp giáp " + ten(la, hoa[3]));

    // Thứ tự nổi bật cho Hồ sơ nhanh: 1 hiếm hoặc có tên nổi, 4 phổ biến hoặc chưa đủ bộ.
    var MUC = { "tam-khong": 1, "tam-hoa": 1, "song-loc": 2, "minh-loc": 2, "loc-ma-giao": 2, "loc-doi-ma": 3, "kim-du-gia": 2, "luc-cat": 2, "an-quy": 3, "quan-phuc": 3,
      "tam-ky": 1, "lien-chau": 1, "tam-khong-hop": 1, "tam-khong-kien": 1, "tam-khong-ngo": 1, "minh-chau": 1, "tinh-minh": 1, "hu-khong": 2, "nhat-le": 2, "loi-mon": 2, "thien-mon": 2, "thuong-hai": 2, "cu-nhat": 2,
      "toa-quy": 1, "giap-khoi-viet": 2, "giap-ta-huu": 2, "tam-minh": 3, "song-long": 3, "hinh-ky": 1, "hoa-tham": 2, "linh-tham": 2, "ma-dau": 1, "khong-kiep-ky": 1 };
    ra.forEach(function (x, k) {
      x.muc = MUC[x.id] || (x.id === "tu-duc" ? (/^Đủ/.test(x.y[0]) ? 1 : 4) : x.id === "tam-giai" ? (/^Đủ/.test(x.y[0]) ? 2 : 4) : 4); x.k = k;
    });
    ra.sort(function (a, b) { return a.muc - b.muc || a.k - b.k; });
    return ra;
  }
  TV.cachDacBiet = cachDacBiet;
})(window.TV);
