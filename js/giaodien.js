<<<<<<< HEAD
// Giao diện lá số. Không chứa quy tắc an sao; mọi số liệu lấy từ ansao.js, phutinh.js, vanhan.js.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var CHI = TV.CHI;
  // Vị trí cung trên lưới 4 x 4 theo chỉ số chi: [hàng, cột], lá số truyền thống
  var VI_TRI = { 5: [1, 1], 6: [1, 2], 7: [1, 3], 8: [1, 4], 4: [2, 1], 9: [2, 4], 3: [3, 1], 10: [3, 4], 2: [4, 1], 1: [4, 2], 0: [4, 3], 11: [4, 4] };
  var CAT = ["Thiên Khôi", "Thiên Việt", "Tả Phù", "Hữu Bật", "Văn Xương", "Văn Khúc", "Lộc Tồn", "Thiên Mã"];
  var SAT = ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp"];
  var HOA = { "Hóa Lộc": ["Lộc", "loc"], "Hóa Quyền": ["Quyền", "quyen"], "Hóa Khoa": ["Khoa", "khoa"], "Hóa Kỵ": ["Kỵ", "ky"] };
  var MUC_SANG = { M: 5, V: 4, "Đ": 3, B: 2, H: 1 };
  var TEN_SANG = { M: "miếu", V: "vượng", "Đ": "đắc", B: "bình", H: "hãm" };
  var GIO = [
    ["0", "Tý sớm · 0h đến 1h"], ["1", "Sửu · 1h đến 3h"], ["3", "Dần · 3h đến 5h"], ["5", "Mão · 5h đến 7h"],
    ["7", "Thìn · 7h đến 9h"], ["9", "Tỵ · 9h đến 11h"], ["11", "Ngọ · 11h đến 13h"], ["13", "Mùi · 13h đến 15h"],
    ["15", "Thân · 15h đến 17h"], ["17", "Dậu · 17h đến 19h"], ["19", "Tuất · 19h đến 21h"], ["21", "Hợi · 21h đến 23h"],
    ["23", "Tý muộn · 23h đến 24h"]
  ];
  var LUU_KHOA = "tuvi.thongtin", KHOA_CHE_DO = "tuvi.chedo";

  var trangThai = { la: null, van: null, chon: null, nangCao: false, ten: "", namXem: new Date().getFullYear(), moCung: { "luan-menh": true } };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function docKho(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function ghiKho(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  function m12(x) { return ((x % 12) + 12) % 12; }

  function nenHienTai() { return "light"; }
  function datNen(n, ghi) {
    document.documentElement.setAttribute("data-theme", "light");
  }

  // Bầu trời: sao và vài đường chòm sao trên lưới tọa độ, vẽ một lần
  function veBauTroi() {
    var c = $("bautroi"); if (!c) return; var g = c.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2), w = window.innerWidth, h = window.innerHeight;
    c.width = w * dpr; c.height = h * dpr; g.scale(dpr, dpr);
    var sang = nenHienTai() === "light";
    g.fillStyle = sang ? "#f2ead9" : "#0b0e18"; g.fillRect(0, 0, w, h);
    var vang = g.createRadialGradient(w * .78, -80, 0, w * .78, -80, Math.max(w, h) * .8);
    vang.addColorStop(0, sang ? "rgba(255,250,235,.85)" : "rgba(90,84,120,.20)");
    vang.addColorStop(1, sang ? "rgba(242,234,217,0)" : "rgba(11,14,24,0)");
    g.fillStyle = vang; g.fillRect(0, 0, w, h);
    g.strokeStyle = sang ? "rgba(90,70,35,.07)" : "rgba(120,130,170,.045)"; g.lineWidth = 1; g.beginPath();
    for (var x = 0; x < w; x += 64) { g.moveTo(x + .5, 0); g.lineTo(x + .5, h); }
    for (var y = 0; y < h; y += 64) { g.moveTo(0, y + .5); g.lineTo(w, y + .5); }
    g.stroke();
    var s = 20260; var r = function () { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    var so = Math.round(w * h / 9000), diem = [];
    for (var i = 0; i < so; i++) {
      var p = { x: r() * w, y: r() * h, r: r() * r() * 1.5 + .25, a: r() * .6 + .15 };
      diem.push(p);
      g.fillStyle = sang ? "rgba(90,66,28," + p.a * .55 + ")" : "rgba(232,226,208," + p.a + ")";
      g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.3); g.fill();
    }
    g.strokeStyle = sang ? "rgba(127,90,10,.13)" : "rgba(212,180,120,.10)"; g.beginPath();
    for (var j = 0; j + 1 < diem.length; j += 17) {
      var a = diem[j], b = diem[j + 1];
      if (Math.hypot(a.x - b.x, a.y - b.y) < 240) { g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); }
    }
    g.stroke();
  }

  // Phiếu nhập
  function dienGio() {
    var am = docLich() === "am";
    var cu = $("gio").value;
    $("gio").innerHTML = '<option value="">Chọn giờ sinh</option>' + GIO.filter(function (g) {
      return !(am && g[0] === "23");
    }).map(function (g) {
      return '<option value="' + g[0] + '">' + esc(am && g[0] === "0" ? "Tý · 23h đến 1h" : g[1]) + "</option>";
    }).join("");
    if (cu && !(am && cu === "23")) $("gio").value = cu;
  }
  function docLich() { return document.querySelector('input[name=lich]:checked').value; }
  function docGioi() { return document.querySelector('input[name=gioi]:checked').value; }
  function baoLoi(s) { var e = $("loi"); e.textContent = s || ""; e.hidden = !s; }

  function ngayHopLe(d, m, y) {
    var t = new Date(Date.UTC(y, m - 1, d));
    return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d;
  }

  function docPhieu() {
    var d = +$("ngay").value, m = +$("thang").value, y = +$("nam").value, gioVal = $("gio").value;
    if (!d || !m || !y) return { loi: "Vui lòng nhập đủ ngày, tháng, năm sinh." };
    if (y < 1900 || y > 2100) return { loi: "Năm sinh cần trong khoảng 1900 đến 2100." };
    if (gioVal === "") return { loi: "Vui lòng chọn giờ sinh." };
    var h = +gioVal, gioi = docGioi();
    if (docLich() === "duong") {
      if (!ngayHopLe(d, m, y)) return { loi: "Ngày dương lịch này không có thật." };
      return { input: { duong: { y: y, m: m, d: d, h: h }, gioiTinh: gioi }, duong: [d, m, y] };
    }
    var nhuan = $("nhuan").checked;
    if (m > 12 || d > 30) return { loi: "Ngày âm lịch này không có thật." };
    var s = BT.lich.lunar2Solar(d, m, y, nhuan ? 1 : 0, 7);
    if (!s) return { loi: "Năm " + y + " không có tháng " + m + " nhuận." };
    var kt = BT.lich.solar2Lunar(s.d, s.m, s.y, 7);
    if (kt.d !== d || kt.m !== m) return { loi: "Tháng âm này không có ngày " + d + "." };
    return { input: { am: { y: y, m: m, d: d, nhuan: nhuan }, gio: TV.chiGio(h), gioiTinh: gioi }, duong: [s.d, s.m, s.y] };
  }

  // Lớp sao
  function lopSao(t) { return t.indexOf("L.") === 0 || t.indexOf("ĐV.") === 0 ? "luu" : CAT.indexOf(t) >= 0 ? "cat" : SAT.indexOf(t) >= 0 ? "sat" : ""; }
  function laHoa(t) { return !!HOA[t]; }

  // Tứ Hóa gốc gắn vào sao nào trong cung
  function hoaCua(tenSao) {
    var kq = "", can = trangThai.la.raw.can;
    TV.TU_HOA[can].forEach(function (s, i) {
      if (s === tenSao) {
        var ten = ["Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Hóa Kỵ"][i];
        kq += '<i class="h ' + HOA[ten][1] + '">' + HOA[ten][0] + "</i>";
      }
    });
    return kq;
  }

  function saoLuuTai(i) {
    var v = trangThai.van, out = [];
    if (!v) return out;
    Object.keys(v.sao).forEach(function (k) { if (v.sao[k] === i) out.push(k); });
    return out;
  }

  function phuHienThi(c) {
    return c.phu.filter(function (s) {
      if (laHoa(s.ten)) return false;
      return trangThai.nangCao || CAT.indexOf(s.ten) >= 0 || SAT.indexOf(s.ten) >= 0;
    });
  }

  function veO(i) {
    var c = trangThai.la.cung[i], v = trangThai.van;
    var chinh = c.sao.length ? c.sao.map(function (s) {
      var hh = TV.hanhSao ? TV.hanhSao(s.ten) : (TV.HANH_SAO || {})[s.ten];
      return '<span class="t ' + (hh ? "hh-" + hh : "hh-x") + '">' + esc(s.ten) + '<em class="sang s-' + esc(s.doSang) + '">' + esc(s.doSang) + "</em>" + hoaCua(s.ten) + "</span>";
    }).join("") : '<span class="vcd">Vô chính diệu</span>';
    // Phụ tinh chia hai cột như tuvi.cohoc.net: sao tốt bên trái, sao xấu bên phải; chữ tô theo ngũ hành.
    var sp = function (s) {
      var hh = TV.hanhSao ? TV.hanhSao(s.ten) : "";
      return '<span class="' + lopSao(s.ten) + (hh ? " mau-" + hh : "") + '">' + esc(s.ten) + (s.doSang ? '<em class="sang-nho">' + esc(s.doSang) + "</em>" : "") + hoaCua(s.ten) + "</span>";
    };
    var phuDs = phuHienThi(c), xau = function (s) { return TV.saoXau ? TV.saoXau(s.ten) : SAT.indexOf(s.ten) >= 0; };
    var phu = '<div class="phu-t">' + phuDs.filter(function (s) { return !xau(s); }).map(sp).join("") + '</div><div class="phu-x">' + phuDs.filter(xau).map(sp).join("") + "</div>";
    if (trangThai.nangCao) {
      var lu = saoLuuTai(i).filter(function (k) { return k.indexOf("L.") === 0; }).map(function (k) { return '<span class="luu">' + esc(k) + "</span>"; }).join("");
      if (lu) phu += '<div class="phu-luu">' + lu + "</div>";
    }
    var the = "";
    if (v) {
      if (i === v.cungDaiVan && !v.chuaVaoDaiVan) the += '<span class="the-van">Đại vận</span>';
      if (i === v.cungTieuVan) the += '<span class="the-van tv">Tiểu vận</span>';
      if (i === v.luuNien) the += '<span class="the-van ln">Lưu niên</span>';
    }
    var cuoi = '<span>' + c.daiVan + "</span>" + the;
    if (c.tuan) cuoi += '<span class="tt">Tuần</span>';
    if (c.triet) cuoi += '<span class="tt">Triệt</span>';
    if (trangThai.nangCao) cuoi += "<span>" + esc(c.truongSinh) + "</span>";
    var dau = esc(c.ten) + (c.laThan ? '<span class="dau-son">Thân</span>' : "");
    var nhan = c.ten + ", " + c.can + " " + c.chi + (c.sao.length ? ", " + c.sao.map(function (s) { return s.ten; }).join(", ") : ", vô chính diệu");
    return '<button type="button" class="o" data-i="' + i + '" aria-label="' + esc(nhan) + '"' +
      ' style="grid-row:' + VI_TRI[i][0] + ";grid-column:" + VI_TRI[i][1] + '">' +
      '<div class="o-dau"><span class="o-ten">' + dau + '</span><span class="o-chi">' + esc(c.can + " " + c.chi) + "</span></div>" +
      '<div class="chinh">' + chinh + "</div><div class=\"phu\">" + phu + '</div><div class="o-cuoi">' + cuoi + "</div></button>";
  }

  // Tâm bàn: mặt thiên bàn đánh dấu 12 chi, vị trí Mệnh, Thân, Tử Vi
  function veTam() {
    var l = trangThai.la, r = l.raw;
    var ky = "";
    for (var i = 0; i < 60; i++) {
      var a = i * 6 * Math.PI / 180, dai = i % 5 === 0 ? 7 : 3;
      ky += '<line x1="' + (100 + 95 * Math.sin(a)).toFixed(1) + '" y1="' + (100 - 95 * Math.cos(a)).toFixed(1) + '" x2="' +
        (100 + (95 - dai) * Math.sin(a)).toFixed(1) + '" y2="' + (100 - (95 - dai) * Math.cos(a)).toFixed(1) + '"/>';
    }
    var goc = function (idx) { return idx * 30 * Math.PI / 180; };
    var diem = function (idx, rr) { return [100 + rr * Math.sin(goc(idx)), 100 - rr * Math.cos(goc(idx))]; };
    var iMenh = r.menh, tamHop = [iMenh, m12(iMenh + 4), m12(iMenh + 8)].map(function (x) { return diem(x, 66).map(function (n) { return n.toFixed(1); }).join(","); }).join(" ");
    var nhan = CHI.map(function (c, idx) {
      var p = diem(idx, 79);
      return '<text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 2).toFixed(1) + '" text-anchor="middle" font-size="5.2" fill="currentColor" stroke="none">' + c + "</text>";
    }).join("");
    var pm = diem(iMenh, 66), pt = diem(CHI.indexOf(l.than), 56);
    var dia = '<svg class="tam-dia" viewBox="0 0 200 200" aria-hidden="true"><g class="quay" fill="none" stroke="currentColor" stroke-width=".5">' + ky + "</g>" +
      '<g fill="none" stroke="currentColor"><circle cx="100" cy="100" r="96" stroke-width=".7"/><circle cx="100" cy="100" r="86" stroke-width=".3"/><circle cx="100" cy="100" r="66" stroke-width=".3"/>' +
      '<polygon points="' + tamHop + '" stroke-width=".8"/></g>' + nhan +
      '<circle cx="' + pm[0].toFixed(1) + '" cy="' + pm[1].toFixed(1) + '" r="3" fill="currentColor"/><circle cx="' + pt[0].toFixed(1) + '" cy="' + pt[1].toFixed(1) + '" r="2.2" style="fill:var(--son)"/></svg>';
    var am = l.amLich;
    var ds = [
      ["Âm lịch", am.d + "/" + am.m + (am.nhuan ? " nhuận" : "") + "/" + am.y],
      ["Năm", l.nam.can + " " + l.nam.chi],
      ["Giờ", l.gio],
      ["Âm dương", l.amDuongGioi],
      ["Bản mệnh", l.banMenh.ten],
      ["Cục", l.cuc.ten],
      ["Mệnh chủ", l.menhChu],
      ["Thân chủ", l.thanChu],
      ["Thân cư", l.thanCu]
    ];
    var tieuDe = trangThai.ten || "Lá số " + l.nam.can + " " + l.nam.chi;
    return '<div class="tam" style="grid-row:2 / span 2;grid-column:2 / span 2">' + dia +
      '<div class="tam-noi"><p class="tam-ten">' + esc(tieuDe) + '</p><p class="tam-am">Dương lịch ' + esc(trangThai.duong.join("/")) + "</p><dl>" +
      ds.map(function (d) {
        var phu = ["Năm", "Giờ", "Mệnh chủ", "Thân chủ", "Thân cư"].indexOf(d[0]) >= 0 ? ' class="phu-tam"' : "";
        return "<dt" + phu + ">" + esc(d[0]) + "</dt><dd" + (d[0] === "Cục" || d[0] === "Bản mệnh" ? ' class="hl"' : phu) + ">" + esc(d[1]) + "</dd>";
      }).join("") +
      "</dl></div></div>";
  }

  function veLuoi() {
    var html = "";
    for (var i = 0; i < 12; i++) html += veO(i);
    html += veTam() + '<svg id="ve-lien" aria-hidden="true"></svg>';
    $("luoi").innerHTML = html;
    $("luoi").hidden = false; $("chu-giai").hidden = false; $("trong").hidden = true;
    Array.prototype.forEach.call(document.querySelectorAll(".o"), function (o) {
      o.addEventListener("click", function () { chonCung(+o.getAttribute("data-i")); });
    });
  }

  // Đường tam phương tứ chính giữa các cung
  function veLien() {
    var i = trangThai.chon, khung = $("luoi"), svg = $("ve-lien");
    if (i === null || !svg) return;
    var hk = khung.getBoundingClientRect();
    // Neo đường vào mép ô gần tâm bàn nhất, để đường không đè lên chữ trong ô
    var tamX = hk.width / 2, tamY = hk.height / 2;
    var kep = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
    var tam = function (x) {
      var o = khung.querySelector('.o[data-i="' + x + '"]').getBoundingClientRect();
      return [kep(tamX, o.left - hk.left, o.right - hk.left), kep(tamY, o.top - hk.top, o.bottom - hk.top)];
    };
    var a = tam(i), b = tam(m12(i + 4)), c = tam(m12(i + 8)), d = tam(m12(i + 6));
    svg.setAttribute("viewBox", "0 0 " + hk.width + " " + hk.height);
    var duong = function (p, q, s) { return '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" ' + s + "/>"; };
    var vang = 'style="stroke:var(--vang);stroke-opacity:.6;stroke-width:1"';
    svg.innerHTML = duong(a, b, vang) + duong(b, c, vang) + duong(c, a, vang) +
      duong(a, d, 'style="stroke:var(--son);stroke-opacity:.75;stroke-width:1;stroke-dasharray:4 4"') +
      [a, b, c].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.5" style="fill:var(--vang)"/>'; }).join("") +
      '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="2.5" style="fill:var(--son)"/>';
  }

  function chonCung(i) {
    trangThai.chon = i;
    var lien = [m12(i + 4), m12(i + 8), m12(i + 6)];
    Array.prototype.forEach.call(document.querySelectorAll(".o"), function (o) {
      var x = +o.getAttribute("data-i");
      o.classList.toggle("chon-cung", x === i);
      o.classList.toggle("lien", lien.indexOf(x) >= 0);
      o.classList.toggle("xung", x === m12(i + 6));
      o.classList.toggle("mo", x !== i && lien.indexOf(x) < 0);
    });
    veLien();
    veChiTiet(i);
  }

  function veChiTiet(i) {
    var l = trangThai.la, c = l.cung[i], v = trangThai.van;
    var ten = function (x) { return l.cung[x].ten; };
    var thuoc = function (s) {
      var m = MUC_SANG[s] || 0, h = "";
      for (var k = 1; k <= 5; k++) h += "<i" + (k <= m ? ' class="b"' : "") + "></i>";
      return '<span class="thuoc" title="' + esc(TEN_SANG[s] || "") + '">' + h + "<em>" + esc(s) + "</em></span>";
    };
    var chinh = c.sao.length ? c.sao.map(function (s) {
      var hh = TV.hanhSao ? TV.hanhSao(s.ten) : "";
      return '<div class="dong-sao"><span><b class="' + (hh ? "mau-" + hh : "") + '">' + esc(s.ten) + "</b>" + hoaCua(s.ten) + "</span>" + thuoc(s.doSang) + "</div>";
    }).join("") : '<p class="vcd">Cung vô chính diệu</p>';

    var nhomSao = function (ds) {
      return '<div class="nhom-sao">' + ds.map(function (s) {
        var hh = TV.hanhSao ? TV.hanhSao(s.ten) : "";
        return '<span class="' + lopSao(s.ten) + (hh ? " mau-" + hh : "") + '">' + esc(s.ten) + hoaCua(s.ten) + (s.doSang ? " <small>" + esc(s.doSang) + "</small>" : "") + "</span>";
      }).join("") + "</div>";
    };
    var phu = c.phu.filter(function (s) { return !laHoa(s.ten); });
    var cat = phu.filter(function (s) { return CAT.indexOf(s.ten) >= 0; });
    var sat = phu.filter(function (s) { return SAT.indexOf(s.ten) >= 0; });
    var khac = phu.filter(function (s) { return CAT.indexOf(s.ten) < 0 && SAT.indexOf(s.ten) < 0; });

    var tt = TV.ui ? TV.ui.tomTatCung(c.ten, c.laThan && c.ten !== "Mệnh" ? false : true) : { tom: "", nen: "" };
    var chip = function (x, cls) { return '<button type="button" class="lien-chip ' + cls + '" data-chon="' + x + '">' + esc(ten(x)) + " · " + CHI[x] + "</button>"; };
    var html = '<div class="ct"><div class="ct-dau"><div><h3>' + esc(c.ten) + (c.laThan ? '<span class="dau-son">Thân</span>' : "") + "</h3><p>" +
      esc(c.can + " " + c.chi) + " · đại vận " + c.daiVan + " · tiểu hạn " + esc(c.tieuHan) + "</p></div></div>";
    if (tt.tom) html += '<div class="ct-the"><h4><i></i>Tổng quan cung</h4><p class="ct-tom">' + esc(tt.tom) + "</p></div>";
    html += '<div class="ct-the"><h4><i></i>Sao chính</h4>' + chinh + "</div>";
    html += '<div class="ct-the"><h4><i></i>Tương tác</h4><div class="grid gap-2">' +
      '<div class="lien-nhom"><small>Tam hợp</small>' + chip(m12(i + 4), "tam") + chip(m12(i + 8), "tam") + "</div>" +
      '<div class="lien-nhom"><small>Xung chiếu</small>' + chip(m12(i + 6), "xung") + "</div>";
    if (cat.length) html += '<div class="lien-nhom"><small>Hỗ trợ</small></div>' + nhomSao(cat);
    if (sat.length) html += '<div class="lien-nhom"><small>Cần lưu ý</small></div>' + nhomSao(sat);
    if (c.tuan || c.triet) html += '<div class="lien-nhom"><small>Tuần, Triệt</small></div><div class="nhom-sao"><span>' + [c.tuan ? "Tuần" : "", c.triet ? "Triệt" : ""].filter(Boolean).join(", ") + "</span></div>";
    if (!cat.length && !sat.length && !c.tuan && !c.triet) html += '<p class="ct-tom">Chưa có sao hỗ trợ hay sao cần lưu ý nổi bật ở cung này.</p>';
    html += "</div></div>";
    if (trangThai.nangCao) {
      var nc = "";
      if (khac.length) nc += '<div class="lien-nhom"><small>Sao khác</small></div>' + nhomSao(khac);
      nc += '<div class="lien-nhom"><small>Trường sinh</small></div><div class="nhom-sao"><span>' + esc(c.truongSinh) + "</span></div>";
      if (v) {
        var luu = saoLuuTai(i);
        if (luu.length) nc += '<div class="lien-nhom"><small>Sao lưu ' + v.namHan + "</small></div>" + nhomSao(luu.map(function (k) { return { ten: k, doSang: "" }; }));
        nc += '<dl class="so-lieu"><dt>Tên theo đại vận</dt><dd>' + esc(v.tenDaiVan[i]) + "</dd><dt>Tên theo tiểu vận</dt><dd>" + esc(v.tenTieuVan[i]) + "</dd><dt>Nguyệt hạn</dt><dd>tháng " + v.thangTaiCung[i] + "</dd></dl>";
      }
      html += '<div class="ct-the"><h4><i></i>Nâng cao</h4><div class="grid gap-2">' + nc + "</div></div>";
    } else if (v) {
      html += '<div class="ct-the"><h4><i></i>Theo năm xem</h4><dl class="so-lieu"><dt>Nguyệt hạn</dt><dd>tháng ' + v.thangTaiCung[i] + "</dd></dl></div>";
    }
    html += '<div class="ct-the"><h4><i></i>Lời khuyên ngắn</h4>';
    if (tt.nen) html += '<p class="loi-khuyen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg><span>' + esc(tt.nen) + "</span></p>";
    html += '<p class="ghi-luan mt-3"><button type="button" class="nut-xem" data-xem-cung="' + esc(c.ten) + '">Xem luận giải chi tiết ›</button></p></div></div>';
    var ct = $("chi-tiet");
    ct.innerHTML = html; ct.hidden = false;
  }

  function veHan() {
    var l = trangThai.la, v = trangThai.van;
    var t = function (x) { return x === null || x === undefined ? "Chưa vào" : l.cung[x].ten + " · " + CHI[x]; };
    var can = TV.CAN[v.can] + " " + CHI[v.chi];
    var chipH = function (nhan, gt, cls) { return '<span class="han-chip ' + (cls || "") + '"><small>' + nhan + "</small><span>" + esc(gt) + "</span></span>"; };
    $("han").innerHTML = chipH("Năm", can) + chipH("Tuổi âm", String(v.tuoi)) +
      chipH("Đại vận", v.chuaVaoDaiVan ? "Chưa vào" : t(v.cungDaiVan), "nhan-dv") + chipH("Tiểu vận", t(v.cungTieuVan), "nhan-tv") +
      chipH("Lưu niên", t(v.luuNien), "nhan-ln") + chipH("Lưu Thái Tuế", t(v.cungLuuThaiTue));
    $("han-khoi").hidden = false;
    $("nam-xem").value = trangThai.namXem;
  }

  function veBoCuc() {
    var bc = TV.BO_CUC[trangThai.la.boCuc], cauDau = String(bc.noi).split(/(?<=[.!?])\s+/)[0];
    $("bo-cuc").innerHTML = '<p class="bc-loai">' + esc(bc.ten) + '</p><p class="bc-vi">Sao Tử Vi ở cung ' + esc(trangThai.la.boCuc) + '</p><p class="bc-dan">' + esc(bc.danLoi) +
      '</p><p class="bc-noi">' + esc(cauDau) + '</p><p class="bc-ghi">Đây là nét chung của những lá số cùng bố cục. Cần đọc cùng cung Mệnh và các sao đi kèm.</p>';
    $("bo-cuc").hidden = false;
  }

  function cau(x) { return "<p>" + esc(x[0]) + "</p>"; }
  function ds(a) { return "<ul>" + a.map(function (x) { return "<li>" + esc(x[0]) + "</li>"; }).join("") + "</ul>"; }
  function muc(nhan, noiDung) { return '<div class="lm-muc"><h4>' + nhan + "</h4>" + noiDung + "</div>"; }

  function veLuanTat() {
    var d = TV.luanTat(trangThai.la, trangThai.van ? trangThai.van.tuoi : null);
    var moTa = d.vcd ? "vô chính diệu" : d.sao.map(function (s) { return s.ten + " " + (TEN_SANG[s.doSang] || s.doSang); }).join(" · ");
    var h = '<div class="lm-the"><h2 id="t-ltat"><span class="so">VI</span> Cung Tật Ách của bạn</h2>';
    if (d.ghiDau.length) h += '<div class="lm-ghi">' + d.ghiDau.map(cau).join("") + "</div>";
    h += '<article class="lm-sao"><h3>' + (d.cap ? esc(d.cap) : "Tật Ách") + " <small>" + esc(moTa + " · cung " + d.chi) + "</small></h3>";
    if (d.tam) h += '<p class="lm-tam">Bản tạm: sao Tham Lang ở đây gom từ các ghi chú rải rác, bài chuyên về sao này chưa có trong bài giảng.</p>';
    h += '<div class="lm-luoi">' + muc("LÀ GÌ", cau(d.la)) + muc("KẾT QUẢ", ds(d.ketQua)) + muc("VÌ SAO", d.viSao.map(cau).join("")) + muc("NÊN LÀM", ds(d.nenLam)) + "</div>";
    if (d.ghi.length) h += muc("TRONG LÁ SỐ CỦA BẠN", ds(d.ghi));
    if (d.doc) h += muc("NÊN ĐỌC THÊM", ds(d.doc));
    if (trangThai.nangCao && d.nangCao.length) h += muc("NÂNG CAO", ds(d.nangCao));
    h += '<p class="lm-luu">Đây là gợi ý để tự chăm sóc, không phải chẩn đoán. Khi có dấu hiệu bất thường, hãy hỏi bác sĩ.</p>';
    $("luan-tat").innerHTML = h + "</article></div>";
    $("luan-tat").hidden = false;
  }

  function veLuanQuan() {
    var d = TV.luanQuan(trangThai.la);
    var moTa = d.vcd ? "vô chính diệu" : d.sao.map(function (s) { return s.ten + " " + (TEN_SANG[s.doSang] || s.doSang); }).join(" · ");
    var h = '<div class="lm-the"><h2 id="t-lq"><span class="so">VII</span> Cung Quan Lộc của bạn</h2>';
    if (d.ghiDau.length) h += '<div class="lm-ghi">' + d.ghiDau.map(cau).join("") + "</div>";
    h += '<article class="lm-sao"><h3>' + (d.cap ? esc(d.cap) : "Quan Lộc") + " <small>" + esc(moTa + " · cung " + d.chi) + "</small></h3>";
    if (d.tam) h += '<p class="lm-tam">Bản tạm: sao Tham Lang ở đây gom từ các ghi chú rải rác, bài chuyên về sao này chưa có trong bài giảng.</p>';
    h += '<div class="lm-luoi">' + muc("LÀ GÌ", cau(d.la)) + muc("KẾT QUẢ", ds(d.ketQua)) + muc("VÌ SAO", d.viSao.map(cau).join("")) + muc("NÊN LÀM", ds(d.nenLam)) + "</div>";
    if (d.ghi.length) h += muc("TRONG LÁ SỐ CỦA BẠN", ds(d.ghi));
    if (d.doc) h += muc("NÊN ĐỌC THÊM", ds(d.doc));
    if (trangThai.nangCao && d.nangCao.length) h += muc("NÂNG CAO", ds(d.nangCao));
    $("luan-quan").innerHTML = h + "</article></div>";
    $("luan-quan").hidden = false;
  }

  function veLuanTai() {
    var d = TV.luanTai(trangThai.la);
    var moTa = d.vcd ? "vô chính diệu" : d.sao.map(function (s) { return s.ten + " " + (TEN_SANG[s.doSang] || s.doSang); }).join(" · ");
    var h = '<div class="lm-the"><h2 id="t-ltai"><span class="so">VIII</span> Cung Tài Bạch của bạn</h2>';
    if (d.ghiDau.length) h += '<div class="lm-ghi">' + d.ghiDau.map(cau).join("") + "</div>";
    h += '<article class="lm-sao"><h3>' + (d.cap ? esc(d.cap) : "Tài Bạch") + " <small>" + esc(moTa + " · cung " + d.chi) + "</small></h3>";
    if (d.tam) h += '<p class="lm-tam">Bản tạm: sao Tham Lang ở đây gom từ các ghi chú rải rác, bài chuyên về sao này chưa có trong bài giảng.</p>';
    h += '<div class="lm-luoi">' + muc("LÀ GÌ", cau(d.la)) + muc("KẾT QUẢ", ds(d.ketQua)) + muc("VÌ SAO", d.viSao.map(cau).join("")) + muc("NÊN LÀM", ds(d.nenLam)) + "</div>";
    if (d.ghi.length) h += muc("TRONG LÁ SỐ CỦA BẠN", ds(d.ghi));
    if (d.doc) h += muc("NÊN ĐỌC THÊM", ds(d.doc));
    if (trangThai.nangCao && d.nangCao.length) h += muc("NÂNG CAO", ds(d.nangCao));
    $("luan-tai").innerHTML = h + "</article></div>";
    $("luan-tai").hidden = false;
  }

  function veLuanPhu() {
    var d = TV.luanPhu(trangThai.la);
    var moTa = d.vcd ? "vô chính diệu" : d.sao.map(function (s) { return s.ten + " " + (TEN_SANG[s.doSang] || s.doSang); }).join(" · ");
    var h = '<div class="lm-the"><h2 id="t-lphu"><span class="so">IX</span> Cung Phu Thê của bạn</h2>';
    if (d.ghiDau.length) h += '<div class="lm-ghi">' + d.ghiDau.map(cau).join("") + "</div>";
    h += '<article class="lm-sao"><h3>' + (d.cap ? esc(d.cap) : "Phu Thê") + " <small>" + esc(moTa + " · cung " + d.chi) + "</small></h3>";
    h += '<div class="lm-luoi">' + muc("LÀ GÌ", cau(d.la)) + muc("KẾT QUẢ", ds(d.ketQua)) + muc("VÌ SAO", d.viSao.map(cau).join("")) + muc("NÊN LÀM", ds(d.nenLam)) + "</div>";
    if (d.ghi.length) h += muc("TRONG LÁ SỐ CỦA BẠN", ds(d.ghi));
    if (d.doc) h += muc("NÊN ĐỌC THÊM", ds(d.doc));
    if (trangThai.nangCao && d.nangCao.length) h += muc("NÂNG CAO", ds(d.nangCao));
    $("luan-phu").innerHTML = h + "</article></div>";
    $("luan-phu").hidden = false;
  }

  function veCacCung() {
    Object.keys(TV.LUAN_CUNG_DATA).forEach(function (tenCung) {
      var d = TV.luanCung(tenCung, trangThai.la);
      var moTa = d.vcd ? "vô chính diệu" : d.sao.map(function (s) { return s.ten + " " + (TEN_SANG[s.doSang] || s.doSang); }).join(" · ");
      var h = '<div class="lm-the"><h2 id="t-l' + d.id + '"><span class="so">' + d.so + "</span> Cung " + esc(tenCung) + " của bạn</h2>";
      if (d.ghiDau.length) h += '<div class="lm-ghi">' + d.ghiDau.map(cau).join("") + "</div>";
      h += '<article class="lm-sao"><h3>' + (d.cap ? esc(d.cap) : esc(tenCung)) + " <small>" + esc(moTa + " · cung " + d.chi) + "</small></h3>";
      h += '<div class="lm-luoi">' + muc("LÀ GÌ", cau(d.la)) + muc("KẾT QUẢ", ds(d.ketQua)) + muc("VÌ SAO", d.viSao.map(cau).join("")) + muc("NÊN LÀM", ds(d.nenLam)) + "</div>";
      if (d.ghi.length) h += muc("TRONG LÁ SỐ CỦA BẠN", ds(d.ghi));
      if (d.doc) h += muc("NÊN ĐỌC THÊM", ds(d.doc));
      if (trangThai.nangCao && d.nangCao.length) h += muc("NÂNG CAO", ds(d.nangCao));
      var o = $("luan-" + d.id);
      o.innerHTML = h + "</article></div>";
      o.hidden = false;
    });
    veLuanHoa();
    gapCacCung();
  }

  // Tứ Hóa: chỉ hiện ở Nâng cao.
  function veLuanHoa() {
    var o = $("luan-hoa");
    if (!trangThai.nangCao) { o.hidden = true; o.innerHTML = ""; return; }
    var d = TV.luanTuHoa(trangThai.la);
    var h = '<div class="lm-the"><h2 id="t-lhoa"><span class="so">XVII</span> Tứ Hóa của bạn</h2><div class="lm-mo">' + d.mo.map(cau).join("") + "</div>";
    h += '<div class="lm-ghi">' + cau(d.tomCan) + (d.canLuan ? cau(d.canLuan) : "") + "</div>";
    var bonSao = d.hoa.map(function (x) { return x.sao + " " + x.hoa.replace("Hóa ", ""); }).join(" · ");
    h += '<article class="lm-sao"><h3>Năm ' + esc(d.can) + " <small>" + esc(bonSao) + "</small></h3></article>";
    d.hoa.forEach(function (x) {
      var vt = x.cung ? x.sao + (x.doSang ? " " + (TEN_SANG[x.doSang] || x.doSang) : "") + " · cung " + x.cung + " · " + x.chi : x.sao;
      h += '<div class="lm-muc lm-hoa"><h4>' + esc(x.hoa.toUpperCase()) + ' <small>' + esc(vt) + "</small></h4>" + ds(x.dong) + "</div>";
    });
    if (d.cach.length) h += '<div class="lm-muc lm-hoa"><h4>CÁCH VÀ GỢI Ý</h4>' + ds(d.cach) + "</div>";
    o.innerHTML = h + "</div>";
    o.hidden = false;
  }

  // Mỗi cung là một mục bấm mở. Chuyển nút thật sang details để giữ các sự kiện đã gắn bên trong.
  function moTaSao(c) {
    return c.sao.length ? c.sao.map(function (s) { return s.ten + " " + (TEN_SANG[s.doSang] || s.doSang); }).join(", ") : "vô chính diệu";
  }
  function veLuanTong() {
    var d = TV.luanTongHop(trangThai.la), b = d.bo, g = d.thienThoi;
    var h = '<div class="lm-the"><h2 id="t-ltong"><span class="so">✦</span> Tổng hợp lá số</h2><div class="lm-ghi">' + cau(d.tom) + "</div>";
    h += '<article class="lm-sao"><h3>' + (b.ten ? "Bộ " + esc(b.ten) : "Bộ sao") + " <small>" + esc(g.ten + " · bản mệnh " + trangThai.la.banMenh.ten) + "</small></h3>";
    if (b.ten) {
      h += '<div class="lm-luoi">' + muc("KIỂU NGƯỜI", cau(b.la)) + muc("THẾ MẠNH", cau(b.manh)) + muc("DỄ VƯỚNG", cau(b.vuong)) + muc("NÊN LÀM", cau(b.nen)) + "</div>";
      h += muc("HÌNH MẪU", ds([b.mau, d.phaCach]));
    } else h += cau(b.la);
    h += muc("MỆNH VÀ THÂN", ds(d.menhThan));
    if (d.theTamHop) h += muc("THẾ TAM HỢP CỦA MỆNH", ds(d.theTamHop));
    h += '<div class="lm-luoi lm-cach">' + muc("THẾ ĐỨNG · " + esc(g.ten.toUpperCase()), ds(g.loi.concat(g.nen))) +
      muc("SỨC KHỎE, ĐẤT DỤNG VÕ", ds(d.diaLoi)) + muc("HÒA HỢP VỚI NGƯỜI VÀ VỚI MÌNH", ds(d.nhanHoa)) + (d.vong ? muc("NHỊP PHÁT TRIỂN", cau(d.vong)) : "") + "</div>";
    h += '<div class="lm-luoi lm-cach">' + muc("ĐIỂM TỰA", ds(d.diemTua)) + muc("ĐIỀU CẦN ĐỂ Ý", ds(d.deY)) + "</div>";
    h += muc("NÊN ĐỌC TIẾP", '<ul class="lm-doc">' + d.doc.map(function (x) { return '<li><a href="#' + esc(x.id) + '">Cung ' + esc(x.ten) + "</a>: " + esc(x.ly) + "</li>"; }).join("") + "</ul>");
    if (trangThai.nangCao && d.nangCao.length) h += muc("NÂNG CAO", ds(d.nangCao));
    h += '<p class="lm-luu">' + esc(d.goiY[0]) + "</p>";
    $("luan-tong").innerHTML = h + "</article></div>";
    $("luan-tong").hidden = false;
  }
  function veLuanVan() {
    var l = trangThai.la, v = TV.luanVan(l, trangThai.van), o = $("luan-van");
    var tieuDe = '<h2 id="t-lvan"><span class="so">✦</span> Vận hạn năm ' + esc(v.nam) + "</h2>";
    if (v.truocSinh) {
      o.innerHTML = '<div class="lm-the">' + tieuDe + '<article class="lm-sao"><h3>Năm ' + esc(v.can) + " <small>trước năm sinh · chưa có vận</small></h3></article></div>";
      o.hidden = false;
      return;
    }
    var h = '<div class="lm-the">' + tieuDe + '<div class="lm-mo">' + v.mo.map(cau).join("") + '</div><div class="lm-ghi">' + cau(v.tom) + "</div>";
    if (v.daiVan) {
      var d = v.daiVan;
      h += '<article class="lm-sao"><h3>Đại vận ' + esc(d.ten) + " <small>" + esc(moTaSao(l.cung[d.i]) + " · cung " + d.chi + " · " + d.tuTuoi + " đến " + d.denTuoi + " tuổi · " + d.tuNam + " đến " + d.denNam) + "</small></h3>";
      h += '<div class="lm-luoi">' + muc("ĐIỀU DỄ GẶP", ds(d.dong)) + muc("THẾ CỦA GIAI ĐOẠN", ds([d.thienThoi.loi, d.thienThoi.nen, v.khongNhomXau])) +
        muc("SỨC KHỎE, ĐẤT DỤNG VÕ", ds(d.diaLoi)) + muc("HÒA HỢP VỚI NGƯỜI VÀ VỚI MÌNH", ds(d.nhanHoa)) + "</div>";
      if (d.tua && d.tua.length) h += muc("ĐIỂM TỰA TRONG VẬN", ds(d.tua));
      if (d.ghi.length) h += muc("NÊN CHUẨN BỊ", ds(d.ghi));
      h += "</article>";
    }
    var t = v.tieuVan, cT = l.cung[l.cung.map(function (c) { return c.ten; }).indexOf(t.ten)];
    h += '<article class="lm-sao"><h3>Tiểu vận ' + esc(t.ten) + " <small>" + esc(moTaSao(cT) + " · cung " + t.chi + " · diễn biến của năm") + "</small></h3>" + ds([t.cau].concat(t.them)) + "</article>";
    if (v.luuNien !== undefined) {
      var n = v.luuNien;
      h += '<article class="lm-sao"><h3>Lưu niên ' + esc(n.ten) + " <small>" + esc(moTaSao(l.cung[n.i]) + " · cung " + n.chi + " · kết quả của năm") + "</small></h3>";
      h += '<div class="lm-luoi">' + muc("KHI RA QUYẾT ĐỊNH", ds([n.ketQua].concat(n.dong))) + muc("ĐẶT TRONG ĐẠI VẬN", ds(n.boiCanh)) +
        muc("THẾ CỦA NĂM", ds([n.thienThoi.loi, n.thienThoi.nen])) + muc("SỨC KHỎE VÀ HÒA HỢP", ds(n.diaLoi.concat(n.nhanHoa))) + "</div>";
      if (n.tua && n.tua.length) h += muc("ĐIỂM TỰA TRONG NĂM", ds(n.tua));
      if (n.anToan && n.anToan.length) h += muc("NÊN CHUẨN BỊ", ds(n.anToan));
      h += "</article>";
      if (v.trung.length) h += '<div class="lm-ghi">' + v.trung.map(cau).join("") + "</div>";
      if (v.songSat && v.songSat.length) h += '<div class="lm-ghi">' + v.songSat.map(cau).join("") + "</div>";
    }
    h += '<article class="lm-sao"><h3>Nguyệt hạn <small>tháng âm lịch · năm ' + esc(v.can) + "</small></h3>" + cau(v.thangMo) + '<ol class="lm-thang">' + v.thang.map(function (m) {
      return '<li class="' + esc(m.loai) + '"><b>THÁNG ' + m.thang + "</b>" + esc(m.cung) + "<span>" + esc(m.sao.join(", ") || "vô chính diệu") + "</span><em>" + esc(m.nhan) + "</em></li>";
    }).join("") + "</ol>";
    if (trangThai.nangCao) {
      if (v.saoLuu) h += muc("SAO LƯU CỦA NĂM", ds(v.saoLuu));
      if (v.namTrung) h += muc("NĂM ĐỂ LẠI DẤU ẤN", cau(v.namTrung));
      if (v.nangCao.length) h += muc("DẤU HIỆU TRONG VẬN", ds(v.nangCao));
    }
    h += '<p class="lm-luu">Đây là gợi ý để chuẩn bị, không phải lời phán. Khi có dấu hiệu bất thường về sức khỏe, hãy hỏi bác sĩ. Quyết định tài chính nên dựa trên thông tin thực tế.</p>';
    o.innerHTML = h + "</article></div>";
    o.hidden = false;
  }
  function dsMucLuan() {
    return ["luan-tong", "luan-van", "luan-menh", "luan-than", "luan-tat", "luan-quan", "luan-tai", "luan-phu"].concat(
      Object.keys(TV.LUAN_CUNG_DATA).map(function (t) { return "luan-" + TV.LUAN_CUNG_DATA[t].id; }), ["luan-hoa"]);
  }
  function gapCacCung() {
    return; // giao diện mới: tab và ngăn kéo thay cho mục gấp
    dsMucLuan().forEach(function (id) {
      var mo = $(id), the = mo.querySelector(".lm-the");
      if (!the || the.parentNode.tagName === "DETAILS") return;
      var h2 = the.querySelector("h2"), h3 = the.querySelector(".lm-sao h3");
      var nho = h3 ? h3.querySelector("small") : null;
      var tom = h3 ? (nho && /·|vô chính/.test(nho.textContent) ? nho.textContent : h3.textContent) : "";
      var d = document.createElement("details");
      d.className = "lm-gap";
      d.open = !!trangThai.moCung[id];
      var sum = document.createElement("summary");
      sum.appendChild(h2);
      var ph = document.createElement("span");
      ph.className = "lm-tom";
      ph.textContent = tom.trim();
      sum.appendChild(ph);
      var than = document.createElement("div");
      than.className = "lm-gap-than";
      while (the.firstChild) than.appendChild(the.firstChild);
      d.appendChild(sum);
      d.appendChild(than);
      the.appendChild(d);
      d.addEventListener("toggle", function () { trangThai.moCung[id] = d.open; });
    });
  }
  // Đường dẫn trong khung chi tiết: mở đúng cung rồi cuộn tới.
  function moMucLuan(id) {
    if (TV.ui) { TV.ui.moMuc(id); return; }
    var d = $(id) && $(id).querySelector("details.lm-gap");
    if (!d) return;
    d.open = true;
    trangThai.moCung[id] = true;
    $(id).scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function veLuanThan() {
    var d = TV.luanThan(trangThai.la);
    var h = '<div class="lm-the"><h2 id="t-lt"><span class="so">V</span> Cung Thân của bạn</h2><div class="lm-mo">' + d.chung.map(cau).join("") + "</div>" +
      '<article class="lm-sao"><h3>Thân cư ' + esc(d.ten) + '</h3><div class="lm-luoi">' +
      muc("LÀ GÌ", cau(d.la)) + muc("KẾT QUẢ", ds(d.ketQua)) + muc("VÌ SAO", cau(d.viSao)) + muc("NÊN LÀM", ds(d.nenLam)) + "</div>";
    if (d.ghi.length) h += muc("TRONG LÁ SỐ CỦA BẠN", ds(d.ghi));
    if (d.cungMenh) h += muc("SAO Ở CUNG THÂN", "<p>Cung Thân trùng cung Mệnh nên các sao giống phần IV ở trên, và càng về sau càng rõ nét.</p>");
    if (d.sao.length) {
      h += muc("SAO Ở CUNG THÂN", "<ul>" + d.sao.map(function (s) {
        return "<li><b>" + esc(s.ten) + "</b> " + (s.doSang ? "<small>" + esc(TEN_SANG[s.doSang] || s.doSang) + "</small>" : "") + ": " + esc(s.t[0]) + "</li>";
      }).join("") + "</ul>");
    }
    if (d.vcd) h += muc("CUNG THÂN VÔ CHÍNH DIỆU", ds(d.vcd));
    if (d.doc.length) h += muc("NÊN ĐỌC THÊM", ds(d.doc));
    if (trangThai.nangCao && d.nangCao.length) h += muc("NÂNG CAO", ds(d.nangCao));
    $("luan-than").innerHTML = h + "</article></div>";
    $("luan-than").hidden = false;
  }

  function veLuanMenh() {
    var kq = TV.luanMenh(trangThai.la, trangThai.van ? trangThai.van.tuoi : null);
    var than = function (d, tieuDe, dauMuc) {
      var h = '<article class="lm-sao">' + tieuDe + '<div class="lm-luoi">' +
        muc("LÀ GÌ", cau(d.la)) + muc("KẾT QUẢ", ds(d.ketQua)) + muc("VÌ SAO", cau(d.viSao)) + muc("NÊN LÀM", ds(d.nenLam)) + "</div>";
      if (dauMuc) h += dauMuc;
      if (d.ghi.length) h += muc("TRONG LÁ SỐ CỦA BẠN", ds(d.ghi));
      if (trangThai.nangCao && d.nangCao.length) h += muc("NÂNG CAO", ds(d.nangCao));
      return h + "</article>";
    };
    var tieuSao = function (s) {
      var t = "<h3>" + esc(s.ten) + (s.doSang ? " <small>" + esc(TEN_SANG[s.doSang] || s.doSang) + "</small>" : "") + "</h3>";
      if (s.tam) t += '<p class="lm-tam">Bản tạm: phần này gom từ các ghi chú rải rác, bài chuyên về sao Tham Lang chưa có trong bài giảng.</p>';
      return t;
    };
    var html = '<div class="lm-the"><h2 id="t-lm"><span class="so">IV</span> Cung Mệnh của bạn</h2><div class="lm-mo">' + kq.chung.map(cau).join("") + "</div>";
    if (kq.ghiChung.length) html += '<div class="lm-ghi">' + kq.ghiChung.map(cau).join("") + "</div>";
    if (kq.cap) {
      var tieuCap = "<h3>" + esc(kq.cap.ten) + " <small>" + esc(kq.sao.map(function (s) { return s.ten + " " + (TEN_SANG[s.doSang] || s.doSang); }).join(" · ")) + "</small></h3>";
      if (kq.cap.thieu) tieuCap += '<p class="lm-tam">Phần này còn ít nguồn: bài giảng mới có vài ý rải rác về cặp sao này, tài liệu riêng chưa có.</p>';
      html += than(kq.cap, tieuCap);
      html += '<details class="lm-rieng"' + (trangThai.moRieng ? " open" : "") + "><summary>Đọc riêng từng sao</summary>" +
        kq.sao.map(function (s) { return than(s, tieuSao(s)); }).join("") + "</details>";
    } else {
      kq.sao.forEach(function (s) { html += than(s, tieuSao(s)); });
    }
    if (kq.vcd) html += than(kq.vcd, "<h3>Mệnh vô chính diệu</h3>", muc("NÊN ĐỌC THÊM", ds(kq.vcd.doc)));
    $("luan-menh").innerHTML = html + "</div>";
    $("luan-menh").hidden = false;
    // Giữ trạng thái mở khi đổi năm xem hoặc đổi Cơ bản, Nâng cao.
    var chiTietRieng = $("luan-menh").querySelector(".lm-rieng");
    if (chiTietRieng) chiTietRieng.addEventListener("toggle", function () { trangThai.moRieng = chiTietRieng.open; });
  }

  function capNhatVan() {
    trangThai.van = TV.anVan(trangThai.la.raw, trangThai.namXem);
    var chon = trangThai.chon;
    veLuoi(); veHan(); veLuanTong(); veLuanVan(); veLuanMenh(); veLuanThan(); veLuanTat(); veLuanQuan(); veLuanTai(); veLuanPhu(); veCacCung();
    chonCung(chon);
    if (TV.ui) TV.ui.sauVe(false);
  }

  function lap() {
    var p = docPhieu();
    if (p.loi) { baoLoi(p.loi); return; }
    baoLoi("");
    trangThai.ten = $("ten").value.trim();
    trangThai.duong = p.duong;
    trangThai.la = TV.anLaSo(p.input);
    trangThai.chon = trangThai.la.raw.menh;
    var namAm = trangThai.la.amLich.y;
    if (trangThai.namXem < namAm) trangThai.namXem = new Date().getFullYear();
    trangThai.van = TV.anVan(trangThai.la.raw, trangThai.namXem);
    trangThai.moCung = { "luan-tong": true };
    veLuoi(); veHan(); veBoCuc(); veLuanTong(); veLuanVan(); veLuanMenh(); veLuanThan(); veLuanTat(); veLuanQuan(); veLuanTai(); veLuanPhu(); veCacCung();
    chonCung(trangThai.chon);
    if (TV.ui) TV.ui.sauVe(true);
    ghiKho(LUU_KHOA, JSON.stringify({
      ten: $("ten").value, lich: docLich(), ngay: $("ngay").value, thang: $("thang").value, nam: $("nam").value,
      nhuan: $("nhuan").checked, gio: $("gio").value, gioi: docGioi()
    }));
  }

  function datCheDo(nc, ve) {
    trangThai.nangCao = nc;
    Array.prototype.forEach.call(document.querySelectorAll("[data-chedo]"), function (b) {
      b.setAttribute("aria-pressed", String((b.getAttribute("data-chedo") === "nangcao") === nc));
    });
    ghiKho(KHOA_CHE_DO, nc ? "nangcao" : "coban");
    if (ve && trangThai.la) capNhatVan();
  }

  function khoiTao() {
    datNen(nenHienTai(), false);
    $("chi-tiet").addEventListener("click", function (e) {
      var ch = e.target.closest && e.target.closest("[data-chon]");
      if (ch) { chonCung(+ch.getAttribute("data-chon")); return; }
      var xem = e.target.closest && e.target.closest("[data-xem-cung]");
      if (xem && TV.ui) { TV.ui.moCung(xem.getAttribute("data-xem-cung")); return; }
      var a = e.target.closest ? e.target.closest('a[href^="#luan-"]') : null;
      if (!a) return;
      e.preventDefault();
      moMucLuan(a.getAttribute("href").slice(1));
    });
    $("luan-tong").addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#luan-"]');
      if (!a) return;
      e.preventDefault();
      moMucLuan(a.getAttribute("href").slice(1));
    });
    dienGio();
    var luu = null;
    try { luu = JSON.parse(docKho(LUU_KHOA) || "null"); } catch (e) { }
    if (luu) {
      $("ten").value = luu.ten || "";
      var r = document.querySelector('input[name=lich][value="' + luu.lich + '"]'); if (r) r.checked = true;
      dienGio();
      $("ngay").value = luu.ngay || ""; $("thang").value = luu.thang || ""; $("nam").value = luu.nam || "";
      $("nhuan").checked = !!luu.nhuan; $("gio").value = luu.gio || "";
      var g = document.querySelector('input[name=gioi][value="' + luu.gioi + '"]'); if (g) g.checked = true;
    }
    document.querySelector(".nhuan").hidden = docLich() !== "am";
    Array.prototype.forEach.call(document.querySelectorAll("input[name=lich]"), function (r) {
      r.addEventListener("change", function () { dienGio(); document.querySelector(".nhuan").hidden = docLich() !== "am"; });
    });
    $("form").addEventListener("submit", function (e) { e.preventDefault(); lap(); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-chedo]"), function (b) {
      b.addEventListener("click", function () { datCheDo(b.getAttribute("data-chedo") === "nangcao", true); });
    });
    datCheDo(docKho(KHOA_CHE_DO) === "nangcao", false);
    var doiNam = function (n) { if (!trangThai.la) return; var y = n; if (!(y >= 1900 && y <= 2200)) return; trangThai.namXem = y; capNhatVan(); };
    $("nam-lui").addEventListener("click", function () { doiNam(trangThai.namXem - 1); });
    $("nam-toi").addEventListener("click", function () { doiNam(trangThai.namXem + 1); });
    $("nam-xem").addEventListener("change", function () { doiNam(+$("nam-xem").value); });
    var hen = null;
    window.addEventListener("resize", function () {
      clearTimeout(hen);
      hen = setTimeout(function () { veBauTroi(); veLien(); }, 120);
    });
  }
  TV.giaoDien = { trangThai: trangThai, chonCung: chonCung, veLien: veLien, CHI: CHI, TEN_SANG: TEN_SANG, MUC_SANG: MUC_SANG, hoaCua: hoaCua, cau: cau, ds: ds };
  khoiTao();
})();
=======
// Giao diện lá số. Không chứa quy tắc an sao; mọi số liệu lấy từ ansao.js, phutinh.js, vanhan.js.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var CHI = TV.CHI;
  // Vị trí cung trên lưới 4 x 4 theo chỉ số chi: [hàng, cột], lá số truyền thống
  var VI_TRI = { 5: [1, 1], 6: [1, 2], 7: [1, 3], 8: [1, 4], 4: [2, 1], 9: [2, 4], 3: [3, 1], 10: [3, 4], 2: [4, 1], 1: [4, 2], 0: [4, 3], 11: [4, 4] };
  var CAT = ["Thiên Khôi", "Thiên Việt", "Tả Phù", "Hữu Bật", "Văn Xương", "Văn Khúc", "Lộc Tồn", "Thiên Mã"];
  var SAT = ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp"];
  var HOA = { "Hóa Lộc": ["Lộc", "loc"], "Hóa Quyền": ["Quyền", "quyen"], "Hóa Khoa": ["Khoa", "khoa"], "Hóa Kỵ": ["Kỵ", "ky"] };
  var MUC_SANG = { M: 5, V: 4, "Đ": 3, B: 2, H: 1 };
  var TEN_SANG = { M: "miếu", V: "vượng", "Đ": "đắc", B: "bình", H: "hãm" };
  var GIO = [
    ["0", "Tý sớm · 0h đến 1h"], ["1", "Sửu · 1h đến 3h"], ["3", "Dần · 3h đến 5h"], ["5", "Mão · 5h đến 7h"],
    ["7", "Thìn · 7h đến 9h"], ["9", "Tỵ · 9h đến 11h"], ["11", "Ngọ · 11h đến 13h"], ["13", "Mùi · 13h đến 15h"],
    ["15", "Thân · 15h đến 17h"], ["17", "Dậu · 17h đến 19h"], ["19", "Tuất · 19h đến 21h"], ["21", "Hợi · 21h đến 23h"],
    ["23", "Tý muộn · 23h đến 24h"]
  ];
  var LUU_KHOA = "tuvi.thongtin", KHOA_CHE_DO = "tuvi.chedo";

  var trangThai = { la: null, van: null, chon: null, nangCao: false, ten: "", namXem: new Date().getFullYear(), moCung: { "luan-menh": true } };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function docKho(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function ghiKho(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  function m12(x) { return ((x % 12) + 12) % 12; }

  function nenHienTai() { return "light"; }
  function datNen(n, ghi) {
    document.documentElement.setAttribute("data-theme", "light");
  }

  // Bầu trời: sao và vài đường chòm sao trên lưới tọa độ, vẽ một lần
  function veBauTroi() {
    var c = $("bautroi"); if (!c) return; var g = c.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2), w = window.innerWidth, h = window.innerHeight;
    c.width = w * dpr; c.height = h * dpr; g.scale(dpr, dpr);
    var sang = nenHienTai() === "light";
    g.fillStyle = sang ? "#f2ead9" : "#0b0e18"; g.fillRect(0, 0, w, h);
    var vang = g.createRadialGradient(w * .78, -80, 0, w * .78, -80, Math.max(w, h) * .8);
    vang.addColorStop(0, sang ? "rgba(255,250,235,.85)" : "rgba(90,84,120,.20)");
    vang.addColorStop(1, sang ? "rgba(242,234,217,0)" : "rgba(11,14,24,0)");
    g.fillStyle = vang; g.fillRect(0, 0, w, h);
    g.strokeStyle = sang ? "rgba(90,70,35,.07)" : "rgba(120,130,170,.045)"; g.lineWidth = 1; g.beginPath();
    for (var x = 0; x < w; x += 64) { g.moveTo(x + .5, 0); g.lineTo(x + .5, h); }
    for (var y = 0; y < h; y += 64) { g.moveTo(0, y + .5); g.lineTo(w, y + .5); }
    g.stroke();
    var s = 20260; var r = function () { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    var so = Math.round(w * h / 9000), diem = [];
    for (var i = 0; i < so; i++) {
      var p = { x: r() * w, y: r() * h, r: r() * r() * 1.5 + .25, a: r() * .6 + .15 };
      diem.push(p);
      g.fillStyle = sang ? "rgba(90,66,28," + p.a * .55 + ")" : "rgba(232,226,208," + p.a + ")";
      g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.3); g.fill();
    }
    g.strokeStyle = sang ? "rgba(127,90,10,.13)" : "rgba(212,180,120,.10)"; g.beginPath();
    for (var j = 0; j + 1 < diem.length; j += 17) {
      var a = diem[j], b = diem[j + 1];
      if (Math.hypot(a.x - b.x, a.y - b.y) < 240) { g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); }
    }
    g.stroke();
  }

  // Phiếu nhập
  function dienGio() {
    var am = docLich() === "am";
    var cu = $("gio").value;
    $("gio").innerHTML = '<option value="">Chọn giờ sinh</option>' + GIO.filter(function (g) {
      return !(am && g[0] === "23");
    }).map(function (g) {
      return '<option value="' + g[0] + '">' + esc(am && g[0] === "0" ? "Tý · 23h đến 1h" : g[1]) + "</option>";
    }).join("");
    if (cu && !(am && cu === "23")) $("gio").value = cu;
  }
  function docLich() { return document.querySelector('input[name=lich]:checked').value; }
  function docGioi() { return document.querySelector('input[name=gioi]:checked').value; }
  function baoLoi(s) { var e = $("loi"); e.textContent = s || ""; e.hidden = !s; }

  function ngayHopLe(d, m, y) {
    var t = new Date(Date.UTC(y, m - 1, d));
    return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d;
  }

  function docPhieu() {
    var d = +$("ngay").value, m = +$("thang").value, y = +$("nam").value, gioVal = $("gio").value;
    if (!d || !m || !y) return { loi: "Vui lòng nhập đủ ngày, tháng, năm sinh." };
    if (y < 1900 || y > 2100) return { loi: "Năm sinh cần trong khoảng 1900 đến 2100." };
    if (gioVal === "") return { loi: "Vui lòng chọn giờ sinh." };
    var h = +gioVal, gioi = docGioi();
    if (docLich() === "duong") {
      if (!ngayHopLe(d, m, y)) return { loi: "Ngày dương lịch này không có thật." };
      return { input: { duong: { y: y, m: m, d: d, h: h }, gioiTinh: gioi }, duong: [d, m, y] };
    }
    var nhuan = $("nhuan").checked;
    if (m > 12 || d > 30) return { loi: "Ngày âm lịch này không có thật." };
    var s = BT.lich.lunar2Solar(d, m, y, nhuan ? 1 : 0, 7);
    if (!s) return { loi: "Năm " + y + " không có tháng " + m + " nhuận." };
    var kt = BT.lich.solar2Lunar(s.d, s.m, s.y, 7);
    if (kt.d !== d || kt.m !== m) return { loi: "Tháng âm này không có ngày " + d + "." };
    return { input: { am: { y: y, m: m, d: d, nhuan: nhuan }, gio: TV.chiGio(h), gioiTinh: gioi }, duong: [s.d, s.m, s.y] };
  }

  // Lớp sao
  function lopSao(t) { return t.indexOf("L.") === 0 || t.indexOf("ĐV.") === 0 ? "luu" : CAT.indexOf(t) >= 0 ? "cat" : SAT.indexOf(t) >= 0 ? "sat" : ""; }
  function laHoa(t) { return !!HOA[t]; }

  // Tứ Hóa gốc gắn vào sao nào trong cung
  function hoaCua(tenSao) {
    var kq = "", can = trangThai.la.raw.can;
    TV.TU_HOA[can].forEach(function (s, i) {
      if (s === tenSao) {
        var ten = ["Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Hóa Kỵ"][i];
        kq += '<i class="h ' + HOA[ten][1] + '">' + HOA[ten][0] + "</i>";
      }
    });
    return kq;
  }

  function saoLuuTai(i) {
    var v = trangThai.van, out = [];
    if (!v) return out;
    Object.keys(v.sao).forEach(function (k) { if (v.sao[k] === i) out.push(k); });
    return out;
  }

  function phuHienThi(c) {
    return c.phu.filter(function (s) {
      if (laHoa(s.ten)) return false;
      return trangThai.nangCao || CAT.indexOf(s.ten) >= 0 || SAT.indexOf(s.ten) >= 0;
    });
  }

  function veO(i) {
    var c = trangThai.la.cung[i], v = trangThai.van;
    var chinh = c.sao.length ? c.sao.map(function (s) {
      var hh = TV.hanhSao ? TV.hanhSao(s.ten) : (TV.HANH_SAO || {})[s.ten];
      return '<span class="t ' + (hh ? "hh-" + hh : "hh-x") + '">' + esc(s.ten) + '<em class="sang s-' + esc(s.doSang) + '">' + esc(s.doSang) + "</em>" + hoaCua(s.ten) + "</span>";
    }).join("") : '<span class="vcd">Vô chính diệu</span>';
    // Phụ tinh chia hai cột như tuvi.cohoc.net: sao tốt bên trái, sao xấu bên phải; chữ tô theo ngũ hành.
    var sp = function (s) {
      var hh = TV.hanhSao ? TV.hanhSao(s.ten) : "";
      return '<span class="' + lopSao(s.ten) + (hh ? " mau-" + hh : "") + '">' + esc(s.ten) + (s.doSang ? '<em class="sang-nho">' + esc(s.doSang) + "</em>" : "") + hoaCua(s.ten) + "</span>";
    };
    var phuDs = phuHienThi(c), xau = function (s) { return TV.saoXau ? TV.saoXau(s.ten) : SAT.indexOf(s.ten) >= 0; };
    var phu = '<div class="phu-t">' + phuDs.filter(function (s) { return !xau(s); }).map(sp).join("") + '</div><div class="phu-x">' + phuDs.filter(xau).map(sp).join("") + "</div>";
    if (trangThai.nangCao) {
      var lu = saoLuuTai(i).filter(function (k) { return k.indexOf("L.") === 0; }).map(function (k) { return '<span class="luu">' + esc(k) + "</span>"; }).join("");
      if (lu) phu += '<div class="phu-luu">' + lu + "</div>";
    }
    var the = "";
    if (v) {
      if (i === v.cungDaiVan && !v.chuaVaoDaiVan) the += '<span class="the-van">Đại vận</span>';
      if (i === v.cungTieuVan) the += '<span class="the-van tv">Tiểu vận</span>';
      if (i === v.luuNien) the += '<span class="the-van ln">Lưu niên</span>';
    }
    var cuoi = '<span>' + c.daiVan + "</span>" + the;
    if (c.tuan) cuoi += '<span class="tt">Tuần</span>';
    if (c.triet) cuoi += '<span class="tt">Triệt</span>';
    if (trangThai.nangCao) cuoi += "<span>" + esc(c.truongSinh) + "</span>";
    var dau = esc(c.ten) + (c.laThan ? '<span class="dau-son">Thân</span>' : "");
    var nhan = c.ten + ", " + c.can + " " + c.chi + (c.sao.length ? ", " + c.sao.map(function (s) { return s.ten; }).join(", ") : ", vô chính diệu");
    return '<button type="button" class="o" data-i="' + i + '" aria-label="' + esc(nhan) + '"' +
      ' style="grid-row:' + VI_TRI[i][0] + ";grid-column:" + VI_TRI[i][1] + '">' +
      '<div class="o-dau"><span class="o-ten">' + dau + '</span><span class="o-chi">' + esc(c.can + " " + c.chi) + "</span></div>" +
      '<div class="chinh">' + chinh + "</div><div class=\"phu\">" + phu + '</div><div class="o-cuoi">' + cuoi + "</div></button>";
  }

  // Tâm bàn: mặt thiên bàn đánh dấu 12 chi, vị trí Mệnh, Thân, Tử Vi
  function veTam() {
    var l = trangThai.la, r = l.raw;
    var ky = "";
    for (var i = 0; i < 60; i++) {
      var a = i * 6 * Math.PI / 180, dai = i % 5 === 0 ? 7 : 3;
      ky += '<line x1="' + (100 + 95 * Math.sin(a)).toFixed(1) + '" y1="' + (100 - 95 * Math.cos(a)).toFixed(1) + '" x2="' +
        (100 + (95 - dai) * Math.sin(a)).toFixed(1) + '" y2="' + (100 - (95 - dai) * Math.cos(a)).toFixed(1) + '"/>';
    }
    var goc = function (idx) { return idx * 30 * Math.PI / 180; };
    var diem = function (idx, rr) { return [100 + rr * Math.sin(goc(idx)), 100 - rr * Math.cos(goc(idx))]; };
    var iMenh = r.menh, tamHop = [iMenh, m12(iMenh + 4), m12(iMenh + 8)].map(function (x) { return diem(x, 66).map(function (n) { return n.toFixed(1); }).join(","); }).join(" ");
    var nhan = CHI.map(function (c, idx) {
      var p = diem(idx, 79);
      return '<text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 2).toFixed(1) + '" text-anchor="middle" font-size="5.2" fill="currentColor" stroke="none">' + c + "</text>";
    }).join("");
    var pm = diem(iMenh, 66), pt = diem(CHI.indexOf(l.than), 56);
    var dia = '<svg class="tam-dia" viewBox="0 0 200 200" aria-hidden="true"><g class="quay" fill="none" stroke="currentColor" stroke-width=".5">' + ky + "</g>" +
      '<g fill="none" stroke="currentColor"><circle cx="100" cy="100" r="96" stroke-width=".7"/><circle cx="100" cy="100" r="86" stroke-width=".3"/><circle cx="100" cy="100" r="66" stroke-width=".3"/>' +
      '<polygon points="' + tamHop + '" stroke-width=".8"/></g>' + nhan +
      '<circle cx="' + pm[0].toFixed(1) + '" cy="' + pm[1].toFixed(1) + '" r="3" fill="currentColor"/><circle cx="' + pt[0].toFixed(1) + '" cy="' + pt[1].toFixed(1) + '" r="2.2" style="fill:var(--son)"/></svg>';
    var am = l.amLich;
    var ds = [
      ["Âm lịch", am.d + "/" + am.m + (am.nhuan ? " nhuận" : "") + "/" + am.y],
      ["Năm", l.nam.can + " " + l.nam.chi],
      ["Giờ", l.gio],
      ["Âm dương", l.amDuongGioi],
      ["Bản mệnh", l.banMenh.ten],
      ["Cục", l.cuc.ten],
      ["Mệnh chủ", l.menhChu],
      ["Thân chủ", l.thanChu],
      ["Thân cư", l.thanCu]
    ];
    var tieuDe = trangThai.ten || "Lá số " + l.nam.can + " " + l.nam.chi;
    return '<div class="tam" style="grid-row:2 / span 2;grid-column:2 / span 2">' + dia +
      '<div class="tam-noi"><p class="tam-ten">' + esc(tieuDe) + '</p><p class="tam-am">Dương lịch ' + esc(trangThai.duong.join("/")) + "</p><dl>" +
      ds.map(function (d) {
        var phu = ["Năm", "Giờ", "Mệnh chủ", "Thân chủ", "Thân cư"].indexOf(d[0]) >= 0 ? ' class="phu-tam"' : "";
        return "<dt" + phu + ">" + esc(d[0]) + "</dt><dd" + (d[0] === "Cục" || d[0] === "Bản mệnh" ? ' class="hl"' : phu) + ">" + esc(d[1]) + "</dd>";
      }).join("") +
      "</dl></div></div>";
  }

  function veLuoi() {
    var html = "";
    for (var i = 0; i < 12; i++) html += veO(i);
    html += veTam() + '<svg id="ve-lien" aria-hidden="true"></svg>';
    $("luoi").innerHTML = html;
    $("luoi").hidden = false; $("chu-giai").hidden = false; $("trong").hidden = true;
    Array.prototype.forEach.call(document.querySelectorAll(".o"), function (o) {
      o.addEventListener("click", function () { chonCung(+o.getAttribute("data-i")); });
    });
  }

  // Đường tam phương tứ chính giữa các cung
  function veLien() {
    var i = trangThai.chon, khung = $("luoi"), svg = $("ve-lien");
    if (i === null || !svg) return;
    var hk = khung.getBoundingClientRect();
    // Neo đường vào mép ô gần tâm bàn nhất, để đường không đè lên chữ trong ô
    var tamX = hk.width / 2, tamY = hk.height / 2;
    var kep = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
    var tam = function (x) {
      var o = khung.querySelector('.o[data-i="' + x + '"]').getBoundingClientRect();
      return [kep(tamX, o.left - hk.left, o.right - hk.left), kep(tamY, o.top - hk.top, o.bottom - hk.top)];
    };
    var a = tam(i), b = tam(m12(i + 4)), c = tam(m12(i + 8)), d = tam(m12(i + 6));
    svg.setAttribute("viewBox", "0 0 " + hk.width + " " + hk.height);
    var duong = function (p, q, s) { return '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" ' + s + "/>"; };
    var vang = 'style="stroke:var(--vang);stroke-opacity:.6;stroke-width:1"';
    svg.innerHTML = duong(a, b, vang) + duong(b, c, vang) + duong(c, a, vang) +
      duong(a, d, 'style="stroke:var(--son);stroke-opacity:.75;stroke-width:1;stroke-dasharray:4 4"') +
      [a, b, c].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.5" style="fill:var(--vang)"/>'; }).join("") +
      '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="2.5" style="fill:var(--son)"/>';
  }

  function chonCung(i) {
    trangThai.chon = i;
    var lien = [m12(i + 4), m12(i + 8), m12(i + 6)];
    Array.prototype.forEach.call(document.querySelectorAll(".o"), function (o) {
      var x = +o.getAttribute("data-i");
      o.classList.toggle("chon-cung", x === i);
      o.classList.toggle("lien", lien.indexOf(x) >= 0);
      o.classList.toggle("xung", x === m12(i + 6));
      o.classList.toggle("mo", x !== i && lien.indexOf(x) < 0);
    });
    veLien();
    veChiTiet(i);
  }

  function veChiTiet(i) {
    var l = trangThai.la, c = l.cung[i], v = trangThai.van;
    var ten = function (x) { return l.cung[x].ten; };
    var thuoc = function (s) {
      var m = MUC_SANG[s] || 0, h = "";
      for (var k = 1; k <= 5; k++) h += "<i" + (k <= m ? ' class="b"' : "") + "></i>";
      return '<span class="thuoc" title="' + esc(TEN_SANG[s] || "") + '">' + h + "<em>" + esc(s) + "</em></span>";
    };
    var chinh = c.sao.length ? c.sao.map(function (s) {
      var hh = TV.hanhSao ? TV.hanhSao(s.ten) : "";
      return '<div class="dong-sao"><span><b class="' + (hh ? "mau-" + hh : "") + '">' + esc(s.ten) + "</b>" + hoaCua(s.ten) + "</span>" + thuoc(s.doSang) + "</div>";
    }).join("") : '<p class="vcd">Cung vô chính diệu</p>';

    var nhomSao = function (ds) {
      return '<div class="nhom-sao">' + ds.map(function (s) {
        var hh = TV.hanhSao ? TV.hanhSao(s.ten) : "";
        return '<span class="' + lopSao(s.ten) + (hh ? " mau-" + hh : "") + '">' + esc(s.ten) + hoaCua(s.ten) + (s.doSang ? " <small>" + esc(s.doSang) + "</small>" : "") + "</span>";
      }).join("") + "</div>";
    };
    var phu = c.phu.filter(function (s) { return !laHoa(s.ten); });
    var cat = phu.filter(function (s) { return CAT.indexOf(s.ten) >= 0; });
    var sat = phu.filter(function (s) { return SAT.indexOf(s.ten) >= 0; });
    var khac = phu.filter(function (s) { return CAT.indexOf(s.ten) < 0 && SAT.indexOf(s.ten) < 0; });

    var tt = TV.ui ? TV.ui.tomTatCung(c.ten, c.laThan && c.ten !== "Mệnh" ? false : true) : { tom: "", nen: "" };
    var chip = function (x, cls) { return '<button type="button" class="lien-chip ' + cls + '" data-chon="' + x + '">' + esc(ten(x)) + " · " + CHI[x] + "</button>"; };
    var html = '<div class="ct"><div class="ct-dau"><div><h3>' + esc(c.ten) + (c.laThan ? '<span class="dau-son">Thân</span>' : "") + "</h3><p>" +
      esc(c.can + " " + c.chi) + " · đại vận " + c.daiVan + " · tiểu hạn " + esc(c.tieuHan) + "</p></div></div>";
    if (tt.tom) html += '<div class="ct-the"><h4><i></i>Tổng quan cung</h4><p class="ct-tom">' + esc(tt.tom) + "</p></div>";
    html += '<div class="ct-the"><h4><i></i>Sao chính</h4>' + chinh + "</div>";
    html += '<div class="ct-the"><h4><i></i>Tương tác</h4><div class="grid gap-2">' +
      '<div class="lien-nhom"><small>Tam hợp</small>' + chip(m12(i + 4), "tam") + chip(m12(i + 8), "tam") + "</div>" +
      '<div class="lien-nhom"><small>Xung chiếu</small>' + chip(m12(i + 6), "xung") + "</div>";
    if (cat.length) html += '<div class="lien-nhom"><small>Hỗ trợ</small></div>' + nhomSao(cat);
    if (sat.length) html += '<div class="lien-nhom"><small>Cần lưu ý</small></div>' + nhomSao(sat);
    if (c.tuan || c.triet) html += '<div class="lien-nhom"><small>Tuần, Triệt</small></div><div class="nhom-sao"><span>' + [c.tuan ? "Tuần" : "", c.triet ? "Triệt" : ""].filter(Boolean).join(", ") + "</span></div>";
    if (!cat.length && !sat.length && !c.tuan && !c.triet) html += '<p class="ct-tom">Chưa có sao hỗ trợ hay sao cần lưu ý nổi bật ở cung này.</p>';
    html += "</div></div>";
    if (trangThai.nangCao) {
      var nc = "";
      if (khac.length) nc += '<div class="lien-nhom"><small>Sao khác</small></div>' + nhomSao(khac);
      nc += '<div class="lien-nhom"><small>Trường sinh</small></div><div class="nhom-sao"><span>' + esc(c.truongSinh) + "</span></div>";
      if (v) {
        var luu = saoLuuTai(i);
        if (luu.length) nc += '<div class="lien-nhom"><small>Sao lưu ' + v.namHan + "</small></div>" + nhomSao(luu.map(function (k) { return { ten: k, doSang: "" }; }));
        nc += '<dl class="so-lieu"><dt>Tên theo đại vận</dt><dd>' + esc(v.tenDaiVan[i]) + "</dd><dt>Tên theo tiểu vận</dt><dd>" + esc(v.tenTieuVan[i]) + "</dd><dt>Nguyệt hạn</dt><dd>tháng " + v.thangTaiCung[i] + "</dd></dl>";
      }
      html += '<div class="ct-the"><h4><i></i>Nâng cao</h4><div class="grid gap-2">' + nc + "</div></div>";
    } else if (v) {
      html += '<div class="ct-the"><h4><i></i>Theo năm xem</h4><dl class="so-lieu"><dt>Nguyệt hạn</dt><dd>tháng ' + v.thangTaiCung[i] + "</dd></dl></div>";
    }
    html += '<div class="ct-the"><h4><i></i>Lời khuyên ngắn</h4>';
    if (tt.nen) html += '<p class="loi-khuyen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg><span>' + esc(tt.nen) + "</span></p>";
    html += '<p class="ghi-luan mt-3"><button type="button" class="nut-xem" data-xem-cung="' + esc(c.ten) + '">Xem luận giải chi tiết ›</button></p></div></div>';
    var ct = $("chi-tiet");
    ct.innerHTML = html; ct.hidden = false;
  }

  function veHan() {
    var l = trangThai.la, v = trangThai.van;
    var t = function (x) { return x === null || x === undefined ? "Chưa vào" : l.cung[x].ten + " · " + CHI[x]; };
    var can = TV.CAN[v.can] + " " + CHI[v.chi];
    var chipH = function (nhan, gt, cls) { return '<span class="han-chip ' + (cls || "") + '"><small>' + nhan + "</small><span>" + esc(gt) + "</span></span>"; };
    $("han").innerHTML = chipH("Năm", can) + chipH("Tuổi âm", String(v.tuoi)) +
      chipH("Đại vận", v.chuaVaoDaiVan ? "Chưa vào" : t(v.cungDaiVan), "nhan-dv") + chipH("Tiểu vận", t(v.cungTieuVan), "nhan-tv") +
      chipH("Lưu niên", t(v.luuNien), "nhan-ln") + chipH("Lưu Thái Tuế", t(v.cungLuuThaiTue));
    $("han-khoi").hidden = false;
    $("nam-xem").value = trangThai.namXem;
  }

  function veBoCuc() {
    var bc = TV.BO_CUC[trangThai.la.boCuc], cauDau = String(bc.noi).split(/(?<=[.!?])\s+/)[0];
    $("bo-cuc").innerHTML = '<p class="bc-loai">' + esc(bc.ten) + '</p><p class="bc-vi">Sao Tử Vi ở cung ' + esc(trangThai.la.boCuc) + '</p><p class="bc-dan">' + esc(bc.danLoi) +
      '</p><p class="bc-noi">' + esc(cauDau) + '</p><p class="bc-ghi">Đây là nét chung của những lá số cùng bố cục. Cần đọc cùng cung Mệnh và các sao đi kèm.</p>';
    $("bo-cuc").hidden = false;
  }

  function cau(x) { return "<p>" + esc(x[0]) + "</p>"; }
  function ds(a) { return "<ul>" + a.map(function (x) { return "<li>" + esc(x[0]) + "</li>"; }).join("") + "</ul>"; }
  function muc(nhan, noiDung) { return '<div class="lm-muc"><h4>' + nhan + "</h4>" + noiDung + "</div>"; }

  function veLuanTat() {
    var d = TV.luanTat(trangThai.la, trangThai.van ? trangThai.van.tuoi : null);
    var moTa = d.vcd ? "vô chính diệu" : d.sao.map(function (s) { return s.ten + " " + (TEN_SANG[s.doSang] || s.doSang); }).join(" · ");
    var h = '<div class="lm-the"><h2 id="t-ltat"><span class="so">VI</span> Cung Tật Ách của bạn</h2>';
    if (d.ghiDau.length) h += '<div class="lm-ghi">' + d.ghiDau.map(cau).join("") + "</div>";
    h += '<article class="lm-sao"><h3>' + (d.cap ? esc(d.cap) : "Tật Ách") + " <small>" + esc(moTa + " · cung " + d.chi) + "</small></h3>";
    if (d.tam) h += '<p class="lm-tam">Bản tạm: sao Tham Lang ở đây gom từ các ghi chú rải rác, bài chuyên về sao này chưa có trong bài giảng.</p>';
    h += '<div class="lm-luoi">' + muc("LÀ GÌ", cau(d.la)) + muc("KẾT QUẢ", ds(d.ketQua)) + muc("VÌ SAO", d.viSao.map(cau).join("")) + muc("NÊN LÀM", ds(d.nenLam)) + "</div>";
    if (d.ghi.length) h += muc("TRONG LÁ SỐ CỦA BẠN", ds(d.ghi));
    if (d.doc) h += muc("NÊN ĐỌC THÊM", ds(d.doc));
    if (trangThai.nangCao && d.nangCao.length) h += muc("NÂNG CAO", ds(d.nangCao));
    h += '<p class="lm-luu">Đây là gợi ý để tự chăm sóc, không phải chẩn đoán. Khi có dấu hiệu bất thường, hãy hỏi bác sĩ.</p>';
    $("luan-tat").innerHTML = h + "</article></div>";
    $("luan-tat").hidden = false;
  }

  function veLuanQuan() {
    var d = TV.luanQuan(trangThai.la);
    var moTa = d.vcd ? "vô chính diệu" : d.sao.map(function (s) { return s.ten + " " + (TEN_SANG[s.doSang] || s.doSang); }).join(" · ");
    var h = '<div class="lm-the"><h2 id="t-lq"><span class="so">VII</span> Cung Quan Lộc của bạn</h2>';
    if (d.ghiDau.length) h += '<div class="lm-ghi">' + d.ghiDau.map(cau).join("") + "</div>";
    h += '<article class="lm-sao"><h3>' + (d.cap ? esc(d.cap) : "Quan Lộc") + " <small>" + esc(moTa + " · cung " + d.chi) + "</small></h3>";
    if (d.tam) h += '<p class="lm-tam">Bản tạm: sao Tham Lang ở đây gom từ các ghi chú rải rác, bài chuyên về sao này chưa có trong bài giảng.</p>';
    h += '<div class="lm-luoi">' + muc("LÀ GÌ", cau(d.la)) + muc("KẾT QUẢ", ds(d.ketQua)) + muc("VÌ SAO", d.viSao.map(cau).join("")) + muc("NÊN LÀM", ds(d.nenLam)) + "</div>";
    if (d.ghi.length) h += muc("TRONG LÁ SỐ CỦA BẠN", ds(d.ghi));
    if (d.doc) h += muc("NÊN ĐỌC THÊM", ds(d.doc));
    if (trangThai.nangCao && d.nangCao.length) h += muc("NÂNG CAO", ds(d.nangCao));
    $("luan-quan").innerHTML = h + "</article></div>";
    $("luan-quan").hidden = false;
  }

  function veLuanTai() {
    var d = TV.luanTai(trangThai.la);
    var moTa = d.vcd ? "vô chính diệu" : d.sao.map(function (s) { return s.ten + " " + (TEN_SANG[s.doSang] || s.doSang); }).join(" · ");
    var h = '<div class="lm-the"><h2 id="t-ltai"><span class="so">VIII</span> Cung Tài Bạch của bạn</h2>';
    if (d.ghiDau.length) h += '<div class="lm-ghi">' + d.ghiDau.map(cau).join("") + "</div>";
    h += '<article class="lm-sao"><h3>' + (d.cap ? esc(d.cap) : "Tài Bạch") + " <small>" + esc(moTa + " · cung " + d.chi) + "</small></h3>";
    if (d.tam) h += '<p class="lm-tam">Bản tạm: sao Tham Lang ở đây gom từ các ghi chú rải rác, bài chuyên về sao này chưa có trong bài giảng.</p>';
    h += '<div class="lm-luoi">' + muc("LÀ GÌ", cau(d.la)) + muc("KẾT QUẢ", ds(d.ketQua)) + muc("VÌ SAO", d.viSao.map(cau).join("")) + muc("NÊN LÀM", ds(d.nenLam)) + "</div>";
    if (d.ghi.length) h += muc("TRONG LÁ SỐ CỦA BẠN", ds(d.ghi));
    if (d.doc) h += muc("NÊN ĐỌC THÊM", ds(d.doc));
    if (trangThai.nangCao && d.nangCao.length) h += muc("NÂNG CAO", ds(d.nangCao));
    $("luan-tai").innerHTML = h + "</article></div>";
    $("luan-tai").hidden = false;
  }

  function veLuanPhu() {
    var d = TV.luanPhu(trangThai.la);
    var moTa = d.vcd ? "vô chính diệu" : d.sao.map(function (s) { return s.ten + " " + (TEN_SANG[s.doSang] || s.doSang); }).join(" · ");
    var h = '<div class="lm-the"><h2 id="t-lphu"><span class="so">IX</span> Cung Phu Thê của bạn</h2>';
    if (d.ghiDau.length) h += '<div class="lm-ghi">' + d.ghiDau.map(cau).join("") + "</div>";
    h += '<article class="lm-sao"><h3>' + (d.cap ? esc(d.cap) : "Phu Thê") + " <small>" + esc(moTa + " · cung " + d.chi) + "</small></h3>";
    h += '<div class="lm-luoi">' + muc("LÀ GÌ", cau(d.la)) + muc("KẾT QUẢ", ds(d.ketQua)) + muc("VÌ SAO", d.viSao.map(cau).join("")) + muc("NÊN LÀM", ds(d.nenLam)) + "</div>";
    if (d.ghi.length) h += muc("TRONG LÁ SỐ CỦA BẠN", ds(d.ghi));
    if (d.doc) h += muc("NÊN ĐỌC THÊM", ds(d.doc));
    if (trangThai.nangCao && d.nangCao.length) h += muc("NÂNG CAO", ds(d.nangCao));
    $("luan-phu").innerHTML = h + "</article></div>";
    $("luan-phu").hidden = false;
  }

  function veCacCung() {
    Object.keys(TV.LUAN_CUNG_DATA).forEach(function (tenCung) {
      var d = TV.luanCung(tenCung, trangThai.la);
      var moTa = d.vcd ? "vô chính diệu" : d.sao.map(function (s) { return s.ten + " " + (TEN_SANG[s.doSang] || s.doSang); }).join(" · ");
      var h = '<div class="lm-the"><h2 id="t-l' + d.id + '"><span class="so">' + d.so + "</span> Cung " + esc(tenCung) + " của bạn</h2>";
      if (d.ghiDau.length) h += '<div class="lm-ghi">' + d.ghiDau.map(cau).join("") + "</div>";
      h += '<article class="lm-sao"><h3>' + (d.cap ? esc(d.cap) : esc(tenCung)) + " <small>" + esc(moTa + " · cung " + d.chi) + "</small></h3>";
      h += '<div class="lm-luoi">' + muc("LÀ GÌ", cau(d.la)) + muc("KẾT QUẢ", ds(d.ketQua)) + muc("VÌ SAO", d.viSao.map(cau).join("")) + muc("NÊN LÀM", ds(d.nenLam)) + "</div>";
      if (d.ghi.length) h += muc("TRONG LÁ SỐ CỦA BẠN", ds(d.ghi));
      if (d.doc) h += muc("NÊN ĐỌC THÊM", ds(d.doc));
      if (trangThai.nangCao && d.nangCao.length) h += muc("NÂNG CAO", ds(d.nangCao));
      var o = $("luan-" + d.id);
      o.innerHTML = h + "</article></div>";
      o.hidden = false;
    });
    veLuanHoa();
    gapCacCung();
  }

  // Tứ Hóa: chỉ hiện ở Nâng cao.
  function veLuanHoa() {
    var o = $("luan-hoa");
    if (!trangThai.nangCao) { o.hidden = true; o.innerHTML = ""; return; }
    var d = TV.luanTuHoa(trangThai.la);
    var h = '<div class="lm-the"><h2 id="t-lhoa"><span class="so">XVII</span> Tứ Hóa của bạn</h2><div class="lm-mo">' + d.mo.map(cau).join("") + "</div>";
    h += '<div class="lm-ghi">' + cau(d.tomCan) + (d.canLuan ? cau(d.canLuan) : "") + "</div>";
    var bonSao = d.hoa.map(function (x) { return x.sao + " " + x.hoa.replace("Hóa ", ""); }).join(" · ");
    h += '<article class="lm-sao"><h3>Năm ' + esc(d.can) + " <small>" + esc(bonSao) + "</small></h3></article>";
    d.hoa.forEach(function (x) {
      var vt = x.cung ? x.sao + (x.doSang ? " " + (TEN_SANG[x.doSang] || x.doSang) : "") + " · cung " + x.cung + " · " + x.chi : x.sao;
      h += '<div class="lm-muc lm-hoa"><h4>' + esc(x.hoa.toUpperCase()) + ' <small>' + esc(vt) + "</small></h4>" + ds(x.dong) + "</div>";
    });
    if (d.cach.length) h += '<div class="lm-muc lm-hoa"><h4>CÁCH VÀ GỢI Ý</h4>' + ds(d.cach) + "</div>";
    o.innerHTML = h + "</div>";
    o.hidden = false;
  }

  // Mỗi cung là một mục bấm mở. Chuyển nút thật sang details để giữ các sự kiện đã gắn bên trong.
  function moTaSao(c) {
    return c.sao.length ? c.sao.map(function (s) { return s.ten + " " + (TEN_SANG[s.doSang] || s.doSang); }).join(", ") : "vô chính diệu";
  }
  function veLuanTong() {
    var d = TV.luanTongHop(trangThai.la), b = d.bo, g = d.thienThoi;
    var h = '<div class="lm-the"><h2 id="t-ltong"><span class="so">✦</span> Tổng hợp lá số</h2><div class="lm-ghi">' + cau(d.tom) + "</div>";
    h += '<article class="lm-sao"><h3>' + (b.ten ? "Bộ " + esc(b.ten) : "Bộ sao") + " <small>" + esc(g.ten + " · bản mệnh " + trangThai.la.banMenh.ten) + "</small></h3>";
    if (b.ten) {
      h += '<div class="lm-luoi">' + muc("KIỂU NGƯỜI", cau(b.la)) + muc("THẾ MẠNH", cau(b.manh)) + muc("DỄ VƯỚNG", cau(b.vuong)) + muc("NÊN LÀM", cau(b.nen)) + "</div>";
      h += muc("HÌNH MẪU", ds([b.mau, d.phaCach]));
    } else h += cau(b.la);
    h += muc("MỆNH VÀ THÂN", ds(d.menhThan));
    if (d.theTamHop) h += muc("THẾ TAM HỢP CỦA MỆNH", ds(d.theTamHop));
    h += '<div class="lm-luoi lm-cach">' + muc("THẾ ĐỨNG · " + esc(g.ten.toUpperCase()), ds(g.loi.concat(g.nen))) +
      muc("SỨC KHỎE, ĐẤT DỤNG VÕ", ds(d.diaLoi)) + muc("HÒA HỢP VỚI NGƯỜI VÀ VỚI MÌNH", ds(d.nhanHoa)) + (d.vong ? muc("NHỊP PHÁT TRIỂN", cau(d.vong)) : "") + "</div>";
    h += '<div class="lm-luoi lm-cach">' + muc("ĐIỂM TỰA", ds(d.diemTua)) + muc("ĐIỀU CẦN ĐỂ Ý", ds(d.deY)) + "</div>";
    h += muc("NÊN ĐỌC TIẾP", '<ul class="lm-doc">' + d.doc.map(function (x) { return '<li><a href="#' + esc(x.id) + '">Cung ' + esc(x.ten) + "</a>: " + esc(x.ly) + "</li>"; }).join("") + "</ul>");
    if (trangThai.nangCao && d.nangCao.length) h += muc("NÂNG CAO", ds(d.nangCao));
    h += '<p class="lm-luu">' + esc(d.goiY[0]) + "</p>";
    $("luan-tong").innerHTML = h + "</article></div>";
    $("luan-tong").hidden = false;
  }
  function veLuanVan() {
    var l = trangThai.la, v = TV.luanVan(l, trangThai.van), o = $("luan-van");
    var tieuDe = '<h2 id="t-lvan"><span class="so">✦</span> Vận hạn năm ' + esc(v.nam) + "</h2>";
    if (v.truocSinh) {
      o.innerHTML = '<div class="lm-the">' + tieuDe + '<article class="lm-sao"><h3>Năm ' + esc(v.can) + " <small>trước năm sinh · chưa có vận</small></h3></article></div>";
      o.hidden = false;
      return;
    }
    var h = '<div class="lm-the">' + tieuDe + '<div class="lm-mo">' + v.mo.map(cau).join("") + '</div><div class="lm-ghi">' + cau(v.tom) + "</div>";
    if (v.daiVan) {
      var d = v.daiVan;
      h += '<article class="lm-sao"><h3>Đại vận ' + esc(d.ten) + " <small>" + esc(moTaSao(l.cung[d.i]) + " · cung " + d.chi + " · " + d.tuTuoi + " đến " + d.denTuoi + " tuổi · " + d.tuNam + " đến " + d.denNam) + "</small></h3>";
      h += '<div class="lm-luoi">' + muc("ĐIỀU DỄ GẶP", ds(d.dong)) + muc("THẾ CỦA GIAI ĐOẠN", ds([d.thienThoi.loi, d.thienThoi.nen, v.khongNhomXau])) +
        muc("SỨC KHỎE, ĐẤT DỤNG VÕ", ds(d.diaLoi)) + muc("HÒA HỢP VỚI NGƯỜI VÀ VỚI MÌNH", ds(d.nhanHoa)) + "</div>";
      if (d.tua && d.tua.length) h += muc("ĐIỂM TỰA TRONG VẬN", ds(d.tua));
      if (d.ghi.length) h += muc("NÊN CHUẨN BỊ", ds(d.ghi));
      h += "</article>";
    }
    var t = v.tieuVan, cT = l.cung[l.cung.map(function (c) { return c.ten; }).indexOf(t.ten)];
    h += '<article class="lm-sao"><h3>Tiểu vận ' + esc(t.ten) + " <small>" + esc(moTaSao(cT) + " · cung " + t.chi + " · diễn biến của năm") + "</small></h3>" + ds([t.cau].concat(t.them)) + "</article>";
    if (v.luuNien !== undefined) {
      var n = v.luuNien;
      h += '<article class="lm-sao"><h3>Lưu niên ' + esc(n.ten) + " <small>" + esc(moTaSao(l.cung[n.i]) + " · cung " + n.chi + " · kết quả của năm") + "</small></h3>";
      h += '<div class="lm-luoi">' + muc("KHI RA QUYẾT ĐỊNH", ds([n.ketQua].concat(n.dong))) + muc("ĐẶT TRONG ĐẠI VẬN", ds(n.boiCanh)) +
        muc("THẾ CỦA NĂM", ds([n.thienThoi.loi, n.thienThoi.nen])) + muc("SỨC KHỎE VÀ HÒA HỢP", ds(n.diaLoi.concat(n.nhanHoa))) + "</div>";
      if (n.tua && n.tua.length) h += muc("ĐIỂM TỰA TRONG NĂM", ds(n.tua));
      if (n.anToan && n.anToan.length) h += muc("NÊN CHUẨN BỊ", ds(n.anToan));
      h += "</article>";
      if (v.trung.length) h += '<div class="lm-ghi">' + v.trung.map(cau).join("") + "</div>";
      if (v.songSat && v.songSat.length) h += '<div class="lm-ghi">' + v.songSat.map(cau).join("") + "</div>";
    }
    h += '<article class="lm-sao"><h3>Nguyệt hạn <small>tháng âm lịch · năm ' + esc(v.can) + "</small></h3>" + cau(v.thangMo) + '<ol class="lm-thang">' + v.thang.map(function (m) {
      return '<li class="' + esc(m.loai) + '"><b>THÁNG ' + m.thang + "</b>" + esc(m.cung) + "<span>" + esc(m.sao.join(", ") || "vô chính diệu") + "</span><em>" + esc(m.nhan) + "</em></li>";
    }).join("") + "</ol>";
    if (trangThai.nangCao) {
      if (v.saoLuu) h += muc("SAO LƯU CỦA NĂM", ds(v.saoLuu));
      if (v.namTrung) h += muc("NĂM ĐỂ LẠI DẤU ẤN", cau(v.namTrung));
      if (v.nangCao.length) h += muc("DẤU HIỆU TRONG VẬN", ds(v.nangCao));
    }
    h += '<p class="lm-luu">Đây là gợi ý để chuẩn bị, không phải lời phán. Khi có dấu hiệu bất thường về sức khỏe, hãy hỏi bác sĩ. Quyết định tài chính nên dựa trên thông tin thực tế.</p>';
    o.innerHTML = h + "</article></div>";
    o.hidden = false;
  }
  function dsMucLuan() {
    return ["luan-tong", "luan-van", "luan-menh", "luan-than", "luan-tat", "luan-quan", "luan-tai", "luan-phu"].concat(
      Object.keys(TV.LUAN_CUNG_DATA).map(function (t) { return "luan-" + TV.LUAN_CUNG_DATA[t].id; }), ["luan-hoa"]);
  }
  function gapCacCung() {
    return; // giao diện mới: tab và ngăn kéo thay cho mục gấp
    dsMucLuan().forEach(function (id) {
      var mo = $(id), the = mo.querySelector(".lm-the");
      if (!the || the.parentNode.tagName === "DETAILS") return;
      var h2 = the.querySelector("h2"), h3 = the.querySelector(".lm-sao h3");
      var nho = h3 ? h3.querySelector("small") : null;
      var tom = h3 ? (nho && /·|vô chính/.test(nho.textContent) ? nho.textContent : h3.textContent) : "";
      var d = document.createElement("details");
      d.className = "lm-gap";
      d.open = !!trangThai.moCung[id];
      var sum = document.createElement("summary");
      sum.appendChild(h2);
      var ph = document.createElement("span");
      ph.className = "lm-tom";
      ph.textContent = tom.trim();
      sum.appendChild(ph);
      var than = document.createElement("div");
      than.className = "lm-gap-than";
      while (the.firstChild) than.appendChild(the.firstChild);
      d.appendChild(sum);
      d.appendChild(than);
      the.appendChild(d);
      d.addEventListener("toggle", function () { trangThai.moCung[id] = d.open; });
    });
  }
  // Đường dẫn trong khung chi tiết: mở đúng cung rồi cuộn tới.
  function moMucLuan(id) {
    if (TV.ui) { TV.ui.moMuc(id); return; }
    var d = $(id) && $(id).querySelector("details.lm-gap");
    if (!d) return;
    d.open = true;
    trangThai.moCung[id] = true;
    $(id).scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function veLuanThan() {
    var d = TV.luanThan(trangThai.la);
    var h = '<div class="lm-the"><h2 id="t-lt"><span class="so">V</span> Cung Thân của bạn</h2><div class="lm-mo">' + d.chung.map(cau).join("") + "</div>" +
      '<article class="lm-sao"><h3>Thân cư ' + esc(d.ten) + '</h3><div class="lm-luoi">' +
      muc("LÀ GÌ", cau(d.la)) + muc("KẾT QUẢ", ds(d.ketQua)) + muc("VÌ SAO", cau(d.viSao)) + muc("NÊN LÀM", ds(d.nenLam)) + "</div>";
    if (d.ghi.length) h += muc("TRONG LÁ SỐ CỦA BẠN", ds(d.ghi));
    if (d.cungMenh) h += muc("SAO Ở CUNG THÂN", "<p>Cung Thân trùng cung Mệnh nên các sao giống phần IV ở trên, và càng về sau càng rõ nét.</p>");
    if (d.sao.length) {
      h += muc("SAO Ở CUNG THÂN", "<ul>" + d.sao.map(function (s) {
        return "<li><b>" + esc(s.ten) + "</b> " + (s.doSang ? "<small>" + esc(TEN_SANG[s.doSang] || s.doSang) + "</small>" : "") + ": " + esc(s.t[0]) + "</li>";
      }).join("") + "</ul>");
    }
    if (d.vcd) h += muc("CUNG THÂN VÔ CHÍNH DIỆU", ds(d.vcd));
    if (d.doc.length) h += muc("NÊN ĐỌC THÊM", ds(d.doc));
    if (trangThai.nangCao && d.nangCao.length) h += muc("NÂNG CAO", ds(d.nangCao));
    $("luan-than").innerHTML = h + "</article></div>";
    $("luan-than").hidden = false;
  }

  function veLuanMenh() {
    var kq = TV.luanMenh(trangThai.la, trangThai.van ? trangThai.van.tuoi : null);
    var than = function (d, tieuDe, dauMuc) {
      var h = '<article class="lm-sao">' + tieuDe + '<div class="lm-luoi">' +
        muc("LÀ GÌ", cau(d.la)) + muc("KẾT QUẢ", ds(d.ketQua)) + muc("VÌ SAO", cau(d.viSao)) + muc("NÊN LÀM", ds(d.nenLam)) + "</div>";
      if (dauMuc) h += dauMuc;
      if (d.ghi.length) h += muc("TRONG LÁ SỐ CỦA BẠN", ds(d.ghi));
      if (trangThai.nangCao && d.nangCao.length) h += muc("NÂNG CAO", ds(d.nangCao));
      return h + "</article>";
    };
    var tieuSao = function (s) {
      var t = "<h3>" + esc(s.ten) + (s.doSang ? " <small>" + esc(TEN_SANG[s.doSang] || s.doSang) + "</small>" : "") + "</h3>";
      if (s.tam) t += '<p class="lm-tam">Bản tạm: phần này gom từ các ghi chú rải rác, bài chuyên về sao Tham Lang chưa có trong bài giảng.</p>';
      return t;
    };
    var html = '<div class="lm-the"><h2 id="t-lm"><span class="so">IV</span> Cung Mệnh của bạn</h2><div class="lm-mo">' + kq.chung.map(cau).join("") + "</div>";
    if (kq.ghiChung.length) html += '<div class="lm-ghi">' + kq.ghiChung.map(cau).join("") + "</div>";
    if (kq.cap) {
      var tieuCap = "<h3>" + esc(kq.cap.ten) + " <small>" + esc(kq.sao.map(function (s) { return s.ten + " " + (TEN_SANG[s.doSang] || s.doSang); }).join(" · ")) + "</small></h3>";
      if (kq.cap.thieu) tieuCap += '<p class="lm-tam">Phần này còn ít nguồn: bài giảng mới có vài ý rải rác về cặp sao này, tài liệu riêng chưa có.</p>';
      html += than(kq.cap, tieuCap);
      html += '<details class="lm-rieng"' + (trangThai.moRieng ? " open" : "") + "><summary>Đọc riêng từng sao</summary>" +
        kq.sao.map(function (s) { return than(s, tieuSao(s)); }).join("") + "</details>";
    } else {
      kq.sao.forEach(function (s) { html += than(s, tieuSao(s)); });
    }
    if (kq.vcd) html += than(kq.vcd, "<h3>Mệnh vô chính diệu</h3>", muc("NÊN ĐỌC THÊM", ds(kq.vcd.doc)));
    $("luan-menh").innerHTML = html + "</div>";
    $("luan-menh").hidden = false;
    // Giữ trạng thái mở khi đổi năm xem hoặc đổi Cơ bản, Nâng cao.
    var chiTietRieng = $("luan-menh").querySelector(".lm-rieng");
    if (chiTietRieng) chiTietRieng.addEventListener("toggle", function () { trangThai.moRieng = chiTietRieng.open; });
  }

  function capNhatVan() {
    trangThai.van = TV.anVan(trangThai.la.raw, trangThai.namXem);
    var chon = trangThai.chon;
    veLuoi(); veHan(); veLuanTong(); veLuanVan(); veLuanMenh(); veLuanThan(); veLuanTat(); veLuanQuan(); veLuanTai(); veLuanPhu(); veCacCung();
    chonCung(chon);
    if (TV.ui) TV.ui.sauVe(false);
  }

  function lap() {
    var p = docPhieu();
    if (p.loi) { baoLoi(p.loi); return; }
    baoLoi("");
    trangThai.ten = $("ten").value.trim();
    trangThai.duong = p.duong;
    trangThai.la = TV.anLaSo(p.input);
    trangThai.chon = trangThai.la.raw.menh;
    var namAm = trangThai.la.amLich.y;
    if (trangThai.namXem < namAm) trangThai.namXem = new Date().getFullYear();
    trangThai.van = TV.anVan(trangThai.la.raw, trangThai.namXem);
    trangThai.moCung = { "luan-tong": true };
    veLuoi(); veHan(); veBoCuc(); veLuanTong(); veLuanVan(); veLuanMenh(); veLuanThan(); veLuanTat(); veLuanQuan(); veLuanTai(); veLuanPhu(); veCacCung();
    chonCung(trangThai.chon);
    if (TV.ui) TV.ui.sauVe(true);
    ghiKho(LUU_KHOA, JSON.stringify({
      ten: $("ten").value, lich: docLich(), ngay: $("ngay").value, thang: $("thang").value, nam: $("nam").value,
      nhuan: $("nhuan").checked, gio: $("gio").value, gioi: docGioi()
    }));
  }

  function datCheDo(nc, ve) {
    trangThai.nangCao = nc;
    Array.prototype.forEach.call(document.querySelectorAll("[data-chedo]"), function (b) {
      b.setAttribute("aria-pressed", String((b.getAttribute("data-chedo") === "nangcao") === nc));
    });
    ghiKho(KHOA_CHE_DO, nc ? "nangcao" : "coban");
    if (ve && trangThai.la) capNhatVan();
  }

  function khoiTao() {
    datNen(nenHienTai(), false);
    $("chi-tiet").addEventListener("click", function (e) {
      var ch = e.target.closest && e.target.closest("[data-chon]");
      if (ch) { chonCung(+ch.getAttribute("data-chon")); return; }
      var xem = e.target.closest && e.target.closest("[data-xem-cung]");
      if (xem && TV.ui) { TV.ui.moCung(xem.getAttribute("data-xem-cung")); return; }
      var a = e.target.closest ? e.target.closest('a[href^="#luan-"]') : null;
      if (!a) return;
      e.preventDefault();
      moMucLuan(a.getAttribute("href").slice(1));
    });
    $("luan-tong").addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#luan-"]');
      if (!a) return;
      e.preventDefault();
      moMucLuan(a.getAttribute("href").slice(1));
    });
    dienGio();
    var luu = null;
    try { luu = JSON.parse(docKho(LUU_KHOA) || "null"); } catch (e) { }
    if (luu) {
      $("ten").value = luu.ten || "";
      var r = document.querySelector('input[name=lich][value="' + luu.lich + '"]'); if (r) r.checked = true;
      dienGio();
      $("ngay").value = luu.ngay || ""; $("thang").value = luu.thang || ""; $("nam").value = luu.nam || "";
      $("nhuan").checked = !!luu.nhuan; $("gio").value = luu.gio || "";
      var g = document.querySelector('input[name=gioi][value="' + luu.gioi + '"]'); if (g) g.checked = true;
    }
    document.querySelector(".nhuan").hidden = docLich() !== "am";
    Array.prototype.forEach.call(document.querySelectorAll("input[name=lich]"), function (r) {
      r.addEventListener("change", function () { dienGio(); document.querySelector(".nhuan").hidden = docLich() !== "am"; });
    });
    $("form").addEventListener("submit", function (e) { e.preventDefault(); lap(); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-chedo]"), function (b) {
      b.addEventListener("click", function () { datCheDo(b.getAttribute("data-chedo") === "nangcao", true); });
    });
    datCheDo(docKho(KHOA_CHE_DO) === "nangcao", false);
    var doiNam = function (n) { if (!trangThai.la) return; var y = n; if (!(y >= 1900 && y <= 2200)) return; trangThai.namXem = y; capNhatVan(); };
    $("nam-lui").addEventListener("click", function () { doiNam(trangThai.namXem - 1); });
    $("nam-toi").addEventListener("click", function () { doiNam(trangThai.namXem + 1); });
    $("nam-xem").addEventListener("change", function () { doiNam(+$("nam-xem").value); });
    var hen = null;
    window.addEventListener("resize", function () {
      clearTimeout(hen);
      hen = setTimeout(function () { veBauTroi(); veLien(); }, 120);
    });
  }
  TV.giaoDien = { trangThai: trangThai, chonCung: chonCung, veLien: veLien, CHI: CHI, TEN_SANG: TEN_SANG, MUC_SANG: MUC_SANG, hoaCua: hoaCua, cau: cau, ds: ds };
  khoiTao();
})();
>>>>>>> 484dd8a63c86710d763622e267b0d2e3d50ce549
