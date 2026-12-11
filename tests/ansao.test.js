// Chạy: deno run --allow-read tests/ansao.test.js
// Bảng Tử Vi và Cục dưới đây là bảng cổ điển nhập riêng (không sinh từ công thức trong ansao.js).
globalThis.window = globalThis;
await import("../js/lich.js");
await import("../js/phutinh.js");
await import("../js/ansao.js");
const { CHI, CUNG, anTuVi, anChinhTinh, anMenh, anThan, napAm, canCung, anLaSo, DO_SANG } = TV;
let pass = 0, fail = 0;
function eq(ten, thuc, mong) {
  if (JSON.stringify(thuc) === JSON.stringify(mong)) pass++;
  else { fail++; console.log("SAI:", ten, "| được", JSON.stringify(thuc), "| mong", JSON.stringify(mong)); }
}

<<<<<<< HEAD
=======
// 1. Lịch âm: Tết và tháng nhuận đã biết// Chạy: deno run --allow-read tests/ansao.test.js
// Bảng Tử Vi và Cục dưới đây là bảng cổ điển nhập riêng (không sinh từ công thức trong ansao.js).
globalThis.window = globalThis;
await import("../js/lich.js");
await import("../js/phutinh.js");
await import("../js/ansao.js");
const { CHI, CUNG, anTuVi, anChinhTinh, anMenh, anThan, napAm, canCung, anLaSo, DO_SANG } = TV;
let pass = 0, fail = 0;
function eq(ten, thuc, mong) {
  if (JSON.stringify(thuc) === JSON.stringify(mong)) pass++;
  else { fail++; console.log("SAI:", ten, "| được", JSON.stringify(thuc), "| mong", JSON.stringify(mong)); }
}

>>>>>>> 484dd8a63c86710d763622e267b0d2e3d50ce549
// 1. Lịch âm: Tết và tháng nhuận đã biết
for (const [d, m, y, ad, am, ay, nh] of [
  [16,2,1999,1,1,1999,false],[5,2,2000,1,1,2000,false],[10,2,2024,1,1,2024,false],[17,2,2026,1,1,2026,false],
  [22,3,2023,1,2,2023,true],[23,5,2020,1,4,2020,true],[25,7,2025,1,6,2025,true],
]) {
  const r = TV.duongSangAm({ y, m, d, h: 12 });
  eq(`lịch ${d}/${m}/${y}`, [r.d, r.m, r.y, r.nhuan], [ad, am, ay, nh]);
}
// Từ 23h tính sang ngày sau, và giữ cùng ngày khi chọn tùy chọn
let r = TV.duongSangAm({ y: 2024, m: 2, d: 9, h: 23 });
eq("23h đêm giao thừa 2024 sang mùng 1", [r.d, r.m, r.y], [1, 1, 2024]);
r = TV.duongSangAm({ y: 2024, m: 2, d: 9, h: 23, tyMuon: "cungNgay" });
eq("tùy chọn cùng ngày", r.y, 2023);
eq("chi giờ", [23,0,1,2,3,11,12,13,22].map(TV.chiGio), [0,0,1,1,2,6,6,7,11]);

// 2. Nạp âm: câu thầy nói và các mốc cổ điển
eq("1999 Kỷ Mão: Thành Đầu Thổ (thầy, B28)", napAm(5, 3).ten, "Thành Đầu Thổ");
eq("Giáp Tý", napAm(0, 0).ten, "Hải Trung Kim");
eq("Quý Hợi", napAm(9, 11).ten, "Đại Hải Thủy");
eq("Bính Dần", napAm(2, 2).ten, "Lư Trung Hỏa");

