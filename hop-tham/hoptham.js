// Hợp Tham: ghép Bát Tự (BT) và Tử Vi (TV) theo quy trình 5 bước.
// Chỉ gọi hai bộ máy có sẵn; không bịa sao hay số liệu ngoài lá số. Các kết luận thô được ghi rõ là "tín hiệu".
(function () {
  var cs = BT.cs, CAN = cs.CAN, CHI = cs.CHI, HANH = cs.HANH;
  var NHAN_TRU = ["Năm", "Tháng", "Ngày", "Giờ"];
  var CAT = ["Tả Phù", "Hữu Bật", "Văn Xương", "Văn Khúc", "Thiên Khôi", "Thiên Việt"];
  var SAT = ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp"];
  var SANG = { M: 3, V: 2, "Đ": 1, B: 0, H: -1 };
  var DS_CUNG = ["Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc", "Thiên Di", "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ"];
  var BAC_DAU = ["Tử Vi", "Cự Môn", "Tham Lang", "Liêm Trinh", "Vũ Khúc", "Phá Quân"];
  var NAM_DAU = ["Thiên Phủ", "Thiên Đồng", "Thiên Lương", "Thiên Cơ", "Thiên Tướng", "Thất Sát"];
  var TUYEN = [["Mệnh", "Thiên Di"], ["Huynh Đệ", "Nô Bộc"], ["Quan Lộc", "Phu Thê"], ["Tử Tức", "Điền Trạch"], ["Tài Bạch", "Phúc Đức"], ["Phụ Mẫu", "Tật Ách"]];
  var LOAI = { hop: "hợp", luchop: "lục hợp", banhop: "bán hợp", xung: "xung", hai: "hại", pha: "phá", hinh: "hình", tuhinh: "tự hình", phucngam: "phục ngâm" };
  var m12 = function (x) { return ((x % 12) + 12) % 12; };
  var m5 = function (x) { return ((x % 5) + 5) % 5; };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var nfc = function (s) { return (s || "").normalize("NFC"); };
  var noi = function (ds) { return ds.length < 2 ? ds.join("") : ds.slice(0, -1).join(", ") + " và " + ds[ds.length - 1]; };

  /* ---------- Chuẩn hóa đầu vào (Bước 0) ---------- */
  function ngayTuJd(jd) { return new Date(Math.round((jd - 2440587.5) * 86400000) + 7 * 3600000); }
  function dinhDang(d) { var p = function (n) { return (n < 10 ? "0" : "") + n; }; return p(d.getUTCDate()) + "/" + p(d.getUTCMonth() + 1) + "/" + d.getUTCFullYear() + " " + p(d.getUTCHours()) + ":" + p(d.getUTCMinutes()); }

  function lapBT(inp, matTroi) {
    return BT.ls.lapLaSo({ y: inp.y, m: inp.m, d: inp.d, h: inp.h, mi: inp.mi, tz: 7, gioiTinh: inp.gioi, kinhDo: inp.kinhDo, gioMatTroi: !!matTroi, tyMuon: "sau", ten: inp.ten, khongGio: !!inp.khongGio, phep: "thay" });
  }
  function lapTV(y, m, d, h, gioi) { return TV.anLaSo({ duong: { y: y, m: m, d: d, h: h }, gioiTinh: gioi }); }

  function tinh(inp) {
    var kq = { inp: inp, kiem: [] };
    kq.bt = lapBT(inp, false);
    kq.tv = inp.khongGio ? null : lapTV(inp.y, inp.m, inp.d, inp.h, inp.gioi);
    var g = MLGio.xet(inp);
    kq.hc = g.lech; kq.gioThuc = g.gioThuc;
    if (!inp.khongGio) {
      kq.doiGio = g.doi;
      if (g.doi) {
        kq.btMT = lapBT(inp, true);
        kq.tvMT = lapTV(g.thuc.y, g.thuc.m, g.thuc.d, g.thuc.h, inp.gioi);
      }
      kq.cachRanh = g.cachRanh;
    }
    kiemTra(kq);
    return kq;
  }

  function kiemTra(kq) {
    var inp = kq.inp, bt = kq.bt, tv = kq.tv, K = kq.kiem;
    var ttTruoc = ngayTuJd(bt.tiet.truoc.jd), ttSau = ngayTuJd(bt.tiet.sau.jd);
    var hTruoc = (bt.jdUT - bt.tiet.truoc.jd) * 24, hSau = (bt.tiet.sau.jd - bt.jdUT) * 24;
    var am = bt.amLich, canh = [];
    if (hTruoc < 24 || hSau < 24) canh.push("Sinh sát giờ chuyển tiết (cách " + Math.round(Math.min(hTruoc, hSau)) + " giờ): cần kiểm tra lại trụ tháng.");
    if ((am.leap || am.nhuan)) canh.push("Sinh trong tháng nhuận âm lịch: Tử Vi và Bát Tự có thể xếp tháng khác nhau.");
    if (inp.m <= 2) canh.push("Sinh tháng 1 hoặc 2 dương lịch: Bát Tự đổi năm ở Lập Xuân, Tử Vi đổi năm theo mồng 1 Tết; kiểm tra trụ năm của hai bên.");
    var nam = bt.tru[0];
    if (tv && (nfc(tv.nam.can) !== nfc(CAN[nam.can]) || nfc(tv.nam.chi) !== nfc(CHI[nam.chi]))) canh.push("Can chi năm của hai môn khác nhau (Tử Vi " + tv.nam.can + " " + tv.nam.chi + ", Bát Tự " + CAN[nam.can] + " " + CHI[nam.chi] + "): đây là dấu hiệu sinh sát đầu năm, cần xác nhận.");
    K.push({ ten: "1. Dương lịch, âm lịch, tiết khí", tt: canh.length ? "canh" : "ok",
      noi: ["Dương lịch " + inp.d + "/" + inp.m + "/" + inp.y + " ứng với âm lịch " + am.d + "/" + am.m + ((am.leap || am.nhuan) ? " nhuận" : "") + "/" + am.y + ".",
        "Tiết trước: " + bt.tiet.truoc.ten + " (" + dinhDang(ttTruoc) + "); tiết sau: " + bt.tiet.sau.ten + " (" + dinhDang(ttSau) + ")."].concat(canh) });
    if (inp.khongGio) {
      K.push({ ten: "2. Giờ mặt trời thực", tt: "canh", noi: ["Chưa có giờ sinh nên bỏ bước này."] });
    } else {
      var n2 = [!inp.kinhDo ? "Chưa chọn nơi sinh nên chưa hiệu chỉnh; giờ đồng hồ " + inp.h + ":" + ("0" + inp.mi).slice(-2) + "." : "Chênh lệch giờ mặt trời thực tại kinh độ " + inp.kinhDo + "° là " + (kq.hc >= 0 ? "+" : "") + kq.hc.toFixed(1) + " phút, giờ thực khoảng " + kq.gioThuc + " (giờ đồng hồ " + inp.h + ":" + ("0" + inp.mi).slice(-2) + ")."];
      var tt2 = "ok";
      if (kq.doiGio) { tt2 = "canh"; n2.push("Sau hiệu chỉnh giờ mặt trời, canh giờ đổi: Tứ Trụ giờ " + tenTru(bt.tru[3]) + " thành " + tenTru(kq.btMT.tru[3]) + (kq.tvMT ? "; Mệnh Tử Vi từ " + kq.tv.menh + " thành " + kq.tvMT.menh : "") + ". Phần luận bên dưới dùng giờ đồng hồ, bạn nên đối chiếu biến cố quá khứ để chốt."); }
      else if (kq.cachRanh <= 15) { tt2 = "canh"; n2.push("Giờ sinh cách ranh giới canh giờ khoảng " + Math.round(kq.cachRanh) + " phút: nên xác nhận lại giờ sinh."); }
      K.push({ ten: "2. Giờ mặt trời thực", tt: tt2, noi: n2 });
    }
    var ty = !inp.khongGio && (inp.h >= 23 || inp.h === 0);
    K.push({ ten: "3. Giờ Tý sớm và muộn", tt: ty ? "canh" : "ok", noi: [ty ? "Sinh trong giờ Tý: app tính giờ Tý muộn (23h) sang ngày kế cho cả hai môn. Nếu bạn dùng quy ước khác thì lá số sẽ đổi." : "Giờ sinh không rơi vào giờ Tý nên không phải chọn quy ước."] });
    K.push({ ten: "4. Giờ sinh", tt: inp.khongGio ? "canh" : "ok", noi: [inp.khongGio ? "Chưa có giờ sinh: chỉ luận Bát Tự ba trụ (sáu chữ). Tử Vi cần giờ nên không lập; hãy đối chiếu biến cố quá khứ để chốt giờ trước." : "Đã có giờ sinh, lập được cả Tứ Trụ và Tử Vi."] });
  }
  function tenTru(t) { return CAN[t.can] + " " + CHI[t.chi]; }

  /* ---------- Bát Tự: hai cách xác định Hỉ Dụng Kỵ ---------- */
  function truongThay(bt) {
    var d = bt.dungThan;
    return { id: "thay", ten: "Theo bài giảng (thừa, thiếu như app Bát Tự)", dung: [d.dung], hy: d.hy != null ? [d.hy] : [], ky: d.ky || [], ghi: [d.lyDo, "Hạn chế: cách này đếm hành nhiều hay ít trong lá số, chưa lấy Thân vượng, nhược theo tháng lệnh làm gốc, nên có thể ngược với Tử Bình."] };
  }
  function truongPhuUc(bt) {
    var nh = cs.CAN_HANH[bt.nhatChu], sinhNhat = m5(nh + 4), thuc = m5(nh + 1), tai = m5(nh + 2), quan = m5(nh + 3);
    var ta = bt.nhom[0] + bt.nhom[4], muc = bt.vuongSuy.muc || "", ghi = [];
    var r;
    if (/nhược/i.test(muc)) { r = { dung: [sinhNhat], hy: [nh], ky: [quan, thuc, tai] }; ghi.push("Thân nhược (phe ta khoảng " + Math.round(ta) + "%): cần phù trợ bằng hành sinh và hành đồng với Nhật chủ; hành khắc, tiết, hao là kỵ."); }
    else if (/vượng/i.test(muc)) { r = { dung: [quan], hy: [thuc, tai], ky: [sinhNhat, nh] }; ghi.push("Thân vượng (phe ta khoảng " + Math.round(ta) + "%): cần ức bằng hành khắc, tiết, hao; thêm Ấn Tỷ là kỵ."); }
    else { r = { dung: [], hy: [], ky: [] }; ghi.push("Thân gần cân bằng (phe ta khoảng " + Math.round(ta) + "%): cần xem thông quan, bệnh dược theo cách cục, app chưa tự kết luận."); }
    // Điều hầu và thông quan lấy từ bộ máy Bát Tự để hai trang không lệch nhau.
    var dt = BT.ls.lapLaSo(Object.assign({}, bt.input, { phep: "tb" })).dungThan;
    var them = function (h) { if (r.dung.indexOf(h) < 0 && r.hy.indexOf(h) < 0) r.hy.push(h); };
    if (dt.dieuHau) { them(dt.dieuHau.hanh); ghi.push(esc0(dt.dieuHau.ghiChu)); }
    else ghi.push("Tháng sinh không quá lạnh hay quá nóng: không đặt nặng điều hầu.");
    if (dt.phep === "tb" && dt.cauNoi && !dt.cauNoi.laKy) { them(dt.cauNoi.hanh); ghi.push("Thông quan: " + HANH[dt.cauNoi.hanh] + " nối " + HANH[dt.cauNoi.tu] + " với " + HANH[dt.cauNoi.den] + "."); }
    ghi.push("Bản tính theo phù ức, điều hầu và thông quan, chưa xét bệnh dược; cần người luận kiểm tra lại.");
    return { id: "tb", ten: "Tử Bình (phù ức, điều hầu)", dung: r.dung, hy: r.hy, ky: r.ky, ghi: ghi };
  }
  // Độ chắc chắn của Dụng Thần, chấm từng mặt theo năm: dùng chung bộ máy với trang Bát Tự (battu/js/kiemchung.js).
  function btTheo(bt, tp) { return tp === "tb" ? BT.ls.lapLaSo(Object.assign({}, bt.input, { phep: "tb" })) : bt; }
  function doChacDT(bt, tp, T) {
    if (!T.dung.length) return { muc: "Thấp", lop: "xau", y: ["Thân gần cân bằng nên cách này chưa kết luận được Dụng Thần; mọi nhận định dựa vào Hỉ, Dụng, Kỵ chỉ nên coi là gợi ý."] };
    var ls = btTheo(bt, tp), k = BT.kc.doChac(ls), y = [];
    y.push(k.soDoi ? "Tăng giảm nhẹ từng hành 10% thì Dụng Thần đổi " + k.soDoi + "/10 lần, sang " + tenH(k.khac) + "." : "Tăng giảm nhẹ từng hành 10%, Dụng Thần vẫn là " + HANH[ls.dungThan.dung] + " trong cả 10 lần thử.");
    if (k.khongGio) y.push("Chưa rõ giờ sinh. Thử đủ 12 giờ thì Dụng Thần là " + Object.keys(k.khongGio).map(function (h) { return HANH[h] + " (" + k.khongGio[h] + " giờ)"; }).join(", ") + ".");
    else y.push(k.gio.length ? "Nếu giờ sinh thật " + k.gio.map(function (g) { return g[0] + " thì Dụng Thần thành " + HANH[g[1]]; }).join("; ") + ". Nên hỏi lại giờ sinh." : "Giờ sinh lệch một canh, sớm hay muộn, cũng không đổi Dụng Thần.");
    return { muc: k.muc, lop: { Cao: "ok", "Vừa": "vua", "Thấp": "xau" }[k.muc], y: y };
  }
  function esc0(s) { return String(s || ""); } // ghi chú được esc khi dựng HTML
  function diemHanh(h, tp) { return tp.dung.indexOf(h) >= 0 ? 2 : tp.hy.indexOf(h) >= 0 ? 1 : tp.ky.indexOf(h) >= 0 ? -1 : 0; }
  var tenH = function (ds) { return ds.length ? ds.map(function (h) { return HANH[h]; }).join(", ") : "chưa kết luận"; };
  function xungDot(a, b) { var A = a.dung.concat(a.hy), B = b.dung.concat(b.hy); return A.some(function (h) { return b.ky.indexOf(h) >= 0; }) || B.some(function (h) { return a.ky.indexOf(h) >= 0; }); }

  // Vì sao hai cách chọn Dụng Thần có thể lệch, và nên theo cách nào.
  function giaiThichLech(bt, tb, thay) {
    var nh = cs.CAN_HANH[bt.nhatChu], co = bt.nguHanh.pct[nh], bo = bt.nhom[0];
    var demNC = co >= 30 && bo < 30, lech = xungDot(tb, thay);
    if (!lech && !demNC) return "";
    var y = [];
    if (demNC) y.push("Nếu đếm cả Nhật chủ thì " + HANH[nh] + " là " + co.toFixed(1) + "% (vượt mốc thừa mứa 30%) và " + HANH[nh] + " sẽ bị xếp làm kỵ, ngược với phù ức. Bỏ Nhật chủ ra thì phần cùng hành chỉ còn " + bo.toFixed(1) + "%, nên không coi là thừa.");
    if (lech) y.push("Cách thừa, thiếu đếm lượng ngũ hành cả lá số; Tử Bình lấy tháng lệnh và sức Nhật chủ làm gốc, nên hai bên có thể chọn khác nhau.");
    y.push("Nên ưu tiên Tử Bình: tháng sinh " + (bt.vuongSuy.dacLenh ? "ủng hộ" : "không ủng hộ") + " Nhật chủ và phần tiết, hao, khắc chiếm khoảng " + Math.round(bt.nhom[1] + bt.nhom[2] + bt.nhom[3]) + "%. Hãy đối chiếu thêm hai, ba biến cố đã qua.");
    var chungTot = tb.dung.concat(tb.hy).filter(function (h, i, a) { return a.indexOf(h) === i && thay.dung.concat(thay.hy).indexOf(h) >= 0; });
    var chungKy = tb.ky.filter(function (h) { return thay.ky.indexOf(h) >= 0; });
    y.push("Kết luận trung gian dễ hiểu: " + (chungTot.length ? "cả hai cách cùng coi " + tenH(chungTot) + " là hành có ích" : "hai cách chưa có hành có ích nào chung") + (chungKy.length ? ", cùng tránh " + tenH(chungKy) : "") + ".");
    return '<div class="ht-canh">' + (lech ? "⚠ Hai cách đang cho kết luận ngược nhau." : "Lưu ý khi chọn Dụng Thần.") + ul(y.map(esc)) + "</div>";
  }

  /* ---------- Bát Tự: địa chi, cách cục theo lệnh tháng, thần sát ---------- */
  var TEN_QH = { luchop: "lục hợp", banhop: "bán hợp", xung: "xung", hai: "hại", pha: "phá", tuhinh: "tự hình", hinh: "hình", phucngam: "phục ngâm" };
  var TAM_HOP = [[8, 0, 4, "Thủy"], [2, 6, 10, "Hỏa"], [5, 9, 1, "Kim"], [11, 3, 7, "Mộc"]];
  function quanHeTru(bt) {
    var tru = bt.tru.filter(Boolean), ra = [];
    for (var a = 0; a < tru.length; a++) for (var b = a + 1; b < tru.length; b++)
      cs.quanHeChi(tru[a].chi, tru[b].chi).forEach(function (q) {
        ra.push({ loai: q.loai, a: a, b: b, chu: CHI[tru[a].chi] + " – " + CHI[tru[b].chi] + " " + (TEN_QH[q.loai] || q.loai) + " (" + NHAN_TRU[a] + ", " + NHAN_TRU[b] + ")" });
      });
    for (var i = 0; i < 4; i++) for (var j = i + 1; j < 4; j++) {
      var x = bt.tru[i], y = bt.tru[j];
      if (x && y && x.can === y.can && x.chi === y.chi) ra.push({ loai: "phucngam", a: i, b: j, chu: tenTru(x) + " phục ngâm (" + NHAN_TRU[i] + ", " + NHAN_TRU[j] + ")" });
    }
    TAM_HOP.forEach(function (t) {
      if ([t[0], t[1], t[2]].every(function (c) { return tru.some(function (x) { return x.chi === c; }); })) ra.push({ loai: "tamhop", a: -1, b: -1, chu: "Tam hợp " + t[3] + " cục đủ ba chi" });
    });
    return ra;
  }
  function cachLenh(bt) {
    var tang = bt.tru[1].tangCan, thau = [0, 1, 3].map(function (i) { return bt.tru[i] ? bt.tru[i].can : -1; });
    var chon = tang.filter(function (x) { return thau.indexOf(x.can) >= 0; })[0];
    var can = (chon || tang[0]).can, tt = cs.THAP_THAN[cs.thapThan(bt.nhatChu, can)];
    var ten = tt === "Tỷ Kiên" ? "Kiến Lộc" : tt === "Kiếp Tài" ? "Nguyệt Kiếp" : tt;
    return "Cách " + ten + ": " + (chon ? "can " + CAN[can] + " tàng ở tháng lệnh và thấu ra thiên can" : "không can tàng nào thấu, lấy bản khí " + CAN[can] + " của tháng lệnh") + ".";
  }
  var SAO_NOI = ["Thiên Ất", "Văn Xương", "Thiên Đức", "Nguyệt Đức", "Lộc", "Dịch Mã", "Đào Hoa", "Hoa Cái", "Dương Nhẫn", "Kiếp", "Khôi Cang"];
  function thanSatNoi(bt) {
    var ds = [];
    bt.tru.forEach(function (t, i) { if (t) (t.thanSat || []).forEach(function (s) { ds.push({ ten: s.ten, tru: NHAN_TRU[i] }); }); });
    var bac = function (x) { for (var k = 0; k < SAO_NOI.length; k++) if (x.ten.indexOf(SAO_NOI[k]) >= 0) return k; return 99; };
    ds.sort(function (a, b) { return bac(a) - bac(b); });
    var ra = [], thay = {};
    ds.forEach(function (x) { if (!thay[x.ten] && ra.length < 5 && bac(x) < 99) { thay[x.ten] = 1; ra.push(x.ten + " (" + x.tru + ")"); } });
    return ra;
  }
  var TS_DA = { "Trường Sinh": 1, "Quan Đới": 1, "Lâm Quan": 1, "Đế Vượng": 1, "Suy": -1, "Bệnh": -1, "Tử": -1, "Tuyệt": -1 };
  var TS_CHU = { "1": "đà đang lên, việc ở mảng này dễ có sức đẩy", "0": "giai đoạn chuyển tiếp, cần nuôi dưỡng và tích lũy", "-1": "đà thu lại, nên đi chậm và giữ sức" };
  function trangSinh(tv) {
    var iThan = CHI.indexOf(tv.than);
    return [["Mệnh", tv.raw.menh], ["Thân (" + tv.thanCu + ")", iThan], ["Tài Bạch", chiSo(tv, "Tài Bạch")], ["Quan Lộc", chiSo(tv, "Quan Lộc")], ["Tật Ách", chiSo(tv, "Tật Ách")]]
      .filter(function (x) { return tv.cung[x[1]] && tv.cung[x[1]].truongSinh; })
      .map(function (x) { var t = tv.cung[x[1]].truongSinh; return "<b>" + esc(x[0]) + "</b>: " + esc(t) + ", " + TS_CHU[String(TS_DA[t] || 0)] + "."; });
  }

  /* ---------- Tử Vi: điểm cung, tam phương ---------- */
  // Điểm cung có trọng số: chính tinh, Tứ Hóa năm sinh, lục cát, lục sát, Tuần Triệt.
  // Bản cung tính đủ; xung chiếu và tam hợp tính nhẹ hơn. Đây là thước so sánh giữa các cung, không phải phán tốt xấu.
  var TS_XUNG = 0.35, TS_HOP = 0.25, TS_PHU = 0.35;
  var TU_MO = [1, 4, 7, 10];
  var tron = function (v) { return Math.round(v * 100) / 100; };
  function diemPhu(p) {
    var s = nfc(p.doSang), dac = s === "M" || s === "V" || s === "Đ", ham = s === "H";
    if (CAT.indexOf(p.ten) >= 0) return ham ? 0.4 : 0.75;
    if (p.ten === "Lộc Tồn") return 0.75;
    if (SAT.indexOf(p.ten) < 0) return 0;
    var kk = p.ten === "Địa Không" || p.ten === "Địa Kiếp";
    return dac ? -0.4 : ham ? (kk ? -1.5 : -1.25) : -1;
  }
  function diemHoa(hoa, c, i, heSo) {
    if (hoa === "Hóa Lộc") return { d: 2 * heSo, g: "" };
    if (hoa === "Hóa Quyền") return { d: 1.5 * heSo, g: "" };
    if (hoa === "Hóa Khoa") return { d: heSo, g: "" };
    var ham = c.sao.concat(c.phu).some(function (s) { return nfc(s.doSang) === "H" && s.ten === c.kySao; });
    if (TU_MO.indexOf(i) >= 0 && (c.ten === "Tài Bạch" || c.ten === "Điền Trạch") && !ham) return { d: -0.5 * heSo, g: " (đắc Tứ Mộ ở " + c.ten + ": thiên về giữ của)" };
    var d = (ham ? -2.5 : -2) * heSo;
    if (c.giaiKy) return { d: d * 0.5, g: " (có " + c.giaiKy + " đỡ)" };
    return { d: d, g: ham ? " (hãm)" : "" };
  }
  // Sao đỡ Hóa Kỵ khi cùng cung: Thanh Long (vòng Bác Sĩ) hoặc Hóa Khoa.
  function giaiKy(c, i, hoa) {
    if (JSON.stringify(c).indexOf('"Thanh Long"') >= 0) return "Thanh Long";
    return hoa.some(function (x) { return x.cung === i && x.hoa === "Hóa Khoa"; }) ? "Hóa Khoa" : "";
  }
  function diemCung(tv, i) {
    var c = tv.cung[i], pt = [], cat = 0, sat = 0, hoa = tuHoa(tv, tv.raw.can);
    var them = function (ten, d) { if (d) pt.push({ ten: ten, diem: tron(d) }); };
    var chinh = function (j, heSo, nhan) {
      tv.cung[j].sao.forEach(function (x) { var v = SANG[nfc(x.doSang)]; if (v != null) them(x.ten + " (" + x.doSang + ")" + nhan, v * heSo); });
    };
    var vcd = !c.sao.length;
    chinh(i, 1, "");
    if (vcd) chinh(m12(i + 6), 0.5, " mượn đối cung");
    c.phu.forEach(function (p) {
      if (CAT.indexOf(p.ten) >= 0) cat++; if (SAT.indexOf(p.ten) >= 0) sat++;
      them(p.ten + (p.doSang ? " (" + p.doSang + ")" : ""), diemPhu(p));
    });
    hoa.forEach(function (x) {
      if (x.cung !== i) return;
      var r = diemHoa(x.hoa, { sao: c.sao, phu: c.phu, ten: c.ten, kySao: x.sao, giaiKy: giaiKy(c, i, hoa) }, i, 1);
      them(x.hoa + " " + x.sao + r.g, r.d);
    });
    if (c.tuan || c.triet) {
      var tong = pt.reduce(function (a, b) { return a + b.diem; }, 0);
      them((c.tuan && c.triet ? "Tuần, Triệt" : c.tuan ? "Tuần" : "Triệt") + " giảm biên độ cả cát lẫn hung", -tong * (c.tuan && c.triet ? 0.5 : 0.35));
    }
    [[m12(i + 6), TS_XUNG, " xung chiếu"], [m12(i + 4), TS_HOP, " tam hợp"], [m12(i + 8), TS_HOP, " tam hợp"]].forEach(function (v) {
      var j = v[0], d = tv.cung[j];
      if (!(vcd && v[2] === " xung chiếu")) chinh(j, v[1], v[2]);
      var phu = d.phu.reduce(function (a, p) { return a + diemPhu(p); }, 0);
      them("Cát, sát ở " + d.ten + v[2], phu * TS_PHU);
      hoa.forEach(function (x) {
        if (x.cung !== j) return;
        them(x.hoa + " " + x.sao + v[2], diemHoa(x.hoa, { sao: d.sao, phu: d.phu, ten: d.ten, kySao: x.sao }, j, 0.3).d);
      });
    });
    var diem = tron(pt.reduce(function (a, b) { return a + b.diem; }, 0));
    return { diem: diem, cat: cat, sat: sat, vcd: vcd, laCungThan: i === CHI.indexOf(tv.than), chiTietDiem: pt };
  }
  function xuHuong(d) { return d >= 3 ? "xu hướng thuận" : d >= 1.5 ? "xu hướng khá thuận" : d > -0.5 ? "xu hướng trung tính" : "xu hướng nhiều thử thách"; }
  // Cung Tật Ách không đọc theo "tốt nhất, xấu nhất" mà đọc theo sức giải ách.
  function giaiAch(d) { return d >= 3 ? "sức giải ách mạnh: khi đau ốm hay trở ngại thường dễ gặp đúng người giúp, gặp bác sĩ giỏi" : d >= 0 ? "sức giải ách vừa: có người đỡ nhưng nên chủ động khám sớm" : "sức giải ách mỏng: nên phòng trước, khám định kỳ và đừng để lâu"; }
  function moTaDiem(d, ten) {
    var kem = [];
    if (d.cat) kem.push(d.cat + " cát tinh");
    if (d.sat) kem.push(d.sat + " sát tinh");
    var chinh = ten === "Tật Ách" ? giaiAch(d.diem) : xuHuong(d.diem);
    return (d.vcd ? "mượn đối cung, " : "") + chinh + (kem.length ? ", bản cung có " + kem.join(" và ") : "") + " (độ tin cậy " + (d.vcd || (d.cat && d.sat) ? "thấp" : "vừa") + ")";
  }
  function dauDiem(d) { return d >= 3 ? 2 : d >= 1.5 ? 1 : d > -0.5 ? 0 : d > -2 ? -1 : -2; }
  function saoChinh(c) { return c.sao.length ? c.sao.map(function (s) { return s.ten + "(" + s.doSang + ")"; }).join(", ") : "vô chính diệu"; }
  function chiSo(tv, ten) { var r = -1; tv.cung.forEach(function (c, i) { if (c.ten === ten) r = i; }); return r; }
  function tamPhuong(i) { return [i, m12(i + 4), m12(i + 8), m12(i + 6)]; }
  function vitriSao(tv, ten) { var r = null; tv.cung.forEach(function (c, i) { if (c.sao.concat(c.phu).some(function (s) { return s.ten === ten; })) r = i; }); return r; }
  function tuHoa(tv, canIdx) {
    var T = TV.TU_HOA[canIdx], ten = ["Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Hóa Kỵ"];
    return T.map(function (s, k) { var i = vitriSao(tv, s); return { hoa: ten[k], sao: s, cung: i == null ? null : i }; });
  }

  /* ---------- Trích câu từ phần Cơ bản của app Bát Tự ---------- */
  function trichBT(html, id) {
    var a = html.indexOf('id="cb-' + id + '"'); if (a < 0) return { kq: "", nen: "" };
    var b = html.indexOf("<article", a + 5), seg = html.slice(a, b < 0 ? html.length : b);
    var tho = function (s) { return s.replace(/<span class="cb-y">.*?<\/span>/g, "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(); };
    var kq = (seg.match(/<p class="cb-kq">(.*?)<\/p>/) || [])[1] || "", nen = (seg.match(/<b>Nên làm<\/b><p>(.*?)<\/p>/) || [])[1] || "";
    return { kq: tho(kq), nen: tho(nen), raw: seg };
  }
  function lietKe(seg, tieuDe, toiDa) {
    var i = seg.indexOf("<h4>" + tieuDe + "</h4>"); if (i < 0) return [];
    var ul = seg.slice(i).split("</ul>")[0], out = [];
    ul.replace(/<li><b>(.*?)<\/b>/g, function (m, t) { out.push(t.replace(/<[^>]+>/g, "")); });
    return out.slice(0, toiDa || 5);
  }

  /* ---------- Dựng HTML ---------- */
  var bang = function (tieu, hang) { return '<table class="ht-bang"><thead><tr>' + tieu.map(function (t) { return "<th>" + esc(t) + "</th>"; }).join("") + "</tr></thead><tbody>" + hang.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>"; };
  var khung = function (so, tieu, noi) { return '<section class="ht-buoc" id="b' + so + '"><h2><span>' + (so === 4 ? "★" : so === 5 ? "◷" : so) + "</span>" + esc(tieu) + "</h2>" + noi + "</section>"; };
  var ul = function (ds) { ds = ds.filter(Boolean); return ds.length ? "<ul>" + ds.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" : ""; };
  var tag = function (t, c) { return '<span class="ht-nhan ' + (c || "") + '">' + esc(t) + "</span>"; };

  function buoc0(kq) {
    return khung(0, "Chuẩn hóa đầu vào", kq.kiem.map(function (k) {
      return '<div class="ht-kiem ' + k.tt + '"><b>' + (k.tt === "ok" ? "✓ " : "⚠ ") + esc(k.ten) + "</b>" + ul(k.noi.map(esc)) + "</div>";
    }).join(""));
  }

  function buoc1(kq) {
    var bt = kq.bt, tv = kq.tv, nh = cs.CAN_HANH[bt.nhatChu], ad = BT.lg.amDuong(bt);
    var tru = bt.tru.map(function (t, i) {
      if (!t) return [NHAN_TRU[i], "–", "–", "chưa rõ giờ sinh", "–"];
      return [NHAN_TRU[i], '<b class="h' + cs.CAN_HANH[t.can] + '">' + CAN[t.can] + "</b> <b class=\"h" + cs.CHI_HANH[t.chi] + '">' + CHI[t.chi] + "</b>", esc(t.napAm), i === 2 ? "Nhật chủ" : esc(cs.THAP_THAN[t.thapThanCan] || ""),
        t.tangCan.map(function (x) { return CAN[x.can]; }).join(", ")];
    });
    var out = '<div class="ht-hai"><div><h3>Bát Tự</h3>' + bang(["Trụ", "Can Chi", "Nạp âm", "Thập thần (can)", "Tàng can"], tru) +
      ul(["Nhật chủ: <b>" + CAN[bt.nhatChu] + " " + HANH[nh] + "</b>, tháng lệnh trạng thái <b>" + esc(bt.vuongSuy.trangThaiLenh) + "</b> (" + (bt.vuongSuy.dacLenh ? "đắc lệnh" : "không đắc lệnh") + ").",
        "Vượng suy: <b>" + esc(bt.vuongSuy.muc) + "</b> (điểm " + bt.vuongSuy.score.toFixed(0) + "), phe ta (Tỷ Kiếp cộng Ấn) khoảng " + Math.round(bt.nhom[0] + bt.nhom[4]) + "%.",
        "Ngũ hành: " + HANH.map(function (h, i) { return h + " " + Math.round(bt.nguHanh.pct[i]) + "%"; }).join(" · ") + ".",
        "Âm dương tứ trụ: <b>" + esc(ad.loai) + "</b>. " + esc(ad.theoHanh.cau)]) + "</div>";
    if (tv) {
      var c = tv.cung, nhH = tv.banMenh.hanh, cuH = tv.cuc.hanh, ih = HANH.indexOf(cuH), im = HANH.indexOf(nhH);
      var qh = ih === im ? "Cục và Mệnh cùng hành (tỷ hòa)" : m5(ih + 1) === im ? "Cục sinh Mệnh (thuận)" : m5(im + 1) === ih ? "Mệnh sinh Cục (hao)" : m5(ih + 2) === im ? "Cục khắc Mệnh (bất lợi)" : "Mệnh khắc Cục";
      out += '<div><h3>Tử Vi</h3>' + bang(["Mục", "Giá trị"], [["Âm lịch", tv.amLich.d + "/" + tv.amLich.m + (tv.amLich.nhuan ? " nhuận" : "") + "/" + tv.amLich.y], ["Năm sinh", tv.nam.can + " " + tv.nam.chi], ["Giờ", esc(tv.gio)], ["Âm dương", esc(tv.amDuongGioi)],
        ["Bản mệnh", esc(tv.banMenh.ten)], ["Cục", esc(tv.cuc.ten) + " · " + qh], ["Mệnh chủ / Thân chủ", esc(tv.menhChu) + " / " + esc(tv.thanChu)], ["Mệnh cư", "cung " + tv.menh], ["Thân cư", esc(tv.thanCu)]]) + "</div>";
    } else out += "<div><h3>Tử Vi</h3><p>Chưa lập vì thiếu giờ sinh.</p></div>";
    var them = '<div class="ht-hai"><div><h3>Địa chi, cách cục, thần sát</h3>' + ul(["Tương tác địa chi: " + esc(quanHeTru(bt).map(function (q) { return q.chu; }).join("; ") || "không đáng kể") + ".",
      esc(cachLenh(bt)), "Thần sát nổi bật: " + esc(thanSatNoi(bt).join(", ") || "không có") + "."]) + "</div>" +
      "<div><h3>Vòng Tràng Sinh theo Cục</h3>" + (tv ? ul(trangSinh(tv)) : "<p>Chưa lập Tử Vi.</p>") + "</div></div>";
    return khung(1, "Dữ liệu nền của hai hệ thống (chưa trộn thuật ngữ)", out + "</div>" + them);
  }

  function buoc2(kq, tp, cach) {
    var bt = kq.bt, vs = bt.vuongSuy, cc = BT.lg.xacDinhCachCuc(bt), thay = cach.thay, tb = cach.tb;
    var dt = function (t) { return "Dụng: <b>" + tenH(t.dung) + "</b> · Hỉ: <b>" + tenH(t.hy) + "</b> · Kỵ: <b>" + tenH(t.ky) + "</b>"; };
    var gocTxt = vs.goc && vs.goc.length ? vs.goc.map(function (g) { return g.loai + " ở chi " + g.chi + " (trụ " + g.tru + ")"; }).join("; ") : "không có gốc rõ";
    var n = '<div class="ht-the"><h3>Đắc lệnh, đắc địa, đắc thế</h3>' + ul([
      "Đắc lệnh: <b>" + (vs.dacLenh ? "có" : "không") + "</b> (tháng lệnh " + esc(vs.trangThaiLenh) + ").",
      "Đắc địa (gốc rễ của Nhật chủ): " + esc(gocTxt) + ".",
      "Đắc thế (số điều kiện sinh trợ): " + esc(vs.dacThe) + ". Sinh trợ gồm: " + esc((vs.sinhTro || []).join("; ") || "không có") + "."]) + "</div>";
    n += '<div class="ht-the"><h3>Hỉ, Dụng, Kỵ thần theo hai cách</h3><div class="ht-hai">' +
      '<div class="' + (tp === "tb" ? "chon" : "") + '"><b>' + esc(tb.ten) + (tp === "tb" ? " " + tag("đang dùng", "ok") : "") + "</b><p>" + dt(tb) + "</p>" + ul(tb.ghi.map(esc)) + "</div>" +
      '<div class="' + (tp === "thay" ? "chon" : "") + '"><b>' + esc(thay.ten) + (tp === "thay" ? " " + tag("đang dùng", "ok") : "") + "</b><p>" + dt(thay) + "</p>" + ul(thay.ghi.map(esc)) + "</div></div>";
    n += giaiThichLech(bt, tb, thay);
    var ch = doChacDT(bt, tp, cach[tp]);
    n += "<p><b>Độ chắc chắn của Dụng Thần đang dùng:</b> " + tag(ch.muc, ch.lop) + "</p>" + ul(ch.y.map(esc)) + '<p class="ht-ghi">Đây là độ ổn định của phép tính, không phải xác suất đúng. Độ chắc càng thấp thì phần vận hạn ở bước 5 càng cần đối chiếu với việc đã xảy ra.</p>';
    n += "</div>";
    n += '<div class="ht-the"><h3>Cách cục và Manh Phái</h3>' + ul([
      "Cách cục theo app: <b>" + esc(cc.ten) + "</b>. " + esc(cc.moTa) + " (" + esc(cc.coDien) + ").",
      "Manh Phái (Tân Chủ, Thể Dụng, cơ chế Làm Công): app chưa có dữ liệu cho phần này, nên mình không suy diễn. Cần người luận Manh Phái bổ sung."]) + "</div>";
    return khung(2, "Khung chiến lược qua Bát Tự", n);
  }

  function buoc3(kq) {
    var tv = kq.tv; if (!tv) return khung(3, "Sa bàn chiến thuật qua Tử Vi", "<p>Chưa lập Tử Vi vì thiếu giờ sinh.</p>");
    var d = TV.luanTongHop(tv), im = tv.raw.menh, tp = tamPhuong(im);
    var ten = function (i) { return tv.cung[i].ten; };
    var cat = [], sat = [];
    tp.forEach(function (i) { tv.cung[i].phu.forEach(function (p) { if (CAT.indexOf(p.ten) >= 0) cat.push(p.ten + " (" + ten(i) + ")"); if (SAT.indexOf(p.ten) >= 0) sat.push(p.ten + " (" + ten(i) + ")"); }); });
    var thanh = cat.length >= 3 && sat.length <= 1 ? "Lục cát chiếm ưu thế: thiên về thành cách." : sat.length >= 3 && cat.length <= 1 ? "Lục sát nhiều hơn lục cát: dễ thiên về phá cách, cần xem Tuần Triệt và Tứ Hóa giải." : "Cát và sát đan xen: thường là bán cách, kết quả tùy nỗ lực và lựa chọn.";
    var n = '<div class="ht-the"><h3>Cách cục gốc và tam phương tứ chính của Mệnh</h3>' + ul([
      "Bộ chính tinh: <b>" + esc(d.bo.ten || "chưa xác định") + "</b>.",
      "Tam phương tứ chính của Mệnh (" + ten(im) + " " + CHI[im] + "): " + tp.map(function (i) { return "<b>" + ten(i) + "</b>: " + esc(saoChinh(tv.cung[i])); }).join(" · ") + ".",
      "Lục cát trong tam phương: " + esc(cat.join(", ") || "không có") + ".",
      "Lục sát trong tam phương: " + esc(sat.join(", ") || "không có") + ".",
      esc(thanh) + " " + tag("tín hiệu thô")]) + "</div>";
    var canNam = tv.raw.can, th = tuHoa(tv, canNam);
    n += '<div class="ht-the"><h3>Tứ Hóa năm sinh (can ' + CAN[canNam] + ')</h3>' + ul(th.map(function (x) { return "<b>" + x.hoa + "</b> ở " + esc(x.sao) + (x.cung == null ? "" : ", cung " + ten(x.cung)); })) + "</div>";
    var tt = [];
    tv.cung.forEach(function (c, i) { ["tuan", "triet"].forEach(function (k) { if (c[k]) tt.push("<b>" + (k === "tuan" ? "Tuần" : "Triệt") + "</b> đóng cung " + c.ten + " (" + CHI[i] + "), chính tinh: " + esc(saoChinh(c)) + "; cung này ứng với đại vận tuổi " + c.daiVan + " đến " + (c.daiVan + 9) + (c.daiVan > 90 ? " (ngoài khoảng tuổi thường xét)." : c.daiVan < 30 ? ", tức giai đoạn trước 30 tuổi." : ", tức giai đoạn từ 30 tuổi trở đi.")); }); });
    n += '<div class="ht-the"><h3>Tuần và Triệt</h3>' + (tt.length ? ul(tt) : "<p>Lá số không có Tuần hay Triệt rõ.</p>") + "</div>";
    n += '<div class="ht-the"><h3>Sáu tuyến đối xung</h3>' + bang(["Tuyến", "Cung thứ nhất", "Cung đối", "Tín hiệu"], TUYEN.map(function (p) {
      var a = chiSo(tv, p[0]), b = chiSo(tv, p[1]), da = diemCung(tv, a), db = diemCung(tv, b), gc = [];
      var chung = { diem: (da.diem + db.diem) / 2, cat: da.cat + db.cat, sat: da.sat + db.sat, vcd: da.vcd && db.vcd };
      if (da.vcd) gc.push(p[0] + " vô chính diệu, mượn chính tinh đối cung");
      if (db.vcd) gc.push(p[1] + " vô chính diệu, mượn chính tinh đối cung");
      return [p[0] + " – " + p[1], "<b>" + p[0] + "</b>: " + esc(saoChinh(tv.cung[a])) + " · " + moTaDiem(da, p[0]), "<b>" + p[1] + "</b>: " + esc(saoChinh(tv.cung[b])) + " · " + moTaDiem(db, p[1]), esc(moTaDiem(chung)) + (gc.length ? "; " + esc(gc.join("; ")) : "")];
    })) + "</div>";
    n += '<div class="ht-the"><h3>Cách ra điểm từng cung</h3>' + bang(["Cung", "Điểm", "Thành phần"], DS_CUNG.map(function (t) {
      var i = chiSo(tv, t), d = diemCung(tv, i);
      return ["<b>" + t + "</b> (" + CHI[i] + ")", t === "Tật Ách" ? esc(giaiAch(d.diem).split(":")[0]) : (d.diem > 0 ? "+" : "") + d.diem.toFixed(1),
        esc(d.chiTietDiem.map(function (x) { return x.ten + " " + (x.diem > 0 ? "+" : "") + x.diem; }).join(" · ") || "không có thành phần")];
    })) + '<p class="ht-ghi">Trọng số: bản cung 1; xung chiếu 0,35; tam hợp 0,25; Tuần hoặc Triệt giảm 35% phần bản cung. Điểm dùng để so các cung với nhau.</p></div>';
    return khung(3, "Sa bàn chiến thuật qua Tử Vi", n);
  }

  function cungFact(tv, ten) { var i = chiSo(tv, ten), c = tv.cung[i]; return "<b>" + ten + "</b> (" + CHI[i] + "): " + esc(saoChinh(c)) + " · " + moTaDiem(diemCung(tv, i), ten); }
  var NHOM_VIEC = [
    "Làm cùng đội nhóm, người đồng hành; tự rèn thể lực và tính tự chủ.",
    "Đưa ý tưởng thành sản phẩm, dạy lại, trình bày; có đầu ra đều đặn.",
    "Quản tiền và việc thực tế: ghi chép thu chi, đặt mục tiêu đo được.",
    "Đặt kỷ luật, hạn chót; nhận vai trò có trách nhiệm rõ ràng.",
    "Học chuyên sâu, lấy chứng chỉ, tìm người hướng dẫn và tổ chức bảo trợ."
  ];
  var TRANG = { dongThuan: ["🟢 Đồng thuận", "ok"], buTru: ["🟡 Bù trừ", "vua"], mauThuan: ["🔴 Mâu thuẫn", "xau"] };
  var dau3 = function (v) { return v > 0 ? 1 : v < 0 ? -1 : 0; };
  function trangThaiHop(b, t) { return b === t ? "dongThuan" : b * t < 0 ? "mauThuan" : "buTru"; }
  function tinHieuCung(tv, ds) {
    // Cung Thân nói về hậu vận nên được tính nặng gấp rưỡi.
    var tong = 0, trong = 0;
    ds.forEach(function (t) { var d = diemCung(tv, chiSo(tv, t)), w = d.laCungThan ? 1.5 : 1; tong += d.diem * w; trong += w; });
    var s = tong / trong;
    return s >= 2.5 ? 1 : s < 0.75 ? -1 : 0;
  }
  // Tín hiệu Bát Tự cho từng phương diện: 1 thuận, 0 cân, -1 cần giữ sức; kèm một câu nêu căn cứ.
  function tinHieuPD(bt) {
    var nhom = bt.nhom, muc = bt.vuongSuy.muc, nhuoc = /nhược/i.test(muc), vuong = /vượng/i.test(muc);
    var pc = bt.nguHanh.pct, hao = Math.round(nhom[1] + nhom[2] + nhom[3]);
    var lechHanh = pc.some(function (v) { return v >= 32 || v < 8; });
    var ngay = quanHeTru(bt).filter(function (q) { return q.a === 2 || q.b === 2; });
    var xau = ngay.filter(function (q) { return /xung|hai|pha|hinh/.test(q.loai); }), tot = ngay.filter(function (q) { return /hop/.test(q.loai); });
    var suc = nhuoc && hao >= 55 ? [-1, muc + ", tiết, hao, khắc khoảng " + hao + "% (Thực Thương " + Math.round(nhom[1]) + "%, Tài " + Math.round(nhom[2]) + "%): dễ cho đi nhiều hơn giữ lại"]
      : vuong ? [1, muc + ": sức gánh việc tốt"] : [nhuoc ? -1 : 0, muc + ", tiết, hao, khắc khoảng " + hao + "%"];
    return [
      nhom[4] >= 25 ? [1, "Ấn khoảng " + Math.round(nhom[4]) + "%: có nguồn nâng đỡ"] : nhom[4] < 12 ? [-1, "Ấn khoảng " + Math.round(nhom[4]) + "%: nâng đỡ mỏng, thiên về tự lực"] : [0, "Ấn khoảng " + Math.round(nhom[4]) + "%: vừa phải"],
      suc, suc,
      lechHanh ? [-1, "ngũ hành chênh (" + HANH.map(function (h, i) { return pc[i] >= 32 ? h + " nhiều" : pc[i] < 8 ? h + " ít" : ""; }).filter(Boolean).join(", ") + ")"] : [1, "ngũ hành không chênh nhiều"],
      suc,
      xau.length ? [-1, "trụ ngày có " + xau.map(function (q) { return q.chu; }).join("; ")] : tot.length ? [1, "trụ ngày có " + tot.map(function (q) { return q.chu; }).join("; ")] : [0, "trụ ngày không xung hợp đáng kể"],
      suc
    ];
  }
  var PD = [
    { ten: "Nền tảng gốc", cung: ["Phụ Mẫu", "Phúc Đức", "Điền Trạch"], thuan: "Có chỗ tựa để đi xa.", can: "Nền phải tự xây dần." },
    { ten: "Tính cách & tâm lý", cung: ["Mệnh", "Phúc Đức"], thuan: "Sức bền tinh thần khá.", can: "Dễ hao sức vì ôm nhiều, cần nhịp nghỉ." },
    { ten: "Nghề nghiệp phù hợp", cung: ["Quan Lộc"], thuan: "Có thể nhận việc lớn hơn.", can: "Đi bằng chiều sâu chuyên môn, đừng ôm rộng." },
    { ten: "Sức khỏe & tật ách", cung: ["Tật Ách"], thuan: "Nền giữ sức ổn.", can: "Phòng trước hơn chữa.", lam: "Nghỉ đủ, giữ nhịp đều, tăng sinh hoạt thuộc hành hợp" },
    { ten: "Tài chính & điền trạch", cung: ["Tài Bạch", "Điền Trạch"], thuan: "Có thể tích lũy chủ động.", can: "Giữ tiền bằng kỷ luật, tránh chi và cho quá tay." },
    { ten: "Hôn nhân & gia đạo", cung: ["Phu Thê"], thuan: "Quan hệ gần gũi có đà tốt.", can: "Cần nói rõ và kiên nhẫn trong quan hệ gần.", lam: "Chọn người và môi trường nâng đỡ bạn, chia sẻ sớm khi quá tải" },
    { ten: "Lời khuyên tổng hợp", cung: ["Mệnh", "Quan Lộc", "Tài Bạch"], thuan: "Chủ động mở rộng từng bước.", can: "Giữ sức, chọn ít việc và làm cho sâu." }
  ];
  // Lĩnh vực (theo thứ tự PD) đọc quan hệ chạm trụ nào: Nền tảng = Năm, Tính cách = Ngày, Nghề = Tháng, Hôn nhân = Ngày.
  var TRU_PD = [0, 2, 1, null, null, 2, null];
  function quanHeLinhVuc(bt, k) {
    var ds = quanHeTru(bt).filter(function (q) {
      if (k === 3) return /xung|hinh/.test(q.loai); // sức khỏe: xung, hình, tự hình ở bất kỳ trụ nào
      return TRU_PD[k] != null && (q.a === TRU_PD[k] || q.b === TRU_PD[k]);
    });
    if (!ds.length) return { cau: "", canCu: "" };
    var y = [], ten = ds.map(function (q) { return TEN_QH[q.loai] || q.loai; }).filter(function (t, i, a) { return a.indexOf(t) === i; });
    if (ds.some(function (q) { return q.loai === "phucngam"; })) y.push("dễ lặp lại tình huống cũ");
    if (ds.some(function (q) { return q.loai === "tuhinh"; })) y.push("dễ tự tạo áp lực cho mình");
    if (ds.some(function (q) { return /xung|hai|pha|^hinh/.test(q.loai); })) y.push("dễ va chạm hoặc đổi kế hoạch");
    if (ds.some(function (q) { return /hop/.test(q.loai); })) y.push("có chỗ kết nối, nương tựa");
    return { cau: "Trụ có " + ten.join(", ") + ": " + y.join(", ") + ".", canCu: ds.map(function (q) { return q.chu; }).join("; ") };
  }

  var KLC = { tot: ["Đồng thuận tốt", "ok"], canLuuY: ["Đồng thuận cần lưu ý", "vua"], lechPha: ["Lệch pha – Bù trừ", "xau"] };
  // Nhãn kết luận chung của một lĩnh vực. btDau, tvDau: 1 thuận, 0 cân, -1 cần giữ sức.
  function ketLuanChung(btDau, tvDau) {
    if (btDau !== tvDau) return "lechPha";
    return btDau > 0 ? "tot" : "canLuuY";
  }

  function maTran(kq, tp, cach) {
    var bt = kq.bt, tv = kq.tv, T = cach[tp], nh = cs.CAN_HANH[bt.nhatChu], bts = tinHieuPD(bt);
    var bu = T.dung.length ? NHOM_VIEC[m5(T.dung[0] - nh)] : "Giữ cân bằng giữa làm, học và nghỉ.";
    var hanhBu = T.dung.length ? "dụng " + tenH(T.dung) + ", hỉ " + tenH(T.hy) : "chưa chốt hành ưu tiên";
    var hoa = tv ? tuHoa(tv, tv.raw.can) : [];
    var daGiai = false, daBu = false;
    return PD.map(function (p, k) {
      var b = bts[k], t = tv ? tinHieuCung(tv, p.cung) : 0;
      var tt = tv ? trangThaiHop(dau3(b[0]), t) : "buTru";
      var cungYeu = null, goc = [], hoaO = [];
      if (tv) {
        cungYeu = p.cung.map(function (ten) { return chiSo(tv, ten); }).sort(function (x, y) { return diemCung(tv, x).diem - diemCung(tv, y).diem; })[0];
        p.cung.forEach(function (ten) {
          var i = chiSo(tv, ten), c = tv.cung[i], ham = c.sao.filter(function (s) { return nfc(s.doSang) === "H"; }).map(function (s) { return s.ten + " hãm"; });
          var kk = c.phu.filter(function (s) { return s.ten === "Địa Không" || s.ten === "Địa Kiếp"; }).map(function (s) { return s.ten; });
          var v = ham.concat(kk, c.triet ? ["Triệt"] : [], c.tuan ? ["Tuần"] : []);
          if (v.length) goc.push(ten + " có " + v.join(", "));
          hoa.forEach(function (x) { if (x.cung === i) hoaO.push(x.hoa + " " + x.sao + " ở " + ten); });
        });
      }
      var tvCau = !tv ? "chưa có Tử Vi" : (t > 0 ? "các cung liên quan có lực" : t < 0 ? "các cung liên quan còn yếu" : "các cung liên quan ở mức vừa") + (goc.length ? " (" + goc.join("; ") + ")" : "") + (hoaO.length ? "; " + hoaO.join("; ") : "");
      var huong = dau3(b[0]) + t;
      var giai = tt === "mauThuan" && !daGiai ? (daGiai = true, "Bát Tự nói về nền khí, sức bền và môi trường; Tử Vi nói về cấu trúc và sự việc cụ thể. ") : "";
      var chot = tt === "mauThuan" ? giai + (b[0] < 0 ? "Ở đây cơ hội và chỗ dựa vẫn có, nhưng sức theo mỏng hơn: nhận vừa sức." : "Ở đây sức có, nhưng từng việc cụ thể cần kiểm kỹ.")
        : (tt === "buTru" ? "Một bên yếu hơn, lấy " + hanhBu + " để kéo lại. " : "Hai hệ cùng một hướng. ") + (huong > 0 ? p.thuan : huong < 0 ? p.can : "Giữ nhịp ổn định.");
      var qhe = quanHeLinhVuc(bt, k);
      var goiY = tv && TV.tongCung ? TV.tongCung(tv, cungYeu).goiY : "";
      return { ten: p.ten, tt: tt, ketLuanChung: ketLuanChung(dau3(b[0]), t), quanHe: qhe.canCu, chot: chot + (qhe.cau ? " " + qhe.cau : ""), lam: [p.lam ? p.lam + " (" + hanhBu + ")" : daBu ? "" : (daBu = true, bu + " (" + hanhBu + ")"), goiY || "Ghi lại việc đã làm mỗi tháng để tự điều chỉnh."].filter(Boolean), bt: b[1], tv: tvCau, huong: huong, btDau: b[0], tvDau: t };
    });
  }
  // Đoạn chốt chung: hai hệ có cùng báo hao sức không, và lấy gì để bù.
  function chotChung(kq, tp, cach, the) {
    var bt = kq.bt, tv = kq.tv, T = cach[tp], nh = cs.CAN_HANH[bt.nhatChu], tvy = [];
    if (tv) {
      var menh = tv.cung[tv.raw.menh];
      if (menh.sao.some(function (s) { return s.ten === "Thiên Lương"; })) tvy.push("Mệnh Thiên Lương hay gánh vác cho người");
      ["Quan Lộc", "Tài Bạch"].forEach(function (t) {
        var c = tv.cung[chiSo(tv, t)], v = c.sao.filter(function (s) { return nfc(s.doSang) === "H"; }).map(function (s) { return s.ten + " hãm"; });
        c.phu.forEach(function (p) { if (p.ten === "Địa Không" || p.ten === "Địa Kiếp") v.push(p.ten); });
        if (c.triet) v.push("Triệt"); if (c.tuan) v.push("Tuần");
        if (v.length) tvy.push(t + " có " + v.join(", "));
      });
    }
    var bu = T.dung.length ? "hành " + tenH(T.dung) + " (nhóm " + cs.NHOM[m5(T.dung[0] - nh)] + "): " + NHOM_VIEC[m5(T.dung[0] - nh)].toLowerCase() : "giữ cân bằng giữa làm, học và nghỉ.";
    var dem = { dongThuan: 0, buTru: 0, mauThuan: 0 }; the.forEach(function (x) { dem[x.tt]++; });
    var chung = the[2].btDau < 0 && tvy.length >= 2
      ? "Cả hai hệ cùng cho thấy xu hướng <b>hao sức, cho đi nhiều hơn giữ lại</b>. Bát Tự: " + esc(the[2].bt) + ". Tử Vi: " + esc(tvy.join("; ")) + "."
      : "Trong bảy phương diện: " + dem.dongThuan + " đồng thuận, " + dem.buTru + " bù trừ, " + dem.mauThuan + " mâu thuẫn.";
    return '<div class="ht-the ht-chot"><p>' + chung + "</p><p><b>Hướng bù:</b> " + esc(bu) + "</p></div>";
  }
  // Không ép hai hệ khớp nhau: lĩnh vực đồng thuận và lĩnh vực còn khác nhau được để riêng.
  function chiaNhom(the, h) {
    var nhom = function (ten, dung) {
      var ds = h.filter(function (x, k) { return (the[k].tt === "dongThuan") === dung; });
      return '<h3 class="ht-nhom">' + ten + " (" + ds.length + ")</h3>" + (ds.length ? ds.join("") : '<p class="ht-ghi">Không có lĩnh vực nào.</p>');
    };
    return nhom("Cùng xác nhận", true) + nhom("Hai góc nhìn khác nhau", false);
  }

  function buoc4(kq, tp, cach) {
    var bt = kq.bt, tv = kq.tv, d = tv ? TV.luanTongHop(tv) : null;
    var the = maTran(kq, tp, cach);
    var tx = function (p) { return p && p[0] ? esc(p[0]) : ""; };
    var them = [
      [], [d && tx(d.menhThan[0]), d && tx(d.bo.la)], [tv && "Thân cư " + esc(tv.thanCu) + "."], [d && tx(d.deY[0])],
      [], [d && tx(d.nhanHoa[0])], ["Thần sát: " + esc(thanSatNoi(bt).join(", ") || "không có") + ".", d && tx(d.diemTua[0])]
    ];
    var h = the.map(function (x, k) {
      var p = PD[k], cc = tv ? p.cung.map(function (ten) { return cungFact(tv, ten); }) : [];
      return '<div class="ht-the ht-kl" data-tt="' + x.tt + '"><h3>' + esc(x.ten) + " " + (x.tt === "dongThuan" && KLC[x.ketLuanChung] ? tag(KLC[x.ketLuanChung][0], KLC[x.ketLuanChung][1]) : tag(TRANG[x.tt][0], TRANG[x.tt][1])) + "</h3><p><b>" + esc(x.chot) + "</b></p>" + ul(x.lam.map(esc)) +
        '<details class="ht-cc"><summary>Xem căn cứ</summary><div class="ht-hai"><div><b>Bát Tự</b>' + ul([esc(x.bt) + ".", x.quanHe && "Quan hệ trụ: " + esc(x.quanHe) + "."]) + "</div><div><b>Tử Vi</b>" + ul([esc(x.tv) + "."].concat(cc, them[k].filter(Boolean))) + "</div></div></details></div>";
    });
    return khung(4, "Tóm tắt hợp tham: bảy phương diện", chotChung(kq, tp, cach, the) + (tv ? chiaNhom(the, h) : h.join("")));
  }

  /* ---------- Bước 5: trục vận hạn ---------- */
  function tvDaiVan(tv, nam) {
    var age = nam - tv.amLich.y + 1, r = null;
    tv.cung.forEach(function (c, i) { if (age >= c.daiVan && age < c.daiVan + 10) r = { i: i, bat: tv.amLich.y + c.daiVan - 1, c: c }; });
    return r;
  }
  function btDaiVan(bt, nam) { return BT.ls.daiVanTaiNam(bt, nam); }
  function tinHieuBT(bt, nam, tp) {
    var dv = btDaiVan(bt, nam); if (!dv) return { t: "Chưa vào đại vận", d: 0 };
    var nua = nam - dv.namBatDau < 5 ? "can" : "chi", h = nua === "can" ? cs.CAN_HANH[dv.can] : cs.CHI_HANH[dv.chi];
    var tt = nua === "can" ? cs.THAP_THAN[dv.thapThanCan] : cs.THAP_THAN[cs.thapThan(bt.nhatChu, tangChinh(dv))];
    var d = diemHanh(h, tp);
    return { t: CAN[dv.can] + " " + CHI[dv.chi] + " · " + (nua === "can" ? "5 năm đầu, lực Thiên Can " + CAN[dv.can] : "5 năm sau, lực Địa Chi " + CHI[dv.chi]) + " (" + HANH[h] + (tt ? ", " + tt : "") + ") · " + (d >= 2 ? "dụng thần" : d === 1 ? "hỉ thần" : d < 0 ? "kỵ thần" : "trung tính"), d: d };
  }
  function tangChinh(dv) { return dv.tangCan && dv.tangCan[0] ? dv.tangCan[0].can : 0; }
  function tinHieuTV(tv, nam) {
    var r = tvDaiVan(tv, nam); if (!r) return { t: "Chưa vào đại vận Tử Vi", d: 0 };
    var c = r.c, nua = nam - r.bat < 5 ? "Bắc Đẩu" : "Nam Đẩu", lst = nua === "Bắc Đẩu" ? BAC_DAU : NAM_DAU;
    var sao = c.sao.filter(function (s) { return lst.indexOf(s.ten) >= 0; }).map(function (s) { return s.ten; });
    var th = tuHoa(tv, TV.CAN.indexOf(c.can)), hoa = th.filter(function (x) { return x.cung != null && tamPhuong(r.i).indexOf(x.cung) >= 0; }).map(function (x) { return x.hoa + " " + x.sao; });
    var s = diemCung(tv, r.i).diem + (hoa.some(function (x) { return /Lộc/.test(x); }) ? 1 : 0) + (hoa.some(function (x) { return /Kỵ/.test(x); }) ? -1 : 0);
    return { t: "Đại vận " + c.ten + " (" + CHI[r.i] + ") tuổi " + c.daiVan + " đến " + (c.daiVan + 9) + " · " + (nam - r.bat < 5 ? "5 năm đầu" : "5 năm sau") + " nghiêng " + nua + (sao.length ? ": " + sao.join(", ") : ", cung không có chính tinh " + nua) + " · " + xuHuong(s) + (hoa.length ? " · Tứ Hóa đại vận (can " + c.can + ") trong tam phương: " + hoa.join(", ") : ""), d: dauDiem(s) };
  }
  // Quy tắc kết luận khi hai môn cho tín hiệu khác nhau (xem mục IV của quy trình).
  function ketLuan(b, t) {
    if (b >= 1 && t >= 1) return ["Đồng nhất tốt", "Hai môn cùng nghiêng thuận (độ tin cậy vừa): có thể chủ động hơn, vẫn quyết định theo thông tin thực tế."];
    if (b <= -1 && t <= -1) return ["Đồng nhất cần thận trọng", "Hai môn cùng nhắc thận trọng (độ tin cậy vừa): giảm rủi ro, giữ sức khỏe, cân nhắc kỹ việc lớn khó đảo ngược."];
    if (b * t <= -4) return ["Mâu thuẫn gay gắt", "Kiểm tra lại giờ sinh, tiết khí, giờ Tý và độ rõ của Dụng Thần trước khi kết luận."];
    if (b === 0 && t === 0) return ["Trung tính", "Không có tín hiệu nổi bật: giữ nhịp ổn định, quan sát thêm."];
    return ["Khác nhau, không trái ngược", "Giữ cả hai như hai mặt của một sự kiện: tận dụng cơ hội nhưng dựng hàng rào kiểm soát rủi ro."];
  }

  // Mốc đổi đại vận của hai hệ, đặt cạnh nhau. Lệch nhau tối đa 2 năm thì coi là đổi gần nhau.
  function mocDoiVan(bt, tv, tu, den) {
    var tvNam = tv ? tv.cung.map(function (c) { return tv.amLich.y + c.daiVan - 1; }).sort(function (a, b) { return a - b; }) : [];
    return bt.daiVan.ds.map(function (d) {
      var b = d.namBatDau, t = tvNam.slice().sort(function (x, y) { return Math.abs(x - b) - Math.abs(y - b); })[0];
      return { bt: b, tv: t == null ? null : t, gan: t != null && Math.abs(t - b) <= 2 };
    }).filter(function (r) { return r.bt >= tu && r.bt <= den; });
  }

  function buoc5(kq, tp, cach, namXem) {
    var bt = kq.bt, tv = kq.tv, T = cach[tp], nowY = new Date().getFullYear();
    var dv0 = bt.daiVan.ds[0].namBatDau, hang = [];
    for (var s = dv0; s < dv0 + 90; s += 5) {
      if (s + 4 < nowY - 5 || s > nowY + 24) continue;
      var m = s + 2, b = tinHieuBT(bt, m, T), t = tv ? tinHieuTV(tv, m) : { t: "Chưa có Tử Vi", d: 0 }, k = ketLuan(b.d, t.d);
      hang.push(['<b>' + s + " đến " + (s + 4) + "</b>" + (nowY >= s && nowY <= s + 4 ? " " + tag("hiện tại", "ok") : ""), esc(b.t), esc(t.t), "<b>" + esc(k[0]) + "</b><br>" + esc(k[1])]);
    }
    var n = '<div class="ht-the"><h3>Năm đang xem</h3><div class="ht-nam"><button type="button" data-nam="-1" aria-label="Năm trước">‹</button><input id="ht-nam" type="number" value="' + namXem + '" min="' + dv0 + '" max="2100"><button type="button" data-nam="1" aria-label="Năm sau">›</button></div>' + nam4(kq, T, namXem, tp) + htmlTheoMat(kq, tp, T, namXem) + "</div>";
    var moc = mocDoiVan(bt, tv, nowY - 10, nowY + 25);
    if (tv && moc.length) n += '<div class="ht-the"><h3>Mốc đổi đại vận của hai hệ</h3>' + bang(["Bát Tự đổi vận", "Tử Vi đổi vận", "Ghi chú"], moc.map(function (r) { return [r.bt, r.tv, r.gan ? tag("hai hệ đổi gần nhau", "vua") : "lệch " + Math.abs(r.bt - r.tv) + " năm"]; })) + "</div>";
    n += '<details class="ht-the ht-cc"><summary>Bảng chồng lớp theo giai đoạn năm</summary>' + bang(["Giai đoạn năm", "Tín hiệu Bát Tự (chiến lược)", "Tín hiệu Tử Vi (chiến thuật)", "Kết luận hợp tham và hành động"], hang) +
      '<p class="ht-ghi">Đại vận Bát Tự bắt đầu năm ' + dv0 + " (khởi vận " + Math.floor(bt.daiVan.tuoiKhoi) + " tuổi " + Math.round((bt.daiVan.tuoiKhoi % 1) * 12) + " tháng), đại vận Tử Vi tính theo Cục; hai nhịp không trùng nên mỗi môn được tách riêng rồi mới đặt cạnh nhau. Chia nửa: Bát Tự nửa đầu lực Thiên Can, nửa sau lực Địa Chi; Tử Vi nửa đầu nghiêng Bắc Đẩu, nửa sau nghiêng Nam Đẩu (theo quy trình bạn cung cấp). Tín hiệu và kết luận là điểm thô để tham khảo.</p></details>";
    return khung(5, "Vận hạn theo năm dương lịch", n);
  }

  // Năm y theo từng mặt: Bát Tự chấm thập thần và trụ; Tử Vi xét cung cùng chủ đề, cộng Lưu Tứ Hóa rơi vào cung đó.
  var MAT_CUNG = { cv: "Quan Lộc", tien: "Tài Bạch", tinh: "Phu Thê", sk: "Tật Ách" };
  function namTheoMat(kq, tp, y) {
    var tv = kq.tv, ls = btTheo(kq.bt, tp), can = cs.mod(y - 4, 10), chi = cs.mod(y - 4, 12), v = tv ? TV.anVan(tv.raw, y) : null;
    return BT.kc.tungMat(ls, can, chi, btDaiVan(ls, y)).map(function (m) {
      var r = { ma: m.ma, ten: m.ten, bt: m.muc, nhan: m.nhan, ly: m.ly, cung: MAT_CUNG[m.ma], tv: null, tvTxt: "Chưa có Tử Vi", kl: "Chỉ có Bát Tự", lop: "vua" };
      if (!tv) return r;
      var i = chiSo(tv, r.cung), d = diemCung(tv, i).diem, luu = Object.keys(v.sao).filter(function (k) { return k.indexOf("L.Hóa") === 0 && v.sao[k] === i; });
      luu.forEach(function (k) { d += /Kỵ/.test(k) ? -1.5 : 1; });
      r.tv = Math.sign(dauDiem(d));
      r.tvTxt = "Cung " + r.cung + ": " + ["cần để ý", "bình", "thuận"][r.tv + 1] + (luu.length ? "; năm nay có " + luu.map(function (k) { return "Lưu " + k.slice(2); }).join(", ") + " vào" : "; không có Lưu Tứ Hóa vào, chỉ là nền gốc");
      r.kl = r.bt === r.tv ? (r.bt > 0 ? "Hai môn cùng thuận" : r.bt < 0 ? "Hai môn cùng nhắc cẩn thận" : "Không nổi bật") : r.bt * r.tv < 0 ? "Hai môn trái nhau" : "Một bên có tín hiệu";
      r.lop = r.bt === r.tv ? (r.bt < 0 ? "xau" : "ok") : r.bt * r.tv < 0 ? "xau" : "vua";
      return r;
    });
  }
  function htmlTheoMat(kq, tp, T, y) {
    var ch = doChacDT(kq.bt, tp, T);
    return "<h4>Năm " + y + " theo từng mặt</h4>" + bang(["Mặt", "Bát Tự", "Tử Vi", "Hợp tham"], namTheoMat(kq, tp, y).map(function (r) {
      return ["<b>" + esc(r.ten) + "</b>", "<b>" + esc(r.nhan) + "</b>" + (r.ly.length ? ": " + esc(r.ly.join("; ")) : ""), esc(r.tvTxt), tag(r.kl, r.lop)];
    })) + '<p class="ht-ghi">Mức nặng nhẹ do ứng dụng tự đặt, chưa kiểm chứng.' + (ch.muc === "Thấp" ? " <b>Dụng Thần của lá số này có độ chắc thấp</b>, nên cột Bát Tự chỉ là gợi ý." : "") + "</p>";
  }

  // Câu chốt năm dựa nhiều vào đại vận (10 năm). Khi bốn mặt của riêng năm đó nghiêng ngược lại thì phải nói ra, không để hai phần chỏi nhau.
  function chinhTheoMat(k, mat) {
    var xau = mat.filter(function (m) { return m.bt < 0; }), tot = mat.filter(function (m) { return m.bt > 0; });
    var ten = function (a) { return a.map(function (m) { return m.ten.toLowerCase(); }).join(", "); };
    if (k[0] === "Đồng nhất tốt" && xau.length >= 2 && xau.length > tot.length) return ["Nền thuận, năm này cần thận trọng", "Đại vận của hai môn nghiêng thuận, nhưng riêng năm này Bát Tự nhắc để ý " + ten(xau) + ": giữ nhịp, chọn việc chắc, chưa nên mở lớn."];
    if (k[0] === "Đồng nhất cần thận trọng" && tot.length >= 2 && tot.length > xau.length) return ["Nền khó, năm này có chỗ sáng", "Đại vận của hai môn nhắc thận trọng, nhưng riêng năm này Bát Tự thấy thuận về " + ten(tot) + ": tận dụng đúng mảng đó, các mảng khác vẫn giữ kỹ."];
    return k;
  }

  function nam4(kq, T, y, tp) {
    var bt = kq.bt, tv = kq.tv, can = cs.mod(y - 4, 10), chi = cs.mod(y - 4, 12), L = [];
    var th = cs.THAP_THAN[cs.thapThan(bt.nhatChu, can)], hanhCan = cs.CAN_HANH[can], hanhChi = cs.CHI_HANH[chi];
    var QH = function (q) { return TEN_QH[q.loai] || LOAI[q.loai] || (q.loai === "phucngam" ? "phục ngâm" : q.loai === "thienkhacdiaxung" ? "thiên khắc địa xung" : q.loai === "hop" ? "hợp" : q.loai); };
    var tt = BT.ls.tuongTacVoiLaSo(bt, can, chi).slice(0, 8).map(function (t) { return (t.tang === "can" ? "can " : t.tang === "chi" ? "chi " : "cả trụ ") + QH(t.q) + " với trụ " + NHAN_TRU[t.b]; });
    var dv = btDaiVan(bt, y), voiDV = [];
    if (dv) {
      cs.quanHeCan(can, dv.can).forEach(function (q) { voiDV.push("can " + QH(q)); });
      cs.quanHeChi(chi, dv.chi).forEach(function (q) { voiDV.push("chi " + QH(q)); });
      if (dv.can === can && dv.chi === chi) voiDV.push("phục ngâm");
    }
    var dvB = tinHieuBT(bt, y, T), dvT = tv ? tinHieuTV(tv, y) : { t: "Chưa có Tử Vi" };
    L.push(["Lớp 1. Thiên Bàn (gốc)", "Nhật chủ " + CAN[bt.nhatChu] + " " + esc(bt.vuongSuy.muc) + "; cách cục " + esc(BT.lg.xacDinhCachCuc(bt).ten) + ".", tv ? "Mệnh " + saoChinh(tv.cung[tv.raw.menh]) + " tại cung " + tv.menh + "." : "Chưa có."]);
    L.push(["Lớp 2. Đại vận", esc(dvB.t), esc(dvT.t)]);
    var vt = null, sao = "";
    if (tv) {
      var v = TV.anVan(tv.raw, y); vt = v;
      var lst = Object.keys(v.sao).filter(function (k) { return k.indexOf("L.") === 0; }).map(function (k) { return k + " ở " + tv.cung[v.sao[k]].ten; });
      sao = lst.join("; ");
    }
    L.push(["Lớp 3. Lưu niên, tiểu vận, Lưu Thái Tuế",
      "Năm <b>" + CAN[can] + " " + CHI[chi] + "</b>: Can " + CAN[can] + " là " + esc(th) + " (" + HANH[hanhCan] + ", " + (diemHanh(hanhCan, T) >= 1 ? "hợp Hỉ Dụng" : diemHanh(hanhCan, T) < 0 ? "thuộc Kỵ" : "trung tính") + "), Chi " + CHI[chi] + " (" + HANH[hanhChi] + ", " + (diemHanh(hanhChi, T) >= 1 ? "hợp Hỉ Dụng" : diemHanh(hanhChi, T) < 0 ? "thuộc Kỵ" : "trung tính") + "). Với nguyên cục: " + esc(tt.join("; ") || "không đáng kể") + "." + (dv ? " Với đại vận " + CAN[dv.can] + " " + CHI[dv.chi] + ": " + esc(voiDV.join("; ") || "không xung hợp đáng kể") + "." : ""),
      vt ? "Tiểu vận cung <b>" + tv.cung[vt.cungTieuVan].ten + "</b> (" + moTaDiem(diemCung(tv, vt.cungTieuVan), tv.cung[vt.cungTieuVan].ten) + "); Lưu Thái Tuế cung <b>" + tv.cung[vt.cungLuuThaiTue].ten + "</b>." : "Chưa có Tử Vi."]);
    L.push(["Lớp 4. Sao lưu", "Bát Tự xét sao lưu qua hình, xung, hợp, hại ở lớp 3.", esc(sao || "Chưa có.")]);
    var k = ketLuan(Math.round((dvB.d + diemHanh(hanhCan, T)) / 2), tv ? dvT.d : 0);
    if (tv) k = chinhTheoMat(k, namTheoMat(kq, tp, y));
    var chot = "Năm " + y + " (" + CAN[can] + " " + CHI[chi] + "): " + k[1] + " Bát Tự: can năm là " + th + (tt.length ? ", " + tt[0] : "") + ".";
    if (vt) {
      var lh = Object.keys(vt.sao).filter(function (x) { return x.indexOf("L.Hóa") === 0; }).map(function (x) { return x.slice(2) + " ở " + tv.cung[vt.sao[x]].ten; });
      chot += " Tử Vi: Lưu Thái Tuế ở cung " + tv.cung[vt.cungLuuThaiTue].ten + (lh.length ? "; Lưu Tứ Hóa: " + lh.join(", ") : "") + ".";
    }
    return '<p class="ht-ket"><b>' + esc(k[0]) + ".</b> " + esc(chot) + '</p><details class="ht-cc"><summary>Xem căn cứ năm ' + y + "</summary>" + bang(["Lớp", "Bát Tự", "Tử Vi"], L) + "</details>";
  }

  // Cảnh báo giờ sinh đặt ngay đầu kết quả (dùng chung bộ luật với trang Tử Vi).
  function canhDau(kq) {
    var HB = window.TV && TV.hopBan, i = kq.inp;
    if (!HB || !HB.canhBaoGio) return "";
    var ds = HB.canhBaoGio({ y: i.y, m: i.m, d: i.d, h: i.h, mi: i.mi, cx: true, kd: +i.kinhDo || 0, kg: !!i.khongGio }, "Lá số này");
    return ds.length ? '<div class="ht-canh ht-canh-dau"><b>⚠ Dữ liệu giờ sinh cần để ý</b>' + ul(ds.map(function (x) { return esc(x.chu); })) + "</div>" : "";
  }

  function trang(kq, tp, namXem) {
    var cach = { thay: truongThay(kq.bt), tb: truongPhuUc(kq.bt) };
    var canh = kq.kiem.filter(function (k) { return k.tt !== "ok"; }).map(function (k) { return k.ten.replace(/^\d+\. /, ""); });
    var dau = '<p class="ht-luu-y"><b>Cách đọc:</b> phần Tử Vi và phần Bát Tự lấy từ bài giảng; <b>cách ghép hai hệ</b> (mức đồng thuận, bù trừ, mâu thuẫn, trọng số, điểm cung) là cách tính của ứng dụng, chưa có trong bài giảng nào, nên chỉ dùng để gợi ý đối chiếu. </p><p class="ht-luu-y">Đây là luận để đối chiếu, không phải sự thật đã định; việc sức khỏe, pháp lý, tài chính hãy hỏi người có chuyên môn.' + (canh.length ? " Cần kiểm tra lại: " + esc(canh.join(", ")) + " (xem phần căn cứ)." : "") + "</p>";
    var can = '<details class="ht-cancu" id="ht-cancu"><summary>Xem căn cứ tính toán</summary>' + buoc0(kq) + buoc1(kq) + buoc2(kq, tp, cach) + buoc3(kq) + "</details>";
    return { html: canhDau(kq) + dau + buoc4(kq, tp, cach) + buoc5(kq, tp, cach, namXem) + can, cach: cach, maTran: maTran(kq, tp, cach) };
  }

  window.HT = { tinh: tinh, trang: trang, truongThay: truongThay, truongPhuUc: truongPhuUc, ketLuan: ketLuan, ketLuanChung: ketLuanChung, diemCung: diemCung, quanHeTru: quanHeTru, mocDoiVan: mocDoiVan, namTheoMat: namTheoMat, doChacDT: doChacDT, chinhTheoMat: chinhTheoMat };
})();
