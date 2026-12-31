// 10 thẻ chủ đề trên lá số mẫu ẩn danh (nữ, 15/03/2002 15:05) và quét nhiều lá số.
// Chạy: deno run -A tests/chu-de.test.js
globalThis.window = globalThis;
const goc_ = new URL("../", import.meta.url);
async function nap(p) { (0, eval)(await Deno.readTextFile(new URL(p, goc_))); }
for (const f of ["lich", "phutinh", "hanh-sao", "ansao", "vanhan", "bocuc", "luan-menh", "luan-than", "luan-tat", "luan-quan", "luan-tai", "luan-phu", "luan-cung", "luan-hoa", "luan-tonghop", "luan-van", "tong-cung", "luan-nhhx", "luan-lql", "lien-ket", "chu-de", "luan-cung-sau", "tong-luan", "nam-w-hai-h"]) await nap("js/" + f + ".js");

let dat = 0, hong = 0;
const kiem = (ten, ok) => { if (ok) dat++; else { hong++; console.log("HỎNG:", ten); } };
const rong = (x) => !x || (Array.isArray(x) && !x.length);
const loi = /undefined|null|NaN|\[object|\bthầy\b|(^|[.;] )sao không/;

let dem = 0;
for (let n = 1950; n <= 2015; n += 5) for (const [m, d, h, g] of [[1, 5, 0, "nam"], [3, 15, 8, "nu"], [7, 20, 14, "nam"], [11, 28, 22, "nu"]]) {
  const la = TV.anLaSo({ duong: { y: n, m, d, h }, gioiTinh: g });
  const the = TV.chuDe(la, TV.anVan(la.raw, 2026)), hs = TV.hoSoNhanh(la);
  dem++;
  if (the.length !== 11) kiem("đủ 11 thẻ " + n + "-" + m, false);
  for (const t of the) if (rong(t.dacDiem) || rong(t.coHoi) || rong(t.luuY) || loi.test([t.dacDiem, t.coHoi, t.luuY, t.canCu].flat().join(" "))) kiem("thẻ " + t.id + " của " + d + "/" + m + "/" + n + " " + g, false);
  if (hs.length < 3 || hs.length > 4 || hs.some((x) => !x[1] || loi.test(x[1]))) kiem("hồ sơ nhanh " + d + "/" + m + "/" + n, false);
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

kiem("thẻ có phần liên kết cung chiếu và vòng Tràng Sinh", the.every((x) => x.id === "ngoai-hinh" || x.id === "tong-ket" || x.id === "dung-nguoi" || (x.lienKet || []).length > 0));
kiem("thẻ tính cách nêu Tràng Sinh của Mệnh", JSON.stringify(theo("tinh-cach").lienKet).includes("Vòng Tràng Sinh đóng"));
kiem("không lọt câu chưa có trong bài giảng", !the.some((t) => [t.dacDiem, t.coHoi, t.luuY].flat().some((s) => /chưa có trong bài giảng|Phần riêng cho/.test(s))));
kiem("không lặp cùng một câu giữa các thẻ", (() => { const m = new Map(); for (const t of the.filter((x) => x.id !== "tong-ket")) for (const s of [t.dacDiem, t.coHoi].flat()) if (s.length > 60) m.set(s, (m.get(s) || 0) + 1); return [...m.values()].every((n) => n === 1); })());
for (const n of [1950, 1975, 2000]) { const l = TV.anLaSo({ duong: { y: n, m: 3, d: 15, h: 8 }, gioiTinh: "nam" }); for (let i = 0; i < 12; i++) kiem("liên kết cung " + i + " " + n, TV.lienKet(l, i, true).every((g) => g.y.length && !/undefined|bạn bạn/.test(g.y.join(" ")))); }

for (let n = 1950; n <= 2015; n += 13) for (const g of ["nam", "nu"]) {
  const l = TV.anLaSo({ duong: { y: n, m: 7, d: 9, h: 10 }, gioiTinh: g });
  for (let i = 0; i < 12; i++) {
    const h = TV.nam2h(l, i, false, 30), chu = h.flatMap((x) => x.y).join(" ");
    kiem("5W2H đủ hàng " + l.cung[i].ten + " " + n + g, ["Là gì", "Sao nào đang ở đây", "Biểu hiện cụ thể", "Vì sao", "Khi nào rõ nhất", "Liên quan tới đâu", "Làm thế nào", "Mức độ"].every((k) => h.some((x) => x.nhan === k)) || h.length >= 5 && h.some((x) => x.nhan === "Với sao này, bạn ra sao"));
    kiem("5W2H sạch " + l.cung[i].ten + " " + n + g, !/undefined|NaN|\bthầy\b|chưa có trong bài giảng|Phần riêng cho|\b[A-Z]{2,4}-\d{2}\b/.test(chu) && !/\b1[0-9]{2}–1[0-9]{2} tuổi/.test(chu));
  }
}

{
  const cam = /(^|[^\p{L}])(thầy|ế)($|[^\p{L}])|số ăn mày|ly hôn|ly dị|nghèo|chết|tự (sát|hại)|Tarot|lên đồng/iu;
  let n = 0, xau = [];
  for (const [cg, ds] of Object.entries(TV.LUAN_SAU)) for (const [sao, es] of Object.entries(ds)) for (const e of es) { n++; if (cam.test(e[1]) || !["ban", "ng", "xa"].includes(e[0])) xau.push(cg + "/" + sao); }
  kiem("kho luận sâu sạch từ cấm (" + n + " ý)", xau.length === 0 && n > 120);
  for (const g of ["nam", "nu"]) for (const y of [1958, 1984, 2003]) {
    const l = TV.anLaSo({ duong: { y, m: 10, d: 3, h: 9 }, gioiTinh: g });
    for (let i = 0; i < 12; i++) {
      const h = TV.nam2h(l, i, true, 30), chu = h.flatMap((x) => x.y).join(" ");
      kiem("5W2H có 'Với sao này' " + l.cung[i].ten + y + g, h.some((x) => x.nhan === "Với sao này, bạn ra sao"));
      kiem("5W2H không từ cấm " + l.cung[i].ten + y + g, !cam.test(chu.replace("giàu nghèo", "")) && !/chưa có trong bài giảng|undefined/.test(chu.replace("Bài giảng chưa có mục riêng", "").replace("Bài giảng chưa nói riêng", "")));
    }
  }
}

// Bản rút gọn cho Cơ bản phải cho đúng cùng thẻ Ngoại hình và Sức khỏe như bản đầy đủ.
const cuaThe = (la) => { const t = TV.chuDe(la, TV.anVan(la.raw, 2026)); return JSON.stringify(["ngoai-hinh", "suc-khoe"].map((id) => t.find((x) => x.id === id))); };
let lech = 0;
for (let n = 1960; n <= 2010; n += 7) for (const g of ["nam", "nu"]) {
  const la = TV.anLaSo({ duong: { y: n, m: 5, d: 9, h: 10 }, gioiTinh: g });
  const day = cuaThe(la), nhNH = TV.nhNgoaiHinh, nhSK = TV.nhSucKhoe;
  await nap("js/luan-nhhx-co-ban.js");
  if (cuaThe(la) !== day) lech++;
  TV.nhNgoaiHinh = nhNH; TV.nhSucKhoe = nhSK;
}
kiem("bản rút gọn cho cùng hai thẻ như bản đầy đủ", lech === 0);
kiem("bản rút gọn nhỏ hơn 200 KB", (await Deno.stat(new URL("js/luan-nhhx-co-ban.js", goc_))).size < 200 * 1024);

// Gộp mục lặp: năm sao trí tuệ ở Mệnh thành một mục, không mất sao nào.
{
  await nap("js/luan-lql.js");
  const la = TV.anLaSo({ duong: { y: 1990, m: 1, d: 1, h: 6 }, gioiTinh: "nam" });
  let truoc = 0, sau = 0, mat = 0;
  for (let i = 0; i < 12; i++) {
    const ds = TV.lqlCung(la, i, true), gom = TV.gomMucLap(ds);
    truoc += ds.length; sau += gom.length;
    // Mục nào nhắc tên sao trong lời gốc thì sau khi gộp vẫn phải thấy tên sao đó.
    for (const e of ds) if (e.s.length === 1 && (e.t + e.y.join(" ")).includes(e.s[0]) && !gom.some((g) => (g.t + (g.y || []).join(" ")).includes(e.s[0]))) mat++;
  }
  kiem("gộp mục lặp không mất sao nào", mat === 0);
  kiem("gộp mục lặp có làm giảm số mục", sau <= truoc);
  const tri = TV.gomMucLap([["Văn Xương"], ["Văn Khúc"], ["Thiên Khôi"]].map((s) => ({ s, c: ["Mệnh"], t: s[0] + " ở Mệnh: trí tuệ", y: ["Bộ sao trí tuệ gồm Xương Khúc, Khôi Việt ở Mệnh; " + s[0] + " là một trong số đó."] })));
  kiem("ba sao cùng lời thành một mục có đủ tên", tri.length === 1 && /Văn Xương, Văn Khúc, Thiên Khôi ở Mệnh/.test(tri[0].t) && /Xương Khúc, Khôi Việt/.test(tri[0].y[0]) && /Văn Xương, Văn Khúc, Thiên Khôi là một trong/.test(tri[0].y[0]));
}

// Mẫu người theo vòng Thái Tuế: mọi lá số có Mệnh đều ra đúng một mẫu, khớp tam hợp.
{
  const ten = ["Tuế Hổ Phù", "Dương Tử Phúc", "Tang Tuế Điếu", "Âm Long Trực"];
  let ok = 0, so = 0;
  for (let y = 1950; y < 2010; y += 2) for (const h of [0, 6, 12, 18]) {
    const l = TV.anLaSo({ duong: { y, m: 5, d: 5, h }, gioiTinh: "nam" }), m = TV.mauNguoi(l), the = TV.chuDe(l, null).find((x) => x.id === "tinh-cach");
    so++; if (m && m.ten.startsWith(ten[["Thái Tuế","Thiếu Dương","Tang Môn","Thiếu Âm","Quan Phù","Tử Phù","Tuế Phá","Long Đức","Bạch Hổ","Phúc Đức","Điếu Khách","Trực Phù"].indexOf(m.sao) % 4]) && the.dacDiem.includes(m.dac) && !/thầy/i.test(the.dacDiem + the.luuY)) ok++;
  }
  kiem("mẫu người vòng Thái Tuế có ở thẻ Tính cách, đúng tam hợp (" + ok + "/" + so + ")", ok === so);
}

// Ba vòng sao: mọi lá số có đủ 3 dòng ở Mệnh, không có "undefined", không có chữ thầy.
{
  let ok = 0, so = 0;
  for (let y = 1950; y < 2010; y += 3) {
    const l = TV.anLaSo({ duong: { y, m: 3, d: 9, h: 10 }, gioiTinh: "nu" }), b = TV.baVong(l, l.cung.findIndex((c) => c.ten === "Mệnh"));
    so++; if (b.length === 3 && !/undefined|thầy/i.test(b.join(" "))) ok++;
  }
  kiem("ba vòng sao ở Mệnh đủ 3 dòng (" + ok + "/" + so + ")", ok === so);
}

// Cách đặc biệt: mọi lá số ra HTML hợp lệ; Cơ bản tối đa 3 cách, không có tên sao thừa; Nâng cao có nguồn.
{
  await nap("js/cach-dac-biet.js");
  let ok = 0, so = 0, tam = 0;
  for (let y = 1950; y < 2010; y += 2) for (const h of [2, 8, 14, 20]) {
    const l = TV.anLaSo({ duong: { y, m: 1 + (y % 12), d: 9, h }, gioiTinh: "nu" }), cb = TV.htmlHoSo(l, false), nc = TV.htmlHoSo(l, true);
    so++;
    const soCach = (cb.match(/<li>/g) || []).length;
    if (soCach <= 3 && !/undefined|thầy/i.test(cb + nc) && /Cách đặc biệt/.test(cb) && TV.cachDacBiet(l).every((x) => nc.includes(x.nguon.slice(0, 6)))) ok++;
    if (TV.cachDacBiet(l).length) tam++;
  }
  kiem("cách đặc biệt hiển thị đúng ở Cơ bản và Nâng cao (" + ok + "/" + so + ")", ok === so);
  kiem("có lá số có cách đặc biệt", tam > 0);
}

console.log("Đạt " + dat + ", hỏng " + hong);
if (hong) Deno.exit(1);