// 3. Bảng Cục cổ điển: can năm (theo nhóm) × cặp chi cung Mệnh
const CUC_BANG = [
  ["Thủy","Hỏa","Mộc","Thổ","Kim","Hỏa"],   // Giáp, Kỷ
  ["Hỏa","Thổ","Kim","Mộc","Thủy","Thổ"],   // Ất, Canh
  ["Thổ","Mộc","Thủy","Kim","Hỏa","Mộc"],   // Bính, Tân
  ["Mộc","Kim","Hỏa","Thủy","Thổ","Kim"],   // Đinh, Nhâm
  ["Kim","Thủy","Thổ","Hỏa","Mộc","Thủy"],  // Mậu, Quý
];
for (let can = 0; can < 10; can++) for (let chi = 0; chi < 12; chi++) {
  eq(`Cục can ${can} chi ${chi}`, napAm(canCung(can, chi), chi).hanh, CUC_BANG[can % 5][Math.floor(chi / 2)]);
}
// Ngũ Hổ Độn
eq("Giáp: Dần là Bính", canCung(0, 2), 2);
eq("Giáp: Tý là Bính", canCung(0, 0), 2);
eq("Mậu: Dần là Giáp", canCung(4, 2), 0);

// 4. Bảng Tử Vi cổ điển: ngày 1 đến 30 theo Cục
const TV_BANG = {
  2: "Sửu Dần Dần Mão Mão Thìn Thìn Tỵ Tỵ Ngọ Ngọ Mùi Mùi Thân Thân Dậu Dậu Tuất Tuất Hợi Hợi Tý Tý Sửu Sửu Dần Dần Mão Mão Thìn",
  3: "Thìn Sửu Dần Tỵ Dần Mão Ngọ Mão Thìn Mùi Thìn Tỵ Thân Tỵ Ngọ Dậu Ngọ Mùi Tuất Mùi Thân Hợi Thân Dậu Tý Dậu Tuất Sửu Tuất Hợi",
  4: "Hợi Thìn Sửu Dần Tý Tỵ Dần Mão Sửu Ngọ Mão Thìn Dần Mùi Thìn Tỵ Mão Thân Tỵ Ngọ Thìn Dậu Ngọ Mùi Tỵ Tuất Mùi Thân Ngọ Hợi",
  5: "Ngọ Hợi Thìn Sửu Dần Mùi Tý Tỵ Dần Mão Thân Sửu Ngọ Mão Thìn Dậu Dần Mùi Thìn Tỵ Tuất Mão Thân Tỵ Ngọ Hợi Thìn Dậu Ngọ Mùi",
  6: "Dậu Ngọ Hợi Thìn Sửu Dần Tuất Mùi Tý Tỵ Dần Mão Hợi Thân Sửu Ngọ Mão Thìn Tý Dậu Dần Mùi Thìn Tỵ Sửu Tuất Mão Thân Tỵ Ngọ",
};
for (const c of Object.keys(TV_BANG)) TV_BANG[c].split(" ").forEach((chi, i) => eq(`Tử Vi cục ${c} ngày ${i + 1}`, CHI[anTuVi(+c, i + 1)], chi));

// 5. Mệnh, Thân
eq("Tháng 1 giờ Tý: Mệnh Thân đều Dần", [CHI[anMenh(1,0)], CHI[anThan(1,0)]], ["Dần","Dần"]);
eq("Tháng 1 giờ Sửu: Mệnh Sửu, Thân Mão", [CHI[anMenh(1,1)], CHI[anThan(1,1)]], ["Sửu","Mão"]);
eq("Tháng 3 giờ Dần", [CHI[anMenh(3,2)], CHI[anThan(3,2)]], ["Dần","Ngọ"]);

