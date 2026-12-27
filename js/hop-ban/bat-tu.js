/* Đối chiếu hai Tứ Trụ (cách ghép của ứng dụng, không chấm điểm). Tính thuần.
   Cần: lich.js, battu/js/coso.js, thansat.js, laso.js. Đầu vào: dữ liệu lập lá số Bát Tự của hai người. */
window.TV = window.TV || {};
(function (TV) {
  var HB = TV.hopBan = TV.hopBan || {};
  var TEN_CHI = { luchop: "lục hợp", banhop: "bán tam hợp", xung: "xung", hinh: "hình", tuhinh: "tự hình", hai: "hại", pha: "phá" };
  var VAI = ["Tỷ Kiên", "Kiếp Tài", "Thực Thần", "Thương Quan", "Thiên Tài", "Chính Tài", "Thất Sát", "Chính Quan", "Thiên Ấn", "Chính Ấn"];

  function phanTram(x) { return Math.round(x) + "%"; }
  function mod5(x) { return ((x % 5) + 5) % 5; }

  // Nhật Can: hợp, cùng hành, sinh hay khắc; kèm Thập Thần của người này nhìn từ người kia.
  function nhatCan(cs, a, b, tenA, tenB) {
    var x = a.tru[2].can, y = b.tru[2].can, hx = cs.CAN_HANH[x], hy = cs.CAN_HANH[y], H = cs.HANH;
    var hop = cs.quanHeCan(x, y).some(function (q) { return q.loai === "hop"; });
    var khac = false, cau;
    if (hop) cau = "Hai Nhật Can " + cs.CAN[x] + " và " + cs.CAN[y] + " ngũ hợp: dễ bắt nhịp với nhau.";
    else if (hx === hy) cau = "Hai Nhật Can cùng hành " + H[hx] + ": hiểu nhau nhanh, cũng dễ tranh phần giống nhau.";
    else if (mod5(hy - hx) === 1) cau = tenA + " (" + H[hx] + ") sinh cho " + tenB + " (" + H[hy] + "): " + tenA + " hay là người đỡ, người cho.";
    else if (mod5(hx - hy) === 1) cau = tenB + " (" + H[hy] + ") sinh cho " + tenA + " (" + H[hx] + "): " + tenB + " hay là người đỡ, người cho.";
    else {
      khac = true;
      var chu = mod5(hy - hx) === 2 ? [tenA, hx, tenB, hy] : [tenB, hy, tenA, hx];
      cau = chu[0] + " (" + H[chu[1]] + ") khắc " + chu[2] + " (" + H[chu[3]] + "): bên khắc dễ thành người đặt khuôn, bên kia dễ thấy bị ép.";
    }
    var y_ = [cau,
      "Với " + tenA + ", " + tenB + " đóng vai " + VAI[cs.thapThan(x, y)] + ".",
      "Với " + tenB + ", " + tenA + " đóng vai " + VAI[cs.thapThan(y, x)] + "."];
    var goi = [];
    if (khac) {
      // Thông quan: hành nằm giữa bên khắc và bên bị khắc.
      var tu = mod5(hy - hx) === 2 ? hx : hy, giua = (tu + 1) % 5;
      y_.push("Hành nối hai bên (thông quan) là " + H[giua] + "; " + tenA + " có " + phanTram(a.nguHanh.pct[giua]) + ", " + tenB + " có " + phanTram(b.nguHanh.pct[giua]) + " hành này.");
      goi.push("Nêu yêu cầu kèm lý do, và để bên kia chọn cách làm.");
    }
    return { id: "HB-BT-CAN", tieuDe: "Nhật Can: " + cs.CAN[x] + " của " + tenA + " và " + cs.CAN[y] + " của " + tenB, y: y_, goiY: goi, canLuuY: khac, nguon: "batu" };
  }

  // Nhật Chi: mức căng theo thứ tự Xung > Hình > Hại.
  function nhatChi(cs, a, b, tenA, tenB) {
    var x = a.tru[2].chi, y = b.tru[2].chi, q = cs.quanHeChi(x, y);
    var co = function (l) { return q.some(function (z) { return z.loai === l; }); };
    var ten = q.map(function (z) { return TEN_CHI[z.loai]; }).filter(Boolean);
    var y_ = [ten.length ? "Hai Nhật Chi " + cs.CHI[x] + " và " + cs.CHI[y] + ": " + ten.join(", ") + "." : "Hai Nhật Chi " + cs.CHI[x] + " và " + cs.CHI[y] + " không hợp, không xung."];
    var goi = [], cang = co("xung") || co("hinh") || co("tuhinh") || co("hai");
    if (co("xung")) { y_.push("Xung là mức căng nhất: nhịp sống và cách phản ứng dễ trái nhau."); goi.push("Tách việc và giờ giấc cho rõ; chuyện lớn bàn khi cả hai đang bình tĩnh."); }
    else if (co("hinh") || co("tuhinh")) { y_.push("Hình: dễ khó chịu vì cách làm của nhau."); goi.push("Nói ra điều gây khó chịu sớm, gắn vào việc cụ thể."); }
    else if (co("hai")) { y_.push("Hại: vướng ở chuyện nhỏ, dễ hiểu lệch ý nhau."); goi.push("Nhắc lại điều đã thống nhất bằng lời hoặc bằng chữ."); }
    if (co("luchop") || co("banhop")) y_.push("Có hợp: chung mục tiêu thì dễ đi cùng.");
    if (co("xung") && cs.quanHeCan(a.tru[2].can, b.tru[2].can).some(function (z) { return z.loai === "xung"; })) y_.push("Cả Can lẫn Chi của Trụ Ngày đều chống nhau (thiên khắc địa xung): cần thỏa thuận rõ hơn bình thường.");
    return { id: "HB-BT-CHI", tieuDe: "Nhật Chi (Trụ Ngày)", y: y_, goiY: goi, canLuuY: cang, nguon: "batu" };
  }

  // Người cho mang bao nhiêu hành mà người nhận cần, bao nhiêu hành người nhận kỵ.
  function buKhuyet(cs, nhan, cho, tenNhan, tenCho, huong) {
    var dt = nhan.dungThan, H = cs.HANH, pct = cho.nguHanh.pct;
    var tong = function (ds) { return ds.reduce(function (s, h) { return s + pct[h]; }, 0); };
    // Engine trả dung/hy là một hành hoặc mảng; gom về mảng, bỏ trùng.
    var mang = function (v) { return v === undefined || v === null ? [] : [].concat(v); };
    var ky = mang(dt.ky), can = mang(dt.dung).concat(mang(dt.hy)).filter(function (h, i, ds) { return ds.indexOf(h) === i; });
    var ke = function (ds) { return ds.map(function (h) { return H[h] + " " + phanTram(pct[h]); }).join(", "); };
    // So với mức chia đều (mỗi hành 20%), vì số hành cần và số hành nên tránh thường không bằng nhau.
    var tot = tong(can), muc = can.length * 20, it = tot <= muc - 5;
    var y = [tenNhan + " (" + nhan.vuongSuy.muc.toLowerCase() + ") cần " + can.map(function (h) { return H[h]; }).join(", ") + "; nên tránh " + ky.map(function (h) { return H[h]; }).join(", ") + ".",
      "Lá số " + tenCho + " có phần cần: " + ke(can) + " (cộng " + phanTram(tot) + ", mức chia đều là " + muc + "%); phần nên tránh: " + ke(ky) + "."];
    y.push(tot >= muc + 5 ? tenCho + " mang nhiều hành " + tenNhan + " cần." : it ? tenCho + " mang ít hành " + tenNhan + " cần." : tenCho + " mang hành " + tenNhan + " cần ở mức vừa phải.");
    return { id: "HB-BT-DUNG-" + huong, tieuDe: tenCho + " bổ cho " + tenNhan + " được gì", y: y,
      goiY: it ? [tenNhan + " giữ khoảng riêng để nạp lại sức, không dồn mọi việc qua " + tenCho + "."] : [], canLuuY: it, nguon: "batu" };
  }

  // Lộc Thần và Thiên Ất Quý Nhân của người nhận nằm ở Địa Chi nào của người kia (bảng của trang Bát Tự).
  function thanSatCheo(cs, a, b, tenA, tenB) {
    var mot = function (nhan, cho, tenNhan, tenCho) {
      var ra = [];
      cho.tru.filter(Boolean).forEach(function (t) {
        var co = window.BT.ts.saoTrenTru(nhan, cho.tru[2].can, t.chi, "Ngày").map(function (z) { return z.ten || z; })
          .filter(function (z) { return z === "Lộc Thần" || z === "Thiên Ất Quý Nhân"; });
        if (co.length) ra.push(cs.CHI[t.chi] + " (trụ " + t.viTri + ") là " + co.join(" và "));
      });
      return ra.length ? "Trong lá số " + tenCho + ", với " + tenNhan + ": " + ra.join("; ") + "." : "Lá số " + tenCho + " không mang Lộc Thần hay Quý Nhân của " + tenNhan + ".";
    };
    return { id: "HB-BT-THANSAT", tieuDe: "Lộc Thần, Quý Nhân giữa hai lá số (theo can ngày và can năm)",
      y: [mot(a, b, tenA, tenB), mot(b, a, tenB, tenA), "Thần sát là lớp phụ: cổ pháp xem là dấu hiệu dễ được đỡ, không thay cho Dụng Thần và việc làm thực tế."], goiY: [], canLuuY: false, nguon: "batu" };
  }

  // Địa Chi của cả bốn trụ (trụ Ngày với trụ Ngày đã xét riêng), và bộ ba chỉ đủ khi ghép hai người.
  function diaChi(cs, a, b, tenA, tenB) {
    var hop = [], cang = [], ta = a.tru.filter(Boolean), tb = b.tru.filter(Boolean);
    ta.forEach(function (x) {
      tb.forEach(function (y) {
        if (x.viTri === "Ngày" && y.viTri === "Ngày") return;
        var q = cs.quanHeChi(x.chi, y.chi).filter(function (z) { return TEN_CHI[z.loai]; });
        var them = function (ds, loai) {
          var ten = q.filter(function (z) { return loai.indexOf(z.loai) >= 0; }).map(function (z) { return TEN_CHI[z.loai]; });
          if (ten.length) ds.push(cs.CHI[x.chi] + " (" + x.viTri + " của " + tenA + ") và " + cs.CHI[y.chi] + " (" + y.viTri + " của " + tenB + "): " + ten.join(", ") + ".");
        };
        them(hop, ["luchop", "banhop"]);
        them(cang, ["xung", "hinh", "tuhinh", "hai", "pha"]);
      });
    });
    var chi = function (ds) { return ds.map(function (t) { return t.chi; }); }, ca = chi(ta), cb = chi(tb);
    var ghep = [];
    [["tam hợp", cs.TAM_HOP], ["tam hội", cs.TAM_HOI]].forEach(function (nhom) {
      nhom[1].forEach(function (bo) {
        var ba = bo.slice(0, 3), du = function (ds) { return ba.every(function (c) { return ds.indexOf(c) >= 0; }); };
        if (du(ca.concat(cb)) && !du(ca) && !du(cb)) ghep.push("Ghép hai lá số đủ " + nhom[0] + " " + cs.HANH[bo[3]] + " (" + ba.map(function (c) { return cs.CHI[c]; }).join(", ") + ").");
      });
    });
    var luuY = cang.length > hop.length;
    var y = ["Có " + hop.length + " cặp hợp và " + cang.length + " cặp căng ngoài cặp trụ Ngày."].concat(ghep, hop, cang);
    return { id: "HB-BT-DIACHI", tieuDe: "Địa Chi cả bốn trụ", y: y,
      goiY: luuY ? ["Chốt cách làm và mốc kiểm tra bằng chữ, để chuyện nhỏ không dồn lại."] : [], canLuuY: luuY, nguon: "batu" };
  }

  function batTu(inA, inB, tenA, tenB) {
    var BT = window.BT, cs = BT.cs, a = BT.ls.lapLaSo(inA), b = BT.ls.lapLaSo(inB);
    var tru = function (l) { return l.tru.filter(Boolean).map(function (t) { return cs.CAN[t.can] + " " + cs.CHI[t.chi]; }).join(" · "); };
    return {
      tru: [tenA + ": " + tru(a), tenB + ": " + tru(b)],
      the: [nhatCan(cs, a, b, tenA, tenB), nhatChi(cs, a, b, tenA, tenB), buKhuyet(cs, a, b, tenA, tenB, "A"), buKhuyet(cs, b, a, tenB, tenA, "B"), diaChi(cs, a, b, tenA, tenB), thanSatCheo(cs, a, b, tenA, tenB)]
    };
  }

  HB.batTu = batTu;
})(window.TV);
