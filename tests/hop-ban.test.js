// Hợp bàn hai lá số (js/hop-ban). Chạy: deno run -A tests/hop-ban.test.js
globalThis.window = globalThis;
for (const f of ["lich", "phutinh", "hanh-sao", "ansao", "vanhan", "../shared/gio", "hop-ban/quan-he", "hop-ban/tinh", "hop-ban/canh-bao-gio", "hop-ban/tom-tat", "hop-ban/hoi-dap", "../battu/js/coso", "../battu/js/thansat", "../battu/js/laso", "hop-ban/bat-tu"]) (0, eval)(await Deno.readTextFile(new URL("../js/" + f + ".js", import.meta.url)));
let dat = 0, hong = 0;
const kt = (ten, ok) => { if (ok) dat++; else { hong++; console.log("HỎNG:", ten); } };
const HB = TV.hopBan;
const lap = (y, m, d, h, g = "nu") => TV.anLaSo({ duong: { y, m, d, h }, gioiTinh: g });
const A = lap(2002, 3, 15, 15), B = lap(1996, 8, 7, 9, "nam");

// Phi hóa đúng bảng: can Giáp làm Liêm Trinh, Phá Quân, Vũ Khúc, Thái Dương hóa.
const giap = HB.phi("Giáp", B);
kt("can Giáp đủ bốn hóa đúng sao", giap.map((h) => h.sao).join() === "Liêm Trinh,Phá Quân,Vũ Khúc,Thái Dương");
kt("sao hóa rơi đúng cung đang chứa nó", giap.every((h) => B.cung[h.i].sao.some((s) => s.ten === h.sao)));
kt("xung là cung đối diện", giap.every((h) => B.cung[(h.i + 6) % 12].ten === h.xung));

// Dị bản Canh, Nhâm đi theo bảng chung.
const sao = (can) => HB.phi(can, B).map((h) => h.sao);
kt("Canh mặc định: Âm Khoa, Đồng Kỵ", sao("Canh").slice(2).join() === "Thái Âm,Thiên Đồng");
kt("Nhâm mặc định: Tả Phù Khoa", sao("Nhâm")[2] === "Tả Phù");
TV.datTuHoa(true, true);
kt("Canh dị bản: Đồng Khoa, Âm Kỵ", sao("Canh").slice(2).join() === "Thiên Đồng,Thái Âm");
kt("Nhâm dị bản: Thiên Phủ Khoa", sao("Nhâm")[2] === "Thiên Phủ");
TV.datTuHoa(false, false);

// Đổi chỗ hai người thì hai chiều đổi chỗ, không lẫn.
for (const n of HB.NHOM) {
  const x = HB.tinh(A, B, n.id, "An", "Bình"), y = HB.tinh(B, A, n.id, "Bình", "An");
  kt(n.id + ": phi A→B bằng phi B→A khi đổi chỗ", JSON.stringify(x.phiAB.map((t) => t.y)) === JSON.stringify(y.phiBA.map((t) => t.y)));
  kt(n.id + ": đối chiếu cung không phụ thuộc thứ tự chọn", JSON.stringify(x.cheo.map((t) => t.cung.join() + t.canLuuY).sort()) === JSON.stringify(y.cheo.map((t) => t.cung.join() + t.canLuuY).sort()));
}

// Xuyến liên: chuỗi đi đúng can của cung nhận.
const xl = HB.xuyenLien(A);
kt("xuyến liên đủ bốn chuỗi", xl.chuoi.map((c) => c.loai).join() === "Lộc chuyển Lộc,Lộc chuyển Kỵ,Kỵ chuyển Lộc,Kỵ chuyển Kỵ");
const locNam = HB.phi(A.nam.can, A)[0], tiep = HB.phi(A.cung[locNam.i].can, A)[0];
kt("Lộc chuyển Lộc khớp tính tay", xl.chuoi[0].tu === locNam.cung && xl.chuoi[0].den === tiep.cung);

// Năm nét tính cách: đủ năm, không lỗi khi Mệnh vô chính diệu.
kt("đủ năm nét", HB.netTinhCach(A).length === 5);