// 6. Quan hệ thầy nêu và đã xác nhận ở 19, 26: X luôn ở cung Y khi Mệnh là Z
const ALL = Array.from({ length: 12 }, (_, t) => anChinhTinh(t));
const luonO = (sao, cung, cua) => ALL.every((s) => s[sao] === (s[cua] + CUNG.indexOf(cung)) % 12);
for (const [cua, cung, sao] of [
  ["Cự Môn","Tật Ách","Phá Quân"],["Tham Lang","Phụ Mẫu","Cự Môn"],["Thái Dương","Điền Trạch","Tử Vi"],
  ["Thái Dương","Phu Thê","Thiên Đồng"],["Thái Dương","Tật Ách","Liêm Trinh"],["Thiên Tướng","Huynh Đệ","Cự Môn"],
]) eq(`Mệnh ${cua} → ${cung} là ${sao}`, luonO(sao, cung, cua), true);

// 7. 12 bố cục (26): cặp đồng cung và số cung Vô Chính Diệu
const BO_CUC = {
  "Tý":["Liêm Trinh+Thiên Phủ","Thiên Đồng+Cự Môn","Vũ Khúc+Thiên Tướng","Thái Dương+Thiên Lương"],
  "Sửu":["Tử Vi+Phá Quân","Liêm Trinh+Tham Lang","Thiên Đồng+Thiên Lương","Vũ Khúc+Thất Sát"],
  "Dần":["Tử Vi+Thiên Phủ","Liêm Trinh+Thiên Tướng"],
  "Mão":["Tử Vi+Tham Lang","Thiên Cơ+Thái Âm","Liêm Trinh+Thất Sát","Vũ Khúc+Phá Quân"],
  "Thìn":["Tử Vi+Thiên Tướng","Vũ Khúc+Thiên Phủ","Thái Dương+Thái Âm","Thiên Cơ+Cự Môn"],
  "Tỵ":["Tử Vi+Thất Sát","Thiên Đồng+Thái Âm","Vũ Khúc+Tham Lang","Thái Dương+Cự Môn","Thiên Cơ+Thiên Lương","Liêm Trinh+Phá Quân"],
  "Ngọ":["Thiên Đồng+Cự Môn","Vũ Khúc+Thiên Tướng","Thái Dương+Thiên Lương","Liêm Trinh+Thiên Phủ"],
  "Mùi":["Tử Vi+Phá Quân","Thiên Đồng+Thiên Lương","Vũ Khúc+Thất Sát","Liêm Trinh+Tham Lang"],
  "Thân":["Tử Vi+Thiên Phủ","Liêm Trinh+Thiên Tướng"],
  "Dậu":["Tử Vi+Tham Lang","Thiên Cơ+Thái Âm","Liêm Trinh+Thất Sát","Vũ Khúc+Phá Quân"],
  "Tuất":["Tử Vi+Thiên Tướng","Vũ Khúc+Thiên Phủ","Thái Dương+Thái Âm","Thiên Cơ+Cự Môn"],
  "Hợi":["Tử Vi+Thất Sát","Thiên Đồng+Thái Âm","Vũ Khúc+Tham Lang","Thái Dương+Cự Môn","Thiên Cơ+Thiên Lương","Liêm Trinh+Phá Quân"],
};
const VCD = { "Tý":2,"Sửu":2,"Dần":0,"Mão":2,"Thìn":2,"Tỵ":4,"Ngọ":2,"Mùi":2,"Thân":0,"Dậu":2,"Tuất":2,"Hợi":4 };
ALL.forEach((s, t) => {
  const nhom = {};
  for (const k of Object.keys(s)) (nhom[s[k]] ||= []).push(k);
  const cap = Object.values(nhom).filter((v) => v.length === 2).map((v) => v.join("+"));
  const chuan = (a) => a.map((x) => x.split("+").sort().join("+")).sort();
  eq(`bố cục ${CHI[t]}`, chuan(cap), chuan(BO_CUC[CHI[t]]));
  eq(`VCD ${CHI[t]}`, 12 - Object.keys(nhom).length, VCD[CHI[t]]);
});

