// Hợp bàn hai lá số (js/hop-ban). Chạy: deno run -A tests/hop-ban.test.js
globalThis.window = globalThis;
for (const f of ["lich", "phutinh", "hanh-sao", "ansao", "hop-ban/quan-he", "hop-ban/tinh"]) (0, eval)(await Deno.readTextFile(new URL("../js/" + f + ".js", import.meta.url)));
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

console.log("Đạt " + dat + ", hỏng " + hong);
if (hong) Deno.exit(1);
