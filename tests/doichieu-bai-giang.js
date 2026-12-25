// Đối chiếu Tứ Hóa trong app với (1) sổ tay (mục B29 xác nhận ở 21-dia-loi-nhan-hoa-tu-hoa.md) và
// (2) phụ đề bài giảng B29, B30 (phụ đề tự động, có thể sai chữ; chỉ báo "chưa thấy" chứ không kết luận sai).
// Chạy: deno run -A tests/doichieu-bai-giang.js
globalThis.window = globalThis;
const goc = new URL("../", import.meta.url);
for (const f of ["lich", "phutinh", "hanh-sao", "ansao"]) (0, eval)(await Deno.readTextFile(new URL("js/" + f + ".js", goc)));
const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
const HOA = ["Lộc", "Quyền", "Khoa", "Kỵ"];
// [can, hóa, sao] do sổ tay ghi từ B29 (thầy nói trong buổi)
const SO_TAY = [
  ["Kỷ", "Lộc", "Vũ Khúc"], ["Kỷ", "Quyền", "Tham Lang"], ["Kỷ", "Khoa", "Thiên Lương"], ["Kỷ", "Kỵ", "Văn Khúc"],
  ["Giáp", "Lộc", "Liêm Trinh"], ["Giáp", "Quyền", "Phá Quân"], ["Giáp", "Khoa", "Vũ Khúc"], ["Giáp", "Kỵ", "Thái Dương"],
  ["Mậu", "Khoa", "Hữu Bật"], ["Mậu", "Kỵ", "Thiên Cơ"], ["Bính", "Kỵ", "Liêm Trinh"], ["Đinh", "Kỵ", "Cự Môn"],
  ["Nhâm", "Lộc", "Thiên Lương"], ["Tân", "Lộc", "Cự Môn"], ["Quý", "Quyền", "Cự Môn"], ["Canh", "Quyền", "Vũ Khúc"], ["Canh", "Lộc", "Thái Dương"],
];
const bang = TV.TU_HOA;
let lechApp = 0, khongThay = 0;
const kho = (await Promise.all([...Deno.readDirSync(new URL("../Kiến thức/", goc))].filter((e) => /Buổi 29|Buổi 30/.test(e.name)).map((e) => Deno.readTextFile(new URL("../Kiến thức/" + e.name, goc))))).join("\n").replace(/\s+/g, " ").toLowerCase();
const thuaThiet = [];
for (const [can, hoa, sao] of SO_TAY) {
  const k = CAN.indexOf(can), trongApp = bang[k][HOA.indexOf(hoa)];
  const ok = trongApp === sao;
  if (!ok) { lechApp++; console.log("APP LỆCH SỔ TAY:", can, "Hóa", hoa, "sổ tay =", sao, "app =", trongApp); }
  // phụ đề: tên sao và "hóa <hóa>" cùng trong cửa sổ 120 ký tự
  const s = sao.toLowerCase().replace("thiên ", "(thiên )?").replace("hữu bật", "(hữu bật|hữu bậc|hữu bất)"), h = "hóa " + hoa.toLowerCase();
  const re = new RegExp(s + ".{0,120}" + h + "|" + h + ".{0,120}" + s);
  if (!re.test(kho)) { khongThay++; thuaThiet.push(can + " Hóa " + hoa + " " + sao); }
}
console.log("So " + SO_TAY.length + " cặp: app lệch sổ tay " + lechApp + "; phụ đề chưa thấy cặp " + khongThay + (khongThay ? " (" + thuaThiet.join("; ") + ")" : ""));
if (lechApp) Deno.exit(1);