// 8. Độ sáng: các câu thầy nói (19 mục H)
const sang = (sao, chi) => DO_SANG[sao][CHI.indexOf(chi)];
for (const [sao, chi, m] of [
  ["Thái Dương","Ngọ","M"],["Thái Dương","Tý","H"],["Thái Dương","Hợi","H"],["Thái Dương","Tuất","H"],
  ["Thiên Lương","Tỵ","H"],["Thiên Lương","Hợi","H"],["Thiên Lương","Ngọ","M"],
  ["Tử Vi","Dần","M"],["Tử Vi","Thân","M"],["Thiên Phủ","Dần","M"],["Thiên Phủ","Thân","M"],
]) eq(`độ sáng ${sao} ${chi}`, sang(sao, chi), m);
for (const k of Object.keys(DO_SANG)) eq(`đủ 12 ô ${k}`, DO_SANG[k].length, 12);

// 9. Lá số tổng hợp: mọi tổ hợp đều đủ 14 sao, 12 cung, cung Mệnh đúng chi
let tong = 0, lechMenh = 0;
for (let y = 1980; y < 1990; y++) for (let m = 1; m <= 12; m++) for (let d = 1; d <= 30; d++) for (let g = 0; g < 12; g++) {
  const l = anLaSo({ am: { y, m, d }, gio: g, gioiTinh: "nam" });
  tong += l.cung.reduce((n, c) => n + c.sao.length, 0);
  if (l.cung.filter((c) => c.ten === "Mệnh")[0].chi !== l.menh) lechMenh++;
}
eq("đủ 14 sao mọi lá", tong, 14 * 10 * 12 * 30 * 12);
eq("cung Mệnh đúng chi mọi lá", lechMenh, 0);
// Tháng nhuận
eq("nhuận: chia 15", TV.thangAn(2, true, 16, "chia15"), 3);
eq("nhuận: mặc định theo tháng gốc", TV.thangAn(2, true, 16), 2);

// Lá ví dụ để nhìn bằng mắt
const l = anLaSo({ duong: { y: 1999, m: 8, d: 15, h: 10 }, gioiTinh: "nam" });
console.log(`\nVí dụ 15/8/1999 10h, nam: âm ${l.amLich.d}/${l.amLich.m}/${l.amLich.y}, ${l.nam.can} ${l.nam.chi}, giờ ${l.gio}, ${l.amDuongGioi}`);
console.log(`Bản mệnh ${l.banMenh.ten}; Mệnh ${l.menh} (can ${l.canMenh}); Thân ${l.than} cư ${l.thanCu}; ${l.cuc.ten} (${l.cuc.napAm}); Tử Vi ở ${l.boCuc}`);
for (const c of l.cung) console.log(`  ${c.can} ${c.chi}`.padEnd(14), c.ten.padEnd(11), c.sao.map((s) => `${s.ten} ${s.doSang}`).join(", ") || "(VCD)");
console.log(`\nĐúng ${pass}, sai ${fail}`);
if (fail) Deno.exit(1);
<<<<<<< HEAD
=======

for (const [d, m, y, ad, am, ay, nh] of [
  [16,2,1999,1,1,1999,false],[5,2,2000,1,1,2000,false],[10,2,2024,1,1,2024,false],[17,2,2026,1,1,2026,false],
  [22,3,2023,1,2,2023,true],[23,5,2020,1,4,2020,true],[25,7,2025,1,6,2025,true],
]) {
  const r = TV.duongSangAm({ y, m, d, h: 12 });
  eq(`lịch ${d}/${m}/${y}`, [r.d, r.m, r.y, r.nhuan], [ad, am, ay, nh]);
}
// Từ 23h tính sang ngày sau, và giữ cùng ngày khi chọn tùy chọn
let r = TV.duongSangAm({ y: 2024, m: 2, d: 9, h: 23 });
eq("23h đêm giao thừa 2024 sang mùng 1", [r.d, r.m, r.y], [1, 1, 2024]);
r = TV.duongSangAm({ y: 2024, m: 2, d: 9, h: 23, tyMuon: "cungNgay" });
eq("tùy chọn cùng ngày", r.y, 2023);
eq("chi giờ", [23,0,1,2,3,11,12,13,22].map(TV.chiGio), [0,0,1,1,2,6,6,7,11]);

