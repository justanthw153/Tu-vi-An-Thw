// So code với 13 lá ngày sinh giả lập trên chieumenh.vn (2026-11-08).
// Chạy: deno run --allow-read tests/doichieu.js
// Nguồn phụ, không phải chuẩn. Chuẩn là tuvi.cohoc.net (doichieu-cohoc.js).
globalThis.window = globalThis;
await import("../js/lich.js");
await import("../js/phutinh.js");
await import("../js/ansao.js");
const mau = JSON.parse(await Deno.readTextFile(new URL("./mau-chieumenh.json", import.meta.url)));
const CHINH = Object.keys(TV.DO_SANG);
// Bảng Tứ Hóa theo 04 TH-HÓA-03: Lộc, Quyền, Khoa, Kỵ
const TU_HOA = {
  "Giáp":["Liêm Trinh","Phá Quân","Vũ Khúc","Thái Dương"],"Ất":["Thiên Cơ","Thiên Lương","Tử Vi","Thái Âm"],
  "Bính":["Thiên Đồng","Thiên Cơ","Văn Xương","Liêm Trinh"],"Đinh":["Thái Âm","Thiên Đồng","Thiên Cơ","Cự Môn"],
  "Mậu":["Tham Lang","Thái Âm","Hữu Bật","Thiên Cơ"],"Kỷ":["Vũ Khúc","Tham Lang","Thiên Lương","Văn Khúc"],
  "Canh":["Thái Dương","Vũ Khúc","Thái Âm","Thiên Đồng"],"Tân":["Cự Môn","Thái Dương","Văn Khúc","Văn Xương"],
  "Nhâm":["Thiên Lương","Tử Vi","Tả Phù","Vũ Khúc"],"Quý":["Phá Quân","Cự Môn","Thái Âm","Tham Lang"],
};
const HOA = ["Lộc","Quyền","Khoa","Kỵ"];
const lech = {}; let so = 0;
const ghi = (loai, ca, txt) => { (lech[loai] ||= []).push(`${ca}: ${txt}`); };
const ss = (loai, ca, ten, a, b) => { so++; if (a !== b) ghi(loai, ca, `${ten}: code "${a}", trang "${b}"`); };

for (const m of mau) {
  const [d, th, y, h, sex] = m.vao; const ca = `${d}/${th}/${y} ${h}h ${sex}`;
  const l = TV.anLaSo({ duong: { y, m: th, d, h }, gioiTinh: sex });
  const amCode = `${l.amLich.d}/${l.amLich.m}${l.amLich.nhuan ? " nhuận" : ""}/${l.amLich.y}`;
  ss("lịch", ca, "âm lịch", amCode, m.am);
  ss("năm", ca, "can chi năm", `${l.nam.can} ${l.nam.chi}`, m.tuoi);
  ss("năm", ca, "âm dương", l.amDuongGioi.toLowerCase(), m.ad.toLowerCase());
  ss("bản mệnh", ca, "nạp âm", l.banMenh.ten, m.bm);
  ss("cục", ca, "Cục", l.cuc.ten.toLowerCase(), m.cuc.toLowerCase());
  m.o.forEach((o, i) => {
    const [canChi, ds] = o.split(":"); const parts = ds.split(",");
    const c = l.cung[i];
    ss("can cung", ca, `cung ${i}`, `${c.can} ${c.chi}`, canChi);
    ss("tên cung", ca, canChi, c.ten, parts[0]);
    ss("Thân", ca, canChi, c.laThan, parts.includes("THÂN"));
    const trang = parts.filter((p) => CHINH.includes(p.replace(/ \(.*/, ""))).sort().join("; ");
    const code = c.sao.map((s) => `${s.ten} (${s.doSang})`).sort().join("; ");
    ss(/\(/.test(code + trang) ? "chính tinh, độ sáng" : "chính tinh, độ sáng", ca, canChi, code, trang);
    // Tứ Hóa: dấu hóa đứng ngay sau tên sao
    parts.forEach((p, k) => {
      const idx = HOA.indexOf(p);
      if (idx >= 0 && k > 0) {
        const sao = parts[k - 1].replace(/ \(.*/, "");
        ss("Tứ Hóa", ca, `${l.nam.can} hóa ${p}`, TU_HOA[l.nam.can][idx], sao);
      }
    });
  });
  // Kình Đà: chỉ thống kê, app đã chốt cách của thầy
  const tim = (t) => m.o.findIndex((o) => o.split(":")[1].split(",").includes(t));
  const lt = tim("Lộc Tồn"), kinh = tim("Kình Dương"), luc = tim("Lực Sĩ");
  (lech["_kình đà"] ||= []).push(`${l.amDuongGioi}: Kình ${kinh === (lt + 1) % 12 ? "kế Lộc Tồn chiều thuận" : "KHÁC"}; ${kinh === luc ? "cùng Lực Sĩ" : "không cùng Lực Sĩ"}`);
}
console.log(`Số phép so: ${so}, số lá: ${mau.length}`);
for (const k of Object.keys(lech)) { console.log(`\n== ${k} (${lech[k].length})`); lech[k].forEach((x) => console.log("  " + x)); }
