// Kiểm lời luận cung Mệnh: chữ cấm, mã nguồn có thật trong sổ tay, quy tắc Mệnh vô chính diệu, Hóa đúng sao.
// Chạy: deno run --allow-read tests/luan-menh.test.js
globalThis.window = globalThis;
const goc = new URL("../", import.meta.url);
for (const f of ["lich", "phutinh", "ansao", "vanhan", "luan-menh", "luan-than", "luan-tat", "luan-quan", "luan-tai", "luan-phu", "luan-cung", "luan-hoa", "luan-tonghop", "luan-van"]) {
  (0, eval)(await Deno.readTextFile(new URL(`js/${f}.js`, goc)));
}
const TV = globalThis.TV;
let dat = 0, hong = 0;
const kt = (dk, ten) => { if (dk) dat++; else { hong++; console.log("HỎNG:", ten); } };

// 1. Gom mọi câu [lời, mã]
const D = TV.LUAN_MENH_DATA, cau = [];
const gom = (x) => {
  if (Array.isArray(x)) {
    if (x.length === 2 && typeof x[0] === "string" && typeof x[1] === "string") cau.push(x);
    else x.forEach(gom);
  } else if (x && typeof x === "object") Object.values(x).forEach(gom);
  else if (typeof x === "string") cau.push([x, ""]);
};
gom(D);
const DT = TV.LUAN_THAN_DATA;
gom(DT);
const DTA = TV.LUAN_TAT_DATA;
gom(DTA);
const DQ = TV.LUAN_QUAN_DATA;
gom(DQ);
const DTI = TV.LUAN_TAI_DATA;
gom(DTI);
const DP = TV.LUAN_PHU_DATA;
gom(DP);
const DC = TV.LUAN_CUNG_DATA;
gom(DC);
gom(TV.LUAN_CUNG_CHUNG);
const DH = TV.LUAN_HOA_DATA;
gom(DH);
const DTH = TV.LUAN_TONG_DATA, DVA = TV.LUAN_VAN_DATA;
gom(DTH);
gom(DVA);
kt(cau.length > 200, "đủ số câu");
// Tổng hợp và vận hạn: không phán sự việc, không nêu tên bệnh, cơ quan, không phi hóa.
{
  const cV = [];
  const g7 = (x) => { if (Array.isArray(x)) { if (x.length === 2 && typeof x[0] === "string" && typeof x[1] === "string") cV.push(x[0]); else x.forEach(g7); } else if (x && typeof x === "object") Object.values(x).forEach(g7); else if (typeof x === "string") cV.push(x); };
  g7(DTH); g7(DVA);
  const CAM_V = ["phi kỵ", "phi lộc", "phi hóa", "xoay cung", "chia tay", "ly hôn", "lừa đảo", "mất việc", "tai nạn", "tai họa", "đại họa", "kiện tụng", "tháo chạy", "bạn giàu", "bạn nghèo"];
  const YTE_V = ["tim", "gan", "thận", "phổi", "ruột", "máu", "não", "mắt", "dị ứng", "cột sống", "gáy", "mổ"];
  cV.forEach((t) => {
    const th = t.toLowerCase();
    CAM_V.forEach((c) => kt(!th.includes(c), `tổng hợp, vận hạn có "${c}": ${t}`));
    const tu = ` ${th.replace(/[^\p{L} ]+/gu, " ")} `;
    YTE_V.forEach((c) => kt(!tu.includes(` ${c} `), `tổng hợp, vận hạn nêu "${c}": ${t}`));
  });
  // Mọi lá đều xếp được bộ; nhiều năm chạy không lỗi, không còn chỗ trống trong mẫu câu.
  let boThieu = 0, soVan = 0;
  const noiDung = (o) => JSON.stringify(o);
  for (let y = 1950; y < 2020; y += 3) for (let m = 1; m <= 12; m += 1) for (let g = 0; g < 12; g += 2) {
    const la = TV.anLaSo({ am: { y, m, d: 1 + (m * 5 + g) % 28, nhuan: false }, gio: g, gioiTinh: (m + g) % 4 < 2 ? "nam" : "nu" });
    const th = TV.luanTongHop(la);
    if (!th.bo.ten) boThieu++;
    kt(!/\{\w+\}|undefined/.test(noiDung(th)), "tổng hợp còn chỗ trống trong mẫu câu");
    for (const tuoi of [1, 3, 25, 31, 60]) {
      const v = TV.anVan(la.raw, y + tuoi - 1), kq = TV.luanVan(la, v);
      soVan++;
      kt(!/\{\w+\}|undefined/.test(noiDung(kq)), `vận hạn còn chỗ trống, ${y} tuổi ${tuoi}`);
      kt(kq.thang.length === 12 && kq.thang.every((x, i) => x.thang === i + 1), "đủ 12 tháng");
      kt(kq.thang[0].cung === la.cung[v.cungTieuVan].ten, "tháng 1 ở cung tiểu vận");
      if (!v.chuaVaoDaiVan) {
        kt(tuoi >= kq.daiVan.tuTuoi && tuoi <= kq.daiVan.denTuoi, "tuổi nằm trong đại vận");
        kt(kq.saoLuu.every((c) => /VH-/.test(c[1])), "sao lưu có mã");
      }
    }
  }
  kt(boThieu === 0, `có ${boThieu} lá chưa xếp được bộ`);
  kt(soVan > 1000, "đủ số năm thử");
  const lv = TV.anLaSo({ duong: { y: 2002, m: 3, d: 15, h: 15 }, gioiTinh: "nu" });
  const thV = TV.luanTongHop(lv);
  kt(thV.bo.ten === "Âm Dương Lương", "lá ví dụ: bộ Âm Dương Lương");
  kt(thV.thienThoi.ten.includes("Thiếu Dương"), "lá ví dụ: gốc Thiếu Dương");
  const kqV = TV.luanVan(lv, TV.anVan(lv.raw, 2026));
  kt(kqV.daiVan.ten === "Phu Thê" && kqV.daiVan.tuTuoi === 22 && kqV.daiVan.denNam === 2032, "lá ví dụ: đại vận Phu Thê 22 đến 31");
  kt(kqV.tieuVan.ten === "Tử Tức" && kqV.luuNien.ten === "Quan Lộc", "lá ví dụ: tiểu vận Tử Tức, lưu niên Quan Lộc");
}
// Tứ Hóa: không phi hóa, không kết luận giàu nghèo, không phán hôn nhân.
{
  const cH = [];
  const g6 = (x) => { if (Array.isArray(x)) { if (x.length === 2 && typeof x[0] === "string" && typeof x[1] === "string") cH.push(x[0]); else x.forEach(g6); } else if (x && typeof x === "object") Object.values(x).forEach(g6); };
  g6(DH);
  const CAM_H = ["phi kỵ", "phi lộc", "chia tay", "hôn nhân", "bạn giàu", "bạn nghèo", "bị phạt", "kiện", "gaslight"];
  cH.forEach((t) => CAM_H.forEach((c) => kt(!t.toLowerCase().includes(c), `Tứ Hóa có "${c}": ${t}`)));
  Object.entries(DH.CUNG).forEach(([h, o]) => Object.keys(o).forEach((c) => kt(TV.CUNG.includes(c), `Tứ Hóa: tên cung lạ ${c} ở ${h}`)));
}
// Bảy cung còn lại: không có nội dung đã loại, không nêu tên bệnh, cơ quan.
{
  const c7 = [];
  const g5 = (x) => { if (Array.isArray(x)) { if (x.length === 2 && typeof x[0] === "string" && typeof x[1] === "string") c7.push(x[0]); else x.forEach(g5); } else if (x && typeof x === "object") Object.values(x).forEach(g5); else if (typeof x === "string") c7.push(x); };
  g5(DC);
  const CAM7 = ["đánh con", "bạc duyên", "khó có con", "không giữ được", "con gái", "con trai", "ba con", "sát nhân", "mồ côi", "ly hôn", "chia tay", "mộ phần", "cướp", "lừa đảo", "đột quỵ", "phá sản", "nghèo"];
  const YTE = ["tim", "gan", "thận", "phổi", "ruột", "cột sống", "máu", "não", "dị ứng", "phẫu thuật", "mũi"];
  c7.forEach((t) => {
    const th = t.toLowerCase();
    CAM7.forEach((c) => kt(!th.includes(c) || th.includes("không có nghĩa là không có con") , `7 cung có "${c}": ${t}`));
    const tu = ` ${th.replace(/[^\p{L} ]+/gu, " ")} `;
    YTE.forEach((c) => kt(!tu.includes(` ${c} `), `7 cung nêu "${c}": ${t}`));
  });
}
// Cung Phu Thê: không phán tan vỡ, không gán nhãn giới.
{
  const cPhu = [];
  const g4 = (x) => { if (Array.isArray(x)) { if (x.length === 2 && typeof x[0] === "string" && typeof x[1] === "string") cPhu.push(x[0]); else x.forEach(g4); } else if (x && typeof x === "object") Object.values(x).forEach(g4); else if (typeof x === "string") cPhu.push(x); };
  g4(DP);
  const CAM_PHU = ["ly hôn", "ly dị", "chia tay", "hủy hôn", "tan vỡ", "bạo lực", "ngoại tình", "khắc chồng", "khắc vợ", "bạc tình", "bất nhân", "muộn chồng", "muộn vợ", "lỡ duyên", "đánh nhau"];
  cPhu.forEach((t) => CAM_PHU.forEach((c) => kt(!t.toLowerCase().includes(c), `cung Phu có "${c}": ${t}`)));
}
// Cung Tài: không kết luận giàu nghèo khẳng định, không khuyên sản phẩm đầu tư cụ thể.
{
  const cTai = [];
  const g3 = (x) => { if (Array.isArray(x)) { if (x.length === 2 && typeof x[0] === "string" && typeof x[1] === "string") cTai.push(x[0]); else x.forEach(g3); } else if (x && typeof x === "object") Object.values(x).forEach(g3); };
  g3(DTI);
  const CAM_TAI = ["bạn sẽ giàu", "bạn giàu", "bạn nghèo", "số nghèo", "số giàu", "chứng khoán", "bitcoin", "cổ phiếu", "vay nặng lãi", "ăn mày", "phá sản"];
  cTai.forEach((t) => CAM_TAI.forEach((c) => kt(!t.toLowerCase().includes(c), `cung Tài có "${c}": ${t}`)));
}
// Cung Tật: B5 không nêu tên bệnh, cơ quan.
const CAM_YTE = ["tim", "gan", "thận", "phổi", "ruột", "dạ dày", "bao tử", "cột sống", "máu", "não", "dị ứng", "phẫu thuật", "đột quỵ", "tiêu hóa", "miễn dịch", "kinh nguyệt", "mũi", "tiểu đường"];
{
  const cauTat = [];
  const g2 = (x) => { if (Array.isArray(x)) { if (x.length === 2 && typeof x[0] === "string" && typeof x[1] === "string") cauTat.push(x[0]); else x.forEach(g2); } else if (x && typeof x === "object") Object.values(x).forEach(g2); else if (typeof x === "string") cauTat.push(x); };
  g2(DTA);
  cauTat.forEach((t) => { const tu = ` ${t.toLowerCase().replace(/[^\p{L} ]+/gu, " ")} `; CAM_YTE.forEach((c) => kt(!tu.includes(` ${c} `), `cung Tật nêu "${c}": ${t}`)); });
}