// 2. Nạp âm: câu thầy nói và các mốc cổ điển
eq("1999 Kỷ Mão: Thành Đầu Thổ (thầy, B28)", napAm(5, 3).ten, "Thành Đầu Thổ");
eq("Giáp Tý", napAm(0, 0).ten, "Hải Trung Kim");
eq("Quý Hợi", napAm(9, 11).ten, "Đại Hải Thủy");
eq("Bính Dần", napAm(2, 2).ten, "Lư Trung Hỏa");

// 3. Bảng Cục cổ điển: can năm (theo nhóm) × cặp chi cung Mệnh
const CUC_BANG = [
  ["Thủy","Hỏa","Mộc","Thổ","Kim","Hỏa"],   // Giáp, Kỷ
  ["Hỏa","Thổ","Kim","Mộc","Thủy","Thổ"],   // Ất, Canh
  ["Thổ","Mộc","Thủy","Kim","Hỏa","Mộc"],   // Bính, Tân
  ["Mộc","Kim","Hỏa","Thủy","Thổ","Kim"],   // Đinh, Nhâm
  ["Kim","Thủy","Thổ","Hỏa","Mộc","Thủy"],  // Mậu, Quý
];
for (let can = 0; can < 10; can++) for (let chi = 0; chi < 12; chi++) {
  eq(`Cục can ${can} chi ${chi}`, napAm(canCung(can, chi), chi).hanh, CUC_BANG[can % 5][Math.floor(chi / 2)]);
}
// Ngũ Hổ Độn
eq("Giáp: Dần là Bính", canCung(0, 2), 2);
eq("Giáp: Tý là Bính", canCung(0, 0), 2);
eq("Mậu: Dần là Giáp", canCung(4, 2), 0);

// 4. Bảng Tử Vi cổ điển: ngày 1 đến 30 theo Cục
const TV_BANG = {
  2: "Sửu Dần Dần Mão Mão Thìn Thìn Tỵ Tỵ Ngọ Ngọ Mùi Mùi Thân Thân Dậu Dậu Tuất Tuất Hợi Hợi Tý Tý Sửu Sửu Dần Dần Mão Mão Thìn",
  3: "Thìn Sửu Dần Tỵ Dần Mão Ngọ Mão Thìn Mùi Thìn Tỵ Thân Tỵ Ngọ Dậu Ngọ Mùi Tuất Mùi Thân Hợi Thân Dậu Tý Dậu Tuất Sửu Tuất Hợi",
  4: "Hợi Thìn Sửu Dần Tý Tỵ Dần Mão Sửu Ngọ Mão Thìn Dần Mùi Thìn Tỵ Mão Thân Tỵ Ngọ Thìn Dậu Ngọ Mùi Tỵ Tuất Mùi Thân Ngọ Hợi",
  5: "Ngọ Hợi Thìn Sửu Dần Mùi Tý Tỵ Dần Mão Thân Sửu Ngọ Mão Thìn Dậu Dần Mùi Thìn Tỵ Tuất Mão Thân Tỵ Ngọ Hợi Thìn Dậu Ngọ Mùi",
  6: "Dậu Ngọ Hợi Thìn Sửu Dần Tuất Mùi Tý Tỵ Dần Mão Hợi Thân Sửu Ngọ Mão Thìn Tý Dậu Dần Mùi Thìn Tỵ Sửu Tuất Mão Thân Tỵ Ngọ",
};
for (const c of Object.keys(TV_BANG)) TV_BANG[c].split(" ").forEach((chi, i) => eq(`Tử Vi cục ${c} ngày ${i + 1}`, CHI[anTuVi(+c, i + 1)], chi));

