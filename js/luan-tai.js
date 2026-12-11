/* Lời luận cung Tài Bạch. Bản nháp chờ duyệt.
   Quy ước giống luan-menh.js: mỗi câu là [lời, mã quy tắc]; SUY = [Mình suy ra], chờ Sang duyệt.
   TÀI-01: đây là tổng quan tài chính cả đời, không phải cách kiếm tiền.
   Không kết luận giàu nghèo (TP-13, TA-02), không khuyên mua bán hay đầu tư cụ thể. */
(function () {
  "use strict";
  var TV = window.TV = window.TV || {};

  var CHUNG = {
    la: ["Cung Tài Bạch là tổng quan về tiền bạc cả đời, không phải cách bạn kiếm tiền. Cung này còn cho thấy điều bạn coi là có giá trị, điều bạn muốn cho đi, và hình ảnh của bạn trong mắt người bạn đời.", "TÀI-01, CUNG-01"],
    viSao: ["Cách bạn dùng tiền phản ánh điều bạn coi trọng, nên đổi cách nhìn về giá trị thì cách dùng tiền cũng đổi. Phần này không kết luận về giàu nghèo.", "TÀI-01"],
    nen: ["Xem đây là xu hướng để tự điều chỉnh, không phải lời khuyên về đầu tư. Việc tiền lớn nên có thêm tư vấn chuyên môn.", "TH4-08"],
    capThieu: ["Phần riêng cho cặp {cap} ở cung Tài Bạch chưa có trong bài giảng, nên ở đây đọc theo từng sao.", "CT-02"],
    chuaCo: "Phần về {ds} ở cung Tài Bạch chưa có trong bài giảng.",
    thanCu: ["Cung Thân cũng ở đây: cuộc sống của bạn xoay quanh tiền bạc và giá trị bản thân, và đổi cách kiếm tiền là đổi cả tính.", "THANCU-03, THANCU-04"]
  };

  var SAO = {
    "Tử Vi": {
      kq: [
        ["Bạn có lợi thế về tiền từ vị trí của mình, hoặc từ một bí quyết người khác không có.", "TV-02"],
        ["Bạn trưởng thành khi biết kiếm tiền, và chỗ này cũng dễ làm bạn căng thẳng.", "TV-05"]
      ],
      nen: [["Giữ bí quyết của mình nhưng biết chia sẻ áp lực về tiền với người tin được.", "TV-05, TV-10"]]
    },
    "Thiên Phủ": {
      kq: [
        ["Bạn giữ được tiền nhờ tâm thế chuẩn bị: hay lo cho tương lai và chuẩn bị tốt hiện tại để giảm thiệt hại.", "TP-09"],
        ["Bạn coi trọng có qua có lại, muốn sòng phẳng trong chuyện tiền.", "TP-05"]
      ],
      nen: [["Việc giữ tiền còn tùy nhiều yếu tố khác, nên hãy duy trì thói quen chuẩn bị.", "TP-09"]]
    },
    "Thiên Tướng": {
      kq: [["Bạn nhờ uy tín mà kiếm tiền: cách thương lượng và trình bày có sức thuyết phục.", "TT-21"]],
      viSao: ["Sao này chủ về vẻ bên ngoài, nên người bên cạnh ảnh hưởng nhiều đến chuyện tiền của bạn. Cần xem thêm hai cung giáp.", "TT-10"],
      nen: [["Giữ uy tín như một tài sản, và chọn kỹ người cùng làm ăn.", "TT-21, TT-10"]]
    },
    "Liêm Trinh": {
      kq: [
        ["Lợi thế của bạn đến từ siêng năng, nắm nguyên tắc và được lợi từ quan hệ.", "LT-26"],
        ["Bình thường bạn vui vẻ, đụng chuyện chia lợi ích và tiền bạc thì khó tính.", "LT-26"]
      ],
      nen: [["Thỏa thuận rõ chuyện chia lợi ích ngay từ đầu.", "LT-26"]]
    },
    "Vũ Khúc": {
      kq: [
        ["Bạn có lợi thế kiếm tiền, không phải tiền từ trên trời rơi xuống mà vì biết giải quyết vấn đề nên người ta sẵn sàng trả tiền.", "VK-03, VK-08"],
        ["Khi một mình ở cung này, bạn quản tiền khá kỹ.", "TÀI-02"]
      ],
      nen: [["Tập trung vào vấn đề mà người khác sẵn sàng trả tiền để được giải quyết.", "VK-03"]]
    },
    "Thất Sát": {
      kq: [
        ["Làm ra thứ gì thì bán được là lời, không được là lỗ.", "TS-04"],
        ["Ở đây có cảm giác khó giữ: tiền có rồi một thời gian lại đi.", "TS-04"]
      ],
      nen: [["Tách sẵn một phần tiền không dùng cho việc làm ăn.", "TS-04"]]
    },
    "Phá Quân": {
      kq: [
        ["Không phải bạn không có tiền, mà là khó giữ: đồ hư, hoặc đem tiền đi làm cái này cái kia.", "TS-04, PQ-24"],
        ["Bạn có khả năng đột phá ở việc tạo ra giá trị.", "PQ-11"]
      ],
      nen: [["Phân biệt khoản chi để tạo ra cái mới với khoản chi chỉ vì đang muốn đổi.", "PQ-24"]]
    },
    "Tham Lang": {
      tam: true,
      kq: [["Bạn có nhiều ý tưởng về tiền và muốn thử nhiều hướng.", "SPT-02, TC-15"]],
      nen: [["Chọn một hướng làm đủ lâu trước khi mở thêm.", "VK-22"]]
    },
    "Thiên Cơ": {
      kq: [
        ["Tiền của bạn không đứng yên. Bạn nặng tâm lý đem tiền đi mua đi bán lại.", "TC-04"],
        ["Bạn hay phải thay đổi, lựa chọn khác và bắt kịp xu hướng để tìm kế sinh nhai.", "TD-08"]
      ],
      nen: [["Trước khi xoay tiền, hãy nghĩ chậm lại, vì điều dễ dẫn đến sai lầm nhất của bạn là vội.", "TC-16"]]
    },
    "Thiên Đồng": {
      kq: [
        ["Với bạn, điều có giá trị là điều nhiều người đồng tình và có lợi cho tập thể. Trong mắt người bạn đời, hình ảnh của bạn hơi trẻ con.", "TÀI-01"],
        ["Bạn kiếm tiền tốt khi làm chung với tập thể, cộng đồng, và phải thích mới muốn làm.", "TD-06, TD-10"],
        ["Bạn có thể đi lên từ tay trắng, cũng có thể từ nhiều tiền về lại không, nên cần để ý cân đối.", "TD-08"]
      ],
      nen: [["Tính cả chuyện bán cho ai, giá bao nhiêu ngay khi đang hứng thú.", "TD-10"]]
    },
    "Thái Âm": {
      kq: [
        ["Thái Âm được ưa ở cung tiền bạc, nhưng không có nghĩa là giàu. Sao này nói về sự phong phú và tích lũy dần.", "TA-02, TA-19"],
        ["Bạn dễ huy động được nguồn tiền khi thật sự cần.", "TA-02"],
        ["Khi một mình ở cung này, bạn giữ được tiền.", "TÀI-02"]
      ],
      viSao: ["Thái Âm hay đi kèm lo lắng, nên có tiền rồi bạn vẫn có thể lo về tiền.", "TA-09"],
      nen: [["Khi lo về tiền, hãy dừng lại trước khi quyết định, vì đó là lúc dễ bị người khác dẫn dắt.", "TA-11"]]
    },
    "Thiên Lương": {
      kq: [
        ["Tính chất công việc kiếm tiền của bạn là giải quyết vấn đề cho người khác, cho tập thể.", "TL-09, TL-20"],
        ["Bạn xài tiền có tính toán, tiết chế.", "TL-09"]
      ],
      nen: [["Giữ một nguồn thu có trụ cột rõ, tránh dàn trải.", "NH-05"]]
    },
    "Cự Môn": {
      kq: [
        ["Bạn hay lấy tiền mình cho hoặc giúp người khác, rồi không biết mình có bị lừa không. Người xưa gọi là tiền bạc mờ ám, nhưng thực tế là vậy.", "CM-30"],
        ["Khi một mình ở cung này, bạn có thể có nguồn tiền ngầm.", "TÀI-02"]
      ],
      nen: [["Trước khi giúp tiền, hãy hỏi rõ và ghi lại.", "CM-30"]]
    },
    "Thái Dương": {
      kq: [
        ["Bạn phải cho đi trước, thu về sau, không phải kiểu việc nhẹ lương cao. Ở đây bạn thường chỉ có niềm tin mình sẽ làm được, chưa biết bằng cách nào, nên khá căng thẳng.", "TDG-46"],
        ["Bạn cầu tiến về tài chính: không chỉ đi làm lấy lương mà còn học thêm kỹ năng. Lợi thế thường đến từ danh.", "TDG-04, TDG-24"],
        ["Bạn có xu hướng xài hết tiền, và kiếm tiền theo từng khoản lớn.", "TL-09, TÀI-01"]
      ],
      nen: [["Chừa lại một khoản trước khi tiêu, vì bạn dễ xài hết.", "TL-09"]]
    }
  };

  // Hai sao cùng hành ở cung Tài (TÀI-02).
  var CAP_TAI = {
    "Thái Âm+Thiên Đồng": ["Hai sao Thủy ở cung Tài: bạn tiêu tùy hứng và khó giữ, dù Thái Âm một mình thì giữ được. Nguồn lực của bạn là trực giác.", "TÀI-02, TH4-06"],
    "Cự Môn+Thiên Đồng": ["Hai sao Thủy ở cung Tài: chuyện tiền khá khó, khó giữ hơn khi Cự Môn đứng một mình.", "TÀI-02"],
    "Thất Sát+Vũ Khúc": ["Hai sao Kim ở cung Tài: bạn biết kiếm tiền nhưng quyết định hấp tấp, cố chấp nên dễ hao hụt.", "TÀI-02"]
  };

  var SAO_PHU = [
    { sao: "Thái Âm", gap: ["Địa Không", "Địa Kiếp"], t: ["Thái Âm gặp {gap}: bạn vẫn có tiền, nhưng tiền dễ đi hết. Người xưa gọi là tán tài.", "TA-18"] },
    { sao: "Thái Âm", ham: true, gap: ["Tuần", "Triệt"], t: ["Thái Âm hãm gặp {gap} lại là điều tốt: giúp giảm bất an và giảm những lần bị dẫn dụ, lừa gạt.", "TA-16"] },
    { sao: "Thiên Đồng", ham: true, gap: ["Địa Không", "Địa Kiếp"], t: ["Thiên Đồng hãm gặp {gap}: vào cộng đồng nhưng phải tự làm, khó được giúp. Điều này chưa chắc xấu, vì nó buộc bạn tự xắn tay.", "TD-06"] },
    { sao: "Thiên Đồng", gap: ["Địa Không"], t: ["Thiên Đồng gặp Địa Không: cách xài tiền tùy hứng, thương ai là xài, dễ mất cân đối, nhưng cũng có những khoản tiền bất ngờ.", "TD-14"] },
    { sao: "Thiên Cơ", gap: ["Đà La"], t: ["Thiên Cơ gặp Đà La: tính toán tiền bạc không như dự tính, doanh thu hay bị trễ.", "TÀI-03"] },
    { sao: "Thiên Phủ", gap: ["Địa Không", "Thiên Không", "Tuần", "Triệt"], t: ["Thiên Phủ gặp {gap}: không có nghĩa là không có tiền. Đó là cảm giác không giữ được, và cần cẩn thận với việc bỏ tiền trước, bán chịu.", "TP-13"] },
    { sao: "Liêm Trinh", gap: ["Linh Tinh", "Hỏa Tinh", "Địa Không", "Địa Kiếp"], t: ["Liêm Trinh gặp {gap}: màu Hỏa ở cung Tài đậm lên, chuyện tiền dễ có vấn đề, nên đi chậm và tính kỹ.", "TÀI-02"] },
    { sao: "Thái Dương", gap: ["Linh Tinh", "Hỏa Tinh", "Địa Không", "Địa Kiếp"], t: ["Thái Dương gặp {gap}: màu Hỏa ở cung Tài đậm lên, chuyện tiền dễ có vấn đề, nên đi chậm và tính kỹ.", "TÀI-02"] }
  ];

  var CHI = {
    "Dần": ["Cung Tài ở Dần, nhóm Tứ Sinh: tiền nhảy lên xuống, ra vào liên tục, nhưng bạn có tham vọng đi lên đều mỗi ngày một chút.", "ĐC-NHÓM-01, BQ-01"],
    "Thân": ["Cung Tài ở Thân, nhóm Tứ Sinh: tiền nhảy lên xuống, ra vào liên tục.", "ĐC-NHÓM-01"],
    "Tỵ": ["Cung Tài ở Tỵ, nhóm Tứ Sinh: tiền nhảy lên xuống, ra vào liên tục.", "ĐC-NHÓM-01"],
    "Hợi": ["Cung Tài ở Hợi, nhóm Tứ Sinh: tiền nhảy lên xuống, ra vào liên tục.", "ĐC-NHÓM-01"],
    "Tý": ["Cung Tài ở Tý: bạn xài tiền theo ý thích, tiền ra vào liên tục, và có một giai đoạn khổ tận cam lai.", "ĐC-07, LV-05"],
    "Ngọ": ["Cung Tài ở Ngọ: bạn dùng tiền để thể hiện, có lúc như đốt tiền, và có giai đoạn phải đứng ra chịu cho người khác rồi mới thu về.", "ĐC-07, LV-05"],
    "Mão": ["Cung Tài ở Mão, nhóm Tứ Chính: bạn muốn khẳng định giá trị bản thân qua chuyện này.", "ĐC-NHÓM-01"],
    "Dậu": ["Cung Tài ở Dậu, nhóm Tứ Chính: bạn muốn khẳng định giá trị bản thân, và khi nói chuyện tiền với bạn, người khác cần khéo.", "ĐC-NHÓM-01, GT-01"]
  };

  var HOA = {
    "Hóa Lộc": ["Hóa Lộc ở cung Tài: nhìn đâu cũng thấy cơ hội, thích kiếm tiền, nhưng tiền vào nhiều và ra cũng nhiều. Hóa Lộc không hẳn là giàu.", "TH4-04, TH4-08"],
    "Hóa Quyền": ["Hóa Quyền ở cung Tài: bạn dụng tâm kiếm tiền nhiều và có xu hướng cậy vào tiền, nghĩ tiền giải quyết được mọi việc.", "TH4-07"],
    "Hóa Kỵ": ["Hóa Kỵ ở cung Tài: không phải bỏ tiền. Bạn có cách kiếm và giỏi kiếm, nhưng lúc nào cũng lo. Bạn hay xài tiền cho người khác rồi xót, nên bị hiểu nhầm là keo.", "TH4-05"]
  };
  var SONG_LOC = ["Có cả Hóa Lộc và Lộc Tồn trong cung: Lộc Tồn muốn chậm mà chắc, Hóa Lộc muốn nhanh, nên bạn nghĩ về tiền rất nhiều mà khó kiên nhẫn.", "TH4-10"];

  var PHU = {
    "Địa Không": ["Địa Không ở cung Tài: bạn dễ sợ không có tiền, đang tích được thì có thể bốc hơi. Kiếm tiền khá cực nhưng vẫn kiếm được, và sau vài lần mất mát bạn bớt chấp vào tiền.", "ST-03, LV-05, KK-10"],
    "Địa Kiếp": ["Địa Kiếp ở cung Tài: bạn dễ khó chịu, cay chuyện tiền. Mất tiền thường vì ẩu, nên cần rất cẩn thận trong quá trình. Kiếm tiền khá cực nhưng vẫn kiếm được.", "LV-05, KK-06, KK-10"],
    "Lộc Tồn": ["Lộc Tồn ở cung Tài: bạn giữ tiền, tích lũy chậm mà chắc, tích kiến thức lâu rồi mới thành sản phẩm.", "VS-05, PT-CHUNG-06"],
    "Bác Sĩ": ["Bác Sĩ ở cung Tài: qua việc học kiếm tiền, bạn hiểu ra những tổn thương mình đã gặp.", "KĐ-04"],
    "Đẩu Quân": ["Đẩu Quân ở cung Tài: hợp việc giữ tiền, thủ quỹ, kế toán, kiểm toán.", "BT-08"],
    "Thiên Thọ": ["Thiên Thọ ở cung Tài: bạn được nhẹ phần kiếm tiền, được người khác lo giúp.", "BT-13"],
    "Thiên Giải": ["Thiên Giải ở cung Tài: có lúc hao một khoản lớn, nhưng đó cũng là dùng tiền để giải quyết vấn đề.", "ST-01"],
    "Địa Giải": ["Địa Giải ở cung Tài: có lúc hao một khoản lớn, nhưng đó cũng là dùng tiền để giải quyết vấn đề.", "ST-01"],
    "Thiên Quý": ["Thiên Quý ở cung Tài: người xưa quan niệm là dễ kiếm tiền, vì hay giúp người và hay được giúp.", "TDG-04"]
  };
  var TS = {
    "Trường Sinh": ["Trường Sinh ở cung Tài: nguồn tiền dồi dào theo kiểu đều đặn, không phải một lần nhiều, và hồi phục nhanh.", "TS-05"],
    "Quan Đới": ["Quan Đới ở cung Tài: bạn hay lo về tiền và không thích bị người khác phán xét chuyện này.", "TS-05"],
    "Lâm Quan": ["Lâm Quan ở cung Tài: bạn dùng tiền để thể hiện và giỏi kiếm.", "TS-05"],
    "Đế Vượng": ["Đế Vượng ở cung Tài: bạn tự tin rằng tiền giải quyết được, và cậy vào điều đó khi có chuyện.", "TS-05"],
    "Suy": ["Suy ở cung Tài: bạn có cảm giác đã từng tốt, nay không còn, nên muốn giữ tiền và có lúc cố quá sức để cứu vãn. Cũng từ đó tiềm năng của bạn lộ ra.", "TS-05"],
    "Bệnh": ["Vòng Trường Sinh ở cung Tài cho thấy bạn hay thấy nguồn lực không dồi dào, nên muốn xài cho đáng, mua món đáng tiền.", "TS-05"],
    "Mộ": ["Mộ ở cung Tài: bạn không chấp nhất mà hiểu rất sâu cách tiền vận hành, và không thích bị tọc mạch.", "TS-05"],
    "Tuyệt": ["Tuyệt ở cung Tài: ít cơ hội nhưng cơ hội nào cũng tốt.", "TS-05"]
  };
  var TRIET = ["Có Triệt ở cung Tài: không phải không kiếm ra tiền. Có lúc một khoản vào rồi đi rất nhanh, và có khi bạn bỏ qua cả chuyện tiền.", "MÃ-04, TT-01"];
  var TUAN = ["Có Tuần ở cung Tài: bạn hay nghĩ đến tiền.", "TT-01"];
  var SANG_GAP = ["Sao đang sáng mà gặp {tt} thì dễ bất ổn, không phải mất sao: tính chất của sao vẫn còn, chỉ khó phát huy đều.", "TD-10, TẮC-01"];
  var HAM_CAU = ["Chính tinh ở thế hãm: không mất năng lực, chỉ kém ổn định, lúc có lúc không. Các quyết định về tiền nên cân nhắc nhiều lần.", "TD-10, HÃM-02"];
  var GIAP_KK = ["Cung Tài bị {sao} giáp: kiếm tiền có thể dễ, nhưng hay gặp chuyện bất ngờ, nên lưu ý an toàn và chuẩn bị khoản dự phòng.", "KK-10"];

  var VCD = {
    la: ["Cung Tài Bạch không có chính tinh. Đây không phải là khó kiếm tiền, cũng không phải cung yếu.", "VCD-TÀI"],
    ketQua: [
      ["Cách kiếm tiền và cách xài của bạn không cố định, không giữ một cách lâu, cũng không giữ tiền trên tay lâu.", "VCD-TÀI"],
      ["Nhiều tiền thì xài nhiều, ít tiền thì xài ít, và có lúc bạn không nghĩ gì đến chuyện kiếm tiền.", "VCD-TÀI"],
      ["Bạn linh hoạt thể hiện bản thân theo ngữ cảnh. Trong mắt người bạn đời, bạn khó nắm bắt và hay thay đổi.", "VCD-TÀI"]
    ],
    viSao: ["Cung này không có chính tinh nên phải đọc thêm cung đối diện và hai cung giáp. Sao ở cung đối diện cho biết cách bạn tiêu và quản lý tiền, không phải cách bạn kiếm tiền.", "VCD-08, HUYNH-01"],
    nenLam: [["Có một quy tắc đơn giản để giữ lại một phần tiền, vì bạn không tự nhiên giữ lâu.", "VCD-02, VCD-TÀI"]],
    doc: "Nên đọc thêm: {ds}.",
    docMa: "VCD-08, HUYNH-01"
  };

  function noi(ds) { return ds.length < 2 ? ds.join("") : ds.slice(0, -1).join(", ") + " và " + ds[ds.length - 1]; }
  function them(ds, x) { if (x && !ds.some(function (y) { return y[0] === x[0]; })) ds.push(x); }

  TV.luanTai = function (la) {
    var M = TV.LUAN_MENH_DATA, iT = 0;
    la.cung.forEach(function (x, k) { if (x.ten === "Tài Bạch") iT = k; });
    var c = la.cung[iT], tenPhu = c.phu.map(function (s) { return s.ten; });
    var tenCo = tenPhu.concat(c.tuan ? ["Tuần"] : [], c.triet ? ["Triệt"] : []);
    var d = { la: CHUNG.la, chi: c.chi, sao: c.sao.map(function (s) { return { ten: s.ten, doSang: s.doSang }; }), ketQua: [], viSao: [CHUNG.viSao], nenLam: [], ghi: [], nangCao: [], ghiDau: [], tam: false };
    if (c.laThan) d.ghiDau.push(CHUNG.thanCu);

    if (c.sao.length) {
      var hai = c.sao.length === 2, k = hai ? M.khoaCap(c.sao[0].ten, c.sao[1].ten) : "";
      c.sao.forEach(function (s) {
        var r = SAO[s.ten];
        r.kq.forEach(function (x) {
          // Câu "khi một mình" không dùng cho lá có hai sao, hoặc khi Không Kiếp làm tiền dễ đi (TA-18).
          if ((hai || tenPhu.indexOf("Địa Không") >= 0 || tenPhu.indexOf("Địa Kiếp") >= 0) && x[0].indexOf("một mình") >= 0) return;
          them(d.ketQua, x);
        });
        r.nen.forEach(function (x) { them(d.nenLam, x); });
        if (r.viSao) d.viSao.push(r.viSao);
        if (r.tam) d.tam = true;
      });
      them(d.nenLam, CHUNG.nen);
      if (hai) {
        var cap = M.CAP[k];
        d.cap = cap ? cap.ten : "";
        if (CAP_TAI[k]) them(d.ghi, CAP_TAI[k]);
        else them(d.ghi, [CHUNG.capThieu[0].replace("{cap}", d.cap), CHUNG.capThieu[1]]);
      }
      SAO_PHU.forEach(function (p) {
        var s = c.sao.filter(function (x) { return x.ten === p.sao; })[0];
        if (!s || (p.ham && s.doSang !== "H")) return;
        var trung = p.gap.filter(function (x) { return tenCo.indexOf(x) >= 0; });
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
      d.doc = [[VCD.doc.replace("{ds}", [la.cung[(iT + 6) % 12], la.cung[(iT + 11) % 12], la.cung[(iT + 1) % 12]].map(M.moTaCung).join("; ")), VCD.docMa]];
    }

    them(d.ghi, CHI[c.chi]);
    Object.keys(HOA).forEach(function (h) { if (tenPhu.indexOf(h) >= 0) them(d.ghi, HOA[h]); });
    if (tenPhu.indexOf("Hóa Lộc") >= 0 && tenPhu.indexOf("Lộc Tồn") >= 0) them(d.ghi, SONG_LOC);
    var daLuan = [];
    Object.keys(PHU).forEach(function (p) { if (tenPhu.indexOf(p) >= 0) { them(d.ghi, PHU[p]); daLuan.push(p); } });
    if (c.triet) them(d.ghi, TRIET);
    if (c.tuan) them(d.ghi, TUAN);
    var kk = ["Địa Không", "Địa Kiếp"];
    if (!kk.some(function (x) { return tenPhu.indexOf(x) >= 0; })) {
      var giap = kk.filter(function (x) {
        return la.cung[(iT + 11) % 12].phu.concat(la.cung[(iT + 1) % 12].phu).some(function (s) { return s.ten === x; });
      });
      if (giap.length === 2) them(d.ghi, [GIAP_KK[0].replace("{sao}", noi(giap)), GIAP_KK[1]]);
    }
    if (TS[c.truongSinh]) them(d.ghi, TS[c.truongSinh]);

    var chuaCo = tenPhu.filter(function (x) { return daLuan.indexOf(x) < 0 && !HOA[x]; });
    if (chuaCo.length) d.nangCao.push([CHUNG.chuaCo.replace("{ds}", noi(chuaCo)), "B14"]);
    return d;
  };

  TV.LUAN_TAI_DATA = { CHUNG: CHUNG, SAO: SAO, CAP_TAI: CAP_TAI, SAO_PHU: SAO_PHU, CHI: CHI, HOA: HOA, SONG_LOC: SONG_LOC, PHU: PHU, TS: TS, TRIET: TRIET, TUAN: TUAN, SANG_GAP: SANG_GAP, HAM_CAU: HAM_CAU, GIAP_KK: GIAP_KK, VCD: VCD };
})();