// 2. Chữ cấm, so theo từng từ để không vướng chữ khác có cùng mặt chữ
const CAM_TU = ["thầy", "tù", "tội", "chết", "thọ", "yểu", "ế", "bệnh", "ung", "vợ", "chồng", "nam", "nữ", "trai", "gái", "tarot", "workaholic", "delusion"];
const CAM_CUM = ["tính cách của bạn là", "ăn mày", "trầm cảm", "pháp luật", "bạo lực", "tự sát", "tự tử", "ngồi tù", "giảm thọ", "phá sản", "sa đọa", "trả thù", "đại gian"];
for (const [t] of cau) {
  // Tên sao không phải lời phán: Thiên Thọ, Bệnh Phù.
  const thuong = t.toLowerCase().replace(/thiên thọ|bệnh phù|nam phương/g, "");
  const tu = thuong.split(/[^\p{L}]+/u);
  CAM_TU.forEach((c) => kt(!tu.includes(c), `từ cấm "${c}" trong: ${t}`));
  CAM_CUM.forEach((c) => kt(!thuong.includes(c), `cụm cấm "${c}" trong: ${t}`));
}

// 3. Câu tâm linh chỉ ở phần Nâng cao và có "có quan niệm rằng"
const COBAN = [];
Object.values(D.SAO).forEach((s) => COBAN.push(s.la, s.viSao, ...s.ketQua, ...s.nenLam));
COBAN.push(D.VCD.la, D.VCD.viSao, ...D.VCD.ketQua, ...D.VCD.nenLam);
Object.values(DT.CU).forEach((c) => COBAN.push(c.la, ...c.ketQua, ...c.nenLam));
COBAN.push(...DT.VCD.chung, DT.KHAC_TAM_HOP.viSao, ...DT.KHAC_TAM_HOP.nenLam, ...Object.values(DT.HANH_VI));
COBAN.forEach(([t]) => kt(!/tâm linh|có căn/i.test(t), `tâm linh ở Cơ bản: ${t}`));
Object.values(D.SAO).concat(D.VCD).forEach((s) => s.nangCao.forEach(([t]) => {
  if (/tâm linh|có căn/i.test(t)) kt(/có quan niệm rằng/i.test(t), `tâm linh thiếu "có quan niệm rằng": ${t}`);
}));

