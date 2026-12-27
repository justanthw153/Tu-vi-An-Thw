/* Tóm tắt nhanh cho người thường: ghép từ kết quả đối chiếu cung và phi hóa (cách ghép của ứng dụng). Tính thuần. */
(function (TV) {
  var HB = TV.hopBan;

  function them(ds, khoa, cau) {
    if (ds.length < 2 && !ds.some(function (x) { return x.khoa === khoa; })) ds.push({ khoa: khoa, cau: cau });
  }

  function tomTat(kq, tenA, tenB) {
    var manh = [], vuong = [], cungVuong = [];
    var chieu = [[kq.phiAB, tenA, tenB], [kq.phiBA, tenB, tenA]];
    // Can năm sinh và can cung Mệnh đứng trước trong mỗi chiều; xen hai chiều để không nghiêng về một người.
    for (var k = 0; k < kq.phiAB.length; k++) chieu.forEach(function (c) {
      c[0][k].o.forEach(function (h) {
        if (!h) return;
        if (h.cat) them(manh, h.cung, c[1] + " dễ đỡ cho " + c[2] + " về " + HB.LINH_VUC[h.cung] + ".");
        if (h.xau && k < 2) {
          var cung = h.cungXau;
          them(vuong, cung, c[1] + " dễ làm " + c[2] + " bận lòng về " + HB.LINH_VUC[cung] + "; nói sớm thì gỡ được.");
          if (cungVuong.indexOf(cung) < 0) cungVuong.push(cung);
        }
      });
    });
    kq.cheo.forEach(function (t) {
      if (t.trung) them(manh, t.cung[0], "Ở chuyện " + HB.LINH_VUC[t.cung[0]] + ", hai người có nếp giống nhau nên dễ hiểu ý.");
      if (t.canLuuY && !vuong.length) { them(vuong, t.cung[0], "Chuyện " + HB.LINH_VUC[t.cung[0]] + " là chỗ hai người dễ va."); cungVuong.push(t.cung[0]); }
    });
    var viec = [];
    // Quan hệ công việc, học hành không gợi ý chuyện sức khỏe.
    var viecLam = /^(congso|hocthuat|kinhdoanh)$/.test(kq.nhom.id);
    cungVuong.filter(function (c) { return !(viecLam && c === "Tật Ách"); }).slice(0, 2).map(function (c) { return HB.GOI_Y[c]; }).concat(kq.nhom.viec).forEach(function (v) {
      if (viec.length < 3 && viec.indexOf(v) < 0) viec.push(v);
    });
    var cau = function (ds, trong) { return ds.length ? ds.map(function (x) { return x.cau; }) : [trong]; };
    return {
      cungManh: manh.map(function (x) { return x.khoa; }), cungVuong: vuong.map(function (x) { return x.khoa; }),
      manh: cau(manh, "Chưa thấy điểm tựa nổi bật; phối hợp tốt nhờ thỏa thuận rõ ngay từ đầu."),
      vuong: cau(vuong, "Chưa thấy chỗ vướng nổi bật; vẫn nên nói rõ mong đợi với nhau."),
      viec: viec
    };
  }

  HB.tomTat = tomTat;
})(window.TV);
