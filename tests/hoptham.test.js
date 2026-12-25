// Hợp Tham trên lá số mẫu ẩn danh: nữ, 15/03/2002 15:05, Đà Nẵng.
// Chạy: deno run -A tests/hoptham.test.js
globalThis.window = globalThis;
const goc_ = new URL("../", import.meta.url);
async function nap(p) { (0, eval)(await Deno.readTextFile(new URL(p, goc_))); }
for (const f of ["lich", "coso", "thansat", "trithuc", "laso", "luangiai", "hophon", "coban"]) await nap("battu/js/" + f + ".js");
for (const f of ["lich", "phutinh", "hanh-sao", "ansao", "vanhan", "bocuc", "luan-menh", "luan-than", "luan-tat", "luan-quan", "luan-tai", "luan-phu", "luan-cung", "luan-hoa", "luan-tonghop", "luan-van", "tong-cung"]) await nap("js/" + f + ".js");
await nap("shared/gio.js");
await nap("hop-tham/hoptham.js");

let dat = 0, hong = 0;
const kiem = (ten, ok) => { if (ok) dat++; else { hong++; console.log("HỎNG:", ten); } };
const kq = HT.tinh({ ten: "", y: 2002, m: 3, d: 15, h: 15, mi: 5, gioi: "nu", kinhDo: 108.2, khongGio: false });
const { tv, bt } = kq;
const r = HT.trang(kq, "tb", 2027);
const cung = (ten) => HT.diemCung(tv, tv.cung.findIndex((c) => c.ten === ten));
const co = (ten, mau) => cung(ten).chiTietDiem.some((x) => x.ten.startsWith(mau));

kiem("nền lá số", tv.amLich.d === 2 && tv.amLich.m === 2 && tv.menh === "Mùi" && tv.thanCu === "Quan Lộc" && tv.cuc.so !== 0);
kiem("Lương Hóa Lộc được tính ở Mệnh", co("Mệnh", "Hóa Lộc Thiên Lương"));
kiem("Lộc Tồn được tính ở Quan Lộc", co("Quan Lộc", "Lộc Tồn"));
kiem("Triệt giảm biên độ ở Tật Ách và Tài Bạch", co("Tật Ách", "Triệt") && co("Tài Bạch", "Triệt"));
kiem("Tử Quyền, Tả Phù Khoa, Vũ Kỵ được tính", co("Tật Ách", "Hóa Quyền Tử Vi") && co("Phu Thê", "Hóa Khoa Tả Phù") && co("Điền Trạch", "Hóa Kỵ Vũ Khúc"));
kiem("chỉ cung Thân có cờ laCungThan", tv.cung.filter((c, i) => HT.diemCung(tv, i).laCungThan).map((c) => c.ten).join() === "Quan Lộc");

const tb = r.cach.tb;
kiem("Tử Bình: dụng Kim, hỉ Thủy", tb.dung.join() === "3" && tb.hy.includes(4));

const loai = HT.quanHeTru(bt).map((q) => q.loai);
kiem("có phục ngâm, tự hình, phá", ["phucngam", "tuhinh", "pha"].every((x) => loai.includes(x)));
const mt = (ten) => r.maTran.find((x) => x.ten === ten);
kiem("Nền tảng gốc nêu phục ngâm", /phục ngâm/.test(mt("Nền tảng gốc").chot));
kiem("Hôn nhân nêu phá ở trụ ngày", /phá/.test(mt("Hôn nhân & gia đạo").chot));

const moc = HT.mocDoiVan(bt, tv, 2015, 2045);
kiem("mốc đại vận hai hệ 2025 và 2023 được đánh dấu gần nhau", moc.some((m) => m.bt === 2025 && m.tv === 2023 && m.gan));
kiem("HTML có bảng mốc đổi vận", r.html.includes("Mốc đổi đại vận của hai hệ"));
kiem("căn cứ nằm trong details#ht-cancu", r.html.indexOf('id="ht-cancu"') < r.html.indexOf("Cách ra điểm từng cung"));

kiem("nhãn kết luận chung", HT.ketLuanChung(1, 1) === "tot" && HT.ketLuanChung(-1, -1) === "canLuuY" && HT.ketLuanChung(0, 0) === "canLuuY" && HT.ketLuanChung(1, -1) === "lechPha" && HT.ketLuanChung(0, 1) === "lechPha");
kiem("Hợp Tham nói rõ cách ghép là của ứng dụng", /cách ghép hai hệ/.test(r.html) && /chưa có trong bài giảng/.test(r.html));
console.log("Đạt " + dat + ", hỏng " + hong);
if (hong) Deno.exit(1);