// 4. Mã nguồn phải có thật trong sổ tay
let soTay = "";
const thuMuc = new URL("../So-tay-quy-tac/", goc);
for await (const f of Deno.readDir(thuMuc)) {
  if (f.name.endsWith(".md")) soTay += await Deno.readTextFile(new URL(f.name, thuMuc));
}
const maCo = new Set();
for (const [, ma] of cau) ma.split(",").map((x) => x.trim()).filter((x) => /^[\p{Lu}\d-]+-\d+$/u.test(x)).forEach((x) => maCo.add(x));
kt(maCo.size > 60, "đủ mã nguồn");
for (const m of maCo) kt(new RegExp(`\\*\\*${m}\\b`, "u").test(soTay), `mã không có trong sổ tay: ${m}`);

// 4b. Nhãn suy ra: câu nào cũng phải còn mã căn cứ; nhãn không được lọt ra chữ người xem đọc;
// danh sách duyệt trong sổ tay phải khớp với dữ liệu hiện tại.
const coSuy = cau.filter(([, ma]) => /\bSUY\b/.test(ma));
// Sang duyệt giữ cả 197 câu (2026-11-25): nhãn đã gỡ; câu suy ra mới (nếu có) vẫn phải có mã.
coSuy.forEach(([t, ma]) => kt(/[\p{Lu}\d]+-\d+/u.test(ma), `câu suy ra thiếu mã căn cứ: ${t}`));
cau.forEach(([t]) => kt(!/\bSUY\b/.test(t), `nhãn lọt vào lời: ${t}`));
const dsDuyet = await Deno.readTextFile(new URL("28-loi-luan-suy-ra.md", thuMuc));
const trongDs = coSuy.filter(([t]) => {
  const k = t.replace(/\{[a-z]+\}/g, "{sao}");
  return dsDuyet.includes(k) || dsDuyet.includes(t);
}).length;
kt(trongDs === coSuy.length, `danh sách duyệt lệch dữ liệu: ${trongDs}/${coSuy.length}, chạy lại tests/xuat-suy-ra.js`);

