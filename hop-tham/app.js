// Nối biểu mẫu với HT. Chỉ lưu dữ liệu trong trình duyệt của người dùng (localStorage), không gửi đi đâu.
(function () {
  var $ = function (id) { return document.getElementById(id); }, KEY = "ml.hoptham.tp", cur = null;
  var MUC = [["b4", "Tóm tắt hợp tham"], ["b5", "Vận hạn"], ["ht-cancu", "Căn cứ tính toán"]];
  if (!window.HT || !window.MLStore) {
    $("ht-loi").textContent = "Không tải đủ mã của trang. Hãy tải lại trang.";
    $("ht-form").addEventListener("submit", function (e) { e.preventDefault(); });
    return;
  }
  // Một tệp tải hỏng (mạng chập chờn, hoặc trình duyệt còn giữ bản cũ) thì nói rõ tệp nào và cho tải lại.
  var CAN = [["battu/js/coso.js", "BT.cs"], ["battu/js/trithuc.js", "BT.tt"], ["battu/js/laso.js", "BT.ls"], ["battu/js/luangiai.js", "BT.lg"], ["battu/js/kiemchung.js", "BT.kc"],
    ["battu/js/hieunguoi.js", "BT.hn"], ["battu/js/coban.js", "BT.cb"], ["js/ansao.js", "TV.anLaSo"], ["js/luan-van.js", "TV.luanVan"], ["js/tong-cung.js", "TV.tongCung"], ["shared/gio.js", "MLGio"]];
  function thieuTep() {
    return CAN.filter(function (x) { return !x[1].split(".").reduce(function (o, k) { return o && o[k]; }, window); }).map(function (x) { return x[0]; });
  }
  function baoThieu(ds) {
    var loi = $("ht-loi");
    loi.textContent = "Trang chưa tải đủ mã (" + ds.join(", ") + "). ";
    var nut = document.createElement("button");
    nut.type = "button"; nut.textContent = "Tải lại bản mới";
    nut.onclick = function () {
      var tep = Array.prototype.map.call(document.scripts, function (x) { return x.src; }).filter(Boolean).concat(location.href);
      Promise.all(tep.map(function (u) { return fetch(u, { cache: "reload" }).catch(function () {}); })).then(function () { location.reload(); });
    };
    loi.appendChild(nut);
  }
  var KHONG_LUU = "Trình duyệt không cho lưu: lá số và cách chọn Dụng Thần sẽ không được nhớ.";
  function doc() {
    var kg = $("f-kg").checked;
    return { ten: $("f-ten").value.trim(), d: +$("f-d").value, m: +$("f-m").value, y: +$("f-y").value, h: kg ? 12 : +($("f-h").value || 0), mi: kg ? 0 : +($("f-mi").value || 0),
      gioi: $("f-g").value, kinhDo: +$("f-kd").value, khongGio: kg };
  }
  function luu(i) {
    MLStore.datDang({ ten: i.ten, y: i.y, m: i.m, d: i.d, h: i.h, mi: i.mi, cx: !i.khongGio, gioi: i.gioi, kd: i.kinhDo, kg: i.khongGio, lich: "duong", am: null });
    try { localStorage.setItem(KEY, i.tp); } catch (e) { $("ht-loi").textContent = KHONG_LUU; if (window.console) console.warn(KHONG_LUU, e); }
  }
  function dien(x) {
    $("f-ten").value = x.ten || ""; $("f-d").value = x.d; $("f-m").value = x.m; $("f-y").value = x.y; $("f-h").value = x.kg ? "" : x.h; $("f-mi").value = x.kg ? 0 : x.mi;
    $("f-g").value = x.gioi; $("f-kd").value = x.kd ? String(x.kd) : ""; $("f-kg").checked = !!x.kg; $("f-h").disabled = $("f-mi").disabled = !!x.kg;
  }
  function veDs() {
    var ds = MLStore.ds();
    $("f-luu-ds").parentNode.hidden = !ds.length;
    $("f-luu-ds").innerHTML = '<option value="">Chọn lá số đã lưu</option>' + ds.map(function (x, i) {
      return '<option value="' + i + '">' + String(x.ten || "Không tên").replace(/[<>&"]/g, "") + " · " + x.d + "/" + x.m + "/" + x.y + " · " + (x.gioi === "nu" ? "Nữ" : "Nam") + "</option>";
    }).join("");
  }
  function nap() {
    var tp = null; try { tp = localStorage.getItem(KEY); } catch (e) { $("ht-loi").textContent = KHONG_LUU; if (window.console) console.warn(KHONG_LUU, e); }
    if (tp === "tb" || tp === "thay") $("f-tp").value = tp;
    veDs();
    var x = MLStore.moDau();
    if (x) { dien(x); $("ht-form").requestSubmit(); }
  }
  function hopLe(i) {
    if (i.y && !(i.y >= 1900 && i.y <= 2100)) return "Năm sinh cần nằm trong khoảng 1900 đến 2100.";
    if (!(i.kinhDo >= -180 && i.kinhDo <= 180)) return "Kinh độ nơi sinh cần nằm trong khoảng -180 đến 180.";
    if (!i.d || !i.m || !i.y) return "Ngày tháng năm chưa hợp lệ.";
    var loiN = BT.cs.loiNgay(i.d, i.m, i.y);
    if (loiN) return loiN;
    if (!i.khongGio && ($("f-h").value === "" || i.h < 0 || i.h > 23)) return "Hãy nhập giờ sinh (0 đến 23) hoặc chọn không rõ giờ sinh.";
    return "";
  }
  function ve(namXem) {
    var r = HT.trang(cur.kq, $("f-tp").value, namXem);
    var dangMo = Array.prototype.map.call($("ht-kq").querySelectorAll("details"), function (d) { return d.open; });
    $("ht-kq").innerHTML = r.html;
    if (namXem !== $("ht-kq").namCu) Array.prototype.forEach.call($("ht-kq").querySelectorAll("details"), function (d, k) { if (dangMo[k]) d.open = true; });
    $("ht-kq").namCu = namXem;
    var mc = $("ht-muc"); mc.hidden = false;
    mc.innerHTML = MUC.map(function (m) { return '<a href="#' + m[0] + '">' + m[1] + "</a>"; }).join("");
    var cc = mc.querySelector('[href="#ht-cancu"]'); cc.onclick = function () { $("ht-cancu").open = true; };
    var ni = $("ht-nam");
    if (ni) {
      var doi = function (v) {
        var min = +ni.min || 1900;
        if (!(v >= min && v <= 2100)) {
          ni.value = cur.nam; ni.setCustomValidity("Chọn năm từ " + min + " đến 2100."); ni.reportValidity();
          setTimeout(function () { ni.setCustomValidity(""); }, 2500);
          return;
        }
        ni.value = v; ve2(v);
      };
      ni.addEventListener("change", function () { doi(+ni.value); });
      Array.prototype.forEach.call(document.querySelectorAll("[data-nam]"), function (b) { b.addEventListener("click", function () { doi(+ni.value + +b.getAttribute("data-nam")); }); });
    }
  }
  function ve2(y) { cur.nam = y; var vt = window.scrollY; ve(y); window.scrollTo(0, vt); }
  $("ht-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var i = doc(), loi = hopLe(i); $("ht-loi").textContent = loi; if (loi) return;
    var thieu = thieuTep(); if (thieu.length) { baoThieu(thieu); return; }
    try { i.tp = $("f-tp").value; luu(i); cur = { kq: HT.tinh(i), nam: new Date().getFullYear() }; ve(cur.nam); $("b4") && $("b4").scrollIntoView({ behavior: "smooth" }); }
    catch (err) { $("ht-loi").textContent = "Không lập được lá số: " + err.message; }
  });
  $("f-tp").addEventListener("change", function () { if (cur) ve(cur.nam); });
  $("f-kg").addEventListener("change", function () { $("f-h").disabled = $("f-mi").disabled = this.checked; });
  $("f-luu-ds").addEventListener("change", function () { var x = MLStore.ds()[+this.value]; if (this.value !== "" && x) { dien(x); $("ht-form").requestSubmit(); } });
  nap(); $("f-h").disabled = $("f-mi").disabled = $("f-kg").checked;
})();
