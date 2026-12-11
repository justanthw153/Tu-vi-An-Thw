// Xuất các câu lời luận gắn nhãn suy ra thành danh sách để Sang duyệt.
// Chạy: deno run --allow-read --allow-write tests/xuat-suy-ra.js
globalThis.window = globalThis;
const goc = new URL("../", import.meta.url);
for (const f of ["lich", "phutinh", "ansao", "vanhan", "luan-menh", "luan-than", "luan-tat", "luan-quan", "luan-tai", "luan-phu", "luan-cung", "luan-hoa", "luan-tonghop", "luan-van"]) {
  (0, eval)(await Deno.readTextFile(new URL(`js/${f}.js`, goc)));
}
const D = globalThis.TV.LUAN_MENH_DATA;
const TEN_MUC = { la: "Là gì", ketQua: "Kết quả", viSao: "Vì sao", nenLam: "Nên làm", han: "Khi hãm", satNhieu: "Nhiều sát tinh", phu: "Phụ tinh đi cùng", theoCung: "Theo cung", nangCao: "Nâng cao", sat: "Sát tinh", khong: "Sao Không", tamKhong: "Đắc Tam Không", than: "Thân" };

function gom(x, muc, ra) {
  if (Array.isArray(x)) {
    if (x.length === 2 && typeof x[0] === "string" && typeof x[1] === "string") {
      if (/\bSUY\b/.test(x[1])) ra.push({ muc, t: x[0], ma: x[1].replace(/,?\s*SUY\b/, "") });
    } else x.forEach((y) => gom(y, muc, ra));
  } else if (x && typeof x === "object") {
    for (const [k, v] of Object.entries(x)) gom(v, TEN_MUC[k] || (muc || k), ra);
  }
}

const nhom = [];
for (const [ten, d] of Object.entries(D.SAO)) nhom.push(["Chính tinh", ten, d]);
nhom.push(["Chính tinh", "Mệnh vô chính diệu", D.VCD]);
for (const [k, d] of Object.entries(D.CAP)) nhom.push(["Cặp sao", `${d.ten} (${k.replace("+", " + ")})`, d]);

const DT = globalThis.TV.LUAN_THAN_DATA;
for (const [ten, d] of Object.entries(DT.CU)) nhom.push(["Cung Thân", `Thân cư ${ten}`, d]);
<<<<<<< HEAD
=======
nhom.push(["Cung Thân", "Sao ở cung Thân", DT.HANH_VI]);// Xuất các câu lời luận gắn nhãn suy ra thành danh sách để Sang duyệt.
// Chạy: deno run --allow-read --allow-write tests/xuat-suy-ra.js
globalThis.window = globalThis;
const goc = new URL("../", import.meta.url);
for (const f of ["lich", "phutinh", "ansao", "vanhan", "luan-menh", "luan-than", "luan-tat", "luan-quan", "luan-tai", "luan-phu", "luan-cung", "luan-hoa", "luan-tonghop", "luan-van"]) {
  (0, eval)(await Deno.readTextFile(new URL(`js/${f}.js`, goc)));
}
const D = globalThis.TV.LUAN_MENH_DATA;
const TEN_MUC = { la: "Là gì", ketQua: "Kết quả", viSao: "Vì sao", nenLam: "Nên làm", han: "Khi hãm", satNhieu: "Nhiều sát tinh", phu: "Phụ tinh đi cùng", theoCung: "Theo cung", nangCao: "Nâng cao", sat: "Sát tinh", khong: "Sao Không", tamKhong: "Đắc Tam Không", than: "Thân" };

function gom(x, muc, ra) {
  if (Array.isArray(x)) {
    if (x.length === 2 && typeof x[0] === "string" && typeof x[1] === "string") {
      if (/\bSUY\b/.test(x[1])) ra.push({ muc, t: x[0], ma: x[1].replace(/,?\s*SUY\b/, "") });
    } else x.forEach((y) => gom(y, muc, ra));
  } else if (x && typeof x === "object") {
    for (const [k, v] of Object.entries(x)) gom(v, TEN_MUC[k] || (muc || k), ra);
  }
}

const nhom = [];
for (const [ten, d] of Object.entries(D.SAO)) nhom.push(["Chính tinh", ten, d]);
nhom.push(["Chính tinh", "Mệnh vô chính diệu", D.VCD]);
for (const [k, d] of Object.entries(D.CAP)) nhom.push(["Cặp sao", `${d.ten} (${k.replace("+", " + ")})`, d]);

const DT = globalThis.TV.LUAN_THAN_DATA;
for (const [ten, d] of Object.entries(DT.CU)) nhom.push(["Cung Thân", `Thân cư ${ten}`, d]);
>>>>>>> 484dd8a63c86710d763622e267b0d2e3d50ce549
nhom.push(["Cung Thân", "Sao ở cung Thân", DT.HANH_VI]);

