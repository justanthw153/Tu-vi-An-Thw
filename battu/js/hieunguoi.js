// (1) Hiểu và dùng người, (2) Sao chép dữ liệu gọn cho AI, (3) Lọc dữ liệu khi xuất/nhập file.
(function () {
  var cs = BT.cs;
  function gz(t) { return t ? cs.CAN[t.can] + ' ' + cs.CHI[t.chi] : '?'; }

  // ===== 1. Hiểu và dùng người =====
  // "thay": ý trong bài giảng, có ghi buổi. Các dòng còn lại là gợi ý app suy ra từ tính chất đó.
  var NHOM = [
    { ten: 'Tỷ Kiếp – tự chủ, ganh đua', thay: 'Có máu cạnh tranh nhưng cũng sẵn sàng giúp, kể cả giúp đối thủ. Kiếp Tài thích nơi có thứ bậc, có phần thưởng cho người đóng góp nhiều (buổi 18).',
      dongLuc: 'được tự quyết và được ghi nhận bằng kết quả rõ ràng', moiTruong: 'nhóm ngang hàng, có thi đua công bằng', giaoViec: 'giao trọn một phần việc, nói rõ kết quả cần đạt, để họ tự chọn cách làm', gopY: 'nói riêng, tôn trọng ý kiến của họ trước rồi mới nêu góc nhìn khác', kietSuc: 'bị kiểm soát từng bước hoặc bị so sánh thiếu công bằng' },
    { ten: 'Thực Thương – ý tưởng, thể hiện', thay: 'Chủ động đề xuất, có rất nhiều ý tưởng, đôi khi hơi chống đối và thích thể hiện. Khi bị yêu cầu sửa, họ sẽ phân tích xem sửa như vậy có hiệu quả không (buổi 16, 19).',
      dongLuc: 'được sáng tạo và thấy sản phẩm của mình có người dùng', moiTruong: 'cởi mở, ít thủ tục, cho phép thử và sai', giaoViec: 'nêu vấn đề cần giải quyết thay vì ra lệnh từng bước; cùng chốt hạn và chọn một ý tưởng để làm tới cùng', gopY: 'giải thích lý do, bàn về sản phẩm chứ không bàn về con người', kietSuc: 'việc lặp lại, luật lệ cứng, ý tưởng bị gạt đi mà không có lý do' },
    { ten: 'Tài – cơ hội, kết quả', thay: 'Luôn kỳ vọng kết quả tăng trưởng, nên câu “sao cũng được” thường chưa phải ý thật. Họ biết người khác cần gì và sẵn sàng trả bao nhiêu (buổi 20).',
      dongLuc: 'mục tiêu đo được và phần thưởng tương xứng', moiTruong: 'gần khách hàng, có số liệu, thấy được tiến triển', giaoViec: 'nói rõ con số, hạn và nguồn lực; hỏi kỹ kỳ vọng thật của họ', gopY: 'dùng số liệu và nêu lợi ích cụ thể của việc thay đổi', kietSuc: 'làm nhiều mà không thấy kết quả, hoặc ôm quá nhiều cơ hội cùng lúc' },
    { ten: 'Quan Sát – trách nhiệm, thử thách', thay: 'Chính Quan có động lực phấn đấu, hợp nơi có xét duyệt thăng tiến. Thất Sát thích thử thách khó, đẩy mình tới giới hạn, và có thể nóng tính (buổi 16, 21).',
      dongLuc: 'trách nhiệm rõ ràng, lộ trình thăng tiến, thử thách xứng tầm', moiTruong: 'có quy định, vai trò và tiêu chuẩn rõ', giaoViec: 'giao quyền đi kèm trách nhiệm, nói rõ tiêu chuẩn và ai là người duyệt', gopY: 'thẳng, đúng việc, có bằng chứng; tránh làm mất mặt trước người khác', kietSuc: 'gánh quá nhiều, luật thay đổi liên tục hoặc trách nhiệm mập mờ' },
    { ten: 'Ấn – học hỏi, kiểm chứng', thay: 'Chính Ấn kiểm tra kỹ từng nguồn thông tin, hợp việc phân tích có hệ thống, có logic (buổi 17).',
      dongLuc: 'được học, được tin tưởng về chuyên môn', moiTruong: 'ổn định, có tài liệu, có người hướng dẫn', giaoViec: 'đưa đủ bối cảnh và tài liệu, cho thời gian tìm hiểu, hẹn ngày ra bản đầu tiên', gopY: 'nhẹ nhàng, có dẫn chứng, cho họ thời gian nghĩ rồi trả lời', kietSuc: 'bị giục khi chưa đủ thông tin, hoặc phải ứng biến liên tục' }
  ];
  var MUC = [['dongLuc', 'Điều thúc đẩy'], ['moiTruong', 'Môi trường hợp'], ['giaoViec', 'Cách giao việc'], ['gopY', 'Cách góp ý'], ['kietSuc', 'Dễ kiệt sức khi']];
  function hoa(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function xepNhom(ls) { return ls.nhom.map(function (v, i) { return [v, i]; }).sort(function (a, b) { return b[0] - a[0]; }); }
  function sucGanh(ls) {
    var m = ls.vuongSuy.muc;
    return m.indexOf('nhược') >= 0 ? 'Sức gánh cần được nâng đỡ: giao ít việc cùng lúc, có người hỗ trợ và có khoảng nghỉ.'
      : (m.indexOf('vượng') >= 0 ? 'Sức gánh dồi dào: cần đủ việc và đủ thử thách, để trống lâu dễ chán.' : 'Sức gánh khá cân bằng: hợp nhịp việc đều, tăng dần theo thời gian.');
  }
  function noiDung(ls) {
    var x = xepNhom(ls), a = NHOM[x[0][1]], b = NHOM[x[1][1]], phu = x[1][0] >= 20 && x[0][0] - x[1][0] < 12;
    var ds = MUC.map(function (m) { return '<li><b>' + m[1] + ':</b> ' + hoa(a[m[0]]) + '.' + (phu && (m[0] === 'dongLuc' || m[0] === 'giaoViec') ? ' Thêm vào đó: ' + b[m[0]] + '.' : '') + '</li>'; }).join('');
    return { chinh: a, phu: phu ? b : null, html: '<p><b>Nét nổi bật:</b> ' + a.ten + (phu ? '; kế đến là ' + b.ten : '') + '.</p>' +
      '<p><b>Theo bài giảng:</b> ' + a.thay + (phu ? ' ' + b.thay : '') + '</p><h4>Gợi ý khi làm việc cùng</h4><ul>' + ds + '<li><b>Sức gánh:</b> ' + sucGanh(ls) + '</li></ul>' +
      '<p><small class="mota">Phần gợi ý là app suy ra từ tính chất thập thần, không phải lời trong bài giảng. Hãy hỏi lại chính người đó. Không dùng lá số để quyết định tuyển, cho nghỉ hay trả lương.</small></p>' };
  }
  function html(ls, coBan) {
    var n = noiDung(ls);
    return coBan ? '<article class="cb-the" id="cb-dung-nguoi"><h3>Hiểu và dùng người</h3><p class="cb-lagi">Cách làm việc, giao việc và góp ý hợp với người này. Xem cho mình cũng được, xem cho đồng đội cũng được.</p>' + n.html + '</article>'
      : '<section class="card" id="dung-nguoi"><h2>Hiểu và dùng người</h2>' + n.html + '</section>';
  }

  // ===== 2. Dữ liệu gọn cho AI (không kèm tên và ngày sinh) =====
  function goiAI(ls) {
    var dt = ls.dungThan, H = function (i) { return cs.HANH[i]; }, nay = new Date().getFullYear(), ad = BT.lg.amDuong(ls), nam = [];
    for (var y = nay; y < nay + 5; y++) {
      var t = BT.ls.truNam(y), dv = BT.ls.daiVanTaiNam(ls, y);
      nam.push(y + ' ' + gz(t) + ': ' + BT.lg.danhGiaTru(ls, t.can, t.chi).muc + ' (' + BT.kc.tungMat(ls, t.can, t.chi, dv).map(function (m) { return m.ten + ' ' + m.nhan; }).join(', ') + ')');
    }
    return ['LÁ SỐ BÁT TỰ (đã tính sẵn, đừng tính lại can chi hay chọn lại dụng thần)',
      'Giới tính: ' + (ls.gioiTinh === 'nam' ? 'nam' : 'nữ'),
      'Tứ trụ năm · tháng · ngày · giờ: ' + ls.tru.map(gz).join(' · ') + (ls.input.khongGio ? ' (không rõ giờ)' : ''),
      'Nhật chủ: ' + cs.CAN[ls.nhatChu] + ' ' + H(cs.CAN_HANH[ls.nhatChu]) + '; ' + ls.vuongSuy.muc + '; ' + ad.loai,
      'Ngũ hành %: ' + ls.nguHanh.pct.map(function (v, i) { return H(i) + ' ' + v.toFixed(0); }).join(', '),
      'Thập thần %: ' + ls.nhom.map(function (v, i) { return cs.NHOM[i] + ' ' + v.toFixed(0); }).join(', '),
      'Dụng thần ' + H(dt.dung) + ', hỷ ' + H(dt.hy) + ', kỵ ' + dt.ky.map(H).join('/') + '; độ chắc chắn ' + BT.kc.doChac(ls).muc,
      'Thần sát: ' + (ls.tru.map(function (t, i) { return t && t.thanSat.length ? ['năm', 'tháng', 'ngày', 'giờ'][i] + ': ' + t.thanSat.map(function (s) { return s.ten; }).join(', ') : ''; }).filter(Boolean).join('; ') || 'không nổi bật'),
      'Đại vận: ' + ls.daiVan.ds.map(function (t) { return t.namBatDau + ' ' + gz(t) + ' ' + BT.lg.danhGiaTru(ls, t.can, t.chi).muc; }).join('; '),
      'Năm tới: ' + nam.join('; '),
      'Cách trả lời: tiếng Việt, dễ hiểu; nói rõ điều gì chắc, điều gì đoán; coi đây là xu hướng để tham khảo.',
      'Hoàn cảnh hiện tại và câu hỏi của tôi: '].join('\n');
  }
  function saoChep(ls, nut) {
    var t = BT.cs.sach(goiAI(ls)), cu = nut.textContent, o = nut.parentNode.parentNode.querySelector('.ai-chep');
    var hien = function () {
      if (!o) { o = document.createElement('textarea'); o.className = 'kc-chep ai-chep'; o.readOnly = true; o.setAttribute('aria-label', 'Dữ liệu cho AI'); nut.parentNode.insertAdjacentElement('afterend', o); }
      o.value = t; o.focus(); o.select();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { nut.textContent = '✓ Đã sao chép'; setTimeout(function () { nut.textContent = cu; }, 2500); }, hien); else hien();
  }

  // ===== 3. Lọc dữ liệu nhập: chỉ nhận đúng trường, đúng kiểu, đúng khoảng =====
  function so(v, a, b) { return typeof v === 'number' && isFinite(v) && v >= a && v <= b; }
  function nguyen(v, a, b) { return so(v, a, b) && Math.floor(v) === v; }
  function locInput(i) {
    if (!i || typeof i !== 'object' || ['nam', 'nu'].indexOf(i.gioiTinh) < 0) return null;
    if (!nguyen(i.y, 1800, 2200) || !nguyen(i.m, 1, 12) || !nguyen(i.d, 1, 31) || !nguyen(i.h, 0, 23) || !nguyen(i.mi, 0, 59) || !so(i.tz, -12, 14)) return null;
    if (i.d > new Date(Date.UTC(i.y, i.m, 0)).getUTCDate()) return null;
    return { ten: typeof i.ten === 'string' ? i.ten.slice(0, 60) : '', gioiTinh: i.gioiTinh, y: i.y, m: i.m, d: i.d, h: i.h, mi: i.mi, tz: i.tz,
      khongGio: i.khongGio === true, gioMatTroi: i.gioMatTroi === true, kinhDo: so(i.kinhDo, -180, 180) ? i.kinhDo : 105.8, tyMuon: i.tyMuon === 'truoc' ? 'truoc' : 'sau', lichNhap: i.lichNhap === 'am' ? 'am' : 'duong' };
  }
  function locNhatKy(nk) {
    var ra = {};
    if (!nk || typeof nk !== 'object') return ra;
    Object.keys(nk).slice(0, 500).forEach(function (k) {
      if (!/^(nam|nu)\|\d{4}\|\d{1,2}\|\d{1,2}\|(x|\d{1,2}:\d{1,2})$/.test(k) || !Array.isArray(nk[k])) return;
      var ds = nk[k].slice(0, 300).filter(function (e) { return e && nguyen(e.y, 1800, 2200) && ['cv', 'tien', 'tinh', 'sk'].indexOf(e.mat) >= 0 && nguyen(e.kq, -1, 1); })
        .map(function (e) { return { y: e.y, mat: e.mat, kq: e.kq, ghi: typeof e.ghi === 'string' ? e.ghi.slice(0, 120) : '' }; });
      if (ds.length) ra[k] = ds;
    });
    return ra;
  }
  function locFile(x) {
    if (!x || x.app !== 'battu-anthu' || !Array.isArray(x.laSo)) return null;
    return { laSo: x.laSo.slice(0, 500).map(locInput).filter(Boolean), nhatKy: locNhatKy(x.nhatKy) };
  }
  function gopNhatKy(cu, moi) {
    var them = 0;
    Object.keys(moi).forEach(function (k) {
      var a = Array.isArray(cu[k]) ? cu[k] : [], co = a.map(function (e) { return JSON.stringify([e.y, e.mat, e.kq, e.ghi]); });
      moi[k].forEach(function (e) { var s = JSON.stringify([e.y, e.mat, e.kq, e.ghi]); if (co.indexOf(s) < 0) { a.push(e); co.push(s); them++; } });
      cu[k] = a;
    });
    return them;
  }

  BT.hn = { html: html, goiAI: goiAI, saoChep: saoChep, locFile: locFile, gopNhatKy: gopNhatKy };
})();
