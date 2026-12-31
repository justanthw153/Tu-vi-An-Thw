/* Đọc từ tổng thể đến chi tiết: khung nền của lá số, lưới sáu cung cùng soi, thế trùng Lộc, Kỵ của năm.
   Nguồn (sổ tay): 35 âm dương thuận/nghịch lý, mệnh cục; 33 B1-NH-04, B1-CT-05 (Tuần Triệt từ số cục + 30);
   00 mục 36 (Mệnh = nền tảng, Cục = hoàn cảnh); 01 (cung Thân rõ sau 30); 01 LK-01, LK-02, LK-03; 05 LH-01; 39 TK-TT-01; 07 TT-20 (ngoại lệ của Tuần, Triệt);
   Tuần, Triệt theo sao: 07 TT-19, 10 TS-20, 11 PQ-21, 12 TC-20, 14 TA-16, 17 TDG-29, 04 TẮC-01, 20 HT-05;
   33 B1-CU-03 (sáu trục, nhị hợp), B1-CU-04 (đại vận tam hợp), B1-NH-05 (so hợp mệnh, cục); 01 THANCU-06, THANCU-07; 02 CUNG-03; 27 BT-02.
   Dòng ghi "Mình suy ra" trong mã là phần chờ duyệt. */
window.TV = window.TV || {};
(function (TV) {
  var CAT = ["Thiên Khôi", "Thiên Việt", "Tả Phù", "Hữu Bật", "Văn Xương", "Văn Khúc", "Lộc Tồn", "Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Thiên Mã"];
  var XAU = ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp", "Hóa Kỵ"];
  var SINH = { "Mộc": "Hỏa", "Hỏa": "Thổ", "Thổ": "Kim", "Kim": "Thủy", "Thủy": "Mộc" };
  var CUC_MENH = {
    hoa: ["Cục và Mệnh cùng hành", "nền tảng của bạn và hoàn cảnh sống giống nhau, đời đi khá thuận mạch, quan điểm cũng ít đổi."],
    cucSinh: ["Cục sinh Mệnh", "hoàn cảnh làm lợi cho nền tảng (không nhất thiết là tiền, có khi là một biến cố giúp bạn hiểu đời). Cách bạn hành xử dần thành tính, nên để ý lối sống."],
    menhSinh: ["Mệnh sinh Cục", "bạn bỏ công vào môi trường nên thay đổi được nó; tính chủ động."],
    cucKhac: ["Cục khắc Mệnh", "vẫn được hoàn cảnh rèn nhưng khó chịu, phiền hơn; cách hành xử có lúc đi ngược tính khí; hoàn cảnh tác động mạnh nên dễ đổi ý."],
    menhKhac: ["Mệnh khắc Cục", "bản tính lệch với hoàn cảnh nên hay thấy mệt, đồng thời có sức thay đổi hoàn cảnh; đã quyết mà làm thì dễ dây dưa."]
  };

  // B1-NH-01: mỗi hành dễ nóng vì một chuyện. B1-NH-07: nét riêng của vài nạp âm.
  var NONG = { "Thủy": "bị kìm kẹp hoặc cảm xúc không được tôn trọng", "Mộc": "không được phát triển, thay đổi", "Hỏa": "nguyên tắc bị vi phạm", "Kim": "bị gây sự hoặc bị xử không công bằng" };
  var NAP = {
    "Lộ Bàng Thổ": "có giai đoạn làm nền, làm trung gian cho người khác, cống hiến trước rồi mới được trả",
    "Sa Trung Thổ": "hay giằng co giữa các hướng đi",
    "Hải Trung Kim": "cứng nhưng phải học thích nghi",
    "Dương Liễu Mộc": "theo gió để đạt mục tiêu mà không dễ bị lay gốc",
    "Tùng Bách Mộc": "hợp nơi khó khăn",
    "Tang Đố Mộc": "lớn chậm"
  };
  function netMenh(la) {
    var h = la.banMenh.hanh, n = NAP[la.banMenh.ten];
    return (NONG[h] ? " Mệnh " + h + " dễ nóng khi " + NONG[h] + "." : " Mệnh Thổ kiên định, nhưng bị dồn lâu thì đổi hẳn.") +
      (n ? " Nạp âm " + la.banMenh.ten + ": " + n + "." : "");
  }

  // Tuần, Triệt đổi tính từng chính tinh. Chỉ có sáu sao bài giảng nói riêng; sao khác theo quy tắc chung.
  // m: sao đang sáng (M, V), h: sao hãm; T: gặp Tuần, R: gặp Triệt.
  var TT_SAO = {
    "Thiên Tướng": { chung: "dễ mất cơ hội thể hiện, ít được để ý, gặp chuyện oan mà khó giãi bày, dù sao sáng hay hãm. Nên chủ động nói ra và để ý dấu hiệu mệt của cơ thể." },
    "Thất Sát": { mT: "làm rất hăng mà chưa rõ bên ngoài cần gì, dễ kẹt trong tâm trạng riêng.", mR: "dễ ì, lý luận bớt sắc, việc đang làm được hay bị chững.", h: "sao hãm rất cần Tuần, Triệt: bớt nóng nảy, hơn thua.", hR: "bỏ được ý nghĩ thù hằn." },
    "Phá Quân": { mT: "bớt manh động nhưng dễ chần chừ, muốn làm mà chưa làm.", mR: "lúc thấy vấn đề thì xung phong ngay, lúc không có hứng thì chẳng nghĩ ra gì.", h: "sao hãm rất ưa Tuần, Triệt.", hT: "phá đúng thứ cần phá; bất mãn thì giữ trong lòng, để ý kẻo tự làm mình tổn thương.", hR: "bỏ được suy nghĩ xấu, dứt được gốc của vấn đề." },
    "Thiên Cơ": { mT: "nghĩ quá nhiều, tăng lo âu; nên vận động thể chất để nối lại với cơ thể.", mR: "có lúc quyết đại, chọn mà không xét hết nhân quả; nên nghĩ lại kết luận trước khi làm.", h: "sao hãm rất cần Tuần, Triệt: bớt suy nghĩ quá đà, cố chấp." },
    "Thái Âm": { mT: "thu vào bên trong quá mức, dễ mất kết nối với bên ngoài.", mR: "lúc tế nhị lúc không, có khi bớt rõ ràng phân minh.", h: "sao hãm rất cần Tuần, Triệt.", hT: "khi bất an vẫn biết quay về bên trong để tĩnh lại.", hR: "bớt bất an, bớt bị dẫn dụ, lừa gạt." },
    "Thái Dương": { m: "sao sáng chịu ảnh hưởng rõ nhất.", mR: "dễ nóng vội, chọn ngắn hạn, từng làm mà không được sở hữu; qua khoảng 30 tuổi thường đỡ dần.", h: "sao hãm gặp Tuần, Triệt thì đỡ." }
  };
  function tuanTrietSao(la, i) {
    var c = la.cung[i], ra = [];
    if (!c.tuan && !c.triet) return ra;
    c.sao.forEach(function (x) {
      var d = TT_SAO[x.ten], k = x.doSang === "H" ? "h" : x.doSang === "M" || x.doSang === "V" ? "m" : "";
      var y = !d ? [k === "h" ? "sao hãm ở đây được đỡ xấu." : k === "m" ? "sao sáng bị giảm phần tốt, dễ bất ổn chứ không mất sao." : "lực của sao giảm, cả mặt tốt lẫn mặt xấu."]
        : [d.chung, k && d[k], k && c.tuan && d[k + "T"], k && c.triet && d[k + "R"]].filter(Boolean);
      if (!y.length) y = ["lực của sao giảm, cả mặt tốt lẫn mặt xấu."];
      ra.push({ sao: x.ten, y: y.join(" ").replace(/([.!?] )(\p{Ll})/gu, function (m, a, b) { return a + b.toUpperCase(); }) });
    });
    return ra;
  }

  // B1-CU-03: sáu trục đối nhau.
  var TRUC = [
    ["Mệnh", "Thiên Di", "mình và viễn cảnh mình hướng tới"], ["Phụ Mẫu", "Tật Ách", "nội tâm, lối sống, niềm tin"],
    ["Phúc Đức", "Tài Bạch", "tinh thần và giá trị"], ["Điền Trạch", "Tử Tức", "tài sản và thành quả"],
    ["Quan Lộc", "Phu Thê", "vị trí, vai trò, sứ mệnh"], ["Nô Bộc", "Huynh Đệ", "mình được công nhận thế nào"]
  ];
  function trucCung(ten) { for (var i = 0; i < TRUC.length; i++) if (TRUC[i][0] === ten || TRUC[i][1] === ten) return TRUC[i][2]; return ""; }

  // Dòng đọc thêm cho riêng từng cung.
  function ghiChuCung(la, i) {
    var c = la.cung[i], ra = [];
    if (c.ten === "Quan Lộc" || c.ten === "Tử Tức")
      ra.push("Đọc Quan Lộc cùng Tử Tức: Quan đẹp mà Tử xấu thì làm ra nhiều nhưng chất lượng kém; Quan xấu mà Tử đẹp thì làm chậm nhưng ra sản phẩm chỉn chu. Mệnh mạnh chưa chắc Quan mạnh: Mệnh nói cá tính, Quan nói sức hành động trong công việc.");
    if (c.laThan && c.ten !== "Mệnh")
      ra.push("Đây là cung Thân: sao ở đây cho biết tính đổi theo hướng nào khi bạn dấn vào mảng này. Nếu mảng này bế tắc, có thể tạm dựa vào cung đối diện.");
    if (c.ten === "Mệnh") {
      var co = function (a) { return loc(c, a).length; };
      if (co(["Hỏa Tinh", "Linh Tinh"])) ra.push("Dấu hiệu bạn tin ai: chịu hỏi họ “có nên làm không”.");
      if (co(["Địa Không", "Địa Kiếp"])) ra.push("Dấu hiệu bạn tin ai: chịu kể ước mơ của mình.");
      if (co(["Kình Dương", "Đà La"])) ra.push("Dấu hiệu bạn tin ai: dám để họ thấy mặt yếu của mình.");
    }
    return ra;
  }

  function m12(x) { return ((x % 12) + 12) % 12; }
  function cungTen(la, ten) { for (var i = 0; i < 12; i++) if (la.cung[i].ten === ten) return i; return 0; }
  function chinh(c) { return c.sao.map(function (s) { return s.ten + (s.doSang ? " (" + s.doSang + ")" : ""); }).join(", "); }
  function loc(c, ds) { return c.sao.concat(c.phu).map(function (s) { return s.ten; }).filter(function (t, i, a) { return ds.indexOf(t) >= 0 && a.indexOf(t) === i; }); }
  function tenCungCo(la, co) { return la.cung.filter(function (c) { return c[co]; }).map(function (c) { return c.ten; }).join(" và "); }

  function quanHeCuc(la) {
    var c = la.cuc.hanh, m = la.banMenh.hanh;
    return c === m ? "hoa" : SINH[c] === m ? "cucSinh" : SINH[m] === c ? "menhSinh" : SINH[m] && SINH[SINH[m]] === c ? "menhKhac" : "cucKhac";
  }
  function thuanLy(la) { return la.raw.can % 2 === la.raw.menh % 2; }

  function khungLaSo(la) {
    var q = CUC_MENH[quanHeCuc(la)], iT = 0;
    la.cung.forEach(function (c, i) { if (c.laThan) iT = i; });
    var menh = la.cung[la.raw.menh], than = la.cung[iT], phuc = la.cung[cungTen(la, "Phúc Đức")], moc = la.raw.soCuc + 30;
    var ta = function (c) { return c.sao.length ? chinh(c) : "vô chính diệu"; };
    return [
      { ten: thuanLy(la) ? "Âm dương thuận lý" : "Âm dương nghịch lý", y: thuanLy(la)
        ? "Bên trong và cách bạn thể hiện ít mâu thuẫn, thường tự lực."
        : "Bên trong và biểu hiện dễ lệch nhau, có tình cảm mà khó bày tỏ; năng lực nằm nhiều ở phần ẩn, đường đi chật vật hơn, bù lại hay gặp người giúp." },
      { ten: q[0], y: "Mệnh " + la.banMenh.hanh + " là nền tảng, Cục " + la.cuc.hanh + " là hoàn cảnh: " + q[1] + netMenh(la) },
      { ten: "Tuần và Triệt", y: "Tuần ở " + tenCungCo(la, "tuan") + "; Triệt ở " + tenCungCo(la, "triet") + ". Tuần bó lại, Triệt cắt ngang, giảm cả mặt tốt lẫn mặt xấu của cung đó. Từ khoảng " + moc + " tuổi Triệt yếu dần, Tuần mạnh dần. Ngoại lệ: vòng Tràng Sinh không bị ảnh hưởng; Triệt không đổi cách đối nhân xử thế theo vòng Thái Tuế, chỉ ảnh hưởng sự cố đi kèm (như kiện tụng)." },
      { ten: than.ten === "Mệnh" ? "Mệnh, Thân đồng cung" : "Mệnh trước, Thân sau", y: (than.ten === "Mệnh"
        ? "Cung Mệnh (" + ta(menh) + ") cũng là cung Thân: tính lúc trẻ và lúc lớn cùng một hướng."
        : "Cung Mệnh (" + ta(menh) + ") rõ nhất trước khoảng 30 tuổi. Thân cư " + than.ten + " (" + ta(than) + ") rõ dần sau 30, hoặc sớm hơn khi bạn dùng nhiều mảng đó.") +
        " Đọc kèm Phúc Đức (" + ta(phuc) + ") để biết sức bền tinh thần và nền gia đình." +
        (than.ten === "Mệnh" ? "" : " Xét hiệu suất làm việc thì nhìn Thân trước; tình cảm, nhân cách thì nhìn Mệnh trước.") }
    ];
  }

  // LK-01, LK-02, LK-03, LH-01
  function mangLuoi(la, i) {
    var o = function (vai, j, y) {
      var c = la.cung[j], doi = !c.sao.length && vai === "Cung đang xem" ? la.cung[m12(j + 6)] : null;
      return { vai: vai, y: y, i: j, ten: c.ten, chi: c.chi,
        chinh: c.sao.length ? chinh(c) : "Vô chính diệu" + (doi && doi.sao.length ? ", mượn " + chinh(doi) + " (lực giảm)" : ""),
        cat: loc(c, CAT), xau: loc(c, XAU), tt: [c.tuan ? "Tuần" : "", c.triet ? "Triệt" : ""].filter(Boolean).join(", ") };
    };
    return [
      o("Cung đang xem", i, "gốc của mảng này"),
      o("Xung chiếu", m12(i + 6), "chuyện bên ngoài tác động vào, và điều bạn hướng tới; trục này là " + trucCung(la.cung[i].ten)),
      o("Tam hợp", m12(i + 4), "cùng một mạch, góp sức trực tiếp; sát tinh ở đây lộ rõ khi đụng việc của cung đó"),
      o("Tam hợp", m12(i + 8), "cùng một mạch, góp sức trực tiếp; sát tinh ở đây lộ rõ khi đụng việc của cung đó"),
      o("Nhị hợp", m12(13 - i), "bổ trợ ngầm cho nhau; nhiều sát tinh thì giúp theo kiểu khó chịu"),
      o("Giáp", m12(i - 1), "kẹp một bên, sức ép từ người xung quanh"),
      o("Giáp", m12(i + 1), "kẹp bên còn lại")
    ];
  }
  function ketGiap(la, i) {
    var c = la.cung[i], g = [la.cung[m12(i - 1)], la.cung[m12(i + 1)]];
    var haiBen = function (ds) { return g.every(function (x) { return loc(x, ds).length; }); };
    if (haiBen(XAU)) return "Hai bên đều có sát tinh: cung này đang bị kẹp. Chuyện khó chịu đến từ người xung quanh, nhưng phần phải đổi vẫn là mình.";
    // Mình suy ra: cát tinh đứng cả hai bên thì coi là được đỡ.
    if (haiBen(CAT)) return "Hai bên đều có cát tinh: cung này được đỡ từ hai phía.";
    if (!c.sao.length || c.sao.some(function (s) { return s.ten === "Thiên Tướng"; })) return "Cung vô chính diệu hoặc có Thiên Tướng nên cần xem kỹ hai cung giáp.";
    return "Hai cung giáp chỉ tham khảo ở lá số này.";
  }
  function mangLuoiHtml(la, i) {
    var them = tuanTrietSao(la, i).map(function (r) { return "<li><b>" + r.sao + " gặp " + [la.cung[i].tuan ? "Tuần" : "", la.cung[i].triet ? "Triệt" : ""].filter(Boolean).join(", ") + ":</b> " + r.y + "</li>"; })
      .concat(ghiChuCung(la, i).map(function (y) { return "<li>" + y + "</li>"; })).join("");
    return (them ? '<ul class="ml-them">' + them + "</ul>" : "") + '<ul class="ml-luoi">' + mangLuoi(la, i).map(function (r) {
      return '<li><b>' + r.vai + " · " + r.ten + " (" + r.chi + ')</b><small>' + r.y + "</small><span>" + r.chinh + "</span>" +
        (r.cat.length ? '<span class="ml-cat">Trợ lực: ' + r.cat.join(", ") + "</span>" : "") +
        (r.xau.length ? '<span class="ml-xau">Cần để ý: ' + r.xau.join(", ") + "</span>" : "") +
        (r.tt ? "<span>Có " + r.tt + "</span>" : "") + "</li>";
    }).join("") + '</ul><p class="ct-tom">' + ketGiap(la, i) + "</p>";
  }

  // B1-CU-04: trong đại vận, sao trong cung tác động trước, sao tam hợp hội về sau.
  function tamHopVan(la, i) {
    return "Mới vào đại vận chủ yếu là sao trong cung tác động; về sau sao ở hai cung tam hợp mới hội về: " + [m12(i + 4), m12(i + 8)].map(function (j) {
      var c = la.cung[j], x = loc(c, XAU);
      return c.ten + " (" + (c.sao.length ? chinh(c) : "vô chính diệu") + (x.length ? "; có " + x.join(", ") : "") + ")";
    }).join(" và ") + ". So với sao trong cung để biết thế trước sau.";
  }

  // B1-NH-05: bốn cặp mệnh, cục của hai người.
  function quanHe2(a, b, tenA, tenB) {
    if (a === b) return "cùng hành";
    if (SINH[a] === b) return tenA + " sinh cho " + tenB;
    if (SINH[b] === a) return tenB + " sinh cho " + tenA;
    return SINH[SINH[a]] === b ? tenA + " khắc " + tenB : tenB + " khắc " + tenA;
  }
  function haiMenhCuc(A, B, tenA, tenB) {
    var mA = A.banMenh.hanh, mB = B.banMenh.hanh, cA = A.cuc.hanh, cB = B.cuc.hanh;
    var dong = function (ten, x, y, a, b) { return ten + ": " + x + " và " + y + ", " + quanHe2(x, y, a, b) + "."; };
    var y = [
      dong("Mệnh với Mệnh (tính khí)", mA, mB, tenA, tenB),
      dong("Cục với Cục (cách cư xử với nhau)", cA, cB, tenA, tenB),
      dong("Mệnh " + tenA + " với Cục " + tenB, mA, cB, "Mệnh " + tenA, "Cục " + tenB),
      dong("Mệnh " + tenB + " với Cục " + tenA, mB, cA, "Mệnh " + tenB, "Cục " + tenA)
    ];
    if (mA === "Hỏa" && mB === "Hỏa") y.push("Hai Mệnh Hỏa dễ va nhau vì mỗi người một bộ nguyên tắc: nên thống nhất luật chung sớm.");
    if (mA === "Thổ" && mB === "Thổ") y.push("Hai Mệnh Thổ dễ cùng khó bày tỏ cảm xúc: nên chủ động nói ra.");
    if ((mA === "Thủy" && mB === "Hỏa") || (mA === "Hỏa" && mB === "Thủy")) y.push("Thủy với Hỏa vẫn ổn khi nguyên tắc của người Mệnh Hỏa là nguyên tắc tốt.");
    var cungTen = function (la, t) { return la.cung.filter(function (c) { return c.ten === t; })[0]; };
    [[A, B, tenA, tenB], [B, A, tenB, tenA]].forEach(function (r) {
      if (cungTen(r[0], "Tử Tức").chi === cungTen(r[1], "Mệnh").chi)
        y.push("Mệnh của " + r[3] + " đóng đúng cung Tử Tức của " + r[2] + ": " + r[2] + " dễ có cảm tình, nên phân biệt giữa thành quả mình mong và người mình hợp.");
    });
    var linhHoa = function (la) {
      return ["Mệnh", "Tài Bạch", "Quan Lộc"].some(function (t) { return loc(cungTen(la, t), ["Linh Tinh", "Hỏa Tinh"]).length; });
    };
    if (linhHoa(A) && linhHoa(B)) y.push("Cả hai đều có Linh hoặc Hỏa ở Mệnh, Tài, Quan: dễ vương vấn, ám ảnh nhau; giận thì nên nói ra sớm.");
    y.push("Quan trọng hơn cặp Mệnh là Mệnh của mỗi người sinh khắc thế nào với sao trên chính lá số đó.");
    return y;
  }

  // Thế trùng: Hóa Lộc, Hóa Kỵ của năm rơi đúng cung đang có Lộc, Kỵ gốc.
  // Mình suy ra: sổ tay mới nêu trùng cung giữa các tầng vận (VH-07), chưa nêu riêng cho Lộc, Kỵ.
  // Lộc, Kỵ của ba tầng: gốc (nguyên cục), đại vận, năm xem. Trùng cung giữa các tầng thì nêu.
  function hoaTrung(la, van) {
    if (!van || !van.sao) return [];
    var ra = [], s = van.sao;
    [["Hóa Kỵ", ["Hóa Kỵ"], "chuyện vướng ở mảng này dễ lặp lại và nặng hơn, đừng quyết vội."],
     ["Hóa Lộc", ["Hóa Lộc", "Lộc Tồn"], "mảng này dễ sinh lợi hơn thường lệ, hợp làm việc đã chuẩn bị."]].forEach(function (h) {
      var j = s["L." + h[0]];
      if (j == null) return;
      var tang = [];
      if (loc(la.cung[j], h[1]).length) tang.push("gốc");
      // Chưa vào đại vận thì không xét tầng đại vận.
      if (!van.chuaVaoDaiVan && h[1].some(function (t) { return s["ĐV." + t] === j; })) tang.push("của đại vận");
      if (tang.length) ra.push(h[0] + " năm " + van.namHan + " chồng lên " + (h[0] === "Hóa Lộc" ? "Lộc " : "Kỵ ") + tang.join(" và ") + " ở cung " + la.cung[j].ten + ": " + h[2]);
    });
    return ra;
  }

  TV.khungLaSo = khungLaSo;
  TV.quanHeCuc = quanHeCuc;
  TV.thuanLy = thuanLy;
  TV.mangLuoi = mangLuoi;
  TV.mangLuoiHtml = mangLuoiHtml;
  TV.hoaTrung = hoaTrung;
  TV.tamHopVan = tamHopVan;
  TV.haiMenhCuc = haiMenhCuc;
  TV.tuanTrietSao = tuanTrietSao;
  TV.ghiChuCung = ghiChuCung;
})(window.TV);
