// Hỏi nhanh và bố cục trang. Chạy: deno run -A tests/hoi-nhanh.test.js
globalThis.window = globalThis;
const goc_ = new URL("../", import.meta.url);
const doc = (p) => Deno.readTextFile(new URL(p, goc_));
const html = await doc("index.html");
for (const m of html.matchAll(/<script src="(js\/[^"?]+)/g)) if (!/giaodien/.test(m[1])) (0, eval)(await doc(m[1]));
(0, eval)(await doc("js/luan-nhhx-co-ban.js"));
let dat = 0, hong = 0;
const kiem = (ten, ok) => { if (ok) dat++; else { hong++; console.log("HỎNG:", ten); } };
const dau = (s) => html.indexOf(s);
kiem("bàn sao đứng trước khối chủ đề", dau('id="sec-laso"') > 0 && dau('id="sec-laso"') < dau('id="sec-chude"'));
kiem("miễn trừ chỉ một lần", html.split("không phải sự thật đã định").length === 2);
kiem("có lời mở đầu", html.includes("Mệnh do ngã lập"));
kiem("lý thuyết năm lớp nằm trong Tra cứu, đóng sẵn", dau("Cách xem một cung") > dau('id="tra-cuu-khoi"') && !/<details[^>]*nam-lop[^>]*open/.test(html));
kiem("hết tên cũ", !/Hồ sơ nhanh 30 giây|Tóm tắt nhanh|Đọc nhanh/.test(html));

let mat = 0, tong = 0;
let sach = true, du = true, gon = true, nho = true, mon = true, n = 0;
const muc = new Set();
for (let i = 0; i < 400; i++) {
  const y = 1950 + (i * 7) % 68, la = TV.anLaSo({ duong: { y, m: 1 + (i * 5) % 12, d: 1 + (i * 11) % 28, h: (i * 13) % 24 }, gioiTinh: i % 2 ? "nam" : "nu" }); n++;
  const h = TV.hoiNhanh(la, false, 2026);
  if (h.map((m) => m.id).join() !== "thoi-gian,tinh-duyen,suc-khoe,nha-cua,phuc-duc,gia-dinh") du = false;
  for (const m of h) for (const c of m.cot || [m]) { if (!c.dong.length || c.dong.length > 4) gon = false; for (const d of c.dong) { if (!d.chu.trim()) du = false; muc.add(d.chu); } }
  const moi = Object.values(TV.boSungThe(la, false, 2026)).join("");
  const boc = (x) => x.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  for (const m of h) { if (m.ghi && !moi.includes(boc(m.ghi))) mat++; for (const c of m.cot || [m]) for (const d of c.dong) { tong++; if (!moi.includes(boc(d.chu)) || (d.sao && !moi.includes(boc(d.sao)))) mat++; } }
  const tuoi = 2026 - la.amLich.y + 1, t = h[1];
  if (tuoi < 18 && t.dong.length !== 1) nho = false;
  if (tuoi >= 18) for (const x of t.dong[0].chu.match(/\b20\d\d\b/g) || []) if (+x < 2026 || +x > 2037) mon = false;
  if (i % 3 === 0 && /undefined|NaN|\[object|\bthầy\b|nghèo|\bgiàu\b|ly hôn|ly dị|\bchết\b/i.test(Object.values(TV.boSungThe(la, i % 2 === 0, 2026)).join(""))) sach = false;
}
kiem("đủ sáu chủ đề, dòng nào cũng có lời", du);
kiem("mỗi mục tối đa bốn dòng", gon);
kiem("lời sạch trên lá thật", sach);
kiem("không dòng nào của Hỏi nhanh bị mất khi chuyển chỗ (" + tong + " dòng, mất " + mat + ")", mat === 0 && tong > 0);
kiem("trang không còn khối Hỏi nhanh riêng", !html.includes('id="hoi-nhanh"'));
kiem("dưới 18 tuổi không nêu thời điểm cưới", nho);
kiem("năm tình duyên trong 12 năm tới", mon);
kiem("lời đổi theo lá số (" + muc.size + " câu khác nhau)", muc.size > 500);
console.log(`Đạt ${dat}, hỏng ${hong} (${n} lá số)`);
Deno.exit(hong ? 1 : 0);
