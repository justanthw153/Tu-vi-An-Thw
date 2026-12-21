// Nối biểu mẫu với HT. Chỉ lưu dữ liệu trong trình duyệt của người dùng (localStorage), không gửi đi đâu.
(function () {
  var $ = function (id) { return document.getElementById(id); }, KEY = "ml.hoptham", cur = null;
  var MUC = ["Chuẩn hóa", "Dữ liệu nền", "Bát Tự", "Tử Vi", "Bảy phương diện", "Vận hạn"];
  function doc() {
    var kg = $("f-kg").checked;
    return { ten: $("f-ten").value.trim(), d: +$("f-d").value, m: +$("f-m").value, y: +$("f-y").value, h: kg ? 12 : +($("f-h").value || 0), mi: kg ? 0 : +($("f-mi").value || 0),
      gioi: $("f-g").value, kinhDo: +$("f-kd").value, khongGio: kg };
  }
  function luu(i) { try { localStorage.setItem(KEY, JSON.stringify(i)); } catch (e) {} }
  function nap() {
    var s = null; try { s = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
    if (!s) return;
    $("f-ten").value = s.ten || ""; $("f-d").value = s.d; $("f-m").value = s.m; $("f-y").value = s.y; $("f-h").value = s.khongGio ? "" : s.h; $("f-mi").value = s.mi;
    $("f-g").value = s.gioi; $("f-kd").value = s.kinhDo; $("f-kg").checked = !!s.khongGio; if (s.tp) $("f-tp").value = s.tp;
  }
  function hopLe(i) {
    var dt = new Date(Date.UTC(i.y, i.m - 1, i.d));
    if (!i.d || !i.m || !i.y || dt.getUTCMonth() !== i.m - 1 || dt.getUTCDate() !== i.d) return "Ngày tháng năm chưa hợp lệ.";
    if (!i.khongGio && ($("f-h").value === "" || i.h < 0 || i.h > 23)) return "Hãy nhập giờ sinh (0 đến 23) hoặc chọn không rõ giờ sinh.";
    return "";
  }
  function ve(namXem) {
    var r = HT.trang(cur.kq, $("f-tp").value, namXem);
    $("ht-kq").innerHTML = r.html;
    var mc = $("ht-muc"); mc.hidden = false;
    mc.innerHTML = MUC.map(function (t, i) { return '<a href="#b' + i + '">' + (i === 0 ? "0. " : i + ". ") + t + "</a>"; }).join("");
    var ni = $("ht-nam");
    if (ni) {
      var doi = function (v) { v = Math.max(+ni.min, Math.min(2100, v)); ni.value = v; ve2(v); };
      ni.addEventListener("change", function () { doi(+ni.value); });
      Array.prototype.forEach.call(document.querySelectorAll("[data-nam]"), function (b) { b.addEventListener("click", function () { doi(+ni.value + +b.getAttribute("data-nam")); }); });
    }
  }
  function ve2(y) { cur.nam = y; var vt = window.scrollY; ve(y); window.scrollTo(0, vt); }
  $("ht-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var i = doc(), loi = hopLe(i); $("ht-loi").textContent = loi; if (loi) return;
    try { i.tp = $("f-tp").value; luu(i); cur = { kq: HT.tinh(i), nam: new Date().getFullYear() }; ve(cur.nam); $("b0") && $("b0").scrollIntoView({ behavior: "smooth" }); }
    catch (err) { $("ht-loi").textContent = "Không lập được lá số: " + err.message; }
  });
  $("f-tp").addEventListener("change", function () { if (cur) ve(cur.nam); });
  $("f-kg").addEventListener("change", function () { $("f-h").disabled = $("f-mi").disabled = this.checked; });
  nap(); $("f-h").disabled = $("f-mi").disabled = $("f-kg").checked;
})();
