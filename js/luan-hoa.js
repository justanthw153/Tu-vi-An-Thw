/* Luận Tứ Hóa theo can năm sinh. Chỉ hiện ở Nâng cao. Bản nháp chờ duyệt.
   Quy ước giống luan-menh.js: mỗi câu là [lời, mã quy tắc]; SUY = [Mình suy ra], chờ Sang duyệt.
   Chốt B2: không làm phi hóa, xoay cung. Nam phái chỉ dùng ý nghĩa bốn sao Hóa (TH4-01).
   Bài giảng có hứa tài liệu 4 Hóa x 12 cung nhưng chưa có: ô nào thiếu thì ghi rõ, không tự viết. */
(function () {
  "use strict";
  var TV = window.TV = window.TV || {};

  var CHUNG = {
    mo: [
      ["Tứ Hóa gốc là đặc tính của Thiên can năm sinh, thể hiện qua sự biến chuyển của bốn sao trên lá số: có lợi hơn với Lộc, mang quyền lực hơn với Quyền, thanh nhã hơn với Khoa, và để lại bài học từ rắc rối với Kỵ.", "TH4-02"],
      ["Hóa chỉ đẩy mạnh một mặt sẵn có và đổi cách bộc lộ, không đổi bản chất của sao. Phần này chỉ dùng ý nghĩa của bốn sao Hóa, không dùng kỹ thuật phi hóa.", "TH4-01, TH4-03, TH4-04"]
    ],
    chuaCung: "Phần riêng cho {hoa} ở cung {cung} chưa có trong bài giảng.",
    chuaCungMa: "TH4-07",
    khongThay: "Chưa xác định được vị trí của sao này trên lá số.",
    can: "Bạn sinh năm can {can}: {sao}.",
    canMa: "TH-HÓA-03",
    gia: "Không kết luận giàu nghèo từ Tứ Hóa: Hóa chỉ là biến chuyển, gia tăng.",
    giaMa: "TH4-08"
  };

  var NGHIA = {
    "Hóa Lộc": ["Nơi có Hóa Lộc là nơi bạn có hứng thú, ham muốn và hay gieo nhân duyên. Sự việc ở đây dễ chuyển biến có lợi, và bạn bộc lộ niềm nở, chân thành hơn. Mặt cần để ý là mau thích mau chán.", "TH4-04"],
    "Hóa Quyền": ["Từ khóa của Hóa Quyền là xông xáo: bạn can thiệp, thúc đẩy khía cạnh này và cậy vào nó để giải quyết, cũng dễ lấn át. Tốt hay không tùy sao đi kèm.", "TH4-07"],
    "Hóa Khoa": ["Từ khóa của Hóa Khoa là cân chỉnh: bạn tự điều chỉnh, hoặc có người khuyên bảo để lấy lại bình tĩnh. Sao này thiên về bình ổn hơn là lợi lộc.", "TH4-06"],
    "Hóa Kỵ": ["Nơi có Hóa Kỵ là nơi bạn lo, nên chắc chắn phải có điều đó. Ngắn hạn dễ rắc rối, hiểu lầm, bộc lộ hơi vụng vì thật quá. Dài hạn, đây là nơi bạn thu hoạch và trở nên vững.", "TH4-05, PT-KỴ-01"]
  };

  var CUNG = {
    "Hóa Lộc": {
      "Mệnh": ["Ở Mệnh: bạn sợ cô đơn, cần có bạn quanh mình, dù không thân cũng được.", "TH4-04"],
      "Tài Bạch": ["Ở Tài Bạch: nhìn đâu cũng thấy cơ hội, nhưng muốn theo đuổi gì là bỏ tiền ra, nên tiền vào nhiều và ra nhiều.", "TH4-04"],
      "Quan Lộc": ["Ở Quan Lộc: chưa chắc có chức tước, nhưng bạn hứng thú với công việc, thích học cái mới qua việc làm.", "TH4-04"],
      "Thiên Di": ["Ở Thiên Di: ra ngoài bạn vui vẻ, xởi lởi, dễ được thiện cảm.", "TH4-04"],
      "Huynh Đệ": ["Ở Huynh Đệ: làm việc với người thân cận thì vui trở lại và được lợi, và bạn có nhiều nguồn tiền mặt.", "TH4-04, HUYNH-01"],
      "Nô Bộc": ["Ở Nô Bộc: bạn mang vui, lợi cho bạn bè và được lợi từ họ.", "TH4-04"],
      "Tật Ách": ["Ở Tật Ách: không hẳn là ít khi mệt, mà là bạn chăm chút cơ thể và ngoại hình.", "TH4-04"],
      "Điền Trạch": ["Ở Điền Trạch: nhu cầu tình cảm trong nhà khá cao.", "TH4-04"],
      "Tử Tức": ["Ở Tử Tức: nhu cầu tình cảm trong nhà khá cao.", "TH4-04"],
      "Phụ Mẫu": ["Ở Phụ Mẫu: bạn nói chuyện vui vẻ, hài hước được với cha mẹ.", "TH4-05"]
    },
    "Hóa Quyền": {
      "Mệnh": ["Ở Mệnh: chính điều bạn tuyên bố về bản thân là động lực của bạn.", "TH4-07"],
      "Tật Ách": ["Ở Tật Ách: bạn cậy vào bản thân và cơ thể, nghĩ rằng mình không cần ai, tự giải quyết được.", "TH4-07"],
      "Tài Bạch": ["Ở Tài Bạch: bạn dụng tâm kiếm tiền nhiều, có xu hướng cậy vào tiền.", "TH4-07"],
      "Huynh Đệ": ["Ở Huynh Đệ: bạn cậy vào người luôn bên cạnh và vào năng lực của mình.", "TH4-07"],
      "Nô Bộc": ["Ở Nô Bộc: bạn thích quen người có năng lực và cậy vào quan hệ bạn bè, đồng nghiệp.", "TH4-07"],
      "Quan Lộc": ["Ở Quan Lộc: không hẳn là quyền lực, chỉ là xông xáo. Bạn đứng lên nhận việc người khác không dám nhận, có lúc giật lấy làm.", "TH4-07"],
      "Phu Thê": ["Ở Phu Thê: môi trường bên ngoài hay đốc thúc bạn phải làm, và bạn rất coi trọng người gắn bó.", "TH4-07, TS-12"],
      "Thiên Di": ["Ở Thiên Di: khi thấy ì, hãy đi ra ngoài một thời gian. Hình ảnh tương lai là động lực của bạn.", "TH4-07"]
    },
    "Hóa Khoa": {
      "Phúc Đức": ["Ở Phúc Đức: bạn biết tự điều chỉnh tinh thần, và qua vui chơi, hoạt động tinh thần mà lấy lại tỉnh táo.", "TH4-05, TH4-06"],
      "Tật Ách": ["Ở Tật Ách: khi thấy mệt thì tự biết nghỉ, sau những lần không khỏe thì hiểu ra nhiều điều, và bạn thích sự an toàn, tăng trưởng chậm.", "TH4-06"],
      "Quan Lộc": ["Ở Quan Lộc: bạn chú trọng hòa hợp, làm bất đồng lắng xuống và ít chấp nhận rủi ro cao.", "TH4-06"],
      "Phu Thê": ["Ở Phu Thê: cãi nhau thế nào cũng ngồi lại nói chuyện được.", "TH4-06"]
    },
    "Hóa Kỵ": {
      "Mệnh": ["Ở Mệnh: bạn hay bị hiểu lầm, và có nét khác người thật. Rắc rối thường nhiều ở giai đoạn trẻ, về sau thành trí khôn.", "TH4-05, VK-19"],
      "Tài Bạch": ["Ở Tài Bạch: bạn có cách kiếm và giỏi kiếm, nhưng lúc nào cũng lo. Về già bạn rất tỉnh và bình tĩnh với chuyện tiền.", "TH4-05"],
      "Quan Lộc": ["Ở Quan Lộc: bạn có năng lực cao, chuyên sâu một nhánh, luôn thấy chưa đủ tốt nên luôn nâng năng lực.", "TH4-05"],
      "Thiên Di": ["Ở Thiên Di: bạn lo chuyện người ngoài rồi có khi bị hiểu lầm, về sau biết ra ngoài nên thể hiện bao nhiêu là đủ.", "TH4-05"],
      "Tật Ách": ["Ở Tật Ách: hay có chuyện sức khỏe phải để ý, nhưng sức chịu đựng rất cao. Điều cần tránh là đuối rồi vẫn gồng.", "TH4-05, TH4-06"],
      "Phúc Đức": ["Ở Phúc Đức: vui buồn thất thường, hay vỡ mộng, nhưng qua đủ biến động thì tinh thần rất vững và phục hồi tốt.", "TH4-05"],
      "Huynh Đệ": ["Ở Huynh Đệ: bạn rất thương và lo cho người bên cạnh, nhưng cách lo có thể gây phản cảm.", "TH4-05"],
      "Nô Bộc": ["Ở Nô Bộc: bạn rất thương bạn, nhưng cách lo có thể gây phản cảm, ví dụ nói tật xấu của bạn trước đám đông.", "TH4-05"],
      "Phụ Mẫu": ["Ở Phụ Mẫu: bạn rất lo cho cha mẹ nhưng cách lo dễ gây hiểu nhầm, hay nhịn và hay suy diễn lời của họ. Đôi khi một phản ứng bồng bột ảnh hưởng đến thanh danh.", "TH4-05"],
      "Phu Thê": ["Ở Phu Thê: bạn rất thương, có tâm lý chuyện của người kia mình phải gánh, nên dễ thành o ép và hai bên dễ đề phòng nhau.", "TH4-05"],
      "Tử Tức": ["Ở Tử Tức: khi hợp tác dễ lệch đường lối và nghi ngại, khó tin người, mà đã tin thì tin rất chắc.", "TỬ-HÓA-KỴ"]
    }
  };

  var SAO = {
    "Thái Dương+Hóa Lộc": ["Thái Dương Hóa Lộc: bạn hứng thú cho đi, chia sẻ, muốn tỏa sáng, thẳng mà không gây áp lực quá vì chân thành.", "TH4-04"],
    "Thiên Lương+Hóa Lộc": ["Thiên Lương Hóa Lộc: lời khuyên của bạn vui, nhẹ nhàng, chân thành.", "TH4-04"],
    "Vũ Khúc+Hóa Lộc": ["Vũ Khúc Hóa Lộc: bạn vẫn khó tính, vẫn cấm đoán, nhưng bộc lộ nhẹ nhàng và vui hơn.", "TH4-04"],
    "Cự Môn+Hóa Lộc": ["Cự Môn Hóa Lộc: bạn nhận xét mà người nghe vẫn thấy dễ chịu. Hãy nói cả mặt chưa tốt ngay từ đầu.", "TH4-04, CM-25"],
    "Thiên Đồng+Hóa Quyền": ["Thiên Đồng Hóa Quyền: bạn bớt lười và dễ biến sở thích thành công việc.", "TD-11"],
    "Tử Vi+Hóa Quyền": ["Tử Vi Hóa Quyền: bạn dựa vào vị trí để người khác làm theo, nên dễ có màu chuyên quyền.", "TH4-07"],
    "Vũ Khúc+Hóa Quyền": ["Vũ Khúc Hóa Quyền: bạn dùng lý lẽ, lập luận và tốc độ để đẩy người khác phải làm, nên người kia dễ không kịp xử lý.", "TH4-07"],
    "Cự Môn+Hóa Quyền": ["Cự Môn Hóa Quyền: lời nói của bạn có sức thuyết phục, nhưng có lúc nói đến mức tạo áp lực.", "TH4-04, CM-23"],
    "Thái Âm+Hóa Quyền": ["Thái Âm Hóa Quyền: vào môi trường nào bạn cũng ít nhiều có ảnh hưởng ngầm. Điều cần để ý là khiến người khác thấy có lỗi quá mức.", "TA-10, TH4-07"],
    "Thiên Lương+Hóa Khoa": ["Thiên Lương Hóa Khoa: lời khuyên của bạn nghiêm túc hơn, và bạn liên tục nhìn lại xem mình đang mất cân bằng ở đâu.", "TH4-04, TH4-06"],
    "Hữu Bật+Hóa Khoa": ["Hữu Bật Hóa Khoa: bạn định kỳ nhìn lại và chỉnh đường đi của mình.", "TH4-06"],
    "Vũ Khúc+Hóa Khoa": ["Vũ Khúc Hóa Khoa: bạn cân chỉnh qua việc củng cố tinh thần, quay lại niềm vui của chính mình.", "TH4-06"],
    "Thái Dương+Hóa Kỵ": ["Thái Dương Hóa Kỵ: bạn vẫn cho đi nhiều, kể cả khi đang khó chịu, nhưng thật thà đến mức có thể gây phản cảm.", "TH4-05"],
    "Cự Môn+Hóa Kỵ": ["Cự Môn Hóa Kỵ: thấy điều đáng lo là bạn nói thẳng, nên người khác dễ thấy bị phán xét. Bạn có lúc tự khổ vì sự khắt khe của mình rồi từ đó mở lòng.", "TH4-05, CM-18"],
    "Liêm Trinh+Hóa Kỵ": ["Liêm Trinh Hóa Kỵ: bạn trọng kỷ luật, thấy ai nên giữ giới hạn thì nói thẳng, nên dễ bị thấy là quá khó. Về lâu dài bạn hiểu rõ luật lệ.", "TH4-05"],
    "Thiên Cơ+Hóa Kỵ": ["Thiên Cơ Hóa Kỵ: bạn dễ cố làm dù đi sai và có lúc chọn nhầm, về lâu dài chính bạn biết cách chọn đúng.", "TH4-05, TH4-06"],
    "Vũ Khúc+Hóa Kỵ": ["Vũ Khúc Hóa Kỵ: bạn có thể nói rất dứt khoát, kiểu làm vậy là không chơi với nhau nữa. Rắc rối thường ở thời trẻ, về sau bạn có trí khôn giữ tiền.", "TH4-04, VK-19"]
  };

  var CAN = {
    "Giáp": ["Với can Giáp, người ta dễ cố quá sức, nhiều lựa chọn, hướng ra ngoài nhiều mà có lúc cô đơn hơn. Cách cân chỉnh là quay lại niềm vui của chính mình.", "TH4-06, TDG-25"],
    "Mậu": ["Với can Mậu, người ta dễ cố chấp khi đi sai, và sau rắc rối học được cách định kỳ nhìn lại, chỉnh đường đi.", "TH4-06"],
    "Kỷ": ["Với can Kỷ, nhận thức và hàm dưỡng là điểm mạnh. Bài học đến qua ngôn từ: lúc đầu hay giải thích quá nhiều, về sau nhận ra vấn đề của mình qua chính cách dùng từ.", "TH4-02"],
    "Nhâm": ["Với can Nhâm, người ta mang màu Thiên Lương: thích giúp người, đem cái mình có cho người mình quý.", "TDG-25"],
    "Canh": ["Với can Canh, người ta mang một phần màu Thái Dương, và khi nóng lên thì dễ lấn át.", "TDG-25, TDG-26"],
    "Tân": ["Với can Tân, người ta mang một phần màu Thái Dương, và khi nóng lên thì dễ lấn át.", "TDG-25, TDG-26"]
  };

  var KEM = {
    locSat: ["Hóa Lộc đi với {sao}: làm giảm va chạm giữa người với người, nhưng bạn dễ bị dẫn dụ vì vội và vì ham muốn. Trước khi quyết việc lớn, hãy kiểm tra thêm.", "TH4-04, TH4-13"],
    quyenCat: ["Hóa Quyền đi với {sao}: đã có năng lực lại xông xáo, nên tốt thêm.", "TH4-07"],
    quyenSat: ["Hóa Quyền đi với {sao}: dễ thành đổ thêm dầu vào lửa, nên dừng lại trước khi đẩy mạnh.", "TH4-07"],
    khoaKhong: ["Hóa Khoa đi với Thiên Không: giữa lúc toan tính làm mọi chuyện tệ đi, bạn được người giúp hoặc tự tỉnh ra.", "TH4-09"],
    kySat: ["Hóa Kỵ đi với {sao}: như dầu châm vào lửa, nên xử lý phần suy diễn trước. Khi bắt đầu nghĩ nhiều, hãy uống trà, đi ngủ hoặc làm việc khác.", "TH4-05"],
    kyTT: ["Hóa Kỵ gặp {tt}: chuyện vẫn có, nhưng được đỡ bớt, ít lan sang những khía cạnh khác.", "TH4-05"]
  };

  var CACH = {
    tamHoa: ["Cách Tam Hóa: tam hợp Mệnh, Tài Bạch, Quan Lộc có đủ Lộc, Quyền, Khoa. Về cơ bản là tốt, nhưng Hóa chỉ là gia tăng, không bảo đảm gì: nhiều cát tinh thì giỏi thật, nhiều sát tinh thì có thể chỉ trông có vẻ giỏi.", "TH4-08"],
    songLoc: ["Cách Song Lộc: Hóa Lộc và Lộc Tồn cùng ở tam hợp Mệnh, Tài Bạch, Quan Lộc hoặc Thiên Di. Không thiếu cách kiếm tiền, nhưng bạn nghĩ về tiền rất nhiều và hay thấy chưa đủ. Cách này nói về cách tiền đến, còn giữ được bao nhiêu là do bạn quản.", "TH4-10"],
    songLocDong: ["Hóa Lộc và Lộc Tồn cùng một cung: Lộc Tồn muốn chậm mà chắc, Hóa Lộc muốn nhanh, nên bạn nghĩ về tiền nhiều mà khó kiên nhẫn, có lúc thúc người khác quá mức.", "TH4-10"],
    minhAm: ["Cách Minh Lộc ám Lộc: Hóa Lộc và Lộc Tồn ở hai cung nhị hợp. Bạn có nguồn thu chính thức và thêm nguồn ngầm, ngầm ở đây không có nghĩa là mờ ám.", "TH4-11"],
    goiKy: ["Khi đang lo vì chuyện ở cung {ky}, hãy làm việc của cung {khoa}, nơi có Hóa Khoa: đó là chỗ giúp bạn tỉnh ra.", "TH4-06, TDG-44"],
    khongHoa: ["Thiên Phủ, Thiên Tướng, Thất Sát không hóa, vì ba sao này không chủ động bộc lộ, có chuyện đến mới phản ứng. Mệnh của bạn có sao thuộc nhóm này nên thiên về sự ổn định, hoặc chỉ hành động khi cần.", "TH4-03"]
  };

  var HOA = ["Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Hóa Kỵ"];
  var SAT = ["Kình Dương", "Đà La", "Địa Không", "Địa Kiếp", "Linh Tinh", "Hỏa Tinh"];
  var CAT = ["Tả Phù", "Hữu Bật", "Thiên Khôi", "Thiên Việt", "Văn Xương", "Văn Khúc", "Ân Quang", "Thiên Quý", "Thiên Quan", "Thiên Phúc"];

  function noi(ds) { return ds.length < 2 ? ds.join("") : ds.slice(0, -1).join(", ") + " và " + ds[ds.length - 1]; }
  function phuCua(c) { return c.phu.map(function (s) { return s.ten; }); }
  function viTriSao(la, ten) {
    for (var i = 0; i < 12; i++) {
      var c = la.cung[i];
      if (c.sao.some(function (s) { return s.ten === ten; }) || c.phu.some(function (s) { return s.ten === ten; })) return i;
    }
    return -1;
  }

  TV.luanTuHoa = function (la) {
    var canSo = la.raw.can, tenCan = TV.CAN[canSo], bon = TV.TU_HOA[canSo];
    var d = { mo: CHUNG.mo, can: tenCan, hoa: [], cach: [] };
    d.tomCan = [CHUNG.can.replace("{can}", tenCan).replace("{sao}", HOA.map(function (h, i) { return bon[i] + " " + h; }).join(", ")), CHUNG.canMa];
    if (CAN[tenCan]) d.canLuan = CAN[tenCan];

    var viTri = {};
    HOA.forEach(function (h, i) {
      var sao = bon[i], k = viTriSao(la, sao), c = k >= 0 ? la.cung[k] : null;
      viTri[h] = k;
      var dong = [NGHIA[h]];
      if (c) {
        var cc = CUNG[h][c.ten];
        dong.push(cc || [CHUNG.chuaCung.replace("{hoa}", h).replace("{cung}", c.ten), CHUNG.chuaCungMa]);
        if (SAO[sao + "+" + h]) dong.push(SAO[sao + "+" + h]);
        var ten = phuCua(c);
        var satCo = SAT.filter(function (x) { return ten.indexOf(x) >= 0; });
        var catCo = CAT.filter(function (x) { return ten.indexOf(x) >= 0 && x !== sao; });
        var tt = [c.tuan ? "Tuần" : "", c.triet ? "Triệt" : ""].filter(Boolean);
        if (h === "Hóa Lộc") {
          var bay = ["Địa Không", "Địa Kiếp", "Thiên Không"].filter(function (x) { return ten.indexOf(x) >= 0; });
          if (bay.length) dong.push([KEM.locSat[0].replace("{sao}", noi(bay)), KEM.locSat[1]]);
        }
        if (h === "Hóa Quyền") {
          // "Nhiều" tính từ 3 sao, theo chốt B9.
          if (satCo.length >= 3) dong.push([KEM.quyenSat[0].replace("{sao}", noi(satCo)), KEM.quyenSat[1]]);
          else if (catCo.length >= 3) dong.push([KEM.quyenCat[0].replace("{sao}", noi(catCo)), KEM.quyenCat[1]]);
        }
        if (h === "Hóa Khoa" && ten.indexOf("Thiên Không") >= 0) dong.push(KEM.khoaKhong);
        if (h === "Hóa Kỵ") {
          if (satCo.length) dong.push([KEM.kySat[0].replace("{sao}", noi(satCo)), KEM.kySat[1]]);
          if (tt.length) dong.push([KEM.kyTT[0].replace("{tt}", noi(tt)), KEM.kyTT[1]]);
        }
      }
      d.hoa.push({
        hoa: h, sao: sao, cung: c ? c.ten : "", chi: c ? c.chi : "",
        doSang: c ? (c.sao.concat(c.phu).filter(function (s) { return s.ten === sao; })[0] || {}).doSang || "" : "",
        dong: c ? dong : [NGHIA[h], [CHUNG.khongThay, "TH-HÓA-03"]]
      });
    });

    var iM = la.raw.menh;
    var tamHop = [iM, (iM + 4) % 12, (iM + 8) % 12];
    var locTon = viTriSao(la, "Lộc Tồn");
    function trongTamHop(k) { return tamHop.indexOf(k) >= 0; }
    if (trongTamHop(viTri["Hóa Lộc"]) && trongTamHop(viTri["Hóa Quyền"]) && trongTamHop(viTri["Hóa Khoa"])) d.cach.push(CACH.tamHoa);
    if (locTon >= 0 && viTri["Hóa Lộc"] >= 0) {
      if (locTon === viTri["Hóa Lộc"]) d.cach.push(CACH.songLocDong);
      else {
        var iDi = (iM + 6) % 12;
        var nhomLoc = [locTon, viTri["Hóa Lộc"]];
        var hopLe = nhomLoc.every(function (k) { return trongTamHop(k) || k === iDi; }) && nhomLoc.some(trongTamHop);
        if (hopLe) d.cach.push(CACH.songLoc);
        // Nhị hợp: đối xứng qua trục dọc của bàn sao, tổng số chi chia 12 dư 1 (LH-01).
        if ((locTon + viTri["Hóa Lộc"]) % 12 === 1) d.cach.push(CACH.minhAm);
      }
    }
    if (viTri["Hóa Kỵ"] >= 0 && viTri["Hóa Khoa"] >= 0 && viTri["Hóa Kỵ"] !== viTri["Hóa Khoa"]) {
      d.cach.push([CACH.goiKy[0].replace("{ky}", la.cung[viTri["Hóa Kỵ"]].ten).replace("{khoa}", la.cung[viTri["Hóa Khoa"]].ten), CACH.goiKy[1]]);
    }
    if (la.cung[iM].sao.some(function (s) { return ["Thiên Phủ", "Thiên Tướng", "Thất Sát"].indexOf(s.ten) >= 0; })) d.cach.push(CACH.khongHoa);
    d.cach.push([CHUNG.gia, CHUNG.giaMa]);
    return d;
  };

  TV.LUAN_HOA_DATA = { CHUNG: CHUNG, NGHIA: NGHIA, CUNG: CUNG, SAO: SAO, CAN: CAN, KEM: KEM, CACH: CACH };
})();
