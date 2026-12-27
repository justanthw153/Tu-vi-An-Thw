/* Cụm nút nổi "↑" và "Mục lục" cho trang Bát Tự và Hợp Tham. Mục lục lấy từ các tiêu đề h2 đang hiện. */
(function () {
  if (typeof document === "undefined") return;
  var css = document.createElement("style");
  css.textContent = ".nn{position:fixed;right:20px;bottom:calc(20px + env(safe-area-inset-bottom,0px));z-index:40;display:flex;flex-direction:column;align-items:flex-end;gap:8px;visibility:hidden}" +
    ".nn.hien{visibility:visible}.nn button{min-height:44px;min-width:44px;padding:0 16px;border:1px solid #cdb891;border-radius:999px;background:#fffdf8;color:#2b2620;font:600 13px inherit;cursor:pointer;box-shadow:0 4px 14px rgba(60,40,20,.18)}" +
    ".nn nav{display:flex;flex-direction:column;width:min(260px,calc(100vw - 40px));max-height:60vh;overflow-y:auto;padding:6px;border:1px solid #cdb891;border-radius:14px;background:#fffdf8;box-shadow:0 10px 30px rgba(60,40,20,.2)}" +
    ".nn nav[hidden]{display:none}.nn a{display:flex;align-items:center;min-height:40px;padding:4px 12px;border-radius:9px;color:#2b2620;text-decoration:none;font-size:14px}.nn a.dang{background:#B83B2B;color:#fff}" +
    "@media print{.nn{display:none!important}}";
  document.head.appendChild(css);

  var khoi = document.createElement("div"); khoi.className = "nn";
  khoi.innerHTML = '<nav aria-label="Mục lục nhanh" hidden></nav><button type="button" class="nn-ml" aria-expanded="false">Mục lục</button><button type="button" class="nn-len" aria-label="Lên đầu trang">↑</button>';
  document.body.appendChild(khoi);
  var bang = khoi.querySelector("nav"), nut = khoi.querySelector(".nn-ml");

  function dong() { bang.hidden = true; nut.setAttribute("aria-expanded", "false"); }
  function cacMuc() {
    return Array.prototype.filter.call(document.querySelectorAll("h2"), function (h) { return h.getClientRects().length && h.textContent.trim(); });
  }
  function mo() {
    var ds = cacMuc(), dang = 0;
    ds.forEach(function (h, i) { if (h.getBoundingClientRect().top < window.innerHeight * 0.35) dang = i; });
    bang.textContent = "";
    ds.forEach(function (h, i) {
      var a = document.createElement("a");
      a.href = "#"; a.textContent = h.textContent.trim().replace(/^\d+/, "").slice(0, 48);
      if (i === dang) a.className = "dang";
      a.addEventListener("click", function (e) {
        e.preventDefault(); dong();
        window.scrollTo({ top: h.getBoundingClientRect().top + window.scrollY - 70, behavior: "smooth" });
      });
      bang.appendChild(a);
    });
    bang.hidden = false; nut.setAttribute("aria-expanded", "true");
  }
  nut.addEventListener("click", function () { if (bang.hidden) mo(); else dong(); });
  khoi.querySelector(".nn-len").addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  document.addEventListener("click", function (e) { if (!khoi.contains(e.target)) dong(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !bang.hidden) { dong(); nut.focus(); } });
  window.addEventListener("scroll", function () {
    var hien = window.scrollY > 350;
    khoi.classList.toggle("hien", hien);
    if (!hien) dong();
  }, { passive: true });
})();
