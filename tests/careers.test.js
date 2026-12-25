// Cách cục (cachCuc.js), nghề (careers.js) và cầu nối (nghe-cach.js). Chạy: deno run -A tests/careers.test.js
globalThis.window = globalThis;
const goc_ = new URL("../", import.meta.url);
for (const f of ["lich", "phutinh", "hanh-sao", "ansao", "luan-hoa", "cach-dac-biet", "cachCuc", "careers", "nghe-cach"]) (0, eval)(await Deno.readTextFile(new URL("js/" + f + ".js", goc_)));
let dat = 0, hong = 0;
const kiem = (ten, ok) => { if (ok) dat++; else { hong++; console.log("HỎNG:", ten); } };
// Bàn giả: chỉ đặt sao cần thử. dat_({chi: [chính, phụ]})
const ban = (o, tuan = [], triet = []) => Array.from({ length: 12 }, (_, i) => ({ chiIndex: i, chinhTinh: o[i]?.[0] || [], phuTinh: o[i]?.[1] || [], hasTuan: tuan.includes(i), hasTriet: triet.includes(i) }));
const co = (P, M, Q, code, op) => TV.evaluateCachCuc(P, M, Q, op).find((x) => x.code === code);
kiem("rỗng: không cách nào", TV.evaluateCachCuc(ban({}), 0, 8).length === 0);
kiem("Tả Phụ và Tả Phù là một", ["Tả Phụ", "Tả Phù"].every((t) => co(ban({ 0: [["Tử Vi"], [t]], 6: [[], ["Hữu Bật"]] }), 0, 8, "QUAN_THAN_KHANH_HOI")));
let x = co(ban({ 0: [["Vũ Khúc"], ["Hóa Lộc"]], 4: [[], ["Hóa Quyền"]], 8: [[], ["Hóa Khoa"]] }), 0, 8, "TAM_KY_GIA_HOI");
kiem("Tam Kỳ sạch: không cờ phá", x && x.type === "cat" && x.flag_pha_cach === false);
x = co(ban({ 0: [["Vũ Khúc"], ["Hóa Lộc"]], 4: [[], ["Hóa Quyền"]], 8: [[], ["Hóa Khoa"]], 6: [[], ["Hóa Kỵ"]] }), 0, 8, "TAM_KY_GIA_HOI");
kiem("Tam Kỳ gặp Kỵ: còn cách nhưng có cờ", x && x.flag_pha_cach === true && /Hóa Kỵ/.test(x.phaCach[0]));
kiem("Hóa Kỵ không thay được một Hóa cát", !co(ban({ 0: [["Vũ Khúc"], ["Hóa Lộc"]], 4: [[], ["Hóa Quyền"]], 8: [[], ["Hóa Kỵ"]] }), 0, 8, "TAM_KY_GIA_HOI"));
const tk = { 0: [[], ["Địa Không"]], 4: [[], ["Thiên Không"]] };
kiem("Đắc Tam Không: đúng thế, Hỏa không cờ, Thủy có cờ", co(ban(tk, [8, 9]), 0, 8, "DAC_TAM_KHONG", { banMenh: "Hỏa" })?.flag_pha_cach === false && co(ban(tk, [8, 9]), 0, 8, "DAC_TAM_KHONG", { banMenh: "Thủy" })?.flag_pha_cach === true);
kiem("Triệt không thay được Tuần", !co(ban(tk, [], [8, 9]), 0, 8, "DAC_TAM_KHONG") && !co(ban(tk, [], [8, 9]), 0, 8, "KIEN_NGO_TAM_KHONG"));
kiem("Tuần ở Thiên Di: chuyển sang Kiến", co(ban(tk, [6, 7]), 0, 8, "KIEN_NGO_TAM_KHONG")?.ten === "Kiến Tam Không" && !co(ban(tk, [6, 7]), 0, 8, "DAC_TAM_KHONG"));
kiem("Kình Đà giáp Mệnh", !!co(ban({ 11: [[], ["Đà La"]], 1: [[], ["Kình Dương"]] }), 0, 8, "KINH_DA_GIAP_MENH"));
kiem("Mã Đầu Đới Kiếm: Kình ở Ngọ tại Quan", !!co(ban({ 6: [[], ["Kình Dương"]] }), 10, 6, "MA_DAU_DOI_KIEM") && !co(ban({ 6: [[], ["Kình Dương"]] }), 9, 5, "MA_DAU_DOI_KIEM"));
kiem("Lộc xung Kỵ", !!co(ban({ 0: [[], ["Lộc Tồn"]], 6: [[], ["Hóa Kỵ"]] }), 0, 8, "LOC_PHUNG_XUNG_PHA"));
x = TV.suggestCareers(ban({ 0: [["Tử Vi"], ["Tả Phù", "Hữu Bật", "Hóa Quyền"]] }), 0, 8, 4, 0);
kiem("làm chủ khi đủ Tử Vi, Tả Hữu, Quyền", x.workMode.mode === "lam_chu" && x.topCareers.length === 3 && !x.menhIsVCD);
kiem("mượn sao khi vô chính diệu", TV.suggestCareers(ban({ 6: [["Thiên Lương"], []] }), 0, 8, 4, 0).menhIsVCD === true);

