/* Lời luận cung Thân. Bản nháp chờ duyệt.
   Quy ước giống luan-menh.js: mỗi câu là [lời, mã quy tắc]; SUY trong chuỗi mã = [Mình suy ra], chờ Sang duyệt.
   Không viết lại tính chất sao: cung Thân chỉ nói sao đó lộ ra ở hành vi thế nào. */
(function () {
  "use strict";
  var TV = window.TV = window.TV || {};

  var CHUNG = {
    la: ["Cung Mệnh là điều bạn nghĩ, cung Thân là điều bạn làm. Cung Thân nói về hành vi, cách bạn biểu hiện ra ngoài, và bạn sẽ thay đổi thế nào càng về trung niên.", "MENH-01, THAN-01"],
    khi: ["Tính chất này rõ dần sau khoảng 30 tuổi, hoặc sớm hơn khi bạn bắt đầu dùng nhiều đến lĩnh vực của cung đó.", "THAN-07"],
    giaiPhap: ["Lĩnh vực nơi cung Thân đóng cũng là nơi giải pháp và sự cân bằng của bạn thường đến.", "THAN-06"]
  };

  var KHAC_TAM_HOP = {
    viSao: ["Cung Thân của bạn không cùng tam hợp với cung Mệnh, nên bạn thường có cảm giác bị buộc làm khác ý mình và khó hoàn toàn hài lòng. Đổi lại, bạn linh hoạt hơn.", "THÂN-KHÁC-02, VS-08"],
    nenLam: [
      ["Chậm lại để điều mình nghĩ và điều mình làm nhất quán hơn.", "THÂN-KHÁC-02"],
      ["Báo cho người khác biết khi bạn đổi cách làm, để họ không thấy bất ngờ.", "THÂN-KHÁC-02"]
    ],
    nangCao: [["Bạn có được cả hai thế, vì trau dồi thì có lợi thế của tam hợp đối diện. Bạn có thể bị đẩy thành người ban đầu không muốn, và hóa ra không tệ.", "VS-08"]]
  };

  var CU = {
    "Mệnh": {
      la: ["Cuộc sống của bạn xoay quanh chính bản thân, và cung Thân nằm ngay ở cung Mệnh.", "THANCU-03"],
      ketQua: [
        ["Bạn nghĩ sao làm vậy, suy nghĩ và hành động gần giống nhau.", "THANCU-02, THANCU-03"],
        ["Cái tôi của bạn cao, và đây không phải là điều xấu.", "THANCU-03"]
      ],
      viSao: ["Điều bạn nghĩ và điều bạn làm cùng nằm ở một cung, nên giữa hai điều đó ít có khoảng cách.", "THANCU-02"],
      nenLam: [
        ["Trước việc lớn, hãy nghe thêm một ý kiến, vì bạn thường làm ngay theo điều mình nghĩ.", "THANCU-03"],
        ["Dành thời gian hiểu chính mình, vì sự cân bằng của bạn đến từ đó.", "THAN-06"]
      ]
    },
    "Tài Bạch": {
      la: ["Cuộc sống của bạn xoay quanh tiền bạc và giá trị bản thân.", "THANCU-03"],
      ketQua: [
        ["Khi làm gì, bạn hay cân nhắc có đáng không, có tốn tiền không.", "THANCU-03"],
        ["Suy nghĩ và hành động của bạn gần giống nhau.", "THANCU-02"],
        ["Đổi cách kiếm tiền là đổi tính: buôn bán khác, đầu tư khác.", "THANCU-04"],
        ["Tính chất này thường rõ từ lúc bạn bắt đầu kiếm tiền.", "TS-10"]
      ],
      viSao: ["Giá trị bản thân của bạn gắn với tiền bạc, nên cách kiếm tiền định hình luôn con người bạn.", "THANCU-03, THANCU-04"],
      nenLam: [
        ["Chọn cách kiếm tiền phù hợp với con người bạn muốn trở thành.", "THANCU-04"],
        ["Khi thấy mình đổi tính, hãy nhìn lại cách mình đang kiếm tiền.", "THANCU-04"]
      ]
    },
    "Quan Lộc": {
      la: ["Bạn dốc hết tâm sức cho sứ mệnh và sự nghiệp của mình.", "THANCU-03"],
      ketQua: [
        ["Khi làm gì, bạn hay xét việc đó có đúng vai trò của mình không.", "THANCU-03"],
        ["Suy nghĩ và hành động của bạn gần giống nhau.", "THANCU-02"],
        ["Đổi nghề, đổi chuyên môn là đổi tính.", "THANCU-04"],
        ["Tính chất này thường rõ từ khi bạn đi làm. Nếu việc chính của bạn là chăm lo gia đình, thì gia đình chính là sự nghiệp.", "TS-10, THANCU-03"]
      ],
      viSao: ["Vai trò và công việc là nơi bạn định nghĩa mình, nên bạn dễ dốc sức cho nó và thay đổi theo nó.", "THANCU-03, THANCU-04"],
      nenLam: [
        ["Tìm một việc mà bạn thật sự coi là sứ mệnh. Làm việc đó giúp bạn điềm lại.", "ĐC-04, THAN-06"],
        ["Chừa thời gian nghỉ, vì bạn dễ dốc cạn sức cho công việc.", "THANCU-03"]
      ]
    },
    "Thiên Di": {
      la: ["Bạn hướng tới tương lai và chịu ảnh hưởng nhiều của môi trường.", "THANCU-03"],
      ketQua: [
        ["Bạn điều chỉnh theo người đối diện, kể cả theo đối thủ.", "THANCU-03"],
        ["Hành động của bạn có lúc lệch so với suy nghĩ, nhưng rất linh động.", "THANCU-02"],
        ["Đổi môi trường là đổi tính.", "THANCU-04"],
        ["Tính chất này rõ sớm hơn nếu bạn phải đi xa, tự lập bên ngoài.", "THAN-07"]
      ],
      nenLam: [["Chọn môi trường thật kỹ, vì nó thay đổi bạn nhiều hơn bạn nghĩ.", "THANCU-04"]]
    },
    "Phu Thê": {
      la: ["Cuộc sống của bạn gắn với người bạn đời và những người thân gắn bó.", "THANCU-03"],
      ketQua: [
        ["Bạn có xu hướng chịu ảnh hưởng nhiều từ người mình yêu. Thay đổi người gắn bó là thay đổi cả tính.", "THANCU-04"],
        ["Hành động của bạn có lúc lệch so với suy nghĩ, nhưng rất linh động.", "THANCU-02"],
        ["Bạn cũng rất coi trọng sự nghiệp.", "HD-05"],
        ["Tính chất này thường rõ từ khi bạn lập gia đình.", "TS-10"]
      ],
      nenLam: [
        ["Chọn kỹ người mình gắn bó lâu dài.", "THANCU-03"],
        ["Khi bế tắc, nói chuyện với người bạn gắn bó nhất, vì giải pháp của bạn hay đến từ đó.", "THAN-06"]
      ]
    },
    "Phúc Đức": {
      la: ["Hành vi của bạn chịu chi phối của đời sống tinh thần.", "THANCU-03"],
      ketQua: [
        ["Khi căng thẳng, bạn có thể làm ngược lại điều mình nghĩ để giải tỏa.", "THANCU-05"],
        ["Hành động của bạn có lúc lệch so với suy nghĩ, nhưng rất linh động.", "THANCU-02"],
        ["Đổi cách giải trí, đổi cách giải tỏa là đổi tính. Ở gần họ hàng, bạn cũng có thể khác đi.", "THANCU-04"]
      ],
      nenLam: [
        ["Coi việc chăm sóc đời sống tinh thần là chuyện quan trọng, không phải chuyện phụ.", "THANCU-05"],
        ["Có một cách giải tỏa lành mạnh mà bạn thật sự thích.", "THANCU-04, THAN-06"]
      ],
      nangCao: [["Có quan niệm rằng hậu vận của người Thân cư Phúc Đức phụ thuộc nhiều vào phúc phần, gồm phần tự tạo qua cách sống và phần của dòng họ, nên việc chăm sóc phần tâm linh của dòng họ được xem là quan trọng.", "THANCU-05"]]
    }
  };
  ["Thiên Di", "Phu Thê", "Phúc Đức"].forEach(function (k) { CU[k].khacTamHop = true; });

  var NHOM = {
    sinh: ["Cung Thân nằm ở địa chi {chi}, nhóm Tứ Sinh: hành vi năng động, không chịu ngồi yên, gặp chuyện thì xoay đủ cách, phục hồi nhanh, nhưng hay tự chuốc vất vả.", "ĐC-NHÓM-01"],
    chinh: ["Cung Thân nằm ở địa chi {chi}, nhóm Tứ Chính: cá tính đậm, quyết liệt, hay làm điều người khác không ngờ, bùng nhanh mà lụi cũng nhanh.", "ĐC-NHÓM-01"],
    mo: ["Cung Thân nằm ở địa chi {chi}, nhóm Tứ Mộ: điềm tĩnh, giải quyết từ từ, làm có kế hoạch dựa trên kinh nghiệm. Bạn có tiềm năng cần khai phá và dễ có mâu thuẫn bên trong.", "ĐC-NHÓM-01"]
  };
  var CHI_NHOM = { "Dần": "sinh", "Thân": "sinh", "Tỵ": "sinh", "Hợi": "sinh", "Tý": "chinh", "Ngọ": "chinh", "Mão": "chinh", "Dậu": "chinh", "Thìn": "mo", "Tuất": "mo", "Sửu": "mo", "Mùi": "mo" };
  var KET_HOP = {
    "chinh+mo": ["Mệnh ở Tứ Chính, Thân ở Tứ Mộ: nghĩ quyết đoán nhưng làm thì chần chừ. Đây lại là điểm tốt, vì nó làm dịu sự bốc đồng.", "ĐC-04"],
    "sinh+mo": ["Mệnh ở Tứ Sinh, Thân ở Tứ Mộ: nhiều ý tưởng nhưng hành động điềm, có lúc thành trì hoãn.", "ĐC-04"],
    "chinh+chinh": ["Mệnh và Thân đều ở Tứ Chính: cá tính rất đậm, hành động quyết liệt và khó ngờ.", "ĐC-04"]
  };
  var RIENG_CHI = {
    "Ngọ": ["Thân ở Ngọ: hành vi mang tính khẳng định bản thân, càng về sau càng nóng.", "ĐC-07"],
    "Thìn": ["Thân ở Thìn, thế Thiên La: bạn hay thiếu thời gian cho việc riêng vì phải giải quyết việc cho người khác.", "LV-01"],
    "Tuất": ["Thân ở Tuất, thế Địa Võng: bạn hay thiếu thời gian cho việc riêng vì phải giải quyết việc cho người khác.", "LV-01"]
  };

  // Sao ở cung Thân lộ ra trong hành vi thế nào.
  var HANH_VI = {
    "Tử Vi": ["Về sau, hành vi của bạn mang màu người đứng ra quyết định và gánh vác.", "TV-02, THAN-01"],
    "Thiên Phủ": ["Về sau, bạn hành động theo kiểu chuẩn bị trước, giữ lời hứa và muốn đôi bên công bằng.", "TP-07, TP-08, THAN-01"],
    "Thiên Tướng": ["Về sau, bạn hành động có chú ý đến hình thức và thể diện, sức chịu đựng cao, càng về sau càng điềm tĩnh.", "TT-14, TCHU-03, PQ-14"],
    "Liêm Trinh": ["Bạn giữ giới và khá khắt khe với chính mình, nên lớn tuổi rồi cũng không hoàn toàn nhàn.", "TDG-19"],
    "Vũ Khúc": ["Đời bạn nhiều bước ngoặt. Bạn không ngồi yên được, về già vẫn tìm việc để làm.", "VK-06, TDG-19"],
    "Thất Sát": ["Sao hành Kim khiến bạn ít nhiều gặp va chạm trong hành động. Bạn khó được nhàn, nhưng không nhàn không có nghĩa là khổ.", "TDG-19, TẮC-01"],
    "Phá Quân": ["Bạn không nén cảm xúc lâu được. Khi ở thế bằng mặt không bằng lòng, bạn sớm muộn sẽ bùng ra, và người khác thấy đó là trở mặt.", "PQ-13"],
    "Tham Lang": ["Về sau, hành vi của bạn hướng đến việc học cái mới và thử điều mới.", "SPT-02, THAN-01"],
    "Thiên Cơ": ["Bạn hay ở trong những chuyện lặp đi lặp lại, rồi tự thử đi thử lại đến khi tìm được cách làm hiệu quả hơn.", "TC-05"],
    "Thiên Đồng": ["Về sau, bạn có xu hướng thích thì làm rất nhiệt tình, không thích thì khó làm.", "TD-10, TCHU-03"],
    "Thái Âm": ["Về sau, bạn hành động theo kiểu tích lũy dần, dựa nhiều vào trực giác và biết giữ sức hơn.", "TA-02, TA-10, ĐL-04"],
    "Thiên Lương": ["Chuyện đời đưa bạn dần theo một lối sống có nguyên tắc và chừng mực.", "TL-01"],
    "Cự Môn": ["Về sau, bạn thường phải dùng lời để giải thích hành động của mình, và dễ gặp chuyện bị hiểu lầm.", "CM-01, CM-02"],
    "Thái Dương": ["Bạn làm việc và xây dựng rất chú trọng nền móng: nắm tường tận từ căn bản rồi mới dựng hệ thống. Bạn cũng khó được nhàn.", "TDG-28, TDG-19"]
  };

  var VCD = {
    chung: [
      ["Cung Thân không có chính tinh: bạn có tư tưởng rõ nhưng hay nghĩ rồi thôi, cần kích thích từ bên ngoài hoặc sức ép xung quanh mới làm.", "THAN-03"],
      ["Hành vi của bạn khó đoán và rất giỏi ứng biến.", "THAN-03"],
      ["Bạn hợp kiểu việc người ta cần gì thì làm cho họ.", "THAN-03"]
    ],
    menhCoSao: ["Mệnh có chính tinh mà Thân vô chính diệu: bạn nói và thể hiện tư tưởng một kiểu, nhưng khi làm thì người khác không ngờ.", "THAN-04"],
    menhVcd: ["Cả Mệnh và Thân đều vô chính diệu: người khác khó nắm cả suy nghĩ lẫn hành động của bạn, và bạn xử lý rất tốt những việc người khác cần.", "THAN-04, THAN-05"],
    doc: "Muốn đoán hành vi, xem cung đối diện và hai cung bên cạnh. Những cung này cho biết tác nhân, khó cho biết cách bạn sẽ hành xử.",
    docMa: "THAN-03",
    sat: ["Cung Thân có {sao}: hành vi đậm màu sao này. Với cung Thân vô chính diệu, sát tinh lại giúp bạn có cá tính hơn, bớt do dự.", "VCD-03, VCD-04"],
    khong: ["Cung Thân có {sao}: không phải cung trống, bạn hay gặp chuyện bất ngờ.", "VCD-05"],
    nangCao: [["Có quan sát cho rằng, khoảng trước tuổi trung niên, người có cung Thân vô chính diệu hay qua được các sự cố. Về sau nên lưu ý an toàn kỹ hơn. Đây chỉ là quan sát, chưa có lời giải thích.", "THAN-03, VCD-12"]]
  };

  var KHONG_KIEP = ["Cung Mệnh, Tài Bạch, Quan Lộc không có Địa Không, Địa Kiếp, nhưng cung Thân {cach}: bạn nghĩ bình thường, còn khi hành động thì có những lúc khiến người khác giật mình. Điều này rõ hơn sau 30 tuổi.", "KK-09"];
  var SANG = ["Chính tinh ở cung Thân sáng giúp bạn chống chịu tốt hơn khi gặp giai đoạn khó.", "TS-22"];
  var HAM = ["Chính tinh ở cung Thân ở thế hãm: không mất năng lực, chỉ khó điều tiết hơn, nên bình tĩnh trước các quyết định xoay quanh nó.", "TD-10, HÃM-02"];

  var THAN_CHU = {
    la: ["Khác với cung Thân, Thân chủ là xu hướng hành động nằm sâu trong tiềm thức, xuyên suốt cả đời, không chỉ sau 30 tuổi.", "TCHU-01"],
    sao: {
      "Hỏa Tinh": ["Thân chủ của bạn là Hỏa Tinh: làm liền, rất nhiệt tình, nóng và hay cho mình đúng.", "TCHU-03"],
      "Linh Tinh": ["Thân chủ của bạn là Linh Tinh: thâm trầm, hành vi có tính toán, khó đoán, biết chưa đúng vẫn có thể làm.", "TCHU-03"],
      "Thiên Tướng": ["Thân chủ của bạn là Thiên Tướng: làm để thể hiện, sức chịu đựng cao.", "TCHU-03"],
      "Thiên Lương": ["Thân chủ của bạn là Thiên Lương: làm có hệ thống, thích chỉnh sửa người và việc, chú ý điều độ, cân bằng.", "TCHU-03"],
      "Thiên Đồng": ["Thân chủ của bạn là Thiên Đồng: vui mới làm, có hứng mới làm, thích cách làm đơn giản mà hiệu quả.", "TCHU-03"],
      "Văn Xương": ["Thân chủ của bạn là Văn Xương: hành động mang thông điệp, ẩn ý, có tài lẻ và ưa cái đẹp.", "TCHU-03"],
      "Thiên Cơ": ["Thân chủ của bạn là Thiên Cơ: coi trọng kết quả, cạnh tranh, thực dụng.", "TCHU-03"]
    }
  };

  var SAT = ["Kình Dương", "Đà La", "Địa Không", "Địa Kiếp", "Linh Tinh", "Hỏa Tinh"];
  function noi(ds) { return ds.length < 2 ? ds.join("") : ds.slice(0, -1).join(", ") + " và " + ds[ds.length - 1]; }
  function dien(c, sao) { return [c[0].replace(/\{sao\}/g, sao), c[1]]; }
  function phuCua(c) { return c.phu.map(function (s) { return s.ten; }); }
  function coSao(c, ds) { var p = phuCua(c); return ds.filter(function (x) { return p.indexOf(x) >= 0; }); }

  TV.luanThan = function (la) {
    var D = TV.LUAN_MENH_DATA;
    var iM = la.raw.menh, cM = la.cung[iM];
    var iT = 0;
    la.cung.forEach(function (x, k) { if (x.laThan) iT = k; });
    var cT = la.cung[iT], cu = CU[la.thanCu], cungMenh = iT === iM;
    var d = {
      ten: la.thanCu, cungMenh: cungMenh, chung: [CHUNG.la, CHUNG.khi, CHUNG.giaiPhap],
      la: cu.la, ketQua: cu.ketQua, viSao: cu.viSao || KHAC_TAM_HOP.viSao, nenLam: cu.nenLam.slice(),
      ghi: [], sao: [], doc: [], nangCao: (cu.nangCao || []).slice()
    };
    if (cu.khacTamHop) {
      d.nenLam = d.nenLam.concat(KHAC_TAM_HOP.nenLam);
      d.nangCao = d.nangCao.concat(KHAC_TAM_HOP.nangCao);
    }

    var nhomT = CHI_NHOM[cT.chi], nhomM = CHI_NHOM[cM.chi];
    d.ghi.push([NHOM[nhomT][0].replace("{chi}", cT.chi), NHOM[nhomT][1]]);
    if (!cungMenh && KET_HOP[nhomM + "+" + nhomT]) d.ghi.push(KET_HOP[nhomM + "+" + nhomT]);
    if (RIENG_CHI[cT.chi]) d.ghi.push(RIENG_CHI[cT.chi]);

    // Không Kiếp ở Thân khi tam hợp Mệnh không có: hành động khác với suy nghĩ.
    var kk = ["Địa Không", "Địa Kiếp"];
    var tamHop = [iM, (iM + 4) % 12, (iM + 8) % 12];
    var tamHopCo = tamHop.some(function (k) { return coSao(la.cung[k], kk).length > 0; });
    if (!cungMenh && !tamHopCo) {
      var taiThan = coSao(cT, kk);
      var giap = coSao(la.cung[(iT + 11) % 12], kk).concat(coSao(la.cung[(iT + 1) % 12], kk));
      var cach = taiThan.length ? "có " + noi(taiThan) : giap.length ? "bị " + noi(giap) + " giáp" : "";
      if (cach) d.ghi.push([KHONG_KIEP[0].replace("{cach}", cach), KHONG_KIEP[1]]);
    }

    if (!cungMenh) {
      if (cT.sao.length) {
        cT.sao.forEach(function (s) { d.sao.push({ ten: s.ten, doSang: s.doSang, t: HANH_VI[s.ten] }); });
        if (cT.sao.some(function (s) { return s.doSang === "M" || s.doSang === "V"; })) d.ghi.push(SANG);
        if (cT.sao.some(function (s) { return s.doSang === "H"; })) d.ghi.push(HAM);
      } else {
        d.vcd = VCD.chung.concat([cM.sao.length ? VCD.menhCoSao : VCD.menhVcd]);
        var satThan = coSao(cT, SAT);
        var khong = coSao(cT, ["Thiên Không", "Địa Không"]).concat(cT.tuan ? ["Tuần"] : []);
        if (satThan.length) d.ghi.push(dien(VCD.sat, noi(satThan)));
        if (khong.length) d.ghi.push(dien(VCD.khong, noi(khong)));
        d.nangCao = d.nangCao.concat(VCD.nangCao);
        d.doc = [[VCD.doc + " " + D.moTaCung(la.cung[(iT + 6) % 12]) + ". " + D.moTaCung(la.cung[(iT + 11) % 12]) + "; " + D.moTaCung(la.cung[(iT + 1) % 12]) + ".", VCD.docMa]];
      }
    }

    d.nangCao = [THAN_CHU.la, THAN_CHU.sao[la.thanChu]].filter(Boolean).concat(d.nangCao);
    return d;
  };

  TV.LUAN_THAN_DATA = { CHUNG: CHUNG, KHAC_TAM_HOP: KHAC_TAM_HOP, CU: CU, NHOM: NHOM, KET_HOP: KET_HOP, RIENG_CHI: RIENG_CHI, HANH_VI: HANH_VI, VCD: VCD, KHONG_KIEP: KHONG_KIEP, SANG: SANG, HAM: HAM, THAN_CHU: THAN_CHU };
})();
