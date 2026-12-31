/* Ghi chú theo từng lá số: quy tắc bài giảng chỉ đúng khi lá có đúng tổ hợp đó. Chỉ hiện ở Nâng cao.
   Mỗi mục ghi mã sổ tay ngay trên đoạn mã. Dòng ghi "Mình suy ra" là phần chờ duyệt. */
window.TV = window.TV || {};
(function (TV) {
  var LUC_SAT = ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Kiếp", "Địa Không"];
  var SPT = ["Thất Sát", "Phá Quân", "Tham Lang"];
  var TPVTL = ["Tử Vi", "Thiên Phủ", "Vũ Khúc", "Thiên Tướng", "Liêm Trinh"];
  var CNDL = ["Thiên Cơ", "Thái Âm", "Thiên Đồng", "Thiên Lương"];

  function m12(x) { return ((x % 12) + 12) % 12; }
  function ten(c) { return c.sao.concat(c.phu).map(function (s) { return s.ten; }); }
  function co(ds, x) { return ds.indexOf(x) >= 0; }
  function loc(ds, can) { return can.filter(function (x) { return co(ds, x); }); }
  function cungTen(la, t) { for (var i = 0; i < 12; i++) if (la.cung[i].ten === t) return i; return 0; }
  function tamPhuong(la, i) {
    return [i, m12(i + 4), m12(i + 8), m12(i + 6)].reduce(function (a, j) { return a.concat(ten(la.cung[j])); }, []);
  }
  function giap(la, i, sao) { return co(ten(la.cung[m12(i - 1)]), sao) || co(ten(la.cung[m12(i + 1)]), sao); }

  // B2-39a: gỡ Kim trước Hỏa; trong một cặp, sao manh động hơn trước.
  // Sang duyệt 31/12/2026 (bài không nêu): thứ tự giữa cặp Linh, Hỏa và cặp Không, Kiếp; đang xếp Linh, Hỏa trước.
  function thuTuGo(sat) {
    var thu = loc(sat, LUC_SAT);
    if (thu.length < 2) return "";
    return "Gỡ theo thứ tự " + thu.join(", rồi ") + ": nhóm làm đứt tập trung (Kình, Đà) trước, rồi mới tới nhóm nóng và ám ảnh; trong một cặp thì xử cái bộc phát trước, cái âm ỉ sau.";
  }

  // B2-39a, KĐ-06: sao giúp tiết chế từng nhóm sát tinh.
  var TIET_CHE = [
    [["Hỏa Tinh", "Linh Tinh"], ["Tham Lang", "Tử Vi", "Thiên Phủ", "Thái Âm", "Ân Quang", "Thiên Quý"], "nóng giận, ám ảnh"],
    [["Kình Dương", "Đà La"], ["Vũ Khúc", "Thiên Đồng", "Địa Giải", "Thiên Giải"], "căng cứng, cắt đứt"],
    [["Địa Kiếp"], ["Phá Quân", "Thiên Lương", "Thiên Quan", "Thiên Phúc"], "muốn kiểm soát, liều"],
    [["Địa Không"], ["Phá Quân", "Thái Dương", "Thiên Cơ"], "đòi hỏi xa thực tế"]
  ];
  function tietChe(ds) {
    var ra = [];
    TIET_CHE.forEach(function (r) {
      var s = loc(ds, r[0]), g = loc(ds, r[1]);
      if (s.length && g.length) ra.push(g.join(", ") + " giúp " + s.join(", ") + " bớt " + r[2]);
    });
    return ra.length ? "Trong tam phương tứ chính đã có sao đỡ: " + ra.join("; ") + "." : "";
  }

  // BT-16: gieo ở cung này, nhận ở cung kia.
  var GIEO_NHAN = [
    ["Ân Quang", "Thiên Quý", "tha thứ, vị tha", "được cho"],
    ["Thiên Phúc", "Thiên Quan", "cách ăn ở", "kết quả và người dẫn dắt"],
    ["Thiên Thọ", "Thiên Tài", "cư xử có chừng mực", "chuyện được nhẹ bớt"]
  ];
  function gieoNhan(la, i) {
    var t = ten(la.cung[i]), ra = [];
    GIEO_NHAN.forEach(function (g) {
      if (!co(t, g[0]) && !co(t, g[1])) return;
      var o = [0, 1].map(function (k) {
        for (var j = 0; j < 12; j++) if (co(ten(la.cung[j]), g[k])) return la.cung[j].ten;
        return "";
      });
      if (o[0] && o[1]) ra.push("Gieo ở cung " + o[0] + " (" + g[0] + ": " + g[2] + "), nhận ở cung " + o[1] + " (" + g[1] + ": " + g[3] + ").");
    });
    return ra;
  }

  // TA-03. Sang duyệt 31/12/2026 (bài không nêu giờ): ban ngày tính từ giờ Mão đến giờ Thân.
  function chaMe(la, i) {
    var c = la.cung[i], ngay = la.raw.gio >= 3 && la.raw.gio <= 8, sat = loc(ten(c), LUC_SAT).length, ra = [];
    [["Thái Âm", "mẹ hoặc người nữ lớn trong nhà", !ngay], ["Thái Dương", "cha hoặc người nam lớn trong nhà", ngay]].forEach(function (r) {
      c.sao.forEach(function (s) {
        if (s.ten !== r[0]) return;
        if ((s.doSang === "M" || s.doSang === "V") && r[2] && sat < 2) ra.push(r[0] + " sáng và đúng giờ sinh: quan hệ với " + r[1] + " thường dễ ấm.");
        else if (s.doSang === "H" && !r[2]) ra.push(r[0] + " hãm và lệch giờ sinh: nên chủ động vun đắp với " + r[1] + ", để lâu dễ xa cách.");
      });
    });
    return ra;
  }

  function ghiChuThem(la, i) {
    var c = la.cung[i], t = ten(c), chinh = c.sao.map(function (s) { return s.ten; }), tp = tamPhuong(la, i), ra = [];
    var them = function (x) { if (x) ra.push(x); };
    var coSao = function (x) { return co(t, x); };
    var kiep = coSao("Địa Kiếp"), khongKiep = kiep || coSao("Địa Không");
    var menh = c.ten === "Mệnh";

    them(thuTuGo(menh ? tp : t));
    if (menh) {
      them(tietChe(tp));
      // KK-07
      if (khongKiep) them("Không, Kiếp ở Mệnh là bài học đi cùng cả đời, không né được như khi nó ở cung quan hệ; đổi lại rèn ra bản lĩnh hiếm.");
      // LH-05, LH-08
      if (coSao("Hỏa Tinh") || coSao("Linh Tinh"))
        them("Linh, Hỏa cho tiềm thức mạnh, xâu chuỗi thông tin rất nhanh. Nên làm: đào sâu một lĩnh vực, giữ thời gian ở một mình, ghi lại giấc mơ" + (coSao("Hỏa Tinh") ? ", chơi thể thao để xả năng lượng dư" : "") + ".");
      // TDG-37
      if (co(chinh, "Thái Dương") || co(chinh, "Thái Âm"))
        them("Thái Dương, Thái Âm luân phiên hai trạng thái: lúc rộng lượng, tinh tế; lúc tính toán, cho mình là đúng. Giữ lòng trắc ẩn để khỏi nghiêng hẳn về phía sau.");
      // CM-31
      if (co(chinh, "Cự Môn")) them("Cự Môn lúc ổn thì cởi mở, nối được những việc tưởng không liên quan; lúc bất ổn thì dễ tự ái và đóng cửa với điều mới.");
      // PT-CHUNG-05
      if (loc(tp, LUC_SAT).length >= 2) {
        if (loc(chinh, CNDL).length) them("Bộ Cơ Nguyệt Đồng Lương gặp nhiều sát tinh: xáo động hiện ra trước ở suy nghĩ, nội tâm.");
        else if (loc(chinh, TPVTL).length) them("Bộ Tử Phủ Vũ Tướng Liêm gặp nhiều sát tinh: xáo động hiện ra ở danh phận, vị trí, vật chất.");
      }
      // HT-12, HT-13
      if (loc(chinh, SPT).length && (co(tp, "Thai Phụ") || co(tp, "Phong Cáo"))) them("Sát Phá Tham có Thai Phụ, Phong Cáo: tin vào kinh nghiệm làm thật, nể người làm được hơn người nói hay.");
      if (loc(chinh, TPVTL).length && (co(tp, "Tam Thai") || co(tp, "Bát Tọa"))) them("Có Tam Thai, Bát Tọa: bằng cấp học được dùng được, hợp việc ngồi xử lý, giải quyết bằng đầu.");
    }

    // ST-09
    if (co(chinh, "Tử Vi") && kiep) them("Tử Vi gặp Địa Kiếp: dễ bị kéo theo danh tiếng quá mức; đặt sẵn giới hạn thời gian và tiền cho chuyện giữ tiếng.");
    // BT-03
    if (kiep && co(chinh, "Phá Quân")) them("Phá Quân gặp Địa Kiếp: bài học là tìm điểm đột phá, ban đầu rất mệt nhưng ra được cách làm ít ai có.");
    if (kiep && co(chinh, "Thiên Tướng")) them("Thiên Tướng gặp Địa Kiếp: bài học là kiên nhẫn cho đến lúc bật lên.");
    // B1-CT-06
    if (!c.sao.length && loc(t, LUC_SAT).length) them("Sát tinh ở cung vô chính diệu ít gây khổ hơn vì không gắn vào một khía cạnh cố định.");
    if (coSao("Đà La") && (i === 4 || i === 10)) them("Đà La ở " + c.chi + " làm đòn bẩy nâng cung đối diện (" + la.cung[m12(i + 6)].ten + ").");
    if (menh) {
      var iThan = 0;
      la.cung.forEach(function (x, j) { if (x.laThan) iThan = j; });
      if (giap(la, i, "Địa Không") && giap(la, iThan, "Địa Kiếp")) them("Mệnh giáp Không, Thân giáp Kiếp: lời nói, việc làm có lúc bật ra ngoài dự tính của chính mình.");
    }
    // BT-05
    if (coSao("Bạch Hổ") && coSao("Đường Phù")) them("Bạch Hổ đi với Đường Phù: để ý lời nói lúc nóng và lời hứa, đã hứa thì phải làm cho được.");
    // ĐC-03
    if (i === 4 || i === 10) them("Cung này nằm ở " + c.chi + ": mảng này hay bị trì hoãn, luẩn quẩn chọn lựa nhưng khó trốn; làm xong thì tích được kinh nghiệm, hiện ra ở cung " + la.cung[1].ten + " và " + la.cung[7].ten + ".");
    // ĐC-08, ĐC-09
    if ((i === 4 || i === 10) && co(chinh, "Thiên Cơ") && co(chinh, "Thiên Lương")) them("Cơ Lương ở " + c.chi + ": nét " + (i === 4 ? "Thiên Lương (thanh cao, thích chỉnh cho đúng)" : "Thiên Cơ (nhiệt tình, rõ ưu tiên, bị tổn thương thì lạnh)") + " trội hơn.");
    if ((i === 4 || i === 10) && co(chinh, "Tử Vi") && co(chinh, "Thiên Tướng")) them("Tử Tướng ở " + c.chi + ": nét " + (i === 4 ? "Tử Vi (tự tôn, muốn độc lập quyết)" : "Thiên Tướng (nhiệt tình giúp nhưng ít kiên nhẫn)") + " trội hơn.");
    if ((i === 1 || i === 7) && co(chinh, "Liêm Trinh") && co(chinh, "Thất Sát")) them("Liêm Sát ở " + c.chi + ": " + (i === 1 ? "nét Thất Sát trội, dễ kích động khi thấy bị chống lại." : "nét Liêm Trinh trội, giận thì dễ nói hết, lời khó nghe."));
    if ((i === 1 || i === 7) && co(chinh, "Thiên Tướng")) them("Thiên Tướng ở " + c.chi + ": " + (i === 1 ? "thích thể hiện, nóng lên thì phản ứng mạnh." : "nhẫn hơn, nóng lên thì xả bằng lời."));
    // TH4-12
    if (co(chinh, "Thiên Cơ") && co(chinh, "Cự Môn") && (coSao("Đại Hao") || coSao("Tiểu Hao")))
      them(coSao("Hóa Lộc") ? "Cơ Cự gặp Song Hao thêm Hóa Lộc: tiền vào nhanh ra cũng nhanh vì thích thể hiện; nên giữ quỹ riêng." : "Cơ Cự gặp Song Hao: hợp buôn bán theo thời, nương biến động và kín tiếng.");
    // ĐS-01
    c.sao.forEach(function (s) { if (s.doSang === "B") them(s.ten + " ở thế bình: sao này không bao giờ hãm; nếu đi cùng sao hãm thì nét xấu là của sao kia."); });
    chaMe(la, i).forEach(them);
    gieoNhan(la, i).forEach(them);

    if (c.ten === "Phu Thê") {
      // PHU-04
      if (chinh.length && khongKiep) them("Phu Thê có Không, Kiếp: trong chuyện đôi lứa dễ có một giác quan nhạy quá mức, có lúc tự tắt bớt hoặc đơ đi.");
      // B1-TC-01
      them("Bạn dễ có cảm tình với người có Mệnh đóng ở " + la.cung[cungTen(la, "Tử Tức")].chi + " (cung Tử Tức của bạn). Đó có thể là điều bạn muốn làm nên, chưa chắc đã là hợp.");
    }
    // ĐT-02
    if (c.ten === "Tật Ách" && giap(la, i, "Địa Không") && giap(la, i, "Địa Kiếp")) them("Không, Kiếp giáp Tật Ách: muốn được là mình mà cứ phải cân nhắc cho người xung quanh, nên nhớ chừa thời gian riêng.");
    // XOAY-01
    if (c.ten === "Thiên Di") them("Thiên Di cũng là cung Tật Ách tính từ Phụ Mẫu: khi lo cho sức khỏe cha mẹ thì đọc cả hai cung. Đây là luận, đi khám quan trọng hơn.");
    // CM-28
    if (c.ten === "Điền Trạch" && co(la.cung[cungTen(la, "Mệnh")].sao.map(function (s) { return s.ten; }), "Cự Môn"))
      them("Mệnh Cự Môn: nhà đất hay được mua bán, đổi hơn là giữ nguyên một chỗ.");
    return ra;
  }

  TV.ghiChuThem = ghiChuThem;
})(window.TV);
