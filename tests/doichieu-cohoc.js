// So code với 13 lá ngày sinh giả trên tuvi.cohoc.net, kiểu "Phổ biến" (2026-11-08). Trang này là CHUẨN (Sang chốt).
// Chạy: deno run --allow-read tests/doichieu-cohoc.js
// Lỗi nhập tay trong bm đã chuẩn hóa: trang in "LỘ BÀN THỔ", code dùng "Lộ Bàng Thổ".
globalThis.window = globalThis;
await import("../js/lich.js");
await import("../js/phutinh.js");
await import("../js/ansao.js");
const mau = JSON.parse(await Deno.readTextFile(new URL("./mau-cohoc.json", import.meta.url)));
const n = (s) => String(s).normalize("NFC").toLowerCase().replace(/ð/g, "đ");
const TU_HOA = {
  "Giáp":["Liêm Trinh","Phá Quân","Vũ Khúc","Thái Dương"],"Ất":["Thiên Cơ","Thiên Lương","Tử Vi","Thái Âm"],
  "Bính":["Thiên Đồng","Thiên Cơ","Văn Xương","Liêm Trinh"],"Đinh":["Thái Âm","Thiên Đồng","Thiên Cơ","Cự Môn"],
  "Mậu":["Tham Lang","Thái Âm","Hữu Bật","Thiên Cơ"],"Kỷ":["Vũ Khúc","Tham Lang","Thiên Lương","Văn Khúc"],
  "Canh":["Thái Dương","Vũ Khúc","Thái Âm","Thiên Đồng"],"Tân":["Cự Môn","Thái Dương","Văn Khúc","Văn Xương"],
  "Nhâm":["Thiên Lương","Tử Vi","Tả Phù","Vũ Khúc"],"Quý":["Phá Quân","Cự Môn","Thái Âm","Tham Lang"],
};
const HOA = ["hóa lộc","hóa quyền","hóa khoa","hóa kỵ"];
const CHI = TV.CHI;
const lech = []; let so = 0;
const ss = (ca, ten, a, b) => { so++; if (n(a) !== n(b)) lech.push(`${ca} | ${ten}: code "${a}", trang "${b}"`); };
const phuHop = new Set();

