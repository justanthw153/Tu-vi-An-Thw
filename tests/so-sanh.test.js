// So hai người: mọi cặp lá số đều ra kết quả đủ lớp, có nhãn nguồn, không "undefined", không chữ thầy trong lời.
globalThis.window = globalThis;
for (const f of ["lich", "phutinh", "hanh-sao", "ansao", "vanhan", "bocuc", "luan-menh", "luan-than", "luan-tat", "luan-quan", "luan-tai", "luan-phu", "luan-cung", "luan-hoa", "luan-tonghop", "luan-van", "tong-cung", "luan-nhhx", "chu-de", "so-sanh"]) (0, eval)(await Deno.readTextFile(new URL("../js/" + f + ".js", import.meta.url)));
let dat = 0, hong = 0; const kiem = (t, d) => { if (d) dat++; else { hong++; console.log("HỎNG:", t); } };
const ls = []; for (let y = 1960; y < 2010; y += 3) for (const g of ["nam", "nu"]) ls.push(TV.anLaSo({ duong: { y, m: 4, d: 12, h: 8 }, gioiTinh: g }));
let doi = 0, cung = 0, khac = 0, choi = 0;
for (const a of ls) for (const b of ls.slice(0, 12)) {
  const r = TV.soHai(a, b, "A", "B"), txt = JSON.stringify(r);
  kiem("đủ 3 mục", r.length === 3); kiem("không undefined", !/undefined/.test(txt)); kiem("lời không có chữ thầy", !/thầy/i.test(r.map((g) => g.y.join(" ")).join(" ")));
  const m = r[0].y[1]; if (/Cùng một mẫu/.test(m)) cung++; else if (/Hai mẫu đối nhau/.test(m)) doi++; else khac++;
  if (/lục hại nhau/.test(txt)) choi++;
}
kiem("có đủ ba loại quan hệ mẫu người", cung > 0 && doi > 0 && khac > 0);
console.log("cùng mẫu", cung, "đối nhau", doi, "khác", khac, "chính tinh chỏi", choi);
console.log("Đạt " + dat + ", hỏng " + hong); if (hong) Deno.exit(1);
