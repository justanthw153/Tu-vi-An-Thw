// Ý bổ sung từ sổ tay (js/bo-sung.js). Chạy: deno run -A tests/bo-sung.test.js
globalThis.window = globalThis;
for (const f of ["lich", "phutinh", "hanh-sao", "ansao", "bo-sung"]) (0, eval)(await Deno.readTextFile(new URL("../js/" + f + ".js", import.meta.url)));
let dat = 0, hong = 0;
const kt = (ten, ok) => { if (ok) dat++; else { hong++; console.log("HỎNG:", ten); } };
const lap = (y, m, d, h, g = "nu") => TV.anLaSo({ duong: { y, m, d, h }, gioiTinh: g });

// Can chi ngày đã biết: 01/01/2000 là ngày Mậu Ngọ.
const l0 = lap(2000, 1, 1, 12);
kt("can chi ngày 01/01/2000 là Mậu Ngọ", l0.raw.canNgay === 4 && l0.raw.chiNgay === 6);
// Nhập âm lịch cũng ra đúng ngày.
const am = TV.anLaSo({ am: { y: l0.amLich.y, m: l0.amLich.m, d: l0.amLich.d, nhuan: l0.amLich.nhuan }, gio: 6, gioiTinh: "nu" });
kt("nhập âm lịch ra cùng can chi ngày", am.raw.chiNgay === 6 && am.raw.canNgay === 4);

const dem = {}, N = 3000;
let loi = 0;
for (let t = 0; t < N; t++) {
  const la = lap(1950 + (t * 7) % 70, 1 + (t * 5) % 12, 1 + (t * 11) % 28, (t * 13 + Math.floor(t / 24)) % 24, t % 2 ? "nam" : "nu");
  const ds = [...TV.boSung.menh(la), ...TV.boSung.tai(la), ...TV.boSung.tuTuc(la), ...TV.boSung.van(la, 2026)];
  if (ds.some((x) => /undefined|NaN|\bthầy\b|nghèo|\bgiàu\b|ly hôn/i.test(x[0]) || !x[1])) loi++;
  for (const x of new Set(ds.map((x) => x[1]))) dem[x] = (dem[x] || 0) + 1;
}
kt("lời sạch trên lá thật", loi === 0);
const pt = Object.fromEntries(Object.entries(dem).map(([k, v]) => [k, +(100 * v / N).toFixed(1)]));
console.log(pt);
for (const ma of ["MCHU-01, MCHU-03", "MCHU-04", "VCD-13", "XUNG-02", "KH-01", "KH-02", "KH-03", "KH-04", "CUNG-11", "XUNG-01", "BT-SK-01"]) kt("có lá số gặp " + ma, pt[ma] > 0);

const h = TV.boSung.hai(lap(2002, 3, 15, 15), lap(2002, 3, 15, 15), "A", "B");
kt("so hai người: bốn cặp Mệnh–Cục và cùng bố cục", h.length === 2 && h[0].y.length === 4);
kt("hai lá khác bố cục thì không nêu cùng bố cục", TV.boSung.hai(l0, lap(2002, 3, 15, 15), "A", "B").length === (l0.boCuc === lap(2002, 3, 15, 15).boCuc ? 2 : 1));
console.log(`Đạt ${dat}, hỏng ${hong}`);
if (hong) Deno.exit(1);