// Lá thật
const thay = {}, top = {}, tho = {}, mode = {}; let n = 0, khop = true, chu = true, sang = true, xep = true, thuTu = true;
for (let i = 0; i < 2600; i++) {
  const la = TV.anLaSo({ duong: { y: 1950 + (i * 7) % 65, m: 1 + (i * 5) % 12, d: 1 + (i * 11) % 28, h: (i * 13 + Math.floor(i / 24)) % 24 }, gioiTinh: i % 2 ? "nam" : "nu" }); n++;
  const P = TV.mapPalaces(la), k = TV.xetNghe(la);
  la.cung.forEach((c, j) => { if (c.chi !== TV.CHI[j] || P[j].chinhTinh.length !== c.sao.length || P[j].phuTinh.length !== c.phu.length) khop = false; });
  k.cach.forEach((c) => { (thay[c.code] ??= 0); thay[c.code]++; });
  k.nghe.topCareers.forEach((c, j, a) => { top[c.code] = (top[c.code] || 0) + 1; if (j && a[j - 1].hang < c.hang) xep = false; if (!c.lyDo.length) thuTu = false; });
  TV.suggestCareers(P, ...["Mệnh", "Quan Lộc", "Tài Bạch"].map((t) => la.cung.findIndex((c) => c.ten === t)), la.cung.findIndex((c) => c.laThan), { topN: 14 }).topCareers.forEach((c) => { (tho[c.code] ??= []).push(c.score); });
  mode[k.nghe.workMode.mode] = 1;
  if (i % 4 === 0) for (const nc of [false, true]) if (/undefined|NaN|\bthầy\b|nghèo|\bgiàu\b|ly hôn/i.test(TV.htmlNghe(la, nc).replace(/ data-ma="\w+"/g, ""))) chu = false;
}
kiem("map 12 cung khớp bàn gốc, 0 = Tý", khop);
kiem("lời sạch trên lá thật", chu);
kiem("top 3 xếp giảm dần và có lý do", xep && thuTu);
kiem("đủ 30 cách đều gặp được: " + Object.keys(thay).length, Object.keys(thay).length === 30);
kiem("đủ ba xu hướng", Object.keys(mode).length === 3);
for (const c of TV_NHOM()) kiem(`${c}: top 3 ${(100 * top[c] / n).toFixed(1)}% trong khoảng 12–33%`, top[c] / n > 0.12 && top[c] / n < 0.33);
function TV_NHOM() { return Object.keys(tho); }
console.log(`Đạt ${dat}, hỏng ${hong}`);
Deno.exit(hong ? 1 : 0);
