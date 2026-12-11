/* Lời luận cung Quan Lộc. Bản nháp chờ duyệt.
   Quy ước giống luan-menh.js: mỗi câu là [lời, mã quy tắc]; SUY = [Mình suy ra], chờ Sang duyệt.
   QUAN-01: không kết luận nghề chỉ từ cung Quan, nghề phải xem cả Mệnh, Tài, Quan, nhất là sao ở Mệnh. */
(function () {
  "use strict";
  var TV = window.TV = window.TV || {};

  var CHUNG = {
    la: ["Cung Quan Lộc nói về cách bạn khi đụng vào công việc, chỗ đứng và chuyên môn của bạn, cùng điều bạn coi là sứ mệnh: việc không ai nhờ bạn cũng tự làm. Đây không phải cung duy nhất về nghề, muốn biết nghề cần đọc cùng Mệnh và Tài Bạch.", "QUAN-01, CUNG-01"],
    viSao: ["Tính ở cung này thường lộ ra nơi bạn học và làm, nên người ở chỗ làm có thể thấy bạn khác với người ở nhà.", "QUAN-01, TC-13"],
    nen: ["Khi chọn nghề, hãy đọc cung này cùng cung Mệnh và Tài Bạch, đừng quyết chỉ từ một cung.", "QUAN-01"],
    capThieu: ["Phần riêng cho cặp {cap} ở cung Quan Lộc chưa có trong bài giảng, nên ở đây đọc theo từng sao.", "CT-02"],
    chuaCo: "Phần về {ds} ở cung Quan Lộc chưa có trong bài giảng.",
    thanCu: ["Cung Thân cũng ở đây: bạn dốc hết tâm sức cho công việc, và đổi nghề, đổi chuyên môn là đổi cả tính.", "THANCU-03, THANCU-04"],
    khoHan: ["Thái Dương ở cung Quan khiến bạn khó ngồi yên: trả lương để ngồi không bạn cũng không chịu. Không nhàn không có nghĩa là khổ hay nghèo.", "TDG-19, TẮC-01"]
  };

  var SAO = {
    "Tử Vi": {
      kq: [
        ["Đụng vào việc là bạn cứng, có trật tự và muốn mình quyết.", "QUAN-01, TV-07"],
        ["Con đường thăng tiến của bạn thường có nhiều cơ hội về chức vụ, vị trí.", "TDG-04"]
      ],
      nen: [["Để lại chỗ cho người khác quyết phần của họ, vì Tử Vi luôn làm tăng cái tôi và khoảng cách.", "TV-07"]]
    },
    "Thiên Phủ": {
      kq: [
        ["Trong việc, bạn giỏi hậu cần, chuẩn bị và giữ cho mọi thứ có sẵn khi cần.", "TP-08"],
        ["Khi được giao một phần việc, bạn coi đó là trách nhiệm phải làm cho tròn, và muốn công bằng trong công việc.", "TP-02, TP-05"]
      ],
      nen: [["Chỉ nhận phần việc mình làm được, đừng nhận cho đủ vai trò.", "TP-02"]]
    },
    "Thiên Tướng": {
      kq: [
        ["Trong việc, bạn trình bày tốt, chú ý hình thức và chịu đựng cao.", "TT-15"],
        ["Người bên cạnh ảnh hưởng nhiều đến công việc của bạn, nên cần xem thêm hai cung giáp.", "TT-10"]
      ],
      nen: [["Chọn kỹ tổ chức và người đi cùng, vì bạn nhẫn nhịn cao và khó bỏ người mình đã chọn theo.", "BỘ-03"]]
    },
    "Liêm Trinh": {
      kq: [
        ["Công việc của bạn thường đòi độ chuẩn cao: kiểm tra, kiểm duyệt, thiết kế, biên tập.", "LT-05"],
        ["Bình thường bạn cười đùa, đụng công việc là nghiêm và khắt khe. Lợi thế của bạn đến từ sự siêng năng, nắm nguyên tắc và quan hệ.", "LT-26"]
      ],
      nen: [["Tính dư thời gian khi cam kết với người khác, nhất là những việc mới.", "LT-27"]]
    },
    "Vũ Khúc": {
      kq: [
        ["Vào việc một thời gian ngắn là bạn bắt kịp, có khi vượt người đi trước.", "VK-08"],
        ["Không nhất thiết làm tài chính. Bạn cũng hợp những lĩnh vực cần phối hợp, như âm nhạc hay thời trang.", "VK-10"]
      ],
      nen: [["Giữ lại niềm vui ban đầu trong công việc, tránh bị cuốn vào guồng.", "VK-19"]]
    },
    "Thất Sát": {
      kq: [
        ["Công việc của bạn có cạnh tranh rất cao, nặng thắng thua.", "TS-04"],
        ["Có những lúc phải tạm gác việc, hoặc thấy đây không phải việc mình muốn. Việc có rồi đi, rồi lại có.", "TS-04"]
      ],
      nen: [["Chuẩn bị sẵn tinh thần và nguồn dự phòng cho những lần đổi việc.", "TS-04"]]
    },
    "Phá Quân": {
      kq: [
        ["Bạn tháo vát, gặp mớ rối là vào tháo gỡ, hợp kỹ thuật và việc tìm giải pháp.", "PQ-06"],
        ["Khó làm một việc cả đời: bạn phải đổi hoặc tự đổi, và tốn nhiều sức cho công việc.", "PQ-24"]
      ],
      viSao: ["Bạn hợp vào chỗ đang bế tắc cần làm lại, còn vào chỗ đang ổn thì dễ xung đột.", "QUAN-02, PQ-15"],
      nen: [["Lúc đầu có thể bị động khi đổi việc. Một thời gian bạn sẽ học được cách chủ động đổi.", "PQ-12"]]
    },
    "Tham Lang": {
      tam: true,
      kq: [["Trong việc, bạn thích học cái mới và hay có ý tưởng về việc có thể làm thêm.", "SPT-02, TC-15"]],
      nen: [["Kết nối các dự án thành một con đường, thay vì mở thêm hoài.", "CM-30"]]
    },
    "Thiên Cơ": {
      kq: [
        ["Bạn không thiếu việc nhưng kén việc. Công việc thường có những khâu lặp đi lặp lại.", "TC-05"],
        ["Việc của bạn có tính chọn lựa: chọn khách, chọn phương án, chọn nơi đầu tư.", "TC-06"]
      ],
      nen: [["Biến phần lặp lại thành cơ hội cải thiện cách làm.", "TC-05"]]
    },
    "Thiên Đồng": {
      kq: [
        ["Bạn phải thích mới muốn làm. Thích thì rất nhiệt tình, không thích thì làm cho có.", "TD-10"],
        ["Bạn dễ được đồng thuận khi làm chung, hợp việc liên quan đến cộng đồng, dịch vụ, và thường thành công khi đi cùng tập thể.", "TD-04, TD-06"]
      ],
      nen: [["Chọn việc mình thật sự thích, và tính cả phần bán ra và giá cả ngay từ đầu.", "TD-10"]]
    },
    "Thái Âm": {
      kq: [
        ["Thăng tiến và lợi ích của bạn đến từ tích lũy dần, không bùng phát.", "TA-02"],
        ["Bạn hợp vị trí âm thầm hơn là lộ rõ, có thể có ảnh hưởng ngầm. Bạn cũng thích quan tâm, khuyên bảo người khác.", "TA-19, CUNG-10"]
      ],
      nen: [["Kiên nhẫn với đà đi lên chậm, đừng so với người phát nhanh.", "TA-02"]]
    },
    "Thiên Lương": {
      kq: [
        ["Công việc của bạn mang tính giải quyết vấn đề cho người khác, cho tập thể: hóa giải khó khăn, giấy tờ, hành chính, nhân sự, chăm sóc.", "TL-09, TL-20"],
        ["Bạn làm việc có hệ thống và trụ cột rõ. Bạn cũng thích chỉnh sửa người khác.", "NH-05, CUNG-10"]
      ],
      nen: [["Giữ một trụ cột chuyên môn rõ ràng, tránh dàn trải.", "NH-05"]]
    },
    "Cự Môn": {
      kq: [
        ["Bạn rất muốn công việc rõ ràng: hứa hẹn cụ thể, lộ trình cụ thể, vì nơi có Cự Môn luôn có phần mông lung.", "CM-13"],
        ["Trong công việc, bạn rất muốn giúp người.", "CM-30"]
      ],
      nen: [["Hỏi rõ và ghi lại những gì đã thỏa thuận ngay từ đầu.", "CM-13"]]
    },
    "Thái Dương": {
      kq: [
        ["Sao này không hẳn nói về chức tước cao. Điều bạn có là không khó kiếm việc, dễ được việc, nên có lợi thế được cất nhắc. Lợi thế thường đến từ danh.", "TDG-04"],
        ["Bạn cầu tiến trong công việc, chú trọng nền móng và nắm tường tận từ căn bản rồi mới xây hệ thống. Thường bạn phải xây từ đầu.", "TDG-24, TDG-28, TA-02"]
      ],
      nen: [["Làm nhỏ trước để nắm các khâu, rồi mới xây lớn.", "TDG-28"]]
    }
  };

  // Sao đi cùng chính tinh trong cung Quan, có quy tắc riêng.
  var SAO_PHU = [
    { sao: "Thái Dương", gap: ["Linh Tinh", "Hỏa Tinh"], t: ["Thái Dương gặp {gap}: óc quan sát và đúc kết tăng lên, bạn ám ảnh việc cải tiến, làm mới mọi thứ. Đổi lại bạn rất nhạy cảm và dễ gặp trục trặc bất ngờ, nên cần không gian và thời gian riêng để tự gỡ.", "TDG-43"] },
    { sao: "Thái Dương", gap: ["Tuần", "Triệt"], t: ["Thái Dương gặp {gap}: bạn dễ thấy mình không được tự chủ, không sở hữu công việc của mình.", "TDG-12, TDG-43"] },
    { sao: "Liêm Trinh", gap: ["Địa Không", "Địa Kiếp", "Kình Dương", "Đà La", "Linh Tinh", "Hỏa Tinh", "Tuần", "Triệt", "Hóa Kỵ"], t: ["Liêm Trinh gặp {gap}: cần kỹ khi ước lượng thời hạn và cam kết, vì dễ nhìn việc hai tuần thành năm ngày.", "LT-27"] },
    { sao: "Thiên Đồng", gap: ["Địa Không", "Địa Kiếp"], t: ["Thiên Đồng gặp {gap}: công việc dễ không suôn sẻ vì mất đồng thuận giữa những người làm chung.", "TD-04"] },
    { sao: "Phá Quân", gap: ["Hóa Lộc"], t: ["Phá Quân gặp Hóa Lộc: bạn làm được nhiều việc cùng lúc.", "PQ-06"] },
    { sao: "Phá Quân", gap: ["Địa Không", "Địa Kiếp", "Kình Dương", "Đà La", "Linh Tinh", "Hỏa Tinh"], t: ["Phá Quân gặp {gap}: bạn tiên phong rất mạnh, kéo người khác phải chạy theo, nên người đến rồi đi và dễ có lời dèm pha.", "KK-11"] },
    { sao: "Thiên Tướng", gap: ["Địa Không", "Địa Kiếp"], t: ["Thiên Tướng gặp {gap}: cân nhắc kỹ hình dung lý tưởng về công việc, vì bức tranh đẹp chưa chắc đã thực tế.", "TT-08"] },
    { sao: "Thiên Tướng", gap: ["Địa Không", "Tuần", "Triệt"], t: ["Thiên Tướng gặp {gap}: thời gian đầu vào nghề dễ chưa được ghi nhận.", "TT-16"] },
    { sao: "Thiên Phủ", gap: ["Địa Kiếp"], t: ["Thiên Phủ gặp Địa Kiếp: dễ nhận trách nhiệm quá sức.", "TP-02"] },
    { sao: "Thiên Phủ", gap: ["Địa Không"], t: ["Thiên Phủ gặp Địa Không: sợ mình không có vai trò nên nhận cả việc không làm được, ảnh hưởng đến uy tín.", "TP-02"] },
    { sao: "Thiên Lương", gap: ["Địa Không"], t: ["Thiên Lương gặp Địa Không: dễ phát triển dàn trải, mất trụ cột chuyên môn.", "NH-05"] }
  ];

  var CHI = {
    "Tý": ["Cung Quan ở Tý: công việc thường có một giai đoạn khổ tận cam lai.", "LV-05"],
    "Ngọ": ["Cung Quan ở Ngọ: bạn làm việc muốn hoàn thiện và đẹp. Thường có giai đoạn phải đứng ra chịu, làm cho người khác rồi mới thu về.", "ĐC-07, LV-05"],
    "Tỵ": ["Cung Quan ở Tỵ: việc này hay kéo theo việc kia. Khi kẹt, hãy xem lại mục đích công việc, không chỉ đổi cách làm.", "ĐC-07"],
    "Mão": ["Cung Quan ở Mão: hay bất an nên dễ vội, cần bình tĩnh sắp xếp trình tự.", "ĐC-07"],
    "Dậu": ["Cung Quan ở Dậu: bạn hay thấy năng lực chuyên môn của mình chưa đủ, dù thực tế không hẳn vậy.", "ĐC-07"],
    "Thân": ["Cung Quan ở Thân: bạn hợp vị trí hậu thuẫn hơn là tranh vị trí đầu.", "BQ-01"],
    "Thìn": ["Cung Quan ở Thìn, nhóm Tứ Mộ: nơi bạn thể hiện sự bình ổn, có tiềm năng cần khai phá.", "MỘ-01"],
    "Tuất": ["Cung Quan ở Tuất, nhóm Tứ Mộ: nơi bạn thể hiện sự bình ổn, có tiềm năng cần khai phá.", "MỘ-01"],
    "Sửu": ["Cung Quan ở Sửu, nhóm Tứ Mộ: nơi bạn thể hiện sự bình ổn, có tiềm năng cần khai phá.", "MỘ-01"],
    "Mùi": ["Cung Quan ở Mùi, nhóm Tứ Mộ: nơi bạn thể hiện sự bình ổn, có tiềm năng cần khai phá.", "MỘ-01"]
  };
  // Thái Dương theo vị trí: ánh sáng khác nhau.
  var TD_CHI = {
    "Tý": ["Thái Dương ở Tý: bạn thường có danh trong phạm vi nhỏ như công ty, địa phương, và thâm trầm hơn. Trên thực tế hay là người cố vấn ngầm hoặc người chỉ dẫn, không trực tiếp đứng ra lãnh đạo.", "TDG-40"],
    "Hợi": ["Thái Dương ở Hợi: bạn thường có danh trong phạm vi nhỏ như công ty, địa phương, và thâm trầm hơn. Trên thực tế hay là người cố vấn ngầm hoặc người chỉ dẫn, không trực tiếp đứng ra lãnh đạo.", "TDG-40"],
    "Ngọ": ["Thái Dương ở Ngọ: bạn thích độc lập, không thích sống dưới bóng người khác, nhưng dễ lấn át. Bài học xuyên suốt là thấu hiểu và trắc ẩn với người xung quanh.", "TDG-39"]
  };

  var HOA = {
    "Hóa Lộc": ["Hóa Lộc ở cung Quan: chưa chắc có chức tước, nhưng bạn hứng thú với công việc, thích học cái mới và thử nhiều cách.", "TH4-04"],
    "Hóa Quyền": ["Hóa Quyền ở cung Quan: chỉ là xông xáo, không hẳn là quyền lực. Bạn đứng lên nhận việc người khác không dám nhận, cũng có lúc giật lấy làm.", "TH4-07"],
    "Hóa Khoa": ["Hóa Khoa ở cung Quan: bạn chú trọng hòa hợp, làm bất đồng lắng xuống và ít chấp nhận rủi ro cao.", "TH4-06"],
    "Hóa Kỵ": ["Hóa Kỵ ở cung Quan: không phải bỏ sự nghiệp. Bạn có năng lực cao, chuyên sâu một nhánh, nhưng luôn lo chưa đủ tốt, nên chuyên môn càng về sau càng vững.", "TH4-05"]
  };

  var PHU = {
    "Địa Không": ["Địa Không ở cung Quan: rất dễ có việc, có khi nhảy ngang vào nghề một cách bất ngờ mà vẫn làm được. Bạn hợp việc có độ khó cao.", "KK-02, KK-08"],
    "Địa Kiếp": ["Địa Kiếp ở cung Quan: đụng việc dễ làm ẩu và nóng. Bài học là thật cẩn thận, tỉ mỉ trong quá trình. Bạn hợp việc có độ khó cao.", "KK-06, KK-08, TD-11"],
    "Kình Dương": ["Kình Dương ở cung Quan: cẩn thận với sự cực đoan của chính mình, dễ nghĩ luẩn quẩn và thấy không đi tới đâu.", "KK-12"],
    "Đà La": ["Đà La ở cung Quan: cẩn thận với sự cực đoan của chính mình, dễ nghĩ luẩn quẩn và thấy không đi tới đâu.", "KK-12"],
    "Linh Tinh": ["Linh Tinh ở cung Quan: công việc hay có trục trặc làm gián đoạn, và bạn dễ lo âu vì chuyện bất ngờ.", "LH-02, TDG-19"],
    "Hỏa Tinh": ["Hỏa Tinh ở cung Quan: công việc hay có trục trặc làm gián đoạn, và bạn dễ lo âu vì chuyện bất ngờ.", "LH-02, TDG-19"],
    "Lộc Tồn": ["Lộc Tồn ở cung Quan: bạn tích lũy kiến thức và kinh nghiệm lâu dài rồi đúc kết thành sản phẩm. Tư duy chậm mà chắc, không thích đổi quá nhanh.", "VS-05"],
    "Bác Sĩ": ["Bác Sĩ ở cung Quan: qua công việc, bạn tìm thấy sự chữa lành, hiểu ra những tổn thương mình đã gặp.", "KĐ-04"],
    "Phục Binh": ["Phục Binh ở cung Quan: làm nhanh dễ sót lỗi. Chậm lại và nhờ người khác kiểm tra việc quan trọng.", "VS-10"],
    "Tang Môn": ["Tang Môn ở cung Quan: bạn hay chứng kiến những lần rời việc, kết thúc dự án.", "BT-04"],
    "Thiên Khốc": ["Thiên Khốc ở cung Quan: khó phân biệt thật giả trong đường lối và lời hứa, nên kiểm chứng kỹ.", "BT-06"],
    "Thiên Hư": ["Thiên Hư ở cung Quan: khó phân biệt thật giả trong đường lối và lời hứa, nên kiểm chứng kỹ.", "BT-06"],
    "Đẩu Quân": ["Đẩu Quân ở cung Quan: hợp việc giữ tiền, thủ quỹ, kế toán, kiểm toán.", "BT-08"],
    "Phong Cáo": ["Phong Cáo ở cung Quan: có thể dùng biệt danh, hoặc làm việc liên quan đến biển hiệu, thiết kế banner.", "BT-14"],
    "Thiên Quan": ["Thiên Quan ở cung Quan: có thể làm nghề ngoài ý muốn mà về sau hóa tốt.", "BT-12"],
    "Quốc Ấn": ["Quốc Ấn ở cung Quan: dấu hiệu của địa vị, quyền hành trong công việc.", "TH4-07"]
  };
  var TS = {
    "Đế Vượng": ["Đế Vượng ở cung Quan: đẩy mạnh cả cung, dễ được trọng dụng.", "TS-03"],
    "Quan Đới": ["Quan Đới ở cung Quan: bạn muốn đứng ra lo, hay ôm cả việc của phòng khác.", "TS-05"],
    "Suy": ["Suy ở cung Quan: bạn có cảm giác công việc từng tốt, nay không còn như xưa, nên rất cố gắng cho nó.", "PQ-22"],
    "Tuyệt": ["Tuyệt ở cung Quan: số lượng việc ít đi nhưng chất lượng cao, sự việc đến nhanh, qua nhanh, và bạn rất trân trọng mà không níu giữ.", "TS-05"]
  };
  var LAM_QUAN_QUYEN = ["Lâm Quan gặp Hóa Quyền: bạn dồn sức rất nhiều cho công việc.", "TS-03"];
  var TUAN = ["Có Tuần: bạn giữ một công việc lâu hơn, diễn biến ở cung này kéo dài.", "VCD-QUAN"];
  var SANG_GAP = ["Sao đang sáng mà gặp {tt} thì dễ bất ổn, không phải mất sao: tính chất của sao vẫn còn, chỉ khó phát huy đều.", "TD-10, TẮC-01"];
  var HAM_CAU = ["Chính tinh ở thế hãm: không mất năng lực, chỉ kém ổn định, lúc có lúc không. Các quyết định về công việc nên cân nhắc nhiều lần.", "TD-10, HÃM-02"];

  var VCD = {
    la: ["Cung Quan Lộc không có chính tinh. Công việc của bạn thường không chính danh, không có chức danh rõ, như cố vấn, tư vấn, làm tự do.", "VCD-QUAN"],
    ketQua: [
      ["Bạn thích nghi cao, học lại và đổi việc rất nhanh. Làm hai năm một chỗ đã là lâu.", "VCD-QUAN"],
      ["Bạn có thể học một ngành rồi ra làm lệch hoặc làm ngành khác hẳn.", "VCD-QUAN"],
      ["Bạn khá thụ động: không ai đề nghị thì khó tự xây sự nghiệp. Có sát tinh thì chủ động hơn.", "VCD-QUAN"],
      ["Phong cách sống của bạn thay đổi theo hoàn cảnh, và không hẳn là làm gì cũng được, còn tùy sao ở Mệnh.", "VCD-QUAN"]
    ],
    viSao: ["Cung này không có chính tinh nên phải đọc thêm cung đối diện và hai cung giáp. Sao ở cung đối diện cho biết cách bạn quản lý công việc và tương lai bạn muốn hướng tới, không phải là nghề của bạn.", "VCD-08, HUYNH-01"],
    nenLam: [
      ["Nên học ngành rộng như tâm lý, quản trị kinh doanh, tránh ngành quá hẹp.", "VCD-QUAN"],
      ["Nên làm phó hoặc đứng sau. Nếu kinh doanh thì thuê giám đốc, còn mình làm cố vấn.", "VCD-QUAN"],
      ["Có thể phát triển sự nghiệp ở nghề phụ.", "VCD-QUAN"]
    ],
    doc: "Nên đọc thêm: {ds}.",
    docMa: "VCD-08, HUYNH-01"
  };

  function noi(ds) { return ds.length < 2 ? ds.join("") : ds.slice(0, -1).join(", ") + " và " + ds[ds.length - 1]; }
  function them(ds, x) { if (x && !ds.some(function (y) { return y[0] === x[0]; })) ds.push(x); }

  var QL_LQL = {
    "Tử Vi": "hay ở vị trí chỉ huy, được tin dùng ở việc nhạy cảm như nhân sự, tài chính, giám sát; thiên về tiên phong ở giáo dục và trí tuệ. Tử Vi ngại nhất Triệt: gặp Tuần thì có chức mà thiếu quyền thực, gặp Triệt thì dễ bỏ nghề hoặc xin nghỉ sớm.",
    "Thiên Phủ": "giữ gìn, phát triển và kiểm soát mạnh; hợp kho bãi, tài chính, vật tư, dòng vốn, và phát triển dần. Đi với Đào Hoa, Hồng Loan thì nghiêng sản xuất, xây dựng.",
    "Thái Dương": "thích quyền lực và tạo chỗ đứng xã hội; năng lực là cạnh tranh, tầm nhìn, khôn khéo, làm trong tập thể đông càng phát huy. Nổi bật về ngoại ngữ, ngoại giao.",
    "Thái Âm": "mạnh về kiếm tiền, kinh doanh, đầu tư, quản lý cho phát triển. Có ba hướng tài: văn chương (dạy học, báo chí), kỹ nghệ (tay nghề, nghệ thuật), kinh thương; ở các cung từ Thân đến Tý thì đa ngành.",
    "Liêm Trinh": "giám sát, kiểm kê, kỷ luật, nguyên tắc; làm việc bằng nội lực và không biết mệt; hợp quản lý, dạy học, kinh doanh. Đi với Thất Sát hợp bất động sản, chứng khoán, sản xuất. Ngại Thiên Hình, Hóa Kỵ, Quốc Ấn cùng xuất hiện, dễ vướng chuyện kỷ luật.",
    "Thiên Tướng": "ấn và công danh, nghiêng về thi hành hơn nói nhiều; hợp giáo dục, đào tạo, quản lý; quan tâm cả sự nghiệp của người xung quanh. Hay phải đổi vị trí nhiều lần.",
    "Thiên Cơ": "linh hoạt, thiên về kỹ thuật, công nghệ, sáng tạo; hay ở vai tham mưu hoặc cấp phó, phát triển chậm, mạnh trong môi trường nhỏ và cụ thể.",
    "Tham Lang": "thực dụng, thích hưởng thụ, hợp quản lý dịch vụ, nhà hàng, công ty; đối nội đối ngoại giỏi, nhiều mưu kế, thích tiến thân. Gặp Linh Tinh, Hỏa Tinh thì dễ có thành tựu.",
    "Thất Sát": "tài tổ chức, dùng người, quyền biến; càng lớn tuổi càng lành nghề; hợp kinh doanh, làm với đối tác nước ngoài, quản trị nhân lực và tài chính.",
    "Phá Quân": "hay thay đổi, thích làm lại. Ở Dần, Thân nhiều phong trần, hợp vận tải, hàng hóa; ở Sửu, Mùi đồng cung Tử Vi hợp kinh doanh nhưng thường qua một lần đổ vỡ rồi làm lại, hay đổi địa bàn.",
    "Thiên Lương": "cần ổn định, ngại thay đổi; làm chuyên môn một nghề (dạy học, y, kỹ thuật), quan tâm an sinh, hay làm ở khu vực nhà nước. Chịu được cấp trên khó tính nhưng ngại khai phá và xoay tiền."
  };

  TV.luanQuan = function (la) {
    var M = TV.LUAN_MENH_DATA, iQ = 0;
    la.cung.forEach(function (x, k) { if (x.ten === "Quan Lộc") iQ = k; });
    var c = la.cung[iQ], tenPhu = c.phu.map(function (s) { return s.ten; });
    var tenCo = tenPhu.concat(c.tuan ? ["Tuần"] : [], c.triet ? ["Triệt"] : []);
    var d = { la: CHUNG.la, chi: c.chi, sao: c.sao.map(function (s) { return { ten: s.ten, doSang: s.doSang }; }), ketQua: [], viSao: [CHUNG.viSao], nenLam: [], ghi: [], nangCao: [], ghiDau: [], tam: false };
    if (c.laThan) d.ghiDau.push(CHUNG.thanCu);

    if (c.sao.length) {
      c.sao.forEach(function (s) {
        var r = SAO[s.ten];
        r.kq.forEach(function (x) { them(d.ketQua, x); });
        r.nen.forEach(function (x) { them(d.nenLam, x); });
        if (r.viSao) d.viSao.push(r.viSao);
        if (r.tam) d.tam = true;
      });
      them(d.nenLam, CHUNG.nen);
      if (c.sao.length === 2) {
        var cap = M.CAP[M.khoaCap(c.sao[0].ten, c.sao[1].ten)];
        d.cap = cap ? cap.ten : "";
        them(d.ghi, [CHUNG.capThieu[0].replace("{cap}", d.cap), CHUNG.capThieu[1]]);
      }
      c.sao.forEach(function (s) {
        if (s.ten === "Thái Dương") {
          them(d.ghi, TD_CHI[c.chi]);
          them(d.ghi, CHUNG.khoHan);
        }
      });
      SAO_PHU.forEach(function (p) {
        if (!c.sao.some(function (s) { return s.ten === p.sao; })) return;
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
      d.doc = [[VCD.doc.replace("{ds}", [la.cung[(iQ + 6) % 12], la.cung[(iQ + 11) % 12], la.cung[(iQ + 1) % 12]].map(M.moTaCung).join("; ")), VCD.docMa]];
    }

    them(d.ghi, CHI[c.chi]);
    Object.keys(HOA).forEach(function (h) { if (tenPhu.indexOf(h) >= 0) them(d.ghi, HOA[h]); });
    var daLuan = [];
    Object.keys(PHU).forEach(function (p) { if (tenPhu.indexOf(p) >= 0) { them(d.ghi, PHU[p]); daLuan.push(p); } });
    if (c.tuan) them(d.ghi, TUAN);
    if (TS[c.truongSinh]) them(d.ghi, TS[c.truongSinh]);
    if (c.truongSinh === "Lâm Quan" && tenPhu.indexOf("Hóa Quyền") >= 0) them(d.ghi, LAM_QUAN_QUYEN);

    var chuaCo = tenPhu.filter(function (x) { return daLuan.indexOf(x) < 0 && !HOA[x]; });
    if (chuaCo.length) d.nangCao.push([CHUNG.chuaCo.replace("{ds}", noi(chuaCo)), "B14"]);
    // Bổ sung 3, thầy Lê Quang Lăng (file 41, LQL-21), Sang chốt K#53: chỉ ở Nâng cao.
    c.sao.forEach(function (s) { if (QL_LQL[s.ten]) d.nangCao.push([s.ten + " ở Quan Lộc, thêm một cách xem: " + QL_LQL[s.ten], "LQL-21"]); });
    return d;
  };

  TV.LUAN_QUAN_DATA = { CHUNG: CHUNG, SAO: SAO, SAO_PHU: SAO_PHU, CHI: CHI, TD_CHI: TD_CHI, HOA: HOA, PHU: PHU, TS: TS, LAM_QUAN_QUYEN: LAM_QUAN_QUYEN, TUAN: TUAN, SANG_GAP: SANG_GAP, HAM_CAU: HAM_CAU, VCD: VCD };
})();
