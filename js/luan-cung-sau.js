/* Luận sâu theo cung: góc nhìn của cung, ý riêng theo từng sao (bản thân, người xung quanh, cách xả), Tuần/Triệt theo cung.
   Nguồn: sổ tay 02-12-cung (bảng ba góc độ, LK-01, PHÚC-02), 03-dia-chi-cung, 05-17 (dòng "Sao ở các cung"), 18 PT-TT-02, 39 TK-TT-09.
   Chữ "[suy ra]" trong mã nguồn = tự ghép từ tính chất sao và ý nghĩa cung, sổ tay chưa có dòng riêng.
   Lời luận không dùng chữ "thầy"; chuyện tâm linh chỉ để ở Nâng cao (n:1) và ghi "có quan niệm rằng". */
window.TV = window.TV || {};
(function (TV) {
  // Ba góc độ của từng cung (02-12-cung mục A)
  var GOC = {
    "Mệnh": ["tư tưởng và điều bạn đạt được trong đời", "triết lý bạn dùng để đối diện cuộc sống, và điều bạn muốn nhận về", "năng lực chủ động đối diện và làm chủ cuộc sống"],
    "Phụ Mẫu": ["cha mẹ, trưởng bối, cấp trên", "cách bạn phản ứng trước tình huống, cách đối xử với người bề trên và cách nghĩ về xã hội", "độ lanh: hiểu và phản ứng sao cho có lợi"],
    "Phúc Đức": ["dòng họ và đời sống tinh thần", "tâm địa, ý nghĩ khởi đầu trong lòng và tính cách lộ ra khi bạn phải tự vệ", "khả năng điều hòa, trấn tĩnh, tức sức chịu đựng về tinh thần"],
    "Điền Trạch": ["nhà cửa và tài sản dài hạn", "điều bạn ấp ủ trong lòng và thứ bạn cần có để tự tin", "kinh nghiệm tích lũy theo thời gian"],
    "Quan Lộc": ["công việc", "sứ mệnh, việc không ai nhờ bạn cũng tự làm, và thói quen sống", "lực hành động, lực tạo tác trong công việc"],
    "Nô Bộc": ["bạn bè, đồng nghiệp, khách hàng", "cách bạn đối xử với người ngang hàng và niềm tin nhân quả", "khả năng đúc kết nhân quả"],
    "Thiên Di": ["môi trường bên ngoài", "thế giới quan và cái tôi bạn muốn thể hiện ngoài xã hội", "phong cách suy nghĩ, kể cả thiên kiến của bạn"],
    "Tật Ách": ["sức khỏe và thể chất", "hành vi vô thức, thế giới nội tâm và bản chất của bạn", "sức chịu đựng về thể xác"],
    "Tài Bạch": ["tiền bạc", "giá trị quan và điều bạn muốn cho đi", "khả năng nhận ra giá trị và đưa giá trị đó đến người khác"],
    "Tử Tức": ["con cái, người đi sau, cấp dưới, học trò", "tiêu chuẩn đánh giá sự việc, cách đối xử với cấp dưới và những gì bạn kìm nén", "khả năng tạo ra kết quả, làm ra sản phẩm hoàn thiện"],
    "Phu Thê": ["người thân cận nhất và đối tác", "điều bạn muốn tìm ở người kia để hoàn thiện mình", "năng lực quản lý và khả năng cảm thụ"],
    "Huynh Đệ": ["anh em và người sát cạnh bạn", "", "những thứ bạn hay tiếp xúc, cách dùng tiền mặt và cách phân tích"]
  };
  // LK-01
  var NHOM = { "Mệnh": 0, "Tài Bạch": 0, "Quan Lộc": 0, "Thiên Di": 1, "Phu Thê": 1, "Phúc Đức": 1, "Phụ Mẫu": 2, "Nô Bộc": 2, "Tử Tức": 2, "Điền Trạch": 3, "Tật Ách": 3, "Huynh Đệ": 3 };
  var NHOM_TEN = ["nhóm Mệnh, Tài, Quan: tư tưởng, giá trị quan, sứ mệnh", "nhóm Thiên Di, Phu Thê, Phúc Đức: hình ảnh bạn thể hiện ra ngoài", "nhóm Phụ Mẫu, Nô Bộc, Tử Tức: cách đối nhân xử thế", "nhóm Điền Trạch, Tật Ách, Huynh Đệ: thế giới bên trong và hành vi vô thức"];

  // Ý riêng theo cung và sao. f: ban (bạn ra sao), ng (người xung quanh), xa (cách xả hoặc giải quyết). n:1 = chỉ Nâng cao.
  var BS = {
    "Phúc Đức": {
      "Tử Vi": [["ban", "Ý nghĩ khởi đầu của bạn hướng tới thứ độc tôn, riêng biệt; bạn hưởng thụ bằng đồ xịn, nhiều tính năng. Có Khôi, Việt, Hóa Lộc là đẹp nhất; có Hóa Quyền thì chấp niệm cao."], ["ng", "Trong dòng họ có người có sức ảnh hưởng, đi tiên phong hoặc nhiều tiền (không hẳn làm quan)."]],
      "Thiên Phủ": [["ban", "Ý nghĩ khởi đầu của bạn trọng chuyện tích trữ, bảo tồn, hơi keo, và muốn đứng ra che chở, đòi công bằng cho ai đó. Từ nghĩ đến làm còn một đoạn."], ["ng", "Thường sinh ra trong gia tộc có nền móng. Hình ảnh họ hàng có nhiều chuyện khiến bạn thấy bất công; nhiều sát tinh thì họ hàng thiên vị, phủ nhận nhau."]],
      "Thiên Tướng": [["ban", "Bạn si tình ngầm: nhớ hoài người từng có cảm xúc dù không thành; bạn xả bằng nghệ thuật thể hiện như vẽ, điêu khắc."], ["ng", "Có sự hỗ trợ từ họ hàng, nhưng dễ chịu hay khó chịu tùy sao đi kèm."]],
      "Liêm Trinh": [["ban", "Bạn sợ cuộc sống vô định, không lề lối, phép tắc. Bạn hưởng thụ cao và tinh, gu cao, giải trí bằng thứ chạm được cảm xúc; trong lòng có giằng co ngầm giữa lý trí và cảm xúc."], ["ng", "Họ hàng là người biết dùng quan hệ, và bạn có cảm giác họ hà khắc. Sao miếu vượng thì họ hàng có người có quyền, có uy."]],
      "Vũ Khúc": [["xa", "Khi bí, bạn giải quyết bằng tinh thần: làm mới, giải tỏa thế giới bên trong, đổi chấp niệm."]],
      "Phá Quân": [["ban", "Bên ngoài bạn ngoan, hòa đồng; trong đầu hay nghĩ phá, nghĩ thay đổi. Khi xung đột đến cùng cực, bạn đổi ở tinh thần: khả năng giải phóng tinh thần rất tốt, có khi đổi hẳn tư tưởng."], ["xa", "Bạn xả stress bằng việc phá và làm lại, như đổi nội thất, nấu ăn."]],
      "Thiên Cơ": [["ban", "Ở Phúc Đức, Thiên Cơ cho thấy chuyện lặp đi lặp lại trong cách quản lý tiền và trong tinh thần: đây là chỗ bạn cần chú ý để thoát vòng lặp."]],
      "Thái Âm": [["ban", "Bạn thích tích lũy, nuôi dưỡng; hưởng thụ qua thư giãn cơ thể vì hay căng người. Sao sáng thì vui vẻ thoải mái. Sao hãm thì tinh thần nhiều bất an, hay mất ngủ kiểu giật mình vì tiếng động nhỏ."], ["ng", "Người có ảnh hưởng trong dòng họ là người nữ."], ["xa", "Bạn giải tỏa bằng nghệ thuật, hoặc bằng việc có tiền để xài và được xài."], ["ng", "Có quan niệm rằng phần âm (mộ phần, thờ cúng trong dòng họ) ảnh hưởng nhiều đến sức khỏe và tiền bạc của bạn; có thể hiểu thực tế là giữ nếp thờ cúng của gia đình.", 1]],
      "Thiên Lương": [["ban", "Bạn thích được nói ra phân tích của mình, và thích tìm sự chữa lành."], ["ng", "Dòng họ hay có người làm việc giúp nhiều người (nhất khi sao sáng). Sau này chính bạn cũng có thể làm nghề giúp đỡ và tích phúc cho dòng họ."], ["ng", "Có quan niệm rằng trong dòng họ có người thờ Phật.", 1]],
      "Cự Môn": [["ban", "Bạn thích ăn ngon, giải trí bằng lời: nhận xét, đánh giá tác phẩm là cách xả stress. Sao hãm thì tinh thần nhiều bất an, nhiều thắc mắc không tìm ra đáp án."], ["ng", "Sao hãm thì bạn mệt vì thị phi của cuộc sống và của dòng họ."]],
      "Thái Dương": [["ban", "Bạn thích hào sảng, xả stress bằng cách giúp nhiều người, và muốn có uy thế, tự chủ."], ["ng", "Dòng họ có người thân phận cao quý; thêm sao Quyền thì có người làm cao."]],
      "Thiên Đồng": [["ban", "Thiên Đồng chủ phúc, nên cung này cho thấy bạn có hạnh phúc được hay không. Ý nghĩ khởi đầu của bạn lương thiện, ít khi nghĩ hại người; bạn muốn mọi người vui, và muốn được tôn trọng, đối xử bình đẳng.", "TD-02, TD-10 [suy ra]"], ["ban", "Khi sao hãm, bạn không mất sự lương thiện mà mất khả năng điều tiết: lúc vô tư thoải mái, lúc bất ổn, nhất là khi thấy mình không được đối xử bình đẳng. Muốn được công nhận là mình đã nhiệt tình; không được thì dễ nản.", "TD-10, TD-12 [suy ra]"], ["xa", "Bạn xả bằng chuyện vui, chơi cùng nhóm, đòi hỏi (cảm xúc của Thiên Đồng thường lộ qua điều bạn đòi); thấy bị bất công thì nằm lăn ra, bỏ cuộc.", "TD-16 [suy ra]"]],
      "Tham Lang": [["ban", "Bạn thích hưởng thụ; trong đầu muốn giúp, muốn cho, nhưng thường chỉ giúp người thân, có qua có lại."], ["ng", "Sao sáng thì dòng họ đông. Sao hãm thì dòng họ ít người."]]
    },
    "Phụ Mẫu": {
      "Tử Vi": [["ban", "Bạn có hiếu, muốn chứng tỏ mình quan trọng với cấp trên. Bạn giúp được người có bản sắc riêng, sản phẩm lạ, đặc thù; cần tiếp xúc đủ lâu mới hiểu để hỗ trợ."]],
      "Thiên Phủ": [["ng", "Cha mẹ, trưởng bối, cấp trên trọng vật chất, đánh giá qua tiền, quyền, phong thái, và kỳ vọng vật chất ở bạn. Họ hay dàn xếp sẵn đường đi, ra lệnh, cất nhắc, và bảo bọc con nhất định. Dễ chịu hay khó chịu tùy phụ tinh."], ["ban", "Phản xạ của bạn đẹp thì đón nhận, thừa nhận, nhận trách nhiệm về phía mình; bạn cũng kỳ vọng danh tiếng bình ổn, nghiêng về vật chất."]],
      "Phá Quân": [["ban", "Bạn lo âu nhiều về cha mẹ hay tình trạng cha mẹ, cảm thấy mình chưa đủ năng lực giải quyết; bạn hơi e dè cha mẹ."], ["ng", "Cha mẹ khá độc đoán; thêm Liêm Trinh thì nghiêm khắc, hình khắc."], ["ban", "Bạn thông minh trong giải quyết vấn đề khó, chuyện dễ không muốn làm, thích tìm tòi chuyện nan giải."]],
      "Thiên Lương": [["ng", "Bạn nhiều khi giúp cha mẹ và ngược lại; cha mẹ muốn chỉnh tính bạn. Hai bên giúp đỡ lẫn nhau, và bạn cũng có thể thấy cha mẹ phân biệt đối xử giữa các con."]],
      "Tham Lang": [["ban", "Bạn hơi tham danh, tham vị thế, và rất biết chiều bề trên vì thương và thích, không phải nịnh."], ["ng", "Sao sáng: được bề trên hỗ trợ. Sao hãm: bạn thấy bề trên đòi hỏi nhiều; hãy nhớ đó là cảm nhận của bạn trước, bên kia chưa chắc đòi thật."]]
    },
    "Điền Trạch": {
      "Tử Vi": [["ban", "Bạn coi trọng sự nghiệp (hoặc xây dựng gia đình) và chuyện môi trường làm việc, hoàn cảnh gia đình ảnh hưởng lớn đến bạn. Nhà xấu ảnh hưởng ngay, nên chú ý phong thủy nhà. Bạn đầu tư vào thứ lạ, độc, có bản sắc, giá trị cao; đồ vật đắt tiền."], ["ng", "Tử Vi ở Điền là thừa kế gia sản."]],
      "Thiên Phủ": [["ban", "Bạn làm gì cũng cần đồ nghề đủ (máy xịn, khuôn, cân…) rồi mới làm, trọng khâu chuẩn bị. Cung này rất hợp khi Mệnh, Tài, Quan cũng tốt."], ["ng", "Thiên Phủ ở Điền là vừa thừa kế vừa tích trữ điền sản, qua bất động sản."]],
      "Thất Sát": [["ban", "Khó tích lũy tài sản; có thì có chuyện phải hao. Nỗi sợ của bạn xoay quanh người trong nhà và người trong môi trường làm việc. Điền là tham vọng, thứ bạn muốn chiếm hữu; cùng cực thì bạn đổi suy nghĩ về thứ mình muốn có trong đời."]],
      "Phá Quân": [["ban", "Điền sản thường do bạn tự tạo dựng; bạn không giữ tổ nghiệp, được thừa kế cũng có xu hướng đập đi xây lại. Khó tích lũy tài sản, có thì có chuyện phải hao."]],
      "Thái Âm": [["ban", "Sao sáng thì có đất; sao hãm thì đất chỉ giữ một thời gian. Vị trí đẹp nhất khi sao miếu: tích lũy được tiền, đất, nhà; nhà hay trang trí chi tiết, thích hồ nước, hòn non bộ."]],
      "Thiên Lương": [["ban", "Sao sáng thì có thể thừa hưởng bất động sản; bạn thích chia nhỏ tài sản thành nhiều cái nhỏ hơn là một cái to, và cầu toàn khi chọn nhà, thích nhà đa chức năng. Nhà hay gần trường học, bệnh xá."], ["ng", "Nhà hay ở gần chùa chiền, nhà văn hóa.", 1]],
      "Cự Môn": [["ban", "Nhà hay có cửa lớn, gần chợ; trong nhà hay lời qua tiếng lại, và bên ngoài hay đồn về nhà mình."], ["ng", "Mệnh Thiên Phủ mà Điền Cự Môn: bạn không thích bị soi mói nhưng lại hay bị nói này nói kia.", 1]],
      "Thái Dương": [["ban", "Nhà sáng sủa; có điền sản nhưng thường về già; nhà thường không ở, hoặc cho người khác ở chung."]],
      "Thiên Đồng": [["ban", "Thiên Đồng ở Điền là tay trắng lập nghiệp (xưởng, công trình nghiên cứu…); có thể bốc hơi rồi lại làm nên. Nhà sắp đồ đồng nhất, người trong nhà đồng lòng; gặp Thiên Không, Tuần, Triệt, Địa Không thì ngược lại, để đồ lẫn và mất đồng lòng. Bạn tùy hứng nên nhà dễ bừa.", "TD-04, TD-08, TD-12"]]
    },
    "Thiên Di": {
      "Tử Vi": [["ban", "Bạn sớm hướng tới sứ mệnh, ý nghĩa, chân lý của cuộc sống."]],
      "Thiên Phủ": [["ban", "Ra ngoài bạn có ý thức phòng vệ; bạn có thành tựu riêng (công trình, sản phẩm) nên đề phòng người muốn cạnh tranh, cướp thành tựu của mình."]],
      "Thất Sát": [["ban", "Ra ngoài bạn thể hiện sự sắc bén, có chút cục súc, hay cảm thấy bên kia muốn tranh giành; bằng cách nào đó bạn cho người ngoài thấy mình hoàn thành được, thực thi được trách nhiệm. Chú ý di chuyển, giao thông, nhất là khi có Phá Quân."]],
      "Phá Quân": [["ban", "Bạn nhiều lo lắng bất an, phải ra môi trường, trải qua đổ vỡ, hiểu lầm, thế thái nhân tình mới hình thành lý tưởng muốn làm gì cho đời. Lý tưởng của bạn do môi trường tạo ra, đổi môi trường có thể đổi lý tưởng."]],
      "Thiên Tướng": [["ban", "Người bên ngoài hay muốn bạn thay đổi vì thấy ở bạn có điều khiến họ lo, sợ; bạn tạo cảm giác là người tiên phong, dám đứng ra che chở."]],
      "Liêm Trinh": [["ban", "Ra ngoài bạn hay gặp người chỉnh chu, có đam mê, chuyên tâm cao, tự ái cao; bạn hay để ý người khác qua một điểm nhỏ và dễ thích ai đó vì một đặc điểm riêng."]],
      "Thái Âm": [["ban", "Bạn bất an về tương lai cả cuộc đời và về môi trường sống có hợp không; bạn coi trọng tài hơn danh, ra ngoài dễ có nguồn đầu tư, quý nhân giúp đỡ."]],
      "Thiên Lương": [["ban", "Bạn hay ra ngoài tìm sự đồng điệu; gặp người có tu dưỡng, làm nghề giúp đỡ; nhưng vì bên trong khắc khổ nên bạn thấy môi trường ngoài cũng khắc khổ."]],
      "Cự Môn": [["ban", "Ra ngoài bạn hay đánh giá, phán xét môi trường xung quanh; có giai đoạn rời nơi sinh ra để lập nghiệp nơi khác."]],
      "Thái Dương": [["ban", "Ra ngoài bạn dễ được quý trọng hơn Thái Dương ở Mệnh; bạn trọng danh tiếng, muốn tự chủ tương lai nên hay lo xa."]],
      "Thiên Đồng": [["ban", "Thiên Đồng ở Di là nơi bạn đi tìm sự thấu hiểu và bình đẳng; cần môi trường lành mạnh. Ra ngoài dễ có đối tác.", "TD-17"]],
      "Tham Lang": [["ban", "Ra ngoài bạn hay bị người khác thu hút (ngược với Mệnh là mình thu hút người). Có tiến tới hay không thì xem Mệnh."]]
    },
    "Huynh Đệ": {
      "Tử Vi": [["ban", "Bạn thấy anh em hoặc người bên cạnh có quyền thế, tiếp xúc gần người hướng tới quyền, và cư xử với họ như đùa, như vui. Anh em giúp nhau, nghiêng về tinh thần, đường hướng tương lai."]],
      "Thiên Phủ": [["ng", "Anh em trọng vật chất, ổn định; hai bên hay dàn xếp cho nhau, ai thế cao hơn thì dàn xếp."], ["ban", "Nếu không gặp Địa Không, Hỏa Tinh, Hóa Kỵ thì bạn thích trữ tiền mặt, không ưa đầu tư; gặp Không, Kiếp, Linh, Hỏa thì tiền bất ổn."]],
      "Thái Dương": [["ban", "Bạn dùng tiền mặt và phân tích sâu để giải quyết vấn đề."]],
      "Phá Quân": [["ng", "Anh em độc đoán khi thể hiện cảm xúc."], ["ban", "Bạn có năng lực, tìm cách bứt phá; tiền mặt xoay chuyển lớn, quản lý không tốt dễ hụt tiền mặt dù tài sản vẫn có."]],
      "Thái Âm": [["ng", "Anh em thường không dây dưa tiền bạc nhiều; bạn đã coi ai là anh em thì đầu tư vào họ nhiều. Có sát tinh: anh em dòm ngó, thành kiến, dây dưa tiền bạc theo kiểu bị ép miễn cưỡng."]],
      "Thiên Lương": [["ng", "Anh em hòa hợp. Nhiều sát tinh thì anh em phân biệt: người chơi được, không chơi được, người có tiền, người hay mượn tiền."]],
      "Tham Lang": [["ban", "Bạn chiều người bên cạnh nhưng ngầm đòi họ đa dạng (vừa hài hước vừa sâu sắc) mà không nói ra; sao hãm thì hay cãi, giận vì nhìn một chuyện khác nhau. Có Hỏa Tinh: lúc đầu chiều nhau, đòi hỏi không nói ra, rồi tức, rồi giành nhau."]]
    },
    "Tử Tức": {
      "Tử Vi": [["ban", "Bạn rất thương con (đụng vào con là cắn); lợi thế ở ngành thủ công mỹ nghệ, chế tác, chăn nuôi, trồng trọt vì cung này là sản phẩm làm ra. Bạn cũng kỳ vọng danh tiếng riêng."]],
      "Thiên Phủ": [["ban", "Bạn ấm với con, bảo bọc cao, hay dàn xếp cho con; với cấp dưới bạn thích họ đi theo đường mình muốn, và công bằng cảm tính dễ thành thiên vị."]],
      "Vũ Khúc": [["ban", "Bạn lý tính, khó tính với con; khó nói chuyện tình cảm, chỉ nói học, tiền, việc. Nhiều sát tinh thì nói lý không hợp, hai bên né nhau."]],
      "Phá Quân": [["ban", "Bạn nỗ lực, thương con, chăm sóc, nhưng độc đoán với con."]],
      "Thiên Cơ": [["ban", "Bạn dùng phương pháp đã sưu tầm để giúp người giải quyết vấn đề; có Không, Kiếp, Linh, Hỏa hoặc Hóa Kỵ thì dễ chọn phương pháp không hiệu quả mà vẫn theo đến cùng."]],
      "Thiên Lương": [["ban", "Bạn nuôi dạy con theo nhiều tiêu chuẩn đạo đức, hướng con sống đúng đạo; trong cách cư xử với con và cấp dưới có sự phân biệt."]],
      "Thái Dương": [["ban", "Bạn muốn con hoặc nhân sự tỏa sáng, thành quả được thừa nhận."]],
      "Tham Lang": [["ban", "Sản phẩm bạn làm ra có điểm lạ khiến người ta để ý; bạn chiều cấp dưới nhưng ngầm đòi họ nhiều thứ cùng lúc."]]
    },
    "Nô Bộc": {
      "Tử Vi": [["ban", "Nội tâm hơi tự ti, thấy bạn bè, đồng nghiệp quan trọng và có quyền hơn mình; người ngoài lại thấy bạn có bản sắc riêng, khéo đối nhân xử thế, ít kẻ thù."]],
      "Thiên Phủ": [["ban", "Quan hệ bạn bè có nhiều yếu tố vật chất: bạn nhận giúp đỡ và giúp bạn về vật chất. Có Lộc Tồn hoặc Hóa Lộc thì dễ quen bạn có điều kiện. Dễ chịu hay khó chịu tùy phụ tinh."]],
      "Vũ Khúc": [["ban", "Đồng nghiệp, bạn bè vô tình gây chuyện và bạn bị cuốn vào."]],
      "Phá Quân": [["ban", "Bạn cả nể với bạn bè, khách hàng; sợ không được công nhận, sợ bị bạn bỏ. Khi xung đột cùng cực thì bạn đổi nhu cầu được công nhận, không chỉ đổi bạn."]],
      "Thiên Lương": [["ban", "Bạn hay đi \"hốt hậu quả\" cho bạn bè, và cũng mang thay đổi, khai sáng cho bạn. Cách đối nhân xử thế của bạn phát triển dần theo thời gian. Bạn bè thương bạn theo kiểu hay nói \"sao không sửa tính này đi\", và bạn cũng nói họ như vậy."]],
      "Thái Dương": [["ban", "Bạn thích khoe mối quan hệ, muốn bạn bè khen, bạn không khen thì buồn. Muốn nhờ bạn thì bạn thường cho trước (đãi, tặng) rồi mới nhờ."]],
      "Tham Lang": [["ban", "Bạn quen nhiều bạn, thích mang đồ cho người xung quanh, hay sống theo ý người khác. Mệnh nhiều sao khó chịu (Cô Thần, Quả Tú, Thiên Hình, Tuần) thì phải chiều ý người, quan hệ ngầm có vấn đề."]],
      "Thiên Đồng": [["ban", "Thiên Đồng ở Nô: bạn thích vui với bạn, thích giúp bạn, và không thiếu giúp đỡ từ bạn; nhưng nhiệt tình chưa chắc hiệu quả. Bạn rất thích tâm sự, nói chuyện với bạn bè vì đó là nơi tìm sự thấu hiểu.", "TD-11, B2-21"]]
    }
    ,
    "Mệnh": {
      "Tử Vi": [["ban", "Cuộc sống của bạn bình ổn ở mức nhất định kể cả khi gặp sát tinh: bạn tự cân bằng tinh thần và chủ động tiến về phía trước dù chưa rõ đích. Bạn có quyền (ngầm nếu không có chức danh), độc tôn, kế thừa rồi bắt chước để thành bản sắc riêng."]],
      "Thiên Phủ": [["ban", "Bạn trọng công bằng; sự quan tâm, bảo bọc nghiêng về vật chất hơn tinh thần. Giọng nhẹ nhưng có độ cứng, lời nói mang sẵn tính ra lệnh, không ấm và cuốn như Tử Vi."]],
      "Thiên Tướng": [["ban", "Bạn nhạy với hình thái xung quanh, sĩ diện, giác quan phát triển; hợp học về phong thủy, quan sát người."]],
      "Liêm Trinh": [["ban", "Bạn hay căng thẳng thần kinh, nghĩ nhiều khó dứt, dễ đau vai gáy, nhức đầu; đây là luận để đối chiếu, nếu kéo dài hãy hỏi bác sĩ."]],
      "Vũ Khúc": [["ban", "Guồng quay công việc nhanh khiến bạn bỏ sở thích và thời gian riêng, hoặc anh em gây chuyện rồi bạn bị cuốn vào."]],
      "Thất Sát": [["ban", "Thất Sát ở Mệnh mang nghĩa cướp đoạt hai phía: có lúc bạn thấy đời cướp mất của mình, có lúc chính bạn có tâm lý cướp, giật (khách, cơ hội)."]],
      "Phá Quân": [["ban", "Bạn hay hư đồ, mất đồ (một phần do ẩu, không sắp xếp; một phần do đời hay có mất mát buộc bạn phát triển bản thân, kiếm thêm); bạn chân thành."]],
      "Thái Âm": [["ban", "Bạn làm theo bản năng thì được; tầm nhìn xa kém Tử Phủ, kinh nghiệm thực chiến kém Sát Phá Tham. Có bôn ba nhưng kiểu mỗi ngày phải siêng, mỗi ngày nuôi."]],
      "Tham Lang": [["ban", "Bạn tự thu hút sẵn: dễ thương, có một điểm cuốn mắt. Bạn tập trung ngắn, nhận thức nhanh nhưng nông."]]
    },
    "Quan Lộc": {
      "Tử Vi": [["ban", "Bạn hay được đưa lên vị trí cao, được cất nhắc làm quản lý; bạn làm tròn bổn phận, ngoài bổn phận thì nhờ người khác, không gánh hết."]],
      "Thiên Phủ": [["ban", "Lối sống, thói quen có nề nếp, ổn định (xét Quan khi chưa có việc làm là xét lối sống); gặp nhiều sát tinh thì nề nếp kém đi."]],
      "Thiên Tướng": [["ban", "Hồi trẻ bạn chưa biết mình hợp nghề gì vì làm được nhiều thứ; bạn hợp vị trí mang thông điệp công ty ra ngoài hoặc truyền vào nội bộ (truyền thông, nhân sự, marketing), chưa chắc kiếm tiền trực tiếp."]],
      "Thất Sát": [["ban", "Sự nghiệp của bạn mang tính bức phá chuyên môn; ít nhiều trải qua sụp đổ rồi làm lại từ đầu (có thể vài lần). Đổi nhanh nhất là đổi việc."]],
      "Thiên Cơ": [["ban", "Bạn không thiếu việc nhưng kén việc; công việc có khâu hoặc tình trạng lặp đi lặp lại. Công việc có thay đổi dù muốn hay không, và bạn đổi theo hướng nhiều cơ hội hơn."]],
      "Thái Âm": [["ban", "Bạn có thể có quyền lực ngầm (thêm Hóa Quyền càng rõ), hợp vị trí âm thầm hơn lộ rõ. Sao sáng thì rất tốt; sao hãm vẫn cần mẫn mỗi ngày làm một chút, đầu tư nhiều công việc mà thu lại ít so với thời gian bỏ ra."]],
      "Thiên Lương": [["ban", "Bạn hợp hành chính, nơi giải quyết vấn đề phức tạp cho tập thể; hợp ngành y (tổng hợp nhiều lĩnh vực thành liệu pháp). Bạn không học nhanh được, cần thời gian."]],
      "Cự Môn": [["ban", "Nghĩa rời bỏ: ít nhất một lần bạn rời con đường sự nghiệp đang đi, nhưng chỉ đi đường khác, không phá bỏ làm lại như Phá Quân."]],
      "Thái Dương": [["ban", "Công việc của bạn mang tính ngoại giao, kết nối nơi này với nơi khác, tìm đối tác."]],
      "Tham Lang": [["ban", "Bạn thích địa vị, nghề phải lớn, tham vọng, không làm việc nhỏ; hợp làm chuyên gia chỉ cho người khác nhận thức mới, miễn giữ được nguồn lực và tính sân."]],
      "Thiên Đồng": [["ban", "Thiên Đồng ở Quan: dễ được đồng thuận, đồng lòng trong công việc; hợp phục vụ, xây dựng cộng đồng, giao tiếp, hợp tác, bán hàng. Công việc hay biến động, hay đổi việc. Có Địa Kiếp hoặc Địa Không thì mất đồng thuận giữa người làm chung.", "TD-04, B2-21"]]
    },
    "Tài Bạch": {
      "Tử Vi": [["ban", "Bạn có lợi thế kiếm tiền, kinh doanh, buôn bán thứ quan trọng, chăn nuôi, thầu công trình. Tử Vi không phải tài tinh thuần; Thiên Phủ mới là tài tinh."]],
      "Thiên Phủ": [["ban", "Nguồn tiền ổn định; bạn làm ăn, đối nhân xử thế trọng công bằng, hai bên tôn trọng nhau. Ba tài tinh đẹp ở Tài là Thiên Phủ, Vũ Khúc, Thái Âm."]],
      "Phá Quân": [["ban", "Bạn bứt phá giới hạn kiếm tiền, nhưng kiếm nhiều vẫn có chuyện hao, mất."]],
      "Thiên Cơ": [["ban", "Tiền của bạn hay biến động; bạn thích đầu cơ, mua đi bán lại, giỏi kiếm tiền từ biến động thời thế: càng dao động, bất ổn càng dễ nhìn ra cách kiếm."]],
      "Thái Âm": [["ban", "Bạn thích tiền; cách đối nhân xử thế tế nhị là bạn học được chứ không đến từ cảm thụ bẩm sinh. Hợp buôn bán: biết lúc nào chọn nguồn hàng nào, sản phẩm nào người khác sẽ cần. Sao sáng thì dễ tích tụ, xây dựng nguồn tài chính."]],
      "Thiên Lương": [["ban", "Bạn kiếm tiền từ năng lực lên chiến lược, giải quyết vấn đề, tư vấn; quản tiền khéo, hiệu suất cao. Có Thiên Quý, Ân Quang thì thích mang tiền đi từ thiện; nhiều sát tinh thì có thể keo, chỉ muốn xài cho mình."]],
      "Cự Môn": [["ban", "Bạn kiếm tiền từ miệng (nói), và cũng \"họa từ miệng\": phải kiểm soát lời kỹ vì lỡ lời dễ gặp rắc rối. Bạn lên kế hoạch tốt nhưng chưa chắc hiệu quả."]],
      "Thái Dương": [["ban", "Kinh doanh bạn phải cho đi trước (dùng thử) rồi mới thu về; dễ kiếm tiền từ uy và danh tiếng."]],
      "Tham Lang": [["ban", "Bạn biết làm người khác để ý mình trong cách đối nhân xử thế; kiếm tiền bằng cách tạo ra thứ thu hút."]],
      "Thiên Đồng": [["ban", "Thiên Đồng ở Tài: bạn tay trắng làm nên, hoặc từ cơ ngơi có cải tổ; kiếm tiền khi làm chung với tập thể, cộng đồng. Sao sáng thì dễ được giúp đỡ, hùn hạp; sao hãm cộng Không, Kiếp thì phải tự làm, khó được giúp. Cách xài tiền tùy hứng: thương ai, lo cho ai là xài, nên dễ mất cân đối.", "TD-06, TD-14"]]
    },
    "Tật Ách": {
      "Tử Vi": [["ban", "Hành vi vô thức của bạn (tướng ngủ, lời nói buột miệng) không giống ai. Tử Vi có tính gánh vác nên bạn dễ gánh họa chuyện xung quanh, nhất là làm ăn, hợp tác; là sao hóa giải nên ở Tật vẫn tương đối tốt, họa nhẹ đi."]],
      "Thiên Phủ": [["ban", "Bản tính trọng công bằng, hay xét nét, cân đo đong đếm; làm việc không ẩu, nghĩ theo hệ thống, chuẩn mực. Tật có Thiên Phủ cũng có thể gắn với studio, xưởng, kho bãi."]],
      "Thất Sát": [["ban", "Lúc thoải mái, vô thức bạn là người tinh tế; nhưng khi lên cơn thì EQ xuống đáy, không thích bị để ý, bị chọc thì phản ứng mạnh; bạn dễ mẫn cảm, khó ngủ. Thêm Hóa Kỵ hoặc sát tinh thì rất đa nghi."]],
      "Phá Quân": [["ban", "Bạn hay cậy mạnh, gồng sức mà không phân tích đúng thế nên dễ tổn thương lưng; nếu bệnh thì theo kiểu sốc, và liên quan kiệt sức. Hãy chủ động để ý sức khỏe; đây là luận để đối chiếu."]],
      "Cự Môn": [["ban", "Nội tâm bạn có nỗi sợ về chính mình; bạn hay che giấu, không rõ ràng khi thể hiện tình cảm. Cùng cực thì bạn đổi chính phần sâu nhất trong nội tâm."]],
      "Thái Dương": [["ban", "Bạn hay mất ngủ do hưng phấn; đi với sát tinh dễ căng thẳng thần kinh quá mức."]],
      "Thiên Đồng": [["ban", "Bạn khó san sẻ vấn đề, cố ôm tự giải quyết, nên khó đồng cảm với người xung quanh: biết người ta không thích mình nhưng khó hiểu vì sao.", "TD-10"]],
      "Tham Lang": [["ban", "Bạn dễ lộ hạn chế (sân, bất mãn), hay vướng chuyện vì lời nói, hành vi không hợp ngữ cảnh. Bạn kìm tính tham: muốn gì thì lười nghĩ cách, bị động, có khi lại tốt. Tật Tham Lang thì ham học, tò mò; có Địa Không thì không."]]
    },
    "Phu Thê": {
      "Tử Vi": [["ban", "Bạn nể trọng người bên kia (không hẳn sợ), đặt đối phương lên trên. Phu Thê còn là vai trò, hoàn cảnh công việc: Tử Vi ở đây đem lĩnh vực bạn bước vào lên thành quan trọng."]],
      "Thiên Phủ": [["ng", "Người đối diện bạn trọng vật chất, thực tế, dưới đất; cách bộc lộ tình cảm khuôn khổ, khô khan, nghiêng vật chất. Bản thân bạn dễ chán mối quan hệ."]],
      "Thiên Tướng": [["ng", "Phu Thê đẹp: chiều và tận tâm. Cung này phản ánh cả cách hai người cư xử với nhau, không chỉ người kia. Có sát tinh đi kèm thì hai bên dễ cãi, tranh chấp."]],
      "Thiên Cơ": [["ban", "Bạn cần người độc lập về cảm xúc, nên hợp có Thái Dương."]],
      "Cự Môn": [["ban", "Bạn bất an về tình cảm; Phu Thê còn là tương lai sự nghiệp và vai trò của bạn trong cuộc sống. Cãi nhau còn là còn tương tác; khi không muốn cãi và không giải thích mới là vấn đề."]],
      "Thái Âm": [["ng", "Mối quan hệ có mục đích (hai bên cân bằng, cùng xây dựng), mục đích nhiều khi vật chất. Người kia ưa sạch sẽ, có sức quyến rũ. Hai bên chiều chuộng, đầu tư cho nhau nhưng nền bất an nên thử qua thử lại."]],
      "Thiên Lương": [["ng", "Người kia khuôn khổ, ít bộc lộ cảm xúc (biết có nhưng không nói), kén chọn, hay đánh giá; hai bên đều hướng tới đồng điệu, hòa hợp."]],
      "Thái Dương": [["ng", "Người kia là niềm tự hào của bạn; bạn tổn thương khi bị trách không làm tròn vai, và hay tạo áp lực lên người kia nhưng ra ngoài lại thích khen họ."]],
      "Tham Lang": [["ban", "Bạn dễ được người khác thích, dễ thành người được ngưỡng mộ; còn bạn có thích lại không là chuyện khác. Phu Thê còn là hoàn cảnh công việc luôn đòi cập nhật công cụ, kiến thức mới."]]
    }
  };

  // Tuần, Triệt theo cung (TK-TT-09) và theo sao (PT-TT-02)
  var TT_CUNG = {
    "Phúc Đức": { "Tuần": "Tuần ở Phúc Đức còn được: tinh thần bạn bó lại, hay nghĩ đến chuyện đó.", "Triệt": "Triệt ở Phúc Đức không hay: chuyện tinh thần dễ gặp trắc trở và phải mất nhiều sức hơn." },
    "Tật Ách": { "Tuần": "Tuần ở Tật Ách vẫn ảnh hưởng sức khỏe, chỉ giảm tai họa.", "Triệt": "Triệt ở Tật Ách lại đẹp: chặn bớt chuyện sức khỏe, bệnh nặng thành nhẹ." }
  };

  function tenCoSao(c) { return c.sao.map(function (s) { return s.ten; }); }
  function laSat(c) { return c.phu.filter(function (p) { return ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp"].indexOf(p.ten) >= 0; }).length; }

  // Thế của cung khi gặp Tuần, Triệt (PT-TT-02, TK-TT-08/09, TD-14)
  function theCuaCung(la, i, nangCao) {
    var c = la.cung[i], ra = [], coTT = c.tuan || c.triet;
    if (!coTT) return ra;
    var ten = [c.tuan ? "Tuần" : "", c.triet ? "Triệt" : ""].filter(Boolean).join(" và ");
    var tt = TT_CUNG[c.ten];
    if (tt) { if (c.tuan) ra.push(tt["Tuần"]); if (c.triet) ra.push(tt["Triệt"]); }
    var ham = c.sao.filter(function (s) { return s.doSang === "H"; }), sang = c.sao.filter(function (s) { return s.doSang === "M" || s.doSang === "V" || s.doSang === "Đ"; });
    var tinhTuan = c.sao.some(function (s) { return s.ten === "Thiên Tướng"; });
    if (tinhTuan) ra.push("Thiên Tướng gặp " + ten + " thì sáng hay hãm đều mệt hơn các sao khác.");
    else {
      var tc = ten === "Tật Ách" ? "" : "";
      if (ham.length) ra.push(ham.map(function (s) { return s.ten; }).join(", ") + " đang hãm mà gặp " + ten + " thì thường lại tốt: bạn bớt ý nghĩ xấu, bớt sân hận, bớt nghĩ quá nhiều và bớt bị dẫn dụ.");
      var dauT = c.ten === "Tật Ách" ? "Về tính cách, " : "";
      if (sang.length && c.tuan) ra.push(dauT + sang.map(function (s) { return s.ten; }).join(", ") + " đang sáng mà gặp Tuần thì bất ổn chứ không mất sao: bạn dễ kẹt trong tâm cảnh mình tạo ra, nghĩ nhiều, thu vào quá mức, mất kết nối với bên ngoài và do dự.");
      if (sang.length && c.triet) ra.push(dauT + sang.map(function (s) { return s.ten; }).join(", ") + " đang sáng mà gặp Triệt thì bất ổn chứ không mất sao: bạn dễ ì, lúc rất cố lúc lười, quyết định bừa và kém sắc bén.");
    }
    if (c.triet) ra.push("Triệt cắt cả bầy sao trong cung (chính tinh, cát tinh, sát tinh) và ứng mạnh hơn trước 30 tuổi.");
    if (c.tuan) ra.push("Tuần ứng mạnh hơn sau 30 tuổi.");
    if (laSat(c) >= 2) ra.push("Cung có nhiều sát tinh nên " + ten + " hãm bớt được phần dữ.");
    if (c.sao.some(function (s) { return s.ten === "Thiên Đồng" && s.doSang !== "H"; })) ra.push("Thiên Đồng sáng mà gặp " + ten + ", hoặc thêm Không, Kiếp: bạn đã cố hòa đồng mà chưa tìm được cách, nên dễ thấy \"người ta không muốn chơi với mình\", mất chân thành bên trong; bạn vẫn nhạy, biết chọc vui, nhưng người ta thấy vui mà không tin được hẳn.");
    return ra;
  }

  // Thiên Đồng gặp phụ tinh (TD-16), dùng cho mọi cung có Thiên Đồng
  var TD_PHU = [
    [["Hóa Lộc"], "Thiên Đồng gặp Hóa Lộc: tiền dễ nhưng bạn thích hưởng thụ."],
    [["Hóa Quyền"], "Thiên Đồng gặp Hóa Quyền: bạn chủ động, xông xáo hơn, bớt lười và biến sở thích thành tiền."],
    [["Tả Phù", "Hữu Bật", "Thiên Khôi", "Thiên Việt"], "Thiên Đồng gặp Tả Hữu, Khôi Việt: không thiếu bạn, nhiều người giúp, dễ được trọng dụng."],
    [["Địa Không"], "Thiên Đồng gặp Địa Không: bạn hay thấy mình không được đối xử bình đẳng, và chấp niệm kiểu con nít: muốn một thứ mà không được thì thứ khác đều vô nghĩa. Buông được thì có thể giác ngộ đột ngột."],
    [["Địa Kiếp"], "Thiên Đồng gặp Địa Kiếp: phản ứng của bạn khiến người ta không muốn đồng ý; bạn phải làm việc mà bụng không muốn."],
    [["Linh Tinh", "Hỏa Tinh"], "Thiên Đồng gặp Linh hoặc Hỏa: bạn dễ hờn dỗi, đòi cho bằng được sự bình đẳng nên mất đồng cảm; đến chỗ đông người dễ mệt."],
    [["Đà La"], "Thiên Đồng gặp Đà La: dễ sa đà vào chuyện của tập thể, nếu tập thể không lành mạnh thì có vấn đề."],
    [["Thiên Phúc", "Thiên Quan", "Ân Quang", "Thiên Quý"], "Thiên Đồng gặp Thiên Phúc, Thiên Quan, Ân Quang, Thiên Quý: bạn rất thích làm việc phúc thiện."],
    [["Địa Giải"], "Thiên Đồng gặp Địa Giải: rất hợp, tâm địa hiền và giải quyết vấn đề từ cái tâm."]
  ];
  function comboSao(la, i) {
    var c = la.cung[i], co = c.sao.concat(c.phu).map(function (s) { return s.ten; }), ra = [];
    if (co.indexOf("Thiên Đồng") >= 0) TD_PHU.forEach(function (r) { if (r[0].some(function (t) { return co.indexOf(t) >= 0; })) ra.push(r[1]); });
    return ra;
  }

  // Bỏ vế "sao sáng thì…" khi sao hãm và ngược lại; sao bình thì bỏ cả hai vế
  function loc(text, dk) {
    var sang = /sao (sáng|miếu|vượng)|khi (sao )?(sáng|miếu|vượng)/i, ham = /sao hãm|khi (sao )?hãm|đang hãm/i;
    var ra = [];
    text.split(/(?<=\.)\s+/).forEach(function (cau) {
      var cur = null, giu = [];
      cau.replace(/\.$/, "").split("; ").forEach(function (v) {
        if (sang.test(v) && !ham.test(v)) cur = "S"; else if (ham.test(v) && !sang.test(v)) cur = "H";
        var ok = cur === null || (cur === "S" && "MVĐ".indexOf(dk) >= 0 && dk) || (cur === "H" && dk === "H");
        if (ok) giu.push(v);
      });
      if (giu.length) { var s = giu.join("; "); s = s.charAt(0).toUpperCase() + s.slice(1); ra.push(/[.!?]$/.test(s) ? s : s + "."); }
    });
    return ra.join(" ");
  }
  // ===== Bổ sung của Sang: phụ tinh, Hóa Kỵ, Điền Trạch, cung giáp =====
  var DT = BS["Điền Trạch"] = BS["Điền Trạch"] || {};
  (DT["Vũ Khúc"] = DT["Vũ Khúc"] || []).push(
    ["ban", "Vũ Khúc rất ưa cung Điền vì Thổ sinh Kim: bạn có xu hướng gom nhiều đất đai, bất động sản. Cách gom là tiết kiệm, tích lũy từng phần nhỏ thành nền tảng; khác Thái Âm đi từ buôn bán. Điều này không có nghĩa chắc chắn dư dả, vì còn tùy sao đi cùng.", "ĐT-VK"],
    ["ng", "Bạn có thể dựng cơ nghiệp cho cả dòng họ. Nhưng Vũ Khúc thuộc Kim nên có xu hướng cô độc: hãy chủ động giữ tình cảm với người thân.", "ĐT-VK"]);

  var NHAN_PHU = {
    "Hóa Kỵ": ["Hóa Kỵ là sự bon chen, vượt ngưỡng, phải tranh đấu, dễ bị rèm pha và mệt mỏi; Kỵ vào cung nào thì bạn mệt ở cung đó. Có cách ví von: thành tích của mình người khác hưởng, cơm đến miệng còn rơi. Nên làm việc chắc tay và rõ ràng để giảm thiệt thòi."],
    "Lực Sĩ": ["Lực Sĩ chỉ sự khỏe mạnh, bền bỉ, thể lực tốt: hay ăn khỏe, ngủ khỏe, làm gì cũng khỏe. Biểu hiện cụ thể tùy bộ sao đi kèm."],
    "Thiên Hình": ["Thiên Hình là hình phạt, hình luật, kỷ luật: tính nóng, nghiêm khắc, và hay gắn với chuyện đột ngột như té ngã, mổ xẻ, mất chức. Nên thận trọng ở năm hạn có Hình."],
    "Thiên Quan": ["Thiên Quan thương người, từ tốn, nghiêng về giúp đỡ con người cụ thể. Làm bác sĩ thì chữa nhanh, tay nghề được nể; làm giáo viên thì đào tạo được nhiều học trò giỏi.", 0],
    "Long Trì": ["Long Trì liên quan ao hồ, giếng nước. Có quan niệm cho rằng Long Trì thể hiện ở mũi: mũi to, dày, cuộn thì được xem là người có phúc về của cải.", 1]
  };
  NHAN_PHU["Thiên Quan"].push(["Người có Thiên Quan thường ưa tín ngưỡng, hay đi lễ.", 1]);
  var PHU_CUNG = {
    "Mệnh": { "Lực Sĩ": ["Lực Sĩ ở Mệnh: thường vóc người to cao, ít ốm yếu."] },
    "Điền Trạch": {
      "Long Trì": ["Long Trì ở Điền: nhà hoặc quanh nhà có ao hồ, giếng nước, bể nước. Xưa đào giếng rất công phu nên đó là dấu hiệu nhà có đầu tư. Đi cùng Phượng Các thì nhà đẹp, có cảnh quan, ngăn nắp."]
    }
  };
  var SAT_NHE = { "Đà La": "Đà La thuộc lục sát, vào Mệnh, Tài, Quan, Điền thì dễ làm chậm trễ, trì trệ và hao tổn; cần xét kỹ miếu hãm. Nên thận trọng, tránh đầu tư liều lĩnh, học thêm kiến thức tài chính, hỏi người có kinh nghiệm và giữ sức khỏe để bền sức." };
  // ===== Phụ tinh còn lại: tính chất chung (sổ tay 18, 29–32) =====
  var PHU_Y = {
    "Phi Liêm": "Phi Liêm: nhanh, lưu động, bấp bênh, hành tung bất định, hay đi một mình; gần Thiên Mã nhưng nhanh hơn.",
    "Bát Tọa": "Bát Tọa thuộc nhóm lục cát, đi cặp với Tam Thai và chậm hơn Tam Thai.",
    "Tam Thai": "Tam Thai thuộc nhóm lục cát, đi cặp với Bát Tọa và mềm hơn Bát Tọa.",
    "Tấu Thư": "Tấu Thư là văn tinh như Xương, Khúc: hợp học, viết, trình bày, văn nghệ, thi cử. Còn có cách xem cho rằng Tấu Thư là phúc ấm, thư thái, cởi mở, biệt tài ăn nói, hòa nhã.",
    "Phá Toái": "Phá Toái là hung tinh nhỏ: phá ngang, bồng bột, nhỏ mà dai dẳng. Bạn năng động nhưng cả thèm chóng chán, dễ bỏ ngang, thích được khen; điểm tốt là tỉ mỉ, phân tích giỏi, có sáng kiến độc đáo.",
    "Tướng Quân": "Tướng Quân có uy, thẳng thắn, bộc trực, dám đi đầu sóng ngọn gió, khó khuất phục; đi cùng tự ái cao và hơi bướng.",
    "Đại Hao": "Đại Hao thuộc lục bại tinh: chi ra thu vào liên tục, hay có thay đổi lớn, hợp việc chế biến, sản xuất, vận chuyển. Cái nết có chỗ chưa ổn, nhẹ hơn sát tinh.",
    "Tiểu Hao": "Tiểu Hao thuộc lục bại tinh: chi ra thu vào liên tục, thay đổi từ từ, hợp việc chế biến, sản xuất, vận chuyển. Cái nết có chỗ chưa ổn, nhẹ hơn sát tinh.",
    "Đẩu Quân": "Đẩu Quân khó tính, giữ tiền, khá keo, quản tiền kỹ, cứng đầu.",
    "Thanh Long": "Thanh Long là việc vui, điều mới, mua sắm; người điềm đạm, sạch sẽ, ngăn nắp, tươm tất, nho nhã.",
    "Thiên Khốc": "Thiên Khốc thuộc lục bại tinh: hay buồn khó nói, thuyết phục bằng cảm xúc; hay nhất ở Tý, Ngọ vì học được cách hy sinh, thành công về sau.",
    "Thiên Hư": "Thiên Hư thuộc lục bại tinh: hay buồn khó nói, thuyết phục bằng cảm xúc; hay nhất ở Tý, Ngọ vì học được cách hy sinh, thành công về sau.",
    "Lưu Hà": "Lưu Hà là tiểu sát tinh (thiên sát, đi cặp với Kiếp Sát); gặp Quốc Ấn thì thành dấu ấn, bạn giữ nhiều kỷ niệm.",
    "Quan Phủ": "Quan Phủ gần Thái Tuế: liên quan kiện tụng, kiểm tra, phân xử nên lưu kỹ giấy tờ; chỉ khi có thêm sát tinh mới dính kiện cáo. Kín tiếng, hơi u uất, khó gần.",
    "Quan Phù": "Quan Phù: khép kín, nguyên tắc, cố chấp, coi trọng truyền thống; bên cạnh đó là công bằng, hợp thế win-win, có lợi thế thương lượng.",
    "Thiên Trù": "Thiên Trù (bếp) đáp ứng ngay điều đang thiếu: đồ ăn đa dạng, dồi dào trước mắt, để lâu thì hỏng nên chia sẻ; cũng là nơi tụ họp.",
    "Phục Binh": "Phục Binh: bằng mặt không bằng lòng; bất bình thì không nói thẳng mà đi nói với người thứ ba; hay bỏ sót, bỏ lơ; có kiểu sắp đặt gài người; tính quân đội, hợp phục chế, sửa đồ. Hành Hỏa, nóng.",
    "Thiên Hỉ": "Thiên Hỉ cùng Đào Hoa, Hồng Loan thuộc bộ dễ được thích, dễ thu hút.",
    "Hồng Loan": "Hồng Loan cùng Đào Hoa là bộ dễ được thích, dễ thu hút; Đào Hoa là hứa hẹn nên dễ chạy theo lời hứa không thật.",
    "Đào Hoa": "Đào Hoa dễ được thích, thu hút; Đào Hoa là hứa hẹn nên dễ chạy theo lời hứa không thật.",
    "Văn Tinh": "Văn Tinh là văn tinh: hợp học, viết, trình bày, văn nghệ, thi cử.",
    "Phượng Các": "Phượng Các là cát tinh, đi cùng Giải Thần.",
    "Giải Thần": "Giải Thần là cát tinh, đi cùng Phượng Các, có tính giải bớt điều hung. Người có sao này có mắt nhìn người, nghe giọng đoán được bụng dạ.",
    "Bệnh Phù": "Bệnh Phù: nói về sức khỏe, tật xấu; chậm chạp, hay lo, dễ rối, trục trặc; nhưng cũng là kiên trì, sống chung với rủi ro. Bạn hay ôm chuyện người khác, dọn hậu quả cho người, ôm thiệt.",
    "Trực Phù": "Trực Phù: nhẹ nhàng, nhu thuận, giữ bình an; bạn hay ôm chuyện người khác, dọn hậu quả cho người, ôm thiệt. Nhưng cũng đa nghi, do dự, bị động, thấy tận mắt mới tin, dễ lỡ cơ hội.",
    "Đường Phù": "Đường Phù thẳng thắn, đối với Đà La là trầm và che giấu.",
    "Hỉ Thần": "Hỉ Thần là niềm vui nhỏ, may mắn, nhẹ nhàng, uyển chuyển; bạn đổi một phần tiền lấy giá trị tinh thần.",
    "Ân Quang": "Ân Quang mềm, nhu hòa, có tâm cứu giúp, thích việc phúc thiện, biết sợ nhân quả nên hàm dưỡng; thích bảo bọc người xung quanh.",
    "Thiên Quý": "Thiên Quý mềm, nhu hòa, có tâm cứu giúp, thích việc phúc thiện, biết sợ nhân quả nên hàm dưỡng; thích bảo bọc người xung quanh.",
    "Thiên Phúc": "Thiên Phúc mềm, nhu hòa, có tâm cứu giúp, thích việc phúc thiện, biết sợ nhân quả nên hàm dưỡng. Có quan niệm rằng Thiên Phúc cho khả năng cảm điều vô hình.",
    "Quốc Ấn": "Quốc Ấn là quyền sinh sát, quyết định; chỉ khi đủ bộ với Tướng Quân, Thiên Hình, Phục Binh mới gợi quân đội, dịch vụ cộng đồng.",
    "Bác Sĩ": "Bác Sĩ nghĩa là bác học: trí tuệ, kiến thức uyên thâm, theo hướng đầu tư bền; chữ này không chỉ nói người làm nghề y. Nên đi với Lộc Tồn để có người có tiền và người có kiến thức tá trợ nhau.",
    "Hoa Cái": "Hoa Cái: linh tính, dự cảm; thiên về truyền đạo, phụng sự.",
    "Thiên Tài": "Thiên Tài là nhân: nơi có Thiên Tài là nguyên nhân của chuyện ở cung này. Hành Thổ, trung tinh.",
    "Thiên Thọ": "Thiên Thọ là quả: nơi có Thiên Thọ là kết quả phải trả hoặc được nhận. Hành Thổ, trung tinh; giảm hủy diệt, giảm chống phá.",
    "Thiếu Dương": "Thiếu Dương: thông minh, sức trẻ, nhưng dễ nông nổi; đi với Thiên Không thì như lưng trời gãy cánh.",
    "Thiên Không": "Thiên Không không phải sao xấu: vui, hoạt bát, lanh, nhưng thích trên cơ, ranh mãnh, cố quá thì gãy, cố biết điều không nên biết. Chú ý chừng mực.",
    "Kiếp Sát": "Kiếp Sát: rất thông minh nhưng hay chèn ép người; cần cẩn thận chuyện bị lấy mất đồ.",
    "Tang Môn": "Tang Môn: lo âu, nặng tình cảm, lan man, tiếc chuyện cũ, tự gieo nhận thức tiêu cực, nản chí, giữ buồn trong lòng. Tích đủ bất mãn thì bứt phá mạnh, phấn đấu vì sĩ diện.",
    "Thiếu Âm": "Thiếu Âm: âm thầm, nhẫn nhịn, có khi yếu, do dự; bù lại có chiều sâu nội tâm, thu phục lòng người tốt.",
    "Thiên La": "Thiên La (cùng Địa Võng) mang tính ám, tính tù: ràng buộc. Thiên La hành Kim, lộ hơn Địa Võng.",
    "Tử Phù": "Tử Phù: hay thiệt thòi, ngang tàng, sẵn sàng đối đầu, nhưng cũng tự khép mình.",
    "Nguyệt Đức": "Nguyệt Đức là đức của người mẹ, thuộc nhóm đức tinh: chuẩn mực ngầm, khác với luật lệ của vòng Thái Tuế.",
    "Tuế Phá": "Tuế Phá: chống đối, đi ngược số đông, đập cũ xây mới, bảo vệ kẻ yếu; phá vì bất mãn.",
    "Thai Phụ": "Thai Phụ thuộc nhóm vinh dự cùng Ân Quang, Thiên Quý: được thừa nhận sau một thắng lợi (giải thưởng, giấy khen, bằng cấp), gần như không có nghĩa xấu. Giấy tờ nhỏ, ngầm hiểu, như chỗ dựa."
  };
  var PHU_Y2 = {
    "Bạch Hổ": "Bạch Hổ: uy quyền, gánh vác, giản dị, thẳng, thích điều hành; hành Kim, nói to, và hay lạnh lùng kiểu \"làm hết sức rồi, không cần thì tôi đi\". Thuộc lục bại tinh.",
    "Thái Tuế": "Thái Tuế: chính danh, cái tôi, lập trường, lý lẽ; khí chất trầm tĩnh, ít nhiều khó tính. Bạn đúng trong một tập thể nào đó, ra ngoài tập thể thì chưa chắc đúng.",
    "Điếu Khách": "Điếu Khách: năng động, cởi mở, tiếp thu nhanh cả tốt lẫn xấu, sĩ diện; hợp thương mại, marketing, truyền thông, nhưng dễ sa đà ăn chơi.",
    "Long Đức": "Long Đức: đức quân tử, sòng phẳng, trọng đạo nghĩa, công bằng; là cách người trên đối đãi người dưới, điềm đạm, thấu hiểu.",
    "Thiên Đức": "Thiên Đức: đức lớn của người gánh trọng trách; chuẩn mực ngầm của bạn.",
    "Phúc Đức": "Sao Phúc Đức (vòng Thái Tuế): nhân ái, nuôi dưỡng, nghĩ đến hậu quả; cân bằng lại Thiếu Dương và Tử Phù.",
    "Thiên Giải": "Thiên Giải giảm hủy diệt, giảm chống phá, giúp mềm lại và giảm tai họa. Cách gỡ là đổi cách nghĩ; hợp gỡ chuyện vừa và nhỏ do con người gây ra.",
    "Địa Giải": "Địa Giải là tâm địa hiền, giảm hủy diệt, giảm chống phá. Cách gỡ là từ tâm tính và việc làm ngay: rời đi chỗ khác, làm việc khác thay vì đối đầu.",
    "Phong Cáo": "Phong Cáo là vinh dự, được thừa nhận: giấy tờ lớn, công khai, hiệu lực cao, như ngọn cờ hay cáo thị; gần như không có nghĩa xấu.",
    "Cô Thần": "Cô Thần ở cung nào thì người ở cung đó dễ tổn thương, và bạn tự cô lập về tinh thần: vẫn giao tiếp nhưng khó chia sẻ.",
    "Quả Tú": "Quả Tú ở cung nào thì người ở cung đó dễ tổn thương, và bạn tự cô lập về tinh thần: vẫn giao tiếp nhưng khó chia sẻ.",
    "Thiên Y": "Thiên Y gắn với y, dược, chữa trị, phác đồ; quần áo, thời trang; sưu tầm đồ lạ.",
    "Thiên Riêu": "Thiên Riêu: tiềm thức mạnh, nhạy với cảm xúc người khác, nhưng dễ mơ hồ, nghĩ quẩn, diễn tả lan man, hay đa sầu. Gắn với y, dược, thời trang cùng Thiên Y.",
    "Địa Võng": "Địa Võng (cùng Thiên La) mang tính ám, tính tù, ràng buộc; Địa Võng hành Thổ, ẩn và thâm trầm hơn Thiên La.",
    "Thiên Thương": "Thiên Thương: sổ tay chưa có bài riêng về sao này, nên app chỉ ghi nhận sự có mặt.",
    "Thiên Sứ": "Thiên Sứ: sổ tay chưa có bài riêng về sao này, nên app chỉ ghi nhận sự có mặt."
  };
  Object.keys(PHU_Y2).forEach(function (k) { PHU_Y[k] = PHU_Y2[k]; });
  Object.keys(PHU_Y).forEach(function (k) { if (!NHAN_PHU[k]) NHAN_PHU[k] = [PHU_Y[k]]; });
  ["Thiên Phúc", "Thiên Quan"].forEach(function (k) { /* câu tâm linh nằm ở Nâng cao */ });
  NHAN_PHU["Thiên Phúc"] = ["Thiên Phúc mềm, nhu hòa, có tâm cứu giúp, thích việc phúc thiện, biết sợ nhân quả nên hàm dưỡng.", ["Có quan niệm rằng Thiên Phúc cho khả năng cảm điều vô hình.", 1]];
  NHAN_PHU["Hoa Cái"] = ["Hoa Cái: linh tính, dự cảm.", ["Có quan niệm rằng Hoa Cái thiên về truyền đạo, phụng sự.", 1]];
  // Phá Toái theo cung (Nam Việt), Quan Phù ở Điền
  var PT = { "Tài Bạch": "chi vặt mà mất nhiều; nên chia nhỏ tiền", "Quan Lộc": "đang làm dễ bỏ ngang không báo trước", "Phu Thê": "hay cãi vì chuyện nhỏ, có người chen vào", "Điền Trạch": "nhà phải sửa liên tục, hàng xóm kiếm chuyện", "Nô Bộc": "có người bám theo làm phiền", "Tật Ách": "có tật nhỏ khó dứt", "Phúc Đức": "họ hàng dễ ly tán", "Huynh Đệ": "hay chấp nhặt" };
  Object.keys(PT).forEach(function (cg) { (PHU_CUNG[cg] = PHU_CUNG[cg] || {})["Phá Toái"] = ["Phá Toái ở " + cg + ": " + PT[cg] + "."]; });
  PHU_CUNG["Điền Trạch"]["Quan Phù"] = ["Quan Phù ở Điền: công bằng, win-win, nhưng cũng là chuyện phân chia, tranh chấp tài sản; nên giữ kỹ giấy tờ."];
  PHU_CUNG["Phụ Mẫu"] = PHU_CUNG["Phụ Mẫu"] || {};
  PHU_CUNG["Phụ Mẫu"]["Địa Giải"] = ["Địa Giải ở Phụ Mẫu: người đi trước của bạn có tâm địa hiền, và nếu có Thiên Thọ thì vẫn là người hiền."];
  // sao đi cùng nhau (đối chiếu chéo trong cùng cung)
  var CHEO = [
    [["Phượng Các", "Thiên Tướng"], "Phượng Các cùng Thiên Tướng: bạn cảm nhận được trạng thái người khác qua hình tướng của họ."],
    [["Phượng Các", "Thái Âm"], "Phượng Các cùng Thái Âm: quan hệ với mẹ tốt."],
    [["Đào Hoa", "Thiên Không"], "Đào Hoa cùng Thiên Không: bạn biết người ta thích mình và biết đòi thứ mình muốn."],
    [["Liêm Trinh", "Thiên Không"], "Liêm Trinh cùng Thiên Không: bạn dễ lấn ranh giới của người khác."],
    [["Phá Quân", "Quan Phủ"], "Phá Quân cùng Quan Phủ: tư duy gỡ gạc, nên tránh cờ bạc."],
    [["Phá Quân", "Điếu Khách"], "Phá Quân cùng Điếu Khách: tư duy gỡ gạc, nên tránh cờ bạc."],
    [["Thiên Đồng", "Phục Binh"], "Thiên Đồng cùng Phục Binh: bạn giỏi chăm sóc khách hàng, hay tâm sự với người lạ."],
    [["Phá Toái", "Phá Quân"], "Phá Toái cùng Phá Quân: lưỡng phá, sáng tạo, đi đầu."],
    [["Phục Binh", "Thiên Hình", "Tướng Quân", "Quốc Ấn"], "Phục Binh, Thiên Hình, Tướng Quân, Quốc Ấn tụ lại thành bộ gợi quân đội, dịch vụ cộng đồng."],
    [["Thiên Tài", "Thiên Thọ"], "Thiên Tài cùng Thiên Thọ: có nhân thì có quả ngay trong cùng một chỗ."]
  ];
  function ten0(s) { return s.ten; }
  function phuNoi(la, i, nangCao) {
    var c = la.cung[i], ra = [], dung = {};
    var nam = c.sao.concat(c.phu).map(ten0);
    var dua = function (t, nc) { if (!t || dung[t] || (nc && !nangCao)) return; dung[t] = 1; ra.push(t); };
    nam.forEach(function (n) {
      var cc = (PHU_CUNG[c.ten] || {})[n], gen = NHAN_PHU[n];
      if (cc) cc.forEach(function (x) { dua(typeof x === "string" ? x : x[0], x[1]); });
      else if (gen) gen.forEach(function (x) { if (typeof x === "string") dua(x, 0); else if (typeof x[0] === "string") dua(x[0], x[1]); });
    });
    CHEO.forEach(function (k) { if (k[0].every(function (n) { return nam.indexOf(n) >= 0; })) dua(k[1], 0); });
    // Hóa Kỵ: hiểu chính tinh (hoặc sao đi cùng) rồi mới xét Kỵ
    if (nam.indexOf("Hóa Kỵ") >= 0) {
      var host = c.sao.length ? c.sao.map(ten0).join(", ") : "sao Kỵ đi cùng";
      dua("Muốn hiểu Hóa Kỵ ở cung " + c.ten + " phải hiểu bản chất của " + host + " trước, rồi xét cung đang đóng: cùng một Kỵ nhưng gắn sao khác, cung khác thì ý nghĩa khác hẳn.", 0);
    }
    if (nam.indexOf("Vũ Khúc") >= 0) dua("Vũ Khúc là quyền lệnh tinh, vừa văn vừa võ, đứng đầu về lực lượng vũ trang và pháp chế, không chỉ là sao tiết kiệm. Người Vũ Khúc khôn khéo, linh hoạt, cẩn trọng lời nói, biết tằn tiện.", 0);
    // Điền Trạch: môi trường quyền lực
    if (c.ten === "Điền Trạch") {
      var qd = ["Thiên Tướng", "Thiên Hình", "Quốc Ấn", "Phong Cáo"].filter(function (n) { return nam.indexOf(n) >= 0; });
      if (qd.length >= 2) dua(qd.join(", ") + " ở Điền: môi trường sống gần cơ quan quyền lực, luật pháp, hành chính. Người nhà có thể làm nghề liên quan pháp luật hoặc quản lý; nhà thường có nếp nghiêm túc.", 0);
      else if (nam.indexOf("Phong Cáo") >= 0 || nam.indexOf("Quốc Ấn") >= 0) dua((nam.indexOf("Phong Cáo") >= 0 ? "Phong Cáo" : "Quốc Ấn") + " ở Điền gợi môi trường gần cơ quan quyền lực, hành chính; nếu có thêm Thiên Tướng hoặc Thiên Hình thì rõ hơn.", 0);
    }
    // Đà La, Hóa Kỵ hãm ở Mệnh Tài Quan Điền
    if (["Mệnh", "Tài Bạch", "Quan Lộc", "Điền Trạch"].indexOf(c.ten) >= 0) {
      if (nam.indexOf("Đà La") >= 0) dua(SAT_NHE["Đà La"], 0);
      var homTinh = c.sao.some(function (s) { return s.doSang === "H"; });
      if (nam.indexOf("Hóa Kỵ") >= 0 && homTinh && (nam.indexOf("Thiên Hình") >= 0 || nam.indexOf("Đại Hao") >= 0))
        dua("Hóa Kỵ với sao hãm, cùng Thiên Hình hoặc Đại Hao, vào Mệnh, Tài, Quan, Điền là bộ khó: dễ gặp trở ngại và hao tổn ở đúng lĩnh vực này. Nên thận trọng, tránh liều lĩnh, học thêm kiến thức, hỏi người có kinh nghiệm và giữ sức khỏe để bền sức.", 0);
    }
    return ra;
  }
  // Cung giáp: người xung quanh ảnh hưởng tới cung này (suy ra từ quy tắc cung giáp)
  function giapNoi(la, i, tom) {
    var g = [la.cung[(i + 11) % 12], la.cung[(i + 1) % 12]], mo = [];
    g.forEach(function (k) {
      var sao = k.sao.map(function (s) { return s.ten; });
      var R = sao.length ? TV.tongCung(la, la.cung.indexOf(k)) : null;
      var phu = k.phu.map(ten0).filter(function (n) { return /Kình|Đà|Hỏa|Linh|Không|Kiếp|Tả Phù|Hữu Bật|Khôi|Việt|Lộc Tồn|Hóa Kỵ|Hóa Lộc|Hóa Quyền|Hóa Khoa/.test(n); });
      var m = "Cung giáp " + k.ten + " (" + (sao.join(", ") || "vô chính diệu") + ")";
      if (R && R.manh[0]) m += ": " + R.manh[0].replace(/[.]$/, "").replace(/^./, function (x) { return x.toLowerCase(); });
      if (phu.length) m += (R && R.manh[0] ? "; " : ": ") + "có " + phu.join(", ");
      mo.push(m + ".");
    });
    if (tom) mo.unshift("Về " + tom + ", cung này luận qua hai cung giáp ở hai bên, vì đó là phần ảnh hưởng và sức ép từ người xung quanh:");
    return mo;
  }
  // Thái Âm ở Mệnh, Vũ Khúc ở Điền: Mệnh trước, Điền sau
  function chengCung(la, i) {
    var c = la.cung[i], ra = [];
    if (c.ten === "Mệnh" || c.ten === "Điền Trạch") {
      var m = la.cung.filter(function (x) { return x.ten === "Mệnh"; })[0], d = la.cung.filter(function (x) { return x.ten === "Điền Trạch"; })[0];
      var co = function (k, n) { return k.sao.some(function (s) { return s.ten === n; }); };
      if (co(m, "Thái Âm") && co(d, "Vũ Khúc")) ra.push("Thái Âm ở Mệnh và Vũ Khúc ở Điền: Mệnh trước, Điền sau. Bạn kinh doanh có tiền rồi tiết kiệm mua dần cho nhiều lên; có xu hướng nghiêng về bất động sản, sửa sang rồi cho thuê hoặc bán lại, từng đồng nhỏ gom thành khối. Có thế mạnh này thì nên khiêm tốn, biết ơn người đã giúp mình và đừng tự mãn.");
    }
    return ra;
  }

  function luanSau(la, i, nangCao) {
    var c = la.cung[i], ten = c.ten, g = GOC[ten] || ["", "", ""], bs = BS[ten] || {}, kq = { ban: [], ng: [], xa: [] };
    c.sao.forEach(function (s) {
      (bs[s.ten] || []).forEach(function (e) { if (e[2] === 1 && !nangCao) return; if (e[3] === 1 && !nangCao) return; var x = loc(e[1], s.doSang); if (x) kq[e[0]].push(x); });
    });
    var goc = "Cung " + ten + " nói về " + g[0] + ".";
    if (g[1]) goc += " Về tâm lý, đó là " + g[1] + ".";
    if (g[2]) goc += " Về năng lực, đó là " + g[2] + ".";
    var nhom = NHOM[ten] != null ? "Cung này thuộc " + NHOM_TEN[NHOM[ten]] + "." : "";
    return { goc: goc, nhom: nhom, ban: kq.ban, nguoi: kq.ng, xa: kq.xa, the: theCuaCung(la, i, nangCao), combo: comboSao(la, i).concat(chengCung(la, i)), phu: phuNoi(la, i, nangCao), giap: giapNoi };
  }
  TV.luanSau = luanSau;
  TV.giapNoi = giapNoi;
  TV.LUAN_SAU = BS;
})(window.TV);
