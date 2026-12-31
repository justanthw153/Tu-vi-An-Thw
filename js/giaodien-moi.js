// Lớp giao diện mới: tab luận giải, thẻ tóm tắt, ngăn kéo, mục lục, dòng thời gian vận hạn, thẻ lời khuyên.
// Không chứa quy tắc an sao hay luận giải: chỉ sắp xếp lại dữ liệu từ giaodien.js, luan-*.js, vanhan.js.
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var G = function () { return TV.giaoDien; };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  };
  var THU_TU = ["Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc", "Thiên Di", "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ"];
  var DS_CUNG = THU_TU.concat(["Thân"]);
  var ID_CO_DINH = { "Mệnh": "luan-menh", "Tật Ách": "luan-tat", "Quan Lộc": "luan-quan", "Tài Bạch": "luan-tai", "Phu Thê": "luan-phu", "Thân": "luan-than" };
  var SAT = ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp"];
  var KHOA_PHU = "tuvi.anphu2"; // chỉ ghi khi người dùng tự bấm; chưa bấm thì Cơ bản ẩn phụ tinh
  var IC = {
    sao: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>',
    nui: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 19l6-10 4 6 3-4 5 8z"/></svg>',
    saoLon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/></svg>',
    nguoi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
    la: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/></svg>',
    chi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19c0-9 5-14 14-14 0 9-5 14-14 14zM5 19l8-8"/></svg>',
    tick: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>',
    mui: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };
  var tabHienTai = 0, cungMo = null, trangTruoc = null, ngan = null;

  // Màu ngũ hành theo tuvi.cohoc.net (TV.hanhSao), dự phòng bảng hành trong luận giải.
  function hanhMap() { var m = TV.HANH_SAO || {}; return new Proxy({}, { get: function (_, k) { return (TV.hanhSao && TV.hanhSao(k)) || m[k] || ""; } }); }

  /* ---------- Trích ý ngắn từ phần luận đã vẽ ---------- */
  function idLuan(ten) {
    if (ID_CO_DINH[ten]) return ID_CO_DINH[ten];
    var d = TV.LUAN_CUNG_DATA && TV.LUAN_CUNG_DATA[ten];
    return d ? "luan-" + d.id : null;
  }
  function hanhCua(t) { var m = /(Kim|Mộc|Thủy|Hỏa|Thổ)/.exec(t || ""); return m ? m[1] : ""; }

  /* ---------- Nạp chậm dữ liệu lớn: chỉ khi xem Nâng cao hoặc Tra cứu ---------- */
  var dangNap = null;
  function coDuLieu() { return !!(TV.lqlCung && TV.nhHanXau); }
  function napTep(src) {
    return new Promise(function (ok, loi) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); loi(new Error(src)); }; document.head.appendChild(s); });
  }
  function napDuLieu() {
    if (coDuLieu()) return Promise.resolve();
    if (!dangNap) dangNap = napTep("js/luan-lql.js?v=4").then(function () { return napTep("js/luan-nhhx.js?v=3"); }).catch(function (e) { dangNap = null; throw e; });
    return dangNap;
  }
  // Mức Cơ bản chỉ cần ngoại hình và sức khỏe: nạp bản rút gọn (~140 KB) thay cho hai tệp ~1,1 MB.
  var dangNapCoBan = null;
  function coDuLieuCoBan() { return !!TV.nhNgoaiHinh; }
  function napCoBan() {
    if (coDuLieuCoBan()) return Promise.resolve();
    if (!dangNapCoBan) dangNapCoBan = napTep("js/luan-nhhx-co-ban.js?v=1").catch(function (e) { dangNapCoBan = null; throw e; });
    return dangNapCoBan;
  }
  function nangCao() { return G().trangThai.nangCao; }

  /* ---------- Kiến thức bổ sung (bài giảng Lê Quang Lăng, js/luan-lql.js) ---------- */
  function lqlHtml(ds) {
    return (TV.gomMucLap ? TV.gomMucLap(ds) : ds).map(function (e) {
      var kh = e.k ? '<p class="lql-khuyen"><b>Lời khuyên:</b> ' + esc(e.k) + "</p>" : "";
      return '<div class="lql' + (e.l ? " " + e.l : "") + '"><h5>' + esc(e.t) + "</h5><ul>" + e.y.map(function (y) { return "<li>" + esc(y) + "</li>"; }).join("") + "</ul>" + kh + "</div>";
    }).join("");
  }
  // Luận về sức khỏe và tuổi thọ: chỉ ở Nâng cao, gấp sẵn. Lời lưu ý chung nằm ở đầu phần luận.
  function lqlSucKhoeHtml(ds, tieuDe) {
    if (!ds.length) return "";
    return '<details class="lql-sk"><summary>' + esc(tieuDe) + " <small>" + ds.length + " mục · bấm để xem</small></summary>" + lqlHtml(ds) + "</details>";
  }
  function skCung(i) { var tt = G().trangThai; return tt.nangCao && TV.lqlSucKhoe ? '<section class="lql-khoi">' + lqlSucKhoeHtml(TV.lqlSucKhoe(tt.la, i), "Luận về sức khỏe theo các sao trong cung này") + "</section>" : ""; }
  /* ---------- Ngoại hình, bộ cách, sức khỏe, biểu hiện hạn (js/luan-nhhx.js) ---------- */
  function nhDoi(ds, toiDa) {
    var thay = {}, ra = [];
    (TV.gomMucLap ? TV.gomMucLap(ds) : ds).forEach(function (e) { var k = e.t + "|" + e.y[0]; if (!thay[k] && ra.length < (toiDa || 99)) { thay[k] = 1; ra.push({ t: e.t, y: e.y, k: e.u, l: e.l === "trung" ? "" : e.l }); } });
    return ra;
  }
  function nhGap(tieuDe, ds, toiDa) {
    var x = nhDoi(ds, toiDa);
    if (!x.length) return "";
    return '<details class="lql-sk"><summary>' + esc(tieuDe) + " <small>" + x.length + ' mục · bấm để xem</small></summary>' + lqlHtml(x) + "</details>";
  }
  var LOP_HAN = { dv: "đại vận", tv: "tiểu vận", ln: "lưu niên", tt: "Lưu Thái Tuế" };
  function nhHan(i, lop) {
    if (!TV.nhHanXau || !nangCao()) return "";
    var tt = G().trangThai;
    return nhGap("Biểu hiện khi " + LOP_HAN[lop] + " đi qua cung này và cách giữ mình", TV.nhHanXau(tt.la, i, lop, tt.nangCao), 12);
  }
  function nhCungKhoi(i) {
    if (!TV.nhSucKhoe || !nangCao()) return "";
    var tt = G().trangThai, han = [];
    ["dv", "tv", "ln", "tt"].forEach(function (l) { han = han.concat(TV.nhHanXau(tt.la, i, l, tt.nangCao)); });
    var h = nhGap("Sức khỏe cần chú ý theo sao trong cung này", TV.nhSucKhoe(tt.la, i, tt.nangCao), 12) +
      nhGap("Khi vận hạn đi qua cung này: biểu hiện và cách giữ mình", han, 14);
    return h ? '<section class="lql-khoi">' + h + "</section>" : "";
  }
  function nhTongQuan() {
    if (!TV.nhNgoaiHinh) return "";
    var tt = G().trangThai, la = tt.la, h = "", tat = -1, menh = -1;
    la.cung.forEach(function (c, i) { if (c.ten === "Tật Ách") tat = i; if (c.ten === "Mệnh") menh = i; });
    var khung = function (bt, ti, ghi, noi) { return '<section class="khoi md:col-span-2 lql-khoi"><h3><span class="bieu-tuong">' + IC[bt] + "</span>" + esc(ti) + "</h3>" + (ghi ? '<p class="lql-canh">' + esc(ghi) + "</p>" : "") + noi + "</section>"; };
    var nh = nhDoi(TV.nhNgoaiHinh(la, tt.nangCao).map(function (x) { return x.e; }), 14);
    if (nh.length) h += khung("nguoi", "Đối chiếu ngoại hình, thần thái", "Đọc từng nét theo sao ở Mệnh, Thân rồi tự đánh dấu đúng hay chưa đúng. Nhiều nét lệch thì nên kiểm tra lại giờ sinh.", lqlHtml(nh, 3));
    var bc = nhDoi(TV.nhBoCach(la, tt.nangCao), 14);
    if (bc.length) h += khung("saoLon", "Đặc trưng các bộ cách trong lá số", "", lqlHtml(bc, 2));
    var sk = TV.nhSucKhoe(la, menh, tt.nangCao).concat(tat >= 0 ? TV.nhSucKhoe(la, tat, tt.nangCao) : []);
    var skh = nhGap("Sức khỏe cần chú ý (cung Mệnh và Tật Ách)", sk, 14);
    if (skh) h += khung("la", "Sức khỏe", "", skh);
    return h;
  }
  function lqlKhoiCung(i) {
    if (!TV.lqlCung || i < 0 || !nangCao()) return "";
    var tt = G().trangThai, ds = TV.lqlCung(tt.la, i, tt.nangCao);
    if (!ds.length) return skCung(i) + nhCungKhoi(i);
    return '<section class="lql-khoi"><h3>Ý bổ sung theo sao trong cung này <small>' + ds.length + " mục</small></h3>" + lqlHtml(ds, 2) + "</section>" + skCung(i) + nhCungKhoi(i);
  }

  /* ---------- Bấm trên lá số: ý nghĩa hiện ngay ở khung bên phải ---------- */
  function cuonToiKhung() {
    var kh = $("chi-tiet");
    if (!kh || kh.hidden) return;
    kh.classList.remove("nhay"); void kh.offsetWidth; kh.classList.add("nhay");
  }
  function danhSachText(ds, toiDa) {
    var x = (ds || []).map(function (m) { return typeof m === "string" ? m : m && m[0]; }).filter(Boolean);
    if (toiDa) x = x.slice(0, toiDa);
    return x.length ? "<ul>" + x.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" : "";
  }
  function theYNghia(tieuDe, noi) { return noi ? '<div class="ct-the"><h4><i></i>' + esc(tieuDe) + "</h4>" + noi + "</div>" : ""; }
  function moYNghia(loai, i, gt) {
    var tt = G().trangThai, la = tt.la, c = la && la.cung[i], kh = $("chi-tiet");
    if (!c || !kh) return;
    var dau = function (tieu, phu) {
      return '<div class="ct"><div class="ct-dau"><div><h3>' + esc(tieu) + "</h3><p>" + esc(phu) + '</p></div><button type="button" class="nut-xem" data-chon="' + i + '">‹ Về cung ' + esc(c.ten) + "</button></div>";
    };
    var h = "";
    if (loai === "van") {
      var kq = TV.luanVan(la, tt.van), ten = { dv: "Đại vận", tv: "Tiểu vận", ln: "Lưu niên" }[gt];
      if (!kq || kq.truocSinh || kq.chua && gt === "dv") { h = dau(ten, "Cung " + c.ten + " · " + c.chi) + '<div class="ct-the"><p class="ct-tom">Năm đang xem chưa có phần luận cho vận này.</p></div></div>'; }
      else if (gt === "dv") {
        var d = kq.daiVan;
        h = dau("Đại vận tại cung " + d.ten, d.tuTuoi + " đến " + d.denTuoi + " tuổi · " + d.tuNam + " đến " + d.denNam + " · " + d.chi) +
          theYNghia("Ý nghĩa chặng vận 10 năm", danhSachText(d.dong, 6)) +
          theYNghia("Điều cần ghi nhớ", danhSachText(d.ghi)) + theYNghia("Điểm tựa", danhSachText(d.tua)) + '<div class="lql-khoi">' + nhHan(i, "dv") + "</div></div>";
      } else if (gt === "tv") {
        var v2 = kq.tieuVan;
        h = dau("Tiểu vận tại cung " + v2.ten, "Năm " + kq.nam + " · " + v2.chi + (v2.sao.length ? " · " + v2.sao.join(", ") : "")) +
          theYNghia("Năm này xoay quanh", danhSachText([v2.cau])) + theYNghia("Thêm một lớp ý", danhSachText(v2.them)) + '<div class="lql-khoi">' + nhHan(i, "tv") + "</div></div>";
      } else {
        var l2 = kq.luuNien;
        h = dau("Lưu niên tại cung " + l2.ten, "Năm " + kq.nam + " · " + l2.chi) +
          theYNghia("Kết quả của năm", danhSachText([l2.ketQua])) + theYNghia("Bối cảnh", danhSachText(l2.boiCanh)) +
          theYNghia("Lưu ý trong năm", danhSachText(l2.dong)) + theYNghia("Điểm tựa", danhSachText(l2.tua)) + theYNghia("An toàn", danhSachText(l2.anToan)) + '<div class="lql-khoi">' + nhHan(i, "ln") + nhHan(i, "tt") + "</div></div>";
      }
    } else {
      var s = c.sao.concat(c.phu).filter(function (x) { return x.ten === gt; })[0] || { ten: gt, doSang: "" };
      var hh = TV.hanhSao ? TV.hanhSao(gt) : "";
      if (tt.nangCao && !coDuLieu()) { napDuLieu().then(function () { moYNghia(loai, i, gt); }); }
      var ds = tt.nangCao && TV.lqlCung ? TV.lqlCung(la, i, true).filter(function (e) { return e.s && e.s.indexOf(gt) >= 0; }) : [];
      h = dau(gt, "Ở cung " + c.ten + " · " + c.can + " " + c.chi + (hh ? " · hành " + hh : "") + (s.doSang ? " · " + (TEN_SANG_NGAN[s.doSang] || s.doSang) : "")) +
        (ds.length ? '<div class="ct-the"><h4><i></i>Ý nghĩa của sao này <small>' + ds.length + ' mục</small></h4><div class="lql-khoi">' + lqlHtml(ds, 2) + "</div></div>"
          : tt.nangCao ? '<div class="ct-the"><p class="ct-tom">' + (coDuLieu() ? "Chưa có lời giải riêng cho sao này ở cung " + esc(c.ten) + "." : "Đang tải…") + "</p></div>"
          : theYNghia("Cung " + c.ten, "<p class=\"ct-tom\">" + esc(TV.tongCung(la, i).tomTat) + '</p><button type="button" class="nut-xem" data-nang-cao="' + i + '" data-ten-sao="' + esc(gt) + '">Đọc ý nghĩa riêng của sao này (Nâng cao) ›</button>')) + "</div>";
    }
    kh.innerHTML = h; kh.hidden = false; cuonToiKhung();
  }
  var TEN_SANG_NGAN = { M: "miếu", V: "vượng", Đ: "đắc", B: "bình", H: "hãm" };

  /* ---------- Ngăn kéo ---------- */
  function moNgan(el) {
    if (ngan && ngan !== el) dongNgan(true);
    trangTruoc = document.activeElement;
    ngan = el;
    $("lop-phu").classList.add("mo");
    el.classList.add("mo");
    document.body.style.overflow = "hidden";
    var f = el.querySelector("input, select, button:not([data-dong])") || el.querySelector("[data-dong]");
    setTimeout(function () { if (f) f.focus(); }, 60);
  }
  function dongNgan(giuLop) {
    if (!ngan) return;
    ngan.classList.remove("mo");
    ngan = null; cungMo = null;
    if (!giuLop) { $("lop-phu").classList.remove("mo"); document.body.style.overflow = ""; if (trangTruoc && trangTruoc.focus) trangTruoc.focus(); }
  }

  /* ---------- Chi tiết một cung ---------- */
  function canCu(c, r) {
    var ten = function (ds) { return ds.map(function (s) { return s.ten + (s.doSang ? " (" + s.doSang + ")" : ""); }).join(", "); };
    return '<div class="ct-the"><h4><i></i>Căn cứ tử vi</h4><p class="ct-tom"><b>Sao chính:</b> ' + esc(ten(c.sao) || "vô chính diệu") + '</p><p class="ct-tom"><b>Phụ tinh:</b> ' + esc(ten(c.phu) || "không có") +
      (c.tuan ? " · Tuần" : "") + (c.triet ? " · Triệt" : "") + "</p>" + (r.maNguon.length ? '<p class="tc-ma">Mã quy tắc về chính tinh: ' + esc(r.maNguon.join(", ")) + "</p>" : "") + "</div>";
  }
  function moCung(ten) {
    var tt = G().trangThai, la = tt.la, i = chiSoCung(ten);
    if (!la || i < 0) return;
    var r = TV.tongCung(la, i), than = $("ngan-cung-than");
    than.innerHTML = '<div class="ct-the">' + TV.htmlNam2h(la, i, tt.nangCao, tt.van ? tt.van.tuoi : 0) + "</div>" + '<details class="ct-the ct-gon"><summary>Tóm tắt theo sao và căn cứ</summary>' + TV.htmlTongCung(r) + canCu(la.cung[i], r) + "</details>";
    var id = idLuan(ten), s = id && $(id);
    if (tt.nangCao && s && s.firstElementChild) {
      var khac = document.createElement("div"), goc = s.firstElementChild.cloneNode(true);
      khac.hidden = true;
      Array.prototype.forEach.call(goc.querySelectorAll("[id]"), function (n) { n.removeAttribute("id"); });
      var h2 = goc.querySelector("h2"); if (h2) h2.remove();
      khac.appendChild(goc);
      khac.insertAdjacentHTML("beforeend", lqlKhoiCung(i));
      than.insertAdjacentHTML("beforeend", '<button type="button" class="nut-xem" data-goc>Xem toàn bộ luận chi tiết của cung</button>');
      than.appendChild(khac);
    }
    $("ngan-cung-ten").textContent = ten === "Thân" ? "Cung Thân" : "Cung " + ten;
    cungMo = ten;
    G().chonCung(i);
    moNgan($("ngan-cung"));
    than.scrollTop = 0;
    $("ngan-cung").classList.add("mo");
  }
  function chiSoCung(ten) {
    var la = G().trangThai.la, r = -1;
    if (!la) return r;
    la.cung.forEach(function (c, k) { if (ten === "Thân" ? c.laThan : c.ten === ten) r = k; });
    return r;
  }
  function cungKe(huong) {
    var k = DS_CUNG.indexOf(cungMo);
    if (k < 0) return;
    moCung(DS_CUNG[(k + huong + DS_CUNG.length) % DS_CUNG.length]);
  }
  function moMuc(id) {
    if (id === "luan-tong" || id === "luan-hoa") { datTab(0); moGoc = true; veTab0(); $("tq-day").open = true; cuonToi($("tq-day")); return; }
    if (id === "luan-van") { datTab(2); cuonToi($("vh-day")); return; }
    for (var k = 0; k < DS_CUNG.length; k++) if (idLuan(DS_CUNG[k]) === id) { moCung(DS_CUNG[k]); return; }
  }
  function cuonToi(el) { if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }

  /* ---------- Tab ---------- */
  var moGoc = false; // Nâng cao: đã mở các góc nhìn khác ở tab đọc nhanh chưa
  function datTab(n, tuBanPhim) {
    // Cơ bản chỉ có phần vận hạn; giữ tab đang chọn để trở lại khi sang Nâng cao.
    if (nangCao()) tabHienTai = n; else n = 2;
    for (var k = 0; k < 3; k++) {
      var on = k === n;
      $("tab-" + k).hidden = !on;
      var nut = $("tab-n" + k);
      nut.setAttribute("aria-selected", String(on));
      nut.tabIndex = on ? 0 : -1;
      if (on && tuBanPhim) nut.focus();
    }
    Array.prototype.forEach.call(document.querySelectorAll("#toc [data-tab]"), function (b) { b.classList.toggle("dang", +b.getAttribute("data-tab") === n); });
    Array.prototype.forEach.call(document.querySelectorAll("#toc-ngang [data-tab]"), function (b) { b.classList.toggle("dang", +b.getAttribute("data-tab") === n); });
    if (n === 2) canGiuaVanHienTai();
  }

  /* ---------- Đầu trang: tóm tắt đương số ---------- */
  /* Phản hồi "đúng / chưa đúng" lưu ngay trên máy này, không gửi đi đâu. */
  function khoaPhanHoi() { var tt = G().trangThai; return tt.duong.join("/") + "|" + tt.la.gio; }
  function docPhanHoi() { try { return JSON.parse(localStorage.getItem("tuvi.phanhoi") || "{}"); } catch (e) { return {}; } }
  function veTrangPhanHoi() {
    var kho = docPhanHoi(), k = khoaPhanHoi();
    Array.prototype.forEach.call(document.querySelectorAll("#cd-luoi .cd-ph"), function (p) {
      var v = kho[k + "#" + p.getAttribute("data-ph")];
      Array.prototype.forEach.call(p.querySelectorAll("button"), function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-v") === v ? "true" : "false"); });
    });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".cd-ph button");
    if (!b) return;
    var kho = docPhanHoi(), id = b.parentNode.getAttribute("data-ph"), key = khoaPhanHoi() + "#" + id;
    if (kho[key] === b.getAttribute("data-v")) delete kho[key]; else kho[key] = b.getAttribute("data-v");
    try { localStorage.setItem("tuvi.phanhoi", JSON.stringify(kho)); } catch (x) { /* bỏ qua */ }
    veTrangPhanHoi();
  });

  function veDauTrang() {
    var tt = G().trangThai, l = tt.la;
    var cn = function (nhan, gt, hanh) { return '<span class="chip' + (hanh ? " hh hh-" + hanh : "") + '">' + (nhan ? esc(nhan) + " " : "") + "<b>" + esc(gt) + "</b></span>"; };
    $("tomtat-duong-so").innerHTML = cn("", tt.ten || "Lá số " + l.nam.can + " " + l.nam.chi) + cn("Dương lịch", tt.duong.join("/")) + cn("Giờ", l.gio) +
      cn("Bản mệnh", l.banMenh.ten, hanhCua(l.banMenh.ten)) + cn("", l.cuc.ten, hanhCua(l.cuc.ten));
    $("mo-phieu-chu").textContent = "Lập lá số mới";
  }

  /* ---------- Thẻ tóm tắt nhanh ---------- */
  function gom(s) {
    return String(s).replace(/\s*\(.*?\)/g, "").replace(/,.*$/, "").split(/\s+/).filter(Boolean).map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join("");
  }
  function veTuKhoa(d) {
    var l = G().trangThai.la, c = l.cung[l.raw.menh], hs = hanhMap(), ra = [];
    c.sao.forEach(function (s) { ra.push(["#" + gom(s.ten), hs[s.ten]]); });
    ra.push(["#" + gom(l.banMenh.ten), hanhCua(l.banMenh.ten)]);
    ra.push(["#" + gom(l.cuc.ten), hanhCua(l.cuc.ten)]);
    ra.push(["#MệnhChủ" + gom(l.menhChu), ""]);
    ra.push(["#ThânChủ" + gom(l.thanChu), ""]);
    ra.push(["#ThânCư" + gom(l.thanCu), ""]);
    ra.push(["#" + gom(d.thienThoi.ten), ""]);
    if (d.bo && d.bo.ten) ra.push(["#" + gom(d.bo.ten), ""]);
    $("tag-khoa").innerHTML = ra.map(function (x) { return '<span class="tag' + (x[1] ? " hh hh-" + x[1] : "") + '">' + esc(x[0]) + "</span>"; }).join("");
  }
  // Không vẽ cột cao thấp: người đọc dễ hiểu là bị chấm điểm. Thay bằng: mảng nào dùng ngay được, mảng nào cần rèn và rèn ra sao.
  function veThanh() {
    var l = G().trangThai.la, CH = TV.TONG_LUAN.CHINH;
    var ds = [["Tính cách", "Mệnh"], ["Sự nghiệp", "Quan Lộc"], ["Tài lộc", "Tài Bạch"], ["Tình cảm", "Phu Thê"]];
    $("thanh-dai").innerHTML = ds.map(function (x) {
      var i = chiSoCung(x[1]), c = l.cung[i], sao = c.sao.length ? c.sao : l.cung[(i + 6) % 12].sao;
      var y = sao.map(function (s) {
        var d = CH[s.ten]; if (!d) return "";
        var toi = s.doSang === "H" || s.doSang === "B";
        return "<p>" + esc(s.ten) + (toi ? " · cần rèn mới ra: khi chưa rèn thì " + esc(d.toi) + ". Cách rèn: " + esc(d.ren) + ". Rèn được thì " + esc(d.sang) + "."
          : " · dùng được ngay: " + esc(d.sang) + ".") + "</p>";
      }).join("");
      return "<div><h5>" + x[0] + (c.sao.length ? "" : " (mượn sao cung đối)") + "</h5>" + (y || "<p>Không có chính tinh để xét.</p>") + "</div>";
    }).join("");
  }

  /* ---------- Tab 1: tổng quan (bento) ---------- */
  function khoi(ti, bt, lop, items, rong) {
    items = items.filter(function (x) { return x && x[0]; });
    if (!items.length) return "";
    return '<section class="khoi ' + (lop || "") + (items.length <= 2 ? " it" : "") + (rong ? " md:col-span-2" : "") + '"><h3><span class="bieu-tuong">' + IC[bt] + "</span>" + esc(ti) + "</h3><ul>" +
      items.map(function (x) { return "<li>" + esc(x[0]) + "</li>"; }).join("") + '</ul><button type="button" class="xem-them" data-them>Xem thêm</button></section>';
  }
  function veTab0() {
    var tt = G().trangThai, d = TV.luanTongHop(tt.la), b = d.bo, g = d.thienThoi;
    $("nghe-cach").innerHTML = TV.htmlNghe(tt.la, tt.nangCao);
    var the = TV.htmlTongQuan4(tt.la, tt.van), mo = tt.nangCao && moGoc;
    $("tq-day").hidden = !mo;
    // Bốn thẻ trả lời "bạn là người thế nào, năm nay ra sao" đứng ngay dưới lá số, không nằm cuối trang.
    $("tq4-dau").innerHTML = the;
    if (!tt.nangCao) { $("tq-luoi").innerHTML = ""; return; }
    if (!mo) { $("tq-luoi").innerHTML = '<p class="goi-nang-cao md:col-span-2"><button type="button" class="nut-xem" data-so-sanh>So sánh góc nhìn khác</button></p>'; return; }
    var h = "";
    if (TV.lqlNoiBat) {
      var nb = TV.lqlNoiBat(tt.la, true), thay = {}, ln = [];
      nb.forEach(function (x) { var k = x.cung + "|" + x.e.t; if (!thay[k] && ln.length < 14) { thay[k] = 1; ln.push(x); } });
      if (ln.length) h += '<section class="khoi md:col-span-2 lql-noibat"><h3><span class="bieu-tuong">' + IC.sao + "</span>Điểm đáng chú ý trong lá số của bạn</h3><ul>" +
        ln.map(function (x) { return '<li><button type="button" class="lql-lien" data-xem-cung="' + esc(x.cung) + '">' + esc(x.cung) + "</button> " + esc(x.e.t) + "</li>"; }).join("") + "</ul></section>";
    }
    h += nhTongQuan();
    h += khoi("Điểm sáng tính cách", "sao", "", (b.ten ? [b.manh] : []).concat(g.loi, d.diemTua));
    h += khoi("Thử thách nội tâm", "nui", "son", (b.ten ? [b.vuong] : []).concat(d.deY));
    h += khoi("Luận giải bộ sao chính" + (b.ten ? " · " + b.ten : ""), "saoLon", "xanh", b.ten ? [b.la, b.manh, b.nen, b.mau, d.phaCach] : [b.la], true);
    h += khoi("Mệnh và Thân", "nguoi", "", d.menhThan.concat(d.theTamHop || []));
    h += khoi("Đất dụng võ, hòa hợp", "la", "luc", d.diaLoi.concat(d.nhanHoa));
    h += khoi("Thế đứng và nhịp phát triển", "chi", "", g.nen.concat(d.vong ? [d.vong] : []));
    $("tq-luoi").innerHTML = h;
  }

  /* ---------- Tab 5: tra cứu giáo trình ---------- */
  function veTraCuu() {
    var o = $("tra-cuu");
    var dau = '<p class="lql-canh">Đây là kiến thức chung của giáo trình để tra cứu, không phải lời luận riêng cho lá số của bạn.</p>';
    if (!coDuLieu()) {
      o.innerHTML = dau + "<p>Đang tải…</p>";
      napDuLieu().then(veTraCuu).catch(function () { o.innerHTML = dau + "<p>Chưa tải được dữ liệu, hãy kiểm tra mạng rồi mở lại mục này.</p>"; });
      return;
    }
    var nc = nangCao();
    var nhom = function (ti, ds) { return ds.length ? '<details class="lql-sk tra-nhom"><summary>' + esc(ti) + " <small>" + ds.length + " mục</small></summary>" + lqlHtml(ds, 0) + "</details>" : ""; };
    o.innerHTML = dau + nhom("Nguyên tắc đọc lá số", TV.lqlChung(nc)) + nhom("Quy tắc xem vận hạn", TV.lqlVan(nc)) + nhom("Lý thuyết theo cung", TV.lqlLyThuyet(nc));
  }

  /* ---------- Tab 2: 12 cung ---------- */
  function veTab1() {
    var la = G().trangThai.la, h = "";
    var d = function (nhan, chu, lop) { return chu ? '<div class="' + lop + '"><dt>' + nhan + "</dt><dd>" + esc(chu) + "</dd></div>" : ""; };
    DS_CUNG.forEach(function (ten) {
      var i = chiSoCung(ten), c = la.cung[i], r = TV.tongCung(la, i);
      var nhan = ten === "Thân" ? "Cung Thân" : "Cung " + ten;
      h += '<article class="cung-the" data-cung="' + esc(ten) + '"><h3 data-chon-cung="' + i + '" title="Xem trên lá số">' + esc(nhan) + "<small>" + esc(ten === "Thân" ? "cư " + c.ten + " · " + c.chi : c.can + " " + c.chi) + "</small></h3>" +
        '<dl class="ba-dong">' + d("Tóm tắt", r.tomTat, "y") + d("Nên làm", r.nenLam, "n") + d("Nên tránh", r.canTranh, "r") + "</dl>" +
        '<footer><button type="button" class="nut-xem" data-xem-cung="' + esc(ten) + '">Xem căn cứ tử vi ' + IC.mui + "</button></footer></article>";
    });
    $("cung-luoi").innerHTML = h;
  }
  function veMucLucCung() {
    $("toc-cung").innerHTML = DS_CUNG.map(function (t) { return '<button type="button" class="muc con" data-den-cung="' + esc(t) + '">' + esc(t === "Thân" ? "Cung Thân" : t) + "</button>"; }).join("");
  }
  function denTheCung(ten) {
    datTab(1);
    var the = document.querySelector('.cung-the[data-cung="' + ten + '"]');
    if (!the) return;
    the.scrollIntoView({ behavior: "smooth", block: "center" });
    the.classList.remove("nhay"); void the.offsetWidth; the.classList.add("nhay");
  }

  /* ---------- Tab 3: vận hạn ---------- */
  function canGiuaVanHienTai() {
    var cha = $("dong-thoi-gian"), nut = cha && cha.querySelector(".dv-nut.dang");
    if (cha && nut) cha.scrollLeft = nut.offsetLeft - (cha.clientWidth - nut.offsetWidth) / 2;
  }
  // Sao lưu rơi vào cung Mệnh hoặc cung lưu niên, và ba việc nên ưu tiên trong năm.
  function trongTamNam(kq, v, l) {
    var luu = Object.keys(v.sao).filter(function (k) { return k.indexOf("L.") === 0 && (v.sao[k] === l.raw.menh || v.sao[k] === v.luuNien); })
      .map(function (k) { return k + " ở cung " + l.cung[v.sao[k]].ten; });
    var viec = [], thay = {};
    var them = function (ds) { (ds || []).forEach(function (x) { if (x && x[0] && !thay[x[0]] && viec.length < 3) { thay[x[0]] = 1; viec.push(x[0]); } }); };
    if (kq.luuNien) them(kq.luuNien.anToan);
    if (kq.daiVan) them(kq.daiVan.ghi);
    them(kq.songSat);
    if (kq.luuNien) them(kq.luuNien.tua);
    if (kq.daiVan) them(kq.daiVan.tua);
    them(kq.tieuVan.them);
    return (luu.length ? '<p class="nam-luu"><b>Sao lưu đáng chú ý:</b> ' + esc(luu.join("; ")) + ".</p>" : "") +
      (viec.length ? '<div class="nam-viec"><b>Việc nên ưu tiên hoặc phòng tránh trong năm</b><ol>' + viec.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol></div>" : "");
  }
  // Bấm một thẻ đại vận: hiện phần luận của đúng chặng đó ngay dưới dải thẻ.
  var dvChon = null;
  function veChiTietDaiVan() {
    var o = $("dv-chi-tiet"), tt = G().trangThai, l = tt.la;
    Array.prototype.forEach.call(document.querySelectorAll(".dv-nut"), function (b) {
      b.setAttribute("aria-expanded", String(+b.getAttribute("data-dai-van") === dvChon));
    });
    if (dvChon === null) { o.hidden = true; o.innerHTML = ""; return; }
    var c = l.cung[dvChon], nam = l.amLich.y + c.daiVan - 1;
    var kq = TV.luanVan(l, TV.anVan(l.raw, nam)), d = kq && kq.daiVan;
    if (!d) { o.hidden = true; return; }
    o.innerHTML = '<div class="ct"><div class="ct-dau"><div><h3>' + esc("Đại vận tại cung " + d.ten) + "</h3><p>" +
      esc(d.tuTuoi + " đến " + d.denTuoi + " tuổi · " + d.tuNam + " đến " + d.denNam + " · " + d.chi) + "</p></div>" +
      '<button type="button" class="nut-xem" data-dv-laso="' + dvChon + '">Xem cung trên lá số</button></div>' +
      theYNghia("Ý nghĩa chặng vận 10 năm", danhSachText(d.dong)) +
      theYNghia("Điều cần ghi nhớ", danhSachText(d.ghi)) + theYNghia("Điểm tựa", danhSachText(d.tua)) +
      '<div class="lql-khoi">' + nhHan(dvChon, "dv") + "</div></div>";
    o.hidden = false;
  }
  /* Chọn năm: dùng chung năm xem với lá số (ô #nam-xem), nên đổi ở đâu thì cả trang đổi theo. */
  var bangTu = null, SO_NAM = 12;
  function namNay() { return new Date().getFullYear(); }
  function datNam(y, cuon) {
    var tt = G().trangThai, o = $("nam-xem");
    y = Math.round(+y);
    if (!(y >= Math.max(1900, tt.la.amLich.y) && y <= 2200)) { veTab2(); return; }
    if (y !== tt.namXem) { o.value = y; o.dispatchEvent(new Event("change")); }
    if (cuon) $("nam-noi-bat").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function htmlChonNam(y) {
    return '<div class="nam-chon"><div class="chon-nam"><button type="button" data-nam-buoc="-1" aria-label="Năm trước">‹</button>' +
      '<input type="number" id="nam-chon-o" min="1900" max="2200" inputmode="numeric" aria-label="Chọn năm để xem vận" value="' + y + '">' +
      '<button type="button" data-nam-buoc="1" aria-label="Năm sau">›</button></div>' +
      (y !== namNay() ? '<button type="button" class="nut-xem" data-nam="' + namNay() + '">Về năm nay</button>' : "") + "</div>";
  }
  // Tóm tắt một năm cho bảng: chỉ dùng kết quả luận vận sẵn có, không tự chấm tốt xấu.
  function tomNam(l, y) {
    var v = TV.anVan(l.raw, y), kq = TV.luanVan(l, v), r = { nam: y, can: kq.can, tuoi: v.tuoi, truoc: !!kq.truocSinh, dau: [] };
    if (r.truoc) return r;
    r.tv = kq.tieuVan.ten; r.ln = kq.luuNien ? kq.luuNien.ten : ""; r.dv = kq.daiVan ? kq.daiVan.ten : "";
    if (kq.daiVan && kq.daiVan.tuNam === y) r.dau.push(["Đổi đại vận: " + r.dv, "moc"]);
    if (kq.trung && kq.trung.length) r.dau.push(["Năm dấu ấn: các tầng vận trùng cung", "moc"]);
    (kq.songSat || []).forEach(function (x) { var m = /rơi vào cung (.+?), trùng/.exec(x[0]); if (m) r.dau.push(["Dễ căng: " + m[1], "cang"]); });
    if (kq.luuNien && kq.luuNien.anToan.length) r.dau.push(["Để ý an toàn", "cang"]);
    ["Lộc", "Kỵ"].forEach(function (h) { var i = v.sao["L.Hóa " + h]; if (i >= 0) r.dau.push(["Lưu Hóa " + h + ": " + l.cung[i].ten, h === "Lộc" ? "loc" : "ky"]); });
    return r;
  }
  function veBangNam() {
    var tt = G().trangThai, l = tt.la, xem = tt.namXem, o = $("nam-bang");
    if (bangTu === null || xem < bangTu || xem >= bangTu + SO_NAM) bangTu = Math.max(l.amLich.y, bangTu === null && xem === namNay() ? xem - 1 : xem);
    var hang = "";
    for (var y = bangTu; y < bangTu + SO_NAM; y++) {
      var r = tomNam(l, y), lop = (y === xem ? "dang" : "") + (y < namNay() ? " qua" : "");
      hang += '<tr class="' + lop + '" data-nam="' + y + '"><th scope="row"><button type="button" data-nam="' + y + '"' + (y === xem ? ' aria-current="true"' : "") + ">" + y + "</button><small>" + esc(r.can) + (y === namNay() ? " · năm nay" : "") + '</small></th><td data-l="Tuổi âm">' + r.tuoi + '</td><td data-l="Đại vận">' + esc(r.dv || "Chưa vào") + '</td><td data-l="Trọng tâm">' + esc(r.tv || "") + '</td><td data-l="Kết quả">' + esc(r.ln || "Chưa vào") + '</td><td class="nam-cot-dau">' +
        r.dau.map(function (d) { return '<span class="nam-dau ' + d[1] + '">' + esc(d[0]) + "</span>"; }).join("") + "</td></tr>";
    }
    o.innerHTML = '<div class="nam-bang-dau"><div><h3>Vận hạn ' + bangTu + " – " + (bangTu + SO_NAM - 1) + '</h3><p>Bấm một năm để đọc phần luận của năm đó. Bảng nêu cung và dấu hiệu, không chấm năm tốt hay xấu.</p></div>' +
      '<div class="nam-bang-nut"><button type="button" class="nut-xem" data-nam-trang="-1"' + (bangTu <= l.amLich.y ? " disabled" : "") + ">‹ 12 năm trước</button>" +
      '<button type="button" class="nut-xem" data-nam-trang="1">12 năm sau ›</button></div></div>' +
      '<div class="nam-cuon"><table><thead><tr><th scope="col">Năm</th><th scope="col">Tuổi âm</th><th scope="col">Đại vận</th><th scope="col">Trọng tâm (tiểu vận)</th><th scope="col">Kết quả (lưu niên)</th><th scope="col">Dấu hiệu</th></tr></thead><tbody>' + hang + "</tbody></table></div>";
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-nam-buoc], [data-nam-trang], [data-nam]") : null, tt = G().trangThai;
    if (!t || !tt.la || t.disabled) return;
    if (t.hasAttribute("data-nam-buoc")) {
      var b = t.getAttribute("data-nam-buoc"); datNam(tt.namXem + +b);
      var n = document.querySelector('[data-nam-buoc="' + b + '"]'); if (n) n.focus({ preventScroll: true });
    } else if (t.hasAttribute("data-nam-trang")) {
      bangTu = Math.max(tt.la.amLich.y, bangTu + SO_NAM * +t.getAttribute("data-nam-trang")); datNam(bangTu);
    } else datNam(+t.getAttribute("data-nam"), true);
  });
  document.addEventListener("change", function (e) {
    if (e.target.id !== "nam-chon-o") return;
    datNam(e.target.value); var o = $("nam-chon-o"); if (o) o.focus({ preventScroll: true });
  });
  function veTab2() {
    var tt = G().trangThai, l = tt.la, v = tt.van, namAm = l.amLich.y, CHI = G().CHI;
    var thu = []; for (var k = 0; k < 12; k++) thu.push(k);
    thu.sort(function (a, b) { return l.cung[a].daiVan - l.cung[b].daiVan; });
    $("dong-thoi-gian").innerHTML = thu.map(function (i) {
      var c = l.cung[i], tuoi = c.daiVan, nam = namAm + tuoi - 1;
      var hien = !v.chuaVaoDaiVan && i === v.cungDaiVan, tuoiNay = namNay() - namAm + 1, dangO = tuoiNay >= tuoi && tuoiNay <= tuoi + 9, qua = tuoiNay > tuoi + 9;
      var sao = c.sao.length ? c.sao.map(function (s) { return s.ten; }).join(", ") : "Vô chính diệu";
      return '<button type="button" class="dv-nut' + (hien ? " dang" : qua ? " qua" : "") + '" data-dai-van="' + i + '"' + (hien ? ' aria-current="true"' : "") + ">" +
        (dangO ? '<span class="dv-the">Hiện tại</span>' : hien ? '<span class="dv-the xem">Năm ' + v.namHan + "</span>" : "") + "<b>" + tuoi + "–" + (tuoi + 9) + " tuổi</b><small>" + nam + " – " + (nam + 9) + '</small><div class="dv-cung">' + esc(c.ten) + '</div><div class="dv-sao">' + esc(sao) + "</div></button>";
    }).join("");
    var kq = TV.luanVan(l, v), o = $("nam-noi-bat");
    if (kq.truocSinh) { o.innerHTML = '<p class="text-sm text-[#7a705f]">Năm này trước năm sinh nên chưa có vận.</p>' + htmlChonNam(v.namHan); }
    else {
      var tv = kq.tieuVan, dv = kq.daiVan, ln = kq.luuNien;
      var ox = function (nhan, gt, ph) { return '<div class="nam-o"><small>' + nhan + "</small><b>" + esc(gt) + "</b><span>" + esc(ph || "") + "</span></div>"; };
      o.innerHTML = '<div><p class="bento-nhan">Năm đang xem</p><div class="nam-so">' + esc(kq.nam) + '</div><p class="nam-can">Năm ' + esc(kq.can) + " · " + esc(kq.tuoi) + " tuổi âm</p>" + htmlChonNam(kq.nam) + "</div>" +
        "<div><div class=\"nam-luoi\">" +
        (dv ? ox("Đại vận", dv.ten, dv.tuTuoi + " đến " + dv.denTuoi + " tuổi") : ox("Đại vận", "Chưa vào", "")) +
        ox("Tiểu vận", tv.ten, tv.sao.join(", ")) +
        (ln ? ox("Lưu niên", ln.ten, "kết quả của năm") : "") +
        ox("Lưu Thái Tuế", l.cung[v.cungLuuThaiTue] ? l.cung[v.cungLuuThaiTue].ten : "", "") + "</div>" +
        '<p class="nam-cau">' + esc(tv.cau[0]) + (ln ? " " + esc(ln.ketQua[0]) : "") + "</p>" + trongTamNam(kq, v, l) + "</div>";
      // Đang xem năm khác thì không gọi là "năm nay".
      if (kq.nam !== namNay()) Array.prototype.forEach.call(o.querySelectorAll(".nam-cau, .nam-viec li"), function (x) { x.textContent = x.textContent.replace(/Năm nay/g, "Năm này").replace(/năm nay/g, "năm này"); });
    }
    veBangNam();
    var nc = tt.nangCao;
    veChiTietDaiVan();
    $("dong-thoi-gian").parentNode.hidden = false; $("vh-lql").hidden = !nc; $("vh-day").hidden = !nc;
    $("vh-lql").innerHTML = nc && TV.lqlSucKhoeVan ? '<section class="khoi lql-khoi">' + lqlSucKhoeHtml(TV.lqlSucKhoeVan(), "Luận về hạn nặng và sức khỏe theo bài giảng") + "</section>" : "";
    canGiuaVanHienTai();
  }

  /* ---------- Hiển thị khung ---------- */
  function hienLaSo() {
    $("trong").hidden = true;
    ["sec-laso", "sec-chude", "sec-tomtat", "hop-ban", "sec-luan", "toc", "toc-ngang", "den-hop-ban"].forEach(function (id) { $(id).hidden = false; });
    var nc = nangCao();
    document.body.classList.toggle("co-ban", !nc);
    $("sec-tomtat").hidden = !nc; // Cơ bản: chỉ lá số, hồ sơ nhanh, 10 thẻ và vận hạn
    Array.prototype.forEach.call(document.querySelectorAll('[data-muc="tomtat"]'), function (a) { a.hidden = !nc; });
  }
  function veMucLucNgang() {
    var n = $("toc-ngang");
    if (n.getAttribute("data-xong")) return;
    n.setAttribute("data-xong", "1");
    n.innerHTML = '<a href="#sec-laso" data-muc="laso">Lá số</a><a href="#sec-chude" data-muc="chude">Chủ đề</a><a href="#sec-tomtat" data-muc="tomtat">Biểu đồ</a>' +
      '<a href="#hop-ban" data-muc="hop-ban">Hợp bàn</a><a href="#nghe-cach">Hướng nghề</a><a href="#sec-luan" data-tab="0">Tổng quan</a><a href="#sec-luan" data-tab="1">12 cung</a><a href="#sec-luan" data-tab="2">Vận hạn</a>';
    n.querySelector('[data-muc="tomtat"]').hidden = !nangCao();
  }
  function sauVe(moi) {
    if (moi && $("ss-kq")) { TV.hopBan.xoa(); veSoSanh(); }
    if (moi) setTimeout(veCanhDuLieu, 0); // lá đang xem được lưu sau lượt vẽ // đổi lá số thì bỏ kết quả hợp bàn cũ
    if (moi) { dvChon = null; bangTu = null; }
    var tt = G().trangThai;
    if (!tt.la) return;
    hienLaSo(); veMucLucNgang();
    G().veLien();
    veDauTrang();
    var d = TV.luanTongHop(tt.la);
    veTuKhoa(d); veThanh();
    if (moi) { moGoc = false; hienTai = docForm(); }
    veThanhLa(); veChuDe(moi); apDungPhu();
    veTab0(); veTab1(); veTab2();
    if (!$("tra-cuu-khoi").hidden) veTraCuu();
    var sauNap = function () { veChuDe(); veTab0(); veTab1(); veTab2(); if (cungMo) moCung(cungMo); };
    if (tt.nangCao) { if (!coDuLieu()) napDuLieu().then(sauNap).catch(function () {}); }
    else if (!coDuLieuCoBan()) napCoBan().then(function () { veChuDe(); }).catch(function () {});
    capNhatLuuNut();
    if (moi) { tabHienTai = 0; datTab(0); dongNgan(); setTimeout(function () { $("sec-laso").scrollIntoView({ behavior: "smooth", block: "start" }); }, 80); }
    else {
      datTab(tabHienTai);
      if (cungMo) { var c = cungMo; moCung(c); }
    }
  }

  /* ---------- Thanh tóm tắt, 10 thẻ, phụ tinh ---------- */
  function veThanhLa() {
    var x = hienTai || docForm(), noiSinh = $("kinh-do");
    var p = [x.gioi === "nu" ? "Nữ" : "Nam", ("0" + x.ngay).slice(-2) + "/" + ("0" + x.thang).slice(-2) + "/" + x.nam + (x.lich === "am" ? " (âm lịch)" : ""),
      x.gioChinh || "giờ " + (GIO_TEN[x.gio] || x.gio)];
    if (x.ten) p.unshift(x.ten);
    if (x.kinhDo && noiSinh.selectedIndex > 0) p.push(noiSinh.options[noiSinh.selectedIndex].text);
    $("thanh-la-chu").textContent = p.join(" · ");
  }
  function veChuDe(moi) {
    var tt = G().trangThai;
    var mo = moi ? [] : Array.prototype.map.call(document.querySelectorAll(".cd-the[open]"), function (e) { return e.getAttribute("data-cd"); });
    $("cach-khoi").innerHTML = TV.htmlCach(tt.la, tt.nangCao);
    if (moi) $("khung-khoi").open = !!tt.nangCao;
    $("khung-la").innerHTML = TV.nenTang(tt.la).map(function (x) { return "<div><h5>" + x.ten + "</h5><p>" + esc(x.y) + "</p></div>"; }).join("");
    var them = TV.boSungThe(tt.la, tt.nangCao, namNay());
    $("nen-them").innerHTML = them["nen-tang"] || "";
    $("cd-luoi").innerHTML = TV.htmlChuDe(tt.la, tt.van, tt.nangCao, mo, them);
    $("cd-nhay").innerHTML = Array.prototype.map.call($("cd-luoi").querySelectorAll(".cd-the"), function (d) {
      return '<button type="button" data-nhay="' + d.getAttribute("data-cd") + '">' + esc(d.querySelector("summary").lastChild.textContent) + "</button>";
    }).join("");
    veTrangPhanHoi();
  }
  document.addEventListener("click", function (e) {
    var nut = e.target && e.target.closest ? e.target.closest("[data-nhay]") : null;
    if (!nut) return;
    var the = document.querySelector('.cd-the[data-cd="' + nut.getAttribute("data-nhay") + '"]');
    if (the) { the.open = true; the.scrollIntoView({ behavior: "smooth", block: "start" }); }
  });
  /* ---------- In bản một trang: hồ sơ nhanh và các thẻ, mở hết, bỏ căn cứ ---------- */
  document.addEventListener("click", function (e) {
    if (!e.target || e.target.id !== "in-gon") return;
    Array.prototype.forEach.call(document.querySelectorAll(".cd-the"), function (d) { d.open = true; });
    document.body.classList.add("in-gon");
    window.addEventListener("afterprint", function () { document.body.classList.remove("in-gon"); }, { once: true });
    window.print();
  });

  /* ---------- Tổng hợp phản hồi, ẩn danh ---------- */
  function tongPhanHoi() {
    var kho = docPhanHoi(), the = {}, la = {};
    Object.keys(kho).forEach(function (k) { var p = k.split("#"), id = p[1]; la[p[0]] = 1; the[id] = the[id] || { dung: 0, sai: 0 }; the[id][kho[k]]++; });
    return { soLa: Object.keys(la).length, the: the };
  }
  function vePhanHoiTong() {
    var t = tongPhanHoi(), ids = Object.keys(t.the), b = $("ph-bang"); if (!b) return;
    b.innerHTML = ids.length ? "<table><tr><th>Thẻ</th><th>Đúng</th><th>Chưa đúng</th></tr>" + ids.map(function (id) { return "<tr><td>" + esc(id) + "</td><td>" + t.the[id].dung + "</td><td>" + t.the[id].sai + "</td></tr>"; }).join("") + "</table>" : "<p>Chưa có phản hồi nào.</p>";
  }
  document.addEventListener("toggle", function (e) { if (e.target && e.target.id === "ph-tong" && e.target.open) vePhanHoiTong(); }, true);
  document.addEventListener("click", function (e) {
    if (!e.target || e.target.id !== "ph-xuat") return;
    var a = document.createElement("a"), u = URL.createObjectURL(new Blob([JSON.stringify(tongPhanHoi(), null, 2)], { type: "application/json" }));
    a.href = u; a.download = "phan-hoi-an-danh.json"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 1000);
  });

  /* ---------- So hai người ---------- */
  // Hợp bàn: người thứ nhất là lá số đang xem, người thứ hai do người xem nhập.
  function veSoSanh() {
    var luu = $("hb-luu"); if (!luu) return;
    var ds = docDs();
    $("hb-luu-o").hidden = !ds.length;
    luu.innerHTML = '<option value="">Nhập mới</option>' + ds.map(function (f, i) { return '<option value="' + i + '">' + esc(f.ten || ("Lá số " + f.nam + "/" + f.thang + "/" + f.ngay)) + "</option>"; }).join("");
    if (!$("hb-gio").options.length) $("hb-gio").innerHTML = $("gio").innerHTML;
    if (!$("hb-kd").options.length) $("hb-kd").innerHTML = $("kinh-do").innerHTML;
    TV.hopBan.chuanBi();
    nhoNguoiHai(true);
  }
  // Người thứ hai chỉ nhớ trong phiên này (sessionStorage), đóng trình duyệt là mất.
  var O_NHO = ["hb-ten", "hb-lich", "hb-ngay", "hb-thang", "hb-nam", "hb-nhuan", "hb-gio", "hb-phut", "hb-kd", "hb-gioi", "hb-vai"];
  function nhoNguoiHai(lay) {
    try {
      var v = {};
      if (!lay) {
        O_NHO.forEach(function (id) { var o = $(id); v[id] = o.type === "checkbox" ? o.checked : o.value; });
        sessionStorage.setItem("ml.hb.nguoi2", JSON.stringify(v));
        return;
      }
      if ($("hb-ngay").value || $("hb-ten").value) return;
      v = JSON.parse(sessionStorage.getItem("ml.hb.nguoi2"));
      if (v) O_NHO.forEach(function (id) { var o = $(id); if (o.type === "checkbox") o.checked = !!v[id]; else if (v[id]) o.value = v[id]; });
    } catch (e) { /* bỏ qua */ }
  }
  // Có giờ phút chính xác thì canh giờ suy ra từ đó (mốc canh như trong ô "Giờ sinh").
  function canhCuaPhut(t) { var h = +t.split(":")[0]; return String(h === 23 || h === 0 || h % 2 ? h : h - 1); }
  // Cảnh báo cho lá số đang xem: chỉ Lập Xuân và Tý muộn (sát ranh giờ đã có thẻ riêng).
  function veCanhDuLieu() {
    var o = $("cb-du-lieu"), ds = TV.hopBan.canhBaoGio(MLStore.dang(), "Lá số này").filter(function (x) { return x.loai === "lapxuan" || x.loai === "tymuon"; });
    o.hidden = !ds.length;
    o.innerHTML = ds.map(function (x) { return "<p>⚠ " + esc(x.chu) + "</p>"; }).join("");
  }
  document.addEventListener("change", function (e) {
    if (!e.target) return;
    if (e.target.id === "hb-phut" && e.target.value) $("hb-gio").value = canhCuaPhut(e.target.value);
    if (e.target.id === "hb-gio") $("hb-phut").value = "";
    if (e.target.id !== "hb-luu") return;
    var f = docDs()[+e.target.value];
    if (e.target.value === "" || !f) return;
    $("hb-ten").value = f.ten || ""; $("hb-lich").value = f.lich || "duong";
    $("hb-ngay").value = f.ngay; $("hb-thang").value = f.thang; $("hb-nam").value = f.nam;
    $("hb-nhuan").checked = !!f.nhuan; $("hb-gio").value = f.gio; $("hb-gioi").value = f.gioi;
    $("hb-phut").value = f.gioChinh || ""; $("hb-kd").value = f.kinhDo || "";
    nhoNguoiHai();
  });
  document.addEventListener("input", function (e) { if (e.target.closest && e.target.closest("#hb-phieu")) nhoNguoiHai(); });
  document.addEventListener("change", function (e) { if (e.target.closest && e.target.closest("#hb-phieu")) nhoNguoiHai(); });
  document.addEventListener("submit", function (e) {
    if (!e.target || e.target.id !== "hb-phieu") return;
    e.preventDefault();
    var phut = $("hb-phut").value;
    if (phut) $("hb-gio").value = canhCuaPhut(phut);
    var v = { d: +$("hb-ngay").value, m: +$("hb-thang").value, y: +$("hb-nam").value, gio: $("hb-gio").value, gioi: $("hb-gioi").value, lich: $("hb-lich").value, nhuan: $("hb-nhuan").checked };
    var p = TV.kiemPhieu(v), kq = $("ss-kq");
    if (p.loi) { kq.textContent = "Người thứ hai: " + p.loi; return; }
    try {
      var tt = G().trangThai, ten = $("hb-ten").value.trim();
      var hs = MLStore.tuTuVi({ ten: ten, lich: v.lich, ngay: v.d, thang: v.m, nam: v.y, nhuan: v.nhuan, gio: v.gio, gioi: v.gioi, gioChinh: phut, kinhDo: $("hb-kd").value });
      var A = { la: tt.la, ten: tt.ten || "Bạn", hs: MLStore.dang() };
      var B = { la: TV.anTheoQuyUoc(p.input), ten: ten || "Người kia", hs: hs };
      if (B.ten === A.ten) B.ten += " (người thứ hai)";
      TV.hopBan.ve(A, B);
    } catch (x) { kq.textContent = "Chưa so sánh được: hãy kiểm lại ngày giờ sinh của người thứ hai."; }
  });
  document.addEventListener("toggle", function (e) { if (e.target && e.target.id === "so-sanh" && e.target.open) veSoSanh(); }, true);
  var phuAn = false;
  function datAnPhu(v) {
    // Nâng cao luôn hiện đủ chính tinh, phụ tinh, sao lưu: không cho ẩn.
    if (nangCao()) v = false;
    var nut = $("an-phu"); if (nut) nut.hidden = nangCao();
    phuAn = v; $("luoi").classList.toggle("an-phu", v);
    $("an-phu").setAttribute("aria-pressed", String(v));
    $("an-phu-chu").textContent = v ? "Hiện phụ tinh" : "Ẩn phụ tinh";
  }
  function apDungPhu() {
    var luu = null; try { luu = localStorage.getItem(KHOA_PHU); } catch (e) { }
    datAnPhu(luu === null ? !nangCao() && !G().trangThai.bang : luu === "1");
  }

  /* ---------- Lá số đã lưu (localStorage, chỉ trên máy này) ---------- */
  var TOI_DA = 50, hienTai = null;
  var GIO_TEN = { "0": "Tý sớm", "1": "Sửu", "3": "Dần", "5": "Mão", "7": "Thìn", "9": "Tỵ", "11": "Ngọ", "13": "Mùi", "15": "Thân", "17": "Dậu", "19": "Tuất", "21": "Hợi", "23": "Tý muộn" };
  function docDs() { return MLStore.ds().map(MLStore.sangTuVi); }
  function ghiDs(a) { return MLStore.ghi(a.slice(0, TOI_DA).map(MLStore.tuTuVi)); }
  function docForm() {
    var v = function (n) { var r = document.querySelector("input[name=" + n + "]:checked"); return r ? r.value : ""; };
    return { ten: $("ten").value.trim(), lich: v("lich"), ngay: $("ngay").value, thang: $("thang").value, nam: $("nam").value, nhuan: $("nhuan").checked, gio: $("gio").value, gioi: v("gioi"), gioChinh: $("gio-chinh").value, kinhDo: $("kinh-do").value };
  }
  function khoaLa(x) { return [x.lich, x.ngay, x.thang, x.nam, x.nhuan ? 1 : 0, x.gio, x.gioi].join("|"); }
  function nhanLa(x) { return x.ten || "Lá số " + x.ngay + "/" + x.thang + "/" + x.nam; }
  function moTaLa(x) { return (x.lich === "am" ? "Âm lịch " : "") + x.ngay + "/" + x.thang + "/" + x.nam + (x.nhuan ? " nhuận" : "") + " · giờ " + (GIO_TEN[x.gio] || x.gio) + (x.gioi === "nu" ? " · nữ" : " · nam"); }
  function daLuu(x) { var k = khoaLa(x); return docDs().filter(function (y) { return khoaLa(y) === k; })[0] || null; }
  function luuLa() {
    if (!hienTai) return;
    var ds = docDs(), k = khoaLa(hienTai), co = null;
    ds.forEach(function (y) { if (khoaLa(y) === k) co = y; });
    var ten = $("ten").value.trim();
    if (co) { if (ten) co.ten = ten; co.luc = Date.now(); ds = [co].concat(ds.filter(function (y) { return y !== co; })); }
    else ds.unshift({ id: "l" + Date.now().toString(36), ten: hienTai.ten, lich: hienTai.lich, ngay: hienTai.ngay, thang: hienTai.thang, nam: hienTai.nam, nhuan: hienTai.nhuan, gio: hienTai.gio, gioi: hienTai.gioi, gioChinh: hienTai.gioChinh, kinhDo: hienTai.kinhDo, luc: Date.now() });
    if (!ghiDs(ds)) { $("luu-la-so-chu").textContent = "Không lưu được"; return; }
    veDsLa(); capNhatLuuNut();
  }
  function capNhatLuuNut() {
    var tt = G().trangThai, b = $("luu-la-so");
    b.hidden = !tt.la;
    if (!tt.la || !hienTai) return;
    var co = !!daLuu(hienTai);
    b.setAttribute("aria-pressed", String(co));
    $("luu-la-so-chu").textContent = co ? "Đã lưu" : "Lưu lá số";
    veDsLa();
    b.title = co ? "Lá số này đã nằm trong danh sách đã lưu" : "Lưu lá số này để mở lại nhanh";
  }
  function veDsLa() {
    var ds = docDs(), cur = hienTai ? khoaLa(hienTai) : "";
    $("dsla").hidden = !ds.length;
    $("dsla-ul").innerHTML = ds.map(function (x) {
      return '<li class="dsla-the' + (khoaLa(x) === cur ? " dang" : "") + '"><div class="min-w-0"><span class="ten">' + esc(nhanLa(x)) + '</span><span class="phu-ten">' + esc(moTaLa(x)) + '</span></div>' +
        '<div class="hanh-dong-la"><button type="button" class="nut-mo" data-mo-la="' + esc(x.id) + '">Mở</button><button type="button" class="nut-xoa" data-xoa-la="' + esc(x.id) + '" aria-label="Xóa ' + esc(nhanLa(x)) + '">Xóa</button></div></li>';
    }).join("");
    var nh = $("dsla-nhanh");
    nh.hidden = !ds.length;
    nh.innerHTML = ds.length ? '<span class="nhan">Lá số đã lưu</span>' + ds.slice(0, 5).map(function (x) { return '<button type="button" class="nut-phu" data-mo-la="' + esc(x.id) + '" title="' + esc(moTaLa(x)) + '">' + esc(nhanLa(x)) + "</button>"; }).join("") : "";
  }
  function moLaDaLuu(id) {
    var x = docDs().filter(function (y) { return y.id === id; })[0];
    if (x) dienVaLap(x);
  }
  function dienVaLap(x) {
    $("ten").value = x.ten || "";
    var rl = document.querySelector('input[name=lich][value="' + x.lich + '"]');
    if (rl) { rl.checked = true; rl.dispatchEvent(new Event("change", { bubbles: true })); }
    $("ngay").value = x.ngay; $("thang").value = x.thang; $("nam").value = x.nam;
    $("nhuan").checked = !!x.nhuan; $("gio").value = x.gio;
    $("gio-chinh").value = x.gioChinh || ""; $("kinh-do").value = x.kinhDo || "";
    var rg = document.querySelector('input[name=gioi][value="' + x.gioi + '"]'); if (rg) rg.checked = true;
    if (x.gio === "") return;
    if ($("form").requestSubmit) $("form").requestSubmit(); else $("form").dispatchEvent(new Event("submit", { cancelable: true }));
  }
  function xacNhan(nut, lam, chuXacNhan) {
    if (nut.getAttribute("data-xac")) { lam(); return; }
    var cu = nut.textContent; nut.setAttribute("data-xac", "1"); nut.classList.add("xac"); nut.textContent = chuXacNhan;
    setTimeout(function () { nut.removeAttribute("data-xac"); nut.classList.remove("xac"); nut.textContent = cu; }, 3000);
  }
  function khoiTaoDsLa() {
    veDsLa();
    $("luu-la-so").addEventListener("click", luuLa);
    document.addEventListener("click", function (e) {
      var m = e.target.closest && e.target.closest("[data-mo-la]");
      if (m) { moLaDaLuu(m.getAttribute("data-mo-la")); return; }
      var x = e.target.closest && e.target.closest("[data-xoa-la]");
      if (x) { var id = x.getAttribute("data-xoa-la"); xacNhan(x, function () { ghiDs(docDs().filter(function (y) { return y.id !== id; })); veDsLa(); capNhatLuuNut(); }, "Bấm lần nữa"); }
    });
    $("dsla-xoa-het").addEventListener("click", function () { var b = this; xacNhan(b, function () { ghiDs([]); veDsLa(); capNhatLuuNut(); }, "Bấm lần nữa để xóa hết"); });
  }

  /* ---------- Khởi tạo ---------- */
  /* ---------- Cụm nút nổi, mục lục nhanh, đường vào Hợp bàn ---------- */
  function denHopBan() {
    var khoi = $("hop-ban"), o = $("so-sanh");
    o.open = true; veSoSanh();
    khoi.scrollIntoView({ behavior: "smooth", block: "start" });
    o.classList.remove("nhay"); void o.offsetWidth; o.classList.add("nhay");
  }
  function khoiTaoNutNoi() {
    var khoi = $("nut-noi"), len = $("len-dau"), nut = $("mo-muc-luc"), bang = $("ml-popover");
    var MUC = [["sec-laso", "Lá số 12 cung", "laso"], ["sec-chude", "Chủ đề đời sống", "chude"], ["sec-tomtat", "Biểu đồ bản mệnh", "tomtat"], ["hop-ban", "Hợp bàn", "hop-ban"], ["sec-luan", "Luận giải", "luan"]];
    bang.innerHTML = MUC.map(function (m) { return '<a href="#' + m[0] + '" data-muc="' + m[2] + '">' + m[1] + "</a>"; }).join("") +
      ["Tổng quan", "12 cung", "Vận hạn"].map(function (t, i) { return '<a href="#sec-luan" class="con" data-tab="' + i + '">' + t + "</a>"; }).join("");
    var dong = function () { bang.hidden = true; nut.setAttribute("aria-expanded", "false"); };
    var cuon = function () {
      var hien = window.scrollY > 350 && !$("sec-laso").hidden;
      khoi.classList.toggle("hien", hien); len.classList.toggle("hien", hien);
      if (!hien) dong();
    };
    window.addEventListener("scroll", cuon, { passive: true });
    len.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
    nut.addEventListener("click", function () {
      if (!bang.hidden) { dong(); return; }
      // Mục đang ẩn theo mức xem thì không liệt kê.
      Array.prototype.forEach.call(bang.querySelectorAll("a[data-muc]"), function (a) { a.hidden = $(a.getAttribute("href").slice(1)).hidden; });
      bang.hidden = false; nut.setAttribute("aria-expanded", "true");
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !bang.hidden) { dong(); nut.focus(); } });
    document.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target : null; if (!t) return;
      if (t.closest('a[href="#hop-ban"], #den-hop-ban')) { e.preventDefault(); denHopBan(); }
      else { var a = t.closest("#ml-popover a[data-muc]"); if (a) { e.preventDefault(); $(a.getAttribute("href").slice(1)).scrollIntoView({ behavior: "smooth", block: "start" }); } }
      if (!t.closest("#mo-muc-luc")) dong();
    });
  }

  function khoiTao() {
    var moPhieu = function () { moNgan($("ngan-phieu")); };
    $("mo-phieu").addEventListener("click", moPhieu);
    Array.prototype.forEach.call(document.querySelectorAll("[data-mo-phieu]"), function (b) { b.addEventListener("click", moPhieu); });
    $("lop-phu").addEventListener("click", function () { dongNgan(); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-dong]"), function (b) { b.addEventListener("click", function () { dongNgan(); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && ngan) dongNgan(); });
    document.addEventListener("click", function (e) {
      var t = e.target.closest && e.target.closest("[data-bat-nang-cao], [data-nang-cao]");
      if (!t) return;
      var i = t.getAttribute("data-nang-cao"), sao = t.getAttribute("data-ten-sao");
      document.querySelector('[data-chedo="nangcao"]').click();
      if (i !== null) napDuLieu().then(function () { G().chonCung(+i); moYNghia("sao", +i, sao); });
    });
    document.addEventListener("click", function (e) {
      var t = e.target.closest && e.target.closest("[data-so-sanh], [data-goc], #mo-tra-cuu");
      if (!t) return;
      if (t.hasAttribute("data-goc")) { t.nextElementSibling.hidden = false; t.hidden = true; return; }
      if (t.hasAttribute("data-so-sanh")) { moGoc = true; veTab0(); return; }
      var k = $("tra-cuu-khoi"); k.hidden = !k.hidden; t.setAttribute("aria-expanded", String(!k.hidden));
      if (!k.hidden && G().trangThai.la) veTraCuu();
    });
    $("cung-truoc").addEventListener("click", function () { cungKe(-1); });
    $("cung-sau").addEventListener("click", function () { cungKe(1); });

    // Tab: bấm và phím mũi tên
    Array.prototype.forEach.call(document.querySelectorAll(".tab-bar [data-tab]"), function (b) {
      b.addEventListener("click", function () { datTab(+b.getAttribute("data-tab")); });
      b.addEventListener("keydown", function (e) {
        var k = +b.getAttribute("data-tab");
        if (e.key === "ArrowRight") { e.preventDefault(); datTab((k + 1) % 3, true); }
        if (e.key === "ArrowLeft") { e.preventDefault(); datTab((k + 2) % 3, true); }
      });
    });
    // Mục lục (dọc và ngang)
    document.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("[data-tab], [data-den-cung], [data-xem-cung], [data-chon-cung], [data-dai-van], [data-dv-laso], [data-them], a[href^='#luan-']") : null;
      if (!t) return;
      var inTabBar = t.closest(".tab-bar");
      if (t.hasAttribute("data-den-cung")) { denTheCung(t.getAttribute("data-den-cung")); return; }
      if (t.hasAttribute("data-xem-cung")) { moCung(t.getAttribute("data-xem-cung")); return; }
      if (t.hasAttribute("data-chon-cung")) { G().chonCung(+t.getAttribute("data-chon-cung")); return; }
      if (t.hasAttribute("data-dai-van")) {
        var chon = +t.getAttribute("data-dai-van");
        dvChon = dvChon === chon ? null : chon;
        G().chonCung(chon); veChiTietDaiVan();
        if (dvChon !== null) $("dv-chi-tiet").scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }
      if (t.hasAttribute("data-dv-laso")) { G().chonCung(+t.getAttribute("data-dv-laso")); $("sec-laso").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      if (t.hasAttribute("data-them")) { t.parentNode.classList.toggle("mo"); t.textContent = t.parentNode.classList.contains("mo") ? "Thu gọn" : "Xem thêm"; return; }
      if (t.matches("a[href^='#luan-']")) { e.preventDefault(); moMuc(t.getAttribute("href").slice(1)); return; }
      if (t.hasAttribute("data-tab") && !inTabBar) { e.preventDefault(); datTab(+t.getAttribute("data-tab")); $("sec-luan").scrollIntoView({ behavior: "smooth", block: "start" }); }
    });

    // Rê chuột lên một cung: tô nhẹ tam phương và cung xung chiếu
    var boTo = function () { Array.prototype.forEach.call(document.querySelectorAll(".o.truoc"), function (o) { o.classList.remove("truoc"); }); };
    if (window.matchMedia("(hover: hover)").matches) {
      $("luoi").addEventListener("mouseover", function (e) {
        var o = e.target.closest(".o"); boTo();
        if (!o) return;
        var i = +o.getAttribute("data-i");
        [4, 6, 8].forEach(function (k) { var x = $("luoi").querySelector('.o[data-i="' + (i + k) % 12 + '"]'); if (x) x.classList.add("truoc"); });
      });
      $("luoi").addEventListener("mouseleave", boTo);
    }

    // Ẩn hiện phụ tinh
    var luuAn = function (v) { datAnPhu(v); try { localStorage.setItem(KHOA_PHU, v ? "1" : "0"); } catch (e) { } };
    $("an-phu").addEventListener("click", function () { luuAn(!phuAn); });
    // Xem thêm bàng tinh thì phải hiện phụ tinh.
    $("bang-phu").addEventListener("click", function () { if (G().trangThai.bang) datAnPhu(false); else apDungPhu(); });
    if ("ResizeObserver" in window) new ResizeObserver(function () { if (G().trangThai.la && !$("luoi").hidden) G().veLien(); }).observe($("luoi"));

    // Mục lục tự đánh dấu mục đang xem
    var muc = ["sec-laso", "sec-chude", "sec-tomtat", "hop-ban", "sec-luan"], hien = {};
    var chonMuc = function (id) {
      var ten = id.replace("sec-", "");
      Array.prototype.forEach.call(document.querySelectorAll("[data-muc]"), function (a) { a.classList.toggle("dang", a.getAttribute("data-muc") === ten); });
    };
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { hien[e.target.id] = e.isIntersecting; });
        for (var k = 0; k < muc.length; k++) if (hien[muc[k]]) { chonMuc(muc[k]); return; }
      }, { rootMargin: "-25% 0px -60% 0px" });
      muc.forEach(function (id) { io.observe($(id)); });
    }
    khoiTaoNutNoi();

    veMucLucCung();
    // Lần đầu vào trang: mở sẵn biểu mẫu
    // Mở đúng lá số đang xem (từ đường dẫn hoặc từ trang khác); chưa có thì mở sẵn biểu mẫu.
    var dang = MLStore.moDau();
    if (!dang) { setTimeout(moPhieu, 250); return; }
    setTimeout(function () {
      var f = MLStore.sangTuVi(dang);
      if (f.gio !== "") { dienVaLap(f); return; }
      $("ngay").value = f.ngay; $("thang").value = f.thang; $("nam").value = f.nam;
      moPhieu(); $("loi").textContent = "Lá số đang xem chưa rõ giờ sinh. Tử Vi cần giờ để an sao."; $("loi").hidden = false;
    }, 0);
  }

  khoiTaoDsLa();
  TV.ui = { sauVe: sauVe, moYNghia: moYNghia, cuonToiKhung: cuonToiKhung, moCung: moCung, moMuc: moMuc, datTab: datTab };
  khoiTao();
})();
