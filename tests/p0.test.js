// Kiểm tra các lỗi logic đã sửa, trên lá số mẫu ẩn danh: nữ, 15/03/2002 15:05, Đà Nẵng.
// Chạy: deno run -A tests/p0.test.js
globalThis.window = globalThis;
const goc_ = new URL("../", import.meta.url);
async function nap(p) { (0, eval)(await Deno.readTextFile(new URL(p, goc_))); }
for (const f of ["lich", "coso", "thansat", "trithuc", "laso", "luangiai", "kiemchung", "hieunguoi", "hophon", "coban"]) await nap("battu/js/" + f + ".js");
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
kiem("không còn file js/luan-lql thiếu đuôi", !(await Deno.stat(new URL("js/luan-lql", goc_)).then(() => true, () => false)));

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

// Trang Bát Tự mặc định Tử Bình, khớp Hợp Tham
const mauBT = { y: 2002, m: 3, d: 15, h: 15, mi: 5, tz: 7, gioiTinh: "nu", tyMuon: "sau" };
const tb = BT.ls.lapLaSo(mauBT).dungThan;
kiem("Bát Tự: dụng Kim, hỉ Thủy", tb.phep === "tb" && tb.dung === 3 && tb.hy === 4);
kiem("Bát Tự: kỵ Thổ, Mộc, Hỏa", [...tb.ky].sort().join() === "0,1,2");
kiem("Bát Tự: vẫn chọn được thừa, thiếu", BT.ls.lapLaSo({ ...mauBT, phep: "thay" }).dungThan.phep === "thay");
kiem("thừa, thiếu không tính Nhật chủ vào ngưỡng thừa mứa", r.cach.thay.dung[0] === 3 && /bỏ Nhật chủ ra/i.test(r.html));
let lech = 0, soLa = 0;
for (let y = 1960; y < 2010; y += 3) for (let m = 1; m <= 12; m += 2) {
  const ls = BT.ls.lapLaSo({ ...mauBT, y, m }), a = ls.dungThan, b = HT.truongPhuUc(ls);
  if (a.phep !== "tb") continue;
  soLa++;
  if (a.dung !== b.dung[0] || !b.hy.includes(a.hy) || [...a.ky].some((k) => !b.ky.includes(k))) lech++;
}
kiem("hai trang cùng kết quả Tử Bình trên " + soLa + " lá", soLa > 50 && lech === 0);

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

// Kho lá số chung và link chia sẻ
globalThis.localStorage = (() => { const m = {}; return { getItem: (k) => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); } }; })();
await nap("shared/store.js");
const x = MLStore.tuDuongDan("?d=15&m=3&y=2002&h=15&mi=5&g=nu&kd=108.2");
kiem("đọc link", x && x.h === 15 && x.mi === 5 && x.kd === 108.2 && x.gioi === "nu");
kiem("link đi rồi về", MLStore.tham(x) === "?d=15&m=3&y=2002&h=15&mi=5&g=nu&kd=108.2");
kiem("link sai thì bỏ", MLStore.tuDuongDan("?d=31&m=2&y=2002&g=nu") === null && MLStore.tuDuongDan("?d=1") === null);
const tvForm = MLStore.sangTuVi(x), bt = MLStore.sangBatTu(x);
kiem("chuyển sang trang Tử Vi", tvForm.gio === "15" && tvForm.gioChinh === "15:05" && tvForm.kinhDo === "108.2");
kiem("chuyển sang trang Bát Tự", bt.h === 15 && bt.mi === 5 && bt.gioiTinh === "nu");
MLStore.ghi([x]); MLStore.ghi([MLStore.tuBatTu(bt), ...MLStore.ds()]);
kiem("lưu từ hai trang không trùng", MLStore.ds().length === 1);
const chiCanh = MLStore.sangBatTu(MLStore.tuTuVi({ lich: "duong", ngay: 15, thang: 3, nam: 2002, gio: "15", gioi: "nu" }));
kiem("chỉ biết canh giờ thì lấy giữa canh", chiCanh.h === 16 && !MLGio.xet({ y: 2002, m: 3, d: 15, h: chiCanh.h, mi: chiCanh.mi, kinhDo: 108.2 }).sat);