// 5. Mệnh, Thân
eq("Tháng 1 giờ Tý: Mệnh Thân đều Dần", [CHI[anMenh(1,0)], CHI[anThan(1,0)]], ["Dần","Dần"]);
eq("Tháng 1 giờ Sửu: Mệnh Sửu, Thân Mão", [CHI[anMenh(1,1)], CHI[anThan(1,1)]], ["Sửu","Mão"]);
eq("Tháng 3 giờ Dần", [CHI[anMenh(3,2)], CHI[anThan(3,2)]], ["Dần","Ngọ"]);

// 6. Quan hệ thầy nêu và đã xác nhận ở 19, 26: X luôn ở cung Y khi Mệnh là Z
const ALL = Array.from({ length: 12 }, (_, t) => anChinhTinh(t));
const luonO = (sao, cung, cua) => ALL.every((s) => s[sao] === (s[cua] + CUNG.indexOf(cung)) % 12);
for (const [cua, cung, sao] of [
  ["Cự Môn","Tật Ách","Phá Quân"],["Tham Lang","Phụ Mẫu","Cự Môn"],["Thái Dương","Điền Trạch","Tử Vi"],
  ["Thái Dương","Phu Thê","Thiên Đồng"],["Thái Dương","Tật Ách","Liêm Trinh"],["Thiên Tướng","Huynh Đệ","Cự Môn"],
]) eq(`Mệnh ${cua} → ${cung} là ${sao}`, luonO(sao, cung, cua), true);

// 7. 12 bố cục (26): cặp đồng cung và số cung Vô Chính Diệu
const BO_CUC = {
  "Tý":["Liêm Trinh+Thiên Phủ","Thiên Đồng+Cự Môn","Vũ Khúc+Thiên Tướng","Thái Dương+Thiên Lương"],
  "Sửu":["Tử Vi+Phá Quân","Liêm Trinh+Tham Lang","Thiên Đồng+Thiên Lương","Vũ Khúc+Thất Sát"],
  "Dần":["Tử Vi+Thiên Phủ","Liêm Trinh+Thiên Tướng"],
  "Mão":["Tử Vi+Tham Lang","Thiên Cơ+Thái Âm","Liêm Trinh+Thất Sát","Vũ Khúc+Phá Quân"],
  "Thìn":["Tử Vi+Thiên Tướng","Vũ Khúc+Thiên Phủ","Thái Dương+Thái Âm","Thiên Cơ+Cự Môn"],
  "Tỵ":["Tử Vi+Thất Sát","Thiên Đồng+Thái Âm","Vũ Khúc+Tham Lang","Thái Dương+Cự Môn","Thiên Cơ+Thiên Lương","Liêm Trinh+Phá Quân"],
  "Ngọ":["Thiên Đồng+Cự Môn","Vũ Khúc+Thiên Tướng","Thái Dương+Thiên Lương","Liêm Trinh+Thiên Phủ"],
  "Mùi":["Tử Vi+Phá Quân","Thiên Đồng+Thiên Lương","Vũ Khúc+Thất Sát","Liêm Trinh+Tham Lang"],
  "Thân":["Tử Vi+Thiên Phủ","Liêm Trinh+Thiên Tướng"],
  "Dậu":["Tử Vi+Tham Lang","Thiên Cơ+Thái Âm","Liêm Trinh+Thất Sát","Vũ Khúc+Phá Quân"],
  "Tuất":["Tử Vi+Thiên Tướng","Vũ Khúc+Thiên Phủ","Thái Dương+Thái Âm","Thiên Cơ+Cự Môn"],
  "Hợi":["Tử Vi+Thất Sát","Thiên Đồng+Thái Âm","Vũ Khúc+Tham Lang","Thái Dương+Cự Môn","Thiên Cơ+Thiên Lương","Liêm Trinh+Phá Quân"],
};
const VCD = { "Tý":2,"Sửu":2,"Dần":0,"Mão":2,"Thìn":2,"Tỵ":4,"Ngọ":2,"Mùi":2,"Thân":0,"Dậu":2,"Tuất":2,"Hợi":4 };
ALL.forEach((s, t) => {
  const nhom = {};
  for (const k of Object.keys(s)) (nhom[s[k]] ||= []).push(k);
  const cap = Object.values(nhom).filter((v) => v.length === 2).map((v) => v.join("+"));
  const chuan = (a) => a.map((x) => x.split("+").sort().join("+")).sort();
  eq(`bố cục ${CHI[t]}`, chuan(cap), chuan(BO_CUC[CHI[t]]));
  eq(`VCD ${CHI[t]}`, 12 - Object.keys(nhom).length, VCD[CHI[t]]);
});

