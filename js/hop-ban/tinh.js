/* Engine hợp bàn: tính thuần, không đụng giao diện. Phụ thuộc: ansao.js, phutinh.js, hop-ban/quan-he.js.
   Phi hóa: can ở người này làm sao trong lá người kia hóa Lộc, Quyền, Khoa, Kỵ. Hai lá phải an cùng một quy ước. */
(function (TV) {
  var HB = TV.hopBan;
  var SAT = ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp", "Hóa Kỵ"];
  var CAT = ["Tả Phù", "Hữu Bật", "Văn Xương", "Văn Khúc", "Thiên Khôi", "Thiên Việt", "Lộc Tồn", "Hóa Lộc", "Hóa Quyền", "Hóa Khoa"];
  var CUNG_SANG = ["Mệnh", "Quan Lộc", "Tài Bạch"];
  var CUNG_KY = ["Mệnh", "Thiên Di", "Tài Bạch", "Phúc Đức", "Tật Ách"];
  var TRUC = [["Mệnh", "Thiên Di"], ["Tài Bạch", "Phúc Đức"]];

  function doi(i) { return (i + 6) % 12; }
  function viTriCung(la, ten) {
    for (var i = 0; i < 12; i++) if (ten === "Thân" ? la.cung[i].laThan : la.cung[i].ten === ten) return i;
    return -1;
  }
  function tenSao(c) { return c.sao.concat(c.phu || []).map(function (s) { return s.ten; }); }
  // Vị trí sao trong lá (chính tinh và phụ tinh); -1 nếu không có.
  function viTriSao(la, sao) { var v = la.raw.viTriGoc[sao]; return v === undefined ? -1 : v; }

  // Bốn hóa của một can rơi vào đâu trong lá đích.
  function phi(can, dich) {
    var c = TV.CAN.indexOf(can);
    return TV.TU_HOA[c].map(function (sao, k) {
      var i = viTriSao(dich, sao);
      return i < 0 ? null : { hoa: k, sao: sao, i: i, cung: dich.cung[i].ten, than: !!dich.cung[i].laThan, xung: dich.cung[doi(i)].ten };
    }).filter(Boolean);
  }

  // Các nguồn phi của người X: can năm sinh và can những cung trọng tâm của nhóm.
  function nguon(x, nhom) {
    var ra = [{ id: "nam", ten: "can năm sinh", can: x.nam.can }];
    nhom.bay.forEach(function (t) { var i = viTriCung(x, t); if (i >= 0) ra.push({ id: t, ten: "can cung " + t, can: x.cung[i].can }); });
    return ra;
  }

  // Một chiều X -> Y.
  function chieu(x, y, nhom, tenX, tenY, huong) {
    return nguon(x, nhom).map(function (n) {
      var ds = phi(n.can, y), y_ = [], xau = false, goiY = [], nhan = [];
      ds.forEach(function (h) {
        var ky = h.hoa === 3;
        y_.push(HB.HOA[h.hoa].ten + " (" + h.sao + ") vào cung " + h.cung + ": " + tenX + " " + HB.HOA[h.hoa].y + " " + tenY + " về " + HB.LINH_VUC[h.cung] + "." +
          (ky ? " Kỵ xung sang cung " + h.xung + " (" + HB.LINH_VUC[h.xung] + "), va chạm ở đây thường rõ hơn chỗ Kỵ đóng." : ""));
        if (ky) {
          xau = true; goiY.push(HB.GOI_Y[h.xung]); if (h.cung !== h.xung) goiY.push(HB.GOI_Y[h.cung]);
          TRUC.forEach(function (t) { if (t.indexOf(h.cung) >= 0) nhan.push("Hóa Kỵ rơi trên trục " + t.join(" – ") + ": chỗ cần để ý trước."); });
        }
      });
      var loc = ds.filter(function (h) { return h.hoa === 0; })[0], ky_ = ds.filter(function (h) { return h.hoa === 3; })[0];
      if (loc && ky_ && loc.i === ky_.i) { nhan.push("Lộc và Kỵ cùng vào cung " + loc.cung + ": xem như hai Kỵ, được rồi vướng ngay ở đó."); xau = true; }
      if (n.id === "Mệnh" && loc && (loc.cung === "Mệnh" || loc.cung === "Tật Ách")) nhan.push("Hóa Lộc từ can cung Mệnh vào " + loc.cung + " của " + tenY + ": theo phái Hà Lạc là gắn bó sâu.");
      // Bốn ô Lộc, Quyền, Khoa, Kỵ cho bảng; đánh dấu chỗ sáng và chỗ cần để ý.
      var o = [0, 1, 2, 3].map(function (k) {
        var h = ds.filter(function (z) { return z.hoa === k; })[0];
        if (!h) return null;
        var cungXau = k === 3 ? [h.cung, h.xung].filter(function (c) { return CUNG_KY.indexOf(c) >= 0; })[0] : undefined;
        return { sao: h.sao, cung: h.cung, xung: h.xung, than: h.than, cat: k < 3 && (CUNG_SANG.indexOf(h.cung) >= 0 || h.than), xau: !!cungXau, cungXau: cungXau };
      });
      return { o: o, nguonTen: n.ten + " " + n.can, id: "HB-PHI-" + huong + "-" + n.id, huong: huong, tieuDe: tenX + " → " + tenY + " theo " + n.ten + " " + n.can, cung: ds.map(function (h) { return h.cung; }),
        y: y_.concat(nhan), canLuuY: xau, goiY: goiY.filter(function (g, i, a) { return a.indexOf(g) === i; }), nguon: "phi" };
    });
  }

  // Xuyến liên trong một lá: từ cung nhận Lộc, Kỵ năm sinh, lấy can cung đó phi tiếp.
  function xuyenLien(la) {
    var goc = phi(la.nam.can, la), ra = [], den = {};
    [[0, "Lộc"], [3, "Kỵ"]].forEach(function (g) {
      var h = goc.filter(function (z) { return z.hoa === g[0]; })[0];
      if (!h) return;
      var tiep = phi(la.cung[h.i].can, la);
      [[0, "Lộc"], [3, "Kỵ"]].forEach(function (t) {
        var k = tiep.filter(function (z) { return z.hoa === t[0]; })[0];
        if (!k) return;
        den[g[1] + t[1]] = k.i;
        ra.push({ loai: g[1] + " chuyển " + t[1], tu: h.cung, den: k.cung, xung: k.xung });
      });
    });
    var giao = [];
    [["LộcLộc", "KỵKỵ"], ["LộcKỵ", "KỵLộc"]].forEach(function (p) {
      var a = den[p[0]], b = den[p[1]];
      if (a !== undefined && b !== undefined && (a === b || a === doi(b))) giao.push("Lộc Kỵ giao ở trục " + la.cung[a].ten + " – " + la.cung[doi(a)].ten + ".");
    });
    var pt = viTriCung(la, "Phu Thê");
    var phuThe = phi(la.cung[pt].can, la).filter(function (h) { return h.hoa === 0 || h.hoa === 3; });
    return { chuoi: ra, giao: giao.filter(function (g, i, a) { return a.indexOf(g) === i; }), phuThe: phuThe, can: la.cung[pt].can };
  }

  // Tự hóa: can cung làm sao ngay trong cung đó hóa.
  function tuHoa(la) {
    var ra = [];
    la.cung.forEach(function (c) {
      var co = tenSao(c);
      TV.TU_HOA[TV.CAN.indexOf(c.can)].forEach(function (sao, k) { if (co.indexOf(sao) >= 0) ra.push({ cung: c.ten, hoa: k, sao: sao }); });
    });
    return ra;
  }

  function doc(la, ten) {
    var i = viTriCung(la, ten), c = la.cung[i], muon = !c.sao.length, chinh = (muon ? la.cung[doi(i)] : c).sao.map(function (s) { return s.ten; });
    var co = tenSao(c);
    return { i: i, chinh: chinh, muon: muon, cat: CAT.filter(function (s) { return co.indexOf(s) >= 0; }), sat: SAT.filter(function (s) { return co.indexOf(s) >= 0; }), tuan: c.tuan, triet: c.triet };
  }
  function moTa(d) {
    return (d.chinh.length ? d.chinh.join(", ") : "không có chính tinh") + (d.muon ? " (mượn cung đối diện)" : "") +
      (d.cat.length ? "; cát: " + d.cat.join(", ") : "") + (d.sat.length ? "; sát, kỵ: " + d.sat.join(", ") : "") + (d.tuan ? "; Tuần" : "") + (d.triet ? "; Triệt" : "");
  }

  // Đối chiếu một cặp cung theo một chiều: cung cX của X so với cung cY của Y.
  function cheo(x, y, cX, cY, tenX, tenY, huong) {
    var a = doc(x, cX), b = doc(y, cY);
    var trung = a.chinh.filter(function (s) { return b.chinh.indexOf(s) >= 0; });
    var ys = [tenX + ", cung " + cX + ": " + moTa(a) + ".", tenY + ", cung " + cY + ": " + moTa(b) + "."], goiY = [];
    var deu = cX === cY;
    if (trung.length) ys.push("Cùng có " + trung.join(", ") + (deu ? ": cung " + cX + " của hai người giống nhau, dễ hiểu nhau ở chuyện này." : ": điều " + tenX + " quen ở cung " + cX + " gặp được ở " + tenY + "."));
    else ys.push(deu ? "Hai cung " + cX + " không trùng chính tinh: mỗi người một nếp, cần nói rõ mong đợi." : "Hai cung không trùng chính tinh: cần nói rõ mong đợi, đừng tự cho là người kia hiểu.");
    var nang = a.sat.length >= 2 || b.sat.length >= 2 || (a.sat.length && b.sat.length);
    if (nang) { ys.push("Cả hai cung đều chịu sát, kỵ hoặc một bên chịu nhiều: chỗ dễ va."); goiY.push(HB.GOI_Y[cX]); }
    return { id: "HB-CHEO-" + huong + "-" + cX + "-" + cY, huong: huong, tieuDe: cX + " của " + tenX + " với " + cY + " của " + tenY, cung: [cX, cY], trung: trung.length > 0, y: ys, canLuuY: !!nang, goiY: goiY, nguon: "tamhop" };
  }

  // Năm nét tính cách từ sao ở Mệnh và Thân.
  function netTinhCach(la) {
    var co = [];
    ["Mệnh", "Thân"].forEach(function (t) {
      var i = viTriCung(la, t), c = la.cung[i], ds = tenSao(c);
      if (!c.sao.length) ds = ds.concat(la.cung[doi(i)].sao.map(function (s) { return s.ten; }));
      co = co.concat(ds);
    });
    return HB.NET.map(function (n) {
      var trung = n[1].filter(function (s) { return co.indexOf(s[0]) >= 0; });
      return { ten: n[0], co: trung.map(function (s) { return s[0] + (s[1] ? " (" + s[1] + ")" : ""); }) };
    });
  }

  // a, b là hai lá số đã an cùng quy ước.
  // Cung Mệnh, cung Thân của người này (theo Địa Chi) là cung gì trên lá số người kia.
  function cungRoi(a, b, tenA, tenB) {
    var mot = function (tu, den, tenTu, tenDen) {
      var m = tu.raw.menh, than = tu.cung.map(function (c) { return !!c.laThan; }).indexOf(true);
      return [["Mệnh", m], ["Thân", than]].filter(function (p) { return p[1] >= 0; }).map(function (p) {
        var cung = den.cung[p[1]].ten;
        return "Cung " + p[0] + " của " + tenTu + " nằm ở cung " + cung + " của " + tenDen + ": " + tenTu + " dễ có ảnh hưởng tới mảng " + HB.LINH_VUC[cung] + " của " + tenDen + ".";
      });
    };
    return { id: "HB-ROI", tieuDe: "Mệnh, Thân người này rơi vào cung nào của người kia", y: mot(a, b, tenA, tenB).concat(mot(b, a, tenB, tenA)), goiY: [], canLuuY: false, nguon: "ungdung" };
  }
  HB.cungRoi = cungRoi;

  // vai: "tren" hoặc "duoi" là vai của người thứ nhất; để trống là ngang hàng.
  function hopBan(a, b, idNhom, tenA, tenB, vai) {
    var nhom = HB.NHOM.filter(function (n) { return n.id === idNhom; })[0];
    if (!nhom) throw new Error("Không có nhóm quan hệ " + idNhom);
    var ds = [], v = nhom.vai && (vai === "tren" || vai === "duoi") ? nhom.vai : null;
    if (v) {
      var aTren = vai === "tren";
      tenA += " (" + (aTren ? v.tren : v.duoi) + ")"; tenB += " (" + (aTren ? v.duoi : v.tren) + ")";
    }
    nhom.cheo.forEach(function (p) {
      // Đã biết vai thì các cặp một phía được thay bằng cặp đúng vai ở dưới.
      if (v && (p[0] !== p[1] || p[0] === "Huynh Đệ")) return;
      ds.push(cheo(a, b, p[0], p[1], tenA, tenB, "AB"));
      if (p[0] !== p[1]) ds.push(cheo(b, a, p[0], p[1], tenB, tenA, "BA"));
      else ds[ds.length - 1].huong = "chung";
    });
    if (v) {
      var tren = vai === "tren" ? [a, tenA, "AB"] : [b, tenB, "BA"], duoi = vai === "tren" ? [b, tenB, "BA"] : [a, tenA, "AB"];
      ds.unshift(cheo(duoi[0], tren[0], v.cungDuoi, "Mệnh", duoi[1], tren[1], duoi[2]));
      ds.unshift(cheo(tren[0], duoi[0], v.cungTren, "Mệnh", tren[1], duoi[1], tren[2]));
    }
    return {
      tenA: tenA, tenB: tenB, nhom: nhom, cheo: ds,
      phiAB: chieu(a, b, nhom, tenA, tenB, "AB"), phiBA: chieu(b, a, nhom, tenB, tenA, "BA"),
      xuyenLien: [xuyenLien(a), xuyenLien(b)], tuHoa: [tuHoa(a), tuHoa(b)], net: [netTinhCach(a), netTinhCach(b)]
    };
  }

  HB.viTriCung = viTriCung; HB.phi = phi; HB.xuyenLien = xuyenLien; HB.tuHoa = tuHoa; HB.netTinhCach = netTinhCach; HB.tinh = hopBan;
})(window.TV);
