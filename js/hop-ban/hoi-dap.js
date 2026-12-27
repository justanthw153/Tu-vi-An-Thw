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

  function hoiDap(kq, laA, laB, tenA, tenB, idNhom, vai) {
    var tt = HB.tomTat(kq, tenA, tenB), na = netCua(laA), nb = netCua(laB);
    var ra = [], them = function (id, hoi, y) { ra.push({ id: "HB-HD-" + id, tieuDe: hoi, y: y, goiY: [], canLuuY: false }); };

    them("HOP", tenA + " và " + tenB + " có hợp không?",
      tt.manh.map(function (x) { return "✔ " + x; }).concat(tt.vuong.map(function (x) { return "⚠ " + x; })));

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
    them("LAM", "Ba việc nên làm từ hôm nay", tt.viec);
    return ra;
  }

  HB.hoiDap = hoiDap;
})(window.TV);