// 8. Độ sáng: các câu thầy nói (19 mục H)
const sang = (sao, chi) => DO_SANG[sao][CHI.indexOf(chi)];
for (const [sao, chi, m] of [
  ["Thái Dương","Ngọ","M"],["Thái Dương","Tý","H"],["Thái Dương","Hợi","H"],["Thái Dương","Tuất","H"],
  ["Thiên Lương","Tỵ","H"],["Thiên Lương","Hợi","H"],["Thiên Lương","Ngọ","M"],
  ["Tử Vi","Dần","M"],["Tử Vi","Thân","M"],["Thiên Phủ","Dần","M"],["Thiên Phủ","Thân","M"],
]) eq(`độ sáng ${sao} ${chi}`, sang(sao, chi), m);
for (const k of Object.keys(DO_SANG)) eq(`đủ 12 ô ${k}`, DO_SANG[k].length, 12);

// 9. Lá số tổng hợp: mọi tổ hợp đều đủ 14 sao, 12 cung, cung Mệnh đúng chi
let tong = 0, lechMenh = 0;
for (let y = 1980; y < 1990; y++) for (let m = 1; m <= 12; m++) for (let d = 1; d <= 30; d++) for (let g = 0; g < 12; g++) {
  const l = anLaSo({ am: { y, m, d }, gio: g, gioiTinh: "nam" });
  tong += l.cung.reduce((n, c) => n + c.sao.length, 0);
  if (l.cung.filter((c) => c.ten === "Mệnh")[0].chi !== l.menh) lechMenh++;
}
eq("đủ 14 sao mọi lá", tong, 14 * 10 * 12 * 30 * 12);
eq("cung Mệnh đúng chi mọi lá", lechMenh, 0);
// Tháng nhuận
eq("nhuận: chia 15", TV.thangAn(2, true, 16, "chia15"), 3);
eq("nhuận: mặc định theo tháng gốc", TV.thangAn(2, true, 16), 2);

// Lá ví dụ để nhìn bằng mắt
const l = anLaSo({ duong: { y: 1999, m: 8, d: 15, h: 10 }, gioiTinh: "nam" });
console.log(`\nVí dụ 15/8/1999 10h, nam: âm ${l.amLich.d}/${l.amLich.m}/${l.amLich.y}, ${l.nam.can} ${l.nam.chi}, giờ ${l.gio}, ${l.amDuongGioi}`);
console.log(`Bản mệnh ${l.banMenh.ten}; Mệnh ${l.menh} (can ${l.canMenh}); Thân ${l.than} cư ${l.thanCu}; ${l.cuc.ten} (${l.cuc.napAm}); Tử Vi ở ${l.boCuc}`);
for (const c of l.cung) console.log(`  ${c.can} ${c.chi}`.padEnd(14), c.ten.padEnd(11), c.sao.map((s) => `${s.ten} ${s.doSang}`).join(", ") || "(VCD)");
console.log(`\nĐúng ${pass}, sai ${fail}`);
if (fail) Deno.exit(1);
>>>>>>> 484dd8a63c86710d763622e267b0d2e3d50ce549
