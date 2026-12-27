// Ý bổ sung từ sổ tay, gắn vào các khối đọc sẵn có (chỉ ở Nâng cao). Mỗi câu là [chữ hiển thị, mã nguồn].
// Ngưỡng "đẹp, xấu", "nhiều" do ứng dụng đặt vì nguồn không nêu (Mình suy ra).
(function (TV) {
  var CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  var CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  var SAT = ["Địa Không", "Địa Kiếp", "Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh"];
  var CAT = ["Tả Phù", "Hữu Bật", "Văn Xương", "Văn Khúc", "Thiên Khôi", "Thiên Việt"];
  var MENH_CHU = {
    "Tham Lang": "tò mò, thương người, nhiều khao khát và ý tưởng; dù Mệnh là sao cứng vẫn có độ mềm.",
    "Cự Môn": "không tin hoàn toàn điều gì ngay, hay quan sát, kiểm chứng, phản biện và tính đường xa. Với người này, để họ tự trải nghiệm hơn là cố thuyết phục.",
    "Lộc Tồn": "coi trọng tích lũy (tiền, kiến thức, kinh nghiệm), khá bảo thủ, ngại đổi; có khi than mà vẫn không đổi nếu chưa bị ép.",
    "Văn Khúc": "mê nghệ thuật, âm nhạc, kỹ nghệ; thích bình phẩm, nhận xét.",
    "Liêm Trinh": "trọng sự trong sạch và lòng tự tôn, kiêu hãnh cao; yêu tự do nhưng đã nhận việc thì làm cho xong; dám yêu dám ghét. Chạm tự ái là khó nói chuyện.",
    "Vũ Khúc": "nhạy với cơ hội và thông tin, nguyên tắc, lý tính, khó tính, hiếu thắng, để tâm tiền bạc; dễ phản ứng khi bị khiêu khích.",
    "Phá Quân": "bên trong có ý chống đối, muốn chinh phục và bứt phá."
  };
  var mod = function (x, m) { return ((x % m) + m) % m; };
  var cungTen = function (la, t) { return la.cung.filter(function (c) { return c.ten === t; })[0]; };
  var sat = function (c) { return c.phu.filter(function (p) { return SAT.indexOf(p.ten) >= 0; }); };
  // Đẹp: có chính tinh, không sao nào hãm, không sát tinh. Xấu: từ hai sát tinh, hoặc một sát tinh đi với chính tinh hãm hay cung trống.
  function dep(c) { return c.sao.length > 0 && !c.sao.some(function (s) { return s.doSang === "H"; }) && sat(c).length === 0; }
  function xau(c) { var n = sat(c).length; return n >= 2 || (n === 1 && (!c.sao.length || c.sao.some(function (s) { return s.doSang === "H"; }))); }

  function menh(la) {
    var ra = [], mc = la.menhChu, M = cungTen(la, "Mệnh");
    if (MENH_CHU[mc]) ra.push(["Mệnh chủ " + mc + " (nếp nghĩ nằm sâu, quen lâu mới thấy): " + MENH_CHU[mc], "MCHU-01, MCHU-03"]);
    if (M.sao.concat(M.phu).some(function (s) { return s.ten === mc; })) ra.push(["Mệnh chủ " + mc + " trùng sao đang ở cung Mệnh nên nét này đậm gấp đôi, rất khó đổi.", "MCHU-04"]);
    var vcd = la.cung.filter(function (c) { return !c.sao.length; }).length;
    if (vcd === 0) ra.push(["Cả lá số không có cung nào vô chính diệu: làm gì cũng bền và chắc, nhưng ít linh hoạt, dễ bảo thủ.", "VCD-13"]);
    else if (vcd >= 4) ra.push(["Lá số có " + vcd + " cung vô chính diệu: linh động cao, nhưng nhiều mặt đời sống dễ chưa định hình.", "VCD-13"]);
    var r = la.raw, bon = [r.chi, mod(r.thang + 1, 12), r.chiNgay, r.gio];
    var NHOM = [["Tứ Chính", "tính quyết liệt, lên nhanh xuống nhanh, nên biết tự tiết chế"], ["Tứ Mộ", "đời dễ đều đều, mâu thuẫn âm ỉ bên trong, nên chủ động đổi trước khi bị dồn tới"], ["Tứ Sinh", "đời hay đổi thay thất thường, được rèn khả năng thích ứng"]];
    if (r.chiNgay !== undefined) NHOM.forEach(function (n, g) {
      var ds = bon.filter(function (x) { return x % 3 === g; });
      var khac = ds.filter(function (x, i) { return ds.indexOf(x) === i; });
      if (ds.length >= 3) ra.push(["Trong chi năm, tháng, ngày, giờ sinh có " + ds.length + " chi thuộc nhóm " + n[0] + " (" + khac.map(function (x) { return CHI[x]; }).join(", ") + "): bên ngoài bình thường, bên trong dễ căng; " + n[1] + ".", "XUNG-02"]);
    });
    return ra;
  }

  function tai(la) {
    var ra = [], T = cungTen(la, "Tài Bạch"), Q = cungTen(la, "Quan Lộc"), M = cungTen(la, "Mệnh"), P = cungTen(la, "Phúc Đức");
    if (dep(T) && xau(Q)) ra.push(["Tài Bạch đẹp, Quan Lộc kém: có tay buôn bán, kiếm thêm ngoài công việc chính. Nếu tự đứng ra điều hành thì dễ thành chỗ đốt tiền; hợp thương mại hơn là vận hành bộ máy.", "KH-01"]);
    if (dep(Q) && xau(T)) ra.push(["Quan Lộc đẹp, Tài Bạch kém: công việc làm ra tiền nhưng hay đem đầu cơ rồi mất. Không hợp đầu cơ tài chính; hợp làm chuyên môn, cung cấp dịch vụ.", "KH-02"]);
    if (dep(T) && dep(Q)) {
      if (xau(M)) ra.push(["Tài, Quan đẹp nhưng Mệnh có vấn đề: lúc nắm nhiều tiền dễ gặp chuyện vì tiền; thành quả nhờ thời vận, qua vận mà giữ cách tiêu cũ thì hao.", "KH-03"]);
      var pXau = sat(P).some(function (p) { return p.ten === "Địa Không" || p.ten === "Địa Kiếp" || p.doSang === "H"; });
      if (pXau) ra.push(["Tài, Quan đẹp nhưng Phúc Đức bị sát tinh: dễ có chuyện từ ngoài ập tới làm kẹt tiền, hoặc hao vì cố giữ một thứ không hiệu quả. Đổi lại, gặp nhiều nên giỏi gỡ rối.", "KH-04"]);
    }
    return ra;
  }

  function tuTuc(la) {
    var c = cungTen(la, "Tử Tức");
    if (!c.sao.length) return [];
    if (sat(c).length) return [["Cung Tử Tức có chính tinh đi cùng sát tinh: khoản để dành dễ tiêu hết.", "CUNG-11"]];
    if (c.phu.some(function (p) { return CAT.indexOf(p.ten) >= 0; })) return [["Cung Tử Tức có chính tinh, cát tinh, không sát tinh: giữ được tiền tiết kiệm.", "CUNG-11"]];
    return [];
  }

  function van(la, namAm) {
    var r = la.raw, chiNam = mod(namAm - 4, 12), ra = [];
    if (chiNam % 3 === r.chi % 3) {
      var y = [["tính dễ cứng và cực đoan"], ["mâu thuẫn trong lòng cao, dễ nấn ná lâu rồi làm liều"], ["tâm dễ xao động, khó yên"]][r.chi % 3][0];
      var nang = mod(chiNam - r.chi, 12) === 6 ? " Đây là năm xung chiếu, mức nặng nhất trong nhóm." : "";
      ra.push(["Năm " + CHI[chiNam] + " cùng nhóm tứ hành xung với tuổi " + CHI[r.chi] + ": " + y + "; tinh thần và thể lực kém ổn hơn, khởi sự lớn dễ trục trặc." + nang, "XUNG-01"]);
    }
    if (r.canNgay !== undefined && mod(namAm - 4, 10) === mod(r.canNgay + 6, 10))
      ra.push(["Theo Bát Tự, can năm " + CAN[mod(namAm - 4, 10)] + " khắc Nhật can " + CAN[r.canNgay] + ": năm nên giữ sức; dễ nóng, va chạm, cũng là lúc quyết tâm mạnh, hợp làm cho xong kế hoạch đã có. Đây là luận, thực tế quan trọng hơn.", "BT-SK-01"]);
    return ra;
  }

  // So hai người theo Mệnh và Cục.
  function hai(a, b, tenA, tenB) {
    var SINH = { "Mộc": "Hỏa", "Hỏa": "Thổ", "Thổ": "Kim", "Kim": "Thủy", "Thủy": "Mộc" };
    var qh = function (x, nx, y, ny) {
      if (x === y) return nx + " và " + ny + " cùng hành " + x + (x === "Hỏa" ? ": hai bộ nguyên tắc dễ va nhau, khó sống chung." : x === "Thổ" ? ": cả hai đều kín, khó bày tỏ cảm xúc, khó sống chung." : ".");
      if (SINH[x] === y) return nx + " (" + x + ") sinh " + ny + " (" + y + ").";
      if (SINH[y] === x) return ny + " (" + y + ") sinh " + nx + " (" + x + ").";
      return nx + " (" + x + ") và " + ny + " (" + y + ") khắc nhau.";
    };
    var ra = [
      "Tính khí: " + qh(a.banMenh.hanh, "mệnh " + tenA, b.banMenh.hanh, "mệnh " + tenB),
      "Cách cư xử với nhau: " + qh(a.cuc.hanh, "cục " + tenA, b.cuc.hanh, "cục " + tenB),
      "Chéo: " + qh(a.banMenh.hanh, "mệnh " + tenA, b.cuc.hanh, "cục " + tenB),
      "Chéo: " + qh(b.banMenh.hanh, "mệnh " + tenB, a.cuc.hanh, "cục " + tenA)];
    var g = [{ nhan: "Mệnh và Cục [Bài giảng]", y: ra }];
    if (a.boCuc === b.boCuc) g.push({ nhan: "Cùng bố cục lá số [Bài giảng]", y: ["Sao Tử Vi của hai người cùng ở một cung: nhiều điểm chung, nét người này lộ thì người kia ẩn; dễ nói chuyện vì cùng một kiểu nghĩ."] });
    return g;
  }

  TV.boSung = { menh: menh, tai: tai, tuTuc: tuTuc, van: van, hai: hai, MENH_CHU: MENH_CHU };
})(window.TV = window.TV || {});
