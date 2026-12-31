/* Tổng hợp một cung thành 2 điểm mạnh, 2 điểm cần thận trọng, 1 gợi ý.
   Thứ tự ưu tiên: chính tinh và tam phương (50) > Tứ Hóa, Tuần, Triệt (20) > lục cát, lục sát, Lộc, Mã (20) > bàng tinh (10).
   Ý của chính tinh rút gọn từ các câu luận trong js/luan-menh.js; không thêm lý thuyết ngoài. */
window.TV = window.TV || {};
(function (TV) {
  // Mỗi ý: [chủ đề, câu]. Chủ đề dùng để một sao phụ không nói ngược ý đã nêu.
  var SAO = {
    "Tử Vi": { m: [["y-chi", "Kiên định, đã quyết thì tìm đủ cách để làm"], ["tam", "Nhìn xa, biết chọn người đi cùng"]], t: [["y-chi", "Khó đổi ý khi đã quyết"], ["ap-luc", "Dễ ôm áp lực một mình"]], g: "Bắt đầu từ bước nhỏ nhất và chủ động hỏi thêm một người mình tin." },
    "Thiên Phủ": { m: [["tien", "Biết chuẩn bị và để dành, gặp việc thì bình tĩnh"], ["nguoi", "Thương lượng khéo, giỏi lo hậu cần cho việc chung"]], t: [["giao-tiep", "Hay giữ trong lòng điều mình thấy chưa công bằng"], ["tam", "Có lúc khó thấy đủ với cái đang có"]], g: "Nói thẳng với người trong cuộc và ghi lại những gì mình đã làm được." },
    "Thiên Tướng": { m: [["giao-tiep", "Giỏi trình bày và thuyết phục"], ["ben", "Kiên nhẫn, hợp việc cần thương thuyết hay luyện lâu"]], t: [["y-chi", "Ôn hòa nhưng có lúc rất bướng"], ["giao-tiep", "Nhịn lâu dễ thành cam chịu"]], g: "Nói ra sớm điều mình cần, trước khi phải nhịn quá lâu." },
    "Liêm Trinh": { m: [["ben", "Giữ nếp đều, tập trung cao, hợp việc cần chính xác"], ["nguoi", "Chân thành, yêu ghét rõ ràng"]], t: [["y-chi", "Bị đụng tự trọng thì khó lay chuyển"], ["tam", "Dễ kẹt lâu trong một cảm xúc"]], g: "Xả cảm xúc bằng việc tay chân hoặc đi bộ rồi mới quyết." },
    "Vũ Khúc": { m: [["ben", "Cần cù, chia được mục tiêu dài thành từng chặng"], ["tam", "Nắm nhanh mấu chốt của vấn đề"]], t: [["y-chi", "Dễ cố làm cho tới cùng dù nên dừng"], ["giao-tiep", "Nói lý trước cảm xúc nên người nghe dễ thấy bị ép"]], g: "Đặt sẵn mức dừng trước khi bắt đầu một việc lớn." },
    "Thất Sát": { m: [["y-chi", "Thực thi mạnh, đã làm thì khó ai cản"], ["tam", "Quan sát tốt, đúc kết thành quy trình"]], t: [["tam", "Dễ nóng khi bị chèn ép"], ["on", "Thành quả có thể lên xuống theo tâm trạng"]], g: "Sau mỗi biến động, dành thời gian lắng lại rồi mới làm tiếp." },
    "Phá Quân": { m: [["doi-moi", "Hợp tạo cái mới, gỡ chỗ đang bế tắc"], ["nguoi", "Giàu tình thương, làm việc cho tới nơi"]], t: [["on", "Khó ngồi yên trong nơi chỉ cần giữ nguyên"], ["giao-tiep", "Dễ đổi hướng trước khi kịp giải thích"]], g: "Giải thích lý do trước khi thay đổi điều gì ảnh hưởng tới người khác." },
    "Tham Lang": { m: [["doi-moi", "Ham học, nhiều ý tưởng"], ["nguoi", "Linh hoạt, dễ kết nối quan hệ"]], t: [["on", "Mở nhiều hướng mà khó khép lại"], ["tam", "Dễ bị cuốn theo lời người khác khi đang chông chênh"]], g: "Chọn rõ một việc không làm nữa trước khi nhận việc mới." },
    "Thiên Cơ": { m: [["tam", "Hay hỏi, thấy ra mấu chốt và điều nên tránh"], ["nguoi", "Hợp vai tham mưu, cố vấn"]], t: [["on", "Nghĩ nhanh và xa, dễ bỏ qua việc trước mắt"], ["giao-tiep", "Khó nghe theo người khác"]], g: "Làm chậm một nhịp và nhờ người cẩn thận soát lại việc lớn." },
    "Thiên Đồng": { m: [["giao-tiep", "Làm người khác dịu lại, truyền đạt dễ hiểu"], ["y-chi", "Đã thích thì làm rất nhiệt, có thể đi lên từ tay trắng"]], t: [["on", "Không thích thì khó bắt tay vào"], ["tam", "Dễ tin cảm giác hơn số liệu"]], g: "Lên kế hoạch xong thì đo lại kết quả, đừng chỉ dựa vào cảm giác." },
    "Thái Âm": { m: [["tam", "Trực giác tốt, để ý được dấu hiệu nhỏ"], ["tien", "Tích lũy dần, giỏi quan sát và phân loại"]], t: [["tam", "Khi lo sợ dễ quyết theo cảm xúc"], ["giao-tiep", "Muốn được quan tâm nhưng ít nói rõ mình cần gì"]], g: "Kiểm chứng trực giác bằng thông tin cụ thể, nhất là chuyện tiền." },
    "Thiên Lương": { m: [["tam", "Phân tích giỏi, chia việc khó thành phần nhỏ"], ["nguoi", "Thấy chỗ khó của người khác và muốn giúp gỡ"]], t: [["ap-luc", "Dễ gánh việc của người khác"], ["giao-tiep", "Góp ý thẳng vào chỗ sai trước khi khen chỗ được"]], g: "Làm trước một bản đủ dùng rồi mới hoàn thiện." },
    "Cự Môn": { m: [["tam", "Nhận xét tinh, thấy sớm nguy cơ và tiềm năng"], ["giao-tiep", "Giỏi làm rõ điều còn mơ hồ"]], t: [["nguoi", "Hay đề phòng, khó tin ngay"], ["giao-tiep", "Lời thẳng dễ làm người khác phật lòng"]], g: "Góp ý riêng từng người và nói cả mặt được lẫn mặt chưa được." },
    "Thái Dương": { m: [["y-chi", "Cầu tiến, tự chủ, nhìn dài hạn"], ["nguoi", "Hào sảng, sẵn lòng gánh việc chung"]], t: [["ap-luc", "Dễ làm thay người khác rồi mệt"], ["tam", "Bị chạm tự ái thì dễ nóng"]], g: "Chỉ dẫn thay vì làm thay, và cho mình quyền được nghỉ." }
  };
  var CAT = {
    "Thiên Khôi": ["nguoi", "Có Thiên Khôi: dễ gặp người đi trước nâng đỡ đúng lúc"], "Thiên Việt": ["nguoi", "Có Thiên Việt: dễ được người quý mến giúp đỡ"],
    "Tả Phù": ["nguoi", "Có Tả Phù: thêm người góp sức"], "Hữu Bật": ["nguoi", "Có Hữu Bật: thêm người phụ tá"],
    "Văn Xương": ["giao-tiep", "Có Văn Xương: thuận việc học và giấy tờ"], "Văn Khúc": ["giao-tiep", "Có Văn Khúc: ăn nói, thẩm mỹ là điểm cộng"],
    "Lộc Tồn": ["tien", "Có Lộc Tồn: biết giữ, tích được từng bước"], "Thiên Mã": ["doi-moi", "Có Thiên Mã: xoay xở nhanh, hợp việc có di chuyển"]
  };
  var SAT = {
    "Kình Dương": ["y-chi", "Kình Dương: cách làm quyết liệt dễ sinh va chạm"], "Đà La": ["on", "Đà La: việc hay dằng dai, chậm hơn dự tính"],
    "Hỏa Tinh": ["tam", "Hỏa Tinh: dễ nóng vội, bộc phát"], "Linh Tinh": ["ap-luc", "Linh Tinh: hay lo âm ỉ, nghĩ nhiều"],
    "Địa Không": ["on", "Địa Không: kế hoạch dễ hụt nếu thiếu phương án dự phòng"], "Địa Kiếp": ["tien", "Địa Kiếp: cố theo quá đà dễ hao công, hao của"]
  };
  var BANG = {
    "Hồng Loan": ["m", "nguoi", "Có duyên ăn nói, dễ tạo thiện cảm"], "Đào Hoa": ["m", "nguoi", "Dễ được chú ý, giao tiếp thuận"],
    "Thiên Khốc": ["t", "ap-luc", "Có lúc lo buồn khó nói"], "Cô Thần": ["t", "nguoi", "Có lúc thích tự xoay xở, ít nhờ ai"], "Quả Tú": ["t", "nguoi", "Có lúc thấy mình đơn độc"]
  };
  var HOA_M = [["tien", "Hóa Lộc: mảng này dễ sinh lợi và thuận duyên"], ["y-chi", "Hóa Quyền: chủ động, có tiếng nói ở mảng này"], ["giao-tiep", "Hóa Khoa: có uy tín, gặp khó dễ có cách gỡ"]];
  var KY = ["tam", "Hóa Kỵ: hay bận lòng, cần làm kỹ và kiểm tra lại"];
  var LINH_VUC = {
    "Mệnh": "con người bạn", "Phụ Mẫu": "cha mẹ, người trên", "Phúc Đức": "đời sống tinh thần", "Điền Trạch": "nhà cửa, chỗ ở", "Quan Lộc": "công việc",
    "Nô Bộc": "bạn bè, người cộng tác", "Thiên Di": "ra ngoài, môi trường mới", "Tật Ách": "sức khỏe, cách qua khó khăn", "Tài Bạch": "tiền bạc",
    "Tử Tức": "con cái, người dưới", "Phu Thê": "tình cảm, hôn nhân", "Huynh Đệ": "anh em, người sát cạnh"
  };

  function thuong(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function xep(ds) { return ds.sort(function (a, b) { return b.w - a.w; }); }

  var NB = {
    manh: "Ra ngoài bạn rất có sức hút về ngoại hình, thể xác đối với người khác giới",
    than: "Trong môi trường làm việc dễ bị để ý vì thân thể, dễ bị gạ gẫm, quấy rối",
    goiY: "Từ chối dứt khoát ngay từ đầu, tránh ở riêng với người có ý đồ, giữ lại bằng chứng và báo cho người tin cậy. Lỗi thuộc về người gạ gẫm."
  };
  function sucHutNoBoc(la, c) {
    if (c.ten !== "Nô Bộc" || c.truongSinh !== "Mộc Dục" || new Date().getFullYear() - la.amLich.y < 19) return false;
    return c.phu.some(function (p) { return p.ten === "Thiên Riêu" && p.doSang === "H"; });
  }

  function tongCung(la, i) {
    var c = la.cung[i], m = [], t = [], g = [];
    var them = function (kho, w, cd, chu, chinh) { kho.push({ w: w, cd: cd, chu: chu, chinh: !!chinh }); };
    var coSao = function (ten) { return c.phu.some(function (p) { return p.ten === ten; }) || c.sao.some(function (s) { return s.ten === ten; }); };
    var hoa = TV.TU_HOA[la.raw.can], ham = c.sao.some(function (s) { return s.doSang === "H"; });

    // 1. Chính tinh (50). Vô chính diệu thì mượn cung đối, trọng số thấp hơn.
    var vcd = !c.sao.length, ds = vcd ? la.cung[(i + 6) % 12].sao : c.sao;
    ds.forEach(function (s, k) {
      var d = SAO[s.ten]; if (!d) return;
      var w = (vcd ? 45 : 50) - k, dau = vcd ? "Mượn cung đối, " : "";
      d.m.forEach(function (x, j) { them(m, w - j * 34 - (j ? k : 0), x[0], dau ? dau + thuong(x[1]) : x[1], true); });
      d.t.forEach(function (x, j) { them(t, w - j * 34, x[0], (dau ? dau + thuong(x[1]) : x[1]) + (s.doSang === "H" && !j ? ", nhất là khi chưa rèn" : ""), true); });
      g.push({ w: w, chu: d.g });
    });
    // Tam phương tứ chính (cùng nhóm 50, đứng sau chính tinh tại cung)
    [(i + 4) % 12, (i + 8) % 12, (i + 6) % 12].forEach(function (j, k) {
      var o = la.cung[j], s = o.sao[0]; if (!s || (vcd && k === 2) || !SAO[s.ten]) return;
      var d = SAO[s.ten], w = 15 - k;
      if (s.doSang !== "H") them(m, w, d.m[0][0], "Được cung " + o.ten + " đỡ thêm: " + thuong(d.m[0][1]));
      else them(t, w, d.t[0][0], "Cung " + o.ten + " chiếu về: " + thuong(d.t[0][1]));
    });

    // 2. Tứ Hóa, Tuần, Triệt (20)
    [0, 1, 2].forEach(function (k) { if (coSao(hoa[k])) them(m, 22 - k / 10, HOA_M[k][0], HOA_M[k][1]); });
    if (coSao(hoa[3])) them(t, 23, KY[0], KY[1]);
    var tt = [c.tuan ? "Tuần" : "", c.triet ? "Triệt" : ""].filter(Boolean).join(", ");
    if (tt && ham) them(m, 21, "on", tt + " giảm bớt phần bất lợi của sao hãm, càng về sau càng dễ ổn");
    if (tt) them(t, 21, "on", tt + (ham ? ": giai đoạn đầu dễ chậm, cần kiên nhẫn" : ": việc dễ bị ngắt quãng, có khi phải làm lại một nhịp"));

    // 3. Lục cát, Lộc, Mã và lục sát (20)
    c.phu.forEach(function (p) {
      if (CAT[p.ten]) them(m, p.ten === "Lộc Tồn" ? 20.5 : 20, CAT[p.ten][0], CAT[p.ten][1]);
      if (SAT[p.ten]) them(t, 20, SAT[p.ten][0], SAT[p.ten][1]);
      var b = BANG[p.ten]; // 4. Bàng tinh (10)
      if (b) them(b[0] === "m" ? m : t, 10, b[1], b[2]);
    });

    // ST-05, 23: Tham Lang dùng Linh, Hỏa; Phá Quân dùng Không, Kiếp; Thất Sát dùng Kình, Đà (dùng được sức, không làm sao hiền đi).
    var LAM_CHU = { "Tham Lang": ["Hỏa Tinh", "Linh Tinh"], "Phá Quân": ["Địa Không", "Địa Kiếp"], "Thất Sát": ["Kình Dương", "Đà La"] };
    c.sao.forEach(function (s) {
      var co = (LAM_CHU[s.ten] || []).filter(coSao);
      if (co.length) them(m, 30, "suc-bat", s.ten + " làm chủ được " + co.join(", ") + ": sức mạnh của " + (co.length > 1 ? "các sao" : "sao") + " này dùng được thành sức bật, tính quyết liệt vẫn còn");
    });

    // Tổ hợp cần đọc theo ngữ cảnh, không cộng từng sao
    var sao = function (ten) { return c.sao.filter(function (s) { return s.ten === ten; })[0]; };
    var am = sao("Thái Âm"), duong = sao("Thái Dương"), vu = sao("Vũ Khúc"), goi = null;
    if (c.ten === "Tài Bạch" && am && am.doSang === "H") {
      t = t.filter(function (x) { return !(x.chinh && x.cd === "tien"); });
      them(t, 60, "tien", "Tiền dễ đến không đều, nên cần kỷ luật tích lũy dài hạn");
      goi = "Tách một phần cố định để dành ngay khi có thu và giữ đều trong nhiều năm.";
    }
    if (duong && duong.doSang === "H" && coSao("Lộc Tồn")) {
      them(m, 40, "tien", "Lộc Tồn đi cùng đỡ cho Thái Dương hãm: công việc tích được từng bước, bền hơn là bùng nổ");
    }
    if (c.ten === "Điền Trạch" && vu && hoa[3] === "Vũ Khúc") {
      t = t.filter(function (x) { return x.chu !== KY[1]; });
      them(m, 55, "on", "Nhà đất đã có thì xu hướng giữ được bền");
      them(t, 60, "tam", "Hóa Kỵ: mua dễ bán khó, cần xem kỹ giấy tờ và thủ tục");
      goi = "Kiểm tra pháp lý thật kỹ trước khi ký, và đừng tính chuyện bán gấp.";
    }

    var chon = function (kho, tranh) {
      var ra = [];
      xep(kho).forEach(function (x) {
        if (ra.length >= 2) return;
        if (ra.some(function (y) { return y.chu === x.chu; })) return;
        // ý phụ không được nói ngược ý đã nêu ở cột kia
        if (tranh && !x.chinh && x.w < 40 && tranh.some(function (y) { return y.cd === x.cd; })) return;
        ra.push(x);
      });
      return ra;
    };
    var manh = chon(m), than = chon(t, manh);
    if (than.length < 2) than = than.concat(xep(t).filter(function (x) { return than.indexOf(x) < 0 && x.chinh; })).slice(0, 2);
    g = xep(g);
    var ma = [], nguon = TV.LUAN_MENH_DATA && TV.LUAN_MENH_DATA.SAO;
    if (nguon) ds.forEach(function (s) { var x = nguon[s.ten]; if (x) (x.ketQua || []).concat(x.nenLam || []).forEach(function (u) { String(u[1] || "").split(", ").forEach(function (k) { if (k && ma.indexOf(k) < 0 && ma.length < 10) ma.push(k); }); }); });
    var ra = {
      ten: c.ten, linhVuc: LINH_VUC[c.ten] || "",
      manh: manh.map(function (x) { return x.chu; }), than: than.map(function (x) { return x.chu; }),
      goiY: goi || (c.ten === "Tật Ách" ? "Giữ nếp ngủ, vận động và khám định kỳ; lá số chỉ là xu hướng." : (g[0] ? g[0].chu : ""))
    };
    // QS-01: quan sát do người dùng app đối chiếu trên lá số thật, chưa có trong bài giảng.
    // Chỉ hiện cho lá số người trưởng thành (chênh năm sinh từ 19 trở lên).
    if (sucHutNoBoc(la, c)) {
      ra.manh = [NB.manh].concat(ra.manh).slice(0, 2);
      ra.than = [NB.than].concat(ra.than).slice(0, 2);
      ra.goiY = NB.goiY; ma.unshift("QS-01");
    }
    ra.tomTat = ra.manh[0] || ""; ra.canTranh = ra.than[0] || ""; ra.nenLam = ra.goiY;
    ra.chiTiet = { manh: ra.manh, than: ra.than }; ra.maNguon = ma;
    return ra;
  }

  // Bốn thẻ cho màn hình đầu: người thế nào, điểm mạnh, điểm mù, trọng tâm năm
  function tongQuan(la, van) {
    var idx = function (ten) { for (var i = 0; i < 12; i++) if (la.cung[i].ten === ten) return i; return 0; };
    var menh = tongCung(la, idx("Mệnh")), iThan = TV.CHI.indexOf(la.than), than = tongCung(la, iThan);
    var khac = function (ds) { var ra = []; ds.forEach(function (x) { if (x && ra.indexOf(x) < 0 && ra.length < 3) ra.push(x); }); return ra; };
    var cuThan = la.cung[iThan].ten;
    var cauThan = cuThan === "Mệnh" ? menh.manh[1] : than.manh[0];
    var nguoi = [menh.manh[0] + ".", (cuThan === "Mệnh" ? "Thân đồng cung Mệnh: " : "Càng về sau (Thân cư " + cuThan + "): ") + thuong(cauThan) + ".", "Đi kèm điều cần để ý: " + thuong(menh.than[0]) + "."];
    var manh = khac([menh.manh[1], tongCung(la, idx("Quan Lộc")).manh[0], tongCung(la, idx("Tài Bạch")).manh[0], menh.manh[0]]);
    var d = TV.luanTongHop ? TV.luanTongHop(la) : null;
    var noBoc = la.cung[idx("Nô Bộc")];
    var mu = khac((sucHutNoBoc(la, noBoc) ? [NB.than] : []).concat(d ? d.deY.map(function (x) { return x[0]; }) : []).concat(menh.than, tongCung(la, idx("Tài Bạch")).than));
    var the = [
      { id: "nguoi", ten: "Bạn là người thế nào?", y: nguoi },
      { id: "manh", ten: "Điểm mạnh nên phát huy", y: manh },
      { id: "mu", ten: "Điểm mù cần tránh", y: mu }
    ];
    var kq = TV.luanVan && van ? TV.luanVan(la, van) : null;
    var nam = [];
    if (kq && !kq.truocSinh) {
      var viec = (kq.luuNien && kq.luuNien.anToan && kq.luuNien.anToan[0]) || (kq.daiVan && kq.daiVan.ghi && kq.daiVan.ghi[0]) || (kq.tieuVan.them && kq.tieuVan.them[0]);
      nam = [kq.tieuVan.cau[0] + (viec ? " " + viec[0] : "")];
    }
    the.push({ id: "nam", ten: "Trọng tâm năm " + (kq ? kq.nam : ""), y: nam.length ? nam : ["Chọn năm xem để có phần trọng tâm."] });
    return the;
  }

  // Khối hiển thị dùng chung cho bảng chi tiết và ngăn kéo.
  function htmlCung(r) {
    var ds = function (nhan, a, lop) { return a.length ? '<div class="tc-muc ' + lop + '"><h5>' + nhan + "</h5><ul>" + a.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul></div>" : ""; };
    return '<div class="tc">' + (r.linhVuc ? '<p class="tc-lv">Cung này nói về ' + r.linhVuc + ".</p>" : "") + ds("Điểm mạnh", r.manh, "tc-m") + ds("Cần thận trọng", r.than, "tc-t") +
      (r.goiY ? '<p class="tc-goi"><b>Gợi ý:</b> ' + r.goiY + "</p>" : "") + "</div>";
  }
  function htmlTongQuan(la, van) {
    var ds = tongQuan(la, van);
    // Gộp "Bốn nét chính" vào đúng thẻ để một ý chỉ xuất hiện ở một chỗ.
    var VAO = { "Tính cách cốt lõi": 0, "Khí chất nổi bật": 0, "Hướng phát triển chính": 1, "Điều dễ vướng": 2 };
    (TV.hoSo ? TV.hoSo(la) : []).forEach(function (x) {
      var the = ds[VAO[x[0]]];
      if (the && x[1] && the.y.join(" ").indexOf(x[1].replace(/\.$/, "")) < 0) the.y.push("<b>" + x[0] + ":</b> " + x[1].replace(/^Điều dễ vướng là (.)/, function (m, c) { return c.toUpperCase(); }));
    });
    return ds.map(function (the) {
      var li = the.y.map(function (x) { return "<li>" + x + "</li>"; }).join("");
      return '<section class="khoi tc-the tc-' + the.id + '"><h3>' + the.ten + "</h3><ul>" + li + "</ul></section>";
    }).join("");
  }

  TV.htmlTongCung = htmlCung;
  TV.htmlTongQuan4 = htmlTongQuan;
  TV.tongCung = tongCung;
  TV.tongQuan4 = tongQuan;
})(window.TV);
