/* Liên kết giữa các cung: cung xung chiếu, cung giáp, vòng Tràng Sinh, các cách đi cùng nhau.
   Nguồn là sổ tay (So-tay-quy-tac): 01 LK-02, LK-03, VCD-08; 02 VCD-MUON; 25 TS-02, TS-03, TS-05, TS-08, TS-09, TS-14.
   Chỉ diễn đạt lại ý đã có trong sổ tay, không thêm lý thuyết ngoài. */
window.TV = window.TV || {};
(function (TV) {
  var SAT = ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp"];
  var LV = { "Mệnh": "con người bạn", "Phụ Mẫu": "cha mẹ, người trên", "Phúc Đức": "đời sống tinh thần", "Điền Trạch": "nhà cửa, chỗ ở", "Quan Lộc": "công việc",
    "Nô Bộc": "bạn bè, người cộng tác", "Thiên Di": "ra ngoài, môi trường mới", "Tật Ách": "sức khỏe", "Tài Bạch": "tiền bạc", "Tử Tức": "con cái, người dưới",
    "Phu Thê": "tình cảm, hôn nhân", "Huynh Đệ": "anh em, người sát cạnh" };

  // TS-05: mười hai sao của vòng. cung = tâm thế của bạn với mảng đó; menh = tính cách khi sao nằm ở Mệnh.
  var TS = {
    "Thai": { cung: "bạn muốn đầu tư và kỳ vọng nhiều vào mảng này", menh: "tâm trong sáng, ít toan tính, hay để ý điều còn thiếu xung quanh" },
    "Dưỡng": { cung: "bạn quan tâm, chăm sóc mảng này", menh: "biết yêu thương và chăm bản thân, thích dạy người khác" },
    "Trường Sinh": { cung: "bạn coi đây là nguồn lực chính, muốn tích trữ, mất rồi hồi phục nhanh", menh: "vui, hướng ngoại, cởi mở, nói thoải mái về mình" },
    "Mộc Dục": { cung: "mảng này hay khiến người khác phải quan tâm, lo; bạn thấy mình chưa hoàn thiện nên muốn củng cố", menh: "còn non nhưng sáng tạo, tò mò, thích khám phá, dễ bị dụ, thích sạch sẽ" },
    "Quan Đới": { cung: "bạn muốn bảo vệ, đứng ra lo và hay ôm chuyện ở mảng này; không thích bị người khác phán xét", menh: "ít để người khác biết nhiều về mình nhưng hay đánh giá người khác, nhân từ" },
    "Lâm Quan": { cung: "đây là chỗ bạn khẳng định mình, thích được hỏi và được khoe", menh: "thiện nghệ một việc, thích chứng tỏ, dám vào đường khó" },
    "Đế Vượng": { cung: "bạn tự tin, cậy vào mảng này ngay khi có chuyện", menh: "nghiêm, không thích đùa cợt, tự tin, không cần chứng minh" },
    "Suy": { cung: "bạn có cảm giác \"đã từng tốt, nay không còn\" nên cố quá sức để cứu vãn, và nhờ đó lộ ra tiềm năng", menh: "ôn hòa, dễ thỏa hiệp, dễ nản, hay đẩy mình quá giới hạn" },
    "Bệnh": { cung: "bạn dễ căng thẳng, thấy mảng này nhiều vấn đề, thất thường; thấy nguồn lực không dồi dào nên chi tiêu công sức cho đáng", menh: "nhận định về mình thiên tiêu cực, hay lo, nhưng dễ hình thành lẽ sống rõ ràng" },
    "Tử": { cung: "bạn không chấp nhất, có điều giấu kín và không thích bị hỏi quá kỹ", menh: "thâm trầm, kín kẽ, độc lập, khó nhận lỗi và cần thời gian để đổi" },
    "Mộ": { cung: "bạn không chấp nhất nhưng ngầm coi trọng và hiểu rất sâu mảng này, không thích bị tọc mạch", menh: "từ tốn, điềm tĩnh, bao dung, hơi thụ động, sức bền cao" },
    "Tuyệt": { cung: "việc ở mảng này ít cơ hội, ít số lượng nhưng chất lượng cao; bạn rất trân trọng mà không níu giữ, việc đến nhanh và qua nhanh", menh: "hướng nội rõ nhất, thích ở một mình, thích khám phá điều kín đáo" }
  };
  // Ghi chú riêng của cung Tật Ách (TS-05, TS-02)
  var TS_TAT = { "Trường Sinh": "bệnh có xu hướng dai", "Tuyệt": "ít bệnh, đến nhanh và đi nhanh", "Tử": "bệnh khó phát hiện và bạn hay bỏ qua sức khỏe" };
  // TS-08: Mệnh đóng sao nào thì Thiên Di (đối cung) luôn đóng sao đối của nó
  var MENH_DI = {
    "Trường Sinh": "môi trường bên ngoài hay xuống cấp nên bạn tự xây khả năng hồi phục",
    "Đế Vượng": "người ngoài dễ đánh giá thấp bạn, có khi do đố kỵ",
    "Mộc Dục": "người ngoài hay lờ bạn đi, và từ đó bạn khám phá bản thân và xung quanh",
    "Dưỡng": "người ngoài đòi hỏi nhiều ở bạn, nhờ vậy bạn có động lực",
    "Mộ": "người ngoài dễ phán xét bạn"
  };
  // TS-09: lý do bị lờ khi Mệnh Mộc Dục, xem sao cùng cung
  var MOC_DUC_SAO = { "Thiên Tướng": "bướng", "Vũ Khúc": "khó, bảo thủ, không đón nhận", "Phá Quân": "ào ào", "Thất Sát": "sát khí, sắc bén", "Tham Lang": "hài hước kiểu khó chịu, thiếu nghiêm túc", "Cự Môn": "tinh vi quá" };
  // TS-14: thiên can của cung (thầy nêu là phần tham khảo; thiếu Mậu, Canh, Tân)
  var CAN = { "Giáp": "độc lai độc vãng, thẳng, phát triển chiều sâu", "Ất": "mất nhanh và bất ngờ, phát triển bề ngang, hứng thú nhiều thứ",
    "Bính": "tù túng, khuôn khổ, hợp với kỷ luật tự đặt ra", "Đinh": "khắt khe, xét nét, hơi ham hư vinh nhưng hỏi thì sẵn sàng chỉ",
    "Kỷ": "dễ bị hiểu lầm", "Nhâm": "chuyên quyền, thu chi hụt khúc giữa, tham vọng thăng tiến", "Quý": "gánh vác, chịu thiệt cho người thân, ham học, làm ngầm" };

  function hoa(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ""; }
  function dau(s) { return s && !/[.!?…]$/.test(s) ? s + "." : s; }
  function tenSao(c) { return c.sao.map(function (s) { return s.ten; }); }
  function satTrong(c) { return c.phu.filter(function (p) { return SAT.indexOf(p.ten) >= 0; }).map(function (p) { return p.ten; }); }
  function coSao(c, ten) { return c.sao.concat(c.phu).some(function (s) { return s.ten === ten; }); }

  function tamThe(la, i) {
    var c = la.cung[i], ts = TS[c.truongSinh], ra = [];
    if (!ts) return ra;
    var nhom = c.truongSinh;
    if (c.ten === "Mệnh") ra.push("Vòng Tràng Sinh đóng " + nhom + ": về tính cách, bạn " + ts.menh + ".");
    else if (c.ten === "Tật Ách") ra.push("Vòng Tràng Sinh đóng " + nhom + ", về sức khỏe: " + (TS_TAT[nhom] ? TS_TAT[nhom] + "." : ts.cung.replace(/^bạn /, "") + "."));
    else ra.push("Vòng Tràng Sinh đóng " + nhom + ": với " + LV[c.ten] + ", " + ts.cung + ".");
    var sat = satTrong(c), tenCung = c.ten;
    if (sat.length >= 2 && (nhom === "Tuyệt" || nhom === "Suy")) ra.push("Cung có nhiều sát tinh gặp " + nhom + " thì đỡ nặng hơn: sự việc ít lại, người liên quan không còn dữ như xưa.");
    if (sat.length >= 2 && nhom === "Đế Vượng") ra.push("Cung nhiều sát tinh gặp Đế Vượng: giỏi thật nhưng cũng dữ, nếu có sự cố thì lớn.");
    if (tenCung === "Tật Ách" && nhom === "Tử") ra.push(c.triet ? "Có Triệt: bệnh dễ lộ ra, tình cờ phát hiện hoặc có người nhắc đi khám." : sat.length >= 2 ? "Nhiều sát tinh: bệnh khó phát hiện, hay bỏ qua sức khỏe." : "");
    if (nhom === "Lâm Quan" && coSao(c, TV.TU_HOA[la.raw.can][1])) ra.push("Lâm Quan gặp Hóa Quyền: bạn dồn rất nhiều sức vào mảng này.");
    if (nhom === "Đế Vượng" && tenCung === "Quan Lộc" && c.sao.some(function (s) { return s.ten === "Thái Dương"; })) ra.push("Thái Dương ở Quan Lộc gặp Đế Vượng: dễ được trọng dụng, được mời vào vị trí cao.");
    if (tenCung === "Mệnh") {
      var di = la.cung[(i + 6) % 12];
      if (MENH_DI[nhom]) ra.push("Thiên Di đóng " + di.truongSinh + ": " + MENH_DI[nhom] + ".");
      if (nhom === "Mộc Dục") {
        var lyDo = c.sao.map(function (s) { return MOC_DUC_SAO[s.ten] ? s.ten + " (" + MOC_DUC_SAO[s.ten] + ")" : ""; }).filter(Boolean);
        if (c.phu.some(function (p) { return p.ten === "Thái Tuế"; })) lyDo.push("Thái Tuế (nặng đúng sai, gì cũng cãi)");
        if (lyDo.length) ra.push("Lý do dễ bị lờ đi: " + lyDo.join(", ") + ".");
      }
    }
    if (tenCung === "Tài Bạch" && nhom === "Trường Sinh") {
      var p = la.cung[(i + 6) % 12];
      if (p.ten === "Phúc Đức" && p.truongSinh === "Bệnh") ra.push("Phúc Đức đóng Bệnh: tinh thần dễ thất thường, bạn dùng tiền để phục hồi (mua sắm, làm từ thiện).");
    }
    return ra.filter(Boolean);
  }

  // LK-02, LK-03, VCD-08, VCD-MUON
  function chieuGiap(la, i) {
    var c = la.cung[i], d = la.cung[(i + 6) % 12], ra = [];
    var sao = tenSao(d).length ? tenSao(d).join(", ") : "vô chính diệu";
    var satD = satTrong(d);
    ra.push("Cung xung chiếu " + d.ten + " (" + sao + ") là bối cảnh bên ngoài ập tới và cũng là điều bạn muốn hướng tới." +
      (satD.length ? " Có " + satD.join(", ") + " ở đó: đây là chuyện bất đắc dĩ từ bên ngoài ập vào." : ""));
    var ke = function (j) { var x = la.cung[j]; return x.ten + " (" + (tenSao(x).length ? tenSao(x).join(", ") : "vô chính diệu") + ")"; };
    ra.push("Tam hợp " + ke((i + 4) % 12) + " và " + ke((i + 8) % 12) + " cùng một mạch, góp sức trực tiếp cho cung này. Nhị hợp " + ke((13 - i + 12) % 12) + " bổ trợ ngầm.");
    if (!c.sao.length) ra.push("Cung " + c.ten + " vô chính diệu: mượn sao cung " + d.ten + " để đọc, nhưng chỉ dùng cho cách xử lý và hướng tới, đừng luận nghề hay tiền theo nghĩa của sao đó.");
    var g1 = la.cung[(i + 11) % 12], g2 = la.cung[(i + 1) % 12];
    var kep = satTrong(g1).length && satTrong(g2).length;
    if (kep) ra.push("Hai cung giáp (" + g1.ten + ", " + g2.ten + ") đều có sát tinh: bạn bị kẹp, áp lực bất đắc dĩ từ người xung quanh ép tới.");
    else if (!c.sao.length) ra.push("Cung vô chính diệu nên xem thêm hai cung giáp (" + g1.ten + ", " + g2.ten + "): đó là sức ép và ảnh hưởng từ người xung quanh.");
    else if (c.sao.some(function (s) { return s.ten === "Thiên Tướng"; })) ra.push("Có Thiên Tướng nên cần xem hai cung giáp (" + g1.ten + ", " + g2.ten + "): Thiên Tướng nhẫn nhịn rất cao, dễ chịu đựng quá mức.");
    return ra;
  }

  function canCung(la, i) {
    var can = la.cung[i].can;
    return CAN[can] ? "Thiên can của cung là " + can + " (tham khảo): " + CAN[can] + "." : "";
  }

  function lamSach(s) { return dau(hoa(String(s || "").replace(/^Theo luận,\s*/, "").replace(/^người có .{1,40}? (?:thường )/, "bạn thường "))); }
  function tieuDeCach(t) { return t.replace(/\s*:\s*/, ": "); }
  // Các cách đi cùng nhau: ưu tiên mục cần từ hai sao trở lên cùng cung.
  function cachDiCung(la, i, nangCao, toiDa, chiNhieuSao) {
    var ra = [], thay = {}, them = function (e) {
      var k = e.t.slice(0, 28);
      if (thay[k] || ra.length >= toiDa) return;
      // Mục nói hai sao "cùng" hay "gặp" nhau chỉ hiện khi các sao đó thật sự ở cung đang xem.
      var o = la.cung[i].sao.concat(la.cung[i].phu).map(function (s) { return s.ten; });
      if (/ cùng | gặp /.test(e.t) && (e.s || []).some(function (t) { return o.indexOf(t) < 0; })) return;
      thay[k] = 1;
      var cau = e.y && e.y[0] ? lamSach(e.y[0]).split(". ")[0].replace(/\.$/, "") : "";
      if (/miếu|vượng|đắc|hãm/.test(cau)) cau = ""; // câu có điều kiện độ sáng mà không kiểm được thì chỉ nêu tên cách
      ra.push(tieuDeCach(e.t) + (cau ? " — " + cau + "." : ""));
    };
    if (TV.lqlCung) {
      var ds = TV.lqlCung(la, i, nangCao).filter(function (e) { return !/Cách học|da sẫm|ngoại hình|Nguyệt Đức|Thiên Đức|Thiên Việt/.test(e.t); });
      ds.filter(function (e) { return e.s.length >= 2; }).concat(chiNhieuSao ? [] : ds.filter(function (e) { return e.s.length < 2; })).forEach(them);
    }
    var tam = [la.cung.findIndex(function (c) { return c.ten === "Mệnh"; })];
    tam = [tam[0], (tam[0] + 4) % 12, (tam[0] + 8) % 12, (tam[0] + 6) % 12];
    // Bộ cách của khung Mệnh chỉ nêu ở cung Mệnh, tránh lặp ở ba cung kia.
    if (TV.nhBoCach && i === tam[0]) TV.nhBoCach(la, nangCao).slice(0, 4).forEach(them);
    return ra;
  }

  function lienKet(la, i, nangCao) {
    var kq = [];
    var ts = tamThe(la, i); if (ts.length) kq.push({ nhan: "Vòng Tràng Sinh", y: ts });
    kq.push({ nhan: "Cung chiếu và cung giáp", y: chieuGiap(la, i) });
    var cach = cachDiCung(la, i, nangCao, nangCao ? 5 : 2); if (cach.length) kq.push({ nhan: "Các sao đi cùng nhau", y: cach });
    if (nangCao) { var cc = canCung(la, i); if (cc) kq.push({ nhan: "Thiên can của cung", y: [cc] }); }
    return kq;
  }

  TV.cachDiCung = cachDiCung;
  TV.lienKet = lienKet;
  TV.tamTheTS = tamThe;
  TV.chieuGiap = chieuGiap;
})(window.TV);
