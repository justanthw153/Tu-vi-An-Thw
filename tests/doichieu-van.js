<<<<<<< HEAD
// Vận hạn: so 3 lá lưu lại từ tuvi.cohoc.net (Phổ biến), và các câu của thầy về lưu niên.
// Chạy: deno run --allow-read tests/doichieu-van.js
// Lần đầu đã so trực tiếp trên trang 70 lá, năm xem ngẫu nhiên (840 cung): không lệch (2026-11-08).
globalThis.window = globalThis;
await import("../js/lich.js");
await import("../js/phutinh.js");
await import("../js/ansao.js");
await import("../js/vanhan.js");
const mau = JSON.parse(await Deno.readTextFile(new URL("./mau-cohoc-van.json", import.meta.url)));
const n = (s) => String(s).normalize("NFC").toLowerCase();
let so = 0, lech = 0;
const ss = (ten, a, b) => { so++; if (n(a) !== n(b)) { lech++; console.log("SAI", ten, "| code:", a, "| mong:", b); } };
for (const m of mau) {
  const [d, th, y, nam, g, nh] = m.key;
  const l = TV.anLaSo({ am: { y, m: th, d }, gio: g, gioiTinh: nam ? "nam" : "nu" });
  const v = TV.anVan(l.raw, nh);
  for (const o of m.o) {
    const [chi, thang, tenDV, tenTV, tt, ds] = o.split("|"); const i = +chi; const ca = `${y}/${nh} ${TV.CHI[i]}`;
    ss(ca + " tháng theo trang", v.thangTheoTrang[i], +thang);
    ss(ca + " tên ĐV", v.tenDaiVan[i], tenDV);
    ss(ca + " tên TV", v.tenTieuVan[i], tenTV);
    ss(ca + " Lưu Tuần", tt.includes("U"), v.luuTuan[0] === i);
    ss(ca + " Lưu Triệt", tt.includes("R"), v.luuTriet[0] === i);
    const code = Object.keys(v.sao).filter((k) => v.sao[k] === i).map(n).sort().join(",");
    ss(ca + " sao lưu", code, ds.split(",").filter(Boolean).map(n).sort().join(","));
  }
}
// Lưu niên của thầy (VH-02): dương nam, mốc 36 ở Điền, chiều tăng: 37 Tử, 38 Tài, 39 Tử, 40 Phu, 41 Huynh, ..., 45 Điền, 46 Quan
let la = null;
for (let d = 1; d <= 29 && !la; d++) for (let g = 0; g < 12 && !la; g++) {
  const x = TV.anLaSo({ am: { y: 1984, m: 3, d }, gio: g, gioiTinh: "nam" });
  if (x.cuc.so === 6) la = x;
}
const ten = (i) => la.cung[i].ten;
for (const [t, c] of [[36,"Điền Trạch"],[37,"Tử Tức"],[38,"Tài Bạch"],[39,"Tử Tức"],[40,"Phu Thê"],[41,"Huynh Đệ"],[42,"Mệnh"],[45,"Điền Trạch"]]) {
  ss(`lưu niên thầy tuổi ${t}`, ten(TV.anVan(la.raw, 1984 + t - 1).luuNien), c);
}
// Thầy (VH-05): nguyệt hạn đếm thuận từ cung tiểu vận
const v2 = TV.anVan(la.raw, 2026);
ss("tháng 1 theo thầy là tiểu vận", v2.thangTaiCung[v2.cungTieuVan], 1);
// Tuổi nhỏ: trước mốc đầu, trang vẫn lấy cung Mệnh
const v3 = TV.anVan(la.raw, 1984);
ss("trước mốc đầu", v3.chuaVaoDaiVan && la.cung[v3.cungDaiVan].ten === "Mệnh" && v3.luuNien === null, true);
console.log(`Số phép so: ${so}; lệch: ${lech}`);
if (lech) Deno.exit(1);
=======
// Vận hạn: so 3 lá lưu lại từ tuvi.cohoc.net (Phổ biến), và các câu của thầy về lưu niên.
// Chạy: deno run --allow-read tests/doichieu-van.js
// Lần đầu đã so trực tiếp trên trang 70 lá, năm xem ngẫu nhiên (840 cung): không lệch (2026-11-08).
globalThis.window = globalThis;
await import("../js/lich.js");
await import("../js/phutinh.js");
await import("../js/ansao.js");
await import("../js/vanhan.js");
const mau = JSON.parse(await Deno.readTextFile(new URL("./mau-cohoc-van.json", import.meta.url)));
const n = (s) => String(s).normalize("NFC").toLowerCase();
let so = 0, lech = 0;
const ss = (ten, a, b) => { so++; if (n(a) !== n(b)) { lech++; console.log("SAI", ten, "| code:", a, "| mong:", b); } };
for (const m of mau) {
  const [d, th, y, nam, g, nh] = m.key;
  const l = TV.anLaSo({ am: { y, m: th, d }, gio: g, gioiTinh: nam ? "nam" : "nu" });
  const v = TV.anVan(l.raw, nh);
  for (const o of m.o) {
    const [chi, thang, tenDV, tenTV, tt, ds] = o.split("|"); const i = +chi; const ca = `${y}/${nh} ${TV.CHI[i]}`;
    ss(ca + " tháng theo trang", v.thangTheoTrang[i], +thang);
    ss(ca + " tên ĐV", v.tenDaiVan[i], tenDV);
    ss(ca + " tên TV", v.tenTieuVan[i], tenTV);
    ss(ca + " Lưu Tuần", tt.includes("U"), v.luuTuan[0] === i);
    ss(ca + " Lưu Triệt", tt.includes("R"), v.luuTriet[0] === i);
    const code = Object.keys(v.sao).filter((k) => v.sao[k] === i).map(n).sort().join(",");
    ss(ca + " sao lưu", code, ds.split(",").filter(Boolean).map(n).sort().join(","));
  }
}
// Lưu niên của thầy (VH-02): dương nam, mốc 36 ở Điền, chiều tăng: 37 Tử, 38 Tài, 39 Tử, 40 Phu, 41 Huynh, ..., 45 Điền, 46 Quan
let la = null;
for (let d = 1; d <= 29 && !la; d++) for (let g = 0; g < 12 && !la; g++) {
  const x = TV.anLaSo({ am: { y: 1984, m: 3, d }, gio: g, gioiTinh: "nam" });
  if (x.cuc.so === 6) la = x;
}
const ten = (i) => la.cung[i].ten;
for (const [t, c] of [[36,"Điền Trạch"],[37,"Tử Tức"],[38,"Tài Bạch"],[39,"Tử Tức"],[40,"Phu Thê"],[41,"Huynh Đệ"],[42,"Mệnh"],[45,"Điền Trạch"]]) {
  ss(`lưu niên thầy tuổi ${t}`, ten(TV.anVan(la.raw, 1984 + t - 1).luuNien), c);
}
// Thầy (VH-05): nguyệt hạn đếm thuận từ cung tiểu vận
const v2 = TV.anVan(la.raw, 2026);
ss("tháng 1 theo thầy là tiểu vận", v2.thangTaiCung[v2.cungTieuVan], 1);
// Tuổi nhỏ: trước mốc đầu, trang vẫn lấy cung Mệnh
const v3 = TV.anVan(la.raw, 1984);
ss("trước mốc đầu", v3.chuaVaoDaiVan && la.cung[v3.cungDaiVan].ten === "Mệnh" && v3.luuNien === null, true);
console.log(`Số phép so: ${so}; lệch: ${lech}`);
if (lech) Deno.exit(1);
>>>>>>> 484dd8a63c86710d763622e267b0d2e3d50ce549
