// Giờ mặt trời thực và ranh giới canh giờ, dùng chung cho Tử Vi và Hợp Tham. Cần BT.lich (lich.js).
(function () {
  var NOI = [["105.85", "Hà Nội"], ["106.7", "TP. Hồ Chí Minh"], ["108.2", "Đà Nẵng"], ["107.6", "Huế"], ["105.78", "Cần Thơ"], ["109.2", "Quy Nhơn"], ["105.7", "Vinh"]];
  var m = function (a, n) { return ((a % n) + n) % n; };
  // Chỉ số chi giờ của một số phút trong ngày (Tý 23h đến 1h).
  function chiGio(ph) { return m(Math.floor((ph + 60) / 120), 12); }
  function moc(t) { var d = new Date(t); return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), h: d.getUTCHours(), mi: d.getUTCMinutes() }; }

  // x: ngày giờ đồng hồ (giờ Việt Nam) và kinh độ nơi sinh; bỏ trống kinh độ thì không hiệu chỉnh.
  function xet(x) {
    var dongHo = Date.UTC(x.y, x.m - 1, x.d, x.h, x.mi || 0);
    var jdUT = dongHo / 86400000 + 2440587.5 - 7 / 24;
    var lech = x.kinhDo ? (x.kinhDo - 105) * 4 + BT.lich.equationOfTime(jdUT) : 0;
    var phutDongHo = x.h * 60 + (x.mi || 0), phutThuc = phutDongHo + lech;
    var thuc = dongHo + lech * 60000;
    var p = m(phutThuc + 60, 120); // số phút kể từ ranh giới canh giờ gần nhất phía trước
    var cachRanh = Math.min(p, 120 - p);
    var doi = chiGio(phutDongHo) !== chiGio(Math.floor(phutThuc));
    // Canh giờ còn lại để đối chiếu: nếu hiệu chỉnh đã đổi canh thì là giờ thực, ngược lại là canh kề ranh giới gần nhất.
    var khac = doi ? thuc : thuc + (p < 60 ? -(p + 1) : 120 - p + 1) * 60000;
    var p2 = m(Math.round(phutThuc), 1440);
    return {
      lech: lech, gioThuc: Math.floor(p2 / 60) + ":" + ("0" + (p2 % 60)).slice(-2),
      cachRanh: cachRanh, doi: doi, sat: doi || cachRanh <= 15,
      dongHo: moc(dongHo), thuc: moc(thuc), khac: moc(khac)
    };
  }
  window.MLGio = { NOI: NOI, chiGio: chiGio, xet: xet };
})();
