/* Dữ liệu hợp bàn: 7 nhóm quan hệ, lĩnh vực 12 cung, lời Tứ Hóa bay, 5 nét tính cách.
   Nhóm cung, lời phi hóa và gợi ý hóa giải là phần ứng dụng ghép; phi hóa đầy đủ không nằm trong bài giảng.
   5 nét tính cách lấy từ sổ tay sao (mã nguồn ghi ở từng dòng). */
window.TV = window.TV || {};
(function (TV) {
  var HB = TV.hopBan = TV.hopBan || {};

  // xet: cung nên đọc; bay: cung lấy can để phi; cheo: cặp [cung của người này, cung của người kia], tính cả hai chiều
  HB.NHOM = [
    { id: "tinhcam", viec: ["Mỗi tuần dành một buổi nói chuyện không điện thoại.", "Nói điều mình cần, đừng chờ người kia đoán.", "Chuyện tiền chung ghi ra và thống nhất trước."], ten: "Tình cảm và hôn nhân", ai: "hẹn hò, người yêu, vợ chồng, tái hôn", hoi: "Hai người bù cho nhau điều gì, hay gãy giao tiếp ở đâu?",
      xet: ["Phu Thê", "Mệnh", "Thân", "Phúc Đức", "Tài Bạch", "Điền Trạch"], bay: ["Mệnh", "Phu Thê"], cheo: [["Phu Thê", "Phu Thê"], ["Phu Thê", "Mệnh"], ["Phúc Đức", "Phúc Đức"]] },
    { id: "giadinh", vai: {"chonTren": "Bạn là cha mẹ, bậc trên", "chonDuoi": "Bạn là con, bậc dưới", "tren": "bậc trên", "duoi": "bậc dưới", "cungTren": "Tử Tức", "cungDuoi": "Phụ Mẫu"}, viec: ["Chia việc nhà và khoản đóng góp thành lời rõ ràng.", "Góp ý chọn lúc riêng, không nói trước đông người.", "Tôn trọng phần riêng của mỗi thế hệ."], ten: "Gia đình và huyết thống", ai: "cha mẹ và con, ông bà và cháu, anh chị em, thông gia", hoi: "Khác thế hệ ở đâu, nên ở gần hay tự lập, ai lo việc gì?",
      xet: ["Phụ Mẫu", "Tử Tức", "Huynh Đệ", "Điền Trạch", "Phúc Đức"], bay: ["Mệnh", "Phụ Mẫu", "Tử Tức"], cheo: [["Phụ Mẫu", "Mệnh"], ["Tử Tức", "Mệnh"], ["Huynh Đệ", "Huynh Đệ"], ["Điền Trạch", "Điền Trạch"]] },
    { id: "kinhdoanh", viec: ["Viết ra ai quyết việc nào, ai giữ tiền.", "Mọi khoản góp, khoản chi đều có giấy.", "Hẹn lịch soát sổ cố định, kể cả khi đang thuận."], ten: "Kinh doanh và tài chính chung", ai: "đồng sáng lập, góp vốn, khách hàng lớn, đầu tư chung", hoi: "Ai quyết cuối, ai giữ tiền, bổ trợ hay giẫm chân nhau?",
      xet: ["Tài Bạch", "Quan Lộc", "Điền Trạch", "Nô Bộc", "Huynh Đệ"], bay: ["Mệnh", "Nô Bộc", "Huynh Đệ"], cheo: [["Tài Bạch", "Tài Bạch"], ["Quan Lộc", "Quan Lộc"], ["Nô Bộc", "Mệnh"]] },
    { id: "congso", vai: {"chonTren": "Bạn là cấp trên", "chonDuoi": "Bạn là cấp dưới", "tren": "cấp trên", "duoi": "cấp dưới", "cungTren": "Nô Bộc", "cungDuoi": "Phụ Mẫu"}, viec: ["Giao việc bằng đầu ra và hạn cụ thể.", "Hẹn giờ góp ý riêng, nói việc chứ không phán người.", "Chốt cách báo cáo: qua đâu, bao lâu một lần."], ten: "Công sở và tổ chức", ai: "cấp trên và cấp dưới, đồng nghiệp, nhóm dự án", hoi: "Cách dẫn dắt có khớp cách nghe góp ý, chịu áp lực cùng nhau ra sao?",
      xet: ["Quan Lộc", "Nô Bộc", "Phụ Mẫu", "Thiên Di"], bay: ["Mệnh", "Nô Bộc", "Phụ Mẫu"], cheo: [["Quan Lộc", "Quan Lộc"], ["Nô Bộc", "Mệnh"], ["Phụ Mẫu", "Mệnh"]] },
    { id: "hocthuat", vai: {"chonTren": "Bạn là người dạy", "chonDuoi": "Bạn là người học", "tren": "người dạy", "duoi": "người học", "cungTren": "Tử Tức", "cungDuoi": "Phụ Mẫu"}, viec: ["Thống nhất mục tiêu học và cách kiểm tra.", "Người dạy nói rõ chuẩn, người học hỏi lại khi chưa hiểu.", "Ghi lại điều đã làm được sau mỗi chặng."], ten: "Học thuật và dẫn dắt", ai: "người dạy và người học, mentor và mentee, tiền bối và hậu bối", hoi: "Học theo khuôn hay tự do, đỡ nhau được gì về hiểu biết và uy tín?",
      xet: ["Phụ Mẫu", "Tử Tức", "Phúc Đức"], bay: ["Mệnh", "Phụ Mẫu", "Tử Tức"], cheo: [["Phụ Mẫu", "Mệnh"], ["Tử Tức", "Mệnh"], ["Phúc Đức", "Phúc Đức"]] },
    { id: "banbe", viec: ["Tách tình bạn với chuyện tiền bạc.", "Nói trước giới hạn thời gian và sự giúp đỡ.", "Chủ động hỏi thăm khi thấy người kia im lặng."], ten: "Bạn bè và cộng đồng", ai: "bạn thân, tri kỷ, hàng xóm, nhóm cùng sở thích", hoi: "Nâng đỡ tinh thần hay làm hao tiền, hao sức?",
      xet: ["Huynh Đệ", "Nô Bộc", "Phúc Đức"], bay: ["Mệnh", "Huynh Đệ", "Nô Bộc"], cheo: [["Huynh Đệ", "Mệnh"], ["Nô Bộc", "Mệnh"], ["Phúc Đức", "Phúc Đức"]] },
    { id: "hiendai", viec: ["Thỏa thuận việc chung, tiền chung bằng lời rõ hoặc trên giấy.", "Giữ không gian riêng cho mỗi người.", "Hẹn cách liên lạc khi xa nhau."], ten: "Quan hệ hiện đại và ngoại lệ", ai: "cặp đồng giới, sống chung, yêu xa, song sinh", hoi: "Hai người hợp nhau ở nếp sống và tinh thần đến đâu?",
      xet: ["Mệnh", "Phúc Đức", "Điền Trạch", "Tài Bạch"], bay: ["Mệnh", "Phu Thê", "Tật Ách"], cheo: [["Mệnh", "Mệnh"], ["Phúc Đức", "Phúc Đức"], ["Điền Trạch", "Điền Trạch"], ["Tài Bạch", "Tài Bạch"]] }
  ];

  HB.LINH_VUC = {
    "Mệnh": "con người và cách sống", "Phụ Mẫu": "chuyện với bề trên, giấy tờ, học hành", "Phúc Đức": "tinh thần, nếp nghĩ, họ hàng",
    "Điền Trạch": "nhà cửa, tài sản giữ được", "Quan Lộc": "công việc", "Nô Bộc": "bạn bè, người làm cùng", "Thiên Di": "chuyện ra ngoài, giao thiệp",
    "Tật Ách": "sức khỏe, lúc khó khăn", "Tài Bạch": "tiền bạc", "Tử Tức": "con cái, học trò, sản phẩm làm ra", "Phu Thê": "quan hệ đôi lứa, người gắn bó", "Huynh Đệ": "anh em, người ngang vai, vốn chung"
  };
  HB.HOA = [
    { ten: "Hóa Lộc", y: "đem thuận lợi, dễ chịu cho" },
    { ten: "Hóa Quyền", y: "thúc đẩy, muốn dẫn dắt" },
    { ten: "Hóa Khoa", y: "đỡ lời, làm dịu, giữ thể diện cho" },
    { ten: "Hóa Kỵ", y: "gây bận lòng, ràng buộc cho" }
  ];
  HB.GOI_Y = {
    "Mệnh": "Nói rõ điều mình cần; không đoán ý thay nhau.", "Phụ Mẫu": "Việc giấy tờ thì ghi lại; góp ý với bề trên chọn lúc riêng.",
    "Phúc Đức": "Chừa thời gian yên tĩnh riêng; đừng tranh cãi khi đang mệt.", "Điền Trạch": "Tài sản chung đứng tên, chia phần rõ trên giấy.",
    "Quan Lộc": "Chia lĩnh vực phụ trách; thống nhất ai quyết việc nào.", "Nô Bộc": "Tách chuyện bạn bè với chuyện tiền; nói trước giới hạn giúp đỡ.",
    "Thiên Di": "Báo trước lịch đi lại; lúc xa nhau hẹn giờ liên lạc.", "Tật Ách": "Nhắc nhau nghỉ và khám định kỳ; đây là luận, thực tế quan trọng hơn.",
    "Tài Bạch": "Sổ thu chi chung, khoản lớn phải cả hai đồng ý.", "Tử Tức": "Thống nhất cách dạy, cách giao việc trước khi nói với người dưới.",
    "Phu Thê": "Hẹn giờ nói chuyện khó; nói việc, không phán người.", "Huynh Đệ": "Góp vốn, vay mượn đều có giấy, có hạn."
  };

  // [nét, [[sao, điều kiện thêm, mã sổ tay]]]
  HB.NET = [
    ["Hay ghen", [["Thiên Cơ", "khi thấy mình chưa đủ tốt", "sổ tay Thiên Cơ"]]],
    ["Nóng nảy", [["Thái Dương", "", "TDG-02"], ["Thất Sát", "", "sổ tay Thất Sát"], ["Kình Dương", "sát tinh", "sổ tay Vũ Khúc, Thiên Cơ"], ["Đà La", "sát tinh", "sổ tay Vũ Khúc, Thiên Cơ"], ["Hỏa Tinh", "sát tinh", "sổ tay Vũ Khúc, Thiên Cơ"], ["Linh Tinh", "sát tinh", "sổ tay Vũ Khúc, Thiên Cơ"]]],
    ["Tự ái cao", [["Liêm Trinh", "khi lòng tự trọng bị đụng", "sổ tay Liêm Trinh"], ["Hóa Quyền", "quyền tinh", "sổ tay Liêm Trinh, Thiên Tướng"], ["Quốc Ấn", "quyền tinh", "sổ tay Liêm Trinh, Thiên Tướng"]]],
    ["Đặt bản thân lên trước", [["Vũ Khúc", "khi tính toán quá mức tự vệ", "sổ tay Vũ Khúc"]]],
    ["Nói nhiều", [["Thái Âm", "ở nơi thấy an toàn", "sổ tay Thái Âm"]]]
  ];
})(window.TV);
