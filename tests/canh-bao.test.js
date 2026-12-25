// Nhóm cảnh báo trong js/cachCuc.js: từng mã bật đúng điều kiện, tắt khi thiếu một mảnh.
globalThis.window = globalThis;
for (const f of ["lich", "phutinh", "hanh-sao", "ansao", "luan-hoa", "cach-dac-biet", "cachCuc", "careers", "nghe-cach"]) (0, eval)(await Deno.readTextFile(new URL("../js/" + f + ".js", import.meta.url)));
let dat = 0, hong = 0;
const kt = (ten, ok) => { if (ok) dat++; else { hong++; console.log("HỎNG:", ten); } };
// Mệnh đặt ở cung 0; cung 5 Tật Ách, 3 Điền Trạch, 1 Phụ Mẫu, 4 Quan Lộc.
const ban = (dat_, them) => {
  const P = Array.from({ length: 12 }, (_, i) => ({ chiIndex: i, chinhTinh: ["Thiên Phủ"], phuTinh: [], truongSinh: [], doSang: {}, hasTuan: false, hasTriet: false }));
  for (const [i, ds] of Object.entries(dat_)) for (const t of ds) {
    const [ten, sang] = t.split(":"); P[i].phuTinh.push(ten); if (sang) P[i].doSang[ten] = sang;
  }
  them?.(P); return P;
};
const ma = (P, op) => TV.evaluateCanhBao(P, 0, op).ds.map((x) => x.code);
const co = (P, m, op) => ma(P, op).includes(m);

const rg = { 0: ["Phục Binh", "Đào Hoa"], 4: ["Thiên Hình"] };
kt("ranh giới: bật", co(ban(rg), "CB_RANH_GIOI"));
kt("ranh giới: thiếu đào hoa thì tắt", !co(ban({ 0: ["Phục Binh"], 4: ["Thiên Hình"] }), "CB_RANH_GIOI"));
kt("ranh giới: chưa đủ tuổi thì ẩn", !co(ban(rg), "CB_RANH_GIOI", { nguoiLon: false }));
kt("Tam Ám", co(ban({ 0: ["Thiên Riêu"], 4: ["Đà La"], 6: ["Hóa Kỵ"] }), "CB_TAM_AM"));
const tl = (sang) => ban({ 4: ["Hóa Kỵ", "Đà La"] }, (P) => { P[0].chinhTinh = ["Cự Môn"]; P[0].doSang["Cự Môn"] = sang; P[0].phuTinh.push("Cự Môn"); });
kt("tâm lý: chính tinh hãm", co(tl("H"), "CB_TON_THUONG_TAM_LY"));
kt("tâm lý: chính tinh sáng thì tắt", !co(tl("M"), "CB_TON_THUONG_TAM_LY"));
kt("cô độc", co(ban({ 0: ["Cô Thần"], 4: ["Thiên Khốc"], 8: ["Địa Không"] }), "CB_CO_DOC"));
kt("môi trường: tại Phụ Mẫu", co(ban({ 1: ["Kình Dương:H", "Hỏa Tinh"] }), "CB_MOI_TRUONG_XUNG_DOT"));
kt("môi trường: sao đắc thì tắt", !co(ban({ 1: ["Kình Dương:Đ", "Hỏa Tinh"] }), "CB_MOI_TRUONG_XUNG_DOT"));
kt("thương tích: tại Tật Ách", co(ban({ 5: ["Bạch Hổ:H", "Thiên Mã"] }), "CB_HINH_THUONG_TAI_NAN"));
const vcd = (them) => ban({ 0: ["Địa Không"] }, (P) => { P[0].chinhTinh = []; them?.(P); });
kt("VCD thiếu che chở", co(vcd(), "CB_VCD_THIEU_CHE_CHO"));
kt("VCD có Tuần thì tắt", !co(vcd((P) => P[0].hasTuan = true), "CB_VCD_THIEU_CHE_CHO"));
const bo = ["Thai", "Đế Vượng", "Phục Binh", "Tướng Quân"];
kt("Thai Phục: chiều tình cảm", co(ban({ 0: bo.concat("Đào Hoa") }), "THAI_PHUC_VUONG_TUONG"));
const muu = ban({ 4: bo.concat("Hóa Quyền") });
kt("Thai Phục: chiều mưu lược", co(muu, "THAI_PHUC_MUU_LUOC"));
kt("mưu lược không kéo theo sao cứu giải", !TV.evaluateCanhBao(muu, 0).coCanhBao);
const cuu = TV.evaluateCanhBao(ban({ 0: ["Phục Binh", "Đào Hoa", "Hóa Khoa"], 4: ["Thiên Hình", "Thiên Y", "Ân Quang", "Thiên Quý"] }), 0).cuuGiai.join("; ");
kt("sao cứu giải liệt kê đủ", ["Hóa Khoa", "Thiên Y", "Ân Quang – Thiên Quý"].every((x) => cuu.includes(x)));
kt("lá số trống không có cảnh báo", ma(ban({})).length === 0);

// Trên lá số thật: giao diện có lời rào, không lỗi, giai đoạn đúng.
let coThe = 0, doan1 = 0;
for (let t = 0; t < 600; t++) {
  const la = TV.anLaSo({ duong: { y: 1950 + (t * 7) % 55, m: 1 + (t * 5) % 12, d: 1 + (t * 11) % 28, h: (t * 13) % 24 }, gioiTinh: t % 2 ? "nam" : "nu" });
  const k = TV.xetCanhBao(la, 2026), h = TV.htmlCanhBao(la);
  const xau = k.ds.filter((x) => x.code !== "THAI_PHUC_MUU_LUOC");
  if (xau.length !== k.ds.length && !/data-ma="THAI_PHUC_MUU_LUOC"/.test(TV.htmlNghe(la, false).split('class="cb-khoi"')[0])) { hong++; console.log("HỎNG: mưu lược phải ở Cách tốt", t); }
  if (h.includes("THAI_PHUC_MUU_LUOC")) { hong++; console.log("HỎNG: mưu lược lọt vào cảnh báo", t); }
  if (!xau.length) { if (h) hong++; continue; }
  coThe++;
  if (k.coCanhBao !== h.includes(TV.LUU_Y_CB) || k.coCanhBao !== h.includes("Sao cứu giải đi kèm") || /undefined|NaN|<details[^>]* open/.test(h)) { hong++; console.log("HỎNG: giao diện lá số", t); }
  if (k.ds.some((x) => x.giaiDoan.some((g) => g.startsWith("Tại Mệnh")))) doan1++;
}
kt("có lá số hiện cảnh báo và có nhãn giai đoạn", coThe > 100 && doan1 > 20);
console.log(`Đạt ${dat}, hỏng ${hong} (${coThe} lá số có mục cảnh báo)`);
if (hong) Deno.exit(1);
