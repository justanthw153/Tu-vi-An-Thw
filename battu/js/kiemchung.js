// Độ tin cậy: (1) chấm năm/vận theo từng mặt, (2) độ chắc chắn của dụng thần, (3) nhật ký kiểm chứng.
// Phần này chỉ ĐỌC kết quả của laso.js, không thay đổi cách tính dụng thần của bài giảng.
(function () {
  var cs = BT.cs, KEY = 'battu.nhatky.v1';
  function mod(a, n) { return ((a % n) + n) % n; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  // ===== 1. Chấm theo từng mặt =====
  var MAT = [['cv', 'Công việc'], ['tien', 'Tiền bạc'], ['tinh', 'Tình cảm'], ['sk', 'Sức khỏe, an toàn']];
  var TEN_NHOM = ['Tỷ Kiếp', 'Thực Thương', 'Tài', 'Quan Sát', 'Ấn'], TEN_TRU = ['trụ năm', 'trụ tháng', 'trụ ngày', 'trụ giờ'];
  // Bài giảng dạy nhóm thập thần và trụ nào nói về mặt nào; mức nặng nhẹ (0–1) là app tự đặt, chưa kiểm chứng.
  // 0 = không liên quan, 1 = liên quan mạnh nhất.
  var TRONG_SO = {
    //      nhom: [Tỷ Kiếp, Thực Thương, Tài, Quan Sát, Ấn]   tru: [năm, tháng, ngày, giờ]
    cv:   { nhom: [0.2, 0.6, 0.3, 1.0, 0.6], tru: [0.2, 1.0, 0.2, 0.3] },
    tien: { nhom: [0.7, 0.6, 1.0, 0.2, 0.1], tru: [0.2, 0.6, 0.2, 0.3] },
    tinh: { nhom: [0.4, 0.3, 0, 0, 0.1], tru: [0.2, 0.2, 1.0, 0.3] }, // sao vợ/chồng được cộng riêng theo giới tính
    sk:   { nhom: [0.5, 0.5, 0.5, 0.5, 0.5], tru: [0.4, 0.4, 1.0, 0.4] }
  };
  var XAU = { xung: 1, hai: 0.6, pha: 0.5, hinh: 0.6, tuhinh: 0.4 }, TEN_XAU = { xung: 'xung', hai: 'hại', pha: 'phá', hinh: 'hình', tuhinh: 'tự hình' };
  var NGUONG = 0.8;

  function tungMat(ls, s, b, dv) {
    var dh = cs.CAN_HANH[ls.nhatChu], qh = BT.ls.tuongTacVoiLaSo(ls, s, b);
    var khi = [[cs.CAN_HANH[s], 0.8]].concat(cs.TANG_CAN[b].map(function (tc) { return [cs.CAN_HANH[tc[0]], tc[1] * 1.2]; }));
    var sat = BT.lg.satKhiNhuoc(ls, s, b, dv);
    return MAT.map(function (m) {
      var ts = TRONG_SO[m[0]], w = ts.nhom.slice(), theoNhom = [0, 0, 0, 0, 0], ly = [];
      if (m[0] === 'tinh') w[ls.gioiTinh === 'nam' ? 2 : 3] = 1; // nam: Tài là vợ; nữ: Quan Sát là chồng/bạn trai
      khi.forEach(function (k) { var n = mod(k[0] - dh, 5); theoNhom[n] += BT.ls.diemHanh(ls, k[0]) * k[1] * w[n]; });
      theoNhom.forEach(function (v, n) { if (Math.abs(v) >= 0.2) ly.push([v, TEN_NHOM[n] + (v > 0 ? ' có lợi' : ' gây áp lực')]); });
      qh.forEach(function (x) {
        var v = 0, t = '';
        if (x.tang === 'tru') { v = -1.2 * ts.tru[x.b]; t = (x.q.loai === 'phucngam' ? 'phục ngâm ' : 'thiên khắc địa xung ') + TEN_TRU[x.b]; }
        else if (x.tang === 'chi' && XAU[x.q.loai]) { v = -XAU[x.q.loai] * ts.tru[x.b]; t = TEN_XAU[x.q.loai] + ' ' + TEN_TRU[x.b]; }
        else if (x.tang === 'chi' && x.q.loai === 'luchop' && x.b === 2 && m[0] === 'tinh') { v = 0.8; t = 'hợp trụ ngày'; }
        if (v) ly.push([v, t]);
      });
      var diem = ly.reduce(function (a, x) { return a + x[0]; }, 0), muc = diem >= NGUONG ? 1 : (diem <= -NGUONG ? -1 : 0);
      var chieu = m[0] === 'sk' && sat ? -1 : muc; // lý do hiển thị phải cùng chiều với nhãn
      ly = ly.filter(function (x) { return Math.abs(x[0]) >= 0.2 && (!chieu || x[0] * chieu > 0); }).sort(function (x, y) { return Math.abs(y[0]) - Math.abs(x[0]); }).map(function (x) { return x[1]; });
      // Buổi 21: Thất Sát khi thân nhược dễ gặp sự cố, kể cả khi hành của năm có lợi
      if (m[0] === 'sk' && sat) { muc = -1; ly = ['Thất Sát khi thân nhược' + (sat.coAn ? ', có Ấn đỡ' : '')]; }
      return { ma: m[0], ten: m[1], diem: diem, muc: muc, nhan: ['Cần để ý', 'Bình', 'Thuận'][muc + 1], lop: ['r-k', 'r-b', 'r-t'][muc + 1], ly: ly.filter(function (x, i, a) { return a.indexOf(x) === i; }).slice(0, 2) };
    });
  }
  function htmlMat(ls, s, b, dv, gon) {
    return '<div class="kc-mat">' + tungMat(ls, s, b, dv).map(function (x) {
      return '<div class="' + x.lop + '"><small>' + x.ten + '</small><b>' + x.nhan + '</b>' + (gon ? '' : '<em>' + (x.ly.join('; ') || 'ít tác động rõ') + '</em>') + '</div>';
    }).join('') + '</div>' + (gon ? '' : '<p><small class="mota">Mỗi mặt xét thập thần và trụ liên quan theo bài giảng; mức nặng nhẹ do app tự đặt, chưa kiểm chứng. Mức chung và từng mặt có thể khác nhau.</small></p>');
  }
  function canhBao(ls, s, b, dv) { return BT.lg.satKhiNhuoc(ls, s, b, dv) ? ' <span class="pill r-k">Để ý an toàn</span>' : ''; }

  // ===== 2. Độ chắc chắn của dụng thần =====
  // Tăng/giảm nhẹ từng hành 10% rồi tính lại; dụng thần càng ít đổi thì càng chắc.
  function layThu(ls) {
    var dh = cs.CAN_HANH[ls.nhatChu], doi = [];
    for (var h = 0; h < 5; h++) [0.9, 1.1].forEach(function (f) {
      var x = Object.assign({}, ls), diem = ls.nguHanh.diem.slice(), nhom = ls.nhom.slice();
      diem[h] *= f; nhom[mod(h - dh, 5)] *= f;
      var t = diem.reduce(function (a, v) { return a + v; }, 0), tn = nhom.reduce(function (a, v) { return a + v; }, 0);
      x.nguHanh = Object.assign({}, ls.nguHanh, { diem: diem, tong: t, pct: diem.map(function (v) { return v / t * 100; }) });
      x.nhom = nhom.map(function (v) { return v / tn * 100; });
      BT.ls.tinhVuongSuy(x); BT.ls.tinhDungThan(x);
      if (x.dungThan.dung !== ls.dungThan.dung) doi.push(x.dungThan.dung);
    });
    return doi;
  }
  function voiGio(ls, lech) {
    var i = ls.input, d = BT.lich.dateFromJD(BT.lich.jdFromUT(i.y, i.m, i.d, i.h + i.mi / 60 + lech) + 1e-6), h = Math.floor(d.h);
    return BT.ls.lapLaSo(Object.assign({}, i, { y: d.y, m: d.m, d: d.d, h: h, mi: Math.floor((d.h - h) * 60), khongGio: false }));
  }
  function duyNhat(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  function doChac(ls) {
    var doi = layThu(ls), goc = ls.dungThan.dung, kq = { soDoi: doi.length, khac: duyNhat(doi), gio: [] };
    if (ls.input.khongGio) {
      var nhom = {};
      for (var h = 0; h < 12; h++) {
        var l = BT.ls.lapLaSo(Object.assign({}, ls.input, { h: h * 2, mi: 30, khongGio: false }));
        nhom[l.dungThan.dung] = (nhom[l.dungThan.dung] || 0) + 1;
      }
      kq.khongGio = nhom;
    } else [[-2, 'sớm hơn một canh giờ'], [2, 'muộn hơn một canh giờ']].forEach(function (g) {
      var d = voiGio(ls, g[0]).dungThan.dung;
      if (d !== goc) kq.gio.push([g[1], d]);
    });
    kq.muc = kq.soDoi === 0 ? 'Cao' : (kq.soDoi <= 2 ? 'Vừa' : 'Thấp');
    if (kq.khongGio && kq.muc === 'Cao' && Object.keys(kq.khongGio).length > 1) kq.muc = 'Vừa';
    kq.lop = { Cao: 'r-t', 'Vừa': 'r-b', 'Thấp': 'r-k' }[kq.muc];
    return kq;
  }
  function htmlChac(ls) {
    var k = doChac(ls), H = function (x) { return cs.HANH[x]; }, y = [];
    y.push(k.soDoi ? 'Tỷ lệ ngũ hành đang sát ranh giới: chỉ cần lệch nhẹ là dụng thần có thể thành ' + k.khac.map(H).join(' hoặc ') + ' (đổi ' + k.soDoi + '/10 lần thử).'
      : 'Thử tăng giảm nhẹ từng hành, dụng thần vẫn là ' + H(ls.dungThan.dung) + ' trong cả 10 lần.');
    if (k.khongGio) y.push('Chưa rõ giờ sinh. Nếu thử đủ 12 giờ, dụng thần là ' + Object.keys(k.khongGio).sort(function (a, b) { return k.khongGio[b] - k.khongGio[a]; }).map(function (x) { return H(x) + ' (' + k.khongGio[x] + ' giờ)'; }).join(', ') + '.');
    else y.push(k.gio.length ? 'Nếu giờ sinh thật ' + k.gio.map(function (g) { return g[0] + ' thì dụng thần thành ' + H(g[1]); }).join('; ') + '. Bạn nên hỏi lại giờ sinh cho chắc.' : 'Giờ sinh lệch một canh, sớm hay muộn, cũng không đổi dụng thần.');
    if (ls.gioGiap) y.push('Sinh sát lúc chuyển tiết khí (dưới 1 ngày), nên kiểm tra kỹ ngày giờ vì trụ tháng có thể khác.');
    return '<div class="kc-chac"><b>Độ chắc chắn của dụng thần:</b> <span class="pill ' + k.lop + '">' + k.muc + '</span><ul>' + y.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul><small class="mota">Đây là độ ổn định của phép tính, không phải xác suất đúng ngoài đời.</small></div>';
  }

  // ===== 3. Nhật ký kiểm chứng (chỉ lưu trên trình duyệt này) =====
  var KQ = { '1': 'Tốt', '0': 'Bình thường', '-1': 'Xấu' };
  function docHet() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function maLa(ls) { var i = ls.input; return [i.gioiTinh, i.y, i.m, i.d, i.khongGio ? 'x' : i.h + ':' + i.mi].join('|'); }
  function doc(ls) { var a = docHet()[maLa(ls)]; return Array.isArray(a) ? a : []; }
  function ghi(ls, ds) { var x = docHet(); if (ds.length) x[maLa(ls)] = ds; else delete x[maLa(ls)]; try { localStorage.setItem(KEY, JSON.stringify(x)); return true; } catch (e) { return false; } }
  function soSanh(ls, e) {
    var tn = BT.ls.truNam(+e.y), r = tungMat(ls, tn.can, tn.chi, BT.ls.daiVanTaiNam(ls, +e.y)).filter(function (x) { return x.ma === e.mat; })[0];
    return { du: r, chung: BT.lg.danhGiaTru(ls, tn.can, tn.chi).muc, kq: r.muc === +e.kq ? 'khop' : (r.muc * +e.kq === -1 ? 'trai' : 'mo') };
  }
  function vanBan(ls, ds) {
    var i = ls.input, dt = ls.dungThan;
    return ['LÁ SỐ KIỂM CHỨNG', 'Sinh: ' + i.d + '/' + i.m + '/' + i.y + (i.khongGio ? ', không rõ giờ' : ' ' + i.h + ':' + ('0' + i.mi).slice(-2)) + ', ' + (i.gioiTinh === 'nam' ? 'nam' : 'nữ'),
      'Tứ trụ: ' + ls.tru.map(function (t) { return t ? cs.CAN[t.can] + ' ' + cs.CHI[t.chi] : '?'; }).join(' · '),
      ls.vuongSuy.muc + '; dụng ' + cs.HANH[dt.dung] + ', hỷ ' + cs.HANH[dt.hy] + ', kỵ ' + dt.ky.map(function (k) { return cs.HANH[k]; }).join('/') + '; độ chắc chắn: ' + doChac(ls).muc,
      'Năm | Mặt | Thực tế | App dự báo mặt này | App chấm chung | Ghi chú'].concat(ds.map(function (e) {
        var s = soSanh(ls, e); return [e.y, s.du.ten, KQ[e.kq], s.du.nhan, s.chung, e.ghi || ''].join(' | ');
      })).join('\n');
  }
  function veNhatKy(ls, el) {
    var ds = doc(ls).slice().sort(function (a, b) { return a.y - b.y; }), dem = { khop: 0, trai: 0, mo: 0 }, nay = new Date().getFullYear();
    var hang = ds.map(function (e, i) {
      var s = soSanh(ls, e); dem[s.kq]++;
      return '<tr><td>' + (+e.y) + '</td><td>' + s.du.ten + (e.ghi ? '<br><small>' + esc(e.ghi) + '</small>' : '') + '</td><td>' + KQ[e.kq] + '</td><td><span class="pill ' + s.du.lop + '">' + s.du.nhan + '</span></td><td>' + { khop: '✓ Khớp', trai: '✗ Trái ngược', mo: 'Chưa rõ' }[s.kq] + '</td><td><button type="button" class="x" data-nkx="' + i + '" title="Xóa" aria-label="Xóa sự kiện">×</button></td></tr>';
    }).join('');
    el.innerHTML = '<h2>Nhật ký kiểm chứng</h2><p>Ghi lại chuyện đã xảy ra thật để xem app nói đúng tới đâu với lá số này. Hãy ghi cả năm tốt lẫn năm xấu, và ghi theo trí nhớ trước khi xem lại phần dự báo.</p>' +
      '<form class="kc-form"><label>Năm<input type="number" name="y" min="' + ls.input.y + '" max="' + nay + '" required></label>' +
      '<label>Mặt<select name="mat">' + MAT.map(function (m) { return '<option value="' + m[0] + '">' + m[1] + '</option>'; }).join('') + '</select></label>' +
      '<label>Thực tế<select name="kq"><option value="1">Tốt</option><option value="0">Bình thường</option><option value="-1">Xấu</option></select></label>' +
      '<label class="rong">Ghi chú<input type="text" name="ghi" maxlength="120" placeholder="Ví dụ: đổi việc, tai nạn xe"></label><button class="btn" type="submit">Thêm</button></form>' +
      (ds.length ? '<p class="kc-tong"><b>Khớp ' + dem.khop + '</b> · trái ngược ' + dem.trai + ' · chưa rõ ' + dem.mo + ' (trên ' + ds.length + ' sự kiện)</p>' + (ds.length < 10 ? '<p><small class="mota">Còn ít sự kiện nên chưa kết luận được, vì đoán ngẫu nhiên cũng khớp một phần.</small></p>' : '') +
        '<div class="scroll-x"><table class="tbl"><tr><th>Năm</th><th>Mặt</th><th>Thực tế</th><th>App dự báo</th><th>So sánh</th><th></th></tr>' + hang + '</table></div><button type="button" class="btn ghost" data-nkc>Sao chép dữ liệu</button><textarea class="kc-chep" readonly hidden aria-label="Dữ liệu kiểm chứng"></textarea>' : '') +
      '<p><small class="mota">Nhật ký chỉ lưu trên trình duyệt này, không gửi đi đâu. Bản sao chép có ngày giờ sinh nhưng không có tên.</small></p>';
    el.hidden = false;
    el.querySelector('form').onsubmit = function (ev) {
      ev.preventDefault();
      var f = ev.target.elements, y = Math.floor(+f.y.value);
      if (!(y >= ls.input.y && y <= nay)) return;
      ds.push({ y: y, mat: f.mat.value, kq: +f.kq.value, ghi: f.ghi.value.trim() });
      if (!ghi(ls, ds)) { alert('Trình duyệt không cho lưu dữ liệu nên chưa ghi được sự kiện này.'); return; }
      veNhatKy(ls, el);
    };
    el.querySelectorAll('[data-nkx]').forEach(function (b) { b.onclick = function () { ds.splice(+b.dataset.nkx, 1); ghi(ls, ds); veNhatKy(ls, el); }; });
    var c = el.querySelector('[data-nkc]');
    if (c) c.onclick = function () {
      var t = vanBan(ls, ds), hien = function () { var a = el.querySelector('.kc-chep'); a.hidden = false; a.value = t; a.focus(); a.select(); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { c.textContent = '✓ Đã sao chép'; }, hien); else hien();
    };
  }

  BT.kc = { tungMat: tungMat, htmlMat: htmlMat, canhBao: canhBao, doChac: doChac, htmlChac: htmlChac, veNhatKy: veNhatKy, soSanh: soSanh, vanBan: vanBan };
})();
