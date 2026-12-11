/* Lời luận cung Mệnh. Bản nháp chờ duyệt.
   Mỗi câu là [lời, mã quy tắc trong So-tay-quy-tac]. Mã không hiện cho người xem, chỉ để dò nguồn.
   Quy ước chữ: không có chữ chỉ người dạy; chuyện tâm linh chỉ ở Nâng cao và ghi "có quan niệm rằng";
   nội dung sổ tay gắn nhãn Cổ điển thì ghi "người xưa quan niệm".
   SUY trong chuỗi mã = [Mình suy ra]: sổ tay chỉ nêu vấn đề, cách làm hay phần ghép là do người soạn rút ra, chờ Sang duyệt.
   Mã đi kèm là chỗ rút ra từ đó. Danh sách: So-tay-quy-tac/28-loi-luan-suy-ra.md, tạo bằng tests/xuat-suy-ra.js. */
(function () {
  "use strict";
  var TV = window.TV = window.TV || {};

  var CHUNG = {
    la: ["Cung Mệnh nói về tư tưởng, quan điểm và lối sống bạn dùng để đối diện cuộc đời. Tính cách của một người nằm trên cả 12 cung, nên đây chưa phải toàn bộ con người bạn.", "MENH-01, MENH-02"],
    donVi: ["Cung Mệnh như động cơ của chiếc xe: không nói hết mọi chuyện nhưng ảnh hưởng đến mọi cung. Những gì dưới đây là xu hướng để bạn tự đối chiếu, không phải kết luận.", "MENH-05"],
    treEm: ["Lá số này còn nhỏ tuổi. Trước khoảng 11 đến 12 tuổi, người ta giống cung Tật Ách hơn, càng lớn càng bộc lộ cung Mệnh.", "MENH-04"],
    hamChung: ["Sao ở thế hãm không mất năng lực, chỉ khó điều tiết và kém ổn định hơn. Những quyết định xoay quanh sao này nên bình tĩnh, cân nhắc nhiều lần.", "TD-10, HÃM-02"],
    tuanTrietSang: ["Sao đang sáng mà gặp {tt} thì dễ bất ổn, không phải mất sao. Tính chất của sao vẫn còn, chỉ khó phát huy đều.", "TD-10, TẮC-01"],
    tuanTrietHam: ["Sao đang hãm mà gặp {tt} thì ảnh hưởng nhẹ hơn so với khi sao sáng.", "TẮC-01"],
    hoaKy: ["{sao} Hóa Kỵ ở Mệnh thường gây chật vật ở giai đoạn trẻ, về sau chính những lần đó thành trí khôn lâu dài.", "VK-19"],
    satNhieu: "Có {n} sát tinh cùng ở cung Mệnh: {ds}."
  };

  var SAO = {
    "Tử Vi": {
      tuKhoa: "coi trọng vị trí, tự quyết định và có màu riêng",
      la: ["Tử Vi là sao của danh phận và sự tự định đoạt. Ở Mệnh, nó cho thấy bạn nhìn đời từ vị trí của người phải tự nhận định và gánh vác.", "TV-02"],
      ketQua: [
        ["Đến một giai đoạn, bạn sẽ đi tìm chỗ đứng của riêng mình và thường đạt được trong môi trường mình bước vào. Chỗ đứng đó có thể là một chức vụ, cũng có thể là cửa hàng của chính bạn.", "TV-02"],
        ["Cách nghĩ và cách hành xử của bạn có màu rất riêng, người khác dễ nhớ.", "TV-02"],
        ["Bạn kiên định: đã quyết thì kiên trì, cách này không được thì tìm cách khác. Mặt kia là khó đổi ý.", "TV-08"],
        ["Bạn hay đúc kết trải nghiệm thành bí quyết gọn để truyền lại, và biết mình biết người nên chọn được người đi cùng.", "TV-09"]
      ],
      viSao: ["Vì hay đứng ở chỗ phải quyết định, bạn dễ thấy chuyện nặng hơn thực tế và tự ôm một mình. Gánh vác lâu, bạn có thể bỏ dần sở thích và quan điểm riêng, quên mất lý do ban đầu mình làm.", "TV-10"],
      nenLam: [
        ["Tầm nhìn xa là lợi thế, nhưng hãy bắt đầu từ bước nhỏ nhất.", "TV-08"],
        ["Cởi mở hơn, có thêm bạn bè, để áp lực không chỉ một mình mang.", "TV-10"],
        ["Giữ những thứ rất riêng của mình như đồ cũ, tranh tự vẽ, danh sách nhạc yêu thích, để nhớ mình từng là ai và vì sao mình làm.", "TV-10"]
      ],
      satNhieu: ["Tử Vi có trật tự nên chế ngự được một, hai sát tinh. Gặp nhiều cùng lúc thì dễ lo lắng, quên điều mình muốn lúc đầu, cái tôi lên cao.", "TV-06, TV-08"],
      phu: [
        { sao: ["Địa Không", "Thiên Không", "Tuần", "Triệt"], t: ["Tử Vi gặp {sao}: dễ có danh mà chưa có phận, có vị trí nhưng chưa thật sự có quyền quyết.", "TV-06"] },
        { sao: ["Tả Phù", "Hữu Bật", "Thiên Khôi", "Thiên Việt"], t: ["Tử Vi gặp {sao} rất ổn: anh em, bạn bè, đồng nghiệp hoặc trưởng bối trợ giúp, bớt cảm giác một mình.", "TV-06, TV-08"] },
        { sao: ["Văn Xương", "Văn Khúc"], t: ["Tử Vi gặp {sao}: chịu tiếp thu, chịu thay đổi, biến kiến thức thành cái riêng và viết ra được.", "TV-06"] },
        { sao: ["Ân Quang", "Thiên Quý", "Thiên Quan", "Thiên Phúc"], t: ["Tử Vi gặp {sao}: tăng tính đôn hậu, hay dùng điều mình biết để chỉ dạy và giúp người.", "TV-06"] }
      ],
      nangCao: [
        ["Tử Vi hành Thổ, thuộc Mậu Thổ, hóa khí Quyền: cẩn trọng, kín đáo, cái tôi cao.", "TV-01"],
        ["Lúc nhỏ, người Mệnh Tử Vi giống Tật Ách Thiên Đồng: hòa đồng, trẻ con. Càng lớn càng điềm đạm.", "TV-08"],
        ["Huynh Đệ luôn có Thiên Cơ. Muốn biết các quyết định của bạn có thật sự hiệu quả, hãy xem thêm sao Thiên Cơ.", "TV-11"]
      ]
    },

    "Thiên Phủ": {
      tuKhoa: "trọng trách nhiệm, thích chuẩn bị và muốn công bằng",
      la: ["Thiên Phủ là sao của cái kho và của trách nhiệm. Ở Mệnh, nó cho thấy bạn đối diện cuộc đời bằng sự chuẩn bị và tâm thế có qua có lại.", "TP-02"],
      ketQua: [
        ["Bạn hay nghĩ tới để dành và chuẩn bị trước, nên bình tĩnh vì đã có phương án.", "TP-02, TP-08"],
        ["Bạn giỏi hậu cần và hậu thuẫn: chuẩn bị nhân sự, hạ tầng, công thức để việc của người khác chạy được.", "TP-08"],
        ["Bạn thương lượng tốt vì tạo được cảm giác đôi bên công bằng. Cách nói của bạn cũng dễ khiến người khác muốn làm theo.", "TP-01, TP-08"],
        ["Bạn cứng rắn, rõ ràng với người ngoài, chỉ bao dung với người đã vào vòng thân thiết, và luôn có một góc riêng khó ai chạm tới.", "TP-07"]
      ],
      viSao: ["Vì bao dung cao, bạn có thể chịu đựng mà không nói, rồi phụ thuộc vào lời khen hay sự bảo trợ của người khác như cái giá đổi lại. Điều đó dễ thành cảm giác bất công và muốn có thêm, thay vì chăm sóc cái đang có.", "TP-07, TP-09"],
      nenLam: [
        ["Nói ra điều mình thấy không công bằng thay vì giữ trong lòng.", "TP-07, TP-09"],
        ["Bất bình thì nói thẳng với người trong cuộc, tránh than với người thứ ba để khỏi bị hiểu lầm.", "TP-09"],
        ["Tập nhìn lại những gì mình đã có. Việc có giữ được tiền hay không phụ thuộc nhiều vào tâm thế chuẩn bị của bạn.", "TP-09"]
      ],
      satNhieu: ["Thiên Phủ gặp nhiều sát tinh dễ cảm thấy bị phủ nhận, không ai che chở, khó thấy hài lòng với cuộc sống.", "TP-02, TP-09"],
      phu: [
        { sao: ["Địa Không", "Thiên Không", "Tuần", "Triệt"], t: ["Thiên Phủ gặp {sao}: dễ có cảm giác không giữ được gì, không có gì để cho. Đó trước hết là cảm giác, không có nghĩa là bạn thiếu tiền. Khi làm ăn, nên cẩn thận với việc bỏ tiền trước, bán chịu.", "TP-06, TP-13"] },
        { sao: ["Triệt"], t: ["Riêng Triệt làm giảm sự kín đáo vốn có: dễ nói ra hết khi thương lượng nên mất lợi thế.", "TP-11"] },
        { sao: ["Tuần"], t: ["Riêng Tuần: bạn tích trữ nhiều hiểu biết nhưng khó thể hiện ra, dễ thấy làm mà không ai biết.", "TP-11"] },
        { sao: ["Văn Xương", "Văn Khúc"], t: ["Thiên Phủ gặp {sao}: tăng khả năng thương thuyết có căn cứ, làm tốt việc qua giấy tờ, hợp đồng.", "TP-11"] }
      ],
      nangCao: [
        ["Thiên Phủ hành Thổ, thuộc Kỷ Thổ, mềm hơn Tử Vi và cũng dễ nhu nhược hơn.", "TP-01"],
        ["Thiên Di luôn có Thất Sát: bạn thường có cảm giác bị giám sát, do chính tâm lý trách nhiệm hoặc do vai trò mình nhận.", "TP-10"],
        ["Thấy Thiên Phủ thì xem thêm Thiên Tướng. Sao Thiên Tướng bị phá thì Thiên Phủ cũng chịu ảnh hưởng.", "TP-10"]
      ]
    },

    "Thiên Tướng": {
      tuKhoa: "giữ hòa khí, coi trọng thể diện và thích trợ giúp",
      la: ["Thiên Tướng là sao của vai trò, thể diện và sự trợ giúp. Ở Mệnh, nó cho thấy bạn sống với mong muốn giữ được hòa khí và để lại ấn tượng tốt.", "TT-02, TT-14"],
      ketQua: [
        ["Bạn giỏi trình bày: biết dùng hình thức nào cho hiệu quả để thuyết phục và giải thích.", "TT-15"],
        ["Bạn kiên nhẫn, chịu đựng cao, hợp những việc cần thương thuyết hoặc cần luyện tập lâu.", "TT-15"],
        ["Bạn hay đứng giữa hòa giải, vì muốn giữ quan hệ hơn là phá đi. Ngưỡng mộ ai thì tự nhiên muốn giúp người đó.", "TT-14"],
        ["Bạn vẫn lắng nghe nhưng giữ cảm nhận của mình, nên có lúc rất bướng. Đã nói thì nói tới nơi.", "TT-01, TT-14"]
      ],
      viSao: ["Nhu cầu được ghi nhận của bạn rất cao, sĩ diện cũng cao. Vì thế bạn dễ tổn thương khi không được thừa nhận, và dễ giữ lại những ấn tượng buồn lâu hơn người khác.", "TT-16"],
      nenLam: [
        ["Khi đang kẹt trong chuyện cũ, hãy đi ra ngoài và hướng về phía trước.", "TT-16"],
        ["Để ý mình có đang chấp vào hình thức không: việc gì cũng phải trông thế này mới là tốt.", "TT-14"],
        ["Tập nói ra sớm với người thân thay vì nhịn, vì nhẫn nhịn lâu dễ thành cam chịu.", "TT-14"]
      ],
      satNhieu: ["Thiên Tướng thuộc nhóm chịu được sát tinh gây nóng nảy, nhưng gặp nhiều thì áp lực về cái tôi và thể diện tăng lên. Bạn cần những khoảng riêng để sắp xếp lại suy nghĩ.", "VK-01"],
      phu: [
        { sao: ["Địa Không", "Tuần", "Triệt"], t: ["Thiên Tướng gặp {sao}: dễ cảm giác không được thừa nhận trong quan hệ.", "TT-16"] },
        { sao: ["Tuần", "Triệt"], t: ["Thêm nữa, gặp {sao} thì vẫn thích giúp nhưng nóng vội, muốn thấy kết quả ngay.", "TT-14"] },
        { sao: ["Quốc Ấn"], t: ["Thiên Tướng gặp Quốc Ấn: dễ giữ nhiều kỷ niệm qua ảnh, nhật ký, đồ vật.", "TT-16"] },
        { sao: ["Tấu Thư", "Văn Xương"], t: ["Thiên Tướng gặp {sao}: khả năng viết và giảng dạy rõ hơn.", "TT-15"] }
      ],
      nangCao: [
        ["Thiên Tướng hành Thủy, thuộc Nhâm Thủy, hóa khí Ấn: ấn tượng và dấu ấn.", "TT-02"],
        ["Bạn có thế giới riêng, hơi tự cô lập, dù biết tương tác và giữ được nụ cười chuyên nghiệp.", "TT-15"],
        ["Thiên Tướng bướng ở bên ngoài, mọi thứ phải vừa mắt. Khác với Liêm Trinh, khó từ bên trong.", "TT-14"]
      ]
    },

    "Liêm Trinh": {
      tuKhoa: "chuyên chú, tự trọng cao và theo nguyên tắc",
      la: ["Liêm Trinh là sao của kỷ cương, sự chuyên chú và lòng tự trọng. Ở Mệnh, nó cho thấy bạn đối diện cuộc đời bằng nguyên tắc và những gì mình đã tin sâu.", "LT-03, LT-15"],
      ketQua: [
        ["Bạn nắm và vận dụng luật lệ, nguyên tắc rất tốt: vào đâu cũng muốn hiểu lộ trình và quy định ở đó.", "LT-17"],
        ["Bạn giữ được nếp đều đặn ngày qua ngày, tập trung cao, hợp những việc cần độ chính xác như kỹ thuật, biên tập, sắp xếp.", "LT-17"],
        ["Lúc dễ chịu, bạn chân thành, hào sảng, yêu ghét rõ ràng. Khi tự trọng bị đụng đến, bạn trở nên khó tính và rất khó lay chuyển.", "LT-15"],
        ["Bạn cảm thụ rất sâu: quý ai thì quý thật, thích món gì thì rất thích.", "LT-15"]
      ],
      viSao: ["Sự tập trung cộng với chân thành khiến cảm xúc dễ dính vào suy nghĩ. Vì thế bạn có thể kẹt ở một ý nghĩ mà không nhận ra, vẫn tưởng mình đang giải quyết vấn đề.", "LT-18, LT-20"],
      nenLam: [
        ["Khi nghe mình lặp lại cùng một câu nhiều lần, hãy dừng lại và tự hỏi có đang kẹt không.", "LT-20"],
        ["Tìm cách xả cảm xúc qua tay chân. Điêu khắc, nặn đất, đi bộ chậm là những cách phù hợp.", "LT-15, PQ-14"],
        ["Giữ thói quen tiếp xúc thiên nhiên và có những khoảng ít gặp người để sắp xếp lại suy nghĩ.", "VK-01"]
      ],
      han: ["Liêm Trinh sáng thì biết chừng mực và tự phản biện được. Ở thế hãm, hoặc khi làm quá nhiều, bạn dễ nói quá giới hạn và khó tự nhận ra hơn, nên càng cần người mình tin góp ý.", "LT-15, LT-20"],
      satNhieu: ["Liêm Trinh gặp nhiều sát tinh, cộng với tổn thương cũ, thì khó giữ ranh giới hơn và khó tự vấn hơn. Cho mình thời gian trước khi phản ứng là điều quan trọng.", "LT-15"],
      phu: [
        { sao: ["Địa Không", "Địa Kiếp"], t: ["Liêm Trinh gặp {sao}: dễ kẹt ở một mục tiêu và khó sắp xếp thông tin khi tiếp nhận quá nhiều. Ghi chép ra giấy sẽ giúp ích.", "LT-18, LT-19"] },
        { sao: ["Hóa Kỵ"], t: ["Liêm Trinh Hóa Kỵ: dễ gặp cảnh bị trách oan. Giữ lại giấy tờ, trao đổi rõ ràng để tự bảo vệ.", "LT-18"] }
      ],
      nangCao: [
        ["Liêm Trinh hành Hỏa, thuộc Đinh Hỏa, sao Bắc Đẩu.", "LT-01"],
        ["Người xưa quan niệm Liêm Trinh là sao đào hoa thứ. Sức hút ở đây đến từ sự chuyên chú, chân thành và khả năng tự kiềm chế.", "LT-03"],
        ["Có quan niệm rằng người Liêm Trinh có căn. Có thể hiểu theo hướng dễ kiểm chứng hơn: một giác quan nhạy hơn bình thường, nên tiếp nhận nhiều và dễ nhập tâm.", "LT-16"]
      ]
    },

    "Vũ Khúc": {
      tuKhoa: "quyết đoán, lý tính và tự lực",
      la: ["Vũ Khúc là tài tinh, sao của khả năng xoay dòng tiền và chia việc. Ở Mệnh, nó cho thấy bạn đối diện cuộc đời bằng sự quyết đoán và cương trực.", "VK-01, VK-17"],
      ketQua: [
        ["Bạn cần cù, chịu khó, chia được mục tiêu dài hạn thành từng giai đoạn.", "VK-18"],
        ["Bạn nắm nhanh mấu chốt: đọc tài liệu dài vẫn thấy điểm then chốt, gặp người là biết họ coi trọng gì.", "VK-18"],
        ["Bạn phản biện tốt, thấy ngay chỗ ngụy biện, và trình bày được giá trị của sản phẩm.", "VK-18"],
        ["Bản chất bạn vẫn thích niềm vui, thích cổ vũ người khác. Bắt đầu làm gì cũng nghĩ tới niềm vui trước tiền.", "VK-01, VK-17"]
      ],
      viSao: ["Khi bị tổn thương, bạn có xu hướng nói bằng lý lẽ thay vì cảm xúc, rồi giữ khoảng cách. Càng lý lẽ càng khó gần, dần thành tự cô lập. Trong công việc, bạn cũng dễ bị cuốn vào guồng kiếm tiền và quên niềm vui ban đầu.", "VK-17, VK-19"],
      nenLam: [
        ["Khi đang khó chịu với ai, thử nói ra cảm xúc của mình trước khi đưa lý lẽ.", "VK-17, VK-19"],
        ["Định kỳ nhìn lại xem mình đang làm vì điều gì, có còn niềm vui không, và giữ lại một sở thích riêng.", "VK-19"],
        ["Để ý kiểu nói khích: bạn thấy bình thường nhưng người nghe có thể thấy bị thách thức.", "VK-17"]
      ],
      satNhieu: ["Vũ Khúc gặp nhiều sát tinh dễ thành cố chấp theo kiểu đã làm thì phải làm tới cùng, và khi tức thì nói dồn dập không cho người khác cơ hội đáp lại.", "VK-17"],
      phu: [
        { sao: ["Địa Kiếp"], t: ["Vũ Khúc gặp Địa Kiếp: dễ không cam tâm nên cố theo tới cùng, gây thất thoát. Khi làm ăn, hãy đặt sẵn mức dừng.", "VK-19"] }
      ],
      nangCao: [
        ["Vũ Khúc hành Kim, thuộc Tân Kim, cứng bên ngoài, mềm bên trong.", "VK-18, VK-19"],
        ["Khi ổn định cảm xúc, bạn phân xử thấu tình đạt lý. Khi bất ổn thì bỏ hẳn phần tình, thành cứng nhắc.", "VK-18"],
        ["Áp lực dễ gặp của nhóm sao này là cái tôi gắn với vai trò và danh xưng, khiến mình mất tiếng nói riêng. Nếu thấy mất niềm vui kéo dài, nên tìm người có chuyên môn để trò chuyện.", "VK-20"]
      ]
    },

    "Thất Sát": {
      tuKhoa: "cảm xúc sâu, thực thi mạnh và hay đối diện được mất",
      la: ["Thất Sát là sao của sự đối diện và thực thi. Ở Mệnh, nó cho thấy bạn thay đổi bắt đầu từ cảm xúc, từ những lần được và mất.", "TS-01"],
      ketQua: [
        ["Bạn quan sát rất tốt và đúc kết thành công thức, quy trình.", "TS-14"],
        ["Không làm thì thôi, đã làm thì rất khó cản. Bạn thực thi mạnh, biết thúc đẩy người khác.", "TS-13, TS-14"],
        ["Bạn nhạy với kỹ thuật, và khi đủ trải nghiệm thì nhận ra sớm dấu hiệu rủi ro.", "TS-14"],
        ["Bạn có cảm xúc rất sâu dù trông lạnh. Ít bạn nhưng dễ có bạn tri kỷ khi đã biết điều tiết.", "TS-13"]
      ],
      viSao: ["Cảm xúc sâu nên dễ bị tổn thương, mà lại không giỏi diễn tả, nên thường chỉ thể hiện bằng hành động. Làm được nhiều mà vẫn thấy mất nhiều, bạn dễ rơi vào cảm giác không bằng lòng.", "TS-13, TS-15"],
      nenLam: [
        ["Dành thời gian kết nối lại với những thứ ít vật chất, để không chỉ nghĩ đến hơn thua.", "TS-16"],
        ["Giữ lối sống có nhiều loại cảm xúc: có lúc thi đấu, có lúc vẽ, có lúc nghe nhạc nhẹ, có lúc không làm gì.", "TS-16"],
        ["Tập đổi cách nhìn: mất rồi làm tiếp sẽ được, và chịu đi ra ngoài để nuôi lòng bao dung.", "TS-15, TS-16"]
      ],
      han: ["Thất Sát hãm thường đi qua hoàn cảnh bị chèn ép, dễ nóng và manh động hơn. Đọc sách, học hỏi, đổi cách nghĩ là cách điều tiết hiệu quả.", "TS-13, SPT-02"],
      satNhieu: ["Thất Sát gặp nhiều sát tinh thì giỏi nhưng thành bại luân phiên, vì trong lòng khó yên. Bạn cần thời gian thanh lọc cảm xúc sau mỗi biến cố.", "TS-13, TS-15"],
      phu: [
        { sao: ["Ân Quang", "Thiên Quý", "Thiên Quan", "Thiên Phúc", "Long Đức"], t: ["Thất Sát gặp {sao}: điềm đạm, hướng thiện hơn, tỉnh táo hơn khi quyết định.", "SPT-01"] },
        { sao: ["Hóa Khoa"], t: ["Thất Sát gặp Hóa Khoa: vẫn giận nhưng nhận ra được suy nghĩ đang đến từ tâm trạng hay từ vấn đề thật.", "SPT-01"] }
      ],
      nangCao: [
        ["Thất Sát hành Kim, thuộc Canh Kim, Kim đới Hỏa.", "TS-02"],
        ["Tật Ách luôn có Thái Âm: gốc của bạn nhạy cảm, lúc nhỏ khác hẳn vẻ lạnh về sau.", "TS-13"],
        ["Người xưa quan niệm Thất Sát là cô tinh, ít bạn. Có thể hiểu là bạn không chơi rộng, nhưng chơi sâu.", "TS-13"]
      ]
    },

    "Phá Quân": {
      tuKhoa: "bộc trực, dám đổi và tạo cái mới",
      la: ["Phá Quân là sao của sự thay đổi và chuyển hóa. Ở Mệnh, nó cho thấy bạn đi qua cuộc đời bằng những lần bứt ra khỏi bế tắc.", "PQ-01, PQ-03"],
      ketQua: [
        ["Bạn hợp với việc bước vào tạo cái mới: xây nhóm từ con số không, làm sản phẩm, tổ chức hoạt động.", "PQ-15"],
        ["Bạn có tư duy còn thở là còn gỡ, phát huy mạnh khi tổ chức đang bế tắc. Nơi đang ổn và chỉ cần giữ nguyên thì lại không hợp.", "PQ-15"],
        ["Bạn tạo tác tốt, từ âm nhạc, hội họa đến cơ khí, và làm được việc cho xong.", "PQ-15"],
        ["Bạn giàu tình thương, muốn có người đi cùng. Thay đổi lúc đầu thường do hoàn cảnh buộc, không phải vì bạn thích phá.", "PQ-13"]
      ],
      viSao: ["Bạn dễ suy diễn rồi nhịn, nhưng không nén lâu được. Khi ở thế bằng mặt không bằng lòng, bạn sớm muộn sẽ bùng ra, và người khác thấy đó là trở mặt.", "PQ-13"],
      nenLam: [
        ["Giải thích trước khi thay đổi. Kiên nhẫn trò chuyện là điều giúp bạn giữ được người đi cùng.", "PQ-13"],
        ["Chọn môi trường chịu nghe ý kiến thẳng của bạn, và rời khỏi nơi không đón nhận.", "PQ-13, PQ-14"],
        ["Có một môn vận động cường độ cao như chạy bộ, leo núi để xả. Khi bất mãn, hãy tạo giải pháp thay vì chỉ than.", "PQ-14, PQ-16"]
      ],
      han: ["Phá Quân hãm dễ nóng, dễ manh động hơn. Khi đang bức xúc, nên hỏi thẳng người trong cuộc trước khi tự kết luận.", "SPT-02, PQ-13"],
      satNhieu: ["Phá Quân gặp nhiều sát tinh thì giỏi nhưng có lúc thẳng tay với người khác. Sao tu dưỡng và thói quen tự học là phần giúp cân lại.", "SPT-01, SPT-02"],
      phu: [
        { sao: ["Ân Quang", "Thiên Quý", "Thiên Quan", "Thiên Phúc", "Long Đức"], t: ["Phá Quân gặp {sao}: điềm đạm, hướng thiện hơn, tỉnh táo hơn khi quyết định.", "SPT-01"] },
        { sao: ["Hóa Khoa"], t: ["Phá Quân gặp Hóa Khoa: vẫn giận nhưng nhận ra được suy nghĩ đang đến từ tâm trạng hay từ vấn đề thật.", "SPT-01"] }
      ],
      nangCao: [
        ["Phá Quân hành Thủy, thuộc Quý Thủy, hóa khí Hao: thay đổi, chuyển hóa, hao tổn. Bạn dùng đồ khá hao và dễ bào sức khi đang nhiệt tình.", "PQ-02, PQ-03"],
        ["Người xưa quan niệm Phá Quân càng chê càng giỏi, càng khen càng dở. Nơi có Phá Quân dễ sinh suy diễn về hình ảnh của mình. Kiên nhẫn và bao dung là cách thoát.", "PQ-16"],
        ["Thiên Di luôn có Thiên Tướng: điều bạn thật sự hướng tới là giữ, không phải đập. Cải cách nào cũng cần thời gian.", "PQ-13, PQ-16"]
      ]
    },

    "Tham Lang": {
      tam: true,
      tuKhoa: "ham học, nhiều ý tưởng và thích kết nối",
      la: ["Tham Lang là sao của khát vọng, ý tưởng mới và sự đổi mới. Ở Mệnh, nó cho thấy bạn thay đổi bắt đầu từ nhận thức: học điều mới, gặp điều mới rồi nảy ra mong muốn mới.", "TS-01, SPT-02"],
      ketQua: [
        ["Bạn thích học và cần học. Cuộc đời thường đẩy bạn đi học cái mới, đổi cách nhìn.", "SPT-02"],
        ["Bạn hay có ý tưởng nên giỏi chỉ ra có thể làm thêm gì, mở thêm gì.", "TC-15, TC-16"],
        ["Bạn thích nghe, thích kể, thích giúp, nên dễ kết nối mạng lưới quan hệ.", "LT-03"],
        ["Bạn chiều người, linh hoạt, hài hước nhưng không dễ nhún nhường.", "TC-02"]
      ],
      viSao: ["Ý tưởng đến nhanh và nhiều, có khi do ham muốn nhất thời chứ chưa hẳn điều mình thật sự cần. Khát vọng cũng cần tình thương và mưu trí đi kèm mới lớn lên bền được.", "TC-16, NHS-03"],
      nenLam: [
        ["Học cách kết nối các ý tưởng và dự án thành một con đường, thay vì mở thêm hoài.", "CM-30"],
        ["Tập chọn việc không làm nữa. Hãy lắng nghe người hay khuyên mình dừng lại.", "TC-16"]
      ],
      han: ["Tham Lang hãm có thể gặp giai đoạn bị kéo theo những lời khó nghe. Càng lúc đó càng nên chọn nguồn để học và người để nghe.", "SPT-02, TDG-24"],
      satNhieu: ["Tham Lang gặp nhiều sát tinh thì giỏi nhưng có lúc thẳng tay với người khác, thành công dễ đến nhanh rồi cũng đi nhanh.", "SPT-01"],
      phu: [
        { sao: ["Kình Dương", "Đà La"], t: ["Tham Lang gặp {sao}: có giai đoạn bị chống đối, phản bác.", "TDG-24"] },
        { sao: ["Địa Không", "Địa Kiếp"], t: ["Tham Lang gặp {sao}: nghe nhiều chuyện khó nghe, lâu dần không muốn nghe ai. Nên giữ lại vài người mình vẫn chịu nghe.", "TDG-24"] },
        { sao: ["Hóa Khoa"], t: ["Tham Lang gặp Hóa Khoa: vẫn giận nhưng nhận ra được suy nghĩ đang đến từ tâm trạng hay từ vấn đề thật.", "SPT-01"] }
      ],
      nangCao: [
        ["Tham Lang hành Mộc, thuộc Giáp Mộc, Mộc đới Thủy.", "TC-02, NHS-03"],
        ["Người xưa quan niệm Tham Lang là sao đào hoa chính. Đào hoa ở đây còn có nghĩa là làm mới mọi thứ và tạo nhân duyên.", "LT-03"],
        ["Bạn nhớ từ vựng tốt, đây là lợi thế khi học ngoại ngữ.", "CM-21"]
      ]
    },

    "Thiên Cơ": {
      tuKhoa: "hay hỏi, thích tối ưu và khéo xoay xở",
      la: ["Thiên Cơ là sao của sự tính toán và cơ chế vận hành. Ở Mệnh, nó cho thấy bạn nhìn đời với câu hỏi: làm sao để việc này tốt hơn, hiệu quả hơn.", "TC-03, TC-13"],
      ketQua: [
        ["Bạn rất hay hỏi, luôn để ý, nghĩ khác người. Câu hỏi của bạn khiến người khác nghĩ kỹ hơn.", "TC-13, TC-15"],
        ["Bạn tối ưu tốt và hiểu nhân quả của một kế hoạch, nên giỏi chỉ ra mấu chốt và điều không nên làm.", "TC-15"],
        ["Bạn thường hợp vai trò đứng sau tham mưu, cố vấn hơn là đứng đầu.", "TC-03"],
        ["Bạn không dễ nghe lời, giữ quan điểm vì hiểu điều người khác chưa hiểu. Bạn cũng hướng thiện và thích đem điều mình biết đi giúp người.", "TC-13"]
      ],
      viSao: ["Đầu nhảy số nhanh nên dễ vội: chỉ cần một chút cảm xúc là kết luận cứng lại, thấy chỉ còn một cách. Bạn cũng giỏi lên kế hoạch hơn làm chính xác, vì coi trọng kết quả hơn quá trình.", "TC-16"],
      nenLam: [
        ["Học suy nghĩ chậm lại. Cái vội bắt đầu từ trong đầu rồi mới lan ra việc làm. Một dấu hiệu dễ nhận là ăn rất nhanh.", "TC-16"],
        ["Tìm người giỏi quá trình để làm cùng, nhất là người cẩn thận từng bước.", "TC-16"],
        ["Để ý giới hạn khi tò mò chuyện của bạn bè, và cách mình bộc lộ sự thông minh.", "TC-13"]
      ],
      satNhieu: ["Thiên Cơ rất nhạy với sát tinh: dễ cực đoan trong suy nghĩ, tính xa quá mà việc trước mắt lại bỏ qua. Bạn nên có người đủ tin để hỏi lại trước khi quyết việc lớn.", "TC-16"],
      phu: [
        { sao: ["Linh Tinh", "Hỏa Tinh"], t: ["Thiên Cơ gặp {sao}: nghĩ rất nhanh, xâu chuỗi cực giỏi, nhưng dễ căng đầu. Hãy học chậm lại và giảm nghĩ dồn.", "TC-14"] },
        { sao: ["Hóa Kỵ", "Địa Kiếp", "Địa Không"], t: ["Thiên Cơ gặp {sao}: dễ cố làm dù biết người ta không thích, và luôn có lý do để tiếp tục. Dễ giao việc cho người chưa đủ sức, nên chọn người chậm và kỹ hơn.", "TC-16"] }
      ],
      nangCao: [
        ["Thiên Cơ hành Mộc, thuộc Ất Mộc, hóa khí Thiện: khéo léo và mang lại bình an cho người khác qua hiểu biết.", "TC-02, TC-03"],
        ["Bạn hay tự so mình với người khác. So để tốt lên là mặt tốt của Thiên Cơ.", "TC-13"],
        ["Thích tìm quy luật nên hay đến với mệnh lý, Kinh Dịch, triết học. Có quan niệm rằng Thiên Cơ đi với bộ sao tâm linh thì đoán được chuyện từ những dấu hiệu rất nhỏ.", "TC-13, TC-15"]
      ]
    },

    "Thiên Đồng": {
      tuKhoa: "vô tư, chân thật và dễ đồng điệu",
      la: ["Thiên Đồng là sao của phúc và sự đồng lòng. Ở Mệnh, nó cho thấy bạn đối diện cuộc đời bằng sự chân thật, không để mình bận tâm quá nhiều.", "TD-02, TD-10"],
      ketQua: [
        ["Bạn đơn giản hóa được vấn đề, hợp với giảng dạy và truyền đạt.", "TD-11"],
        ["Bạn làm người khác dịu lại, giúp tập thể vui và thật sự đồng lòng.", "TD-11"],
        ["Bạn phải thích mới muốn làm. Đã thích thì rất nhiệt tình, nên có thể đi lên từ tay trắng.", "TD-10"],
        ["Vẻ ngoài vô tư nhưng bạn vẫn muốn được tôn trọng và đối xử bình đẳng.", "TD-10"]
      ],
      viSao: ["Vì hay nghĩ việc đơn giản hơn thực tế, bạn dễ bỏ qua vấn đề nhỏ đến khi trở tay không kịp. Bạn cũng tự chỉnh theo tần số người đối diện nên dễ bị cuốn, và dễ nản khi không được ghi nhận.", "TD-10, TD-12"],
      nenLam: [
        ["Lên kế hoạch xong thì đo lường và thử lại, đừng chỉ tin vào cảm giác.", "TD-12"],
        ["Khi vào môi trường đang hừng hực, hãy chờ một nhịp rồi mới tham gia.", "TD-12"],
        ["Chọn việc mình thật sự thích, rồi học thêm cách sắp xếp thời gian và đồ đạc.", "TD-10, TD-12"]
      ],
      satNhieu: ["Thiên Đồng gặp nhiều sát tinh dễ thấy đã cố hòa đồng mà không được, rồi mất đi sự chân thành vốn có. Lúc đó hãy quay về với những người mình không cần phải diễn.", "TD-12"],
      phu: [
        { sao: ["Địa Không", "Địa Kiếp", "Tuần", "Triệt"], t: ["Thiên Đồng gặp {sao}: dễ có cảm giác người ta không cần mình, và chọc vui nhưng không còn thật lòng.", "TD-12"] },
        { sao: ["Hóa Quyền"], t: ["Thiên Đồng Hóa Quyền: bớt lười, dễ biến sở thích thành công việc.", "TD-11"] }
      ],
      nangCao: [
        ["Thiên Đồng hành Thủy, thuộc Nhâm Thủy, hóa khí Phúc: hay qua được sự cố lớn và mang may mắn cho người khác.", "TD-01, TD-02"],
        ["Không phải bạn không nghĩ, mà là không để mình hoài nghi quá. Người ngoài vì thế hay thấy bạn vô tư.", "TD-10"],
        ["Có quan niệm rằng Thiên Đồng mang yếu tố tâm linh khá cao, biểu hiện thành trực giác nhạy.", "TD-11"]
      ]
    },

    "Thái Âm": {
      tuKhoa: "nhạy, quan tâm và giàu đời sống nội tâm",
      la: ["Thái Âm là sao của thế giới bên trong và sự tích lũy. Ở Mệnh, nó cho thấy bạn đối diện cuộc đời bằng độ nhạy và mong muốn tìm thấy sự an tâm.", "TA-02, TA-09"],
      ketQua: [
        ["Bạn có trực giác tốt, nhận ra những dấu hiệu nhỏ ở mình và người.", "TA-10"],
        ["Bạn gọi tên được điều đang làm người khác xao động, một câu nói có thể giúp họ bình tĩnh lại.", "TA-10"],
        ["Bạn giỏi quan sát, thống kê, phân loại, và tích lũy dần chứ không bùng phát.", "TA-02, TA-10"],
        ["Bạn quan tâm người khác và muốn được quan tâm, dần biết cách quy tụ nguồn lực về phía mình.", "TA-09, TA-10"]
      ],
      viSao: ["Độ nhạy đi kèm với lo lắng. Có khi đã đủ đầy mà vẫn lo, và khi bất an thì bạn dễ hành xử theo nỗi sợ, hoặc tự thuyết phục mình tin điều mình muốn tin. Bạn rõ bên trong nhưng có lúc mù mờ về chuyện bên ngoài.", "TA-09, TA-11"],
      nenLam: [
        ["Khi đang sợ, hãy dừng lại trước khi quyết định, nhất là chuyện tiền và niềm tin.", "TA-11"],
        ["Kiểm chứng điều trực giác mách bảo bằng thông tin cụ thể, đừng chỉ dựa vào cảm giác.", "TA-09, TA-11"],
        ["Chọn nơi đủ an toàn để nói ra điều mình cần, thay vì đòi hỏi những thứ khó hiểu.", "TA-09"]
      ],
      satNhieu: ["Thái Âm gặp nhiều sát tinh dễ từ chối xử lý cảm xúc của chính mình, lâu dần giảm trực giác, và dễ bị người khác dẫn dắt khi đang bất ổn.", "TA-11"],
      phu: [
        { sao: ["Địa Không"], t: ["Thái Âm gặp Địa Không: có lúc bạn từ chối đối diện cảm xúc của mình, nên giữ thói quen viết ra hoặc trò chuyện.", "TA-11"] },
        { sao: ["Hóa Quyền"], t: ["Thái Âm Hóa Quyền: vào môi trường nào cũng ít nhiều có ảnh hưởng ngầm.", "TA-10"] }
      ],
      nangCao: [
        ["Thái Âm hành Thủy, thuộc Quý Thủy, hóa khí Phú: phong phú về nội tâm và kinh nghiệm, không có nghĩa là giàu.", "TA-01, TA-02"],
        ["Quý Thủy khi thanh tịnh thì rất tỉnh, biết rõ ý đồ của người khác và của mình. Khi bất ổn thì rất dễ bị dắt đi.", "TA-11"],
        ["Hình tượng của Thái Âm là con mèo: rất cần an toàn, không an toàn thì thu mình lại.", "TA-09"]
      ]
    },

    "Thiên Lương": {
      tuKhoa: "hay phân tích, khắc kỷ và muốn mang điều tốt cho người khác",
      la: ["Thiên Lương là sao của sự che chở và lối sống có nguyên tắc. Ở Mệnh, nó cho thấy bạn đối diện cuộc đời bằng phân tích và mong muốn mang điều tốt lành cho người khác.", "TL-03, TL-11"],
      ketQua: [
        ["Bạn phân tích giỏi: đặt chuỗi câu hỏi, tách vấn đề thành thành phần nhỏ để tìm giải pháp thay thế.", "TL-12"],
        ["Bạn nhìn tổng thể, giữ các khâu đều nhau thay vì chỉ đẩy một phần.", "TL-12"],
        ["Bạn nhìn ra chỗ khổ của người khác và muốn giúp họ gỡ.", "TL-12"],
        ["Lúc trẻ có thể nông nổi và hơi vị kỷ. Qua trải nghiệm, bạn trở nên từ tốn, rộng lượng thật sự.", "TL-11"]
      ],
      viSao: ["Vì nghĩ nhiều và cầu toàn, bạn dễ trì hoãn đến sát hạn. Bạn cũng hay ôm việc của người khác rồi thấy bất công, và lời góp ý dù đúng vẫn có thể mang cảm giác bề trên.", "TL-13"],
      nenLam: [
        ["Làm trước một phiên bản đủ dùng, sau đó mới hoàn thiện.", "TL-13"],
        ["Tập nhận ra mình đang làm việc bao nhiêu giờ một ngày và đang gánh việc của ai.", "TL-13"],
        ["Khi góp ý, hãy nói phần tốt trước, và thử bày tỏ tình cảm qua một món quà có để ý.", "TL-11, TL-13"]
      ],
      satNhieu: ["Khả năng phân tích của Thiên Lương giảm khi gặp sát tinh, nhất là nhiều sao cùng lúc. Có phúc tinh, cát tinh đi kèm thì gỡ lại được phần nào.", "TL-12"],
      phu: [
        { sao: ["Địa Không", "Địa Kiếp"], t: ["Thiên Lương gặp {sao}: giai đoạn chưa trưởng thành dễ nói đạo lý mà làm khác, vì cả nể hoặc chưa tự nhìn được mình.", "TL-11"] },
        { sao: ["Linh Tinh", "Hỏa Tinh"], t: ["Thiên Lương gặp {sao}: thấy ai có vấn đề là muốn gỡ ngay. Nên hỏi xem người ta có cần không.", "TL-12"] },
        { sao: ["Văn Xương", "Văn Khúc", "Thiên Khôi", "Thiên Việt"], t: ["Thiên Lương gặp {sao}: chọn hàng, chọn phương án giỏi hơn, thấy được thành phần và chức năng của từng thứ.", "TL-12"] }
      ],
      nangCao: [
        ["Thiên Lương hành Thổ, thuộc Mậu Thổ, Thổ đới Mộc, hóa khí Ấm: bên ngoài hơi xa cách, ít nhiều có cảm giác cô đơn.", "TL-02, TL-03"],
        ["Bạn thường già trước tuổi: suy nghĩ già dặn, khắc kỷ, hay ôm chuyện người khác.", "TL-11"],
        ["Bạn hợp học mệnh lý, vì môn này cần tách công thức thành từng thành phần rồi hiểu vai trò của mỗi phần.", "TL-12"]
      ]
    },

    "Cự Môn": {
      tuKhoa: "sắc lời, hay nghi vấn và muốn hiểu cái ẩn sau",
      la: ["Cự Môn là sao của ngôn ngữ và sự tranh biện. Ở Mệnh, nó cho thấy bạn đối diện cuộc đời bằng câu hỏi đằng sau chuyện này còn gì.", "CM-01, CM-16"],
      ketQua: [
        ["Bạn nhận xét tinh tường, dễ nhìn ra tiềm năng hoặc nguy cơ từ một dấu hiệu nhỏ.", "CM-23"],
        ["Bạn nắm tốt ngữ cảnh và văn hóa, kết nối được nhiều lĩnh vực, hợp làm rõ những điều mơ hồ.", "CM-21, CM-22"],
        ["Bạn hay nghi vấn và đề phòng, nhưng đã tin thì tin rất chắc.", "CM-14"],
        ["Bạn thích cái xưa cũ và bí ẩn. Không ưa ai mà nói ra được thì bạn cũng không ghét nữa.", "CM-17, CM-20"]
      ],
      viSao: ["Bạn muốn giúp người khác tốt lên bằng lời nhận xét, nhưng lời đó dễ vướng phán xét và gây tổn thương. Vì vậy thị phi hay theo bạn, dù bạn ít khi muốn hại ai, và bạn có thể thu mình lại.", "CM-02, CM-15"],
      nenLam: [
        ["Trước khi kết luận, hãy tự hỏi mình đang nhìn từ mấy góc.", "CM-15, CM-18"],
        ["Chọn lúc và chỗ để góp ý, nói riêng thay vì trước đám đông.", "CM-15"],
        ["Nói cả ưu điểm lẫn nhược điểm ngay từ đầu, để khỏi phải giải thích về sau.", "CM-25"]
      ],
      satNhieu: ["Cự Môn gặp nhiều sát tinh có giai đoạn nhìn hẹp và khắt khe, tưởng một góc là toàn cảnh. Cần chủ động tìm thêm góc nhìn khác.", "CM-18"],
      phu: [
        { sao: ["Hóa Kỵ"], t: ["Cự Môn Hóa Kỵ: có lúc tự khổ vì sự khắt khe của chính mình, rồi từ đó học cách mở lòng.", "CM-18"] },
        { sao: ["Hóa Lộc"], t: ["Cự Môn Hóa Lộc: lời nói mang lại lợi ích. Hãy nói cả mặt chưa tốt để tránh rắc rối về sau.", "CM-23, CM-25"] },
        { sao: ["Hóa Quyền"], t: ["Cự Môn Hóa Quyền: lời nói thiên về thuyết phục và tạo ảnh hưởng.", "CM-23"] }
      ],
      nangCao: [
        ["Cự Môn thuộc Quý Thủy. Bình thường rất lý tính, nhưng một bản nhạc hay dòng chữ gắn với ký ức có thể khiến bạn chìm hẳn vào cảm xúc.", "TA-01, CM-19"],
        ["Hờn dỗi là còn kỳ vọng người kia hiểu ra. Lạnh lùng là đã gạt người đó ra ngoài.", "CM-20"],
        ["Muốn biết bạn hiểu người sâu đến đâu, xem hai sao bên cạnh: Tham Lang cho sự tò mò, Thiên Tướng cho sự kiên nhẫn.", "CM-16"]
      ]
    },

    "Thái Dương": {
      tuKhoa: "cầu tiến, thẳng thắn và thích lan tỏa",
      la: ["Thái Dương là sao của ý chí và sự lan tỏa. Ở Mệnh, nó cho thấy bạn đối diện cuộc đời bằng niềm tin rằng rồi mình sẽ tìm được cách.", "TDG-20, TDG-30"],
      ketQua: [
        ["Bạn cầu tiến, độc lập, thích tự chủ một khâu từ đầu đến cuối.", "TDG-24"],
        ["Bạn nhìn dài hạn, chú trọng nền móng và tư duy căn bản.", "TDG-28"],
        ["Bạn hào sảng, sẵn sàng phụng sự, coi trọng bạn bè và nơi mình thấy được thuộc về.", "TDG-20, TDG-21"],
        ["Bạn có niềm tin thúc đẩy được người xung quanh, biến kỹ năng thành nếp thường ngày.", "TDG-27, TDG-30"]
      ],
      viSao: ["Tự tin cao nên dễ nghĩ cách của mình là tốt nhất, rồi mất kiên nhẫn và làm giùm người khác. Sự nghiêm túc quá mức tạo áp lực và làm bạn mất kết nối. Bạn cũng dễ đánh đổi quá nhiều cho khao khát tỏa sáng.", "TDG-32, TDG-33, TDG-36"],
      nenLam: [
        ["Khi người khác làm chậm, hãy chỉ dẫn thay vì làm thay.", "TDG-32"],
        ["Cho phép mình nghỉ và nói ra khi đang mệt. Nhờ giúp đỡ không làm bạn yếu đi.", "TDG-26, TDG-30"],
        ["Nuôi lòng cảm thông và tập chế ngự cơn giận, nhất là khi kiêu hãnh bị động chạm.", "TDG-26, TDG-33, TDG-35"]
      ],
      han: ["Thái Dương hãm vẫn cầu tiến và hào sảng, chỉ là ý chí trồi sụt hơn. Miếu hay hãm chỉ là tương đối, kết quả còn tùy cách sống, phụ tinh và vận hạn.", "TDG-24, TDG-30"],
      satNhieu: ["Thái Dương gặp nhiều sao nóng dễ lộ tính độc tài ở nhà và gồng làm chỉ để có vị trí. Hãy thường xuyên hỏi lại vì sao mình đang làm việc này.", "TDG-32, TDG-34"],
      phu: [
        { sao: ["Triệt"], t: ["Thái Dương gặp Triệt: dễ nóng vội, chọn ngắn hạn, từng có cảm giác làm mà không được sở hữu. Qua khoảng 30 tuổi thường dần đỡ.", "TDG-29"] },
        { sao: ["Hỏa Tinh"], t: ["Thái Dương gặp Hỏa Tinh: rất nhiệt tình, giúp ai là giúp hết mình, nhưng cũng dễ tự tin thái quá.", "TDG-32, TDG-35"] }
      ],
      nangCao: [
        ["Thái Dương hành Hỏa, thuộc Bính Hỏa, hóa khí Quý. Người xưa quan niệm sao này chủ danh hơn lợi, còn có nghĩa là được việc.", "TDG-02, TDG-04"],
        ["Khi nóng lên, dấu hiệu rõ nhất là hạ tông giọng, tạo áp lực dù không nói gì nhiều.", "TDG-26"],
        ["Tật Ách luôn có Liêm Trinh: lòng tự trọng và ranh giới là phần bạn cần rèn nhất.", "TDG-35"]
      ]
    }
  };

  /* Hai chính tinh cùng ở cung Mệnh. Đủ 24 cặp mà bảng an sao tạo ra.
     thieu: sổ tay chỉ có ý rải rác, chi tiết nằm ở tài liệu chưa có. theoCung: khác biệt theo địa chi. */
  var CAP = {};
  function khoaCap(a, b) { return [a, b].sort().join("+"); }
  function themCap(a, b, d) { CAP[khoaCap(a, b)] = d; }
  var CAT_TU_DUONG = { sao: ["Ân Quang", "Thiên Quý", "Thiên Khôi", "Thiên Việt", "Thiên Quan", "Thiên Phúc"], t: ["Cặp sao này gặp {sao}: tăng sự đôn hậu, bớt manh động, giảm mâu thuẫn bên trong.", "TV-07"] };

  themCap("Tử Vi", "Thiên Phủ", {
    ten: "Tử Phủ",
    la: ["Tử Vi cho Thiên Phủ quyền quyết định và trật tự, Thiên Phủ cho Tử Vi sự bao dung và phần chuẩn bị. Bạn nhìn đời với mong muốn có một cơ ngơi và dấu ấn riêng.", "TV-07, HD-04"],
    ketQua: [
      ["Bạn phát triển từ từ, lên đến đâu chắc đến đó, dần có danh phận rõ.", "HD-04"],
      ["Bạn gây ấn tượng chuyên nghiệp trong lĩnh vực mình muốn theo.", "HD-04"],
      ["Bạn nói ít kỳ vọng nhưng thật ra kỳ vọng rất cao, và để ý người ta nói gì về mình.", "HD-04"]
    ],
    viSao: ["Hai sao cùng sáng dễ thành quá mức: bao bọc quá, giữ khư khư, ôm chuyện nhà. Vì mượn được nguồn lực từ anh em, họ hàng nên bạn dễ quen với điều đó, và đối xử có phần thiên vị.", "ĐS-02, HD-04"],
    nenLam: [
      ["Đừng vội. Nhịp hợp với bạn là chắc đến đâu đi đến đó.", "HD-04"],
      ["Tập trân trọng và biết ơn những nguồn lực mình đang được dùng.", "HD-04"]
    ],
    theoCung: {
      "Dần": ["Ở Dần, Tử Vi trội: cái tôi và tầm nhìn nổi rõ. Bạn ít bận tâm chuyện thiên hạ hơn, thương và hy sinh cho người thân, đã thương ai thì thương rất nhiều.", "ĐC-07, HD-05"],
      "Thân": ["Ở Thân, Thiên Phủ trội: bao dung, hậu thuẫn. Bạn quan tâm xung quanh rất nhiều dù trông như không để ý.", "ĐC-07, HD-04"]
    },
    phu: [{ sao: ["Địa Không", "Địa Kiếp"], t: ["Tử Phủ gặp {sao}: cái tôi cao cộng với hiểu lầm khiến khó hòa giải. Càng cần giữ lòng biết ơn.", "HD-04"] }]
  });

  themCap("Vũ Khúc", "Thiên Phủ", {
    ten: "Vũ Phủ",
    la: ["Vũ Khúc biết kiếm, Thiên Phủ biết giữ. Đây là cặp có cả phần kiếm tiền lẫn phần giữ tiền, và bạn nhìn đời khá thông minh, nhạy bén.", "VK-22, VK-26"],
    ketQua: [
      ["Bạn chịu khó, nỗ lực kiếm tiền và lập luận tốt.", "VK-22"],
      ["Bạn nắm bắt nhanh, thương lượng có lý có lẽ.", "VK-18, VK-26, TP-08"],
      ["Bạn có xu hướng chuẩn bị và tích lũy, không chỉ kiếm rồi tiêu.", "VK-22, TP-08"]
    ],
    viSao: ["Từng tổn thương hoặc không được thừa nhận, bạn có thể có giai đoạn vô thức tính lợi cho mình nhiều hơn. Khi có người chịu nói thẳng, bạn vẫn cân nhắc thay đổi.", "VK-26"],
    nenLam: [
      ["Khi bị phản bác, hãy nói ra góc nhìn của mình thay vì im rồi tự thu về.", "VK-17, VK-26"],
      ["Để người tin cậy góp ý về chuyện bạn có đang giữ phần mình quá nhiều không.", "VK-26"]
    ],
    phu: [{ sao: ["Triệt"], t: ["Vũ Phủ gặp Triệt: lúc nhỏ hơi cực, muốn bảo vệ quan điểm mà không nói được, làm mà có cảm giác bị phủ nhận.", "VK-26"] }]
  });

  themCap("Liêm Trinh", "Thiên Phủ", {
    ten: "Liêm Phủ",
    thieu: true,
    la: ["Liêm Trinh cho nguyên tắc, Thiên Phủ cho trách nhiệm. Bạn đối diện cuộc đời bằng cách nhận việc rồi gánh cho tròn.", "LV-04"],
    ketQua: [
      ["Bạn giải quyết vấn đề bằng cách nhận và gánh trách nhiệm.", "LV-04"],
      ["Bạn siêng, làm theo lộ trình rõ ràng.", "TD-09"],
      ["Đã chốt điều gì thì khó đổi.", "ĐS-02"]
    ],
    viSao: ["Cặp này luôn nằm ở Thìn hoặc Tuất, nơi mọi người hay có cảm giác có tài, có hoài bão nhưng phải làm tròn vai trò trước đã. Việc này xong lại đến việc khác.", "LV-01"],
    nenLam: [
      ["Chủ động rèn một phẩm chất dài hạn, vì đây là cách đi lên ở vị trí này.", "LV-01"],
      ["Tránh tâm lý muốn một mình nhận hết phần vinh quang.", "LV-01"]
    ],
    theoCung: {
      "Thìn": ["Ở Thìn, phẩm chất nên rèn là dung hòa và cảm thông. Bạn hay vô tình tạo cảm giác bề trên.", "MỘ-01"],
      "Tuất": ["Ở Tuất, phẩm chất nên rèn là đức tin và kỷ luật. Bạn nhiệt tình giúp người nhưng dễ nóng hơn khi bị phụ lòng.", "LV-01"]
    }
  });

  themCap("Tử Vi", "Thiên Tướng", {
    ten: "Tử Tướng",
    la: ["Thiên Tướng giúp Tử Vi trình bày được điều mình muốn. Bạn có tầm nhìn và biết cách nói ra sao cho người khác tin.", "TT-18"],
    ketQua: [
      ["Bạn trình bày ý định và tầm nhìn rõ ràng, thuyết phục.", "TT-18"],
      ["Bạn tự cảm nhận được hành vi của mình nên hiểu bản thân và biết điều hơn.", "TT-18"],
      ["Đã quyết điều gì thì bạn giữ rất lâu.", "TT-06"]
    ],
    viSao: ["Tử Vi kiên định, Thiên Tướng giữ cảm nhận của mình, nên hai sao cộng lại khiến bạn rất lì. Đó là sức bền, cũng là lý do bạn khó đổi ý.", "TT-06, TV-08"],
    nenLam: [
      ["Thỉnh thoảng hỏi lại xem điều mình đang giữ có còn đáng giữ không.", "TT-06"],
      ["Tập đồng cảm với người trong cuộc, đây là trọng tâm của bố cục này.", "HD-03"]
    ]
  });

  themCap("Vũ Khúc", "Thiên Tướng", {
    ten: "Vũ Tướng",
    la: ["Vũ Khúc cho lý lẽ, Thiên Tướng cho cách trình bày. Bạn đối diện cuộc đời bằng lập luận rõ ràng và sự chăm chỉ.", "TT-18"],
    ketQua: [
      ["Bạn lập luận và trình bày tốt, hợp thương thuyết, truyền thông.", "TT-18"],
      ["Bạn rất chăm, vì Thiên Tướng kiên nhẫn cộng với Vũ Khúc chịu khó.", "TT-18"]
    ],
    viSao: ["Cả hai sao đều dễ đóng lòng sau tổn thương. Sự xa cách không phải bẩm sinh mà đến từ những lần va chạm, rồi tính toán nhiều dần và khó phối hợp.", "TT-18"],
    nenLam: [
      ["Sau một lần tổn thương, hãy chủ động mở lại ít nhất một mối quan hệ.", "TT-18"],
      ["Khi làm chung, nói rõ phần việc thay vì tự giữ và tự tính.", "TT-18"]
    ]
  });

  themCap("Liêm Trinh", "Thiên Tướng", {
    ten: "Liêm Tướng",
    la: ["Liêm Trinh cứng từ bên trong, Thiên Tướng bướng ở bên ngoài. Cộng lại, bạn cứng từ trong ra ngoài và rất coi trọng sự liêm chính.", "TT-14, TT-18"],
    ketQua: [
      ["Bạn chịu đựng tốt, cả về sức lẫn về tinh thần.", "TT-18"],
      ["Bạn giỏi dùng mối quan hệ và quảng giao.", "TT-18"],
      ["Bạn đặt mục tiêu dài hạn tốt và làm việc trong khuôn khổ.", "HD-04"]
    ],
    viSao: ["Đã chốt thì khó đổi, nên gặp khó bạn thường chọn kiên trì và chịu đựng. Cũng vì cứng cả trong lẫn ngoài, bạn là người khá khó tính.", "ĐS-02, TT-18, HD-04"],
    nenLam: [
      ["Khi thấy mình đang chịu đựng quá lâu, hãy xem lại mục tiêu thay vì cố thêm.", "HD-04, LT-18"],
      ["Dành chỗ cho những cách làm khác cách của mình.", "TT-18"]
    ],
    theoCung: { "Ngọ": ["Ở Ngọ, kỳ vọng của bạn dễ thành một ý nghĩ không buông được, nên càng cần tập xả.", "HD-05"] },
    satNhieu: ["Liêm Tướng gặp nhiều sát tinh dễ bướng đến mức chỉ biết mình. Hãy có một người đủ tin để nói thẳng với bạn.", "TT-18"]
  });

  themCap("Tử Vi", "Tham Lang", {
    ten: "Tử Tham",
    la: ["Tham Lang muốn học và đổi mới, Tử Vi cẩn trọng và giữ cái của mình. Bạn sống giữa hai lực đó: nhiều ham muốn nhưng không dễ nghe ai.", "TV-07"],
    ketQua: [
      ["Bạn có năng lực hành động và biết sắp xếp thứ tự việc.", "TV-07"],
      ["Bạn chỉ thật sự nghe người mình nể.", "TV-07"],
      ["Đi theo hướng tu dưỡng, nghiên cứu, bạn đúc kết được trí tuệ của riêng mình.", "TV-07"]
    ],
    viSao: ["Hai sao gây mâu thuẫn bên trong. Không có hướng đi rõ, sức lực dễ tiêu vào hưởng thụ và tham vọng quá cao. Bố cục này nhiều sao hãm nên thường phải qua khó khăn rồi mới tự điều chỉnh.", "TV-07, TDG-11, ĐS-04"],
    nenLam: [
      ["Chọn một con đường học hỏi hoặc tu dưỡng và đi đường dài.", "TV-07"],
      ["Tìm người mình nể để có người nói thật với mình.", "TV-07"]
    ],
    phu: [CAT_TU_DUONG],
    nangCao: [["Người xưa quan niệm Tử Tham ở Mão, Dậu là số ẩn tu, giác ngộ cao. Muốn vậy cần đi cùng các sao tu tập như Thiên Quan, Thiên Phúc, Ân Quang, Thiên Quý.", "TC-19"]]
  });

  themCap("Tử Vi", "Thất Sát", {
    ten: "Tử Sát",
    la: ["Thất Sát cho sức thực thi, Tử Vi cho trật tự và sự kiên định. Bạn dám làm dám chịu.", "TV-07, TT-06"],
    ketQua: [
      ["Bạn xông tới làm cho xong, có năng lực hành động và biết ưu tiên.", "TV-07, TT-06"],
      ["Sự kiên định và lòng từ bi của Tử Vi tiết chế phần gay gắt của Thất Sát.", "TS-19"]
    ],
    viSao: ["Tử Vi độc tôn, Thất Sát sâu và ít bạn, nên có giai đoạn bạn rất khó gần và ít kết nối. Khi đó nếu tức giận, phản ứng của bạn có thể rất mạnh.", "TS-19"],
    nenLam: [
      ["Chủ động giữ kết nối với vài người, nhất là khi đang một mình gánh việc.", "TS-19"],
      ["Dành thời gian gỡ mâu thuẫn bên trong trước khi vội làm ra ngoài.", "TS-19, ĐS-04"]
    ],
    theoCung: {
      "Tỵ": ["Ở Tỵ, trọng tâm của bạn là thực tại: xử lý việc thực tế, đi đường riêng.", "HD-03"],
      "Hợi": ["Ở Hợi, trọng tâm của bạn là nhận thức về hậu quả: nhiều ý tưởng và dễ nói ra sự thật.", "HD-03"]
    },
    phu: [CAT_TU_DUONG]
  });

  themCap("Tử Vi", "Phá Quân", {
    ten: "Tử Phá",
    la: ["Tử Vi làm chủ phần tâm, Phá Quân làm chủ phần thân. Bạn tự quyết thái độ sống của mình, muốn làm tới cùng là làm tới cùng.", "TV-07, PQ-25"],
    ketQua: [
      ["Bạn rất chủ động, giải quyết vấn đề giỏi và mở mang được cho người khác.", "PQ-25"],
      ["Bạn có thể rất hy sinh, tự chịu thiệt để người khác được phần hơn.", "PQ-25"],
      ["Sai thì khó nói lời xin lỗi, thường làm gì đó để bù đắp.", "TV-07, PQ-25"]
    ],
    viSao: ["Đây là cặp có cái tôi cao nhất, nên bạn khó lắng nghe và khó nhận ra mình đã quá đáng. Tập trung vào việc tự giải quyết chuyện của mình, bạn có thể đưa ra giải pháp mà trong đó có người phải chịu thiệt.", "TV-07, PQ-25"],
    nenLam: [
      ["Trước khi chốt giải pháp, hỏi xem ai đang chịu thiệt trong đó.", "PQ-25"],
      ["Tập nói thẳng lời nhận sai, đừng chỉ dùng việc làm để bù.", "PQ-25"]
    ],
    phu: [CAT_TU_DUONG, { sao: ["Địa Kiếp"], t: ["Tử Phá gặp Địa Kiếp: rất giỏi, khó mấy cũng cắm đầu vượt qua, nhưng đơn độc và phải đánh đổi nhiều. Có lúc bỏ một vị trí hay ý định, không hẳn là xấu vì giảm được cố chấp.", "TV-07"] }]
  });

  themCap("Liêm Trinh", "Tham Lang", {
    ten: "Liêm Tham",
    la: ["Liêm Trinh chân thành, Tham Lang nhiều khát vọng. Bạn có nhiệt thành lớn và thương người, ham muốn cũng nhiều tương ứng.", "LT-22"],
    ketQua: [
      ["Bạn nhiệt tình, muốn làm và muốn giúp.", "LT-22"],
      ["Bạn có khi bị người khác hiểu lầm là tham lợi. Có vì lợi hay không còn tùy các sao đi kèm, thường là vì lý tưởng hoặc điều mình không chấp nhận được.", "LT-22, TS-19"]
    ],
    viSao: ["Những cơn giận hoặc ham muốn bất chợt đến nhanh, trong khi hai sao này ở Mệnh đều ở thế hãm nên khó điều tiết.", "LT-22"],
    nenLam: [
      ["Liên tục học và nâng nhận thức. Hiểu nhân quả là cách để tiết chế được lúc bất chợt.", "LT-22"],
      ["Khi xoay mọi cách vẫn kẹt, hãy xem lại chính mục đích.", "LT-18"]
    ],
    theoCung: { "Tỵ": ["Ở Tỵ, bạn kiên trì và biết dùng phương pháp để đạt mục tiêu, nhưng về sau dễ cứng lại với mục đích của mình.", "ĐC-07"] }
  });

  themCap("Liêm Trinh", "Thất Sát", {
    ten: "Liêm Sát",
    la: ["Liêm Trinh giữ nguyên tắc, Thất Sát thực thi. Bạn giám sát và đốc thúc rất tốt, đã làm thì phải làm cho được.", "TS-19"],
    ketQua: [
      ["Bạn đốc thúc, giám sát và thi hành rất mạnh.", "TS-19"],
      ["Bạn chân thành và thấu cảm, dù bề ngoài cứng.", "TS-19"]
    ],
    viSao: ["Liêm Trinh vốn nóng, cộng với cảm xúc sâu của Thất Sát, nên bạn khó kìm cơn nóng và có nhiều mâu thuẫn bên trong. Bạn cũng dễ buồn lâu và khó chấp nhận những mất mát đang gặp.", "TS-19, LT-22"],
    nenLam: [
      ["Tìm cách xả cảm xúc qua tay chân, trước khi nó thành ý nghĩ lặp đi lặp lại.", "LT-15, TS-16"],
      ["Giữ những khoảng thời gian thanh lọc cảm xúc sau mỗi chuyện lớn.", "TS-13, TS-16"]
    ]
  });

  themCap("Liêm Trinh", "Phá Quân", {
    ten: "Liêm Phá",
    la: ["Liêm Trinh cho nguyên tắc và sự sắp xếp, Phá Quân cho sức tạo mới. Bạn rất chân thành, bộc trực và làm theo cách riêng.", "LT-17, LT-22"],
    ketQua: [
      ["Bạn sắp xếp theo cách riêng và làm được những việc cần cả nguyên tắc lẫn xông pha.", "LT-17"],
      ["Bạn rất chân thành và thẳng.", "LT-22"]
    ],
    viSao: ["Khi nóng lên, bạn dễ độc đoán và ngang, làm rạn quan hệ và mất niềm tin của người xung quanh. Hai sao này ở Mệnh đều ở thế hãm, nên việc điều tiết càng khó hơn.", "LT-22"],
    nenLam: [
      ["Học cách giữ hòa khí, đây là điều giúp bạn giữ được sự chân thành về lâu dài.", "LT-22"],
      ["Có một môn vận động mạnh để xả, và nói chuyện trước khi tự kết luận.", "PQ-14, PQ-25"]
    ]
  });

  themCap("Vũ Khúc", "Tham Lang", {
    ten: "Vũ Tham",
    la: ["Tham Lang nhiều ý tưởng và tham vọng, Vũ Khúc biết chia việc và kiếm tiền. Bạn dùng năng lực hành động của mình để làm ra thu nhập.", "VK-22"],
    ketQua: [
      ["Bạn có năng lực làm ra thứ khiến người ta muốn trả tiền.", "VK-22"],
      ["Thời trẻ bạn tò mò, học hỏi nhiều và tham vọng cao tương ứng.", "VK-22"],
      ["Bạn rất ổn khi đã học được cách kiểm soát sự vội vàng.", "VK-22"]
    ],
    viSao: ["Sợ lỡ cơ hội khiến bạn dễ vội và đẻ thêm dự án. Dự án thêm thì phải đổ thêm tiền, dễ thành vòng xoáy mất cân đối tài chính.", "VK-22"],
    nenLam: [
      ["Trước khi mở thêm việc mới, hãy tính xem việc cũ có đang thực sự có lãi không.", "VK-19, VK-22"],
      ["Kiếm giỏi chưa phải là giàu. Hãy học thêm cách giữ tiền và để tiền sinh tiền.", "VK-22"]
    ],
    nangCao: [["Người xưa quan niệm cặp này trước 30 tuổi bôn ba thì sau 30 tuổi ổn định. Có thể hiểu là chật vật sớm đã dạy bạn bớt hấp tấp.", "VK-22"]]
  });

  themCap("Vũ Khúc", "Thất Sát", {
    ten: "Vũ Sát",
    la: ["Hai sao hành Kim gặp nhau. Bạn đối diện cuộc đời bằng quan sát, đúc kết cô đọng và cách giải quyết nhanh gọn.", "TS-19, VK-22"],
    ketQua: [
      ["Bạn hợp với công việc kỹ thuật cao, cần tỉ mỉ, tay nghề và khuôn khổ rõ.", "VK-22"],
      ["Bạn thấy được đâu là chức năng mấu chốt của một sản phẩm.", "TS-19"]
    ],
    viSao: ["Cả hai sao đều cứng và có xu hướng cắt bỏ, nên giải quyết của bạn dễ không vẹn đôi bên. Việc kỹ thuật thì ổn, nhưng làm ăn và quan hệ thì cần mềm hơn.", "VK-22, TS-19"],
    nenLam: [
      ["Khi làm ăn, học cách tìm phương án đôi bên cùng có lợi.", "VK-22"],
      ["Trước khi cắt bỏ một việc hay một người, thử nói ra điều mình đang cảm thấy.", "VK-17, TS-13"]
    ],
    phu: [{ sao: ["Lộc Tồn"], t: ["Vũ Sát gặp Lộc Tồn: thường là giữ tiền rất chặt, hợp tác hơi khó vì giữ phần mình nhiều.", "TS-19"] }]
  });

  themCap("Vũ Khúc", "Phá Quân", {
    ten: "Vũ Phá",
    la: ["Vũ Khúc cương trực, Phá Quân bộc trực. Bạn rất thẳng và cứng cỏi, hợp với những lĩnh vực phải xông pha.", "VK-22, PQ-25"],
    ketQua: [
      ["Bạn kiếm được nhiều và tiêu cũng nhiều. Thích ai thì rất chịu chi.", "VK-22, PQ-25"],
      ["Bạn giỏi và không dễ khuất phục.", "PQ-25"],
      ["Khi bước ra ngoài và thấy cảnh khó hơn mình, bạn rất nỗ lực giúp họ cải thiện.", "PQ-25"]
    ],
    viSao: ["Cứng quá thì dễ gãy. Bạn rất khó chấp nhận bị vùi dập, cái tôi cao và khó mở lời nhận sai. Nếu chỉ ở trong vùng quen thuộc, bạn có thể thấy đời mình khổ nhất.", "VK-22, PQ-25"],
    nenLam: [
      ["Bước ra ngoài, đến những nơi khác để đổi góc nhìn và tìm thấy việc đáng làm.", "PQ-25"],
      ["Đổi tiền kiếm được thành tài sản sớm, vì tiền trong tay bạn đi rất nhanh.", "PQ-25"]
    ]
  });

  themCap("Thiên Cơ", "Thái Âm", {
    ten: "Cơ Âm",
    la: ["Thiên Cơ hiểu cơ chế, Thái Âm thấy sự thật bên trong. Bạn giỏi chỉ ra điều hiển nhiên mà ít ai nhận ra, khiến người khác thông suốt.", "TC-19"],
    ketQua: [
      ["Bạn thấu hiểu cao, chỉ được mấu chốt của vấn đề.", "TC-19"],
      ["Bạn hợp vai trò cố vấn từ góc nhìn người ngoài.", "TA-14"],
      ["Thống kê củng cố dự đoán, nên bạn dự đoán khá nhạy.", "TA-10, TDG-28"]
    ],
    viSao: ["Hai sao cùng tăng bất an: biết nhiều quá nên lo, dễ đổi quan điểm khi nghe tin mới. Đứng ngoài thì bạn khách quan, nhưng bước vào cuộc rồi thì rất dễ rối.", "TC-19, TA-14"],
    nenLam: [
      ["Làm tròn phần của mình và biết giới hạn giữa lo cho người với làm thay người.", "TC-19"],
      ["Tập trung vào những gì mình thật sự ảnh hưởng được.", "TC-19"],
      ["Khi đang rối, lùi ra để nhìn như người ngoài trước khi quyết.", "TA-14"]
    ],
    theoCung: {
      "Dần": ["Ở Dần, dễ có tật quá phận: do lo cho người mà lấn sang việc không thuộc bổn phận mình.", "TC-19"],
      "Thân": ["Ở Thân, dễ bận tâm lo cho cả thiên hạ thay vì tập trung vào bản thân và điều mình ảnh hưởng được.", "TC-19"]
    },
    phu: [{ sao: ["Trực Phù", "Bệnh Phù"], t: ["Cơ Âm gặp {sao}: không chỉ lo chuyện mình mà còn ôm chuyện người khác, đi dọn hậu quả và chịu thiệt.", "TC-19"] }]
  });

  themCap("Thiên Cơ", "Thiên Lương", {
    ten: "Cơ Lương",
    la: ["Thiên Lương hệ thống hóa điều Thiên Cơ đúc kết. Bạn nhìn đời bằng trí tuệ và học thuật, rất thích phân tích.", "TC-19"],
    ketQua: [
      ["Bạn giỏi bàn chiến lược, chiến thuật và phân tích dữ liệu.", "TC-19"],
      ["Bạn hợp học những môn có hệ thống, kể cả mệnh lý.", "TC-19"],
      ["Bạn giải quyết chuyện khó bằng khả năng phân tích của mình.", "LV-04"]
    ],
    viSao: ["Vì nhảy số quá nhanh, người khác khó theo kịp và không hiểu vì sao bạn kết luận như vậy. Bạn cũng dễ nghĩ quá xa: từ một vấn đề trong một mối quan hệ mà thấy cả đời đều có vấn đề.", "TC-19"],
    nenLam: [
      ["Trình bày cả các bước suy luận, để người khác phối hợp được với bạn.", "TC-19"],
      ["Khi đang nghĩ xa quá, hãy quay về chuyện cụ thể trước mắt.", "TC-19, TC-16"]
    ]
  });

  themCap("Thiên Cơ", "Cự Môn", {
    ten: "Cơ Cự",
    la: ["Thiên Cơ biết chọn, Cự Môn thấy tiềm năng người khác bỏ qua. Bạn sắp xếp âm thầm, xong việc người khác mới biết.", "TC-19, CM-23"],
    ketQua: [
      ["Bạn giỏi tìm đường lối và phương pháp hiệu quả.", "TC-19"],
      ["Bạn chọn khác người: chọn bạn, chọn nơi học, chọn sản phẩm.", "CM-23"],
      ["Cặp này được xem là dễ buôn bán.", "CM-23"]
    ],
    viSao: ["Cự Môn chủ quan, nên bạn có thể phân tích thiếu khách quan: đem quy luật của lĩnh vực cũ áp sang hoàn cảnh mới, hoặc phân tích theo điều mình thích, và khó nghe góp ý.", "TC-19"],
    nenLam: [
      ["Khi bước sang lĩnh vực mới, hãy hỏi người trong nghề trước khi áp quy luật cũ.", "TC-19"],
      ["Tự hỏi mình đang kết luận vì đúng hay vì thích.", "TC-19"]
    ]
  });

  themCap("Thiên Đồng", "Thái Âm", {
    ten: "Đồng Âm",
    la: ["Thiên Đồng thông hiểu, Thái Âm thấu suốt. Bạn giỏi phân tích sâu và khơi ra những điều cần quan tâm mà ít ai để ý.", "TD-15"],
    ketQua: [
      ["Bạn hợp nghiên cứu, phân tích, kinh doanh và bán hàng nhờ thấy được cái ít ai quan tâm.", "TD-15"],
      ["Tính trẻ con của Thiên Đồng làm mọi thứ nhẹ lại.", "TA-14"],
      ["Bạn có khiếu về tâm lý, hay nói trúng điều người khác đang giấu.", "TD-15"]
    ],
    viSao: ["Hai sao Thủy khiến kỳ vọng và mơ mộng cao, nên bạn thích chọn con đường trông nhẹ nhàng. Dù rất thông minh khi phân tích, bạn vẫn dễ bị dụ, và một chi tiết nhỏ có thể làm cảm xúc thay đổi rất nhanh.", "TD-15, TA-14"],
    nenLam: [
      ["Khi một việc trông quá dễ dàng, hãy kiểm tra thêm một lần nữa.", "TD-15"],
      ["Tập kiên nhẫn với đoạn đường chưa đẹp.", "TD-15"],
      ["Để ý xem lời mình nói có chạm vào điều người khác không muốn nhắc đến không.", "TD-15"]
    ],
    theoCung: {
      "Tý": ["Ở Tý, thường có một giai đoạn khổ tận cam lai: chịu hết giai đoạn đó rồi mới dễ chịu.", "TD-15"],
      "Ngọ": ["Ở Ngọ, thường có giai đoạn phải hy sinh, đứng ra làm cho người khác, rồi về sau mới thu về.", "TD-15"]
    }
  });

  themCap("Thiên Đồng", "Thiên Lương", {
    ten: "Đồng Lương",
    la: ["Thiên Đồng nắm bắt, Thiên Lương hệ thống. Bạn nhìn vấn đề đa chiều và sắp xếp lại được điều mình hiểu.", "TD-15"],
    ketQua: [
      ["Bạn nắm bắt rất nhanh, nói chuyện một lúc là biết người ta có nói thật không.", "TD-15"],
      ["Bạn hợp việc vừa cần xâu chuỗi thông tin vừa cần hệ thống, như quản lý dữ liệu khách hàng.", "TD-15"],
      ["Bạn lúc thì trẻ con, lúc thì như người già: suy nghĩ già dặn, phân tích nhiều, khắc kỷ.", "TL-11"]
    ],
    viSao: ["Bạn hay có hình dung cụ thể rằng phải làm hành động này mới là quan tâm. Người ta quan tâm theo cách khác thì bạn thấy không được quan tâm, rồi dễ trở nên vô tâm để tự bảo vệ.", "TD-15"],
    nenLam: [
      ["Nói ra cách quan tâm mình mong muốn, và tập nhận ra cách quan tâm khác của người khác.", "TD-15"],
      ["Giảm bớt việc ôm chuyện của mọi người.", "TL-11"]
    ]
  });

  themCap("Thiên Đồng", "Cự Môn", {
    ten: "Đồng Cự",
    la: ["Hai sao Thủy gặp nhau: tình cảm nhiều, kỳ vọng cao. Bạn sống với mong muốn được thông cảm và được đối xử bình đẳng.", "TD-15"],
    ketQua: [
      ["Bạn khó nói cảm xúc bằng lời nhưng diễn tả được qua viết.", "CM-32"],
      ["Về sau, lòng thương người và ý muốn giúp người của bạn dễ phát triển.", "CM-32"]
    ],
    viSao: ["Nói ra thì cảm xúc nhiều quá nên dễ bị hiểu lầm, không nói thì thành ấm ức. Vì kìm nhiều, có giai đoạn bạn chống đối, hờn dỗi, rồi bùng ra thành những phản ứng khó kiểm soát.", "CM-32, TD-15"],
    nenLam: [
      ["Viết ra những điều khó nói, trước khi đưa cho ai hoặc tự mình đọc lại.", "CM-32"],
      ["Tìm người chịu ngồi nghe để cảm xúc không bị dồn lại.", "TD-15"]
    ]
  });

  themCap("Thái Dương", "Thái Âm", {
    ten: "Âm Dương",
    thieu: true,
    la: ["Thái Dương hào sảng, Thái Âm để ý từng chi tiết. Bạn nghĩ đồng thời cả hai phía: cho và thu, đúng và sai, trắng và đen.", "TA-14, PQ-25"],
    ketQua: [
      ["Bạn kết hợp được những thứ trái nhau nên hay có giải pháp sáng tạo, rất hợp kinh doanh.", "TA-14, PQ-25"],
      ["Con đường học chính quy thường khá vất vả với bạn.", "TA-14"],
      ["Bạn có nội tâm nóng lạnh thất thường: lúc rộng rãi, lúc rất kỹ.", "TA-14"]
    ],
    viSao: ["Sự thăng tiến cần nhất quán, trong khi bạn có lúc muốn thế này, lúc muốn thế kia. Vì nghĩ theo cách riêng, bạn phải nỗ lực nhiều mới hòa hợp được với xung quanh.", "TA-14"],
    nenLam: [
      ["Chọn một mục tiêu dài và giữ nhất quán với nó trước mắt mọi người.", "TA-14"],
      ["Tập nghĩ theo cách của người khác trước khi đưa ra giải pháp của mình.", "TA-14, PQ-25"]
    ],
    nangCao: [["Người xưa quan niệm Nhật Nguyệt đồng cung ở Sửu, Mùi là bất hiển công danh. Có thể hiểu là thiếu sự nhất quán thì khó đi đường thăng tiến thẳng, không phải là không thành công.", "TA-14"]]
  });

  themCap("Thái Dương", "Thiên Lương", {
    ten: "Dương Lương",
    thieu: true,
    la: ["Cả hai sao đều hay cho. Bạn nhiệt tình giúp người, hào sảng, và thích đem kinh nghiệm đi chỉ dẫn người khác.", "TL-18"],
    ketQua: [
      ["Bạn nhiệt tình và rộng rãi với người cần giúp.", "TL-18"],
      ["Cặp này đi với Văn Xương, Văn Khúc, Hóa Lộc thì hợp với việc dạy và chỉ dẫn.", "TL-18"],
      ["Bạn thường tập trung vào việc làm sao cho thành, ít tính toán chuyện người này người kia.", "TDG-39"]
    ],
    viSao: ["Thiên Lương hiếu thắng, Thái Dương tự mãn, nên kiêu hãnh của bạn rất cao và người khác có thể thấy bạn áp đặt. Bạn giúp người được nhưng khó đón nhận sự giúp đỡ. Lúc trẻ, sự nóng vội dễ khiến bạn làm liều.", "TL-18"],
    nenLam: [
      ["Tập đón nhận giúp đỡ, đây thường là bước ngoặt mở lòng của bạn.", "TL-18"],
      ["Xem kỹ quy định trước khi đi đường tắt.", "TL-18"],
      ["Khi mọi thứ tưởng không qua được, hãy nhớ đó cũng là lúc ý chí của bạn lớn lên.", "TL-18"]
    ],
    phu: [{ sao: ["Hóa Khoa"], t: ["Dương Lương gặp Hóa Khoa: một vấp ngã không nặng nhưng đủ làm bạn tỉnh ra, rồi tự biết giữ cân bằng.", "TL-18"] }],
    theoCung: { "Mão": ["Ở Mão, khi đã có tiếng thì tiếng vang rất rộng. Người xưa gọi là Nhật Chiếu Lôi Môn.", "MỘ-01"] }
  });

  themCap("Thái Dương", "Cự Môn", {
    ten: "Cự Nhật",
    thieu: true,
    la: ["Cự Môn cho trắc ẩn và lời nói, Thái Dương cho ý chí và niềm tin hướng tới. Hai sao đỡ cho nhau: thấy Cự Môn phải xem Thái Dương, và ngược lại.", "CM-27"],
    ketQua: [
      ["Con đường sự nghiệp và cách kiếm tiền của bạn thường không cố định. Bạn làm nhiều việc rồi đến một giai đoạn mới đạt được vị trí.", "TDG-01"],
      ["Bạn kết nối được nhiều lĩnh vực, hay đi từ nơi này sang nơi khác, và hợp với việc giảng dạy.", "CM-10, CM-21"]
    ],
    viSao: ["Khi Thái Dương yếu, bạn dễ chìm trong chuyện cũ và ấm ức. Khi Cự Môn yếu, bạn khó thông cảm và khó nói cho người khác hiểu. Trong cặp này cũng dễ nảy sinh tự mãn vì thấy mình sáng hơn người.", "CM-27, CM-24"],
    nenLam: [
      ["Khi đang chìm trong chuyện cũ, đặt cho mình một việc cụ thể phải làm ở phía trước.", "CM-27"],
      ["Giữ lòng trắc ẩn. Góp ý cho người khác đừng làm mất đi phần sáng của họ.", "CM-24, CM-27"]
    ],
    theoCung: {
      "Dần": ["Ở Dần, Thái Dương trội: sừng sững, có tầm nhìn, dễ tạo áp lực.", "ĐC-07"],
      "Thân": ["Ở Thân, Cự Môn trội: tinh tường và mưu lược.", "ĐC-07"]
    }
  });

  var VCD = {
    la: ["Cung Mệnh của bạn không có chính tinh, gọi là vô chính diệu. Không có nghĩa là bạn thiếu cá tính, mà là bạn ít bộc lộ, bản tánh nằm ở nơi khác trên lá số.", "VCD-01, VCD-09"],
    ketQua: [
      ["Bạn thích nghi rất cao, vào môi trường nào cũng sống được.", "VCD-02, VCD-11"],
      ["Bạn tiếp thu nhanh và cũng quên nhanh những gì không dùng tới.", "VCD-02"],
      ["Suy nghĩ của bạn ít định hình sẵn, và bạn dễ bỏ qua những chuyện đã xảy ra.", "VCD-02"],
      ["Bạn không hề lười. Khi đứng sau một người hoặc một tổ chức và được giao việc, bạn làm rất nhiệt tình, cách này không được thì tìm cách khác.", "VCD-11"]
    ],
    viSao: ["Hành động của bạn thường cần được kích phát từ bên ngoài, nên người xung quanh và hoàn cảnh ảnh hưởng nhiều đến cách bạn nghĩ. Vì vậy phải đọc cung đối diện và hai cung bên cạnh, không lấy sao cung Tài Bạch, Quan Lộc để luận Mệnh.", "VCD-08, VCD-10"],
    nenLam: [
      ["Chọn môi trường và người đi cùng thật kỹ, vì họ định hình bạn nhiều hơn bạn nghĩ.", "VCD-08"],
      ["Vai trò phó, cố vấn thường hợp hơn đứng ra làm chính.", "VCD-11"],
      ["Ra ngoài, đi xa sẽ giúp bạn phát triển hơn.", "VCD-11"]
    ],
    diBan: "Cung đối diện là Thiên Di, nơi nên đọc đầu tiên.",
    tatBan: "Tật Ách cho biết bản tánh.",
    giapBan: "Hai cung bên cạnh cho biết ai ảnh hưởng đến cách bạn nghĩ.",
    diMa: "VCD-10", tatMa: "VCD-09", giapMa: "VCD-08",
    sat: ["Cung Mệnh có {sao}: tính chất của cung đậm màu sao này. Với Mệnh vô chính diệu, sát tinh lại giúp bạn có cá tính hơn, bớt do dự và đối diện vấn đề nhiều hơn.", "VCD-03, VCD-04"],
    khong: ["Cung Mệnh có {sao}: không phải cung trống. Bạn có khả năng ngộ ra điều sâu xa và hay gặp chuyện bất ngờ.", "VCD-05"],
    tamKhong: ["Cung Mệnh hội đủ Thiên Không, Địa Không và Tuần, gọi là Đắc Tam Không. Người xưa quan niệm đây là cách phú quý khác thường.", "VCD-06"],
    than: ["Thân cùng ở cung Mệnh vô chính diệu: rất giỏi ứng biến, xử lý được việc người khác cần, nhưng khó đoán cả suy nghĩ lẫn hành động.", "THAN-03, THAN-04, THAN-05"],
    nangCao: [
      ["Có quan niệm rằng người Mệnh vô chính diệu có trực giác cao, cả về tâm linh.", "VCD-11"],
      ["Có quan sát cho rằng, khoảng trước tuổi trung niên, người Mệnh vô chính diệu hay qua được các sự cố. Về sau nên lưu ý an toàn kỹ hơn. Đây chỉ là quan sát, chưa có lời giải thích.", "VCD-12"],
      ["Chuyện không hay xảy ra ở cung vô chính diệu thường nhẹ hơn, vì bạn cũng ít làm lớn chuyện.", "VCD-07"]
    ]
  };

  var SAT = ["Kình Dương", "Đà La", "Địa Không", "Địa Kiếp", "Linh Tinh", "Hỏa Tinh"];
  var SANG = { "M": 1, "V": 1 };

  function dien(mau, sao) { return mau.replace(/\{sao\}/g, sao).replace(/\{tt\}/g, sao); }
  function noi(ds) {
    if (ds.length < 2) return ds.join("");
    return ds.slice(0, -1).join(", ") + " và " + ds[ds.length - 1];
  }
  function phuCua(c) { return c.phu.map(function (s) { return s.ten; }); }
  function tenCoTuanTriet(c) {
    var ds = phuCua(c);
    if (c.tuan) ds.push("Tuần");
    if (c.triet) ds.push("Triệt");
    return ds;
  }
  function moTaCung(c) {
    if (!c.sao.length) return c.ten + " cũng vô chính diệu";
    var ds = c.sao.map(function (s) {
      return SAO[s.ten] ? s.ten + " (" + SAO[s.ten].tuKhoa + ")" : s.ten;
    });
    return c.ten + " có " + noi(ds);
  }

  function hoaCuaSao(la, tenSao) {
    var i = TV.TU_HOA[la.raw.can].indexOf(tenSao);
    return i < 0 ? null : ["Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Hóa Kỵ"][i];
  }

  // Các phần luận cho một chính tinh, đã khớp với sao đi kèm trong cung Mệnh của lá số này.
  function luanSao(s, c, la) {
    var d = SAO[s.ten], ten = tenCoTuanTriet(c), ghi = [];
    var sang = !!SANG[s.doSang], ham = s.doSang === "H";
    if (ham) ghi.push(d.han || CHUNG.hamChung);
    var tt = [c.tuan ? "Tuần" : "", c.triet ? "Triệt" : ""].filter(Boolean);
    if (tt.length) {
      var mau = sang ? CHUNG.tuanTrietSang : ham ? CHUNG.tuanTrietHam : null;
      if (mau) ghi.push([dien(mau[0], noi(tt)), mau[1]]);
    }
    // Sao Hóa nằm trong danh sách phụ tinh của cung. Câu "X Hóa Y" chỉ dùng khi chính sao X mang Hóa đó;
    // câu "X gặp Hóa Y" dùng được cho Hóa của sao khác cùng cung.
    var hoaRieng = hoaCuaSao(la, s.ten);
    (d.phu || []).forEach(function (p) {
      var trung = p.sao.filter(function (x) {
        if (ten.indexOf(x) < 0) return false;
        if (x.indexOf("Hóa ") !== 0) return true;
        return x === hoaRieng || p.t[0].indexOf("gặp Hóa") >= 0;
      });
      if (trung.length) ghi.push([dien(p.t[0], noi(trung)), p.t[1]]);
    });
    if (hoaRieng === "Hóa Kỵ" && !(d.phu || []).some(function (p) { return p.sao.indexOf("Hóa Kỵ") >= 0; })) {
      ghi.push([dien(CHUNG.hoaKy[0], s.ten), CHUNG.hoaKy[1]]);
    }
    return { ten: s.ten, doSang: s.doSang, tam: !!d.tam, la: d.la, ketQua: d.ketQua, viSao: d.viSao, nenLam: d.nenLam, ghi: ghi, nangCao: d.nangCao };
  }

  /* Trả về phần luận cung Mệnh của lá số. tuoi: tuổi âm ở năm đang xem, để hiện câu nhắc cho lá trẻ em. */
  TV.luanMenh = function (la, tuoi) {
    var i = la.raw.menh, c = la.cung[i], kq = { chung: [CHUNG.la, CHUNG.donVi], sao: [], ghiChung: [], vcd: null };
    if (typeof tuoi === "number" && tuoi < 12) {
      var tat = la.cung.filter(function (x) { return x.ten === "Tật Ách"; })[0];
      kq.ghiChung.push([CHUNG.treEm[0] + " " + moTaCung(tat) + ".", CHUNG.treEm[1]]);
    }
    var satCo = phuCua(c).filter(function (x) { return SAT.indexOf(x) >= 0; });

    if (c.sao.length) {
      kq.sao = c.sao.map(function (s) { return luanSao(s, c, la); });
      var cap = c.sao.length === 2 ? CAP[khoaCap(c.sao[0].ten, c.sao[1].ten)] : null;
      if (cap) {
        // Câu riêng của lá số gom về khối cặp sao, câu trùng chỉ giữ một lần.
        var ghi2 = [], daCo = {};
        var them = function (x) { if (!daCo[x[0]]) { daCo[x[0]] = 1; ghi2.push(x); } };
        var ten2 = tenCoTuanTriet(c);
        if (cap.theoCung && cap.theoCung[c.chi]) them(cap.theoCung[c.chi]);
        (cap.phu || []).forEach(function (p) {
          var trung = p.sao.filter(function (x) { return ten2.indexOf(x) >= 0; });
          if (trung.length) them([dien(p.t[0], noi(trung)), p.t[1]]);
        });
        // Câu chung về sao tu dưỡng của cặp đã có thì bỏ câu gần trùng của từng sao.
        var coTuDuong = (cap.phu || []).indexOf(CAT_TU_DUONG) >= 0 && CAT_TU_DUONG.sao.some(function (x) { return ten2.indexOf(x) >= 0; });
        kq.sao.forEach(function (s) {
          s.ghi.forEach(function (x) {
            if (!(coTuDuong && /gặp (Ân Quang|Thiên Quý|Thiên Quan|Thiên Phúc|Long Đức)/.test(x[0]))) them(x);
          });
          s.ghi = [];
        });
        kq.cap = {
          ten: cap.ten, thieu: !!cap.thieu, doSang: c.sao.map(function (s) { return s.ten + " " + s.doSang; }),
          la: cap.la, ketQua: cap.ketQua, viSao: cap.viSao, nenLam: cap.nenLam, ghi: ghi2, nangCao: cap.nangCao || []
        };
      }
      if (satCo.length >= 3) {
        var mo = CHUNG.satNhieu.replace("{n}", satCo.length).replace("{ds}", noi(satCo));
        if (cap && cap.satNhieu) kq.ghiChung.push([mo + " " + cap.satNhieu[0], cap.satNhieu[1]]);
        else c.sao.forEach(function (s) {
          var l = SAO[s.ten].satNhieu;
          kq.ghiChung.push([mo + " " + l[0], l[1]]);
        });
      }
      return kq;
    }

    var di = la.cung[(i + 6) % 12];
    var tatAch = la.cung.filter(function (x) { return x.ten === "Tật Ách"; })[0];
    var trai = la.cung[(i + 11) % 12], phai = la.cung[(i + 1) % 12];
    var ten = tenCoTuanTriet(c), ghi = [];
    var khong = ["Thiên Không", "Địa Không", "Tuần"].filter(function (x) { return ten.indexOf(x) >= 0; });
    if (satCo.length) ghi.push([dien(VCD.sat[0], noi(satCo)), VCD.sat[1]]);
    if (khong.length === 3) ghi.push(VCD.tamKhong);
    else if (khong.length) ghi.push([dien(VCD.khong[0], noi(khong)), VCD.khong[1]]);
    if (c.laThan) ghi.push(VCD.than);
    kq.vcd = {
      la: VCD.la, ketQua: VCD.ketQua, viSao: VCD.viSao, nenLam: VCD.nenLam, ghi: ghi, nangCao: VCD.nangCao,
      doc: [
        [VCD.diBan + " " + moTaCung(di) + ".", VCD.diMa],
        [VCD.tatBan + " " + moTaCung(tatAch) + ".", VCD.tatMa],
        [VCD.giapBan + " " + moTaCung(trai) + "; " + moTaCung(phai) + ".", VCD.giapMa]
      ]
    };
    return kq;
  };

  // Lộ dữ liệu để test quét chữ cấm và đối chiếu mã nguồn.
  TV.LUAN_MENH_DATA = { CHUNG: CHUNG, SAO: SAO, CAP: CAP, VCD: VCD, khoaCap: khoaCap, moTaCung: moTaCung };
})();
