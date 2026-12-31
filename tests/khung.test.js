// Khung lá số, lưới sáu cung cùng soi, thế trùng Lộc Kỵ. Lá mẫu giả định.
// Chạy: deno run -A tests/khung.test.js
globalThis.window = globalThis;
const goc = new URL("../", import.meta.url);
for (const f of ["lich", "phutinh", "hanh-sao", "ansao", "vanhan", "khung", "ghi-chu", "tong-cung", "lien-ket"]) (0, eval)(await Deno.readTextFile(new URL("js/" + f + ".js", goc)));

let dat = 0, hong = 0;
const kiem = (ten, ok) => { if (ok) dat++; else { hong++; console.log("HỎNG:", ten); } };
const HANH = ["Kim", "Thủy", "Mộc", "Hỏa", "Thổ"]; // tương sinh theo vòng
const cap = (c, m) => TV.quanHeCuc({ cuc: { hanh: c }, banMenh: { hanh: m } });
for (let i = 0; i < 5; i++) {
  const a = HANH[i];
  kiem("cùng hành " + a, cap(a, a) === "hoa");
  kiem("Cục sinh Mệnh " + a, cap(a, HANH[(i + 1) % 5]) === "cucSinh");
  kiem("Cục khắc Mệnh " + a, cap(a, HANH[(i + 2) % 5]) === "cucKhac");
  kiem("Mệnh khắc Cục " + a, cap(a, HANH[(i + 3) % 5]) === "menhKhac");
  kiem("Mệnh sinh Cục " + a, cap(a, HANH[(i + 4) % 5]) === "menhSinh");
}
let loi = "", trung = 0, lamChu = 0;
for (let n = 0; n < 400; n++) {
  const la = TV.anLaSo({ duong: { y: 1950 + (n % 60), m: 1 + (n % 12), d: 1 + (n % 28), h: n % 24 }, gioiTinh: n % 2 ? "nam" : "nu" });
  kiem("cung đứng đúng thứ tự địa chi", la.cung.every((c, i) => c.chi === TV.CHI[i]));
  const chu = JSON.stringify(TV.khungLaSo(la));
  if (/undefined|NaN|null|\[object/.test(chu)) loi = chu.slice(0, 200);
  for (let i = 0; i < 12; i++) {
    const h = TV.mangLuoiHtml(la, i);
    if (/undefined|NaN|\[object/.test(h) || TV.mangLuoi(la, i).length !== 7) loi = "lưới " + n + "/" + i;
    if (TV.tongCung(la, i).manh.some((x) => x.includes("làm chủ được"))) lamChu++;
  }
  const van = TV.anVan(la.raw, 2026);
  const t = TV.hoaTrung(la, van);
  trung += t.length;
  const ky = van.sao["L.Hóa Kỵ"];
  const coKy = la.cung[ky].sao.concat(la.cung[ky].phu).some((x) => x.ten === "Hóa Kỵ") || (!van.chuaVaoDaiVan && van.sao["ĐV.Hóa Kỵ"] === ky);
  if (coKy !== t.some((x) => x.startsWith("Hóa Kỵ"))) loi = "trùng Kỵ sai ở lá " + n;
}
kiem("400 lá không lỗi chữ, đúng lưới " + loi, !loi);
kiem("có lá trùng Lộc hoặc Kỵ", trung > 0);
kiem("có cung chính tinh làm chủ sát tinh", lamChu > 0);
// Ghi chú theo lá: không lỗi chữ, không trùng dòng, nhóm nào cũng có lá kích hoạt.
const MAU = { go: "Gỡ theo thứ tự", tietChe: "đã có sao đỡ", gieo: "Gieo ở cung", chaMe: "giờ sinh", tuTuc: "cung Tử Tức của bạn", laVong: "luẩn quẩn chọn lựa", nap: "Nạp âm" };
const thay = {};
let loiGc = "";
for (let n = 0; n < 1500; n++) {
  const la = TV.anLaSo({ duong: { y: 1940 + (n % 80), m: 1 + (n % 12), d: 1 + (n % 28), h: (n * 5) % 24 }, gioiTinh: n % 3 ? "nam" : "nu" });
  const tat = [TV.khungLaSo(la).map((x) => x.y).join(" ")];
  for (let i = 0; i < 12; i++) {
    const g = TV.ghiChuThem(la, i);
    if (new Set(g).size !== g.length || g.some((x) => /undefined|NaN|null|\[object|cung \./.test(x))) loiGc = n + "/" + i + ": " + g.join(" | ");
    const go = g.find((x) => x.startsWith("Gỡ theo thứ tự"));
    if (go && go.includes("Đà La") && go.includes("Hỏa Tinh") && go.indexOf("Đà La") > go.indexOf("Hỏa Tinh")) loiGc = "sai thứ tự gỡ: " + go;
    tat.push(...g);
  }
  for (const [k, v] of Object.entries(MAU)) if (tat.some((x) => x.includes(v))) thay[k] = true;
}
kiem("1500 lá ghi chú không lỗi " + loiGc.slice(0, 300), !loiGc);
for (const k of Object.keys(MAU)) kiem("có lá ra ghi chú " + k, thay[k]);
console.log("Đạt " + dat + ", hỏng " + hong + " (trùng " + trung + ", làm chủ " + lamChu + ")");
if (hong) Deno.exit(1);

// Tuần, Triệt theo sao và ghi chú cung.
{
  let n = 0, sai = 0;
  for (let k = 0; k < 400; k++) {
    const la = TV.anLaSo({ duong: { y: 1950 + (k % 60), m: 1 + (k % 12), d: 1 + (k % 28), h: k % 24 }, gioiTinh: k % 2 ? "nam" : "nu" });
    for (let i = 0; i < 12; i++) {
      const r = TV.tuanTrietSao(la, i), c = la.cung[i];
      if (r.length !== (c.tuan || c.triet ? c.sao.length : 0) || r.some((x) => !x.y || /undefined/.test(x.y))) sai++;
      n += r.length;
    }
  }
  console.log("Tuần Triệt theo sao: " + n + " dòng, hỏng " + sai);
  if (sai) Deno.exit(1);
}
