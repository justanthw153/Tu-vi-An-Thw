/* Luận liên kết một cung: bản cung (chính tinh, độ sáng, phụ tinh, Tứ Hóa, Tuần, Triệt, Tràng Sinh) rồi các cung chiếu vào.
   Quy tắc ghép: LK-01..03 (01), LH-01 (05), TS-02, TS-05 (25), TH4-04, TH4-05 (21), ST-05 (23).
   Mình suy ra: cách diễn đạt khi ghép, bảng "mảng kia đỡ / ép ra sao" và cách chấm một cung là đỡ hay ép. */
window.TV = window.TV || {};
(function (TV) {
  // loi: bản chất; sang: khi sáng; toi: khi chưa sáng (cần rèn); ren: cách rèn
  var CHINH = {
    "Tử Vi": { loi: "muốn tự cầm lái, giữ trật tự và chuẩn mực", sang: "quyết được việc lớn, người khác yên tâm đi theo", toi: "dễ ôm hết và khó đổi ý", ren: "giao bớt việc và nghe một ý trái chiều trước khi chốt" },
    "Thiên Phủ": { loi: "giữ gìn, tích trữ, lo cho đủ đầy", sang: "điềm tĩnh, biết để dành và lo hậu cần giỏi", toi: "hay giữ trong lòng, thấy mãi chưa đủ", ren: "ghi lại điều đã làm được và nói thẳng điều chưa ổn" },
    "Thiên Tướng": { loi: "đi cùng, hòa giải, giữ sự công bằng", sang: "nói khéo, được tin làm người ở giữa", toi: "nhịn quá lâu rồi bướng bất ngờ", ren: "nói sớm điều mình cần" },
    "Liêm Trinh": { loi: "trọng kỷ luật, khuôn phép và sự chính xác", sang: "tập trung cao, làm việc đâu ra đấy", toi: "dễ kẹt trong một cảm xúc, tự ái lâu", ren: "vận động rồi mới quyết, tách việc khỏi tự trọng" },
    "Vũ Khúc": { loi: "làm thật, tính kỹ, giải quyết vấn đề", sang: "bền bỉ, nắm nhanh mấu chốt", toi: "cứng, cố làm tới cùng dù nên dừng", ren: "đặt sẵn mức dừng và nói lý kèm một lời hỏi thăm" },
    "Thất Sát": { loi: "hành động quyết liệt, không ngại việc khó", sang: "làm được việc người khác ngại, quan sát sắc", toi: "nóng khi bị ép, thành quả lên xuống theo tâm trạng", ren: "lắng lại sau mỗi biến động rồi mới đi tiếp" },
    "Phá Quân": { loi: "phá cái cũ để làm cái mới, đi trước", sang: "tiên phong, gỡ được chỗ bế tắc", toi: "đổi hướng liên tục, làm người quanh trở tay không kịp", ren: "giải thích lý do trước khi thay đổi" },
    "Tham Lang": { loi: "ham biết, ham thử, ham kết nối", sang: "nhiều ý tưởng, quan hệ rộng và khéo", toi: "mở nhiều hướng mà khó khép, dễ theo lời người khác", ren: "bỏ một việc cũ trước khi nhận việc mới" },
    "Thiên Cơ": { loi: "suy tính, sắp đặt, tìm cách", sang: "thấy mấu chốt nhanh, tham mưu giỏi", toi: "nghĩ nhiều mà làm ít, khó nghe người khác", ren: "làm một bước nhỏ trước rồi nghĩ tiếp" },
    "Thiên Đồng": { loi: "làm mềm, làm vui, sống theo hứng thú", sang: "dễ gần, hóa giải căng thẳng tốt", toi: "không thích là khó bắt tay, hay tin cảm giác hơn số liệu", ren: "đặt hạn ngắn và đo lại kết quả" },
    "Thái Âm": { loi: "cảm nhận tinh, chăm chút, tích dần", sang: "trực giác đúng, giữ được của", toi: "lo nhiều, muốn được quan tâm mà không nói", ren: "kiểm trực giác bằng dữ kiện và nói rõ điều mình cần" },
    "Thiên Lương": { loi: "che chở, phân tích, khuyên đúng chỗ", sang: "điềm đạm, gỡ việc khó, được người tin", toi: "gánh việc người khác, góp ý dễ thành dạy đời", ren: "hỏi người ta cần gì rồi mới góp ý" },
    "Cự Môn": { loi: "soi kỹ, hỏi tới cùng, dùng lời nói", sang: "thấy sớm rủi ro, lập luận thuyết phục", toi: "đa nghi, lời thẳng dễ gây phật lòng", ren: "nói cả mặt được trước mặt chưa được, góp ý riêng" },
    "Thái Dương": { loi: "cho đi, gánh việc chung, muốn được ghi nhận", sang: "hào sảng, có tầm nhìn, dẫn đường được", toi: "làm nhiều mà ít được thấy, dễ mệt và tự ái", ren: "chọn việc đáng gánh và cho mình nghỉ" }
  };
  // k: c = đỡ, s = ép, t = trung tính (đổi sắc thái)
  var PHU = {
    "Tả Phù": ["c", "có người góp sức, việc bớt nặng"], "Hữu Bật": ["c", "có người phụ tá, dễ xoay được tình thế"],
    "Thiên Khôi": ["c", "gặp người đi trước nâng đỡ, hay đứng đầu nhóm"], "Thiên Việt": ["c", "được quý mến, cơ hội đến qua người giới thiệu"],
    "Văn Xương": ["c", "thuận học hành, giấy tờ"], "Văn Khúc": ["c", "khéo nói, có khiếu thẩm mỹ"],
    "Lộc Tồn": ["c", "biết giữ, có của để xoay, nhưng hay dè dặt"], "Thiên Mã": ["c", "xoay xở nhanh, có đi lại thì dễ có cơ hội"],
    "Hóa Lộc": ["c", "hứng thú, nhân duyên tốt, việc dễ sinh lợi"], "Hóa Quyền": ["c", "xông xáo, muốn tự quyết"], "Hóa Khoa": ["c", "giữ được bình ổn, gặp khó có cách gỡ"],
    "Hóa Kỵ": ["s", "lo lắng, làm kỹ, dễ bị hiểu lầm"],
    "Kình Dương": ["s", "làm mạnh tay, dễ va chạm"], "Đà La": ["s", "việc dằng dai, nghĩ lâu mới dứt"],
    "Hỏa Tinh": ["s", "nóng, bộc phát nhanh"], "Linh Tinh": ["s", "lo âm ỉ, căng ngầm"],
    "Địa Không": ["s", "kế hoạch dễ hụt, nghĩ khác người"], "Địa Kiếp": ["s", "biến động đột ngột, dễ hao công hao của"],
    "Thiên Không": ["s", "có lúc thấy mọi thứ trống, buông giữa chừng"], "Thiên Hình": ["s", "khắt khe, nghiêm, dễ đụng luật lệ"],
    "Tang Môn": ["s", "hay lo xa, nét buồn"], "Bạch Hổ": ["s", "gan lì, dễ gặp chuyện gắt"], "Thiên Khốc": ["s", "lo buồn khó nói"], "Thiên Hư": ["s", "kỳ vọng cao hơn thực tế, dễ hụt hẫng"],
    "Đại Hao": ["s", "tiêu nhiều, đổi nhiều"], "Tiểu Hao": ["s", "hao lặt vặt, ngồi không yên"], "Phục Binh": ["s", "có chuyện ngầm, phải để ý"], "Cô Thần": ["s", "tự xoay một mình"], "Quả Tú": ["s", "kín, khó hòa vào số đông"],
    "Quốc Ấn": ["c", "được tin giao trách nhiệm, con dấu, chứng nhận"], "Tướng Quân": ["c", "dứt khoát, dám đứng ra cầm việc"],
    "Thiên Đức": ["c", "gặp khó dễ được giải"], "Phúc Đức": ["c", "gặp khó dễ được giải"], "Long Đức": ["c", "gặp khó dễ được giải"], "Nguyệt Đức": ["c", "gặp khó dễ được giải"],
    "Thiên Giải": ["c", "có đường gỡ khi vướng"], "Địa Giải": ["c", "có đường gỡ khi vướng"], "Giải Thần": ["c", "có đường gỡ khi vướng"],
    "Ân Quang": ["c", "được ơn người, giữ tình nghĩa"], "Thiên Quý": ["c", "được quý trọng"], "Thanh Long": ["c", "gặp tin vui, gỡ được việc kẹt"],
    "Đào Hoa": ["t", "dễ được chú ý"], "Hồng Loan": ["t", "có duyên, mềm mại"], "Thiên Hỉ": ["t", "có niềm vui, dễ gần"], "Thiên Riêu": ["t", "cuốn hút, thất thường, nghiêng về cảm xúc"],
    "Long Trì": ["t", "trọng thể diện, có nghị lực"], "Phượng Các": ["t", "ưa thanh nhã, hơi kiêu"], "Hoa Cái": ["t", "thích đẹp, giữ hình ảnh"],
    "Thiếu Dương": ["t", "sáng dạ, muốn nổi bật"], "Thiếu Âm": ["t", "tinh ý, nhẹ nhàng"]
  };
  var DOMAIN = {
    "Mệnh": ["con người bạn", "bạn tự tin và quyết đúng ý mình", "bạn tự nghi ngờ, tự làm khó mình"],
    "Phụ Mẫu": ["cha mẹ, người trên", "có chỗ dựa, được người trên ủng hộ", "áp lực từ cha mẹ hoặc cấp trên"],
    "Phúc Đức": ["tinh thần, dòng họ", "lòng yên, theo được việc dài hơi", "trong lòng bất an, mau cạn sức"],
    "Điền Trạch": ["nhà cửa, gia đạo", "có chỗ ở và nền tảng vững", "chuyện nhà cửa, gia đình làm phân tâm"],
    "Quan Lộc": ["công việc", "công việc cho bạn vị thế và tự tin", "sức ép công việc tràn sang"],
    "Nô Bộc": ["bạn bè, cộng sự", "bạn bè, cộng sự đỡ cho một tay", "người quanh gây phiền, tranh cãi"],
    "Thiên Di": ["môi trường bên ngoài", "ra ngoài gặp thời, gặp người", "bên ngoài ép tới, khó lường"],
    "Tật Ách": ["sức khỏe, nội tâm", "sức và nội lực đỡ được việc", "cơ thể mệt, căng thẳng kéo lại"],
    "Tài Bạch": ["tiền bạc", "tiền đủ để bạn chủ động", "chuyện tiền gây lo"],
    "Tử Tức": ["con cái, người dưới, thành quả", "thành quả và người dưới đỡ cho", "phải lo cho con cái, người dưới hoặc thành quả"],
    "Phu Thê": ["tình cảm, hôn nhân", "tình cảm là điểm tựa", "chuyện tình cảm làm dao động"],
    "Huynh Đệ": ["anh em, người sát cạnh, tiền mặt", "anh em, người sát cạnh góp sức", "chuyện anh em hoặc tiền mặt làm vướng"]
  };
  // Cung nói về người khác: chính tinh tả người đó, không phải tả bạn
  var NGUOI = { "Phụ Mẫu": "cha mẹ, người trên", "Phu Thê": "người bạn đời", "Tử Tức": "con cái, người dưới", "Huynh Đệ": "anh chị em", "Nô Bộc": "bạn bè, cộng sự" };
  var KY = {
    "Mệnh": "bạn thật, kỹ, nhưng cách bộc lộ dễ bị hiểu lầm", "Tài Bạch": "bạn có cách kiếm tiền nhưng lúc nào cũng lo, chi cho người thân rồi xót",
    "Quan Lộc": "bạn làm sâu và giỏi nhưng luôn thấy chưa đủ", "Thiên Di": "ra ngoài dễ bị hiểu lầm, dần biết thể hiện bao nhiêu là đủ",
    "Phúc Đức": "vui buồn thất thường, dễ vỡ mộng, về sau tinh thần rất bền", "Tật Ách": "hay đi khám ra chuyện này chuyện kia nhưng sức chịu đựng cao",
    "Phụ Mẫu": "rất lo cho cha mẹ, hay suy diễn lời nói của cha mẹ", "Phu Thê": "thương và muốn gánh thay người kia, lo quá thành ép",
    "Nô Bộc": "thương bạn nhưng góp ý vụng, dễ bị giận", "Huynh Đệ": "lo cho anh em rồi có lúc đâm ra bực",
    "Điền Trạch": "lo chuyện nhà cửa; mua dễ bán khó, giấy tờ phải xem kỹ", "Tử Tức": "lo cho con cái, người dưới nhiều, chuyện của họ làm cả nhà xáo trộn"
  };
  // [sức của cung khi Tràng Sinh đóng, cách dùng]
  var TS = {
    "Trường Sinh": ["nguồn lực dồi dào, mất rồi hồi phục nhanh", "dùng làm chỗ tựa và tích thêm"],
    "Mộc Dục": ["còn non, đang định hình nên lúc được lúc mất, dễ bỏ dở", "chọn việc được phép thử và hẹn mốc hoàn thành"],
    "Quan Đới": ["sức đủ để đứng ra lo, nên hay ôm chuyện", "giải quyết từng việc một, đừng nhận hết"],
    "Lâm Quan": ["sức đang lên, muốn chứng tỏ", "lấy kết quả để chứng minh, biết lúc nên buông"],
    "Đế Vượng": ["sức mạnh nhất vòng, cứ có việc là bạn dựa vào đây", "dùng để thắng chính mình, đừng cậy quá"],
    "Suy": ["cảm giác đã qua lúc tốt nên cố quá sức", "giữ nhịp, đừng nghe xúi khi đang lo"],
    "Bệnh": ["nguồn lực không dồi dào, dễ thất thường, hay lo", "chọn việc đáng làm nhất và dồn sức vào đó"],
    "Tử": ["kín, lắng, nghĩ sâu hơn làm ồn", "để thời gian, sửa bằng hành động"],
    "Mộ": ["sức tích lại, chậm mà bền", "đi đường dài, đừng ép ra kết quả ngay"],
    "Tuyệt": ["ít cơ hội, việc đến nhanh qua nhanh, nhưng món đến thì đáng", "chọn lọc, không níu"],
    "Thai": ["đang ấp ủ, kỳ vọng cao, hay thấy chỗ còn thiếu", "đầu tư có hạn mức và kiểm lại kỳ vọng"],
    "Dưỡng": ["được chăm thì lớn dần", "nuôi điều tốt, đừng dung túng thói quen xấu"]
  };
  var SAT6 = ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp"];
  var LAM_CHU = { "Tham Lang": ["Hỏa Tinh", "Linh Tinh"], "Phá Quân": ["Địa Không", "Địa Kiếp"], "Thất Sát": ["Kình Dương", "Đà La"] };
  var NHOM = [["Mệnh", "Tài Bạch", "Quan Lộc", "giá trị sống và việc làm"], ["Thiên Di", "Phu Thê", "Phúc Đức", "hình ảnh bạn thể hiện ra ngoài"],
    ["Phụ Mẫu", "Nô Bộc", "Tử Tức", "cách đối nhân xử thế"], ["Điền Trạch", "Tật Ách", "Huynh Đệ", "thế giới bên trong"]];

  function m12(x) { return ((x % 12) + 12) % 12; }
  function hoaD(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function noi(a) { return a.length < 2 ? (a[0] || "") : a.slice(0, -1).join(", ") + " và " + a[a.length - 1]; }
  function toi(s) { return s.doSang === "H" || s.doSang === "B"; }
  function phuCua(c) { return c.phu.filter(function (p) { return PHU[p.ten]; }); }
  function cungHoa(la) {
    var h = TV.TU_HOA[la.raw.can], ten = ["Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Hóa Kỵ"];
    return h.map(function (sao, k) {
      for (var i = 0; i < 12; i++) if (la.cung[i].sao.concat(la.cung[i].phu).some(function (x) { return x.ten === sao; })) return { ten: ten[k], sao: sao, i: i };
      return { ten: ten[k], sao: sao, i: -1 };
    });
  }
  function hoaTai(la, i) { return cungHoa(la).filter(function (h) { return h.i === i; }); }
  // Phụ tinh kể cả Tứ Hóa, không trùng
  function saoPhu(la, i) {
    var ra = phuCua(la.cung[i]).map(function (p) { return p.ten; });
    hoaTai(la, i).forEach(function (h) { if (ra.indexOf(h.ten) < 0) ra.push(h.ten); });
    return ra;
  }
  function chinhCua(la, i) {
    var c = la.cung[i];
    return c.sao.length ? { ds: c.sao, muon: false } : { ds: la.cung[m12(i + 6)].sao, muon: true };
  }
  function can(la, i) {
    var phu = saoPhu(la, i), c = chinhCua(la, i);
    var diem = 0;
    phu.forEach(function (t) { diem += PHU[t][0] === "c" ? 1 : PHU[t][0] === "s" ? (SAT6.indexOf(t) >= 0 || t === "Hóa Kỵ" ? -1.5 : -0.5) : 0; });
    c.ds.forEach(function (s) { diem += toi(s) ? -1 : 1; });
    return diem;
  }

  function banCung(la, i) {
    var c = la.cung[i], ten = c.ten, D = DOMAIN[ten], ch = chinhCua(la, i), y = [];
    // 1. Gốc: chính tinh và độ sáng
    ch.ds.forEach(function (s, k) {
      var d = CHINH[s.ten]; if (!d) return;
      var dau = ch.muon ? (k ? "Sao mượn thêm: " : "Cung không có chính tinh nên mượn cung đối: ") : "";
      if (NGUOI[ten]) dau += (dau ? "với " : "Với ") + NGUOI[ten] + ", ";
      y.push(dau + s.ten + " là " + d.loi + ". " + (toi(s)
        ? "Ở đây sao chưa sáng, nghĩa là phẩm chất này không tự bật ra mà phải rèn: lúc chưa rèn thì " + d.toi + "; rèn bằng cách " + d.ren + " thì " + d.sang + "."
        : "Ở đây sao sáng, phẩm chất lộ ra dễ: " + d.sang + "."));
    });
    if (!ch.ds.length) y.push("Cung không có chính tinh ở cả đây lẫn cung đối: đọc bằng phụ tinh và các cung chiếu.");
    // 2. Phụ tinh đỡ và ép, gắn vào mảng
    var phu = saoPhu(la, i);
    var nhom = function (k) { return phu.filter(function (t) { return PHU[t][0] === k; }); };
    var ta = function (ds) { var ra = [], thay = {}; ds.forEach(function (t) { var m = PHU[t][1]; if (thay[m]) return; thay[m] = 1; ra.push(m + " (" + t + ")"); }); return ra.join("; "); };
    var ct = nhom("c"), st = nhom("s"), tr = nhom("t");
    if (ct.length) y.push("Phần đỡ cho " + D[0] + ": " + ta(ct) + ".");
    if (st.length) y.push("Phần kéo ngược: " + ta(st) + ".");
    if (tr.length) y.push("Sắc thái đi kèm: " + ta(tr) + ".");
    return y;
  }

  function gapNhau(la, i) {
    var c = la.cung[i], ten = c.ten, phu = saoPhu(la, i), co = function (t) { return phu.indexOf(t) >= 0; }, y = [];
    var chinhTen = c.sao.map(function (s) { return s.ten; }), dau = chinhTen[0];
    var lam = [];
    c.sao.forEach(function (s) { (LAM_CHU[s.ten] || []).forEach(function (x) { if (co(x)) lam.push(x); }); });
    var satCo = phu.filter(function (t) { return SAT6.indexOf(t) >= 0 && lam.indexOf(t) < 0; });
    if (lam.length) y.push(noi(chinhTen) + " dùng được " + noi(lam) + ": sát tinh ở đây thành sức bật, làm việc khó rất bạo, đổi lại nhịp sống không êm.");
    if (dau && satCo.length && CHINH[dau]) y.push("Vì có " + noi(satCo) + " đi cùng, phẩm chất của " + dau + " vẫn có nhưng hay bị ngắt nhịp giữa chừng; một lần hụt chưa có nghĩa là bạn không làm được.");
    if (co("Hóa Lộc") && (co("Địa Không") || co("Địa Kiếp") || co("Thiên Không"))) y.push("Hóa Lộc gặp " + noi(["Địa Không", "Địa Kiếp", "Thiên Không"].filter(co)) + ": thấy mối lợi là ham, dễ vội và bị hớ. Lộc vẫn có nhưng khó giữ; với món lớn thì để qua một đêm rồi mới quyết.");
    else if (co("Lộc Tồn") && (co("Địa Không") || co("Địa Kiếp") || co("Linh Tinh") || co("Hỏa Tinh"))) y.push("Lộc Tồn đi cùng " + noi(["Địa Không", "Địa Kiếp", "Hỏa Tinh", "Linh Tinh"].filter(co)) + ": vẫn có nguồn để giữ, nhưng tiền đến kèm căng thẳng và có khoản ra bất chợt. Nên tách phần để dành ngay khi có thu.");
    var ky = co("Hóa Kỵ");
    if (ky) {
      var h = hoaTai(la, i).filter(function (x) { return x.ten === "Hóa Kỵ"; })[0];
      y.push("Hóa Kỵ (đi với " + h.sao + ") không có nghĩa là mất " + DOMAIN[ten][0] + ": phải có mới có cái để lo. Biểu hiện: " + KY[ten] + ". Ngắn hạn là rắc rối và hiểu lầm, dài hạn mảng này lại thành chỗ bạn rất vững.");
      if (satCo.length) y.push("Kỵ gặp " + noi(satCo) + " dễ nghĩ quẩn một chuyện thành cả chùm chuyện. Khi thấy đầu óc chạy vòng thì dừng, ngủ một giấc hoặc làm việc khác rồi mới phản ứng.");
    }
    if (co("Hóa Quyền") && !ky) y.push("Hóa Quyền đẩy " + (hoaTai(la, i)[0] || {}).sao + " sang thế chủ động: bạn muốn tự tay quyết ở mảng " + DOMAIN[ten][0] + "; được trao việc thì làm rất hăng, bị giữ lại thì bí.");
    if (co("Hóa Khoa")) y.push("Hóa Khoa cho mảng này cái phanh: gặp chuyện biết hạ nhiệt, có người hoặc cách để gỡ.");
    var catCo = phu.filter(function (t) { return ["Tả Phù", "Hữu Bật", "Thiên Khôi", "Thiên Việt", "Văn Xương", "Văn Khúc"].indexOf(t) >= 0; });
    if (catCo.length && satCo.length) y.push("Vừa có " + noi(catCo) + " vừa có " + noi(satCo) + ": có người giúp và có năng lực, nhưng đường đi vẫn gập ghềnh; nhờ giúp sớm thì sát tinh bớt phần gây hại.");
    // Tuần, Triệt
    var tt = [c.tuan ? "Tuần" : "", c.triet ? "Triệt" : ""].filter(Boolean);
    if (tt.length) {
      var ham = c.sao.some(toi);
      y.push(noi(tt) + " chắn cung này: " + (c.sao.length ? (ham ? "mặt chưa sáng của sao được kìm bớt, càng lớn càng dễ ổn" : "mặt sáng của sao bị chậm lại, phải làm thêm một nhịp mới ra") : "cung trống được che bớt tác động bên ngoài") +
        (ky ? "; Hóa Kỵ ở đây cũng bớt đánh sang cung khác" : "") + ". " + (c.triet ? "Triệt mạnh nhất lúc trẻ rồi nhạt dần." : "Tuần làm mọi việc bó lại, chậm mà chắc dần."));
    }
    // Tràng Sinh
    var t = TS[c.truongSinh];
    if (t) {
      var them = "";
      if (satCo.length && c.truongSinh === "Trường Sinh") them = " Sức này nuôi cả " + noi(satCo) + ", nên tật đi kèm cũng bốc theo.";
      if (satCo.length && c.truongSinh === "Quan Đới") them = " Có sát tinh nên chuyện dễ ập dồn một lúc.";
      if (satCo.length && c.truongSinh === "Mộ") them = " Mộ giữ lâu, nên chuyện " + noi(satCo) + " gây ra cũng nên gỡ dứt chứ đừng để đó.";
      y.push("Vòng Tràng Sinh ở " + c.truongSinh + " cho biết sức của cung: " + t[0] + ". Cách dùng: " + t[1] + "." + them);
    }
    return y;
  }

  function mot(la, j) {
    var phu = saoPhu(la, j), ch = chinhCua(la, j);
    var ds = function (k) { return phu.filter(function (t) { return PHU[t][0] === k && (k === "c" || SAT6.indexOf(t) >= 0 || t === "Hóa Kỵ"); }).slice(0, 3); };
    return { c: la.cung[j], chinh: (ch.muon ? "mượn " : "") + (noi(ch.ds.map(function (s) { return s.ten + (toi(s) ? " chưa sáng" : ""); })) || "vô chính diệu"), ch: ch, cat: ds("c"), sat: ds("s"), diem: can(la, j) };
  }
  function tacDong(x, cung) {
    var D = DOMAIN[x.c.ten], dau = x.ch.ds[0], mang = dau && CHINH[dau.ten] ? (toi(dau) ? CHINH[dau.ten].toi : CHINH[dau.ten].sang) : "";
    var kq = x.diem >= 1 ? "Chỗ này đang hỗ trợ: " + D[1] + "." : x.diem <= -1 ? "Chỗ này đang tạo sức ép: " + D[2] + "." : "Chỗ này có cả hỗ trợ lẫn sức ép: lúc ổn thì " + D[1] + ", lúc trục trặc thì " + D[2] + ".";
    var co = [];
    if (x.cat.length) co.push(noi(x.cat) + " đem lại " + PHU[x.cat[0]][1]);
    if (x.sat.length) co.push(noi(x.sat) + " gây " + PHU[x.sat[0]][1]);
    return "nơi đó có " + x.chinh + (mang ? " (nét dễ thấy: " + mang + ")" : "") + ". " + (co.length ? hoaD(co.join("; ")) + ". " : "") + kq;
  }

  function lienCung(la, i) {
    var c = la.cung[i], ten = c.ten, y = [];
    var nhom = NHOM.filter(function (n) { return n.indexOf(ten) >= 0 && n.indexOf(ten) < 3; })[0];
    var doi = mot(la, m12(i + 6));
    y.push("Đối diện là " + doi.c.ten + ", vừa là hoàn cảnh bên ngoài tác động vào " + DOMAIN[ten][0] + ", vừa là điều bạn hướng tới: " + tacDong(doi));
    var tam = [mot(la, m12(i + 4)), mot(la, m12(i + 8))];
    tam.forEach(function (x, k) {
      y.push((k ? "Cùng tam hợp còn có " : "Cùng tam hợp" + (nhom ? " (nhóm " + nhom[3] + ")" : "") + " có ") + x.c.ten + ", góp sức thẳng vào đây: " + tacDong(x));
    });
    var nhi = mot(la, m12(13 - i));
    y.push("Nhị hợp là " + nhi.c.ten + ", hỗ trợ ngầm: " + (nhi.diem >= 0 ? DOMAIN[nhi.c.ten][1] + " thì " + DOMAIN[ten][0] + " được bổ sung (" + nhi.chinh + ")." : "nơi này có giúp nhưng theo kiểu khó chịu (" + nhi.chinh + (nhi.sat.length ? ", " + noi(nhi.sat) : "") + ")."));
    var hai = mot(la, m12(7 - i));
    if (hai.diem <= -1) y.push("Lục hại là " + hai.c.ten + " (" + hai.chinh + "): nếu bỏ bê " + DOMAIN[hai.c.ten][0] + " thì " + DOMAIN[ten][0] + " bị vạ lây, nên để mắt tới mảng đó.");
    var g = [mot(la, m12(i - 1)), mot(la, m12(i + 1))];
    var kep = g[0].sat.length && g[1].sat.length;
    if (!c.sao.length || c.sao.some(function (s) { return s.ten === "Thiên Tướng"; }) || kep) {
      y.push("Hai cung giáp là " + g[0].c.ten + " (" + g[0].chinh + (g[0].sat.length ? ", " + noi(g[0].sat) : "") + ") và " + g[1].c.ten + " (" + g[1].chinh + (g[1].sat.length ? ", " + noi(g[1].sat) : "") + ")" +
        (kep ? ": cả hai bên đều có sát tinh, nên mảng này dễ bị người và việc xung quanh chi phối." : ": cung này phải xem kỹ hai bên vì dễ theo tác động xung quanh."));
    }
    var ky = cungHoa(la)[3];
    if (ky.i === m12(i + 6)) y.push("Hóa Kỵ ở " + doi.c.ten + " chiếu thẳng sang đây: những bận lòng về " + DOMAIN[doi.c.ten][0] + " dễ dội vào " + DOMAIN[ten][0] + "; khi mảng kia căng thì hoãn quyết định lớn ở mảng này.");
    return y;
  }

  var YEU = ["Mộc Dục", "Suy", "Bệnh", "Tử", "Mộ", "Tuyệt"];
  function chot(la, i) {
    var c = la.cung[i], ch = chinhCua(la, i), d = ch.ds[0] && CHINH[ch.ds[0].ten], phu = saoPhu(la, i), y = [];
    var cat = phu.filter(function (t) { return PHU[t][0] === "c"; }), sat = phu.filter(function (t) { return SAT6.indexOf(t) >= 0 || t === "Hóa Kỵ"; }).concat(phu.filter(function (t) { return PHU[t][0] === "s" && SAT6.indexOf(t) < 0 && t !== "Hóa Kỵ"; }));
    var diem = can(la, i), D = DOMAIN[c.ten];
    var goi = c.ten === "Mệnh" ? "nền tảng bản thân của bạn" : "mảng " + D[0] + " của bạn";
    y.push(hoaD(goi) + (diem >= 2 && YEU.indexOf(c.truongSinh) >= 0 ? " có sao đỡ tốt, nhưng sức bền chưa đều (vòng Tràng Sinh ở " + c.truongSinh + "), nên dựa vào được mà vẫn phải giữ nhịp." : diem >= 2 ? (sat.length ? " vững, nên chủ động dựa vào, nhưng còn chỗ hở ở " + noi(sat.slice(0, 2)) + "." : " vững, nên chủ động dựa vào.") : diem >= 0 ? " có mặt thuận và mặt khó đan nhau." : " cần để tâm rèn; làm được thì đây thành bản lĩnh riêng, không phải điểm kém."));
    if (c.ten === "Tật Ách") y.push("Phần sức khỏe đây là luận theo lá số, thực tế quan trọng hơn: ngủ đủ, vận động và khám định kỳ vẫn là chính.");
    var ng = NGUOI[c.ten];
    if (ng) {
      if (d) y.push("Nét của " + ng + " theo cung này: " + d.loi + ". Lúc thuận: " + d.sang + ". Lúc chưa thuận: " + d.toi + ".");
      if (cat.length) y.push("Phía đỡ: " + cat.slice(0, 3).map(function (t) { return PHU[t][1] + " (" + t + ")"; }).join("; ") + ".");
      if (sat.length) y.push("Phía dễ vướng: " + sat.slice(0, 4).map(function (t) { return PHU[t][1] + " (" + t + ")"; }).join("; ") + ".");
      return y;
    }
    if (d) y.push((toi(ch.ds[0]) ? "Phát huy (khi đã rèn): " : "Phát huy: ") + d.sang + (cat.length ? ". Chỗ đỡ để tận dụng: " + cat.slice(0, 3).map(function (t) { return PHU[t][1] + " (" + t + ")"; }).join("; ") : "") + ".");
    if (sat.length || (d && toi(ch.ds[0]))) y.push("Đề phòng: " + [d && toi(ch.ds[0]) ? d.toi : ""].concat(sat.slice(0, 4).map(function (t) { return PHU[t][1]; })).filter(Boolean).join("; ") + ".");
    if (d) y.push("Việc nên làm: " + d.ren + (TS[c.truongSinh] ? "; " + TS[c.truongSinh][1] : "") + ".");
    return y;
  }

  // Vài dòng cho khung cạnh lá số: nhận định chung, lưu ý sức khỏe nếu có, nét chính, việc nên làm.
  TV.tomTatCung = function (la, i) {
    var y = chot(la, i), tim = function (re) { return y.filter(function (s) { return re.test(s); })[0]; };
    return [y[0], tim(/^Phần sức khỏe/), tim(/^(Phát huy|Nét của)/), tim(/^(Việc nên làm|Phía dễ vướng)/)].filter(Boolean);
  };
  TV.tongLuan = function (la, i) {
    return { chot: chot(la, i), ban: banCung(la, i), gap: gapNhau(la, i), lien: lienCung(la, i) };
  };
  TV.tongLuanDiem = can;

  // "Nền tảng của bạn": nói về người, không nói thuật ngữ khung lá số.
  TV.nenTang = function (la) {
    var idx = function (t) { for (var i = 0; i < 12; i++) if (la.cung[i].ten === t) return i; return 0; };
    var khung = TV.khungLaSo ? TV.khungLaSo(la) : [], iT = 0, ra = [];
    la.cung.forEach(function (c, i) { if (c.laThan) iT = i; });
    var iM = idx("Mệnh"), sauMoi = function (i) { return chot(la, i).slice(0, 3).join(" "); };
    var tinh = function (i) { var s = chinhCua(la, i).ds[0], d = s && CHINH[s.ten]; return d ? d.loi + "; " + (toi(s) ? "chưa rèn thì " + d.toi + ", rèn rồi thì " + d.sang : d.sang) : "đổi theo hoàn cảnh và người ở cạnh"; };
    ra.push({ ten: "Con người gốc của bạn", y: "Bạn " + tinh(iM) + ". " + sauMoi(iM).replace(/ Phát huy:.*?(?= Đề phòng:|$)/, "") });
    if (khung[0]) ra.push({ ten: "Bên trong và bên ngoài", y: khung[0].y });
    if (khung[1]) ra.push({ ten: "Bạn và hoàn cảnh lớn lên", y: khung[1].y.replace(/^Mệnh \S+ là nền tảng, Cục \S+ là hoàn cảnh: /, "").replace(/^./, function (c) { return c.toUpperCase(); }) });
    ra.push({ ten: "Cha mẹ và người trên", y: sauMoi(idx("Phụ Mẫu")) });
    ra.push({ ten: "Dòng họ và sức bền tinh thần", y: sauMoi(idx("Phúc Đức")) });
    ra.push({ ten: "Nhà cửa, gia đạo", y: sauMoi(idx("Điền Trạch")) });
    ra.push({ ten: "Anh chị em, người sát cạnh", y: sauMoi(idx("Huynh Đệ")) });
    ra.push({ ten: "Trước và sau 30 tuổi", y: iT === iM
      ? "Lúc trẻ và khi lớn bạn đi cùng một hướng: " + tinh(iM) + "."
      : "Trước khoảng 30 tuổi nét chính là: " + tinh(iM) + ". Sau đó mảng " + DOMAIN[la.cung[iT].ten][0] + " chi phối nhiều hơn, và bạn thêm nét: " + tinh(iT) + "." });
    return ra;
  };
  TV.TONG_LUAN = { CHINH: CHINH, PHU: PHU, DOMAIN: DOMAIN };
})(window.TV);

/* Ngoại hình theo từng nét. Mỗi ý lấy từ câu trong bài giảng, mã ghi cạnh; không thêm nét mà bài giảng không nêu.
   n: vóc dáng, m: mặt, d: da, t: tay chân và cử chỉ, k: tóc và mắt, p: thần thái. */
(function (TV) {
  var NH = {
    "Tử Vi": { n: "người cao, đẫy đà (TTH-01)", d: "da sáng (TTH-01)", m: "nét vuông vức ở mặt hoặc dáng người (TV-04)", p: "giữ khoảng cách lúc đầu, càng lớn càng điềm đạm (TV-04)" },
    "Thiên Phủ": { n: "nhóm này không quá cao (B2-10)", m: "nét thanh tú, phúc hậu (TTH-05)", p: "giọng và nét mặt nhẹ nhàng, dễ nghe (B2-10)" },
    "Thiên Tướng": { n: "cổ hơi ngắn, vai dày, dáng vững (LQL-02)", m: "gương mặt có nét, ưa nhìn; gặp sát tinh hoặc Tuần, Triệt dễ có sẹo, mụn (B2-11)" },
    "Vũ Khúc": { n: "người thấp đậm, chắc khỏe (TTH-04)", m: "nét mặt cương nghị (TTH-04)" },
    "Liêm Trinh": { k: "chân mày đậm, tóc dễ bạc sớm khi căng thẳng (B2-12)" },
    "Thất Sát": { m: "hàm hơi vuông, mặt góc cạnh, nhiều xương ít thịt (B2-19)", p: "nhìn thẳng, nói trực diện khi chủ động (TS-05)" },
    "Phá Quân": { m: "trán hơi dô, cao (B2-20)", p: "bộc trực, khó giấu cảm xúc trên mặt (B2-20)" },
    "Tham Lang": { n: "thân hình nhiều thịt, sức sống mạnh (LQL-02)", k: "tóc dày, lông nhiều (B2-15)", p: "dễ thương, có điểm cuốn mắt (B2-15)" },
    "Thiên Cơ": { m: "sao sáng thì mặt dài đầy đặn, sao chưa sáng thì mặt tròn, người hơi thấp (TTH-02)", k: "mắt linh hoạt, đảo nhanh khi suy nghĩ (TC-14)", t: "hay bấm, nghịch ngón tay (B2-26)" },
    "Thiên Đồng": { n: "thân hình tròn đầy, đẫy đà (LQL-02)", m: "nét mặt hiền, dễ gây thiện cảm (LQL-02)" },
    "Thái Âm": { m: "mặt tròn, mềm, hơi mũm mĩm (B2-22)", p: "ưa sạch sẽ, gọn gàng (B2-22)" },
    "Thiên Lương": { n: "vóc cao, hơi gầy; ăn uống không giữ thì dễ quá cân (B2-24)", m: "nét hài hòa, vừa vặn; có khi già trước tuổi, hơi khắc khổ (B2-24)", p: "quan tâm hình thức, ăn mặc có gu khi đã rèn (B2-24)" },
    "Cự Môn": { n: "sáng thì đường nét đầy, tròn mềm; chưa sáng thì khó tăng cân (B2-29)", p: "bề ngoài thâm trầm, hướng nội (CM-03)" },
    "Thái Dương": { n: "thân hình mỏng, vóc từ vừa đến gầy (LQL-02, B2-31)", m: "trán cao, mắt sáng nhìn xa; khi sao chưa sáng thì nét này kém nổi hơn (B2-31, LQL-02)" },
    "Tướng Quân": { n: "cao lớn, khung xương to, dáng đứng thẳng (LQL-02; có cách xem chỉ tính ở dáng đứng)", p: "ánh mắt thẳng, tác phong dứt khoát (NV-TQ-01)" },
    "Địa Kiếp": { n: "thiên gầy (TTH-09)", t: "tay chân có phần thô (LQL-11)", m: "mặt có xu hướng dài hoặc hình thoi, hàm lõm, mày xếch, tai mỏng (LQL-11)", d: "da hơi sạm (LQL-11)" },
    "Địa Không": { t: "tay chân có phần thô (LQL-11)", m: "mặt có xu hướng dài hoặc hình thoi, hàm lõm (LQL-11)", d: "da hơi sạm (LQL-11)", k: "mắt sâu, ít lấp lánh (KK-13)" },
    "Thiên Khôi": { m: "mặt sáng, trán cao rộng (LQL-01)", d: "da sáng (LQL-01)" },
    "Thiên Việt": { n: "vai vững, chững chạc hơn tuổi (NV-KV-01)", d: "da ngăm hơn (LQL-01)" },
    "Đào Hoa": { k: "tóc dày, mắt dài và ướt (LQL-10)", d: "da sáng (LQL-10)", p: "cười tươi, dáng nhẹ nhàng (LQL-10)" },
    "Hồng Loan": { p: "mềm mại, chăm chút ngoại hình (LQL-15)" },
    "Thanh Long": { n: "dáng thanh tú (LQL-06)", m: "mũi cao (LQL-06)" },
    "Long Trì": { m: "mũi cao, to (NV-LTR-01, LQL-06)" },
    "Thiên Mã": { t: "bàn tay, bàn chân to; dễ có sẹo va quẹt từ nhỏ (LQL-06)" },
    "Thiên Riêu": { k: "lông tóc nhiều (LQL-06)", p: "thu hút nhưng thất thường (LQL-06)" },
    "Kình Dương": { m: "nét góc cạnh, dễ có vết sẹo nhỏ (TTH-12)", t: "cử chỉ mạnh tay hơn mình tưởng (B2-37)" },
    "Linh Tinh": { n: "ăn nhiều khó béo (NV-LH-01)", k: "tóc ánh nâu đỏ dưới đèn (LH-02)", t: "tay chân khó ngồi yên (NV-LH-01)" },
    "Hỏa Tinh": { n: "ăn nhiều khó béo (NV-LH-01)", k: "tóc ánh nâu đỏ, mắt sáng nhanh (LH-02, NV-LH-01)", t: "tay chân khó yên (NV-LH-01)" },
    "Tang Môn": { p: "ánh mắt hơi buồn, hay lo xa (NV-TTU-10)" },
    "Thiếu Dương": { p: "duyên dáng, tự tin, muốn nổi bật (B1-12)" },
    "Đại Hao": { n: "lúc nhỏ thường gầy, lớn dần đầy hơn (NV-SH-01)" }, "Tiểu Hao": { n: "lúc nhỏ thường gầy, hoạt bát (NV-SH-01)" }
  };
  var MUC = [["n", "Vóc dáng (cao, thấp, gầy, đầy)"], ["m", "Khuôn mặt"], ["d", "Da"], ["t", "Tay chân, cử chỉ"], ["k", "Tóc, mắt"], ["p", "Thần thái"]];
  // Trả về [{ten, y[]}] cho Mệnh, và các nét đến thêm sau 30 tuổi từ cung Thân.
  TV.ngoaiHinh = function (la) {
    var iM = -1, iT = -1;
    la.cung.forEach(function (c, i) { if (c.ten === "Mệnh") iM = i; if (c.laThan) iT = i; });
    var lay = function (i) {
      var c = la.cung[i], ds = c.sao.length ? c.sao : la.cung[(i + 6) % 12].sao;
      return ds.concat(c.phu).map(function (s) { return s.ten; }).filter(function (t) { return NH[t]; });
    };
    var goc = lay(iM), sau = iT === iM ? [] : lay(iT).filter(function (t) { return goc.indexOf(t) < 0; }), cm = la.cung[iM];
    var daGiai = false;
    return MUC.map(function (m) {
      var y = goc.filter(function (t) { return NH[t][m[0]]; }).map(function (t) { return t + ": " + NH[t][m[0]]; });
      if (m[0] === "n" && cm.triet) y.push("Triệt ở Mệnh: xu hướng thấp, đậm người, rõ nhất lúc trẻ (LQL-13)");
      if (m[0] === "n" && cm.tuan) y.push("Tuần ở Mệnh: xu hướng cao (LQL-13)");
      sau.forEach(function (t) {
        if (!NH[t][m[0]] || y.length >= 4) return;
        y.push((daGiai ? "Sau 30 tuổi thêm nét " : "Sau 30 tuổi (lúc cung an Thân lên tiếng rõ hơn) thêm nét ") + t + ": " + NH[t][m[0]]);
        daGiai = true;
      });
      return { ten: m[1], y: y };
    });
  };
})(window.TV);
