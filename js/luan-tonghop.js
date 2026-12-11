<<<<<<< HEAD
/* Luận tổng hợp toàn lá số: bộ sao, Mệnh và Thân, Thiên Địa Nhân, vòng Trường Sinh, điểm tựa, điều cần để ý.
   Không lặp lời từng cung: chỉ nối các lớp lại và trỏ về cung cần đọc.
   Quy ước như luan-menh.js: mỗi câu là [lời, mã]; SUY = [Mình suy ra], chờ Sang duyệt.
   Phần Thiên Địa Nhân để chung cho luan-van.js qua TV.THIEN_DIA_NHAN. */
(function () {
  "use strict";
  var TV = window.TV = window.TV || {};

  function dien(mau, o) { return mau.replace(/\{(\w+)\}/g, function (_, k) { return o[k] === undefined ? "" : o[k]; }); }
  function noi(a) { return a.length < 2 ? (a[0] || "") : a.slice(0, -1).join(", ") + " và " + a[a.length - 1]; }
  function m12(x) { return ((x % 12) + 12) % 12; }

  /* ---------- Ngũ hành ---------- */
  var HANH_SAO = {
    "Tử Vi": "Thổ", "Thiên Phủ": "Thổ", "Thiên Tướng": "Thủy", "Liêm Trinh": "Hỏa", "Vũ Khúc": "Kim", "Thất Sát": "Kim", "Phá Quân": "Thủy",
    "Tham Lang": "Mộc", "Thái Dương": "Hỏa", "Thái Âm": "Thủy", "Thiên Lương": "Thổ", "Thiên Cơ": "Mộc", "Thiên Đồng": "Thủy", "Cự Môn": "Thủy",
    "Địa Không": "Hỏa", "Địa Kiếp": "Hỏa", "Hỏa Tinh": "Hỏa", "Linh Tinh": "Hỏa", "Kình Dương": "Kim", "Đà La": "Kim"
  };
  var HANH_CHI = ["Thủy", "Thổ", "Mộc", "Mộc", "Thổ", "Hỏa", "Hỏa", "Thổ", "Kim", "Kim", "Thổ", "Thủy"];
  var SINH = { "Kim": "Thủy", "Thủy": "Mộc", "Mộc": "Hỏa", "Hỏa": "Thổ", "Thổ": "Kim" };
  var KHAC = { "Kim": "Mộc", "Mộc": "Thổ", "Thổ": "Thủy", "Thủy": "Hỏa", "Hỏa": "Kim" };
  var SAT = ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp"];

  // Quan hệ của x với bản mệnh m.
  function quanHe(x, m) {
    if (x === m) return "dong";
    if (SINH[x] === m) return "sinh";
    if (KHAC[x] === m) return "khac";
    if (SINH[m] === x) return "hao";
    return "tonLuc";
  }

  /* ---------- Thiên thời: nhóm của vòng Thái Tuế, tính theo chi năm sinh ---------- */
  var NHOM_TEN = ["Thái Tuế, Quan Phù, Bạch Hổ", "Thiếu Dương, Tử Phù, Phúc Đức", "Tang Môn, Tuế Phá, Điếu Khách", "Thiếu Âm, Long Đức, Trực Phù"];
  function nhomThaiTue(chiNam, i) { return m12(i - chiNam) % 4; }

  var GOC = [
    {
      ten: "Gốc Thái Tuế",
      loi: [
        ["Điều bạn mong cầu là cân đối, chấn chỉnh lại mọi thứ và chính mình. Bạn nặng chuyện phải trái, và mạnh ở chỗ nói được làm được.", "TDN-06, TDN-07"],
        ["Thế mạnh của bạn là uy tín cá nhân: người ta thấy an toàn khi làm việc cùng bạn. Con đường này không êm, thường phải trầy trật rồi mới thấy xứng đáng.", "TDN-02, TDN-07"]
      ],
      nen: [["Giữ lời và giữ công bằng. Tự làm mất uy tín là tự phá đi cái thế của mình.", "TDN-02"]]
    },
    {
      ten: "Gốc Thiếu Dương (Thiên Không)",
      loi: [
        ["Câu chuyện của bạn là hàm dưỡng và hòa hợp hơn là thắng thua đúng sai. Bạn thông minh, sáng suốt, và giỏi xoay một tình hình rất tệ thành tốt.", "TDN-09, TDN-10"],
        ["Bạn phát triển tốt nhất khi làm việc gì đó để mình và mọi người cùng tốt lên. Khi bắt đầu nghĩ mình thiệt hơn ai, mọi thứ hay chững lại.", "TDN-02, TDN-10"]
      ],
      nen: [["Đã được điều mình cần thì dừng, đừng lấn thêm. Khi thấy mình nói về con người mà chỉ còn con số, đó là lúc nên lùi lại.", "TDN-09, TDN-10"]]
    },
    {
      ten: "Gốc Tuế Phá",
      loi: [
        ["Khí chất của bạn hơi ưu tư, và bạn hay đứng về phía người chịu bất công. Bạn nặng chuyện phải trái, gặp điều sai thì muốn thay đổi tận gốc.", "TDN-08"],
        ["Người ta tìm đến bạn khi có việc khó không ai làm: uy tín của bạn nằm ở năng lực và độ chịu khó.", "TDN-08"]
      ],
      nen: [["Điều bạn cần nhất là nghị lực, và điều nên tránh là bất mãn với những thứ mình không thay đổi được. Đích đến là thắng chính mình, không phải thắng người khác.", "TDN-08"]]
    },
    {
      ten: "Gốc Thiếu Âm, Long Đức",
      loi: [
        ["Khí chất của bạn linh hoạt: bạn tìm cách làm cho tình hình dịu đi, thêm một chuyện không bằng bớt một chuyện. Lâu dài bạn được lòng người và giỏi giữ hòa khí.", "TDN-11"],
        ["Khi thương lượng bạn hay nhường phần hơn, nên dễ nhận ít hơn công sức đã bỏ ra.", "TDN-11"],
        ["Mặt trái là dễ nghĩ mình chưa xứng đáng, ôm nhiều việc mà không dám đòi phần của mình.", "B1-TT-01"]
      ],
      nen: [
        ["Chiến lược hợp với bạn là cho thêm giá trị ngoài điều người ta mong. Hãy tập nghĩ thoáng và nói ra khi thấy thiệt, đừng ôm trong lòng.", "TDN-11"],
        ["Bài học của bạn là giữ và bảo vệ sự bình an của chính mình.", "B1-TT-01"]
      ]
    }
  ];

  /* ---------- Thế tam hợp của cung Mệnh (K3, B1-TH-01), theo chỉ số cung % 4 ---------- */
  var THE_TAM_HOP = [
    [["Cung Mệnh nằm ở thế Thân Tý Thìn (Thủy): thế thống trị và đồng hóa. Bạn thích nghi nhanh, hay được người trên, bạn bè và đồng nghiệp giúp; ra ngoài mà phải đối chọi thì thường thắng.", "B1-TH-01"],
     ["Điều nên để ý: lúc rảnh rỗi dễ nông nổi, sống buông, rồi về sau tự sinh chuyện.", "B1-TH-01"]],
    [["Cung Mệnh nằm ở thế Tỵ Dậu Sửu (Kim): thế góc trời riêng. Bạn sống theo nguyên tắc của mình, ít xã giao, có qua có lại; người xung quanh hay áp đặt, hoặc giúp rồi muốn được đáp lại.", "B1-TH-01"],
     ["Điều nên để ý: thiếu khéo léo thì dễ bị xa cách. Với bạn, gia đình là chỗ quan trọng nhất; nên xem thêm hai cung giáp Mệnh.", "B1-TH-01"]],
    [["Cung Mệnh nằm ở thế Dần Ngọ Tuất (Hỏa): thế chinh phục. Bạn có nội lực và tham vọng sẵn; môi trường bên ngoài giúp mà cũng hay áp đảo, nên bạn lớn nhanh nhất ở nơi có cạnh tranh.", "B1-TH-01"],
     ["Điều nên để ý: cái tôi cao, khó nhường, dễ va chạm với người thân cận. Bài học là thắng chính mình.", "B1-TH-01"]],
    [["Cung Mệnh nằm ở thế Hợi Mão Mùi (Mộc): thế cho đi. Dù muốn hay không, bạn hay ở vai truyền đạt và lo cho cộng đồng; ra ngoài thường phải nhường.", "B1-TH-01"],
     ["Điều nên để ý: cho nhiều mà không giữ lại gì cho mình. Xem thêm cung Điền Trạch và Tử Tức để biết mình nhận lại được những gì.", "B1-TH-01"]]
  ];
  var TT_MOC = {
    triet: "Cung Mệnh có Triệt: thời trẻ dễ vất vả hơn, và sức cản của Triệt yếu dần từ khoảng {t} tuổi (số cục cộng 30).",
    tuan: "Cung Mệnh có Tuần: ảnh hưởng của Tuần rõ dần từ khoảng {t} tuổi (số cục cộng 30).",
    ma: "B1-CT-05"
  };
  var HUONG_SAO = ["Sao ở Mệnh kể những chuyện đời bạn hay gặp; còn tính cách nghiêng theo sao bạn \"hưởng\" trong Mệnh, Tài, Quan, thường là sao cùng hành với bản mệnh.", "B1-NH-06"];

  /* ---------- Nguồn tiền và nhược cung theo can cung (22 PH-02, PH-03) ---------- */
  var BAY = {
    moTien: "Nguồn tiền hợp với bạn: chính tinh {sao} ở cung {goc} được Hóa Lộc bởi can của cung {nguon}. Cung nào đem Lộc về như vậy thì chịu làm việc của cung đó, tiền thường tự đến.",
    tien: {
      "Quan Lộc": "nhận việc chuyên môn, làm tự do, làm giúp việc cho người khác, hoặc góp sức vào việc kinh doanh của mình hay của người khác",
      "Nô Bộc": "đi làm công hưởng lương, hoặc được bạn bè góp vốn",
      "Phúc Đức": "mở cửa hàng nhỏ, bán hàng trên mạng, hoặc biến sở thích thành việc nhận đặt làm",
      "Phu Thê": "người bạn đời, hoặc một công việc thứ hai bên cạnh việc chính",
      "Tử Tức": "nhân sự cấp dưới, sản phẩm tự tay làm ra, hoặc học trò",
      "Tật Ách": "những việc dùng chính thân thể và vóc dáng: làm mẫu, huấn luyện thể chất, yoga; hoặc ngành bảo hiểm",
      "Điền Trạch": "duyên với nhà đất: mua bán, môi giới",
      "Thiên Di": "làm việc từ xa, làm với người ở nơi khác, hoặc nhờ xuất hiện trước công chúng mà có tiếng",
      "Huynh Đệ": "làm chung với anh em, được anh em giúp, hoặc đi làm hưởng lương",
      "Phụ Mẫu": "kiếm tiền bằng đầu óc, hoặc được cấp trên quý mà giúp. Nên đầu tư học những môn cần trí tuệ"
    },
    tienMa: "PH-02",
    moNhuoc: "Nhược cung của bạn là cung {cung}: can của cung này làm chính tinh {sao} ở Phụ Mẫu Hóa Kỵ. Nhược cung không phải cung bỏ đi; đó là khía cạnh bạn coi trọng đến mức dễ mất sáng suốt, dễ làm liều và ngại sửa, rồi ảnh hưởng tới tiếng tăm. Biết điều này là cơ hội để tỉnh lại khi thấy mình đang chịu áp lực ở đó.",
    nhuoc: {
      "Phu Thê": "Với cung Phu Thê: chuyện tình cảm và vai trò của bạn trong công việc dễ kéo theo tiếng tăm; quá coi trọng vai trò thì dễ làm liều.",
      "Quan Lộc": "Với cung Quan Lộc: quá coi trọng công việc nên có lúc nói cho xong chuyện hoặc không thấy mình sai; ngoài hai điều đó bạn vẫn thương người.",
      "Nô Bộc": "Với cung Nô Bộc: dễ quá tay với bạn bè, hoặc cho bạn mượn danh của mình rồi chịu tiếng thay.",
      "Tật Ách": "Với cung Tật Ách: có những lúc tự vệ quá mức khi bị dồn vào thế khó. Đây không có nghĩa bạn là người dữ."
    },
    nhuocMa: "PH-03",
    khongNhuoc: ["Cung Phụ Mẫu của bạn chỉ có chính tinh không hóa (Thất Sát, Thiên Phủ hoặc Thiên Tướng), nên lá số không có nhược cung theo cách xem này.", "PH-03"]
  };
  function chinhTen(c) { return c.sao.map(function (s) { return s.ten; }); }
  function cungCoCan(la, can) { return la.cung.filter(function (c) { return c.can === can; }); }
  function bayHoa(la) {
    var ra = [], C = la.cung, iM = la.raw.menh;
    var cTai = C.filter(function (c) { return c.ten === "Tài Bạch"; })[0];
    var goc = cTai && chinhTen(cTai).length ? cTai : C[iM];
    chinhTen(goc).forEach(function (sao) {
      TV.TU_HOA.forEach(function (bo, ci) {
        if (bo[0] !== sao) return;
        cungCoCan(la, TV.CAN[ci]).forEach(function (n) {
          if (n.ten === goc.ten || !BAY.tien[n.ten]) return;
          ra.push([dien(BAY.moTien, { sao: sao, goc: goc.ten, nguon: n.ten }) + " Với cung " + n.ten + ": " + BAY.tien[n.ten] + ".", BAY.tienMa]);
        });
      });
    });
    var cPM = C.filter(function (c) { return c.ten === "Phụ Mẫu"; })[0];
    if (!cPM || !chinhTen(cPM).length) return ra;
    var coNhuoc = false;
    chinhTen(cPM).forEach(function (sao) {
      TV.TU_HOA.forEach(function (bo, ci) {
        if (bo[3] !== sao) return;
        cungCoCan(la, TV.CAN[ci]).forEach(function (n) {
          if (n.ten === "Phụ Mẫu") return;
          coNhuoc = true;
          ra.push([dien(BAY.moNhuoc, { cung: n.ten, sao: sao }) + (BAY.nhuoc[n.ten] ? " " + BAY.nhuoc[n.ten] : ""), BAY.nhuocMa]);
        });
      });
    });
    if (!coNhuoc && chinhTen(cPM).every(function (s) { return ["Thất Sát", "Thiên Phủ", "Thiên Tướng"].indexOf(s) >= 0; })) ra.push(BAY.khongNhuoc);
    return ra;
  }

  /* ---------- Nguồn ngoài TikTok (39), Sang chốt J#49, J#50: chỉ ở Nâng cao ---------- */
  var TK = {
    vaiTro: {
      "Thiên Cơ": "vai tham mưu, nghĩ cách và đưa phương án",
      "Thiên Phủ": "vai giữ tài chính, lo phần kinh tế của tập thể",
      "Thất Sát": "vai chấn chỉnh cái xấu, xử lý việc sai",
      "Thiên Tướng": "vai xây chiều sâu con người, lo đào tạo"
    },
    vaiTroMau: "Có cách xem cho rằng người có {sao} ở Mệnh, khi ở vị trí dẫn dắt, hợp nhất với {vai}.",
    vaiTroMa: "TK-LD-09",
    khoiViet: ["Cung Quan Lộc có {sao}: có cách xem cho rằng đây là điểm thuận cho đường công danh. Cũng theo cách xem này, cung Nô Bộc là chỗ dựa người ủng hộ: quyết định đúng còn cần đông người đi cùng.", "TK-LD-08"],
    tuanTriet: ["Cung {cung} có cả Tuần và Triệt: có cách xem cho rằng hai sao trung hòa nhau, khía cạnh này giữ ở mức bình hòa, khó bung ra, và khi đến tận cùng thì đổi hướng.", "TK-TT-04"],
    menhThan: ["Mệnh có {a}, Thân có {b}: có cách xem cho rằng đây là thế cân nhau, cái này bù cho cái kia.", "TK-TT-07"],
    hoa: { "Hóa Kỵ": "làm dịu cái vướng của Hóa Kỵ", "Hóa Khoa": "làm giảm độ tinh thông của Hóa Khoa", "Hóa Lộc": "làm giảm độ khéo léo của Hóa Lộc" },
    hoaMau: "Ở cung {cung}, {tt} đi cùng {hoa}: có cách xem cho rằng điều này {y}.",
    hoaMa: "TK-TT-10",
    kiep: ["Địa Kiếp ở cung {cung} lại gặp Trường Sinh: có cách xem cho rằng Trường Sinh tiếp thêm sức cho tính bốc của Địa Kiếp, nên ở khía cạnh này càng cần chậm lại trước khi quyết.", "TK-TT-05"]
  };
  function tkNangCao(la, cM, cT, iM, iT) {
    var ra = [];
    chinhTen(cM).forEach(function (s) { if (TK.vaiTro[s]) ra.push([dien(TK.vaiTroMau, { sao: s, vai: TK.vaiTro[s] }), TK.vaiTroMa]); });
    var cQ = la.cung.filter(function (c) { return c.ten === "Quan Lộc"; })[0];
    var kv = cQ ? cQ.phu.filter(function (p) { return p.ten === "Thiên Khôi" || p.ten === "Thiên Việt"; }).map(function (p) { return p.ten; }) : [];
    if (kv.length) ra.push([dien(TK.khoiViet[0], { sao: noi(kv) }), TK.khoiViet[1]]);
    la.cung.forEach(function (c) {
      if (c.tuan && c.triet) ra.push([dien(TK.tuanTriet[0], { cung: c.ten }), TK.tuanTriet[1]]);
      if (c.tuan || c.triet) {
        var tt = c.tuan && c.triet ? "Tuần và Triệt" : c.tuan ? "Tuần" : "Triệt";
        c.phu.forEach(function (p) { if (TK.hoa[p.ten]) ra.push([dien(TK.hoaMau, { cung: c.ten, tt: tt, hoa: p.ten, y: TK.hoa[p.ten] }), TK.hoaMa]); });
      }
      if (c.truongSinh === "Trường Sinh" && c.phu.some(function (p) { return p.ten === "Địa Kiếp"; })) ra.push([dien(TK.kiep[0], { cung: c.ten }), TK.kiep[1]]);
    });
    if (cT && iT !== iM) {
      if (cM.tuan && !cM.triet && cT.triet && !cT.tuan) ra.push([dien(TK.menhThan[0], { a: "Tuần", b: "Triệt" }), TK.menhThan[1]]);
      if (cM.triet && !cM.tuan && cT.tuan && !cT.triet) ra.push([dien(TK.menhThan[0], { a: "Triệt", b: "Tuần" }), TK.menhThan[1]]);
    }
    return ra;
  }

  /* ---------- Bổ sung 3, thầy Lê Quang Lăng (file 40–41), Sang chốt K#53 ngày 2026-12-10: giáp cung, Thái Tuế ở 12 cung, phụ tinh ở Mệnh và Thân. Chỉ ở Nâng cao. ---------- */
  var GIAP_BAD = ["Kình Dương", "Đà La", "Địa Không", "Địa Kiếp", "Linh Tinh", "Hỏa Tinh", "Thiên Hình", "Thiên Riêu", "Hóa Kỵ"];
  var GIAP_MA = "LQL-04";
  var GIAP_CAP = {
    "Mệnh": [
      [["Văn Xương"], ["Văn Khúc"], "giáp Xương Khúc: tài hoa, giỏi văn, họa, nhạc; thông minh nhưng cơ hội thành danh không dễ, đôi khi phải làm nghề khác ngành học."],
      [["Long Trì"], ["Phượng Các"], "giáp Long Trì, Phượng Các: dễ nổi tiếng nơi xa và có nét đẹp."],
      [["Hóa Khoa"], ["Hóa Quyền"], "giáp Khoa, Quyền: được nuôi dạy chu đáo, chăm chút."],
      [["Tả Phù"], ["Hữu Bật"], "giáp Tả Phù, Hữu Bật: giỏi mưu lược, biết dùng quyền."],
      [["Tam Thai"], ["Bát Tọa"], "giáp Tam Thai, Bát Tọa: có thiên tư học hành từ nhỏ."],
      [["Đào Hoa"], ["Hồng Loan"], "giáp Đào Hoa, Hồng Loan: tài hoa, dễ nổi tiếng."]
    ],
    "Quan Lộc": [
      [["Ân Quang"], ["Thiên Quý"], "giáp Ân Quang, Thiên Quý: làm gì cũng có người chỉ dẫn, cấp trên tin giao việc quan trọng; chỉ cần giáp một trong hai sao này cũng đã quý."],
      [["Tam Thai"], ["Bát Tọa"], "giáp Tam Thai, Bát Tọa: đường công việc có người nâng đỡ."],
      [["Thiên Quan"], ["Thiên Phúc"], "giáp Thiên Quan, Thiên Phúc: được che chở, ít va chạm trực diện."],
      [["Hoa Cái"], ["Thiên Mã"], "giáp Hoa Cái, Thiên Mã: lợi cho buôn bán, kinh doanh và việc di chuyển."],
      [["Tả Phù"], ["Hữu Bật"], "giáp Tả Phù, Hữu Bật: có người trợ lực đắc lực."]
    ],
    "Thiên Di": [
      [["Hoa Cái"], ["Hỷ Thần", "Hỉ Thần"], "giáp Hoa Cái, Hỷ Thần: dễ gặp người giúp ở nơi mới."]
    ]
  };
  var GIAP_BAD_CAU = "{cung} bị kẹp giữa {sao}: có cách xem cho rằng cung này hay chịu áp lực, bị đè nén, khó tỏa sáng.{them} Nên đi chậm và kiểm tra kỹ trước khi quyết định.";
  var GIAP_BAD_QUAN = " Với Quan Lộc, điều này dễ khiến chọn sai khi vội.";
  var GIAP_TRIET = "Triệt ở cung {cung} làm yếu thế giáp tốt này: Triệt chặn sao tốt nhưng không chặn được sao xấu.";
  function giapCung(la) {
    var ra = [];
    ["Mệnh", "Quan Lộc", "Thiên Di"].forEach(function (ten) {
      var i = -1;
      la.cung.forEach(function (c, k) { if (c.ten === ten) i = k; });
      if (i < 0) return;
      var a = la.cung[(i + 11) % 12], b = la.cung[(i + 1) % 12];
      var na = a.phu.map(function (s) { return s.ten; }), nb = b.phu.map(function (s) { return s.ten; });
      var co = function (ds, x) { return x.some(function (t) { return ds.indexOf(t) >= 0; }); };
      var tot = 0;
      (GIAP_CAP[ten] || []).forEach(function (p) {
        var kep = (co(na, p[0]) && co(nb, p[1])) || (co(na, p[1]) && co(nb, p[0]));
        if (ten === "Quan Lộc" && p[0][0] === "Ân Quang") kep = co(na.concat(nb), ["Ân Quang", "Thiên Quý"]);
        if (kep) { tot++; ra.push(["Cung " + ten + " " + p[2], GIAP_MA]); }
      });
      if (ten === "Mệnh" && na.concat(nb).indexOf("Hóa Lộc") >= 0) { tot++; ra.push(["Cung Mệnh giáp Hóa Lộc: dễ được thương yêu, chiều chuộng.", GIAP_MA]); }
      if (tot && la.cung[i].triet) ra.push([dien(GIAP_TRIET, { cung: ten }), GIAP_MA]);
      var xau = GIAP_BAD.filter(function (t) { return na.indexOf(t) >= 0 || nb.indexOf(t) >= 0; });
      // Kình, Đà luôn nằm hai bên Lộc Tồn, nên cung có Lộc Tồn không tính hai sao này là sao kẹp xấu.
      var coLoc = la.cung[i].phu.some(function (s) { return s.ten === "Lộc Tồn"; });
      if (coLoc) xau = xau.filter(function (t) { return t !== "Kình Dương" && t !== "Đà La"; });
      if (xau.length >= 3 || (xau.length >= 2 && xau.indexOf("Hóa Kỵ") >= 0)) ra.push([dien(GIAP_BAD_CAU, { cung: "Cung " + ten, sao: noi(xau), them: ten === "Quan Lộc" ? GIAP_BAD_QUAN : "" }), GIAP_MA]);
    });
    return ra;
  }
  var TUE_CUNG = {
    "Mệnh": "nguyên tắc, quyết liệt, thích lý lẽ, nói nhanh và cãi dai; ơn trả ơn, oán trả oán. Có tố chất dẫn dắt nếu cách tốt; hợp giảng dạy, đào tạo, quản lý, điều tra.",
    "Phụ Mẫu": "cha mẹ hoặc cấp trên nghiêm khắc, đặt quy tắc rõ; thường có vị trí để lo cho bạn học hành. Dễ bất đồng quan điểm nhưng được rèn kỷ luật.",
    "Phúc Đức": "chịu áp lực từ họ hàng, gia đình hai bên; không đổi được người khác, chỉ đổi được cách nói của mình. Tránh mâu thuẫn với anh em họ hàng.",
    "Điền Trạch": "gắn với nhà đất và tài sản. Nên tránh tranh chấp với anh em và va chạm với hàng xóm; chuyện nhà cửa cần cân nhắc kỹ.",
    "Quan Lộc": "phải kiên trì thi đấu mới thành; hợp giáo dục, pháp luật, quản lý, kiểm tra giám sát. Làm đúng thì bền, tránh hai mặt, lười biếng là thất bại.",
    "Nô Bộc": "thuận thì người xung quanh hậu thuẫn đến cùng, xung đột lợi ích thì họ có thể quay lại. Ứng xử khéo, đừng tạo đối trọng.",
    "Thiên Di": "ra ngoài ít giao lưu, hay gặp đối thủ; ở nơi mới cần theo quy định của nơi đó.",
    "Tật Ách": "tính ăn thua dễ thiệt mình, hay dây vào tranh chấp. Nên làm đúng quy trình và tránh sai phạm.",
    "Tài Bạch": "kiếm tiền bằng cạnh tranh, giành giật nên dễ va chạm về lợi ích. Giữ tiền cẩn thận; đừng đụng lợi ích người, đừng để người đụng lợi ích mình.",
    "Tử Tức": "dạy cấp dưới hoặc người nhỏ nghiêm khắc; người được dạy có ý thức nhưng bướng. Tránh nặng lời, tránh tạo ký ức xấu.",
    "Phu Thê": "áp đặt qua lại mạnh. Thuận thì có hậu thuẫn, không thuận thì dễ xem nhau như đối thủ; cần nói thẳng và bớt áp đặt.",
    "Huynh Đệ": "giống cung Điền Trạch: cần nhường nhịn, tránh tranh chấp với anh em."
  };
  var TUE_HAI_MAT = " Một cách xem coi Thái Tuế là tiểu hung tinh: mặt cần giữ là dễ bảo thủ, khó nhận sai và cãi đến cùng khi bị chạm. Mặt khác, cũng có cách xếp Thái Tuế vào nhóm nhân cách: sống nguyên tắc, đòi công bằng, sẵn sàng bảo vệ người khác. Nên xem đây là lời nhắc tự soi mình hơn là điều đã định.";
  var PHU_MT = {
    "Hoa Cái": "ưa chưng diện, làm đẹp, ngang bướng, ít nhận sai; xuất thân có nề nếp, thích vào bếp.",
    "Thiên Mã": "năng động, chịu khó, nhanh nhẹn nhưng bận rộn, dễ lao lực; việc đi lại và thay đổi nhiều.",
    "Cô Thần": "ít nói, khó gần, điềm tĩnh, muộn màng; hợp giữ kín tài chính và vị trí của mình.",
    "Quả Tú": "ít nói, khó gần, điềm tĩnh, muộn màng; hợp giữ kín tài chính và vị trí của mình.",
    "Thiên Hình": "nguyên tắc, kỷ luật, nghiêm khắc; hãm thì lì, khó tính, áp đặt.",
    "Thiên Riêu": "nhu cầu cảm xúc cao, nhạy với niềm tin và điều huyền bí; cần giữ lý trí để khỏi bị cuốn.",
    "Thanh Long": "thanh tú, thanh thoát, gắn với công danh và sự sạch sẽ.",
    "Thiên Quan": "lòng từ bi, thiện lành, thích giúp người cụ thể; hợp giáo dục, đào tạo, y tế.",
    "Thiên Phúc": "lòng từ bi, thiện lành, thiên về chăm lo họ hàng và nếp nhà; hợp giáo dục, đào tạo, y tế.",
    "Ân Quang": "giản dị, chất phác, hay bao bọc; hiếu nghĩa, thủy chung, thiện lành, học hành thi cử thuận.",
    "Thiên Quý": "sang trọng, lịch sự, khéo ăn nói; hiếu nghĩa, thủy chung, thiện lành, học hành thi cử thuận.",
    "Đào Hoa": "một cách xem coi Đào Hoa ở Mệnh nhìn chung bất lợi vì dễ vướng chuyện tình cảm khi gặp sát tinh. Mặt khác, cũng có cách xem thấy nét tốt: gọn gàng, ăn nói có duyên, nhẹ nhàng, kín đáo, thu hút người khác và dễ có tiếng.",
    "Điếu Khách": "một cách xem cho rằng Điếu Khách nghiêng về ăn chơi, tiêu pha buông thả khi gặp sát tinh. Mặt khác, cũng có cách xem thấy sao này thiên về lo lắng, hơi buồn, hay để ý chuyện xung quanh.",
    "Địa Không": "một cách xem thấy ở sao này sự nóng nảy và dễ rơi vào thói quen khó bỏ khi bị dồn. Mặt khác, cũng có cách xem thấy trải nghiệm tổn thương và mong muốn kết thúc có hậu.",
    "Địa Kiếp": "một cách xem thấy ở sao này sự nóng nảy và dễ rơi vào thói quen khó bỏ khi bị dồn. Mặt khác, cũng có cách xem thấy trải nghiệm tổn thương và mong muốn kết thúc có hậu.",
    "Hồng Loan": "điệu hơn, ưa trưng diện, thu hút người khác và dễ có tiếng; gặp sát tinh thì dễ phiền lòng."
  };
  function lqlTonghop(la) {
    var ra = giapCung(la), tt = la.cung.filter(function (c) { return c.phu.some(function (s) { return s.ten === "Thái Tuế"; }); })[0];
    if (tt && TUE_CUNG[tt.ten]) ra.push(["Thái Tuế ở cung " + tt.ten + ": " + TUE_CUNG[tt.ten] + TUE_HAI_MAT, "LQL-16"]);
    la.cung.forEach(function (c) {
      if (c.ten !== "Mệnh" && !c.laThan) return;
      c.phu.forEach(function (p) {
        if (PHU_MT[p.ten]) ra.push([p.ten + " ở cung " + c.ten + (c.laThan && c.ten !== "Mệnh" ? " (cũng là cung Thân)" : "") + ": " + PHU_MT[p.ten], "LQL-06"]);
      });
    });
    return ra;
  }

  var NV_NC = {
    vanTinh: "Văn Tinh ở cung {cung}: sao của giấy tờ làm lợi, chứng chỉ, quyền xuất bản. Có cách hiểu khác cho rằng đây là cái được giữ lại sau khi đã bỏ ra: dấu ấn, tiếng tăm, mối quan hệ, nên cần quay lại vun đắp.",
    vanTinhMa: "PT-VĂN-01, NV-LNV-01",
    tru: "Thiên Trù ở cung {cung}: có cách hiểu cho rằng đây là thứ lộc ngắn hạn, như căn bếp luôn có đồ ăn: đủ dùng trước mắt và đẹp nhất khi biết chia sẻ. Sao này hay gắn với tụ họp, nấu nướng, chăm lo người khác.",
    truMa: "NV-TRU-01",
    khoa: ["Có cách hiểu xếp Hóa Khoa vào mùa thu, hành Kim đới Mộc: giai đoạn khai thác và dùng những gì đã gây dựng, mạnh về kiến thức, phân tích và sự điềm đạm.", "NV-HOA-01"]
  };

  /* ---------- Địa lợi và nhân hòa ---------- */
  var DIA_LOI = {
    sinh: ["Cung sinh bản mệnh: về lý thuyết ít khi mệt, nếu mệt thì mau hồi phục, và năng khiếu dễ có đất dụng võ.", "ĐL-03, VH-09"],
    dong: ["Cung cùng hành với bản mệnh: về lý thuyết là ổn, ít khi mệt.", "ĐL-03, VH-09"],
    hao: ["Bản mệnh sinh cung: bạn vẫn đạt được thành tựu, nhưng sức bị bào dần cho môi trường sống, nên cần chủ động giữ sức.", "ĐL-03"],
    tonLuc: ["Bản mệnh khắc cung: vẫn có lúc gặp vấn đề về sức khỏe, nhưng hồi phục được, chỉ tốn nhiều thời gian và nguồn lực hơn.", "ĐL-03"],
    khac: ["Cung khắc bản mệnh: sức khỏe không hẳn tốt, và năng khiếu khó bộc lộ tự nhiên, nên phải cực hơn khi đi tìm đất dụng võ. Nên kiểm tra sức khỏe định kỳ.", "ĐL-01, ĐL-03"]
  };
  var PHONG_THUY = ["Có quan niệm rằng khi cung khắc bản mệnh thì nên để ý chỗ đặt giường ngủ và hướng nhà.", "ĐL-03, TDN-03"];
  var NHAN_HOA = {
    sinh: ["{ten} hành {hanh} sinh bản mệnh: cách nghĩ, cách sống theo sao này thường tự nhiên và có lợi cho bạn.", "NH-03, NH-05"],
    dong: ["{ten} cùng hành {hanh} với bản mệnh: dễ hòa hợp với người và với chính tính này.", "NH-03"],
    khac: ["{ten} hành {hanh} khắc bản mệnh: dễ xung đột nội tâm, và cách nghĩ của bạn về điều sao này đại diện hay bị lệch. Đây không phải điều xấu, mà là bài học giúp tính cách hài hòa hơn.", "NH-03, NH-05, NH-07"],
    tonLuc: ["Bản mệnh khắc {ten} hành {hanh}: vẫn có lúc khó chịu, nhưng bạn thường tìm được cách giải quyết.", "NH-05"],
    hao: ["Bản mệnh sinh {ten} hành {hanh}: dễ hao tâm sức vì ôm việc của người khác, có lúc thấy chưa công bằng.", "NH-06"]
  };
  var VCD_HOA = ["Cung này vô chính diệu nên không có chính tinh để sinh khắc: bạn khá dễ sống với nhiều kiểu người.", "NH-04"];
  var CUU = {
    "Thái Dương": "bạn đi qua bằng ý chí và niềm tin",
    "Liêm Trinh": "bạn đi qua bằng ý chí và niềm tin",
    "Tử Vi": "bạn đi qua nhờ có nguồn lực, vị thế và tìm được người giỏi",
    "Thiên Phủ": "bạn đi qua nhờ có nguồn lực, vị thế và tìm được người giỏi",
    "Thái Âm": "bạn đi qua nhờ học cách cảm nhận và lắng nghe cơ thể"
  };
  var TUYET_XU = ["Cung khắc bản mệnh nhưng {sao} lại sinh bản mệnh: đây là cách Tuyệt xứ phùng sinh. Có những chuyện tưởng không qua được, rồi qua được và còn tốt hơn trước{cuu}.", "ĐL-04, VH-10"];
  var GIOI_HAN_DL = ["Địa lợi chỉ nói về cơ địa, không có nghĩa là sẽ không bao giờ mệt hay không gặp chuyện gì.", "ĐL-03"];

  function chinhVaSat(c) {
    if (c.sao.length) return c.sao.map(function (s) { return s.ten; });
    return c.phu.filter(function (p) { return SAT.indexOf(p.ten) >= 0; }).map(function (p) { return p.ten; });
  }
  function diaLoi(c, banMenh) {
    var h = HANH_CHI[TV.CHI.indexOf(c.chi)], q = quanHe(h, banMenh);
    return { hanh: h, quan: q, cau: DIA_LOI[q] };
  }
  // Mỗi sao một câu; khi cung trống chính tinh và cũng không có sát tinh thì trả câu vô chính diệu.
  function nhanHoa(c, banMenh) {
    var ds = chinhVaSat(c);
    if (!ds.length) return { quan: [], cau: [VCD_HOA] };
    var quan = [], cauRa = ds.map(function (t) {
      var q = quanHe(HANH_SAO[t], banMenh);
      quan.push(q);
      return [dien(NHAN_HOA[q][0], { ten: t, hanh: HANH_SAO[t] }), NHAN_HOA[q][1]];
    });
    if (!c.sao.length) cauRa.unshift(["Cung này vô chính diệu, nên tạm lấy sát tinh trong cung thay chính tinh khi xét độ hòa hợp.", "NH-04, TDN-04"]);
    return { quan: quan, cau: cauRa };
  }
  function tuyetXu(c, banMenh) {
    if (diaLoi(c, banMenh).quan !== "khac") return null;
    var chinh = c.sao.filter(function (s) { return quanHe(HANH_SAO[s.ten], banMenh) === "sinh"; }).map(function (s) { return s.ten; });
    if (chinh.length) {
      var cuu = chinh.map(function (t) { return CUU[t]; }).filter(Boolean)[0];
      return [dien(TUYET_XU[0], { sao: noi(chinh), cuu: cuu ? ", và " + cuu : "" }), TUYET_XU[1]];
    }
    var sat = c.phu.filter(function (p) { return SAT.indexOf(p.ten) >= 0 && quanHe(HANH_SAO[p.ten], banMenh) === "sinh"; }).map(function (p) { return p.ten; });
    if (sat.length) return [dien("Cung khắc bản mệnh nhưng {sao} lại sinh bản mệnh: vẫn tính là Tuyệt xứ phùng sinh, chỉ là trải nghiệm để đi qua thường nặng hơn.", { sao: noi(sat) }), "ĐL-04"];
    return null;
  }
  function soSat(c) { return c.phu.filter(function (p) { return SAT.indexOf(p.ten) >= 0; }).length; }
  function saoManh(c) { return c.sao.some(function (s) { return s.doSang === "M" || s.doSang === "V"; }); }

  TV.THIEN_DIA_NHAN = {
    HANH_SAO: HANH_SAO, HANH_CHI: HANH_CHI, SAT: SAT, NHOM_TEN: NHOM_TEN, GOC: GOC,
    quanHe: quanHe, nhomThaiTue: nhomThaiTue, diaLoi: diaLoi, nhanHoa: nhanHoa, tuyetXu: tuyetXu, soSat: soSat, saoManh: saoManh, noi: noi, dien: dien
  };

  /* ---------- Tám bộ sao ---------- */
  var BO = {
    "Tử Phủ Vũ Tướng Liêm": {
      la: ["Cả năm sao xoay quanh cái tôi và bản sắc riêng. Bạn khẳng định mình bằng cách nhận vai trò và gánh trách nhiệm của tập thể, lớn hay nhỏ tùy hoàn cảnh.", "BỘ-06, BỘ-02"],
      manh: ["Thế mạnh là điều hành, quản lý, xây dựng tổ chức và giữ vị thế. Bạn tự nhiên thấy được tổ chức đang cần gì, cần ai vào chỗ nào.", "BỘ-06"],
      vuong: ["Điều dễ vướng là tự phụ, bảo thủ, và thấy bó buộc trong chính vai trò của mình: muốn tự do mà vai trò không cho.", "BỘ-06"],
      nen: ["Thỉnh thoảng hãy tự hỏi cái tôi có đang lấn quá không. Biết giữ chừng mực thì người khác thấy bạn đáng tin, đáng nể.", "BỘ-02"],
      mau: "Sát Phá Tham"
    },
    "Sát Phá Tham": {
      la: ["Bạn học bằng cách làm, kỹ năng đến từ việc làm liên tục ngày qua ngày, và đi từ dự án này sang dự án khác.", "BỘ-06, BỘ-05"],
      manh: ["Thế mạnh là thực chiến, tiên phong và khai phá chỗ chưa ai làm.", "BỘ-06"],
      vuong: ["Điều dễ vướng là manh động, chạy theo thành tích cá nhân, lên nhanh xuống nhanh, và khó duy trì một thứ lâu dài.", "BỘ-06"],
      nen: ["Hãy tập ghi lại cách làm để người khác theo kịp, và có người giữ phần duy trì giúp bạn.", "BỘ-06"],
      mau: "Tử Phủ Vũ Tướng Liêm"
    },
    "Sát Phá Tham gia hội Tử Vũ Liêm": {
      la: ["Bạn vừa xông pha như một vị tướng, vừa biết quản trị và điều hành như một người đứng đầu.", "BỘ-02, BỘ-06"],
      manh: ["Thế mạnh là vừa dám làm vừa có kế hoạch, và biết dùng mối quan hệ, hậu thuẫn để đi xa.", "BỘ-06"],
      vuong: ["Điều dễ vướng là mâu thuẫn nội tại nhiều, lúc muốn phá lúc muốn giữ, và cái tôi có thể trở nên gay gắt.", "BỘ-02, BỘ-06"],
      nen: ["Khi thấy mình đổi ý liên tục, hãy dừng lại xem lúc này cần giữ hay cần phá, rồi nói rõ cho người cùng làm.", "BỘ-02"],
      mau: "Phủ Tướng triều viên"
    },
    "Phủ Tướng triều viên": {
      la: ["Bạn ít mong cầu danh phận cao, mà thích vị trí đảm nhiệm, phò tá, hậu thuẫn và làm tròn vai trò. Bạn trọng lời hứa và trách nhiệm.", "BỘ-06"],
      manh: ["Thế mạnh là thương lượng, tìm giải pháp đôi bên cùng lợi, quản lý tầm trung và đi sâu tìm điều đúng đắn.", "BỘ-06"],
      vuong: ["Điều dễ vướng là thụ động, chịu đựng quá mức và khó mở lòng, nên người gần bạn luôn thấy có một khoảng không chạm tới được.", "BỘ-06"],
      nen: ["Hãy nói ra khi đã quá sức, và chọn nơi thật sự trọng dụng mình. Nhịn lâu không làm vấn đề tự hết.", "BỘ-06"],
      mau: "Sát Phá Tham gia hội Tử Vũ Liêm"
    },
    "Cơ Nguyệt Đồng Lương": {
      la: ["Bạn thiên về tư duy, thích hiểu tường tận và đứng phía sau hơn là lộ mặt. Đã nghiên cứu cái gì là đi đến nơi đến chốn.", "BỘ-ÂM-00, BỘ-06"],
      manh: ["Thế mạnh là nghiên cứu sâu, sắp xếp hệ thống và tổng hợp kiến thức thành phương pháp.", "BỘ-06"],
      vuong: ["Điều dễ vướng là nặng lý thuyết, để chính điều mình biết cản bước hành động, và khó diễn đạt cho người khác hiểu.", "BỘ-06"],
      nen: ["Hãy đem thứ mình biết ra thử trong thực tế sớm hơn, và tập nói theo cách của người nghe.", "BỘ-06"],
      mau: "Cự Nhật"
    },
    "Cự Nhật": {
      la: ["Bạn sống theo cách riêng, thích nói ra quan điểm, thích đi ra ngoài và hoạt động độc lập.", "BỘ-06"],
      manh: ["Thế mạnh là hùng biện, trình bày, ngoại giao, biết chọn cách nói hợp với người nghe, và tìm được cách làm riêng trong lĩnh vực nhiều người đã làm.", "BỘ-06"],
      vuong: ["Điều dễ vướng là chủ quan, áp đặt, dễ gặp thị phi, và có những giai đoạn phải xa nơi quen thuộc.", "BỘ-06"],
      nen: ["Hãy để người khác nói hết trước khi kết luận, và học thêm cách nghĩ có hệ thống của người làm nghiên cứu.", "BỘ-06"],
      mau: "Cơ Nguyệt Đồng Lương"
    },
    "Cơ Cự Đồng": {
      la: ["Bạn lanh, nhạy với tình huống và với người, ứng biến nhanh. Bạn vừa thể hiện được tài năng vừa chiều được ý người khác.", "BỘ-06"],
      manh: ["Thế mạnh là ứng biến, truyền thông, dịch vụ và tư vấn.", "BỘ-06"],
      vuong: ["Điều dễ vướng là thiếu ổn định, đi theo chiều ngang nhiều hơn chiều sâu, và dễ mất kiểm soát khi xoay vòng nhiều việc.", "BỘ-06"],
      nen: ["Hãy xây một quy trình làm đều tay, và giữ lại phần kết quả thay vì xoay hết vào chỗ mới.", "BỘ-06"],
      mau: "Âm Dương Lương"
    },
    "Âm Dương Lương": {
      la: ["Bạn đi theo chiều sâu: học bài bản từ nền tảng, để ý từng chi tiết nhỏ, và muốn vào lĩnh vực nào thì giỏi thật ở lĩnh vực đó. Bạn thích chỉ dẫn và giúp người.", "BỘ-06"],
      manh: ["Thế mạnh là xây dựng phác đồ, quy trình và chiến lược dài hạn, kết hợp được nhiều khâu.", "BỘ-06"],
      vuong: ["Điều dễ vướng là làm theo cách quá riêng khiến người khác khó phối hợp, đã tin thì khó đổi, nhìn vấn đề từ góc của mình, và khó nói ra cảm xúc.", "BỘ-06"],
      nen: ["Hãy giải thích lý do khi giao kế hoạch cho người khác, và tập nói điều mình cảm thấy trước khi nó dồn lại.", "BỘ-06"],
      mau: "Cơ Cự Đồng"
    }
  };
  var KHONG_RO_BO = ["Ba cung Mệnh, Tài, Quan của bạn không khớp trọn với bộ nào trong tám bộ đã có trong bài giảng, nên phần này chưa kết luận.", "BỘ-02"];
  var PHA_CACH = ["Bộ thiếu sao không có nghĩa là xấu. Những bộ pha trộn thường kém ổn định hơn nhưng sáng tạo hơn.", "BỘ-02"];

  function xetBo(la, iMenh) {
    var co = {};
    [iMenh, m12(iMenh + 4), m12(iMenh + 8)].forEach(function (i) {
      la.cung[i].sao.forEach(function (s) { co[s.ten] = 1; });
    });
    var n = function (a) { return a.filter(function (t) { return co[t]; }).length; };
    var spt = n(["Thất Sát", "Phá Quân", "Tham Lang"]), tvl = n(["Tử Vi", "Vũ Khúc", "Liêm Trinh"]), pt = n(["Thiên Phủ", "Thiên Tướng"]);
    var am = n(["Thiên Cơ", "Thái Âm", "Thiên Đồng", "Thiên Lương", "Cự Môn", "Thái Dương"]);
    if (!am) {
      if (spt && tvl) return "Sát Phá Tham gia hội Tử Vũ Liêm";
      if (spt) return "Sát Phá Tham";
      if (tvl) return "Tử Phủ Vũ Tướng Liêm";
      if (pt) return "Phủ Tướng triều viên";
      return null;
    }
    if (spt || tvl || pt) return null;
    var cCo = co["Thiên Cơ"], cDong = co["Thiên Đồng"], cCu = co["Cự Môn"], cNhat = co["Thái Dương"], cAm = co["Thái Âm"], cLuong = co["Thiên Lương"];
    if (cCo && cAm && cDong && cLuong) return "Cơ Nguyệt Đồng Lương";
    if (cCo && cDong && cCu) return "Cơ Cự Đồng";
    if (cNhat && cLuong && cAm) return "Âm Dương Lương";
    if (cNhat && cCu) return "Cự Nhật";
    return null;
  }

  /* ---------- Vòng Trường Sinh ---------- */
  var VONG = [
    { sao: ["Trường Sinh", "Đế Vượng", "Mộ"], t: ["Mệnh ở nhóm năng động: bạn tự tin, dám lao vào và học hỏi, thích nghi rất nhanh, sẵn sàng làm lại khi vấp.", "TS-07"] },
    { sao: ["Quan Đới", "Bệnh", "Thai"], t: ["Mệnh ở nhóm vì người: bạn lo cho mình và người xung quanh, gánh vác nhiều chuyện, nên cũng hay lo và có lúc cằn nhằn.", "TS-07"] },
    { sao: ["Lâm Quan", "Tử", "Dưỡng"], t: ["Mệnh ở nhóm thuần thục: bạn muốn vươn tới đỉnh cao của một lĩnh vực, giỏi thật nhưng đổi chậm, và khó rời cái đã gây dựng.", "TS-07"] },
    { sao: ["Mộc Dục", "Suy", "Tuyệt"], t: ["Mệnh ở nhóm khám phá: bạn tò mò, sáng tạo, có nét khác người. Nhóm này rất cần được dẫn dắt và chọn đúng môi trường.", "TS-07"] }
  ];

  /* ---------- Mệnh và Thân ---------- */
  var MOC_THAN = {
    "Tài Bạch": "từ lúc bạn bắt đầu kiếm tiền",
    "Phu Thê": "từ khi bạn có một gắn bó lâu dài",
    "Quan Lộc": "từ khi bạn đi làm"
  };
  var TH = {
    tom: "Bộ sao của bạn là {bo}. Về thế đứng, bạn thuộc {goc}. Bản mệnh là {banMenh}, hành {hanh}. Hãy đọc phần này trước, rồi mới vào từng cung.",
    tomMa: "BỘ-01, TDN-02",
    moBo: ["Bộ sao xét ở tam hợp Mệnh, Tài, Quan: nó cho biết kiểu người và kiểu làm việc của bạn. Tuần, Triệt không làm mất sao trong bộ.", "BỘ-01"],
    truocSau: "Mệnh là tính thể hiện rõ trước tuổi 30, Thân là tính rõ dần về sau: {truoc}, về sau nghiêng về {sau}.",
    truocSauMa: "TS-10",
    dongCung: ["Thân cùng cung với Mệnh: điều bạn nghĩ và điều bạn làm rất liền nhau, nên tính này đi suốt đời.", "TS-10"],
    cungTamHop: ["Thân nằm cùng tam hợp với Mệnh: suy nghĩ và hành động cùng một hướng, người khác dễ hiểu bạn hơn.", "THÂN-KHÁC-02"],
    khacTamHop: ["Thân khác tam hợp với Mệnh: hành động hay bị người ngoài kéo đi, nghĩ một đằng làm nhanh một nẻo, nên có lúc người khác không hiểu bạn. Ưu điểm là bạn linh hoạt hơn. Nên chậm lại một nhịp trước khi hành động.", "THÂN-KHÁC-02"],
    khacBo: "Suy nghĩ của bạn theo bộ {boMenh}, còn cách hành động theo bộ {boThan}. Sống lâu bạn sẽ học được tính của cả hai.",
    khacBoMa: "THÂN-KHÁC-02",
    moc: "Với Thân cư {cu}, tính của cung Thân thường rõ dần {moc}.",
    mocMa: "TS-10",
    vcdMenh: "cung Mệnh vô chính diệu nên bạn linh hoạt theo hoàn cảnh",
    achu: "Bạn sinh năm can {can}, sao nuôi gốc rễ là {sao}, đang ở cung {cung}. Đầu tư thời gian và công sức vào khía cạnh này giúp bạn củng cố nền tảng bên trong.",
    achuMa: "ACHU-01, ACHU-02",
    cucMa: "ACHU-02, TẦNG-01",
    tuHoa: {
      "Hóa Lộc": ["Hóa Lộc ở {cung}: khía cạnh này dễ chuyển biến có lợi khi bạn chịu gieo nhân duyên, và bạn hứng thú với nó.", "TH4-04"],
      "Hóa Quyền": ["Hóa Quyền ở {cung}: đây là nơi bạn xông xáo, chủ động can thiệp và cậy vào nó để giải quyết việc.", "TH4-07"],
      "Hóa Khoa": ["Hóa Khoa ở {cung}: đây là nơi bạn biết tự cân chỉnh, hoặc có người khuyên giúp lấy lại bình tĩnh.", "TH4-06"]
    },
    hoaKy: ["Hóa Kỵ ở {cung}: đây là nơi bạn hay lo. Ngắn hạn dễ rắc rối, hiểu lầm, nhưng về lâu dài chính nó cho bạn nhiều trải nghiệm và trí khôn nhất.", "TH4-05, VK-19"],
    manh: ["Sao ở {cung} sáng: khi có biến động, bạn đứng vững hơn và thường không quá nặng.", "VH-03, VH-07"],
    catTinh: ["{sao} ở tam hợp Mệnh, Tài, Quan: bạn dễ có người giúp và dễ phát triển hơn khi chịu mở lời.", "BỘ-02"],
    ham: ["{sao} hãm ở {cung}: sao không mất năng lực mà chỉ không ổn định. Quyết định liên quan đến khía cạnh này nên cân nhắc nhiều lần.", "HÃM-02"],
    khongKiep: ["{sao} ở {cung}: điều bạn đạt được ở khía cạnh này có thể kèm cảm giác khó chịu, và nên kiểm kỹ trước khi đặt nhiều vào đó.", "ST-03, ST-08"],
    nhieuSat: ["{cung} có từ ba sát tinh trở lên: đây là nơi bạn trưởng thành qua va chạm. Có sao tốt dẫn dắt thì tính tốt của sát tinh lộ ra nhiều hơn.", "ST-04, ST-08"],
    doc: { hoaKy: "Hóa Kỵ nằm ở đây", ham: "có sao hãm ở cung quan trọng", than: "Thân cư ở đây", menh: "cung gốc của lá số", sat: "có nhiều sát tinh" },
    chuaKy: ["Chưa xác định được vị trí Hóa Kỵ của lá số.", "TH4-05"],
    goiY: ["Lá số cho thấy tiềm năng và tố chất, còn bộc lộ theo hướng nào tùy nỗ lực và lựa chọn sống của bạn.", "TIỀM-NĂNG-01"]
  };

  var SECTION = { "Mệnh": "luan-menh", "Tật Ách": "luan-tat", "Quan Lộc": "luan-quan", "Tài Bạch": "luan-tai", "Phu Thê": "luan-phu" };
  function idCung(ten) {
    if (SECTION[ten]) return SECTION[ten];
    var d = TV.LUAN_CUNG_DATA && TV.LUAN_CUNG_DATA[ten];
    return d ? "luan-" + d.id : null;
  }
  function tuKhoaCung(c) {
    var S = TV.LUAN_MENH_DATA.SAO;
    if (!c.sao.length) return null;
    return noi(c.sao.map(function (s) { return S[s.ten] ? S[s.ten].tuKhoa : s.ten; }));
  }
  function viTriPhu(la, ten) {
    for (var i = 0; i < 12; i++) if (la.cung[i].phu.some(function (p) { return p.ten === ten; })) return i;
    return -1;
  }
  var ACHU = { "Giáp": "Cự Môn", "Ất": "Thất Sát", "Bính": "Thiên Tướng", "Đinh": "Thiên Cơ", "Mậu": "Liêm Trinh", "Kỷ": "Thiên Lương", "Canh": "Vũ Khúc", "Tân": "Phá Quân", "Nhâm": "Tham Lang", "Quý": "Thái Dương" };

  function luanTongHop(la) {
    var R = la.raw, iM = R.menh, cM = la.cung[iM], hanh = la.banMenh.hanh;
    var iT = -1;
    la.cung.forEach(function (c, i) { if (c.laThan) iT = i; });
    var cT = la.cung[iT];

    // 1. Bộ sao
    var tenBo = xetBo(la, iM);
    var bo = tenBo ? {
      ten: tenBo, la: BO[tenBo].la, manh: BO[tenBo].manh, vuong: BO[tenBo].vuong, nen: BO[tenBo].nen,
      mau: ["Bộ ở tam hợp Thiên Di của bạn là " + BO[tenBo].mau + ": đây vừa là hình mẫu vừa là kiểu người bạn hay gặp và cần học.", "BỘ-04"]
    } : { ten: null, la: KHONG_RO_BO };

    // 2. Mệnh và Thân
    var mt = [];
    var kM = tuKhoaCung(cM), kT = tuKhoaCung(cT);
    if (iT === iM) mt.push(TH.dongCung);
    else {
      mt.push([dien(TH.truocSau, { truoc: kM ? "trước đó bạn " + kM : "trước đó " + TH.vcdMenh, sau: kT ? "việc " + kT : "sự linh hoạt theo hoàn cảnh" }), TH.truocSauMa]);
      var cungTam = m12(iT - iM) % 4 === 0;
      mt.push(cungTam ? TH.cungTamHop : TH.khacTamHop);
      if (!cungTam) {
        var boT = xetBo(la, iT);
        if (tenBo && boT && boT !== tenBo) mt.push([dien(TH.khacBo, { boMenh: tenBo, boThan: boT }), TH.khacBoMa]);
      }
      if (MOC_THAN[la.thanCu]) mt.push([dien(TH.moc, { cu: la.thanCu, moc: MOC_THAN[la.thanCu] }), TH.mocMa]);
    }

    // 3. Thiên thời của gốc
    var goc = GOC[nhomThaiTue(R.chi, iM)];

    // 4. Địa lợi: Mệnh, rồi Thân
    var dl = [], nc = [], coKhac = false;
    [["Cung Mệnh", cM], ["Cung Thân", cT]].forEach(function (x, j) {
      if (j === 1 && iT === iM) return;
      var d = diaLoi(x[1], hanh);
      if (d.quan === "khac") coKhac = true;
      dl.push([x[0] + " ở " + x[1].chi + " hành " + d.hanh + ", bản mệnh của bạn hành " + hanh + ". " + d.cau[0], d.cau[1]]);
      var tx = tuyetXu(x[1], hanh);
      if (tx) dl.push(tx);
    });
    dl.push(GIOI_HAN_DL);
    if (coKhac) nc.push(PHONG_THUY);

    // 5. Nhân hòa: sao ở Mệnh và Thân
    var nh = nhanHoa(cM, hanh).cau.slice();
    if (iT !== iM) nhanHoa(cT, hanh).cau.forEach(function (c) { if (!nh.some(function (x) { return x[0] === c[0]; })) nh.push(c); });

    // 6. Vòng Trường Sinh của tam hợp Mệnh
    var vong = VONG.filter(function (v) { return v.sao.indexOf(cM.truongSinh) >= 0; })[0];

    // 7. Điểm tựa và điều cần để ý
    var tua = [], deY = [], doc = [];
    var themDoc = function (ten, ly) {
      var id = idCung(ten);
      if (id && !doc.some(function (x) { return x.id === id; })) doc.push({ id: id, ten: ten, ly: ly });
    };
    themDoc(cM.ten, TH.doc.menh);
    ["Hóa Lộc", "Hóa Quyền", "Hóa Khoa"].forEach(function (h) {
      var i = viTriPhu(la, h);
      if (i >= 0) tua.push([dien(TH.tuHoa[h][0], { cung: la.cung[i].ten }), TH.tuHoa[h][1]]);
    });
    if (saoManh(cM)) tua.push([dien(TH.manh[0], { cung: cM.ten }), TH.manh[1]]);
    if (iT !== iM && saoManh(cT)) tua.push([dien(TH.manh[0], { cung: "cung Thân" }), TH.manh[1]]);
    var tamMenh = [iM, m12(iM + 4), m12(iM + 8)];
    var phuTam = {};
    tamMenh.forEach(function (i) { la.cung[i].phu.forEach(function (p) { phuTam[p.ten] = 1; }); });
    [["Tả Phù", "Hữu Bật"], ["Thiên Khôi", "Thiên Việt"]].forEach(function (cap) {
      var co = cap.filter(function (t) { return phuTam[t]; });
      if (co.length) tua.push([dien(TH.catTinh[0], { sao: noi(co) }), TH.catTinh[1]]);
    });

    var iKy = viTriPhu(la, "Hóa Kỵ");
    if (iKy >= 0) {
      deY.push([dien(TH.hoaKy[0], { cung: la.cung[iKy].ten }), TH.hoaKy[1]]);
      themDoc(la.cung[iKy].ten, TH.doc.hoaKy);
    } else deY.push(TH.chuaKy);
    var quanTrong = tamMenh.slice();
    if (quanTrong.indexOf(iT) < 0) quanTrong.push(iT);
    quanTrong.forEach(function (i) {
      var c = la.cung[i];
      var ham = c.sao.filter(function (s) { return s.doSang === "H"; }).map(function (s) { return s.ten; });
      if (ham.length) {
        deY.push([dien(TH.ham[0], { sao: noi(ham), cung: c.ten }), TH.ham[1]]);
        themDoc(c.ten, TH.doc.ham);
      }
      var kk = c.phu.filter(function (p) { return p.ten === "Địa Không" || p.ten === "Địa Kiếp"; }).map(function (p) { return p.ten; });
      if (kk.length) deY.push([dien(TH.khongKiep[0], { sao: noi(kk), cung: c.ten }), TH.khongKiep[1]]);
      if (soSat(c) >= 3) {
        deY.push([dien(TH.nhieuSat[0], { cung: c.ten }), TH.nhieuSat[1]]);
        themDoc(c.ten, TH.doc.sat);
      }
    });
    if (iT !== iM) themDoc(la.thanCu, TH.doc.than);

    // 8. Nâng cao: sao nuôi gốc rễ, hoàn cảnh sống
    var tenCan = TV.CAN[R.can], saoA = ACHU[tenCan], iA = saoA ? R.viTriGoc[saoA] : undefined;
    if (saoA && iA !== undefined) nc.push([dien(TH.achu, { can: tenCan, sao: saoA, cung: la.cung[iA].ten }), TH.achuMa]);

    // 9. Thế tam hợp của cung Mệnh (K3, B1-TH-01); mốc Tuần Triệt ở Mệnh (B1-CT-05); sao "hưởng" (B1-NH-06)
    var theTH = THE_TAM_HOP[iM % 4];
    var mocTT = R.soCuc + 30;
    if (cM.triet) deY.push([dien(TT_MOC.triet, { t: mocTT }), TT_MOC.ma]);
    if (cM.tuan) deY.push([dien(TT_MOC.tuan, { t: mocTT }), TT_MOC.ma]);
    nc.push(HUONG_SAO);
    // Nguồn ngoài (Nam Việt), Sang chốt F#24: chỉ ở Nâng cao, nói song song với lời thầy.
    var iVT = viTriPhu(la, "Văn Tinh");
    if (iVT >= 0) nc.push([dien(NV_NC.vanTinh, { cung: la.cung[iVT].ten }), NV_NC.vanTinhMa]);
    if (viTriPhu(la, "Hóa Khoa") >= 0) nc.push(NV_NC.khoa);
    // Kỹ thuật bay Hóa theo can cung, thầy dạy để tham khảo (22 PH-02, PH-03); Sang chốt đưa vào Nâng cao 2026-11-25.
    bayHoa(la).forEach(function (x) { nc.push(x); });
    lqlTonghop(la).forEach(function (x) { nc.push(x); });
    tkNangCao(la, cM, cT, iM, iT).forEach(function (x) { nc.push(x); });
    var iTru = viTriPhu(la, "Thiên Trù");
    if (iTru >= 0) nc.push([dien(NV_NC.tru, { cung: la.cung[iTru].ten }), NV_NC.truMa]);

    var tom = [dien(TH.tom, { bo: tenBo || "chưa xác định", goc: goc.ten.replace("Gốc", "gốc"), banMenh: la.banMenh.ten, hanh: hanh }), TH.tomMa];
    return {
      tom: tom, moBo: TH.moBo, bo: bo, phaCach: PHA_CACH, menhThan: mt, theTamHop: theTH, thienThoi: goc, diaLoi: dl, nhanHoa: nh,
      vong: vong ? [dien("Cung Mệnh đóng " + cM.truongSinh + ". " + vong.t[0], {}), vong.t[1]] : null,
      diemTua: tua, deY: deY, doc: doc, nangCao: nc, goiY: TH.goiY
    };
  }

  TV.HANH_SAO = HANH_SAO;
  TV.luanTongHop = luanTongHop;
  TV.xetBoSao = xetBo;
  TV.LUAN_TONG_DATA = { GOC: GOC, DIA_LOI: DIA_LOI, PHONG_THUY: PHONG_THUY, NHAN_HOA: NHAN_HOA, VCD_HOA: VCD_HOA, TUYET_XU: TUYET_XU, GIOI_HAN_DL: GIOI_HAN_DL, BO: BO, KHONG_RO_BO: KHONG_RO_BO, PHA_CACH: PHA_CACH, VONG: VONG.map(function (v) { return v.t; }), TH: TH };
})();
=======
/* Luận tổng hợp toàn lá số: bộ sao, Mệnh và Thân, Thiên Địa Nhân, vòng Trường Sinh, điểm tựa, điều cần để ý.
   Không lặp lời từng cung: chỉ nối các lớp lại và trỏ về cung cần đọc.
   Quy ước như luan-menh.js: mỗi câu là [lời, mã]; SUY = [Mình suy ra], chờ Sang duyệt.
   Phần Thiên Địa Nhân để chung cho luan-van.js qua TV.THIEN_DIA_NHAN. */
