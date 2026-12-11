/* Lời luận cung Tật Ách. Bản nháp chờ duyệt.
   Quy ước giống luan-menh.js: mỗi câu là [lời, mã quy tắc]; SUY = [Mình suy ra], chờ Sang duyệt.
   Chốt B5: phần sức khỏe chỉ nói "nên kiểm tra", "lưu ý", không nêu tên bệnh hay cơ quan dù sổ tay có ghi. */
(function () {
  "use strict";
  var TV = window.TV = window.TV || {};

  var CHUNG = {
    la: ["Cung Tật Ách nói về thể chất và sức chịu đựng, đồng thời là thế giới bên trong, hành vi vô thức và bản chất của bạn. Vào cung này không có nghĩa là sắp không khỏe.", "CUNG-02, VH-04"],
    viSao: [
      ["Cùng một sao, ở Mệnh là tính đã được rèn, biết dùng cho có lợi. Ở Tật Ách là bản chất thô, lộ ra khi bạn thấy an toàn, ở với người thân, hoặc gặp người hoàn toàn lạ.", "CUNG-02"],
      ["Đây thường là tính của bạn lúc nhỏ. Lớn lên qua va chạm, bạn thấy tính này không tốt nên đè xuống và giấu đi.", "TS-17"]
    ],
    nenLam: [
      ["Khi thấy mặt này của mình lộ ra, hãy hỏi xem mình có đang né tránh chuyện gì không. Tính ở cung Tật thường lộ khi người ta không muốn đối diện bản thân.", "MENH-11"],
      ["Duy trì việc kiểm tra sức khỏe định kỳ.", "B5"]
    ],
    hoc: "Bạn cũng học được nhiều từ kiểu người mang màu này: {ds}.",
    hocMa: "PHỤ-TẬT-01",
    treEm: ["Lá số này còn nhỏ tuổi. Trước khoảng 11 đến 12 tuổi, người ta giống cung Tật Ách hơn cung Mệnh, nên đây là phần nên đọc trước.", "MENH-04"],
    menhVcd: ["Mệnh vô chính diệu nên tính ở cung Tật lộ ra nhiều, cả mặt tốt lẫn mặt chưa tốt.", "MENH-11"],
    menhTriet: ["Cung Mệnh có Triệt: có giai đoạn bạn bỏ bê, xem nhẹ bản thân, nên tính ở cung Tật lộ nhiều hơn. Về sau bạn sẽ quay lại đối diện.", "MENH-11"],
    capThieu: ["Phần riêng cho cặp {cap} ở cung Tật Ách chưa có trong bài giảng, nên ở đây đọc theo từng sao.", "CT-02"],
    chuaCo: "Phần về {ds} ở cung Tật Ách chưa có trong bài giảng.",
    tamLang: ["Sao Tham Lang ở đây là bản tạm, vì bài chuyên về sao này chưa có trong bài giảng.", "SPT-02"]
  };

  // Bản chất lộ ra khi chính tinh ở cung Tật.
  var SAO = {
    "Tử Vi": {
      ban: [
        ["Bên trong, bạn tự thấy mình quan trọng và muốn tự quyết. Với người lạ có thể bạn không thể hiện, nhưng người ở gần sẽ thấy.", "CUNG-02, TV-08"],
        ["Bạn dễ thấy chuyện nặng hơn thực tế và tự ôm một mình.", "TV-10"]
      ],
      nen: [["Cởi mở hơn và có thêm bạn bè, để áp lực không chỉ một mình mang.", "TV-10"]]
    },
    "Thiên Phủ": {
      ban: [
        ["Bạn hay đi làm tròn trách nhiệm của người khác mà bỏ phần của mình, rồi trong lòng thấy bất công: việc gì cũng tìm tới mình, còn mình thì sao.", "TP-07"],
        ["Bạn luôn có nhận định và cá tính riêng, nên hòa hợp được nhưng khó hòa đồng hoàn toàn.", "TL-11, TL-14"]
      ],
      nen: [["Trước khi nhận thêm việc của người khác, hãy xem phần của mình đã xong chưa.", "TP-07, TL-13"]]
    },
    "Thiên Tướng": {
      ban: [["Bên ngoài bạn tỏ ra thuận theo, bên trong rất lì. Đây không phải là thiếu chính kiến.", "TT-11"]],
      nen: [["Nói ra điều mình thật sự nghĩ, thay vì gật đầu rồi vẫn giữ ý cũ.", "TT-11"]]
    },
    "Liêm Trinh": {
      ban: [
        ["Bản chất của bạn khó tính hơn so với người có Liêm Trinh ở Mệnh, nhất là với người thân.", "CUNG-02"],
        ["Khi né tránh chuyện đời, bạn dễ khắt khe hơn và mất đi sự rộng rãi vốn có.", "TS-24"]
      ],
      nen: [["Rèn lòng tự trọng và tập chế ngự cơn giận, vì đó là ranh giới quan trọng nhất của bạn.", "TDG-35"]]
    },
    "Vũ Khúc": {
      ban: [["Bề ngoài bạn có vẻ yếu đuối, nhưng gặp chuyện thì biết dựa vào bản thân, đứng lên vận động để giải quyết.", "VK-14"]],
      nen: [["Chăm sóc bản thân và rèn luyện thể chất đều đặn.", "ACHU-01"]]
    },
    "Thất Sát": {
      ban: [["Bên trong, cảm xúc của bạn rất sâu dù trông lạnh, và dễ bị tổn thương bởi một câu nói mà người khác thấy bình thường.", "CUNG-02, TS-13"]],
      nen: [["Dành thời gian thanh lọc cảm xúc sau mỗi chuyện lớn.", "TS-13, TS-16"]]
    },
    "Phá Quân": {
      ban: [
        ["Bản tính của bạn là không chịu khuất phục, thích phản đối điều mình thấy sai, đã cãi là muốn cãi thắng.", "CM-26"],
        ["Khi bế tắc, bạn thay đổi từ thế giới bên trong và cả thể chất.", "PQ-12, CM-26"]
      ],
      nen: [["Chú ý phòng ngừa về sức khỏe, vì sự cố ở đây thường để lại ảnh hưởng lâu dài.", "CM-26"]]
    },
    "Tham Lang": {
      tam: true,
      ban: [
        ["Bên trong, bạn ham học và tò mò. Nếu cung có Địa Không thì tính này giảm đi.", "CUNG-10"],
        ["Bạn có nhiều ham muốn và ý tưởng, có khi không phải là điều mình thật sự cần.", "CUNG-02, TC-16"]
      ],
      nen: [["Tập chọn việc không làm nữa, thay vì mở thêm.", "TC-16"]]
    },
    "Thiên Cơ": {
      ban: [["Bên trong, bạn nghĩ rất nhiều, hay hỏi, hay lo cả những chuyện không phải của mình. Lớn lên bạn có thể đè tính này xuống.", "TS-17, TC-13"]],
      nen: [["Học suy nghĩ chậm lại và chừa thời gian cho đầu óc nghỉ.", "TC-16"]]
    },
    "Thiên Đồng": {
      ban: [
        ["Bạn khó san sẻ vấn đề, cố ôm tự giải quyết, nên cũng khó đồng cảm: biết người ta không thích mình nhưng khó hiểu vì sao.", "TD-10"],
        ["Bạn có phần tùy hứng, chỗ làm dễ nhiều đồ và bừa.", "TD-12"]
      ],
      nen: [["Tập kể ra vấn đề của mình với một người tin được.", "TD-10"]]
    },
    "Thái Âm": {
      ban: [
        ["Bản chất của bạn nhạy cảm, lúc nhỏ dễ tin người.", "TS-08, TS-17"],
        ["Khi né tránh chuyện đời, bạn dễ đòi hỏi, muốn thu về cho mình, hoặc tự vẽ ra điều không có thật.", "TS-24"]
      ],
      nen: [["Dành thời gian kết nối lại với những thứ ít vật chất, để không chỉ nghĩ đến được mất.", "TS-16"]]
    },
    "Thiên Lương": {
      ban: [["Chỗ này của bạn thường vững, có khả năng tự cân bằng. Nhưng bình thường thì vững, khi có biến động thì dễ bị sốc.", "TL-09"]],
      nen: [
        ["Đừng gồng quá sức, cần giữ sức khi làm việc nặng.", "PQ-19, TL-09"],
        ["Dùng thuốc đúng liều theo chỉ dẫn.", "HÃM-02"]
      ]
    },
    "Cự Môn": {
      ban: [["Bạn có những chuyện khó nói và khó giải thích với người xung quanh. Lớn lên bạn có thể đè phần này xuống.", "CM-09, TS-17"]],
      nen: [["Tìm một người có thể nghe mà không phán xét, để những chuyện đó có chỗ nói ra.", "CM-09"]]
    },
    "Thái Dương": {
      ban: [
        ["Bẩm sinh bạn có ý chí rất cao. Qua va chạm có giai đoạn bạn quên điều đó, chỉ nhìn ngắn hạn và hay đổi định hướng.", "TDG-38"],
        ["Bạn muốn thể hiện thế giới bên trong và muốn tự chủ ở nơi làm việc: đụng vào đồ ở chỗ làm là bạn dễ nóng.", "TDG-15, TDG-17"]
      ],
      nen: [["Làm vì mình là người sẽ làm như vậy, không vì được người khác để ý.", "TDG-17"]]
    }
  };

  // Quan hệ cố định giữa sao ở Mệnh và cung Tật.
  var THEO_MENH = {
    "Tử Vi": ["Mệnh Tử Vi: lúc nhỏ bạn giống Thiên Đồng ở cung Tật, hòa đồng và trẻ con, càng lớn càng điềm đạm và có khoảng cách.", "TV-08, TV-11"],
    "Thất Sát": ["Mệnh Thất Sát: lúc nhỏ bạn nhạy cảm, không lạnh như vẻ ngoài về sau.", "TS-13, TS-17"],
    "Phá Quân": ["Mệnh Phá Quân: muốn biết bạn có hiểu cấu trúc của thứ mình làm không, hãy xem Thiên Lương ở cung Tật.", "TL-12"],
    "Thiên Lương": ["Mệnh Thiên Lương luôn có Thiên Phủ ở cung Tật: đây là lý do bạn hay ôm trách nhiệm của người khác.", "TL-13, TL-14"],
    "Thái Dương": ["Mệnh Thái Dương luôn có Liêm Trinh ở cung Tật: lòng tự trọng và việc chế ngự cơn giận là phần bạn cần rèn nhất.", "TDG-35"]
  };

  // Cặp sao có quy tắc riêng ở cung Tật.
  var CAP_TAT = {
    "Thiên Phủ+Tử Vi": ["Hai sao cùng miếu dễ thành quá mức: bao bọc quá, khư khư giữ, ôm chuyện nhà.", "ĐS-02"],
    "Thái Dương+Thái Âm": ["Nội tâm của bạn nóng lạnh thất thường, nên về lâu dài cần học cân bằng tâm trạng.", "TA-14"]
  };
  var CAP_CHI = {
    "Thiên Phủ+Tử Vi": {
      "Dần": ["Tử Phủ ở Dần: Tử Vi trội. Bạn có cái tôi và tầm nhìn rõ, thương và hy sinh cho người thân, khó cảm thông với người lạ.", "ĐC-07, HD-05"],
      "Thân": ["Tử Phủ ở Thân: Thiên Phủ trội. Bạn bao dung, hay ôm trách nhiệm và lo nghĩ cho mọi người.", "ĐC-07"]
    }
  };

  var CHI = {
    "Dần": ["Cung Tật ở Dần: ngoài hiền, trong bướng, tự cường và không an phận, biết chờ thời cơ. Về sức khỏe có lúc khỏe, có lúc đuối.", "BQ-01"],
    "Thân": ["Cung Tật ở Thân, nhóm Tứ Sinh: sức khỏe không ổn định, có lúc khỏe, có lúc đuối.", "BQ-01"],
    "Hợi": ["Cung Tật ở Hợi, nhóm Tứ Sinh: sức khỏe không ổn định, có lúc khỏe, có lúc đuối.", "BQ-01"],
    "Tỵ": ["Cung Tật ở Tỵ, nhóm Tứ Sinh: trong người hay nóng và vô thức luôn thấy phải đạt được gì đó. Sức khỏe có lúc khỏe, có lúc đuối.", "BQ-01, ĐC-07"],
    "Dậu": ["Cung Tật ở Dậu: bạn hay thấy cơ thể mình chưa hoàn thiện, dù thực tế không hẳn vậy.", "ĐC-07"]
  };

  var HOA = {
    "Hóa Lộc": ["Hóa Lộc ở cung Tật: không hẳn là ít khi mệt, mà là bạn biết chăm chút cơ thể và cả ngoại hình.", "TH4-04"],
    "Hóa Quyền": ["Hóa Quyền ở cung Tật: bạn cậy vào bản thân và cơ thể, nghĩ rằng mình không cần ai, tự giải quyết được.", "TH4-07"],
    "Hóa Khoa": ["Hóa Khoa ở cung Tật: làm nhiều nhưng khi thấy mệt thì tự biết nghỉ. Sau những lần không khỏe, bạn hiểu ra nhiều điều.", "TH4-06"],
    "Hóa Kỵ": ["Hóa Kỵ ở cung Tật: hay có chuyện sức khỏe phải để ý, nhưng sức chịu đựng rất cao. Điều cần tránh là đuối rồi vẫn gồng.", "TH4-05, TH4-06"]
  };
  var TU_VI_QUYEN = ["Tử Vi Hóa Quyền ở cung Tật: phải ở gần, tiếp xúc lâu mới thấy kiểu thông minh của bạn, và cả màu chuyên quyền.", "LT-27"];

  var PHU = {
    "Đại Hao": ["Đại Hao ở cung Tật: khi không khỏe thường đến nhanh và đi nhanh, nhưng dễ tốn kém.", "VS-02"],
    "Tiểu Hao": ["Tiểu Hao ở cung Tật: khi không khỏe thường đến nhanh và đi nhanh, nhưng dễ tốn kém.", "VS-02"],
    "Bạch Hổ": ["Bạch Hổ ở cung Tật: bạn hay gặp lời châm chọc, đả kích, nên lưu ý an toàn và giữ bình tĩnh.", "PT-PB-01, MÃ-04"],
    "Thiên Riêu": ["Thiên Riêu ở cung Tật: nội tâm rất nhiều tình cảm nhưng khó bày tỏ, vì bạn thấy chưa an toàn.", "BT-09"],
    "Thai Phụ": ["Thai Phụ: phần dịu dàng, thích chăm sóc nằm ngay trong bản chất của bạn.", "BT-14"],
    "Phục Binh": ["Phục Binh ở cung Tật: nên kiểm tra sức khỏe kỹ hơn, vì có những điều khám tổng quát chưa thấy.", "VS-06"],
    "Bác Sĩ": ["Bác Sĩ ở cung Tật: bạn tìm sự chữa lành qua việc chăm sóc cơ thể và không gian làm việc.", "KĐ-04"],
    "Đà La": ["Đà La ở cung Tật: bạn hay thấy mệt mỏi, nặng nề trong người. Khi đi khám nên khám kỹ.", "TS-24"],
    "Linh Tinh": ["Linh Tinh ở cung Tật: bạn hay bực bội, nóng trong người, về lâu dài nên lưu ý sức khỏe.", "LH-02"],
    "Hỏa Tinh": ["Hỏa Tinh ở cung Tật: bạn hay bực bội, nóng trong người, về lâu dài nên lưu ý sức khỏe.", "LH-02"],
    "Địa Không": ["Địa Không ở cung Tật: bạn có xu hướng hy sinh âm thầm, âm thầm chịu mà không nói được.", "KK-05"],
    "Địa Kiếp": ["Địa Kiếp ở cung Tật: bạn có xu hướng hy sinh âm thầm, âm thầm chịu mà không nói được.", "KK-05"]
  };
  var PHUC = ["Ân Quang", "Thiên Quý", "Thiên Quan", "Thiên Phúc"];
  var PHUC_CAU = ["Có {sao}: nhóm sao phúc thiện giúp giảm mức nặng của những chuyện không hay, và làm bản chất của bạn mềm lại.", "VH-07, TV-06"];
  var TRIET = ["Có Triệt: những sự cố ở khía cạnh này thường ít gặp hơn, gặp thì nhẹ và qua nhanh. Sức khỏe vẫn cần để ý, chỉ là mức độ giảm đi.", "TT-01, PT-TT-02"];
  var TUAN = ["Có Tuần: bạn ít khi không khỏe, nhưng đã có thì dễ dai dẳng, tái đi tái lại. Sức khỏe vẫn cần để ý.", "TT-01, PT-TT-02"];
  var SANG_GAP = ["Sao đang sáng mà gặp {tt} thì dễ bất ổn, không phải mất sao: tính chất của sao vẫn còn, chỉ khó phát huy đều.", "TD-10, TẮC-01"];
  var MAU_DUY = ["Cung này có sao thuộc Mậu Thổ: chuyện sức khỏe ở đây thường tích lũy dần, không bộc phát, nên càng cần kiểm tra đều.", "TẬT-04"];

  var VCD = {
    la: ["Cung Tật Ách của bạn không có chính tinh. Có thể không có gì xảy ra, nhưng chuyện gì cũng có thể xảy ra ở khía cạnh này.", "VCD-02"],
    ketQua: [
      ["Lúc nhỏ bạn vô tư, hơi vô tâm. Khi trốn tránh vấn đề, bạn dễ trở nên thờ ơ.", "VCD-TẬT"],
      ["Trực giác của bạn có hai trạng thái: có lúc không để ý đến nó, có lúc rất mạnh và hấp thu nhiều tín hiệu xung quanh.", "VCD-TẬT"],
      ["Bạn dễ bị ngoại cảnh làm bất an và quá tải khi nhiều người cùng nói.", "VCD-TẬT"],
      ["Bạn dễ bỏ qua những chuyện về sức khỏe và nội tâm, kể cả khi có sao không tốt.", "VCD-02"],
      ["Chuyện không hay ở cung vô chính diệu thường nhẹ hơn.", "VCD-07"]
    ],
    viSao: ["Cung vô chính diệu thường cần được kích phát từ bên ngoài, nên phải đọc cung đối diện và hai cung bên cạnh.", "VCD-08"],
    nenLam: [
      ["Rời khỏi môi trường đang ồn ào rồi mới ra quyết định quan trọng.", "VCD-TẬT"],
      ["Vì dễ bỏ qua, hãy đặt lịch kiểm tra sức khỏe định kỳ thay vì đợi có dấu hiệu.", "VCD-02, B5"]
    ],
    sat: ["Khác với cung Mệnh, cung Tật vô chính diệu gặp {sao} thì không phải điều tốt, nên để ý hơn.", "VCD-04"],
    doc: "Nên đọc thêm: {ds}.",
    docMa: "VCD-08"
  };

  function noi(ds) { return ds.length < 2 ? ds.join("") : ds.slice(0, -1).join(", ") + " và " + ds[ds.length - 1]; }
  function them(ds, x) { if (x && !ds.some(function (y) { return y[0] === x[0]; })) ds.push(x); }

  TV.luanTat = function (la, tuoi) {
    var M = TV.LUAN_MENH_DATA, iM = la.raw.menh, cM = la.cung[iM];
    var iT = 0;
    la.cung.forEach(function (x, k) { if (x.ten === "Tật Ách") iT = k; });
    var c = la.cung[iT], tenPhu = c.phu.map(function (s) { return s.ten; });
    var d = { la: CHUNG.la, chi: c.chi, sao: c.sao.map(function (s) { return { ten: s.ten, doSang: s.doSang }; }), ketQua: [], viSao: CHUNG.viSao.slice(), nenLam: [], ghi: [], nangCao: [], ghiDau: [], tam: false };

    if (typeof tuoi === "number" && tuoi < 12) d.ghiDau.push(CHUNG.treEm);
    if (!cM.sao.length) d.ghiDau.push(CHUNG.menhVcd);
    if (cM.triet) d.ghiDau.push(CHUNG.menhTriet);

    if (c.sao.length) {
      c.sao.forEach(function (s) {
        var r = SAO[s.ten];
        r.ban.forEach(function (x) { them(d.ketQua, x); });
        r.nen.forEach(function (x) { them(d.nenLam, x); });
        if (r.tam) d.tam = true;
      });
      CHUNG.nenLam.forEach(function (x) { them(d.nenLam, x); });
      cM.sao.forEach(function (s) { if (THEO_MENH[s.ten]) them(d.ghi, THEO_MENH[s.ten]); });

      if (c.sao.length === 2) {
        var k = M.khoaCap(c.sao[0].ten, c.sao[1].ten);
        var cap = M.CAP[k];
        d.cap = cap ? cap.ten : "";
        if (CAP_TAT[k]) them(d.ghi, CAP_TAT[k]);
        if (CAP_CHI[k] && CAP_CHI[k][c.chi]) them(d.ghi, CAP_CHI[k][c.chi]);
        if (!CAP_TAT[k]) them(d.ghi, [CHUNG.capThieu[0].replace("{cap}", d.cap), CHUNG.capThieu[1]]);
      }
      var moTa = c.sao.map(function (s) { return M.SAO[s.ten].tuKhoa; });
      d.nangCao.push([CHUNG.hoc.replace("{ds}", noi(moTa)), CHUNG.hocMa]);
      if (c.sao.some(function (s) { return s.ten === "Tử Vi" || s.ten === "Thiên Lương"; })) them(d.ghi, MAU_DUY);
    } else {
      d.vcd = true;
      d.la = VCD.la;
      d.ketQua = VCD.ketQua.slice();
      d.viSao = [VCD.viSao];
      d.nenLam = VCD.nenLam.slice();
      var sat = ["Kình Dương", "Đà La", "Địa Không", "Địa Kiếp", "Linh Tinh", "Hỏa Tinh"].filter(function (x) { return tenPhu.indexOf(x) >= 0; });
      if (sat.length) d.ghi.push([VCD.sat[0].replace("{sao}", noi(sat)), VCD.sat[1]]);
      d.doc = [[VCD.doc.replace("{ds}", [la.cung[(iT + 6) % 12], la.cung[(iT + 11) % 12], la.cung[(iT + 1) % 12]].map(M.moTaCung).join("; ")), VCD.docMa]];
    }

    them(d.ghi, CHI[c.chi]);

    // Hóa của chính sao ở cung Tật, và sao phụ có quy tắc riêng.
    Object.keys(HOA).forEach(function (h) { if (tenPhu.indexOf(h) >= 0) them(d.ghi, HOA[h]); });
    var canHoa = TV.TU_HOA[la.raw.can];
    if (tenPhu.indexOf("Hóa Quyền") >= 0 && canHoa[1] === "Tử Vi" && c.sao.some(function (s) { return s.ten === "Tử Vi"; })) them(d.ghi, TU_VI_QUYEN);
    var daLuan = [];
    Object.keys(PHU).forEach(function (p) { if (tenPhu.indexOf(p) >= 0) { them(d.ghi, PHU[p]); daLuan.push(p); } });
    var phuc = PHUC.filter(function (x) { return tenPhu.indexOf(x) >= 0; });
    if (phuc.length) them(d.ghi, [PHUC_CAU[0].replace("{sao}", noi(phuc)), PHUC_CAU[1]]);

    var tt = [c.tuan ? "Tuần" : "", c.triet ? "Triệt" : ""].filter(Boolean);
    if (c.triet) them(d.ghi, TRIET);
    if (c.tuan) them(d.ghi, TUAN);
    if (tt.length && c.sao.some(function (s) { return s.doSang === "M" || s.doSang === "V"; })) {
      them(d.ghi, [SANG_GAP[0].replace("{tt}", noi(tt)), SANG_GAP[1]]);
    }

    // Sao chưa có quy tắc riêng: nói thẳng ở Nâng cao, không tự lấp.
    var boQua = PHUC.concat(Object.keys(HOA));
    var chuaCo = tenPhu.filter(function (x) { return daLuan.indexOf(x) < 0 && boQua.indexOf(x) < 0; });
    if (chuaCo.length) d.nangCao.push([CHUNG.chuaCo.replace("{ds}", noi(chuaCo)), "B14"]);
    return d;
  };

  TV.LUAN_TAT_DATA = { CHUNG: CHUNG, SAO: SAO, THEO_MENH: THEO_MENH, CAP_TAT: CAP_TAT, CAP_CHI: CAP_CHI, CHI: CHI, HOA: HOA, TU_VI_QUYEN: TU_VI_QUYEN, PHU: PHU, PHUC_CAU: PHUC_CAU, TRIET: TRIET, TUAN: TUAN, SANG_GAP: SANG_GAP, MAU_DUY: MAU_DUY, VCD: VCD };
})();
