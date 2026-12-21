// Kiểm tra các lỗi logic đã sửa, trên lá số mẫu ẩn danh: nữ, 15/03/2002 15:05, Đà Nẵng.
// Chạy: deno run -A tests/p0.test.js
globalThis.window = globalThis;
const goc = new URL("../", import.meta.url);
async function nap(p) { (0, eval)(await Deno.readTextFile(new URL(p, goc))); }
for (const f of ["lich", "coso", "thansat", "trithuc", "laso", "luangiai", "hophon", "coban"]) await nap("battu/js/" + f + ".js");
for (const f of ["lich", "phutinh", "hanh-sao", "ansao", "vanhan", "bocuc", "luan-menh", "luan-than", "luan-tat", "luan-quan", "luan-tai", "luan-phu", "luan-cung", "luan-hoa", "luan-tonghop", "luan-van", "luan-lql"]) await nap("js/" + f + ".js");
await nap("shared/gio.js");
await nap("hop-tham/hoptham.js");

let dat = 0, hong = 0;
const kiem = (ten, ok) => { if (ok) dat++; else { hong++; console.log("HỎNG:", ten); } };
const mau = { ten: "", y: 2002, m: 3, d: 15, h: 15, mi: 5, gioi: "nu", kinhDo: 108.2, khongGio: false };

// lqlCung: không còn mục lý thuyết chung, không lạc hành Mệnh, Cục
const la = TV.anLaSo({ duong: { y: 2002, m: 3, d: 15, h: 15 }, gioiTinh: "nu" });
for (let y = 0; y < 3; y++) {
  const l = y ? TV.anLaSo({ duong: { y: 1990 + y * 7, m: 3 + y, d: 10, h: 9 }, gioiTinh: "nam" }) : la;
  for (let i = 0; i < 12; i++) kiem("lqlCung không có mục e.s rỗng, cung " + i, TV.lqlCung(l, i, true).every((e) => e.s.length > 0));
}
const tieuDeMenh = TV.lqlCung(la, la.raw.menh, true).map((e) => e.t).join(" | ");
kiem("không lọt mục tứ mộ hành Thủy", !/Thổ chế hóa chính tinh Thủy/.test(tieuDeMenh));
kiem("không lọt mục Mệnh Thổ, Mệnh Kim", !/Mệnh Thổ|Mệnh Kim/.test(tieuDeMenh));
kiem("không còn file js/luan-lql thiếu đuôi", !(await Deno.stat(new URL("js/luan-lql", goc)).then(() => true, () => false)));

// Hợp Tham, Tử Bình
const kq = HT.tinh(mau);
const r = HT.trang(kq, "tb", 2027);
kiem("Dụng Kim, Hỉ Thủy", r.cach.tb.dung.join() === "3" && r.cach.tb.hy.indexOf(4) === 0);
const b4 = r.html.slice(r.html.indexOf('id="b4"'), r.html.indexOf('id="b5"')).replace(/<[^>]+>/g, " ");
const appThay = BT.cs.HANH[r.cach.thay.dung[0]];
kiem("bước 4 nêu dụng Kim, hỉ Thủy", /dụng Kim/.test(b4) && /hỉ Thủy/.test(b4));
kiem("bước 4 không khuyên tăng hành kỵ", !/(Hành nên tăng|cần nhất|dụng thần)[^.]{0,40}(Thổ|Mộc|Hỏa)/.test(b4) && !/sống tốt nhất khi/.test(b4));
console.log("Dụng theo cách thừa, thiếu:", appThay, "| score", kq.bt.vuongSuy.score.toFixed(1), kq.bt.vuongSuy.muc);
kiem("không còn điểm cộng trừ cơ học", !/nhiều thử thách rõ|thuận lợi rõ/.test(r.html));

// Sát ranh giờ
kiem("cachRanh <= 15", kq.cachRanh <= 15);
kiem("có cảnh báo ở bước chuẩn hóa", kq.kiem.some((k) => /Giờ mặt trời/.test(k.ten) && k.tt === "canh"));
console.log("giờ thực", kq.gioThuc, "cách ranh", kq.cachRanh.toFixed(1), "phút, đổi canh:", kq.doiGio);

// Phần dùng chung cho trang Tử Vi
const g = MLGio.xet({ y: 2002, m: 3, d: 15, h: 15, mi: 5, kinhDo: 108.2 });
kiem("MLGio bật cảnh báo", g.sat && g.cachRanh <= 15 && g.gioThuc === "15:09");
kiem("canh đối chiếu là giờ Mùi", MLGio.chiGio(g.khac.h * 60 + g.khac.mi) === 7);
const g2 = MLGio.xet({ y: 2002, m: 3, d: 15, h: 16, mi: 0, kinhDo: 108.2 });
kiem("giữa canh giờ thì không cảnh báo", !g2.sat);

console.log("Đạt " + dat + ", hỏng " + hong);
if (hong) Deno.exit(1);
