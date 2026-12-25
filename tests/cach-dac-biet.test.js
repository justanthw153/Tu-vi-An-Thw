// Cách đặc biệt: đối chiếu vị trí sao với lời, trên nhiều lá số. Chạy: deno run -A tests/cach-dac-biet.test.js
globalThis.window = globalThis;
const goc_ = new URL("../", import.meta.url);
for (const f of ["lich", "phutinh", "hanh-sao", "ansao", "luan-hoa", "cach-dac-biet"]) (0, eval)(await Deno.readTextFile(new URL("js/" + f + ".js", goc_)));
let dat = 0, hong = 0;
const kiem = (ten, ok) => { if (ok) dat++; else { hong++; console.log("HỎNG:", ten); } };
const thay = {}, m12 = (x) => ((x % 12) + 12) % 12;
for (let y = 1960; y < 2008; y++) for (let m = 1; m <= 12; m += 2) for (const d of [4, 19]) for (let h = 0; h < 24; h += 2) {
  const la = TV.anLaSo({ duong: { y, m, d, h }, gioiTinh: "nam" }), M = la.raw.menh, vcd = !la.cung[M].sao.length;
  const o = (s) => la.cung.findIndex((c) => c.sao.concat(c.phu).some((x) => x.ten === s)), tam = [M, m12(M + 4), m12(M + 8)], tamX = [...tam, m12(M + 6)];
  for (const x of TV.cachDacBiet(la)) {
    (thay[x.id] ??= { n: 0, sai: 0 }).n++;
    const s = x.y.join(" ");
    let ok = x.y.length > 0 && !!x.nguon && x.muc >= 1 && !/undefined|NaN|\bthầy\b|nghèo/i.test(s);
    if (x.id === "tam-ky") ok &&= ["Giáp", "Bính", "Đinh", "Tân"].includes(TV.CAN[la.raw.can]);
    if (/^tam-khong-/.test(x.id)) ok &&= vcd && tamX.includes(o("Thiên Không")) && tamX.includes(o("Địa Không")) && s.includes("⚠");
    if (x.id === "tam-khong-hop") ok &&= tam.includes(o("Thiên Không")) && tam.includes(o("Địa Không"));
    if (x.id === "luc-cat") ok &&= x.canCu.split(", ").every((t) => tam.includes(o(t)));
    if (x.id === "minh-chau") ok &&= vcd && la.cung[M].chi === "Mùi" && la.cung[o("Thái Âm")].chi === "Hợi";
    if (x.id === "giap-ta-huu") ok &&= m12(o("Tả Phù") + o("Hữu Bật") - 2 * M) === 0 && o("Tả Phù") !== M;
    if (!ok) thay[x.id].sai++;
  }
}
for (const id of ["tam-hoa", "tam-ky", "lien-chau", "tam-khong-hop", "tam-khong-kien", "tam-khong-ngo", "minh-chau", "tinh-minh", "hu-khong", "nhat-le", "loi-mon", "thien-mon", "thuong-hai", "cu-nhat", "toa-quy", "giap-khoi-viet", "giap-ta-huu", "tam-minh", "song-long", "hinh-ky", "hoa-tham", "linh-tham", "ma-dau", "khong-kiep-ky", "luc-cat"])
  kiem(`${id}: có gặp và đúng điều kiện (${thay[id]?.n || 0} lá, sai ${thay[id]?.sai || 0})`, thay[id] && thay[id].n > 0 && thay[id].sai === 0);
console.log(`Đạt ${dat}, hỏng ${hong}`);
Deno.exit(hong ? 1 : 0);
