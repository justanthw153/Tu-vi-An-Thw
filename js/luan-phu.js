/* Lời luận cung Phu Thê. Bản nháp chờ duyệt.
   Quy ước giống luan-menh.js: mỗi câu là [lời, mã quy tắc]; SUY = [Mình suy ra], chờ Sang duyệt.
   Không phán có hay không có hôn nhân, không phán tan vỡ. Phu Thê là kỳ vọng và điều cần hoàn thiện (PHU-02, PHU-06).
   Chữ dùng trung tính về giới: "người bạn đời", "người gắn bó". Sao mượn khi vô chính diệu không tả người kia (HUYNH-01). */
(function () {
  "use strict";
  var TV = window.TV = window.TV || {};

  var CHUNG = {
    la: ["Cung Phu Thê nói về điều bạn kỳ vọng ở người gắn bó với mình, và cũng là điều chính bạn cần có để hoàn thiện. Cung này còn là vai trò bạn thường đảm nhận trong đời sống và công việc, cùng những người thân xung quanh.", "PHU-01, PHU-06"],
    chung: [
      ["Đây là kỳ vọng và bài học, không phải lời nói trước về hôn nhân của bạn. Nếu bạn chưa có người gắn bó, hãy đọc phần này như vai trò và tương lai sự nghiệp của mình.", "PHU-02, VH-04"]
    ],
    viSao: ["Điều bạn kỳ vọng ở người kia thường chính là điều bạn cần học. Vì vậy những lúc thấy người kia chưa đủ cũng là lúc bạn nhìn ra phần mình cần hoàn thiện.", "PHU-06"],
    nen: ["Nói rõ điều mình kỳ vọng, thay vì chờ người kia tự hiểu.", "PHU-01"],
    capThieu: ["Phần riêng cho cặp {cap} ở cung Phu Thê chưa có trong bài giảng, nên ở đây đọc theo từng sao.", "CT-02"],
    chuaCo: "Phần về {ds} ở cung Phu Thê chưa có trong bài giảng.",
    thanCu: ["Cung Thân cũng ở đây: cuộc sống của bạn gắn nhiều với người gắn bó, và đây cũng là nơi giải pháp của bạn hay đến.", "THANCU-03, THAN-06"],
    diKhac: ["Thiên Di là hình ảnh bạn muốn hướng tới để hòa hợp với xã hội, còn Phu Thê là điều cần để hoàn thiện bản thân. Hướng tới hình ảnh đó thì sớm muộn bạn phải hoàn thiện phần này.", "DI-PHU-01"],
    ngam: "Cung Phu Thê không cho biết bạn thích kiểu người nào. Kiểu người bạn thích ngắm đọc theo sao đi cùng Đào Hoa: {ds}.",
    noiChuyen: "Kiểu người bạn thích nói chuyện sâu đọc theo sao đi cùng Hồng Loan: {ds}.",
    tin: "Điều bạn cần để tin tưởng trong một mối quan hệ đọc theo cung Tử Tức: {ds}.",
    thichMa: "PHU-02",
    voChinh: "cung đó vô chính diệu, nên xem cung đối diện"
  };

  var SAO = {
    "Tử Vi": {
      kq: [
        ["Bạn rất coi trọng người gắn bó, gần như đặt người ấy lên đầu. Biến động ở đây ảnh hưởng đến bạn nhiều.", "TV-05, TS-12"],
        ["Hai bên thường đòi hỏi sự tôn trọng, mỗi người có vị thế riêng.", "NH-02"]
      ],
      nen: [["Giữ sự tôn trọng ấy nhưng đừng để nó thành khoảng cách.", "NH-02"]]
    },
    "Thiên Phủ": {
      kq: [
        ["Bạn mong sự công bằng, có qua có lại, và sĩ diện của người kia là điều cần để ý.", "TP-05, TT-16"],
        ["Khi đã mở lòng, bạn bao dung và chịu đựng rất cao.", "TP-10"]
      ],
      nen: [
        ["Đừng vội quyết tiến tới, hãy dành thời gian để hiểu nhau.", "TP-10"],
        ["Học cách nói ra vì sao mình hành xử như vậy và thấy bất công ở đâu.", "TP-10"]
      ]
    },
    "Thiên Tướng": {
      kq: [
        ["Bạn dễ hứa và nhận lời với người ở quan hệ này, và kỳ vọng người kia đáp ứng lời hứa.", "TT-11, NH-02"],
        ["Sĩ diện cao, nên cần để ý thể diện của nhau.", "TT-16"]
      ],
      nen: [["Hứa vừa sức, vì giữ lời ở đây thường khá mệt.", "TT-11, NH-02"]]
    },
    "Liêm Trinh": {
      kq: [
        ["Bạn kỳ vọng sự chân thành, nhiệt thành.", "PHU-01"],
        ["Đụng vào quan hệ này bạn dễ có cảm giác bị o ép, nhưng tiếp xúc nhiều thì thấy mình cần kỷ cương để đạt được điều gì đó.", "LT-26"]
      ],
      nen: [["Xem những khắt khe ở đây như đang rèn mình, không phải đang bị trói.", "LT-26"]]
    },
    "Vũ Khúc": {
      kq: [["Hai người thường đi cùng nhau một đoạn rồi có giai đoạn mỗi người một hướng. Có quay lại hay không tùy cơ duyên.", "VK-07"]],
      nen: [["Nói ra cảm xúc thay vì chỉ nói lý khi có khúc mắc.", "VK-17"]]
    },
    "Thất Sát": {
      kq: [["Ở đây có cảm giác khó giữ: chuyện được và mất diễn ra nhiều lần. Điều này không có nghĩa là mất đi một mối quan hệ.", "TS-01, TS-04"]],
      nen: [["Dành thời gian cho những việc làm dịu cảm xúc, để không phản ứng từ cảm giác sợ mất.", "TS-16"]]
    },
    "Phá Quân": {
      kq: [["Bạn thích người bộc trực, dám nói dám làm. Trong quan hệ có lúc cảm xúc lên rất cao và dễ cãi vã.", "TP-10"]],
      nen: [["Học cách nói ra sớm, vì để trong lòng thì chuyện nhỏ dễ thành chuyện lớn.", "TP-10"]]
    },
    "Tham Lang": {
      kq: [
        ["Bạn kỳ vọng người kia thích lắng nghe và kể chuyện với mình, có vẻ ngoài đẹp và vui.", "PHU-01, TT-17"],
        ["Quan hệ đẹp ở bên ngoài, nhưng bên trong có thể có điều khó chia sẻ.", "TT-17, BỘ-03"]
      ],
      nen: [["Học lắng nghe thật sự: nghe, tiếp thu và đổi cách nghĩ.", "TT-17"]]
    },
    "Thiên Cơ": {
      kq: [
        ["Bạn kén chọn nhưng không hẳn tự chọn được: gặp đúng người là tiến tới rất nhanh.", "TC-22"],
        ["Người gắn bó thường đến để bạn học một bài học, và chuyện lặp lại đến khi bạn học được.", "NQ-01"]
      ],
      nen: [["Khi thấy một chuyện lặp lại trong quan hệ, hãy hỏi mình cần học gì từ đó.", "NQ-01"]]
    },
    "Thiên Đồng": {
      kq: [["Bạn mong tìm người đồng cảm, chịu chơi chung, có nhiều điểm chung và cùng xả căng thẳng.", "TDG-33"]],
      nen: [["Tạo những việc để hai người cùng làm, và học cảm thông khi người kia chưa làm được như mình muốn.", "TDG-33"]]
    },
    "Thái Âm": {
      kq: [
        ["Bạn dễ bất an về tình cảm, về tương lai sự nghiệp và về vai trò của mình trong cuộc sống.", "TA-08"],
        ["Bạn hình dung sự nghiệp theo hướng lãng mạn, nhiều cảm xúc.", "PHU-03"]
      ],
      nen: [["Khi bất an, nói thẳng điều mình cần thay vì đòi hỏi những thứ khó hiểu.", "TA-09"]]
    },
    "Thiên Lương": {
      kq: [
        ["Đời sống với người gắn bó có khá nhiều nguyên tắc, hướng về đạo đức.", "TL-11"],
        ["Bạn muốn hòa hợp trong quan hệ, hay quen người có hàm dưỡng.", "TL-20"]
      ],
      nen: [["Để lại chỗ cho những điều không theo nguyên tắc của mình.", "TL-11"]]
    },
    "Cự Môn": {
      kq: [
        ["Bạn kỳ vọng người kia có lòng trắc ẩn, và muốn có người để nói chuyện, giãi bày.", "TL-16"],
        ["Trong tình cảm ít nhiều có cảm giác xa cách, dễ bất đồng quan điểm, và cãi nhau thì sinh ấm ức.", "CM-02, CM-08"],
        ["Người dám nói thẳng cho bạn biết bạn chưa ổn ở đâu lại là người bạn thích, vì đó là cách bạn tự nhận ra mình.", "TL-14, CM-11"]
      ],
      nen: [["Phát triển lòng trắc ẩn, vì đây là điều bạn cần hoàn thiện chứ không chỉ mong ở người kia.", "TL-16"]]
    },
    "Thái Dương": {
      kq: [
        ["Người gắn bó là niềm tự hào của bạn, và bạn tổn thương khi bị trách không làm tròn vai. Bạn hay tạo áp lực lên người kia, nhưng ra ngoài lại hay khen.", "TDG-17"],
        ["Trong tình cảm ít nhiều có cảm giác xa cách.", "CM-08"]
      ],
      nen: [["Khen người kia ngay trước mặt họ, không chỉ khi ở ngoài.", "TDG-17"]]
    }
  };

  var CAP_PHU = {
    "Thái Âm+Thiên Đồng": ["Hai sao Thủy ở cung Phu Thê: kỳ vọng cao cả về sự nghiệp lẫn tình cảm nên dễ thất vọng, kiểu cho đi mà không thấy nhận lại.", "PHU-03, TD-15"],
    "Cự Môn+Thiên Đồng": ["Hai sao Thủy ở cung Phu Thê: kỳ vọng cao nên dễ thất vọng, kiểu không được thông cảm, không được đối xử bình đẳng.", "PHU-03, TD-15"],
    "Liêm Trinh+Thiên Tướng": ["Liêm Tướng ở cung Phu Thê: hai bên đều cứng, muốn giữ suy nghĩ của mình hơn là đổi. Cần học cách lắng nghe và nhường nhau.", "LT-27"],
    "Thiên Tướng+Tử Vi": ["Tử Tướng ở cung Phu Thê: phần tôn trọng lẫn nhau khá ổn, còn phần hứa hẹn và đáp ứng kỳ vọng dễ làm bạn mệt.", "NH-02"]
  };

  var SAO_PHU = [
    { sao: "Thiên Phủ", gap: ["Địa Không", "Địa Kiếp", "Linh Tinh", "Hỏa Tinh", "Kình Dương", "Đà La"], t: ["Thiên Phủ gặp {gap}: bạn dễ cam chịu và phụ thuộc trong tình cảm, nên cần giữ tiếng nói của mình.", "TP-07"] },
    { sao: "Thiên Tướng", gap: ["Địa Không", "Địa Kiếp", "Linh Tinh", "Hỏa Tinh"], t: ["Thiên Tướng gặp {gap}: có thể từng hứa hẹn mà không được như ý, hoặc thấy mình bị ép phải hứa. Hãy cân nhắc trước khi nhận lời.", "TT-08, TT-11"] }
  ];

  var CHI = {
    "Tỵ": ["Cung Phu Thê ở Tỵ: hai bên ngầm muốn đạt được gì đó từ nhau, như lời khen, sự thừa nhận, được chiều.", "ĐC-07"]
  };

  var HOA = {
    "Hóa Quyền": ["Hóa Quyền ở cung Phu Thê: bạn rất coi trọng người gắn bó, và môi trường xung quanh hay đốc thúc bạn phải làm.", "TS-12, TH4-07"],
    "Hóa Khoa": ["Hóa Khoa ở cung Phu Thê: cãi nhau thế nào cũng ngồi lại nói chuyện được.", "TH4-06"],
    "Hóa Kỵ": ["Hóa Kỵ ở cung Phu Thê: bạn rất thương và có tâm lý chuyện của người kia mình phải gánh, nên dễ thành o ép, hoặc mình lo làm người kia lo theo.", "TH4-05"]
  };

  var PHU = {
    "Địa Không": ["Địa Không ở cung Phu Thê: có những mối quan hệ đến bất ngờ và đi cũng bất ngờ, và bạn dễ biến động dù người kia rất tốt. Điều này không có nghĩa là cả đời không hạnh phúc. Bài học là buông bớt sự chấp vào kết quả.", "KK-02, KK-08, KK-09"],
    "Địa Kiếp": ["Địa Kiếp ở cung Phu Thê: bạn dễ muốn người kia cư xử theo cách mình muốn. Điều này không có nghĩa là cả đời không hạnh phúc, một phần nằm ở cách bạn đối xử.", "KK-09"],
    "Linh Tinh": ["Linh Tinh ở cung Phu Thê: bạn có thể bị ám ảnh bởi một loại kích thích như mùi, vị hay âm thanh.", "PHU-05"],
    "Hỏa Tinh": ["Hỏa Tinh ở cung Phu Thê: bạn có thể bị ám ảnh bởi một loại kích thích như mùi, vị hay âm thanh.", "PHU-05"],
    "Cô Thần": ["Cô Thần ở cung Phu Thê: không có nghĩa là khó có người gắn bó. Thường là người ấy dễ tổn thương và tự cô lập, và hai bên dễ khó hiểu nhau.", "BT-07"],
    "Quả Tú": ["Quả Tú ở cung Phu Thê: không có nghĩa là khó có người gắn bó. Thường là người ấy dễ tổn thương và tự cô lập, và hai bên dễ khó hiểu nhau.", "BT-07"],
    "Thiên Khốc": ["Thiên Khốc ở cung Phu Thê: bạn có nhiều ưu tư, nước mắt trong tình cảm.", "HT-07"],
    "Thiên Hư": ["Thiên Hư ở cung Phu Thê: bạn có nhiều ưu tư, nước mắt trong tình cảm.", "HT-07"],
    "Quốc Ấn": ["Quốc Ấn ở cung Phu Thê: sao này ấn định cung của nó, nên chuyện gắn bó với một người thường rõ ràng.", "VS-05"],
    "Thiên Phúc": ["Thiên Phúc ở cung Phu Thê: tình cảm không như ý đôi khi về sau lại thấy là may.", "BT-12"],
    "Thiên Quan": ["Thiên Quan ở cung Phu Thê: tình cảm không như ý đôi khi về sau lại thấy là may.", "BT-12"],
    "Trực Phù": ["Trực Phù ở cung Phu Thê: bạn hay ôm chuyện và dọn hậu quả giúp người khác, có khi chịu thiệt.", "PT-KHÁC-01"],
    "Bệnh Phù": ["Bệnh Phù ở cung Phu Thê: bạn hay ôm chuyện và dọn hậu quả giúp người khác, có khi chịu thiệt.", "PT-KHÁC-01"]
  };
  var TS = {
    "Thai": ["Thai ở cung Phu Thê: bạn muốn đầu tư cho người gắn bó và kỳ vọng cao.", "TS-05"],
    "Mộc Dục": ["Mộc Dục ở cung Phu Thê: người gắn bó hay phải quan tâm, lo cho bạn.", "TS-05"],
    "Tuyệt": ["Tuyệt ở cung Phu Thê: bạn rất coi trọng người gắn bó.", "TS-12"]
  };
  var TRIET = ["Có Triệt ở cung Phu Thê: bạn có lúc bỏ qua khía cạnh này, và cung này hoạt động không đều, chứ không phải là mất đi.", "TT-01, MÃ-04"];
  var TUAN = ["Có Tuần ở cung Phu Thê: bạn hay nghĩ đến chuyện này, và bài học của sao ở đây dễ lặp lại.", "TT-01"];
  var DINH = ["Tuần hoặc Triệt vắt qua cả cung {cung}: chuyện ở hai khía cạnh này dễ dính vào nhau.", "PT-TT-01"];
  var SANG_GAP = ["Sao đang sáng mà gặp {tt} thì dễ bất ổn, không phải mất sao: tính chất của sao vẫn còn, chỉ khó phát huy đều.", "TD-10, TẮC-01"];
  var HAM_CAU = ["Chính tinh ở thế hãm: không mất năng lực, chỉ kém ổn định, lúc có lúc không. Trong quan hệ nên bình tĩnh, cân nhắc trước khi phản ứng.", "TD-10, HÃM-02"];

  var VCD = {
    la: ["Cung Phu Thê không có chính tinh. Đây không phải là không có tình cảm, mà là kỳ vọng của bạn không định hình rõ. Muốn biết bạn kỳ vọng gì, hãy xem sao phụ trong cung.", "VCD-PHU"],
    ketQua: [
      ["Tâm lý của bạn trong tình cảm là có cũng được, không có cũng không sao, nên dễ quen và ràng buộc lỏng.", "VCD-PHU"],
      ["Ở với người thân nào cũng được, nhưng không hẳn gần gũi.", "VCD-PHU"],
      ["Vai trò của bạn không rõ, nhưng vai trò nào cũng làm được.", "VCD-PHU"],
      ["Bạn khó hình dung tương lai sự nghiệp trong 5 đến 10 năm tới.", "VCD-PHU"],
      ["Cảm nhận của bạn thay đổi: lúc rất nhạy, lúc lại khá vô cảm.", "VCD-PHU"]
    ],
    viSao: ["Cung này không có chính tinh nên phải đọc thêm cung đối diện và hai cung giáp. Sao ở cung đối diện cho biết cách bạn cư xử và điều bạn hướng tới, không phải tính cách hay ngoại hình của người kia.", "VCD-08, HUYNH-01"],
    nenLam: [["Khi đã muốn gắn bó, hãy tự đặt ra cam kết rõ ràng, vì ràng buộc ở đây không tự nhiên chặt.", "VCD-PHU, VCD-02"]],
    doc: "Nên đọc thêm: {ds}.",
    docMa: "VCD-08, HUYNH-01"
  };

  function noi(ds) { return ds.length < 2 ? ds.join("") : ds.slice(0, -1).join(", ") + " và " + ds[ds.length - 1]; }
  function them(ds, x) { if (x && !ds.some(function (y) { return y[0] === x[0]; })) ds.push(x); }

  // Sao chính ở cung có một sao phụ; cung vô chính diệu thì xem cung đối diện (PHU-02).
  function saoTheoPhu(la, ten) {
    var M = TV.LUAN_MENH_DATA, i = -1;
    la.cung.forEach(function (x, k) { if (x.phu.some(function (s) { return s.ten === ten; })) i = k; });
    if (i < 0) return "";
    var c = la.cung[i], ghi = "";
    if (!c.sao.length) { c = la.cung[(i + 6) % 12]; ghi = CHUNG.voChinh + ", "; }
    if (!c.sao.length) return "";
    return ghi + noi(c.sao.map(function (s) { return M.SAO[s.ten] ? s.ten + " (" + M.SAO[s.ten].tuKhoa + ")" : s.ten; }));
  }

  TV.luanPhu = function (la) {
    var M = TV.LUAN_MENH_DATA, iP = 0;
    la.cung.forEach(function (x, k) { if (x.ten === "Phu Thê") iP = k; });
    var c = la.cung[iP], tenPhu = c.phu.map(function (s) { return s.ten; });
    var d = { la: CHUNG.la, chi: c.chi, sao: c.sao.map(function (s) { return { ten: s.ten, doSang: s.doSang }; }), ketQua: [], viSao: [CHUNG.viSao], nenLam: [], ghi: [], nangCao: [], ghiDau: CHUNG.chung.slice(), tam: false };
    if (c.laThan) d.ghiDau.push(CHUNG.thanCu);

    if (c.sao.length) {
      c.sao.forEach(function (s) {
        var r = SAO[s.ten];
        r.kq.forEach(function (x) { them(d.ketQua, x); });
        r.nen.forEach(function (x) { them(d.nenLam, x); });
      });
      them(d.nenLam, CHUNG.nen);
      if (c.sao.length === 2) {
        var k = M.khoaCap(c.sao[0].ten, c.sao[1].ten), cap = M.CAP[k];
        d.cap = cap ? cap.ten : "";
        if (CAP_PHU[k]) them(d.ghi, CAP_PHU[k]);
        else them(d.ghi, [CHUNG.capThieu[0].replace("{cap}", d.cap), CHUNG.capThieu[1]]);
      }
      SAO_PHU.forEach(function (p) {
        if (!c.sao.some(function (s) { return s.ten === p.sao; })) return;
        var trung = p.gap.filter(function (x) { return tenPhu.indexOf(x) >= 0; });
        if (trung.length) them(d.ghi, [p.t[0].replace("{gap}", noi(trung)), p.t[1]]);
      });
      if (c.sao.some(function (s) { return s.doSang === "H"; })) them(d.ghi, HAM_CAU);
      var tt = [c.tuan ? "Tuần" : "", c.triet ? "Triệt" : ""].filter(Boolean);
      if (tt.length && c.sao.some(function (s) { return s.doSang === "M" || s.doSang === "V"; })) them(d.ghi, [SANG_GAP[0].replace("{tt}", noi(tt)), SANG_GAP[1]]);
    } else {
      d.vcd = true;
      d.la = VCD.la;
      d.ketQua = VCD.ketQua.slice();
      d.viSao = [VCD.viSao];
      d.nenLam = VCD.nenLam.slice();
      them(d.nenLam, CHUNG.nen);
      d.doc = [[VCD.doc.replace("{ds}", [la.cung[(iP + 6) % 12], la.cung[(iP + 11) % 12], la.cung[(iP + 1) % 12]].map(M.moTaCung).join("; ")), VCD.docMa]];
    }

    them(d.ghi, CHI[c.chi]);
    Object.keys(HOA).forEach(function (h) { if (tenPhu.indexOf(h) >= 0) them(d.ghi, HOA[h]); });
    var daLuan = [];
    Object.keys(PHU).forEach(function (p) { if (tenPhu.indexOf(p) >= 0) { them(d.ghi, PHU[p]); daLuan.push(p); } });
    if (c.triet) them(d.ghi, TRIET);
    if (c.tuan) them(d.ghi, TUAN);
    // Tuần, Triệt vắt hai cung: tìm cung kề cùng mang dấu đó.
    [(iP + 11) % 12, (iP + 1) % 12].forEach(function (j) {
      var n = la.cung[j];
      if ((c.tuan && n.tuan) || (c.triet && n.triet)) them(d.ghi, [DINH[0].replace("{cung}", n.ten), DINH[1]]);
    });
    if (TS[c.truongSinh]) them(d.ghi, TS[c.truongSinh]);

    them(d.nangCao, CHUNG.diKhac);
    var ngam = saoTheoPhu(la, "Đào Hoa"), noiCh = saoTheoPhu(la, "Hồng Loan");
    var tu = la.cung.filter(function (x) { return x.ten === "Tử Tức"; })[0];
    if (ngam) d.nangCao.push([CHUNG.ngam.replace("{ds}", ngam), CHUNG.thichMa]);
    if (noiCh) d.nangCao.push([CHUNG.noiChuyen.replace("{ds}", noiCh), CHUNG.thichMa]);
    d.nangCao.push([CHUNG.tin.replace("{ds}", M.moTaCung(tu)), CHUNG.thichMa]);

    var chuaCo = tenPhu.filter(function (x) { return daLuan.indexOf(x) < 0 && !HOA[x]; });
    if (chuaCo.length) d.nangCao.push([CHUNG.chuaCo.replace("{ds}", noi(chuaCo)), "B14"]);
    return d;
  };

  TV.LUAN_PHU_DATA = { CHUNG: CHUNG, SAO: SAO, CAP_PHU: CAP_PHU, SAO_PHU: SAO_PHU, CHI: CHI, HOA: HOA, PHU: PHU, TS: TS, TRIET: TRIET, TUAN: TUAN, DINH: DINH, SANG_GAP: SANG_GAP, HAM_CAU: HAM_CAU, VCD: VCD };
})();
