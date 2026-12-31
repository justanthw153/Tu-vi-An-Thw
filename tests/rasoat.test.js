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
// C. các lỗi đã gặp khi quét giao diện, giữ để không quay lại
const PHAN = /(?<![\p{L}])(giàu(?! tình| đời sống| trực giác| cảm xúc| kinh nghiệm)|nghèo)(?![\p{L}])/iu;
const NGUOI_THAT = /(?<![\p{L}])(Jung|Freud|Bill Gates|Superman)(?![\p{L}])/u;
const NGUON = /[Bb]uổi \d|video bổ sung|kênh Minh Đức/;
for (const d of ["battu/js", "js"]) {
  for await (const f of Deno.readDir(new URL(d + "/", goc_))) {
    if (!f.name.endsWith(".js")) continue;
    const s = (await Deno.readTextFile(new URL(d + "/" + f.name, goc_))).replace(/\/\*[\s\S]*?\*\//g, "").split("\n").filter((l) => !/^\s*\/\//.test(l)).join("\n");
    const x = s.match(PHAN) || s.match(NGUOI_THAT);
    kiem("phán giàu nghèo hoặc nêu người thật trong " + d + "/" + f.name + (x ? ": " + s.slice(Math.max(0, x.index - 60), x.index + 30) : ""), !x);
  }
}
for (const f of ["khung", "ghi-chu", "lien-ket", "bo-sung", "cach-dac-biet", "cachCuc", "luan-cung-sau", "tong-luan", "nam-w-hai-h"]) await nap("js/" + f + ".js");
const CUNG = ["Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc", "Thiên Di", "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ"];
for (let k = 0; k < 120; k++) {
  const inp = { ten: "", y: 1940 + (k * 7) % 80, m: 1 + k % 12, d: 1 + (k * 11) % 28, h: (k * 5) % 24, mi: 0, gioi: k % 2 ? "nam" : "nu", kinhDo: 105.8, khongGio: false };
  const bt = BT.cs.sach(BT.lg.tatCa(BT.ls.lapLaSo(inp))).replace(/<[^>]+>/g, " ");
  const x = bt.match(NGUON);
  kiem("chú thích nguồn lọt ra Bát Tự: " + (x ? bt.slice(x.index - 60, x.index + 30) : ""), !x);
  const la = TV.anLaSo({ duong: { y: inp.y, m: inp.m, d: inp.d, h: inp.h }, gioiTinh: inp.gioi });
  let loi = "";
  la.cung.forEach((c, i) => {
    const y = TV.nam2h(la, i, k % 2 === 1, 30).flatMap((h) => h.y);
    if (new Set(y).size !== y.length) loi += " lặp câu ở " + c.ten;
    const t = y.join(" | ");
    const xau = t.match(/Cùng mượn Với|[.!?] sao hãm|Tuế Tuế/);
    if (xau) loi += " " + xau[0] + " ở " + c.ten;
  });
  kiem(`ngăn kéo cung, lá ${inp.d}/${inp.m}/${inp.y}${loi}`, !loi);
  // thẻ tổng quan: chỉ một câu nhắc sao hãm, và câu đó kể đủ mọi sao hãm ở Mệnh, Tài, Quan, Thân
  const deY = TV.luanTongHop(la).deY.map((c) => c[0]);
  const cau = deY.filter((c) => c.includes("cân nhắc nhiều lần"));
  const iM = la.raw.menh;
  const thieu = la.cung.filter((c, i) => c.laThan || (i - iM + 12) % 4 === 0)
    .flatMap((c) => c.sao.filter((s) => s.doSang === "H").map((s) => s.ten))
    .filter((t) => !(cau[0] || "").includes(t));
  kiem(`câu sao hãm, lá ${inp.d}/${inp.m}/${inp.y}: ${cau.length} câu, thiếu ${thieu}`, cau.length <= 1 && !thieu.length);
}
// D. lỗi thấy khi thử web ngày 31/12: trụ giờ ở mốc đổi canh, ngày sinh sai, kinh độ, chữ lọt ra màn hình
{
  let sai = 0;
  for (let y = 1950; y <= 2010; y += 5) for (let m = 1; m <= 12; m++) for (let h = 0; h <= 23; h++)
    if (BT.ls.lapLaSo({ y, m, d: 10, h, mi: 0, gioiTinh: "nam", tz: 7, kinhDo: 105.8 }).tru[3].chi !== Math.floor((h + 1) / 2) % 12) sai++;
  kiem("trụ giờ sai ở " + sai + " mốc giờ", sai === 0);
  kiem("ngày 31/2 bị từ chối", BT.cs.loiNgay(31, 2, 2002).includes("không có thật"));
  kiem("ngày tương lai bị từ chối", BT.cs.loiNgay(1, 1, new Date().getFullYear() + 1).includes("tương lai"));
  kiem("ngày hợp lệ được nhận", BT.cs.loiNgay(29, 2, 2000) === "");
  const html = await Deno.readTextFile(new URL("battu/index.html", goc_));
  kiem("ô kinh độ nhận hai số lẻ", /id="f-kinhdo" step="any"/.test(html));
  for (const f of ["luan-nhhx", "luan-lql", "chu-de", "so-sanh"]) await nap("js/" + f + ".js");
  const NHAN_NGUON = /Mình suy ra|\[Bài giảng\]|\(Nam Việt\)|\[Nam Việt\]|\b(?:[A-ZĐ][A-ZĐ0-9]*-)+\d+\b/;
  for (let k = 0; k < 60; k++) {
    const la = TV.anLaSo({ duong: { y: 1940 + (k * 7) % 80, m: 1 + k % 12, d: 1 + (k * 11) % 28, h: (k * 5) % 24 }, gioiTinh: k % 2 ? "nam" : "nu" });
    for (const nc of [false, true]) {
      const t = TV.htmlChuDe(la, null, nc).replace(/<[^>]+>/g, " "), x = t.match(NHAN_NGUON);
      kiem("nhãn nguồn lọt ra Chủ đề: " + (x ? t.slice(x.index - 60, x.index + 30) : ""), !x);
    }
    const bt = BT.lg.tatCa(BT.ls.lapLaSo({ y: 1950 + k, m: 1 + k % 12, d: 1 + k % 28, h: k % 24, mi: 0, gioiTinh: k % 2 ? "nam" : "nu", tz: 7, kinhDo: 105.8 }));
    kiem("chữ Tarot trong Bát Tự", !/tarot/i.test(bt));
  }
}
console.log(`Đạt ${dat}, hỏng ${hong} (${n} lá số)`);
Deno.exit(hong ? 1 : 0);