(function () {
  "use strict";
  var TV = window.TV = window.TV || {};

  function dien(mau, o) { return mau.replace(/\{(\w+)\}/g, function (_, k) { return o[k] === undefined ? "" : o[k]; }); }
  function noi(a) { return a.length < 2 ? (a[0] || "") : a.slice(0, -1).join(", ") + " và " + a[a.length - 1]; }
  function m12(x) { return ((x % 12) + 12) % 12; }

  /* ---------- Ngũ hành ---------- */
  var HANH_SAO = {
    "Tử Vi": "Thổ", "Thiên Phủ": "Thổ", "Thiên Tướng": "Thủy", "Liêm Trinh": "Hỏa", "Vũ Khúc": "Kim", "Thất Sát": "Kim", "Phá Quân": "Thủy",
    "Tham Lang": "Mộc", "Thái Dương": "Hỏa", "Thái Âm": "Thủy", "Thiên Lương": "Thổ", "Thiên Cơ": "Mộc", "Thiên Đồng": "Thủy", "Cự Môn": "Thủy",
    "Địa Không": "Hỏa", "Địa Kiếp": "Hỏa", "Hỏa Tinh": "Hỏa", "Linh Tinh": "Hỏa", "Kình Dương": "Kim", "Đà La": "Kim"
  };
  var HANH_CHI = ["Thủy", "Thổ", "Mộc", "Mộc", "Thổ", "Hỏa", "Hỏa", "Thổ", "Kim", "Kim", "Thổ", "Thủy"];
  var SINH = { "Kim": "Thủy", "Thủy": "Mộc", "Mộc": "Hỏa", "Hỏa": "Thổ", "Thổ": "Kim" };
  var KHAC = { "Kim": "Mộc", "Mộc": "Thổ", "Thổ": "Thủy", "Thủy": "Hỏa", "Hỏa": "Kim" };
  var SAT = ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp"];

  // Quan hệ của x với bản mệnh m.
  function quanHe(x, m) {
    if (x === m) return "dong";
    if (SINH[x] === m) return "sinh";
    if (KHAC[x] === m) return "khac";
    if (SINH[m] === x) return "hao";
    return "tonLuc";
  }

  /* ---------- Thiên thời: nhóm của vòng Thái Tuế, tính theo chi năm sinh ---------- */
  var NHOM_TEN = ["Thái Tuế, Quan Phù, Bạch Hổ", "Thiếu Dương, Tử Phù, Phúc Đức", "Tang Môn, Tuế Phá, Điếu Khách", "Thiếu Âm, Long Đức, Trực Phù"];
  function nhomThaiTue(chiNam, i) { return m12(i - chiNam) % 4; }

  var GOC = [
    {
      ten: "Gốc Thái Tuế",
      loi: [
        ["Điều bạn mong cầu là cân đối, chấn chỉnh lại mọi thứ và chính mình. Bạn nặng chuyện phải trái, và mạnh ở chỗ nói được làm được.", "TDN-06, TDN-07"],
        ["Thế mạnh của bạn là uy tín cá nhân: người ta thấy an toàn khi làm việc cùng bạn. Con đường này không êm, thường phải trầy trật rồi mới thấy xứng đáng.", "TDN-02, TDN-07"]
      ],
      nen: [["Giữ lời và giữ công bằng. Tự làm mất uy tín là tự phá đi cái thế của mình.", "TDN-02"]]
    },
    {
      ten: "Gốc Thiếu Dương (Thiên Không)",
      loi: [
        ["Câu chuyện của bạn là hàm dưỡng và hòa hợp hơn là thắng thua đúng sai. Bạn thông minh, sáng suốt, và giỏi xoay một tình hình rất tệ thành tốt.", "TDN-09, TDN-10"],
        ["Bạn phát triển tốt nhất khi làm việc gì đó để mình và mọi người cùng tốt lên. Khi bắt đầu nghĩ mình thiệt hơn ai, mọi thứ hay chững lại.", "TDN-02, TDN-10"]
      ],
      nen: [["Đã được điều mình cần thì dừng, đừng lấn thêm. Khi thấy mình nói về con người mà chỉ còn con số, đó là lúc nên lùi lại.", "TDN-09, TDN-10"]]
    },
    {
      ten: "Gốc Tuế Phá",
      loi: [
        ["Khí chất của bạn hơi ưu tư, và bạn hay đứng về phía người chịu bất công. Bạn nặng chuyện phải trái, gặp điều sai thì muốn thay đổi tận gốc.", "TDN-08"],
        ["Người ta tìm đến bạn khi có việc khó không ai làm: uy tín của bạn nằm ở năng lực và độ chịu khó.", "TDN-08"]
      ],
      nen: [["Điều bạn cần nhất là nghị lực, và điều nên tránh là bất mãn với những thứ mình không thay đổi được. Đích đến là thắng chính mình, không phải thắng người khác.", "TDN-08"]]
    },
    {
      ten: "Gốc Thiếu Âm, Long Đức",
      loi: [
        ["Khí chất của bạn linh hoạt: bạn tìm cách làm cho tình hình dịu đi, thêm một chuyện không bằng bớt một chuyện. Lâu dài bạn được lòng người và giỏi giữ hòa khí.", "TDN-11"],
        ["Khi thương lượng bạn hay nhường phần hơn, nên dễ nhận ít hơn công sức đã bỏ ra.", "TDN-11"],
        ["Mặt trái là dễ nghĩ mình chưa xứng đáng, ôm nhiều việc mà không dám đòi phần của mình.", "B1-TT-01"]
      ],
      nen: [
        ["Chiến lược hợp với bạn là cho thêm giá trị ngoài điều người ta mong. Hãy tập nghĩ thoáng và nói ra khi thấy thiệt, đừng ôm trong lòng.", "TDN-11"],
        ["Bài học của bạn là giữ và bảo vệ sự bình an của chính mình.", "B1-TT-01"]
      ]
    }
  ];

  /* ---------- Thế tam hợp của cung Mệnh (K3, B1-TH-01), theo chỉ số cung % 4 ---------- */
  var THE_TAM_HOP = [
    [["Cung Mệnh nằm ở thế Thân Tý Thìn (Thủy): thế thống trị và đồng hóa. Bạn thích nghi nhanh, hay được người trên, bạn bè và đồng nghiệp giúp; ra ngoài mà phải đối chọi thì thường thắng.", "B1-TH-01"],
     ["Điều nên để ý: lúc rảnh rỗi dễ nông nổi, sống buông, rồi về sau tự sinh chuyện.", "B1-TH-01"]],
    [["Cung Mệnh nằm ở thế Tỵ Dậu Sửu (Kim): thế góc trời riêng. Bạn sống theo nguyên tắc của mình, ít xã giao, có qua có lại; người xung quanh hay áp đặt, hoặc giúp rồi muốn được đáp lại.", "B1-TH-01"],
     ["Điều nên để ý: thiếu khéo léo thì dễ bị xa cách. Với bạn, gia đình là chỗ quan trọng nhất; nên xem thêm hai cung giáp Mệnh.", "B1-TH-01"]],
    [["Cung Mệnh nằm ở thế Dần Ngọ Tuất (Hỏa): thế chinh phục. Bạn có nội lực và tham vọng sẵn; môi trường bên ngoài giúp mà cũng hay áp đảo, nên bạn lớn nhanh nhất ở nơi có cạnh tranh.", "B1-TH-01"],
     ["Điều nên để ý: cái tôi cao, khó nhường, dễ va chạm với người thân cận. Bài học là thắng chính mình.", "B1-TH-01"]],
    [["Cung Mệnh nằm ở thế Hợi Mão Mùi (Mộc): thế cho đi. Dù muốn hay không, bạn hay ở vai truyền đạt và lo cho cộng đồng; ra ngoài thường phải nhường.", "B1-TH-01"],
     ["Điều nên để ý: cho nhiều mà không giữ lại gì cho mình. Xem thêm cung Điền Trạch và Tử Tức để biết mình nhận lại được những gì.", "B1-TH-01"]]
  ];
  var TT_MOC = {
    triet: "Cung Mệnh có Triệt: thời trẻ dễ vất vả hơn, và sức cản của Triệt yếu dần từ khoảng {t} tuổi (số cục cộng 30).",
    tuan: "Cung Mệnh có Tuần: ảnh hưởng của Tuần rõ dần từ khoảng {t} tuổi (số cục cộng 30).",
    ma: "B1-CT-05"
  };
  var HUONG_SAO = ["Sao ở Mệnh kể những chuyện đời bạn hay gặp; còn tính cách nghiêng theo sao bạn \"hưởng\" trong Mệnh, Tài, Quan, thường là sao cùng hành với bản mệnh.", "B1-NH-06"];

  /* ---------- Nguồn tiền và nhược cung theo can cung (22 PH-02, PH-03) ---------- */
  var BAY = {
    moTien: "Nguồn tiền hợp với bạn: chính tinh {sao} ở cung {goc} được Hóa Lộc bởi can của cung {nguon}. Cung nào đem Lộc về như vậy thì chịu làm việc của cung đó, tiền thường tự đến.",
    tien: {
      "Quan Lộc": "nhận việc chuyên môn, làm tự do, làm giúp việc cho người khác, hoặc góp sức vào việc kinh doanh của mình hay của người khác",
      "Nô Bộc": "đi làm công hưởng lương, hoặc được bạn bè góp vốn",
      "Phúc Đức": "mở cửa hàng nhỏ, bán hàng trên mạng, hoặc biến sở thích thành việc nhận đặt làm",
      "Phu Thê": "người bạn đời, hoặc một công việc thứ hai bên cạnh việc chính",
      "Tử Tức": "nhân sự cấp dưới, sản phẩm tự tay làm ra, hoặc học trò",
      "Tật Ách": "những việc dùng chính thân thể và vóc dáng: làm mẫu, huấn luyện thể chất, yoga; hoặc ngành bảo hiểm",
      "Điền Trạch": "duyên với nhà đất: mua bán, môi giới",
      "Thiên Di": "làm việc từ xa, làm với người ở nơi khác, hoặc nhờ xuất hiện trước công chúng mà có tiếng",
      "Huynh Đệ": "làm chung với anh em, được anh em giúp, hoặc đi làm hưởng lương",
      "Phụ Mẫu": "kiếm tiền bằng đầu óc, hoặc được cấp trên quý mà giúp. Nên đầu tư học những môn cần trí tuệ"
    },
    tienMa: "PH-02",
    moNhuoc: "Nhược cung của bạn là cung {cung}: can của cung này làm chính tinh {sao} ở Phụ Mẫu Hóa Kỵ. Nhược cung không phải cung bỏ đi; đó là khía cạnh bạn coi trọng đến mức dễ mất sáng suốt, dễ làm liều và ngại sửa, rồi ảnh hưởng tới tiếng tăm. Biết điều này là cơ hội để tỉnh lại khi thấy mình đang chịu áp lực ở đó.",
    nhuoc: {
      "Phu Thê": "Với cung Phu Thê: chuyện tình cảm và vai trò của bạn trong công việc dễ kéo theo tiếng tăm; quá coi trọng vai trò thì dễ làm liều.",
      "Quan Lộc": "Với cung Quan Lộc: quá coi trọng công việc nên có lúc nói cho xong chuyện hoặc không thấy mình sai; ngoài hai điều đó bạn vẫn thương người.",
      "Nô Bộc": "Với cung Nô Bộc: dễ quá tay với bạn bè, hoặc cho bạn mượn danh của mình rồi chịu tiếng thay.",
      "Tật Ách": "Với cung Tật Ách: có những lúc tự vệ quá mức khi bị dồn vào thế khó. Đây không có nghĩa bạn là người dữ."
    },
    nhuocMa: "PH-03",
    khongNhuoc: ["Cung Phụ Mẫu của bạn chỉ có chính tinh không hóa (Thất Sát, Thiên Phủ hoặc Thiên Tướng), nên lá số không có nhược cung theo cách xem này.", "PH-03"]
  };
  function chinhTen(c) { return c.sao.map(function (s) { return s.ten; }); }
  function cungCoCan(la, can) { return la.cung.filter(function (c) { return c.can === can; }); }
  function bayHoa(la) {
    var ra = [], C = la.cung, iM = la.raw.menh;
    var cTai = C.filter(function (c) { return c.ten === "Tài Bạch"; })[0];
    var goc = cTai && chinhTen(cTai).length ? cTai : C[iM];
    chinhTen(goc).forEach(function (sao) {
      TV.TU_HOA.forEach(function (bo, ci) {
        if (bo[0] !== sao) return;
        cungCoCan(la, TV.CAN[ci]).forEach(function (n) {
          if (n.ten === goc.ten || !BAY.tien[n.ten]) return;
          ra.push([dien(BAY.moTien, { sao: sao, goc: goc.ten, nguon: n.ten }) + " Với cung " + n.ten + ": " + BAY.tien[n.ten] + ".", BAY.tienMa]);
        });
      });
    });
    var cPM = C.filter(function (c) { return c.ten === "Phụ Mẫu"; })[0];
    if (!cPM || !chinhTen(cPM).length) return ra;
    var coNhuoc = false;
    chinhTen(cPM).forEach(function (sao) {
      TV.TU_HOA.forEach(function (bo, ci) {
        if (bo[3] !== sao) return;
        cungCoCan(la, TV.CAN[ci]).forEach(function (n) {
          if (n.ten === "Phụ Mẫu") return;
          coNhuoc = true;
          ra.push([dien(BAY.moNhuoc, { cung: n.ten, sao: sao }) + (BAY.nhuoc[n.ten] ? " " + BAY.nhuoc[n.ten] : ""), BAY.nhuocMa]);
        });
      });
    });
    if (!coNhuoc && chinhTen(cPM).every(function (s) { return ["Thất Sát", "Thiên Phủ", "Thiên Tướng"].indexOf(s) >= 0; })) ra.push(BAY.khongNhuoc);
    return ra;
  }

  /* ---------- Nguồn ngoài TikTok (39), Sang chốt J#49, J#50: chỉ ở Nâng cao ---------- */
  var TK = {
    vaiTro: {
      "Thiên Cơ": "vai tham mưu, nghĩ cách và đưa phương án",
      "Thiên Phủ": "vai giữ tài chính, lo phần kinh tế của tập thể",
      "Thất Sát": "vai chấn chỉnh cái xấu, xử lý việc sai",
      "Thiên Tướng": "vai xây chiều sâu con người, lo đào tạo"
    },
    vaiTroMau: "Có cách xem cho rằng người có {sao} ở Mệnh, khi ở vị trí dẫn dắt, hợp nhất với {vai}.",
    vaiTroMa: "TK-LD-09",
    khoiViet: ["Cung Quan Lộc có {sao}: có cách xem cho rằng đây là điểm thuận cho đường công danh. Cũng theo cách xem này, cung Nô Bộc là chỗ dựa người ủng hộ: quyết định đúng còn cần đông người đi cùng.", "TK-LD-08"],
    tuanTriet: ["Cung {cung} có cả Tuần và Triệt: có cách xem cho rằng hai sao trung hòa nhau, khía cạnh này giữ ở mức bình hòa, khó bung ra, và khi đến tận cùng thì đổi hướng.", "TK-TT-04"],
    menhThan: ["Mệnh có {a}, Thân có {b}: có cách xem cho rằng đây là thế cân nhau, cái này bù cho cái kia.", "TK-TT-07"],
    hoa: { "Hóa Kỵ": "làm dịu cái vướng của Hóa Kỵ", "Hóa Khoa": "làm giảm độ tinh thông của Hóa Khoa", "Hóa Lộc": "làm giảm độ khéo léo của Hóa Lộc" },
    hoaMau: "Ở cung {cung}, {tt} đi cùng {hoa}: có cách xem cho rằng điều này {y}.",
    hoaMa: "TK-TT-10",
    kiep: ["Địa Kiếp ở cung {cung} lại gặp Trường Sinh: có cách xem cho rằng Trường Sinh tiếp thêm sức cho tính bốc của Địa Kiếp, nên ở khía cạnh này càng cần chậm lại trước khi quyết.", "TK-TT-05"]
  };
  function tkNangCao(la, cM, cT, iM, iT) {
    var ra = [];
    chinhTen(cM).forEach(function (s) { if (TK.vaiTro[s]) ra.push([dien(TK.vaiTroMau, { sao: s, vai: TK.vaiTro[s] }), TK.vaiTroMa]); });
    var cQ = la.cung.filter(function (c) { return c.ten === "Quan Lộc"; })[0];
    var kv = cQ ? cQ.phu.filter(function (p) { return p.ten === "Thiên Khôi" || p.ten === "Thiên Việt"; }).map(function (p) { return p.ten; }) : [];
    if (kv.length) ra.push([dien(TK.khoiViet[0], { sao: noi(kv) }), TK.khoiViet[1]]);
    la.cung.forEach(function (c) {
      if (c.tuan && c.triet) ra.push([dien(TK.tuanTriet[0], { cung: c.ten }), TK.tuanTriet[1]]);
      if (c.tuan || c.triet) {
        var tt = c.tuan && c.triet ? "Tuần và Triệt" : c.tuan ? "Tuần" : "Triệt";
        c.phu.forEach(function (p) { if (TK.hoa[p.ten]) ra.push([dien(TK.hoaMau, { cung: c.ten, tt: tt, hoa: p.ten, y: TK.hoa[p.ten] }), TK.hoaMa]); });
      }
      if (c.truongSinh === "Trường Sinh" && c.phu.some(function (p) { return p.ten === "Địa Kiếp"; })) ra.push([dien(TK.kiep[0], { cung: c.ten }), TK.kiep[1]]);
    });
    if (cT && iT !== iM) {
      if (cM.tuan && !cM.triet && cT.triet && !cT.tuan) ra.push([dien(TK.menhThan[0], { a: "Tuần", b: "Triệt" }), TK.menhThan[1]]);
      if (cM.triet && !cM.tuan && cT.tuan && !cT.triet) ra.push([dien(TK.menhThan[0], { a: "Triệt", b: "Tuần" }), TK.menhThan[1]]);
    }
    return ra;
  }

  /* ---------- Bổ sung 3, thầy Lê Quang Lăng (file 40–41), Sang chốt K#53 ngày 2026-12-10: giáp cung, Thái Tuế ở 12 cung, phụ tinh ở Mệnh và Thân. Chỉ ở Nâng cao. ---------- */
  var GIAP_BAD = ["Kình Dương", "Đà La", "Địa Không", "Địa Kiếp", "Linh Tinh", "Hỏa Tinh", "Thiên Hình", "Thiên Riêu", "Hóa Kỵ"];
  var GIAP_MA = "LQL-04";
  var GIAP_CAP = {
    "Mệnh": [
      [["Văn Xương"], ["Văn Khúc"], "giáp Xương Khúc: tài hoa, giỏi văn, họa, nhạc; thông minh nhưng cơ hội thành danh không dễ, đôi khi phải làm nghề khác ngành học."],
      [["Long Trì"], ["Phượng Các"], "giáp Long Trì, Phượng Các: dễ nổi tiếng nơi xa và có nét đẹp."],
      [["Hóa Khoa"], ["Hóa Quyền"], "giáp Khoa, Quyền: được nuôi dạy chu đáo, chăm chút."],
      [["Tả Phù"], ["Hữu Bật"], "giáp Tả Phù, Hữu Bật: giỏi mưu lược, biết dùng quyền."],
      [["Tam Thai"], ["Bát Tọa"], "giáp Tam Thai, Bát Tọa: có thiên tư học hành từ nhỏ."],
      [["Đào Hoa"], ["Hồng Loan"], "giáp Đào Hoa, Hồng Loan: tài hoa, dễ nổi tiếng."]
    ],
    "Quan Lộc": [
      [["Ân Quang"], ["Thiên Quý"], "giáp Ân Quang, Thiên Quý: làm gì cũng có người chỉ dẫn, cấp trên tin giao việc quan trọng; chỉ cần giáp một trong hai sao này cũng đã quý."],
      [["Tam Thai"], ["Bát Tọa"], "giáp Tam Thai, Bát Tọa: đường công việc có người nâng đỡ."],
      [["Thiên Quan"], ["Thiên Phúc"], "giáp Thiên Quan, Thiên Phúc: được che chở, ít va chạm trực diện."],
      [["Hoa Cái"], ["Thiên Mã"], "giáp Hoa Cái, Thiên Mã: lợi cho buôn bán, kinh doanh và việc di chuyển."],
      [["Tả Phù"], ["Hữu Bật"], "giáp Tả Phù, Hữu Bật: có người trợ lực đắc lực."]
    ],
    "Thiên Di": [
      [["Hoa Cái"], ["Hỷ Thần", "Hỉ Thần"], "giáp Hoa Cái, Hỷ Thần: dễ gặp người giúp ở nơi mới."]
    ]
  };
  var GIAP_BAD_CAU = "{cung} bị kẹp giữa {sao}: có cách xem cho rằng cung này hay chịu áp lực, bị đè nén, khó tỏa sáng.{them} Nên đi chậm và kiểm tra kỹ trước khi quyết định.";
  var GIAP_BAD_QUAN = " Với Quan Lộc, điều này dễ khiến chọn sai khi vội.";
  var GIAP_TRIET = "Triệt ở cung {cung} làm yếu thế giáp tốt này: Triệt chặn sao tốt nhưng không chặn được sao xấu.";
  function giapCung(la) {
    var ra = [];
    ["Mệnh", "Quan Lộc", "Thiên Di"].forEach(function (ten) {
      var i = -1;
      la.cung.forEach(function (c, k) { if (c.ten === ten) i = k; });
      if (i < 0) return;
      var a = la.cung[(i + 11) % 12], b = la.cung[(i + 1) % 12];
      var na = a.phu.map(function (s) { return s.ten; }), nb = b.phu.map(function (s) { return s.ten; });
      var co = function (ds, x) { return x.some(function (t) { return ds.indexOf(t) >= 0; }); };
      var tot = 0;
      (GIAP_CAP[ten] || []).forEach(function (p) {
        var kep = (co(na, p[0]) && co(nb, p[1])) || (co(na, p[1]) && co(nb, p[0]));
        if (ten === "Quan Lộc" && p[0][0] === "Ân Quang") kep = co(na.concat(nb), ["Ân Quang", "Thiên Quý"]);
        if (kep) { tot++; ra.push(["Cung " + ten + " " + p[2], GIAP_MA]); }
      });
      if (ten === "Mệnh" && na.concat(nb).indexOf("Hóa Lộc") >= 0) { tot++; ra.push(["Cung Mệnh giáp Hóa Lộc: dễ được thương yêu, chiều chuộng.", GIAP_MA]); }
      if (tot && la.cung[i].triet) ra.push([dien(GIAP_TRIET, { cung: ten }), GIAP_MA]);
      var xau = GIAP_BAD.filter(function (t) { return na.indexOf(t) >= 0 || nb.indexOf(t) >= 0; });
      // Kình, Đà luôn nằm hai bên Lộc Tồn, nên cung có Lộc Tồn không tính hai sao này là sao kẹp xấu.
      var coLoc = la.cung[i].phu.some(function (s) { return s.ten === "Lộc Tồn"; });
      if (coLoc) xau = xau.filter(function (t) { return t !== "Kình Dương" && t !== "Đà La"; });
      if (xau.length >= 3 || (xau.length >= 2 && xau.indexOf("Hóa Kỵ") >= 0)) ra.push([dien(GIAP_BAD_CAU, { cung: "Cung " + ten, sao: noi(xau), them: ten === "Quan Lộc" ? GIAP_BAD_QUAN : "" }), GIAP_MA]);
    });
    return ra;
  }
  var TUE_CUNG = {
    "Mệnh": "nguyên tắc, quyết liệt, thích lý lẽ, nói nhanh và cãi dai; ơn trả ơn, oán trả oán. Có tố chất dẫn dắt nếu cách tốt; hợp giảng dạy, đào tạo, quản lý, điều tra.",
    "Phụ Mẫu": "cha mẹ hoặc cấp trên nghiêm khắc, đặt quy tắc rõ; thường có vị trí để lo cho bạn học hành. Dễ bất đồng quan điểm nhưng được rèn kỷ luật.",
    "Phúc Đức": "chịu áp lực từ họ hàng, gia đình hai bên; không đổi được người khác, chỉ đổi được cách nói của mình. Tránh mâu thuẫn với anh em họ hàng.",
    "Điền Trạch": "gắn với nhà đất và tài sản. Nên tránh tranh chấp với anh em và va chạm với hàng xóm; chuyện nhà cửa cần cân nhắc kỹ.",
    "Quan Lộc": "phải kiên trì thi đấu mới thành; hợp giáo dục, pháp luật, quản lý, kiểm tra giám sát. Làm đúng thì bền, tránh hai mặt, lười biếng là thất bại.",
    "Nô Bộc": "thuận thì người xung quanh hậu thuẫn đến cùng, xung đột lợi ích thì họ có thể quay lại. Ứng xử khéo, đừng tạo đối trọng.",
    "Thiên Di": "ra ngoài ít giao lưu, hay gặp đối thủ; ở nơi mới cần theo quy định của nơi đó.",
    "Tật Ách": "tính ăn thua dễ thiệt mình, hay dây vào tranh chấp. Nên làm đúng quy trình và tránh sai phạm.",
    "Tài Bạch": "kiếm tiền bằng cạnh tranh, giành giật nên dễ va chạm về lợi ích. Giữ tiền cẩn thận; đừng đụng lợi ích người, đừng để người đụng lợi ích mình.",
    "Tử Tức": "dạy cấp dưới hoặc người nhỏ nghiêm khắc; người được dạy có ý thức nhưng bướng. Tránh nặng lời, tránh tạo ký ức xấu.",
    "Phu Thê": "áp đặt qua lại mạnh. Thuận thì có hậu thuẫn, không thuận thì dễ xem nhau như đối thủ; cần nói thẳng và bớt áp đặt.",
    "Huynh Đệ": "giống cung Điền Trạch: cần nhường nhịn, tránh tranh chấp với anh em."
  };
  var TUE_HAI_MAT = " Một cách xem coi Thái Tuế là tiểu hung tinh: mặt cần giữ là dễ bảo thủ, khó nhận sai và cãi đến cùng khi bị chạm. Mặt khác, cũng có cách xếp Thái Tuế vào nhóm nhân cách: sống nguyên tắc, đòi công bằng, sẵn sàng bảo vệ người khác. Nên xem đây là lời nhắc tự soi mình hơn là điều đã định.";
  var PHU_MT = {
    "Hoa Cái": "ưa chưng diện, làm đẹp, ngang bướng, ít nhận sai; xuất thân có nề nếp, thích vào bếp.",
    "Thiên Mã": "năng động, chịu khó, nhanh nhẹn nhưng bận rộn, dễ lao lực; việc đi lại và thay đổi nhiều.",
    "Cô Thần": "ít nói, khó gần, điềm tĩnh, muộn màng; hợp giữ kín tài chính và vị trí của mình.",
    "Quả Tú": "ít nói, khó gần, điềm tĩnh, muộn màng; hợp giữ kín tài chính và vị trí của mình.",
    "Thiên Hình": "nguyên tắc, kỷ luật, nghiêm khắc; hãm thì lì, khó tính, áp đặt.",
    "Thiên Riêu": "nhu cầu cảm xúc cao, nhạy với niềm tin và điều huyền bí; cần giữ lý trí để khỏi bị cuốn.",
    "Thanh Long": "thanh tú, thanh thoát, gắn với công danh và sự sạch sẽ.",
    "Thiên Quan": "lòng từ bi, thiện lành, thích giúp người cụ thể; hợp giáo dục, đào tạo, y tế.",
    "Thiên Phúc": "lòng từ bi, thiện lành, thiên về chăm lo họ hàng và nếp nhà; hợp giáo dục, đào tạo, y tế.",
    "Ân Quang": "giản dị, chất phác, hay bao bọc; hiếu nghĩa, thủy chung, thiện lành, học hành thi cử thuận.",
    "Thiên Quý": "sang trọng, lịch sự, khéo ăn nói; hiếu nghĩa, thủy chung, thiện lành, học hành thi cử thuận.",
    "Đào Hoa": "một cách xem coi Đào Hoa ở Mệnh nhìn chung bất lợi vì dễ vướng chuyện tình cảm khi gặp sát tinh. Mặt khác, cũng có cách xem thấy nét tốt: gọn gàng, ăn nói có duyên, nhẹ nhàng, kín đáo, thu hút người khác và dễ có tiếng.",
    "Điếu Khách": "một cách xem cho rằng Điếu Khách nghiêng về ăn chơi, tiêu pha buông thả khi gặp sát tinh. Mặt khác, cũng có cách xem thấy sao này thiên về lo lắng, hơi buồn, hay để ý chuyện xung quanh.",
    "Địa Không": "một cách xem thấy ở sao này sự nóng nảy và dễ rơi vào thói quen khó bỏ khi bị dồn. Mặt khác, cũng có cách xem thấy trải nghiệm tổn thương và mong muốn kết thúc có hậu.",
    "Địa Kiếp": "một cách xem thấy ở sao này sự nóng nảy và dễ rơi vào thói quen khó bỏ khi bị dồn. Mặt khác, cũng có cách xem thấy trải nghiệm tổn thương và mong muốn kết thúc có hậu.",
    "Hồng Loan": "điệu hơn, ưa trưng diện, thu hút người khác và dễ có tiếng; gặp sát tinh thì dễ phiền lòng."
  };
  function lqlTonghop(la) {
    var ra = giapCung(la), tt = la.cung.filter(function (c) { return c.phu.some(function (s) { return s.ten === "Thái Tuế"; }); })[0];
    if (tt && TUE_CUNG[tt.ten]) ra.push(["Thái Tuế ở cung " + tt.ten + ": " + TUE_CUNG[tt.ten] + TUE_HAI_MAT, "LQL-16"]);
    la.cung.forEach(function (c) {
      if (c.ten !== "Mệnh" && !c.laThan) return;
      c.phu.forEach(function (p) {
        if (PHU_MT[p.ten]) ra.push([p.ten + " ở cung " + c.ten + (c.laThan && c.ten !== "Mệnh" ? " (cũng là cung Thân)" : "") + ": " + PHU_MT[p.ten], "LQL-06"]);
      });
    });
    return ra;
  }

  var NV_NC = {
    vanTinh: "Văn Tinh ở cung {cung}: sao của giấy tờ làm lợi, chứng chỉ, quyền xuất bản. Có cách hiểu khác cho rằng đây là cái được giữ lại sau khi đã bỏ ra: dấu ấn, tiếng tăm, mối quan hệ, nên cần quay lại vun đắp.",
    vanTinhMa: "PT-VĂN-01, NV-LNV-01",
    tru: "Thiên Trù ở cung {cung}: có cách hiểu cho rằng đây là thứ lộc ngắn hạn, như căn bếp luôn có đồ ăn: đủ dùng trước mắt và đẹp nhất khi biết chia sẻ. Sao này hay gắn với tụ họp, nấu nướng, chăm lo người khác.",
    truMa: "NV-TRU-01",
    khoa: ["Có cách hiểu xếp Hóa Khoa vào mùa thu, hành Kim đới Mộc: giai đoạn khai thác và dùng những gì đã gây dựng, mạnh về kiến thức, phân tích và sự điềm đạm.", "NV-HOA-01"]
  };

  /* ---------- Địa lợi và nhân hòa ---------- */
  var DIA_LOI = {
    sinh: ["Cung sinh bản mệnh: về lý thuyết ít khi mệt, nếu mệt thì mau hồi phục, và năng khiếu dễ có đất dụng võ.", "ĐL-03, VH-09"],
    dong: ["Cung cùng hành với bản mệnh: về lý thuyết là ổn, ít khi mệt.", "ĐL-03, VH-09"],
    hao: ["Bản mệnh sinh cung: bạn vẫn đạt được thành tựu, nhưng sức bị bào dần cho môi trường sống, nên cần chủ động giữ sức.", "ĐL-03"],
    tonLuc: ["Bản mệnh khắc cung: vẫn có lúc gặp vấn đề về sức khỏe, nhưng hồi phục được, chỉ tốn nhiều thời gian và nguồn lực hơn.", "ĐL-03"],
    khac: ["Cung khắc bản mệnh: sức khỏe không hẳn tốt, và năng khiếu khó bộc lộ tự nhiên, nên phải cực hơn khi đi tìm đất dụng võ. Nên kiểm tra sức khỏe định kỳ.", "ĐL-01, ĐL-03"]
  };
  var PHONG_THUY = ["Có quan niệm rằng khi cung khắc bản mệnh thì nên để ý chỗ đặt giường ngủ và hướng nhà.", "ĐL-03, TDN-03"];
  var NHAN_HOA = {
    sinh: ["{ten} hành {hanh} sinh bản mệnh: cách nghĩ, cách sống theo sao này thường tự nhiên và có lợi cho bạn.", "NH-03, NH-05"],
    dong: ["{ten} cùng hành {hanh} với bản mệnh: dễ hòa hợp với người và với chính tính này.", "NH-03"],
    khac: ["{ten} hành {hanh} khắc bản mệnh: dễ xung đột nội tâm, và cách nghĩ của bạn về điều sao này đại diện hay bị lệch. Đây không phải điều xấu, mà là bài học giúp tính cách hài hòa hơn.", "NH-03, NH-05, NH-07"],
    tonLuc: ["Bản mệnh khắc {ten} hành {hanh}: vẫn có lúc khó chịu, nhưng bạn thường tìm được cách giải quyết.", "NH-05"],
    hao: ["Bản mệnh sinh {ten} hành {hanh}: dễ hao tâm sức vì ôm việc của người khác, có lúc thấy chưa công bằng.", "NH-06"]
  };
  var VCD_HOA = ["Cung này vô chính diệu nên không có chính tinh để sinh khắc: bạn khá dễ sống với nhiều kiểu người.", "NH-04"];
  var CUU = {
    "Thái Dương": "bạn đi qua bằng ý chí và niềm tin",
    "Liêm Trinh": "bạn đi qua bằng ý chí và niềm tin",
    "Tử Vi": "bạn đi qua nhờ có nguồn lực, vị thế và tìm được người giỏi",
    "Thiên Phủ": "bạn đi qua nhờ có nguồn lực, vị thế và tìm được người giỏi",
    "Thái Âm": "bạn đi qua nhờ học cách cảm nhận và lắng nghe cơ thể"
  };
  var TUYET_XU = ["Cung khắc bản mệnh nhưng {sao} lại sinh bản mệnh: đây là cách Tuyệt xứ phùng sinh. Có những chuyện tưởng không qua được, rồi qua được và còn tốt hơn trước{cuu}.", "ĐL-04, VH-10"];
  var GIOI_HAN_DL = ["Địa lợi chỉ nói về cơ địa, không có nghĩa là sẽ không bao giờ mệt hay không gặp chuyện gì.", "ĐL-03"];

  function chinhVaSat(c) {
    if (c.sao.length) return c.sao.map(function (s) { return s.ten; });
    return c.phu.filter(function (p) { return SAT.indexOf(p.ten) >= 0; }).map(function (p) { return p.ten; });
  }
  function diaLoi(c, banMenh) {
    var h = HANH_CHI[TV.CHI.indexOf(c.chi)], q = quanHe(h, banMenh);
    return { hanh: h, quan: q, cau: DIA_LOI[q] };
  }
  // Mỗi sao một câu; khi cung trống chính tinh và cũng không có sát tinh thì trả câu vô chính diệu.
  function nhanHoa(c, banMenh) {
    var ds = chinhVaSat(c);
    if (!ds.length) return { quan: [], cau: [VCD_HOA] };
    var quan = [], cauRa = ds.map(function (t) {
      var q = quanHe(HANH_SAO[t], banMenh);
      quan.push(q);
      return [dien(NHAN_HOA[q][0], { ten: t, hanh: HANH_SAO[t] }), NHAN_HOA[q][1]];
    });
    if (!c.sao.length) cauRa.unshift(["Cung này vô chính diệu, nên tạm lấy sát tinh trong cung thay chính tinh khi xét độ hòa hợp.", "NH-04, TDN-04"]);
    return { quan: quan, cau: cauRa };
  }
  function tuyetXu(c, banMenh) {
    if (diaLoi(c, banMenh).quan !== "khac") return null;
    var chinh = c.sao.filter(function (s) { return quanHe(HANH_SAO[s.ten], banMenh) === "sinh"; }).map(function (s) { return s.ten; });
    if (chinh.length) {
      var cuu = chinh.map(function (t) { return CUU[t]; }).filter(Boolean)[0];
      return [dien(TUYET_XU[0], { sao: noi(chinh), cuu: cuu ? ", và " + cuu : "" }), TUYET_XU[1]];
    }
    var sat = c.phu.filter(function (p) { return SAT.indexOf(p.ten) >= 0 && quanHe(HANH_SAO[p.ten], banMenh) === "sinh"; }).map(function (p) { return p.ten; });
    if (sat.length) return [dien("Cung khắc bản mệnh nhưng {sao} lại sinh bản mệnh: vẫn tính là Tuyệt xứ phùng sinh, chỉ là trải nghiệm để đi qua thường nặng hơn.", { sao: noi(sat) }), "ĐL-04"];
    return null;
  }
  function soSat(c) { return c.phu.filter(function (p) { return SAT.indexOf(p.ten) >= 0; }).length; }
  function saoManh(c) { return c.sao.some(function (s) { return s.doSang === "M" || s.doSang === "V"; }); }

  TV.THIEN_DIA_NHAN = {
    HANH_SAO: HANH_SAO, HANH_CHI: HANH_CHI, SAT: SAT, NHOM_TEN: NHOM_TEN, GOC: GOC,
    quanHe: quanHe, nhomThaiTue: nhomThaiTue, diaLoi: diaLoi, nhanHoa: nhanHoa, tuyetXu: tuyetXu, soSat: soSat, saoManh: saoManh, noi: noi, dien: dien
  };

  /* ---------- Tám bộ sao ---------- */
  var BO = {
    "Tử Phủ Vũ Tướng Liêm": {
      la: ["Cả năm sao xoay quanh cái tôi và bản sắc riêng. Bạn khẳng định mình bằng cách nhận vai trò và gánh trách nhiệm của tập thể, lớn hay nhỏ tùy hoàn cảnh.", "BỘ-06, BỘ-02"],
      manh: ["Thế mạnh là điều hành, quản lý, xây dựng tổ chức và giữ vị thế. Bạn tự nhiên thấy được tổ chức đang cần gì, cần ai vào chỗ nào.", "BỘ-06"],
      vuong: ["Điều dễ vướng là tự phụ, bảo thủ, và thấy bó buộc trong chính vai trò của mình: muốn tự do mà vai trò không cho.", "BỘ-06"],
      nen: ["Thỉnh thoảng hãy tự hỏi cái tôi có đang lấn quá không. Biết giữ chừng mực thì người khác thấy bạn đáng tin, đáng nể.", "BỘ-02"],
      mau: "Sát Phá Tham"
    },
    "Sát Phá Tham": {
      la: ["Bạn học bằng cách làm, kỹ năng đến từ việc làm liên tục ngày qua ngày, và đi từ dự án này sang dự án khác.", "BỘ-06, BỘ-05"],
      manh: ["Thế mạnh là thực chiến, tiên phong và khai phá chỗ chưa ai làm.", "BỘ-06"],
      vuong: ["Điều dễ vướng là manh động, chạy theo thành tích cá nhân, lên nhanh xuống nhanh, và khó duy trì một thứ lâu dài.", "BỘ-06"],
      nen: ["Hãy tập ghi lại cách làm để người khác theo kịp, và có người giữ phần duy trì giúp bạn.", "BỘ-06"],
      mau: "Tử Phủ Vũ Tướng Liêm"
    },
    "Sát Phá Tham gia hội Tử Vũ Liêm": {
      la: ["Bạn vừa xông pha như một vị tướng, vừa biết quản trị và điều hành như một người đứng đầu.", "BỘ-02, BỘ-06"],
      manh: ["Thế mạnh là vừa dám làm vừa có kế hoạch, và biết dùng mối quan hệ, hậu thuẫn để đi xa.", "BỘ-06"],
      vuong: ["Điều dễ vướng là mâu thuẫn nội tại nhiều, lúc muốn phá lúc muốn giữ, và cái tôi có thể trở nên gay gắt.", "BỘ-02, BỘ-06"],
      nen: ["Khi thấy mình đổi ý liên tục, hãy dừng lại xem lúc này cần giữ hay cần phá, rồi nói rõ cho người cùng làm.", "BỘ-02"],
      mau: "Phủ Tướng triều viên"
    },
    "Phủ Tướng triều viên": {
      la: ["Bạn ít mong cầu danh phận cao, mà thích vị trí đảm nhiệm, phò tá, hậu thuẫn và làm tròn vai trò. Bạn trọng lời hứa và trách nhiệm.", "BỘ-06"],
      manh: ["Thế mạnh là thương lượng, tìm giải pháp đôi bên cùng lợi, quản lý tầm trung và đi sâu tìm điều đúng đắn.", "BỘ-06"],
      vuong: ["Điều dễ vướng là thụ động, chịu đựng quá mức và khó mở lòng, nên người gần bạn luôn thấy có một khoảng không chạm tới được.", "BỘ-06"],
      nen: ["Hãy nói ra khi đã quá sức, và chọn nơi thật sự trọng dụng mình. Nhịn lâu không làm vấn đề tự hết.", "BỘ-06"],
      mau: "Sát Phá Tham gia hội Tử Vũ Liêm"
    },
    "Cơ Nguyệt Đồng Lương": {
      la: ["Bạn thiên về tư duy, thích hiểu tường tận và đứng phía sau hơn là lộ mặt. Đã nghiên cứu cái gì là đi đến nơi đến chốn.", "BỘ-ÂM-00, BỘ-06"],
      manh: ["Thế mạnh là nghiên cứu sâu, sắp xếp hệ thống và tổng hợp kiến thức thành phương pháp.", "BỘ-06"],
      vuong: ["Điều dễ vướng là nặng lý thuyết, để chính điều mình biết cản bước hành động, và khó diễn đạt cho người khác hiểu.", "BỘ-06"],
      nen: ["Hãy đem thứ mình biết ra thử trong thực tế sớm hơn, và tập nói theo cách của người nghe.", "BỘ-06"],
      mau: "Cự Nhật"
    },
    "Cự Nhật": {
      la: ["Bạn sống theo cách riêng, thích nói ra quan điểm, thích đi ra ngoài và hoạt động độc lập.", "BỘ-06"],
      manh: ["Thế mạnh là hùng biện, trình bày, ngoại giao, biết chọn cách nói hợp với người nghe, và tìm được cách làm riêng trong lĩnh vực nhiều người đã làm.", "BỘ-06"],
      vuong: ["Điều dễ vướng là chủ quan, áp đặt, dễ gặp thị phi, và có những giai đoạn phải xa nơi quen thuộc.", "BỘ-06"],
      nen: ["Hãy để người khác nói hết trước khi kết luận, và học thêm cách nghĩ có hệ thống của người làm nghiên cứu.", "BỘ-06"],
      mau: "Cơ Nguyệt Đồng Lương"
    },
    "Cơ Cự Đồng": {
      la: ["Bạn lanh, nhạy với tình huống và với người, ứng biến nhanh. Bạn vừa thể hiện được tài năng vừa chiều được ý người khác.", "BỘ-06"],
      manh: ["Thế mạnh là ứng biến, truyền thông, dịch vụ và tư vấn.", "BỘ-06"],
      vuong: ["Điều dễ vướng là thiếu ổn định, đi theo chiều ngang nhiều hơn chiều sâu, và dễ mất kiểm soát khi xoay vòng nhiều việc.", "BỘ-06"],
      nen: ["Hãy xây một quy trình làm đều tay, và giữ lại phần kết quả thay vì xoay hết vào chỗ mới.", "BỘ-06"],
      mau: "Âm Dương Lương"
    },
    "Âm Dương Lương": {
      la: ["Bạn đi theo chiều sâu: học bài bản từ nền tảng, để ý từng chi tiết nhỏ, và muốn vào lĩnh vực nào thì giỏi thật ở lĩnh vực đó. Bạn thích chỉ dẫn và giúp người.", "BỘ-06"],
      manh: ["Thế mạnh là xây dựng phác đồ, quy trình và chiến lược dài hạn, kết hợp được nhiều khâu.", "BỘ-06"],
      vuong: ["Điều dễ vướng là làm theo cách quá riêng khiến người khác khó phối hợp, đã tin thì khó đổi, nhìn vấn đề từ góc của mình, và khó nói ra cảm xúc.", "BỘ-06"],
      nen: ["Hãy giải thích lý do khi giao kế hoạch cho người khác, và tập nói điều mình cảm thấy trước khi nó dồn lại.", "BỘ-06"],
      mau: "Cơ Cự Đồng"
    }
  };
  var KHONG_RO_BO = ["Ba cung Mệnh, Tài, Quan của bạn không khớp trọn với bộ nào trong tám bộ đã có trong bài giảng, nên phần này chưa kết luận.", "BỘ-02"];
  var PHA_CACH = ["Bộ thiếu sao không có nghĩa là xấu. Những bộ pha trộn thường kém ổn định hơn nhưng sáng tạo hơn.", "BỘ-02"];

  function xetBo(la, iMenh) {
    var co = {};
    [iMenh, m12(iMenh + 4), m12(iMenh + 8)].forEach(function (i) {
      la.cung[i].sao.forEach(function (s) { co[s.ten] = 1; });
    });
    var n = function (a) { return a.filter(function (t) { return co[t]; }).length; };
    var spt = n(["Thất Sát", "Phá Quân", "Tham Lang"]), tvl = n(["Tử Vi", "Vũ Khúc", "Liêm Trinh"]), pt = n(["Thiên Phủ", "Thiên Tướng"]);
    var am = n(["Thiên Cơ", "Thái Âm", "Thiên Đồng", "Thiên Lương", "Cự Môn", "Thái Dương"]);
    if (!am) {
      if (spt && tvl) return "Sát Phá Tham gia hội Tử Vũ Liêm";
      if (spt) return "Sát Phá Tham";
      if (tvl) return "Tử Phủ Vũ Tướng Liêm";
      if (pt) return "Phủ Tướng triều viên";
      return null;
    }
    if (spt || tvl || pt) return null;
    var cCo = co["Thiên Cơ"], cDong = co["Thiên Đồng"], cCu = co["Cự Môn"], cNhat = co["Thái Dương"], cAm = co["Thái Âm"], cLuong = co["Thiên Lương"];
    if (cCo && cAm && cDong && cLuong) return "Cơ Nguyệt Đồng Lương";
    if (cCo && cDong && cCu) return "Cơ Cự Đồng";
    if (cNhat && cLuong && cAm) return "Âm Dương Lương";
    if (cNhat && cCu) return "Cự Nhật";
    return null;
  }

  /* ---------- Vòng Trường Sinh ---------- */
  var VONG = [
    { sao: ["Trường Sinh", "Đế Vượng", "Mộ"], t: ["Mệnh ở nhóm năng động: bạn tự tin, dám lao vào và học hỏi, thích nghi rất nhanh, sẵn sàng làm lại khi vấp.", "TS-07"] },
    { sao: ["Quan Đới", "Bệnh", "Thai"], t: ["Mệnh ở nhóm vì người: bạn lo cho mình và người xung quanh, gánh vác nhiều chuyện, nên cũng hay lo và có lúc cằn nhằn.", "TS-07"] },
    { sao: ["Lâm Quan", "Tử", "Dưỡng"], t: ["Mệnh ở nhóm thuần thục: bạn muốn vươn tới đỉnh cao của một lĩnh vực, giỏi thật nhưng đổi chậm, và khó rời cái đã gây dựng.", "TS-07"] },
    { sao: ["Mộc Dục", "Suy", "Tuyệt"], t: ["Mệnh ở nhóm khám phá: bạn tò mò, sáng tạo, có nét khác người. Nhóm này rất cần được dẫn dắt và chọn đúng môi trường.", "TS-07"] }
  ];

  /* ---------- Mệnh và Thân ---------- */
  var MOC_THAN = {
    "Tài Bạch": "từ lúc bạn bắt đầu kiếm tiền",
    "Phu Thê": "từ khi bạn có một gắn bó lâu dài",
    "Quan Lộc": "từ khi bạn đi làm"
  };
  var TH = {
    tom: "Bộ sao của bạn là {bo}. Về thế đứng, bạn thuộc {goc}. Bản mệnh là {banMenh}, hành {hanh}. Hãy đọc phần này trước, rồi mới vào từng cung.",
    tomMa: "BỘ-01, TDN-02",
    moBo: ["Bộ sao xét ở tam hợp Mệnh, Tài, Quan: nó cho biết kiểu người và kiểu làm việc của bạn. Tuần, Triệt không làm mất sao trong bộ.", "BỘ-01"],
    truocSau: "Mệnh là tính thể hiện rõ trước tuổi 30, Thân là tính rõ dần về sau: {truoc}, về sau nghiêng về {sau}.",
    truocSauMa: "TS-10",
    dongCung: ["Thân cùng cung với Mệnh: điều bạn nghĩ và điều bạn làm rất liền nhau, nên tính này đi suốt đời.", "TS-10"],
    cungTamHop: ["Thân nằm cùng tam hợp với Mệnh: suy nghĩ và hành động cùng một hướng, người khác dễ hiểu bạn hơn.", "THÂN-KHÁC-02"],
    khacTamHop: ["Thân khác tam hợp với Mệnh: hành động hay bị người ngoài kéo đi, nghĩ một đằng làm nhanh một nẻo, nên có lúc người khác không hiểu bạn. Ưu điểm là bạn linh hoạt hơn. Nên chậm lại một nhịp trước khi hành động.", "THÂN-KHÁC-02"],
    khacBo: "Suy nghĩ của bạn theo bộ {boMenh}, còn cách hành động theo bộ {boThan}. Sống lâu bạn sẽ học được tính của cả hai.",
    khacBoMa: "THÂN-KHÁC-02",
    moc: "Với Thân cư {cu}, tính của cung Thân thường rõ dần {moc}.",
    mocMa: "TS-10",
    vcdMenh: "cung Mệnh vô chính diệu nên bạn linh hoạt theo hoàn cảnh",
    achu: "Bạn sinh năm can {can}, sao nuôi gốc rễ là {sao}, đang ở cung {cung}. Đầu tư thời gian và công sức vào khía cạnh này giúp bạn củng cố nền tảng bên trong.",
    achuMa: "ACHU-01, ACHU-02",
    cucMa: "ACHU-02, TẦNG-01",
    tuHoa: {
      "Hóa Lộc": ["Hóa Lộc ở {cung}: khía cạnh này dễ chuyển biến có lợi khi bạn chịu gieo nhân duyên, và bạn hứng thú với nó.", "TH4-04"],
      "Hóa Quyền": ["Hóa Quyền ở {cung}: đây là nơi bạn xông xáo, chủ động can thiệp và cậy vào nó để giải quyết việc.", "TH4-07"],
      "Hóa Khoa": ["Hóa Khoa ở {cung}: đây là nơi bạn biết tự cân chỉnh, hoặc có người khuyên giúp lấy lại bình tĩnh.", "TH4-06"]
    },
    hoaKy: ["Hóa Kỵ ở {cung}: đây là nơi bạn hay lo. Ngắn hạn dễ rắc rối, hiểu lầm, nhưng về lâu dài chính nó cho bạn nhiều trải nghiệm và trí khôn nhất.", "TH4-05, VK-19"],
    manh: ["Sao ở {cung} sáng: khi có biến động, bạn đứng vững hơn và thường không quá nặng.", "VH-03, VH-07"],
    catTinh: ["{sao} ở tam hợp Mệnh, Tài, Quan: bạn dễ có người giúp và dễ phát triển hơn khi chịu mở lời.", "BỘ-02"],
    ham: ["{sao} hãm ở {cung}: sao không mất năng lực mà chỉ không ổn định. Quyết định liên quan đến khía cạnh này nên cân nhắc nhiều lần.", "HÃM-02"],
    khongKiep: ["{sao} ở {cung}: điều bạn đạt được ở khía cạnh này có thể kèm cảm giác khó chịu, và nên kiểm kỹ trước khi đặt nhiều vào đó.", "ST-03, ST-08"],
    nhieuSat: ["{cung} có từ ba sát tinh trở lên: đây là nơi bạn trưởng thành qua va chạm. Có sao tốt dẫn dắt thì tính tốt của sát tinh lộ ra nhiều hơn.", "ST-04, ST-08"],
    doc: { hoaKy: "Hóa Kỵ nằm ở đây", ham: "có sao hãm ở cung quan trọng", than: "Thân cư ở đây", menh: "cung gốc của lá số", sat: "có nhiều sát tinh" },
    chuaKy: ["Chưa xác định được vị trí Hóa Kỵ của lá số.", "TH4-05"],
    goiY: ["Lá số cho thấy tiềm năng và tố chất, còn bộc lộ theo hướng nào tùy nỗ lực và lựa chọn sống của bạn.", "TIỀM-NĂNG-01"]
  };

  var SECTION = { "Mệnh": "luan-menh", "Tật Ách": "luan-tat", "Quan Lộc": "luan-quan", "Tài Bạch": "luan-tai", "Phu Thê": "luan-phu" };
  function idCung(ten) {
    if (SECTION[ten]) return SECTION[ten];
    var d = TV.LUAN_CUNG_DATA && TV.LUAN_CUNG_DATA[ten];
    return d ? "luan-" + d.id : null;
  }
  function tuKhoaCung(c) {
    var S = TV.LUAN_MENH_DATA.SAO;
    if (!c.sao.length) return null;
    return noi(c.sao.map(function (s) { return S[s.ten] ? S[s.ten].tuKhoa : s.ten; }));
  }
  function viTriPhu(la, ten) {
    for (var i = 0; i < 12; i++) if (la.cung[i].phu.some(function (p) { return p.ten === ten; })) return i;
    return -1;
  }
  var ACHU = { "Giáp": "Cự Môn", "Ất": "Thất Sát", "Bính": "Thiên Tướng", "Đinh": "Thiên Cơ", "Mậu": "Liêm Trinh", "Kỷ": "Thiên Lương", "Canh": "Vũ Khúc", "Tân": "Phá Quân", "Nhâm": "Tham Lang", "Quý": "Thái Dương" };

  function luanTongHop(la) {
    var R = la.raw, iM = R.menh, cM = la.cung[iM], hanh = la.banMenh.hanh;
    var iT = -1;
    la.cung.forEach(function (c, i) { if (c.laThan) iT = i; });
    var cT = la.cung[iT];

    // 1. Bộ sao
    var tenBo = xetBo(la, iM);
    var bo = tenBo ? {
      ten: tenBo, la: BO[tenBo].la, manh: BO[tenBo].manh, vuong: BO[tenBo].vuong, nen: BO[tenBo].nen,
      mau: ["Bộ ở tam hợp Thiên Di của bạn là " + BO[tenBo].mau + ": đây vừa là hình mẫu vừa là kiểu người bạn hay gặp và cần học.", "BỘ-04"]
    } : { ten: null, la: KHONG_RO_BO };

    // 2. Mệnh và Thân
    var mt = [];
    var kM = tuKhoaCung(cM), kT = tuKhoaCung(cT);
    if (iT === iM) mt.push(TH.dongCung);
    else {
      mt.push([dien(TH.truocSau, { truoc: kM ? "trước đó bạn " + kM : "trước đó " + TH.vcdMenh, sau: kT ? "việc " + kT : "sự linh hoạt theo hoàn cảnh" }), TH.truocSauMa]);
      var cungTam = m12(iT - iM) % 4 === 0;
      mt.push(cungTam ? TH.cungTamHop : TH.khacTamHop);
      if (!cungTam) {
        var boT = xetBo(la, iT);
        if (tenBo && boT && boT !== tenBo) mt.push([dien(TH.khacBo, { boMenh: tenBo, boThan: boT }), TH.khacBoMa]);
      }
      if (MOC_THAN[la.thanCu]) mt.push([dien(TH.moc, { cu: la.thanCu, moc: MOC_THAN[la.thanCu] }), TH.mocMa]);
    }

    // 3. Thiên thời của gốc
    var goc = GOC[nhomThaiTue(R.chi, iM)];

    // 4. Địa lợi: Mệnh, rồi Thân
    var dl = [], nc = [], coKhac = false;
    [["Cung Mệnh", cM], ["Cung Thân", cT]].forEach(function (x, j) {
      if (j === 1 && iT === iM) return;
      var d = diaLoi(x[1], hanh);
      if (d.quan === "khac") coKhac = true;
      dl.push([x[0] + " ở " + x[1].chi + " hành " + d.hanh + ", bản mệnh của bạn hành " + hanh + ". " + d.cau[0], d.cau[1]]);
      var tx = tuyetXu(x[1], hanh);
      if (tx) dl.push(tx);
    });
    dl.push(GIOI_HAN_DL);
    if (coKhac) nc.push(PHONG_THUY);

    // 5. Nhân hòa: sao ở Mệnh và Thân
    var nh = nhanHoa(cM, hanh).cau.slice();
    if (iT !== iM) nhanHoa(cT, hanh).cau.forEach(function (c) { if (!nh.some(function (x) { return x[0] === c[0]; })) nh.push(c); });

    // 6. Vòng Trường Sinh của tam hợp Mệnh
    var vong = VONG.filter(function (v) { return v.sao.indexOf(cM.truongSinh) >= 0; })[0];

    // 7. Điểm tựa và điều cần để ý
    var tua = [], deY = [], doc = [];
    var themDoc = function (ten, ly) {
      var id = idCung(ten);
      if (id && !doc.some(function (x) { return x.id === id; })) doc.push({ id: id, ten: ten, ly: ly });
    };
    themDoc(cM.ten, TH.doc.menh);
    ["Hóa Lộc", "Hóa Quyền", "Hóa Khoa"].forEach(function (h) {
      var i = viTriPhu(la, h);
      if (i >= 0) tua.push([dien(TH.tuHoa[h][0], { cung: la.cung[i].ten }), TH.tuHoa[h][1]]);
    });
    if (saoManh(cM)) tua.push([dien(TH.manh[0], { cung: cM.ten }), TH.manh[1]]);
    if (iT !== iM && saoManh(cT)) tua.push([dien(TH.manh[0], { cung: "cung Thân" }), TH.manh[1]]);
    var tamMenh = [iM, m12(iM + 4), m12(iM + 8)];
    var phuTam = {};
    tamMenh.forEach(function (i) { la.cung[i].phu.forEach(function (p) { phuTam[p.ten] = 1; }); });
    [["Tả Phù", "Hữu Bật"], ["Thiên Khôi", "Thiên Việt"]].forEach(function (cap) {
      var co = cap.filter(function (t) { return phuTam[t]; });
      if (co.length) tua.push([dien(TH.catTinh[0], { sao: noi(co) }), TH.catTinh[1]]);
    });

    var iKy = viTriPhu(la, "Hóa Kỵ");
    if (iKy >= 0) {
      deY.push([dien(TH.hoaKy[0], { cung: la.cung[iKy].ten }), TH.hoaKy[1]]);
      themDoc(la.cung[iKy].ten, TH.doc.hoaKy);
    } else deY.push(TH.chuaKy);
    var quanTrong = tamMenh.slice();
    if (quanTrong.indexOf(iT) < 0) quanTrong.push(iT);
    quanTrong.forEach(function (i) {
      var c = la.cung[i];
      var ham = c.sao.filter(function (s) { return s.doSang === "H"; }).map(function (s) { return s.ten; });
      if (ham.length) {
        deY.push([dien(TH.ham[0], { sao: noi(ham), cung: c.ten }), TH.ham[1]]);
        themDoc(c.ten, TH.doc.ham);
      }
      var kk = c.phu.filter(function (p) { return p.ten === "Địa Không" || p.ten === "Địa Kiếp"; }).map(function (p) { return p.ten; });
      if (kk.length) deY.push([dien(TH.khongKiep[0], { sao: noi(kk), cung: c.ten }), TH.khongKiep[1]]);
      if (soSat(c) >= 3) {
        deY.push([dien(TH.nhieuSat[0], { cung: c.ten }), TH.nhieuSat[1]]);
        themDoc(c.ten, TH.doc.sat);
      }
    });
    if (iT !== iM) themDoc(la.thanCu, TH.doc.than);

    // 8. Nâng cao: sao nuôi gốc rễ, hoàn cảnh sống
    var tenCan = TV.CAN[R.can], saoA = ACHU[tenCan], iA = saoA ? R.viTriGoc[saoA] : undefined;
    if (saoA && iA !== undefined) nc.push([dien(TH.achu, { can: tenCan, sao: saoA, cung: la.cung[iA].ten }), TH.achuMa]);

    // 9. Thế tam hợp của cung Mệnh (K3, B1-TH-01); mốc Tuần Triệt ở Mệnh (B1-CT-05); sao "hưởng" (B1-NH-06)
    var theTH = THE_TAM_HOP[iM % 4];
    var mocTT = R.soCuc + 30;
    if (cM.triet) deY.push([dien(TT_MOC.triet, { t: mocTT }), TT_MOC.ma]);
    if (cM.tuan) deY.push([dien(TT_MOC.tuan, { t: mocTT }), TT_MOC.ma]);
    nc.push(HUONG_SAO);
    // Nguồn ngoài (Nam Việt), Sang chốt F#24: chỉ ở Nâng cao, nói song song với lời thầy.
    var iVT = viTriPhu(la, "Văn Tinh");
    if (iVT >= 0) nc.push([dien(NV_NC.vanTinh, { cung: la.cung[iVT].ten }), NV_NC.vanTinhMa]);
    if (viTriPhu(la, "Hóa Khoa") >= 0) nc.push(NV_NC.khoa);
    // Kỹ thuật bay Hóa theo can cung, thầy dạy để tham khảo (22 PH-02, PH-03); Sang chốt đưa vào Nâng cao 2026-11-25.
    bayHoa(la).forEach(function (x) { nc.push(x); });
    lqlTonghop(la).forEach(function (x) { nc.push(x); });
    tkNangCao(la, cM, cT, iM, iT).forEach(function (x) { nc.push(x); });
    var iTru = viTriPhu(la, "Thiên Trù");
    if (iTru >= 0) nc.push([dien(NV_NC.tru, { cung: la.cung[iTru].ten }), NV_NC.truMa]);

    var tom = [dien(TH.tom, { bo: tenBo || "chưa xác định", goc: goc.ten.replace("Gốc", "gốc"), banMenh: la.banMenh.ten, hanh: hanh }), TH.tomMa];
    return {
      tom: tom, moBo: TH.moBo, bo: bo, phaCach: PHA_CACH, menhThan: mt, theTamHop: theTH, thienThoi: goc, diaLoi: dl, nhanHoa: nh,
      vong: vong ? [dien("Cung Mệnh đóng " + cM.truongSinh + ". " + vong.t[0], {}), vong.t[1]] : null,
      diemTua: tua, deY: deY, doc: doc, nangCao: nc, goiY: TH.goiY
    };
  }

  TV.HANH_SAO = HANH_SAO;
  TV.luanTongHop = luanTongHop;
  TV.xetBoSao = xetBo;
  TV.LUAN_TONG_DATA = { GOC: GOC, DIA_LOI: DIA_LOI, PHONG_THUY: PHONG_THUY, NHAN_HOA: NHAN_HOA, VCD_HOA: VCD_HOA, TUYET_XU: TUYET_XU, GIOI_HAN_DL: GIOI_HAN_DL, BO: BO, KHONG_RO_BO: KHONG_RO_BO, PHA_CACH: PHA_CACH, VONG: VONG.map(function (v) { return v.t; }), TH: TH };
})();
>>>>>>> 484dd8a63c86710d763622e267b0d2e3d50ce549
