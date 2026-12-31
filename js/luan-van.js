/* Luận vận hạn theo năm xem: đại vận, tiểu vận, lưu niên, nguyệt hạn; sao lưu ở Nâng cao.
   Nguồn chính: 24-van-han.md. Không dùng phi hóa, xoay cung (chốt B2), không luận tuổi thọ, không phán sự việc.
   Theo VH-24: chia theo tầng, không dồn cảnh báo, mỗi điều cần để ý đều kèm cách chuẩn bị.
   Quy ước như luan-menh.js: mỗi câu là [lời, mã]; SUY = [Mình suy ra], chờ Sang duyệt.
   Phụ thuộc: ansao.js, vanhan.js, luan-menh.js, luan-tonghop.js. */
(function () {
  "use strict";
  var TV = window.TV = window.TV || {};
  var T = TV.THIEN_DIA_NHAN;
  var dien = T.dien, noi = T.noi;
  function m12(x) { return ((x % 12) + 12) % 12; }

  var MO = [
    ["Vận hạn có bốn tầng. Đại vận là nền của mười năm, cho biết diễn biến và kết cục của cả giai đoạn. Tiểu vận cho biết năm đó xoay quanh chuyện gì, tức là diễn biến. Lưu niên là kết quả chốt của năm, nên xem khi cần ra quyết định quan trọng. Nguyệt hạn đi xuống từng tháng.", "VH-01, VH-02, VH-04, VH-05, B2-48"],
    ["Trong một vận, việc thuộc nhóm sao Bắc Đẩu (Tử Vi, Vũ Khúc, Liêm Trinh, Tham Lang, Cự Môn, Phá Quân, Thái Âm) thường đến trước, việc thuộc các chính tinh còn lại đến sau. Sát tinh thường ứng trước, cát tinh sau. Hóa Kỵ thường đến trước, rồi mới tới Hóa Lộc, Hóa Quyền, Hóa Khoa. Vì vậy giai đoạn đầu khó hơn chưa có nghĩa là cả vận xấu.", "B2-44, NĐ-01"],
    ["Sự việc chưa chắc diễn ra đúng như đã đọc. Phần này để bạn hiểu cơ chế và chuẩn bị, không phải để lo trước.", "VH-24"]
  ];
  var TOM = "Năm {nam}, bạn {tuoi} tuổi âm. Mười năm này đi qua cung {dv}. Năm nay xoay quanh cung {tv}, và kết quả của năm xem ở cung {ln}.";
  var TOM_CHUA = "Năm {nam}, bạn {tuoi} tuổi âm, chưa tới mốc đại vận đầu tiên ({moc} tuổi). Năm nay xoay quanh cung {tv}.";

  /* Thiên thời của giai đoạn: cách quản trị cuộc sống, không phải may rủi (VH-08). */
  var THIEN_THOI = [
    {
      ten: "Thái Tuế, Quan Phù, Bạch Hổ",
      loi: ["Đây là thế chỉnh đốn: làm cho đúng vị trí, làm đúng thì được nhận, làm sai thì chịu. Bạn dễ được tin tưởng và ủng hộ, thành tựu có được thấy xứng đáng, nhưng thường phải cực và trầy trật.", "VH-08, TDN-02"],
      nen: ["Lấy uy tín làm chiến lược: nói được làm được, giữ giấy tờ và cam kết rõ ràng.", "VH-08, TDN-07"]
    },
    {
      ten: "Thiếu Dương, Tử Phù, Phúc Đức",
      loi: ["Đây là thế tìm hiểu biết và dĩ hòa vi quý. Mọi việc thuận hơn bình thường, dễ được quý mến, nhiều cơ hội học hỏi.", "VH-08"],
      nen: ["Đừng lấn. Chọn việc vừa lợi mình vừa lợi người. Khi bắt đầu tự cho mình đúng và tính phần hơn, mọi thứ dễ trật nhịp.", "VH-08"]
    },
    {
      ten: "Tang Môn, Tuế Phá, Điếu Khách",
      loi: ["Đây là thế khởi sự giữa sự phản đối, biến động và khá cực. Một phần do thời, một phần do cách mình nói ra. Bù lại, bạn thấy được nơi đang đi xuống cần mình kéo lên, và chịu làm việc khó không ai làm.", "VH-08"],
      nen: ["Chuẩn bị nghị lực và kiên nhẫn: sản phẩm hay ý tưởng có thể chưa gặp thị trường ngay. Hãy để ý cách nói, và dồn sức vào điều mình thay đổi được.", "VH-08, TDN-05"]
    },
    {
      ten: "Thiếu Âm, Long Đức, Trực Phù",
      loi: ["Đây là thế bình an, ít ganh đua, dễ chịu và dễ kết nối.", "VH-08"],
      nen: ["Chiến lược hợp là cho thêm giá trị: tặng thêm, làm thêm phần người ta không ngờ tới. Đừng im lặng ôm phần thiệt.", "VH-08, TDN-11"]
    }
  ];
  var KHONG_NHOM_XAU = ["Nhóm nào cũng có lợi thế và vấn đề riêng, không nhóm nào là không làm được gì.", "VH-08"];

  /* Tính chất của chính tinh khi vào vận. Sao chưa có bài riêng thì ghi chưa có. */
  var VAN_SAO = {
    "Tử Vi": { chua: true },
    "Thiên Phủ": {
      dong: [["Làm ăn dễ có uy tín: người ta tin mà giao trách nhiệm, việc hậu cần và thương lượng. Coi chừng ôm việc của người khác tới mức thấy bất công.", "NH-06"]],
      tuan: ["Có Tuần: dễ ôm quá nhiều đến mức đơ lại. Có Triệt: dễ nhận trách nhiệm vượt ngoài quyền hạn. Hãy làm rõ phần việc của mình trước khi nhận.", "VH-20"],
      kk: ["Gặp Địa Không, Địa Kiếp: tiền dễ hao vào phần vỏ như mặt bằng, cơ sở vật chất. Hãy tính kỹ trước khi đầu tư lớn cho phần này.", "VH-13"]
    },
    "Thiên Tướng": {
      dong: [
        ["Đây là giai đoạn có cơ hội thể hiện: cách nói, cách xuất hiện tạo ấn tượng, dễ có uy tín và được giao vai trò.", "TT-12"],
        ["Chuyện tình cảm và các lời hứa, đính ước cũng dễ nổi lên trong giai đoạn này.", "TT-12"]
      ],
      tuan: ["Có Tuần, Triệt: dễ nhận vai trò rồi không làm tiếp vì quá mệt hoặc thiếu nguồn lực. Hãy cân sức trước khi hứa.", "TT-12"],
      kk: ["Gặp Địa Không, Địa Kiếp: tiền dễ hao vào phần vỏ như quảng cáo, thương hiệu. Hãy tính kỹ trước khi đầu tư lớn cho phần này.", "VH-13"]
    },
    "Liêm Trinh": {
      dong: [
        ["Dễ gặp chuyện phải đem nội quy, quy định ra nói chuyện, nên hãy nắm rõ nguyên tắc và làm minh bạch.", "LT-13, VH-23"],
        ["Quan hệ mở rộng: bạn chủ động tìm mối, và nhiều người tìm tới nhờ giới thiệu, thúc đẩy giấy tờ.", "LT-13"],
        ["Bạn siêng hơn bình thường, lịch rất dày và có áp lực ngầm. Nên kiểm tra sức khỏe và lưu ý an toàn khi đi lại.", "LT-13"]
      ]
    },
    "Vũ Khúc": {
      dong: [
        ["Đây là giai đoạn bước ngoặt: cơ hội hoặc sự cố đến bất ngờ, buộc phải đối diện và quyết định. Khá căng, và nếu thụ động thì dễ bị tình thế cuốn đi.", "VK-12"],
        ["Dòng tiền xoay nhanh. Hãy tìm hiểu cách dùng tiền từ trước, và cắt bớt chỗ hao hụt thay vì để nó trôi.", "VK-12"],
        ["Nhiều việc cần giải quyết, và cách của sao này thường là cắt giảm, bỏ bớt, kể cả những mối làm chung không còn hợp.", "VK-12"]
      ],
      sang: [["Sao sáng: dễ lập được công trạng nếu bạn chủ động.", "VK-12"]]
    },
    "Thất Sát": {
      dong: [
        ["Bạn rất chịu làm: kế hoạch ấp ủ lâu sẽ được đem ra thực thi.", "TS-11"],
        ["Có tượng cắt bỏ, nên dễ có thay đổi trong công việc. Được và mất đi cùng nhau: có thứ kết thúc thì cũng có khoảng trống cho cơ hội mới.", "TS-11"]
      ],
      sang: [["Sao sáng: càng thuận cho việc thực thi.", "TS-11"]],
      ham: [["Sao hãm: chuyện cắt bỏ dễ thấy rõ hơn, nên hãy chuẩn bị phương án dự phòng.", "TS-11"]]
    },
    "Phá Quân": {
      dong: [
        ["Đây là giai đoạn thay đổi lớn mà bạn chủ động: bất mãn đến mức không chịu nổi, hoặc rơi vào bí bách, rồi tự tạo cải cách.", "PQ-03"],
        ["Đồ đạc và sức lực đều dễ hao. Khi đang nhiệt tình, hãy nhớ giữ sức, đừng dùng hết công suất.", "PQ-03"],
        ["Về tình cảm, nên học giao tiếp và kiên nhẫn: lúc bất mãn dễ làm điều để lại hối tiếc.", "PQ-03"]
      ]
    },
    "Tham Lang": {
      dong: [["Thay đổi thường bắt đầu từ việc học điều mới, tham gia nhiều hơn, tò mò và nảy sinh khao khát.", "NH-08"]],
      tam: true
    },
    "Thiên Cơ": {
      dong: [
        ["Nhiều cơ hội, nên hãy để ý tâm lý sợ bỏ lỡ và biết chọn, đừng vội.", "TC-11"],
        ["Dễ kết thúc một tình trạng cũ: đang xấu thì khép lại cái xấu, đang tốt thì cái tốt đổi dạng.", "TC-11"],
        ["Nghĩ nhiều nên dễ mệt. Hãy nghỉ ngơi đều và nên kiểm tra sức khỏe khi thấy bất thường.", "TC-11"]
      ]
    },
    "Thiên Đồng": { chua: true },
    "Thái Âm": {
      dong: [["Bạn dễ tin và dễ bị dẫn dắt khi cảm xúc chưa ổn. Quyết định lớn nên để qua vài ngày, và hỏi thêm một người ngoài cuộc.", "TA-11"]],
      satNang: ["Có Đà La, Kình Dương đi cùng: nên kiểm tra sức khỏe định kỳ.", "TA-04"]
    },
    "Thiên Lương": {
      dong: [],
      dep: [["Ít sát tinh: giai đoạn êm đềm, mọi thứ giữ được bình ổn, đôi khi hơi bão hòa.", "TL-10"]],
      sangDep: [["Sao sáng: vấn đề thường được giải quyết trước khi thành chuyện lớn.", "TL-10"]],
      hamSat: [["Sao hãm lại có sát tinh: khó hòa hợp với xung quanh, tâm lý chưa an định, hay tính toán. Nếu đang quản lý người khác, hãy giữ rõ phần quyền của mình.", "TL-10"]]
    },
    "Cự Môn": {
      dong: [
        ["Sẽ có việc đòi hỏi bạn thay đổi nhận thức để vượt qua. Đây là cánh cửa phải bước qua, không phải đường cụt.", "CM-04"],
        ["Có thể rời nơi quen thuộc để lập nghiệp, hoặc có một lần từ biệt trong giai đoạn này.", "CM-08"]
      ]
    },
    "Thái Dương": {
      dong: [["Coi chừng làm mọi thứ để người khác nhìn mà quên chăm đời sống của mình.", "TDG-36"]],
      sang: [["Sao sáng: giai đoạn này dễ có danh phận, và cái giá đi kèm thường là sức lực.", "TDG-36"]]
    }
  };
  var SAO_CHUA = "Phần riêng về vận của {sao} chưa có trong bài giảng. Tạm hiểu theo tính chất của sao: {tuKhoa}.";
  var THAM_TAM = ["Phần vận của Tham Lang hiện gom từ ghi chú rải rác, bài chuyên về sao này chưa có trong bài giảng.", "NH-08"];
  var LO_XAU_TRUOC = ["Khi mới bước vào vận của một chính tinh, thời gian đầu thường lộ tính chưa cân bằng trước, qua va chạm rồi mới điều hòa. Thấy mình khác đi thì đừng vội lo.", "VH-06"];
  var VCD_MUON = "Cung này vô chính diệu, nên tạm đọc theo cung đối diện: {sao}.";
  var VCD_MUON_MA = "VCD-08";

  var GHI = {
    tuanTriet: ["Có {tt} ở cung vận: tham vọng lớn dễ bị chặt ngang, đổi lại độ va đập cũng giảm.", "ĐL-04"],
    trietBatThuong: ["Triệt làm khía cạnh này hoạt động thất thường: có lúc dồn dập rồi hụt, nên phân bổ sức và tiền cho đều.", "MÃ-04"],
    sat: ["Có {sat} ở cung vận: dễ có lo lắng hoặc sự cố trong quá trình làm. Hãy chừa thời gian dự phòng.", "VH-23"],
    khongKiep: ["Có {sao}: cơ hội tốt chỉ thật sự tốt khi kiểm kỹ. Đọc kỹ giấy tờ, tìm hiểu người giới thiệu, đừng vội tin lời hứa lớn.", "VH-23"],
    nhieuSat: ["Cung vận có từ ba sát tinh trở lên: nhiều va chạm nhưng cũng trưởng thành nhanh. Hãy giữ một nền ổn định về sức khỏe và tiền bạc.", "VH-03, ST-08"]
  };

  /* Năm xoay quanh chuyện gì (VH-04). */
  var TIEU_VAN = {
    "Mệnh": ["Năm này xoay quanh chính bạn: cách bạn nhìn mình và hướng đi của mình.", "VH-04"],
    "Phụ Mẫu": ["Năm này xoay quanh cha mẹ, trưởng bối và cấp trên.", "VH-04"],
    "Phúc Đức": ["Năm này xoay quanh đời sống tinh thần, họ hàng và điều bạn thấy nhẹ lòng.", "VH-04"],
    "Điền Trạch": ["Năm này xoay quanh chuyện nhà cửa, nơi ở.", "VH-04"],
    "Quan Lộc": ["Năm này xoay quanh công việc và vai trò của bạn.", "VH-04"],
    "Nô Bộc": ["Năm này xoay quanh bạn bè, đồng nghiệp và những người cùng làm.", "VH-04"],
    "Thiên Di": ["Năm này xoay quanh việc ra ngoài, môi trường mới và cách người ngoài nhìn bạn.", "VH-04"],
    "Tật Ách": ["Năm này xoay quanh nội tâm, cơ thể và ngoại hình. Điều này không có nghĩa là cả năm không khỏe.", "VH-04"],
    "Tài Bạch": ["Năm này xoay quanh tiền bạc.", "VH-04"],
    "Tử Tức": ["Năm này xoay quanh con cái, học trò, nhân sự và những gì bạn đang nuôi lớn.", "VH-04"],
    "Phu Thê": ["Năm này xoay quanh người gắn bó với bạn. Nếu chưa có ai, nó chỉ về tương lai sự nghiệp và vai trò của bạn trong cuộc sống.", "VH-04"],
    "Huynh Đệ": ["Năm này xoay quanh anh em, người kề cận và những người cùng góp sức.", "VH-04"]
  };

  var LUU_NIEN = {
    ketQua: ["Khi cần quyết định việc quan trọng trong năm, hãy xem ở cung {cung}.", "VH-02"],
    dep: ["Đại vận này khá đẹp, nên nếu năm nay có chuyện khó thì cũng bớt nặng đi nhiều.", "VH-03"],
    vua: ["Đại vận này ở mức vừa: kết quả của năm phụ thuộc nhiều vào việc bạn chọn làm.", "VH-03"],
    nang: ["Đại vận này không dễ, vì sao trong cung hãm lại gặp sát tinh, hoặc có nhiều sát tinh. Chuyện không thuận trong năm vì vậy dễ thấy rõ hơn. Hãy chừa khoảng dự phòng về sức, tiền và thời gian.", "VH-03"],
    manh: ["Mệnh hoặc Thân của bạn có sao mạnh: vẫn có thể gặp sự cố, nhưng thường không quá nặng.", "VH-03"],
    nhieuSat: ["Cung lưu niên có nhiều sát tinh, nhưng điều đó chưa chắc xấu: còn tùy đại vận và Mệnh, Thân.", "VH-03"],
    thuTu: ["Thứ tự ưu tiên khi các tầng khác nhau: quyết định thì xem lưu niên, còn mức nặng nhẹ xem đại vận và Mệnh, Thân.", "VH-03"]
  };
  var TRUNG = {
    mo: ["Năm nay có hai tầng vận rơi cùng một cung ({ds}): đây là năm để lại dấu ấn, từ đó trở đi thay đổi nhiều.", "VH-07"],
    nghiem: ["Năm như vậy cũng dùng để kiểm chứng lá số: hãy ghi lại chuyện xảy ra theo từng tháng. Sự việc thường đúng tính chất cung của tháng đó.", "VH-07"],
    ds: "Trong đại vận này, các năm có hai tầng trùng cung: {ds}.",
    dsMa: "VH-07"
  };
  var TK_VAN = "Mười năm này đi qua cung {cung}, nơi có {tt}. Tuần Triệt đứng yên chứ không có bản lưu, nhưng có cách xem cho rằng khi vận đi vào cung có sao này thì cả mười năm như Mệnh gặp {tt}: Tuần làm chuyện hay lặp lại và ít lan ra, Triệt làm việc lúc có lúc không.";
  var NGUYET = {
    mo: ["Cung tiểu vận là tháng 1 âm lịch, rồi đếm thuận theo chiều kim đồng hồ. Tháng được sao hợp thì dễ ăn dễ ở; tháng bị sao khắc thì khó thoải mái hơn với người xung quanh và với chính mình. Muốn xem từng ngày: ngày mùng 1 nằm ở cung của tháng đó, rồi mỗi ngày đếm thuận một cung, nên ngày 13 và 25 trở lại đúng cung ấy. Muốn xem từng giờ: giờ Tý nằm ở cung của ngày đó, rồi đếm thuận.", "VH-05, VH-11, B1-14"],
    nhan: { hoa: "Dễ chịu", khac: "Cần nhẹ nhàng", tron: "Vừa thuận vừa vướng", thuong: "Bình thường", vcd: "Tùy người gặp" }
  };

  /* Sao lưu năm: Nâng cao. */
  var LUU = {
    mo: ["Sao lưu chỉ báo khía cạnh nào có chuyện cần quan tâm. Mức độ thật tùy sao ở cung đó và việc bạn đang làm trong năm.", "VH-15"],
    thaiTue: ["Lưu Thái Tuế ở {cung}: bạn dễ để ý chuyện ở {doi}, còn thay đổi thật nằm ở {cung}.", "VH-15"],
    tang: ["Lưu Tang Môn ở {cung}: có một điều kết thúc ở khía cạnh này, có thể chỉ là xong một dự án. Dễ buồn và lo xa hơn thường ngày.", "VH-15"],
    tangQuan: ["Lưu Tang Môn ở Quan Lộc: dễ có thay đổi công việc. Hãy cập nhật hồ sơ và kỹ năng từ sớm.", "VH-15, VH-23"],
    tangNo: ["Lưu Tang Môn ở Nô Bộc: dễ có người cùng làm rời đi hoặc đổi hướng. Hãy bàn giao việc rõ ràng.", "VH-15, VH-23"],
    ho: ["Lưu Bạch Hổ ở {cung}: dễ lớn tiếng. Khi nóng hãy chậm một nhịp rồi mới nói.", "VH-15"],
    hoThan: ["Lưu Bạch Hổ ở {cung}: nên kiểm tra sức khỏe và lưu ý an toàn trong năm.", "VH-15, HỔ-02"],
    khoc: ["Lưu Thiên Khốc vào {cung}: có chuyện làm bạn xúc động. Xấu hay không chưa chắc, có người khóc vì vui.", "VH-15"],
    hu: ["Lưu Thiên Hư ở {cung}: khía cạnh này dễ bứt bối, khó kiểm soát. Nên giữ kế hoạch đơn giản.", "VH-15"],
    kinhDa: ["{sao} vào {cung}: lưu ý an toàn, tránh vội vàng khi đi lại.", "VH-15"],
    khoiViet: ["{sao} vào {cung}: dễ được giúp, việc thi cử thuận hơn.", "VH-15"],
    kySuc: ["Lưu Hóa Kỵ ở {cung} ({sao}): sức khỏe dễ biến động. Hãy giữ nhịp sống đều và nên kiểm tra sức khỏe.", "VH-16"],
    kyTien: ["Lưu Hóa Kỵ ở {cung} ({sao}): dễ có thiệt hại về tiền. Hãy kiểm tra kỹ các khoản chi và thỏa thuận chung.", "VH-16"],
    kyPhuc: ["Lưu Hóa Kỵ ở Phúc Đức ({sao}): tinh thần chưa ổn dễ dẫn tới tính toán quá mức, chi không kiểm soát. Hãy tạm hoãn quyết định lớn khi đang căng.", "VH-16"],
    kyCung: ["Lưu Hóa Kỵ ở {cung} ({sao}): phần riêng cho cung này chưa có trong bài giảng.", "VH-16"]
  };
  var DAU_HIEU = {
    honSu: ["Tam hợp đại vận có Phượng Các, Giải Thần{them}: đây là dấu hiệu về cơ duyên gắn bó. Tổ hợp chỉ mang cơ duyên, tiến tới hay không là do bạn.", "VH-14, VH-23"],
    diXa: ["Vận {sao}{them}: có yếu tố đi xa, tha phương hoặc liên quan nước ngoài.", "VH-14"],
    danh: ["Vận {sao} có {phu}: dễ được biết đến qua văn chương, nghệ thuật.", "VH-14"],
    tam1: ["Có quan sát rằng năm 31 tuổi âm tinh thần hay biến động lớn, có thể đổi nhiều về ước mơ và nội tâm, dễ có việc ngoài tầm giải quyết. Đây cũng là dịp nhìn lại và củng cố gốc rễ. Lời khuyên là đừng ôm quá nhiều việc.", "VH-21"],
    tham: ["Nên tự theo dõi cung này qua thời gian để biết nó thật sự ứng gì với mình.", "VH-24"]
  };

  function tenVaSang(c) { return c.sao.map(function (s) { return s.ten + (s.doSang ? " " + s.doSang : ""); }); }
  function coPhu(c, ten) { return c.phu.some(function (p) { return p.ten === ten; }); }

  // Tính chất sao khi vào vận, xét kèm độ sáng, sát tinh, Tuần Triệt của cung đó.
  function loiSao(c) {
    var ra = [], kk = coPhu(c, "Địa Không") || coPhu(c, "Địa Kiếp"), S = TV.LUAN_MENH_DATA.SAO, n = T.soSat(c);
    c.sao.forEach(function (s) {
      var d = VAN_SAO[s.ten]; if (!d) return;
      if (d.chua) { ra.push([dien(SAO_CHUA, { sao: s.ten, tuKhoa: S[s.ten].tuKhoa }), "VH-08"]); return; }
      var sang = s.doSang === "M" || s.doSang === "V", ham = s.doSang === "H";
      (d.dong || []).forEach(function (x) { ra.push(x); });
      if (sang && d.sang) d.sang.forEach(function (x) { ra.push(x); });
      if (ham && d.ham) d.ham.forEach(function (x) { ra.push(x); });
      if (d.tam) ra.push(THAM_TAM);
      if (s.ten === "Thiên Lương") {
        if (ham && n) d.hamSat.forEach(function (x) { ra.push(x); });
        else if (n < 3) {
          d.dep.forEach(function (x) { ra.push(x); });
          if (sang) d.sangDep.forEach(function (x) { ra.push(x); });
        }
      }
      if (d.tuan && (c.tuan || c.triet)) ra.push(d.tuan);
      if (d.kk && kk) ra.push(d.kk);
      if (d.satNang && (coPhu(c, "Đà La") || coPhu(c, "Kình Dương"))) ra.push(d.satNang);
    });
    return ra;
  }
  function loiCungVan(la, i) {
    var c = la.cung[i], ra = [];
    if (c.sao.length) return loiSao(c);
    var doi = la.cung[m12(i + 6)];
    if (doi.sao.length) {
      ra.push([dien(VCD_MUON, { sao: noi(doi.sao.map(function (s) { return s.ten; })) }), VCD_MUON_MA]);
      return ra.concat(loiSao(doi));
    }
    return ra;
  }
  function ghiCungVan(c) {
    var ra = [], tt = [c.tuan ? "Tuần" : "", c.triet ? "Triệt" : ""].filter(Boolean);
    if (tt.length) ra.push([dien(GHI.tuanTriet[0], { tt: noi(tt) }), GHI.tuanTriet[1]]);
    if (c.triet) ra.push(GHI.trietBatThuong);
    var kk = ["Địa Không", "Địa Kiếp"].filter(function (t) { return coPhu(c, t); });
    if (coPhu(c, "Thiên Không")) kk.push("Thiên Không");
    if (kk.length) ra.push([dien(GHI.khongKiep[0], { sao: noi(kk) }), GHI.khongKiep[1]]);
    var sat = ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh"].filter(function (t) { return coPhu(c, t); });
    if (sat.length) ra.push([dien(GHI.sat[0], { sat: noi(sat) }), GHI.sat[1]]);
    if (T.soSat(c) >= 3) ra.push(GHI.nhieuSat);
    return ra;
  }
  function theCung(la, i) {
    var c = la.cung[i], h = la.banMenh.hanh, d = T.diaLoi(c, h), tx = T.tuyetXu(c, h);
    var dl = [["Cung " + c.chi + " hành " + d.hanh + ", bản mệnh của bạn hành " + h + ". " + d.cau[0], d.cau[1]]];
    if (tx) dl.push(tx);
    return {
      i: i, ten: c.ten, chi: c.chi, sao: tenVaSang(c), vcd: !c.sao.length,
      thienThoi: THIEN_THOI[T.nhomThaiTue(la.raw.chi, i)],
      diaLoi: dl, nhanHoa: T.nhanHoa(c, h).cau
    };
  }
  function mucDaiVan(c) {
    var n = T.soSat(c);
    if (n >= 3 || (c.sao.length && n && c.sao.every(function (s) { return s.doSang === "H"; }))) return "nang";
    if (T.saoManh(c)) return "dep";
    return "vua";
  }
  function nhanThang(c, h) {
    var q = T.nhanHoa(c, h).quan;
    if (!q.length) return "vcd";
    var xau = q.indexOf("khac") >= 0, tot = q.indexOf("sinh") >= 0 || q.indexOf("dong") >= 0;
    return xau && tot ? "tron" : xau ? "khac" : tot ? "hoa" : "thuong";
  }

  function thoiGianDaiVan(la, i) {
    var moc = la.cung[i].daiVan;
    return { tuTuoi: moc, denTuoi: moc + 9, tuNam: la.raw.namAm + moc - 1, denNam: la.raw.namAm + moc + 8 };
  }
  function namTrung(la, iDV) {
    var tg = thoiGianDaiVan(la, iDV), ds = [];
    for (var y = tg.tuNam; y <= tg.denNam; y++) {
      var v = TV.anVan(la.raw, y), t = [];
      if (v.luuNien === v.cungDaiVan) t.push("đại vận và lưu niên");
      if (v.cungTieuVan === v.cungDaiVan) t.push("đại vận và tiểu vận");
      if (v.luuNien === v.cungTieuVan) t.push("lưu niên và tiểu vận");
      if (v.luuNien === v.cungLuuThaiTue) t.push("Lưu Thái Tuế và lưu niên");
      if (t.length) ds.push(y + " (" + t.join(", ") + ")");
    }
    return ds;
  }

  function saoLuu(la, van, iDV) {
    var ra = [LUU.mo], s = van.sao, C = la.cung, iM = la.raw.menh, iT = -1;
    C.forEach(function (c, i) { if (c.laThan) iT = i; });
    var ten = function (i) { return C[i].ten; };
    var tt = s["L.Thái Tuế"];
    ra.push([dien(LUU.thaiTue[0], { cung: ten(tt), doi: ten(m12(tt + 6)) }), LUU.thaiTue[1]]);
    var tg = s["L.Tang Môn"];
    if (ten(tg) === "Quan Lộc") ra.push(LUU.tangQuan);
    else if (ten(tg) === "Nô Bộc") ra.push(LUU.tangNo);
    else ra.push([dien(LUU.tang[0], { cung: ten(tg) }), LUU.tang[1]]);
    var ho = s["L.Bạch Hổ"];
    if (ho === iM || ho === iT || ten(ho) === "Tật Ách") ra.push([dien(LUU.hoThan[0], { cung: ho === iT && ho !== iM ? "cung Thân" : ten(ho) }), LUU.hoThan[1]]);
    else ra.push([dien(LUU.ho[0], { cung: ten(ho) }), LUU.ho[1]]);
    var kh = s["L.Thiên Khốc"];
    if (kh === iM || kh === iDV) ra.push([dien(LUU.khoc[0], { cung: kh === iM ? ten(iM) : "cung đại vận" }), LUU.khoc[1]]);
    ra.push([dien(LUU.hu[0], { cung: ten(s["L.Thiên Hư"]) }), LUU.hu[1]]);
    [["L.Kình Dương", "Lưu Kình Dương", LUU.kinhDa], ["L.Đà La", "Lưu Đà La", LUU.kinhDa], ["L.Thiên Khôi", "Lưu Thiên Khôi", LUU.khoiViet], ["L.Thiên Việt", "Lưu Thiên Việt", LUU.khoiViet]].forEach(function (x) {
      var i = s[x[0]];
      if (i === iM || i === iT) ra.push([dien(x[2][0], { sao: x[1], cung: i === iT && i !== iM ? "cung Thân" : ten(i) }), x[2][1]]);
    });
    var ky = s["L.Hóa Kỵ"], tenKy = TV.TU_HOA[van.can][3];
    if (ky !== undefined && ky !== null) {
      var k = ten(ky), o = { cung: k, sao: tenKy };
      if (["Phụ Mẫu", "Tật Ách", "Quan Lộc", "Phu Thê"].indexOf(k) >= 0) ra.push([dien(LUU.kySuc[0], o), LUU.kySuc[1]]);
      else if (k === "Phúc Đức") ra.push([dien(LUU.kyPhuc[0], o), LUU.kyPhuc[1]]);
      else if (["Tài Bạch", "Huynh Đệ", "Nô Bộc"].indexOf(k) >= 0) ra.push([dien(LUU.kyTien[0], o), LUU.kyTien[1]]);
      else ra.push([dien(LUU.kyCung[0], o), LUU.kyCung[1]]);
    }
    return ra;
  }
  function dauHieu(la, iDV, tuoi) {
    var ra = [], c = la.cung[iDV], tam = [iDV, m12(iDV + 4), m12(iDV + 8)];
    var trongTam = function (t) { return tam.some(function (i) { return coPhu(la.cung[i], t); }); };
    var chinh = c.sao.map(function (s) { return s.ten; });
    if (trongTam("Phượng Các") && trongTam("Giải Thần")) ra.push([dien(DAU_HIEU.honSu[0], { them: trongTam("Hỷ Thần") || trongTam("Hỉ Thần") ? " và Hỷ Thần" : "" }), DAU_HIEU.honSu[1]]);
    var xa = chinh.filter(function (t) { return t === "Thiên Cơ" || t === "Thái Dương" || t === "Cự Môn"; });
    if (xa.length) ra.push([dien(DAU_HIEU.diXa[0], { sao: noi(xa), them: trongTam("Thiên Mã") ? " lại có Thiên Mã trong tam hợp" : "" }), DAU_HIEU.diXa[1]]);
    var dg = chinh.filter(function (t) { return t === "Thái Dương" || t === "Cự Môn"; });
    var vt = ["Tấu Thư", "Văn Xương", "Văn Khúc"].filter(function (t) { return coPhu(c, t); });
    if (dg.length && vt.length) ra.push([dien(DAU_HIEU.danh[0], { sao: noi(dg), phu: noi(vt) }), DAU_HIEU.danh[1]]);
    if (tuoi === 31) ra.push(DAU_HIEU.tam1);
    ra.push(DAU_HIEU.tham);
    return ra;
  }

  /* ---------- Bổ sung 3 (nguồn tổng hợp, Sang chốt I#44–46 ngày 2026-12-10): điểm tựa, lưu ý an toàn, song sát ---------- */
  var SAT_VAN = ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp", "Hóa Kỵ"];
  var TUA = {
    mo: "Cung này có {sat}. Những gì đang đỡ cho bạn ở đây:",
    tuanTriet: "{tt} chặn bớt lực của sát tinh trong cung và từ tam hợp chiếu về, đổi lại làm việc ở đây chậm hơn.",
    sao: {
      "Hóa Khoa": "Hóa Khoa: giữ được sự tỉnh táo và dễ gặp đúng người có chuyên môn để gỡ.",
      "Thiên Giải": "Thiên Giải: gỡ được chuyện vừa và nhỏ, hợp nhất khi đứng cùng Kình Dương, Đà La.",
      "Địa Giải": "Địa Giải: làm dịu chuyện nhà cửa và chuyện thân thể.",
      "Giải Thần": "Giải Thần: giúp hòa giải hiềm khích.",
      "Thiên Quan": "Thiên Quan: đỡ nhờ cách sống biết nhường nhịn, ít va chạm trực diện.",
      "Thiên Phúc": "Thiên Phúc: đỡ nhờ cách sống biết nhường nhịn, ít va chạm trực diện.",
      "Ân Quang": "Ân Quang: hay có người giúp đúng lúc khó.",
      "Thiên Quý": "Thiên Quý: hay có người giúp đúng lúc khó.",
      "Thiên Khôi": "Thiên Khôi: được người có thẩm quyền hoặc chuyên gia giúp.",
      "Thiên Việt": "Thiên Việt: được người có thẩm quyền hoặc chuyên gia giúp.",
      "Tả Phù": "Tả Phù: bạn bè, đồng đội chia bớt gánh nặng.",
      "Hữu Bật": "Hữu Bật: bạn bè, đồng đội chia bớt gánh nặng."
    },
    dung: {
      hoaLinh: "{sao} ở đây giữ được phần nóng và phần dai dẳng của Hỏa Tinh, Linh Tinh.",
      khongKiep: "Thiên Phủ ở đây giữ được phần hao hụt của Địa Không, Địa Kiếp.",
      ky: "Hóa Kỵ gặp {sao} cùng cung là đúng chỗ để gỡ."
    },
    khong: "Cung này có {sat} mà chưa có sao đỡ ngay tại chỗ. Điểm tựa của bạn nằm ở cung Mệnh, Phúc Đức và cách bạn chủ động chuẩn bị.",
    day: "Sát tinh ở đây khá dày: sao đỡ chủ yếu giúp nhẹ bớt, nên chuẩn bị sớm vẫn là chính.",
    ma: "B3-CG-01, B3-CG-02"
  };
  var AN_TOAN = {
    kinhMa: ["Lưu ý an toàn: khi đi lại hãy đi chậm, giữ xe cộ được bảo dưỡng, và chậm một nhịp trước khi phản ứng lúc nóng.", "B3-AT-01"],
    daKy: ["Lưu ý an toàn: đọc kỹ giấy tờ, hợp đồng, đặt hạn chót rõ cho việc dễ trì trệ; hạn chế leo trèo và hoạt động dưới nước khi không có người đi cùng.", "B3-AT-01"],
    khongHao: ["Lưu ý về tiền: giữ một khoản dự phòng, tránh vay mượn để làm việc mạo hiểm, hoãn quyết định lớn khi đang căng thẳng, và tìm người chia sẻ nếu tâm trạng xấu kéo dài.", "B3-AT-01"]
  };
  var SONG = {
    cap: [["L.Kình Dương", "Kình Dương", "Lưu Kình Dương"], ["L.Đà La", "Đà La", "Lưu Đà La"], ["L.Hóa Kỵ", "Hóa Kỵ", "Lưu Hóa Kỵ"],
      ["ĐV.Hóa Kỵ", "Hóa Kỵ", "Hóa Kỵ của đại vận"], ["L.Thiên Khốc", "Thiên Khốc", "Lưu Thiên Khốc"], ["L.Thiên Hư", "Thiên Hư", "Lưu Thiên Hư"]],
    cau: "Năm nay {luu} rơi vào cung {cung}, trùng {goc} gốc ở đó: khía cạnh {cung} dễ căng hơn thường lệ. Hãy làm chậm và kỹ hơn ở đây.",
    ma: "B3-QT-01"
  };
  function satTrong(c) { return SAT_VAN.filter(function (t) { return coPhu(c, t); }); }
  function diemTua(c) {
    var sat = satTrong(c);
    if (!sat.length) return [];
    var ra = [], chinh = c.sao.map(function (s) { return s.ten; });
    var tt = [c.tuan ? "Tuần" : "", c.triet ? "Triệt" : ""].filter(Boolean);
    if (tt.length) ra.push(dien(TUA.tuanTriet, { tt: noi(tt) }));
    var hl = ["Tử Vi", "Tham Lang"].filter(function (t) { return chinh.indexOf(t) >= 0; });
    if (hl.length && (sat.indexOf("Hỏa Tinh") >= 0 || sat.indexOf("Linh Tinh") >= 0)) ra.push(dien(TUA.dung.hoaLinh, { sao: noi(hl) }));
    if (chinh.indexOf("Thiên Phủ") >= 0 && !tt.length && (sat.indexOf("Địa Không") >= 0 || sat.indexOf("Địa Kiếp") >= 0)) ra.push(TUA.dung.khongKiep);
    var giaiKy = (coPhu(c, "Hóa Khoa") ? ["Hóa Khoa"] : []).concat(tt);
    if (sat.indexOf("Hóa Kỵ") >= 0 && giaiKy.length) ra.push(dien(TUA.dung.ky, { sao: noi(giaiKy) }));
    var daNoi = {};
    Object.keys(TUA.sao).forEach(function (t) {
      if (!coPhu(c, t) || daNoi[TUA.sao[t]]) return;
      daNoi[TUA.sao[t]] = 1; ra.push(TUA.sao[t]);
    });
    var dau = dien(ra.length ? TUA.mo : TUA.khong, { sat: noi(sat) });
    var kq = [[dau + (ra.length ? " " + ra.join(" ") : ""), TUA.ma]];
    if (T.soSat(c) >= 4) kq.push([TUA.day, TUA.ma]);
    return kq;
  }
  function anToan(c) {
    var ra = [], coSat = satTrong(c).length > 0;
    if (coPhu(c, "Kình Dương") || (coPhu(c, "Thiên Mã") && coSat)) ra.push(AN_TOAN.kinhMa);
    if (coPhu(c, "Đà La") || coPhu(c, "Hóa Kỵ") || coPhu(c, "Lưu Hà") || coPhu(c, "Kiếp Sát")) ra.push(AN_TOAN.daKy);
    if (coPhu(c, "Địa Không") || coPhu(c, "Địa Kiếp") || (coPhu(c, "Đại Hao") && coPhu(c, "Tiểu Hao"))) ra.push(AN_TOAN.khongHao);
    return ra;
  }
  function songSat(la, van) {
    var theoCung = {}, thuTu = [];
    SONG.cap.forEach(function (p) {
      var i = van.sao[p[0]];
      if (i === undefined || i < 0 || !coPhu(la.cung[i], p[1])) return;
      if (!theoCung[i]) { theoCung[i] = { luu: [], goc: [] }; thuTu.push(i); }
      if (theoCung[i].goc.indexOf(p[1]) < 0) { theoCung[i].luu.push(p[2]); theoCung[i].goc.push(p[1]); }
    });
    return thuTu.map(function (i) {
      return [dien(SONG.cau, { luu: noi(theoCung[i].luu), cung: la.cung[i].ten, goc: noi(theoCung[i].goc) }), SONG.ma];
    });
  }

  function luanVan(la, van) {
    var C = la.cung, h = la.banMenh.hanh, can = TV.CAN[van.can] + " " + TV.CHI[van.chi];
    if (van.tuoi < 1) return { truocSinh: true, nam: van.namHan, can: can };
    var tv = {
      ten: C[van.cungTieuVan].ten, chi: C[van.cungTieuVan].chi, sao: tenVaSang(C[van.cungTieuVan]),
      cau: TIEU_VAN[C[van.cungTieuVan].ten], them: loiCungVan(la, van.cungTieuVan).slice(0, 1)
    };
    var thang = [];
    for (var i = 0; i < 12; i++) {
      var so = van.thangTaiCung[i], c = C[i], nh = nhanThang(c, h);
      thang.push({ thang: so, cung: c.ten, chi: c.chi, sao: c.sao.map(function (s) { return s.ten; }), loai: nh, nhan: NGUYET.nhan[nh] });
    }
    thang.sort(function (a, b) { return a.thang - b.thang; });

    var kq = {
      nam: van.namHan, can: can, tuoi: van.tuoi, mo: MO, khongNhomXau: KHONG_NHOM_XAU,
      tieuVan: tv, thang: thang, thangMo: NGUYET.mo, chua: van.chuaVaoDaiVan
    };
    if (van.chuaVaoDaiVan) {
      kq.tom = [dien(TOM_CHUA, { nam: can, tuoi: van.tuoi, moc: la.raw.soCuc, tv: tv.ten }), "VH-01, VH-04"];
      kq.nangCao = [];
      return kq;
    }
    var iDV = van.cungDaiVan, cDV = C[iDV], iLN = van.luuNien;
    var dv = theCung(la, iDV), tg = thoiGianDaiVan(la, iDV);
    dv.tuTuoi = tg.tuTuoi; dv.denTuoi = tg.denTuoi; dv.tuNam = tg.tuNam; dv.denNam = tg.denNam;
    dv.dong = loiCungVan(la, iDV);
    if (cDV.sao.length) dv.dong = [LO_XAU_TRUOC].concat(dv.dong);
    dv.ghi = ghiCungVan(cDV).concat(anToan(cDV));
    dv.tua = diemTua(cDV);
    kq.daiVan = dv;

    var ln = theCung(la, iLN);
    ln.ketQua = [dien(LUU_NIEN.ketQua[0], { cung: ln.ten }), LUU_NIEN.ketQua[1]];
    ln.dong = loiCungVan(la, iLN).slice(0, 2);
    var muc = mucDaiVan(cDV), iT = -1;
    C.forEach(function (x, j) { if (x.laThan) iT = j; });
    ln.boiCanh = [LUU_NIEN[muc]];
    if (T.saoManh(C[la.raw.menh]) || (iT >= 0 && T.saoManh(C[iT]))) ln.boiCanh.push(LUU_NIEN.manh);
    if (T.soSat(C[iLN]) >= 3) ln.boiCanh.push(LUU_NIEN.nhieuSat);
    ln.boiCanh.push(LUU_NIEN.thuTu);
    ln.tua = iLN === iDV ? [] : diemTua(C[iLN]);
    ln.anToan = iLN === iDV ? [] : anToan(C[iLN]);
    kq.luuNien = ln;
    kq.songSat = songSat(la, van);
    kq.muc = muc;

    var trung = [];
    if (iLN === iDV) trung.push("đại vận và lưu niên");
    if (van.cungTieuVan === iDV) trung.push("đại vận và tiểu vận");
    if (iLN === van.cungTieuVan) trung.push("lưu niên và tiểu vận");
    if (iLN === van.cungLuuThaiTue) trung.push("Lưu Thái Tuế và lưu niên");
    kq.trung = trung.length ? [[dien(TRUNG.mo[0], { ds: noi(trung) }), TRUNG.mo[1]], TRUNG.nghiem] : [];
    kq.hoaTrung = TV.hoaTrung ? TV.hoaTrung(la, van) : [];
    var dsNam = namTrung(la, iDV);
    kq.namTrung = dsNam.length ? [dien(TRUNG.ds, { ds: dsNam.join("; ") }), TRUNG.dsMa] : null;

    kq.tom = [dien(TOM, { nam: can, tuoi: van.tuoi, dv: dv.ten, tv: tv.ten, ln: ln.ten }), "VH-01, VH-02, VH-04"];
    kq.saoLuu = saoLuu(la, van, iDV);
    kq.nangCao = dauHieu(la, iDV, van.tuoi);
    // Nguồn ngoài (TK-TT-06), Sang chốt J#50: đại vận vào cung có Tuần, Triệt.
    var cDV = la.cung[iDV];
    if (cDV.triet || cDV.tuan) kq.nangCao.push([dien(TK_VAN, { cung: cDV.ten, tt: cDV.triet && cDV.tuan ? "Tuần và Triệt" : cDV.triet ? "Triệt" : "Tuần" }), "TK-TT-06"]);
    return kq;
  }

  TV.luanVan = luanVan;
  TV.LUAN_VAN_DATA = { MO: MO, THIEN_THOI: THIEN_THOI, KHONG_NHOM_XAU: KHONG_NHOM_XAU, VAN_SAO: VAN_SAO, THAM_TAM: THAM_TAM, LO_XAU_TRUOC: LO_XAU_TRUOC, GHI: GHI, TIEU_VAN: TIEU_VAN, LUU_NIEN: LUU_NIEN, TRUNG: { mo: TRUNG.mo, nghiem: TRUNG.nghiem }, NGUYET_MO: NGUYET.mo, LUU: LUU, DAU_HIEU: DAU_HIEU };
})();
