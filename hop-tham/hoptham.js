// Hợp Tham: ghép Bát Tự (BT) và Tử Vi (TV) theo quy trình 5 bước.
// Chỉ gọi hai bộ máy có sẵn; không bịa sao hay số liệu ngoài lá số. Các kết luận thô được ghi rõ là "tín hiệu".
(function () {
  var cs = BT.cs, CAN = cs.CAN, CHI = cs.CHI, HANH = cs.HANH;
  var NHAN_TRU = ["Năm", "Tháng", "Ngày", "Giờ"];
  var CAT = ["Tả Phù", "Hữu Bật", "Văn Xương", "Văn Khúc", "Thiên Khôi", "Thiên Việt"];
  var SAT = ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp"];
  var SANG = { M: 3, V: 2, "Đ": 1, B: 0, H: -1 };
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
    var chiT = bt.tru[1].chi, dong = [11, 0, 1].indexOf(chiT) >= 0, ha = [5, 6, 7].indexOf(chiT) >= 0;
    var pc = bt.nguHanh.pct;
    if (dong && pc[1] < 10) { if (r.hy.indexOf(1) < 0) r.hy.push(1); ghi.push("Sinh mùa đông, Hỏa chỉ khoảng " + Math.round(pc[1]) + "%: điều hầu cần Hỏa."); }
    if (ha && pc[4] < 12) { if (r.hy.indexOf(4) < 0) r.hy.push(4); ghi.push("Sinh mùa hè, Thủy chỉ khoảng " + Math.round(pc[4]) + "%: điều hầu cần Thủy."); }
    if (!dong && !ha) ghi.push("Sinh mùa xuân hoặc thu: không đặt nặng điều hầu.");
    ghi.push("Đây là bản tính đơn giản theo phù ức và điều hầu, chưa xét thông quan và bệnh dược; cần người luận kiểm tra lại.");
    return { id: "tb", ten: "Tử Bình (phù ức, điều hầu)", dung: r.dung, hy: r.hy, ky: r.ky, ghi: ghi };
  }
  function diemHanh(h, tp) { return tp.dung.indexOf(h) >= 0 ? 2 : tp.hy.indexOf(h) >= 0 ? 1 : tp.ky.indexOf(h) >= 0 ? -1 : 0; }
  var tenH = function (ds) { return ds.length ? ds.map(function (h) { return HANH[h]; }).join(", ") : "chưa kết luận"; };
  function xungDot(a, b) { var A = a.dung.concat(a.hy), B = b.dung.concat(b.hy); return A.some(function (h) { return b.ky.indexOf(h) >= 0; }) || B.some(function (h) { return a.ky.indexOf(h) >= 0; }); }

  /* ---------- Tử Vi: điểm cung, tam phương ---------- */
  // Xu hướng lấy từ độ sáng chính tinh; cát, sát tinh chỉ được đếm ra để đọc kèm, không cộng trừ thành điểm.
  function diemCung(c) {
    var s = 0, cat = 0, sat = 0;
    c.sao.forEach(function (x) { var v = SANG[nfc(x.doSang)]; if (v != null) s += v; });
    c.phu.forEach(function (p) { if (CAT.indexOf(p.ten) >= 0) cat++; if (SAT.indexOf(p.ten) >= 0) sat++; });
    return { diem: s, cat: cat, sat: sat, vcd: !c.sao.length };
  }
  function xuHuong(d) { return d >= 3 ? "xu hướng thuận" : d >= 1.5 ? "xu hướng khá thuận" : d > -0.5 ? "xu hướng trung tính" : "xu hướng nhiều thử thách"; }
  function moTaDiem(d) {
    var kem = [];
    if (d.cat) kem.push(d.cat + " cát tinh");
    if (d.sat) kem.push(d.sat + " sát tinh");
    var tin = d.vcd || (d.cat && d.sat) ? "thấp" : "vừa";
    return (d.vcd ? "vô chính diệu, đọc theo đối cung" : xuHuong(d.diem)) + (kem.length ? ", có " + kem.join(" và ") : "") + " (độ tin cậy " + tin + ")";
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
  var khung = function (so, tieu, noi) { return '<section class="ht-buoc" id="b' + so + '"><h2><span>' + so + "</span>" + esc(tieu) + "</h2>" + noi + "</section>"; };
  var ul = function (ds) { ds = ds.filter(Boolean); return ds.length ? "<ul>" + ds.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" : ""; };
  var tag = function (t, c) { return '<span class="ht-nhan ' + (c || "") + '">' + esc(t) + "</span>"; };

  function buoc0(kq) {
    return khung(0, "Chuẩn hóa đầu vào", kq.kiem.map(function (k) {
      return '<div class="ht-kiem ' + k.tt + '"><b>' + (k.tt === "ok" ? "✓ " : "⚠ ") + esc(k.ten) + "</b>" + ul(k.noi.map(esc)) + "</div>";
    }).join(""));
  }

  function buoc1(kq) {
    var bt = kq.bt, tv = kq.tv, nh = cs.CAN_HANH[bt.nhatChu];
    var tru = bt.tru.map(function (t, i) {
      return [NHAN_TRU[i], '<b class="h' + cs.CAN_HANH[t.can] + '">' + CAN[t.can] + "</b> <b class=\"h" + cs.CHI_HANH[t.chi] + '">' + CHI[t.chi] + "</b>", esc(t.napAm), i === 2 ? "Nhật chủ" : esc(cs.THAP_THAN[t.thapThanCan] || ""),
        t.tangCan.map(function (x) { return CAN[x.can]; }).join(", ")];
    });
    var out = '<div class="ht-hai"><div><h3>Bát Tự</h3>' + bang(["Trụ", "Can Chi", "Nạp âm", "Thập thần (can)", "Tàng can"], tru) +
      ul(["Nhật chủ: <b>" + CAN[bt.nhatChu] + " " + HANH[nh] + "</b>, tháng lệnh trạng thái <b>" + esc(bt.vuongSuy.trangThaiLenh) + "</b> (" + (bt.vuongSuy.dacLenh ? "đắc lệnh" : "không đắc lệnh") + ").",
        "Vượng suy: <b>" + esc(bt.vuongSuy.muc) + "</b> (điểm " + bt.vuongSuy.score.toFixed(0) + "), phe ta (Tỷ Kiếp cộng Ấn) khoảng " + Math.round(bt.nhom[0] + bt.nhom[4]) + "%.",
        "Ngũ hành: " + HANH.map(function (h, i) { return h + " " + Math.round(bt.nguHanh.pct[i]) + "%"; }).join(" · ") + "."]) + "</div>";
    if (tv) {
      var c = tv.cung, nhH = tv.banMenh.hanh, cuH = tv.cuc.hanh, ih = HANH.indexOf(cuH), im = HANH.indexOf(nhH);
      var qh = ih === im ? "Cục và Mệnh cùng hành (tỷ hòa)" : m5(ih + 1) === im ? "Cục sinh Mệnh (thuận)" : m5(im + 1) === ih ? "Mệnh sinh Cục (hao)" : m5(ih + 2) === im ? "Cục khắc Mệnh (bất lợi)" : "Mệnh khắc Cục";
      out += '<div><h3>Tử Vi</h3>' + bang(["Mục", "Giá trị"], [["Âm lịch", tv.amLich.d + "/" + tv.amLich.m + (tv.amLich.nhuan ? " nhuận" : "") + "/" + tv.amLich.y], ["Năm sinh", tv.nam.can + " " + tv.nam.chi], ["Giờ", esc(tv.gio)], ["Âm dương", esc(tv.amDuongGioi)],
        ["Bản mệnh", esc(tv.banMenh.ten)], ["Cục", esc(tv.cuc.ten) + " · " + qh], ["Mệnh chủ / Thân chủ", esc(tv.menhChu) + " / " + esc(tv.thanChu)], ["Mệnh cư", "cung " + tv.menh], ["Thân cư", esc(tv.thanCu)]]) + "</div>";
    } else out += "<div><h3>Tử Vi</h3><p>Chưa lập vì thiếu giờ sinh.</p></div>";
    return khung(1, "Dữ liệu nền của hai hệ thống (chưa trộn thuật ngữ)", out + "</div>");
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
    if (xungDot(tb, thay)) n += '<p class="ht-canh">⚠ Hai cách cho kết luận ngược nhau về Hỉ, Kỵ (ví dụ hành này là dụng ở cách này nhưng là kỵ ở cách kia). Theo quy tắc xử lý mâu thuẫn, chưa nên chốt: hãy kiểm tra giờ sinh, tiết khí và đối chiếu biến cố quá khứ. Mọi chỗ ở dưới phụ thuộc Hỉ Dụng Kỵ đều đổi theo lựa chọn của bạn.</p>';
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
      var a = chiSo(tv, p[0]), b = chiSo(tv, p[1]), da = diemCung(tv.cung[a]), db = diemCung(tv.cung[b]), gc = [];
      var chung = { diem: (da.diem + db.diem) / 2, cat: da.cat + db.cat, sat: da.sat + db.sat, vcd: da.vcd && db.vcd };
      if (da.vcd) gc.push(p[0] + " vô chính diệu, mượn chính tinh đối cung");
      if (db.vcd) gc.push(p[1] + " vô chính diệu, mượn chính tinh đối cung");
      return [p[0] + " – " + p[1], "<b>" + p[0] + "</b>: " + esc(saoChinh(tv.cung[a])) + " · " + moTaDiem(da), "<b>" + p[1] + "</b>: " + esc(saoChinh(tv.cung[b])) + " · " + moTaDiem(db), esc(moTaDiem(chung)) + (gc.length ? "; " + esc(gc.join("; ")) : "")];
    })) + '<p class="ht-ghi">"Xu hướng" chỉ lấy từ độ sáng chính tinh; cát, sát tinh được đếm riêng. Đây không phải điểm tốt xấu của cung, cần đọc tổng hòa.</p></div>';
    return khung(3, "Sa bàn chiến thuật qua Tử Vi", n);
  }

  function cungFact(tv, ten) { var i = chiSo(tv, ten), c = tv.cung[i]; return "<b>" + ten + "</b> (" + CHI[i] + "): " + esc(saoChinh(c)) + " · " + moTaDiem(diemCung(c)); }
  function buoc4(kq, tp, cach) {
    var bt = kq.bt, tv = kq.tv, d = tv ? TV.luanTongHop(tv) : null, T = cach[tp];
    var cam = function (x) { return x ? esc(x) : ""; };
    var tx = function (p) { return p && p[0] ? esc(p[0]) : ""; };
    var tvx = function (f) { return tv ? f() : "<p>Chưa có Tử Vi.</p>"; };
    var tru = bt.tru, am = bt.nhom[4], anh = bt.nhom[0];
    // Phần chữ của app Bát Tự đi theo cách thừa, thiếu, nên chỉ lấy khi người xem chủ động chọn cách đó.
    var theoApp = tp === "thay", html = BT.cb.html(bt);
    var lay = function (id) { return theoApp ? trichBT(html, id) : { kq: "", nen: "" }; };
    var nn = lay("nhat-chu"), sn = lay("su-nghiep"), sk = lay("suc-khoe"), hn = lay("hon-nhan"), tt = lay("tom-tat"), ts = trichBT(html, "than-sat");
    var nhat = (BT.tt.can || [])[bt.nhatChu] || {};
    var viecHanh = function (ds, k) { return ds.map(function (h) { return HANH[h] + " (" + String(BT.tt.hanh[h][k] || "").toLowerCase() + ")"; }).join("; "); };
    var nenTheoCach = T.dung.length ? "Ưu tiên hành " + tenH(T.dung.concat(T.hy)) + ", tiết chế hành " + tenH(T.ky) + "." : "Thân gần cân bằng nên chưa chốt hành nên ưu tiên.";
    if (!theoApp) {
      nn = { kq: nhat.kq || "", nen: "" };
      sn = { kq: T.dung.length ? "Môi trường, hoạt động nên ưu tiên theo dụng và hỉ thần: " + viecHanh(T.dung.concat(T.hy), "hoatDong") + "." : "", nen: "" };
      var coQuan = [];
      bt.nguHanh.pct.forEach(function (v, i) { if (v >= 32 || v < 7) coQuan.push(String(BT.tt.hanh[i].coQuan || "").toLowerCase() + " (hành " + HANH[i] + (v >= 32 ? " nhiều" : " ít") + ")"); });
      sk = { kq: coQuan.length ? "Nên để ý thêm: " + coQuan.join("; ") + "." : "Các hành không chênh lệch nhiều.", nen: "Duy trì lối sống điều độ và khám sức khỏe định kỳ." };
      tt = { kq: nenTheoCach, nen: "" };
    }
    var A = [];
    A.push(["1. Nền tảng gốc: xuất thân và tầm vóc",
      ul(["Trụ năm <b>" + tenTru(tru[0]) + "</b>, trụ tháng <b>" + tenTru(tru[1]) + "</b> (nạp âm " + esc(tru[0].napAm) + ", " + esc(tru[1].napAm) + ").", "Ấn tinh khoảng " + Math.round(am) + "%, Tỷ Kiếp khoảng " + Math.round(anh) + "%: " + (am < 12 ? "nguồn nâng đỡ từ Ấn mỏng, thiên về tự lực" : am > 25 ? "Ấn dày, nhiều nâng đỡ nhưng dễ ỷ lại" : "Ấn vừa phải") + ". " + tag("tín hiệu thô")]),
      tvx(function () { return ul([cungFact(tv, "Phụ Mẫu"), cungFact(tv, "Phúc Đức"), cungFact(tv, "Điền Trạch")]); })]);
    A.push(["2. Tính cách và tâm lý",
      ul([cam(nn.kq), nn.nen && "Nên: " + cam(nn.nen), "Bề ngoài (Thiên Can) lấy theo can của bốn trụ: " + noi(tru.map(function (t) { return CAN[t.can]; })) + "; ẩn bên trong (Địa Chi): " + noi(tru.map(function (t) { return CHI[t.chi]; })) + "."]),
      tvx(function () { return ul([tx(d.menhThan[0]), tx(d.bo.la), cungFact(tv, "Mệnh"), cungFact(tv, "Thiên Di"), cungFact(tv, "Phúc Đức")]); })]);
    A.push(["3. Nghề nghiệp phù hợp",
      ul([cam(sn.kq), sn.nen && "Nên: " + cam(sn.nen), "Hỉ Dụng theo cách đang chọn: dụng " + tenH(T.dung) + ", hỉ " + tenH(T.hy) + " (chọn lĩnh vực, môi trường)."]),
      tvx(function () { return ul([cungFact(tv, "Quan Lộc"), cungFact(tv, "Tài Bạch"), "Thân cư " + esc(tv.thanCu) + " (chọn chức năng thực thi, hợp hậu trường hay bề nổi)."]); })]);
    A.push(["4. Sinh hoạt và dưỡng sinh (chỉ để tham khảo lối sống, không thay y khoa)",
      ul([cam(sk.kq), sk.nen && cam(sk.nen)]),
      tvx(function () { return ul([cungFact(tv, "Tật Ách"), cungFact(tv, "Phúc Đức"), tx(d.deY[0])]); })]);
    A.push(["5. Các mối quan hệ",
      ul([cam(hn.kq), "Bốn trụ theo Tân Chủ: năm, tháng là bên ngoài; ngày, giờ là bên trong. Tương tác trong lá số: " + noi(bt.tuongTac.slice(0, 4).map(function (t) { return (LOAI[t.q.loai] || t.q.loai) + " giữa trụ " + NHAN_TRU[t.a] + " và trụ " + NHAN_TRU[t.b]; })) + "."]),
      tvx(function () { return ul([cungFact(tv, "Phu Thê"), cungFact(tv, "Quan Lộc"), cungFact(tv, "Huynh Đệ"), cungFact(tv, "Nô Bộc"), tx(d.nhanHoa[0])]); })]);
    A.push(["6. Cơ hội và rủi ro cố hữu",
      ul(["Thần sát thuận lợi: " + esc(noi(lietKe(ts.raw || "", "Sao thuận lợi", 5)) || "không rõ") + ".", "Thần sát cần để ý: " + esc(noi(lietKe(ts.raw || "", "Sao cần để ý", 5)) || "không rõ") + "."]),
      tvx(function () { var th = tuHoa(tv, tv.raw.can); return ul(["Tứ Hóa năm sinh: " + th.map(function (x) { return x.hoa + " " + x.sao + (x.cung == null ? "" : " (" + tv.cung[x.cung].ten + ")"); }).join("; ") + ".", tx(d.diemTua[0])]); })]);
    A.push(["7. Lời khuyên tổng hợp",
      ul([nn.nen && cam(nn.nen), cam(tt.kq)]),
      tvx(function () { return ul(["Thân cư " + esc(tv.thanCu) + ": nửa đời sau tâm tính dồn về phía này, hãy chủ động điều chỉnh.", tx(d.goiY)]); })]);
    var h = A.map(function (a) { return '<div class="ht-the"><h3>' + esc(a[0]) + '</h3><div class="ht-hai"><div><b>Bát Tự</b>' + a[1] + "</div><div><b>Tử Vi</b>" + a[2] + "</div></div></div>"; }).join("");
    return khung(4, "Hợp tham bảy phương diện bản mệnh", (theoApp && xungDot(cach.tb, cach.thay) ? '<p class="ht-canh">⚠ Các câu Bát Tự dưới đây theo cách thừa, thiếu và đang ngược với Tử Bình ở ít nhất một hành.</p>' : "") + h);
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
    var s = diemCung(c).diem + (hoa.some(function (x) { return /Lộc/.test(x); }) ? 1 : 0) + (hoa.some(function (x) { return /Kỵ/.test(x); }) ? -1 : 0);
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

  function buoc5(kq, tp, cach, namXem) {
    var bt = kq.bt, tv = kq.tv, T = cach[tp], nowY = new Date().getFullYear();
    var dv0 = bt.daiVan.ds[0].namBatDau, hang = [];
    for (var s = dv0; s < dv0 + 90; s += 5) {
      if (s + 4 < nowY - 5 || s > nowY + 24) continue;
      var m = s + 2, b = tinHieuBT(bt, m, T), t = tv ? tinHieuTV(tv, m) : { t: "Chưa có Tử Vi", d: 0 }, k = ketLuan(b.d, t.d);
      hang.push(['<b>' + s + " đến " + (s + 4) + "</b>" + (nowY >= s && nowY <= s + 4 ? " " + tag("hiện tại", "ok") : ""), esc(b.t), esc(t.t), "<b>" + esc(k[0]) + "</b><br>" + esc(k[1])]);
    }
    var n = '<div class="ht-the"><h3>Bảng chồng lớp theo giai đoạn năm dương lịch</h3>' + bang(["Giai đoạn năm", "Tín hiệu Bát Tự (chiến lược)", "Tín hiệu Tử Vi (chiến thuật)", "Kết luận hợp tham và hành động"], hang) +
      '<p class="ht-ghi">Đại vận Bát Tự bắt đầu năm ' + dv0 + " (khởi vận " + Math.floor(bt.daiVan.tuoiKhoi) + " tuổi " + Math.round((bt.daiVan.tuoiKhoi % 1) * 12) + " tháng), đại vận Tử Vi tính theo Cục; hai nhịp không trùng nên mỗi môn được tách riêng rồi mới đặt cạnh nhau. Chia nửa: Bát Tự nửa đầu lực Thiên Can, nửa sau lực Địa Chi; Tử Vi nửa đầu nghiêng Bắc Đẩu, nửa sau nghiêng Nam Đẩu (theo quy trình bạn cung cấp). Tín hiệu và kết luận là điểm thô để tham khảo.</p></div>";
    n += '<div class="ht-the"><h3>Xem một năm cụ thể</h3><div class="ht-nam"><button type="button" data-nam="-1" aria-label="Năm trước">‹</button><input id="ht-nam" type="number" value="' + namXem + '" min="' + dv0 + '" max="2100"><button type="button" data-nam="1" aria-label="Năm sau">›</button></div>' + nam4(kq, T, namXem) + "</div>";
    return khung(5, "Đồng bộ trục vận hạn lên năm dương lịch", n);
  }

  function nam4(kq, T, y) {
    var bt = kq.bt, tv = kq.tv, can = cs.mod(y - 4, 10), chi = cs.mod(y - 4, 12), L = [];
    var th = cs.THAP_THAN[cs.thapThan(bt.nhatChu, can)], hanhCan = cs.CAN_HANH[can], hanhChi = cs.CHI_HANH[chi];
    var tt = BT.ls.tuongTacVoiLaSo(bt, can, chi).slice(0, 8).map(function (t) { return (t.tang === "can" ? "Can " : "Chi ") + (LOAI[t.q.loai] || t.q.loai) + " với trụ " + NHAN_TRU[t.b]; });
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
      "Năm <b>" + CAN[can] + " " + CHI[chi] + "</b>: Can " + CAN[can] + " là " + esc(th) + " (" + HANH[hanhCan] + ", " + (diemHanh(hanhCan, T) >= 1 ? "hợp Hỉ Dụng" : diemHanh(hanhCan, T) < 0 ? "thuộc Kỵ" : "trung tính") + "), Chi " + CHI[chi] + " (" + HANH[hanhChi] + ", " + (diemHanh(hanhChi, T) >= 1 ? "hợp Hỉ Dụng" : diemHanh(hanhChi, T) < 0 ? "thuộc Kỵ" : "trung tính") + "). Hình, xung, hợp, hại với lá số: " + esc(tt.join("; ") || "không đáng kể") + ".",
      vt ? "Tiểu vận cung <b>" + tv.cung[vt.cungTieuVan].ten + "</b> (" + moTaDiem(diemCung(tv.cung[vt.cungTieuVan])) + "); Lưu Thái Tuế cung <b>" + tv.cung[vt.cungLuuThaiTue].ten + "</b>." : "Chưa có Tử Vi."]);
    L.push(["Lớp 4. Sao lưu", "Bát Tự xét sao lưu qua hình, xung, hợp, hại ở lớp 3.", esc(sao || "Chưa có.")]);
    var k = ketLuan(Math.round((dvB.d + diemHanh(hanhCan, T)) / 2), tv ? dvT.d : 0);
    return bang(["Lớp", "Bát Tự", "Tử Vi"], L) + '<p class="ht-ket"><b>' + esc(k[0]) + ":</b> " + esc(k[1]) + "</p>";
  }

  function trang(kq, tp, namXem) {
    var cach = { thay: truongThay(kq.bt), tb: truongPhuUc(kq.bt) };
    return { html: buoc0(kq) + buoc1(kq) + buoc2(kq, tp, cach) + buoc3(kq) + buoc4(kq, tp, cach) + buoc5(kq, tp, cach, namXem), cach: cach };
  }

  window.HT = { tinh: tinh, trang: trang, truongThay: truongThay, truongPhuUc: truongPhuUc, ketLuan: ketLuan };
})();