// Quét nhiều cặp: không lỗi chữ, không phán đổ vỡ, cảnh báo nào cũng có cách gỡ.
let loi = "", thieuGoi = 0;
for (let i = 0; i < 400; i++) {
  const x = lap(1950 + (i % 60), 1 + (i % 12), 1 + (i % 28), (i * 5) % 24, i % 2 ? "nam" : "nu"), y = lap(1960 + ((i * 7) % 50), 1 + ((i * 5) % 12), 1 + ((i * 3) % 28), (i * 7) % 24);
  const kq = HB.tinh(x, y, HB.NHOM[i % 7].id, "An", "Bình");
  const chu = JSON.stringify(kq), m = chu.match(/undefined|\[object|ly hôn|ly dị|bỏ nhau|chết|giàu|nghèo|thầy/i);
  if (m && !loi) loi = m[0] + " (cặp " + i + ")";
  thieuGoi += kq.cheo.concat(kq.phiAB, kq.phiBA).filter((t) => t.canLuuY && !t.goiY.length).length;
}
kt("400 cặp không lỗi chữ " + loi, !loi);
kt("thẻ cần lưu ý đều có cách gỡ (thiếu " + thieuGoi + ")", thieuGoi === 0);

// Cảnh báo biên giới dữ liệu giờ sinh.
const hs = (o) => ({ y: 1990, m: 6, d: 15, h: 10, mi: 0, cx: true, kd: 0, kg: false, ...o });
const loai = (o) => HB.canhBaoGio(hs(o), "Mẫu").map((x) => x.loai).join();
kt("24/01/1992 trước Lập Xuân", loai({ y: 1992, m: 1, d: 24, h: 10, mi: 30 }) === "lapxuan");
kt("câu Lập Xuân ghi đúng Tân Mùi", HB.canhBaoGio(hs({ y: 1992, m: 1, d: 24 }), "Mẫu")[0].chu.includes("Tân Mùi"));
kt("15:05 cách mốc 15:00 năm phút", HB.canhBaoGio(hs({ y: 2002, m: 3, d: 15, h: 15, mi: 5 }), "Mẫu")[0].chu.includes("Mùi → Thân (15:00) 5 phút"));
kt("đúng 15 phút còn cảnh báo, 16 phút thì thôi", loai({ h: 14, mi: 45 }) === "ranh" && loai({ h: 14, mi: 44 }) === "");
kt("giờ Tý muộn", loai({ h: 23, mi: 30 }).includes("tymuon"));
kt("thiếu giờ", loai({ kg: true }) === "thieugio");
kt("chỉ có canh giờ thì báo thiếu phút", loai({ cx: false }) === "thieuphut");

// Vai trò: cặp cung đặt đúng phía.
const cs = HB.tinh(A, B, "congso", "Mẫu A", "Mẫu B", "tren"), dao = HB.tinh(B, A, "congso", "Mẫu B", "Mẫu A", "duoi");
kt("cấp trên đọc Nô Bộc, cấp dưới đọc Phụ Mẫu", cs.cheo[0].cung.join() === "Nô Bộc,Mệnh" && cs.cheo[1].cung.join() === "Phụ Mẫu,Mệnh");
kt("tên kèm vai", cs.tenA === "Mẫu A (cấp trên)" && cs.tenB === "Mẫu B (cấp dưới)");
kt("đổi chỗ người chọn, cặp theo vai giữ nguyên", cs.cheo.slice(0, 2).map((t) => t.tieuDe).join() === dao.cheo.slice(0, 2).map((t) => t.tieuDe).join());
kt("nhóm không phân vai bỏ qua vai", JSON.stringify(HB.tinh(A, B, "banbe", "A", "B", "tren")) === JSON.stringify(HB.tinh(A, B, "banbe", "A", "B")));

// Bảng bốn cột và tóm tắt.
kt("mỗi nguồn đủ bốn ô theo thứ tự", cs.phiAB.every((t) => t.o.length === 4));
let xau = "";
for (let i = 0; i < 200; i++) {
  const x = lap(1955 + (i % 50), 1 + (i % 12), 1 + (i % 27), (i * 3) % 24), y = lap(1970 + ((i * 11) % 35), 1 + ((i * 7) % 12), 1 + ((i * 5) % 27), (i * 5) % 24);
  const n = HB.NHOM[i % 7], kq = HB.tinh(x, y, n.id, "An", "Bình", n.vai && i % 2 ? "tren" : ""), t = HB.tomTat(kq, kq.tenA, kq.tenB);
  if (!t.manh.length || !t.vuong.length || t.manh.length > 2 || t.vuong.length > 2 || t.viec.length !== 3 || /undefined|thầy|chết|ly hôn|giàu|nghèo/i.test(JSON.stringify(t))) xau = n.id + " #" + i + " " + JSON.stringify(t);
}
kt("tóm tắt luôn đủ ba phần " + xau, !xau);

// Thời gian một lượt tính (để quyết có cần cache không).
const t0 = performance.now();
for (let i = 0; i < 200; i++) HB.tomTat(HB.tinh(A, B, HB.NHOM[i % 7].id, "An", "Bình"), "An", "Bình");
console.log("Một lượt tính:", ((performance.now() - t0) / 200).toFixed(2), "ms");

// Phần Bát Tự.
const vao = (o) => ({ h: 10, mi: 0, gioiTinh: "nu", kinhDo: 105.8, tyMuon: "sau", ...o });
const bt = HB.batTu(vao({ y: 1992, m: 1, d: 24, mi: 30, gioiTinh: "nam" }), vao({ y: 2002, m: 3, d: 15, h: 15, mi: 5 }), "Mẫu A", "Mẫu B");
kt("Tứ Trụ hai mẫu", bt.tru.join("|") === "Mẫu A: Tân Mùi · Tân Sửu · Kỷ Hợi · Kỷ Tỵ|Mẫu B: Nhâm Ngọ · Quý Mão · Nhâm Ngọ · Mậu Thân");
kt("Kỷ khắc Nhâm, thông quan bằng Kim", bt.the[0].y[0].startsWith("Mẫu A (Thổ) khắc Mẫu B (Thủy)") && bt.the[0].y.join(" ").includes("(thông quan) là Kim"));
kt("Thập Thần hai chiều", bt.the[0].y[1].includes("Chính Tài") && bt.the[0].y[2].includes("Chính Quan"));
let sai = "";
for (let i = 0; i < 200; i++) {
  const r = HB.batTu(vao({ y: 1955 + (i % 50), m: 1 + (i % 12), d: 1 + (i % 27), h: (i * 3) % 24 }), vao({ y: 1970 + ((i * 11) % 35), m: 1 + ((i * 7) % 12), d: 1 + ((i * 5) % 27), h: (i * 5) % 24 }), "An", "Bình");
  if (r.the.length !== 6 || /undefined|NaN|thầy|chết|ly hôn|giàu|nghèo/i.test(JSON.stringify(r)) || r.the.some((t) => t.canLuuY && !t.goiY.length)) sai = "#" + i + " " + JSON.stringify(r);
}
kt("200 cặp Bát Tự không lỗi, mục cần lưu ý đều có cách gỡ " + sai.slice(0, 300), !sai);

// Cung rơi, Thần Sát chéo, Địa Chi bốn trụ.
const roi = HB.cungRoi(lap(1992, 1, 24, 10, "nam"), lap(2002, 3, 15, 15), "Mẫu A", "Mẫu B").y;
kt("Mệnh và Thân rơi đúng cung", roi.length === 4 && roi[0].includes("cung Phụ Mẫu của Mẫu B") && roi[1].includes("cung Huynh Đệ của Mẫu B") && roi[2].includes("cung Huynh Đệ của Mẫu A") && roi[3].includes("cung Điền Trạch của Mẫu A"));
const dc = bt.the[4].y.join(" "), ts = bt.the[5].y;
kt("ghép đủ tam hợp Mộc và tam hội Hỏa", dc.includes("tam hợp Mộc") && dc.includes("tam hội Hỏa"));
kt("Ngọ là Lộc Thần của Kỷ, Thân là Quý Nhân của Kỷ", /Ngọ \(trụ Năm\)[^;]*Lộc Thần/.test(ts[0]) && /Thân \(trụ Giờ\)[^;.]*Quý Nhân/.test(ts[0]));
kt("Tỵ là Quý Nhân, Hợi là Lộc Thần của Nhâm", /Hợi \(trụ Ngày\)[^;]*Lộc Thần/.test(ts[1]) && /Tỵ \(trụ Giờ\)[^;.]*Quý Nhân/.test(ts[1]));

// Phần hỏi đáp đời thường: đủ câu theo nhóm, không thuật ngữ, không lời cấm.
let te = "";
for (let i = 0; i < 280; i++) {
  const x = lap(1950 + (i % 60), 1 + (i % 12), 1 + (i % 27), (i * 5) % 24), y = lap(1965 + ((i * 7) % 45), 1 + ((i * 5) % 12), 1 + ((i * 3) % 27), (i * 7) % 24);
  const n = HB.NHOM[i % 7], v = n.vai && i % 2 ? "tren" : "", kq = HB.tinh(x, y, n.id, "An", "Bình", v), h = HB.hoiDap(kq, x, y, "An", "Bình", n.id, v), chu = JSON.stringify(h);
  const soCau = 6 + (/congso|hocthuat|giadinh/.test(n.id) ? 1 : 0) + (/congso|hocthuat/.test(n.id) ? 0 : 1);
  if (h.length !== soCau || h.some((t) => !t.y.length) || /undefined|thầy|chết|ly hôn|ly dị|giàu|nghèo|Hóa |phi |cung [A-ZĐ]/.test(chu)) te = n.id + " #" + i + " " + chu;
}
kt("hỏi đáp đủ câu, lời thường " + te.slice(0, 300), !te);

// Câu "khi nào": ba năm liền, lời thường, không phải năm nào cũng giống nhau.
const dem = {};
let te2 = "";
for (let i = 0; i < 140; i++) {
  const x = lap(1955 + (i % 50), 1 + (i % 12), 1 + (i % 27), (i * 5) % 24), y = lap(1970 + ((i * 7) % 35), 1 + ((i * 5) % 12), 1 + ((i * 3) % 27), (i * 7) % 24);
  const n = HB.NHOM[i % 7], kq = HB.tinh(x, y, n.id, "An", "Bình"), t = HB.hoiDap(kq, x, y, "An", "Bình", n.id, "", 2026).find((c) => c.id === "HB-HD-KHI");
  if (!t || t.y.length !== 4 || !t.y[1].startsWith("Năm 2026 âm lịch") || /undefined|sẽ|chết|giàu|nghèo|sức khỏe/.test(t.y.join())) te2 = "#" + i + " " + JSON.stringify(t);
  else t.y.slice(1).forEach((s) => { const k = s.split(": ")[1].split(".")[0]; dem[k] = (dem[k] || 0) + 1; });
}
console.log("Phân bố:", JSON.stringify(dem));
kt("câu khi nào đủ ba năm " + te2.slice(0, 300), !te2);

// Câu báo "chưa thấy" không được mang dấu ✔ hay ⚠.
let te3 = "";
for (let i = 0; i < 600 && !te3; i++) {
  const x = lap(1945 + ((i * 7) % 75), 1 + ((i * 5) % 12), 1 + ((i * 11) % 28), (i * 13) % 24), y = lap(1950 + ((i * 3) % 60), 1 + (i % 12), 1 + ((i * 7) % 28), (i * 5) % 24);
  const n = HB.NHOM[i % 7], h = HB.hoiDap(HB.tinh(x, y, n.id, "An", "Bình"), x, y, "An", "Bình", n.id, "", 2026)[0];
  if (h.y.some((s) => /^[✔⚠] Chưa thấy/.test(s))) te3 = h.y.join(" | ");
}
kt("câu trống không mang dấu " + te3, !te3);

console.log("Đạt " + dat + ", hỏng " + hong);
if (hong) Deno.exit(1);
