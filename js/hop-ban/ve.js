/* Giao diện hợp bàn trong khối #so-sanh. Chỉ vẽ; phần tính ở tinh.js. */
(function (TV) {
  var HB = TV.hopBan, KHOA = "ml.hopban", cuoi = null;
  var NHAN = { tamhop: "Đối chiếu cung (Tam Hợp)", phi: "Phi Tinh (ngoài bài giảng)", baigiang: "Bài giảng", ungdung: "Ứng dụng ghép", batu: "Tử Bình · ứng dụng ghép" };
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function ul(a) { return "<ul>" + a.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>"; }
  function nhan(n) { return n ? '<span class="hb-nhan">' + NHAN[n] + "</span>" : ""; }
  function doc(k, mac) { try { return JSON.parse(localStorage.getItem(k)) || mac; } catch (e) { return mac; } }

  function songSinh(x, y) {
    return x && y && x.y === y.y && x.m === y.m && x.d === y.d && Math.floor((x.h + 1) / 2) === Math.floor((y.h + 1) / 2);
  }

  function the(t, khoaCap) {
    var k = khoaCap + "#" + t.id, v = doc("tuvi.phanhoi", {})[k];
    var nut = function (gt, chu) { return '<button type="button" data-v="' + gt + '" aria-pressed="' + (v === gt) + '">' + chu + "</button>"; };
    return '<article class="hb-the' + (t.canLuuY ? " hb-luu-y" : "") + '"><h5>' + esc(t.tieuDe) + " " + nhan(t.nguon) + "</h5>" + ul(t.y) +
      (t.goiY.length ? '<p class="hb-goi"><b>Cách gỡ:</b> ' + t.goiY.map(esc).join(" ") + "</p>" : "") +
      '<p class="hb-ph" data-k="' + esc(k) + '">' + nut("dung", "Đúng") + nut("sai", "Chưa đúng") + "</p></article>";
  }

  // Bảng bốn hóa của một chiều; diễn giải từng nguồn để gấp bên dưới.
  function bangPhi(ds, tu, den, khoaCap) {
    var o = function (h) {
      if (!h) return "<td>–</td>";
      return "<td" + (h.cat ? ' class="hb-cat"' : h.xau ? ' class="hb-xau"' : "") + "><b>" + esc(h.cung) + "</b><small>" + esc(h.sao) + "</small></td>";
    };
    return '<article class="hb-the"><h5>' + esc(tu) + " → " + esc(den) + " " + nhan("phi") + '</h5><div class="hb-cuon"><table class="hb-phi"><tr><th>Nguồn</th><th>Lộc</th><th>Quyền</th><th>Khoa</th><th>Kỵ</th></tr>' +
      ds.map(function (t) { return "<tr><th>" + esc(t.nguonTen) + "</th>" + t.o.map(o).join("") + "</tr>"; }).join("") + "</table></div>" +
      "<p><small>Ô trong bảng là cung của " + esc(den) + " nhận sao. Xanh: điểm thuận. Đỏ: Kỵ vào chỗ cần để ý.</small></p>" +
      '<details><summary>Diễn giải và cách gỡ</summary>' + ds.map(function (t) { return the(t, khoaCap); }).join("") + "</details></article>";
  }

  // Hai Tứ Trụ đặt cạnh nhau; lỗi ở phần này không được làm mất phần Tử Vi.
  function khoiBatTu(A, B, ten, khoaCap) {
    if (!HB.batTu || !window.BT || !window.MLStore) return "";
    try {
      var kq = HB.batTu(MLStore.sangBatTu(A.hs), MLStore.sangBatTu(B.hs), ten[0], ten[1]);
      return '<p><small>Cách định Dụng Thần: Tử Bình (phù ức, điều hầu). Cách khác có thể cho kết luận ngược. Đây không phải chấm điểm.</small></p>' + ul(kq.tru) + kq.the.map(function (t) { return the(t, khoaCap); }).join("");
    } catch (e) { console.error(e); return "<p>Chưa đối chiếu được Bát Tự cho cặp này.</p>"; }
  }

  function khoiNet(kq, ten) {
    return '<article class="hb-the"><h5>Năm nét tính cách trong quan hệ ' + nhan("baigiang") + '</h5><div class="hb-cuon"><table><tr><th>Nét</th><th>' + esc(ten[0]) + "</th><th>" + esc(ten[1]) + "</th></tr>" +
      kq.net[0].map(function (n, i) {
        var o = function (x) { return x.co.length ? esc(x.co.join(", ")) : "–"; };
        return "<tr><td>" + n.ten + "</td><td>" + o(n) + "</td><td>" + o(kq.net[1][i]) + "</td></tr>";
      }).join("") + "</table></div><p><small>Xét sao ở Mệnh và Thân. Dấu – là chưa thấy sao được gắn với nét đó, không có nghĩa là người ấy không có.</small></p></article>";
  }

  function khoiLien(x, t, ten) {
    var hoa = TV.hopBan.HOA;
    var y = x.chuoi.map(function (c) { return c.loai + ": từ cung " + c.tu + " sang cung " + c.den + (c.loai.slice(-2) === "Kỵ" ? " (xung " + c.xung + ")" : "") + "."; })
      .concat(x.giao)
      .concat(x.phuThe.map(function (h) { return "Phu Thê (can " + x.can + ") phi " + hoa[h.hoa].ten + " (" + h.sao + ") vào " + h.cung + "."; }))
      .concat(t.map(function (h) { return "Tự hóa " + hoa[h.hoa].ten.slice(4) + " tại " + h.cung + " (" + h.sao + ")" + (h.hoa === 3 ? ": Kỵ xuất, chuyện ở cung này khó giữ lâu." : "."); }));
    return '<article class="hb-the"><h5>Xuyến liên và tự hóa của ' + esc(ten) + " " + nhan("phi") + "</h5>" + ul(y) + "</article>";
  }

  // A, B: { la, ten, hs: bản ghi giờ sinh }
  function ve(A, B) {
    var o = $("ss-kq"), loai = $("ss-loai").value;
    var vai = $("hb-vai-o").hidden ? "" : $("hb-vai").value;
    var kq = HB.tinh(A.la, B.la, loai, A.ten, B.ten, vai), ten = [kq.tenA, kq.tenB];
    var k = "hb|" + [A.la, B.la].map(function (l) { return l.amLich.y + "." + l.amLich.m + "." + l.amLich.d + "." + l.gio; }).join("~") + "~" + loai + (vai ? "~" + vai : "");
    var bao = HB.canhBaoGio(A.hs, A.ten).concat(HB.canhBaoGio(B.hs, B.ten)).map(function (x) { return x.chu; });
    if (songSinh(A.hs, B.hs)) bao.push("Hai lá số trùng ngày và giờ sinh: cổ pháp không có cách tách thống nhất cho song sinh cùng giới; khác giới chỉ khác chiều đại vận.");
    var goc = TV.soHai(A.la, B.la, A.ten, B.ten).concat(TV.boSung.hai(A.la, B.la, A.ten, B.ten));
    var gap = function (ten, noiDung) { return '<details class="hb-sau"><summary>' + ten + "</summary>" + noiDung + "</details>"; };
    var nay = new Date(), namAm = window.BT && BT.lich ? BT.lich.solar2Lunar(nay.getDate(), nay.getMonth() + 1, nay.getFullYear(), 7) : null;
    var hd = HB.hoiDap(kq, A.la, B.la, A.ten, B.ten, loai, vai, namAm && namAm.y).map(function (t) { return the(t, k); }).join("");
    o.innerHTML = '<div class="hb-bao-cao"><h4>' + esc(ten[0]) + " và " + esc(ten[1]) + " · " + esc(kq.nhom.ten) + "</h4>" +
      (bao.length ? '<div class="hb-canh"><b>⚠ Dữ liệu giờ sinh cần để ý</b>' + ul(bao) + "</div>" : "") + '<div class="hb-hoi">' + hd + "</div>" +
      "<p><small>Các câu trả lời là gợi ý ứng dụng ghép từ hai lá số, không phải điều đã định.</small></p>" +
      '<details class="hb-can-cu"><summary>Vì sao nói vậy? Xem căn cứ từ hai lá số</summary>' +
      "<p><small>Cung đọc cho nhóm này: " + esc(kq.nhom.xet.join(", ")) + ".</small></p>" +
      gap("Đối chiếu cung theo vai trò (" + kq.cheo.length + " cặp)", the(HB.cungRoi(A.la, B.la, ten[0], ten[1]), k) + kq.cheo.map(function (t) { return the(t, k); }).join("")) + gap("Năm nét tính cách", khoiNet(kq, ten)) + gap("Bát Tự: hai Tứ Trụ đặt cạnh nhau", khoiBatTu(A, B, ten, k)) +
      gap("Góc nhìn chung", '<article class="hb-the">' + goc.map(function (g) { return "<h6>" + esc(g.nhan) + "</h6>" + ul(g.y); }).join("") + (TV.haiMenhCuc ? "<h6>Mệnh và Cục của hai người</h6>" + ul(TV.haiMenhCuc(A.la, B.la, A.ten, B.ten)) : "") + "</article>") +
      "<details class=\"hb-sau\"><summary>Phi Tinh hai chiều: " + esc(A.ten) + " → " + esc(B.ten) + " và ngược lại</summary>" + bangPhi(kq.phiAB, ten[0], ten[1], k) + bangPhi(kq.phiBA, ten[1], ten[0], k) + "</details>" +
      "<details class=\"hb-sau\"><summary>Dòng Tứ Hóa trong từng lá số</summary>" + khoiLien(kq.xuyenLien[0], kq.tuHoa[0], A.ten) + khoiLien(kq.xuyenLien[1], kq.tuHoa[1], B.ten) + "</details></details>" +
      '<p><button type="button" class="nut-phu" id="hb-in">In báo cáo hợp bàn</button></p></div>';
    cuoi = [A, B];
    try { localStorage.setItem(KHOA, JSON.stringify({ loai: loai })); } catch (e) { }
  }

  function chuanBi() {
    var s = $("ss-loai");
    if (!s || s.options.length) return;
    s.innerHTML = HB.NHOM.map(function (n) { return '<option value="' + n.id + '">' + esc(n.ten) + "</option>"; }).join("");
    s.value = doc(KHOA, {}).loai || HB.NHOM[0].id;
    var moTa = function () {
      var n = HB.NHOM.filter(function (x) { return x.id === s.value; })[0];
      $("ss-ai").textContent = "Dành cho: " + n.ai + ".";
      $("hb-vai-o").hidden = !n.vai;
      if (n.vai) $("hb-vai").innerHTML = '<option value="">Ngang hàng, không phân vai</option><option value="tren">' + esc(n.vai.chonTren) + '</option><option value="duoi">' + esc(n.vai.chonDuoi) + "</option>";
    };
    s.addEventListener("change", function () { moTa(); if (cuoi) ve(cuoi[0], cuoi[1]); });
    $("hb-vai").addEventListener("change", function () { if (cuoi) ve(cuoi[0], cuoi[1]); });
    moTa();
  }

  if (typeof document !== "undefined") document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target : null;
    if (!t) return;
    var b = t.closest(".hb-ph button");
    if (b) {
      var kho = doc("tuvi.phanhoi", {}), k = b.parentNode.getAttribute("data-k"), v = b.getAttribute("data-v");
      if (kho[k] === v) delete kho[k]; else kho[k] = v;
      try { localStorage.setItem("tuvi.phanhoi", JSON.stringify(kho)); } catch (x) { /* bỏ qua */ }
      Array.prototype.forEach.call(b.parentNode.children, function (c) { c.setAttribute("aria-pressed", String(kho[k] === c.getAttribute("data-v"))); });
      return;
    }
    if (t.id === "hb-in") {
      var mo = document.querySelectorAll("#ss-kq details:not([open])");
      Array.prototype.forEach.call(mo, function (d) { d.open = true; });
      document.body.classList.add("in-hopban");
      var xong = function () { document.body.classList.remove("in-hopban"); Array.prototype.forEach.call(mo, function (d) { d.open = false; }); window.removeEventListener("afterprint", xong); };
      window.addEventListener("afterprint", xong);
      window.print();
    }
  });

  function xoa() { cuoi = null; var o = $("ss-kq"); if (o) o.textContent = ""; }
  HB.ve = ve; HB.chuanBi = chuanBi; HB.xoa = xoa;
})(window.TV);
