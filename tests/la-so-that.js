// Đo độ đúng của 10 thẻ trên lá số thật đã biết kết quả.
// Dữ liệu người thật để NGOÀI kho: mặc định D:/9. Đam muê/Tử vi/La-so-that/la-so-that.json (xem tests/mau-la-so-that.json).
//   deno run -A tests/la-so-that.js            -> bảng độ đúng theo thẻ
//   deno run -A tests/la-so-that.js --xuat     -> in 10 thẻ của từng người để chấm
globalThis.window = globalThis;
const goc = new URL("../", import.meta.url);
for (const f of ["lich", "phutinh", "hanh-sao", "ansao", "vanhan", "bocuc", "luan-menh", "luan-than", "luan-tat", "luan-quan", "luan-tai", "luan-phu", "luan-cung", "luan-hoa", "luan-tonghop", "luan-van", "tong-cung", "luan-nhhx", "chu-de"]) (0, eval)(await Deno.readTextFile(new URL("js/" + f + ".js", goc)));
const dsDoi = Deno.args.filter((a) => !a.startsWith("--"));
const duongDan = dsDoi[0] || new URL("../La-so-that/la-so-that.json", goc);
let tep;
try { tep = JSON.parse(await Deno.readTextFile(duongDan)); } catch { console.log("Chưa có tệp lá số thật: " + (duongDan.href || duongDan) + "\nSao tests/mau-la-so-that.json sang đó và điền dữ liệu (không đưa lên GitHub)."); Deno.exit(0); }
const NHAN = { dung: "đúng", "mot-phan": "một phần", sai: "sai", "khong-biet": "chưa biết" };
const tong = {};
for (const x of tep.laSo || []) {
  if (/giả|xóa đi/.test(x.ma)) continue;
  const la = TV.anLaSo({ duong: x.duong, gioiTinh: x.gioiTinh }), the = TV.chuDe(la, TV.anVan(la.raw, x.namXem || new Date().getFullYear()));
  if (Deno.args.includes("--xuat")) {
    console.log("\n=== " + x.ma + " ===");
    for (const t of the) console.log("\n[" + t.id + "] " + t.ten + "\n  1. " + [].concat(t.dacDiem).join(" ") + "\n  2. " + [].concat(t.coHoi).join(" ") + "\n  3. " + [].concat(t.luuY).join(" "));
    continue;
  }
  for (const [id, v] of Object.entries(x.danhGia || {})) { const t = tong[id] = tong[id] || { dung: 0, "mot-phan": 0, sai: 0, "khong-biet": 0 }; t[v] = (t[v] || 0) + 1; }
}
if (!Deno.args.includes("--xuat")) {
  console.log("Thẻ".padEnd(12) + "đúng  một phần  sai  chưa biết   độ đúng (đã biết)");
  for (const [id, t] of Object.entries(tong)) {
    const biet = t.dung + t["mot-phan"] + t.sai;
    console.log(id.padEnd(12) + String(t.dung).padEnd(6) + String(t["mot-phan"]).padEnd(10) + String(t.sai).padEnd(5) + String(t["khong-biet"]).padEnd(11) + (biet ? Math.round(100 * (t.dung + 0.5 * t["mot-phan"]) / biet) + "% (" + biet + " lá)" : "-"));
  }
  if (!Object.keys(tong).length) console.log("(chưa có đánh giá nào ngoài mục mẫu)");
}
