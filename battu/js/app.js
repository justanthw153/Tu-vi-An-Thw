// Giao diện ứng dụng
(function () {
  var cs = BT.cs, lg = BT.lg, $ = function (id) { return document.getElementById(id); };
  var VI_TRI = ['Năm', 'Tháng', 'Ngày', 'Giờ'];
  var hienTai = null;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  // Danh sách lá số dùng chung với Tử Vi và Hợp Tham (shared/store.js).
  function luuDS() { return MLStore.ds().map(function (x) { return { id: x.id, input: MLStore.sangBatTu(x) }; }); }
  function ghiDS(ds) { MLStore.ghi(ds.map(function (e) { var x = MLStore.tuBatTu(e.input); if (e.id && String(e.id).indexOf('|') < 0) x.id = e.id; return x; })); }

  // Xuất / nhập: để không mất lá số khi xóa dữ liệu trình duyệt hoặc đổi máy
  var KEY_NK = 'battu.nhatky.v1';
  function idLa(i) { return i.ten + '|' + i.y + i.m + i.d + i.h + i.mi; }
  function docNK() { try { return JSON.parse(localStorage.getItem(KEY_NK) || '{}') || {}; } catch (e) { return {}; } }
  function baoDS(t) { $('ds-msg').textContent = t; $('ds-msg').hidden = !t; }
  function xuatFile() {
    var ds = luuDS(), nk = docNK();
    if (!ds.length && !Object.keys(nk).length) { baoDS('Chưa có lá số hay nhật ký nào để xuất.'); return; }
    var b = new Blob([JSON.stringify({ app: 'battu-anthu', phienBan: 1, laSo: ds.map(function (x) { return x.input; }), nhatKy: nk }, null, 1)], { type: 'application/json' });
    var a = document.createElement('a'), n = new Date();
    a.href = URL.createObjectURL(b); a.download = 'battu-anthu-' + n.getFullYear() + '-' + ('0' + (n.getMonth() + 1)).slice(-2) + '-' + ('0' + n.getDate()).slice(-2) + '.json';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
    baoDS('Đã xuất ' + ds.length + ' lá số. File có tên và ngày sinh, nên giữ riêng.');
  }
  function nhapFile(f) {
    if (!f) return;
    if (f.size > 2000000) { baoDS('File quá lớn, không giống file của app này.'); return; }
    f.text().then(function (t) {
      var x = null; try { x = BT.hn.locFile(JSON.parse(t)); } catch (e) { }
      if (!x) { baoDS('File này không phải file xuất từ app Bát Tự An Thư.'); return; }
      var ds = luuDS(), co = ds.map(function (d) { return idLa(d.input); }), them = 0, thua = 0;
      x.laSo.forEach(function (i) { var id = idLa(i); if (co.indexOf(id) >= 0) return; if (ds.length >= 50) { thua++; return; } ds.push({ id: id, input: i }); co.push(id); them++; });
      var nk = docNK(), suKien = BT.hn.gopNhatKy(nk, x.nhatKy);
      try { ghiDS(ds); localStorage.setItem(KEY_NK, JSON.stringify(nk)); } catch (e) { baoDS('Trình duyệt không cho lưu nên chưa nhập được.'); return; }
      veDS(); if (hienTai) BT.kc.veNhatKy(hienTai, $('nhat-ky'));
      baoDS('Đã thêm ' + them + ' lá số và ' + suKien + ' sự kiện nhật ký. Lá đã có thì giữ nguyên.' + (thua ? ' Bỏ qua ' + thua + ' lá vì danh sách chỉ chứa 50.' : ''));
    }, function () { baoDS('Không đọc được file.'); });
  }

  // Đổi ngày âm sang dương; null nếu ngày âm đó không có (tháng nhuận, ngày 30 của tháng thiếu).
  function amSangDuong(d, m, y, nhuan, tz) {
    if (!(d >= 1 && d <= 30 && m >= 1 && m <= 12)) return null;
    var s = BT.lich.lunar2Solar(d, m, y, nhuan ? 1 : 0, tz);
    if (!s) return null;
    var kt = BT.lich.solar2Lunar(s.d, s.m, s.y, tz);
    return kt.d === d && kt.m === m ? s : null;
  }

  function docForm() {
    var lich = document.querySelector('input[name=lich]:checked').value;
    var d = +$('f-ngay').value, m = +$('f-thang').value, y = +$('f-nam').value;
    var tz = +$('f-tz').value;
    if (lich === 'am') {
      var s = amSangDuong(d, m, y, $('f-nhuan').checked, tz);
      if (!s) { alert('Ngày âm lịch này không có thật (kiểm tra ngày và tháng nhuận).'); return null; }
      d = s.d; m = s.m; y = s.y;
    }
    return {
      ten: $('f-ten').value.trim().slice(0, 60), gioiTinh: document.querySelector('input[name=gt]:checked').value,
      y: y, m: m, d: d, h: +$('f-gio').value, mi: +$('f-phut').value, tz: tz,
      khongGio: $('f-khonggio').checked, gioMatTroi: $('f-gmt').checked, kinhDo: +$('f-kinhdo').value || 105.8,
      tyMuon: $('f-tymuon').value, lichNhap: lich
    };
  }
  function ganForm(inp) {
    $('f-ten').value = inp.ten || '';
    document.querySelector('input[name=gt][value=' + inp.gioiTinh + ']').checked = true;
    document.querySelector('input[name=lich][value=duong]').checked = true;
    $('f-ngay').value = inp.d; $('f-thang').value = inp.m; $('f-nam').value = inp.y;
    $('f-gio').value = inp.h; $('f-phut').value = inp.mi; $('f-tz').value = inp.tz;
    $('f-khonggio').checked = !!inp.khongGio; $('f-gmt').checked = !!inp.gioMatTroi;
    $('f-kinhdo').value = inp.kinhDo || 105.8; $('f-tymuon').value = inp.tyMuon || 'sau';
    capNhatLich();
  }

  function fmtJD(jd, tz) {
    var d = BT.lich.dateFromJD(jd + tz / 24);
    var hh = Math.floor(d.h), mm = Math.floor((d.h - hh) * 60);
    return d.d + '/' + d.m + '/' + d.y + ' ' + (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
  }

  function veBangTuTru(ls) {
    var T = ls.tru;
    var cols = [3, 2, 1, 0]; // Giờ Ngày Tháng Năm (đọc từ phải sang trái như lá số truyền thống)
    var row = function (lbl, f, cls) {
      return '<tr class="' + (cls || '') + '"><th>' + lbl + '</th>' + cols.map(function (i) { return '<td>' + (T[i] ? f(T[i], i) : '—') + '</td>'; }).join('') + '</tr>';
    };
    var h = '<table class="bazi"><thead><tr><th></th>' + cols.map(function (i) { return '<th>' + VI_TRI[i] + '</th>'; }).join('') + '</tr></thead><tbody>';
    h += row('Thập thần', function (t, i) { return i === 2 ? '<b>Nhật chủ</b>' : cs.THAP_THAN[t.thapThanCan]; }, 'tt');
    h += row('Thiên can', function (t) { var hh = cs.HANH_KEY[cs.CAN_HANH[t.can]]; return '<div class="glyph g-' + hh + '"><span class="han">' + cs.CAN_HAN[t.can] + '</span>' + cs.CAN[t.can] + '<small>' + cs.amDuong(t.can) + ' ' + cs.HANH[cs.CAN_HANH[t.can]] + '</small></div>'; }, 'big');
    h += row('Địa chi', function (t) { var hh = cs.HANH_KEY[cs.CHI_HANH[t.chi]]; return '<div class="glyph g-' + hh + '"><span class="han">' + cs.CHI_HAN[t.chi] + '</span>' + cs.CHI[t.chi] + '<small>' + cs.CON_GIAP[t.chi] + ' · ' + cs.HANH[cs.CHI_HANH[t.chi]] + '</small></div>'; }, 'big');
    h += row('Tàng can', function (t) { return t.tangCan.map(function (tc) { return '<div class="tc"><span class="hanh h-' + cs.HANH_KEY[cs.CAN_HANH[tc.can]] + '">' + cs.CAN[tc.can] + '</span> <small>' + cs.THAP_THAN[tc.thapThan] + '</small></div>'; }).join(''); });
    h += row('Nạp âm', function (t) { return '<small>' + t.napAm + '</small>'; });
    h += row('Trường sinh', function (t) { return '<small>' + cs.TRUONG_SINH[t.truongSinh] + '</small>'; });
    h += row('Tự tọa', function (t) { return '<small>' + cs.TRUONG_SINH[t.tuToa] + '</small>'; });
    h += row('Thần sát', function (t) { return t.thanSat.map(function (s) { return '<span class="ts ' + (BT.tt.saoTot.indexOf(s.ten) >= 0 ? 'tot' : 'xau') + '">' + s.ten + '</span>'; }).join(''); }, 'ts-row');
    h += '</tbody></table>';
    return h + veThauCan(ls);
  }

  function veThauCan(ls) {
    var k = BT.ls.thauCan(ls), ten = ['Năm', 'Tháng', 'Ngày', 'Giờ'];
    var tru = function (v) { return typeof v === 'number' ? ten[v] : v; };
    var can = k.can.map(function (x) {
      return '<li><b>' + cs.CAN[x.can] + '</b> (can ' + tru(x.viTri).toLowerCase() + '): ' + (x.goc.length ? 'có gốc ở ' + x.goc.map(function (g) {
        return cs.CHI[g.chi] + ' (' + ['gốc mạnh', 'gốc vừa', 'gốc yếu'][g.muc] + (g.xung ? ', chi đang bị xung' : '') + ')';
      }).join(', ') : 'không có gốc') + '.</li>';
    }).join('');
    var chi = k.chi.filter(function (x) { return x.can.length; }).map(function (x) {
      return '<li><b>' + cs.CHI[x.chi] + '</b> thấu can ' + x.can.map(function (c) { return cs.CAN[c]; }).filter(function (c, i, a) { return a.indexOf(c) === i; }).join(', ') + (x.xung ? ' (chi đang bị xung, lực giảm)' : '') + '.</li>';
    }).join('');
    return '<details class="thau-can"><summary>Thấu can, thông gốc</summary><p>Can là ngọn, chi là gốc: can có gốc thì đứng vững, chi thấu can thì sức lộ ra ngoài.</p><ul>' + can + '</ul>' +
      (chi ? '<ul>' + chi + '</ul>' : '<p>Không chi nào thấu can.</p>') + '<p><small>Mới xét lục xung; hợp hóa, hình cũng có thể làm mất gốc.</small></p></details>';
  }

  function thongTin(ls) {
    var inp = ls.input, al = ls.amLich;
    return '<div class="info">' +
      '<div><b>' + esc(ls.ten || 'Lá số') + '</b> · ' + (ls.gioiTinh === 'nam' ? 'Nam' : 'Nữ') + ' · ' + (ls.daiVan.thuan ? (ls.gioiTinh === 'nam' ? 'Dương nam' : 'Âm nữ') : (ls.gioiTinh === 'nam' ? 'Âm nam' : 'Dương nữ')) + '</div>' +
      '<div>Dương lịch: ' + inp.d + '/' + inp.m + '/' + inp.y + (inp.khongGio ? ' (không rõ giờ)' : ' ' + String(inp.h).padStart(2, '0') + ':' + String(inp.mi).padStart(2, '0')) + ' (GMT' + (inp.tz >= 0 ? '+' : '') + inp.tz + ')</div>' +
      '<div>Âm lịch: ' + al.d + '/' + al.m + (al.leap ? ' (nhuận)' : '') + '/' + al.y + ' – năm ' + cs.CAN[ls.tru[0].can] + ' ' + cs.CHI[ls.tru[0].chi] + ' (' + ls.tru[0].napAm + ')</div>' +
      '<div>Tiết: ' + ls.tiet.truoc.ten + ' (' + fmtJD(ls.tiet.truoc.jd, ls.tz) + ') → ' + ls.tiet.sau.ten + ' (' + fmtJD(ls.tiet.sau.jd, ls.tz) + ')</div>' +
      (ls.ghiChuGio ? '<div>' + ls.ghiChuGio + '</div>' : '') +
      (ls.gioGiap ? '<div class="warn">⚠ Sinh sát thời điểm giao tiết (dưới 1 ngày) – trụ tháng/năm có thể thay đổi nếu giờ sinh lệch; hãy kiểm tra kỹ giờ sinh.</div>' : '') +
      (inp.khongGio ? '<div class="warn">⚠ Không có giờ sinh: lá số chỉ có 3 trụ (Tam trụ), phần luận về con cái – hậu vận – nội tâm bị hạn chế.</div>' : '') +
      '</div>';
  }

  // Tóm tắt nhanh một lá số (dùng cho người thứ hai trong phần hợp – khắc)
  function tomTat(ls) {
    var d = ls.nhatChu, dt = ls.dungThan, h = function (x) { return '<span class="hanh h-' + cs.HANH_KEY[x] + '">' + cs.HANH[x] + '</span>'; };
    var cc = lg.xacDinhCachCuc(ls).ten;
    return '<div class="tq-grid">' +
      '<div><b>Nhật chủ</b><div class="big">' + h(cs.CAN_HANH[d]).replace(cs.HANH[cs.CAN_HANH[d]], cs.CAN[d] + ' ' + cs.HANH[cs.CAN_HANH[d]]) + '</div><small>' + BT.tt.can[d].hinhTuong + '</small></div>' +
      '<div><b>Vượng suy</b><div class="big">' + ls.vuongSuy.muc + '</div><small>' + (ls.vuongSuy.dacLenh ? 'Đắc lệnh' : 'Thất lệnh') + '</small></div>' +
      '<div><b>Cấu trúc</b><div class="big">' + cc + '</div></div>' +
      '<div><b>Dụng / Hỷ thần</b><div class="big">' + h(dt.dung) + ' · ' + h(dt.hy) + '</div><small>Kỵ: ' + dt.ky.map(h).join(', ') + '</small></div></div>';
  }

  // Cơ bản / Nâng cao: dùng chung một lá số; mặc định Cơ bản, nhớ lựa chọn của người xem
  var KEY_CHEDO = 'battu.chedo';
  function laCoBan() { try { return localStorage.getItem(KEY_CHEDO) !== 'nangcao'; } catch (e) { return true; } }
  function datCheDo(co) {
    $('cb-co').classList.toggle('on', co); $('cb-nc').classList.toggle('on', !co);
    $('cb-view').hidden = !co; $('ket-qua').hidden = co;
    $('toc').closest('.card').hidden = co;
    // Kết quả hợp – khắc hiển thị ở cả hai bản
    var hk = $('hop-khac');
    if (hk) { if (co) $('cb-view').insertBefore(hk, $('cb-view').firstChild); else $('la-so').insertAdjacentElement('afterend', hk); }
  }
  // Cảnh báo giờ sinh ở đầu kết quả, hiện ở cả Cơ bản và Nâng cao.
  function veCanhGio(i) {
    var o = $('cb-gio'), ds = TV.hopBan.canhBaoGio({ y: i.y, m: i.m, d: i.d, h: i.h, mi: i.mi, cx: true, kd: +i.kinhDo || 0, kg: !!i.khongGio }, 'Lá số này');
    o.hidden = !ds.length;
    o.textContent = '';
    ds.forEach(function (x) { var p = document.createElement('p'); p.textContent = '⚠ ' + x.chu; o.appendChild(p); });
  }
  function hienThi(ls) {
    hienTai = ls;
    MLStore.datDang(MLStore.tuBatTu(ls.input));
    veCanhGio(ls.input);
    var inp = ls.input, info = thongTin(ls);
    $('ket-qua').innerHTML = '<section class="card" id="la-so"><div class="ls-head"><h2>Lá số Bát Tự</h2><div class="acts"><button class="btn ghost" id="b-luu">Lưu lá số</button><button class="btn ghost" id="b-in">In / PDF</button><button class="btn ghost" id="b-ai">Sao chép cho AI</button></div></div>' + info + '<div class="scroll-x">' + veBangTuTru(ls) + '</div></section>' + cs.sach(lg.tatCa(ls));
    $('toc').innerHTML = [['la-so', 'Lá số'], ['tong-quan', 'Tổng quan'], ['nhat-chu', 'Nhật chủ'], ['ngu-hanh', 'Ngũ hành'], ['dung-than', 'Dụng thần'], ['thap-than', 'Thập thần'], ['cach-cuc', 'Cấu trúc'], ['tu-tru', 'Tương tác'], ['than-sat', 'Thần sát'], ['hon-nhan', 'Hôn nhân'], ['su-nghiep', 'Sự nghiệp'], ['dung-nguoi', 'Hiểu và dùng người'], ['suc-khoe', 'Sức khỏe'], ['dai-van', 'Đại vận'], ['luu-nien', 'Lưu niên'], ['nhat-ky', 'Nhật ký kiểm chứng']]
      .map(function (x) { return '<a href="#' + x[0] + '">' + x[1] + '</a>'; }).join('');
    $('toc').hidden = false;
    // Đại vận đang chạy
    var nay = new Date().getFullYear(), idx = 0;
    ls.daiVan.ds.forEach(function (t, i) { if (nay >= t.namBatDau) idx = i; });
    if (nay < ls.daiVan.ds[0].namBatDau) idx = 0;
    chonDaiVan(idx);
    $('b-luu').onclick = function () {
      var ds = luuDS(), id = inp.ten + '|' + inp.y + inp.m + inp.d + inp.h + inp.mi;
      ds = ds.filter(function (x) { return x.id !== id; });
      ds.unshift({ id: id, input: inp });
      ghiDS(ds.slice(0, 50)); veDS();
    };
    $('b-ai').onclick = function () { BT.hn.saoChep(ls, this); };
    $('b-in').onclick = function () { document.querySelectorAll('details').forEach(function (d) { d.open = true; }); window.print(); };
    document.querySelectorAll('.dv-cell').forEach(function (b) { b.onclick = function () { chonDaiVan(+b.dataset.dv); }; });
    $('ln-xem').onclick = function () { xemNam(+$('ln-nam').value); };
    ganBangLN();
    $('cb-view').innerHTML = cs.sach(BT.cb.html(ls));
    BT.kc.veNhatKy(ls, $('nhat-ky'));
    $('cb-bar').hidden = false;
    var co = laCoBan();
    datCheDo(co);
    (co ? $('cb-bar') : $('la-so')).scrollIntoView({ behavior: 'smooth' });
  }
  function chonDaiVan(i) {
    document.querySelectorAll('.dv-cell').forEach(function (b) { b.classList.toggle('sel', +b.dataset.dv === i); });
    $('dv-chitiet').innerHTML = cs.sach(lg.chiTietDaiVan(hienTai, i));
  }
  function xemNam(y) {
    if (!y) return;
    $('ln-nam').value = y;
    $('ln-chitiet').innerHTML = cs.sach(lg.luuNien(hienTai, y));
    $('ln-bang').innerHTML = cs.sach(lg.bangLuuNien(hienTai, y - 1));
    ganBangLN();
  }
  function ganBangLN() {
    document.querySelectorAll('.ln-row').forEach(function (r) { r.onclick = function () { xemNam(+r.dataset.y); $('ln-chitiet').scrollIntoView({ behavior: 'smooth' }); }; });
  }

  function veDS() {
    var ds = luuDS();
    $('ds-luu').innerHTML = ds.length ? ds.map(function (x, i) {
      var t = x.input;
      return '<li><button class="lnk" data-i="' + i + '">' + esc(t.ten || 'Không tên') + ' <small>' + (+t.d) + '/' + (+t.m) + '/' + (+t.y) + ' · ' + (t.gioiTinh === 'nam' ? 'Nam' : 'Nữ') + '</small></button><button class="x" data-x="' + i + '" title="Xóa">×</button></li>';
    }).join('') : '<li class="empty">Chưa có lá số nào được lưu.</li>';
    document.querySelectorAll('#ds-luu .lnk').forEach(function (b) { b.onclick = function () { var inp = luuDS()[+b.dataset.i].input; ganForm(inp); hienThi(BT.ls.lapLaSo(inp)); }; });
    document.querySelectorAll('#ds-luu .x').forEach(function (b) { b.onclick = function () { var d = luuDS(); d.splice(+b.dataset.x, 1); ghiDS(d); veDS(); }; });
    $('h-chon').innerHTML = '<option value="">— Nhập mới bên dưới —</option>' + ds.map(function (x, i) {
      var t = x.input; return '<option value="' + i + '">' + esc(t.ten || 'Không tên') + ' (' + (+t.d) + '/' + (+t.m) + '/' + (+t.y) + ')</option>';
    }).join('');
  }

  // ===== Hợp – khắc =====
  function docFormB() {
    var d = +$('h-ngay').value, m = +$('h-thang').value, y = +$('h-nam').value, tz = +$('f-tz').value;
    if (document.querySelector('input[name=hlich]:checked').value === 'am') {
      var s = amSangDuong(d, m, y, $('h-nhuan').checked, tz);
      if (!s) { alert('Ngày âm lịch của người thứ hai không có thật.'); return null; }
      d = s.d; m = s.m; y = s.y;
    }
    return {
      ten: $('h-ten').value.trim().slice(0, 60), gioiTinh: document.querySelector('input[name=hgt]:checked').value,
      y: y, m: m, d: d, h: +$('h-gio').value, mi: +$('h-phut').value, tz: tz,
      khongGio: $('h-khonggio').checked, tyMuon: $('f-tymuon').value
    };
  }
  function ganFormB(inp) {
    $('h-ten').value = inp.ten || '';
    document.querySelector('input[name=hgt][value=' + inp.gioiTinh + ']').checked = true;
    document.querySelector('input[name=hlich][value=duong]').checked = true;
    $('h-ngay').value = inp.d; $('h-thang').value = inp.m; $('h-nam').value = inp.y;
    $('h-gio').value = inp.h; $('h-phut').value = inp.mi; $('h-khonggio').checked = !!inp.khongGio;
    capNhatLich();
  }
  function xemHopKhac(e) {
    e.preventDefault();
    var msg = function (t) { $('h-msg').textContent = t; $('h-msg').hidden = !t; };
    if (!hienTai) { msg('⚠ Chưa có người thứ nhất: hãy nhập ô "Thông tin sinh" ở trên và bấm "Lập lá số & luận giải" trước, rồi mới bấm Xem hợp – khắc.'); $('form').scrollIntoView({ behavior: 'smooth' }); return; }
    var trong = ['h-ngay', 'h-thang', 'h-nam'].filter(function (id) { return !$(id).value; });
    if (!$('h-khonggio').checked && (!$('h-gio').value || $('h-phut').value === '')) trong.push('giờ');
    if (trong.length) { msg('⚠ Vui lòng nhập đủ ngày, tháng, năm sinh' + (trong.indexOf('giờ') >= 0 ? ' và giờ phút (hoặc tích "Không rõ giờ sinh")' : '') + ' của người thứ hai.'); return; }
    var inp = docFormB(); // chọn từ danh sách đã điền sẵn vào form
    if (!inp) return;
    if (inp.y < 1900 || inp.y > 2100 || inp.d < 1 || inp.d > 31 || inp.m < 1 || inp.m > 12) { msg('⚠ Ngày tháng năm chưa hợp lệ (năm trong khoảng 1900–2100).'); return; }
    var loiB = cs.loiNgay(inp.d, inp.m, inp.y);
    if (loiB) { msg('⚠ Người thứ hai: ' + loiB); return; }
    msg('');
    try {
      var B = BT.ls.lapLaSo(inp), old = $('hop-khac');
      if (old) old.remove();
      $('la-so').insertAdjacentHTML('afterend', cs.sach(BT.hh.html(hienTai, B, $('h-loai').value)));
      datCheDo(!$('cb-view').hidden);
      var tenB = esc(B.ten || 'Người thứ hai');
      $('hop-khac').querySelector('.hk-toc').insertAdjacentHTML('afterend',
        '<details class="hk-ls" id="hk-ls" open><summary>Lá số của ' + tenB + '</summary>' + thongTin(B) +
        '<div class="scroll-x">' + veBangTuTru(B) + '</div>' + tomTat(B) +
        '<div class="acts hk-acts"><button type="button" class="btn ghost" id="b-luu-b">Lưu lá số ' + tenB + '</button>' +
        '<button type="button" class="btn ghost" id="b-xem-b">Xem luận giải đầy đủ của ' + tenB + '</button></div></details>');
      var loaiHK = $('h-loai').value, A = hienTai;
      var ganNav = function () {
        var box = $('hk-ln-bang');
        var di = function (buoc) { var tu = +box.dataset.tu + buoc; box.dataset.tu = tu; box.innerHTML = cs.sach(BT.hh.bangNam(A, B, loaiHK, tu)); ganNav(); };
        $('hk-truoc').onclick = function () { di(-12); };
        $('hk-sau').onclick = function () { di(12); };
      };
      ganNav();
      $('b-luu-b').onclick = function () {
        var ds = luuDS(), id = inp.ten + '|' + inp.y + inp.m + inp.d + inp.h + inp.mi;
        ds = ds.filter(function (x) { return x.id !== id; });
        ds.unshift({ id: id, input: inp }); ghiDS(ds.slice(0, 50)); veDS();
        this.textContent = '✓ Đã lưu'; this.disabled = true;
      };
      $('b-xem-b').onclick = function () {
        if (!confirm('Chuyển sang xem luận giải đầy đủ của ' + (B.ten || 'người thứ hai') + '? (Lá số đang mở sẽ được thay thế; hãy lưu lại nếu cần.)')) return;
        ganForm(inp); hienThi(B); datCheDo(false); window.scrollTo({ top: 0, behavior: 'smooth' });
      };
      // Mục lục bên trái: nhóm Hợp – khắc ở đầu, sau đó là lá số người thứ nhất
      var cu = $('toc').querySelector('.toc-hk'); if (cu) cu.remove();
      var hkLinks = [['hop-khac', 'Điểm tương hợp'], ['hk-ls', 'Lá số ' + (B.ten || 'Người thứ hai')]].concat(
        [].map.call($('hop-khac').querySelectorAll('.hk-toc a:not([href="#hk-ls"])'), function (a) { return [a.getAttribute('href').slice(1), a.textContent]; }));
      $('toc').insertAdjacentHTML('afterbegin', '<div class="toc-hk"><div class="toc-tt">Hợp – khắc</div>' +
        hkLinks.map(function (x) { return '<a href="#' + x[0] + '">' + esc(x[1]) + '</a>'; }).join('') +
        '<div class="toc-tt">' + esc(/^lá số/i.test(hienTai.ten || '') ? hienTai.ten : 'Lá số ' + (hienTai.ten || 'người thứ nhất')) + '</div></div>');
      $('hop-khac').scrollIntoView({ behavior: 'smooth' });
    } catch (err) { console.error(err); alert('Có lỗi khi so sánh: ' + err.message); }
  }

  function capNhatLich() {
    var am = document.querySelector('input[name=lich]:checked').value === 'am';
    $('nhuan-wrap').hidden = !am;
    $('f-gio').disabled = $('f-phut').disabled = $('f-khonggio').checked;
    $('kinhdo-wrap').hidden = !$('f-gmt').checked;
    $('h-nhuan-wrap').hidden = document.querySelector('input[name=hlich]:checked').value !== 'am';
    $('h-gio').disabled = $('h-phut').disabled = $('h-khonggio').checked;
  }

  // Cách chọn dụng thần, dùng chung khóa với trang Hợp Tham
  var KEY_PHEP = 'ml.hoptham.tp';
  function initPhep() {
    var o = $('f-phep'), cu = null;
    try { cu = localStorage.getItem(KEY_PHEP); } catch (e) { }
    o.value = cu === 'thay' ? 'thay' : 'tb'; BT.ls.phep = o.value;
    o.onchange = function () {
      BT.ls.phep = o.value;
      try { localStorage.setItem(KEY_PHEP, o.value); } catch (e) { }
      if (hienTai) $('form').requestSubmit();
    };
  }

  function init() {
    initPhep();
    var nam = new Date().getFullYear();
    document.querySelectorAll('input[name=lich], #f-khonggio, #f-gmt, input[name=hlich], #h-khonggio').forEach(function (e) { e.onchange = capNhatLich; });
    $('form-hk').onsubmit = xemHopKhac;
    $('h-chon').onchange = function () { var ds = luuDS(), v = $('h-chon').value; if (v !== '' && ds[+v]) ganFormB(ds[+v].input); };
    $('form').onsubmit = function (e) {
      e.preventDefault();
      var inp = docForm(); if (!inp) return;
      if (inp.y < 1900 || inp.y > 2100) { alert('Năm sinh nên trong khoảng 1900–2100.'); return; }
      if (!inp.khongGio && $('f-gio').value === '') { alert('Hãy nhập giờ sinh, hoặc tích "Không rõ giờ sinh".'); return; }
      var loi = cs.loiNgay(inp.d, inp.m, inp.y);
      if (loi) { alert(loi); return; }
      try { hienThi(BT.ls.lapLaSo(inp)); } catch (err) { console.error(err); alert('Có lỗi khi lập lá số: ' + err.message); }
    };
    $('b-mau').onclick = function () {
      ganForm({ ten: 'Lá số mẫu', gioiTinh: 'nam', y: 1990, m: 8, d: 15, h: 9, mi: 30, tz: 7, kinhDo: 105.8, tyMuon: 'sau' });
      $('form').requestSubmit();
    };
    $('cb-bar').style.top = (document.querySelector('header').offsetHeight + 6) + 'px';
    var chonCheDo = function (co) { try { localStorage.setItem(KEY_CHEDO, co ? 'coban' : 'nangcao'); } catch (e) { } datCheDo(co); $('cb-bar').scrollIntoView(); };
    $('cb-co').onclick = function () { chonCheDo(true); };
    $('cb-nc').onclick = function () { chonCheDo(false); };
    $('cb-view').onclick = function (e) {
      if (e.target.id === 'cb-luu') { $('b-luu').click(); e.target.textContent = '✓ Đã lưu'; return; }
      if (e.target.id === 'cb-ai') { BT.hn.saoChep(hienTai, e.target); return; }
      if (e.target.id === 'cb-in') { $('b-in').click(); return; }
      var t = e.target.closest('.cb-link'); if (!t) return;
      datCheDo(false); var d = $(t.dataset.toi); if (d) d.scrollIntoView();
    };
    $('ds-xuat').onclick = xuatFile;
    $('ds-nhap').onclick = function () { $('ds-file').click(); };
    $('ds-file').onchange = function () { nhapFile(this.files[0]); this.value = ''; };
    capNhatLich(); veDS();
    var dang = MLStore.moDau();
    if (dang) { ganForm(MLStore.sangBatTu(dang)); $('form').requestSubmit(); }
  }
  document.addEventListener('DOMContentLoaded', init);
})();
