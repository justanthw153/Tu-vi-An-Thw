/* So hai người: mẫu người vòng Thái Tuế (Nam Việt NV-TTU-01, 02, 05) và cặp chính tinh Mệnh hay chỏi nhau (LH-02, lục hại).
   Chỉ ghép các ý đã có trong sổ tay; phần "khi làm việc chung" là cách ghép của ứng dụng (Mình suy ra). */
window.TV = window.TV || {};
(function (TV) {
  var CHOI = [["Tử Vi", "Cự Môn"], ["Thất Sát", "Thái Dương"]];
  function chinhTinhMenh(la) {
    for (var i = 0; i < 12; i++) if (la.cung[i].ten === "Mệnh") return la.cung[i].sao.map(function (s) { return s.ten; });
    return [];
  }
  function soHai(a, b, tenA, tenB) {
    tenA = tenA || "Người thứ nhất"; tenB = tenB || "Người thứ hai";
    var ra = [], ma = TV.mauNguoi(a), mb = TV.mauNguoi(b);
    if (ma && mb) {
      var y = [tenA + ": mẫu " + ma.ten + ", " + ma.duong + ". " + tenB + ": mẫu " + mb.ten + ", " + mb.duong + "."];
      if (ma.nhom === mb.nhom) y.push("Cùng một mẫu người nên dễ hiểu cách nghĩ của nhau, nhưng cũng cùng điểm yếu: " + ma.qua.charAt(0).toLowerCase() + ma.qua.slice(1) + " Nên có thêm một người khác mẫu để cân lại.");
      else if ((ma.nhom + 2) % 4 === mb.nhom) y.push("Hai mẫu đối nhau trên vòng Thái Tuế: cách đi ngược nhau. Điểm yếu của người này lại là điểm mạnh của người kia, nên bổ sung được nếu chịu lắng nghe; dễ va chạm nếu mỗi bên đòi người kia phải giống mình.");
      else y.push("Hai mẫu khác nhau nhưng không đối nhau: ít xung đột trực diện, mỗi người có phần riêng để học từ người kia.");
      ra.push({ nhan: "Mẫu người vòng Thái Tuế [Nam Việt]", y: y });
      ra.push({ nhan: "Khi làm việc chung [Mình suy ra]", y: [tenA + ": " + ma.giao, tenB + ": " + mb.giao] });
    }
    var sa = chinhTinhMenh(a), sb = chinhTinhMenh(b), thay = [];
    CHOI.forEach(function (p) {
      if ((sa.indexOf(p[0]) >= 0 && sb.indexOf(p[1]) >= 0) || (sa.indexOf(p[1]) >= 0 && sb.indexOf(p[0]) >= 0))
        thay.push("Chính tinh ở Mệnh của hai người là " + p[0] + " và " + p[1] + ": hai sao lục hại nhau, gặp nhau hay không ưa, dễ chỏi.");
    });
    ra.push({ nhan: "Chính tinh ở Mệnh [Bài giảng]", y: thay.length ? thay : ["Chưa thấy cặp chính tinh Mệnh nào mà bài giảng nêu là hay chỏi nhau (chỉ có hai cặp được nêu: Tử Vi với Cự Môn, Thất Sát với Thái Dương). Điều này không có nghĩa là hai người luôn hợp."] });
    return ra;
  }
  TV.soHai = soHai;
})(window.TV);
