// Bài viết "Góc ánh sáng": kiến thức chọn đèn, viết cho khách tự tham khảo và để Google tìm thấy web.
// Mỗi đoạn là [kiểu, nội dung]: "p" đoạn văn, "h2" tiêu đề nhỏ, "ul" danh sách, "tip" ô ghi nhớ,
// "links" danh sách link tới trang sản phẩm trên web.
// Muốn thêm bài: chép một khối { ... } bên dưới, đổi slug (đường dẫn, không dấu), tiêu đề, ngày và nội dung.

export const ARTICLES = [
  {
    slug: "chon-kich-thuoc-den-chum-phong-khach",
    title: "Chọn kích thước đèn chùm cho phòng khách: tính từ diện tích và chiều cao trần",
    short: "Cách tính đường kính đèn chùm theo diện tích phòng, chiều cao thân đèn theo trần và khoảng cách an toàn tới sàn.",
    date: "2026-12-20",
    cover: "/products/den-chum-pha-le-tpl8882t800.jpg",
    body: [
      ["p", "Đèn chùm là món đồ khó đổi nhất trong phòng khách. Đã khoan trần, đi dây, treo lên rồi mới thấy đèn to quá hoặc nhỏ quá thì sửa rất tốn công. Phần lớn trường hợp chọn sai đều do nhìn ảnh mẫu mà không đo phòng. Có ba con số anh/chị nên có trước khi chọn: chiều dài, chiều rộng phòng và chiều cao trần sau khi đóng trần thạch cao."],
      ["h2", "Đường kính đèn theo diện tích phòng"],
      ["p", "Cách tính đơn giản mà các đơn vị thiết kế hay dùng: cộng chiều dài và chiều rộng phòng (tính bằng mét), rồi nhân với 8 đến 10. Kết quả là đường kính đèn phù hợp, tính bằng xăng-ti-mét."],
      ["ul", [
        "Phòng 4 × 4 m: (4 + 4) × 8–10 = 64–80 cm, chọn đèn Ø600 đến Ø800.",
        "Phòng 5 × 4 m: 72–90 cm, chọn Ø800 là vừa.",
        "Phòng 6 × 5 m: 88–110 cm, chọn Ø900 đến Ø1000.",
        "Phòng khách liền bếp, dài trên 8 m: nên chia hai vùng, mỗi vùng một đèn, thay vì một đèn thật lớn ở giữa.",
      ]],
      ["p", "Nếu phòng có bộ sofa lớn hoặc bàn trà dài, có thể lấy thêm một mốc nữa: đường kính đèn khoảng một nửa đến hai phần ba chiều dài bàn trà. Hai cách tính cho kết quả gần nhau thì yên tâm chọn."],
      ["h2", "Chiều cao thân đèn theo chiều cao trần"],
      ["p", "Mép dưới của đèn chùm nên cách sàn ít nhất 2,1 m ở chỗ có người đi lại, để người cao không chạm đầu và đèn không chắn tầm nhìn khi đứng. Từ đó suy ra chiều cao thân đèn tối đa:"],
      ["ul", [
        "Trần 2,7 – 2,8 m: thân đèn không quá 60 cm. Nhà phố, căn hộ trần thấp nên chọn đèn chùm dáng áp trần hoặc đèn ốp trần pha lê.",
        "Trần 3 – 3,2 m: thân đèn 60 – 90 cm là đẹp.",
        "Trần từ 3,5 m trở lên: có thể dùng đèn nhiều tầng hoặc thả thêm xích để đèn không bị đẩy sát trần.",
      ]],
      ["tip", "Khi đo chiều cao trần, đo tới mặt trần thạch cao hoàn thiện, không đo tới sàn bê tông tầng trên. Hai số này có thể lệch nhau 20 – 40 cm."],
      ["h2", "Đèn chùm không thay được đèn chiếu sáng chung"],
      ["p", "Đèn chùm pha lê làm đẹp nhất khi nó là điểm nhấn, không phải nguồn sáng duy nhất. Nếu chỉ bật đèn chùm cho cả phòng 25 – 30 m², phòng sẽ sáng giữa, tối bốn góc. Nên có thêm đèn âm trần hoặc đèn hắt khe trần để chiếu sáng chung, và đèn rọi tranh hoặc đèn đứng cho góc đọc sách."],
      ["p", "Với đèn dùng bóng E14 rời, anh/chị chọn bóng cùng nhiệt độ màu và cùng công suất cho cả đèn, tránh tình trạng mỗi bóng một màu sau vài lần thay. Đèn chùm LED liền khối thì không phải thay bóng, nhưng nên hỏi rõ thời gian bảo hành phần LED và bộ nguồn."],
      ["h2", "Treo đèn nặng cần chuẩn bị gì"],
      ["p", "Đèn chùm pha lê cỡ Ø800 trở lên thường nặng từ 15 kg. Móc treo phải bắt vào trần bê tông bằng tắc kê sắt, không treo trên khung trần thạch cao. Nếu trần đã đóng xong, thợ cần mở một lỗ nhỏ để bắt móc rồi mới lắp đế đèn."],
      ["links", [
        { to: "/khong-gian/phong-khach", label: "Đèn cho phòng khách" },
        { to: "/den-trang-tri", label: "Đèn chùm, đèn chùm pha lê" },
        { to: "/mam-op-tran", label: "Đèn ốp trần cho trần thấp" },
      ]],
    ],
  },
  {
    slug: "nhiet-do-mau-anh-sang-3000k-4000k-6500k",
    title: "Ánh sáng vàng, trung tính hay trắng: chọn nhiệt độ màu 3000K, 4000K, 6500K cho từng phòng",
    short: "Mỗi nhiệt độ màu hợp với việc gì, vì sao phòng ngủ nên dùng ánh vàng, và chỉ số CRI cần để ý khi mua đèn LED.",
    date: "2026-12-20",
    cover: "/products/den-op-tran-ot1101.jpg",
    body: [
      ["p", "Trên hộp đèn LED thường ghi 3000K, 4000K hoặc 6500K. Đây là nhiệt độ màu, đo bằng độ Kelvin. Số càng thấp, ánh sáng càng ngả vàng; số càng cao, ánh sáng càng trắng xanh. Cùng một căn phòng, đổi nhiệt độ màu là cảm giác khác hẳn, nên chọn đúng ngay từ đầu sẽ đỡ phải thay đèn."],
      ["h2", "Ba mức thường gặp"],
      ["ul", [
        "2700 – 3000K (vàng ấm): giống ánh đèn sợi đốt. Hợp phòng ngủ, phòng khách buổi tối, bàn ăn. Đèn chùm pha lê bật ánh vàng sẽ lấp lánh và sang hơn.",
        "4000K (trung tính): trắng nhẹ, không gắt. Hợp bếp, phòng làm việc, phòng học, khu thay đồ, những chỗ cần nhìn đúng màu.",
        "6000 – 6500K (trắng): sáng rõ nhưng lạnh. Hợp kho, gara, nhà xưởng. Trong nhà ở, dùng ánh trắng cả buổi tối dễ thấy chói và khó ngủ.",
      ]],
      ["h2", "Đèn LED 3 chế độ màu dùng thế nào"],
      ["p", "Rất nhiều mẫu đèn ốp trần, đèn chùm LED hiện nay có 3 chế độ: vàng, trung tính và trắng. Thường anh/chị đổi màu bằng cách tắt rồi bật lại công tắc trong vòng vài giây, hoặc bằng điều khiển đi kèm. Kiểu đèn này hợp với phòng dùng nhiều mục đích, ví dụ phòng khách ban ngày tiếp khách, buổi tối xem phim."],
      ["tip", "Trong cùng một tầm nhìn, nên để các đèn cùng một nhiệt độ màu. Đèn trần trắng 6500K đặt cạnh đèn tường vàng 3000K làm căn phòng trông loang lổ, nhất là khi chụp ảnh."],
      ["h2", "CRI: con số ít người hỏi nhưng ảnh hưởng nhiều"],
      ["p", "CRI là chỉ số hoàn màu, cho biết dưới ánh đèn, màu đồ vật hiện ra gần với màu thật tới đâu. Thang đo tối đa là 100. Đèn LED dùng trong nhà nên có CRI từ 80 trở lên. Với bàn trang điểm, tủ quần áo, tường treo tranh hay quầy trưng bày, nên chọn CRI từ 90 để màu da, màu vải và màu tranh không bị xỉn."],
      ["h2", "Gợi ý nhanh theo phòng"],
      ["ul", [
        "Phòng khách: đèn chính 3 chế độ màu, đèn rọi tranh 3000K.",
        "Phòng ngủ: 2700 – 3000K, thêm đèn bàn hoặc đèn tường để không phải bật đèn trần lúc khuya.",
        "Bếp: 4000K cho khu nấu, 3000K cho đèn thả bàn ăn.",
        "Cầu thang, hành lang: 3000K, độ sáng vừa phải, có thể dùng đèn âm bậc.",
        "Sân vườn: 3000K cho đèn trụ, đèn cầu; đèn pha bảo vệ có thể dùng ánh trắng.",
      ]],
      ["links", [
        { to: "/mam-op-tran", label: "Đèn ốp trần LED 3 chế độ màu" },
        { to: "/khong-gian/phong-ngu", label: "Đèn cho phòng ngủ" },
        { to: "/khong-gian/cau-thang-hanh-lang", label: "Đèn cầu thang, hành lang" },
      ]],
    ],
  },
  {
    slug: "den-tha-ban-an-treo-cao-bao-nhieu",
    title: "Đèn thả bàn ăn: treo cao bao nhiêu, dùng một hay nhiều đèn",
    short: "Khoảng cách từ đèn tới mặt bàn, cách chọn số đèn theo bàn tròn và bàn chữ nhật, chao kín hay chao kính.",
    date: "2026-12-20",
    cover: "/products/den-tha-tcf50t280.jpg",
    body: [
      ["p", "Đèn thả bàn ăn treo cao quá thì ánh sáng loãng, ngồi ăn vẫn thấy bóng đèn chói mắt. Treo thấp quá thì vướng tầm nhìn người ngồi đối diện. Khoảng đẹp nằm trong một biên độ khá hẹp, nên anh/chị đo trước khi đi dây là tốt nhất."],
      ["h2", "Khoảng cách từ đèn tới mặt bàn"],
      ["ul", [
        "Bàn ăn: đáy đèn cách mặt bàn 70 – 85 cm.",
        "Quầy bar, đảo bếp: 75 – 90 cm, vì người đứng hoặc ngồi ghế cao.",
        "Trần trên 3 m: có thể treo cao hơn mức trên 5 – 10 cm, nhưng không nên quá 95 cm.",
      ]],
      ["p", "Phần lớn đèn thả có dây hoặc cáp chỉnh được độ dài. Khi mua, anh/chị hỏi chiều dài dây tối đa, nhất là nhà trần cao hoặc thông tầng, để không phải nối dây."],
      ["h2", "Một đèn hay nhiều đèn"],
      ["ul", [
        "Bàn tròn hoặc vuông dưới 1,2 m: một đèn Ø40 – Ø60 cm đặt chính giữa.",
        "Bàn chữ nhật 1,6 – 1,8 m: hai hoặc ba đèn nhỏ cách nhau 60 – 75 cm, hoặc một đèn thanh dài khoảng 1 – 1,2 m.",
        "Bàn dài trên 2 m: ba đèn trở lên, hoặc đèn thanh dài nhiều bóng.",
      ]],
      ["tip", "Cụm đèn nên ngắn hơn chiều dài bàn ít nhất 30 cm, tức mỗi đầu chừa khoảng 15 cm. Như vậy người ngồi đầu bàn không bị đèn treo ngay trên đầu."],
      ["h2", "Chao kín hay chao kính"],
      ["p", "Chao kín bằng kim loại hắt toàn bộ ánh sáng xuống mặt bàn, món ăn rõ, xung quanh dịu, hợp phong cách cafe, công nghiệp. Chao kính, chao pha lê hoặc đèn đồng nhiều chi tiết tỏa sáng ra cả phòng, làm phòng ăn ấm và sang hơn, nhưng nên có thêm đèn trần để đủ sáng."],
      ["p", "Bóng đèn cho bàn ăn nên chọn ánh vàng 2700 – 3000K. Ánh vàng làm món ăn trông ngon hơn và bữa tối bớt cảm giác như ngồi trong văn phòng."],
      ["links", [
        { to: "/khong-gian/bep-ban-an", label: "Đèn cho bếp, bàn ăn" },
        { to: "/den-tha", label: "Tất cả đèn thả" },
      ]],
    ],
  },
  {
    slug: "chon-quat-tran-den-theo-dien-tich-phong",
    title: "Chọn quạt trần đèn theo diện tích phòng và chiều cao trần",
    short: "Sải cánh phù hợp cho từng diện tích, khoảng cách an toàn tới sàn, khi nào nên dùng quạt sát trần, quạt giấu cánh và động cơ DC.",
    date: "2026-12-20",
    cover: "/products/qvifa-108.jpg",
    body: [
      ["p", "Quạt trần đèn vừa làm mát vừa thay được đèn chính giữa phòng, nên ngày càng nhiều nhà chọn thay cho máy lạnh ở phòng khách và phòng ngủ. Muốn quạt mát đều mà không ồn, cần chọn đúng sải cánh và đúng kiểu lắp theo chiều cao trần."],
      ["h2", "Sải cánh theo diện tích"],
      ["ul", [
        "Phòng dưới 10 m²: quạt mini 32 – 36 inch (khoảng 81 – 91 cm).",
        "Phòng 10 – 18 m²: 42 – 48 inch (107 – 122 cm).",
        "Phòng 18 – 30 m²: 52 inch (khoảng 132 cm).",
        "Phòng trên 30 m², phòng khách liền bếp, thông tầng: 56 inch trở lên, hoặc chia hai quạt.",
      ]],
      ["h2", "Khoảng cách tới sàn và tới trần"],
      ["p", "Mép cánh quạt nên cách sàn ít nhất 2,3 m. Cánh cách trần khoảng 25 – 30 cm thì quạt hút gió tốt nhất. Trần 2,6 – 2,7 m không đủ chỗ cho cần treo, nên chọn quạt sát trần. Trần trên 3 m thì dùng ty nối dài để cánh xuống gần người ngồi, gió mới tới."],
      ["tip", "Quạt trần phải treo vào móc bắt chặt trần bê tông. Không treo lên khung trần thạch cao, vì quạt rung liên tục nhiều năm sẽ làm lỏng khung."],
      ["h2", "Quạt giấu cánh, cánh gỗ hay cánh nhựa"],
      ["ul", [
        "Quạt giấu cánh: tắt quạt thì cánh thu vào, nhìn như đèn ốp trần, hợp phòng hiện đại, phòng ngủ. Gió nhẹ hơn quạt cánh dài cùng cỡ.",
        "Cánh gỗ: đẹp, ấm, hợp nội thất tân cổ điển, Indochine. Cần lau định kỳ và tránh chỗ ẩm.",
        "Cánh nhựa ABS: nhẹ, bền, ít cong vênh, dễ vệ sinh, có nhiều màu giả gỗ.",
      ]],
      ["h2", "Động cơ DC có đáng tiền không"],
      ["p", "Quạt dùng động cơ DC chạy êm hơn, nhiều cấp gió hơn và tốn ít điện hơn đáng kể so với động cơ AC thông thường, nhất là khi bật liên tục cả đêm. Đa số quạt DC có điều khiển từ xa, hẹn giờ và chế độ đảo chiều để đẩy hơi ấm xuống vào mùa lạnh."],
      ["p", "Nếu quạt có đèn, anh/chị nên hỏi đèn có 3 chế độ màu không, và bật tắt đèn riêng bằng công tắc tường được hay chỉ bằng điều khiển. Chi tiết này ảnh hưởng tới cách thợ đi dây."],
      ["links", [
        { to: "/quat-tran", label: "Quạt trần đèn QViFa" },
        { to: "/khong-gian/phong-ngu", label: "Quạt sát trần, quạt mini cho phòng ngủ" },
      ]],
    ],
  },
  {
    slug: "den-tha-thong-tang-chon-va-treo",
    title: "Đèn thông tầng: chọn kích thước và treo ở độ cao nào",
    short: "Cách chọn đường kính và chiều dài đèn cho khoảng thông tầng, vị trí đáy đèn, móc treo và việc thay bóng về sau.",
    date: "2026-12-20",
    cover: "/products/den-tha-thong-tang-tpl207.jpg",
    body: [
      ["p", "Khoảng thông tầng là chỗ đầu tiên khách nhìn thấy khi bước vào nhà, cũng là chỗ khó lắp đèn nhất. Trần cao 6 – 8 m, đèn to và nặng, lắp xong muốn chỉnh lại cũng phải dựng giàn giáo. Vì vậy nên tính kỹ từ lúc chọn mẫu."],
      ["h2", "Đường kính đèn"],
      ["p", "Vẫn dùng cách tính như phòng khách: cộng chiều dài và chiều rộng khoảng thông tầng (mét), nhân 8 – 10 ra đường kính đèn (cm). Khoảng thông tầng 4 × 4 m hợp đèn Ø700 – Ø800; 5 × 5 m hợp đèn Ø900 – Ø1000. Nếu cầu thang chạy vòng quanh, anh/chị chừa ít nhất 50 cm từ mép đèn tới tay vịn để không vướng khi lau dọn."],
      ["h2", "Chiều dài đèn và vị trí đáy đèn"],
      ["ul", [
        "Đáy đèn nên cách sàn tầng trệt ít nhất 2,5 m, cao hơn nữa nếu bên dưới là lối đi chính.",
        "Với nhà hai tầng, đáy đèn ngang hoặc thấp hơn sàn tầng hai một chút là đẹp: người đứng ở cả hai tầng đều nhìn thấy đèn trọn vẹn.",
        "Thân đèn chùm nhiều tầng thường dài khoảng một phần tư đến một phần ba chiều cao thông tầng. Đèn thả chuỗi pha lê dáng dài có thể dài 2 – 2,6 m.",
      ]],
      ["tip", "Trước khi đặt đèn, anh/chị có thể dán một vòng giấy đúng đường kính lên trần hoặc thả một sợi dây đúng chiều dài để hình dung. Việc này mất mười phút nhưng tránh được việc đặt nhầm cỡ."],
      ["h2", "Móc treo, tời và thay bóng"],
      ["p", "Đèn thông tầng thường nặng vài chục ký, móc treo phải bắt vào dầm hoặc sàn bê tông, có tính tải trọng. Với trần trên 6 m, nên cân nhắc lắp tời nâng hạ đèn để vệ sinh và thay bóng mà không cần giàn giáo."],
      ["p", "Nên ưu tiên đèn dùng bóng LED tuổi thọ cao, loại bóng phổ biến như GU10 hoặc E14 để dễ mua thay thế. Khi đặt hàng, hỏi rõ trọng lượng đèn, chiều dài dây, cáp treo tối đa và cách cân chỉnh độ cao sau khi lắp."],
      ["links", [
        { to: "/khong-gian/thong-tang", label: "Đèn cho thông tầng, sảnh" },
        { to: "/den-trang-tri", label: "Đèn chùm pha lê cỡ lớn" },
      ]],
    ],
  },
];

export const ARTICLE_SLUGS = ARTICLES.map(a => a.slug);
export const articlePath = slug => "/goc-anh-sang/" + slug;
export const fmtDate = iso => { const [y, m, d] = iso.split("-"); return d + "/" + m + "/" + y; };