// 5. Đủ 14 chính tinh, đủ khung bốn phần
const CT = ["Tử Vi", "Thiên Cơ", "Thái Dương", "Vũ Khúc", "Thiên Đồng", "Liêm Trinh", "Thiên Phủ", "Thái Âm", "Tham Lang", "Cự Môn", "Thiên Tướng", "Thiên Lương", "Thất Sát", "Phá Quân"];
CT.forEach((t) => {
  const s = D.SAO[t];
  kt(s && s.la && s.ketQua.length >= 3 && s.viSao && s.nenLam.length >= 2 && s.nangCao.length >= 1 && s.satNhieu, `thiếu phần: ${t}`);
});
kt(Object.values(D.SAO).filter((s) => s.tam).length === 1 && D.SAO["Tham Lang"].tam, "chỉ Tham Lang là bản tạm");

const CT0 = CT;
// 6. Chạy trên nhiều lá: luôn có nội dung, VCD đúng thứ tự cung, không lấy Tài/Quan, Hóa đúng sao
let soVcd = 0, soSao = 0, soHai = 0, hoaKy = 0;
const capGap = new Set(), thanCuGap = new Set();
let soThanSao = 0, soThanVcd = 0, soTatSao = 0, soTatVcd = 0, soQuanSao = 0, soQuanVcd = 0, soTaiSao = 0, soTaiVcd = 0, soPhuSao = 0, soPhuVcd = 0;
const demCach = { tam: 0, song: 0, minh: 0 };
const demCung = Object.fromEntries(Object.keys(DC).map((t) => [t, { sao: 0, vcd: 0 }]));
CT.forEach((t) => kt(DP.SAO[t] && DP.SAO[t].kq.length && DP.SAO[t].nen.length, `cung Phu thiếu sao: ${t}`));
CT.forEach((t) => kt(DTI.SAO[t] && DTI.SAO[t].kq.length && DTI.SAO[t].nen.length, `cung Tài thiếu sao: ${t}`));
CT.forEach((t) => kt(DQ.SAO[t] && DQ.SAO[t].kq.length && DQ.SAO[t].nen.length, `cung Quan thiếu sao: ${t}`));
CT.forEach((t) => kt(DTA.SAO[t] && DTA.SAO[t].ban.length && DTA.SAO[t].nen.length, `cung Tật thiếu sao: ${t}`));
CT0.forEach((t) => kt(DT.HANH_VI[t], `thiếu câu hành vi: ${t}`));
// 7. Đủ khung cho mọi cặp; địa chi trong theoCung phải là cung cặp đó thực sự đóng.
for (const [k, d] of Object.entries(D.CAP)) {
  kt(d.ten && d.la && d.ketQua.length >= 2 && d.viSao && d.nenLam.length >= 2, `cặp thiếu phần: ${k}`);
  k.split("+").forEach((s) => kt(D.SAO[s], `cặp có sao lạ: ${k}`));
}
kt(Object.keys(D.CAP).length === 24, "đủ 24 cặp");
const cungGap = {};
for (let nam = 1950; nam < 2010; nam += 1) {
  for (let t = 1; t <= 12; t += 1) {
    for (let d = 1; d <= 29; d += 1) {
      const la = TV.anLaSo({ am: { y: nam, m: t, d, nhuan: false }, gio: (nam + d) % 12, gioiTinh: "nam" });
      const c = la.cung[la.raw.menh];
      if (c.sao.length === 2) (cungGap[D.khoaCap(c.sao[0].ten, c.sao[1].ten)] ||= new Set()).add(c.chi);
    }
  }
}
kt(Object.keys(cungGap).length === 24, `gặp đủ 24 cặp, thực tế ${Object.keys(cungGap).length}`);
for (const k of Object.keys(cungGap)) kt(D.CAP[k], `an sao có cặp chưa luận: ${k}`);
for (const [k, d] of Object.entries(D.CAP)) {
  Object.keys(d.theoCung || {}).forEach((chi) => kt(cungGap[k] && cungGap[k].has(chi), `cặp ${k} không đóng ở ${chi}`));
}
for (let nam = 1950; nam < 2010; nam += 1) {
  for (let t = 1; t <= 12; t += 1) {
    const la = TV.anLaSo({ am: { y: nam, m: t, d: 1 + (t * 2) % 28, nhuan: false }, gio: t - 1, gioiTinh: t % 2 ? "nam" : "nu" });
    const kq = TV.luanMenh(la, 30), c = la.cung[la.raw.menh];
    if (!c.sao.length) {
      soVcd++;
      kt(kq.vcd && !kq.sao.length, "VCD phải có khối riêng");
      const doc = kq.vcd.doc.map((x) => x[0]);
      kt(doc[0].includes("Thiên Di") && doc[1].includes("Tật Ách"), "VCD: đọc Thiên Di rồi Tật Ách");
      const giap = [la.cung[(la.raw.menh + 11) % 12].ten, la.cung[(la.raw.menh + 1) % 12].ten];
      giap.forEach((g) => kt(doc[2].includes(g), "VCD: đủ hai cung giáp"));
      kt(!doc.join(" ").includes("Tài Bạch") && !doc.join(" ").includes("Quan Lộc"), "VCD: không lấy Tài, Quan");
    } else {
      soSao++;
      kt(kq.sao.length === c.sao.length && !kq.vcd, "đúng số chính tinh");
      if (c.sao.length === 2) {
        soHai++;
        kt(kq.cap && kq.cap.ten, `thiếu luận cặp: ${c.sao.map((s) => s.ten).join(" + ")}`);
        kt(kq.sao.every((s) => s.ghi.length === 0), "câu riêng của lá phải gom về khối cặp");
        const g = kq.cap ? kq.cap.ghi.map((x) => x[0]) : [];
        kt(new Set(g).size === g.length, "khối cặp có câu trùng");
        capGap.add(D.khoaCap(c.sao[0].ten, c.sao[1].ten));
      } else kt(!kq.cap, "lá một sao không có khối cặp");
      const canHoa = TV.TU_HOA[la.raw.can];
      const nhomGhi = kq.cap ? [kq.cap.ghi] : kq.sao.map((s) => s.ghi);
      kq.sao.forEach((s) => {
        const toan = nhomGhi.flat().map((x) => x[0]).join(" ");
        ["Lộc", "Quyền", "Khoa", "Kỵ"].forEach((ten, i) => {
          if (toan.includes(`${s.ten} Hóa ${ten}`)) { kt(canHoa[i] === s.ten, `Hóa ${ten} gán sai cho ${s.ten}`); if (i === 3) hoaKy++; }
        });
      });
    }
    const tat = TV.luanMenh(la, 8);
    kt(tat.ghiChung.some((x) => x[0].includes("Tật Ách")), "lá trẻ em có câu nhắc Tật Ách");
    kt(!TV.luanMenh(la, 30).ghiChung.some((x) => x[0].includes("nhỏ tuổi")), "lá người lớn không có câu nhắc");
    const chu = JSON.stringify(kq);
    kt(!/\{(sao|tt|cap|n|ds)\}/.test(chu), "còn chỗ chưa điền");

    // Cung Thân
    const lt = TV.luanThan(la), iT = la.cung.findIndex((x) => x.laThan), cT = la.cung[iT];
    kt(/^(Mệnh|Tài Bạch|Quan Lộc|Thiên Di|Phu Thê|Phúc Đức)$/.test(lt.ten), `Thân cư sai: ${lt.ten}`);
    kt(lt.ten === cT.ten, "Thân cư khớp tên cung");
    const khac = ["Thiên Di", "Phu Thê", "Phúc Đức"].includes(lt.ten);
    kt(lt.nenLam.some((x) => x[1].includes("THÂN-KHÁC-02")) === khac, `lời khuyên khác tam hợp sai ở Thân cư ${lt.ten}`);
    if (lt.cungMenh) kt(!lt.sao.length && !lt.vcd, "Thân cư Mệnh không luận lại sao");
    else if (cT.sao.length) { kt(lt.sao.length === cT.sao.length && lt.sao.every((s) => s.t && s.t[0]) && !lt.vcd, "sao ở Thân đủ câu hành vi"); soThanSao++; }
    else {
      soThanVcd++;
      kt(lt.vcd && lt.doc.length === 1, "Thân vô chính diệu có khối riêng");
      const dT = lt.doc[0][0];
      [la.cung[(iT + 6) % 12], la.cung[(iT + 11) % 12], la.cung[(iT + 1) % 12]].forEach((g) => kt(dT.includes(g.ten), "Thân VCD đọc đủ xung chiếu, giáp"));
    }
    kt(lt.nangCao.some((x) => x[0].startsWith("Thân chủ của bạn")), `thiếu câu Thân chủ: ${la.thanChu}`);
    kt(!/\{(sao|chi|cach)\}/.test(JSON.stringify(lt)), "Thân còn chỗ chưa điền");
    thanCuGap.add(lt.ten);

    // Tứ Hóa
    const lh = TV.luanTuHoa(la), bonH = TV.TU_HOA[la.raw.can];
    kt(lh.hoa.length === 4, "Tứ Hóa đủ bốn sao");
    lh.hoa.forEach((x, k) => {
      kt(x.sao === bonH[k], "Tứ Hóa đúng sao theo can");
      kt(x.cung, `Tứ Hóa tìm được cung của ${x.sao}`);
      const cx = la.cung.find((q) => q.ten === x.cung);
      kt(cx && [...cx.sao, ...cx.phu].some((s) => s.ten === x.sao), `Tứ Hóa: ${x.sao} thật sự ở cung ${x.cung}`);
      kt(cx && cx.phu.some((s) => s.ten === x.hoa), `Tứ Hóa: dấu ${x.hoa} có trong cung ${x.cung}`);
      kt(x.dong.length >= 2, "Tứ Hóa có nghĩa chung và câu theo cung");
    });
    kt(!/\{(can|sao|hoa|cung|tt|ky|khoa)\}/.test(JSON.stringify(lh)), "Tứ Hóa còn chỗ chưa điền");
    lh.cach.forEach((c) => { if (c[0].startsWith("Cách Tam Hóa")) demCach.tam++; if (c[1] === "TH4-11") demCach.minh++; if (c[1] === "TH4-10") demCach.song++; });

    // Bảy cung còn lại
    for (const ten of Object.keys(DC)) {
      const lc = TV.luanCung(ten, la), cc = la.cung.find((x) => x.ten === ten), ic = la.cung.indexOf(cc);
      kt(lc.ketQua.length >= 1 && lc.nenLam.length >= 1 && lc.viSao.length >= 1, `${ten} đủ khung`);
      kt(!!lc.vcd === !cc.sao.length, `${ten} nhận đúng vô chính diệu`);
      if (lc.vcd) {
        demCung[ten].vcd++;
        const dc = lc.doc[0][0];
        [(ic + 6) % 12, (ic + 11) % 12, (ic + 1) % 12].forEach((k) => kt(dc.includes(la.cung[k].ten), `${ten} VCD đọc đủ cung`));
      } else {
        demCung[ten].sao++;
        cc.sao.forEach((s) => kt(DC[ten].SAO[s.ten] || lc.ketQua.some((x) => x[0].includes(`Sao ${s.ten} ở đây`) && x[0].includes("chưa có trong bài giảng")), `${ten}: sao ${s.ten} phải có câu hoặc ghi chưa có`));
      }
      kt(cc.laThan === lc.ghiDau.some((x) => x[1] === "THAN-07"), `${ten}: câu Thân đúng lá`);
      kt(!/\{(sao|tk|lv|cung|cap|ds|tt|phuc|menh|chi|phat)\}/.test(JSON.stringify(lc)), `${ten} còn chỗ chưa điền`);
      if (ten === "Phúc Đức") kt(lc.nangCao.some((x) => x[0].startsWith("Có quan niệm rằng")), "Phúc Đức: phần tâm linh có quan niệm rằng");
    }

    // Cung Phu Thê
    const lp = TV.luanPhu(la), cP = la.cung.find((x) => x.ten === "Phu Thê");
    kt(lp.ketQua.length >= 1 && lp.nenLam.length >= 1 && lp.viSao.length >= 1, "cung Phu đủ khung");
    kt(!!lp.vcd === !cP.sao.length, "cung Phu nhận đúng vô chính diệu");
    kt(lp.ghiDau.some((x) => x[1].includes("PHU-02")), "cung Phu luôn có câu nhắc đây là kỳ vọng");
    kt(lp.nangCao.some((x) => x[0].startsWith("Điều bạn cần để tin tưởng")), "cung Phu có câu về Tử Tức");
    if (lp.vcd) {
      soPhuVcd++;
      const dp = lp.doc[0][0];
      [(la.cung.indexOf(cP) + 6) % 12, (la.cung.indexOf(cP) + 11) % 12, (la.cung.indexOf(cP) + 1) % 12].forEach((k) => kt(dp.includes(la.cung[k].ten), "Phu VCD đọc đủ cung"));
      kt(lp.viSao[0][0].includes("không phải tính cách hay ngoại hình"), "Phu VCD: sao mượn không tả người kia");
    } else soPhuSao++;
    kt(!/\{(gap|tt|cap|ds|sao|cung)\}/.test(JSON.stringify(lp)), "Phu còn chỗ chưa điền");

    // Cung Tài Bạch
    const lti = TV.luanTai(la), cTi = la.cung.find((x) => x.ten === "Tài Bạch");
    kt(lti.ketQua.length >= 1 && lti.nenLam.length >= 1 && lti.viSao.length >= 1, "cung Tài đủ khung");
    kt(!!lti.vcd === !cTi.sao.length, "cung Tài nhận đúng vô chính diệu");
    kt(cTi.laThan === lti.ghiDau.some((x) => x[1].includes("THANCU-04")), "cung Tài: câu Thân cư đúng lá");
    kt(cTi.sao.length !== 2 || !lti.ketQua.some((x) => x[0].includes("một mình")), "cung Tài: câu một mình không dùng cho hai sao");
    if (lti.vcd) { soTaiVcd++; const dt = lti.doc[0][0]; [(la.cung.indexOf(cTi) + 6) % 12, (la.cung.indexOf(cTi) + 11) % 12, (la.cung.indexOf(cTi) + 1) % 12].forEach((k) => kt(dt.includes(la.cung[k].ten), "Tài VCD đọc đủ cung")); } else soTaiSao++;
    kt(!/\{(gap|tt|cap|ds|sao)\}/.test(JSON.stringify(lti)), "Tài còn chỗ chưa điền");

    // Cung Quan Lộc
    const lq = TV.luanQuan(la), cQ = la.cung.find((x) => x.ten === "Quan Lộc");
    kt(lq.ketQua.length >= 1 && lq.nenLam.length >= 1 && lq.viSao.length >= 1, "cung Quan đủ khung");
    kt(!!lq.vcd === !cQ.sao.length, "cung Quan nhận đúng vô chính diệu");
    kt(lq.la[0].includes("không phải cung duy nhất") || lq.la[0].includes("Đây không phải") || lq.vcd, "cung Quan nhắc không kết luận nghề");
    kt(lq.nenLam.some((x) => x[1].includes("QUAN-01")) , "cung Quan nhắc đọc cùng Mệnh, Tài");
    kt(cQ.laThan === lq.ghiDau.some((x) => x[1].includes("THANCU-04")), "cung Quan: câu Thân cư đúng lá");
    if (lq.vcd) { soQuanVcd++; const dq = lq.doc[0][0]; [(la.cung.indexOf(cQ) + 6) % 12, (la.cung.indexOf(cQ) + 11) % 12, (la.cung.indexOf(cQ) + 1) % 12].forEach((k) => kt(dq.includes(la.cung[k].ten), "Quan VCD đọc đủ cung")); } else soQuanSao++;
    if (lq.ghi.some((x) => x[1].includes("TDG-40"))) kt(["Tý", "Hợi"].includes(cQ.chi) && cQ.sao.some((s) => s.ten === "Thái Dương"), "câu TDG-40 đúng vị trí");
    kt(!/\{(gap|tt|cap|ds)\}/.test(JSON.stringify(lq)), "Quan còn chỗ chưa điền");

    // Cung Tật
    const lta = TV.luanTat(la, 30), cTat = la.cung.find((x) => x.ten === "Tật Ách");
    kt(lta.ketQua.length >= 1 && lta.nenLam.length >= 1 && lta.viSao.length >= 1, "cung Tật đủ khung");
    kt(!!lta.vcd === !cTat.sao.length, "cung Tật nhận đúng vô chính diệu");
    if (lta.vcd) { soTatVcd++; ["Phụ Mẫu"].forEach((g) => kt(lta.doc[0][0].includes(g) || la.cung[(la.cung.indexOf(cTat) + 6) % 12].ten === g && lta.doc[0][0].includes(g), "Tật VCD đọc cung đối diện")); }
    else {
      soTatSao++;
      kt(cTat.sao.length !== 2 || lta.cap, "cung Tật hai sao có tên cặp");
      if (la.cung[la.raw.menh].sao.some((s) => s.ten === "Thiên Lương") && !lta.vcd) kt(lta.ghi.some((x) => x[0].startsWith("Mệnh Thiên Lương")), "Mệnh Thiên Lương có câu về Tật Thiên Phủ");
    }
    kt(TV.luanTat(la, 8).ghiDau.some((x) => x[1] === "MENH-04"), "Tật: lá trẻ em có câu nhắc");
    kt(!TV.luanTat(la, 30).ghiDau.some((x) => x[1] === "MENH-04"), "Tật: lá người lớn không có câu nhắc");
    kt(!/\{(sao|tt|cap|ds)\}/.test(JSON.stringify(lta)), "Tật còn chỗ chưa điền");
  }
}
kt(soVcd > 0 && soSao > 0 && soHai > 0 && hoaKy > 0, `đủ các trường hợp: VCD ${soVcd}, có sao ${soSao}, hai sao ${soHai}, Hóa Kỵ ${hoaKy}`);