const DTA = globalThis.TV.LUAN_TAT_DATA;
for (const [ten, d] of Object.entries(DTA.SAO)) nhom.push(["Cung Tật Ách", `${ten} ở cung Tật`, d]);
nhom.push(["Cung Tật Ách", "Câu chung và sao phụ", { CHUNG: DTA.CHUNG, PHU: DTA.PHU, VCD: DTA.VCD }]);

const DQ = globalThis.TV.LUAN_QUAN_DATA;
for (const [ten, d] of Object.entries(DQ.SAO)) nhom.push(["Cung Quan Lộc", `${ten} ở cung Quan`, d]);
nhom.push(["Cung Quan Lộc", "Sao phụ và vòng Trường Sinh", { PHU: DQ.PHU, TS: DQ.TS }]);

const DTI = globalThis.TV.LUAN_TAI_DATA;
for (const [ten, d] of Object.entries(DTI.SAO)) nhom.push(["Cung Tài Bạch", `${ten} ở cung Tài`, d]);
nhom.push(["Cung Tài Bạch", "Câu chung và trường hợp khác", { CHUNG: DTI.CHUNG, GIAP_KK: DTI.GIAP_KK, VCD: DTI.VCD }]);

const DP = globalThis.TV.LUAN_PHU_DATA;
for (const [ten, d] of Object.entries(DP.SAO)) nhom.push(["Cung Phu Thê", `${ten} ở cung Phu Thê`, d]);
nhom.push(["Cung Phu Thê", "Câu chung và trường hợp khác", { CHUNG: DP.CHUNG, CAP_PHU: DP.CAP_PHU, PHU: DP.PHU, VCD: DP.VCD }]);

const DC = globalThis.TV.LUAN_CUNG_DATA;
const loaiCung = Object.keys(DC).map((t) => `Cung ${t}`);
for (const [ten, d] of Object.entries(DC)) nhom.push([`Cung ${ten}`, `Cung ${ten}`, d]);
nhom.push(["Câu chung của 7 cung", "Câu chung", globalThis.TV.LUAN_CUNG_CHUNG]);
nhom.push(["Tứ Hóa", "Tứ Hóa", globalThis.TV.LUAN_HOA_DATA]);
nhom.push(["Tổng hợp lá số", "Tổng hợp lá số", globalThis.TV.LUAN_TONG_DATA]);
nhom.push(["Vận hạn", "Vận hạn", globalThis.TV.LUAN_VAN_DATA]);

let tong = 0, than = "";
for (const loai of ["Chính tinh", "Cặp sao", "Cung Thân", "Cung Tật Ách", "Cung Quan Lộc", "Cung Tài Bạch", "Cung Phu Thê", ...loaiCung, "Câu chung của 7 cung", "Tứ Hóa", "Tổng hợp lá số", "Vận hạn"]) {
  than += `\n## ${loai}\n`;
  for (const [l, ten, d] of nhom) {
    if (l !== loai) continue;
    const ra = [];
    gom(d, "", ra);
    if (!ra.length) continue;
    than += `\n### ${ten}\n\n| Mục | Câu | Rút ra từ | Duyệt |\n|---|---|---|---|\n`;
    ra.forEach((c) => { tong++; than += `| ${c.muc} | ${c.t} | ${c.ma} | [ ] |\n`; });
  }
}

const dau = `# 28 — Câu trong lời luận có nhãn \`[Mình suy ra]\`

> File này tạo tự động từ \`TuVi-App/js/luan-menh.js\` bằng \`tests/xuat-suy-ra.js\`. Muốn sửa câu thì sửa trong file đó rồi chạy lại.
> Sang chốt (2026-11-09): giữ các câu này trong app và ghi nhãn nội bộ để duyệt. Người xem không thấy nhãn.
> Sang duyệt 2026-11-25: **giữ cả 197 câu** của đợt đầu; nhãn đã gỡ khỏi app. Danh sách dưới đây chỉ còn câu suy ra mới thêm sau ngày đó.

Vì sao có nhãn: sổ tay thường chỉ nêu vấn đề hoặc nêu riêng từng sao. Câu ở đây là cách làm do người soạn rút ra, hoặc ý của từng sao được ghép sang cặp sao, sổ tay không nói thẳng. Cột "Rút ra từ" là quy tắc làm căn cứ.

Cách duyệt: đánh dấu \`[x]\` nếu giữ, hoặc ghi sửa, bỏ ngay ở ô đó. Câu đã duyệt sẽ được gỡ nhãn.

Tổng: **${tong} câu**.
`;
await Deno.writeTextFile(new URL("So-tay-quy-tac/28-loi-luan-suy-ra.md", new URL("../", goc)), dau + than);
console.log(`Đã xuất ${tong} câu.`);
<<<<<<< HEAD
=======


