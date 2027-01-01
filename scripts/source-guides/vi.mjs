export default {
  common: {
    heading: "Cách nghe truyện theo từng trang",
    screenshot: (n) => `Watt Audio đang đọc truyện từ ${n} theo từng chương, có chỉnh tốc độ và hẹn giờ ngủ.`,
    phone: () => ({
      h: "Cách miễn phí có sẵn trong điện thoại",
      p: [
        "Trên iPhone, vào Cài đặt → Trợ năng → Nội dung được đọc → bật Đọc màn hình, rồi vuốt hai ngón từ trên xuống khi đang mở chương. Trên Android, bật Chọn để nói trong phần Hỗ trợ tiếp cận rồi chạm vào đoạn chữ.",
        "Cách này hợp để nghe thử một chương ngắn. Nghe truyện dài thì mệt hơn: máy đọc luôn cả menu, bình luận, và hết chương bạn phải tự mở chương sau."
      ]
    }),
    watt: (n) => ({
      h: `Nghe truyện ${n} bằng Watt Audio`,
      p: ["Dán link truyện vào, Watt Audio đọc lần lượt từng chương cho bạn. Khóa màn hình, bỏ máy vào túi vẫn nghe tiếp."],
      ul: [
        "Hết chương tự sang chương sau.",
        "Nhớ chỗ đang nghe dở của từng truyện.",
        "Chỉnh được tốc độ và hẹn giờ ngủ.",
        "Truyện từ nhiều trang nằm chung một kệ, khỏi phải nhớ đang đọc ở đâu."
      ]
    }),
    steps: (n) => [
      `Mở truyện trên ${n} và copy link trang truyện.`,
      "Mở Watt Audio trên Android hoặc iPhone rồi dán link vào.",
      "Chọn giọng đọc đúng ngôn ngữ của truyện và nghe thử chương đầu.",
      "Chỉnh tốc độ, khóa màn hình và để app tự sang chương."
    ],
    tips: ["Nghe thử một chương trước khi chọn giọng. Giọng hợp truyện hài chưa chắc hợp truyện ngược."],
    faq: (n) => [
      ["Watt Audio có miễn phí không?", "Có. App tải miễn phí, không giới hạn số chương hay thời gian nghe. Gói Watt Audio Plus là tùy chọn, thêm giọng đọc, nhạc nền và tải về nghe offline."],
      [`Watt Audio có phải app của ${n} không?`, `Không. Watt Audio là app độc lập, không liên kết với ${n}. Audio tạo ra để bạn tự nghe, không đăng lại.`]
    ]
  },
  pages: {
    "does-ao3-have-text-to-speech": {
      name: "AO3",
      title: "AO3 có text to speech không? Cách nghe fanfic trên AO3",
      description: "AO3 không có nút đọc thành tiếng và cũng không có app chính thức. Ba cách nghe fic AO3 trên iPhone và Android, kể cả fic khóa.",
      lead: "Không, AO3 không có text to speech. Archive of Our Own là trang web để đọc và không có app chính thức. Nhưng bạn vẫn nghe được gần như mọi fic, vì AO3 cho tải truyện về dưới dạng EPUB.",
      audience: "người đọc fanfic muốn nghe truyện trên AO3",
      keywords: ["AO3 có text to speech không", "nghe fic AO3", "AO3 audio", "nghe fanfic", "AO3 đọc thành tiếng", "podfic", "AO3 tiếng Việt"],
      answer: {
        h: "AO3 có truyện audio không?",
        p: [
          "AO3 không có tính năng audio, nhưng có podfic: bản thu âm do fan tự đọc. Bạn tìm tag Podfic cùng với fandom hoặc couple mình thích. Podfic phần lớn là tiếng Anh và chỉ một phần nhỏ fic có.",
          "Các fic còn lại, nhất là fic tiếng Việt, thì cần giọng đọc của điện thoại hoặc một app đọc truyện."
        ]
      },
      detail: {
        h: "Fic khóa, file EPUB và ghi chú của tác giả",
        p: [
          "Một số tác giả chỉ cho người có tài khoản AO3 đọc. Link fic khóa có thể không mở được ở app khác. Khi đó hãy đăng nhập AO3, bấm Download, chọn EPUB rồi mở file bằng Watt Audio.",
          "Khi dán link, app chỉ đọc phần truyện, bỏ qua tag, tóm tắt và ghi chú tác giả. Vì vậy nhớ xem tag và cảnh báo trên AO3 trước khi nghe."
        ]
      },
      tips: [
        "Fic tiếng Anh thì chọn giọng tiếng Anh. Giọng Việt đọc tiếng Anh sẽ rất khó nghe.",
        "Fic đang ra thì bấm Subscribe trên AO3 để nhận mail khi có chương mới."
      ],
      faq: [
        ["AO3 có app chính thức không?", "Không. AO3 chỉ có trang web. App nào mang tên AO3 đều do người khác làm."],
        ["Nghe cả series được không?", "Được. Bạn thêm từng fic trong series bằng link riêng rồi nghe theo thứ tự."]
      ]
    },
    "does-webnovel-have-text-to-speech": {
      name: "Webnovel",
      title: "Webnovel có text to speech không? Cách xử lý khi không nghe được",
      description: "App Webnovel có sẵn trình đọc audio nhưng hay lỗi. Các bước kiểm tra khi Webnovel không phát tiếng và cách khác để nghe chương.",
      lead: "Có, app Webnovel có trình đọc audio riêng. Nhưng nhiều người tìm cụm này vì nó đang lỗi: không có tiếng, báo lỗi mạng hoặc đọc vèo vèo hết chương. Bạn thử các bước dưới đây trước, rồi xem cách nghe khác.",
      audience: "người đọc Webnovel muốn nghe chương truyện",
      keywords: ["Webnovel có text to speech không", "Webnovel audio", "nghe truyện Webnovel", "Webnovel lỗi audio", "Webnovel không có tiếng", "nghe tiểu thuyết tiếng Anh"],
      answer: {
        h: "Webnovel không phát audio: kiểm tra gì trước?",
        p: ["Thử lần lượt theo thứ tự này."],
        ul: [
          "Mạng: đổi giữa Wi-Fi và 4G nếu app báo lỗi kết nối.",
          "Phiên bản: cập nhật app, tắt hẳn rồi mở lại.",
          "Giọng và tốc độ: nếu app đọc quá nhanh hoặc nhảy đoạn, đưa tốc độ về mức thường và đổi giọng khác.",
          "Chương truyện: chương chưa mở khóa thì không đọc được."
        ]
      },
      detail: {
        h: "Chương khóa và xu",
        p: [
          "Nhiều truyện trên Webnovel miễn phí phần đầu rồi khóa phần sau. Watt Audio đọc những chương đang mở và cho bạn thấy phần miễn phí dừng ở đâu. App không mở khóa chương trả phí.",
          "Nếu bạn chỉ đọc trên Webnovel và audio của họ chạy tốt thì cứ dùng. App riêng có ích khi bạn theo truyện ở nhiều trang, hoặc audio của Webnovel cứ lỗi hoài."
        ]
      },
      tips: [
        "Phần lớn truyện trên Webnovel là tiếng Anh, nên hãy chọn giọng tiếng Anh.",
        "Xem trước chương nào bắt đầu khóa để khỏi đứt giữa chừng khi đi đường."
      ],
      faq: [
        ["Webnovel có sách nói không?", "App Webnovel đọc bằng giọng máy. Đó không phải sách nói do người thật thu âm."],
        ["Webnovel và Webnovel.vn có phải là một không?", "Không. Webnovel.com là trang quốc tế, Webnovel.vn là một trang truyện tiếng Việt khác. Watt Audio nhận link của cả hai."]
      ]
    },
    "does-royal-road-have-text-to-speech": {
      name: "Royal Road",
      title: "Royal Road có text to speech không? Cách nghe truyện LitRPG",
      description: "App Royal Road có menu Audio để nghe chương. Cách dùng, sách nói chính thức tìm ở đâu, và mẹo nghe truyện LitRPG tiếng Anh.",
      lead: "Có, app Royal Road trên điện thoại đọc được chương qua menu Audio. Royal Road không bán sách nói, nhưng vài bộ nổi tiếng đã có bản sách nói ở nơi khác. Đây là cách chọn cho hợp.",
      audience: "người đọc truyện tiếng Anh trên Royal Road",
      keywords: ["Royal Road có text to speech không", "Royal Road audio", "nghe truyện Royal Road", "nghe truyện LitRPG", "truyện tiếng Anh audio", "luyện nghe tiếng Anh bằng truyện"],
      answer: {
        h: "App Royal Road nghe được gì?",
        p: [
          "Mở một chương trong app rồi vào menu Audio. Ở đó còn có mục Pronunciations để bạn chỉnh cách đọc tên nhân vật, rất tiện với truyện fantasy.",
          "Tải chương về đọc offline thuộc gói Royal Road Premium. Nếu bạn đọc bằng trình duyệt thì dùng tính năng đọc của điện thoại hoặc trình duyệt."
        ]
      },
      detail: {
        h: "Bảng chỉ số, truyện bị gỡ chương và sách nói",
        p: [
          "LitRPG nghe khó hơn đọc. Bảng chỉ số lướt mắt hai giây thì nghe mất cả phút. Truyện có thông báo hệ thống ngắn hợp để nghe hơn truyện chương nào cũng in nguyên bảng nhân vật.",
          "Nếu các chương đầu biến mất, thường là tác giả đã gỡ để bán trên Kindle hoặc làm sách nói. Lúc đó tìm tên truyện trên Audible, giọng người đọc chuyên nghiệp sẽ hay hơn giọng máy."
        ]
      },
      tips: [
        "Dùng truyện để luyện nghe tiếng Anh thì bắt đầu ở 0.9x, đọc chương trên màn hình trước rồi nghe lại.",
        "Gặp bảng chỉ số thì tua qua, cần số liệu thì xem lại sau."
      ],
      faq: [
        ["Royal Road có truyện tiếng Việt không?", "Royal Road là trang truyện tiếng Anh. Muốn nghe truyện tiếng Việt, bạn dùng các trang như TruyenFull hay Wattpad."],
        ["App Royal Road đã nghe được, cần gì Watt Audio?", "Nếu app của họ đủ dùng thì cứ dùng. Watt Audio tiện khi bạn theo cả truyện Việt lẫn truyện Anh và muốn nghe ở một chỗ."]
      ]
    },
    "does-fanfiction-net-have-text-to-speech": {
      name: "FanFiction.net",
      title: "FanFiction.net có đọc thành tiếng không? App và web khác nhau thế nào",
      description: "App FanFiction.net có text to speech, còn bản web thì khó nghe hơn. Cách nghe truyện FFN trên điện thoại và cách xử lý khi app không có tiếng.",
      lead: "Có, nhưng là ở trong app. App chính thức của FanFiction.net có ghi text to speech trong danh sách tính năng. Đọc trên web thì khác, và phần lớn mọi người kẹt ở đó.",
      audience: "người đọc FanFiction.net muốn nghe truyện",
      keywords: ["FanFiction.net có text to speech không", "nghe truyện FanFiction.net", "FFN audio", "FanFiction.net đọc thành tiếng", "nghe fanfic tiếng Anh", "fanfic audio"],
      answer: {
        h: "Nghe trên app hay trên web?",
        p: [
          "Trong app chính thức, mở truyện rồi bật text to speech ở màn hình đọc. Nếu audio giật hoặc tắt, hãy cập nhật app, mở lại, và kiểm tra máy đã có giọng đọc cho ngôn ngữ của truyện chưa.",
          "Trên web, việc bôi đen và copy chữ bị hạn chế, nên các công cụ bắt dán văn bản sẽ rất bất tiện. Dùng công cụ nhận link truyện thì nhanh hơn."
        ]
      },
      detail: {
        h: "Fic cũ và fic rất dài",
        p: [
          "FanFiction.net có từ năm 1998, nhiều fic kinh điển chỉ có ở đây. Chúng thường rất dài, nên quan trọng nhất là app phải nhớ bạn đang nghe tới đâu.",
          "Một số tác giả sau này chuyển sang AO3 và sửa lại truyện ở đó. Nếu fic bị bỏ dở, thử tìm đúng tên truyện trên AO3."
        ]
      },
      tips: [
        "Fic cũ hay mở đầu chương bằng phần trả lời bình luận. Tua qua một chút là vào truyện.",
        "Copy link của truyện, không phải link danh sách fandom hay trang tìm kiếm."
      ],
      faq: [
        ["Có tải truyện FanFiction.net thành MP3 được không?", "Watt Audio không phải công cụ tải MP3. App đọc chương ngay trong app để bạn tự nghe."],
        ["Nghe được fic tiếng Việt không?", "Được. Chọn giọng đọc tiếng Việt cho fic tiếng Việt."]
      ]
    },
    "nghe-truyen-truyenfull": {
      name: "TruyenFull",
      title: "TruyenFull có nghe audio được không? Cách nghe truyện TruyenFull",
      description: "TruyenFull là trang để đọc, không có nút nghe trong chương. Cách nghe truyện TruyenFull bằng giọng Việt trên điện thoại, tắt màn hình vẫn nghe.",
      lead: "TruyenFull có rất nhiều truyện đã hoàn thành, nhưng trang chương chỉ có chữ, không có nút nghe. Muốn vừa nấu cơm, chạy xe vừa theo truyện thì bạn cần một giọng đọc. Dưới đây là hai cách làm được ngay.",
      audience: "người đọc truyện full trên TruyenFull",
      keywords: ["nghe truyện TruyenFull", "TruyenFull audio", "TruyenFull có nghe được không", "app nghe truyện chữ", "truyện full audio", "nghe truyện ngôn tình", "nghe truyện tiên hiệp"],
      answer: {
        h: "Vì sao tìm \"truyện full audio\" trên YouTube hay bị thiếu?",
        p: [
          "Các kênh đọc truyện thường gộp chương, cắt bớt, đổi tên truyện hoặc dừng giữa chừng. Truyện vài trăm chương rất khó tìm được bản đủ.",
          "Nghe trực tiếp từ trang truyện thì khác: trang có chương nào bạn nghe được chương đó, đúng thứ tự, bắt đầu từ chương mình đang đọc dở."
        ]
      },
      detail: {
        h: "TruyenFull đổi tên miền thì sao?",
        p: [
          "TruyenFull từng đổi đuôi tên miền nhiều lần. Nếu link cũ không mở được, hãy tìm lại truyện trên tên miền đang hoạt động rồi dán link mới. Watt Audio nhận diện theo tên trang nên đổi đuôi vẫn dùng được.",
          "Cũng nên cẩn thận với trang giả có tên gần giống. Trang nào bắt cài thêm phần mềm hay đăng nhập lạ thì thoát ra."
        ]
      },
      tips: [
        "Truyện trên 1.000 chương nghe ở 1.25x đến 1.5x sẽ đỡ lê thê.",
        "Copy link trang giới thiệu truyện thay vì link một chương để lấy đủ danh sách chương."
      ],
      faq: [
        ["TruyenFull có app chính thức không?", "Trên kho ứng dụng có nhiều app dùng tên gần giống. Hãy xem kỹ tên nhà phát triển trước khi tải."],
        ["Bắt đầu nghe từ giữa truyện được không?", "Được. Bạn chọn đúng chương đang đọc dở rồi nghe tiếp từ đó."]
      ]
    },
    "nghe-truyen-metruyenchu": {
      name: "MeTruyenChu",
      title: "Cách nghe truyện MeTruyenChu bằng giọng đọc tiếng Việt",
      description: "Trang MeTruyenChu không có nút nghe trong chương. Cách chuyển truyện tiên hiệp, huyền huyễn trên MeTruyenChu thành audio để nghe khi rảnh tay.",
      lead: "MeTruyenChu được dân đọc tiên hiệp, huyền huyễn và đô thị dùng nhiều. Trang chương chỉ có chữ, nên muốn nghe thì phải nhờ giọng đọc của điện thoại hoặc app. Truyện loại này thường cả nghìn chương, nghe sẽ nhẹ mắt hơn nhiều.",
      audience: "người đọc truyện chữ dài kỳ trên MeTruyenChu",
      keywords: ["nghe truyện MeTruyenChu", "MeTruyenChu audio", "mê truyện chữ audio", "app nghe truyện chữ", "nghe truyện tiên hiệp", "nghe truyện huyền huyễn", "nghe truyện convert"],
      answer: {
        h: "Nhiều trang cùng tên, chọn đúng trang",
        p: [
          "Có nhiều trang và app mang tên Mê Truyện Chữ hoặc gần giống vậy. Chúng không phải lúc nào cũng cùng một chủ, số chương cũng có thể khác nhau.",
          "Trước khi nghe, xem trang bạn mở có đủ chương và đúng bản dịch mình đang đọc không. Watt Audio đọc link từ metruyenchu.com.vn."
        ]
      },
      detail: {
        h: "Nghe truyện tu luyện sao cho đỡ rối",
        p: [
          "Truyện tiên hiệp có nhiều tên người, tông môn và cảnh giới Hán Việt. Mười chương đầu nên vừa nghe vừa nhìn chữ, quen tên rồi thì tắt màn hình nghe sẽ dễ theo.",
          "Đoạn đánh nhau dài có thể tăng tốc, đoạn đấu trí hoặc giải thích thế giới thì giảm lại."
        ]
      },
      tips: [
        "Nghe truyện trước khi ngủ nhớ đặt hẹn giờ, không thì sáng dậy truyện đã chạy thêm 30 chương.",
        "Truyện đang ra thì để dồn khoảng chục chương rồi nghe một lượt."
      ],
      faq: [
        ["Giọng đọc có đọc đúng tên Hán Việt không?", "Phần lớn là đúng vì tên đã viết bằng tiếng Việt. Tên viết kiểu pinyin hoặc tiếng Anh có thể nghe lạ."],
        ["Chương khóa có nghe được không?", "Không. App chỉ đọc chương bạn mở đọc được bình thường."]
      ]
    },
    "nghe-truyen-sangtacviet": {
      name: "SangTacViet",
      title: "Nghe truyện trên SangTacViet: nút Nghe sách và cách nghe khi tắt màn hình",
      description: "SangTacViet có nút Nghe sách ngay trên web. Khi nào nên dùng nút này, khi nào nên dùng app để nghe truyện convert lúc khóa màn hình.",
      lead: "SangTacViet có sẵn nút Nghe sách, nên bạn không cần cài gì để nghe thử. Chỗ bất tiện là nó chạy trong trình duyệt: khóa máy hoặc chuyển app thì dễ bị ngắt. Bài này chỉ cách dùng từng kiểu cho đúng lúc.",
      audience: "người đọc truyện convert trên Sáng Tác Việt",
      keywords: ["SangTacViet nghe sách", "Sáng Tác Việt nghe truyện", "app nghe truyện convert", "nghe truyện convert", "SangTacViet audio", "STV nghe truyện"],
      answer: {
        h: "Nút Nghe sách của SangTacViet",
        p: [
          "Mở truyện và bấm Nghe sách. Nếu không có tiếng, hãy chạm vào trang một lần rồi bấm lại, thử trình duyệt khác, và kiểm tra điện thoại đã cài giọng đọc tiếng Việt chưa.",
          "Ngồi máy tính hoặc để màn hình sáng thì nút này là đủ."
        ]
      },
      detail: {
        h: "Nghe truyện convert cho dễ hiểu",
        p: [
          "Bản convert giữ trật tự câu tiếng Trung nên nghe khó hơn bản dịch. Nếu mới nghe convert, hãy để tốc độ 1x và chọn truyện bạn đã biết cốt truyện.",
          "Cùng một truyện có thể có nhiều nguồn. Chọn nguồn đủ chương và ít lỗi chữ trước khi thêm vào app, vì lỗi trên trang sẽ được đọc y nguyên."
        ]
      },
      tips: [
        "Copy link trang truyện, không phải link của một chương.",
        "Nghe một chương thấy quá khó theo thì tìm bản dịch của truyện đó ở trang khác."
      ],
      faq: [
        ["Khóa màn hình SangTacViet có đọc tiếp không?", "Tùy máy và trình duyệt, nhiều máy sẽ ngắt. Với Watt Audio, truyện vẫn phát khi khóa màn hình."],
        ["Nghe convert có cần giọng tiếng Trung không?", "Không. Bản convert đã là chữ Việt nên dùng giọng tiếng Việt."]
      ]
    },
    "nghe-truyen-wikidich": {
      name: "Wikidich",
      title: "Cách nghe truyện Wikidich (Wikicv) trên điện thoại",
      description: "Wikidich, nay là Wikicv, là kho truyện convert để đọc. Cách nghe truyện Wikidich bằng giọng Việt, tự sang chương và tắt màn hình vẫn nghe.",
      lead: "Wikidich là kho truyện convert rất lớn, nhất là ngôn tình và đam mỹ. Trang hiện dùng tên miền wikicv. Ai đọc quen convert đều biết cảm giác mỏi mắt sau vài chục chương, nên chuyển sang nghe là hợp lý.",
      audience: "người đọc truyện convert trên Wikidich",
      keywords: ["nghe truyện Wikidich", "Wikidich audio", "Wikicv nghe truyện", "app nghe truyện convert", "nghe truyện đam mỹ", "nghe truyện ngôn tình convert"],
      answer: {
        h: "Wikidich có nghe được không?",
        p: [
          "Trang này làm ra để đọc và dịch truyện. Bạn có thể nghe bằng giọng đọc của điện thoại, hoặc dán link truyện vào một app đọc theo chương.",
          "Link cũ của Wikidich có thể không còn mở được. Nếu vậy, tìm lại tên truyện trên wikicv.org và dùng link mới."
        ]
      },
      detail: {
        h: "Chọn truyện nào để nghe?",
        p: [
          "Mỗi truyện convert có chất lượng khác nhau tùy người làm. Truyện đã được chỉnh tên nhân vật và xưng hô sẽ dễ nghe hơn hẳn. Đọc lướt chương đầu là biết ngay.",
          "Truyện nhiều hội thoại hợp để nghe. Truyện tả cảnh dày đặc hoặc nhiều thơ cổ thì nên đọc bằng mắt."
        ]
      },
      tips: [
        "Truyện có nhiều nhân vật tên giống nhau thì xem phần giới thiệu trước khi nghe.",
        "Gặp đoạn tối nghĩa, cứ nghe tiếp vài câu. Ngữ cảnh thường tự rõ."
      ],
      faq: [
        ["Wikidich và Wikicv là một à?", "Wikicv là tên miền hiện tại của kho truyện mà nhiều người vẫn gọi là Wikidich."],
        ["Có nghe được truyện đam mỹ không?", "Được, app đọc mọi thể loại. Bạn chỉ cần mở được truyện đó trên trang."]
      ]
    },
    "nghe-truyen-xtruyen": {
      name: "XTruyen",
      title: "XTruyen có nghe audio không? So sánh nghe trên web và trong app",
      description: "XTruyen có sẵn trình đọc giọng AI và một số truyện MP3. Khi nào nghe trên XTruyen là đủ, khi nào nên gom truyện về một app để nghe.",
      lead: "Có. XTruyen có trình đọc bằng giọng AI và một kho truyện audio, nghe miễn phí ngay trên web. Nếu bạn chỉ đọc ở đây thì như vậy có khi đã đủ. Bài này dành cho lúc bạn theo truyện ở nhiều trang cùng lúc.",
      audience: "người đọc và nghe truyện trên XTruyen",
      keywords: ["XTruyen audio", "XTruyen nghe truyện", "XTruyện", "nghe truyện chữ miễn phí", "truyện full audio", "app nghe truyện chữ"],
      answer: {
        h: "Nghe thẳng trên XTruyen",
        p: [
          "Mở truyện rồi dùng trình đọc có sẵn của trang. Trang cũng có app Android riêng, tải bằng file APK từ web. Cài APK ngoài Google Play thì bạn tự cân nhắc và chỉ tải từ đúng trang chính.",
          "Truyện nào đã có bản MP3 người thật đọc thì nên nghe bản đó trước."
        ]
      },
      detail: {
        h: "Khi nào nên dùng thêm Watt Audio?",
        p: [
          "Khi bạn đang theo một truyện ở XTruyen, một truyện ở Wattpad và một file EPUB tải sẵn. Mỗi nơi nghe một kiểu thì rất dễ quên đang tới chương nào.",
          "Gom về một kệ thì mở app lên là thấy từng truyện dừng ở đâu, bấm là nghe tiếp."
        ]
      },
      tips: [
        "Nghe thử cùng một chương ở cả hai nơi rồi chọn giọng bạn thấy dễ chịu hơn.",
        "iPhone không cài được file APK. Dùng web hoặc một app trên App Store."
      ],
      faq: [
        ["Nghe trên XTruyen có mất tiền không?", "Trang ghi là đọc và nghe miễn phí."],
        ["Truyện trên XTruyen có đủ chương không?", "Tùy truyện. Xem số chương ở trang giới thiệu trước khi bắt đầu nghe."]
      ]
    },
    "nghe-truyen-docln": {
      name: "Docln",
      title: "Nghe light novel trên Docln (Cổng Light Novel) bằng text to speech",
      description: "Docln có bảng Text-to-Speech trong trang đọc. Cách bật, cách chọn giọng, và cách nghe light novel khi khóa màn hình điện thoại.",
      lead: "Docln, hay Cổng Light Novel (Hako), có sẵn phần Text-to-Speech trong trang đọc chương. Nhiều người dùng lâu năm vẫn không biết. Bạn có thể bật nó ngay, hoặc dùng app nếu muốn nghe lúc khóa máy.",
      audience: "người đọc light novel trên Docln",
      keywords: ["Docln text to speech", "nghe light novel", "Hako nghe truyện", "Cổng Light Novel audio", "light novel tiếng Việt audio", "nghe truyện Docln"],
      answer: {
        h: "Bật Text-to-Speech trên Docln",
        p: [
          "Mở một chương, mở bảng công cụ của trang đọc rồi chọn phần Text-to-Speech. Ở đó bạn chọn được giọng và chỉnh tốc độ.",
          "Giọng lấy từ máy của bạn. Nếu không thấy giọng tiếng Việt, hãy cài thêm trong phần cài đặt giọng nói của điện thoại."
        ]
      },
      detail: {
        h: "Light novel có gì khác khi nghe?",
        p: [
          "Light novel có nhiều hội thoại và độc thoại nội tâm nên nghe khá cuốn. Phần khó là tranh minh họa và chú thích của người dịch: giọng đọc không tả được tranh.",
          "Chương có nhiều tranh thì mở màn hình xem sau khi nghe xong, nhất là tranh màu ở đầu tập."
        ]
      },
      tips: [
        "Tên Nhật đôi khi bị đọc lạ. Thử đổi giọng, mỗi giọng đọc tên một kiểu.",
        "Nếu bộ truyện đã có bản quyền tại Việt Nam, mua sách ủng hộ rồi nghe bản mình có."
      ],
      faq: [
        ["Docln, Hako và Cổng Light Novel là một à?", "Người đọc dùng cả ba tên cho cùng cộng đồng light novel này. Tên miền có thể thay đổi theo thời gian."],
        ["Nghe được khi khóa màn hình không?", "Trên web thì tùy máy. Với Watt Audio, truyện vẫn phát khi khóa màn hình."]
      ]
    },
    "nghe-truyen-truyenc": {
      name: "TruyenC",
      title: "TruyenC có truyện audio không? Cách nghe cả truyện chưa có bản đọc",
      description: "TruyenC có mục truyện audio và truyện ma, nhưng nhiều truyện chỉ có chữ. Cách nghe cả những truyện TruyenC chưa có bản thu.",
      lead: "Có. TruyenC có truyện audio và truyện đêm khuya bên cạnh truyện chữ. Nhưng bộ bạn đang đọc chưa chắc đã có bản thu. Với những truyện chỉ có chữ, bạn vẫn có thể cho máy đọc.",
      audience: "người nghe truyện ma, truyện ngắn và đọc truyện chữ trên TruyenC",
      keywords: ["TruyenC audio", "nghe truyện TruyenC", "nghe truyện ma", "nghe truyện đêm khuya", "truyện audio", "app nghe truyện chữ"],
      answer: {
        h: "Nên nghe bản thu hay giọng máy?",
        p: [
          "Truyện ma có người kể thật thì nên nghe bản thu. Cách ngắt nghỉ và hạ giọng của người kể tạo không khí mà giọng máy khó làm được.",
          "Truyện dài nhiều chương, truyện teen hoặc ngôn tình chưa ai thu thì giọng máy là cách nhanh nhất để nghe trọn bộ."
        ]
      },
      detail: {
        h: "Nghe truyện ban đêm",
        p: [
          "Giảm tốc độ xuống khoảng 0.9x, chọn giọng trầm và đặt hẹn giờ 20 đến 30 phút. Nếu ngủ quên, hôm sau app vẫn nhớ bạn dừng ở đâu.",
          "Truyện ngắn một chương rất hợp để nghe trước khi ngủ vì không phải chờ phần sau."
        ]
      },
      tips: [
        "Dùng loa nhỏ hoặc một bên tai nghe để dễ ngủ hơn.",
        "Link của mục audio là file thu sẵn. Muốn máy đọc thì dùng link của truyện chữ."
      ],
      faq: [
        ["Có nghe được truyện ma Nguyễn Ngọc Ngạn bằng Watt Audio không?", "Bản do người kể thu âm thì nghe trên nơi phát hành. Watt Audio chỉ đọc truyện chữ."],
        ["Có nhạc nền khi nghe không?", "Có một bản nhạc nền miễn phí. Gói Plus có thêm nhiều bản khác."]
      ]
    }
  }
};