// Tùy chọn học phái
const goc = TV.TU_HOA[8].join();
TV.datTuHoa(false, true); kiem("dị bản Nhâm", TV.TU_HOA[8][2] === "Thiên Phủ");
TV.datTuHoa(false, false); kiem("trả về bảng mặc định", TV.TU_HOA[8].join() === goc);
kiem("không còn gọi Tailwind CDN", !/cdn\.tailwindcss/.test(await Deno.readTextFile(new URL("index.html", goc_))));
kiem("dữ liệu lớn không nạp cùng trang", !/<script src="js\/luan-(lql|nhhx)/.test(await Deno.readTextFile(new URL("index.html", goc_))));

// Tổng hợp cung: 2 mạnh, 2 thận trọng, 1 gợi ý
await nap("js/tong-cung.js");
const cungTen = (l, t) => TV.tongCung(l, l.cung.findIndex((c) => c.ten === t));
const du = [...Array(12).keys()].every((i) => { const x = TV.tongCung(la, i); return x.manh.length === 2 && x.than.length === 2 && x.goiY; });
kiem("lá mẫu: cung nào cũng đủ 2 mạnh, 2 thận trọng, 1 gợi ý", du);
kiem("Thái Âm hãm ở Tài Bạch: nói kỷ luật tích lũy", /kỷ luật tích lũy/.test(cungTen(la, "Tài Bạch").than.join()));
kiem("Thái Dương hãm có Lộc Tồn: nêu điểm đỡ", /Lộc Tồn đi cùng/.test(cungTen(la, "Quan Lộc").manh.join()));
const dt = cungTen(la, "Điền Trạch");
kiem("Vũ Khúc Kỵ ở Điền: mua dễ bán khó, giấy tờ", /mua dễ bán khó/.test(dt.than.join()) && /giấy tờ/.test(dt.than.join()));
kiem("bốn thẻ Tổng quan", TV.tongQuan4(la).length === 4 && TV.tongQuan4(la).every((t) => t.y.length >= 1 && t.y.length <= 3 && t.y.every(Boolean)));
kiem("tổng hợp cung trả đủ trường dữ liệu", ["tomTat", "nenLam", "canTranh", "chiTiet", "maNguon"].every((k) => k in TV.tongCung(la, 0)));
{
  const l = TV.anLaSo({ duong: { y: 2002, m: 5, d: 12, h: 12 }, gioiTinh: "nu" }), n = l.cung.findIndex((c) => c.ten === "Nô Bộc");
  const r = TV.tongCung(l, n);
  kiem("Nô Bộc Mộc Dục có Thiên Riêu hãm: nêu sức hút và nguy cơ quấy rối", r.maNguon[0] === "QS-01" && /quấy rối/.test(r.canTranh));
  const tre = TV.anLaSo({ duong: { y: new Date().getFullYear() - 10, m: 5, d: 12, h: 12 }, gioiTinh: "nu" });
  kiem("lá số trẻ em không có lời về thể xác", tre.cung.every((_, i) => !/thể xác|gạ gẫm/.test(JSON.stringify(TV.tongCung(tre, i)))));
}
let cau = "", thieu = 0, soLa2 = 0;
for (let y = 1950; y < 2010; y += 7) for (let m = 1; m <= 12; m++) for (const gioiTinh of ["nam", "nu"]) {
  const l = TV.anLaSo({ duong: { y, m, d: 1 + ((y + m) % 28), h: (y + m * 5) % 23 }, gioiTinh });
  soLa2++;
  for (let i = 0; i < 12; i++) { const x = TV.tongCung(l, i); if (!x.manh.length || !x.than.length || !x.goiY) thieu++; cau += x.manh.join(" ") + " " + x.than.join(" ") + " " + x.goiY + " "; }
}
kiem("không cung nào trống trên " + soLa2 + " lá (" + thieu + " cung thiếu)", thieu === 0);
kiem("không có lời phán cứng, hù dọa", !/yểu|khắc chồng|khắc vợ|phá sản|nghèo|mất nhà|chết|ly hôn|undefined/i.test(cau));

// Thấu can, thông gốc (bài 003).
{
  const tc = BT.ls.thauCan(BT.ls.lapLaSo(mauBT));
  kiem("thấu can: đủ bốn can và bốn chi", tc.can.length === 4 && tc.chi.length === 4);
  kiem("thấu can: gốc và can cùng hành với chi", tc.can.every((x) => x.goc.every((g) => BT.cs.TANG_CAN[g.chi].some((t) => BT.cs.CAN_HANH[t[0]] === BT.cs.CAN_HANH[x.can]))) && tc.chi.every((x) => x.can.every((c) => BT.cs.CAN_HANH[c] === BT.cs.CHI_HANH[x.chi])));
}
// Khối đồng bộ 27/12: luận trên nhiều lá số không lỗi, không ra chữ hỏng, không tư vấn đầu tư.
{
  let loi = "";
  for (let i = 0; i < 300 && !loi; i++) {
    const ls = BT.ls.lapLaSo({ y: 1950 + (i % 60), m: 1 + (i % 12), d: 1 + (i % 28), h: i % 24, mi: 0, tz: 7, gioiTinh: i % 2 ? "nam" : "nu" });
    const h = [BT.lg.tatCa(ls), BT.lg.luuNien(ls, 2026 + (i % 10))].map((x) => JSON.stringify(x)).join(" ");
    const m = h.match(/undefined|\[object Object\]|người bài giảng|Phong cách đầu tư theo trụ giờ/);
    if (m) loi = m[0] + " @ lá " + i + ": " + h.slice(m.index - 80, m.index + 60);
  }
  kiem("Bát Tự: luận 300 lá không lỗi chữ " + loi, !loi);
}
// Bộ ba tam hội do vận, năm ghép đủ phải được nêu; phần sự nghiệp có câu gộp.
{
  const ls = BT.ls.lapLaSo({ y: 1988, m: 6, d: 5, h: 14, mi: 10, gioi: "nu", kinhDo: 105.85, khongGio: false });
  const nam = BT.lg.luuNien(ls, 2026).replace(/<[^>]+>/g, "");
  kiem("Bính Ngọ ghép đủ tam hội Hỏa", nam.includes("Đủ tam hội Hỏa (Tỵ–Ngọ–Mùi)"));
  const dv = ls.daiVan.ds.findIndex((t) => t.can === 0 && t.chi === 2);
  const van = BT.lg.chiTietDaiVan(ls, dv).replace(/<[^>]+>/g, "");
  const het = BT.lg.tatCa(ls).replace(/<[^>]+>/g, "");
  kiem("vận Giáp Dần ghép đủ tam hội Mộc", van.includes("Đủ tam hội Mộc (Dần–Mão–Thìn)"));
  kiem("sự nghiệp có câu gộp", het.includes("Gộp lại (app gộp ba cách đọc dưới đây)"));
}
console.log("Đạt " + dat + ", hỏng " + hong);
if (hong) Deno.exit(1);
