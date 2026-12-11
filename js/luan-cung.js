/* Lời luận 7 cung còn lại: Huynh Đệ, Tử Tức, Nô Bộc, Thiên Di, Điền Trạch, Phúc Đức, Phụ Mẫu. Bản nháp chờ duyệt.
   Quy ước giống luan-menh.js: mỗi câu là [lời, mã quy tắc]; SUY = [Mình suy ra], chờ Sang duyệt.
   Sao nào sổ tay chưa nói riêng ở một cung thì KHÔNG tự viết: dùng câu chung của MENH-10 và ghi rõ chưa có trong bài giảng.
   Loại khỏi app dù sổ tay có ghi: số con, giới tính con, chuyện con gặp nạn, cha mẹ bệnh, tên bệnh, đánh con, mộ phần ở Cơ bản. */
(function () {
  "use strict";
  var TV = window.TV = window.TV || {};

  var D = {};

  D["Huynh Đệ"] = {
    id: "huynh", so: "X",
    la: ["Cung Huynh Đệ nói về anh em và những người sống, làm việc ngay cạnh bạn. Cung này còn cho thấy cách bạn dùng tiền mặt và khả năng phân tích theo chiều sâu.", "HUYNH-01, LT-26"],
    viSao: ["Mười hai cung đều là bạn, nên sao ở đây cũng là một phần tính cách của bạn, chỉ không thành tư tưởng. Bạn thường phân tích dựa trên chính yếu tố của sao ở cung này.", "TA-14, HUYNH-01"],
    nen: ["Phân tích giỏi chưa phải là làm giỏi, nên hãy biến điều mình hiểu thành việc cụ thể.", "HUYNH-01"],
    linhVuc: "quan hệ với anh em, người ở cạnh và cách bạn phân tích",
    SAO: {
      "Tử Vi": { kq: [["Bạn coi trọng anh em, người ở cạnh, và chỗ này khá dễ làm bạn căng thẳng. Họ không để ý đến bạn là bạn buồn.", "TV-05"]] },
      "Thiên Phủ": { kq: [["Bạn đòi hỏi sự công bằng với anh em. Cung này đẹp thì bạn thấy họ công bằng, có nhiều sát tinh thì dễ thấy bất công.", "TP-05, TA-12"]] },
      "Thiên Tướng": { kq: [["Bạn phân tích dựa trên vẻ ngoài và cấu trúc của sự việc.", "HUYNH-01"]] },
      "Liêm Trinh": { kq: [["Người sống cạnh bạn có tính giám sát, để ý bạn nhiều. Thực ra đó là thương, chỉ hơi khó chịu.", "LT-26"]] },
      "Vũ Khúc": { kq: [["Bạn hay bị cuốn vào chuyện của người kế bên, của anh em.", "VK-12"]] },
      "Tham Lang": { kq: [["Bạn phân tích dựa trên câu chuyện của sự việc.", "HUYNH-01"]] },
      "Thiên Cơ": { kq: [
        ["Bạn cần chọn người làm chung thật kỹ, và những người này thường đến như một cái duyên.", "TC-06, TC-22"],
        ["Với anh em, người làm chung, có những vấn đề lặp đi lặp lại và chuyện so sánh với nhau.", "TC-10, TC-13"]] },
      "Thiên Đồng": { kq: [["Bạn mong người bên cạnh đồng cảm, đồng lòng và vui vẻ, và cảm nhận họ khá ham chơi, vô tư.", "VK-21"]] },
      "Thái Âm": { kq: [["Sâu bên trong, bạn dễ bất an về khả năng và năng lực của chính mình.", "TA-08"]] },
      "Thiên Lương": { kq: [["Bạn biết cân bằng và có hệ thống trong cách phân tích. Khi thoải mái, bạn hòa hợp với xung quanh, khi không toại ý thì dễ xét nét họ.", "TS-17"]] },
      "Cự Môn": { kq: [["Bạn chọn bạn kỹ, khó mở lòng, thân rồi mới mở. Với anh em dễ có tranh luận, kể cả khi bạn thấy bình thường.", "TT-17, CM-02"]] }
    },
    HOA: {
      "Hóa Lộc": ["Hóa Lộc ở cung Huynh Đệ: bạn có nhiều nguồn tiền mặt, và làm việc với người thân cận thì vui và được lợi.", "HUYNH-01, TH4-04"],
      "Hóa Quyền": ["Hóa Quyền ở cung Huynh Đệ: bạn cậy vào người luôn ở bên cạnh, và cả năng lực của mình.", "TH4-07"],
      "Hóa Khoa": ["Hóa Khoa ở cung Huynh Đệ: bạn học được nhiều bài học đời sống từ người bên cạnh, và nói chuyện với họ giúp bạn tỉnh ra.", "TL-20, TDG-44"],
      "Hóa Kỵ": ["Hóa Kỵ ở cung Huynh Đệ: bạn rất thương và lo cho người bên cạnh, nhưng cách lo có thể gây phản cảm.", "TH4-05"]
    },
    PHU: {
      "Lộc Tồn": ["Lộc Tồn ở cung Huynh Đệ: bạn xài tiền kỹ và tách riêng tiền để dành. Đây không phải là điều xấu, vì mười hai cung đều là của bạn.", "HUYNH-01, VS-04"],
      "Địa Không": ["Địa Không ở cung Huynh Đệ: bạn rất thương, thân rất nhanh, nhưng một chuyện nổ ra có thể đưa mọi thứ về số không. Chi tiêu thì tin mãnh liệt rồi sau thấy không cần.", "KK-02, HUYNH-01"],
      "Địa Kiếp": ["Địa Kiếp ở cung Huynh Đệ: bạn chi tiêu với niềm tin mãnh liệt rồi sau thấy không cần, và hao tâm tổn sức nhiều cho người bên cạnh.", "HUYNH-01, KK-02"],
      "Linh Tinh": ["Linh Tinh ở cung Huynh Đệ: bạn chi tiêu khá tùy hứng.", "HUYNH-01"],
      "Hỏa Tinh": ["Hỏa Tinh ở cung Huynh Đệ: bạn chi tiêu khá tùy hứng.", "HUYNH-01"],
      "Kình Dương": ["Kình Dương ở cung Huynh Đệ: bạn chi lố tay, hào sảng. Khi giận nhau, lời nói dễ nặng hơn mức cần thiết.", "HUYNH-01, KĐ-01"],
      "Đà La": ["Đà La ở cung Huynh Đệ: bạn nhịn rồi bùng chi một lần. Khi giận nhau, lời nói dễ nặng hơn mức cần thiết.", "HUYNH-01, KĐ-01"],
      "Thiên Khốc": ["Thiên Khốc ở cung Huynh Đệ: khó phân biệt thật giả trong những câu chuyện họ kể.", "BT-06"],
      "Thiên Hư": ["Thiên Hư ở cung Huynh Đệ: khó phân biệt thật giả trong những câu chuyện họ kể.", "BT-06"]
    },
    TS: { "Đế Vượng": ["Đế Vượng ở cung Huynh Đệ: bạn thường giữ nhiều tiền mặt.", "HUYNH-01"] },
    satNhieu: ["Có nhiều sát tinh ở cung Huynh Đệ: bạn có lối tư duy khác người, khó hòa hợp và rất khó chịu sự kiểm soát.", "HUYNH-01"],
    TUAN: ["Có Tuần ở cung Huynh Đệ: chuyện ở đây vẫn xảy ra và gây khó chịu, nhưng ít lan sang những việc khác.", "KĐ-06"],
    VCD: {
      la: ["Cung Huynh Đệ không có chính tinh. Bạn và anh em khó nắm bắt nhau: sống, tương tác được nhưng không thật thân. Điều đó không có nghĩa là không quan tâm.", "VCD-HUYNH, VCD-QUAN-HỆ"],
      ketQua: [
        ["Bạn không giữ nhiều tiền mặt, thường để người khác giữ, cần thì rút.", "VCD-HUYNH"],
        ["Bạn phân tích đa chiều, đổi phương pháp linh hoạt, có cách ít ai nghĩ tới, nhưng khó giải thích vì sao mình hiểu.", "VCD-HUYNH"]
      ],
      nenLam: [["Tập nói rõ các bước suy nghĩ của mình để người khác theo được.", "VCD-HUYNH, VCD-02"]],
      sat: ["Cung Huynh Đệ vô chính diệu có sát tinh: khó giữ tiền, nên học lại cách quản lý tiền.", "HUYNH-01"]
    }
  };

  D["Tử Tức"] = {
    id: "tu", so: "XI",
    la: ["Cung Tử Tức nói về con cái, học trò, cấp dưới. Cung này còn là tiêu chuẩn bạn dùng để đánh giá sự việc, điều bạn cần để tin người khác, và phẩm chất cần học để làm thành việc.", "TỬ-02, PHU-02"],
    dau: [["Phần này không nói bạn có con hay không, hay có bao nhiêu con. Nếu chưa có con, hãy đọc như cách bạn làm ra sản phẩm và làm việc với người đi sau.", "NĐ-01, TL-16"]],
    viSao: ["Phu Thê là điều cần học để hoàn thiện bản thân, còn Tử Tức là điều cần học để ra kết quả. Vì vậy sao ở đây chỉ ra cách bạn làm cho một việc thành hình.", "TỬ-02"],
    nen: ["Nói rõ tiêu chuẩn của mình cho người làm cùng, vì đó là chỗ dễ lệch nhau nhất.", "TỬ-02, VCD-TỬ"],
    linhVuc: "cách bạn đánh giá, làm ra kết quả và đối xử với người đi sau",
    SAO: {
      "Tử Vi": { kq: [["Sản phẩm của bạn phải độc nhất, mang chất riêng.", "VCD-TỬ"]] },
      "Thiên Phủ": { kq: [["Bạn đánh giá sự việc theo sự công bằng.", "CUNG-10"]] },
      "Thiên Tướng": { kq: [["Hình thức sản phẩm phải chỉn chu và đẹp. Bạn thương, chiều người đi sau và rất muốn được họ thừa nhận.", "VCD-TỬ, TT-11"]] },
      "Vũ Khúc": { kq: [["Bạn đánh giá theo tài năng, và cần học chia việc dài thành từng giai đoạn. Với con cái, bạn hay nói lý nhiều, khó nói chuyện tình cảm.", "CUNG-10, VK-15, TC-17"]] },
      "Thất Sát": { kq: [["Bạn hay khích người đi sau đối diện vấn đề.", "CUNG-10"]] },
      "Phá Quân": { kq: [
        ["Bạn đánh giá theo sự thay đổi, và người đi sau có những thay đổi bạn không ngờ tới.", "CUNG-10, PQ-25"],
        ["Khi không nói thẳng được cảm xúc, cử chỉ của bạn dễ mang tính chống đối.", "TA-12"]] },
      "Tham Lang": { kq: [["Điều giúp bạn trưởng thành là nhận thức: để ý người kia thích hay không thích mình.", "TL-16"]] },
      "Thiên Cơ": { kq: [["Con cái, người đi sau rất hay hỏi.", "TC-13"]] },
      "Cự Môn": { kq: [["Người đi sau dễ phản biện và kháng cự. Đây cũng là tấm gương: bạn soi lại mình qua sản phẩm làm ra.", "TS-17"]] },
      "Thái Dương": { kq: [["Bạn rất thương con, vì con mà phấn đấu, và muốn người đi sau tỏa sáng, thành quả được thừa nhận.", "TDG-16, TDG-17, TV-11"]] }
    },
    HOA: {
      "Hóa Lộc": ["Hóa Lộc ở cung Tử Tức: nhu cầu tình cảm trong nhà của bạn khá cao.", "TH4-04"],
      "Hóa Khoa": ["Hóa Khoa ở cung Tử Tức: tiếp xúc với người đi sau, làm từ thiện nhiều hơn giúp bạn tự tỉnh ra.", "TH4-09"],
      "Hóa Kỵ": ["Hóa Kỵ ở cung Tử Tức: khi hợp tác dễ lệch đường lối và nghi ngại, khó tin người, mà đã tin thì tin rất chắc. Bạn cũng hay lo cho người đi sau.", "TỬ-HÓA-KỴ, TS-12"]
    },
    PHU: {
      "Địa Không": ["Địa Không ở cung Tử Tức: tìm phương pháp, làm ra sản phẩm và chăm nhân sự khá chật vật.", "KK-05"],
      "Địa Kiếp": ["Địa Kiếp ở cung Tử Tức: tìm phương pháp, làm ra sản phẩm và chăm nhân sự khá chật vật.", "KK-05"],
      "Thiên Hình": ["Thiên Hình ở cung Tử Tức: dễ căng thẳng trong chuyện kỷ luật với người đi sau.", "BT-09"],
      "Tam Thai": ["Tam Thai ở cung Tử Tức: người đi sau thông minh nhưng hơi lười.", "BT-14"]
    },
    TS: {
      "Thai": ["Thai ở cung Tử Tức: bạn chịu đầu tư cho người đi sau và kỳ vọng cao.", "TS-05"],
      "Quan Đới": ["Quan Đới ở cung Tử Tức: bạn hay lo cho người đi sau và ôm thêm chuyện của họ.", "TS-05, TS-12"],
      "Lâm Quan": ["Lâm Quan ở cung Tử Tức: bạn khẳng định mình qua thành quả và qua người đi sau.", "TS-05"]
    },
    VCD: {
      la: ["Cung Tử Tức không có chính tinh. Đây không có nghĩa là không có con. Bạn ít đặt kỳ vọng cụ thể lên người đi sau, kiểu con muốn làm gì thì làm.", "VCD-TỬ"],
      ketQua: [
        ["Phương pháp làm việc của bạn linh động, không gắn tiêu chuẩn cụ thể, nên khó nói rõ tiêu chuẩn cho người cộng tác.", "VCD-TỬ"],
        ["Sự đề phòng của bạn không ổn định: dễ mở lòng, có lúc tin nhầm.", "VCD-TỬ"],
        ["Bạn không nghĩ nhiều đến tiết kiệm, để đủ mua món mình muốn.", "VCD-TỬ"]
      ],
      nenLam: [["Viết ra tiêu chuẩn trước khi hợp tác, để tránh rắc rối về sau.", "VCD-TỬ, VCD-02"]]
    },
    TUAN_TRIET: ["Có {tt} ở cung Tử Tức: việc chăm lo ở khía cạnh này thường vất vả hơn.", "VCD-TỬ"]
  };

  D["Nô Bộc"] = {
    id: "no", so: "XII",
    la: ["Cung Nô Bộc nói về bạn bè, đồng nghiệp, khách hàng và cách bạn đối xử với người ngang hàng. Cung này còn là niềm tin của bạn về nhân quả. Khi không nói về bạn bè, đây là nhóm người bạn có thể mang giá trị đến.", "HUYNH-NÔ-01, LK-01"],
    viSao: ["Cách bạn đối xử với người ngang hàng thay đổi dần theo thời gian. Quan hệ tốt ở đây cũng phản ánh năng lực của bạn, không chỉ là số được hưởng.", "CUNG-07, PQ-24"],
    nen: ["Khi chuyện với bạn bè lặp lại, hãy xem mình đang tin điều gì về cách đời vận hành.", "CUNG-10"],
    linhVuc: "quan hệ với bạn bè, đồng nghiệp và niềm tin về nhân quả",
    SAO: {
      "Tử Vi": { kq: [["Chỗ này dễ làm bạn căng thẳng, và bạn sợ bạn bè không để ý đến mình.", "TV-05"]] },
      "Thiên Phủ": { kq: [["Bạn muốn công bằng với bạn: mình giúp bạn thì bạn cũng giúp mình. Có chuyện là bạn đi tìm bạn bè.", "TP-05"]] },
      "Thiên Tướng": { kq: [["Bạn dễ hứa với bạn bè, khách hàng và làm ăn nhiều thỏa thuận. Có sát tinh thì nên cân nhắc kỹ trước khi hứa.", "TT-11"]] },
      "Liêm Trinh": { kq: [["Bạn tin vào nguyên tắc, luật lệ vận hành. Có chuyện với bạn là bạn nghĩ hoài, và bạn bè có lúc lấn ranh giới của bạn.", "CUNG-10, LT-08, LT-16"]] },
      "Vũ Khúc": { kq: [["Bạn chơi với người có tài. Đồng nghiệp, bạn bè đôi khi vô tình gây chuyện và bạn bị cuốn vào.", "CUNG-10, VK-12"]] },
      "Thất Sát": { kq: [["Bạn rất thương bạn và thấu cảm bạn, nhưng qua một lần va chạm thì dễ xa cách. Bạn có thể tin rằng mọi thứ đều là sự đánh đổi.", "TS-23, TS-24"]] },
      "Phá Quân": { kq: [
        ["Khi bế tắc, bạn đổi bạn hoặc đổi cách cư xử với bạn. Bạn hay đi gỡ giúp hậu quả cho bạn bè, và cũng mang thay đổi đến cho họ.", "PQ-12, PQ-24"],
        ["Người làm việc được với bạn phải bộc trực, dám nói không muốn làm.", "TL-14"]] },
      "Tham Lang": { kq: [["Bạn tin rằng sống đẹp thì đời đẹp.", "CUNG-10"]] },
      "Thiên Cơ": { kq: [["Bạn tin vào kết quả.", "CUNG-10"]] },
      "Thiên Đồng": { kq: [["Bạn tin rằng giúp người sẽ được giúp. Bạn thích vui với bạn, thích giúp bạn và không thiếu giúp đỡ từ bạn.", "CUNG-10, TD-11"]] },
      "Thiên Lương": { kq: [["Bạn thích giao tiếp với người hơi già đời, chỉn chu, hay quen người có hàm dưỡng, và muốn hòa hợp trong quan hệ.", "TP-10, TL-20"]] },
      "Cự Môn": { kq: [["Bạn tin rằng trời không đẩy người vào đường cùng, và tốt với bạn. Bạn bè, đồng nghiệp dễ có tranh cãi, đến rồi đi, và qua phản biện của họ bạn tự nhìn lại.", "CUNG-10, CM-02, CM-11"]] },
      "Thái Dương": { kq: [["Bạn thương bạn, dễ quen người có tiếng, và qua bạn bè mà sinh ý chí phấn đấu. Muốn nhờ bạn thì thường phải cho trước. Bạn cũng thích được bạn khen.", "TDG-14, TDG-16, TDG-38, TDG-46"]] }
    },
    HOA: {
      "Hóa Lộc": ["Hóa Lộc ở cung Nô Bộc: bạn mang vui và lợi cho bạn, và được lợi từ bạn bè, đồng nghiệp.", "TH4-04"],
      "Hóa Quyền": ["Hóa Quyền ở cung Nô Bộc: bạn chỉ thích quen người có năng lực, và cậy vào quan hệ bạn bè, đồng nghiệp.", "TH4-07"],
      "Hóa Kỵ": ["Hóa Kỵ ở cung Nô Bộc: bạn rất thương bạn, nhưng cách lo có thể gây phản cảm, ví dụ nói tật xấu của bạn trước đám đông.", "TH4-05"]
    },
    PHU: {
      "Địa Không": ["Địa Không ở cung Nô Bộc: bạn rất thương bạn và dụng tâm nhiều nên kỳ vọng kết quả, không như ý thì rất cay. Quan hệ có chuyện thì dễ ngừng ngang.", "KK-05"],
      "Địa Kiếp": ["Địa Kiếp ở cung Nô Bộc: bạn rất thương bạn và dụng tâm nhiều nên kỳ vọng kết quả, không như ý thì rất cay. Quan hệ có chuyện thì dễ ngừng ngang.", "KK-05"],
      "Tang Môn": ["Tang Môn ở cung Nô Bộc: bạn hay chứng kiến bạn bè, đồng nghiệp rời đi.", "BT-04"],
      "Cô Thần": ["Cô Thần ở cung Nô Bộc: bạn bè dễ tổn thương, và bạn hay chơi với người ít ai chơi.", "TD-16"],
      "Quả Tú": ["Quả Tú ở cung Nô Bộc: bạn bè dễ tổn thương, và bạn hay chơi với người ít ai chơi.", "TD-16"],
      "Bác Sĩ": ["Bác Sĩ ở cung Nô Bộc: qua việc chỉ dạy, giúp bạn bè mà bạn hiểu ra và tích lũy thêm.", "KĐ-04"]
    },
    TUAN: ["Có Tuần ở cung Nô Bộc: làm bạn khó hơn, nhưng thân rồi thì bền.", "PT-TT-03"],
    VCD: {
      la: ["Cung Nô Bộc không có chính tinh. Tiêu chuẩn chọn bạn của bạn không rõ: chơi với mọi kiểu người nhưng khó có tri kỷ, và không có nghĩa là không quan tâm.", "VCD-NÔ, VCD-QUAN-HỆ"],
      ketQua: [
        ["Bạn ít nhờ cậy bạn bè chuyện quan trọng, và làm việc độc lập: tự làm trọn một khâu rồi ghép lại.", "VCD-NÔ"],
        ["Bạn không hẳn không tin nhân quả, mà là không để ý: gặp chuyện thì tin, rồi lại quên.", "VCD-NÔ"]
      ],
      nenLam: [["Muốn biết kiểu người chơi lâu được với mình, hãy xem sao phụ trong cung này.", "VCD-NÔ"]],
      sat: ["Cung Nô Bộc vô chính diệu có sát tinh: thường sẽ có một chuyện với bạn bè khiến bạn bắt đầu để ý đến nhân quả.", "VCD-NÔ"]
    }
  };

  D["Thiên Di"] = {
    id: "di", so: "XIII",
    la: ["Cung Thiên Di nói về môi trường bên ngoài và kiểu người bạn hay gặp khi ra ngoài. Cung này còn là thế giới quan, hình ảnh của bạn với người lạ, tương lai bạn hướng tới, và đối thủ: người khiến bạn nhìn lại mình, không phải kẻ thù.", "DI-01, DI-02"],
    viSao: ["Cung này là hình mẫu bạn hướng tới. Càng ra ngoài nhiều, đi xa nhiều, bạn càng mang màu sao ở đây.", "BỘ-03, TC-19"],
    nen: ["Khi bế tắc, ra ngoài và đổi môi trường một thời gian để nhìn lại mình.", "DI-02"],
    linhVuc: "môi trường bên ngoài và hình ảnh bạn với người lạ",
    SAO: {
      "Thiên Phủ": { kq: [["Bên ngoài có sự bao dung dành cho bạn, nên chịu đi ra ngoài thì bạn bớt gay gắt và cân bằng hơn. Bạn cũng hay tìm môi trường có người sẵn sàng đầu tư.", "TS-10, TS-17"]] },
      "Thiên Tướng": { kq: [["Bạn hướng đến sự điềm tĩnh và muốn được môi trường công nhận. Cái bạn hướng tới thật ra là muốn giữ, và phải học kiên nhẫn giải thích cho người khác hiểu.", "PQ-13, PQ-19"]] },
      "Liêm Trinh": { kq: [["Môi trường sống, làm việc của bạn có phần hà khắc, nhiều phán xét, nhưng chính đó giúp bạn tự vấn.", "LT-26, DI-02"]] },
      "Thất Sát": { kq: [["Bạn thường có cảm giác bị giám sát, do tâm lý trách nhiệm hoặc do vai trò mình nhận. Bạn tự thấy phải đền đáp ai đó.", "TP-02, TP-10"]] },
      "Phá Quân": { kq: [["Bạn thấy nhiều sự đổ vỡ của nơi mình gắn bó nên muốn giữ. Người ngoài thấy bạn bướng nên hay làm gì đó để bạn chịu đổi. Khi bế tắc, đi ra ngoài là cách giải quyết.", "TT-16, TT-17"]] },
      "Thiên Cơ": { kq: [["Bạn có thể rời nơi sinh ra để lập nghiệp. Ra ngoài bạn gặp nhiều cơ hội và cơ duyên.", "CT-01"]] },
      "Thái Âm": { kq: [["Bạn dễ bất an về tương lai và về việc môi trường có hợp với mình không, và hay quan tâm chuyện bên ngoài.", "TA-08"]] },
      "Cự Môn": { kq: [["Có giai đoạn bạn rời quê lập nghiệp.", "CM-08"]] },
      "Thái Dương": { kq: [["Ra ngoài bạn dễ gặp quý nhân, và mang màu tự tin của Thái Dương.", "TDG-18, BỘ-ÂM-00"]] }
    },
    HOA: {
      "Hóa Lộc": ["Hóa Lộc ở cung Thiên Di: ra ngoài bạn vui vẻ, xởi lởi và dễ được thiện cảm, nhất là trong làm ăn.", "TH4-04"],
      "Hóa Quyền": ["Hóa Quyền ở cung Thiên Di: khi thấy ì, hãy đi ra ngoài một thời gian. Hình ảnh tương lai là động lực của bạn.", "TH4-07"],
      "Hóa Kỵ": ["Hóa Kỵ ở cung Thiên Di: bạn lo chuyện người ngoài rồi có khi bị hiểu lầm. Về sau bạn biết ra ngoài nên thể hiện bao nhiêu là đủ.", "TH4-05"]
    },
    PHU: {
      "Cô Thần": ["Cô Thần ở cung Thiên Di: bạn hay gặp người cô đơn.", "BT-07"],
      "Quả Tú": ["Quả Tú ở cung Thiên Di: bạn hay gặp người ưu tú.", "BT-07"]
    },
    TS: {
      "Bệnh": ["Vòng Trường Sinh ở cung Thiên Di cho thấy bạn hay thấy môi trường có nhiều vấn đề và dễ xuống cấp, nên tự xây khả năng hồi phục.", "TS-05, TS-08"],
      "Thai": ["Thai ở cung Thiên Di: bạn hay bị đánh giá thấp, và từ đó có cơ hội nhìn lại.", "TS-05, TS-08"],
      "Tử": ["Vòng Trường Sinh ở cung Thiên Di cho thấy bạn hay bị lờ đi, và từ đó khám phá bản thân và xung quanh.", "TS-05, TS-08"],
      "Suy": ["Suy ở cung Thiên Di: người ngoài đòi hỏi bạn nhiều, và điều đó tạo động lực.", "TS-08"],
      "Quan Đới": ["Quan Đới ở cung Thiên Di: bạn dễ bị phán xét, nên rèn sự dũng cảm đối diện.", "TS-05, TS-08"],
      "Dưỡng": ["Dưỡng ở cung Thiên Di: bạn quan tâm đến người ngoài và đến tương lai.", "TS-05"]
    },
    VCD: {
      la: ["Cung Thiên Di không có chính tinh. Môi trường của bạn thay đổi liên tục, và hình ảnh người ngoài nhìn bạn cũng đổi theo thời gian. Tư tưởng của bạn thì không đổi, vì lúc này cung Mệnh luôn có chính tinh.", "VCD-DI"],
      ketQua: [
        ["Bạn không có kế hoạch 5 đến 10 năm, mà tập trung vào hiện tại, đi từng bước.", "VCD-DI"],
        ["Bạn có tâm thế dám thử, dễ làm liều nhất là khi có Địa Không, Địa Kiếp, nhưng khi đã làm thì tập trung.", "VCD-DI"]
      ],
      nenLam: [["Đọc môi trường theo từng năm ở phần vận hạn, vì môi trường của bạn thay đổi theo vận.", "VCD-DI"]]
    }
  };

  D["Điền Trạch"] = {
    id: "dien", so: "XIV",
    la: ["Cung Điền Trạch nói về nhà cửa, nơi ở và tài sản lâu dài. Cung này còn là điều bạn ấp ủ trong lòng, thứ bạn cần có để tự tin, và kinh nghiệm tích lũy theo thời gian.", "CUNG-10, HUYNH-01"],
    dau: [["Phần này không phán bạn có nhà hay không. Việc mua bán tài sản lớn vẫn cần kiểm tra giấy tờ và hỏi người có chuyên môn.", "TS-04, ĐT-01"]],
    viSao: ["Những chuyện xảy ra ở đây dần thành kinh nghiệm của bạn, vì đây là nơi đúc kết theo thời gian.", "LT-21, CUNG-10"],
    nen: ["Biết điều gì khiến mình tự tin ở nơi mình sống, rồi sắp xếp nơi đó theo điều ấy.", "CUNG-10"],
    linhVuc: "nhà cửa, nơi làm việc và kinh nghiệm tích lũy",
    SAO: {
      "Tử Vi": { kq: [["Bạn coi trọng gia đình, cơ ngơi, và thể hiện cái tôi ở nơi mình thấy là nhà. Bạn cần sự hiểu biết để tự tin, và muốn người trong nhà nhớ đến mình.", "TV-05, CUNG-10"]] },
      "Thiên Tướng": { kq: [["Bạn cần phong độ ổn định và chuẩn bị kỹ để tự tin.", "CUNG-10"]] },
      "Liêm Trinh": { kq: [["Người nhà hay để ý nhau, và ở nhà bạn khá khó tính, có nhiều nguyên tắc riêng. Kinh nghiệm của bạn tích lũy về kỷ luật và giữ ranh giới.", "LT-26"]] },
      "Vũ Khúc": { kq: [["Bạn cần nắm thông tin để tự tin. Trong nhà nói lý nhiều, có đồ kim khí và đồ có giá trị.", "CUNG-10"]] },
      "Thất Sát": { kq: [["Không gian nhà thường phân chia rõ. Đây không phải là không có nhà, mà nhà thường giữ một thời gian rồi đổi.", "TS-04, TS-07"]] },
      "Phá Quân": { kq: [["Bạn cần môi trường được nói thẳng, và hay đập đi xây lại. Tài sản thường tự tạo dựng, được thừa kế cũng có xu hướng làm lại.", "CUNG-10, PQ-24"]] },
      "Tham Lang": { kq: [["Bạn tự tin nhờ ngoại hình và trang phục, và nhà thường nhiều sách.", "CUNG-10, TL-07"]] },
      "Thiên Cơ": { kq: [["Nhà bạn có nhiều máy móc và đồ có chân, nơi làm việc hay dùng máy tự động.", "TC-07"]] },
      "Thiên Đồng": { kq: [["Bạn thích không gian đồng nhất về màu sắc, đồ đạc, và người nhà, nơi làm thường đồng lòng. Bạn có thể đi lên từ tay trắng.", "TD-04, TD-08"]] },
      "Thái Âm": { kq: [["Đây là chỗ sao này được ưa. Thái Âm sáng thì tài sản ổn định, thế hãm thì thường giữ một thời gian rồi đổi.", "TA-02, TA-19"]] },
      "Thiên Lương": { kq: [["Nhà thường có sách vở, giáo trình, và bạn ít khi ở một mình. Bạn thích chia nhỏ tài sản và cầu toàn khi chọn nhà.", "TL-07, TL-20"]] },
      "Cự Môn": { kq: [["Nhà có cửa lớn, nhưng trong nhà dễ có thị phi và bên ngoài hay đồn về nhà mình.", "TP-10, CM-35"]] },
      "Thái Dương": { kq: [["Bạn cần là trung tâm, muốn người nhà tôn trọng và khen. Bạn cần không gian riêng rất cao, thích nhà nhiều ánh sáng, và rất thương gia đình dù bề ngoài có thể lạnh.", "CUNG-10, TDG-08, TDG-15, TDG-16, TDG-38"]] }
    },
    HOA: {
      "Hóa Lộc": ["Hóa Lộc ở cung Điền Trạch: nhu cầu tình cảm trong nhà của bạn khá cao.", "TH4-04"]
    },
    PHU: {
      "Kình Dương": ["Kình Dương ở cung Điền Trạch: nhà hay hư, phải sửa mới ở được, và có thể có tranh chấp tài sản.", "ĐT-01"],
      "Đà La": ["Đà La ở cung Điền Trạch: nhà hay hư, phải sửa mới ở được, và có thể có tranh chấp tài sản.", "ĐT-01"],
      "Địa Không": ["Địa Không ở cung Điền Trạch: khi mua nhà phải thật kỹ về giấy tờ và người bán.", "ĐT-01"],
      "Địa Kiếp": ["Địa Kiếp ở cung Điền Trạch: khi mua nhà phải thật kỹ về giấy tờ và người bán.", "ĐT-01"],
      "Linh Tinh": ["Linh Tinh ở cung Điền Trạch: nên lưu ý an toàn điện và lửa trong nhà.", "ĐT-01"],
      "Hỏa Tinh": ["Hỏa Tinh ở cung Điền Trạch: nên lưu ý an toàn điện và lửa trong nhà.", "ĐT-01"],
      "Phục Binh": ["Phục Binh ở cung Điền Trạch: đồ đạc dễ có mối mọt, và người nhà có lúc bằng mặt không bằng lòng.", "VS-06"],
      "Quốc Ấn": ["Quốc Ấn ở cung Điền Trạch: thường có gia nghiệp, cơ ngơi, nhưng cũng là một sự ràng buộc.", "VS-05"],
      "Lộc Tồn": ["Lộc Tồn ở cung Điền Trạch: có thể được thừa kế nhà.", "KĐ-04"],
      "Bác Sĩ": ["Bác Sĩ ở cung Điền Trạch: nhà là nơi bạn tìm thấy sự chữa lành.", "KĐ-04"],
      "Tang Môn": ["Tang Môn ở cung Điền Trạch: bạn hay chứng kiến người nhà đi xa.", "BT-04"],
      "Cô Thần": ["Cô Thần ở cung Điền Trạch: tốt cho việc giữ nhà, nhưng khó bán, và người nhà dễ tổn thương.", "BT-07, TD-16"],
      "Quả Tú": ["Quả Tú ở cung Điền Trạch: tốt cho việc giữ nhà, nhưng khó bán, và người nhà dễ tổn thương.", "BT-07, TD-16"],
      "Phong Cáo": ["Phong Cáo ở cung Điền Trạch: trong nhà hay gọi nhau bằng tên riêng.", "BT-14"]
    },
    TS: {
      "Mộc Dục": ["Mộc Dục ở cung Điền Trạch: bạn cần không gian sạch sẽ.", "TS-05"],
      "Lâm Quan": ["Lâm Quan ở cung Điền Trạch: bạn khẳng định mình qua cơ ngơi và kinh nghiệm.", "TS-05"],
      "Mộ": ["Mộ ở cung Điền Trạch: bạn hay cất giữ đồ quý.", "TS-05"]
    },
    CHI: {
      "Dần": ["Cung Điền ở Dần, nhóm Tứ Sinh: bạn hay chuyển nhà hoặc đổi đồ đạc.", "ĐC-NHÓM-01"],
      "Thân": ["Cung Điền ở Thân, nhóm Tứ Sinh: bạn hay chuyển nhà hoặc đổi đồ đạc.", "ĐC-NHÓM-01"],
      "Tỵ": ["Cung Điền ở Tỵ, nhóm Tứ Sinh: chuyện nhà hay kéo theo chuyện khác, và bạn hay chuyển nhà hoặc đổi đồ đạc.", "ĐC-NHÓM-01, ĐC-07"],
      "Hợi": ["Cung Điền ở Hợi, nhóm Tứ Sinh: bạn hay chuyển nhà hoặc đổi đồ đạc.", "ĐC-NHÓM-01"],
      "Tý": ["Cung Điền ở Tý, nhóm Tứ Chính: nhà và sự nghiệp đậm màu cá nhân.", "ĐC-NHÓM-01"],
      "Ngọ": ["Cung Điền ở Ngọ, nhóm Tứ Chính: nhà và sự nghiệp đậm màu cá nhân.", "ĐC-NHÓM-01"],
      "Mão": ["Cung Điền ở Mão, nhóm Tứ Chính: nhà và sự nghiệp đậm màu cá nhân.", "ĐC-NHÓM-01"],
      "Dậu": ["Cung Điền ở Dậu, nhóm Tứ Chính: nhà và sự nghiệp đậm màu cá nhân, và bạn hay thấy nhà cửa còn thiếu gì đó.", "ĐC-NHÓM-01, ĐC-07"]
    },
    giapSat: { sao: ["Địa Không", "Địa Kiếp", "Linh Tinh", "Hỏa Tinh"], t: ["Hai cung bên cạnh Điền Trạch chỉ hàng xóm: có {sao} giáp thì hàng xóm có thể hơi khó chịu.", "TL-20, ĐT-01"] },
    nangCao: [["Có quan niệm rằng Địa Không, Địa Kiếp ở cung Điền cho thấy nhà hay sai phong thủy, và Linh Hỏa, Thiên Mã ở đây làm nhà nặng về tâm linh. Đây chỉ là quan niệm.", "KK-05, ĐT-01"]],
    nangCaoKhi: ["Địa Không", "Địa Kiếp", "Linh Tinh", "Hỏa Tinh", "Thiên Mã"],
    VCD: {
      la: ["Cung Điền Trạch không có chính tinh. Bạn không định vị rõ mình cần gì để tự tin, người ngoài tin bạn thì bạn tin mình.", "VCD-"],
      ketQua: [
        ["Bạn linh động tìm phương pháp để bù cho phần kinh nghiệm.", "VCD-"],
        ["Bạn giao du với kiểu người nào cũng được nhưng không thật thân, và không có nghĩa là không quan tâm.", "VCD-QUAN-HỆ"]
      ],
      nenLam: [["Tự đặt ra điều giúp mình vững tâm, không chỉ dựa vào đánh giá của người ngoài.", "VCD-02"]]
    }
  };

  D["Phúc Đức"] = {
    id: "phuc", so: "XV",
    la: ["Cung Phúc Đức nói về đời sống tinh thần, ý nghĩ khởi đầu trong lòng bạn, tính cách lộ ra khi cần tự vệ, và khả năng tự điều hòa, trấn tĩnh. Cung này cũng liên quan đến họ hàng, và đến cách bạn quản lý tiền.", "VCD-, TC-10"],
    viSao: ["Sao ở Mệnh cho bạn tài năng kèm vấn đề của sao đó, còn sao ở Phúc Đức cho biết điều bạn cần hàm dưỡng để giải vấn đề ấy.", "PHÚC-02"],
    nen: ["Dành thời gian đều đặn cho đời sống tinh thần, như viết, kể lại, hay làm việc mình thích.", "TP-10, VCD-PHÚC"],
    linhVuc: "đời sống tinh thần và điều bạn cần hàm dưỡng",
    SAO: {
      "Tử Vi": { kq: [["Bạn sợ không có quyền quyết định, sợ cuộc sống thả trôi.", "LT-26"]] },
      "Thiên Phủ": { kq: [["Trong lòng bạn muốn đứng ra che chở, đòi công bằng cho mình và người xung quanh. Điều cần hàm dưỡng là khả năng chuẩn bị, để giảm hao tổn.", "TP-09, TP-13, PQ-19"]] },
      "Liêm Trinh": { kq: [["Bạn giải tỏa bằng kích thích giác quan như xoa bóp, âm nhạc, món ăn đơn giản. Bạn sợ cuộc sống không có lề lối, quy củ.", "CUNG-10, LT-26"]] },
      "Vũ Khúc": { kq: [["Bạn giải quyết vấn đề bằng tinh thần: làm mới, giải tỏa thế giới tinh thần và thay đổi điều mình đang chấp vào.", "VK-14"]] },
      "Thất Sát": { kq: [["Trong lòng bạn dễ nóng, chỉ là thân thể kìm lại được. Bạn có thấu cảm cao, từ đó sinh bao dung và kiên nhẫn.", "TT-17"]] },
      "Phá Quân": { kq: [["Phúc phần của bạn thể hiện qua những cơ hội thay đổi, những bước ngoặt.", "VCD-PHÚC"]] },
      "Thiên Cơ": { kq: [["Bạn có những vấn đề tinh thần và chuyện quản lý tiền lặp đi lặp lại. Tay trắng rồi vẫn có cơ duyên gây dựng lại.", "TC-10, VCD-PHÚC"]] },
      "Thái Âm": { kq: [["Đời sống tinh thần của bạn nhạy cảm, và cách giữ cân bằng là học mở lòng chia sẻ.", "TA-19"]] },
      "Thiên Lương": { kq: [["Tinh thần của bạn thường vững, bạn gặp người chỉnh lại tâm tánh và khó mất đi sự lương thiện. Trong lòng luôn muốn mang tốt lành cho người khác. Nhưng khi lung lay thì dễ bị sốc.", "VCD-PHÚC, CM-15, TL-09"]] },
      "Cự Môn": { kq: [["Bạn cần nói ra, nói hết là tỉnh. Họ hàng dễ có hiểu lầm, và tinh thần bạn ít nhiều hoài nghi.", "CUNG-10, TA-12"]] },
      "Thái Dương": { kq: [["Tinh thần của bạn hướng lạc quan: giữa cách nghĩ làm mình trầm và cách nghĩ làm mình vui, bạn chọn vui.", "TD-13"]] }
    },
    HOA: {
      "Hóa Khoa": ["Hóa Khoa ở cung Phúc Đức: bạn biết tự điều chỉnh tinh thần, và qua vui chơi, hoạt động tinh thần mà lấy lại tỉnh táo.", "TH4-05, TH4-06"],
      "Hóa Kỵ": ["Hóa Kỵ ở cung Phúc Đức: vui buồn thất thường, đang vui gặp chuyện là hụt hẫng. Qua đủ biến động, bạn có tinh thần rất vững và phục hồi tốt.", "TH4-05"]
    },
    PHU: {
      "Địa Không": ["Địa Không ở cung Phúc Đức: đời sống tinh thần khá cực, bạn dễ chấp vào đúng một điều và khó bảo vệ mình trước lời công kích. Nên có thời gian ở một mình.", "VCD-PHÚC, PHÚC-ĐỊA-KHÔNG"],
      "Quốc Ấn": ["Quốc Ấn ở cung Phúc Đức: trong lòng bạn muốn người ta nhớ đến mình.", "VS-11"],
      "Phi Liêm": ["Phi Liêm ở cung Phúc Đức: bạn cần học cách nghĩ lại những gì mình đã nghĩ.", "VS-11"],
      "Thiên Quan": ["Thiên Quan ở cung Phúc Đức: có thể trong dòng họ từng có người giúp rất nhiều người.", "BT-12"],
      "Thiên Phúc": ["Thiên Phúc ở cung Phúc Đức: có thể trong dòng họ từng có người giúp rất nhiều người, và bạn được hưởng.", "BT-12"],
      "Thiên Không": ["Thiên Không ở cung Phúc Đức: có giai đoạn bạn quên chăm sóc tinh thần, rồi lấy lại và hiểu ra.", "BT-15"]
    },
    TS: {
      "Bệnh": ["Vòng Trường Sinh ở cung Phúc Đức cho thấy tinh thần của bạn khá thất thường.", "TS-05"],
      "Thai": ["Thai ở cung Phúc Đức: ý nghĩ khởi đầu của bạn ít ác ý, còn hành động thì xem Mệnh, Thân.", "TS-05"]
    },
    hamMenh: true,
    CHI_NC: {
      "Dần": "Đông Phương Dược Sư, gắn với sự cho đi", "Mão": "Đông Phương Dược Sư, gắn với sự cho đi",
      "Tỵ": "Nam Phương Bảo Sinh, gắn với bảo vệ và hy sinh", "Ngọ": "Nam Phương Bảo Sinh, gắn với bảo vệ và hy sinh",
      "Thân": "A Di Đà, gắn với sự tĩnh tâm", "Dậu": "A Di Đà, gắn với sự tĩnh tâm",
      "Hợi": "Bất Không Thành Tựu, đưa tâm về tĩnh lặng", "Tý": "Bất Không Thành Tựu, đưa tâm về tĩnh lặng",
      "Thìn": "Thích Ca, gắn với sự đủ đầy từ bên trong", "Tuất": "Thích Ca, gắn với sự đủ đầy từ bên trong", "Sửu": "Thích Ca, gắn với sự đủ đầy từ bên trong", "Mùi": "Thích Ca, gắn với sự đủ đầy từ bên trong"
    },
    VCD: {
      la: ["Cung Phúc Đức không có chính tinh. Đây không phải là vô phúc, có khi còn là dấu hiệu tốt, và phải xem thêm sao phụ trong cung.", "VCD-PHÚC"],
      ketQua: [
        ["Bạn linh hoạt trong cách cân bằng tinh thần, nhưng ít để tâm chăm sóc nó, chỉ khi có vấn đề mới để ý.", "VCD-PHÚC"],
        ["Bạn kể chuyện hơi lan man, khó cô đọng tâm tư, và động cơ hành động không cố định.", "VCD-PHÚC"]
      ],
      nenLam: [["Viết nhật ký, chụp ảnh hoặc ghi lại để nhìn lại đời sống tinh thần của mình.", "VCD-PHÚC"]]
    }
  };

  D["Phụ Mẫu"] = {
    id: "phumau", so: "XVI",
    la: ["Cung Phụ Mẫu nói về hình ảnh cha mẹ, trưởng bối, cấp trên trong mắt bạn. Cung này còn là cách bạn phản ứng với tình huống, cách nghĩ về xã hội, điều giúp bạn trấn tĩnh khi căng thẳng, và kiểu người có thể dẫn dắt bạn.", "PHỤ-01, PHỤ-02, PHỤ-TẬT-01"],
    dau: [["Phần này nói về cảm nhận và cách bạn phản ứng, không phải lời nhận xét về cha mẹ bạn, cũng không nói gì về sức khỏe của họ.", "CUNG-07, B5"]],
    viSao: ["Quan hệ tốt ở đây cũng phản ánh năng lực của bạn: độ hiểu chuyện và sự lanh lợi khi gặp tình huống. Sao ở cung này là kiểu người có thể làm người dẫn dắt bạn.", "CUNG-07, PHỤ-01, VK-21"],
    nen: ["Tìm một người dẫn dắt mang màu sao này, không nhất thiết là người có sao đó ở Mệnh.", "PHỤ-TẬT-01, TL-15"],
    linhVuc: "cách phản ứng và quan hệ với người đi trước",
    SAO: {
      "Tử Vi": { kq: [["Bạn rất chọn trưởng bối và muốn người chỉ ra phải làm gì. Bạn cảm nhận cấp trên có trật tự, kiên định nhưng khó đổi quan điểm.", "TC-17"]] },
      "Thiên Phủ": { kq: [["Bạn rất thương cha mẹ, cấp trên nhưng sâu trong lòng mong được hồi đáp. Cung đẹp thì phản xạ của bạn là đón nhận và nhận trách nhiệm về mình, nhiều sát tinh thì dễ phủ nhận.", "TP-05, TP-12"]] },
      "Thiên Tướng": { kq: [["Bạn muốn gây ấn tượng với cha mẹ, cấp trên và dễ hứa với họ. Khi căng thẳng, người ở lại và rất điềm tĩnh là người giúp bạn trấn tĩnh.", "TT-11, PHỤ-02"]] },
      "Liêm Trinh": { kq: [["Trưởng bối của bạn nghiêm và khó tính, điều này có thể tạo cảm giác khó chịu.", "LT-26"]] },
      "Vũ Khúc": { kq: [["Bạn mong được cha mẹ cổ vũ, động viên. Sao sáng thì phản xạ từ tốn, có tính toán, thế hãm thì phản xạ vội.", "VK-14, CUNG-09"]] },
      "Thất Sát": { kq: [["Bạn phản ứng vì bị kích động hoặc vì thấu cảm.", "VCD-PHỤ"]] },
      "Phá Quân": { kq: [["Bạn hơi tự vẽ ra cách mình nên phản ứng với xã hội. Ký ức về người đi trước dễ phình lên theo cảm xúc, không phải chuyện đó không có thật. Sao sáng thì đỡ hơn.", "PQ-18"]] },
      "Tham Lang": { kq: [["Bạn phản ứng dựa trên cách hiểu câu chuyện, và người chịu nghe là người giúp bạn trấn tĩnh. Bạn cũng cần học kết nối các ý tưởng thành một con đường.", "VCD-PHỤ, PHỤ-02, CM-30"]] },
      "Thiên Cơ": { kq: [["Cha mẹ có thể hay so bạn với người khác.", "TC-13"]] },
      "Thái Âm": { kq: [["Cha mẹ đầu tư cho bạn rất nhiều, kèm theo đòi hỏi về tình cảm, và đây là gốc của cảm giác nặng trách nhiệm.", "TP-10"]] },
      "Thiên Lương": { kq: [["Cha mẹ có hàm dưỡng, nên bạn sinh tính nhẫn nhịn. Người đi trước hay xét nét tiểu tiết và muốn chỉnh bạn, và bạn nhìn xã hội như một hệ thống thứ bậc.", "TT-17, CUNG-10"]] },
      "Cự Môn": { kq: [["Người phản ánh thực trạng cho bạn thấy là người giúp bạn trấn tĩnh.", "PHỤ-02"]] },
      "Thái Dương": { kq: [["Vào lĩnh vực nào, bạn cũng cần một người dẫn dắt có nền tảng và tầm nhìn dài hạn để học theo.", "VK-21"]] }
    },
    HOA: {
      "Hóa Lộc": ["Hóa Lộc ở cung Phụ Mẫu: bạn nói chuyện vui vẻ, hài hước được với cha mẹ.", "TH4-05"],
      "Hóa Kỵ": ["Hóa Kỵ ở cung Phụ Mẫu: bạn rất lo cho cha mẹ nhưng cách lo dễ gây hiểu nhầm, bạn hay nhịn và hay suy diễn lời của họ.", "TH4-05"]
    },
    PHU: {
      "Địa Không": ["Địa Không ở cung Phụ Mẫu: bạn rất thương cha mẹ nhưng đụng vào một hồi thì dễ cay. Giấy tờ, thủ tục học tập rất dễ làm bạn nản.", "KK-05"],
      "Địa Kiếp": ["Địa Kiếp ở cung Phụ Mẫu: bạn rất thương cha mẹ nhưng đụng vào một hồi thì dễ cay, và có lúc phản ứng cực đoan với tình huống.", "KK-05, PQ-23"],
      "Kình Dương": ["Kình Dương ở cung Phụ Mẫu: cấp trên có thể gây áp lực, khó nhận giúp đỡ từ họ.", "KK-11"],
      "Đà La": ["Đà La ở cung Phụ Mẫu: cấp trên có thể gây áp lực, khó nhận giúp đỡ từ họ.", "KK-11"],
      "Linh Tinh": ["Linh Tinh ở cung Phụ Mẫu: cấp trên có thể gây áp lực, khó nhận giúp đỡ từ họ.", "KK-11"],
      "Hỏa Tinh": ["Hỏa Tinh ở cung Phụ Mẫu: cấp trên có thể gây áp lực, khó nhận giúp đỡ từ họ.", "KK-11"],
      "Thiên Hình": ["Thiên Hình ở cung Phụ Mẫu: dễ căng thẳng trong chuyện kỷ luật với người đi trước.", "BT-09"],
      "Địa Giải": ["Địa Giải ở cung Phụ Mẫu: người đi trước của bạn có tâm địa hiền.", "PT-GIẢI-01"],
      "Đại Hao": ["Đại Hao ở cung Phụ Mẫu: bạn hao cho người nhà khi đã kiếm tiền, hoặc người nhà đầu tư cho bạn khi chưa kiếm tiền.", "VS-09"],
      "Tiểu Hao": ["Tiểu Hao ở cung Phụ Mẫu: bạn hao cho người nhà khi đã kiếm tiền, hoặc người nhà đầu tư cho bạn khi chưa kiếm tiền.", "VS-09"]
    },
    TS: {
      "Lâm Quan": ["Lâm Quan ở cung Phụ Mẫu: bạn thể hiện trí thông minh và thích kể về cấp trên.", "TS-05"],
      "Đế Vượng": ["Đế Vượng ở cung Phụ Mẫu: cấp trên, cha mẹ giỏi, bạn dựa được vào họ.", "TS-05"],
      "Quan Đới": ["Quan Đới ở cung Phụ Mẫu: bạn có thể tự than về cha mẹ, nhưng người khác nói thì không được.", "TS-11"]
    },
    CHI: { "Dậu": ["Cung Phụ Mẫu ở Dậu: khi đụng chuyện với người đi trước, bạn cần khéo vì dễ bật lại.", "GT-01"] },
    VCD: {
      la: ["Cung Phụ Mẫu không có chính tinh. Ý kiến của cha mẹ với bạn chỉ để tham khảo, và bạn khó dựa vào họ, do không muốn hoặc không nhờ được.", "VCD-PHỤ"],
      ketQua: [
        ["Bạn phản ứng linh hoạt, làm với cấp trên nào cũng được, nhưng cũng có lúc không phản ứng kịp hoặc chậm hiểu.", "VCD-PHỤ, VCD-02"],
        ["Bạn giữ nguyên cảm nhận của mình, không dễ đồng thuận dù không phản bác ra mặt.", "VCD-PHỤ"]
      ],
      nenLam: [["Khi tình huống đột ngột, cho mình một nhịp để hiểu rồi mới phản ứng.", "VCD-PHỤ, VCD-02"]]
    }
  };

  var SAT = ["Kình Dương", "Đà La", "Địa Không", "Địa Kiếp", "Linh Tinh", "Hỏa Tinh"];
  var CHUNG = {
    moiSao: "Sao {sao} ở đây: tính {tk} lộ ra trong {lv}. Phần riêng cho sao này ở cung {cung} chưa có trong bài giảng.",
    capThieu: "Phần riêng cho cặp {cap} ở cung {cung} chưa có trong bài giảng, nên ở đây đọc theo từng sao.",
    chuaCo: "Phần về {ds} ở cung {cung} chưa có trong bài giảng.",
    ham: ["Chính tinh ở thế hãm: không mất năng lực, chỉ kém ổn định, lúc có lúc không, nên bình tĩnh trước các quyết định ở khía cạnh này.", "TD-10, HÃM-02"],
    sang: ["Sao đang sáng mà gặp {tt} thì dễ bất ổn, không phải mất sao: tính chất của sao vẫn còn, chỉ khó phát huy đều.", "TD-10, TẮC-01"],
    triet: ["Có Triệt: bạn có lúc bỏ qua khía cạnh này, và cung hoạt động không đều, chứ không phải là mất đi.", "TT-01, MÃ-04"],
    tuan: ["Có Tuần: bạn hay nghĩ đến khía cạnh này, và chuyện ở đây dễ lặp lại.", "TT-01"],
    dinh: ["Tuần hoặc Triệt vắt qua cả cung {cung}: chuyện ở hai khía cạnh này dễ dính vào nhau.", "PT-TT-01"],
    thanCu: "Cung Thân cũng ở đây, nên đọc thêm phần cung Thân ở trên.",
    doc: "Nên đọc thêm: {ds}.",
    docMa: "VCD-08, HUYNH-01",
    vcdVi: ["Cung này không có chính tinh nên phải đọc thêm cung đối diện và hai cung giáp. Sao ở cung đối diện cho biết cách bạn cư xử và điều bạn hướng tới, không phải tính cách của người ở cung này.", "VCD-08, HUYNH-01"],
    hocCung: "Bạn học được nhiều từ kiểu người mang màu này: {ds}.",
    phucMenh: ["Sao {phuc} ở Phúc Đức là điều cần hàm dưỡng cho sao {menh} ở Mệnh.", "PHÚC-02"],
    phat: "Có quan niệm rằng người có cung Phúc Đức ở {chi} hợp tìm hiểu {phat}. Đây chỉ là gợi ý, không phải duyên số cố định.",
    phatMa: "PHÚC-PHẬT-01",
    // Quy tắc chung, dùng khi cung chưa có câu riêng cho sao đó.
    hoaChung: {
      "Hóa Lộc": ["Có Hóa Lộc: sự việc ở khía cạnh này hay chuyển biến có lợi, và bạn có hứng thú với nó.", "TH4-04"],
      "Hóa Quyền": ["Có Hóa Quyền: bạn xông xáo can thiệp, thúc đẩy khía cạnh này, và cũng dễ lấn át.", "TH4-07"],
      "Hóa Khoa": ["Có Hóa Khoa: làm việc ở khía cạnh này giúp bạn tỉnh ra và cân chỉnh lại.", "TH4-06"],
      "Hóa Kỵ": ["Có Hóa Kỵ: nơi này hay biến động bất ngờ và làm bạn lo, nhưng về lâu dài lại củng cố năng lực của bạn ở đây.", "TH4-05"]
    },
    phuChung: {
      "Tang Môn": ["Có Tang Môn: bạn hay chứng kiến những lần kết thúc ở khía cạnh này.", "BT-04"],
      "Thiên Khốc": ["Có Thiên Khốc: ở khía cạnh này khó phân biệt thật giả, nên kiểm chứng kỹ.", "BT-06"],
      "Thiên Hư": ["Có Thiên Hư: ở khía cạnh này khó phân biệt thật giả, nên kiểm chứng kỹ.", "BT-06"],
      "Cô Thần": ["Có Cô Thần: người ở khía cạnh này dễ tổn thương, hai bên dễ khó hiểu nhau.", "TD-16, BT-07"],
      "Quả Tú": ["Có Quả Tú: người ở khía cạnh này dễ tổn thương, hai bên dễ khó hiểu nhau.", "TD-16, BT-07"]
    },
    satNgam: ["Có {sao} ở đây: ảnh hưởng thường ngầm, nằm bên trong nhiều hơn là lộ ra ngoài.", "ST-02"],
    cungNgam: ["Huynh Đệ", "Tử Tức", "Nô Bộc", "Điền Trạch", "Phụ Mẫu"]
  };

  function noi(ds) { return ds.length < 2 ? ds.join("") : ds.slice(0, -1).join(", ") + " và " + ds[ds.length - 1]; }
  function them(ds, x) { if (x && !ds.some(function (y) { return y[0] === x[0]; })) ds.push(x); }

  TV.luanCung = function (tenCung, la) {
    var M = TV.LUAN_MENH_DATA, cfg = D[tenCung], i = 0;
    la.cung.forEach(function (x, k) { if (x.ten === tenCung) i = k; });
    var c = la.cung[i], tenPhu = c.phu.map(function (s) { return s.ten; });
    var d = { la: cfg.la, chi: c.chi, ten: tenCung, id: cfg.id, so: cfg.so, sao: c.sao.map(function (s) { return { ten: s.ten, doSang: s.doSang }; }), ketQua: [], viSao: [cfg.viSao], nenLam: [], ghi: [], nangCao: [], ghiDau: (cfg.dau || []).slice() };
    if (c.laThan) d.ghiDau.push([CHUNG.thanCu, "THAN-07"]);

    if (c.sao.length) {
      c.sao.forEach(function (s) {
        var r = cfg.SAO[s.ten];
        if (r) {
          r.kq.forEach(function (x) { them(d.ketQua, x); });
          (r.nen || []).forEach(function (x) { them(d.nenLam, x); });
        } else {
          them(d.ketQua, [CHUNG.moiSao.replace("{sao}", s.ten).replace("{tk}", M.SAO[s.ten].tuKhoa).replace("{lv}", cfg.linhVuc).replace("{cung}", tenCung), "MENH-10"]);
        }
      });
      them(d.nenLam, cfg.nen);
      if (c.sao.length === 2) {
        var cap = M.CAP[M.khoaCap(c.sao[0].ten, c.sao[1].ten)];
        d.cap = cap ? cap.ten : "";
        them(d.ghi, [CHUNG.capThieu.replace("{cap}", d.cap).replace("{cung}", tenCung), "CT-02"]);
      }
      if (c.sao.some(function (s) { return s.doSang === "H"; })) them(d.ghi, CHUNG.ham);
      var tt = [c.tuan ? "Tuần" : "", c.triet ? "Triệt" : ""].filter(Boolean);
      if (tt.length && c.sao.some(function (s) { return s.doSang === "M" || s.doSang === "V"; })) them(d.ghi, [CHUNG.sang[0].replace("{tt}", noi(tt)), CHUNG.sang[1]]);
      var mo = c.sao.map(function (s) { return M.SAO[s.ten].tuKhoa; });
      if (tenCung === "Phụ Mẫu") d.nangCao.push([CHUNG.hocCung.replace("{ds}", noi(mo)), "PHỤ-TẬT-01"]);
    } else {
      d.vcd = true;
      d.la = cfg.VCD.la;
      d.ketQua = cfg.VCD.ketQua.slice();
      d.viSao = [CHUNG.vcdVi];
      d.nenLam = cfg.VCD.nenLam.slice();
      them(d.nenLam, cfg.nen);
      if (cfg.VCD.sat && SAT.some(function (x) { return tenPhu.indexOf(x) >= 0; })) them(d.ghi, cfg.VCD.sat);
      d.doc = [[CHUNG.doc.replace("{ds}", [la.cung[(i + 6) % 12], la.cung[(i + 11) % 12], la.cung[(i + 1) % 12]].map(M.moTaCung).join("; ")), CHUNG.docMa]];
    }

    if (cfg.hamMenh && c.sao.length) {
      var cM = la.cung[la.raw.menh];
      if (cM.sao.length) d.ghi.push([CHUNG.phucMenh[0].replace("{phuc}", noi(c.sao.map(function (s) { return s.ten; }))).replace("{menh}", noi(cM.sao.map(function (s) { return s.ten; }))), CHUNG.phucMenh[1]]);
    }
    if (cfg.CHI) them(d.ghi, cfg.CHI[c.chi]);
    var hoaRieng = cfg.HOA || {};
    Object.keys(CHUNG.hoaChung).forEach(function (h) { if (tenPhu.indexOf(h) >= 0) them(d.ghi, hoaRieng[h] || CHUNG.hoaChung[h]); });
    var daLuan = [];
    Object.keys(cfg.PHU || {}).forEach(function (p) { if (tenPhu.indexOf(p) >= 0) { them(d.ghi, cfg.PHU[p]); daLuan.push(p); } });
    Object.keys(CHUNG.phuChung).forEach(function (p) { if (tenPhu.indexOf(p) >= 0 && daLuan.indexOf(p) < 0) { them(d.ghi, CHUNG.phuChung[p]); daLuan.push(p); } });
    if (CHUNG.cungNgam.indexOf(tenCung) >= 0) {
      var satCon = SAT.filter(function (x) { return tenPhu.indexOf(x) >= 0 && daLuan.indexOf(x) < 0; });
      if (satCon.length) { them(d.ghi, [CHUNG.satNgam[0].replace("{sao}", noi(satCon)), CHUNG.satNgam[1]]); daLuan = daLuan.concat(satCon); }
    }
    if (cfg.satNhieu && SAT.filter(function (x) { return tenPhu.indexOf(x) >= 0; }).length >= 3) them(d.ghi, cfg.satNhieu);
    if (cfg.TUAN_TRIET && (c.tuan || c.triet)) them(d.ghi, [cfg.TUAN_TRIET[0].replace("{tt}", noi([c.tuan ? "Tuần" : "", c.triet ? "Triệt" : ""].filter(Boolean))), cfg.TUAN_TRIET[1]]);
    if (c.triet && !cfg.TUAN_TRIET) them(d.ghi, CHUNG.triet);
    if (c.tuan && !cfg.TUAN_TRIET) them(d.ghi, cfg.TUAN || CHUNG.tuan);
    [(i + 11) % 12, (i + 1) % 12].forEach(function (j) {
      var n = la.cung[j];
      if ((c.tuan && n.tuan) || (c.triet && n.triet)) them(d.ghi, [CHUNG.dinh[0].replace("{cung}", n.ten), CHUNG.dinh[1]]);
    });
    if (cfg.TS && cfg.TS[c.truongSinh]) them(d.ghi, cfg.TS[c.truongSinh]);
    if (cfg.giapSat) {
      var gp = cfg.giapSat.sao.filter(function (x) { return la.cung[(i + 11) % 12].phu.concat(la.cung[(i + 1) % 12].phu).some(function (s) { return s.ten === x; }); });
      if (gp.length) them(d.ghi, [cfg.giapSat.t[0].replace("{sao}", noi(gp)), cfg.giapSat.t[1]]);
    }
    if (cfg.nangCao && (cfg.nangCaoKhi || []).some(function (x) { return tenPhu.indexOf(x) >= 0; })) cfg.nangCao.forEach(function (x) { d.nangCao.push(x); });
    if (cfg.CHI_NC) d.nangCao.push([CHUNG.phat.replace("{chi}", c.chi).replace("{phat}", cfg.CHI_NC[c.chi]), CHUNG.phatMa]);

    var boQua = Object.keys(CHUNG.hoaChung), chuaCo = tenPhu.filter(function (x) { return daLuan.indexOf(x) < 0 && boQua.indexOf(x) < 0; });
    if (chuaCo.length) d.nangCao.push([CHUNG.chuaCo.replace("{ds}", noi(chuaCo)).replace("{cung}", tenCung), "B14"]);
    return d;
  };

  TV.LUAN_CUNG_DATA = D;
  TV.LUAN_CUNG_CHUNG = CHUNG;
})();
