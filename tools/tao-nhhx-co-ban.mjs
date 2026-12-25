// Tạo js/luan-nhhx-co-ban.js: chỉ giữ mục ngoại hình (nh) và sức khỏe (sk) không đánh dấu Nâng cao,
// đủ cho các thẻ chủ đề ở mức Cơ bản (~140 KB thay vì ~500 KB). Chạy lại mỗi khi js/luan-nhhx.js đổi:
//   deno run -A tools/tao-nhhx-co-ban.mjs
const goc = new URL("../", import.meta.url);
const nguon = await Deno.readTextFile(new URL("js/luan-nhhx.js", goc));
const m = nguon.match(/^  var DS = (\[.*\]);\r?$/m);
if (!m) throw new Error("Không thấy DS trong luan-nhhx.js");
const ds = JSON.parse(m[1]).filter((e) => (e.k === "nh" || e.k === "sk") && !e.n);
const ra = nguon
  .replace(m[0], "  var DS = " + JSON.stringify(ds) + ";")
  .replace(/^\/\/ Ngoại hình, /, "// BẢN RÚT GỌN CHO MỨC CƠ BẢN (sinh bởi tools/tao-nhhx-co-ban.mjs, đừng sửa tay). Ngoại hình, ");
await Deno.writeTextFile(new URL("js/luan-nhhx-co-ban.js", goc), ra);
console.log("Giữ " + ds.length + " mục, " + Math.round(ra.length / 1024) + " KB");
