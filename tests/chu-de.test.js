// 10 thẻ chủ đề trên lá số mẫu ẩn danh (nữ, 15/03/2002 15:05) và quét nhiều lá số.
// Chạy: deno run -A tests/chu-de.test.js
globalThis.window = globalThis;
const goc_ = new URL("../", import.meta.url);
async function nap(p) { (0, eval)(await Deno.readTextFile(new URL(p, goc_))); }
for (const f of ["lich", "phutinh", "hanh-sao", "ansao", "vanhan", "bocuc", "luan-menh", "luan-than", "luan-tat", "luan-quan", "luan-tai", "luan-phu", "luan-cung", "luan-hoa", "luan-tonghop", "luan-van", "tong-cung", "luan-nhhx", "chu-de"]) await nap("js/" + f + ".js");

let dat = 0, hong = 0;
const kiem = (ten, ok) => { if (ok) dat++; else { hong++; console.log("HỎNG:", ten); } };
const rong = (x) => !x || (Array.isArray(x) && !x.length);
const loi = /undefined|null|NaN|\[object|\bthầy\b|sao không/;

let dem = 0;
for (let n = 1950; n <= 2015; n += 5) for (const [m, d, h, g] of [[1, 5, 0, "nam"], [3, 15, 8, "nu"], [7, 20, 14, "nam"], [11, 28, 22, "nu"]]) {
  const la = TV.anLaSo({ duong: { y: n, m, d, h }, gioiTinh: g });
  const the = TV.chuDe(la, TV.anVan(la.raw, 2026)), hs = TV.hoSoNhanh(la);
  dem++;
  if (the.length !== 10) kiem("đủ 10 thẻ " + n + "-" + m, false);
  for (const t of the) if (rong(t.dacDiem) || rong(t.coHoi) || rong(t.luuY) || loi.test([t.dacDiem, t.coHoi, t.luuY, t.canCu].flat().join(" "))) kiem("thẻ " + t.id + " của " + d + "/" + m + "/" + n + " " + g, false);
  if (hs.length !== 3 || hs.some((x) => !x[1] || loi.test(x[1]))) kiem("hồ sơ nhanh " + d + "/" + m + "/" + n, false);
}
kiem("đã quét " + dem + " lá số", dem === 56);

const mau = TV.anLaSo({ duong: { y: 2002, m: 3, d: 15, h: 15 }, gioiTinh: "nu" });
const the = TV.chuDe(mau, TV.anVan(mau.raw, 2026));
const theo = (id) => the.find((t) => t.id === id);
kiem("thẻ sức khỏe có lời nhắc đi khám", /hãy đi khám/.test(theo("suc-khoe").luuY));
kiem("thẻ tổng kết có đúng 3 việc mỗi bên", theo("tong-ket").coHoi.length === 3 && theo("tong-ket").luuY.length === 3);
kiem("thẻ ngoại hình dùng bài giảng", !/Đang tải|chưa có mục/.test(theo("ngoai-hinh").dacDiem));
kiem("lời ở mức Cơ bản không mở đầu bằng tên sao", !the.some((t) => [t.dacDiem, t.coHoi].flat().some((s) => /^(Hóa |Có Thiên|Lộc Tồn|Cung )/.test(s))));
kiem("HTML thường không bung căn cứ, Nâng cao thì bung", !/cd-cc" open/.test(TV.htmlChuDe(mau, null, false)) && /cd-cc" open/.test(TV.htmlChuDe(mau, null, true)));

console.log("Đạt " + dat + ", hỏng " + hong);
if (hong) Deno.exit(1);
