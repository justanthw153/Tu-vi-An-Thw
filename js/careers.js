/* Gợi ý nhóm ngành nghề và xu hướng làm việc (SPEC Phần 4). Cùng dạng palaces với cachCuc.js.
   Trục: Quan Lộc, Mệnh, cung Thân (rõ dần sau 30 tuổi), Tài Bạch, Thiên Di. Cung không có chính tinh thì mượn cung xung chiếu, hệ số 0,75.
   Khác mã mẫu: nạp như script thường (app không dùng module), và điểm thô được so với mặt bằng chung (xem CHUAN). */
(function (goc) {
  function mod12(n) { return ((n % 12) + 12) % 12; }
  var KHAC_TEN = { "Tả Phụ": "Tả Phù", "Thiên Hỷ": "Thiên Hỉ" };
  function ten(s) { return KHAC_TEN[s] || s; }
  function getAllStars(p) {
    var l = (p.chinhTinh || []).concat(p.phuTinh || []).map(ten);
    if (p.hasTuan) l.push("Tuần Không"); if (p.hasTriet) l.push("Triệt Lộ");
    return new Set(l);
  }
  function getChinhTinhWithVCD(palaces, idx) {
    var p = palaces[mod12(idx)];
    if (p.chinhTinh && p.chinhTinh.length) return { stars: p.chinhTinh, borrowed: false };
    return { stars: palaces[mod12(idx + 6)].chinhTinh || [], borrowed: true };
  }
  function collectWeightedStars(palaces, menhIdx, quanIdx, taiIdx, thanIdx) {
    var zones = [[quanIdx, 3, "Quan Lộc"], [menhIdx, 2.5, "Mệnh"], [thanIdx, 2.2, "Thân"], [taiIdx, 1.5, "Tài Bạch"], [mod12(menhIdx + 6), 1, "Thiên Di"]];
    var w = new Map(), noi = new Map(), menhIsVCD = false;
    var add = function (s, x, cung) { s = ten(s); w.set(s, (w.get(s) || 0) + x); var a = noi.get(s) || []; if (a.indexOf(cung) < 0) a.push(cung); noi.set(s, a); };
    zones.forEach(function (z) {
      var p = palaces[mod12(z[0])], ct = getChinhTinhWithVCD(palaces, z[0]);
      if (z[2] === "Mệnh" && ct.borrowed) menhIsVCD = true;
      ct.stars.forEach(function (s) { add(s, ct.borrowed ? z[1] * 0.75 : z[1], z[2]); });
      (p.phuTinh || []).forEach(function (s) { add(s, z[1] * 0.85, z[2]); });
      if (p.hasTuan) add("Tuần Không", z[1] * 0.6, z[2]);
      if (p.hasTriet) add("Triệt Lộ", z[1] * 0.6, z[2]);
    });
    return { starWeights: w, noi: noi, menhIsVCD: menhIsVCD };
  }

  var CAREER_GROUPS = [
    { code: "GIAO_DUC_DAO_TAO", name: "Giáo dục / Giảng dạy / Đào tạo",
      core: ["Thiên Lương", "Thái Dương", "Văn Xương", "Văn Khúc", "Hóa Khoa", "Thiên Khôi", "Thiên Việt"],
      bonus: ["Cự Môn", "Thiên Cơ", "Thiên Đức", "Nguyệt Đức", "Phúc Đức", "Long Đức", "Hóa Lộc"],
      note: "Hợp truyền đạt kiến thức: giáo viên, giảng viên, đào tạo kỹ năng, ngoại ngữ." },
    { code: "Y_TE_DUOC", name: "Y tế / Bác sĩ / Dược phẩm",
      core: ["Thiên Lương", "Thiên Y", "Thái Âm", "Thiên Đồng", "Thiên Giải", "Địa Giải", "Giải Thần"],
      bonus: ["Thiên Đức", "Nguyệt Đức", "Phúc Đức", "Long Đức", "Thiên Hình", "Kình Dương", "Thất Sát", "Bạch Hổ"],
      subRule: function (sw) { return sw.has("Thiên Hình") || sw.has("Kình Dương") || sw.has("Thất Sát") ? "Có sao dao kéo (Hình, Kình, Sát): hợp ngoại khoa, phẫu thuật, nha khoa." : "Thiên về nội khoa, dược, y học dự phòng, chăm sóc sức khỏe."; },
      note: "Có sức chăm sóc và xử lý vấn đề sức khỏe." },
    { code: "TAM_LY_THAM_VAN", name: "Tâm lý / Tham vấn / Chữa lành",
      core: ["Thiên Lương", "Thiên Cơ", "Thái Âm", "Cự Môn", "Hoa Cái", "Ân Quang", "Thiên Quý", "Hóa Khoa"],
      bonus: ["Thiên Không", "Địa Không", "Cô Thần", "Quả Tú", "Thiên Riêu", "Đà La"],
      note: "Nhạy với chiều sâu nội tâm, biết lắng nghe và gỡ rối cảm xúc." },
    { code: "AN_NINH_QUAN_DOI", name: "Cảnh sát / Quân đội / An ninh / Kỷ luật", nang: true,
      core: ["Thất Sát", "Phá Quân", "Liêm Trinh", "Vũ Khúc", "Thiên Hình", "Kình Dương", "Bạch Hổ", "Tướng Quân"],
      bonus: ["Đà La", "Hỏa Tinh", "Linh Tinh", "Quốc Ấn", "Hóa Quyền"],
      note: "Hợp môi trường áp lực cao, kỷ luật chặt." },
    { code: "LUAT_HANH_CHINH_CONG", name: "Luật pháp / Kiểm toán / Hành chính công / Chính trị",
      core: ["Cự Môn", "Thiên Hình", "Thái Tuế", "Quan Phù", "Thiên Tướng", "Quốc Ấn", "Hóa Quyền"],
      bonus: ["Thai Phụ", "Phong Cáo", "Bạch Hổ", "Văn Xương", "Hóa Khoa"],
      note: "Hợp luật sư, kiểm sát, thanh tra, kiểm toán, công chức, ngoại giao, tuân thủ." },
    { code: "KY_THUAT_CONG_NGHE", name: "Kỹ sư / Công nghệ / IT / Kiến trúc",
      core: ["Thiên Cơ", "Vũ Khúc", "Thái Dương", "Hóa Quyền", "Hỏa Tinh", "Linh Tinh"],
      bonus: ["Văn Xương", "Văn Khúc", "Kình Dương", "Đà La", "Cự Môn", "Hóa Khoa"],
      subRule: function (sw) { return sw.has("Thiên Cơ") && (sw.has("Hóa Khoa") || sw.has("Cự Môn")) ? "Thiên về phần mềm, dữ liệu, thuật toán." : "Thiên về cơ khí, điện, điện tử, xây dựng, kỹ thuật chính xác."; },
      note: "Tư duy hệ thống, hợp làm với máy móc, công nghệ hoặc thiết kế kỹ thuật." },
    { code: "VAN_PHONG_VAN_HANH", name: "Nhân viên văn phòng / Hành chính / Vận hành",
      core: ["Thiên Phủ", "Thiên Tướng", "Thiên Đồng", "Thái Âm", "Thiên Cơ", "Văn Xương", "Văn Khúc"],
      bonus: ["Quốc Ấn", "Thai Phụ", "Phong Cáo", "Lộc Tồn", "Thiên Đức"],
      note: "Ưa nơi quy củ, ổn định; hợp quản lý hồ sơ, nhân sự, vận hành." },
    { code: "TAI_CHINH_CHUNG_KHOAN", name: "Tài chính / Ngân hàng / Chứng khoán / Quản lý quỹ",
      core: ["Vũ Khúc", "Thiên Phủ", "Thái Âm", "Lộc Tồn", "Hóa Lộc", "Thiên Cơ"],
      bonus: ["Thiên Tướng", "Hóa Khoa", "Văn Xương", "Văn Khúc", "Thiên Mã", "Cự Môn"],
      subRule: function (sw) {
        if (sw.has("Cự Môn") || sw.has("Thái Dương")) return "Mạnh về tư vấn, môi giới, truyền thông tài chính.";
        if (sw.has("Thiên Cơ") || sw.has("Hóa Khoa")) return "Mạnh về phân tích cơ bản, định giá.";
        return "Mạnh về ngân hàng, kế toán, quản lý quỹ, tài chính doanh nghiệp.";
      },
      note: "Nhạy với số liệu, dòng tiền và quản trị tài sản. Đây là nghề, không phải lời khuyên đầu tư." },
    { code: "CRYPTO_DAU_TU_MAO_HIEM", name: "Tài sản số (crypto) / Phái sinh / Đầu tư mạo hiểm", nang: true,
      core: ["Thất Sát", "Phá Quân", "Tham Lang", "Địa Không", "Địa Kiếp", "Thiên Không", "Hỏa Tinh", "Linh Tinh"],
      bonus: ["Thiên Cơ", "Thái Dương", "Thiên Mã", "Hóa Lộc"],
      note: "Chịu được môi trường biến động mạnh; rất cần kỷ luật rủi ro. Đây là nghề, không phải lời khuyên đầu tư." },
    { code: "SANG_TAO_NGHE_THUAT_TRUYEN_THONG", name: "Sáng tạo nội dung / Truyền thông / Nghệ thuật / Thiết kế",
      core: ["Văn Xương", "Văn Khúc", "Cự Môn", "Thái Dương", "Đào Hoa", "Hồng Loan", "Thiên Hỉ"],
      bonus: ["Thiên Đồng", "Thái Âm", "Tham Lang", "Long Trì", "Phượng Các", "Thiên Mã", "Hóa Lộc"],
      note: "Hợp làm nội dung, marketing, PR, dẫn chương trình, thiết kế, nhiếp ảnh, âm nhạc." },
    { code: "LAM_DEP_THAM_MY", name: "Làm đẹp / Thẩm mỹ / Thời trang / Mỹ phẩm / Spa",
      core: ["Đào Hoa", "Hồng Loan", "Thiên Hỉ", "Liêm Trinh", "Tham Lang", "Hoa Cái", "Thái Âm"],
      bonus: ["Thiên Đồng", "Thiên Phủ", "Hóa Lộc", "Thiên Hình", "Kình Dương", "Hỏa Tinh", "Thiên Riêu"],
      subRule: function (sw) { return sw.has("Thiên Hình") || sw.has("Kình Dương") || sw.has("Hỏa Tinh") ? "Thiên về thẩm mỹ công nghệ, phẫu thuật thẩm mỹ, phun xăm, laser." : "Thiên về mỹ phẩm, chăm sóc da, thời trang, tạo mẫu, spa."; },
      note: "Có gu thẩm mỹ và nhạy với cái đẹp, xu hướng." },
    { code: "BDS_LOGISTICS_DICH_VU", name: "Bất động sản / Logistics / Dịch vụ / Du lịch / F&B",
      core: ["Thiên Mã", "Lộc Tồn", "Hóa Lộc", "Thiên Phủ", "Thiên Đồng", "Tham Lang"],
      bonus: ["Vũ Khúc", "Thất Sát", "Phá Quân", "Đào Hoa", "Hồng Loan", "Thiên Hỉ"],
      note: "Hợp lưu thông, xuất nhập khẩu, vận tải, nhà hàng, khách sạn, du lịch, địa ốc." },
    { code: "TAM_LINH_NGHIEN_CUU", name: "Tâm linh / Huyền học / Nghiên cứu chuyên sâu",
      core: ["Hoa Cái", "Cô Thần", "Quả Tú", "Thiên Không", "Địa Không", "Thiên Cơ", "Thiên Lương"],
      bonus: ["Thiên Đồng", "Ân Quang", "Thiên Quý", "Đà La", "Hóa Khoa"],
      note: "Hợp nghiên cứu độc lập, đào sâu một mảng hoặc làm việc hậu trường." },
    { code: "THE_THAO_TAY_NGHE", name: "Thể thao / Huấn luyện / Tay nghề cao", nang: true,
      core: ["Thất Sát", "Phá Quân", "Kình Dương", "Bạch Hổ", "Hỏa Tinh", "Linh Tinh", "Thiên Mã"],
      bonus: ["Lực Sĩ", "Vũ Khúc", "Tham Lang", "Hóa Quyền"],
      note: "Hợp vận động viên, huấn luyện viên, đầu bếp, cơ khí, nghề cần thể lực và đôi tay chuẩn." }
  ];
  /* Điểm thô thiên vị nhóm có nhiều sao, sao hay gặp (Tâm lý lọt top 3 ở 37% lá số, Kỹ thuật chỉ 9%).
     CHUAN = [trung bình, độ lệch] của từng nhóm trên 9.000 lá số ngẫu nhiên; xếp hạng theo mức nổi hơn mặt bằng chung.
     Sửa danh sách sao hay hệ số thì phải đo lại: tests/careers.test.js báo hỏng nếu lệch. */
  var CHUAN = {
    GIAO_DUC_DAO_TAO: [13.02, 7.89], Y_TE_DUOC: [13.6, 6.27], TAM_LY_THAM_VAN: [14.22, 8.64], AN_NINH_QUAN_DOI: [12.34, 7.03],
    LUAT_HANH_CHINH_CONG: [11.01, 5.37], KY_THUAT_CONG_NGHE: [11.49, 5.45], VAN_PHONG_VAN_HANH: [12.56, 5.93], TAI_CHINH_CHUNG_KHOAN: [11.89, 4.65],
    CRYPTO_DAU_TU_MAO_HIEM: [12.31, 5.85], SANG_TAO_NGHE_THUAT_TRUYEN_THONG: [13.36, 6.34], LAM_DEP_THAM_MY: [13.23, 4.5], BDS_LOGISTICS_DICH_VU: [11.48, 4.67],
    TAM_LINH_NGHIEN_CUU: [11.67, 6.44], THE_THAO_TAY_NGHE: [10.47, 6.4]
  };

  /* Dụng sát / bị sát (SPEC Phần 4). Cần độ sáng sao: palaces[i].doSang = { "Kình Dương": "H", ... }; thiếu thì trả "khong_ro". */
  var SAT = ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp"];
  function xetSat(palaces, menhIdx, quanIdx, taiIdx, thanIdx, locPha) {
    if (!palaces[0].doSang) return { loai: "khong_ro", sao: [] };
    var tptc = [menhIdx, quanIdx, taiIdx, menhIdx + 6].map(mod12), all = new Set(), dung = [], bi = [];
    tptc.forEach(function (i) { getAllStars(palaces[i]).forEach(function (s) { all.add(s); }); });
    var co = function (ds) { return ds.some(function (s) { return all.has(s); }); };
    [menhIdx, quanIdx, thanIdx].map(mod12).filter(function (i, k, a) { return a.indexOf(i) === k; }).forEach(function (i) {
      var p = palaces[i], st = getAllStars(p), sang = p.doSang;
      SAT.forEach(function (s) {
        if (!st.has(s)) return;
        if (sang[s] !== "H" && ["Thất Sát", "Phá Quân", "Liêm Trinh", "Tham Lang", "Vũ Khúc", "Cự Môn"].some(function (c) { return st.has(c); })) dung.push(s);
        if (sang[s] === "H" && (st.has("Thiên Đồng") || st.has("Thái Âm") || (st.has("Thiên Cơ") && sang["Thiên Cơ"] === "H"))) bi.push(s);
      });
    });
    // locPha: nơi gọi đã thấy Lộc Phùng Xung Phá mà không có Tứ Đức.
    if ((bi.length || locPha) && !co(["Hóa Khoa", "Thiên Giải", "Địa Giải", "Giải Thần"])) return { loai: "bi_sat", sao: bi };
    if (dung.length && co(["Quốc Ấn", "Hóa Quyền", "Hóa Khoa", "Hóa Lộc", "Lộc Tồn", "Tướng Quân"])) return { loai: "dung_sat", sao: dung };
    return { loai: "thuong", sao: [] };
  }

  function evaluateWorkMode(palaces, menhIdx, quanIdx, taiIdx, noIdx, dienIdx) {
    var all = new Set(), diem = 0, reasons = [];
    [menhIdx, quanIdx, taiIdx, menhIdx + 6].forEach(function (i) { getAllStars(palaces[mod12(i)]).forEach(function (s) { all.add(s); }); });
    var coLoc = all.has("Lộc Tồn") || all.has("Hóa Lộc");
    var qt = ["Tử Vi", "Thiên Phủ", "Vũ Khúc"].filter(function (s) { return all.has(s); });
    if (qt.length) { diem += 2; reasons.push("Có " + qt.join(", ") + ": sức quản trị"); }
    if (all.has("Tả Phù") && all.has("Hữu Bật")) { diem += 2; reasons.push("Hội Tả Phù, Hữu Bật: có người phò tá"); }
    if (all.has("Lộc Tồn") && all.has("Hóa Lộc")) { diem += 2; reasons.push("Hội Song Lộc: nhiều cửa kiếm tiền"); }
    else if (coLoc) diem += 1;
    if (all.has("Hóa Quyền")) { diem += 1.5; reasons.push("Có Hóa Quyền: điều hành, quyết đoán"); }
    if (all.has("Thiên Mã") && coLoc) { diem += 1.5; reasons.push("Lộc và Thiên Mã cùng hội: hợp xoay vòng, giao thương"); }
    if (noIdx !== undefined && getAllStars(palaces[mod12(noIdx)]).has("Hóa Lộc")) { diem += 0.5; reasons.push("Hóa Lộc ở Nô Bộc: có lợi nhờ người cùng làm"); }
    if (dienIdx !== undefined && getAllStars(palaces[mod12(dienIdx)]).has("Thiên Phủ")) { diem += 0.5; reasons.push("Thiên Phủ ở Điền Trạch: giữ được nền"); }
    if (diem >= 5) return { mode: "lam_chu", label: "Làm chủ, khởi nghiệp, dựng nhóm riêng", diem: diem, reasons: reasons };
    if (diem >= 3) return { mode: "hybrid", label: "Quản lý cấp trung, chuyên gia độc lập, đồng sáng lập", diem: diem, reasons: reasons };
    return { mode: "chuyen_gia", label: "Chuyên gia, làm chuyên môn trong tổ chức lớn", diem: diem,
      reasons: ["Thế sao thiên về đi sâu chuyên môn hơn là gánh toàn bộ rủi ro vận hành"].concat(reasons.length ? ["điểm dùng được nếu sau này tự làm: " + reasons.join("; ")] : []) };
  }

  function suggestCareers(palaces, menhIdx, quanIdx, taiIdx, thanIdx, options) {
    options = options || {};
    var g = collectWeightedStars(palaces, menhIdx, quanIdx, taiIdx, thanIdx), w = g.starWeights;
    var sat = xetSat(palaces, menhIdx, quanIdx, taiIdx, thanIdx, !!options.locPha);
    var ds = CAREER_GROUPS.map(function (n) {
      var tho = 0, gop = [];
      [[n.core, 1.5], [n.bonus, 0.7]].forEach(function (c) { c[0].forEach(function (s) { if (w.has(s)) { var d = w.get(s) * c[1]; tho += d; gop.push([s, d]); } }); });
      gop.sort(function (a, b) { return b[1] - a[1]; });
      var hang = (tho - CHUAN[n.code][0]) / CHUAN[n.code][1];
      // Bị sát: áp lực dễ thành kiệt sức hơn là thành nghề, nên lùi các nhóm nghề nặng.
      if (n.nang && sat.loai === "bi_sat") hang -= 1;
      return { code: n.code, name: n.name, score: Math.round(tho * 10) / 10, hang: Math.round(hang * 100) / 100, matchedStars: gop.map(function (x) { return x[0]; }),
        lyDo: gop.slice(0, 4).map(function (x) { return x[0] + " (" + g.noi.get(x[0]).join(", ") + ")"; }), note: n.note, subNote: n.subRule ? n.subRule(w) : null,
        nang: !!n.nang };
    }).sort(function (a, b) { return b.hang - a.hang; });
    return { menhIsVCD: g.menhIsVCD, sat: sat, workMode: evaluateWorkMode(palaces, menhIdx, quanIdx, taiIdx, options.noIdx, options.dienIdx), topCareers: ds.slice(0, options.topN || 3) };
  }

  goc.suggestCareers = suggestCareers;
  goc.TV = goc.TV || {};
  goc.TV.suggestCareers = suggestCareers;
})(window);