const DTA = globalThis.TV.LUAN_TAT_DATA;
for (const [ten, d] of Object.entries(DTA.SAO)) nhom.push(["Cung Tật Ách", `${ten} ở cung Tật`, d]);
nhom.push(["Cung Tật Ách", "Câu chung và sao phụ", { CHUNG: DTA.CHUNG, PHU: DTA.PHU, VCD: DTA.VCD }]);

const DQ = globalThis.TV.LUAN_QUAN_DATA;
for (const [ten, d] of Object.entries(DQ.SAO)) nhom.push(["Cung Quan Lộc", `${ten} ở cung Quan`, d]);
nhom.push(["Cung Quan Lộc", "Sao phụ và vòng Trường Sinh", { PHU: DQ.PHU, TS: DQ.TS }]);

const DTI = globalThis.TV.LUAN_TAI_DATA;
for (const [ten, d] of Object.entries(DTI.SAO)) nhom.push(["Cung Tài Bạch", `${ten} ở cung Tài`, d]);
nhom.push(["Cung Tài Bạch", "Câu chung và trường hợp khác", { CHUNG: DTI.CHUNG, GIAP_KK: DTI.GIAP_KK, VCD: DTI.VCD }]);

const DP = globalThis.TV.LUAN_PHU_DATA;
for (const [ten, d] of Object.entries(DP.SAO)) nhom.push(["Cung Phu Thê", `${ten} ở cung Phu Thê`, d]);
nhom.push(["Cung Phu Thê", "Câu chung và trường hợp khác", { CHUNG: DP.CHUNG, CAP_PHU: DP.CAP_PHU, PHU: DP.PHU, VCD: DP.VCD }]);

const DC = globalThis.TV.LUAN_CUNG_DATA;
const loaiCung = Object.keys(DC).map((t) => `Cung ${t}`);
for (const [ten, d] of Object.entries(DC)) nhom.push([`Cung ${ten}`, `Cung ${ten}`, d]);
nhom.push(["Câu chung của 7 cung", "Câu chung", globalThis.TV.LUAN_CUNG_CHUNG]);
nhom.push(["Tứ Hóa", "Tứ Hóa", globalThis.TV.LUAN_HOA_DATA]);
nhom.push(["Tổng hợp lá số", "Tổng hợp lá số", globalThis.TV.LUAN_TONG_DATA]);
nhom.push(["Vận hạn", "Vận hạn", globalThis.TV.LUAN_VAN_DATA]);

let tong = 0, than = "";
for (const loai of ["Chính tinh", "Cặp sao", "Cung Thân", "Cung Tật Ách", "Cung Quan Lộc", "Cung Tài Bạch", "Cung Phu Thê", ...loaiCung, "Câu chung của 7 cung", "Tứ Hóa", "Tổng hợp lá số", "Vận hạn"]) {
  than += `\n## ${loai}\n`;
  for (const [l, ten, d] of nhom) {
    if (l !== loai) continue;
    const ra = [];
    gom(d, "", ra);
    if (!ra.length) continue;
    than += `\n### ${ten}\n\n| Mục | Câu | Rút ra từ | Duyệt |\n|---|---|---|---|\n`;
    ra.forEach((c) => { tong++; than += `| ${c.muc} | ${c.t} | ${c.ma} | [ ] |\n`; });
  }
}

const dau = `# 28 — Câu trong lời luận có nhãn \`[Mình suy ra]\`

> File này tạo tự động từ \`TuVi-App/js/luan-menh.js\` bằng \`tests/xuat-suy-ra.js\`. Muốn sửa câu thì sửa trong file đó rồi chạy lại.
> Sang chốt (2026-11-09): giữ các câu này trong app và ghi nhãn nội bộ để duyệt. Người xem không thấy nhãn.
> Sang duyệt 2026-11-25: **giữ cả 197 câu** của đợt đầu; nhãn đã gỡ khỏi app. Danh sách dưới đây chỉ còn câu suy ra mới thêm sau ngày đó.

Vì sao có nhãn: sổ tay thường chỉ nêu vấn đề hoặc nêu riêng từng sao. Câu ở đây là cách làm do người soạn rút ra, hoặc ý của từng sao được ghép sang cặp sao, sổ tay không nói thẳng. Cột "Rút ra từ" là quy tắc làm căn cứ.

Cách duyệt: đánh dấu \`[x]\` nếu giữ, hoặc ghi sửa, bỏ ngay ở ô đó. Câu đã duyệt sẽ được gỡ nhãn.

Tổng: **${tong} câu**.
`;
await Deno.writeTextFile(new URL("So-tay-quy-tac/28-loi-luan-suy-ra.md", new URL("../", goc)), dau + than);
console.log(`Đã xuất ${tong} câu.`);
>>>>>>> 484dd8a63c86710d763622e267b0d2e3d50ce549
