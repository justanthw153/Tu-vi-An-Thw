<<<<<<< HEAD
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
  var KHOA_PHU = "tuvi.anphu";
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
  function mucTheo(s, nhan) {
    var hs = s.querySelectorAll(".lm-muc > h4");
    for (var i = 0; i < hs.length; i++) if (hs[i].textContent.trim().toUpperCase().indexOf(nhan) === 0) return hs[i].parentNode;
    return null;
  }
  function tomTatCung(ten) {
    var id = idLuan(ten), s = id && $(id), tom = "", nen = "";
    if (!s || s.hidden || !s.firstElementChild) return { tom: "", nen: "" };
    var kqm = mucTheo(s, "KẾT QUẢ"), kli = kqm && kqm.querySelector("li, p");
    if (kli) tom = kli.textContent.trim();
    var m = mucTheo(s, "LÀ GÌ"), p = m && m.querySelector("p");
    if (!tom && p) tom = p.textContent.trim();
    if (!tom) { var g = s.querySelector(".lm-ghi p, .lm-mo p, .lm-muc p"); if (g) tom = g.textContent.trim(); }
    var n = mucTheo(s, "NÊN LÀM"), li = n && n.querySelector("li, p");
    if (li) nen = li.textContent.trim();
    return { tom: tom, nen: nen };
  }
  function hanhCua(t) { var m = /(Kim|Mộc|Thủy|Hỏa|Thổ)/.exec(t || ""); return m ? m[1] : ""; }

  /* ---------- Kiến thức bổ sung (bài giảng Lê Quang Lăng, js/luan-lql.js) ---------- */
  function lqlHtml(ds, moSan) {
    return ds.map(function (e, k) {
      var kh = e.k ? '<p class="lql-khuyen"><b>Lời khuyên:</b> ' + esc(e.k) + "</p>" : "";
      return '<details class="lql' + (e.l ? " " + e.l : "") + '"' + (k < (moSan === undefined ? 2 : moSan) ? " open" : "") + "><summary>" + esc(e.t) + "</summary><ul>" +
        e.y.map(function (y) { return "<li>" + esc(y) + "</li>"; }).join("") + "</ul>" + kh + "</details>";
    }).join("");
  }
  // Luận về sức khỏe và tuổi thọ: chỉ ở Nâng cao, gấp sẵn, có cảnh báo.
  var CANH_BAO_SK = "Đây là luận theo bài giảng, không phải sự thật đã định. Thực tế luôn quan trọng hơn lá số. Khi có dấu hiệu bất thường về sức khỏe, hãy gặp bác sĩ; đừng dùng phần này để tự chẩn đoán hay tự quyết định điều trị.";
  function lqlSucKhoeHtml(ds, tieuDe) {
    if (!ds.length) return "";
    return '<details class="lql-sk"><summary>' + esc(tieuDe) + " <small>" + ds.length + ' mục · bấm để xem</small></summary><p class="lql-canh">' + esc(CANH_BAO_SK) + "</p>" + lqlHtml(ds, 0) + "</details>";
  }
  function skCung(i) { var tt = G().trangThai; return tt.nangCao && TV.lqlSucKhoe ? '<section class="lql-khoi">' + lqlSucKhoeHtml(TV.lqlSucKhoe(tt.la, i), "Luận về sức khỏe theo các sao trong cung này") + "</section>" : ""; }
  function lqlKhoiCung(i) {
    if (!TV.lqlCung || i < 0) return "";
    var tt = G().trangThai, ds = TV.lqlCung(tt.la, i, tt.nangCao);
    if (!ds.length) return skCung(i);
    return '<section class="lql-khoi"><h3>Ý bổ sung theo sao trong cung này <small>' + ds.length + " mục</small></h3>" + lqlHtml(ds, 2) + "</section>" + skCung(i);
  }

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
  function moCung(ten) {
    var id = idLuan(ten), s = id && $(id);
    if (!s || !s.firstElementChild) return;
    var tt = G().trangThai, la = tt.la;
    var goc = s.firstElementChild.cloneNode(true);
    Array.prototype.forEach.call(goc.querySelectorAll("[id]"), function (n) { n.removeAttribute("id"); });
    var h2 = goc.querySelector("h2"); if (h2) h2.remove();
    $("ngan-cung-than").innerHTML = "";
    $("ngan-cung-than").appendChild(goc);
    var khoiLql = lqlKhoiCung(chiSoCung(ten));
    if (khoiLql) { var dv = document.createElement("div"); dv.innerHTML = khoiLql; while (dv.firstChild) $("ngan-cung-than").appendChild(dv.firstChild); }
    $("ngan-cung-ten").textContent = ten === "Thân" ? "Cung Thân" : "Cung " + ten;
    cungMo = ten;
    var i = chiSoCung(ten);
    if (i >= 0 && la) G().chonCung(i);
    moNgan($("ngan-cung"));
    $("ngan-cung-than").scrollTop = 0;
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
    if (id === "luan-tong" || id === "luan-hoa") { datTab(0); $("tq-day").open = true; cuonToi($("tq-day")); return; }
    if (id === "luan-van") { datTab(2); cuonToi($("vh-day")); return; }
    for (var k = 0; k < DS_CUNG.length; k++) if (idLuan(DS_CUNG[k]) === id) { moCung(DS_CUNG[k]); return; }
  }
  function cuonToi(el) { if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }

  /* ---------- Tab ---------- */
  function datTab(n, tuBanPhim) {
    tabHienTai = n;
    for (var k = 0; k < 4; k++) {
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
  function doSangCung(l, i) {
    var M = G().MUC_SANG, c = l.cung[i], ds = c.sao, muon = false;
    if (!ds.length) { ds = l.cung[(i + 6) % 12].sao; muon = true; }
    var sat = c.phu.filter(function (s) { return SAT.indexOf(s.ten) >= 0; }).length;
    if (!ds.length) return { v: 0, muon: muon, sat: sat };
    var tong = 0; ds.forEach(function (s) { tong += M[s.doSang] || 0; });
    return { v: tong / ds.length, muon: muon, sat: sat };
  }
  function veThanh() {
    var l = G().trangThai.la, TEN = G().TEN_SANG;
    var ds = [["Tính cách", "Mệnh"], ["Sự nghiệp", "Quan Lộc"], ["Tài lộc", "Tài Bạch"], ["Tình cảm", "Phu Thê"]];
    var chu = ["", "sáng thấp", "sáng vừa", "sáng khá", "sáng cao", "sáng rất cao"];
    $("thanh-dai").innerHTML = ds.map(function (x) {
      var i = chiSoCung(x[1]), d = doSangCung(l, i), muc = Math.round(d.v);
      var nhan = (chu[muc] || "chưa rõ") + (d.muon ? ", mượn đối cung" : "") + (d.sat ? ", " + d.sat + " sát tinh" : "");
      return '<div class="thanh-dong"><span>' + x[0] + '</span><div class="thanh-nen" role="img" aria-label="' + esc(x[0] + ": " + nhan) + '"><i style="width:' + Math.max(6, Math.round(d.v / 5 * 100)) + '%"></i></div><em>' + esc(nhan) + "</em></div>";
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
    var h = "";
    if (TV.lqlNoiBat) {
      var nb = TV.lqlNoiBat(tt.la, tt.nangCao), thay = {}, ln = [];
      nb.forEach(function (x) { var k = x.cung + "|" + x.e.t; if (!thay[k] && ln.length < 14) { thay[k] = 1; ln.push(x); } });
      if (ln.length) h += '<section class="khoi md:col-span-2 lql-noibat"><h3><span class="bieu-tuong">' + IC.sao + "</span>Điểm đáng chú ý trong lá số của bạn</h3><ul>" +
        ln.map(function (x) { return '<li><button type="button" class="lql-lien" data-xem-cung="' + esc(x.cung) + '">' + esc(x.cung) + "</button> " + esc(x.e.t) + "</li>"; }).join("") + "</ul></section>";
    }
    h += khoi("Điểm sáng tính cách", "sao", "", (b.ten ? [b.manh] : []).concat(g.loi, d.diemTua));
    h += khoi("Thử thách nội tâm", "nui", "son", (b.ten ? [b.vuong] : []).concat(d.deY));
    h += khoi("Luận giải bộ sao chính" + (b.ten ? " · " + b.ten : ""), "saoLon", "xanh", b.ten ? [b.la, b.manh, b.nen, b.mau, d.phaCach] : [b.la], true);
    h += khoi("Mệnh và Thân", "nguoi", "", d.menhThan.concat(d.theTamHop || []));
    h += khoi("Đất dụng võ, hòa hợp", "la", "luc", d.diaLoi.concat(d.nhanHoa));
    h += khoi("Thế đứng và nhịp phát triển", "chi", "", g.nen.concat(d.vong ? [d.vong] : []));
    if (TV.lqlChung) {
      var ch = TV.lqlChung(tt.nangCao);
      if (ch.length) h += '<section class="khoi md:col-span-2 lql-khoi lql-chung"><h3><span class="bieu-tuong">' + IC.la + "</span>Nguyên tắc đọc lá số <small>" + ch.length + " mục</small></h3>" + lqlHtml(ch, 0) + "</section>";
    }
    $("tq-luoi").innerHTML = h;
    var day = $("tq-day-noi");
    if (!day.querySelector("#luan-tong")) { day.appendChild($("luan-tong")); day.appendChild($("luan-hoa")); }
  }

  /* ---------- Tab 2: 12 cung ---------- */
  function saoCung(c) {
    var hs = hanhMap();
    if (!c.sao.length) return '<span class="vcd">Vô chính diệu</span>';
    return c.sao.map(function (s) { return '<span class="t hh-' + (hs[s.ten] || "x") + (hs[s.ten] ? "" : "") + ' hh">' + esc(s.ten) + ' <em class="sang s-' + esc(s.doSang) + '">' + esc(s.doSang) + "</em></span>"; }).join("");
  }
  function soLql(i) { var tt = G().trangThai; return TV.lqlCung ? TV.lqlCung(tt.la, i, tt.nangCao).length : 0; }
  function veTab1() {
    var la = G().trangThai.la, h = "";
    DS_CUNG.forEach(function (ten) {
      var i = chiSoCung(ten), c = la.cung[i], tom = tomTatCung(ten).tom;
      var nhan = ten === "Thân" ? "Cung Thân" : "Cung " + ten;
      h += '<article class="cung-the" data-cung="' + esc(ten) + '"><h3 data-chon-cung="' + i + '" title="Xem trên lá số">' + esc(nhan) + "<small>" + esc(ten === "Thân" ? "cư " + c.ten + " · " + c.chi : c.can + " " + c.chi) + "</small></h3>" +
        '<div class="cung-sao">' + saoCung(c) + '</div><p class="cung-tom">' + esc(tom || "Phần luận của cung này đang được soạn.") + "</p>" +
        '<footer><button type="button" class="nut-xem" data-xem-cung="' + esc(ten) + '">Xem chi tiết ' + IC.mui + "</button>" + (soLql(i) ? '<span class="lql-dem">+' + soLql(i) + " ý bổ sung</span>" : "") + "</footer></article>";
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
  function veTab2() {
    var tt = G().trangThai, l = tt.la, v = tt.van, namAm = l.amLich.y, CHI = G().CHI;
    var thu = []; for (var k = 0; k < 12; k++) thu.push(k);
    thu.sort(function (a, b) { return l.cung[a].daiVan - l.cung[b].daiVan; });
    $("dong-thoi-gian").innerHTML = thu.map(function (i) {
      var c = l.cung[i], tuoi = c.daiVan, nam = namAm + tuoi - 1;
      var hien = !v.chuaVaoDaiVan && i === v.cungDaiVan, qua = v.tuoi > tuoi + 9;
      var sao = c.sao.length ? c.sao.map(function (s) { return s.ten; }).join(", ") : "Vô chính diệu";
      return '<button type="button" class="dv-nut' + (hien ? " dang" : qua ? " qua" : "") + '" data-dai-van="' + i + '"' + (hien ? ' aria-current="true"' : "") + ">" +
        (hien ? '<span class="dv-the">Hiện tại</span>' : "") + "<b>" + tuoi + "–" + (tuoi + 9) + " tuổi</b><small>" + nam + " – " + (nam + 9) + '</small><div class="dv-cung">' + esc(c.ten) + '</div><div class="dv-sao">' + esc(sao) + "</div></button>";
    }).join("");
    var kq = TV.luanVan(l, v), o = $("nam-noi-bat");
    if (kq.truocSinh) { o.innerHTML = '<p class="text-sm text-[#7a705f]">Năm này trước năm sinh nên chưa có vận.</p>'; }
    else {
      var tv = kq.tieuVan, dv = kq.daiVan, ln = kq.luuNien;
      var ox = function (nhan, gt, ph) { return '<div class="nam-o"><small>' + nhan + "</small><b>" + esc(gt) + "</b><span>" + esc(ph || "") + "</span></div>"; };
      o.innerHTML = '<div><p class="bento-nhan">Năm đang xem</p><div class="nam-so">' + esc(kq.nam) + '</div><p class="nam-can">Năm ' + esc(kq.can) + " · " + esc(kq.tuoi) + " tuổi âm</p></div>" +
        "<div><div class=\"nam-luoi\">" +
        (dv ? ox("Đại vận", dv.ten, dv.tuTuoi + " đến " + dv.denTuoi + " tuổi") : ox("Đại vận", "Chưa vào", "")) +
        ox("Tiểu vận", tv.ten, tv.sao.join(", ")) +
        (ln ? ox("Lưu niên", ln.ten, "kết quả của năm") : "") +
        ox("Lưu Thái Tuế", l.cung[v.cungLuuThaiTue] ? l.cung[v.cungLuuThaiTue].ten : "", "") + "</div>" +
        '<p class="nam-cau">' + esc(tv.cau[0]) + (ln ? " " + esc(ln.ketQua[0]) : "") + "</p></div>";
    }
    var vl = $("vh-lql"), skv = G().trangThai.nangCao && TV.lqlSucKhoeVan ? lqlSucKhoeHtml(TV.lqlSucKhoeVan(), "Luận về hạn nặng và sức khỏe theo bài giảng") : "";
    if (vl && TV.lqlVan) { var qv = TV.lqlVan(G().trangThai.nangCao); vl.innerHTML = qv.length ? '<section class="khoi lql-khoi"><h3><span class="bieu-tuong">' + IC.la + "</span>Quy tắc xem hạn bổ sung <small>" + qv.length + " mục</small></h3>" + lqlHtml(qv, 0) + "</section>" : ""; if (skv) vl.innerHTML += '<section class="khoi lql-khoi">' + skv + "</section>"; }
    var vd = $("vh-day");
    if (!vd.querySelector("#luan-van")) vd.appendChild($("luan-van"));
    canGiuaVanHienTai();
  }

  /* ---------- Tab 4: lời khuyên ---------- */
  function theHanhDong(ti, lop, items, ghiChu) {
    items = items.filter(function (x) { return x && x[0]; });
    if (!items.length) return "";
    return '<section class="khoi hanh-dong ' + lop + (items.length <= 3 ? " it" : "") + '"><h3><span class="bieu-tuong">' + IC.tick + "</span>" + esc(ti) + "</h3><ul>" +
      items.map(function (x) { return "<li>" + IC.tick + "<span>" + esc(x[0]) + "</span></li>"; }).join("") + "</ul>" + (ghiChu || "") + '<button type="button" class="xem-them" data-them>Xem thêm</button></section>';
  }
  function veTab3() {
    var tt = G().trangThai, l = tt.la, d = TV.luanTongHop(l), kq = TV.luanVan(l, tt.van), b = d.bo, g = d.thienThoi;
    var h = "";
    h += theHanhDong("Việc nên làm", "", (b.ten ? [b.nen] : []).concat(g.nen));
    h += theHanhDong("Điều cần để ý", "luu-y", d.deY);
    h += theHanhDong("Điểm tựa của bạn", "tua", d.diemTua);
    var van = [];
    if (!kq.truocSinh && !kq.chua) {
      if (kq.daiVan && kq.daiVan.ghi) van = van.concat(kq.daiVan.ghi);
      if (kq.luuNien && kq.luuNien.anToan) van = van.concat(kq.luuNien.anToan);
      if (kq.luuNien && kq.luuNien.tua) van = van.concat(kq.luuNien.tua);
      if (kq.songSat) van = van.concat(kq.songSat);
    }
    h += theHanhDong("Chuẩn bị cho năm " + kq.nam, "chuan-bi", van);
    h += '<section class="khoi md:col-span-2"><h3><span class="bieu-tuong">' + IC.la + "</span>Nên đọc tiếp</h3><div class=\"doc-tiep\">" +
      d.doc.map(function (x) { return '<button type="button" class="nut-xem" data-xem-cung="' + esc(x.ten) + '" title="' + esc(x.ly) + '">Cung ' + esc(x.ten) + " " + IC.mui + "</button>"; }).join("") +
      '</div><p class="mt-3 text-xs text-[#7a705f]">' + esc(d.goiY[0]) + "</p></section>";
    $("loi-khuyen").innerHTML = h;
  }

  /* ---------- Hiển thị khung ---------- */
  function hienLaSo() {
    $("trong").hidden = true;
    ["sec-laso", "sec-tomtat", "sec-luan", "toc", "toc-ngang"].forEach(function (id) { $(id).hidden = false; });
  }
  function veMucLucNgang() {
    var n = $("toc-ngang");
    if (n.getAttribute("data-xong")) return;
    n.setAttribute("data-xong", "1");
    n.innerHTML = '<a href="#sec-laso" data-muc="laso">Lá số</a><a href="#sec-tomtat" data-muc="tomtat">Tóm tắt</a>' +
      '<a href="#sec-luan" data-tab="0">Tổng quan</a><a href="#sec-luan" data-tab="1">12 cung</a><a href="#sec-luan" data-tab="2">Vận hạn</a><a href="#sec-luan" data-tab="3">Lời khuyên</a>';
  }
  function sauVe(moi) {
    var tt = G().trangThai;
    if (!tt.la) return;
    hienLaSo(); veMucLucNgang();
    G().veLien();
    veDauTrang();
    var d = TV.luanTongHop(tt.la);
    veTuKhoa(d); veThanh();
    veTab0(); veTab1(); veTab2(); veTab3();
    if (moi) hienTai = docForm();
    capNhatLuuNut();
    if (moi) { datTab(0); dongNgan(); setTimeout(function () { $("sec-laso").scrollIntoView({ behavior: "smooth", block: "start" }); }, 80); }
    else {
      datTab(tabHienTai);
      if (cungMo) { var c = cungMo; moCung(c); }
    }
  }

  /* ---------- Lá số đã lưu (localStorage, chỉ trên máy này) ---------- */
  var KHOA_DS = "tuvi.dsla", TOI_DA = 30, hienTai = null;
  var GIO_TEN = { "0": "Tý sớm", "1": "Sửu", "3": "Dần", "5": "Mão", "7": "Thìn", "9": "Tỵ", "11": "Ngọ", "13": "Mùi", "15": "Thân", "17": "Dậu", "19": "Tuất", "21": "Hợi", "23": "Tý muộn" };
  function docDs() { try { var a = JSON.parse(localStorage.getItem(KHOA_DS) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function ghiDs(a) { try { localStorage.setItem(KHOA_DS, JSON.stringify(a.slice(0, TOI_DA))); return true; } catch (e) { return false; } }
  function docForm() {
    var v = function (n) { var r = document.querySelector("input[name=" + n + "]:checked"); return r ? r.value : ""; };
    return { ten: $("ten").value.trim(), lich: v("lich"), ngay: $("ngay").value, thang: $("thang").value, nam: $("nam").value, nhuan: $("nhuan").checked, gio: $("gio").value, gioi: v("gioi") };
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
    else ds.unshift({ id: "l" + Date.now().toString(36), ten: hienTai.ten, lich: hienTai.lich, ngay: hienTai.ngay, thang: hienTai.thang, nam: hienTai.nam, nhuan: hienTai.nhuan, gio: hienTai.gio, gioi: hienTai.gioi, luc: Date.now() });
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
    if (!x) return;
    $("ten").value = x.ten || "";
    var rl = document.querySelector('input[name=lich][value="' + x.lich + '"]');
    if (rl) { rl.checked = true; rl.dispatchEvent(new Event("change", { bubbles: true })); }
    $("ngay").value = x.ngay; $("thang").value = x.thang; $("nam").value = x.nam;
    $("nhuan").checked = !!x.nhuan; $("gio").value = x.gio;
    var rg = document.querySelector('input[name=gioi][value="' + x.gioi + '"]'); if (rg) rg.checked = true;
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
  function khoiTao() {
    var moPhieu = function () { moNgan($("ngan-phieu")); };
    $("mo-phieu").addEventListener("click", moPhieu);
    Array.prototype.forEach.call(document.querySelectorAll("[data-mo-phieu]"), function (b) { b.addEventListener("click", moPhieu); });
    $("lop-phu").addEventListener("click", function () { dongNgan(); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-dong]"), function (b) { b.addEventListener("click", function () { dongNgan(); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && ngan) dongNgan(); });
    $("cung-truoc").addEventListener("click", function () { cungKe(-1); });
    $("cung-sau").addEventListener("click", function () { cungKe(1); });

    // Tab: bấm và phím mũi tên
    Array.prototype.forEach.call(document.querySelectorAll(".tab-bar [data-tab]"), function (b) {
      b.addEventListener("click", function () { datTab(+b.getAttribute("data-tab")); });
      b.addEventListener("keydown", function (e) {
        var k = +b.getAttribute("data-tab");
        if (e.key === "ArrowRight") { e.preventDefault(); datTab((k + 1) % 4, true); }
        if (e.key === "ArrowLeft") { e.preventDefault(); datTab((k + 3) % 4, true); }
      });
    });
    // Mục lục (dọc và ngang)
    document.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("[data-tab], [data-den-cung], [data-xem-cung], [data-chon-cung], [data-dai-van], [data-them], a[href^='#luan-']") : null;
      if (!t) return;
      var inTabBar = t.closest(".tab-bar");
      if (t.hasAttribute("data-den-cung")) { denTheCung(t.getAttribute("data-den-cung")); return; }
      if (t.hasAttribute("data-xem-cung")) { moCung(t.getAttribute("data-xem-cung")); return; }
      if (t.hasAttribute("data-chon-cung")) { G().chonCung(+t.getAttribute("data-chon-cung")); $("sec-laso").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      if (t.hasAttribute("data-dai-van")) { G().chonCung(+t.getAttribute("data-dai-van")); $("sec-laso").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      if (t.hasAttribute("data-them")) { t.parentNode.classList.toggle("mo"); t.textContent = t.parentNode.classList.contains("mo") ? "Thu gọn" : "Xem thêm"; return; }
      if (t.matches("a[href^='#luan-']")) { e.preventDefault(); moMuc(t.getAttribute("href").slice(1)); return; }
      if (t.hasAttribute("data-tab") && !inTabBar) { e.preventDefault(); datTab(+t.getAttribute("data-tab")); $("sec-luan").scrollIntoView({ behavior: "smooth", block: "start" }); }
    });

    // Ẩn hiện phụ tinh
    var an = false; try { an = localStorage.getItem(KHOA_PHU) === "1"; } catch (e) { }
    var datAn = function (v) {
      an = v; $("luoi").classList.toggle("an-phu", v);
      $("an-phu").setAttribute("aria-pressed", String(v));
      $("an-phu-chu").textContent = v ? "Hiện phụ tinh" : "Ẩn phụ tinh";
      try { localStorage.setItem(KHOA_PHU, v ? "1" : "0"); } catch (e) { }
    };
    $("an-phu").addEventListener("click", function () { datAn(!an); });
    datAn(an);
    if ("ResizeObserver" in window) new ResizeObserver(function () { if (G().trangThai.la && !$("luoi").hidden) G().veLien(); }).observe($("luoi"));

    // Mục lục tự đánh dấu mục đang xem
    var muc = ["sec-laso", "sec-tomtat", "sec-luan"], hien = {};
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
    // Nút lên đầu trang
    var len = $("len-dau");
    window.addEventListener("scroll", function () { len.classList.toggle("hien", window.scrollY > 700); }, { passive: true });
    len.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

    veMucLucCung();
    // Lần đầu vào trang: mở sẵn biểu mẫu
    var daLuu = null; try { daLuu = localStorage.getItem("tuvi.thongtin"); } catch (e) { }
    if (!daLuu) setTimeout(moPhieu, 250);
  }

  khoiTaoDsLa();
  TV.ui = { sauVe: sauVe, moCung: moCung, moMuc: moMuc, tomTatCung: tomTatCung, datTab: datTab };
  khoiTao();
})();
=======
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
  var ID_CO_DINH = { "Mệnh": "luan-menh", "Tật Ách": "luan-tat", "Quan Lộc": "luan-quan", "Tài Bạch": "luan-tai", "Phu Thê": "luan-phu", "Thân": "luan-than" };// Lớp giao diện mới: tab luận giải, thẻ tóm tắt, ngăn kéo, mục lục, dòng thời gian vận hạn, thẻ lời khuyên.
// Không chứa quy tắc an sao hay luận giải: chỉ sắp xếp lại dữ liệu từ giaodien.js, luan-*.js, vanhan.js.// Lớp giao diện mới: tab luận giải, thẻ tóm tắt, ngăn kéo, mục lục, dòng thời gian vận hạn, thẻ lời khuyên.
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
  var KHOA_PHU = "tuvi.anphu";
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
  function mucTheo(s, nhan) {
    var hs = s.querySelectorAll(".lm-muc > h4");
    for (var i = 0; i < hs.length; i++) if (hs[i].textContent.trim().toUpperCase().indexOf(nhan) === 0) return hs[i].parentNode;
    return null;
  }
  function tomTatCung(ten) {
    var id = idLuan(ten), s = id && $(id), tom = "", nen = "";
    if (!s || s.hidden || !s.firstElementChild) return { tom: "", nen: "" };
    var kqm = mucTheo(s, "KẾT QUẢ"), kli = kqm && kqm.querySelector("li, p");
    if (kli) tom = kli.textContent.trim();
    var m = mucTheo(s, "LÀ GÌ"), p = m && m.querySelector("p");
    if (!tom && p) tom = p.textContent.trim();
    if (!tom) { var g = s.querySelector(".lm-ghi p, .lm-mo p, .lm-muc p"); if (g) tom = g.textContent.trim(); }
    var n = mucTheo(s, "NÊN LÀM"), li = n && n.querySelector("li, p");
    if (li) nen = li.textContent.trim();
    return { tom: tom, nen: nen };
  }
  function hanhCua(t) { var m = /(Kim|Mộc|Thủy|Hỏa|Thổ)/.exec(t || ""); return m ? m[1] : ""; }

  /* ---------- Kiến thức bổ sung (bài giảng Lê Quang Lăng, js/luan-lql.js) ---------- */
  function lqlHtml(ds, moSan) {
    return ds.map(function (e, k) {
      var kh = e.k ? '<p class="lql-khuyen"><b>Lời khuyên:</b> ' + esc(e.k) + "</p>" : "";
      return '<details class="lql' + (e.l ? " " + e.l : "") + '"' + (k < (moSan === undefined ? 2 : moSan) ? " open" : "") + "><summary>" + esc(e.t) + "</summary><ul>" +
        e.y.map(function (y) { return "<li>" + esc(y) + "</li>"; }).join("") + "</ul>" + kh + "</details>";
    }).join("");
  }
  // Luận về sức khỏe và tuổi thọ: chỉ ở Nâng cao, gấp sẵn, có cảnh báo.
  var CANH_BAO_SK = "Đây là luận theo bài giảng, không phải sự thật đã định. Thực tế luôn quan trọng hơn lá số. Khi có dấu hiệu bất thường về sức khỏe, hãy gặp bác sĩ; đừng dùng phần này để tự chẩn đoán hay tự quyết định điều trị.";
  function lqlSucKhoeHtml(ds, tieuDe) {
    if (!ds.length) return "";
    return '<details class="lql-sk"><summary>' + esc(tieuDe) + " <small>" + ds.length + ' mục · bấm để xem</small></summary><p class="lql-canh">' + esc(CANH_BAO_SK) + "</p>" + lqlHtml(ds, 0) + "</details>";
  }
  function skCung(i) { var tt = G().trangThai; return tt.nangCao && TV.lqlSucKhoe ? '<section class="lql-khoi">' + lqlSucKhoeHtml(TV.lqlSucKhoe(tt.la, i), "Luận về sức khỏe theo các sao trong cung này") + "</section>" : ""; }
  function lqlKhoiCung(i) {
    if (!TV.lqlCung || i < 0) return "";
    var tt = G().trangThai, ds = TV.lqlCung(tt.la, i, tt.nangCao);
    if (!ds.length) return skCung(i);
    return '<section class="lql-khoi"><h3>Ý bổ sung theo sao trong cung này <small>' + ds.length + " mục</small></h3>" + lqlHtml(ds, 2) + "</section>" + skCung(i);
  }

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
  function moCung(ten) {
    var id = idLuan(ten), s = id && $(id);
    if (!s || !s.firstElementChild) return;
    var tt = G().trangThai, la = tt.la;
    var goc = s.firstElementChild.cloneNode(true);
    Array.prototype.forEach.call(goc.querySelectorAll("[id]"), function (n) { n.removeAttribute("id"); });
    var h2 = goc.querySelector("h2"); if (h2) h2.remove();
    $("ngan-cung-than").innerHTML = "";
    $("ngan-cung-than").appendChild(goc);
    var khoiLql = lqlKhoiCung(chiSoCung(ten));
    if (khoiLql) { var dv = document.createElement("div"); dv.innerHTML = khoiLql; while (dv.firstChild) $("ngan-cung-than").appendChild(dv.firstChild); }
    $("ngan-cung-ten").textContent = ten === "Thân" ? "Cung Thân" : "Cung " + ten;
    cungMo = ten;
    var i = chiSoCung(ten);
    if (i >= 0 && la) G().chonCung(i);
    moNgan($("ngan-cung"));
    $("ngan-cung-than").scrollTop = 0;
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
    if (id === "luan-tong" || id === "luan-hoa") { datTab(0); $("tq-day").open = true; cuonToi($("tq-day")); return; }
    if (id === "luan-van") { datTab(2); cuonToi($("vh-day")); return; }
    for (var k = 0; k < DS_CUNG.length; k++) if (idLuan(DS_CUNG[k]) === id) { moCung(DS_CUNG[k]); return; }
  }
  function cuonToi(el) { if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }

  /* ---------- Tab ---------- */
  function datTab(n, tuBanPhim) {
    tabHienTai = n;
    for (var k = 0; k < 4; k++) {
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
  function doSangCung(l, i) {
    var M = G().MUC_SANG, c = l.cung[i], ds = c.sao, muon = false;
    if (!ds.length) { ds = l.cung[(i + 6) % 12].sao; muon = true; }
    var sat = c.phu.filter(function (s) { return SAT.indexOf(s.ten) >= 0; }).length;
    if (!ds.length) return { v: 0, muon: muon, sat: sat };
    var tong = 0; ds.forEach(function (s) { tong += M[s.doSang] || 0; });
    return { v: tong / ds.length, muon: muon, sat: sat };
  }
  function veThanh() {
    var l = G().trangThai.la, TEN = G().TEN_SANG;
    var ds = [["Tính cách", "Mệnh"], ["Sự nghiệp", "Quan Lộc"], ["Tài lộc", "Tài Bạch"], ["Tình cảm", "Phu Thê"]];
    var chu = ["", "sáng thấp", "sáng vừa", "sáng khá", "sáng cao", "sáng rất cao"];
    $("thanh-dai").innerHTML = ds.map(function (x) {
      var i = chiSoCung(x[1]), d = doSangCung(l, i), muc = Math.round(d.v);
      var nhan = (chu[muc] || "chưa rõ") + (d.muon ? ", mượn đối cung" : "") + (d.sat ? ", " + d.sat + " sát tinh" : "");
      return '<div class="thanh-dong"><span>' + x[0] + '</span><div class="thanh-nen" role="img" aria-label="' + esc(x[0] + ": " + nhan) + '"><i style="width:' + Math.max(6, Math.round(d.v / 5 * 100)) + '%"></i></div><em>' + esc(nhan) + "</em></div>";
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
    var h = "";
    if (TV.lqlNoiBat) {
      var nb = TV.lqlNoiBat(tt.la, tt.nangCao), thay = {}, ln = [];
      nb.forEach(function (x) { var k = x.cung + "|" + x.e.t; if (!thay[k] && ln.length < 14) { thay[k] = 1; ln.push(x); } });
      if (ln.length) h += '<section class="khoi md:col-span-2 lql-noibat"><h3><span class="bieu-tuong">' + IC.sao + "</span>Điểm đáng chú ý trong lá số của bạn</h3><ul>" +
        ln.map(function (x) { return '<li><button type="button" class="lql-lien" data-xem-cung="' + esc(x.cung) + '">' + esc(x.cung) + "</button> " + esc(x.e.t) + "</li>"; }).join("") + "</ul></section>";
    }
    h += khoi("Điểm sáng tính cách", "sao", "", (b.ten ? [b.manh] : []).concat(g.loi, d.diemTua));
    h += khoi("Thử thách nội tâm", "nui", "son", (b.ten ? [b.vuong] : []).concat(d.deY));
    h += khoi("Luận giải bộ sao chính" + (b.ten ? " · " + b.ten : ""), "saoLon", "xanh", b.ten ? [b.la, b.manh, b.nen, b.mau, d.phaCach] : [b.la], true);
    h += khoi("Mệnh và Thân", "nguoi", "", d.menhThan.concat(d.theTamHop || []));
    h += khoi("Đất dụng võ, hòa hợp", "la", "luc", d.diaLoi.concat(d.nhanHoa));
    h += khoi("Thế đứng và nhịp phát triển", "chi", "", g.nen.concat(d.vong ? [d.vong] : []));
    if (TV.lqlChung) {
      var ch = TV.lqlChung(tt.nangCao);
      if (ch.length) h += '<section class="khoi md:col-span-2 lql-khoi lql-chung"><h3><span class="bieu-tuong">' + IC.la + "</span>Nguyên tắc đọc lá số <small>" + ch.length + " mục</small></h3>" + lqlHtml(ch, 0) + "</section>";
    }
    $("tq-luoi").innerHTML = h;
    var day = $("tq-day-noi");
    if (!day.querySelector("#luan-tong")) { day.appendChild($("luan-tong")); day.appendChild($("luan-hoa")); }
  }

  /* ---------- Tab 2: 12 cung ---------- */
  function saoCung(c) {
    var hs = hanhMap();
    if (!c.sao.length) return '<span class="vcd">Vô chính diệu</span>';
    return c.sao.map(function (s) { return '<span class="t hh-' + (hs[s.ten] || "x") + (hs[s.ten] ? "" : "") + ' hh">' + esc(s.ten) + ' <em class="sang s-' + esc(s.doSang) + '">' + esc(s.doSang) + "</em></span>"; }).join("");
  }
  function soLql(i) { var tt = G().trangThai; return TV.lqlCung ? TV.lqlCung(tt.la, i, tt.nangCao).length : 0; }
  function veTab1() {
    var la = G().trangThai.la, h = "";
    DS_CUNG.forEach(function (ten) {
      var i = chiSoCung(ten), c = la.cung[i], tom = tomTatCung(ten).tom;
      var nhan = ten === "Thân" ? "Cung Thân" : "Cung " + ten;
      h += '<article class="cung-the" data-cung="' + esc(ten) + '"><h3 data-chon-cung="' + i + '" title="Xem trên lá số">' + esc(nhan) + "<small>" + esc(ten === "Thân" ? "cư " + c.ten + " · " + c.chi : c.can + " " + c.chi) + "</small></h3>" +
        '<div class="cung-sao">' + saoCung(c) + '</div><p class="cung-tom">' + esc(tom || "Phần luận của cung này đang được soạn.") + "</p>" +
        '<footer><button type="button" class="nut-xem" data-xem-cung="' + esc(ten) + '">Xem chi tiết ' + IC.mui + "</button>" + (soLql(i) ? '<span class="lql-dem">+' + soLql(i) + " ý bổ sung</span>" : "") + "</footer></article>";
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
  function veTab2() {
    var tt = G().trangThai, l = tt.la, v = tt.van, namAm = l.amLich.y, CHI = G().CHI;
    var thu = []; for (var k = 0; k < 12; k++) thu.push(k);
    thu.sort(function (a, b) { return l.cung[a].daiVan - l.cung[b].daiVan; });
    $("dong-thoi-gian").innerHTML = thu.map(function (i) {
      var c = l.cung[i], tuoi = c.daiVan, nam = namAm + tuoi - 1;
      var hien = !v.chuaVaoDaiVan && i === v.cungDaiVan, qua = v.tuoi > tuoi + 9;
      var sao = c.sao.length ? c.sao.map(function (s) { return s.ten; }).join(", ") : "Vô chính diệu";
      return '<button type="button" class="dv-nut' + (hien ? " dang" : qua ? " qua" : "") + '" data-dai-van="' + i + '"' + (hien ? ' aria-current="true"' : "") + ">" +
        (hien ? '<span class="dv-the">Hiện tại</span>' : "") + "<b>" + tuoi + "–" + (tuoi + 9) + " tuổi</b><small>" + nam + " – " + (nam + 9) + '</small><div class="dv-cung">' + esc(c.ten) + '</div><div class="dv-sao">' + esc(sao) + "</div></button>";
    }).join("");
    var kq = TV.luanVan(l, v), o = $("nam-noi-bat");
    if (kq.truocSinh) { o.innerHTML = '<p class="text-sm text-[#7a705f]">Năm này trước năm sinh nên chưa có vận.</p>'; }
    else {
      var tv = kq.tieuVan, dv = kq.daiVan, ln = kq.luuNien;
      var ox = function (nhan, gt, ph) { return '<div class="nam-o"><small>' + nhan + "</small><b>" + esc(gt) + "</b><span>" + esc(ph || "") + "</span></div>"; };
      o.innerHTML = '<div><p class="bento-nhan">Năm đang xem</p><div class="nam-so">' + esc(kq.nam) + '</div><p class="nam-can">Năm ' + esc(kq.can) + " · " + esc(kq.tuoi) + " tuổi âm</p></div>" +
        "<div><div class=\"nam-luoi\">" +
        (dv ? ox("Đại vận", dv.ten, dv.tuTuoi + " đến " + dv.denTuoi + " tuổi") : ox("Đại vận", "Chưa vào", "")) +
        ox("Tiểu vận", tv.ten, tv.sao.join(", ")) +
        (ln ? ox("Lưu niên", ln.ten, "kết quả của năm") : "") +
        ox("Lưu Thái Tuế", l.cung[v.cungLuuThaiTue] ? l.cung[v.cungLuuThaiTue].ten : "", "") + "</div>" +
        '<p class="nam-cau">' + esc(tv.cau[0]) + (ln ? " " + esc(ln.ketQua[0]) : "") + "</p></div>";
    }
    var vl = $("vh-lql"), skv = G().trangThai.nangCao && TV.lqlSucKhoeVan ? lqlSucKhoeHtml(TV.lqlSucKhoeVan(), "Luận về hạn nặng và sức khỏe theo bài giảng") : "";
    if (vl && TV.lqlVan) { var qv = TV.lqlVan(G().trangThai.nangCao); vl.innerHTML = qv.length ? '<section class="khoi lql-khoi"><h3><span class="bieu-tuong">' + IC.la + "</span>Quy tắc xem hạn bổ sung <small>" + qv.length + " mục</small></h3>" + lqlHtml(qv, 0) + "</section>" : ""; if (skv) vl.innerHTML += '<section class="khoi lql-khoi">' + skv + "</section>"; }
    var vd = $("vh-day");
    if (!vd.querySelector("#luan-van")) vd.appendChild($("luan-van"));
    canGiuaVanHienTai();
  }

  /* ---------- Tab 4: lời khuyên ---------- */
  function theHanhDong(ti, lop, items, ghiChu) {
    items = items.filter(function (x) { return x && x[0]; });
    if (!items.length) return "";
    return '<section class="khoi hanh-dong ' + lop + (items.length <= 3 ? " it" : "") + '"><h3><span class="bieu-tuong">' + IC.tick + "</span>" + esc(ti) + "</h3><ul>" +
      items.map(function (x) { return "<li>" + IC.tick + "<span>" + esc(x[0]) + "</span></li>"; }).join("") + "</ul>" + (ghiChu || "") + '<button type="button" class="xem-them" data-them>Xem thêm</button></section>';
  }
  function veTab3() {
    var tt = G().trangThai, l = tt.la, d = TV.luanTongHop(l), kq = TV.luanVan(l, tt.van), b = d.bo, g = d.thienThoi;
    var h = "";
    h += theHanhDong("Việc nên làm", "", (b.ten ? [b.nen] : []).concat(g.nen));
    h += theHanhDong("Điều cần để ý", "luu-y", d.deY);
    h += theHanhDong("Điểm tựa của bạn", "tua", d.diemTua);
    var van = [];
    if (!kq.truocSinh && !kq.chua) {
      if (kq.daiVan && kq.daiVan.ghi) van = van.concat(kq.daiVan.ghi);
      if (kq.luuNien && kq.luuNien.anToan) van = van.concat(kq.luuNien.anToan);
      if (kq.luuNien && kq.luuNien.tua) van = van.concat(kq.luuNien.tua);
      if (kq.songSat) van = van.concat(kq.songSat);
    }
    h += theHanhDong("Chuẩn bị cho năm " + kq.nam, "chuan-bi", van);
    h += '<section class="khoi md:col-span-2"><h3><span class="bieu-tuong">' + IC.la + "</span>Nên đọc tiếp</h3><div class=\"doc-tiep\">" +
      d.doc.map(function (x) { return '<button type="button" class="nut-xem" data-xem-cung="' + esc(x.ten) + '" title="' + esc(x.ly) + '">Cung ' + esc(x.ten) + " " + IC.mui + "</button>"; }).join("") +
      '</div><p class="mt-3 text-xs text-[#7a705f]">' + esc(d.goiY[0]) + "</p></section>";
    $("loi-khuyen").innerHTML = h;
  }

  /* ---------- Hiển thị khung ---------- */
  function hienLaSo() {
    $("trong").hidden = true;
    ["sec-laso", "sec-tomtat", "sec-luan", "toc", "toc-ngang"].forEach(function (id) { $(id).hidden = false; });
  }
  function veMucLucNgang() {
    var n = $("toc-ngang");
    if (n.getAttribute("data-xong")) return;
    n.setAttribute("data-xong", "1");
    n.innerHTML = '<a href="#sec-laso" data-muc="laso">Lá số</a><a href="#sec-tomtat" data-muc="tomtat">Tóm tắt</a>' +
      '<a href="#sec-luan" data-tab="0">Tổng quan</a><a href="#sec-luan" data-tab="1">12 cung</a><a href="#sec-luan" data-tab="2">Vận hạn</a><a href="#sec-luan" data-tab="3">Lời khuyên</a>';
  }
  function sauVe(moi) {
    var tt = G().trangThai;
    if (!tt.la) return;
    hienLaSo(); veMucLucNgang();
    G().veLien();
    veDauTrang();
    var d = TV.luanTongHop(tt.la);
    veTuKhoa(d); veThanh();
    veTab0(); veTab1(); veTab2(); veTab3();
    if (moi) hienTai = docForm();
    capNhatLuuNut();
    if (moi) { datTab(0); dongNgan(); setTimeout(function () { $("sec-laso").scrollIntoView({ behavior: "smooth", block: "start" }); }, 80); }
    else {
      datTab(tabHienTai);
      if (cungMo) { var c = cungMo; moCung(c); }
    }
  }

  /* ---------- Lá số đã lưu (localStorage, chỉ trên máy này) ---------- */
  var KHOA_DS = "tuvi.dsla", TOI_DA = 30, hienTai = null;
  var GIO_TEN = { "0": "Tý sớm", "1": "Sửu", "3": "Dần", "5": "Mão", "7": "Thìn", "9": "Tỵ", "11": "Ngọ", "13": "Mùi", "15": "Thân", "17": "Dậu", "19": "Tuất", "21": "Hợi", "23": "Tý muộn" };
  function docDs() { try { var a = JSON.parse(localStorage.getItem(KHOA_DS) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function ghiDs(a) { try { localStorage.setItem(KHOA_DS, JSON.stringify(a.slice(0, TOI_DA))); return true; } catch (e) { return false; } }
  function docForm() {
    var v = function (n) { var r = document.querySelector("input[name=" + n + "]:checked"); return r ? r.value : ""; };
    return { ten: $("ten").value.trim(), lich: v("lich"), ngay: $("ngay").value, thang: $("thang").value, nam: $("nam").value, nhuan: $("nhuan").checked, gio: $("gio").value, gioi: v("gioi") };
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
    else ds.unshift({ id: "l" + Date.now().toString(36), ten: hienTai.ten, lich: hienTai.lich, ngay: hienTai.ngay, thang: hienTai.thang, nam: hienTai.nam, nhuan: hienTai.nhuan, gio: hienTai.gio, gioi: hienTai.gioi, luc: Date.now() });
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
    if (!x) return;
    $("ten").value = x.ten || "";
    var rl = document.querySelector('input[name=lich][value="' + x.lich + '"]');
    if (rl) { rl.checked = true; rl.dispatchEvent(new Event("change", { bubbles: true })); }
    $("ngay").value = x.ngay; $("thang").value = x.thang; $("nam").value = x.nam;
    $("nhuan").checked = !!x.nhuan; $("gio").value = x.gio;
    var rg = document.querySelector('input[name=gioi][value="' + x.gioi + '"]'); if (rg) rg.checked = true;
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
  function khoiTao() {
    var moPhieu = function () { moNgan($("ngan-phieu")); };
    $("mo-phieu").addEventListener("click", moPhieu);
    Array.prototype.forEach.call(document.querySelectorAll("[data-mo-phieu]"), function (b) { b.addEventListener("click", moPhieu); });
    $("lop-phu").addEventListener("click", function () { dongNgan(); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-dong]"), function (b) { b.addEventListener("click", function () { dongNgan(); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && ngan) dongNgan(); });
    $("cung-truoc").addEventListener("click", function () { cungKe(-1); });
    $("cung-sau").addEventListener("click", function () { cungKe(1); });

    // Tab: bấm và phím mũi tên
    Array.prototype.forEach.call(document.querySelectorAll(".tab-bar [data-tab]"), function (b) {
      b.addEventListener("click", function () { datTab(+b.getAttribute("data-tab")); });
      b.addEventListener("keydown", function (e) {
        var k = +b.getAttribute("data-tab");
        if (e.key === "ArrowRight") { e.preventDefault(); datTab((k + 1) % 4, true); }
        if (e.key === "ArrowLeft") { e.preventDefault(); datTab((k + 3) % 4, true); }
      });
    });
    // Mục lục (dọc và ngang)
    document.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("[data-tab], [data-den-cung], [data-xem-cung], [data-chon-cung], [data-dai-van], [data-them], a[href^='#luan-']") : null;
      if (!t) return;
      var inTabBar = t.closest(".tab-bar");
      if (t.hasAttribute("data-den-cung")) { denTheCung(t.getAttribute("data-den-cung")); return; }
      if (t.hasAttribute("data-xem-cung")) { moCung(t.getAttribute("data-xem-cung")); return; }
      if (t.hasAttribute("data-chon-cung")) { G().chonCung(+t.getAttribute("data-chon-cung")); $("sec-laso").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      if (t.hasAttribute("data-dai-van")) { G().chonCung(+t.getAttribute("data-dai-van")); $("sec-laso").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      if (t.hasAttribute("data-them")) { t.parentNode.classList.toggle("mo"); t.textContent = t.parentNode.classList.contains("mo") ? "Thu gọn" : "Xem thêm"; return; }
      if (t.matches("a[href^='#luan-']")) { e.preventDefault(); moMuc(t.getAttribute("href").slice(1)); return; }
      if (t.hasAttribute("data-tab") && !inTabBar) { e.preventDefault(); datTab(+t.getAttribute("data-tab")); $("sec-luan").scrollIntoView({ behavior: "smooth", block: "start" }); }
    });

    // Ẩn hiện phụ tinh
    var an = false; try { an = localStorage.getItem(KHOA_PHU) === "1"; } catch (e) { }
    var datAn = function (v) {
      an = v; $("luoi").classList.toggle("an-phu", v);
      $("an-phu").setAttribute("aria-pressed", String(v));
      $("an-phu-chu").textContent = v ? "Hiện phụ tinh" : "Ẩn phụ tinh";
      try { localStorage.setItem(KHOA_PHU, v ? "1" : "0"); } catch (e) { }
    };
    $("an-phu").addEventListener("click", function () { datAn(!an); });
    datAn(an);
    if ("ResizeObserver" in window) new ResizeObserver(function () { if (G().trangThai.la && !$("luoi").hidden) G().veLien(); }).observe($("luoi"));

    // Mục lục tự đánh dấu mục đang xem
    var muc = ["sec-laso", "sec-tomtat", "sec-luan"], hien = {};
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
    // Nút lên đầu trang
    var len = $("len-dau");
    window.addEventListener("scroll", function () { len.classList.toggle("hien", window.scrollY > 700); }, { passive: true });
    len.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

    veMucLucCung();
    // Lần đầu vào trang: mở sẵn biểu mẫu
    var daLuu = null; try { daLuu = localStorage.getItem("tuvi.thongtin"); } catch (e) { }
    if (!daLuu) setTimeout(moPhieu, 250);
  }

  khoiTaoDsLa();
  TV.ui = { sauVe: sauVe, moCung: moCung, moMuc: moMuc, tomTatCung: tomTatCung, datTab: datTab };
  khoiTao();
})();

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
  var KHOA_PHU = "tuvi.anphu";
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
  function mucTheo(s, nhan) {
    var hs = s.querySelectorAll(".lm-muc > h4");
    for (var i = 0; i < hs.length; i++) if (hs[i].textContent.trim().toUpperCase().indexOf(nhan) === 0) return hs[i].parentNode;
    return null;
  }
  function tomTatCung(ten) {
    var id = idLuan(ten), s = id && $(id), tom = "", nen = "";
    if (!s || s.hidden || !s.firstElementChild) return { tom: "", nen: "" };
    var kqm = mucTheo(s, "KẾT QUẢ"), kli = kqm && kqm.querySelector("li, p");
    if (kli) tom = kli.textContent.trim();
    var m = mucTheo(s, "LÀ GÌ"), p = m && m.querySelector("p");
    if (!tom && p) tom = p.textContent.trim();
    if (!tom) { var g = s.querySelector(".lm-ghi p, .lm-mo p, .lm-muc p"); if (g) tom = g.textContent.trim(); }
    var n = mucTheo(s, "NÊN LÀM"), li = n && n.querySelector("li, p");
    if (li) nen = li.textContent.trim();
    return { tom: tom, nen: nen };
  }
  function hanhCua(t) { var m = /(Kim|Mộc|Thủy|Hỏa|Thổ)/.exec(t || ""); return m ? m[1] : ""; }

  /* ---------- Kiến thức bổ sung (bài giảng Lê Quang Lăng, js/luan-lql.js) ---------- */
  function lqlHtml(ds, moSan) {
    return ds.map(function (e, k) {
      var kh = e.k ? '<p class="lql-khuyen"><b>Lời khuyên:</b> ' + esc(e.k) + "</p>" : "";
      return '<details class="lql' + (e.l ? " " + e.l : "") + '"' + (k < (moSan === undefined ? 2 : moSan) ? " open" : "") + "><summary>" + esc(e.t) + "</summary><ul>" +
        e.y.map(function (y) { return "<li>" + esc(y) + "</li>"; }).join("") + "</ul>" + kh + "</details>";
    }).join("");
  }
  // Luận về sức khỏe và tuổi thọ: chỉ ở Nâng cao, gấp sẵn, có cảnh báo.
  var CANH_BAO_SK = "Đây là luận theo bài giảng, không phải sự thật đã định. Thực tế luôn quan trọng hơn lá số. Khi có dấu hiệu bất thường về sức khỏe, hãy gặp bác sĩ; đừng dùng phần này để tự chẩn đoán hay tự quyết định điều trị.";
  function lqlSucKhoeHtml(ds, tieuDe) {
    if (!ds.length) return "";
    return '<details class="lql-sk"><summary>' + esc(tieuDe) + " <small>" + ds.length + ' mục · bấm để xem</small></summary><p class="lql-canh">' + esc(CANH_BAO_SK) + "</p>" + lqlHtml(ds, 0) + "</details>";
  }
  function skCung(i) { var tt = G().trangThai; return tt.nangCao && TV.lqlSucKhoe ? '<section class="lql-khoi">' + lqlSucKhoeHtml(TV.lqlSucKhoe(tt.la, i), "Luận về sức khỏe theo các sao trong cung này") + "</section>" : ""; }
  function lqlKhoiCung(i) {
    if (!TV.lqlCung || i < 0) return "";
    var tt = G().trangThai, ds = TV.lqlCung(tt.la, i, tt.nangCao);
    if (!ds.length) return skCung(i);
    return '<section class="lql-khoi"><h3>Ý bổ sung theo sao trong cung này <small>' + ds.length + " mục</small></h3>" + lqlHtml(ds, 2) + "</section>" + skCung(i);
  }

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
  function moCung(ten) {
    var id = idLuan(ten), s = id && $(id);
    if (!s || !s.firstElementChild) return;
    var tt = G().trangThai, la = tt.la;
    var goc = s.firstElementChild.cloneNode(true);
    Array.prototype.forEach.call(goc.querySelectorAll("[id]"), function (n) { n.removeAttribute("id"); });
    var h2 = goc.querySelector("h2"); if (h2) h2.remove();
    $("ngan-cung-than").innerHTML = "";
    $("ngan-cung-than").appendChild(goc);
    var khoiLql = lqlKhoiCung(chiSoCung(ten));
    if (khoiLql) { var dv = document.createElement("div"); dv.innerHTML = khoiLql; while (dv.firstChild) $("ngan-cung-than").appendChild(dv.firstChild); }
    $("ngan-cung-ten").textContent = ten === "Thân" ? "Cung Thân" : "Cung " + ten;
    cungMo = ten;
    var i = chiSoCung(ten);
    if (i >= 0 && la) G().chonCung(i);
    moNgan($("ngan-cung"));
    $("ngan-cung-than").scrollTop = 0;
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
    if (id === "luan-tong" || id === "luan-hoa") { datTab(0); $("tq-day").open = true; cuonToi($("tq-day")); return; }
    if (id === "luan-van") { datTab(2); cuonToi($("vh-day")); return; }
    for (var k = 0; k < DS_CUNG.length; k++) if (idLuan(DS_CUNG[k]) === id) { moCung(DS_CUNG[k]); return; }
  }
  function cuonToi(el) { if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }

  /* ---------- Tab ---------- */
  function datTab(n, tuBanPhim) {
    tabHienTai = n;
    for (var k = 0; k < 4; k++) {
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
  function doSangCung(l, i) {
    var M = G().MUC_SANG, c = l.cung[i], ds = c.sao, muon = false;
    if (!ds.length) { ds = l.cung[(i + 6) % 12].sao; muon = true; }
    var sat = c.phu.filter(function (s) { return SAT.indexOf(s.ten) >= 0; }).length;
    if (!ds.length) return { v: 0, muon: muon, sat: sat };
    var tong = 0; ds.forEach(function (s) { tong += M[s.doSang] || 0; });
    return { v: tong / ds.length, muon: muon, sat: sat };
  }
  function veThanh() {
    var l = G().trangThai.la, TEN = G().TEN_SANG;
    var ds = [["Tính cách", "Mệnh"], ["Sự nghiệp", "Quan Lộc"], ["Tài lộc", "Tài Bạch"], ["Tình cảm", "Phu Thê"]];
    var chu = ["", "sáng thấp", "sáng vừa", "sáng khá", "sáng cao", "sáng rất cao"];
    $("thanh-dai").innerHTML = ds.map(function (x) {
      var i = chiSoCung(x[1]), d = doSangCung(l, i), muc = Math.round(d.v);
      var nhan = (chu[muc] || "chưa rõ") + (d.muon ? ", mượn đối cung" : "") + (d.sat ? ", " + d.sat + " sát tinh" : "");
      return '<div class="thanh-dong"><span>' + x[0] + '</span><div class="thanh-nen" role="img" aria-label="' + esc(x[0] + ": " + nhan) + '"><i style="width:' + Math.max(6, Math.round(d.v / 5 * 100)) + '%"></i></div><em>' + esc(nhan) + "</em></div>";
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
    var h = "";
    if (TV.lqlNoiBat) {
      var nb = TV.lqlNoiBat(tt.la, tt.nangCao), thay = {}, ln = [];
      nb.forEach(function (x) { var k = x.cung + "|" + x.e.t; if (!thay[k] && ln.length < 14) { thay[k] = 1; ln.push(x); } });
      if (ln.length) h += '<section class="khoi md:col-span-2 lql-noibat"><h3><span class="bieu-tuong">' + IC.sao + "</span>Điểm đáng chú ý trong lá số của bạn</h3><ul>" +
        ln.map(function (x) { return '<li><button type="button" class="lql-lien" data-xem-cung="' + esc(x.cung) + '">' + esc(x.cung) + "</button> " + esc(x.e.t) + "</li>"; }).join("") + "</ul></section>";
    }
    h += khoi("Điểm sáng tính cách", "sao", "", (b.ten ? [b.manh] : []).concat(g.loi, d.diemTua));
    h += khoi("Thử thách nội tâm", "nui", "son", (b.ten ? [b.vuong] : []).concat(d.deY));
    h += khoi("Luận giải bộ sao chính" + (b.ten ? " · " + b.ten : ""), "saoLon", "xanh", b.ten ? [b.la, b.manh, b.nen, b.mau, d.phaCach] : [b.la], true);
    h += khoi("Mệnh và Thân", "nguoi", "", d.menhThan.concat(d.theTamHop || []));
    h += khoi("Đất dụng võ, hòa hợp", "la", "luc", d.diaLoi.concat(d.nhanHoa));
    h += khoi("Thế đứng và nhịp phát triển", "chi", "", g.nen.concat(d.vong ? [d.vong] : []));
    if (TV.lqlChung) {
      var ch = TV.lqlChung(tt.nangCao);
      if (ch.length) h += '<section class="khoi md:col-span-2 lql-khoi lql-chung"><h3><span class="bieu-tuong">' + IC.la + "</span>Nguyên tắc đọc lá số <small>" + ch.length + " mục</small></h3>" + lqlHtml(ch, 0) + "</section>";
    }
    $("tq-luoi").innerHTML = h;
    var day = $("tq-day-noi");
    if (!day.querySelector("#luan-tong")) { day.appendChild($("luan-tong")); day.appendChild($("luan-hoa")); }
  }

  /* ---------- Tab 2: 12 cung ---------- */
  function saoCung(c) {
    var hs = hanhMap();
    if (!c.sao.length) return '<span class="vcd">Vô chính diệu</span>';
    return c.sao.map(function (s) { return '<span class="t hh-' + (hs[s.ten] || "x") + (hs[s.ten] ? "" : "") + ' hh">' + esc(s.ten) + ' <em class="sang s-' + esc(s.doSang) + '">' + esc(s.doSang) + "</em></span>"; }).join("");
  }
  function soLql(i) { var tt = G().trangThai; return TV.lqlCung ? TV.lqlCung(tt.la, i, tt.nangCao).length : 0; }
  function veTab1() {
    var la = G().trangThai.la, h = "";
    DS_CUNG.forEach(function (ten) {
      var i = chiSoCung(ten), c = la.cung[i], tom = tomTatCung(ten).tom;
      var nhan = ten === "Thân" ? "Cung Thân" : "Cung " + ten;
      h += '<article class="cung-the" data-cung="' + esc(ten) + '"><h3 data-chon-cung="' + i + '" title="Xem trên lá số">' + esc(nhan) + "<small>" + esc(ten === "Thân" ? "cư " + c.ten + " · " + c.chi : c.can + " " + c.chi) + "</small></h3>" +
        '<div class="cung-sao">' + saoCung(c) + '</div><p class="cung-tom">' + esc(tom || "Phần luận của cung này đang được soạn.") + "</p>" +
        '<footer><button type="button" class="nut-xem" data-xem-cung="' + esc(ten) + '">Xem chi tiết ' + IC.mui + "</button>" + (soLql(i) ? '<span class="lql-dem">+' + soLql(i) + " ý bổ sung</span>" : "") + "</footer></article>";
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
  function veTab2() {
    var tt = G().trangThai, l = tt.la, v = tt.van, namAm = l.amLich.y, CHI = G().CHI;
    var thu = []; for (var k = 0; k < 12; k++) thu.push(k);
    thu.sort(function (a, b) { return l.cung[a].daiVan - l.cung[b].daiVan; });
    $("dong-thoi-gian").innerHTML = thu.map(function (i) {
      var c = l.cung[i], tuoi = c.daiVan, nam = namAm + tuoi - 1;
      var hien = !v.chuaVaoDaiVan && i === v.cungDaiVan, qua = v.tuoi > tuoi + 9;
      var sao = c.sao.length ? c.sao.map(function (s) { return s.ten; }).join(", ") : "Vô chính diệu";
      return '<button type="button" class="dv-nut' + (hien ? " dang" : qua ? " qua" : "") + '" data-dai-van="' + i + '"' + (hien ? ' aria-current="true"' : "") + ">" +
        (hien ? '<span class="dv-the">Hiện tại</span>' : "") + "<b>" + tuoi + "–" + (tuoi + 9) + " tuổi</b><small>" + nam + " – " + (nam + 9) + '</small><div class="dv-cung">' + esc(c.ten) + '</div><div class="dv-sao">' + esc(sao) + "</div></button>";
    }).join("");
    var kq = TV.luanVan(l, v), o = $("nam-noi-bat");
    if (kq.truocSinh) { o.innerHTML = '<p class="text-sm text-[#7a705f]">Năm này trước năm sinh nên chưa có vận.</p>'; }
    else {
      var tv = kq.tieuVan, dv = kq.daiVan, ln = kq.luuNien;
      var ox = function (nhan, gt, ph) { return '<div class="nam-o"><small>' + nhan + "</small><b>" + esc(gt) + "</b><span>" + esc(ph || "") + "</span></div>"; };
      o.innerHTML = '<div><p class="bento-nhan">Năm đang xem</p><div class="nam-so">' + esc(kq.nam) + '</div><p class="nam-can">Năm ' + esc(kq.can) + " · " + esc(kq.tuoi) + " tuổi âm</p></div>" +
        "<div><div class=\"nam-luoi\">" +
        (dv ? ox("Đại vận", dv.ten, dv.tuTuoi + " đến " + dv.denTuoi + " tuổi") : ox("Đại vận", "Chưa vào", "")) +
        ox("Tiểu vận", tv.ten, tv.sao.join(", ")) +
        (ln ? ox("Lưu niên", ln.ten, "kết quả của năm") : "") +
        ox("Lưu Thái Tuế", l.cung[v.cungLuuThaiTue] ? l.cung[v.cungLuuThaiTue].ten : "", "") + "</div>" +
        '<p class="nam-cau">' + esc(tv.cau[0]) + (ln ? " " + esc(ln.ketQua[0]) : "") + "</p></div>";
    }
    var vl = $("vh-lql"), skv = G().trangThai.nangCao && TV.lqlSucKhoeVan ? lqlSucKhoeHtml(TV.lqlSucKhoeVan(), "Luận về hạn nặng và sức khỏe theo bài giảng") : "";
    if (vl && TV.lqlVan) { var qv = TV.lqlVan(G().trangThai.nangCao); vl.innerHTML = qv.length ? '<section class="khoi lql-khoi"><h3><span class="bieu-tuong">' + IC.la + "</span>Quy tắc xem hạn bổ sung <small>" + qv.length + " mục</small></h3>" + lqlHtml(qv, 0) + "</section>" : ""; if (skv) vl.innerHTML += '<section class="khoi lql-khoi">' + skv + "</section>"; }
    var vd = $("vh-day");
    if (!vd.querySelector("#luan-van")) vd.appendChild($("luan-van"));
    canGiuaVanHienTai();
  }

  /* ---------- Tab 4: lời khuyên ---------- */
  function theHanhDong(ti, lop, items, ghiChu) {
    items = items.filter(function (x) { return x && x[0]; });
    if (!items.length) return "";
    return '<section class="khoi hanh-dong ' + lop + (items.length <= 3 ? " it" : "") + '"><h3><span class="bieu-tuong">' + IC.tick + "</span>" + esc(ti) + "</h3><ul>" +
      items.map(function (x) { return "<li>" + IC.tick + "<span>" + esc(x[0]) + "</span></li>"; }).join("") + "</ul>" + (ghiChu || "") + '<button type="button" class="xem-them" data-them>Xem thêm</button></section>';
  }
  function veTab3() {
    var tt = G().trangThai, l = tt.la, d = TV.luanTongHop(l), kq = TV.luanVan(l, tt.van), b = d.bo, g = d.thienThoi;
    var h = "";
    h += theHanhDong("Việc nên làm", "", (b.ten ? [b.nen] : []).concat(g.nen));
    h += theHanhDong("Điều cần để ý", "luu-y", d.deY);
    h += theHanhDong("Điểm tựa của bạn", "tua", d.diemTua);
    var van = [];
    if (!kq.truocSinh && !kq.chua) {
      if (kq.daiVan && kq.daiVan.ghi) van = van.concat(kq.daiVan.ghi);
      if (kq.luuNien && kq.luuNien.anToan) van = van.concat(kq.luuNien.anToan);
      if (kq.luuNien && kq.luuNien.tua) van = van.concat(kq.luuNien.tua);
      if (kq.songSat) van = van.concat(kq.songSat);
    }
    h += theHanhDong("Chuẩn bị cho năm " + kq.nam, "chuan-bi", van);
    h += '<section class="khoi md:col-span-2"><h3><span class="bieu-tuong">' + IC.la + "</span>Nên đọc tiếp</h3><div class=\"doc-tiep\">" +
      d.doc.map(function (x) { return '<button type="button" class="nut-xem" data-xem-cung="' + esc(x.ten) + '" title="' + esc(x.ly) + '">Cung ' + esc(x.ten) + " " + IC.mui + "</button>"; }).join("") +
      '</div><p class="mt-3 text-xs text-[#7a705f]">' + esc(d.goiY[0]) + "</p></section>";
    $("loi-khuyen").innerHTML = h;
  }

  /* ---------- Hiển thị khung ---------- */
  function hienLaSo() {
    $("trong").hidden = true;
    ["sec-laso", "sec-tomtat", "sec-luan", "toc", "toc-ngang"].forEach(function (id) { $(id).hidden = false; });
  }
  function veMucLucNgang() {
    var n = $("toc-ngang");
    if (n.getAttribute("data-xong")) return;
    n.setAttribute("data-xong", "1");
    n.innerHTML = '<a href="#sec-laso" data-muc="laso">Lá số</a><a href="#sec-tomtat" data-muc="tomtat">Tóm tắt</a>' +
      '<a href="#sec-luan" data-tab="0">Tổng quan</a><a href="#sec-luan" data-tab="1">12 cung</a><a href="#sec-luan" data-tab="2">Vận hạn</a><a href="#sec-luan" data-tab="3">Lời khuyên</a>';
  }
  function sauVe(moi) {
    var tt = G().trangThai;
    if (!tt.la) return;
    hienLaSo(); veMucLucNgang();
    G().veLien();
    veDauTrang();
    var d = TV.luanTongHop(tt.la);
    veTuKhoa(d); veThanh();
    veTab0(); veTab1(); veTab2(); veTab3();
    if (moi) hienTai = docForm();
    capNhatLuuNut();
    if (moi) { datTab(0); dongNgan(); setTimeout(function () { $("sec-laso").scrollIntoView({ behavior: "smooth", block: "start" }); }, 80); }
    else {
      datTab(tabHienTai);
      if (cungMo) { var c = cungMo; moCung(c); }
    }
  }

  /* ---------- Lá số đã lưu (localStorage, chỉ trên máy này) ---------- */
  var KHOA_DS = "tuvi.dsla", TOI_DA = 30, hienTai = null;
  var GIO_TEN = { "0": "Tý sớm", "1": "Sửu", "3": "Dần", "5": "Mão", "7": "Thìn", "9": "Tỵ", "11": "Ngọ", "13": "Mùi", "15": "Thân", "17": "Dậu", "19": "Tuất", "21": "Hợi", "23": "Tý muộn" };
  function docDs() { try { var a = JSON.parse(localStorage.getItem(KHOA_DS) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function ghiDs(a) { try { localStorage.setItem(KHOA_DS, JSON.stringify(a.slice(0, TOI_DA))); return true; } catch (e) { return false; } }
  function docForm() {
    var v = function (n) { var r = document.querySelector("input[name=" + n + "]:checked"); return r ? r.value : ""; };
    return { ten: $("ten").value.trim(), lich: v("lich"), ngay: $("ngay").value, thang: $("thang").value, nam: $("nam").value, nhuan: $("nhuan").checked, gio: $("gio").value, gioi: v("gioi") };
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
    else ds.unshift({ id: "l" + Date.now().toString(36), ten: hienTai.ten, lich: hienTai.lich, ngay: hienTai.ngay, thang: hienTai.thang, nam: hienTai.nam, nhuan: hienTai.nhuan, gio: hienTai.gio, gioi: hienTai.gioi, luc: Date.now() });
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
    if (!x) return;
    $("ten").value = x.ten || "";
    var rl = document.querySelector('input[name=lich][value="' + x.lich + '"]');
    if (rl) { rl.checked = true; rl.dispatchEvent(new Event("change", { bubbles: true })); }
    $("ngay").value = x.ngay; $("thang").value = x.thang; $("nam").value = x.nam;
    $("nhuan").checked = !!x.nhuan; $("gio").value = x.gio;
    var rg = document.querySelector('input[name=gioi][value="' + x.gioi + '"]'); if (rg) rg.checked = true;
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
  function khoiTao() {
    var moPhieu = function () { moNgan($("ngan-phieu")); };
    $("mo-phieu").addEventListener("click", moPhieu);
    Array.prototype.forEach.call(document.querySelectorAll("[data-mo-phieu]"), function (b) { b.addEventListener("click", moPhieu); });
    $("lop-phu").addEventListener("click", function () { dongNgan(); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-dong]"), function (b) { b.addEventListener("click", function () { dongNgan(); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && ngan) dongNgan(); });
    $("cung-truoc").addEventListener("click", function () { cungKe(-1); });
    $("cung-sau").addEventListener("click", function () { cungKe(1); });

    // Tab: bấm và phím mũi tên
    Array.prototype.forEach.call(document.querySelectorAll(".tab-bar [data-tab]"), function (b) {
      b.addEventListener("click", function () { datTab(+b.getAttribute("data-tab")); });
      b.addEventListener("keydown", function (e) {
        var k = +b.getAttribute("data-tab");
        if (e.key === "ArrowRight") { e.preventDefault(); datTab((k + 1) % 4, true); }
        if (e.key === "ArrowLeft") { e.preventDefault(); datTab((k + 3) % 4, true); }
      });
    });
    // Mục lục (dọc và ngang)
    document.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("[data-tab], [data-den-cung], [data-xem-cung], [data-chon-cung], [data-dai-van], [data-them], a[href^='#luan-']") : null;
      if (!t) return;
      var inTabBar = t.closest(".tab-bar");
      if (t.hasAttribute("data-den-cung")) { denTheCung(t.getAttribute("data-den-cung")); return; }
      if (t.hasAttribute("data-xem-cung")) { moCung(t.getAttribute("data-xem-cung")); return; }
      if (t.hasAttribute("data-chon-cung")) { G().chonCung(+t.getAttribute("data-chon-cung")); $("sec-laso").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      if (t.hasAttribute("data-dai-van")) { G().chonCung(+t.getAttribute("data-dai-van")); $("sec-laso").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      if (t.hasAttribute("data-them")) { t.parentNode.classList.toggle("mo"); t.textContent = t.parentNode.classList.contains("mo") ? "Thu gọn" : "Xem thêm"; return; }
      if (t.matches("a[href^='#luan-']")) { e.preventDefault(); moMuc(t.getAttribute("href").slice(1)); return; }
      if (t.hasAttribute("data-tab") && !inTabBar) { e.preventDefault(); datTab(+t.getAttribute("data-tab")); $("sec-luan").scrollIntoView({ behavior: "smooth", block: "start" }); }
    });

    // Ẩn hiện phụ tinh
    var an = false; try { an = localStorage.getItem(KHOA_PHU) === "1"; } catch (e) { }
    var datAn = function (v) {
      an = v; $("luoi").classList.toggle("an-phu", v);
      $("an-phu").setAttribute("aria-pressed", String(v));
      $("an-phu-chu").textContent = v ? "Hiện phụ tinh" : "Ẩn phụ tinh";
      try { localStorage.setItem(KHOA_PHU, v ? "1" : "0"); } catch (e) { }
    };
    $("an-phu").addEventListener("click", function () { datAn(!an); });
    datAn(an);
    if ("ResizeObserver" in window) new ResizeObserver(function () { if (G().trangThai.la && !$("luoi").hidden) G().veLien(); }).observe($("luoi"));

    // Mục lục tự đánh dấu mục đang xem
    var muc = ["sec-laso", "sec-tomtat", "sec-luan"], hien = {};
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
    // Nút lên đầu trang
    var len = $("len-dau");
    window.addEventListener("scroll", function () { len.classList.toggle("hien", window.scrollY > 700); }, { passive: true });
    len.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

    veMucLucCung();
    // Lần đầu vào trang: mở sẵn biểu mẫu
    var daLuu = null; try { daLuu = localStorage.getItem("tuvi.thongtin"); } catch (e) { }
    if (!daLuu) setTimeout(moPhieu, 250);
  }

  khoiTaoDsLa();
  TV.ui = { sauVe: sauVe, moCung: moCung, moMuc: moMuc, tomTatCung: tomTatCung, datTab: datTab };
  khoiTao();
})();

  var SAT = ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp"];
  var KHOA_PHU = "tuvi.anphu";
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
  function mucTheo(s, nhan) {
    var hs = s.querySelectorAll(".lm-muc > h4");
    for (var i = 0; i < hs.length; i++) if (hs[i].textContent.trim().toUpperCase().indexOf(nhan) === 0) return hs[i].parentNode;
    return null;
  }
  function tomTatCung(ten) {
    var id = idLuan(ten), s = id && $(id), tom = "", nen = "";
    if (!s || s.hidden || !s.firstElementChild) return { tom: "", nen: "" };
    var kqm = mucTheo(s, "KẾT QUẢ"), kli = kqm && kqm.querySelector("li, p");
    if (kli) tom = kli.textContent.trim();
    var m = mucTheo(s, "LÀ GÌ"), p = m && m.querySelector("p");
    if (!tom && p) tom = p.textContent.trim();
    if (!tom) { var g = s.querySelector(".lm-ghi p, .lm-mo p, .lm-muc p"); if (g) tom = g.textContent.trim(); }
    var n = mucTheo(s, "NÊN LÀM"), li = n && n.querySelector("li, p");
    if (li) nen = li.textContent.trim();
    return { tom: tom, nen: nen };
  }
  function hanhCua(t) { var m = /(Kim|Mộc|Thủy|Hỏa|Thổ)/.exec(t || ""); return m ? m[1] : ""; }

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
  function moCung(ten) {
    var id = idLuan(ten), s = id && $(id);
    if (!s || !s.firstElementChild) return;
    var tt = G().trangThai, la = tt.la;
    var goc = s.firstElementChild.cloneNode(true);
    Array.prototype.forEach.call(goc.querySelectorAll("[id]"), function (n) { n.removeAttribute("id"); });
    var h2 = goc.querySelector("h2"); if (h2) h2.remove();
    $("ngan-cung-than").innerHTML = "";
    $("ngan-cung-than").appendChild(goc);
    $("ngan-cung-ten").textContent = ten === "Thân" ? "Cung Thân" : "Cung " + ten;
    cungMo = ten;
    var i = chiSoCung(ten);
    if (i >= 0 && la) G().chonCung(i);
    moNgan($("ngan-cung"));
    $("ngan-cung-than").scrollTop = 0;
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
    if (id === "luan-tong" || id === "luan-hoa") { datTab(0); $("tq-day").open = true; cuonToi($("tq-day")); return; }
    if (id === "luan-van") { datTab(2); cuonToi($("vh-day")); return; }
    for (var k = 0; k < DS_CUNG.length; k++) if (idLuan(DS_CUNG[k]) === id) { moCung(DS_CUNG[k]); return; }
  }
  function cuonToi(el) { if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }

  /* ---------- Tab ---------- */
  function datTab(n, tuBanPhim) {
    tabHienTai = n;
    for (var k = 0; k < 4; k++) {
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
  function doSangCung(l, i) {
    var M = G().MUC_SANG, c = l.cung[i], ds = c.sao, muon = false;
    if (!ds.length) { ds = l.cung[(i + 6) % 12].sao; muon = true; }
    var sat = c.phu.filter(function (s) { return SAT.indexOf(s.ten) >= 0; }).length;
    if (!ds.length) return { v: 0, muon: muon, sat: sat };
    var tong = 0; ds.forEach(function (s) { tong += M[s.doSang] || 0; });
    return { v: tong / ds.length, muon: muon, sat: sat };
  }
  function veThanh() {
    var l = G().trangThai.la, TEN = G().TEN_SANG;
    var ds = [["Tính cách", "Mệnh"], ["Sự nghiệp", "Quan Lộc"], ["Tài lộc", "Tài Bạch"], ["Tình cảm", "Phu Thê"]];
    var chu = ["", "sáng thấp", "sáng vừa", "sáng khá", "sáng cao", "sáng rất cao"];
    $("thanh-dai").innerHTML = ds.map(function (x) {
      var i = chiSoCung(x[1]), d = doSangCung(l, i), muc = Math.round(d.v);
      var nhan = (chu[muc] || "chưa rõ") + (d.muon ? ", mượn đối cung" : "") + (d.sat ? ", " + d.sat + " sát tinh" : "");
      return '<div class="thanh-dong"><span>' + x[0] + '</span><div class="thanh-nen" role="img" aria-label="' + esc(x[0] + ": " + nhan) + '"><i style="width:' + Math.max(6, Math.round(d.v / 5 * 100)) + '%"></i></div><em>' + esc(nhan) + "</em></div>";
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
    var h = "";
    h += khoi("Điểm sáng tính cách", "sao", "", (b.ten ? [b.manh] : []).concat(g.loi, d.diemTua));
    h += khoi("Thử thách nội tâm", "nui", "son", (b.ten ? [b.vuong] : []).concat(d.deY));
    h += khoi("Luận giải bộ sao chính" + (b.ten ? " · " + b.ten : ""), "saoLon", "xanh", b.ten ? [b.la, b.manh, b.nen, b.mau, d.phaCach] : [b.la], true);
    h += khoi("Mệnh và Thân", "nguoi", "", d.menhThan.concat(d.theTamHop || []));
    h += khoi("Đất dụng võ, hòa hợp", "la", "luc", d.diaLoi.concat(d.nhanHoa));
    h += khoi("Thế đứng và nhịp phát triển", "chi", "", g.nen.concat(d.vong ? [d.vong] : []));
    $("tq-luoi").innerHTML = h;
    var day = $("tq-day-noi");
    if (!day.querySelector("#luan-tong")) { day.appendChild($("luan-tong")); day.appendChild($("luan-hoa")); }
  }

  /* ---------- Tab 2: 12 cung ---------- */
  function saoCung(c) {
    var hs = hanhMap();
    if (!c.sao.length) return '<span class="vcd">Vô chính diệu</span>';
    return c.sao.map(function (s) { return '<span class="t hh-' + (hs[s.ten] || "x") + (hs[s.ten] ? "" : "") + ' hh">' + esc(s.ten) + ' <em class="sang s-' + esc(s.doSang) + '">' + esc(s.doSang) + "</em></span>"; }).join("");
  }
  function veTab1() {
    var la = G().trangThai.la, h = "";
    DS_CUNG.forEach(function (ten) {
      var i = chiSoCung(ten), c = la.cung[i], tom = tomTatCung(ten).tom;
      var nhan = ten === "Thân" ? "Cung Thân" : "Cung " + ten;
      h += '<article class="cung-the" data-cung="' + esc(ten) + '"><h3 data-chon-cung="' + i + '" title="Xem trên lá số">' + esc(nhan) + "<small>" + esc(ten === "Thân" ? "cư " + c.ten + " · " + c.chi : c.can + " " + c.chi) + "</small></h3>" +
        '<div class="cung-sao">' + saoCung(c) + '</div><p class="cung-tom">' + esc(tom || "Phần luận của cung này đang được soạn.") + "</p>" +
        '<footer><button type="button" class="nut-xem" data-xem-cung="' + esc(ten) + '">Xem chi tiết ' + IC.mui + "</button></footer></article>";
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
  function veTab2() {
    var tt = G().trangThai, l = tt.la, v = tt.van, namAm = l.amLich.y, CHI = G().CHI;
    var thu = []; for (var k = 0; k < 12; k++) thu.push(k);
    thu.sort(function (a, b) { return l.cung[a].daiVan - l.cung[b].daiVan; });
    $("dong-thoi-gian").innerHTML = thu.map(function (i) {
      var c = l.cung[i], tuoi = c.daiVan, nam = namAm + tuoi - 1;
      var hien = !v.chuaVaoDaiVan && i === v.cungDaiVan, qua = v.tuoi > tuoi + 9;
      var sao = c.sao.length ? c.sao.map(function (s) { return s.ten; }).join(", ") : "Vô chính diệu";
      return '<button type="button" class="dv-nut' + (hien ? " dang" : qua ? " qua" : "") + '" data-dai-van="' + i + '"' + (hien ? ' aria-current="true"' : "") + ">" +
        (hien ? '<span class="dv-the">Hiện tại</span>' : "") + "<b>" + tuoi + "–" + (tuoi + 9) + " tuổi</b><small>" + nam + " – " + (nam + 9) + '</small><div class="dv-cung">' + esc(c.ten) + '</div><div class="dv-sao">' + esc(sao) + "</div></button>";
    }).join("");
    var kq = TV.luanVan(l, v), o = $("nam-noi-bat");
    if (kq.truocSinh) { o.innerHTML = '<p class="text-sm text-[#7a705f]">Năm này trước năm sinh nên chưa có vận.</p>'; }
    else {
      var tv = kq.tieuVan, dv = kq.daiVan, ln = kq.luuNien;
      var ox = function (nhan, gt, ph) { return '<div class="nam-o"><small>' + nhan + "</small><b>" + esc(gt) + "</b><span>" + esc(ph || "") + "</span></div>"; };
      o.innerHTML = '<div><p class="bento-nhan">Năm đang xem</p><div class="nam-so">' + esc(kq.nam) + '</div><p class="nam-can">Năm ' + esc(kq.can) + " · " + esc(kq.tuoi) + " tuổi âm</p></div>" +
        "<div><div class=\"nam-luoi\">" +
        (dv ? ox("Đại vận", dv.ten, dv.tuTuoi + " đến " + dv.denTuoi + " tuổi") : ox("Đại vận", "Chưa vào", "")) +
        ox("Tiểu vận", tv.ten, tv.sao.join(", ")) +
        (ln ? ox("Lưu niên", ln.ten, "kết quả của năm") : "") +
        ox("Lưu Thái Tuế", l.cung[v.cungLuuThaiTue] ? l.cung[v.cungLuuThaiTue].ten : "", "") + "</div>" +
        '<p class="nam-cau">' + esc(tv.cau[0]) + (ln ? " " + esc(ln.ketQua[0]) : "") + "</p></div>";
    }
    var vd = $("vh-day");
    if (!vd.querySelector("#luan-van")) vd.appendChild($("luan-van"));
    canGiuaVanHienTai();
  }

  /* ---------- Tab 4: lời khuyên ---------- */
  function theHanhDong(ti, lop, items, ghiChu) {
    items = items.filter(function (x) { return x && x[0]; });
    if (!items.length) return "";
    return '<section class="khoi hanh-dong ' + lop + (items.length <= 3 ? " it" : "") + '"><h3><span class="bieu-tuong">' + IC.tick + "</span>" + esc(ti) + "</h3><ul>" +
      items.map(function (x) { return "<li>" + IC.tick + "<span>" + esc(x[0]) + "</span></li>"; }).join("") + "</ul>" + (ghiChu || "") + '<button type="button" class="xem-them" data-them>Xem thêm</button></section>';
  }
  function veTab3() {
    var tt = G().trangThai, l = tt.la, d = TV.luanTongHop(l), kq = TV.luanVan(l, tt.van), b = d.bo, g = d.thienThoi;
    var h = "";
    h += theHanhDong("Việc nên làm", "", (b.ten ? [b.nen] : []).concat(g.nen));
    h += theHanhDong("Điều cần để ý", "luu-y", d.deY);
    h += theHanhDong("Điểm tựa của bạn", "tua", d.diemTua);
    var van = [];
    if (!kq.truocSinh && !kq.chua) {
      if (kq.daiVan && kq.daiVan.ghi) van = van.concat(kq.daiVan.ghi);
      if (kq.luuNien && kq.luuNien.anToan) van = van.concat(kq.luuNien.anToan);
      if (kq.luuNien && kq.luuNien.tua) van = van.concat(kq.luuNien.tua);
      if (kq.songSat) van = van.concat(kq.songSat);
    }
    h += theHanhDong("Chuẩn bị cho năm " + kq.nam, "chuan-bi", van);
    h += '<section class="khoi md:col-span-2"><h3><span class="bieu-tuong">' + IC.la + "</span>Nên đọc tiếp</h3><div class=\"doc-tiep\">" +
      d.doc.map(function (x) { return '<button type="button" class="nut-xem" data-xem-cung="' + esc(x.ten) + '" title="' + esc(x.ly) + '">Cung ' + esc(x.ten) + " " + IC.mui + "</button>"; }).join("") +
      '</div><p class="mt-3 text-xs text-[#7a705f]">' + esc(d.goiY[0]) + "</p></section>";
    $("loi-khuyen").innerHTML = h;
  }

  /* ---------- Hiển thị khung ---------- */
  function hienLaSo() {
    $("trong").hidden = true;
    ["sec-laso", "sec-tomtat", "sec-luan", "toc", "toc-ngang"].forEach(function (id) { $(id).hidden = false; });
  }
  function veMucLucNgang() {
    var n = $("toc-ngang");
    if (n.getAttribute("data-xong")) return;
    n.setAttribute("data-xong", "1");
    n.innerHTML = '<a href="#sec-laso" data-muc="laso">Lá số</a><a href="#sec-tomtat" data-muc="tomtat">Tóm tắt</a>' +
      '<a href="#sec-luan" data-tab="0">Tổng quan</a><a href="#sec-luan" data-tab="1">12 cung</a><a href="#sec-luan" data-tab="2">Vận hạn</a><a href="#sec-luan" data-tab="3">Lời khuyên</a>';
  }
  function sauVe(moi) {
    var tt = G().trangThai;
    if (!tt.la) return;
    hienLaSo(); veMucLucNgang();
    G().veLien();
    veDauTrang();
    var d = TV.luanTongHop(tt.la);
    veTuKhoa(d); veThanh();
    veTab0(); veTab1(); veTab2(); veTab3();
    if (moi) hienTai = docForm();
    capNhatLuuNut();
    if (moi) { datTab(0); dongNgan(); setTimeout(function () { $("sec-laso").scrollIntoView({ behavior: "smooth", block: "start" }); }, 80); }
    else {
      datTab(tabHienTai);
      if (cungMo) { var c = cungMo; moCung(c); }
    }
  }

  /* ---------- Lá số đã lưu (localStorage, chỉ trên máy này) ---------- */
  var KHOA_DS = "tuvi.dsla", TOI_DA = 30, hienTai = null;
  var GIO_TEN = { "0": "Tý sớm", "1": "Sửu", "3": "Dần", "5": "Mão", "7": "Thìn", "9": "Tỵ", "11": "Ngọ", "13": "Mùi", "15": "Thân", "17": "Dậu", "19": "Tuất", "21": "Hợi", "23": "Tý muộn" };
  function docDs() { try { var a = JSON.parse(localStorage.getItem(KHOA_DS) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function ghiDs(a) { try { localStorage.setItem(KHOA_DS, JSON.stringify(a.slice(0, TOI_DA))); return true; } catch (e) { return false; } }
  function docForm() {
    var v = function (n) { var r = document.querySelector("input[name=" + n + "]:checked"); return r ? r.value : ""; };
    return { ten: $("ten").value.trim(), lich: v("lich"), ngay: $("ngay").value, thang: $("thang").value, nam: $("nam").value, nhuan: $("nhuan").checked, gio: $("gio").value, gioi: v("gioi") };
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
    else ds.unshift({ id: "l" + Date.now().toString(36), ten: hienTai.ten, lich: hienTai.lich, ngay: hienTai.ngay, thang: hienTai.thang, nam: hienTai.nam, nhuan: hienTai.nhuan, gio: hienTai.gio, gioi: hienTai.gioi, luc: Date.now() });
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
    if (!x) return;
    $("ten").value = x.ten || "";
    var rl = document.querySelector('input[name=lich][value="' + x.lich + '"]');
    if (rl) { rl.checked = true; rl.dispatchEvent(new Event("change", { bubbles: true })); }
    $("ngay").value = x.ngay; $("thang").value = x.thang; $("nam").value = x.nam;
    $("nhuan").checked = !!x.nhuan; $("gio").value = x.gio;
    var rg = document.querySelector('input[name=gioi][value="' + x.gioi + '"]'); if (rg) rg.checked = true;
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
  function khoiTao() {
    var moPhieu = function () { moNgan($("ngan-phieu")); };
    $("mo-phieu").addEventListener("click", moPhieu);
    Array.prototype.forEach.call(document.querySelectorAll("[data-mo-phieu]"), function (b) { b.addEventListener("click", moPhieu); });
    $("lop-phu").addEventListener("click", function () { dongNgan(); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-dong]"), function (b) { b.addEventListener("click", function () { dongNgan(); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && ngan) dongNgan(); });
    $("cung-truoc").addEventListener("click", function () { cungKe(-1); });
    $("cung-sau").addEventListener("click", function () { cungKe(1); });

    // Tab: bấm và phím mũi tên
    Array.prototype.forEach.call(document.querySelectorAll(".tab-bar [data-tab]"), function (b) {
      b.addEventListener("click", function () { datTab(+b.getAttribute("data-tab")); });
      b.addEventListener("keydown", function (e) {
        var k = +b.getAttribute("data-tab");
        if (e.key === "ArrowRight") { e.preventDefault(); datTab((k + 1) % 4, true); }
        if (e.key === "ArrowLeft") { e.preventDefault(); datTab((k + 3) % 4, true); }
      });
    });
    // Mục lục (dọc và ngang)
    document.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("[data-tab], [data-den-cung], [data-xem-cung], [data-chon-cung], [data-dai-van], [data-them], a[href^='#luan-']") : null;
      if (!t) return;
      var inTabBar = t.closest(".tab-bar");
      if (t.hasAttribute("data-den-cung")) { denTheCung(t.getAttribute("data-den-cung")); return; }
      if (t.hasAttribute("data-xem-cung")) { moCung(t.getAttribute("data-xem-cung")); return; }
      if (t.hasAttribute("data-chon-cung")) { G().chonCung(+t.getAttribute("data-chon-cung")); $("sec-laso").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      if (t.hasAttribute("data-dai-van")) { G().chonCung(+t.getAttribute("data-dai-van")); $("sec-laso").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      if (t.hasAttribute("data-them")) { t.parentNode.classList.toggle("mo"); t.textContent = t.parentNode.classList.contains("mo") ? "Thu gọn" : "Xem thêm"; return; }
      if (t.matches("a[href^='#luan-']")) { e.preventDefault(); moMuc(t.getAttribute("href").slice(1)); return; }
      if (t.hasAttribute("data-tab") && !inTabBar) { e.preventDefault(); datTab(+t.getAttribute("data-tab")); $("sec-luan").scrollIntoView({ behavior: "smooth", block: "start" }); }
    });

    // Ẩn hiện phụ tinh
    var an = false; try { an = localStorage.getItem(KHOA_PHU) === "1"; } catch (e) { }
    var datAn = function (v) {
      an = v; $("luoi").classList.toggle("an-phu", v);
      $("an-phu").setAttribute("aria-pressed", String(v));
      $("an-phu-chu").textContent = v ? "Hiện phụ tinh" : "Ẩn phụ tinh";
      try { localStorage.setItem(KHOA_PHU, v ? "1" : "0"); } catch (e) { }
    };
    $("an-phu").addEventListener("click", function () { datAn(!an); });
    datAn(an);
    if ("ResizeObserver" in window) new ResizeObserver(function () { if (G().trangThai.la && !$("luoi").hidden) G().veLien(); }).observe($("luoi"));

    // Mục lục tự đánh dấu mục đang xem
    var muc = ["sec-laso", "sec-tomtat", "sec-luan"], hien = {};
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
    // Nút lên đầu trang
    var len = $("len-dau");
    window.addEventListener("scroll", function () { len.classList.toggle("hien", window.scrollY > 700); }, { passive: true });
    len.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

    veMucLucCung();
    // Lần đầu vào trang: mở sẵn biểu mẫu
    var daLuu = null; try { daLuu = localStorage.getItem("tuvi.thongtin"); } catch (e) { }
    if (!daLuu) setTimeout(moPhieu, 250);
  }

  khoiTaoDsLa();
  TV.ui = { sauVe: sauVe, moCung: moCung, moMuc: moMuc, tomTatCung: tomTatCung, datTab: datTab };
  khoiTao();
})();
>>>>>>> 484dd8a63c86710d763622e267b0d2e3d50ce549
