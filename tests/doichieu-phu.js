<<<<<<< HEAD
// So toàn bộ phụ tinh, độ sáng phụ tinh, Trường Sinh, Tuần, Triệt với 4 lá lưu lại từ tuvi.cohoc.net (Phổ biến).
// Chạy: deno run --allow-read tests/doichieu-phu.js
// Lần đầu đã so trực tiếp trên trang 168 lá (2.016 cung): không lệch (2026-11-08).
globalThis.window = globalThis;
await import("../js/lich.js");
await import("../js/phutinh.js");
await import("../js/ansao.js");
const mau = JSON.parse(await Deno.readTextFile(new URL("./mau-cohoc-du.json", import.meta.url)));
const n = (s) => String(s).normalize("NFC").toLowerCase();
let so = 0, lech = 0;
const ss = (ten, a, b) => { so++; if (n(a) !== n(b)) { lech++; console.log("SAI", ten, "| code:", a, "| trang:", b); } };
for (const m of mau) {
  const [d, th, y, nam, g] = m.key;
  const l = TV.anLaSo({ am: { y, m: th, d }, gio: g, gioiTinh: nam ? "nam" : "nu" });
  for (const o of m.o) {
    const [chi, ds, ts, tt] = o.split("|");
    const c = l.cung[+chi]; const ca = `${d}/${th}/${y} ${c.chi}`;
    const code = c.phu.map((s) => n(s.ten) + (s.doSang ? `(${s.doSang})` : "")).sort().join(",");
    ss(ca + " sao", code, ds.split(",").map(n).sort().join(","));
    ss(ca + " Trường Sinh", c.truongSinh, ts);
    // Trang chỉ đánh dấu ô đầu của cặp Tuần, Triệt; code ghi cả hai ô
    const dau = (ten, co) => co === l.cung.filter((x) => x[ten]).map((x) => l.cung.indexOf(x)).sort((a, b) => a - b).some((i, _, arr) => {
      const a = arr.length === 2 && arr[1] - arr[0] === 11 ? arr[1] : arr[0];
      return a === +chi;
    });
    ss(ca + " Tuần", dau("tuan", tt.includes("U")), true);
    ss(ca + " Triệt", dau("triet", tt.includes("R")), true);
  }
}
// Mệnh chủ, Thân chủ, sao chủ Cục theo chi năm: các câu thầy và bảng cổ điển
let a = TV.anLaSo({ duong: { y: 1999, m: 8, d: 15, h: 10 }, gioiTinh: "nam" });
ss("1999 Mệnh chủ", a.menhChu, "Văn Khúc"); ss("1999 Thân chủ", a.thanChu, "Thiên Đồng");
a = TV.anLaSo({ am: { y: 1984, m: 1, d: 5 }, gio: 0, gioiTinh: "nam" });
ss("Tý: Thân chủ Linh Tinh", a.thanChu, "Linh Tinh");
// Mệnh chủ theo cung Mệnh (thầy, B4, B8): Tý Tham Lang, Sửu Cự Môn, Dần Lộc Tồn, Thìn Liêm Trinh, Tỵ Vũ Khúc
for (const [ten, chi] of [["Tham Lang", 0], ["Cự Môn", 1], ["Lộc Tồn", 2], ["Liêm Trinh", 4], ["Vũ Khúc", 5]]) {
  // Tháng 1, giờ g: Mệnh = Dần - g, nên g = 2 - chi
  const g = (2 - chi + 12) % 12;
  const l = TV.anLaSo({ am: { y: 1990, m: 1, d: 5 }, gio: g, gioiTinh: "nam" });
  ss(`Mệnh ${TV.CHI[chi]}`, l.menh, TV.CHI[chi]);
  ss(`Mệnh chủ Mệnh ${TV.CHI[chi]}`, l.menhChu, ten);
}
// Mỗi lá đủ 83 phụ tinh, đúng số tên sao trang dùng
const tong = TV.anLaSo({ am: { y: 1990, m: 5, d: 9 }, gio: 3, gioiTinh: "nu" }).cung.reduce((s, c) => s + c.phu.length, 0);
ss("số phụ tinh mỗi lá", tong, 83);
console.log(`Số phép so: ${so}; lệch: ${lech}; số phụ tinh mỗi lá: ${tong}`);
if (lech) Deno.exit(1);
=======
// So toàn bộ phụ tinh, độ sáng phụ tinh, Trường Sinh, Tuần, Triệt với 4 lá lưu lại từ tuvi.cohoc.net (Phổ biến).
// Chạy: deno run --allow-read tests/doichieu-phu.js
// Lần đầu đã so trực tiếp trên trang 168 lá (2.016 cung): không lệch (2026-11-08).
globalThis.window = globalThis;
await import("../js/lich.js");
await import("../js/phutinh.js");
await import("../js/ansao.js");
const mau = JSON.parse(await Deno.readTextFile(new URL("./mau-cohoc-du.json", import.meta.url)));
const n = (s) => String(s).normalize("NFC").toLowerCase();
let so = 0, lech = 0;
const ss = (ten, a, b) => { so++; if (n(a) !== n(b)) { lech++; console.log("SAI", ten, "| code:", a, "| trang:", b); } };
for (const m of mau) {
  const [d, th, y, nam, g] = m.key;
  const l = TV.anLaSo({ am: { y, m: th, d }, gio: g, gioiTinh: nam ? "nam" : "nu" });
  for (const o of m.o) {
    const [chi, ds, ts, tt] = o.split("|");
    const c = l.cung[+chi]; const ca = `${d}/${th}/${y} ${c.chi}`;
    const code = c.phu.map((s) => n(s.ten) + (s.doSang ? `(${s.doSang})` : "")).sort().join(",");
    ss(ca + " sao", code, ds.split(",").map(n).sort().join(","));
    ss(ca + " Trường Sinh", c.truongSinh, ts);
    // Trang chỉ đánh dấu ô đầu của cặp Tuần, Triệt; code ghi cả hai ô
    const dau = (ten, co) => co === l.cung.filter((x) => x[ten]).map((x) => l.cung.indexOf(x)).sort((a, b) => a - b).some((i, _, arr) => {
      const a = arr.length === 2 && arr[1] - arr[0] === 11 ? arr[1] : arr[0];
      return a === +chi;
    });
    ss(ca + " Tuần", dau("tuan", tt.includes("U")), true);
    ss(ca + " Triệt", dau("triet", tt.includes("R")), true);
  }
}
// Mệnh chủ, Thân chủ, sao chủ Cục theo chi năm: các câu thầy và bảng cổ điển
let a = TV.anLaSo({ duong: { y: 1999, m: 8, d: 15, h: 10 }, gioiTinh: "nam" });
ss("1999 Mệnh chủ", a.menhChu, "Văn Khúc"); ss("1999 Thân chủ", a.thanChu, "Thiên Đồng");
a = TV.anLaSo({ am: { y: 1984, m: 1, d: 5 }, gio: 0, gioiTinh: "nam" });
ss("Tý: Thân chủ Linh Tinh", a.thanChu, "Linh Tinh");
// Mệnh chủ theo cung Mệnh (thầy, B4, B8): Tý Tham Lang, Sửu Cự Môn, Dần Lộc Tồn, Thìn Liêm Trinh, Tỵ Vũ Khúc
for (const [ten, chi] of [["Tham Lang", 0], ["Cự Môn", 1], ["Lộc Tồn", 2], ["Liêm Trinh", 4], ["Vũ Khúc", 5]]) {
  // Tháng 1, giờ g: Mệnh = Dần - g, nên g = 2 - chi
  const g = (2 - chi + 12) % 12;
  const l = TV.anLaSo({ am: { y: 1990, m: 1, d: 5 }, gio: g, gioiTinh: "nam" });
  ss(`Mệnh ${TV.CHI[chi]}`, l.menh, TV.CHI[chi]);
  ss(`Mệnh chủ Mệnh ${TV.CHI[chi]}`, l.menhChu, ten);
}
// Mỗi lá đủ 83 phụ tinh, đúng số tên sao trang dùng
const tong = TV.anLaSo({ am: { y: 1990, m: 5, d: 9 }, gio: 3, gioiTinh: "nu" }).cung.reduce((s, c) => s + c.phu.length, 0);
ss("số phụ tinh mỗi lá", tong, 83);
console.log(`Số phép so: ${so}; lệch: ${lech}; số phụ tinh mỗi lá: ${tong}`);
if (lech) Deno.exit(1);
>>>>>>> 484dd8a63c86710d763622e267b0d2e3d50ce549
