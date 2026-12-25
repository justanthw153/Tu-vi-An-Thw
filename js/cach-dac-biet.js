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
    var cat = dem(la, ["Tả Phụ", "Hữu Bật", "Văn Xương", "Văn Khúc", "Thiên Khôi", "Thiên Việt"], tam);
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
    // Thứ tự nổi bật cho Hồ sơ nhanh: 1 hiếm hoặc có tên nổi, 4 phổ biến hoặc chưa đủ bộ.
    var MUC = { "tam-khong": 1, "tam-hoa": 1, "song-loc": 2, "minh-loc": 2, "loc-ma-giao": 2, "loc-doi-ma": 3, "kim-du-gia": 2, "luc-cat": 2, "an-quy": 3, "quan-phuc": 3 };
    ra.forEach(function (x, k) {
      x.muc = MUC[x.id] || (x.id === "tu-duc" ? (/^Đủ/.test(x.y[0]) ? 1 : 4) : x.id === "tam-giai" ? (/^Đủ/.test(x.y[0]) ? 2 : 4) : 4); x.k = k;
    });
    ra.sort(function (a, b) { return a.muc - b.muc || a.k - b.k; });
    return ra;
  }
  TV.cachDacBiet = cachDacBiet;
})(window.TV);
