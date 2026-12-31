// Thanh điều hướng dùng chung cho ba phần: Tử Vi, Bát Tự, Hợp Tham.
// Tự đặt mình ở đầu thẻ <header> của trang; link tính theo vị trí của chính tệp này nên chạy được ở bất kỳ thư mục gốc nào.
(function () {
  var s = document.currentScript;
  var goc = s.src.replace(/shared\/nav\.js.*$/, "");
  var p = location.pathname;
  var dang = /\/battu\//.test(p) ? 1 : /\/hop-tham\//.test(p) ? 2 : 0;
  var muc = [["Tử Vi", goc, "Đẩu số, an sao và luận 12 cung"], ["Bát Tự", goc + "battu/", "Tứ trụ, thập thần, đại vận"], ["Hợp Tham", goc + "hop-tham/", "Kết hợp Tử Vi và Bát Tự"]];
  var css = ".ml-dai{display:flex;align-items:center;justify-content:space-between;gap:10px;flex:0 0 100%;width:100%;box-sizing:border-box;padding:5px 14px;background:#2a2420;color:#f1e7d3;font:500 12.5px/1.2 'Be Vietnam Pro',system-ui,sans-serif}" +
    ".ml-dai b{font:700 14px/1 'Cormorant Garamond','Times New Roman',serif;letter-spacing:.06em;color:#e6c27a;white-space:nowrap}" +
    ".ml-nav{display:flex;gap:2px;padding:2px;border-radius:999px;background:rgba(255,255,255,.1)}" +
    ".ml-nav a{padding:4px 13px;border-radius:999px;color:#f1e7d3;text-decoration:none;white-space:nowrap}" +
    ".ml-nav a:hover{background:rgba(255,255,255,.14)}" +
    ".ml-nav a[aria-current=page]{background:#e6c27a;color:#2a2420;font-weight:700}" +
    ".ml-phai{display:flex;gap:4px}.ml-phai button{padding:4px 10px;border:1px solid rgba(255,255,255,.28);border-radius:999px;background:none;color:#f1e7d3;font:inherit;cursor:pointer;white-space:nowrap}" +
    ".ml-phai i{display:none;font-style:normal}" +
    "@media(max-width:640px){.ml-dai b{display:none}.ml-dai{justify-content:space-between;gap:4px;padding:5px 8px}.ml-nav a{padding:4px 9px}.ml-phai span{display:none}.ml-phai i{display:inline}.ml-phai button{padding:4px 8px}}" +
    "@media print{.ml-dai{display:none!important}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var dai = document.createElement("div"); dai.className = "ml-dai";
  dai.innerHTML = "<b>Mệnh Lý An Thư</b><nav class=\"ml-nav\" aria-label=\"Chọn môn\">" +
    muc.map(function (m, i) { return "<a href=\"" + m[1] + "\" title=\"" + m[2] + "\"" + (i === dang ? " aria-current=\"page\"" : "") + ">" + m[0] + "</a>"; }).join("") + "</nav>" +
    "<span class=\"ml-phai\"><button type=\"button\" data-ml=\"link\" title=\"Sao chép link lá số\"><span>Sao chép link lá số</span><i>Link</i></button><button type=\"button\" data-ml=\"in\" title=\"In hoặc xuất PDF\"><span>In / PDF</span><i>In</i></button></span>";
  dai.addEventListener("click", function (e) {
    var b = e.target.closest("[data-ml]"); if (!b) return;
    if (b.getAttribute("data-ml") === "in") { window.print(); return; }
    var url = window.MLStore ? MLStore.lienKet() : "", cu = b.getAttribute("data-cu") || b.innerHTML;
    b.setAttribute("data-cu", cu);
    var bao = function (t) { b.textContent = t; setTimeout(function () { b.innerHTML = cu; }, 2500); };
    if (!url) { bao("Hãy lập lá số trước"); return; }
    var tay = function () { window.prompt("Sao chép đường dẫn này (ai có link sẽ thấy ngày giờ sinh):", url); };
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { bao("Đã sao chép (kèm ngày giờ sinh)"); }, tay); else tay();
  });
  var h = document.querySelector("header");
  if (h) h.insertBefore(dai, h.firstChild); else document.body.insertBefore(dai, document.body.firstChild);
})();
