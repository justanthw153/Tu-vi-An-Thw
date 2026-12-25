/* Nhận diện cách cục đặc biệt theo SPEC "Cách cục đặc biệt và dự đoán nghề nghiệp" (Phần 2 và 3).
   Vào: palaces[12] = { chiIndex, chinhTinh[], phuTinh[], hasTuan, hasTriet }; 0 = Tý ... 11 = Hợi.
   Ra: [{ code, ten, type: "cat" | "hung", y, canCu, flag_pha_cach, phaCach[] }].
   Chỉ đọc vị trí sao, không cộng trừ số sao. Cách tốt không xóa cách xấu: hai loại được trả về song song. */
(function (goc) {
  var CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  var KHAC_TEN = { "Tả Phụ": "Tả Phù", "Thiên Hỷ": "Thiên Hỉ", "Hỷ Thần": "Hỉ Thần" };
  function mod12(n) { return ((n % 12) + 12) % 12; }

  function evaluateCachCuc(palaces, menhIdx, quanIdx, options) {
    var banMenh = (options || {}).banMenh || "", P = palaces.map(function (p) {
      var t = {}; (p.chinhTinh || []).concat(p.phuTinh || []).forEach(function (s) { t[KHAC_TEN[s] || s] = 1; });
      return { sao: t, chinh: p.chinhTinh || [], tuan: !!p.hasTuan, triet: !!p.hasTriet };
    });
    var M = mod12(menhIdx), tam = [M, mod12(M + 4), mod12(M + 8)], tptc = tam.concat(mod12(M + 6)), giapM = [mod12(M - 1), mod12(M + 1)], nhiHop = mod12(13 - M);
    var vcd = !P[M].chinh.length, ra = [];
    var co = function (i, s) { return !!P[mod12(i)].sao[s]; };
    var o = function (s) { for (var i = 0; i < 12; i++) if (P[i].sao[s]) return i; return -1; };
    var trong = function (v, s) { var i = o(s); return i >= 0 && v.indexOf(i) >= 0; };
    var loc = function (ds, v) { return ds.filter(function (s) { return trong(v, s); }); };
    var giap = function (i, a, b) { var x = mod12(i - 1), y = mod12(i + 1); return (co(x, a) && co(y, b)) || (co(y, a) && co(x, b)); };
    var docToa = function (s) { return P[M].chinh.length === 1 && P[M].chinh[0] === s; };
    // Yếu tố phá chung: xét tại đúng các cung chứa sao của cách.
    var phaTai = function (cungs, khongTuanTriet) {
      var r = [];
      cungs.filter(function (i, k, a) { return i >= 0 && a.indexOf(i) === k; }).forEach(function (i) {
        ["Hóa Kỵ", "Địa Không", "Địa Kiếp", "Kình Dương", "Đà La"].forEach(function (s) { if (co(i, s)) r.push(s + " ở " + CHI[i]); });
        if (!khongTuanTriet) { if (P[i].tuan) r.push("Tuần ở " + CHI[i]); if (P[i].triet) r.push("Triệt ở " + CHI[i]); }
      });
      return r;
    };
    var them = function (code, ten, type, y, saoCan, pha) {
      pha = (pha || []).filter(function (x, i, a) { return x && a.indexOf(x) === i; });
      ra.push({ code: code, ten: ten, type: type, y: y, canCu: saoCan, flag_pha_cach: pha.length > 0, phaCach: pha });
    };
    var noi = function (ds) { return ds.map(function (s) { return s + " ở " + CHI[o(s)]; }).join(", "); };
    var vt = function (ds) { return ds.map(o); };
    var HOA3 = ["Hóa Lộc", "Hóa Quyền", "Hóa Khoa"], x;

    /* A. Phụ tinh, cứu giải, Tứ Hóa */
    x = loc(["Thiên Đức", "Nguyệt Đức", "Phúc Đức", "Long Đức"], tptc);
    if (x.length >= 3) them("TU_DUC", "Tứ Đức", "cat", "Nhóm sao phúc thiện và giải ách hội về Mệnh: gặp việc khó thường có người hoặc có đường gỡ. Bộ này điều hòa, không tự tạo đột phá.", noi(x), vcd ? ["Thiên Hình", "Lưu Hà", "Kiếp Sát"].filter(function (s) { return co(M, s); }).map(function (s) { return s + " ở Mệnh không có chính tinh"; }) : []);
    x = loc(["Thiên Giải", "Địa Giải", "Giải Thần"], tptc);
    if (x.length >= 2) { var sat = loc(["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp"], tptc); them("TAM_GIAI", "Tam Giải", "cat", "Nhóm sao gỡ rối: việc xấu đến thì dễ có lối thoát. Gặp nhiều sát tinh thì chỉ đỡ bớt chứ không xóa được.", noi(x), sat.length >= 2 ? ["hội " + sat.length + " sát tinh: " + sat.join(", ")] : []); }

    var lt = o("Lộc Tồn"), hl = o("Hóa Lộc"), vungLoc = tptc.concat(nhiHop);
    if (lt >= 0 && hl >= 0 && vungLoc.indexOf(lt) >= 0 && vungLoc.indexOf(hl) >= 0) {
      if (lt === hl) them("SONG_LOC_TRUNG_PHUNG", "Song Lộc Trùng Phùng", "cat", "Hóa Lộc và Lộc Tồn cùng một cung: nghĩ về tiền nhiều, một bên muốn nhanh, một bên muốn chắc nên dễ giằng co. Sách cổ còn tranh luận thế này.", noi(["Lộc Tồn", "Hóa Lộc"]), phaTai([lt]));
      else them("SONG_LOC_TRIEU_VIEN", "Song Lộc Triều Viên", "cat", "Hóa Lộc và Lộc Tồn cùng chầu về Mệnh: không thiếu cách kiếm tiền, nhưng hay thấy chưa đủ.", noi(["Lộc Tồn", "Hóa Lộc"]), phaTai([lt, hl]));
    }
    var ma = o("Thiên Mã"), locM = loc(["Lộc Tồn", "Hóa Lộc"], tptc);
    if (tptc.indexOf(ma) >= 0 && locM.length) them("LOC_MA_GIAO_TRI", "Lộc Mã Giao Trì", "cat", "Lộc và Thiên Mã cùng hội về Mệnh: nhờ động mà có, hợp đi lại, giao thương, việc nhiều nơi.", noi(locM.concat("Thiên Mã")),
      (co(ma, "Đà La") ? ["Đà La cùng cung Thiên Mã (Triết Túc Mã): muốn đi mà bị kéo lại"] : []).concat(["Địa Không", "Địa Kiếp"].filter(function (s) { return locM.some(function (l) { return o(l) === o(s); }) || o(s) === ma; }).map(function (s) { return s + " cùng cung Lộc hoặc Mã (Lộc đảo Mã đảo): làm được mà khó giữ"; })));
    var hoaI = vt(HOA3);
    if (hoaI.every(function (i) { return tptc.indexOf(i) >= 0; })) them("TAM_KY_GIA_HOI", "Tam Kỳ Gia Hội", "cat", "Lộc, Quyền, Khoa cùng hội về Mệnh: tài, quyền và danh cùng được nâng. Đây là lực nâng, không phải lá chắn.", noi(HOA3), (trong(tptc, "Hóa Kỵ") ? ["Hóa Kỵ cùng hội ở " + CHI[o("Hóa Kỵ")]] : []).concat(phaTai(hoaI).filter(function (s) { return /^(Tuần|Triệt)/.test(s); })));
    var lien = [giapM[0], M, giapM[1]];
    if (lien.every(function (i) { return HOA3.filter(function (h) { return o(h) === i; }).length === 1; })) them("TAM_HOA_LIEN_CHAU", "Tam Hóa Liên Châu", "cat", "Lộc, Quyền, Khoa nằm liền ở Phụ Mẫu, Mệnh, Huynh Đệ: người thân cận cùng sáng và nâng đỡ bạn.", noi(HOA3), phaTai(lien).filter(function (s) { return !/^(Kình|Đà)/.test(s); }));
    var khong = ["Địa Không", "Thiên Không"], tuanO = []; P.forEach(function (p, i) { if (p.tuan) tuanO.push(i); });
    var duKhong = function (v) { return khong.every(function (s) { return trong(v, s); }) && tuanO.some(function (i) { return v.indexOf(i) >= 0; }); };
    if (vcd && duKhong(tptc)) {
      var toa = co(M, "Địa Không") || co(M, "Thiên Không") || P[M].tuan, can = noi(khong) + ", Tuần ở " + tuanO.map(function (i) { return CHI[i]; }).join(" và ");
      if (toa && duKhong(tam)) them("DAC_TAM_KHONG", "Đắc Tam Không", "cat", "Mệnh không có chính tinh, một sao Không ở Mệnh, các sao kia từ tam hợp chiếu về: có cách xem cho là thế bật lên đột ngột từ nền trống. Hợp nhất bản mệnh Hỏa, rồi đến Kim.", can, banMenh && banMenh !== "Hỏa" && banMenh !== "Kim" ? ["bản mệnh " + banMenh + " không thuộc nhóm hợp nhất"] : []);
      else them("KIEN_NGO_TAM_KHONG", toa ? "Kiến Tam Không" : "Ngộ Tam Không", "hung", "Mệnh không có chính tinh, ba sao Không hội về nhưng không đúng thế Đắc: việc dễ hụt, có rồi lại trôi. Nên chốt từng phần nhỏ và có khoản dự phòng.", can);
    }
    x = ["Long Trì", "Phượng Các", "Bạch Hổ", "Hoa Cái"];
    if (loc(x, tptc).length === 4) them("TU_LINH", "Tứ Linh", "cat", "Đủ Long, Phượng, Hổ, Cái hội về Mệnh: trọng danh dự, thanh cao, hợp việc cần tư cách và học thuật. ⚠ Có cách kể khác, lấy Giải Thần thay Bạch Hổ.", noi(x), []);
    x = ["Đào Hoa", "Hồng Loan", "Thiên Hỉ"];
    if (loc(x, tptc).length === 3) them("TAM_MINH", "Tam Minh", "cat", "Đào, Hồng, Hỉ hội về Mệnh: duyên dáng, dễ được mến và dễ nổi khi còn trẻ.", noi(x), []);
    if ((co(M, "Thiên Khôi") && co(M + 6, "Thiên Việt")) || (co(M, "Thiên Việt") && co(M + 6, "Thiên Khôi"))) them("TOA_QUY_HUONG_QUY", "Tọa Quý Hướng Quý", "cat", "Khôi và Việt đối nhau ở Mệnh và Thiên Di: ở đâu cũng dễ gặp người bề trên nâng đỡ.", noi(["Thiên Khôi", "Thiên Việt"]), phaTai([M, mod12(M + 6)]));

    /* B. Chính tinh và cổ cách */
    if (co(M, "Tử Vi") && loc(["Tả Phù", "Hữu Bật"], tptc).length === 2) them("QUAN_THAN_KHANH_HOI", "Quân Thần Khánh Hội", "cat", "Tử Vi ở Mệnh có Tả Phù, Hữu Bật phò: dễ có người giỏi đi cùng, hợp vai trò dẫn dắt.", noi(["Tử Vi", "Tả Phù", "Hữu Bật"]), phaTai([M]));
    if ((M === 2 || M === 8) && co(M, "Tử Vi") && co(M, "Thiên Phủ")) them("TU_PHU_DONG_CUNG", "Tử Phủ Đồng Cung", "cat", "Tử Vi và Thiên Phủ cùng ở Mệnh: vững, có tầm quản trị, đi chậm mà chắc.", noi(["Tử Vi", "Thiên Phủ"]), phaTai([M]).map(function (s) { return /^Địa/.test(s) ? s + " (lộ khố, của khó giữ)" : s; }));
    if (vcd && M === 7 && co(3, "Thái Dương") && co(3, "Thiên Lương") && co(11, "Thái Âm")) them("MINH_CHAU_XUAT_HAI", "Minh Châu Xuất Hải", "cat", "Mệnh ở Mùi trống, Nhật ở Mão và Nguyệt ở Hợi đều sáng chiếu về: học và làm đều dễ nổi.", noi(["Thái Dương", "Thiên Lương", "Thái Âm"]), phaTai([3, 11]));
    if ((M === 1 && co(5, "Thái Dương") && co(9, "Thái Âm")) || (vcd && M === 6 && co(2, "Thái Dương") && co(0, "Thái Âm"))) them("NHAT_NGUYET_TINH_MINH", "Nhật Nguyệt Tịnh Minh", "cat", "Nhật và Nguyệt đều sáng cùng chiếu Mệnh: đầu óc sáng, học tốt, hợp cố vấn, phò tá.", noi(["Thái Dương", "Thái Âm"]), phaTai(vt(["Thái Dương", "Thái Âm"])));
    x = loc(HOA3, tptc);
    if ((M === 0 || M === 6) && co(M, "Cự Môn") && x.length) them("THACH_TRUNG_AN_NGOC", "Thạch Trung Ẩn Ngọc", "cat", "Cự Môn ở Tý hoặc Ngọ có Hóa cát hội: tài năng như ngọc trong đá, phải mài giũa mới lộ, càng về sau càng rõ.", noi(["Cự Môn"].concat(x)), phaTai([M]));
    if ((M === 3 || M === 9) && co(M, "Cự Môn") && co(M, "Thiên Cơ")) them("CU_CO_DONG_LAM", "Cự Cơ Đồng Lâm", "cat", "Cự Môn và Thiên Cơ cùng ở Mệnh: nghĩ nhanh, phân tích sắc, nói có lý; dễ nghĩ quá nhiều.", noi(["Cự Môn", "Thiên Cơ"]), phaTai([M]));
    if (loc(["Thiên Phủ", "Thiên Tướng"], tptc).length === 2) them("PHU_TUONG_TRIEU_VIEN", "Phủ Tướng Triều Viên", "cat", "Thiên Phủ và Thiên Tướng cùng chầu về Mệnh: đáng tin, hợp quản lý, thương thuyết, giữ việc chung.", noi(["Thiên Phủ", "Thiên Tướng"]), phaTai(vt(["Thiên Phủ", "Thiên Tướng"])));
    if ((M === 2 || M === 8) && docToa("Liêm Trinh")) them("HUNG_TU_TRIEU_NGUYEN", "Hùng Tú Triều Nguyên", "cat", "Liêm Trinh một mình ở Dần hoặc Thân: có khí phách, nguyên tắc, giỏi giao tế và dễ có tiếng.", noi(["Liêm Trinh"]), phaTai([M]));
    if ([0, 2, 6, 8].indexOf(M) >= 0 && docToa("Thất Sát")) them("THAT_SAT_TRIEU_DAU", "Thất Sát Triều Đẩu / Ngưỡng Đẩu", "cat", "Thất Sát một mình ở thế đẹp: dám nhận việc khó, quyết đoán, tự mở đường.", noi(["Thất Sát"]), phaTai([M]));
    x = loc(["Hỏa Tinh", "Linh Tinh"], tptc);
    if (co(M, "Tham Lang") && x.length) them("THAM_HOA_LINH", "Tham Hỏa / Tham Linh Tương Phùng", "cat", "Tham Lang ở Mệnh hội Hỏa hoặc Linh: gặp thời thì bật lên rất nhanh" + ([1, 4, 7, 10].indexOf(M) >= 0 ? ", ở cung Mộ như lá số này là thế đẹp nhất." : "."), noi(["Tham Lang"].concat(x)), loc(["Địa Không", "Địa Kiếp", "Hóa Kỵ"], tptc).map(function (s) { return s + " cùng hội: lên nhanh, xuống cũng nhanh"; }));
    x = loc(["Hóa Lộc", "Lộc Tồn"], tptc);
    if (loc(["Thái Dương", "Thiên Lương", "Văn Xương"], tptc).length === 3 && x.length) them("DUONG_LUONG_XUONG_LOC", "Dương Lương Xương Lộc", "cat", "Thái Dương, Thiên Lương, Văn Xương gặp Lộc: hợp thi cử, học thuật, việc cần bằng cấp và uy tín.", noi(["Thái Dương", "Thiên Lương", "Văn Xương"].concat(x)), phaTai(vt(["Thái Dương", "Thiên Lương", "Văn Xương"])));

    /* C. Hung cách: nói thẳng nét khó, kèm cách phòng */
    var tt = o("Thiên Tướng"), hk = tt < 0 ? [] : ["Thiên Hình", "Kình Dương"].filter(function (s) { return giap(tt, s, "Hóa Kỵ"); });
    if (hk.length) them("HINH_KY_GIAP_AN", "Hình Kỵ Giáp Ấn", "hung", "Thiên Tướng bị " + hk.join(", ") + " và Hóa Kỵ kẹp hai bên: quyền hạn dễ bị bó, dễ vướng giấy tờ, pháp lý. Nên đọc kỹ trước khi ký, không đứng tên thay người khác.", noi(["Thiên Tướng"].concat(hk, "Hóa Kỵ")));
    if (co(6, "Kình Dương") && (M === 6 || mod12(quanIdx) === 6)) them("MA_DAU_DOI_KIEM", "Mã Đầu Đới Kiếm", "hung", "Kình Dương ở Ngọ tại " + (M === 6 ? "Mệnh" : "Quan Lộc") + ": gan góc, hợp việc khó và kỷ luật, nhưng dễ va chạm, thương tích. Giữ an toàn khi đi lại và dùng máy móc.", noi(["Kình Dương"]));
    x = ["Linh Tinh", "Văn Xương", "Đà La", "Vũ Khúc"];
    if (loc(x, tptc).length === 4) them("LINH_XUONG_DA_VU", "Linh Xương Đà Vũ", "hung", "Bốn sao này cùng hội về Mệnh: dễ có cú vấp lớn về tiền và giấy tờ, thường do chủ quan. Nên có người thứ hai kiểm tra trước việc lớn.", noi(x));
    if (giap(M, "Kình Dương", "Đà La")) them("KINH_DA_GIAP_MENH", "Kình Đà Giáp Mệnh", "hung", "Kình Dương và Đà La kẹp hai bên Mệnh: dễ thấy bị ép, tiến lui đều vướng. Nên giữ ranh giới rõ với người thân cận.", noi(["Kình Dương", "Đà La"]));
    if (giap(M, "Địa Không", "Địa Kiếp")) them("KHONG_KIEP_GIAP_MENH", "Không Kiếp Giáp Mệnh", "hung", "Địa Không và Địa Kiếp kẹp hai bên Mệnh: hay hụt chỗ dựa, dễ hao hụt bất ngờ. Nên có khoản dự phòng, tránh vay nặng.", noi(["Địa Không", "Địa Kiếp"]));
    // SPEC không giới hạn vùng; ở đây chỉ xét Lộc hội về Mệnh, vì xét cả 12 cung thì gần như lá số nào cũng dính.
    var pha = []; ["Lộc Tồn", "Hóa Lộc"].forEach(function (l) {
      var i = o(l); if (tptc.indexOf(i) < 0) return;
      [i, mod12(i + 6)].forEach(function (j) { var kieu = j === i ? " cùng cung " : " xung chiếu "; ["Địa Không", "Địa Kiếp", "Hóa Kỵ"].forEach(function (s) { if (co(j, s)) pha.push(s + kieu + l); }); if (P[j].tuan) pha.push("Tuần" + kieu + l); if (P[j].triet) pha.push("Triệt" + kieu + l); });
    });
    if (pha.length) them("LOC_PHUNG_XUNG_PHA", "Lộc Phùng Xung Phá", "hung", "Sao Lộc bị phá: làm ra được nhưng khó giữ, tiền dễ đi vì việc ngoài dự tính. Nên tách riêng khoản giữ và khoản xoay.", pha.join("; "));
    var D = o("Thái Dương"), A = o("Thái Âm");
    if ([8, 9, 10, 11, 0, 1].indexOf(D) >= 0 && A >= 2 && A <= 7) them("NHAT_NGUYET_PHAN_BOI", "Nhật Nguyệt Phản Bối", "hung", "Thái Dương ở cung đêm, Thái Âm ở cung ngày: hai sao trái chỗ nên phải gắng nhiều hơn mới được ghi nhận, thường hợp tự lập xa gốc.", noi(["Thái Dương", "Thái Âm"]));
    return ra;
  }
  goc.evaluateCachCuc = evaluateCachCuc;
  goc.TV = goc.TV || {}; goc.TV.evaluateCachCuc = evaluateCachCuc;
})(window);
