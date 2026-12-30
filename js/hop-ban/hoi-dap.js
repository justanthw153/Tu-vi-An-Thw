/* Trả lời điều người xem thật sự muốn biết về một mối quan hệ. Lời do ứng dụng ghép từ hai lá số. Tính thuần. */
(function (TV) {
  var HB = TV.hopBan;

  // Năm nét tính cách đổi thành: ở cạnh thì thấy gì, và nên nói chuyện ra sao.
  var NET = {
    "Hay ghen": ["dễ chạnh lòng khi thấy mình bị xếp sau", "Nói rõ kế hoạch có liên quan đến họ, đừng để họ phải đoán."],
    "Nóng nảy": ["dễ bật lại khi bị thúc hoặc bị cãi ngang", "Đợi nguội rồi nói; mỗi lần một việc, nói ngắn."],
    "Tự ái cao": ["dễ tự ái khi bị chê, nhất là trước người khác", "Ghi nhận điều họ làm được trước, góp ý thì nói riêng."],
    "Đặt bản thân lên trước": ["khi thấy mình thiệt sẽ lo giữ phần mình", "Nói rõ họ được gì, phần ai người nấy lo."],
    "Nói nhiều": ["nói nhiều khi đã thân, và cần người nghe", "Dành giờ nghe hết ý, rồi mới chốt lại việc cần làm."]
  };

  // Câu hỏi riêng theo nhóm: [câu hỏi, lời khi ngang hàng, lời cho vai trên, lời cho vai dưới]
  var VIEC = {
    congso: ["Làm việc cùng nhau thế nào cho trôi?", ["Chốt ai lo phần nào và báo nhau qua đâu.", "Vướng thì nói trong ngày, đừng để dồn."],
      "giao việc bằng kết quả cần có và hạn, để người làm tự chọn cách.", "báo ngắn: đã xong gì, đang vướng gì, cần gì; đưa hai phương án thay vì chỉ nêu khó."],
    hocthuat: ["Dạy và học thế nào cho vào?", ["Thống nhất đích học và cách kiểm tra.", "Mỗi người nói rõ mình giúp được gì."],
      "nói rõ chuẩn đạt, cho làm thử rồi mới sửa.", "hỏi lại khi chưa hiểu, báo điều đã tự làm trước khi xin giúp."],
    giadinh: ["Sống chung, giúp nhau thế nào cho đỡ va?", ["Chia việc nhà và khoản đóng góp thành lời.", "Tôn trọng chuyện riêng của nhau."],
      "hỏi ý trước khi khuyên, để phần việc của con cho con quyết.", "báo trước việc lớn, nói điều mình cần thay vì im lặng."]
  };

  function netCua(la) {
    return HB.netTinhCach(la).filter(function (n) { return n.co.length; }).map(function (n) { return n.ten; });
  }

  // Tiền: xem Lộc, Quyền, Khoa, Kỵ theo can năm và can Mệnh có chạm Tài Bạch, Điền Trạch của người kia không.
  function tien(kq, tenA, tenB) {
    var y = [];
    [[kq.phiAB, tenA, tenB], [kq.phiBA, tenB, tenA]].forEach(function (c) {
      var co = function (dk) { return c[0].slice(0, 2).some(function (t) { return t.o.some(function (h, k) { return h && dk(h, k); }); }); };
      var laTien = function (cung) { return cung === "Tài Bạch" || cung === "Điền Trạch"; };
      if (co(function (h, k) { return k === 3 && (laTien(h.cung) || laTien(h.xung)); })) y.push("Dễ lấn cấn: " + c[1] + " có thể làm " + c[2] + " bận lòng về tiền hoặc tài sản.");
      if (co(function (h, k) { return k < 3 && laTien(h.cung); })) y.push(c[1] + " có thể đỡ cho " + c[2] + " về tiền hoặc tài sản.");
    });
    if (!y.length) y.push("Không thấy điểm gì nổi bật về tiền giữa hai người.");
    y.push("Dù thế nào: khoản chung và khoản vay mượn đều ghi lại, có hạn.");
    return y;
  }

  // Khi nào nên bàn chuyện lớn: chỉ xét Lộc và Kỵ lưu niên ở cung Mệnh và các cung đối chiếu chính của nhóm.
  // Cả hai tính cung sao rơi vào và cung đối diện (chiếu, xung), để không nghiêng về bên nào. Điểm mỗi năm = số chỗ được đỡ trừ số chỗ vướng, chỉ dùng để so ba năm với nhau.
  function theoNam(nhom, laA, laB, tenA, tenB, namAm) {
    var xet = ["Mệnh"];
    nhom.cheo.forEach(function (p) { p.forEach(function (c) { if (xet.indexOf(c) < 0) xet.push(c); }); });
    var cham = function (la, y) {
      var v = TV.anVan(la.raw, y), do_ = [], vuong = [];
      var loc = v.sao["L.Hóa Lộc"], ky = v.sao["L.Hóa Kỵ"];
      if (loc !== undefined) [la.cung[loc].ten, la.cung[(loc + 6) % 12].ten].forEach(function (c) { if (xet.indexOf(c) >= 0) do_.push(c); });
      if (ky !== undefined) [la.cung[ky].ten, la.cung[(ky + 6) % 12].ten].forEach(function (c) { if (xet.indexOf(c) >= 0) vuong.push(c); });
      return { do_: do_, vuong: vuong };
    };
    var nam = [0, 1, 2].map(function (k) {
      var y = namAm + k, x = cham(laA, y), z = cham(laB, y);
      var mang = function (ten, ds) { return ds.length ? ten + " (" + ds.map(function (c) { return HB.LINH_VUC[c]; }).join("; ") + ")" : ""; };
      var ke = function (truong) { return [mang(tenA, x[truong]), mang(tenB, z[truong])].filter(Boolean).join(", "); };
      // Mỗi người tối đa một điểm được đỡ, một điểm vướng: Kỵ chạm hai cung không bị đếm đôi.
      var mot = function (ds) { return ds.length ? 1 : 0; };
      var diem = mot(x.do_) + mot(z.do_) - mot(x.vuong) - mot(z.vuong), coGi = x.do_.length + z.do_.length + x.vuong.length + z.vuong.length;
      var cau = diem > 0 ? "thuận để bàn và chốt." : diem < 0 ? "nên bàn kỹ, chưa vội chốt." : coGi ? "được mất ngang nhau, chốt từng phần và ghi lại." : "không có tín hiệu riêng, quyết theo thực tế.";
      var d = ke("do_"), v = ke("vuong");
      return { y: y, diem: diem, chu: "Năm " + y + " âm lịch: " + cau + (d ? " Được đỡ: " + d + "." : "") + (v ? " Dễ vướng: " + v + "." : "") };
    });
    var cao = Math.max.apply(null, nam.map(function (n) { return n.diem; })), tot = nam.filter(function (n) { return n.diem === cao; });
    // Năm đứng đầu mà điểm chưa dương thì chỉ là "ít vướng hơn", không gọi là thuận.
    var dau = tot.length === 1 ? "Trong ba năm này, năm " + tot[0].y + (cao > 0 ? " thuận hơn cả." : " ít vướng hơn cả.") : "Ba năm này không có năm nào hơn hẳn.";
    return [dau].concat(nam.map(function (n) { return n.chu; }));
  }

  function hoiDap(kq, laA, laB, tenA, tenB, idNhom, vai, namAm) {
    var tt = HB.tomTat(kq, tenA, tenB), na = netCua(laA), nb = netCua(laB);
    var ra = [], them = function (id, hoi, y) { ra.push({ id: "HB-HD-" + id, tieuDe: hoi, y: y, goiY: [], canLuuY: false }); };

    them("HOP", tenA + " và " + tenB + " có hợp không?",
      // Câu "chưa thấy..." không phải điểm mạnh hay chỗ vướng nên không gắn dấu.
      tt.manh.map(function (x) { return (tt.cungManh.length ? "✔ " : "") + x; }).concat(tt.vuong.map(function (x) { return (tt.cungVuong.length ? "⚠ " : "") + x; })));

    var taNguoi = function (ten, ds) {
      return ds.length ? ds.map(function (n) { return ten + " " + NET[n][0] + "."; }) : [ten + " không nổi rõ nét nào trong các nét dễ gây va chạm mà ứng dụng xét."];
    };
    them("HO", "Ở cạnh " + tenB + " cần để ý gì?", taNguoi(tenB, nb));
    them("NOI", "Nói chuyện với " + tenB + " thế nào cho êm?", nb.length ? nb.map(function (n) { return NET[n][1]; }) : ["Nói thẳng, nói cụ thể, hỏi lại xem họ hiểu thế nào."]);
    them("MINH", tenB + " có thể thấy khó ở " + tenA + " điều gì?", taNguoi(tenA, na));

    var v = VIEC[idNhom];
    if (v) them("VIEC", v[0], vai ? [tenA + " nên " + (vai === "tren" ? v[2] : v[3]), tenB + " nên " + (vai === "tren" ? v[3] : v[2])] : v[1]);
    if (idNhom !== "hocthuat" && idNhom !== "congso") them("TIEN", "Chuyện tiền giữa hai người ra sao?", tien(kq, tenA, tenB));

    var nong = na.concat(nb).indexOf("Nóng nảy") >= 0, tuAi = na.concat(nb).indexOf("Tự ái cao") >= 0;
    them("CAI", "Lỡ căng với nhau thì làm gì?", [
      nong ? "Dừng lại trước, hẹn một giờ cụ thể trong ngày để nói tiếp." : "Nói sớm khi còn là chuyện nhỏ, đừng để im lặng kéo dài.",
      tuAi ? "Người mở lời nhắc lại ý của người kia trước, rồi mới nói ý mình." : "Mỗi người nói một điều mình cần, không kể lại lỗi cũ.",
      "Chốt một việc sẽ làm khác đi, và ngày xem lại."
    ]);
    if (namAm && TV.anVan) them("KHI", "Khi nào nên bàn chuyện lớn?", theoNam(kq.nhom, laA, laB, tenA, tenB, namAm));
    them("LAM", "Ba việc nên làm từ hôm nay", tt.viec);
    return ra;
  }

  HB.hoiDap = hoiDap;
})(window.TV);
