// Rà soát chéo: từ cấm trong mã nguồn ba trang, và nội dung Bát Tự, Hợp Tham trên nhiều lá số.
// Chạy: deno run -A tests/rasoat.test.js
globalThis.window = globalThis;
const goc_ = new URL("../", import.meta.url);
async function nap(p) { (0, eval)(await Deno.readTextFile(new URL(p, goc_))); }
for (const f of ["lich", "coso", "thansat", "trithuc", "laso", "luangiai", "kiemchung", "hieunguoi", "hophon", "coban"]) await nap("battu/js/" + f + ".js");
for (const f of ["lich", "phutinh", "hanh-sao", "ansao", "vanhan", "bocuc", "luan-menh", "luan-than", "luan-tat", "luan-quan", "luan-tai", "luan-phu", "luan-cung", "luan-hoa", "luan-tonghop", "luan-van", "tong-cung"]) await nap("js/" + f + ".js");
await nap("shared/gio.js");
await nap("hop-tham/hoptham.js");

let dat = 0, hong = 0;
const kiem = (ten, ok) => { if (ok) dat++; else { hong++; console.log("HỎNG:", ten); } };
const CAM = /(^|[^\p{L}])(thầy|ế)($|[^\p{L}])|số ăn mày|ly hôn|ly dị|nghèo|chết|tự (sát|hại)|Tarot|lên đồng/iu;
const OK_THAY = /thầy cô|người thầy|nhờ thầy|chọn thầy|thầy thuốc|thầy giáo|thầy tướng|thầy bói/gi;
const LOI = /undefined|NaN|\[object|\bnull\b/;

// A. mã nguồn (bỏ dòng chú thích)
for (const d of ["battu/js", "hop-tham", "js"]) {
  for await (const f of Deno.readDir(new URL(d + "/", goc_))) {
    if (!f.name.endsWith(".js")) continue;
    const dong = (await Deno.readTextFile(new URL(d + "/" + f.name, goc_))).replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " ")).split("\n");
    const xau = [];
    dong.forEach((l, i) => { if (/^\s*(\/\/|\*|\/\*)/.test(l)) return; const s = l.replace(OK_THAY, ""); if (/(^|[^\p{L}])(thầy)($|[^\p{L}])|ly hôn|ly dị|số ăn mày/iu.test(s)) xau.push(i + 1); });
    if (!f.name.startsWith("luan-nhhx") && !f.name.startsWith("luan-lql")) kiem("từ cấm trong " + d + "/" + f.name + (xau.length ? " dòng " + xau.slice(0, 5) : ""), xau.length === 0);
  }
}

// B. Bát Tự và Hợp Tham trên nhiều lá số
let n = 0;
for (const gioi of ["nam", "nu"]) for (let y = 1950; y <= 2005; y += 5) for (const m of [1, 4, 7, 10]) for (const h of [0, 6, 12, 18, 23]) {
  n++;
  const inp = { ten: "", y, m, d: 8 + (y % 17), h, mi: 20, gioi, kinhDo: 105.8, khongGio: false };
  let ls, kq, loi = "";
  try {
    ls = BT.ls.lapLaSo(inp);
    const t = BT.cb.html(ls).replace(/<[^>]+>/g, " ").replace(OK_THAY, "");
    if (LOI.test(t)) loi += " BT:" + (t.match(LOI) || [])[0];
    if (CAM.test(t)) loi += " BT-cấm:" + (t.match(CAM) || [])[0];
    kq = HT.tinh(inp);
    const r = HT.trang(kq, "tb", 2027);
    const h2 = r.html.replace(/<[^>]+>/g, " ").replace(OK_THAY, "");
    if (LOI.test(h2)) loi += " HT:" + (h2.match(LOI) || [])[0];
    if (CAM.test(h2)) loi += " HT-cấm:" + (h2.match(CAM) || [])[0];
  } catch (e) { loi += " lỗi " + e.message; }
  kiem(`lá số ${gioi} ${y}-${m}-${inp.d} ${h}h${loi}`, !loi);
}
console.log(`Đạt ${dat}, hỏng ${hong} (${n} lá số)`);
Deno.exit(hong ? 1 : 0);
