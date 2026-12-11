<<<<<<< HEAD
// So lá ví dụ Sang đưa (nữ, 15/03/2002, 15h05 giờ Thân) với tuvi.cohoc.net, kiểu Phổ biến, lấy ngày 2026-11-09.
// Dữ liệu dưới đây là bản sao đầu ra của trang. Chạy: deno run --allow-read tests/doichieu-la-vidu.js
// Trang đánh số can lệch 4 so với code (0 = Canh), chỉ đánh dấu ô đầu của cặp Tuần, Triệt (code ghi cả hai ô),
// và ô Thân của trang có số 0 (cung = (số + 8) % 12).
globalThis.window = globalThis;
const goc = new URL("../js/", import.meta.url);
for (const f of ["lich", "phutinh", "ansao"]) (0, eval)(await Deno.readTextFile(new URL(f + ".js", goc)));
const T = `0|8|Phụ mẫu|0|1|0|Thất sát(M)|Bát tọa,Địa giải,Thiên mã|Tang môn(Đ),Tiểu hao(Đ),Cô thần|Trường sinh|112|Dần
1|9|Phúc đức|0|0|0|Thiên đồng(H)|Thiếu âm(Đ),Thanh long,Hữu bật,Hồng loan,Thiên giải,Thiên trù,Văn tinh||Dưỡng|102|Sửu
2|0|Điền trạch|0|0|0|Vũ khúc(M)|Lực sĩ,Long trì,Phong cáo,Thiên quan,Hoa cái|Quan phù,Đà la(Đ),Thiên hình(H),Địa võng,Hóa kỵ(Đ)|Thai|92|Tí
3|1|Quan lộc|1|0|0|Thái dương(H)|Lộc tồn,Bác sĩ,Nguyệt đức|Tử phù,Linh tinh(H),Lưu hà,Kiếp sát|Tuyệt|82|Hợi
4|2|Nô bộc|0|0|0|Phá quân(M)|Văn khúc(H),Thiên quý|Tuế phá,Quan phủ,Kình dương(H),Thiên khốc(Đ),Thiên hư(Đ),Thiên thương|Mộ|72|Tuất
5|3|Thiên di|0|0|0|Thiên cơ(Đ)|Long đức,Thiên tài,Đẩu quân|Phục binh|Tử|62|Dậu
6|2|Tật ách|0|0|1|Tử vi(M),Thiên phủ(M)|Văn xương(H),Ân quang,Thiên y,Thai phụ,Hóa quyền|Bạch hổ(Đ),Đại hao(Đ),Thiên riêu(Đ),Thiên sứ|Bệnh|52|Thân
7|3|Tài bạch|0|0|0|Thái âm(H)|Phúc đức,Thiên khôi,Thiên đức,Đào hoa,Thiên hỉ|Bệnh phù,Địa không(H)|Suy|42|Mùi
8|4|Tử tức|0|0|0|Tham lang(V)|Hỉ thần,Phượng các,Đường phù,Giải thần|Điếu khách,Thiên la,Quả tú|Đế vượng|32|Ngọ
9|5|Phu thê|0|0|0|Cự môn(H)|Trực phù,Thiên việt,Tả phù,Thiên thọ,Hóa khoa|Phi liêm,Hỏa tinh(Đ),Phá toái|Lâm quan|22|Tị
10|6|Huynh đệ|0|0|0|Liêm trinh(V),Thiên tướng(V)|Tấu thư,Tam thai,Thiên phúc|Thái tuế|Quan đới|12|Thìn
11|7|Mệnh|0|0|0|Thiên lương(Đ)|Thiếu dương(H),Tướng quân,Quốc ấn,Hóa lộc|Địa kiếp(H),Thiên không|Mộc dục|2|Mão`.split("\n");
const n = (s) => String(s).normalize("NFC").toLowerCase().replace(/ð/g, "đ").replace(/\bhỷ\b/g, "hỉ").replace("tí", "tý").replace("tị", "tỵ");
const bo = (s) => s ? s.split(",").map(n).sort() : [];
const la = TV.anLaSo({ duong: { y: 2002, m: 3, d: 15, h: 15 }, gioiTinh: "nu" });
let so = 0; const lech = [];
const ss = (ten, a, b) => { so++; if (String(a) !== String(b)) lech.push(`${ten}: app "${a}" | trang "${b}"`); };
for (const d of T) {
  const [chiT, canT, ten, than, tuan, triet, ct, tot, xau, ts, dv, th] = d.split("|");
  const i = (Number(chiT) + 8) % 12, c = la.cung[i];
  ss(`tên cung chi ${c.chi}`, n(c.ten), n(ten));
  ss(`${ten} can`, TV.CAN.indexOf(c.can), (Number(canT) + 6) % 10);
  ss(`${ten} Thân`, c.laThan ? 1 : 0, than);
  if (tuan === "1") ss(`${ten} Tuần`, c.tuan && la.cung[(i + 1) % 12].tuan, true);
  if (triet === "1") ss(`${ten} Triệt`, c.triet && la.cung[(i + 1) % 12].triet, true);
  ss(`${ten} chính tinh`, c.sao.map((s) => n(`${s.ten}(${s.doSang})`)).sort().join(", "), bo(ct).join(", "));
  const app = c.phu.map((s) => n(s.ten + (s.doSang ? `(${s.doSang})` : ""))).sort();
  const trang = [...bo(tot), ...bo(xau)].sort();
  ss(`${ten} phụ tinh`, app.join(", "), trang.join(", "));
  ss(`${ten} tràng sinh`, n(c.truongSinh), n(ts));
  ss(`${ten} đại vận`, c.daiVan, dv);
  ss(`${ten} tiểu hạn`, n(c.tieuHan), n(th));
}
ss("âm lịch", `${la.amLich.d}/${la.amLich.m} ${la.nam.can} ${la.nam.chi}`, "2/2 Nhâm Ngọ");
ss("giới", n(la.amDuongGioi), "dương nữ");
ss("cục", n(la.cuc.ten), "thủy nhị cục");
ss("bản mệnh", n(la.banMenh.ten), n("Dương Liễu Mộc"));
ss("Thân chủ", n(la.thanChu), "hỏa tinh");
ss("Mệnh chủ của trang (theo năm)", n(la.menhChuTheoNam), "phá quân");
ss("sao chủ cục", n(la.saoChuCuc), "phá quân");
console.log(`Số phép so ${so}, lệch ${lech.length}`);
lech.forEach((x) => console.log(x));
if (lech.length) Deno.exit(1);
=======
// So lá ví dụ Sang đưa (nữ, 15/03/2002, 15h05 giờ Thân) với tuvi.cohoc.net, kiểu Phổ biến, lấy ngày 2026-11-09.
// Dữ liệu dưới đây là bản sao đầu ra của trang. Chạy: deno run --allow-read tests/doichieu-la-vidu.js
// Trang đánh số can lệch 4 so với code (0 = Canh), chỉ đánh dấu ô đầu của cặp Tuần, Triệt (code ghi cả hai ô),
// và ô Thân của trang có số 0 (cung = (số + 8) % 12).
globalThis.window = globalThis;
const goc = new URL("../js/", import.meta.url);
for (const f of ["lich", "phutinh", "ansao"]) (0, eval)(await Deno.readTextFile(new URL(f + ".js", goc)));
const T = `0|8|Phụ mẫu|0|1|0|Thất sát(M)|Bát tọa,Địa giải,Thiên mã|Tang môn(Đ),Tiểu hao(Đ),Cô thần|Trường sinh|112|Dần
1|9|Phúc đức|0|0|0|Thiên đồng(H)|Thiếu âm(Đ),Thanh long,Hữu bật,Hồng loan,Thiên giải,Thiên trù,Văn tinh||Dưỡng|102|Sửu
2|0|Điền trạch|0|0|0|Vũ khúc(M)|Lực sĩ,Long trì,Phong cáo,Thiên quan,Hoa cái|Quan phù,Đà la(Đ),Thiên hình(H),Địa võng,Hóa kỵ(Đ)|Thai|92|Tí
3|1|Quan lộc|1|0|0|Thái dương(H)|Lộc tồn,Bác sĩ,Nguyệt đức|Tử phù,Linh tinh(H),Lưu hà,Kiếp sát|Tuyệt|82|Hợi
4|2|Nô bộc|0|0|0|Phá quân(M)|Văn khúc(H),Thiên quý|Tuế phá,Quan phủ,Kình dương(H),Thiên khốc(Đ),Thiên hư(Đ),Thiên thương|Mộ|72|Tuất
5|3|Thiên di|0|0|0|Thiên cơ(Đ)|Long đức,Thiên tài,Đẩu quân|Phục binh|Tử|62|Dậu
6|2|Tật ách|0|0|1|Tử vi(M),Thiên phủ(M)|Văn xương(H),Ân quang,Thiên y,Thai phụ,Hóa quyền|Bạch hổ(Đ),Đại hao(Đ),Thiên riêu(Đ),Thiên sứ|Bệnh|52|Thân
7|3|Tài bạch|0|0|0|Thái âm(H)|Phúc đức,Thiên khôi,Thiên đức,Đào hoa,Thiên hỉ|Bệnh phù,Địa không(H)|Suy|42|Mùi
8|4|Tử tức|0|0|0|Tham lang(V)|Hỉ thần,Phượng các,Đường phù,Giải thần|Điếu khách,Thiên la,Quả tú|Đế vượng|32|Ngọ
9|5|Phu thê|0|0|0|Cự môn(H)|Trực phù,Thiên việt,Tả phù,Thiên thọ,Hóa khoa|Phi liêm,Hỏa tinh(Đ),Phá toái|Lâm quan|22|Tị
10|6|Huynh đệ|0|0|0|Liêm trinh(V),Thiên tướng(V)|Tấu thư,Tam thai,Thiên phúc|Thái tuế|Quan đới|12|Thìn
11|7|Mệnh|0|0|0|Thiên lương(Đ)|Thiếu dương(H),Tướng quân,Quốc ấn,Hóa lộc|Địa kiếp(H),Thiên không|Mộc dục|2|Mão`.split("\n");
const n = (s) => String(s).normalize("NFC").toLowerCase().replace(/ð/g, "đ").replace(/\bhỷ\b/g, "hỉ").replace("tí", "tý").replace("tị", "tỵ");
const bo = (s) => s ? s.split(",").map(n).sort() : [];
const la = TV.anLaSo({ duong: { y: 2002, m: 3, d: 15, h: 15 }, gioiTinh: "nu" });
let so = 0; const lech = [];
const ss = (ten, a, b) => { so++; if (String(a) !== String(b)) lech.push(`${ten}: app "${a}" | trang "${b}"`); };
for (const d of T) {
  const [chiT, canT, ten, than, tuan, triet, ct, tot, xau, ts, dv, th] = d.split("|");
  const i = (Number(chiT) + 8) % 12, c = la.cung[i];
  ss(`tên cung chi ${c.chi}`, n(c.ten), n(ten));
  ss(`${ten} can`, TV.CAN.indexOf(c.can), (Number(canT) + 6) % 10);
  ss(`${ten} Thân`, c.laThan ? 1 : 0, than);
  if (tuan === "1") ss(`${ten} Tuần`, c.tuan && la.cung[(i + 1) % 12].tuan, true);
  if (triet === "1") ss(`${ten} Triệt`, c.triet && la.cung[(i + 1) % 12].triet, true);
  ss(`${ten} chính tinh`, c.sao.map((s) => n(`${s.ten}(${s.doSang})`)).sort().join(", "), bo(ct).join(", "));
  const app = c.phu.map((s) => n(s.ten + (s.doSang ? `(${s.doSang})` : ""))).sort();
  const trang = [...bo(tot), ...bo(xau)].sort();
  ss(`${ten} phụ tinh`, app.join(", "), trang.join(", "));
  ss(`${ten} tràng sinh`, n(c.truongSinh), n(ts));
  ss(`${ten} đại vận`, c.daiVan, dv);
  ss(`${ten} tiểu hạn`, n(c.tieuHan), n(th));
}
ss("âm lịch", `${la.amLich.d}/${la.amLich.m} ${la.nam.can} ${la.nam.chi}`, "2/2 Nhâm Ngọ");
ss("giới", n(la.amDuongGioi), "dương nữ");
ss("cục", n(la.cuc.ten), "thủy nhị cục");
ss("bản mệnh", n(la.banMenh.ten), n("Dương Liễu Mộc"));
ss("Thân chủ", n(la.thanChu), "hỏa tinh");
ss("Mệnh chủ của trang (theo năm)", n(la.menhChuTheoNam), "phá quân");
ss("sao chủ cục", n(la.saoChuCuc), "phá quân");
console.log(`Số phép so ${so}, lệch ${lech.length}`);
lech.forEach((x) => console.log(x));
if (lech.length) Deno.exit(1);
>>>>>>> 484dd8a63c86710d763622e267b0d2e3d50ce549