kt(thanCuGap.size === 6 && soThanSao > 0 && soThanVcd > 0, `Thân: gặp ${thanCuGap.size}/6 vị trí, có sao ${soThanSao}, VCD ${soThanVcd}`);
console.log(`Cung Thân: ${thanCuGap.size}/6 vị trí, có sao ${soThanSao}, vô chính diệu ${soThanVcd}.`);
console.log(`Cung Tật: có sao ${soTatSao}, vô chính diệu ${soTatVcd}.`);
console.log(`Cung Quan: có sao ${soQuanSao}, vô chính diệu ${soQuanVcd}.`);
console.log(`Cung Tài: có sao ${soTaiSao}, vô chính diệu ${soTaiVcd}.`);
console.log(`Cung Phu: có sao ${soPhuSao}, vô chính diệu ${soPhuVcd}.`);
kt(Object.keys(DC).length === 7, "đủ 7 cung còn lại");
console.log(`Tứ Hóa: Tam Hóa ${demCach.tam}, Song Lộc ${demCach.song}, Minh Lộc ám Lộc ${demCach.minh}.`);
kt(demCach.tam > 0 && demCach.song > 0 && demCach.minh > 0, "gặp đủ các cách của Tứ Hóa");
{
  const lv = TV.anLaSo({ duong: { y: 2002, m: 3, d: 15, h: 15 }, gioiTinh: "nu" });
  const dh = TV.luanTuHoa(lv);
  kt(dh.can === "Nhâm", "lá ví dụ: can Nhâm");
  kt(dh.hoa.map((x) => `${x.sao}@${x.cung}`).join("|") === "Thiên Lương@Mệnh|Tử Vi@Tật Ách|Tả Phù@Phu Thê|Vũ Khúc@Điền Trạch", "lá ví dụ: vị trí Tứ Hóa");
  kt(dh.cach.some((c) => c[0].includes("cung Điền Trạch") && c[0].includes("cung Phu Thê")), "lá ví dụ: gợi ý từ Kỵ sang Khoa");
}
for (const [t, v] of Object.entries(demCung)) {
  kt(v.sao > 0 && v.vcd > 0, `${t} đủ hai trường hợp`);
  console.log(`Cung ${t}: có sao ${v.sao}, vô chính diệu ${v.vcd}.`);
}
{
  const lv = TV.anLaSo({ duong: { y: 2002, m: 3, d: 15, h: 15 }, gioiTinh: "nu" });
  const mong = { "Huynh Đệ": "Ngọ", "Tử Tức": "Thìn", "Nô Bộc": "Tý", "Thiên Di": "Sửu", "Điền Trạch": "Tuất", "Phúc Đức": "Dậu", "Phụ Mẫu": "Thân" };
  for (const [t, chi] of Object.entries(mong)) kt(TV.luanCung(t, lv).chi === chi, `lá ví dụ: ${t} ở ${chi}`);
}
kt(soPhuSao > 0 && soPhuVcd > 0, "cung Phu đủ hai trường hợp");
{
  const lv = TV.anLaSo({ duong: { y: 2002, m: 3, d: 15, h: 15 }, gioiTinh: "nu" });
  const dp = TV.luanPhu(lv), chu = JSON.stringify(dp);
  kt(dp.chi === "Tỵ" && dp.sao[0].ten === "Cự Môn", "lá ví dụ: Phu ở Tỵ, Cự Môn");
  ["TL-14", "TL-16", "CM-08", "ĐC-07", "TH4-06", "PHU-02", "HÃM-02"].forEach((m) => kt(chu.includes(m), `lá ví dụ Phu thiếu quy tắc ${m}`));
}
kt(soTaiSao > 0 && soTaiVcd > 0, "cung Tài đủ hai trường hợp");
{
  const lv = TV.anLaSo({ duong: { y: 2002, m: 3, d: 15, h: 15 }, gioiTinh: "nu" });
  const dt = TV.luanTai(lv), chu = JSON.stringify(dt);
  kt(dt.chi === "Mão" && dt.sao[0].ten === "Thái Âm", "lá ví dụ: Tài ở Mão, Thái Âm");
  ["TA-02", "TA-18", "TA-16", "MÃ-04", "ST-03", "HÃM-02"].forEach((m) => kt(chu.includes(m), `lá ví dụ Tài thiếu quy tắc ${m}`));
}
kt(soQuanSao > 0 && soQuanVcd > 0, "cung Quan đủ hai trường hợp");
{
  const lv = TV.anLaSo({ duong: { y: 2002, m: 3, d: 15, h: 15 }, gioiTinh: "nu" });
  const dq = TV.luanQuan(lv), chu = JSON.stringify(dq);
  kt(dq.chi === "Hợi" && dq.sao[0].ten === "Thái Dương", "lá ví dụ: Quan ở Hợi, Thái Dương");
  ["TDG-04", "TDG-40", "TDG-43", "TDG-19", "THANCU-04", "VS-05", "LH-02", "HÃM-02"].forEach((m) => kt(chu.includes(m), `lá ví dụ Quan thiếu quy tắc ${m}`));
}
kt(soTatSao > 0 && soTatVcd > 0, "cung Tật đủ hai trường hợp");
// Lá ví dụ Sang đưa: nữ, 15/03/2002, 15h05.
{
  const lv = TV.anLaSo({ duong: { y: 2002, m: 3, d: 15, h: 15 }, gioiTinh: "nu" });
  const dv = TV.luanTat(lv, 25), chu = JSON.stringify(dv);
  kt(lv.menh === "Mùi" && dv.chi === "Dần" && dv.cap === "Tử Phủ", "lá ví dụ: Mệnh Mùi, Tật Dần, Tử Phủ");
  ["TP-07", "ĐS-02", "ĐC-07", "TH4-07", "LT-27", "TẬT-04", "TL-14", "VS-02", "PT-PB-01", "BT-09", "TẮC-01"].forEach((m) => kt(chu.includes(m), `lá ví dụ thiếu quy tắc ${m}`));
  ["Văn Xương", "Thiên Y", "Thiên Sứ"].forEach((s) => kt(dv.nangCao.some((x) => x[0].includes(s)), `lá ví dụ phải ghi chưa có: ${s}`));
}
console.log(`Lá thử: VCD ${soVcd}, có sao ${soSao}, trong đó hai sao ${soHai}, Hóa Kỵ riêng ${hoaKy}. Câu: ${cau.length}. Mã: ${maCo.size}.`);
console.log(`Đạt ${dat}, hỏng ${hong}`);
if (hong) Deno.exit(1);