for (const m of mau) {
  const [d, th, y, h, nam] = m.c; const ca = `${d}/${th}/${y} ${h}h ${nam ? "nam" : "nữ"}`;
  const l = TV.anLaSo({ duong: { y, m: th, d, h }, gioiTinh: nam ? "nam" : "nu" });
  ss(ca, "âm lịch", `${l.amLich.d}/${l.amLich.m}/${l.nam.can} ${l.nam.chi}`, m.am.replace("Tị", "Tỵ"));
  ss(ca, "âm dương", l.amDuongGioi, m.ad);
  ss(ca, "bản mệnh", l.banMenh.ten, m.bm);
  ss(ca, "Cục", l.cuc.ten, m.cuc);
  const duongThuan = (nam === 1) === (l.nam.amDuong === "Dương");
  const iMenh = CHI.indexOf(l.menh);
  m.s.forEach((o, i) => {
    const [dau, ct, pt, ph] = o.split("|");
    const [canChi, tenRaw] = dau.split(":");
    const c = l.cung[i];
    ss(ca, "can cung", `${c.can} ${c.chi}`, canChi);
    ss(ca, "tên cung", c.ten, tenRaw.replace("*", ""));
    ss(ca, "Thân " + canChi, c.laThan, tenRaw.endsWith("*"));
    const trang = ct ? ct.split("+").map(n).sort().join("; ") : "";
    const code = c.sao.map((s) => n(`${s.ten}(${s.doSang})`)).sort().join("; ");
    ss(ca, "chính tinh " + canChi, code, trang);
    c.sao.forEach((s) => phuHop.add(`${s.ten}@${c.chi}`));
    // Tứ Hóa: sao hóa phải nằm cùng cung với dấu hóa
    (pt ? pt.split("+") : []).map((p) => n(p.replace(/\(.*/, ""))).forEach((p) => {
      const k = HOA.indexOf(p); if (k < 0) return;
      const sao = n(TU_HOA[l.nam.can][k]);
      const trongCung = [...(ct ? ct.split("+") : []), ...pt.split("+")].map((x) => n(x.replace(/\(.*/, "")));
      ss(ca, `Tứ Hóa ${l.nam.can} ${p} ở ${canChi}`, trongCung.includes(sao), true);
    });
    // Quy tắc cho bước sau: đại vận (số trên ô) và tiểu hạn
    const [soDv, tieuHan] = ph.split(",");
    const buoc = ((i - iMenh + 12) % 12);
    const dv = l.cuc.so + 10 * (duongThuan ? buoc : (12 - buoc) % 12);
    ss(ca, "đại vận " + canChi, dv, +soDv);
    const chiNam = CHI.indexOf(l.nam.chi);
    const khoi = { 0:10, 4:10, 8:10, 5:7, 9:7, 1:7, 2:4, 6:4, 10:4, 11:1, 3:1, 7:1 }[chiNam];
    const lechCung = nam ? (i - khoi + 12) % 12 : (khoi - i + 12) % 12;
    ss(ca, "tiểu hạn " + canChi, CHI[(chiNam + lechCung) % 12], tieuHan.replace("Tí", "Tý").replace("Tị", "Tỵ"));
  });
  // Kình Đà theo trang: luôn hai bên Lộc Tồn theo chiều thuận, không theo vòng Bác Sĩ
  const tim = (t) => m.s.findIndex((o) => o.split("|")[2].split("+").some((p) => p.replace(/\(.*/, "") === t));
  const lt = tim("Lộc tồn");
  ss(ca, "Kình = Lộc Tồn + 1", tim("Kình dương"), (lt + 1) % 12);
  ss(ca, "Đà = Lộc Tồn - 1", tim("Đà la"), (lt + 11) % 12);
}
// 4 lá nhập ngày âm, nam, giờ Dần, tháng 3/1996, phủ nốt 4 vị trí Tử Vi còn thiếu
const BON = {
  3: "Thân:Thất sát(M) Dậu:Thiên đồng(H) Tuất:Vũ khúc(M) Hợi:Thái dương(H) Tý:Phá quân(M) Sửu:Thiên cơ(Đ) Dần:Tử vi(M)+Thiên phủ(M) Mão:Thái âm(H) Thìn:Tham lang(V) Tỵ:Cự môn(H) Ngọ:Liêm trinh(V)+Thiên tướng(V) Mùi:Thiên lương(Đ)",
  4: "Dậu:Liêm trinh(H)+Phá quân(H) Hợi:Thiên phủ(Đ) Tý:Thiên đồng(V)+Thái âm(V) Sửu:Vũ khúc(M)+Tham lang(M) Dần:Thái dương(V)+Cự môn(V) Mão:Thiên tướng(H) Thìn:Thiên cơ(M)+Thiên lương(M) Tỵ:Tử vi(M)+Thất sát(V)",
  6: "Tuất:Thiên đồng(H) Hợi:Vũ khúc(H)+Phá quân(H) Tý:Thái dương(H) Sửu:Thiên phủ(B) Dần:Thiên cơ(H)+Thái âm(H) Mão:Tử vi(B)+Tham lang(H) Thìn:Cự môn(H) Tỵ:Thiên tướng(Đ) Ngọ:Thiên lương(M) Mùi:Liêm trinh(Đ)+Thất sát(Đ)",
  10: "Dậu:Thiên phủ(B) Tuất:Thái âm(M) Hợi:Liêm trinh(H)+Tham lang(H) Tý:Cự môn(V) Sửu:Thiên tướng(Đ) Dần:Thiên đồng(M)+Thiên lương(V) Mão:Vũ khúc(Đ)+Thất sát(H) Thìn:Thái dương(V) Ngọ:Thiên cơ(Đ) Mùi:Tử vi(Đ)+Phá quân(V)",
};
for (const d of Object.keys(BON)) {
  const l = TV.anLaSo({ am: { y: 1996, m: 3, d: +d }, gio: 2, gioiTinh: "nam" });
  const ca = `âm ${d}/3/1996`;
  ss(ca, "Cục", l.cuc.ten, "Mộc tam cục");
  const trang = {};
  BON[d].split(" ").length; // chuỗi có dấu cách trong tên sao, tách theo tên chi
  for (const m of BON[d].matchAll(/(Tý|Sửu|Dần|Mão|Thìn|Tỵ|Ngọ|Mùi|Thân|Dậu|Tuất|Hợi):([^:]+?)(?= (?:Tý|Sửu|Dần|Mão|Thìn|Tỵ|Ngọ|Mùi|Thân|Dậu|Tuất|Hợi):|$)/g)) trang[m[1]] = m[2];
  l.cung.forEach((c) => {
    const code = c.sao.map((s) => n(`${s.ten}(${s.doSang})`)).sort().join("; ");
    ss(ca, "chính tinh " + c.chi, code, (trang[c.chi] || "").split("+").filter(Boolean).map(n).sort().join("; "));
    c.sao.forEach((s) => phuHop.add(`${s.ten}@${c.chi}`));
  });
}
console.log(`Số lá: ${mau.length + 4}; số phép so: ${so}; lệch: ${lech.length}`);
lech.slice(0, 40).forEach((x) => console.log("  " + x));
console.log(`Độ sáng đã phủ: ${phuHop.size}/168 ô sao × cung`);
if (lech.length) Deno.exit(1);
