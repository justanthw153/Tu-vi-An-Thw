/* Giao diện hợp bàn trong khối #so-sanh. Chỉ vẽ; phần tính ở tinh.js. */
(function (TV) {
  var HB = TV.hopBan, KHOA = "ml.hopban", cuoi = null;
  var NHAN = { tamhop: "Đối chiếu cung (Tam Hợp)", phi: "Phi Tinh (ngoài bài giảng)", baigiang: "Bài giảng", ungdung: "Ứng dụng ghép" };
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function ul(a) { return "<ul>" + a.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>"; }
  function nhan(n) { return '<span class="hb-nhan">' + NHAN[n] + "</span>"; }
  function doc(k, mac) { try { return JSON.parse(localStorage.getItem(k)) || mac; } catch (e) { return mac; } }

  // Cảnh báo giới hạn của dữ liệu giờ sinh.
  function canhBaoGio(x, ten) {
    var ra = [];
    if (!x) return ra;
    if (x.h === 23) ra.push(ten + " sinh giờ Tý muộn (23h): đổi tùy chọn giờ Tý ở Nâng cao thì ngày âm, và cả lá số, có thể khác.");
    else if (x.cx && ((x.h % 2 === 1 && x.mi <= 10) || (x.h % 2 === 0 && x.mi >= 50))) ra.push(ten + " sinh sát ranh giới đổi canh giờ: nên đối chiếu thêm lá số của canh bên cạnh.");
    else if (!x.cx) ra.push(ten + " chỉ nhập canh giờ, chưa có phút.");
    return ra;
  }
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
    var kq = HB.tinh(A.la, B.la, loai, A.ten, B.ten), ten = [A.ten, B.ten];
    var k = "hb|" + [A.la, B.la].map(function (l) { return l.amLich.y + "." + l.amLich.m + "." + l.amLich.d + "." + l.gio; }).join("~") + "~" + loai;
    var bao = canhBaoGio(A.hs, A.ten).concat(canhBaoGio(B.hs, B.ten));
    if (songSinh(A.hs, B.hs)) bao.push("Hai lá số trùng ngày và giờ sinh: cổ pháp không có cách tách thống nhất cho song sinh cùng giới; khác giới chỉ khác chiều đại vận.");
    var phi = function (ds) { return ds.map(function (t) { return the(t, k); }).join(""); };
    var goc = TV.soHai(A.la, B.la, A.ten, B.ten).concat(TV.boSung.hai(A.la, B.la, A.ten, B.ten));
    var moSan = document.body.classList.contains("co-ban") ? "" : " open";
    o.innerHTML = '<div class="hb-bao-cao"><h4>' + esc(A.ten) + " và " + esc(B.ten) + " · " + esc(kq.nhom.ten) + "</h4><p><i>" + esc(kq.nhom.hoi) + "</i></p>" +
      (bao.length ? '<div class="hb-canh">' + ul(bao) + "</div>" : "") +
      "<p><small>Cung nên đọc cho nhóm này: " + esc(kq.nhom.xet.join(", ")) + ". Đây là gợi ý để hiểu nhau, không phải điều đã định.</small></p>" +
      kq.cheo.map(function (t) { return the(t, k); }).join("") + khoiNet(kq, ten) +
      '<article class="hb-the"><h5>Góc nhìn chung</h5>' + goc.map(function (g) { return "<h6>" + esc(g.nhan) + "</h6>" + ul(g.y); }).join("") + "</article>" +
      '<details class="hb-sau"' + moSan + "><summary>Phi Tinh hai chiều: " + esc(A.ten) + " → " + esc(B.ten) + " và ngược lại</summary>" + phi(kq.phiAB) + phi(kq.phiBA) + "</details>" +
      '<details class="hb-sau"' + moSan + "><summary>Dòng Tứ Hóa trong từng lá số</summary>" + khoiLien(kq.xuyenLien[0], kq.tuHoa[0], A.ten) + khoiLien(kq.xuyenLien[1], kq.tuHoa[1], B.ten) + "</details>" +
      '<p><button type="button" class="nut-phu" id="hb-in">In báo cáo hợp bàn</button></p></div>';
    cuoi = [A, B];
    try { localStorage.setItem(KHOA, JSON.stringify({ loai: loai })); } catch (e) { }
  }

  function chuanBi() {
    var s = $("ss-loai");
    if (!s || s.options.length) return;
    s.innerHTML = HB.NHOM.map(function (n) { return '<option value="' + n.id + '">' + esc(n.ten) + "</option>"; }).join("");
    s.value = doc(KHOA, {}).loai || HB.NHOM[0].id;
    var moTa = function () { var n = HB.NHOM.filter(function (x) { return x.id === s.value; })[0]; $("ss-ai").textContent = "Dành cho: " + n.ai + "."; };
    s.addEventListener("change", function () { moTa(); if (cuoi) ve(cuoi[0], cuoi[1]); });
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
