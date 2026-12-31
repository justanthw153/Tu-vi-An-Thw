// Xuất lá số mẫu giả định ra trang chữ tĩnh (la-mau.html), để công cụ không chạy JavaScript vẫn đọc được lời luận.
// Chạy lại mỗi khi đổi lời luận: deno run -A tools/xuat-la-mau.js
globalThis.window = globalThis;
const goc = new URL("../", import.meta.url);
for (const f of ["lich", "phutinh", "hanh-sao", "ansao", "vanhan", "bocuc", "luan-menh", "luan-than", "luan-tat", "luan-quan", "luan-tai", "luan-phu", "luan-cung", "luan-hoa", "luan-tonghop", "luan-van", "khung", "ghi-chu", "tong-cung", "luan-nhhx", "luan-lql", "lien-ket", "cach-dac-biet", "chu-de", "luan-cung-sau", "tong-luan", "nam-w-hai-h"])
  (0, eval)(await Deno.readTextFile(new URL("js/" + f + ".js", goc)));

const la = TV.anLaSo({ duong: { y: 2002, m: 3, d: 15, h: 15 }, gioiTinh: "nu" });
const boMa = (s) => String(s).replace(/\s*\((?:[A-Z]{1,3}\d?-)+\d+[a-z]?(?:[,;]\s*(?:[A-Z]{1,3}\d?-)+\d+[a-z]?)*\)/g, "");
const esc = (s) => boMa(s).replace(/\((?:[A-Z]{1,3}\d?-)+\d+[a-z]?;\s*/g, "(").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const ds = (a) => "<ul>" + a.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul>";
const ten = (a) => a.map((s) => s.ten + (s.doSang ? " (" + s.doSang + ")" : "")).join(", ");
const ra = [];
ra.push("<h2>Thông tin lá số</h2>" + ds([
  "Lá số mẫu giả định: nữ, sinh dương lịch 15/03/2002, giờ 15:00.",
  "Bản mệnh " + la.banMenh.ten + ", " + la.cuc.hanh + " cục, Mệnh ở " + la.cung[la.raw.menh].chi + ", Thân cư " + la.cung.find((c) => c.laThan).ten + "."
]));
ra.push("<h2>Nền tảng bản thân</h2>" + TV.nenTang(la).map((x) => "<h3>" + esc(x.ten) + "</h3><p>" + esc(x.y) + "</p>").join(""));
ra.push("<h2>Ngoại hình</h2>" + TV.ngoaiHinh(la).map((m) => "<h3>" + esc(m.ten) + "</h3>" + (m.y.length ? ds(m.y) : "<p>Bài giảng chưa tả nét này.</p>")).join(""));
ra.push("<h2>Cách đặc biệt</h2>" + TV.cachDacBiet(la).map((x) => "<h3>" + esc(x.ten) + "</h3><p>" + esc(x.y.join(" ")) + "</p>" + ds(["Tốt cho việc gì: " + x.tot, "Giảm lực: " + (x.giam.join(" ") || "không thấy yếu tố rõ."), "Lưu ý: " + x.luu])).join(""));
ra.push("<h2>Mười hai cung</h2>");
for (const t of ["Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc", "Thiên Di", "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ"]) {
  const i = la.cung.findIndex((c) => c.ten === t), c = la.cung[i];
  ra.push("<h3>Cung " + t + " (" + c.can + " " + c.chi + ")</h3><p><b>Chính tinh:</b> " + esc(ten(c.sao) || "vô chính diệu") + ". <b>Phụ tinh:</b> " + esc(ten(c.phu)) +
    (c.tuan ? ". <b>Tuần</b>" : "") + (c.triet ? ". <b>Triệt</b>" : "") + ". <b>Tràng Sinh:</b> " + esc(c.truongSinh) + ".</p>" +
    TV.nam2h(la, i, true, 25).map((h) => "<h4>" + esc(h.nhan) + "</h4>" + ds(h.y)).join(""));
}
const trang = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Lá số mẫu: toàn bộ lời luận dạng chữ | Mệnh Lý An Thư</title>
<meta name="description" content="Lời luận đầy đủ 12 cung của một lá số mẫu giả định trong app Tử Vi, dạng chữ thuần, không cần JavaScript.">
<style>body{max-width:46rem;margin:0 auto;padding:1rem;font:1rem/1.6 system-ui,sans-serif}h2{margin-top:2rem}</style>
</head>
<body>
<h1>Lá số mẫu: toàn bộ lời luận dạng chữ</h1>
<p>Trang tĩnh xuất từ <a href="./">app Tử Vi</a> cho một lá số giả định. Lá số chỉ là xu hướng để tham khảo; thực tế quan trọng hơn.</p>
${ra.join("\n")}
</body>
</html>
`;
await Deno.writeTextFile(new URL("la-mau.html", goc), trang);
console.log("la-mau.html:", trang.length, "ký tự");
