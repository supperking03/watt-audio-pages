import { journeyCopy, journeyCss, journeyPhone, journeyScript, journeySource, journeyTarget } from "./home-journey.mjs";
import { meetWattSection, wattCopy, wattCss, wattFigure } from "./home-watt.mjs";
import fs from "node:fs";
import path from "node:path";
import {
  guideOnlyLanguages,
  guideOnlyLabels,
  guideOnlyImageAlt,
  guideOnlyIndexKeywords,
  guideOnlySectionTitles,
  localizedGuideTopics
} from "./localized-guides/index.mjs";
import { sourceGuideHeadings, sourceGuideTopics } from "./source-guides/index.mjs";

const iosUrl = "https://apps.apple.com/vn/app/watt-audio-%C4%91%E1%BB%8Dc-truy%E1%BB%87n-audio/id6775724279";
const androidUrl = "https://play.google.com/store/apps/details?id=com.supperking03.wattpadaudio";
const downloadUrls = [iosUrl, androidUrl];
const siteUrl = "https://wattaudios.com";
// Languages that get their own /<lang>/ directory, homepage, guides index and sitemap entries.
// "en" and "vi" carry the hand-written evergreen guides; "hi", "id" and "ar" are story-title
// markets fed by the automated SEO bot.
const siteLanguages = ["en", "vi", "hi", "id", "ar"];
const storyOnlyLanguages = ["hi", "id", "ar"];
// Every language with a /<lang>/articles/ directory. The guide-only languages
// (scripts/localized-guides) have guides but no localized homepage yet.
const guideLanguages = [...siteLanguages, ...guideOnlyLanguages];
const lastModified = "2026-07-15";
const gaMeasurementId = "G-CPTTPW88BP";
const cssVersion = "20260715-mobile-app";
const publisher = {
  "@type": "Organization",
  name: "Watt Audio",
  url: siteUrl,
  logo: `${siteUrl}/assets/icons/icon-512.png`,
  sameAs: downloadUrls
};
const blogImage = {
  src: "/assets/blog/how-to-listen-to-wattpad-stories-watt-audio.webp",
  desktop: "/assets/blog/watt-audio-blog-hero-920.webp",
  mobile: "/assets/blog/watt-audio-blog-hero-640.webp",
  width: 1536,
  height: 1024,
  desktopWidth: 920,
  desktopHeight: 614,
  mobileWidth: 640,
  mobileHeight: 427
};
const appIcon = {
  src: "/assets/icons/app-icon-96.webp",
  width: 96,
  height: 96
};
const homeImages = {};
// Share images with Watt, one per homepage language (assets/blog/meet-watt-<lang>.jpg).
const wattShareImage = (lang, alt) => ({ src: `/assets/blog/meet-watt-${lang}.jpg`, width: 1600, height: 840, alt });
homeImages.en = wattShareImage("en", "Watt, the orange Watt Audio mascot in cream headphones, reading a book aloud");
homeImages.vi = wattShareImage("vi", "Bé Watt, linh vật màu cam đeo tai nghe của Watt Audio, đang đọc sách thành tiếng");
// Guide-only markets reuse the English artwork with localized alt text.
for (const lang of storyOnlyLanguages) {
  const alt = {
    hi: "क्रीम हेडफ़ोन पहने Watt Audio का नारंगी शुभंकर Watt किताब पढ़कर सुनाता हुआ",
    id: "Watt, maskot oranye Watt Audio dengan headphone krem, sedang membacakan buku",
    ar: "Watt، تميمة Watt Audio البرتقالية بسماعات كريمية، يقرأ كتابًا بصوت عالٍ"
  }[lang];
  homeImages[lang] = wattShareImage(lang, alt);
}
for (const lang of guideOnlyLanguages) {
  homeImages[lang] = { ...homeImages.en, alt: guideOnlyImageAlt[lang] };
}
const faviconTags = `<link rel="icon" href="/favicon.ico" sizes="any" />
<link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="/assets/icons/favicon-16x16.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />
<meta name="theme-color" content="#F74E05" />`;
const analyticsTags = `<script async src="https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '${gaMeasurementId}');
  document.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('a[href*="apps.apple.com"], a[href*="play.google.com/store/apps"]');
    if (!link || typeof gtag !== 'function') return;
    gtag('event', 'download_app_click', {
      event_category: 'engagement',
      event_label: link.href,
      page_location: window.location.href
    });
  });
</script>`;

function searchIntentTopic({
  slug,
  enTitle,
  enDescription,
  enAudience,
  enFocus,
  enScenario,
  viTitle,
  viDescription,
  viAudience,
  viFocus,
  viScenario
}) {
  return {
    slug,
    en: {
      title: enTitle,
      description: enDescription,
      audience: enAudience,
      focus: enFocus,
      scenario: enScenario,
      screenshot: `Watt Audio screen showing a chapter-based listening workflow for ${enFocus}.`,
      steps: [
        "Start from the original story page or a story source you already use, then copy the story or chapter link.",
        "Open Watt Audio and add the supported story link so the app can keep chapters together in one listening library.",
        "Generate audio for one chapter first, because a short test helps you check voice clarity, pacing, and chapter boundaries.",
        "Use playback controls such as speed, sleep timer, background listening, and chapter navigation instead of manually selecting text every time.",
        "Keep the workflow personal and respectful: use audio to continue stories you can access, not to redistribute files or bypass author rights."
      ],
      tips: [
        "Searches that mention free, MP3, download, or audiobooks often mean the reader wants convenience, offline replay, and less screen time.",
        "A story-focused app is usually better than a generic web reader when chapter order, updates, and listening progress matter.",
        "If you are comparing audiobook stores, TTS apps, and Wattpad-style readers, test one chapter in each workflow before choosing your daily setup."
      ],
      faq: [
        ["Can Watt Audio create official audiobooks?", "No. Watt Audio is a personal listening tool for supported story links, not an official audiobook publisher or store."],
        ["Can I use it instead of searching for MP3 downloads?", "Use it as a safer personal listening workflow. It is designed for chapter audio you generate for yourself, not for sharing unauthorized downloads."],
        ["Why make a separate page for this search?", "Readers use different phrases for the same need. Some search for Wattpad audio, others search for audio reader, free audiobooks, MP3, download, or text to speech."]
      ]
    },
    vi: {
      title: viTitle,
      description: viDescription,
      audience: viAudience,
      focus: viFocus,
      scenario: viScenario,
      screenshot: `Màn hình Watt Audio minh hoạ workflow nghe theo chương cho nhu cầu ${viFocus}.`,
      steps: [
        "Bắt đầu từ trang truyện gốc hoặc nguồn truyện bạn đang dùng, sau đó copy link truyện hoặc link chương.",
        "Mở Watt Audio và thêm link truyện được hỗ trợ để app giữ các chương trong một thư viện nghe gọn gàng.",
        "Tạo audio cho một chương trước, vì nghe thử ngắn giúp kiểm tra độ rõ của giọng, nhịp đọc và ranh giới chương.",
        "Dùng các điều khiển như tốc độ, hẹn giờ ngủ, phát nền và chuyển chương thay vì phải chọn văn bản thủ công mỗi lần.",
        "Giữ workflow cho nhu cầu cá nhân và tôn trọng tác giả: dùng audio để nghe tiếp nội dung bạn có quyền truy cập, không chia sẻ file trái phép."
      ],
      tips: [
        "Các tìm kiếm có chữ free, MP3, download hoặc audiobooks thường xuất phát từ nhu cầu tiện hơn, nghe lại offline và giảm thời gian nhìn màn hình.",
        "App tập trung vào truyện thường hợp hơn trình đọc web chung khi thứ tự chương, cập nhật và tiến độ nghe là phần quan trọng.",
        "Nếu bạn đang so sánh kho audiobook, app TTS và trình nghe kiểu Wattpad, hãy thử một chương trong từng workflow trước khi chọn cách dùng hằng ngày."
      ],
      faq: [
        ["Watt Audio có tạo audiobook chính thức không?", "Không. Watt Audio là công cụ nghe cá nhân cho link truyện được hỗ trợ, không phải nhà xuất bản hoặc kho bán audiobook chính thức."],
        ["Có dùng thay cho việc tìm MP3 download không?", "Hãy dùng như workflow nghe cá nhân an toàn hơn. App tập trung vào audio theo chương bạn tự tạo để nghe, không dùng để chia sẻ file không được phép."],
        ["Vì sao cần trang riêng cho cụm tìm kiếm này?", "Người đọc dùng nhiều cách gọi khác nhau cho cùng một nhu cầu: Wattpad audio, audio reader, audiobooks free, MP3, download hoặc text to speech."]
      ]
    }
  };
}

// Story-title page copy for the markets that do not carry the hand-written evergreen guides.
// Every field mirrors the shape produced by searchIntentTopic so the renderer stays language-agnostic.
const storyTitlePageBuilders = {
  hi: (title, motif) => ({
    title: `${title} ऑडियो में कैसे सुनें`,
    description: `${title} और इससे मिलती-जुलती ${motif} कहानियाँ ऑडियो में सुनने की गाइड, साथ में Watt Audio का चैप्टर-वाइज़ वर्कफ़्लो।`,
    audience: `उन पाठकों के लिए जो ${title}, हिंदी वेब स्टोरी ऑडियो, Wattpad ऑडियो या इसी तरह की ${motif} कहानियाँ खोज रहे हैं`,
    focus: `${title} और इसी तरह की ${motif} कहानियाँ सुनना`,
    scenario: `लंबे चैप्टर पूरे करना, सफ़र में सुनना, आँखों को आराम देना और सोने से पहले कहानी सुनना`,
    screenshot: `Watt Audio की स्क्रीन, जिसमें ${title} जैसी कहानियों के लिए चैप्टर-वाइज़ लिसनिंग वर्कफ़्लो दिख रहा है।`,
    steps: [
      `जिस चैनल, साइट या ऐप का आप पहले से इस्तेमाल करते हैं, वहीं ${title} खोजें।`,
      "सपोर्टेड कहानी या चैप्टर का लिंक Watt Audio में डालें ताकि सुनने की प्रोग्रेस एक जगह रहे।",
      "पहले एक चैप्टर का ऑडियो बनाएँ, फिर स्पीड, स्लीप टाइमर और बैकग्राउंड प्लेबैक अपने हिसाब से सेट करें."
    ],
    tips: [
      `इस पेज को ${title} और इसी वाइब की ${motif} कहानियाँ खोजने की गाइड की तरह इस्तेमाल करें, यह कहानी का रीपोस्ट नहीं है।`,
      "लंबी वेब स्टोरी के लिए एक बार में कुछ ही चैप्टर तैयार करें, इससे लिसनिंग क्यू साफ़ रहती है।"
    ],
    faq: [
      [`क्या Watt Audio पर ${title} होस्ट की जाती है?`, "नहीं। Watt Audio सपोर्टेड कहानी लिंक के लिए एक निजी लिसनिंग वर्कफ़्लो है। यह गाइड सुनने का तरीका बताती है, कहानी डाउनलोड या दोबारा प्रकाशित नहीं करती।"],
      ["कहानी के नाम पर अलग पेज क्यों?", "बहुत से पाठक YouTube या किसी ऐप पर एक एपिसोड सुनने के बाद सीधे कहानी का नाम सर्च करते हैं और आगे सुनने का आसान तरीका ढूँढ़ते हैं।"]
    ]
  }),
  id: (title, motif) => ({
    title: `Cara Mendengarkan ${title} dalam Bentuk Audio`,
    description: `Panduan mendengarkan ${title} dan cerita ${motif} sejenis dalam bentuk audio per bab bersama Watt Audio.`,
    audience: `pembaca yang mencari ${title}, cerita Wattpad Indonesia, audio novel online, atau cerita ${motif} sejenis`,
    focus: `mendengarkan ${title} dan cerita ${motif} sejenis`,
    scenario: `mengejar bab yang panjang, mendengarkan saat perjalanan, mengistirahatkan mata, dan menyimak cerita sebelum tidur`,
    screenshot: `Layar Watt Audio yang menampilkan alur mendengarkan per bab untuk cerita seperti ${title}.`,
    steps: [
      `Cari ${title} di kanal, situs, atau aplikasi cerita yang memang sudah kamu pakai.`,
      "Salin tautan cerita atau bab yang didukung ke Watt Audio supaya progres mendengarmu tetap rapi.",
      "Buat audio satu bab dulu, lalu atur kecepatan, sleep timer, dan pemutaran latar sesuai kebiasaanmu."
    ],
    tips: [
      `Pakai halaman ini sebagai panduan menemukan ${title} dan cerita ${motif} dengan vibe serupa, bukan sebagai unggahan ulang isi ceritanya.`,
      "Untuk cerita bersambung yang panjang, siapkan beberapa bab saja sekali jalan agar antrean dengarmu tidak berantakan."
    ],
    faq: [
      [`Apakah Watt Audio menyimpan ${title}?`, "Tidak. Watt Audio adalah alur mendengarkan pribadi untuk tautan cerita yang didukung. Panduan ini membantu menata cara mendengar, bukan mengunduh atau menyebarkan isi cerita."],
      ["Kenapa dibuat halaman khusus judul cerita?", "Banyak pembaca menonton satu episode audio lebih dulu, lalu mencari judul ceritanya untuk menemukan cara melanjutkan yang lebih nyaman."]
    ]
  }),
  ar: (title, motif) => ({
    title: `كيف تستمع إلى ${title} كرواية صوتية`,
    description: `دليل للاستماع إلى ${title} والروايات المشابهة من نوع ${motif} على شكل فصول صوتية مع Watt Audio.`,
    audience: `القراء الذين يبحثون عن ${title} أو الروايات الصوتية العربية أو روايات Wattpad أو أعمال ${motif} مشابهة`,
    focus: `الاستماع إلى ${title} والروايات المشابهة من نوع ${motif}`,
    scenario: `متابعة الفصول الطويلة، والاستماع أثناء التنقل، وإراحة العينين، وسماع الرواية قبل النوم`,
    screenshot: `شاشة من Watt Audio تعرض طريقة الاستماع فصلاً بفصل لروايات مثل ${title}.`,
    steps: [
      `ابحث عن ${title} في القناة أو الموقع أو التطبيق الذي تستخدمه أصلاً.`,
      "انسخ رابط الرواية أو الفصل المدعوم إلى Watt Audio ليبقى تقدّمك في الاستماع منظّماً.",
      "أنشئ صوت فصل واحد أولاً، ثم اضبط السرعة ومؤقت النوم والتشغيل في الخلفية حسب عادتك."
    ],
    tips: [
      `استخدم هذه الصفحة كدليل لاكتشاف ${title} والروايات المشابهة من نوع ${motif}، لا كإعادة نشر لمحتوى الرواية.`,
      "مع الروايات الطويلة، جهّز بضعة فصول فقط في كل مرة حتى تبقى قائمة الاستماع مرتبة."
    ],
    faq: [
      [`هل يستضيف Watt Audio رواية ${title}؟`, "لا. Watt Audio هو أسلوب استماع شخصي لروابط الروايات المدعومة. هذا الدليل يساعدك على تنظيم الاستماع، ولا يحمّل محتوى الرواية أو يعيد نشره."],
      ["لماذا صفحة خاصة باسم الرواية؟", "كثير من القراء يسمعون حلقة صوتية واحدة ثم يبحثون باسم الرواية مباشرة عن طريقة أسهل لمتابعة الاستماع."]
    ]
  })
};

function storyTitleTopic({ slug, title, enMotif, viMotif, hiMotif, idMotif, arMotif, languages = ["en", "vi"] }) {
  const englishOnly = languages.length === 1 && languages[0] === "en";
  const enAudienceContext = englishOnly
    ? `readers who searched for ${title}, Wattpad-style stories, web fiction audio, read-aloud story apps, or similar ${enMotif} fiction`
    : `readers who searched for ${title}, Vietnamese audio stories, YouTube story audio, or similar ${enMotif} fiction`;
  const enScenarioContext = englishOnly
    ? `catching up on ${enMotif} chapters, long web fiction, Wattpad-style story searches, Royal Road-style webnovels, and personal listening sessions`
    : `catching up on ${enMotif} chapters, long Vietnamese story audio, similar YouTube audio story searches, and personal listening sessions`;
  const topic = searchIntentTopic({
    slug,
    enTitle: `${title}: Audio Story Listening Guide`,
    enDescription: `A listening guide for readers searching ${title} audio, similar ${enMotif} stories, and Watt Audio workflows.`,
    enAudience: enAudienceContext,
    enFocus: `listening to ${title} and similar ${enMotif} stories`,
    enScenario: enScenarioContext,
    viTitle: `Nghe audio ${title}`,
    viDescription: `Gợi ý nghe ${title}, tìm truyện ${viMotif} cùng vibe và dùng Watt Audio để nghe truyện theo chương.`,
    viAudience: `người đọc đang tìm ${title}, truyện audio YouTube, truyện full hoặc các truyện ${viMotif} tương tự`,
    viFocus: `nghe ${title} và các truyện ${viMotif} tương tự`,
    viScenario: `theo dõi chương truyện ${viMotif}, truyện audio Việt trên YouTube, truyện full dài và các buổi nghe cá nhân`
  });
  topic.languages = languages;
  topic.kind = "story-title";
  topic.en.steps = [
    `Search for ${title} on the original channel, story site, or source you already use.`,
    "Copy a supported story or chapter link into Watt Audio to keep listening progress organized.",
    "Generate one chapter first, then adjust speed, sleep timer, and background playback for personal listening."
  ];
  topic.en.tips = [
    `Use this page as a discovery guide for ${title} and similar ${enMotif} stories, not as a repost of the story itself.`,
    englishOnly
      ? "For long web fiction and webnovels, prepare only a few chapters at a time so the listening queue stays clean."
      : "For long Vietnamese audio stories, prepare only a few chapters at a time so the listening queue stays clean."
  ];
  topic.en.faq = [
    [`Does Watt Audio host ${title}?`, "No. Watt Audio is a personal listening workflow for supported story links. This guide helps readers organize listening, not download or redistribute story content."],
    ["Why target the exact story title?", "Readers often search by story name after seeing a YouTube audio episode, then look for a more comfortable way to continue listening."]
  ];
  topic.vi.steps = [
    `Tìm ${title} trên kênh, nền tảng hoặc nguồn truyện bạn đang dùng.`,
    "Copy link truyện hoặc link chương được hỗ trợ vào Watt Audio để giữ tiến độ nghe gọn hơn.",
    "Tạo thử một chương, rồi chỉnh tốc độ, hẹn giờ ngủ và phát nền theo thói quen nghe cá nhân."
  ];
  topic.vi.tips = [
    `Dùng page này như hướng dẫn discovery cho ${title} và truyện ${viMotif} cùng vibe, không phải nơi đăng lại nội dung truyện.`,
    "Với truyện audio Việt dài, chỉ nên chuẩn bị vài chương mỗi lần để thư viện nghe không bị rối."
  ];
  topic.vi.faq = [
    [`Watt Audio có lưu trữ ${title} không?`, "Không. Watt Audio là workflow nghe cá nhân cho link truyện được hỗ trợ. Bài này giúp người đọc tổ chức việc nghe, không tải lại hoặc phân phối nội dung truyện."],
    ["Vì sao dùng thẳng tên truyện làm keyword?", "Nhiều người xem một tập truyện audio trên YouTube rồi search đúng tên truyện để tìm cách nghe tiếp thuận tiện hơn."]
  ];
  const motifByLanguage = { hi: hiMotif, id: idMotif, ar: arMotif };
  for (const lang of storyOnlyLanguages) {
    if (!languages.includes(lang)) continue;
    topic[lang] = storyTitlePageBuilders[lang](title, motifByLanguage[lang] || enMotif);
  }
  topic.storyTitle = title;
  // Native-language genre hints, used for the story cover cards on the homepage.
  topic.motifs = { en: enMotif, vi: viMotif, hi: hiMotif, id: idMotif, ar: arMotif };
  if (!languages.includes("en")) delete topic.en;
  if (!languages.includes("vi")) delete topic.vi;
  return topic;
}

function accessIssueTopic({
  slug,
  enTitle,
  enDescription,
  enFocus,
  enScenario,
  viTitle,
  viDescription,
  viFocus,
  viScenario
}) {
  const topic = searchIntentTopic({
    slug,
    enTitle,
    enDescription,
    enAudience: "readers who cannot open Wattpad normally, see loading errors, or hear that Wattpad may need a VPN in their area",
    enFocus,
    enScenario,
    viTitle,
    viDescription,
    viAudience: "người đọc không vào Wattpad được, gặp lỗi tải trang hoặc nghe nói Wattpad phải dùng VPN mới vào được",
    viFocus,
    viScenario
  });
  topic.en.steps = [
    "Try mobile data, Wi-Fi, browser, and the official app to see whether the issue is device-specific or network-specific.",
    "Check status pages and recent community reports before assuming the service is blocked in your area.",
    "For supported links you can access, use Watt Audio to create personal chapter audio for later listening."
  ];
  topic.en.tips = [
    "Searches around blocked, VPN, DNS, and loading error usually mean the reader wants a diagnosis before choosing a workaround.",
    "Do not use access issues as a reason to copy or redistribute story content. Keep listening workflows personal."
  ];
  topic.en.faq = [
    ["Is Wattpad officially blocked in Vietnam?", "I could not verify a current official notice. Treat it as a connection issue first, then compare with other users on the same network."],
    ["Should I use a VPN for Wattpad?", "Only if it is legal for you and you trust the provider. VPNs can affect privacy, speed, and account security."],
    ["Can Watt Audio bypass a block?", "No. Watt Audio is not a bypass tool. It helps with personal listening for supported links you can access."]
  ];
  topic.vi.steps = [
    "Thử 4G/5G, Wi-Fi, trình duyệt và app chính thức để biết lỗi nằm ở thiết bị hay mạng.",
    "Xem trang trạng thái và báo lỗi gần đây trong cộng đồng trước khi kết luận dịch vụ bị chặn.",
    "Với link truyện bạn truy cập được và được hỗ trợ, dùng Watt Audio để tạo audio theo chương cho nhu cầu nghe cá nhân."
  ];
  topic.vi.tips = [
    "Các keyword như bị chặn, VPN, lỗi DNS và loading error thường đến từ nhu cầu chẩn đoán trước khi xử lý.",
    "Đừng dùng lỗi truy cập làm lý do copy hoặc chia sẻ nội dung truyện trái phép. Workflow nghe nên giữ cho mục đích cá nhân."
  ];
  topic.vi.faq = [
    ["Wattpad có chính thức bị chặn ở Việt Nam không?", "Mình chưa xác minh được thông báo chính thức hiện tại. Hãy xem đây là lỗi kết nối trước, rồi so sánh với người dùng cùng mạng."],
    ["Có nên dùng VPN để vào Wattpad không?", "Chỉ dùng VPN nếu hợp pháp với bạn và bạn tin nhà cung cấp. VPN có đánh đổi về quyền riêng tư, tốc độ và bảo mật."],
    ["Watt Audio có vượt chặn không?", "Không. Watt Audio không phải công cụ vượt chặn. App chỉ hỗ trợ nghe cá nhân với link truyện bạn truy cập được."]
  ];
  return topic;
}

const topics = [
  accessIssueTopic({
    slug: "wattpad-bi-chan-vpn",
    enTitle: "Wattpad Blocked or Needs VPN? What Readers Should Check",
    enDescription: "If Wattpad seems blocked or only opens with VPN, check DNS, ISP, app status, privacy risks, and safer listening workflows.",
    enFocus: "checking whether Wattpad is blocked or needs a VPN",
    enScenario: "troubleshooting Wattpad access, VPN rumors, DNS changes, app loading errors, and personal story listening when access is unstable",
    viTitle: "Wattpad bị chặn, phải dùng VPN? Cách kiểm tra an toàn",
    viDescription: "Nếu Wattpad bị chặn hoặc chỉ vào được bằng VPN, hãy kiểm tra DNS, ISP, trạng thái app, rủi ro riêng tư và cách nghe an toàn.",
    viFocus: "kiểm tra Wattpad bị chặn hoặc cần VPN",
    viScenario: "xử lý lỗi truy cập Wattpad, tin đồn phải dùng VPN, đổi DNS, lỗi tải app và nghe truyện cá nhân khi kết nối không ổn định"
  }),
  accessIssueTopic({
    slug: "wattpad-khong-vao-duoc",
    enTitle: "Wattpad Not Working or Not Opening: Troubleshooting Guide",
    enDescription: "Wattpad not working? Check app errors, browser loading, DNS, network issues, and ways to keep listening responsibly.",
    enFocus: "fixing Wattpad not working or not opening",
    enScenario: "testing mobile data, Wi-Fi, browser errors, app loading loops, DNS problems, and story audio habits during outages",
    viTitle: "Wattpad không vào được: cách kiểm tra và xử lý",
    viDescription: "Wattpad không vào được? Kiểm tra lỗi app, trình duyệt, DNS, mạng và cách tiếp tục nghe truyện có trách nhiệm.",
    viFocus: "xử lý Wattpad không vào được",
    viScenario: "thử 4G/5G, Wi-Fi, lỗi trình duyệt, app tải mãi, vấn đề DNS và thói quen nghe truyện khi dịch vụ chập chờn"
  }),
  accessIssueTopic({
    slug: "wattpad-loi-dns-khong-tai-duoc",
    enTitle: "Wattpad DNS Error or Loading Problem",
    enDescription: "A practical guide to Wattpad DNS errors, loading problems, network checks, privacy tradeoffs, and story audio backup habits.",
    enFocus: "understanding Wattpad DNS errors and loading problems",
    enScenario: "seeing blank pages, endless loading, DNS failures, connection resets, slow images, or app login problems",
    viTitle: "Wattpad lỗi DNS hoặc tải mãi không được",
    viDescription: "Hướng dẫn xử lý Wattpad lỗi DNS, tải mãi không được, kiểm tra mạng, quyền riêng tư và thói quen nghe dự phòng.",
    viFocus: "hiểu lỗi DNS Wattpad và lỗi tải trang",
    viScenario: "gặp trang trắng, tải mãi không xong, lỗi DNS, reset kết nối, ảnh tải chậm hoặc lỗi đăng nhập app"
  }),
  accessIssueTopic({
    slug: "nghe-truyen-khi-wattpad-bi-chan",
    enTitle: "How to Listen to Stories When Wattpad Is Unavailable",
    enDescription: "If Wattpad is unavailable, learn how to plan personal story listening, save chapter audio, and avoid unsafe downloads.",
    enFocus: "listening to stories when Wattpad is unavailable",
    enScenario: "keeping a personal listening routine during app errors, temporary outages, blocked access reports, or unstable networks",
    viTitle: "Cách nghe truyện khi Wattpad bị chặn hoặc không vào được",
    viDescription: "Khi Wattpad không vào được, đây là cách chuẩn bị nghe truyện cá nhân, audio theo chương và tránh tải file không an toàn.",
    viFocus: "nghe truyện khi Wattpad bị chặn hoặc không vào được",
    viScenario: "giữ thói quen nghe truyện cá nhân khi app lỗi, dịch vụ chập chờn, có tin bị chặn hoặc mạng không ổn định"
  }),
  searchIntentTopic({
    slug: "what-is-wattpad",
    enTitle: "What Is Wattpad?",
    enDescription: "A simple guide to what Wattpad is, how readers discover stories, and where audio listening with Watt Audio fits.",
    enAudience: "new readers who have heard about Wattpad and want to understand the social storytelling platform before listening to stories",
    enFocus: "understanding what Wattpad is",
    enScenario: "discovering serialized fiction, fanfiction, romance, fantasy, werewolf stories, and community-written chapters for the first time",
    viTitle: "Wattpad là gì?",
    viDescription: "Giải thích Wattpad là gì, người đọc khám phá truyện như thế nào và Watt Audio phù hợp ở đâu khi muốn nghe truyện.",
    viAudience: "người đọc mới nghe đến Wattpad và muốn hiểu nền tảng truyện cộng đồng trước khi chuyển sang nghe audio",
    viFocus: "hiểu Wattpad là gì",
    viScenario: "khám phá truyện đăng kỳ, fanfiction, romance, fantasy, werewolf và các chương do cộng đồng viết lần đầu"
  }),
  searchIntentTopic({
    slug: "can-you-listen-to-wattpad-stories",
    enTitle: "Can You Listen to Wattpad Stories?",
    enDescription: "Can you listen to Wattpad stories? Compare built-in text to speech, phone readers, browser tools, and Watt Audio.",
    enAudience: "readers who want to know whether Wattpad stories can be heard like audio chapters instead of read on screen",
    enFocus: "listening to Wattpad stories",
    enScenario: "checking whether a story can become audio for commutes, night reading, long chapters, or hands-free listening",
    viTitle: "Có nghe truyện Wattpad được không?",
    viDescription: "Có nghe truyện Wattpad được không? So sánh text to speech, trình đọc điện thoại, công cụ trình duyệt và Watt Audio.",
    viAudience: "người đọc muốn biết truyện Wattpad có thể nghe như audio theo chương thay vì đọc trên màn hình không",
    viFocus: "nghe truyện Wattpad",
    viScenario: "kiểm tra cách biến truyện thành audio để nghe khi đi làm, đọc đêm, chương dài hoặc nghe rảnh tay"
  }),
  searchIntentTopic({
    slug: "why-readers-prefer-audio",
    enTitle: "Why Readers Prefer Audio",
    enDescription: "Why many web fiction readers prefer audio for long chapters, screen fatigue, multitasking, commuting, and bedtime.",
    enAudience: "readers comparing reading on screen with listening to AI voice audio for web fiction and Wattpad-style stories",
    enFocus: "why readers prefer audio",
    enScenario: "reducing screen fatigue while keeping up with updates during chores, travel, exercise, or quiet evening routines",
    viTitle: "Vì sao nhiều người thích nghe audio hơn đọc?",
    viDescription: "Lý do người đọc truyện mạng thích audio: chương dài, mỏi mắt, multitasking, commute và nghe trước khi ngủ.",
    viAudience: "người đọc đang so sánh đọc trên màn hình với nghe audio giọng AI cho web fiction và truyện kiểu Wattpad",
    viFocus: "vì sao người đọc thích audio",
    viScenario: "giảm mỏi mắt nhưng vẫn theo kịp chương mới khi làm việc nhà, di chuyển, tập luyện hoặc nghe yên tĩnh buổi tối"
  }),
  searchIntentTopic({
    slug: "how-to-convert-wattpad-stories-into-audio",
    enTitle: "How to Convert Wattpad Stories into Audio",
    enDescription: "Step-by-step guide to converting Wattpad-style stories into chapter audio with AI voice and Watt Audio.",
    enAudience: "readers who search for a direct way to convert Wattpad stories into audio without recording narration themselves",
    enFocus: "converting Wattpad stories into audio",
    enScenario: "building a personal listening queue from chapters you can access instead of keeping many story tabs open",
    viTitle: "Cách chuyển truyện Wattpad thành audio",
    viDescription: "Hướng dẫn từng bước chuyển truyện kiểu Wattpad thành audio theo chương bằng giọng AI và Watt Audio.",
    viAudience: "người đọc tìm cách chuyển truyện Wattpad thành audio mà không phải tự thu âm",
    viFocus: "chuyển truyện Wattpad thành audio",
    viScenario: "tạo hàng chờ nghe cá nhân từ những chương bạn có quyền truy cập thay vì giữ nhiều tab truyện"
  }),
  searchIntentTopic({
    slug: "best-app-to-listen-to-wattpad-stories",
    enTitle: "Best App to Listen to Wattpad Stories",
    enDescription: "What makes the best app to listen to Wattpad stories: link import, chapter audio, offline replay, and story controls.",
    enAudience: "readers comparing apps for listening to Wattpad stories, text to speech, AI voice readers, and audiobook-style players",
    enFocus: "choosing the best app to listen to Wattpad stories",
    enScenario: "testing story audio apps before choosing one daily workflow for romance, fantasy, fanfiction, and long serialized fiction",
    viTitle: "App tốt nhất để nghe truyện Wattpad cần gì?",
    viDescription: "Các tiêu chí chọn app nghe truyện Wattpad: nhập link, audio theo chương, nghe lại offline và điều khiển cho truyện.",
    viAudience: "người đọc đang so sánh app nghe Wattpad, text to speech, giọng AI và trình phát kiểu audiobook",
    viFocus: "chọn app tốt nhất để nghe truyện Wattpad",
    viScenario: "thử các app nghe truyện trước khi chọn workflow hằng ngày cho romance, fantasy, fanfiction và truyện dài đăng kỳ"
  }),
  searchIntentTopic({
    slug: "best-werewolf-stories",
    enTitle: "Best Werewolf Stories to Listen To",
    enDescription: "How to choose the best werewolf stories for audio listening, from mate bonds and pack drama to chapter pacing.",
    enAudience: "readers who enjoy werewolf fiction and want a better way to listen to long pack romance and supernatural chapters",
    enFocus: "finding the best werewolf stories to listen to",
    enScenario: "following mate-bond tension, alpha politics, pack rivalries, supernatural reveals, and cliffhanger chapters hands-free",
    viTitle: "Truyện werewolf hay để nghe audio",
    viDescription: "Cách chọn truyện werewolf hợp để nghe audio: mate bond, drama bầy đàn, romance siêu nhiên và nhịp chương.",
    viAudience: "người đọc thích werewolf fiction và muốn nghe các chương romance bầy đàn, siêu nhiên dài hơn",
    viFocus: "tìm truyện werewolf hay để nghe",
    viScenario: "theo dõi mate bond, alpha drama, cạnh tranh bầy đàn, twist siêu nhiên và cliffhanger khi rảnh tay"
  }),
  searchIntentTopic({
    slug: "best-romance-stories",
    enTitle: "Best Romance Stories to Listen To",
    enDescription: "A guide to choosing romance stories that work well in audio, with pacing tips for slow burn, drama, and rereads.",
    enAudience: "romance readers searching for emotional stories that are comfortable to hear through chapter audio",
    enFocus: "finding the best romance stories to listen to",
    enScenario: "enjoying slow burn tension, dialogue-heavy chapters, confession scenes, breakup arcs, and comfort rereads without eye strain",
    viTitle: "Truyện romance hay để nghe audio",
    viDescription: "Cách chọn truyện romance hợp nghe audio, từ slow burn, drama, cảnh tỏ tình đến đọc lại chương yêu thích.",
    viAudience: "người đọc romance muốn tìm truyện tình cảm nghe bằng audio theo chương thật dễ chịu",
    viFocus: "tìm truyện romance hay để nghe",
    viScenario: "nghe slow burn, chương nhiều đối thoại, cảnh tỏ tình, drama chia tay và đọc lại chương comfort mà không mỏi mắt"
  }),
  searchIntentTopic({
    slug: "best-ceo-romance-stories",
    enTitle: "Best CEO Romance Stories to Listen To",
    enDescription: "How to pick CEO romance stories for audio listening, including office tension, contract romance, and dramatic chapters.",
    enAudience: "readers who like CEO romance, billionaire romance, office drama, and contract relationship stories",
    enFocus: "finding the best CEO romance stories to listen to",
    enScenario: "listening to office tension, power dynamics, contract marriage chapters, dramatic reveals, and addictive cliffhangers",
    viTitle: "Truyện CEO romance hay để nghe audio",
    viDescription: "Cách chọn truyện CEO romance hợp nghe audio: office tension, hợp đồng tình yêu, drama và cliffhanger.",
    viAudience: "người đọc thích CEO romance, billionaire romance, drama công sở và truyện hợp đồng tình cảm",
    viFocus: "tìm truyện CEO romance hay để nghe",
    viScenario: "nghe office tension, quyền lực trong tình yêu, cưới hợp đồng, reveal kịch tính và cliffhanger gây nghiện"
  }),
  searchIntentTopic({
    slug: "best-fantasy-romance-stories",
    enTitle: "Best Fantasy Romance Stories to Listen To",
    enDescription: "A guide to fantasy romance stories that work well in audio, from magic systems to emotional relationship arcs.",
    enAudience: "readers who love fantasy romance, magical worlds, enemies-to-lovers arcs, and long serialized chapters",
    enFocus: "finding the best fantasy romance stories to listen to",
    enScenario: "following magical rules, world-building, romantic tension, battles, court intrigue, and emotional arcs by chapter",
    viTitle: "Truyện fantasy romance hay để nghe audio",
    viDescription: "Gợi ý cách chọn fantasy romance hợp nghe audio, từ hệ thống phép thuật đến tuyến tình cảm nhiều cảm xúc.",
    viAudience: "người đọc thích fantasy romance, thế giới phép thuật, enemies-to-lovers và truyện dài đăng kỳ",
    viFocus: "tìm truyện fantasy romance hay để nghe",
    viScenario: "theo dõi luật phép thuật, world-building, căng thẳng tình cảm, chiến đấu, cung đấu và arc cảm xúc theo chương"
  }),
  searchIntentTopic({
    slug: "best-fanfiction-stories",
    enTitle: "Best Fanfiction Stories to Listen To",
    enDescription: "How to choose fanfiction stories that work for audio listening, with tips for dialogue, canon context, and long arcs.",
    enAudience: "fanfiction readers who want to listen to favorite fandom stories, alternate universe arcs, and long chapter updates",
    enFocus: "finding the best fanfiction stories to listen to",
    enScenario: "catching up with alternate universe chapters, character dialogue, ship moments, long arcs, and comfort rereads",
    viTitle: "Fanfiction hay để nghe audio",
    viDescription: "Cách chọn fanfiction hợp nghe audio: đối thoại, bối cảnh canon, alternate universe và arc dài.",
    viAudience: "người đọc fanfiction muốn nghe fandom yêu thích, alternate universe và cập nhật chương dài",
    viFocus: "tìm fanfiction hay để nghe",
    viScenario: "nghe alternate universe, đối thoại nhân vật, ship moment, arc dài và đọc lại comfort fic"
  }),
  searchIntentTopic({
    slug: "watt-audio-vs-speechify",
    enTitle: "Watt Audio vs Speechify",
    enDescription: "Compare Watt Audio vs Speechify for Wattpad-style stories, documents, PDFs, websites, and chapter-based listening.",
    enAudience: "readers comparing a broad text to speech app like Speechify with a story-focused audio workflow like Watt Audio",
    enFocus: "comparing Watt Audio vs Speechify",
    enScenario: "deciding whether you need document reading, website reading, PDF listening, or a chapter library for serialized fiction",
    viTitle: "Watt Audio vs Speechify",
    viDescription: "So sánh Watt Audio và Speechify cho truyện kiểu Wattpad, tài liệu, PDF, website và nghe theo chương.",
    viAudience: "người đọc đang so sánh app text to speech rộng như Speechify với workflow nghe truyện tập trung như Watt Audio",
    viFocus: "so sánh Watt Audio và Speechify",
    viScenario: "quyết định bạn cần đọc tài liệu, nghe website/PDF hay thư viện chương cho truyện đăng kỳ"
  }),
  searchIntentTopic({
    slug: "watt-audio-vs-elevenlabs-reader",
    enTitle: "Watt Audio vs ElevenLabs Reader",
    enDescription: "Compare Watt Audio vs ElevenLabs Reader for AI voices, documents, ePubs, web articles, and story chapter listening.",
    enAudience: "readers comparing ElevenLabs Reader with Watt Audio for AI voice listening and long fiction chapters",
    enFocus: "comparing Watt Audio vs ElevenLabs Reader",
    enScenario: "choosing between a polished AI reader for many text formats and a story-focused app for supported chapter links",
    viTitle: "Watt Audio vs ElevenLabs Reader",
    viDescription: "So sánh Watt Audio và ElevenLabs Reader cho giọng AI, tài liệu, ePub, bài web và nghe truyện theo chương.",
    viAudience: "người đọc so sánh ElevenLabs Reader với Watt Audio để nghe giọng AI và truyện dài theo chương",
    viFocus: "so sánh Watt Audio và ElevenLabs Reader",
    viScenario: "chọn giữa trình đọc AI cho nhiều định dạng văn bản và app tập trung vào link truyện theo chương"
  }),
  searchIntentTopic({
    slug: "best-apps-to-listen-to-stories-faq",
    enTitle: "Best Apps to Listen to Stories: FAQ",
    enDescription: "FAQ guide to the best apps for listening to stories, including audiobooks, text to speech, AI readers, and Watt Audio.",
    enAudience: "readers choosing between audiobook apps, TTS readers, AI voice apps, browser readers, and story-specific listening tools",
    enFocus: "choosing the best apps to listen to stories",
    enScenario: "answering common questions about listening to fiction, web novels, Wattpad-style stories, PDFs, articles, and offline audio",
    viTitle: "FAQ: App tốt nhất để nghe truyện",
    viDescription: "FAQ chọn app nghe truyện: audiobook, text to speech, AI reader, trình đọc web và Watt Audio.",
    viAudience: "người đọc đang chọn giữa app audiobook, TTS reader, app giọng AI, trình đọc trình duyệt và công cụ nghe truyện riêng",
    viFocus: "chọn app tốt nhất để nghe truyện",
    viScenario: "trả lời câu hỏi thường gặp về nghe fiction, web novel, truyện kiểu Wattpad, PDF, bài viết và audio offline"
  }),
  {
    slug: "how-to-listen-to-wattpad-stories",
    en: {
      title: "How to Listen to Wattpad Stories as Audio on iOS & Android",
      description: "Listen to Wattpad stories as audio with chapter playback, text to speech, background listening, and Watt Audio on iOS or Android.",
      audience: "readers who already love Wattpad but do not always have the time or eye comfort to read every chapter on screen",
      focus: "listening to Wattpad stories",
      scenario: "commuting, cleaning, walking, resting your eyes at night, or catching up on long chapters while your phone stays in your pocket",
      screenshot: "App library with a Wattpad story added and several chapters ready to generate audio.",
      steps: [
        "Open the Wattpad story you want to hear and copy the story link from your browser or the share menu.",
        "Open Watt Audio, tap the option to add a new story, and paste the Wattpad link into the input field.",
        "Let the app import the story structure so the chapters appear in your personal listening library.",
        "Choose the chapter you want, generate audio with the on-device AI voice, then press play when the chapter is ready.",
        "Use playback controls such as speed, sleep timer, chapter navigation, and background listening to match the way you read."
      ],
      tips: [
        "Start with one chapter before generating a whole reading session, especially if the story has many long chapters.",
        "Use a slower speed for emotional scenes and a faster speed for recaps, author's notes, or familiar rereads.",
        "Download or generate audio before you leave stable Wi-Fi if you plan to listen while traveling."
      ],
      faq: [
        ["How to listen to stories on Wattpad?", "The easiest workflow is to keep reading from the original story source, then use Watt Audio for supported story links when you want chapter audio, background playback, and less screen time."],
        ["How to get Wattpad to read to you?", "You can try phone accessibility voices, browser text to speech, or a story-focused app like Watt Audio when you want cleaner chapter controls."],
        ["Can I listen with the screen off?", "Yes. After audio has been created for a chapter, you can listen while the screen is locked, which is the main advantage over trying to read a web page directly."],
        ["Does this replace the original Wattpad app?", "No. Watt Audio is a companion listening workflow for readers who want audio from stories they already access."],
        ["Is it good for long stories?", "It is especially useful for long stories because you can move through chapters during small pockets of time instead of waiting for a reading session."]
      ]
    },
    vi: {
      title: "Cách nghe truyện Wattpad bằng audio",
      description: "Hướng dẫn nghe truyện Wattpad bằng giọng đọc AI, phát nền, nghe khi tắt màn hình và quản lý chương trong Watt Audio.",
      audience: "người đọc Wattpad muốn tiếp tục theo dõi truyện khi không tiện nhìn màn hình liên tục",
      focus: "nghe truyện Wattpad bằng audio",
      scenario: "đi làm, dọn nhà, đi bộ, nghỉ mắt buổi tối hoặc nghe tiếp chương dài khi điện thoại nằm trong túi",
      screenshot: "Thư viện app với một truyện Wattpad đã thêm và nhiều chương sẵn sàng tạo audio.",
      steps: [
        "Mở truyện Wattpad bạn muốn nghe rồi copy link truyện từ trình duyệt hoặc menu chia sẻ.",
        "Mở Watt Audio, chọn thêm truyện mới và dán link Wattpad vào ô nhập.",
        "Để app nhận diện cấu trúc truyện, sau đó các chương sẽ xuất hiện trong thư viện nghe cá nhân.",
        "Chọn chương muốn nghe, tạo audio bằng giọng đọc AI trên thiết bị rồi bấm phát khi chương đã sẵn sàng.",
        "Dùng các điều khiển như tốc độ đọc, hẹn giờ ngủ, chuyển chương và phát nền để nghe theo thói quen của bạn."
      ],
      tips: [
        "Hãy thử một chương trước khi tạo audio cho cả buổi nghe, nhất là với truyện có nhiều chương dài.",
        "Giảm tốc độ với cảnh cảm xúc, tăng nhẹ tốc độ khi nghe lại hoặc nghe phần ghi chú quen thuộc.",
        "Tạo audio trước khi rời Wi-Fi ổn định nếu bạn định nghe khi di chuyển."
      ],
      faq: [
        ["Làm sao để nghe truyện trên Wattpad?", "Bạn có thể tiếp tục dùng nguồn truyện gốc, rồi dùng Watt Audio với link truyện được hỗ trợ khi muốn nghe audio theo chương, phát nền và giảm thời gian nhìn màn hình."],
        ["Làm sao để Wattpad đọc truyện cho mình?", "Bạn có thể thử giọng accessibility của điện thoại, text to speech trên trình duyệt hoặc app tập trung vào truyện như Watt Audio nếu muốn điều khiển chương sạch hơn."],
        ["Có nghe khi tắt màn hình được không?", "Có. Sau khi audio của chương đã được tạo, bạn có thể nghe khi khóa màn hình, giống một trải nghiệm audiobook tiện hơn việc đọc web trực tiếp."],
        ["Watt Audio có thay thế Wattpad không?", "Không. Watt Audio là công cụ nghe bổ trợ cho những truyện bạn đã truy cập và muốn nghe theo cách linh hoạt hơn."],
        ["Truyện dài có phù hợp không?", "Rất phù hợp, vì bạn có thể đi qua từng chương trong các khoảng thời gian nhỏ thay vì phải ngồi đọc một mạch."]
      ]
    }
  },
  searchIntentTopic({
    slug: "how-to-listen-to-stories-on-wattpad",
    enTitle: "How to Listen to Stories on Wattpad Without Reading",
    enDescription: "How to listen to stories on Wattpad using text to speech, read aloud tools, chapter audio, and Watt Audio on mobile.",
    enAudience: "readers who search how to listen to stories on Wattpad and want a practical audio workflow instead of constant scrolling",
    enFocus: "how to listen to stories on Wattpad",
    enScenario: "turning long chapters into personal audio for commutes, bedtime, chores, rereads, and hands-free story sessions",
    viTitle: "Cách nghe truyện trên Wattpad",
    viDescription: "Cách nghe truyện trên Wattpad bằng text to speech, giọng điện thoại, audio theo chương và Watt Audio.",
    viAudience: "người đọc search cách nghe truyện trên Wattpad và muốn workflow audio thực tế thay vì cuộn đọc liên tục",
    viFocus: "cách nghe truyện trên Wattpad",
    viScenario: "biến chương dài thành audio cá nhân để nghe khi đi làm, trước khi ngủ, làm việc nhà, đọc lại và rảnh tay"
  }),
  searchIntentTopic({
    slug: "does-wattpad-have-audiobooks",
    enTitle: "Does Wattpad Have Audiobooks? Audio Options Explained",
    enDescription: "Does Wattpad have audiobooks? Compare official audio, text to speech, read aloud tools, and Watt Audio for personal chapter listening.",
    enAudience: "readers asking whether Wattpad has audiobooks, audio stories, text to speech, or a way to hear long chapters",
    enFocus: "whether Wattpad has audiobooks",
    enScenario: "comparing official audiobooks, audio stories, AI voice readers, and personal chapter audio before choosing how to listen",
    viTitle: "Wattpad có audiobook không?",
    viDescription: "Wattpad có audiobook không? Tìm hiểu audio chính thức, text to speech và Watt Audio cho nhu cầu nghe cá nhân.",
    viAudience: "người đọc hỏi Wattpad có audiobook, truyện audio, text to speech hoặc cách nghe chương dài không",
    viFocus: "Wattpad có audiobook không",
    viScenario: "so sánh audiobook chính thức, truyện audio, app đọc giọng AI và audio theo chương cá nhân trước khi chọn cách nghe"
  }),
  searchIntentTopic({
    slug: "wattpad-audiobook-reader-guide",
    enTitle: "Wattpad Audiobook: Reader Guide",
    enDescription: "A reader guide to Wattpad audiobook searches, audio stories, text to speech, and Watt Audio chapter listening.",
    enAudience: "readers searching Wattpad audiobook, Wattpad audiobooks, audiobook app, or audio books for serialized fiction",
    enFocus: "Wattpad audiobook options",
    enScenario: "finding a comfortable way to hear serialized fiction, romance, fantasy, fanfiction, and long story updates",
    viTitle: "Wattpad audiobook: hướng dẫn cho người đọc",
    viDescription: "Hướng dẫn về Wattpad audiobook, truyện audio, text to speech và cách nghe theo chương bằng Watt Audio.",
    viAudience: "người đọc search Wattpad audiobook, Wattpad audiobooks, app audiobook hoặc audio books cho truyện đăng kỳ",
    viFocus: "các lựa chọn Wattpad audiobook",
    viScenario: "tìm cách nghe truyện đăng kỳ, romance, fantasy, fanfiction và chương dài một cách dễ chịu hơn"
  }),
  searchIntentTopic({
    slug: "how-to-get-wattpad-to-read-to-you",
    enTitle: "Can Wattpad Read to You? Read Aloud Options",
    enDescription: "Can Wattpad read to you? Compare read aloud, phone text to speech, AI voice, screen-off listening, and Watt Audio.",
    enAudience: "readers asking can Wattpad read to you, how to get Wattpad to read aloud, or how to listen with the screen off",
    enFocus: "whether Wattpad can read to you",
    enScenario: "using read-aloud tools, text to speech voices, generated chapter audio, and background playback for long stories",
    viTitle: "Wattpad có đọc truyện cho bạn được không?",
    viDescription: "Wattpad có đọc truyện cho bạn được không? So sánh text to speech, read aloud, giọng AI và Watt Audio.",
    viAudience: "người đọc hỏi Wattpad có đọc truyện thành tiếng không, cách để Wattpad đọc truyện hoặc nghe khi tắt màn hình",
    viFocus: "Wattpad có đọc truyện cho bạn được không",
    viScenario: "dùng công cụ read-aloud, giọng text to speech, audio theo chương đã tạo và phát nền cho truyện dài"
  }),
  searchIntentTopic({
    slug: "how-to-add-text-to-speech-in-wattpad",
    enTitle: "How to Add Text to Speech on Wattpad",
    enDescription: "How to add text to speech on Wattpad with phone read aloud settings, browser tools, AI voice apps, and Watt Audio.",
    enAudience: "readers searching how to add text to speech in Wattpad because they want stories read aloud without constant scrolling",
    enFocus: "how to add text to speech in Wattpad",
    enScenario: "testing phone accessibility voices, browser read aloud, AI voice apps, and chapter audio for long Wattpad stories",
    viTitle: "Cách thêm text to speech vào Wattpad",
    viDescription: "Cách thêm text to speech vào Wattpad bằng cài đặt đọc màn hình, trình duyệt, giọng AI và Watt Audio.",
    viAudience: "người đọc tìm cách thêm text to speech vào Wattpad để nghe truyện thay vì cuộn đọc liên tục",
    viFocus: "cách thêm text to speech vào Wattpad",
    viScenario: "thử giọng accessibility, read aloud trên trình duyệt, app giọng AI và audio theo chương cho truyện Wattpad dài"
  }),
  searchIntentTopic({
    slug: "does-wattpad-have-text-to-speech",
    enTitle: "Does Wattpad Have Text to Speech? TTS Guide",
    enDescription: "Does Wattpad have text to speech? Learn read aloud options, phone TTS limits, and when Watt Audio helps with chapter audio.",
    enAudience: "readers asking whether Wattpad has text to speech, read aloud, audio stories, or an easier way to hear chapters",
    enFocus: "whether Wattpad has text to speech",
    enScenario: "checking official app options, phone accessibility, browser TTS, story audio apps, and personal listening routines",
    viTitle: "Wattpad có text to speech không?",
    viDescription: "Wattpad có text to speech không? Tìm hiểu read aloud, giọng điện thoại và khi nào Watt Audio hữu ích.",
    viAudience: "người đọc hỏi Wattpad có text to speech, read aloud, truyện audio hoặc cách nghe chương dễ hơn không",
    viFocus: "Wattpad có text to speech không",
    viScenario: "kiểm tra lựa chọn trong app, accessibility điện thoại, TTS trình duyệt, app nghe truyện và workflow cá nhân"
  }),
  searchIntentTopic({
    slug: "wattpad-audio-on-android",
    enTitle: "Wattpad Audio on Android",
    enDescription: "How to listen to Wattpad audio on Android with text to speech, chapter audio, background playback, and Watt Audio.",
    enAudience: "Android readers searching for Wattpad audio, read aloud tools, text to speech, or a story listening app on Google Play",
    enFocus: "listening to Wattpad audio on Android",
    enScenario: "turning long story chapters into audio on an Android phone for commuting, chores, bedtime, and hands-free listening",
    viTitle: "Nghe Wattpad audio trên Android",
    viDescription: "Cách nghe Wattpad audio trên Android bằng text to speech, audio theo chương, phát nền và Watt Audio.",
    viAudience: "người dùng Android tìm Wattpad audio, read aloud, text to speech hoặc app nghe truyện trên Google Play",
    viFocus: "nghe Wattpad audio trên Android",
    viScenario: "chuyển chương truyện dài thành audio trên điện thoại Android để nghe khi đi làm, làm việc nhà, trước khi ngủ và rảnh tay"
  }),
  searchIntentTopic({
    slug: "wattpad-text-to-speech-android",
    enTitle: "Wattpad Text to Speech on Android",
    enDescription: "Use Wattpad text to speech on Android with read aloud settings, TTS apps, AI voices, and Watt Audio chapter listening.",
    enAudience: "Android users who want Wattpad stories read aloud without keeping the screen open or selecting text repeatedly",
    enFocus: "using Wattpad text to speech on Android",
    enScenario: "testing Android read aloud, browser TTS, AI voice apps, and a chapter-based listening library for web fiction",
    viTitle: "Wattpad text to speech trên Android",
    viDescription: "Cách dùng Wattpad text to speech trên Android bằng read aloud, app TTS, giọng AI và Watt Audio.",
    viAudience: "người dùng Android muốn nghe truyện Wattpad đọc thành tiếng mà không phải mở màn hình hoặc chọn text liên tục",
    viFocus: "dùng Wattpad text to speech trên Android",
    viScenario: "thử read aloud Android, TTS trình duyệt, app giọng AI và thư viện nghe theo chương cho truyện mạng"
  }),
  searchIntentTopic({
    slug: "does-wattpad-read-to-you",
    enTitle: "Does Wattpad Read to You?",
    enDescription: "Does Wattpad read to you? Understand read aloud, text to speech, audio stories, and Watt Audio for chapter listening.",
    enAudience: "readers typing does Wattpad read to you because they want stories spoken aloud instead of read on screen",
    enFocus: "whether Wattpad reads to you",
    enScenario: "finding a practical way to hear chapters during screen breaks, commutes, chores, and late-night story sessions",
    viTitle: "Wattpad có tự đọc truyện cho bạn không?",
    viDescription: "Wattpad có tự đọc truyện cho bạn không? Tìm hiểu read aloud, text to speech, truyện audio và Watt Audio.",
    viAudience: "người đọc hỏi Wattpad có tự đọc truyện không vì muốn nghe truyện thay vì nhìn màn hình",
    viFocus: "Wattpad có tự đọc truyện cho bạn không",
    viScenario: "tìm cách nghe chương truyện khi nghỉ mắt, đi làm, làm việc nhà hoặc đọc khuya"
  }),
  searchIntentTopic({
    slug: "can-wattpad-read-stories-aloud",
    enTitle: "Can Wattpad Read Stories Aloud?",
    enDescription: "Can Wattpad read stories aloud? Compare built-in audio, accessibility voices, browser read aloud, and Watt Audio.",
    enAudience: "readers searching can Wattpad read stories aloud, Wattpad read aloud, or how to hear stories with the screen off",
    enFocus: "whether Wattpad can read stories aloud",
    enScenario: "choosing between accessibility settings, browser tools, generic TTS apps, and generated chapter audio",
    viTitle: "Wattpad có đọc truyện thành tiếng không?",
    viDescription: "Wattpad có đọc truyện thành tiếng không? So sánh audio có sẵn, accessibility, trình duyệt và Watt Audio.",
    viAudience: "người đọc tìm Wattpad read aloud, đọc truyện thành tiếng hoặc cách nghe truyện khi tắt màn hình",
    viFocus: "Wattpad có đọc truyện thành tiếng không",
    viScenario: "chọn giữa cài đặt accessibility, công cụ trình duyệt, app TTS chung và audio theo chương"
  }),
  searchIntentTopic({
    slug: "how-to-listen-to-wattpad-offline",
    enTitle: "How to Listen to Wattpad Offline",
    enDescription: "How to listen to Wattpad offline or with less screen time using prepared chapter audio, text to speech, and Watt Audio.",
    enAudience: "readers who want to keep up with Wattpad stories while traveling, commuting, or away from stable internet",
    enFocus: "listening to Wattpad offline",
    enScenario: "preparing story audio before a trip, low-signal commute, flight, or bedtime session where reopening pages is annoying",
    viTitle: "Cách nghe Wattpad offline",
    viDescription: "Cách nghe Wattpad offline hoặc giảm thời gian nhìn màn hình bằng audio theo chương, text to speech và Watt Audio.",
    viAudience: "người đọc muốn theo dõi truyện Wattpad khi đi xa, đi làm hoặc không có internet ổn định",
    viFocus: "nghe Wattpad offline",
    viScenario: "chuẩn bị audio trước chuyến đi, lúc sóng yếu, trên máy bay hoặc buổi nghe trước khi ngủ"
  }),
  searchIntentTopic({
    slug: "watts-audio",
    enTitle: "Watts Audio or Watt Audio?",
    enDescription: "Searching for Watts Audio? The app name is Watt Audio: an iOS story audio app for Wattpad-style listening.",
    enAudience: "people who typed watts audio, watt audio, wattaudio, or Watt Audio while looking for the story listening app",
    enFocus: "finding Watt Audio after searching Watts Audio",
    enScenario: "correcting a common brand typo and finding the app for Wattpad audio, text to speech stories, and AI voice listening",
    viTitle: "Watts Audio hay Watt Audio?",
    viDescription: "Nếu bạn search Watts Audio, tên đúng là Watt Audio: app mobile nghe truyện bằng audio và giọng AI.",
    viAudience: "người dùng gõ watts audio, watt audio, wattaudio hoặc Watt Audio khi tìm app nghe truyện",
    viFocus: "tìm Watt Audio sau khi search Watts Audio",
    viScenario: "sửa lỗi gõ tên thương hiệu và tìm app cho Wattpad audio, text to speech cho truyện và giọng đọc AI"
  }),
  {
    slug: "how-to-convert-wattpad-to-audio",
    en: {
      title: "How to Convert Wattpad to Audio",
      description: "Learn how to convert Wattpad chapters into listenable audio using Watt Audio and practical text to speech habits.",
      audience: "busy readers searching for a simple way to turn Wattpad chapters into audio without manually recording anything",
      focus: "converting Wattpad to audio",
      scenario: "building a private listening queue from chapters you want to hear later, instead of keeping dozens of browser tabs open",
      screenshot: "Conversion screen showing a Wattpad chapter being turned into an audio file.",
      steps: [
        "Find the Wattpad story page or chapter page that you want to convert and copy the URL.",
        "Paste the URL into Watt Audio so the app can read the story metadata and list available chapters.",
        "Select a chapter and start audio generation. The app uses an AI reading voice on the device, so you do not have to record your own narration.",
        "Wait for the first chapter to finish, then play it once to make sure names, pacing, and chapter boundaries feel comfortable.",
        "Continue converting more chapters as needed and remove generated audio later if you want to free storage."
      ],
      tips: [
        "Convert chapters in small groups so your library stays organized and easy to manage.",
        "If a story updates often, add only the chapters you are about to hear instead of generating everything at once.",
        "Keep the original story link saved in your library so you can return when new chapters are available."
      ],
      faq: [
        ["Is converting the same as downloading an audiobook?", "No. You are creating listenable text to speech audio for personal use from a story link you provide."],
        ["Do I need a professional narrator?", "No. Watt Audio uses AI voice generation, which is designed for convenient listening rather than studio narration."],
        ["Can I delete converted audio?", "Yes. Generated chapter audio can be deleted when you need more space, and you can create it again later."]
      ]
    },
    vi: {
      title: "Cách chuyển Wattpad thành audio",
      description: "Cách chuyển chương Wattpad thành audio bằng Watt Audio, dùng giọng đọc AI và quản lý file nghe sau khi tạo.",
      audience: "người đọc bận rộn muốn biến chương Wattpad thành audio mà không phải tự thu âm",
      focus: "chuyển Wattpad thành audio",
      scenario: "tạo hàng chờ nghe riêng từ những chương muốn nghe sau, thay vì giữ quá nhiều tab trình duyệt",
      screenshot: "Màn hình tạo audio đang chuyển một chương Wattpad thành file nghe.",
      steps: [
        "Tìm trang truyện hoặc trang chương Wattpad bạn muốn chuyển rồi copy URL.",
        "Dán URL vào Watt Audio để app đọc thông tin truyện và hiển thị danh sách chương.",
        "Chọn một chương và bắt đầu tạo audio. App dùng giọng đọc AI trên thiết bị nên bạn không cần tự thu âm.",
        "Chờ chương đầu tiên hoàn tất, nghe thử để kiểm tra nhịp đọc, tên riêng và ranh giới chương.",
        "Tiếp tục tạo thêm chương khi cần và xóa audio đã tạo nếu muốn giải phóng dung lượng."
      ],
      tips: [
        "Tạo audio theo từng nhóm nhỏ để thư viện gọn và dễ quản lý.",
        "Nếu truyện cập nhật thường xuyên, chỉ nên tạo những chương sắp nghe thay vì tạo toàn bộ một lần.",
        "Giữ link truyện gốc trong thư viện để quay lại khi có chương mới."
      ],
      faq: [
        ["Chuyển audio có giống tải audiobook không?", "Không. Bạn tạo audio text to speech cho mục đích nghe cá nhân từ link truyện do bạn cung cấp."],
        ["Có cần người đọc chuyên nghiệp không?", "Không. Watt Audio dùng giọng AI, tập trung vào sự tiện lợi hơn là diễn đọc như phòng thu."],
        ["Có xóa audio đã tạo được không?", "Có. Bạn có thể xóa file audio của chương khi cần thêm dung lượng và tạo lại sau."]
      ]
    }
  },
  {
    slug: "best-wattpad-audiobook-app",
    en: {
      title: "Best Wattpad Audiobook App",
      description: "What to look for in a Wattpad audiobook app, from link import and chapter audio to offline listening and playback controls.",
      audience: "Wattpad readers comparing audiobook-style apps and text to speech tools",
      focus: "finding the best Wattpad audiobook app",
      scenario: "turning a reading habit into a flexible listening habit without losing chapter order, story context, or playback control",
      screenshot: "Home screen of Watt Audio with story cards, chapter progress, and a prominent play button.",
      steps: [
        "Look for simple story import from links, because copying a Wattpad URL should be faster than rebuilding a library by hand.",
        "Check whether the app organizes chapters clearly so you can continue the exact place where you stopped reading.",
        "Test audio generation on one chapter and listen for pacing, clarity, and whether the voice remains comfortable for long sessions.",
        "Confirm that the app supports background playback, lock-screen listening, speed changes, and sleep timer controls.",
        "Choose the tool that fits your actual routine, not the one with the longest feature list."
      ],
      tips: [
        "A good audiobook workflow should reduce friction, not create another library you have to babysit.",
        "Chapter-level control matters because web fiction is often serialized and updated irregularly.",
        "Offline playback is useful when stories become part of daily commutes or bedtime routines."
      ],
      faq: [
        ["What makes Watt Audio different from a generic screen reader?", "It is built around story links, chapters, generated audio, and listening controls rather than reading every visible element on a web page."],
        ["Is AI voice enough for fiction?", "For many readers, yes. It is not the same as a dramatic audiobook cast, but it makes long text much easier to consume."],
        ["Should I use it for every story?", "Use it where listening helps: long updates, rereads, casual chapters, and moments when reading on screen is inconvenient."]
      ]
    },
    vi: {
      title: "App nghe audiobook Wattpad tốt nhất cần gì?",
      description: "Các tiêu chí chọn app nghe Wattpad dạng audiobook: nhập link, tạo audio theo chương, nghe offline, phát nền và hẹn giờ.",
      audience: "người đọc Wattpad đang so sánh app nghe truyện, audiobook và công cụ text to speech",
      focus: "chọn app nghe audiobook Wattpad tốt nhất",
      scenario: "biến thói quen đọc thành thói quen nghe linh hoạt mà vẫn giữ thứ tự chương, ngữ cảnh truyện và điều khiển phát",
      screenshot: "Màn hình chính Watt Audio với thẻ truyện, tiến độ chương và nút phát nổi bật.",
      steps: [
        "Ưu tiên app nhập truyện bằng link đơn giản, vì copy URL Wattpad phải nhanh hơn việc tự tạo thư viện thủ công.",
        "Kiểm tra app có sắp xếp chương rõ ràng để bạn tiếp tục đúng nơi đang đọc dở.",
        "Tạo thử audio một chương và nghe nhịp đọc, độ rõ, cảm giác giọng khi nghe lâu.",
        "Đảm bảo app hỗ trợ phát nền, nghe khi khóa màn hình, đổi tốc độ và hẹn giờ ngủ.",
        "Chọn công cụ phù hợp với thói quen thật của bạn, không chỉ công cụ có danh sách tính năng dài nhất."
      ],
      tips: [
        "Một workflow audiobook tốt phải giảm thao tác, không tạo thêm một thư viện khó chăm sóc.",
        "Điều khiển theo chương rất quan trọng vì truyện mạng thường dài, đăng từng phần và cập nhật không đều.",
        "Nghe offline hữu ích khi truyện trở thành một phần của commute hoặc thói quen trước khi ngủ."
      ],
      faq: [
        ["Watt Audio khác gì trình đọc màn hình?", "App tập trung vào link truyện, chương, audio đã tạo và điều khiển nghe, thay vì đọc toàn bộ phần tử trên trang web."],
        ["Giọng AI có đủ cho truyện không?", "Với nhiều người đọc là đủ. Nó không giống diễn đọc phòng thu, nhưng giúp tiêu thụ văn bản dài dễ hơn nhiều."],
        ["Có nên dùng cho mọi truyện không?", "Hãy dùng khi nghe có lợi: chương dài, đọc lại, cập nhật nhẹ hoặc lúc không tiện nhìn màn hình."]
      ]
    }
  },
  searchIntentTopic({
    slug: "wattpad-audio-reader",
    enTitle: "Wattpad Audio Reader",
    enDescription: "How to use a Wattpad audio reader workflow to hear stories with chapter controls, AI voice, and Watt Audio.",
    enAudience: "readers searching for a Wattpad audio reader that feels closer to an audiobook player than a screen reader",
    enFocus: "using a Wattpad audio reader",
    enScenario: "hearing story updates during commutes, walks, chores, and bedtime without holding the phone open",
    viTitle: "Wattpad audio reader là gì?",
    viDescription: "Cách dùng Watt Audio như một Wattpad audio reader để nghe truyện theo chương, phát nền và dùng giọng AI.",
    viAudience: "người đọc đang tìm Wattpad audio reader giống trình nghe audiobook hơn là trình đọc màn hình",
    viFocus: "dùng Wattpad audio reader",
    viScenario: "nghe cập nhật truyện khi đi làm, đi bộ, dọn nhà hoặc trước khi ngủ mà không phải mở màn hình liên tục"
  }),
  searchIntentTopic({
    slug: "wattpad-audio-free",
    enTitle: "Wattpad Audio Free Options",
    enDescription: "A practical look at free Wattpad audio options, text to speech limits, and when Watt Audio can help with personal listening.",
    enAudience: "readers searching for free ways to listen to Wattpad-style stories without committing to a full audiobook subscription",
    enFocus: "finding free Wattpad audio options",
    enScenario: "testing whether story audio fits your routine before paying for audiobook stores, subscriptions, or premium TTS tools",
    viTitle: "Cách nghe Wattpad audio miễn phí",
    viDescription: "Các lựa chọn nghe Wattpad audio miễn phí, giới hạn của text to speech và khi nào Watt Audio hữu ích cho nghe cá nhân.",
    viAudience: "người đọc muốn thử cách nghe truyện Wattpad miễn phí trước khi trả tiền cho audiobook hoặc app TTS cao cấp",
    viFocus: "tìm cách nghe Wattpad audio miễn phí",
    viScenario: "thử xem audio truyện có hợp thói quen hằng ngày trước khi dùng kho audiobook, subscription hoặc công cụ TTS trả phí"
  }),
  searchIntentTopic({
    slug: "wattpad-audio-mp3",
    enTitle: "Wattpad Audio MP3: What Readers Should Know",
    enDescription: "Searching for Wattpad audio MP3? Learn safer alternatives for personal story listening with generated chapter audio.",
    enAudience: "readers who search for Wattpad audio MP3 but mainly want offline replay and a simpler way to hear long chapters",
    enFocus: "understanding Wattpad audio MP3 alternatives",
    enScenario: "preparing story chapters for offline-style listening without relying on random download sites or messy browser tabs",
    viTitle: "Wattpad audio MP3: nên hiểu thế nào?",
    viDescription: "Nếu bạn tìm Wattpad audio MP3, đây là cách nghĩ an toàn hơn về nghe truyện cá nhân bằng audio theo chương.",
    viAudience: "người đọc search Wattpad audio MP3 nhưng thật ra cần nghe lại offline và nghe chương dài dễ hơn",
    viFocus: "hiểu lựa chọn thay thế Wattpad audio MP3",
    viScenario: "chuẩn bị chương truyện để nghe kiểu offline mà không phải phụ thuộc website tải file lạ hoặc nhiều tab trình duyệt"
  }),
  searchIntentTopic({
    slug: "wattpad-audio-download",
    enTitle: "Wattpad Audio Download Alternatives",
    enDescription: "Before searching for Wattpad audio download links, compare personal text to speech, chapter audio, and Watt Audio.",
    enAudience: "readers who search for Wattpad audio download because they want portable listening, not another reading screen",
    enFocus: "finding Wattpad audio download alternatives",
    enScenario: "listening on low-signal trips, long rides, flights, or quiet moments where reopening a web page is inconvenient",
    viTitle: "Lựa chọn thay thế Wattpad audio download",
    viDescription: "Trước khi tìm Wattpad audio download, hãy so sánh text to speech cá nhân, audio theo chương và Watt Audio.",
    viAudience: "người đọc tìm Wattpad audio download vì muốn nghe linh hoạt hơn chứ không muốn thêm một màn hình đọc",
    viFocus: "tìm lựa chọn thay thế Wattpad audio download",
    viScenario: "nghe khi sóng yếu, đi xa, trên máy bay hoặc những lúc mở lại trang web không tiện"
  }),
  searchIntentTopic({
    slug: "wattpad-audiobooks-free",
    enTitle: "Wattpad Audiobooks Free: Reader Guide",
    enDescription: "A guide to free Wattpad audiobook searches, official audio stories, text to speech, and personal listening with Watt Audio.",
    enAudience: "readers comparing free Wattpad audiobooks, official audio stories, audiobook stores, and AI voice reading apps",
    enFocus: "searching for free Wattpad audiobooks",
    enScenario: "deciding whether an official audiobook, a free audio story, or personal chapter audio is the right way to keep reading",
    viTitle: "Wattpad audiobooks free: hướng dẫn cho người đọc",
    viDescription: "Hướng dẫn tìm Wattpad audiobooks free, audio chính thức, text to speech và cách nghe cá nhân bằng Watt Audio.",
    viAudience: "người đọc đang so sánh Wattpad audiobooks miễn phí, audio chính thức, kho audiobook và app đọc giọng AI",
    viFocus: "tìm Wattpad audiobooks miễn phí",
    viScenario: "quyết định nên nghe audiobook chính thức, truyện audio miễn phí hay audio theo chương tự tạo để tiếp tục đọc"
  }),
  searchIntentTopic({
    slug: "wattpad-audio-books",
    enTitle: "Wattpad Audio Books and Story Listening",
    enDescription: "How Wattpad audio books differ from text to speech story listening, and how Watt Audio fits chapter-based fiction.",
    enAudience: "readers searching for Wattpad audio books who want to understand the difference between audiobooks and AI story audio",
    enFocus: "comparing Wattpad audio books and story listening",
    enScenario: "choosing between polished audiobook narration, quick AI voice listening, and a chapter library for serialized fiction",
    viTitle: "Wattpad audio books và cách nghe truyện",
    viDescription: "Wattpad audio books khác gì text to speech cho truyện, và Watt Audio phù hợp thế nào với fiction theo chương.",
    viAudience: "người đọc tìm Wattpad audio books và muốn hiểu khác biệt giữa audiobook với audio truyện bằng AI",
    viFocus: "so sánh Wattpad audio books và cách nghe truyện",
    viScenario: "chọn giữa audiobook được thu chuyên nghiệp, nghe nhanh bằng giọng AI và thư viện chương cho truyện đăng kỳ"
  }),
  searchIntentTopic({
    slug: "wattpad-audio-romance",
    enTitle: "Wattpad Audio Romance Stories",
    enDescription: "How to listen to Wattpad audio romance stories with chapter audio, slower pacing, sleep timer, and Watt Audio.",
    enAudience: "romance readers searching specifically for Wattpad audio romance, romantic audiobooks, or hands-free story listening",
    enFocus: "listening to Wattpad audio romance stories",
    enScenario: "following slow-burn chapters, emotional dialogue, late-night updates, and favorite rereads without screen fatigue",
    viTitle: "Nghe Wattpad audio romance",
    viDescription: "Cách nghe truyện Wattpad audio romance bằng audio theo chương, nhịp đọc chậm hơn, hẹn giờ ngủ và Watt Audio.",
    viAudience: "người đọc romance đang tìm Wattpad audio romance, audiobook tình cảm hoặc cách nghe truyện rảnh tay",
    viFocus: "nghe Wattpad audio romance",
    viScenario: "theo dõi slow-burn, đối thoại cảm xúc, cập nhật ban đêm và đọc lại chương yêu thích mà không mỏi mắt"
  }),
  {
    slug: "listen-to-romance-stories-online",
    en: {
      title: "Listen to Romance Stories Online",
      description: "A reader-friendly guide to listening to romance stories online with chapter audio, pacing tips, and Watt Audio.",
      audience: "romance readers who want to enjoy emotional chapters hands-free",
      focus: "listening to romance stories online",
      scenario: "following slow-burn tension, dialogue-heavy scenes, and late-night chapters without staring at a bright screen",
      screenshot: "Romance story detail page with chapter list, play controls, and a sleep timer.",
      steps: [
        "Choose a romance story that you already want to follow and copy the story link from the source page.",
        "Add the link to Watt Audio and let the app place chapters into a listening-friendly library.",
        "Generate the first chapter and choose a playback speed that preserves emotion, pauses, and dialogue rhythm.",
        "Use the sleep timer for bedtime listening so the story does not continue far past the scene you remember.",
        "Return to the chapter list when new updates appear and generate only the latest chapters you want to hear."
      ],
      tips: [
        "Romance often depends on tone, so avoid pushing playback speed too high during confession scenes or emotional arguments.",
        "For rereads, faster playback can help you revisit favorite arcs without rereading every sentence manually.",
        "Use chapter notes or titles to remember where major relationship turns happen."
      ],
      faq: [
        ["Is text to speech good for romance?", "It can work very well for readers who care about convenience and continuity, especially for long serialized stories."],
        ["Can I listen before sleep?", "Yes. A sleep timer and background playback make romance chapters easier to enjoy at night."],
        ["What if character names sound unusual?", "AI voices can mispronounce names sometimes, but the overall story usually remains easy to follow."]
      ]
    },
    vi: {
      title: "Nghe truyện romance online",
      description: "Hướng dẫn nghe truyện romance online bằng audio theo chương, chỉnh nhịp đọc và dùng Watt Audio cho truyện tình cảm.",
      audience: "người đọc romance muốn thưởng thức chương cảm xúc mà không cần cầm điện thoại liên tục",
      focus: "nghe truyện romance online",
      scenario: "theo dõi slow-burn, cảnh đối thoại nhiều cảm xúc và các chương đọc khuya mà không phải nhìn màn hình sáng",
      screenshot: "Trang chi tiết truyện romance với danh sách chương, nút phát và hẹn giờ ngủ.",
      steps: [
        "Chọn truyện romance bạn muốn theo dõi rồi copy link từ trang nguồn.",
        "Thêm link vào Watt Audio để app đưa các chương vào thư viện nghe.",
        "Tạo chương đầu tiên và chọn tốc độ phát giữ được cảm xúc, khoảng ngắt và nhịp đối thoại.",
        "Dùng hẹn giờ ngủ khi nghe trước khi ngủ để truyện không chạy quá xa đoạn bạn nhớ.",
        "Quay lại danh sách chương khi có cập nhật mới và chỉ tạo audio cho các chương mới muốn nghe."
      ],
      tips: [
        "Romance phụ thuộc nhiều vào giọng điệu, đừng tăng tốc quá cao ở cảnh tỏ tình hoặc tranh cãi cảm xúc.",
        "Khi đọc lại, tốc độ nhanh hơn giúp bạn quay lại những arc yêu thích mà không phải đọc từng câu.",
        "Dùng tiêu đề chương hoặc ghi chú để nhớ các bước ngoặt quan trọng của mối quan hệ."
      ],
      faq: [
        ["Text to speech có hợp với romance không?", "Có thể rất hợp với người cần sự tiện lợi và mạch truyện liên tục, nhất là truyện dài đăng nhiều chương."],
        ["Có nghe trước khi ngủ được không?", "Có. Hẹn giờ ngủ và phát nền giúp nghe romance ban đêm dễ hơn."],
        ["Nếu tên nhân vật bị đọc lạ thì sao?", "Giọng AI đôi khi đọc sai tên riêng, nhưng tổng thể câu chuyện thường vẫn dễ theo dõi."]
      ]
    }
  },
  {
    slug: "listen-to-fantasy-stories-online",
    en: {
      title: "Listen to Fantasy Stories Online",
      description: "How to listen to fantasy stories online, manage long chapters, and use Watt Audio for web fiction and Wattpad fantasy.",
      audience: "fantasy readers dealing with long chapters, large casts, invented names, and world-building-heavy updates",
      focus: "listening to fantasy stories online",
      scenario: "getting through quests, magic systems, lore chapters, and battle scenes while commuting or doing chores",
      screenshot: "Fantasy story chapter screen with audio progress, speed control, and next-chapter navigation.",
      steps: [
        "Pick a fantasy story with chapters you want to continue and copy its link from the story page.",
        "Add the story to Watt Audio so the chapter list stays together instead of scattered across browser tabs.",
        "Generate one chapter first and check how the AI voice handles names, locations, spells, and dialogue.",
        "Use speed controls carefully. Dense lore chapters may need slower playback, while travel scenes may be comfortable faster.",
        "Keep listening progress by chapter so you can pause during a battle or reveal without losing your place."
      ],
      tips: [
        "Fantasy is easier to follow when you listen in chapter order and avoid jumping between unrelated arcs.",
        "If a story has a glossary or recap chapter, listen to it before returning after a long break.",
        "For invented names, context matters more than perfect pronunciation; the brain adjusts after a few minutes."
      ],
      faq: [
        ["Can AI read fantasy names correctly?", "Sometimes yes, sometimes no. The important part is consistent, clear listening that keeps the plot moving."],
        ["Is fantasy too complex for audio?", "Not if you use chapter-level listening and pause when the story introduces important rules or locations."],
        ["What speed is best?", "Start at normal speed, then adjust. Fantasy usually benefits from a slightly slower pace than light comedy or familiar rereads."]
      ]
    },
    vi: {
      title: "Nghe truyện fantasy online",
      description: "Cách nghe truyện fantasy online, quản lý chương dài và dùng Watt Audio cho Wattpad fantasy hoặc web fiction.",
      audience: "người đọc fantasy gặp chương dài, dàn nhân vật lớn, tên tự chế và nhiều đoạn xây dựng thế giới",
      focus: "nghe truyện fantasy online",
      scenario: "đi qua nhiệm vụ, hệ thống phép thuật, chương lore và cảnh chiến đấu trong lúc đi lại hoặc làm việc nhà",
      screenshot: "Màn hình chương fantasy với tiến độ audio, điều chỉnh tốc độ và chuyển chương tiếp theo.",
      steps: [
        "Chọn truyện fantasy có chương bạn muốn nghe tiếp và copy link từ trang truyện.",
        "Thêm truyện vào Watt Audio để danh sách chương nằm cùng một chỗ thay vì rải rác trong tab trình duyệt.",
        "Tạo thử một chương để kiểm tra giọng AI đọc tên riêng, địa danh, phép thuật và đối thoại.",
        "Dùng tốc độ cẩn thận. Chương nhiều lore nên nghe chậm hơn, còn cảnh di chuyển có thể nghe nhanh hơn.",
        "Giữ tiến độ theo chương để có thể dừng giữa trận chiến hoặc màn hé lộ mà không mất vị trí."
      ],
      tips: [
        "Fantasy dễ theo dõi hơn khi nghe đúng thứ tự chương và tránh nhảy giữa các arc không liên quan.",
        "Nếu truyện có glossary hoặc recap, hãy nghe trước khi quay lại sau thời gian dài.",
        "Với tên tự chế, ngữ cảnh quan trọng hơn phát âm hoàn hảo; não sẽ quen sau vài phút."
      ],
      faq: [
        ["AI có đọc đúng tên fantasy không?", "Có lúc đúng, có lúc không. Điều quan trọng là giọng rõ và ổn định để mạch truyện không bị đứt."],
        ["Fantasy có quá phức tạp để nghe không?", "Không nếu bạn nghe theo chương và tạm dừng khi truyện giới thiệu luật, địa điểm hoặc nhân vật quan trọng."],
        ["Tốc độ nào tốt nhất?", "Bắt đầu tốc độ bình thường rồi chỉnh dần. Fantasy thường hợp tốc độ chậm hơn truyện hài nhẹ hoặc truyện đã đọc lại."]
      ]
    }
  },
  {
    slug: "wattpad-text-to-speech-app",
    en: {
      title: "Wattpad Text to Speech App",
      description: "Use a Wattpad text to speech app to turn chapters into audio, listen offline, and reduce screen fatigue.",
      audience: "readers searching for a Wattpad text to speech app instead of a generic phone accessibility voice",
      focus: "using a Wattpad text to speech app",
      scenario: "making web fiction easier to hear with story import, generated chapter audio, and controls built for listening",
      screenshot: "Text to speech settings screen with chapter audio generation and playback speed options.",
      steps: [
        "Copy the link to a story or chapter from Wattpad or another supported story source.",
        "Paste it into Watt Audio and let the app prepare a clean chapter list for listening.",
        "Tap a chapter to create audio through text to speech, then wait for the audio file to become playable.",
        "Listen through the built-in player instead of relying on a screen reader that may read menus, ads, or unrelated page elements.",
        "Save storage by deleting chapter audio after you finish a story arc."
      ],
      tips: [
        "A story-focused text to speech app is easier than selecting text manually every time.",
        "Generated audio makes it possible to continue a story when your eyes are tired.",
        "Speed, timer, and background controls matter more than fancy settings if you listen every day."
      ],
      faq: [
        ["Why not just use iPhone Speak Screen?", "Speak Screen can help, but a dedicated story app gives cleaner chapter control and a more audiobook-like flow."],
        ["Does text to speech use internet?", "You need internet to fetch story content or supported resources, but generated chapter audio can be replayed later."],
        ["Is this for accessibility only?", "No. It is useful for accessibility, convenience, multitasking, and reducing screen time."]
      ]
    },
    vi: {
      title: "App text to speech cho Wattpad",
      description: "Dùng app text to speech cho Wattpad để biến chương truyện thành audio, nghe lại offline và giảm mỏi mắt.",
      audience: "người đọc đang tìm app text to speech cho Wattpad thay vì giọng đọc màn hình mặc định của điện thoại",
      focus: "dùng app text to speech cho Wattpad",
      scenario: "làm truyện mạng dễ nghe hơn bằng nhập link, tạo audio theo chương và điều khiển được thiết kế cho việc nghe",
      screenshot: "Màn hình cài đặt text to speech với tạo audio chương và tùy chọn tốc độ phát.",
      steps: [
        "Copy link truyện hoặc chương từ Wattpad hay nguồn truyện được hỗ trợ.",
        "Dán vào Watt Audio để app chuẩn bị danh sách chương sạch cho việc nghe.",
        "Bấm vào chương để tạo audio bằng text to speech rồi chờ file audio sẵn sàng.",
        "Nghe bằng trình phát trong app thay vì dùng trình đọc màn hình có thể đọc cả menu, quảng cáo hoặc phần không liên quan.",
        "Tiết kiệm dung lượng bằng cách xóa audio của chương sau khi bạn nghe xong một arc."
      ],
      tips: [
        "App text to speech tập trung vào truyện dễ dùng hơn việc chọn văn bản thủ công mỗi lần.",
        "Audio đã tạo giúp bạn tiếp tục truyện khi mắt mỏi.",
        "Tốc độ, hẹn giờ và phát nền quan trọng hơn nhiều cài đặt cầu kỳ nếu bạn nghe hằng ngày."
      ],
      faq: [
        ["Sao không dùng Speak Screen của iPhone?", "Speak Screen có thể hữu ích, nhưng app chuyên cho truyện cho điều khiển chương sạch và giống audiobook hơn."],
        ["Text to speech có cần internet không?", "Bạn cần internet để lấy nội dung truyện hoặc tài nguyên hỗ trợ, nhưng audio chương đã tạo có thể nghe lại sau."],
        ["Có chỉ dành cho accessibility không?", "Không. Nó hữu ích cho accessibility, sự tiện lợi, multitasking và giảm thời gian nhìn màn hình."]
      ]
    }
  },
  {
    slug: "wattpad-audio-reader-for-iphone",
    en: {
      title: "Wattpad Audio Reader for iPhone",
      description: "A guide to using an iPhone as a Wattpad audio reader with Watt Audio, background playback, and chapter controls.",
      audience: "iPhone users who want a smoother way to hear Wattpad and web fiction chapters",
      focus: "using a Wattpad audio reader for iPhone",
      scenario: "turning your iPhone into a pocket story player for commutes, walks, workouts, and quiet evening listening",
      screenshot: "iPhone player screen showing Watt Audio controls, chapter title, speed, and sleep timer.",
      steps: [
        "Install Watt Audio from the App Store and keep it on the same iPhone where you browse stories.",
        "Open the story in Safari or another browser, then copy the link or use the share sheet if available.",
        "Send the link to Watt Audio and add the story to your library.",
        "Generate audio for a chapter and test playback from the lock screen, headphones, or your usual Bluetooth device.",
        "Use the app as a dedicated audio reader whenever reading on the phone screen feels tiring."
      ],
      tips: [
        "The iPhone is best for short listening gaps because you already carry it everywhere.",
        "Pair the app with wireless earbuds for hands-free chapters during errands.",
        "Use a sleep timer at night to avoid waking up several chapters ahead."
      ],
      faq: [
        ["Does it work like an audiobook app?", "It gives an audiobook-style experience for story chapters, with controls designed for listening rather than scrolling."],
        ["Can I use it with AirPods?", "Yes. Once audio is playing, it behaves like normal media playback on iPhone."],
        ["Is it only for Wattpad?", "Watt Audio is built around supported story sources, with Wattpad-style reading and listening workflows at the center."]
      ]
    },
    vi: {
      title: "Trình đọc audio Wattpad cho iPhone",
      description: "Hướng dẫn dùng iPhone như trình đọc audio Wattpad với Watt Audio, phát nền và điều khiển theo chương.",
      audience: "người dùng iPhone muốn nghe Wattpad và truyện mạng mượt hơn",
      focus: "dùng trình đọc audio Wattpad cho iPhone",
      scenario: "biến iPhone thành máy nghe truyện bỏ túi khi đi làm, đi bộ, tập luyện hoặc nghe yên tĩnh buổi tối",
      screenshot: "Màn hình player iPhone hiển thị điều khiển Watt Audio, tên chương, tốc độ và hẹn giờ ngủ.",
      steps: [
        "Cài Watt Audio từ App Store trên chiếc iPhone bạn dùng để đọc truyện.",
        "Mở truyện trong Safari hoặc trình duyệt khác, sau đó copy link hoặc dùng share sheet nếu có.",
        "Gửi link sang Watt Audio và thêm truyện vào thư viện.",
        "Tạo audio cho một chương rồi thử phát từ màn hình khóa, tai nghe hoặc thiết bị Bluetooth quen dùng.",
        "Dùng app như trình đọc audio riêng khi việc đọc trên màn hình điện thoại trở nên mỏi."
      ],
      tips: [
        "iPhone rất hợp cho các khoảng nghe ngắn vì bạn luôn mang theo.",
        "Kết hợp app với tai nghe không dây để nghe rảnh tay khi làm việc vặt.",
        "Dùng hẹn giờ ngủ vào ban đêm để tránh thức dậy khi truyện đã chạy qua nhiều chương."
      ],
      faq: [
        ["Nó có giống app audiobook không?", "Nó cho trải nghiệm kiểu audiobook cho chương truyện, với điều khiển được thiết kế cho nghe thay vì cuộn đọc."],
        ["Có dùng với AirPods được không?", "Có. Khi audio đang phát, nó hoạt động như media playback bình thường trên iPhone."],
        ["Có chỉ dành cho Wattpad không?", "Watt Audio tập trung vào các nguồn truyện được hỗ trợ, với workflow đọc và nghe kiểu Wattpad ở trung tâm."]
      ]
    }
  },
  {
    slug: "best-text-to-speech-app-for-wattpad",
    en: {
      title: "Best Text to Speech App for Wattpad Stories",
      description: "Compare text to speech apps for Wattpad-style stories, including Speechify-style readers, phone voices, and Watt Audio.",
      audience: "readers comparing TTS apps, AI voice readers, Speechify-style tools, and dedicated Wattpad audio workflows",
      focus: "choosing the best text to speech app for Wattpad stories",
      scenario: "testing generic TTS readers, audiobook apps, browser readers, and story-focused audio tools before choosing one daily listening setup",
      screenshot: "Comparison view showing Watt Audio as a story-focused text to speech app with chapter audio controls.",
      steps: [
        "Start by deciding what you actually want to hear: a web page, a PDF, an ebook, or a Wattpad-style story with many chapters.",
        "Try one generic text to speech tool such as a phone screen reader or Speechify-style reader to understand the basic TTS experience.",
        "Then test Watt Audio with a supported story link so you can compare story import, chapter organization, generated audio, and playback controls.",
        "Listen to the same chapter in each workflow and compare friction: how many taps it takes, whether menus get read aloud, and whether progress is easy to resume.",
        "Choose the app that fits the way you read most often, especially if Wattpad stories, web novels, romance, and fantasy chapters are your main content."
      ],
      tips: [
        "Speechify, NaturalReader, Voice Dream Reader, and phone accessibility voices are often useful for documents, web pages, PDFs, and study material.",
        "For serialized fiction, chapter handling matters as much as voice quality because readers need to pause, resume, and follow updates.",
        "A dedicated story audio app can be better when your search intent is not just text to speech, but how to listen to Wattpad stories comfortably."
      ],
      faq: [
        ["Is Watt Audio a Speechify replacement?", "Not exactly. Speechify-style apps are broad text to speech readers, while Watt Audio is focused on supported story links, chapter audio, and fiction listening workflows."],
        ["What should I search for if I want Wattpad audio?", "Useful searches include Wattpad audio, Wattpad text to speech, how to listen to Wattpad, Wattpad audiobook app, and text to speech app for stories."],
        ["Why not use a generic TTS app for every story?", "Generic TTS can work, but it may read page navigation or require manual text selection. A story-focused workflow keeps chapters and playback easier to manage."]
      ]
    },
    vi: {
      title: "App text to speech tốt nhất cho truyện Wattpad",
      description: "So sánh app text to speech cho truyện Wattpad: kiểu Speechify, giọng đọc điện thoại, trình đọc web và Watt Audio.",
      audience: "người đọc đang so sánh app TTS, trình đọc giọng AI, công cụ kiểu Speechify và workflow nghe Wattpad chuyên cho truyện",
      focus: "chọn app text to speech tốt nhất cho truyện Wattpad",
      scenario: "thử các app TTS chung, app audiobook, trình đọc trình duyệt và công cụ audio tập trung vào truyện trước khi chọn cách nghe hằng ngày",
      screenshot: "Màn hình so sánh Watt Audio như app text to speech tập trung vào truyện với điều khiển audio theo chương.",
      steps: [
        "Đầu tiên hãy xác định bạn muốn nghe loại nội dung nào: trang web, PDF, ebook hay truyện kiểu Wattpad có nhiều chương.",
        "Thử một công cụ text to speech chung như trình đọc màn hình điện thoại hoặc app kiểu Speechify để hiểu trải nghiệm TTS cơ bản.",
        "Sau đó thử Watt Audio với một link truyện được hỗ trợ để so sánh nhập truyện, sắp xếp chương, tạo audio và điều khiển phát.",
        "Nghe cùng một chương trong từng workflow và so sánh độ phiền: cần bao nhiêu thao tác, có đọc menu không, có dễ nghe tiếp không.",
        "Chọn app khớp với nội dung bạn đọc nhiều nhất, nhất là nếu Wattpad, web novel, romance và fantasy là thói quen chính."
      ],
      tips: [
        "Speechify, NaturalReader, Voice Dream Reader và giọng accessibility của điện thoại thường hữu ích cho tài liệu, web page, PDF và nội dung học tập.",
        "Với truyện đăng kỳ, quản lý chương quan trọng không kém chất lượng giọng vì người đọc cần dừng, nghe tiếp và theo dõi cập nhật.",
        "App nghe truyện chuyên biệt phù hợp hơn khi mục tiêu không chỉ là text to speech, mà là cách nghe truyện Wattpad thoải mái."
      ],
      faq: [
        ["Watt Audio có thay thế Speechify không?", "Không hẳn. App kiểu Speechify là trình đọc text to speech rộng, còn Watt Audio tập trung vào link truyện được hỗ trợ, audio theo chương và workflow nghe fiction."],
        ["Muốn nghe Wattpad thì nên search gì?", "Các cụm hữu ích gồm nghe Wattpad, Wattpad audio, Wattpad text to speech, cách nghe audio Wattpad, app nghe truyện Wattpad và text to speech cho truyện."],
        ["Sao không dùng app TTS chung cho mọi truyện?", "TTS chung có thể dùng được, nhưng có thể đọc cả menu hoặc cần chọn văn bản thủ công. Workflow chuyên cho truyện giúp quản lý chương và phát audio dễ hơn."]
      ]
    }
  },
  {
    slug: "speechify-alternative-for-wattpad-stories",
    en: {
      title: "Speechify Alternative for Wattpad Stories",
      description: "Looking for a Speechify alternative for Wattpad stories? See when a story-focused audio app like Watt Audio can fit better.",
      audience: "readers who searched for Speechify, text to speech, TTS reader, or audiobook app but mainly want to hear Wattpad-style fiction",
      focus: "finding a Speechify alternative for Wattpad stories",
      scenario: "comparing broad TTS apps with a more focused way to turn supported story links into chapter audio",
      screenshot: "Watt Audio story library showing chapter-based audio as an alternative workflow to generic text to speech readers.",
      steps: [
        "List the reason you searched for Speechify or another TTS app: reading less on screen, hearing long chapters, studying documents, or multitasking.",
        "If your main content is documents, PDFs, emails, or articles, a broad text to speech reader may be the right tool.",
        "If your main content is Wattpad-style fiction, copy a supported story link and test Watt Audio as a dedicated chapter audio workflow.",
        "Compare whether the app remembers story structure, keeps chapters together, and lets you listen with the screen off.",
        "Keep the broad TTS tool for general reading and use Watt Audio when your intent is specifically Wattpad audio or story listening."
      ],
      tips: [
        "Searches like Speechify for Wattpad, Wattpad audio app, and how to listen to Wattpad usually point to a story-listening problem rather than a document-reading problem.",
        "A good alternative does not need to copy every feature; it needs to solve the exact job better for a specific reader.",
        "For fiction, playback flow, chapter order, sleep timer, and offline replay often matter more than document import features."
      ],
      faq: [
        ["Is Watt Audio affiliated with Speechify?", "No. Watt Audio is an independent app. Speechify is mentioned only as a familiar example of a broad text to speech reader people may compare against."],
        ["When is Speechify-style TTS better?", "It can be better for PDFs, school material, emails, articles, and general reading where document import is the main need."],
        ["When is Watt Audio better?", "Watt Audio is designed for readers who want supported story links organized into chapter audio with fiction-friendly playback controls."]
      ]
    },
    vi: {
      title: "App thay thế Speechify để nghe truyện Wattpad",
      description: "Nếu bạn tìm app thay thế Speechify để nghe Wattpad, đây là lúc Watt Audio hợp hơn app text to speech chung.",
      audience: "người đọc đã search Speechify, text to speech, TTS reader hoặc audiobook app nhưng chủ yếu muốn nghe truyện kiểu Wattpad",
      focus: "tìm app thay thế Speechify để nghe truyện Wattpad",
      scenario: "so sánh app TTS rộng với một cách tập trung hơn để biến link truyện được hỗ trợ thành audio theo chương",
      screenshot: "Thư viện Watt Audio hiển thị audio theo chương như một workflow thay thế trình đọc text to speech chung.",
      steps: [
        "Liệt kê lý do bạn tìm Speechify hoặc app TTS khác: đỡ nhìn màn hình, nghe chương dài, học tài liệu hay multitasking.",
        "Nếu nội dung chính của bạn là tài liệu, PDF, email hoặc bài viết, app text to speech rộng có thể phù hợp.",
        "Nếu nội dung chính là truyện kiểu Wattpad, hãy copy link truyện được hỗ trợ và thử Watt Audio như workflow audio theo chương.",
        "So sánh app có nhớ cấu trúc truyện, giữ chương cùng một chỗ và cho nghe khi tắt màn hình không.",
        "Giữ app TTS chung cho đọc tài liệu và dùng Watt Audio khi mục tiêu cụ thể là Wattpad audio hoặc nghe truyện."
      ],
      tips: [
        "Các tìm kiếm như Speechify cho Wattpad, Wattpad audio app và cách nghe Wattpad thường là nhu cầu nghe truyện hơn là đọc tài liệu.",
        "Một app thay thế tốt không cần copy mọi tính năng; nó cần giải quyết đúng việc tốt hơn cho nhóm người đọc cụ thể.",
        "Với fiction, luồng phát, thứ tự chương, hẹn giờ ngủ và nghe lại offline thường quan trọng hơn tính năng nhập tài liệu."
      ],
      faq: [
        ["Watt Audio có liên quan đến Speechify không?", "Không. Watt Audio là app độc lập. Speechify chỉ được nhắc như ví dụ quen thuộc của app text to speech rộng mà người dùng hay so sánh."],
        ["Khi nào app kiểu Speechify tốt hơn?", "Khi bạn nghe PDF, tài liệu học, email, bài viết và nội dung đọc chung mà nhập tài liệu là nhu cầu chính."],
        ["Khi nào Watt Audio tốt hơn?", "Watt Audio được thiết kế cho người muốn đưa link truyện được hỗ trợ vào audio theo chương với điều khiển nghe hợp fiction."]
      ]
    }
  },
  {
    slug: "offline-wattpad-audio-listening",
    en: {
      title: "Offline Wattpad Audio Listening",
      description: "How offline Wattpad audio listening works with generated chapter audio, storage management, and listening routines.",
      audience: "readers who want to hear stories on flights, trains, low-signal commutes, or Wi-Fi-only moments",
      focus: "offline Wattpad audio listening",
      scenario: "preparing story chapters before leaving home so your listening session does not depend on mobile data",
      screenshot: "Offline-ready chapter list with downloaded/generated audio indicators.",
      steps: [
        "Choose the story and chapters you want before you go offline.",
        "Add the story link to Watt Audio while you still have internet access.",
        "Generate audio for the chapters you expect to hear during your trip or quiet time.",
        "Open the player once to confirm the chapters are ready and the audio starts correctly.",
        "Listen later without reopening the web page, then delete finished chapter audio if storage becomes tight."
      ],
      tips: [
        "Prepare fewer chapters than you think at first; you can always generate more later.",
        "Long fantasy or romance chapters may use more storage than short updates.",
        "Offline listening is most useful when you combine it with sleep timer and background playback."
      ],
      faq: [
        ["Can I generate audio while offline?", "No. You generally need internet to fetch story content first. Offline listening applies after audio has been created."],
        ["Will offline audio stay forever?", "It stays until you delete it or remove the app, subject to device storage."],
        ["Is offline listening good for travel?", "Yes. It avoids weak mobile data, tunnel dropouts, and repeated page loading."]
      ]
    },
    vi: {
      title: "Nghe audio Wattpad offline",
      description: "Cách nghe audio Wattpad offline bằng audio chương đã tạo, quản lý dung lượng và chuẩn bị trước khi di chuyển.",
      audience: "người đọc muốn nghe truyện trên máy bay, tàu, commute sóng yếu hoặc những lúc chỉ có Wi-Fi trước đó",
      focus: "nghe audio Wattpad offline",
      scenario: "chuẩn bị chương truyện trước khi rời nhà để buổi nghe không phụ thuộc dữ liệu di động",
      screenshot: "Danh sách chương đã sẵn sàng offline với trạng thái audio đã tạo.",
      steps: [
        "Chọn truyện và các chương bạn muốn nghe trước khi offline.",
        "Thêm link truyện vào Watt Audio khi vẫn còn internet.",
        "Tạo audio cho những chương bạn dự định nghe trong chuyến đi hoặc lúc nghỉ.",
        "Mở player một lần để xác nhận chương đã sẵn sàng và audio phát đúng.",
        "Nghe lại sau mà không cần mở trang web, rồi xóa audio đã nghe nếu dung lượng bị chật."
      ],
      tips: [
        "Ban đầu hãy chuẩn bị ít chương hơn bạn nghĩ; bạn luôn có thể tạo thêm sau.",
        "Chương fantasy hoặc romance dài có thể chiếm nhiều dung lượng hơn cập nhật ngắn.",
        "Nghe offline hữu ích nhất khi kết hợp với hẹn giờ ngủ và phát nền."
      ],
      faq: [
        ["Có tạo audio khi offline được không?", "Không. Thường bạn cần internet để lấy nội dung truyện trước. Offline là nghe lại sau khi audio đã được tạo."],
        ["Audio offline có giữ mãi không?", "Audio sẽ ở lại cho đến khi bạn xóa hoặc gỡ app, tùy theo dung lượng thiết bị."],
        ["Có hợp khi đi du lịch không?", "Có. Nó tránh tình trạng mất sóng, hầm tàu và việc tải lại trang nhiều lần."]
      ]
    }
  },
  {
    slug: "listen-to-web-novels-with-ai-voice",
    en: {
      title: "Listen to Web Novels with AI Voice",
      description: "Use AI voice to listen to web novels, Wattpad stories, and serialized fiction with chapter-based audio controls.",
      audience: "web novel readers who follow long serialized stories and want a more flexible way to keep up",
      focus: "listening to web novels with AI voice",
      scenario: "following daily updates, long arcs, and backlog chapters without needing uninterrupted reading time",
      screenshot: "AI voice generation view with a web novel chapter ready to play.",
      steps: [
        "Pick a web novel chapter or story source that you already read and copy the link.",
        "Add the link to Watt Audio so the story becomes part of a listening library.",
        "Generate AI voice audio for the chapter and listen for clarity before creating a larger queue.",
        "Use playback speed to adapt to the writing style, because action scenes and exposition do not always need the same pace.",
        "Continue updating your library as new chapters appear instead of losing them in browser history."
      ],
      tips: [
        "AI voice is strongest when the app can keep chapters organized and repeatable.",
        "Serialized fiction benefits from listening progress because updates may arrive days apart.",
        "Use audio for backlog chapters, then read manually when you want to savor important scenes."
      ],
      faq: [
        ["Is AI voice the same as a human audiobook?", "No. It is a convenient reading aid, not a studio performance, but it makes long text far easier to consume."],
        ["Can it help with backlog?", "Yes. Audio is one of the easiest ways to catch up on many chapters without sitting down to read for hours."],
        ["What stories work best?", "Clear chapter-based stories with strong narrative flow usually work best for AI voice listening."]
      ]
    },
    vi: {
      title: "Nghe web novel bằng giọng AI",
      description: "Dùng giọng AI để nghe web novel, truyện Wattpad và truyện đăng nhiều kỳ với điều khiển audio theo chương.",
      audience: "người đọc web novel theo dõi truyện dài đăng nhiều kỳ và muốn bắt kịp linh hoạt hơn",
      focus: "nghe web novel bằng giọng AI",
      scenario: "theo dõi cập nhật hằng ngày, arc dài và backlog chương mà không cần một khoảng đọc liên tục",
      screenshot: "Màn hình tạo giọng AI với một chương web novel đã sẵn sàng phát.",
      steps: [
        "Chọn chương web novel hoặc nguồn truyện bạn đang đọc rồi copy link.",
        "Thêm link vào Watt Audio để truyện trở thành một phần của thư viện nghe.",
        "Tạo audio giọng AI cho chương và nghe thử độ rõ trước khi tạo hàng chờ lớn hơn.",
        "Dùng tốc độ phát để thích nghi với phong cách viết, vì cảnh hành động và đoạn giải thích không cần cùng một nhịp.",
        "Tiếp tục cập nhật thư viện khi có chương mới thay vì để mất chúng trong lịch sử trình duyệt."
      ],
      tips: [
        "Giọng AI hiệu quả nhất khi app giữ chương gọn, có thứ tự và dễ nghe lại.",
        "Truyện đăng kỳ hưởng lợi từ tiến độ nghe vì cập nhật có thể cách nhau nhiều ngày.",
        "Dùng audio để xử lý backlog, rồi đọc thủ công ở những cảnh bạn muốn thưởng thức kỹ."
      ],
      faq: [
        ["Giọng AI có giống audiobook người thật không?", "Không. Đây là công cụ hỗ trợ đọc tiện lợi, không phải diễn đọc phòng thu, nhưng giúp văn bản dài dễ tiêu thụ hơn."],
        ["Có giúp xử lý backlog không?", "Có. Audio là một trong những cách dễ nhất để bắt kịp nhiều chương mà không phải ngồi đọc hàng giờ."],
        ["Truyện nào hợp nhất?", "Truyện có chương rõ ràng và mạch kể tuyến tính thường hợp nhất với nghe giọng AI."]
      ]
    }
  },
  {
    slug: "listen-to-stories-while-commuting",
    en: {
      title: "Listen to Stories While Commuting",
      description: "Turn commute time into story time with Watt Audio, chapter audio, offline preparation, and safe hands-free listening.",
      audience: "readers who want to keep up with stories during buses, trains, walking routes, or rideshares",
      focus: "listening to stories while commuting",
      scenario: "using travel time for fiction without holding your phone, scrolling through chapters, or fighting weak signal",
      screenshot: "Commute listening screen with large play controls and a queue of story chapters.",
      steps: [
        "Before leaving, choose one or two stories that match the length of your commute.",
        "Generate audio for the chapters you expect to finish so you are not dependent on mobile data.",
        "Start playback before you begin moving and use headphones or your car audio system where appropriate.",
        "Keep controls simple: play, pause, skip chapter, and speed are usually enough during travel.",
        "When you arrive, check your progress and remove finished audio later if you want to keep the app light."
      ],
      tips: [
        "Choose familiar stories for noisy commutes and save complex chapters for calmer listening.",
        "Avoid constantly unlocking your phone; prepare chapters and controls before you start moving.",
        "A slightly faster speed can fit one full chapter into a short ride."
      ],
      faq: [
        ["Is commuting a good time for fiction?", "Yes, especially for rereads, light chapters, and stories with clear dialogue."],
        ["What if the train has no signal?", "Prepare audio first. Once generated, chapters can be heard without repeatedly loading the website."],
        ["Should I read or listen?", "Use both. Listening is best when your hands and eyes are busy; reading is best when you want full attention."]
      ]
    },
    vi: {
      title: "Nghe truyện khi đi làm hoặc di chuyển",
      description: "Biến thời gian di chuyển thành thời gian nghe truyện với Watt Audio, audio theo chương, chuẩn bị offline và nghe rảnh tay.",
      audience: "người đọc muốn theo kịp truyện khi đi xe buýt, tàu, đi bộ hoặc rideshare",
      focus: "nghe truyện khi di chuyển",
      scenario: "dùng thời gian di chuyển cho truyện mà không cần cầm điện thoại, cuộn chương hoặc lo sóng yếu",
      screenshot: "Màn hình nghe khi commute với nút phát lớn và hàng chờ các chương truyện.",
      steps: [
        "Trước khi rời nhà, chọn một hoặc hai truyện phù hợp độ dài quãng đường.",
        "Tạo audio cho những chương bạn dự định nghe để không phụ thuộc dữ liệu di động.",
        "Bắt đầu phát trước khi di chuyển và dùng tai nghe hoặc âm thanh xe khi phù hợp.",
        "Giữ điều khiển đơn giản: phát, tạm dừng, chuyển chương và tốc độ thường là đủ khi đi đường.",
        "Khi đến nơi, kiểm tra tiến độ và xóa audio đã nghe nếu muốn app gọn hơn."
      ],
      tips: [
        "Chọn truyện quen trong commute ồn, để chương phức tạp cho lúc nghe yên tĩnh.",
        "Tránh mở khóa điện thoại liên tục; chuẩn bị chương và điều khiển trước khi bắt đầu di chuyển.",
        "Tốc độ nhanh hơn một chút có thể giúp nghe trọn một chương trong chuyến đi ngắn."
      ],
      faq: [
        ["Commute có hợp để nghe truyện không?", "Có, nhất là truyện đọc lại, chương nhẹ và truyện có đối thoại rõ."],
        ["Nếu tàu không có sóng thì sao?", "Hãy chuẩn bị audio trước. Khi đã tạo, chương có thể nghe mà không cần tải lại website liên tục."],
        ["Nên đọc hay nghe?", "Dùng cả hai. Nghe hợp khi tay và mắt bận; đọc hợp khi bạn muốn tập trung trọn vẹn."]
      ]
    }
  },
  storyTitleTopic({
    slug: "trong-sinh-em-gai-chon-thanh-hoa-toi-chon-10-ty",
    title: "Trọng Sinh Em Gái Chọn Thanh Hoa, Tôi Chọn 10 Tỷ",
    enMotif: "rebirth, family-choice, school, and second-life",
    viMotif: "trọng sinh, lựa chọn gia đình, học đường và làm lại cuộc đời"
  }),
  storyTitleTopic({
    slug: "huy-hon-thai-tu-gia-toi-ga-cho-ke-thu-cua-han",
    title: "Hủy Hôn Thái Tử Gia, Tôi Gả Cho Kẻ Thù Của Hắn",
    enMotif: "broken engagement, revenge romance, and arranged marriage",
    viMotif: "hủy hôn, báo thù, cưới gả và romance drama"
  }),
  storyTitleTopic({
    slug: "toi-luoi-den-muc-khien-tra-xanh-tram-cam",
    title: "Tôi Lười Đến Mức Khiến Trà Xanh Trầm Cảm",
    enMotif: "green tea rival, comedy, lazy heroine, and face-slapping",
    viMotif: "trà xanh, hài hước, nữ chính lười và vả mặt"
  }),
  storyTitleTopic({
    slug: "thong-tha-nhin-em-gai-bo-hoc-lam-streamer",
    title: "Thông Thả Nhìn Em Gái Bỏ Học Làm Streamer",
    enMotif: "rebirth, family conflict, livestream, and modern drama",
    viMotif: "trọng sinh, drama gia đình, livestream và hiện đại"
  }),
  storyTitleTopic({
    slug: "ca-nha-toi-la-to-nghe-diet-tra-xanh",
    title: "Cả Nhà Tôi Là Tổ Nghề Diệt Trà Xanh",
    enMotif: "family comedy, green tea rival, protection, and revenge",
    viMotif: "gia đình, trà xanh, bảo vệ nữ chính và báo thù"
  }),
  storyTitleTopic({
    slug: "ba-nam-khong-danh-phan-toi-tu-cho-minh-mot-loi-thoat",
    title: "Ba Năm Không Danh Phận, Tôi Tự Cho Mình Một Lối Thoát",
    enMotif: "angst romance, breakup, self-respect, and emotional healing",
    viMotif: "ngược tâm, chia tay, tự tôn và chữa lành"
  }),
  storyTitleTopic({
    slug: "vua-bi-gia-dinh-vut-bo-toi-da-tro-thanh-nguoi-thua-ke-hang-chuc-ty",
    title: "Vừa Bị Gia Đình Vứt Bỏ, Tôi Đã Trở Thành Người Thừa Kế Hàng Chục Tỷ",
    enMotif: "inheritance, abandoned daughter, comeback, and rich-family drama",
    viMotif: "thừa kế, bị bỏ rơi, phản công và hào môn"
  }),
  storyTitleTopic({
    slug: "ca-lo-nha-toi-deu-la-vai-phan-dien",
    title: "Cả Lò Nhà Tôi Đều Là Vai Phản Diện",
    enMotif: "villain family, transmigration, comedy, and redemption arcs",
    viMotif: "vai phản diện, xuyên không, hài hước và cứu vớt gia đình"
  }),
  storyTitleTopic({
    slug: "dem-ngay-giai-nghe-toi-tu-bo-hinh-tuong-quyet-lam-ca-man",
    title: "Đêm Ngày Giải Nghệ, Tôi Từ Bỏ Hình Tượng Quyết Làm Cá Mặn",
    enMotif: "entertainment circle, salted fish heroine, celebrity, and comedy",
    viMotif: "showbiz, cá mặn, giải nghệ và hài hiện đại"
  }),
  storyTitleTopic({
    slug: "no-mau-phai-tra-bang-mau",
    title: "Nợ Máu Phải Trả Bằng Máu",
    enMotif: "revenge, crime, dark drama, and justice",
    viMotif: "báo thù, phá án, drama đen tối và công lý"
  }),
  storyTitleTopic({
    slug: "toi-la-hoc-sinh-ngheo-o-truong-quy-toc",
    title: "Tôi Là Học Sinh Nghèo Ở Trường Quý Tộc",
    enMotif: "school drama, class gap, rich students, and underdog heroine",
    viMotif: "học đường, chênh lệch giai cấp, trường quý tộc và nữ chính nghèo"
  }),
  storyTitleTopic({
    slug: "nhat-ky-lam-ca-man-chon-hau-cung",
    title: "Nhật Ký Làm Cá Mặn Chốn Hậu Cung",
    enMotif: "palace drama, salted fish heroine, survival, and historical comedy",
    viMotif: "hậu cung, cá mặn, sinh tồn và hài cổ trang"
  }),
  storyTitleTopic({
    slug: "nhat-ky-cua-an-an-nghe-de-khoc",
    title: "Nhật Ký Của An An: Nghe Để Khóc",
    enMotif: "emotional diary, tearjerker, family pain, and healing",
    viMotif: "nhật ký cảm xúc, truyện lấy nước mắt, gia đình và chữa lành"
  }),
  storyTitleTopic({
    slug: "hon-uoc-tu-be-voi-dai-ca-truong",
    title: "Hôn Ước Từ Bé Với Đại Ca Trường",
    enMotif: "school romance, childhood engagement, campus boss, and sweet drama",
    viMotif: "thanh xuân vườn trường, hôn ước từ bé, đại ca trường và romance"
  }),
  storyTitleTopic({
    slug: "mang-tieng-la-tra-xanh-toi-tham-gia-show-hen-ho-tau-hai-la-chinh",
    title: "Mang Tiếng Là Trà Xanh, Tôi Tham Gia Show Hẹn Hò Tấu Hài Là Chính",
    enMotif: "dating show, green tea reputation, comedy, and variety-show romance",
    viMotif: "show hẹn hò, trà xanh, tấu hài và romance giải trí"
  }),
  storyTitleTopic({
    slug: "hoa-khoi-tung-tin-hen-ho-voi-trum-truong-the-ma-lai-hay",
    title: "Hoa Khôi Tung Tin Hẹn Hò Với Trùm Trường, Thế Mà Lại Hay",
    enMotif: "campus romance, school queen, school boss, and fake dating",
    viMotif: "vườn trường, hoa khôi, trùm trường và fake dating"
  }),
  storyTitleTopic({
    slug: "xuyen-sach-toi-pha-nat-moi-kich-ban",
    title: "Xuyên Sách Tôi Phá Nát Mọi Kịch Bản",
    enMotif: "book transmigration, plot-breaking heroine, system, and comedy",
    viMotif: "xuyên sách, phá kịch bản, hệ thống và hài hước"
  }),
  storyTitleTopic({
    slug: "toi-mo-tiem-thu-cung-hong-bien-hao-mon",
    title: "Tôi Mở Tiệm Thú Cưng Hòng Biến Hào Môn",
    enMotif: "pet shop, rich-family romance, comedy, and modern fantasy",
    viMotif: "tiệm thú cưng, hào môn, hài hước và hiện đại kỳ ảo"
  }),
  storyTitleTopic({
    slug: "dua-tre-khong-duoc-yeu-thuong",
    title: "Đứa Trẻ Không Được Yêu Thương",
    enMotif: "family angst, neglected child, healing, and emotional drama",
    viMotif: "gia đình ngược, đứa trẻ bị bỏ quên, chữa lành và drama cảm xúc"
  }),
  storyTitleTopic({
    slug: "thien-kim-gia-bi-ao-tuong-nu-chinh",
    title: "Thiên Kim Giả Bị Ảo Tưởng Nữ Chính",
    enMotif: "fake heiress, heroine delusion, identity swap, and rich-family drama",
    viMotif: "thiên kim giả, ảo tưởng nữ chính, tráo thân phận và hào môn"
  }),
  storyTitleTopic({
    slug: "tra-xanh-tuong-bo-hot-duoc-vang",
    title: "Trà Xanh Tưởng Bở Hốt Được Vàng",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-va-co-ban-than-cung-cuoi-hai-anh-em-nha-giau-nghien-vo",
    title: "Tôi Và Cô Bạn Thân Cùng Cưới Hai Anh Em Nhà Giàu Nghiện Vợ",
    enMotif: "marriage drama",
    viMotif: "cưới gả",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-muon-quyen-ru-anh-de-nhung-anh-la-mot-ke-nghien-vo",
    title: "Trà Xanh Muốn Quyến Rũ Ảnh Đế Nhưng Anh Là Một Kẻ Nghiện Vợ",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "nu-luat-su-mo-hon-xuyen-vao-thien-kim-that-nha-hao-mon",
    title: "Nữ Luật Sư Mỏ Hỗn Xuyên Vào Thiên Kim Thật Nhà Hào Môn",
    enMotif: "rich-family romance",
    viMotif: "hào môn",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "nuoi-vo-nho-bao-nam-cuoi-cung-cung-duoc-an",
    title: "Nuôi Vợ Nhỏ Bao Năm Cuối Cùng Cũng Được Ăn",
    enMotif: "Vietnamese web fiction và romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-choc-nham-vo-cung-cua-co-tong",
    title: "Trà Xanh Chọc Nhầm Vợ Cưng Của Cố Tổng",
    enMotif: "green tea rival và school romance",
    viMotif: "trà xanh và vườn trường",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "dam-my-trong-sinh-hay-nhat",
    title: "Đam Mỹ Trọng Sinh Hay Nhất",
    enMotif: "rebirth",
    viMotif: "trọng sinh",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ga-cho-thai-tu-gia-ngo-dau-anh-sieu-nghien-vo",
    title: "Gả cho Thái Tử Gia Ngờ Đâu Anh Siêu Nghiện Vợ",
    enMotif: "Vietnamese web fiction và romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "to-tinh-hoc-ba-that-bai-toi-yeu-luon-dai-ca-truong",
    title: "Tỏ Tình Học Bá Thất Bại, Tôi Yêu Luôn Đại Ca Trường",
    enMotif: "school romance",
    viMotif: "vườn trường",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ban-than-phai-long-hoc-ba-con-toi-yeu-dai-ca-truong",
    title: "Bạn Thân Phải Lòng Học Bá Còn Tôi Yêu Đại Ca Trường",
    enMotif: "school romance",
    viMotif: "vườn trường",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "bi-ep-ga-thay-em-gai-toi-bat-che-do-mo-hon-dep-loan-hao-mon",
    title: "Bị Ép Gả Thay Em Gái, Tôi Bật Chế Độ Mỏ Hỗn Dẹp Loạn Hào Môn",
    enMotif: "rich-family romance",
    viMotif: "hào môn",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-va-co-ban-than-duoc-hai-nam-than-truong-dien-cuong-theo-duoi",
    title: "Tôi Và Cô Bạn Thân Được Hai Nam Thần Trường Điên Cuồng Theo Đuổi",
    enMotif: "school romance",
    viMotif: "vườn trường",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "thien-kim-that-mo-hon-tro-ve-vua-co-nao-lai-vua-nhieu-tien",
    title: "Thiên Kim Thật Mỏ Hỗn Trở Về Vừa Có Não Lại Vừa Nhiều Tiền",
    enMotif: "Vietnamese web fiction và romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "choi-that-hay-thach-ai-ngo-toi-duoc-hon-ngay-dai-ca-truong",
    title: "Chơi Thật Hay Thách, Ai Ngờ Tôi Được Hôn Ngay Đại Ca Trường",
    enMotif: "school romance",
    viMotif: "vườn trường",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-nha-toi-khong-ngo-toi-la-tra-xanh-thuong-hang",
    title: "Trà Xanh Nhà Tôi Không Ngờ Tôi là Trà Xanh Thượng Hạng",
    enMotif: "rebirth và green tea rival",
    viMotif: "trọng sinh và trà xanh",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "thuong-me-hoc-ba-dien-cuong-hoc-do-dai-hoc-trong-diem",
    title: "Thương Mẹ, Học Bá Điên Cuồng Học Đỗ Đại Học Trọng Điểm",
    enMotif: "school romance và family drama",
    viMotif: "vườn trường và gia đình",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "vo-oi-anh-biet-loi-roi-tieu-thuyet-yeu-ngon-tinh-hay-nhat-2024",
    title: "VỢ ƠI! ANH BIẾT LỖI RỒI - Tiểu Thuyết Yêu Ngôn Tình Hay Nhất 2024",
    enMotif: "Vietnamese web fiction và romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "i-shouldn-t-have-saved-him-that-night",
    title: "I Shouldn't Have Saved Him That Night...",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "vo-tu-nho-la-ngoai-le-cua-thu-khoa-dai-hoc-a",
    title: "Vợ Từ Nhỏ Là Ngoại Lệ Của Thủ Khoa Đại Học A",
    enMotif: "school romance",
    viMotif: "vườn trường",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "cuc-cung-doi-chia-tay-thai-tu-gia-phat-dien-roi",
    title: "Cục Cưng Đòi Chia Tay, Thái Tử Gia Phát Điên Rồi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "accidentally-married-by-victorine-e-lieske",
    title: "Accidentally Married By Victorine E. Lieske",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "dai-tieu-thu-mo-hon-tro-ve-day-do-em-gai-tra-xanh-gia-tao",
    title: "Đại Tiểu Thư Mỏ Hỗn Trở Về Dạy Dỗ Em Gái Trà Xanh Giả Tạo",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "dao-of-the-world-walker-craft-based-slice-of-life-xianxia-with-world-hopping",
    title: "Dao Of The World Walker (Craft-based Slice Of Life Xianxia With World Hopping)",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "amberlin-s-apprentice-is-secretly-strong-arc-1-complete-op-mc-archmage-progression",
    title: "Amberlin's Apprentice Is Secretly Strong (Arc 1 Complete) [OP MC, Archmage, Progression]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "truyen-dam-my-xuyen-sach",
    title: "Truyện Đam Mỹ Xuyên Sách",
    enMotif: "transmigration",
    viMotif: "xuyên sách",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "black-knight-seeks-quiet-life-op-mc-east-meets-west-fantasy",
    title: "Black Knight Seeks Quiet Life [OP MC, East Meets West Fantasy]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "lo-lot-ao-dai-ca-truong-toi-bi-anh-hot-luon-ve-lam-vo",
    title: "Lỡ Lột Áo Đại Ca Trường Tôi Bị Anh Hốt Luôn Về Làm Vợ",
    enMotif: "school romance",
    viMotif: "vườn trường",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "the-elf-who-would-become-a-dragon-story-complete-copyedits-in-progress",
    title: "The Elf Who Would Become A Dragon [Story Complete; Copyedits In Progress]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "toi-va-ban-than-cung-xuyen-vao-vo-cua-2-phan-dien-cuong-yeu",
    title: "Tôi Và Bạn Thân Cùng Xuyên Vào Vợ Của 2 Phản Diện Cuồng Yêu",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "reincarnated-as-a-brewer-against-my-better-judgement-book-1-complete",
    title: "Reincarnated As A Brewer (Against My Better Judgement) [Book 1 Complete]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "ngon-tinh-xuyen-khong-hay-nhat",
    title: "Ngôn Tình Xuyên Không Hay Nhất",
    enMotif: "transmigration",
    viMotif: "xuyên sách",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "sentenced-to-the-penal-mecha-battalion-but-my-copilot-is-a-beautiful-war-criminal-yuri-mecha",
    title: "Sentenced To The Penal Mecha Battalion, But My Copilot Is A Beautiful War Criminal [Yuri, Mecha]",
    enMotif: "family drama",
    viMotif: "gia đình",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "hoa-khoi-tu-nhan-minh-la-bach-nguyet-quang-cua-ca-truong",
    title: "Hoa Khôi Tự Nhận Mình Là Bạch Nguyệt Quang Của Cả Trường",
    enMotif: "school romance",
    viMotif: "vườn trường",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ca-ky-tuc-xa-trong-sinh-va-nat-mat-tra-xanh",
    title: "Cả Ký Túc Xá Trọng Sinh, Vả Nát Mặt Trà Xanh",
    enMotif: "rebirth and green tea rival",
    viMotif: "trọng sinh và trà xanh",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "the-archmage-s-second-life-as-an-introvert-op-mc-litrpg",
    title: "The Archmage's Second Life As An Introvert [OP MC, LitRPG]",
    enMotif: "family drama",
    viMotif: "gia đình",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "i-made-a-railgun-with-lightning-magic-litrpg-op-mc-isekai",
    title: "I Made A Railgun With Lightning Magic (LitRPG / OP MC / Isekai)",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "xuyen-vao-tan-phi-that-sung-toi-khien-ca-hoang-cung-chao-dao",
    title: "Xuyên Vào Tần Phi Thất Sủng Tôi Khiến Cả Hoàng Cung Chao Đảo",
    enMotif: "palace drama and family drama",
    viMotif: "cổ trang và gia đình",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "bi-nha-chong-duoi-toi-ve-lam-dai-tieu-thu-hao-mon-va-mat-tra-xanh",
    title: "Bị Nhà Chồng Đuổi, Tôi Về Làm Đại Tiểu Thư Hào Môn Vả Mặt Trà Xanh",
    enMotif: "green tea rival and rich-family romance",
    viMotif: "trà xanh và hào môn",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tat-nuoc-lanh-tra-thu-nguoi-yeu-cu-ai-ngo-toi-tat-trung-dai-ca-truong",
    title: "Tạt Nước Lạnh Trả Thù Người Yêu Cũ, Ai Ngờ Tôi Tạt Trúng Đại Ca Trường",
    enMotif: "revenge and school romance",
    viMotif: "báo thù và vườn trường",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ten-thousand-tragedies-xianxia-timeloop-book-1-stubs-on-aug-10th",
    title: "Ten Thousand Tragedies [Xianxia Timeloop] (Book 1 Stubs On Aug 10th)",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "tim-thay-nick-phu-cua-dai-ca-truong-thi-ra-anh-tham-thich-toi",
    title: "Tìm Thấy Nick Phụ Của Đại Ca Trường, Thì Ra Anh Thầm Thích Tôi",
    enMotif: "school romance",
    viMotif: "vườn trường",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "quay-ve-nam-thu-hai-sau-khi-lam-the-than-toi-qua-quyet-bo-di",
    title: "Quay Về Năm Thứ Hai Sau Khi Làm Thế Thân, Tôi Quả Quyết Bỏ Đi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "the-level-1-transmigrator-litrpg-skill-progression-book-1-complete",
    title: "The Level 1 Transmigrator [LitRPG Skill Progression] [Book 1 Complete]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "passive-aggressive-reverse-portal-invasion-litrpg-with-a-broken-build",
    title: "Passive Aggressive [Reverse Portal Invasion LitRPG With A Broken Build]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "sat-nhan-xuyen-sach-tan-sat-ca-gia-dinh-tra-xanh",
    title: "Sát Nhân Xuyên Sách Tàn Sát Cả Gia Đình Trà Xanh",
    enMotif: "transmigration, green tea rival and family drama",
    viMotif: "xuyên sách, trà xanh và gia đình",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "an-archmage-s-second-life-op-mc-litrpg-book-1-complete-stubbing-december",
    title: "An Archmage's Second Life [OP MC, LitRPG, Book 1 Complete, Stubbing December!]",
    enMotif: "family drama",
    viMotif: "gia đình",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "sau-nam-nam-toi-rut-khoi-gioi-giai-tri-su-that-lai-duoc-phoi-bay",
    title: "Sau Năm Năm Tôi Rút Khỏi Giới Giải Trí, Sự Thật Lại Được Phơi Bày",
    enMotif: "entertainment circle",
    viMotif: "showbiz",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "sau-khi-chong-alpha-thay-doi-toi-bong-thay-hang-loat-dong-binh-luan",
    title: "Sau Khi Chồng Alpha Thay Đổi, Tôi Bỗng Thấy Hàng Loạt Dòng Bình Luận",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "translating-stories-in-english",
    title: "Translating Stories In English.",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "ca-nha-dai-boss-run-so-vi-nghe-duoc-tieng-long-cua-ca-man-mo-hon",
    title: "Cả Nhà Đại Boss Run Sợ Vì Nghe Được Tiếng Lòng của Cá Mặn Mỏ Hỗn",
    enMotif: "comedy",
    viMotif: "hài hước",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-la-paparazzi-ai-cung-muon-danh-nhung-cang-chup-cang-khien-ho-hot-hon",
    title: "Tôi là Paparazzi Ai Cũng Muốn Đánh, Nhưng Càng Chụp Càng Khiến Họ Hot Hơn",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "arsenal-mage-why-does-every-weapon-give-me-a-new-skill",
    title: "Arsenal Mage! Why Does Every Weapon Give Me A New Skill?",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "clara-casewell-attorney-to-the-villainess-vol-1-complete",
    title: "Clara Casewell, Attorney To The Villainess [Vol 1 Complete]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "truc-ma-tro-ve-anh-de-nha-ghen-toi-phat-dien-roi",
    title: "Trúc Mã Trở Về, Ảnh Đế Nhà Ghen Tôi Phát Điên Rồi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ngon-tinh-trung-quoc-hay-nhat",
    title: "Ngôn Tình Trung Quốc Hay Nhất",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "me-ke-trong-sinh-roi-em-gai-tra-xanh-noi-gi-di",
    title: "Mẹ Kế Trọng Sinh Rồi, Em Gái Trà Xanh Nói Gì Đi!",
    enMotif: "rebirth, green tea rival and family drama",
    viMotif: "trọng sinh, trà xanh và gia đình",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "the-archmage-and-the-valkyr-progression-litrpg-isekai",
    title: "The Archmage And The Valkyr [Progression, LITRPG, ISEKAI]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "the-necro-industrial-revolution-kingdom-building-stubbing-book-1-by-the-end-of-aug",
    title: "The Necro-Industrial Revolution [Kingdom Building] (STUBBING BOOK 1 BY THE END OF AUG)",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "hat-tra-sua-vao-thai-tu-gia-toi-phai-lam-vo-anh-de-tra-gia",
    title: "Hất Trà Sữa Vào Thái Tử Gia, Tôi Phải Làm Vợ Ảnh Đế Trả Giá",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "i-made-a-railgun-with-lightning-magic-litrpg-op-mc-isekai-book-1-completed",
    title: "I Made A Railgun With Lightning Magic (LitRPG / OP MC / Isekai) [Book 1 Completed]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "summoned-a-hundred-years-too-late-stubbing-book-1-on-august-24th",
    title: "Summoned A Hundred Years Too Late [Stubbing Book 1 On August 24th]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "gwapong-boss-nahumaling-sa-kagandahan-ng-maid-niya-sobrang-ganda-kasi-ng-dalaga",
    title: "Gwapong Boss, Nahumaling Sa Kagandahan Ng Maid Niya! Sobrang Ganda Kasi Ng Dalaga",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "this-lady-shall-rise-to-prominance-litrpg-op-mc",
    title: "This Lady Shall Rise To Prominance! [LitRPG, OP MC]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "toi-block-thai-tu-gia-ai-ngo-anh-la-ke-nghien-vo",
    title: "Tôi Block Thái Tử Gia Ai Ngờ Anh Là Kẻ Nghiện Vợ",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "the-god-of-death-just-wants-to-quit",
    title: "The God Of Death Just Wants To Quit?!",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "role-without-a-self-impersonation-isekai-fate-manipulation",
    title: "Role Without A Self [Impersonation + Isekai + Fate Manipulation]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-toi-khong-con-canh-bao-anh-ho-ve-nhung-mon-an-nguy-hiem",
    title: "Trọng Sinh, Tôi Không Còn Cảnh Báo Anh Họ Về Những Món Ăn Nguy Hiểm",
    enMotif: "rebirth",
    viMotif: "trọng sinh",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "pembantu-rumah-tangga-yang-terjebak-cinta-dengan-pejabat",
    title: "Pembantu Rumah Tangga Yang Terjebak Cinta Dengan Pejabat",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "cerita-cinta-bertepuk-sebelah-tangan-yang-berakhir-bahagia",
    title: "Cerita Cinta Bertepuk Sebelah Tangan Yang Berakhir Bahagia",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "majaburi-vaibhav-aur-anushka-ki-prem-kahani-hindi-stories",
    title: "मजबूरी - वैभव और अनुष्का की प्रेम कहानी",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "bina-kisi-surag-ke-hatyare-ko-kaise-pakarega-jasus",
    title: "बिना किसी सुराग के हत्यारे को कैसे पकड़ेगा जासूस?",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "rwayh-ma-la-nbwh-bh-kamlh-lsandra-syraj",
    title: "ما لا نبوح به لساندرا سيراج",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "new-version-introduce-gema-hati-muda",
    title: "(New Version) Introduce Gema Hati Muda",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "jantung-aku-rusak-kar",
    title: "Jantung Aku Rusak Kar,",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "surviving-the-immortal-world-by-staying-low-key-the-rise-of-an-unlikely-cultivator",
    title: "Surviving The Immortal World By Staying Low-Key! The Rise Of An Unlikely Cultivator",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "toi-duoc-thue-ve-lam-vo-cua-ca-2-anh-em-thai-tu-gia",
    title: "Tôi Được Thuê Về Làm Vợ Của Cả 2 Anh Em Thái Tử Gia",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "dai-tieu-thu-tro-ve-la-ba-trum-y-khoa-mo-hon-nhat-thuong-hai",
    title: "Đại Tiểu Thư Trở Về là Bà Trùm Y Khoa Mỏ Hỗn Nhất Thượng Hải",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ba-trum-xa-hoi-den-xuyen-vao-thien-kim-that-mo-hon-nha-hao-mon",
    title: "Bà Trùm Xã Hội Đen Xuyên Vào Thiên Kim Thật Mỏ Hỗn Nhà Hào Môn",
    enMotif: "rich-family romance",
    viMotif: "hào môn",
    hiMotif: "अमीर परिवार की रोमांस",
    idMotif: "romansa keluarga kaya",
    arMotif: "رومانسية العائلات الثرية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "y-n-coded-effortless-beauty-life-social-butterfly-rich-romance-more",
    title: "Y/N CODED! Effortless Beauty, Life, Social Butterfly, Rich, Romance&More!",
    enMotif: "rich-family romance and suspense and mystery",
    viMotif: "hào môn và kinh dị bí ẩn",
    hiMotif: "अमीर परिवार की रोमांस और सस्पेंस और रहस्य",
    idMotif: "romansa keluarga kaya dan misteri dan ketegangan",
    arMotif: "رومانسية العائلات الثرية و التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "i-shouldn-t-have-taken-this-job-to-teach-him",
    title: "I Shouldn't Have Taken This Job To Teach Him",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "tai-sinh-toi-khoanh-tay-dung-nhin-em-gai-tu-huy-hoai-cuoc-doi",
    title: "Tái Sinh, Tôi Khoanh Tay Đứng Nhìn Em Gái Tự Hủy Hoại Cuộc Đời",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "second-life-as-a-soldier-book-1-complete",
    title: "Second Life As A Soldier [Book 1 Complete]",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "listen-to-music-while-reading",
    title: "Listen To Music While Reading",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "hoa-khoi-bat-ca-lop-di-bo-10km-toi-diem-thi-cho-may-man",
    title: "Hoa Khôi Bắt Cả Lớp Đi Bộ 10KM Tới Điểm Thi Cho May Mắn",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "i-reincarnated-as-a-druid-and-accidentally-started-an-immortal-clan",
    title: "I Reincarnated As A Druid and Accidentally Started An Immortal Clan",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "i-made-a-railgun-with-lightning-magic-litrpg",
    title: "I Made A Railgun With Lightning Magic (LitRPG",
    enMotif: "transmigration, suspense and mystery and fantasy adventure",
    viMotif: "xuyên sách, kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "दूसरी दुनिया, सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "pindah dunia, misteri dan ketegangan dan petualangan fantasi",
    arMotif: "الانتقال إلى عالم آخر, التشويق والغموض و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "aku-seharusnya-tidak-menyelamatkannya-malam-itu",
    title: "Aku Seharusnya Tidak Menyelamatkannya Malam Itu...",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "nggak-perlu-daftar-gym-pemasan-sudah-bikin-kamu-sehat",
    title: "Nggak Perlu Daftar Gym, Pemasan Sudah Bikin Kamu Sehat",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "ca-man-xuyen-thanh-nu-phu-nhung-toi-luoi-doc-ac-lam-he-thong-oiii",
    title: "Cá Mặn Xuyên Thành Nữ Phụ, Nhưng Tôi Lười Độc Ác Lắm Hệ Thống Ơiii",
    enMotif: "comedy",
    viMotif: "hài hước",
    hiMotif: "कॉमेडी",
    idMotif: "komedi",
    arMotif: "الكوميديا",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "adopted-noble-is-not-human-superhuman-in-a-medieval-fantasy-book-1-complete",
    title: "Adopted Noble Is Not Human [Superhuman In A Medieval Fantasy][Book 1 Complete]",
    enMotif: "suspense and mystery and fantasy adventure",
    viMotif: "kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "misteri dan ketegangan dan petualangan fantasi",
    arMotif: "التشويق والغموض و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-dung-nham-thien-kim-that-vua-mo-hon-vua-co-tri-thuc",
    title: "Trà Xanh Đụng Nhầm Thiên Kim Thật Vừa Mỏ Hỗn Vừa Có Tri Thức",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tu-gia-su-thanh-vo-yeu-cua-trum-truong",
    title: "Từ Gia Sư Thành Vợ Yêu Của Trùm Trường",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "headless-over-heels-a-dark-fantasy-romance-book-1-complete",
    title: "Headless Over Heels [A Dark Fantasy Romance][Book 1 Complete]",
    enMotif: "suspense and mystery and fantasy adventure",
    viMotif: "kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "misteri dan ketegangan dan petualangan fantasi",
    arMotif: "التشويق والغموض و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "seharusnya-aku-tidak-menerima-pekerjaan-ini-untuk-mengajarinya",
    title: "Seharusnya Aku Tidak Menerima Pekerjaan Ini Untuk Mengajarinya",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "dlm-aldalm-ydwm",
    title: "ضلم الضالم يدوم #",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-doi-ca-lop-khong-duoc-noi-chuyen-voi-hoc-ba",
    title: "Trà Xanh Đòi Cả Lớp Không Được Nói Chuyện Với Học Bá",
    enMotif: "green tea rival and school romance",
    viMotif: "trà xanh và vườn trường",
    hiMotif: "छल भरी प्रतिद्वंद्वी और कॉलेज रोमांस",
    idMotif: "rival bermuka dua dan romansa sekolah",
    arMotif: "المنافسة الماكرة و رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-doi-doi-cho-vi-muon-ngoi-canh-hoc-ba",
    title: "Trà Xanh Đòi Đổi Chỗ Vì Muốn Ngồi Cạnh Học Bá",
    enMotif: "green tea rival and school romance",
    viMotif: "trà xanh và vườn trường",
    hiMotif: "छल भरी प्रतिद्वंद्वी और कॉलेज रोमांस",
    idMotif: "rival bermuka dua dan romansa sekolah",
    arMotif: "المنافسة الماكرة و رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "pembaca-vs-pembaca-buku-kamu-termasuk-yang-mana",
    title: "Pembaca Vs Pembaca Buku (Kamu Termasuk Yang Mana?)",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "naraj-sahi-par-tera-hun",
    title: "नाराज सही पर तेरा हूं",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "gujarat-ke-mundra-port-ki-puri-kahani-dusare-desh-ke-aae-jahazon-men-kya-hota-hai",
    title: "Gujarat के Mundra Port की पूरी कहानी, दूसरे देश के आए जहाज़ों में क्या होता है?",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "the-worst-litrpg-story-on-royal-road-by-j-regan-is-so-bad-it-s-good",
    title: "The Worst LitRPG Story On Royal Road By J Regan Is So Bad It's Good",
    enMotif: "fantasy adventure",
    viMotif: "tiên hiệp fantasy",
    hiMotif: "फ़ैंटेसी एडवेंचर",
    idMotif: "petualangan fantasi",
    arMotif: "مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "romansa-miliarder-gelap-buku",
    title: "Romansa Miliarder Gelap (Buku )",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "in-the-library-the-cold-and-aloof-top-student-had-just-rejected-the-campus-beauty-s-confessi",
    title: "In The Library, The Cold And Aloof Top Student Had Just Rejected The Campus Beauty’s Confession...",
    enMotif: "school romance and family drama",
    viMotif: "vườn trường và gia đình",
    hiMotif: "कॉलेज रोमांस और पारिवारिक ड्रामा",
    idMotif: "romansa sekolah dan drama keluarga",
    arMotif: "رومانسية المدرسة و دراما عائلية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "my-only-familiar-is-me-a-late-blooming-evolution-story",
    title: "My Only Familiar Is Me[A Late-Blooming Evolution Story]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "khi-nam-phu-tu-bo-theo-duoi-doa-hoa-cao-ngao",
    title: "Khi Nam Phụ Từ Bỏ Theo Đuổi Đóa Hoa Cao Ngạo",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "the-worst-litrpg-story-on-royal-road",
    title: "The Worst Litrpg Story On Royal Road",
    enMotif: "fantasy adventure",
    viMotif: "tiên hiệp fantasy",
    hiMotif: "फ़ैंटेसी एडवेंचर",
    idMotif: "petualangan fantasi",
    arMotif: "مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "the-number-crunching-peasant-saves-the-world-grim-dark-slow-burn",
    title: "The Number Crunching Peasant Saves The World [Grim Dark, Slow Burn]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "reincarnation-heavenly-demon-in-a-world-of-magic",
    title: "Reincarnation Heavenly Demon In A World of Magic",
    enMotif: "suspense and mystery and fantasy adventure",
    viMotif: "kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "misteri dan ketegangan dan petualangan fantasi",
    arMotif: "التشويق والغموض و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "dil-ko-chhu-lene-vali",
    title: "दिल को छू लेने वाली",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "rht-llazwmh-wlbst-fstany-alahmr-alqsyr-bad-ally-sar-ma-wld-khalty",
    title: "رحت للعزومــة ولبســت فستانــي الأحمــر القصيــر… بعــد اللــي صــار مــع ولــد خالتــي!",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-tu-nhan-duoc-hoc-ba-day-kem-moi-toi",
    title: "Trà Xanh Tự Nhận Được Học Bá Dạy Kèm Mỗi Tối",
    enMotif: "rebirth, green tea rival and school romance",
    viMotif: "trọng sinh, trà xanh và vườn trường",
    hiMotif: "पुनर्जन्म, छल भरी प्रतिद्वंद्वी और कॉलेज रोमांस",
    idMotif: "terlahir kembali, rival bermuka dua dan romansa sekolah",
    arMotif: "العودة إلى الماضي, المنافسة الماكرة و رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "sebelum-aku-benar-benar-pergi-10",
    title: "Sebelum Aku Benar-Benar Pergi ( -10)",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "chong-toi-ban-ngay-la-giao-su-nhung-dem-deu-bat-toi-tra-bai",
    title: "Chồng Tôi Ban Ngày Là Giáo Sư, Nhưng Đêm Đều Bắt Tôi Trả Bài",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "no-one-truly-dies-in-my-dungeon",
    title: "No One Truly Dies In My Dungeon",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "ise-nahin-samajha-to-bahut-rona-parega-best-motivational-speech-hindi-video-new-life-quotes",
    title: "इसे नहीं समझा तो बहुत रोना पड़ेगा Best Motivational Speech Hindi Video New Life Quotes",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "the-unexpected-engagement-of-the-marvelous-mr-penn",
    title: "The Unexpected Engagement Of The Marvelous Mr. Penn",
    enMotif: "marriage drama and suspense and mystery",
    viMotif: "cưới gả và kinh dị bí ẩn",
    hiMotif: "शादी का ड्रामा और सस्पेंस और रहस्य",
    idMotif: "drama pernikahan dan misteri dan ketegangan",
    arMotif: "دراما الزواج و التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "to-touch-infinity-martial-arts-strategy",
    title: "To Touch Infinity [Martial Arts, Strategy]",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "hmaty-wbntha-atfqwa-alya-mkanwsh-ytwqawa-ally-hyhslhm",
    title: "حماتي وبنتها اتفقوا عليا .. مكانوش يتوقعوا اللي هيحصلهم !",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "yhbha-wld-amha-alghywwwr-wyjnnha-bghyrth-alhlwh",
    title: "يحبها ولد عمها الغيووور ويجننها بغيرته الحلوه.. !",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "theo-duoi-crush-khong-thanh-toi-vua-bo-cuoc-anh-lien-phat-dien",
    title: "Theo Đuổi Crush Không Thành, Tôi Vừa Bỏ Cuộc Anh Liền Phát Điên",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "my-boyfriend-flew-to-iceland-ahead-of-me-with-my-best-friend-before-boarding-he-called-me",
    title: "My Boyfriend Flew To Iceland Ahead Of Me With My Best Friend.Before Boarding, He Called Me...",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "a-time-loop-progression-fantasy-book-1-stubbed-book-2-stubbing-sept-9",
    title: "A Time Loop Progression Fantasy (Book 1 Stubbed, Book 2 Stubbing Sept 9!)",
    enMotif: "fantasy adventure",
    viMotif: "tiên hiệp fantasy",
    hiMotif: "फ़ैंटेसी एडवेंचर",
    idMotif: "petualangan fantasi",
    arMotif: "مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "pisah-aja-yuk-mas",
    title: "Pisah Aja Yuk, Mas?",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "cwtch-mereka-di-dijamin-seru-banget-mereka-sama-sama-anak-feb",
    title: "CWTCH. Mereka Di Dijamin Seru Banget, Mereka Sama-sama Anak FEB",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-toi-mac-ke-tra-nam-va-tra-xanh-toi-chon-ong-trum",
    title: "Trọng Sinh Tôi Mặc Kệ Tra Nam Và Trà Xanh, Tôi Chọn Ông Trùm",
    enMotif: "rebirth and green tea rival",
    viMotif: "trọng sinh và trà xanh",
    hiMotif: "पुनर्जन्म और छल भरी प्रतिद्वंद्वी",
    idMotif: "terlahir kembali dan rival bermuka dua",
    arMotif: "العودة إلى الماضي و المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "the-lich-king-reincarnates-as-a-baby",
    title: "The Lich King Reincarnates As A Baby",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "pak-bu-aku-capek",
    title: "Pak, Bu, Aku Capek",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "sovereign-of-immortals-xianxia-novel-350k-words-updated",
    title: "Sovereign Of Immortals（Xianxia Novel, 350K Words Updated.）",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "to-love-you-was-a-crime-against-reality",
    title: "To Love You Was A Crime Against Reality",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "sau-khi-toi-khong-con-quan-lay-nguoi-yeu-qua-mang-anh-ay-lai-tranh-toi",
    title: "Sau Khi Tôi Không Còn Quấn Lấy Người Yêu Qua Mạng, Anh Ấy Lại Tranh Tôi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-vua-bien-mat-khoi-tieu-thuyet-nam-chinh-lien-phat-dien-di-tim-toi",
    title: "Tôi Vừa Biến Mất Khỏi Tiểu Thuyết, Nam Chính Liền Phát Điên Đi Tìm Tôi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "babe-i-m-the-best-in-dolou-dalu-dolou-dalu-harem",
    title: "Babe, I'm The Best In Dolou Dalu [Dolou Dalu, Harem]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "my-ceo-wife-s-assistant-provoked-me-yet-she-comforted-him-after-i-beat-him-up",
    title: "My CEO Wife’s Assistant Provoked Me, Yet She Comforted Him After I Beat Him Up",
    enMotif: "rich-family romance",
    viMotif: "hào môn",
    hiMotif: "अमीर परिवार की रोमांस",
    idMotif: "romansa keluarga kaya",
    arMotif: "رومانسية العائلات الثرية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "sauteli-man-ne-rajakumari-ki-shadi-bhikhari-se-ki-phir-sach-ne-sabake-hosh-ura-die",
    title: "सौतेली माँ ने राजकुमारी की शादी भिखारी से की... फिर सच ने सबके होश उड़ा दिए!",
    enMotif: "marriage drama and family drama",
    viMotif: "cưới gả và gia đình",
    hiMotif: "शादी का ड्रामा और पारिवारिक ड्रामा",
    idMotif: "drama pernikahan dan drama keluarga",
    arMotif: "دراما الزواج و دراما عائلية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "slt-bab-001-tolong-selamat-kan-dia-pak-dokter",
    title: "SLT Bab.001. Tolong Selamat Kan Dia Pak Dokter",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "overworked-repairman-reborn-as-a-young-noble-that-everyone-thinks-he-s-weak",
    title: "Overworked Repairman Reborn As A Young Noble That Everyone Thinks He’s Weak…",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "arranged-mafia-marriage-by-bella-king",
    title: "Arranged Mafia Marriage By Bella King",
    enMotif: "marriage drama and suspense and mystery",
    viMotif: "cưới gả và kinh dị bí ẩn",
    hiMotif: "शादी का ड्रामा और सस्पेंस और रहस्य",
    idMotif: "drama pernikahan dan misteri dan ketegangan",
    arMotif: "دراما الزواج و التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-choc-nham-dai-tieu-thu-mo-hon-nhat-bac-kinh",
    title: "Trà Xanh Chọc Nhầm Đại Tiểu Thư Mỏ Hỗn Nhất Bắc Kinh",
    enMotif: "green tea rival and school romance",
    viMotif: "trà xanh và vườn trường",
    hiMotif: "छल भरी प्रतिद्वंद्वी और कॉलेज रोमांस",
    idMotif: "rival bermuka dua dan romansa sekolah",
    arMotif: "المنافسة الماكرة و رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "the-magpie-and-the-archmage-book-2-complete",
    title: "The Magpie And The Archmage [Book 2 Complete]",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "pernikahan-yang-dijodohkan-oleh-mafia",
    title: "Pernikahan Yang Dijodohkan Oleh Mafia",
    enMotif: "marriage drama and suspense and mystery",
    viMotif: "cưới gả và kinh dị bí ẩn",
    hiMotif: "शादी का ड्रामा और सस्पेंस और रहस्य",
    idMotif: "drama pernikahan dan misteri dan ketegangan",
    arMotif: "دراما الزواج و التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "sahbtha-kant-aqrb-wahdh-lyha-lkn-ally-amlth-fyha-kan-sdmh-alamr",
    title: "صاحبتها كانت أقرب واحدة ليها.. لكن اللي عملته فيها كان صدمة العمر!",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "toi-bo-thoi-quan-nguoi-thanh-mai-lai-ghen-phat-dien",
    title: "Tôi Bỏ Thói Quấn Người Thanh Mai Lại Ghen Phát Điên",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "the-ghost-of-the-wastes-op-mc-magic-school-unique-magic-system-romance",
    title: "The Ghost Of The Wastes [OP MC; Magic School, Unique Magic System; Romance]",
    enMotif: "school romance, suspense and mystery and fantasy adventure",
    viMotif: "vườn trường, kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "कॉलेज रोमांस, सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "romansa sekolah, misteri dan ketegangan dan petualangan fantasi",
    arMotif: "رومانسية المدرسة, التشويق والغموض و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "i-can-see-your-hidden-potential-a-xianxia-sect-building-litrpg",
    title: "I Can See Your Hidden Potential! (A Xianxia Sect-Building LitRPG)",
    enMotif: "suspense and mystery and fantasy adventure",
    viMotif: "kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "misteri dan ketegangan dan petualangan fantasi",
    arMotif: "التشويق والغموض و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "toi-dong-vai-thien-than-de-bach-nguyet-quang-tu-lo-ra-mong-vuot",
    title: "Tôi Đóng Vai Thiên Thần, Để Bạch Nguyệt Quang Tự Lộ Ra Móng Vuốt",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-toi-mac-ke-tra-nam-va-tra-xanh-pha-san-toi-thi-do-bac-dai",
    title: "Trọng Sinh Tôi Mặc Kệ Tra Nam Và Trà Xanh Phá Sản, Tôi Thi đỗ Bắc Đại",
    enMotif: "rebirth and green tea rival",
    viMotif: "trọng sinh và trà xanh",
    hiMotif: "पुनर्जन्म और छल भरी प्रतिद्वंद्वी",
    idMotif: "terlahir kembali dan rival bermuka dua",
    arMotif: "العودة إلى الماضي و المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ghamandi-rajakumari-ki-3-aisi-sharten-jinhen-1108-raja-rajakumar-bhi-pura-nahin-kar-pae",
    title: "घमंडी राजकुमारी की 3 ऐसी शर्तें… जिन्हें 1108 राजा-राजकुमार भी पूरा नहीं कर पाए!",
    enMotif: "palace drama",
    viMotif: "cổ trang",
    hiMotif: "राजमहल ड्रामा",
    idMotif: "drama kerajaan",
    arMotif: "دراما القصور",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "co-ay-thue-toi-lam-ban-gai-gia-roi-lai-ghen-voi-chinh-minh",
    title: "Cô Ấy Thuê Tôi Làm Bạn Gái Giả… Rồi Lại Ghen Với Chính Mình",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "rebuilding-rome-business-republic-building-book-2-complete",
    title: "Rebuilding Rome [Business/Republic Building] [Book 2 Complete]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "qi-like-tar-xianxia-progression-fantasy",
    title: "Qi Like Tar [XianXia, Progression Fantasy]",
    enMotif: "fantasy adventure",
    viMotif: "tiên hiệp fantasy",
    hiMotif: "फ़ैंटेसी एडवेंचर",
    idMotif: "petualangan fantasi",
    arMotif: "مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "alway-byn-alnbahh-alfrdyh-walajtmaayh",
    title: "الوعي .. بين النباهة الفردية والاجتماعية",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "time-looping-baby-refuses-to-die-slow-burn-litrpg-progression",
    title: "Time-Looping Baby Refuses To Die[Slow-burn LitRPG Progression]",
    enMotif: "fantasy adventure",
    viMotif: "tiên hiệp fantasy",
    hiMotif: "फ़ैंटेसी एडवेंचर",
    idMotif: "petualangan fantasi",
    arMotif: "مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "leaving-a-legacy-a-xianxia-story",
    title: "Leaving A Legacy (A Xianxia Story)",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-khong-can-ban-trai-de-em-gai-nuoi-can-de-lai-seo",
    title: "Trọng Sinh Không Cản Bạn Trai để Em Gái Nuôi Cắn để Lại Sẹo",
    enMotif: "rebirth",
    viMotif: "trọng sinh",
    hiMotif: "पुनर्जन्म",
    idMotif: "terlahir kembali",
    arMotif: "العودة إلى الماضي",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "sau-khi-ke-qua-duong-la-toi-doi-chia-tay-nam-chinh-han-phat-dien",
    title: "Sau Khi Kẻ Qua Đường là Tôi Đòi Chia Tay Nam Chính, Hắn Phát Điên",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "the-than-cho-chi-gai-toi-duoc-nha-chong-chong-lung-va-mat-tra-xanh",
    title: "Thế Thân cho Chị Gái, Tôi Được Nhà Chồng Chống Lưng Vả Mặt Trà Xanh",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "nadi-kinare-rahane-vali-do-bahanon-ki-kismat-aisi-chamaki-ki-pura-ganv-hairan-rah-gaya",
    title: "नदी किनारे रहने वाली दो बहनों की किस्मत ऐसी चमकी कि पूरा गांव हैरान रह गया",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "toi-ca-man-mo-hon-nhung-dai-boss-lai-cang-nghien-toi",
    title: "Tôi Cá Mặn Mỏ Hỗn Nhưng Đại Boss Lại Càng Nghiện Tôi",
    enMotif: "comedy",
    viMotif: "hài hước",
    hiMotif: "कॉमेडी",
    idMotif: "komedi",
    arMotif: "الكوميديا",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-toi-mac-ke-em-gai-lay-chong-pha-san",
    title: "Trọng Sinh Tôi Mặc Kệ Em Gái Lấy Chồng Phá Sản",
    enMotif: "rebirth",
    viMotif: "trọng sinh",
    hiMotif: "पुनर्जन्म",
    idMotif: "terlahir kembali",
    arMotif: "العودة إلى الماضي",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-khong-theo-duoi-nua-anh-lai-ghen-dien-roi",
    title: "Tôi Không Theo Đuổi Nữa Anh Lại Ghen Điên Rồi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "death-s-job-reaper-litrpg-weak-to-strong",
    title: "Death's Job [Reaper LitRPG/Weak To Strong]",
    enMotif: "fantasy adventure",
    viMotif: "tiên hiệp fantasy",
    hiMotif: "फ़ैंटेसी एडवेंचर",
    idMotif: "petualangan fantasi",
    arMotif: "مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "vo-nho-xinh-dep-cua-toi-that-ra-la-dai-thieu-gia",
    title: "Vợ Nhỏ Xinh Đẹp Của Tôi Thật Ra Là Đại Thiếu Gia",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "bilyonaryong-kauuwi-lang-sa-pinas-na-love-at-first-sight-sa-kasambahay-na-mistulang-anghel-s",
    title: "Bilyonaryong Kauuwi Lang Sa Pinas, Na LOVE AT FIRST SIGHT Sa KASAMBAHAY Na Mistulang Anghel Sa Ganda",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "iphone-ki-jid-men-ujara-pura-parivar-old-video-dekh-ro-pare-log",
    title: "IPhone की जिद में उजड़ा पूरा परिवार, Old Video देख रो पड़े लोग",
    enMotif: "family drama and suspense and mystery",
    viMotif: "gia đình và kinh dị bí ẩn",
    hiMotif: "पारिवारिक ड्रामा और सस्पेंस और रहस्य",
    idMotif: "drama keluarga dan misteri dan ketegangan",
    arMotif: "دراما عائلية و التشويق والغموض",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "nam-than-hoc-ba-la-vi-hon-phu-nuoi-tu-be-cua-toi",
    title: "Nam Thần Học Bá Là Vị Hôn Phu Nuôi Từ Bé Của Tôi",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "aalu-ne-pure-ganv-ki-madad-ki-ai-vegetable-storyvegetable-story",
    title: "आलू ने पूरे गाँव की मदद की Ai Vegetable Storyvegetable Story",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "dwstwyfsky-mn-afdl-aamalh",
    title: "دوستويفسكي (من أفضل أعماله",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "cong-luoc-that-bai-nu-phu-toi-day-khong-them-dien-nua",
    title: "【 】công Lược Thất Bại, Nữ Phụ Tôi Đây Không Thèm Diễn Nữa",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hocus-pocus-hypothesis-a-scientific-isekai",
    title: "Hocus, Pocus, Hypothesis [A Scientific Isekai]",
    enMotif: "transmigration",
    viMotif: "xuyên sách",
    hiMotif: "दूसरी दुनिया",
    idMotif: "pindah dunia",
    arMotif: "الانتقال إلى عالم آخر",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "coreless-is-complete-at-330k-words",
    title: "Coreless Is Complete At ~330k Words)",
    enMotif: "fantasy adventure",
    viMotif: "tiên hiệp fantasy",
    hiMotif: "फ़ैंटेसी एडवेंचर",
    idMotif: "petualangan fantasi",
    arMotif: "مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "me-trum-truong-vi-dep-trai-ai-ngo-mot-vet-seo-khien-toi-tinh-ngo",
    title: "Mê Trùm Trường Vì Đẹp Trai, Ai Ngờ Một Vết Sẹo Khiến Tôi Tỉnh Ngộ",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "so-toi-bo-roi-na9-lai-xich-chan-toi-de-cuong-ep-yeu-tiep-roi",
    title: "Sợ Tôi Bỏ Rơi, Na9 Lại Xích Chân Tôi Để Cưỡng Ép Yêu Tiếp Rồi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "buat-kamu-yg-suka-baca-jgn-sampai-ketinggalan-karna-belum-ini",
    title: "Buat Kamu Yg Suka Baca , Jgn Sampai Ketinggalan Karna Belum Ini",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "please-don-t-eat-the-guinea-pig",
    title: "Please Don't Eat The Guinea Pig",
    enMotif: "transmigration",
    viMotif: "xuyên sách",
    hiMotif: "दूसरी दुनिया",
    idMotif: "pindah dunia",
    arMotif: "الانتقال إلى عالم آخر",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "savant-barbarian-litrpg-adventure-kingdom-tribe-building",
    title: "Savant Barbarian [LitRPG Adventure, Kingdom(Tribe)-building]",
    enMotif: "fantasy adventure",
    viMotif: "tiên hiệp fantasy",
    hiMotif: "फ़ैंटेसी एडवेंचर",
    idMotif: "petualangan fantasi",
    arMotif: "مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-ke-chi-dau-ren-luyen-chau-trai-thanh-tong-tai-lanh-khoc-yeu-nang",
    title: "Trọng Sinh Kệ Chị Dâu Rèn Luyện Cháu Trai Thành Tổng Tài Lãnh Khốc Yêu Nàng",
    enMotif: "rebirth and rich-family romance",
    viMotif: "trọng sinh và hào môn",
    hiMotif: "पुनर्जन्म और अमीर परिवार की रोमांस",
    idMotif: "terlahir kembali dan romansa keluarga kaya",
    arMotif: "العودة إلى الماضي و رومانسية العائلات الثرية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "lord-of-the-mysteries-the-other-impacts-of-the-purge",
    title: "Lord Of The Mysteries & The Other Impacts Of The Purge",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "sau-khi-bi-bo-roi-toi-khien-anh-quy-xuong",
    title: "Sau Khi Bị Bỏ Rơi Tôi Khiến Anh Quỳ Xuống",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "giua-loan-the-toi-om-thai-chay-khoi-thieu-soai",
    title: "Giữa Loạn Thế, Tôi Ôm Thai Chạy Khỏi Thiếu Soái",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-mac-ke-em-gai-muon-lam-thieu-phu-nhan-toi-chon-lam-ti-phu",
    title: "Trọng Sinh Mặc Kệ Em Gái Muốn Làm Thiếu Phu Nhân, Tôi Chọn Làm Tỉ Phú",
    enMotif: "rebirth",
    viMotif: "trọng sinh",
    hiMotif: "पुनर्जन्म",
    idMotif: "terlahir kembali",
    arMotif: "العودة إلى الماضي",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ca-lop-hoc-ba-cung-va-mat-tra-xanh",
    title: "Cả Lớp Học Bá Cùng Vả Mặt Trà Xanh",
    enMotif: "rebirth, green tea rival and school romance",
    viMotif: "trọng sinh, trà xanh và vườn trường",
    hiMotif: "पुनर्जन्म, छल भरी प्रतिद्वंद्वी और कॉलेज रोमांस",
    idMotif: "terlahir kembali, rival bermuka dua dan romansa sekolah",
    arMotif: "العودة إلى الماضي, المنافسة الماكرة و رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "reincarnated-as-a-mage-i-learned-magic-is-a-curse",
    title: "Reincarnated As A Mage, I Learned Magic Is A Curse",
    enMotif: "suspense and mystery and fantasy adventure",
    viMotif: "kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "misteri dan ketegangan dan petualangan fantasi",
    arMotif: "التشويق والغموض و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "mstfa-mhmwd-mn-amta-ma-qrat",
    title: "مصطفى محمود (من أمتع ما قرأت)",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "five-element-sovereign-xianxia-op-mc",
    title: "Five Element Sovereign [Xianxia] [OP MC]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "jis-beti-ko-kamajor-samajha-vahi-ias-banakar-lauti-to",
    title: "जिस बेटी को कमजोर समझा, वही Ias बनकर लौटी तो…",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "tra-nam-hien-than-cho-tra-xanh-lai-muon-toi-nuoi-ca-doi",
    title: "Tra Nam Hiến Thận Cho Trà Xanh, Lại Muốn Tôi Nuôi Cả Đời",
    enMotif: "rebirth and green tea rival",
    viMotif: "trọng sinh và trà xanh",
    hiMotif: "पुनर्जन्म और छल भरी प्रतिद्वंद्वी",
    idMotif: "terlahir kembali dan rival bermuka dua",
    arMotif: "العودة إلى الماضي و المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "o-nho-nha-thanh-mai-toi-thanh-ngoai-le-cua-trum-truong",
    title: "Ở Nhờ Nhà Thanh Mai, Tôi Thành Ngoại Lệ Của Trùm Trường",
    enMotif: "school romance and suspense and mystery",
    viMotif: "vườn trường và kinh dị bí ẩn",
    hiMotif: "कॉलेज रोमांस और सस्पेंस और रहस्य",
    idMotif: "romansa sekolah dan misteri dan ketegangan",
    arMotif: "رومانسية المدرسة و التشويق والغموض",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "i-reincarnated-as-the-villainous-consort-so-i-retired-to-eat-sleep-and-confuse-the-emperor",
    title: "I Reincarnated As The Villainous Consort, So I Retired To Eat, Sleep, And Confuse The Emperor",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "comments-make-fun-of-y-n",
    title: "Comments Make Fun Of Y/N",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "the-system-maker-a-programmer-s-diy-litrpg-weak-to-strong",
    title: "The System Maker [A Programmer's DIY LitRPG / Weak To Strong]",
    enMotif: "suspense and mystery and fantasy adventure",
    viMotif: "kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "misteri dan ketegangan dan petualangan fantasi",
    arMotif: "التشويق والغموض و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "throne-of-time-magical-academy-time-loop-mystery",
    title: "Throne Of Time [Magical Academy, Time Loop, Mystery]",
    enMotif: "suspense and mystery and fantasy adventure",
    viMotif: "kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "misteri dan ketegangan dan petualangan fantasi",
    arMotif: "التشويق والغموض و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "shiv-parvati-ek-deh-men-kyon-samae-tin-pairon-vale-rishi-bhringi-ka-rahasy",
    title: "शिव-पार्वती एक देह में क्यों समाए? तीन पैरों वाले ऋषि भृंगी का रहस्य",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "grub-of-the-ironfang-goblin-mc-multiple-mc-litrpg-progression-books-1-2-complete-500k-word-b",
    title: "Grub Of The Ironfang [Goblin MC] [Multiple MC] [LitRPG/Progression] [Books 1 & 2 Complete] [500K+ Word Backlog]",
    enMotif: "fantasy adventure",
    viMotif: "tiên hiệp fantasy",
    hiMotif: "फ़ैंटेसी एडवेंचर",
    idMotif: "petualangan fantasi",
    arMotif: "مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "the-legendary-demon-hunter-s-cursed-brother-progression-fantasy-isekai-system",
    title: "The Legendary Demon Hunter’s Cursed Brother [Progression Fantasy • Isekai • System]",
    enMotif: "transmigration and fantasy adventure",
    viMotif: "xuyên sách và tiên hiệp fantasy",
    hiMotif: "दूसरी दुनिया और फ़ैंटेसी एडवेंचर",
    idMotif: "pindah dunia dan petualangan fantasi",
    arMotif: "الانتقال إلى عالم آخر و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "jasusi-kahani-qatal-ka-rahasy",
    title: "जासूसी कहानी- क़तल का रहस्य",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-toi-khong-can-ca-nha-chong-cu-di-mien-bac-ma-huong-phuc",
    title: "Trọng Sinh Tôi Không Cản, Cả Nhà Chồng Cứ Đi Miến Bắc Mà Hưởng Phúc",
    enMotif: "rebirth",
    viMotif: "trọng sinh",
    hiMotif: "पुनर्जन्म",
    idMotif: "terlahir kembali",
    arMotif: "العودة إلى الماضي",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "should-smut-be-allowed-on-a-platform-used-by-teens",
    title: "Should Smut Be Allowed On A Platform Used By Teens?",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "qbl-jwazy-aktshft-sr-an-amy-ally-hsl-badha-ghyr-hyaty-klha",
    title: "قبل جوازي اكتشفت سر عن أمي.. اللي حصل بعدها غير حياتي كلها!",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "srkht-bwjh-wld-amy-maahbk-sktny-bbwsh-wqfl-albab-yly-sar-sdmny",
    title: "صرخت بوجه ولد عمي ماأحبك سكتني ببوسة وقفل الباب يلي صار صدمني",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "lost-and-found-warhammer-40k-si",
    title: "Lost And Found (Warhammer 40k SI)",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-dung-ngay-em-ho-gap-nan-toi-tu-choi-ganh-hoa-thay-ca-nha",
    title: "Trọng Sinh Đúng Ngày Em Họ Gặp Nạn, Tôi Từ Chối Gánh Họa Thay Cả Nhà",
    enMotif: "rebirth",
    viMotif: "trọng sinh",
    hiMotif: "पुनर्जन्म",
    idMotif: "terlahir kembali",
    arMotif: "العودة إلى الماضي",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "the-level-1-transmigrator-litrpg-skill-progression-book-2-written",
    title: "The Level 1 Transmigrator [LitRPG Skill Progression] [Book 2 Written]",
    enMotif: "suspense and mystery and fantasy adventure",
    viMotif: "kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "misteri dan ketegangan dan petualangan fantasi",
    arMotif: "التشويق والغموض و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-toi-mac-ke-tra-nam-theo-tra-xanh-toi-cung-trum-truong-thi-do-dai-hoc",
    title: "Trọng Sinh Tôi Mặc Kệ Tra Nam Theo Trà Xanh, Tôi Cùng Trùm Trường Thi đỗ Đại Học",
    enMotif: "rebirth, green tea rival and school romance",
    viMotif: "trọng sinh, trà xanh và vườn trường",
    hiMotif: "पुनर्जन्म, छल भरी प्रतिद्वंद्वी और कॉलेज रोमांस",
    idMotif: "terlahir kembali, rival bermuka dua dan romansa sekolah",
    arMotif: "العودة إلى الماضي, المنافسة الماكرة و رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-pha-am-muu-trao-con-cua-tra-xanh-va-mat-thang-con-phan-boi",
    title: "Tôi Phá Âm Mưu Tráo Con của Trà Xanh, Vả Mặt Thằng Con Phản Bội",
    enMotif: "green tea rival and family drama",
    viMotif: "trà xanh và gia đình",
    hiMotif: "छल भरी प्रतिद्वंद्वी और पारिवारिक ड्रामा",
    idMotif: "rival bermuka dua dan drama keluarga",
    arMotif: "المنافسة الماكرة و دراما عائلية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "a-journey-of-black-and-red",
    title: "A Journey of Black and Red",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "a-mage-regressor-litrpg-stubbing-october-20th",
    title: "A Mage Regressor LitRPG [STUBBING OCTOBER 20TH]",
    enMotif: "suspense and mystery and fantasy adventure",
    viMotif: "kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "misteri dan ketegangan dan petualangan fantasi",
    arMotif: "التشويق والغموض و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-roi-toi-luoi-den-muc-tra-xanh-phat-hoang",
    title: "Trọng Sinh Rồi, Tôi Lười Đến Mức Trà Xanh Phát Hoảng",
    enMotif: "rebirth and green tea rival",
    viMotif: "trọng sinh và trà xanh",
    hiMotif: "पुनर्जन्म और छल भरी प्रतिद्वंद्वी",
    idMotif: "terlahir kembali dan rival bermuka dua",
    arMotif: "العودة إلى الماضي و المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hon-uoc-tu-be-voi-ong-trum-hac-bang",
    title: "Hôn Ước Từ Bé với Ông Trùm Hắc Bang",
    enMotif: "marriage drama",
    viMotif: "cưới gả",
    hiMotif: "शादी का ड्रामा",
    idMotif: "drama pernikahan",
    arMotif: "دراما الزواج",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "detective-story-qatl-ka-rahasy",
    title: "Detective Story- क़त्ल का रहस्य",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "andma-ythwl-alhb-ila-asr-la-mfr-mnh",
    title: "عندما يتحول الحب إلى أسر لا مفر منه",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "ga-thay-em-gai-toi-duoc-me-chong-cung-tan-noc",
    title: "Gả Thay Em Gái, Tôi Được Mẹ Chồng Cưng Tận Nóc",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ga-thay-chi-gai-toi-duoc-thai-tu-gia-cung-chieu",
    title: "Gả Thay Chị Gái, Tôi Được Thái Tử Gia Cưng Chiều",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ajatha-krysty-akhtfa-khadmh-ythwl-ila-wahdh-mn-akthr-aljraym-itharh",
    title: "اجاثا كريستي (اختفاء خادمة يتحول إلى واحدة من أكثر الجرائم إثارة!)",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "how-to-get-text-to-speech-on-2025-new-method-a-step-by-step-guide",
    title: "How To Get Text-to-Speech On 2025 [New Method] A Step-by-Step Guide",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "x-lofi-girl-presents-lofi-beats-to-write-read-to",
    title: "X Lofi Girl Presents Lofi Beats To Write/read To",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "cara-upload-cerita-dan-optimasinya-agar-banyak-yang-baca-2020",
    title: "Cara Upload Cerita Dan Optimasinya Agar Banyak Yang Baca ( 2020 )",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "an-archmage-s-second-life-op-mc-litrpg-book-1-complete",
    title: "An Archmage's Second Life [OP MC, LitRPG, Book 1 Complete!]",
    enMotif: "family drama, suspense and mystery and fantasy adventure",
    viMotif: "gia đình, kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "पारिवारिक ड्रामा, सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "drama keluarga, misteri dan ketegangan dan petualangan fantasi",
    arMotif: "دراما عائلية, التشويق والغموض و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "awakening-in-the-altered-world-litrpg-isekai",
    title: "Awakening In The Altered World [LitRPG Isekai]",
    enMotif: "transmigration and fantasy adventure",
    viMotif: "xuyên sách và tiên hiệp fantasy",
    hiMotif: "दूसरी दुनिया और फ़ैंटेसी एडवेंचर",
    idMotif: "pindah dunia dan petualangan fantasi",
    arMotif: "الانتقال إلى عالم آخر و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "jis-ghamandi-laraki-ne-mujhe-garib-samajhakar-bejjati-ki-usake-hi-pita-ne",
    title: "जिस घमण्डी लड़की ने मुझे गरीब समझकर बेज्जती की उसके ही पिता ने...",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "va-mat-ban-cung-phong-nao-yeu-duong-voi-ga-dau-bep-can-tin",
    title: "Vả Mặt Bạn Cùng Phòng Não Yêu Đương Với Gã Đầu Bếp Căn Tin",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "the-lich-king-reincarnates-as-a-baby-b1-stubbing-oct-3rd",
    title: "The Lich King Reincarnates As A Baby [B1 STUBBING OCT 3RD]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "tieng-long-mo-hon-cua-ca-man-vo-tri-bi-ca-nha-hao-mon-nghe-thay",
    title: "Tiếng Lòng Mỏ Hỗn của Cá Mặn Vô Tri Bị Cả Nhà Hào Môn Nghe Thấy",
    enMotif: "rich-family romance and comedy",
    viMotif: "hào môn và hài hước",
    hiMotif: "अमीर परिवार की रोमांस और कॉमेडी",
    idMotif: "romansa keluarga kaya dan komedi",
    arMotif: "رومانسية العائلات الثرية و الكوميديا",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ca-nha-trong-sinh-va-mat-tra-xanh",
    title: "Cả Nhà Trọng Sinh Vả Mặt Trà Xanh",
    enMotif: "rebirth, green tea rival and comedy",
    viMotif: "trọng sinh, trà xanh và hài hước",
    hiMotif: "पुनर्जन्म, छल भरी प्रतिद्वंद्वी और कॉमेडी",
    idMotif: "terlahir kembali, rival bermuka dua dan komedi",
    arMotif: "العودة إلى الماضي, المنافسة الماكرة و الكوميديا",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "trung-sinh-toi-vo-tac-thanh-cho-tra-xanh-gia-mao-va-mat-thang-ngu",
    title: "Trùng Sinh Tôi Vờ Tác Thành cho Trà Xanh Giả Mạo, Vả Mặt Thằng Ngu",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "kanisan-x-wishes-and-dreams",
    title: "Kanisan X Wishes and Dreams",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "the-wixx-chronicles-progression-litrpg-isekai",
    title: "The Wixx Chronicles [Progression, LITRPG, ISEKAI]",
    enMotif: "transmigration and fantasy adventure",
    viMotif: "xuyên sách và tiên hiệp fantasy",
    hiMotif: "दूसरी दुनिया और फ़ैंटेसी एडवेंचर",
    idMotif: "pindah dunia dan petualangan fantasi",
    arMotif: "الانتقال إلى عالم آخر و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "tales-of-the-endless-empire-litrpg-apocalypse",
    title: "Tales Of The Endless Empire [LitRPG Apocalypse]",
    enMotif: "fantasy adventure",
    viMotif: "tiên hiệp fantasy",
    hiMotif: "फ़ैंटेसी एडवेंचर",
    idMotif: "petualangan fantasi",
    arMotif: "مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "nu-s-a-t-thu-mo-hon-xuyen-vao-thien-kim-that-bi-bat-nat-nha-hao-mon",
    title: "Nữ S.á.t Thủ Mỏ Hỗn Xuyên Vào Thiên Kim Thật Bị Bắt Nạt Nhà Hào Môn",
    enMotif: "rich-family romance",
    viMotif: "hào môn",
    hiMotif: "अमीर परिवार की रोमांस",
    idMotif: "romansa keluarga kaya",
    arMotif: "رومانسية العائلات الثرية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "max-level-vampire-rebuilds-the-demon-kingdom",
    title: "Max Level Vampire Rebuilds the Demon Kingdom",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "shadi-ke-din-dulha-bhag-gaya-phir-ceo-ne-dulhan-se-kar-li-shadi",
    title: "शादी के दिन दूल्हा भाग गया, फिर Ceo ने दुल्हन से कर ली शादी",
    enMotif: "rich-family romance and marriage drama",
    viMotif: "hào môn và cưới gả",
    hiMotif: "अमीर परिवार की रोमांस और शादी का ड्रामा",
    idMotif: "romansa keluarga kaya dan drama pernikahan",
    arMotif: "رومانسية العائلات الثرية و دراما الزواج",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "the-artificer-s-guide-to-the-apocalypse",
    title: "The Artificer's Guide To The Apocalypse",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "trung-sinh-toi-chon-nam-phu-de-yeu",
    title: "Trùng Sinh, Tôi Chọn Nam Phụ Để Yêu",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hoa-ra-ke-thu-tu-be-lai-rat-nghien-toi",
    title: "Hóa Ra Kẻ Thù Từ Bé Lại Rất Nghiện Tôi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ditinggalkan-tunangan-tak-punya-uang-aku-tak-menyangka-putri-konglomerat-diam-diam-mencintai",
    title: "Ditinggalkan Tunangan Tak Punya Uang, Aku Tak Menyangka Putri Konglomerat Diam-Diam Mencintaiku",
    enMotif: "rich-family romance and marriage drama",
    viMotif: "hào môn và cưới gả",
    hiMotif: "अमीर परिवार की रोमांस और शादी का ड्रामा",
    idMotif: "romansa keluarga kaya dan drama pernikahan",
    arMotif: "رومانسية العائلات الثرية و دراما الزواج",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "kashmir-men-ajib-hatya",
    title: "कश्मीर में अजीब हत्या",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "dosen-dinginku-bos-mafia-menikahi-putri-kiai-demi-siasat-dendam-malah-berlutut-di-sepertiga",
    title: "DOSEN DINGINKU BOS MAFIA‼ Menikahi Putri Kiai Demi Siasat Dendam Malah Berlutut Di Sepertiga Malam…",
    enMotif: "marriage drama and suspense and mystery",
    viMotif: "cưới gả và kinh dị bí ẩn",
    hiMotif: "शादी का ड्रामा और सस्पेंस और रहस्य",
    idMotif: "drama pernikahan dan misteri dan ketegangan",
    arMotif: "دراما الزواج و التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "ascension-of-the-primalist-a-tamer-class-litrpg",
    title: "Ascension Of The Primalist [A Tamer Class, LitRPG]",
    enMotif: "suspense and mystery and fantasy adventure",
    viMotif: "kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "misteri dan ketegangan dan petualangan fantasi",
    arMotif: "التشويق والغموض و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "akabar-ke-darabar-ka-sabase-chatur-mantri-birabal-achanak-bagadad-kyon-gaya-akbar-birbal",
    title: "अकबर के दरबार का सबसे चतुर मंत्री, बीरबल अचानक बगदाद क्यों गया? Akbar Birbal",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "andma-la-ykwn-alhb-kafya",
    title: "عندما لا يكون الحب كافيًا",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "quen-tat-mic-treu-dai-ca-truong-toi-bi-anh-bat-ve-lam-vo",
    title: "Quên Tắt Mic Trêu Đại Ca Trường, Tôi Bị Anh Bắt Về Làm Vợ",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "sau-khi-em-chet-anh-co-vui-khong",
    title: "Sau Khi Em Chết, Anh Có Vui Không",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "sau-khi-livestream-huyen-hoc-an-dua-toi-bao-hong-toan-mang",
    title: "Sau Khi Livestream Huyền Học Ăn Dưa Tôi Bạo Hồng Toàn Mạng",
    enMotif: "school romance and entertainment circle",
    viMotif: "vườn trường và showbiz",
    hiMotif: "कॉलेज रोमांस और शोबिज़",
    idMotif: "romansa sekolah dan dunia hiburan",
    arMotif: "رومانسية المدرسة و عالم الشهرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hoa-khoi-tu-nhan-minh-la-vo-hoi-nho-cua-nam-than",
    title: "Hoa Khôi Tự Nhận Mình là Vợ Hồi Nhỏ của Nam Thần",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "disuruh-baca-ledib-x-ayoncakra-malah-aku-kena-mental",
    title: "Disuruh Baca @ledib X @ayoncakra Malah Aku Kena Mental !",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "hoa-khoi-tho-doc-vi-mac-ao-dong-phuc-triet-eo-het-co",
    title: "Hoa Khôi Thở Dốc Vì Mặc Áo Đồng Phục Triết Eo Hết Cỡ",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "the-primordial-vampire-of-house-vaust",
    title: "The Primordial Vampire of House Vaust",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "sau-khi-toi-ngung-theo-duoi-hotboy-lanh-lung-phat-dien-di-tim-toi",
    title: "Sau Khi Tôi Ngừng Theo Đuổi, Hotboy Lạnh Lùng Phát Điên Đi Tìm Tôi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "phao-hoi-bi-van-nguoi-ghet-trong-tieu-thuyet-doan-sung-khong-them-tranh-gianh-nua",
    title: "Pháo Hôi Bị Vạn Người Ghét Trong Tiểu Thuyết Đoàn Sủng Không Thèm Tranh Giành Nữa",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tak-berdaya-1-dari-2-trilogi-tak-berdaya",
    title: "Tak Berdaya 1 Dari 2 [Trilogi Tak Berdaya",
    enMotif: "suspense and mystery and fantasy adventure",
    viMotif: "kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "misteri dan ketegangan dan petualangan fantasi",
    arMotif: "التشويق والغموض و مغامرات خيالية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "pati-ne-patni-ko-puri-aazadi-di-phir-vahi-aazadi-usaka-ghar-ujar-gai",
    title: "पति ने पत्नी को पूरी आज़ादी दी… फिर वही आज़ादी उसका घर उजाड़ गई!",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "vi-hon-the-yeu-duoi-cua-thai-tu-gia-hoa-ra-la-sat-thu-khet-tieng",
    title: "Vị Hôn Thê Yếu Đuối Của Thái Tử Gia Hoá Ra Là Sát Thủ Khét Tiếng",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "raja-bhoj-ke-darabar-men-bakare-ke-panch-jute-parhane-ka-rahasy",
    title: "राजा भोज के दरबार में बकरे के पांच जूते पढ़ने का रहस्य",
    enMotif: "palace drama and suspense and mystery",
    viMotif: "cổ trang và kinh dị bí ẩn",
    hiMotif: "राजमहल ड्रामा और सस्पेंस और रहस्य",
    idMotif: "drama kerajaan dan misteri dan ketegangan",
    arMotif: "دراما القصور و التشويق والغموض",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "a-sorcerer-s-tale-ch-1-360-adventure-reincarnation-magic",
    title: "A Sorcerer's Tale Ch 1-360 (Adventure, Reincarnation, Magic)",
    enMotif: "suspense and mystery and fantasy adventure",
    viMotif: "kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "misteri dan ketegangan dan petualangan fantasi",
    arMotif: "التشويق والغموض و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "kontrak-nikah-360-hari-bersama-mas-dokter",
    title: "Kontrak Nikah 360 Hari Bersama Mas Dokter",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "rekomendasi-fiksi-remaja-sadboy-bikin-baper",
    title: "Rekomendasi Fiksi Remaja SadBoy Bikin BAPER..!!!",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "zwjwny-wld-khalty-alasby-ghsb-wma-twqat-yqlb-hnwn-fy-awl-lylh",
    title: "زوجوني ولد خالتي العصبي غصب.. وما توقعت يقلب حنون في أول ليلة!",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-bi-ao-tuong-choc-nham-bao-boi-mo-hon-nhat-gioi-thuong-luu",
    title: "Trà Xanh Bị Ảo Tưởng Chọc Nhầm Bảo Bối Mỏ Hỗn Nhất Giới Thượng Lưu",
    enMotif: "green tea rival and school romance",
    viMotif: "trà xanh và vườn trường",
    hiMotif: "छल भरी प्रतिद्वंद्वी और कॉलेज रोमांस",
    idMotif: "rival bermuka dua dan romansa sekolah",
    arMotif: "المنافسة الماكرة و رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "sdaqh-altfwlh-zwaj-balakrah-rwayh-rwmansa-qsh-kamlh-rwmansy-drama-qsh-ma-fnjan-qhwh",
    title: "صداقه الطفوله زواج بالاكراه روايه رومانسى قصه كامله رومانسي دراما -قصه مع_فنجان_قهوه",
    enMotif: "marriage drama",
    viMotif: "cưới gả",
    hiMotif: "शादी का ड्रामा",
    idMotif: "drama pernikahan",
    arMotif: "دراما الزواج",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "cerita-mendadak-hilang-dihapus-atau-error-februari-2020-cara-balikinnya-gimana",
    title: "Cerita Mendadak Hilang Dihapus Atau Error Februari 2020? Cara Balikinnya Gimana?",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "qsty-ma-sahb-rajly-mtany-w-brany-dakshy-andw-zwyn-bzaf",
    title: "قصتي مع صاحب راجلي متعني و برعني داكشي عندو زوين بزاف",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "thu-ca-man-lo-treu-canh-sat-ngam-va-cai-ket-om-bau-bo-tron",
    title: "Thụ Cá Mặn Lỡ Trêu Cảnh Sát Ngầm Và Cái Kết Ôm Bầu Bỏ Trốn!",
    enMotif: "comedy",
    viMotif: "hài hước",
    hiMotif: "कॉमेडी",
    idMotif: "komedi",
    arMotif: "الكوميديا",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "raja-ne-aadhi-rat-apani-beti-ki-shadi-ek-pagal-se-karai-agali-subah-ek-rajakumar-se",
    title: "राजा ने आधी रात अपनी बेटी की शादी एक पागल से कराई,अगली सुबह एक राजकुमार से",
    enMotif: "marriage drama and palace drama",
    viMotif: "cưới gả và cổ trang",
    hiMotif: "शादी का ड्रामा और राजमहल ड्रामा",
    idMotif: "drama pernikahan dan drama kerajaan",
    arMotif: "دراما الزواج و دراما القصور",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "apane-hi-pati-se-bichhar-gai-indira-aur-phir-usi-ke-ghar-pahunchi",
    title: "अपने ही पति से बिछड़ गई इंदिरा… और फिर उसी के घर पहुँची!",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "tieu-thuyet-tinh-yeu-nhat-dinh-phai-nghe-1-lan-trong-doi",
    title: "Tiểu Thuyết Tình Yêu Nhất Định Phải Nghe 1 Lần Trong Đời",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ganv-ki-garib-silai-karane-vali-laraki-se-huaa-shahar-men-rahane-vale-larake-ko-pyar",
    title: "गांव की गरीब सिलाई करने वाली लड़की से हुआ शहर में रहने वाले लड़के को प्यार",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "alnda-wakbr-kdhbh-fy-alaalm",
    title: "النداء وأكبر كذبة في العالم",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "alandmam-ila-alqaflh-almtjhh-llshra",
    title: "الانضمام إلى القافلة المتجهة للصحراء",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "reverse-engineered-magic-title-trait-collecting-battle-grinding-post-apoc-system-apocalypse",
    title: "Reverse Engineered Magic [Title/Trait Collecting, Battle Grinding, Post-apoc System Apocalypse]",
    enMotif: "suspense and mystery and fantasy adventure",
    viMotif: "kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "misteri dan ketegangan dan petualangan fantasi",
    arMotif: "التشويق والغموض و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "hon-me-10-nam-ba-dua-em-van-so-chi-gai",
    title: "Hôn Mê 10 Năm Ba Đưa Em Vẫn Sợ Chị Gái",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "my-sheriff-wife-handcuffed-our-10-year-old-son-during-a-flood",
    title: "My Sheriff Wife Handcuffed Our 10-Year-Old Son During A Flood",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "everyone-thought-i-was-weak-until-i-cast-a-million-fireballs-litrpg-epic-progression",
    title: "Everyone Thought I Was Weak, Until I Cast A Million Fireballs! (LITRPG/EPIC PROGRESSION)",
    enMotif: "suspense and mystery and fantasy adventure",
    viMotif: "kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "misteri dan ketegangan dan petualangan fantasi",
    arMotif: "التشويق والغموض و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "qatl-klma-qtat-lh-rasa-nbtt-lh-rasan",
    title: "قاتل كلما قُطعت له رأسًا نبتت له رأسان",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "thien-kim-gia-dung-khoc-nua-ca-nha-nghe-het-tieng-long-cua-toi-roi",
    title: "Thiên Kim Giả Đừng Khóc Nữa, Cả Nhà Nghe Hết Tiếng Lòng Của Tôi Rồi!",
    enMotif: "emotional angst",
    viMotif: "ngược tâm",
    hiMotif: "दर्द भरी कहानी",
    idMotif: "kisah pilu",
    arMotif: "الحكايات الموجعة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "shbh-almlk-wsr-aljrymh-alkbra",
    title: "شبح الملك وسر الجريمة الكبرى",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "lost-divinity-reincarnation-litrpg-death-magic",
    title: "Lost Divinity [Reincarnation, LitRPG, Death Magic]",
    enMotif: "suspense and mystery and fantasy adventure",
    viMotif: "kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "misteri dan ketegangan dan petualangan fantasi",
    arMotif: "التشويق والغموض و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "dil-men-base-ho-tum-parta-15-heart-touching-emotional-sadabahar-kahaniya",
    title: "दिल में बसे हो तुम,, पार्ट=15,,, Heart Touching, Emotional, Sadabahar Kahaniya,",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "hal-yang-perlu-kalian-perhatikan-agar-cerita-bisa-mendapatkan-ratusan-ribu-pembaca",
    title: "Hal Yang Perlu Kalian Perhatikan Agar Cerita Bisa Mendapatkan RATUSAN RIBU Pembaca!",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "jis-laraki-ko-sab-badasurat-kahate-the-usaki-aalu-chat-ne-puri-jindagi-badal-di",
    title: "जिस लड़की को सब बदसूरत कहते थे, उसकी आलू चाट ने पूरी जिंदगी बदल दी",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "to-tinh-nam-than-that-bai-toi-yeu-luon-dai-ca-nghien-vo",
    title: "Tỏ Tình Nam Thần Thất Bại, Tôi Yêu Luôn Đại Ca Nghiện Vợ",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "boylove-sau-muoi-nam-giam-cam-anh-trang-sang-toi-hoan-luong",
    title: "《BOYLOVE 》Sau Mười Năm Giam Cầm Ánh Trăng Sáng Tôi Hoàn Lương",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "boylove-be-chon-tuyet-cua-phong-ngan-hoa-thanh-nguoi-roi",
    title: "《BOYLOVE 》Bé Chồn Tuyết Của Phong Ngạn Hoá Thành Người Rồi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "maaf-aku-tak-mau-menggantikanmu-dimadu-bu",
    title: "Maaf, Aku Tak Mau Menggantikanmu Dimadu, Bu!",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "dabang-jatani-ka-aisa-badala-ki-ghamandi-rajakumar-ki-puri-jindagi-badal-gai",
    title: "दबंग जाटनी का ऐसा बदला कि घमंडी राजकुमार की पूरी जिंदगी बदल गई!",
    enMotif: "revenge",
    viMotif: "báo thù",
    hiMotif: "बदला",
    idMotif: "balas dendam",
    arMotif: "الانتقام",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "dai-tieu-thu-cua-gia-toc-quyen-luc-nhat-gioi-thuong-luu-tro-ve-va-mat-tra-xanh",
    title: "Đại Tiểu Thư của Gia Tộc Quyền Lực Nhất Giới Thượng Lưu Trở Về Vả Mặt Trà Xanh",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "sau-khi-doc-dong-binh-luan-ay-toi-buong-tay-han",
    title: "Sau Khi Đọc Dòng Bình Luận Ấy Tôi Buông Tay Hắn",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "boylove-em-trai-omega-chay-tron-toi-bi-thay-the-dang-cho-thua-tuong-trong-thuong",
    title: "《BOYLOVE 》Em Trai Omega Chạy Trốn Tôi Bị Thay Thế Dâng Cho Thừa Tướng Trọng Thương",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ganv-men-jadui-lassi-ka-mataka-gaon-me-jadui-lassi-ka-matka",
    title: "गांव में जादुई लस्सी का मटका Gaon Me Jadui Lassi Ka Matka",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "nda-alhb-fy-shwara-alasr-alfktwry",
    title: "نداء الحب في شوارع العصر الفكتوري",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "boylove-nhan-nhiem-vu-trom-quan-lot-alpha-dinh-cap-toi-bi-tom-roi",
    title: "《BOYLOVE 》Nhận Nhiệm Vụ Trộm Quần Lót Alpha Đỉnh Cấp Tôi Bị Tóm Rồi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "bi-cuop-het-du-an-toi-nghi-viec-khien-cong-ty-lao-dao",
    title: "Bị Cướp Hết Dự Án, Tôi Nghỉ Việc Khiến Công Ty Lao Đao",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "andma-yqa-alshytan-fy-alashq",
    title: "عندما يقع الشيطان في العشق",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "hoa-khoi-lop-thich-khoe-lan-da-trang-de-quyen-ru-nam-than-catcataudit",
    title: "HOA KHÔI LỚP THÍCH KHOE LÀN DA TRẮNG ĐỂ QUYẾN RŨ NAM THẦN @CatCatAudit ​",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-khong-phai-la-cai-bong-cua-nguoi-anh-yeu",
    title: "Tôi Không Phải Là Cái Bóng Của Người Anh Yêu",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "dinner-at-the-beach-house",
    title: "Dinner At the Beach House",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "trung-sinh-toi-lat-tay-tra-xanh-va-ong-hoi-ngoai-tinh-va-chung-nat-mat",
    title: "Trùng Sinh Tôi Lật Tẩy Trà Xanh và Ông Hói Ngoại Tình, Vả Chúng Nát Mặt",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hot-search-bao-toi-cam-sung-anh-de-anh-ay-ghen-den-phat-dien-roi",
    title: "Hot Search Bảo Tôi Cắm Sừng Ảnh Đế, Anh Ấy Ghen Đến Phát Điên Rồi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "vi-hon-the-nhut-nhat-cua-trum-hac-bang-la-sat-thu",
    title: "Vị Hôn Thê Nhút Nhát của Trùm Hắc Bang là Sát Thủ",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "bad-6-snwat-hb-khtb-ghyry-sra-wywm-trkth-rka-tht-althlj-ybky-wyqwl",
    title: "بعد ٦ سنوات حب خطب غيري سراً ويوم تركتُه ركع تحت الثلج يبكي ويقول",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-moi-chuyen-vao-lop-toi-thich-nhong-nheo",
    title: "Trà Xanh Mới Chuyển Vào Lớp Tôi Thích Nhõng Nhẽo",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hoa-khoi-doi-thay-dong-phuc-ca-truong",
    title: "Hoa Khôi Đòi Thay Đồng Phục Cả Trường",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "bare-bijanesamain-ne-di-dhamaki-laraki-ne-phar-diya-karoron-ka-egriment",
    title: "बड़े बिजनेसमैन ने दी धमकी, लड़की ने फाड़ दिया करोड़ों का एग्रीमेंट!",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "sau-khi-trong-sinh-toi-doi-lai-cuoc-doi-minh",
    title: "Sau Khi Trọng Sinh Tôi Đòi Lại Cuộc Đời Mình",
    enMotif: "rebirth",
    viMotif: "trọng sinh",
    hiMotif: "पुनर्जन्म",
    idMotif: "terlahir kembali",
    arMotif: "العودة إلى الماضي",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "p1-i-got-trapped-in-a-novel-as-the-villain-but-the-heroines-can-hear-my-thoughts",
    title: "P1.I Got Trapped In A Novel As The Villain, But The Heroines Can Hear My Thoughts",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "boss-kinh-di-lai-la-be-tho-duoc-toi-nuoi-chieu",
    title: "Boss Kinh Dị Lại là Bé Thỏ Được Tôi Nuôi Chiều",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "a-rainy-cabin-romance-sleep-story-for-grown-ups",
    title: "A Rainy Cabin Romance Sleep Story For Grown Ups",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "bina-ek-bhi-sabut-ke-doshi-kaise-pakara-jaega-murder-mystery-in-hindi",
    title: "बिना एक भी सबूत के दोषी कैसे पकड़ा जाएगा? Murder Mystery In Hindi",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "that-tinh-di-bar-ai-ngo-vo-duoc-vo-giau",
    title: "Thất Tình Đi Bar, Ai Ngờ Vớ Được Vợ Giàu",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-toi-khong-can-tra-xanh-thich-lam-tro-de-cau-view",
    title: "Trọng Sinh, Tôi Không Cản Trà Xanh Thích Làm Trò Để Câu View",
    enMotif: "rebirth and green tea rival",
    viMotif: "trọng sinh và trà xanh",
    hiMotif: "पुनर्जन्म और छल भरी प्रतिद्वंद्वी",
    idMotif: "terlahir kembali dan rival bermuka dua",
    arMotif: "العودة إلى الماضي و المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-phai-o-ke-nha-ke-thu-tu-be",
    title: "Tôi Phải Ở Ké Nhà Kẻ Thù Từ Bé",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hasrny-wld-khaly-alwsym-wra-albab-wqal-klmh-khlt-wjhy-yqlb-tmatm",
    title: "حاصرني ولد خالي الوسيم ورا الباب وقال كلمة خلت وجهي يقلب طماطم!",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "the-wizarding-world-of-lyra-parish",
    title: "The Wizarding World of Lyra Parish",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "the-villainess-slays-yuri-otome-litrpg",
    title: "The Villainess Slays [yuri Otome Litrpg]",
    enMotif: "fantasy adventure",
    viMotif: "tiên hiệp fantasy",
    hiMotif: "फ़ैंटेसी एडवेंचर",
    idMotif: "petualangan fantasi",
    arMotif: "مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "em-gai-yeu-nguoi-day-kem-hon-minh-20-tuoi-va-da-co-vo-con",
    title: "Em Gái Yêu Người Dạy Kèm Hơn Mình 20 Tuổi Và đã Có Vợ Con",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "vo-cung-cua-doi-truong-luc-la-sat-thu-an-than",
    title: "Vợ Cưng Của Đội Trưởng Lục Là Sát Thủ Ẩn Thân",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "pls-love-gl-novel",
    title: "Pls Love (GL Novel)",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "terjebak-perasaan-pada-ibu-sahabatku-sendiri-semua-berawal-saat-rumah-itu-sepi",
    title: "Terjebak Perasaan Pada Ibu Sahabatku Sendiri… Semua Berawal Saat Rumah Itu Sepi",
    enMotif: "family drama and suspense and mystery",
    viMotif: "gia đình và kinh dị bí ẩn",
    hiMotif: "पारिवारिक ड्रामा और सस्पेंस और रहस्य",
    idMotif: "drama keluarga dan misteri dan ketegangan",
    arMotif: "دراما عائلية و التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "jis-naukarani-ko-malhotra-ne-ghar-se-nikala-usi-ka-beta-nikala-zile-ka-naya-kalektar",
    title: "जिस नौकरानी को मल्होत्रा ने घर से निकाला... उसी का बेटा निकला ज़िले का नया कलेक्टर!",
    enMotif: "palace drama",
    viMotif: "cổ trang",
    hiMotif: "राजमहल ड्रामा",
    idMotif: "drama kerajaan",
    arMotif: "دراما القصور",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "edisi-dongeng-alam-karel-de-bruin-pria-dengan-sejuta-mimpi-dan-trauma-nya",
    title: "Edisi Dongeng Alam = KAREL De BRUIN (Pria Dengan Sejuta Mimpi Dan Trauma-nya)",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "hoa-khoi-dat-1000-suat-ga-ran-roi-bat-ca-lop-tra-tien",
    title: "Hoa Khôi Đặt 1000 Suất Gà Rán Rồi Bắt Cả Lớp Trả Tiền",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "co-mot-nguoi-dung-ca-doi-de-giu-mot-loi-hua",
    title: "Có Một Người Dùng Cả Đời Để Giữ Một Lời Hứa",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "core-dump-dungeon-core-sci-fi-litrpg",
    title: "Core Dump [Dungeon Core, Sci-fi, LitRPG]",
    enMotif: "fantasy adventure",
    viMotif: "tiên hiệp fantasy",
    hiMotif: "फ़ैंटेसी एडवेंचर",
    idMotif: "petualangan fantasi",
    arMotif: "مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "bodyguard-to-the-future-demon-queen",
    title: "Bodyguard To the Future Demon Queen",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-roi-toi-khong-cuu-nua-de-xem-cac-nguoi-se-ra-sao",
    title: "Trọng Sinh Rồi, Tôi Không Cứu Nữa Để Xem Các Người Sẽ Ra Sao",
    enMotif: "rebirth and green tea rival",
    viMotif: "trọng sinh và trà xanh",
    hiMotif: "पुनर्जन्म और छल भरी प्रतिद्वंद्वी",
    idMotif: "terlahir kembali dan rival bermuka dua",
    arMotif: "العودة إلى الماضي و المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "xuyen-thanh-nu-phu-toi-bo-nam-chinh-bam-lay-phan-dien",
    title: "Xuyên Thành Nữ Phụ, Tôi Bỏ Nam Chính Bám Lấy Phản Diện",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-doi-nam-than-xoa-toi-khoi-danh-sach-ban-be",
    title: "Trà Xanh Đòi Nam Thần Xóa Tôi Khỏi Danh Sách Bạn Bè",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "begini-kalo-bocil-nulis-cerita",
    title: "Begini Kalo Bocil Nulis Cerita",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "jise-sab-chaparasi-samajhakar-beijjat-karate-the-vahi-nikala-kanpani-ka-malik",
    title: "जिसे सब चपरासी समझकर बेइज्जत करते थे, वही निकला कंपनी का मालिक",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "ke-thu-che-toi-phien-nhung-lai-phat-dien-cuong-me-toi",
    title: "Kẻ Thù Chê Tôi Phiền Nhưng Lại Phát Điên Cuồng Mê Tôi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ca-mang-doi-toi-bien-khoi-showbiz-toi-di-that-thi-ho-lai-hoang",
    title: "Cả Mạng Đòi Tôi Biến Khỏi Showbiz, Tôi Đi Thật Thì Họ Lại Hoảng",
    enMotif: "entertainment circle",
    viMotif: "showbiz",
    hiMotif: "शोबिज़",
    idMotif: "dunia hiburan",
    arMotif: "عالم الشهرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "sau-khi-bi-ep-debut-bang-huyen-hoc-toi-noi-tieng-toan-mang",
    title: "Sau Khi Bị Ép Debut Bằng Huyền Học Tôi Nổi Tiếng Toàn Mạng",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "kutunggu-talakmu-mas-kapten",
    title: "Kutunggu Talakmu, Mas Kapten !",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "vo-cung-cua-thai-tu-gia-cam-la-sat-thu-lam-chieu",
    title: "Vợ Cưng của Thái Tử Gia Câm là Sát Thủ Lắm Chiêu",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "lelaki-tua-dan-kebun-rahasianya-di-tengah-kota",
    title: "Lelaki Tua Dan Kebun Rahasianya Di Tengah Kota",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "thay-chi-ga-cho-thai-tu-gia-duoc-cung-nhat-thuong-hai",
    title: "Thay Chị Gả Cho Thái Tử Gia Được Cưng Nhất Thượng Hải",
    enMotif: "rebirth",
    viMotif: "trọng sinh",
    hiMotif: "पुनर्जन्म",
    idMotif: "terlahir kembali",
    arMotif: "العودة إلى الماضي",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "chacha-7-din-ke-lie-bahar-gae-aur-chachi-rohan-ghar-men-akele-rah-gae",
    title: "चाचा 7 दिन के लिए बाहर गए और चाची-रोहन घर में अकेले रह गए",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "aku-tak-ada-di-grup-wa",
    title: "Aku Tak Ada Di Grup Wa",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "menikah-tanpa-cinta-demi-anak-bisakah-cinta-itu-tumbuh",
    title: "Menikah Tanpa Cinta Demi Anak, Bisakah Cinta Itu Tumbuh?",
    enMotif: "marriage drama and suspense and mystery",
    viMotif: "cưới gả và kinh dị bí ẩn",
    hiMotif: "शादी का ड्रामा और सस्पेंस और रहस्य",
    idMotif: "drama pernikahan dan misteri dan ketegangan",
    arMotif: "دراما الزواج و التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "toi-bi-nguoi-yeu-cua-anh-ca-tat-2-phat-ca-hao-mon-phat-hoang-roi",
    title: "Tôi Bị Người Yêu của Anh Cả Tát 2 Phát, Cả Hào Môn Phát Hoảng Rồi",
    enMotif: "green tea rival and rich-family romance",
    viMotif: "trà xanh và hào môn",
    hiMotif: "छल भरी प्रतिद्वंद्वी और अमीर परिवार की रोमांस",
    idMotif: "rival bermuka dua dan romansa keluarga kaya",
    arMotif: "المنافسة الماكرة و رومانسية العائلات الثرية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-la-mot-thu-ky-nam-vo-cung-that-tha-trong-mot-tieu-thuyet-ngon-tinh",
    title: "Tôi là Một Thư Ký Nam Vô Cùng Thật Thà Trong Một Tiểu Thuyết Ngôn Tình",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-khien-ten-oan-gia-ghen-den-phat-khoc",
    title: "Tôi Khiến Tên Oan Gia Ghen Đến Phát Khóc",
    enMotif: "emotional angst",
    viMotif: "ngược tâm",
    hiMotif: "दर्द भरी कहानी",
    idMotif: "kisah pilu",
    arMotif: "الحكايات الموجعة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ghamandi-rajakumari-ne-garib-larake-ko-di-aisi-saja-phir-usi-se-kar-liya-vivah",
    title: "घमंडी राजकुमारी ने गरीब लड़के को दी ऐसी सजा, फिर उसी से कर लिया विवाह!",
    enMotif: "marriage drama",
    viMotif: "cưới gả",
    hiMotif: "शादी का ड्रामा",
    idMotif: "drama pernikahan",
    arMotif: "دراما الزواج",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "she-hired-a-husband-for-six-months-to-keep-her-stepson-then-wanted-him-to-stay",
    title: "She Hired A Husband For Six Months To Keep Her Stepson, Then Wanted Him To Stay",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "xuyen-vao-tieu-thuyet-h-van-toi-tram-cam-roi-ii-may-may",
    title: "Xuyên Vào Tiểu Thuyết H Văn, Tôi Trầm Cảm Rồi Ii Mây Mây",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "sat-thu-tro-ve-hao-mon-duoc-thai-tu-gia-lanh-lung-chon-lam-vo-cung",
    title: "Sát Thủ Trở Về Hào Môn, Được Thái Tử Gia Lạnh Lùng Chọn Làm Vợ Cưng!",
    enMotif: "rich-family romance",
    viMotif: "hào môn",
    hiMotif: "अमीर परिवार की रोमांस",
    idMotif: "romansa keluarga kaya",
    arMotif: "رومانسية العائلات الثرية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tu-chinh-phuc-thanh-chiem-doat-nu-9-nay-rat-ba-khi",
    title: "Từ Chinh Phục Thành Chiếm Đoạt, Nữ 9 Này Rất Bá Khí",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "bhukhe-aadami-ko-di-sirph-2-rotiyan-phir-usi-ne-badal-di-laraki-ki-puri-jindagi",
    title: "भूखे आदमी को दी सिर्फ 2 रोटियां, फिर उसी ने बदल दी लड़की की पूरी जिंदगी",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "mn-zwaj-alghdb-ila-ajml-qsh-ashq-qsh-hfsh-wwld-amha-albyary",
    title: "من زواج الغضب إلى اجمل قصة عشق قصة حفصة وولد عمها البياري",
    enMotif: "marriage drama",
    viMotif: "cưới gả",
    hiMotif: "शादी का ड्रामा",
    idMotif: "drama pernikahan",
    arMotif: "دراما الزواج",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "rajakumar-ko-pariyan-uthakar-le-gain-phir-rajakumari-ne-jo-kiya-vo-hairan-kar-dega",
    title: "राजकुमार को परियाँ उठाकर ले गईं, फिर राजकुमारी ने जो किया वो हैरान कर देगा",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "iyfan-almghfl-alqsh-kamlh-hyn-ysbh-altghafl-alslah-alamda-fy-alhyah-lyw-twlstwy",
    title: "إيفان المغفل (القصة كاملة) حين يصبح التغافل السلاح الأمضى في الحياة، ليو تولستوي",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "tabele-vale-ke-sath-jab-raja-ne-apani-patni-ko-dekha",
    title: "तबेले वाले के साथ जब राजा ने अपनी पत्नी को देखा",
    enMotif: "palace drama",
    viMotif: "cổ trang",
    hiMotif: "राजमहल ड्रामा",
    idMotif: "drama kerajaan",
    arMotif: "دراما القصور",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "ghar-se-nikali-garib-besahara-laraki-ki-halat-dekh-hotal-malik-ka-dil-pighal-gaya",
    title: "घर से निकली गरीब बेसहारा लड़की की हालत देख होटल मालिक का दिल पिघल गया",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "toi-tra-xanh-nhung-ca-showbiz-lai-me",
    title: "Tôi Trà Xanh Nhưng Cả Showbiz Lại Mê",
    enMotif: "green tea rival, palace drama and entertainment circle",
    viMotif: "trà xanh, cổ trang và showbiz",
    hiMotif: "छल भरी प्रतिद्वंद्वी, राजमहल ड्रामा और शोबिज़",
    idMotif: "rival bermuka dua, drama kerajaan dan dunia hiburan",
    arMotif: "المنافسة الماكرة, دراما القصور و عالم الشهرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "he-rolled-a-trash-summoner-class-but-his-god-tier-system-lets-summons-evolve-infinitely",
    title: "He Rolled A Trash Summoner Class, But His God-Tier System Lets Summons Evolve Infinitely!",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "she-arrived-to-marry-one-brother-but-the-other-opened-the-door",
    title: "She Arrived To Marry One Brother, But The Other Opened The Door",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "hoa-khoi-ve-van-hotboy-truong-ngo-dau-anh-cung-chieu-co-vo-nho-to-mau",
    title: "HOA KHÔI VE VÃN HOTBOY TRƯỜNG, NGỜ ĐÂU ANH CƯNG CHIỀU CÔ VỢ NHỎ Tô Màu",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "nhat-duoc-anh-chong-thuong-ta-nho-di-nang-phe-vat",
    title: "Nhặt Được Anh Chồng Thượng Tá Nhờ Dị Năng Phế Vật",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hdhh-alrwayh-tkhdak-bdhka-mrab",
    title: "هذه الرواية تخدعك بذكاء مرعب",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "i-reincarnated-as-a-side-character-so-i-became-the-villain",
    title: "I Reincarnated As A Side Character, So I Became The Villain",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "ayahnya-bilang-itu-demi-masa-depan-tapi-yang-dirasakan-ratih-justru-semakin-sempit",
    title: "Ayahnya Bilang Itu Demi Masa Depan, Tapi Yang Dirasakan Ratih Justru Semakin Sempit..",
    enMotif: "family drama and suspense and mystery",
    viMotif: "gia đình và kinh dị bí ẩn",
    hiMotif: "पारिवारिक ड्रामा और सस्पेंस और रहस्य",
    idMotif: "drama keluarga dan misteri dan ketegangan",
    arMotif: "دراما عائلية و التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-khong-ngo-toi-la-tra-xanh-hao-hang",
    title: "Trà Xanh Không Ngờ Tôi Là Trà Xanh Hảo Hạng",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tapi-keluarga-barunya-bisa-mendengar-setiap-pikirannya",
    title: "Tapi Keluarga Barunya Bisa Mendengar Setiap Pikirannya",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "chilor-aur-siyarin-ki-jitiya-vrat-katha-sunane-matr-se-mrit-putr-jivit-ho-jata-hai",
    title: "चिलोर और सियारिन की जितिया व्रत कथा सुनाने मात्र से मृत पुत्र जीवित हो जाता है",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "vo-cung-cua-quan-truong-vua-mang-thai-da-bo-tron",
    title: "Vợ Cưng của Quân Trưởng Vừa Mang Thai Đã Bỏ Trốn!",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "nzlt-almtbkh-bns-allyl-bmlabs-alnwm-shafny-wld-amy-wsar-ally-ma-tkhylth",
    title: "نزلت المطبخ بنص الليل بملابس النوم.. شافني ولد عمي وصار اللي ما تخيلته!",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "bi-duoi-khoi-hao-mon-toi-vui-ve-xach-vali-ve-que-nghi-huu-som",
    title: "Bị Đuổi Khỏi Hào Môn, Tôi Vui Vẻ Xách Vali Về Quê Nghỉ Hưu Sớm",
    enMotif: "rich-family romance and palace drama",
    viMotif: "hào môn và cổ trang",
    hiMotif: "अमीर परिवार की रोमांस और राजमहल ड्रामा",
    idMotif: "romansa keluarga kaya dan drama kerajaan",
    arMotif: "رومانسية العائلات الثرية و دراما القصور",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "yaya-lihim-na-may-gusto-kay-boss-paano-kung-isang-gabi-ay-magtagpo-ang-kanilang-mga-labi",
    title: "Yaya, Lihim Na May Gusto Kay Boss! Paano Kung Isang Gabi Ay Magtagpo Ang Kanilang Mga Labi?",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "xuyen-thanh-nu-phu-ca-man-toi-choc-dien-ca-nam-nu-chinh",
    title: "Xuyên Thành Nữ Phụ Cá Mặn, Tôi Chọc Điên Cả Nam Nữ Chính",
    enMotif: "school romance and comedy",
    viMotif: "vườn trường và hài hước",
    hiMotif: "कॉलेज रोमांस और कॉमेडी",
    idMotif: "romansa sekolah dan komedi",
    arMotif: "رومانسية المدرسة و الكوميديا",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "kisah-bl-aku-membesarkan-seorang-anak-laki-laki-iblis-lima-tahun-kemudian-dia-kembali-terobs",
    title: "KISAH BL Aku Membesarkan Seorang Anak Laki-Laki Iblis, Lima Tahun Kemudian Dia Kembali Terobsesi Padaku",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "toi-ngung-bam-nguoi-bac-tong-ghen-dien-len-roi",
    title: "Tôi Ngưng Bám Người, Bạc Tổng Ghen Điên Lên Rồi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ca-gia-toc-hao-mon-nha-toi-co-tien-co-nao-co-ca-tri-thuc",
    title: "Cả Gia Tộc Hào Môn Nhà Tôi Có Tiền, Có Não, Có Cả Tri Thức",
    enMotif: "rich-family romance",
    viMotif: "hào môn",
    hiMotif: "अमीर परिवार की रोमांस",
    idMotif: "romansa keluarga kaya",
    arMotif: "رومانسية العائلات الثرية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "babae-napaibig-ang-masungit-na-boss-dahil-sa-cold-coffee",
    title: "Babae Napaibig Ang Masungit Na Boss Dahil Sa Cold Coffee",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "abo-ke-thu-enigma-lam-toi-mang-thai-roi-ii-thu-khoa-nganh-y",
    title: "[abo] Kẻ Thù Enigma Làm Tôi Mang Thai Rồi Ii Thủ Khoa Ngành Y",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "thay-vi-ghi-han-toi-lua-chon-roi-xa",
    title: "Thay Vì Ghi Hận, Tôi Lựa Chọn Rời Xa",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "that-strange-snake-has-brought-me-back-to-life-naruto-edo-tensei-action",
    title: "That Strange Snake Has Brought Me Back To Life [Naruto, Edo Tensei, Action]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "hoa-khoi-mang-giay-kham-thai-den-lop-ep-nam-than-chiu-trach-nhiem",
    title: "Hoa Khôi Mang Giấy Khám Thai Đến Lớp Ép Nam Thần Chịu Trách Nhiệm",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hoc-sinh-moi-toi-da-nhan-minh-la-hoa-khoi-cua-truong",
    title: "Học Sinh Mới Tới Đã Nhận Mình Là Hoa Khôi Của Trường",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-va-anh-de-gianh-nhau-cho-ngu-tren-show-lai-len-hot-search-roi",
    title: "Tôi và Ảnh Đế Giành Nhau Chỗ Ngủ Trên Show Lại Lên Hot Search Rồi!",
    enMotif: "palace drama",
    viMotif: "cổ trang",
    hiMotif: "राजमहल ड्रामा",
    idMotif: "drama kerajaan",
    arMotif: "دراما القصور",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "xuyen-thanh-ac-nu-ca-man-toi-day-hu-ca-hao-mon",
    title: "Xuyên Thành Ác Nữ, Cá Mặn Tôi Dạy Hư Cả Hào Môn",
    enMotif: "rich-family romance and comedy",
    viMotif: "hào môn và hài hước",
    hiMotif: "अमीर परिवार की रोमांस और कॉमेडी",
    idMotif: "romansa keluarga kaya dan komedi",
    arMotif: "رومانسية العائلات الثرية و الكوميديا",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "chi-gai-tra-xanh-gia-benh-cuop-chong-nhung-anh-chi-yeu-minh-toi",
    title: "Chị Gái Trà Xanh Giả Bệnh Cướp Chồng, Nhưng Anh Chỉ Yêu Mình Tôi",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "thay-doi-cot-truyen-han-the-cho-toi-tro-thanh-phan-dien",
    title: "Thay Đổi Cốt Truyện, Hắn Thế Chỗ Tôi Trở Thành Phản Diện",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-dung-nham-dai-tieu-thu-moi-ve-nuoc-la-linh-danh-thue-cap-s",
    title: "Trà Xanh Đụng Nhầm Đại Tiểu Thư Mới Về Nước là Lính Đánh Thuê Cấp S",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "start-reading-now-on",
    title: "Start Reading Now On",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "vo-cung-cua-doi-truong-co-vua-mang-thai-da-bo-tron",
    title: "Vợ Cưng của Đội Trưởng Cố, Vừa Mang Thai Đã Bỏ Trốn!",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "vault-men-mili-vo-dayari-jisane-hila-diya-pura-shahar",
    title: "Vault में मिली वो डायरी, जिसने हिला दिया पूरा शहर",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "toi-mang-thai-con-cua-doi-truong-hoac-roi-bo-tron-suot-5-nam",
    title: "Tôi Mang Thai Con của Đội Trưởng Hoắc, Rồi Bỏ Trốn Suốt 5 Năm!",
    enMotif: "family drama and suspense and mystery",
    viMotif: "gia đình và kinh dị bí ẩn",
    hiMotif: "पारिवारिक ड्रामा और सस्पेंस और रहस्य",
    idMotif: "drama keluarga dan misteri dan ketegangan",
    arMotif: "دراما عائلية و التشويق والغموض",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ma-stsmah-qd-yghyr-tryqh-tfkyrk-llabd-khyalk-ysna-waqak-alaan",
    title: "ما ستسمعه قد يغيّر طريقة تفكيرك للأبد… خيالك يصنع واقعك الآن",
    enMotif: "family drama and fantasy adventure",
    viMotif: "gia đình và tiên hiệp fantasy",
    hiMotif: "पारिवारिक ड्रामा और फ़ैंटेसी एडवेंचर",
    idMotif: "drama keluarga dan petualangan fantasi",
    arMotif: "دراما عائلية و مغامرات خيالية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "hl-nsttya-inqadh-rwh-talmt-an-thb-rahh-qfsha",
    title: "هل نستطيع إنقاذ روح تعلمت أن تحب راحة قفصها.",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-dung-nham-dai-tieu-thu-danh-da-nha-ho-co",
    title: "Trà Xanh Đụng Nhầm Đại Tiểu Thư Đanh Đá Nhà Họ Cố",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "jwn-shtaynbk-alhayzh-ala-jayzh-nwbl",
    title: "جون شتاينبك (الحائزة على جائزة نوبل)",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "xuyen-thanh-ac-nu-ca-man-toi-day-hu-ca-dai-gia-dinh-hao-mon",
    title: "Xuyên Thành Ác Nữ, Cá Mặn Tôi Dạy Hư Cả Đại Gia Đình Hào Môn",
    enMotif: "rich-family romance, family drama and comedy",
    viMotif: "hào môn, gia đình và hài hước",
    hiMotif: "अमीर परिवार की रोमांस, पारिवारिक ड्रामा और कॉमेडी",
    idMotif: "romansa keluarga kaya, drama keluarga dan komedi",
    arMotif: "رومانسية العائلات الثرية, دراما عائلية و الكوميديا",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "srkht-ak-rhk-bwjh-wld-amy-sd-f-my-btryqth-wkhlany-adhwb-byn-ydyh",
    title: "صـرخت أكــ رهك بوجـه ولـد عمي سـد فـ مي بطريقـته وخـلاني أذوب بيـن يـديه",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "su-chiem-huu-cua-me-lam-toi-vua-so-vua-mong",
    title: "Sự Chiếm Hữu Của Mẹ Làm Tôi Vừa Sợ Vừa Mong",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ek-majaburi-ne-mira-ki-jindagi-ko-hamesha-ke-lie-badal-diya",
    title: "एक मजबूरी ने मीरा की जिंदगी को हमेशा के लिए बदल दिया!",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "tam-nam-sau-gap-lai-anh-moi-biet-co-chua-tung-muon-chia-tay",
    title: "Tám Năm Sau Gặp Lại, Anh Mới Biết Cô Chưa Từng Muốn Chia Tay",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "saya-meninjau-kembali-cerita-cerita-terpopuler-dari-tahun-2016",
    title: "Saya Meninjau Kembali Cerita-cerita Terpopuler Dari Tahun 2016.",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "kenangan-indah-bersama-bu-lastri-dan-ipah",
    title: "Kenangan Indah Bersama Bu Lastri Dan Ipah",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-toi-mac-ke-chong-nhay-xuong-bien-cuu-tra-xanh",
    title: "Trọng Sinh Tôi Mặc Kệ Chồng Nhảy Xuống Biển Cứu Trà Xanh",
    enMotif: "rebirth and green tea rival",
    viMotif: "trọng sinh và trà xanh",
    hiMotif: "पुनर्जन्म और छल भरी प्रतिद्वंद्वी",
    idMotif: "terlahir kembali dan rival bermuka dua",
    arMotif: "العودة إلى الماضي و المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "trung-sinh-toi-dung-loa-keu-ca-lang-den-xem-tra-nam-tra-xanh-ngoai-tinh",
    title: "Trùng Sinh Tôi Dùng Loa Kêu Cả Làng Đến Xem Tra Nam Trà Xanh Ngoại Tình",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "aur-ek-garib-lakarahare-ne-kaise-tora-ghamandi-rajakumari-ka-gurur",
    title: "और एक गरीब लकड़हारे ने कैसे तोड़ा घमंडी राजकुमारी का गुरूर",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "thien-kim-gia-khong-biet-ca-nha-toi-deu-co-nao",
    title: "Thiên Kim Giả Không Biết Cả Nhà Tôi Đều Có Não",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "theo-duoi-hot-boy-truong-toi-bi-block-32-lan",
    title: "Theo Đuổi Hot Boy Trường, Tôi Bị Block 32 Lần",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "mrbyh-fy-aryn-aladw-qsh-rwmansyh-tjnnnnnnnn",
    title: "مربيه في عرين العدو قصه رومانسيه تجنننننننن",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "qsh-fyha-kmyh-rwmansyh-btjyb-lkm-jfaf-aatfy",
    title: "قصه فيها كمية رومانسيه بتجيب لكم جفاف عاطفي ..",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-chi-ho-nhat-quyet-ga-ve-vung-nui-toi-khong-khuyen-chi-ta-nua",
    title: "Trọng Sinh Chị Họ Nhất Quyết Gả Về Vùng Núi, Tôi Không Khuyên Chị Ta Nữa",
    enMotif: "rebirth",
    viMotif: "trọng sinh",
    hiMotif: "पुनर्जन्म",
    idMotif: "terlahir kembali",
    arMotif: "العودة إلى الماضي",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "lien-hon-voi-thai-tu-gia-ai-ngo-anh-ngay-cang-nghien-vo",
    title: "Liên Hôn với Thái Tử Gia, Ai Ngờ Anh Ngày Càng Nghiện Vợ",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "aam-laraki-samajhakar-ips-maidam-ko-mara-thappar-phir-jo-huaa-pura-pulis-steshan-hil-gaya",
    title: "आम लड़की समझकर Ips मैडम को मारा थप्पड़ फिर जो हुआ, पूरा पुलिस स्टेशन हिल गया!",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "tuong-han-ko-nghe-thay-toi-lo-goi-ong-xa-luc-chia-tay",
    title: "Tưởng Hắn Ko Nghe Thấy, Tôi Lỡ Gọi Ông Xã Lúc Chia Tay",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tan-do-hoa-khoi-nhung-toi-phai-hen-ho-voi-anh-trai-co-ay",
    title: "Tán Đỗ Hoa Khôi Nhưng Tôi Phải Hẹn Hò với Anh Trai Cô Ấy",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-khong-dinh-nguoi-nua-dai-ca-truong-phat-dien-roi",
    title: "Tôi Không Dính Người Nữa, Đại Ca Trường Phát Điên Rồi",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "mghamrat-alqrasnh-whkayat-la-tnsa",
    title: "مغامرات القراصنة وحكايات لا تُنسى",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "biet-ke-thu-gia-mu-toi-thay-luon-do-truoc-mat-anh-ay",
    title: "Biết Kẻ Thù Giả Mù, Tôi Thay Luôn Đồ Trước Mặt Anh Ấy",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-ga-cho-cau-ut-cuc-pham-cua-thai-tu-gia",
    title: "Tôi Gả cho Cậu Út Cực Phẩm của Thái Tử Gia",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tu-choi-he-thong-quan-chap-hanh-dung-tay-khong-xe-nat-vuc-sau",
    title: "Từ Chối Hệ Thống, Quan Chấp Hành Dùng Tay Không Xé Nát Vực Sâu?",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tai-sinh-toi-tang-sinh-than-bat-tu-cua-ba-gia-liet-cho-tra-xanh-trao-menh",
    title: "Tái Sinh, Tôi Tặng Sinh Thần Bát Tự của Bà Già Liệt cho Trà Xanh Tráo Mệnh",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "90-s-chill-lofi-study-music-lofi-rain-chillhop-beats-lofi-rain-playlist",
    title: "90's Chill Lofi Study Music Lofi Rain Chillhop Beats Lofi Rain Playlist",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "em-gai-tra-xanh-tim-moi-cach-de-thay-toi-tro-ve-nha-hao-mon",
    title: "# Em Gái Trà Xanh Tìm Mọi Cách Để Thay Tôi Trở Về Nhà Hào Môn",
    enMotif: "green tea rival and rich-family romance",
    viMotif: "trà xanh và hào môn",
    hiMotif: "छल भरी प्रतिद्वंद्वी और अमीर परिवार की रोमांस",
    idMotif: "rival bermuka dua dan romansa keluarga kaya",
    arMotif: "المنافسة الماكرة و رومانسية العائلات الثرية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "trung-sinh-toi-pha-he-thong-cuop-doat-than-xac-va-tra-xanh-toi-ta",
    title: "Trùng Sinh, Tôi Phá Hệ Thống Cướp Đoạt Thân Xác, Vả Trà Xanh Tơi Tả",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "bi-truc-ma-tu-choi-toi-om-tien-bo-tron-sang-thanh-pho-khac",
    title: "Bị Trúc Mã Từ Chối, Tôi Ôm Tiền Bỏ Trốn Sang Thành Phố Khác",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "trung-sinh-tra-xanh-chui-vao-bung-toi-de-hai-doi-toi-va-a-sap-mat",
    title: "Trùng Sinh Trà Xanh Chui Vào Bụng Tôi Để Hại Đời, Tôi Vả Ả Sấp Mặt",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "trung-sinh-thanh-phao-hoi-toi-bo-thuoc-so-cho-nam-chinh-ai-chia",
    title: "Trùng Sinh Thành Pháo Hôi, Tôi Bỏ Thuốc Sổ cho Nam Chính Ải Chĩa",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-ngung-theo-duoi-ong-trum-bac-kinh-lai-doi-cuoi-toi",
    title: "Tôi Ngừng Theo Đuổi, Ông Trùm Bắc Kinh Lại Đòi Cưới Tôi",
    enMotif: "marriage drama",
    viMotif: "cưới gả",
    hiMotif: "शादी का ड्रामा",
    idMotif: "drama pernikahan",
    arMotif: "دراما الزواج",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-khong-bam-dinh-nua-trum-truong-lai-ghen-dien-len-roi",
    title: "Tôi Không Bám Dính Nữa, Trùm Trường Lại Ghen Điên Lên Rồi",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "trung-sinh-toi-thong-tha-de-chong-hien-than-cho-tra-xanh",
    title: "Trùng Sinh, Tôi Thong Thả Để Chồng Hiến Thận cho Trà Xanh",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "kalektar-banakar-ganv-lauta-pati-patni-sadak-par-dudh-bechate-mili",
    title: "कलेक्टर बनकर गांव लौटा पति… पत्नी सडक पर दूध बेचते मिली",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "andaravarld-king-ki-masum-bivi",
    title: "अंडरवर्ल्ड किंग की मासूम बीवी",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "mlkhs-w-thlyl-lajml-qsh-hb-khaldh",
    title: "ملخص و تحليل لأجمل قصة حب خالدة",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "quyen-ru-anh-nong-dan-binh-luan-chui-toi-lang-lo",
    title: "Quyến Rũ Anh Nông Dân, Bình Luận Chửi Tôi Lẳng Lơ",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hoa-khoi-tu-nhan-minh-la-cong-chua-that-lac",
    title: "Hoa Khôi Tự Nhận Mình là Công Chúa Thất Lạc",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-doc-lai-fanfic-sieu-am-toi-tung-thich-hoi-cap-2",
    title: "Tôi Đọc Lại Fanfic Siêu Ấm Tôi Từng Thích Hồi Cấp 2",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "giup-co-ban-than-cua-crush-ai-ngo-toi-lai-tan-do-luon-quan-su-nha-trai",
    title: "Giúp Cô Bạn Thân Cưa Crush, Ai Ngờ Tôi Lại Tán Đổ Luôn Quân Sư Nhà Trai",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ikyd-eps-010-mantan-suami-menyusul-ke-eropa-sahabat-berkhianat",
    title: "IKYD Eps 010 Mantan Suami Menyusul Ke Eropa, Sahabat Berkhianat",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "dung-den-ca-nha-toi-deu-la-sad-nhan-ii-may-may",
    title: "Đừng Đến! Cả Nhà Tôi Đều là Sad Nhân Ii Mây Mây",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-va-co-ban-than-cung-cuoi-hai-anh-em-nha-giau-dinh-vo",
    title: "Tôi Và Cô Bạn Thân Cùng Cưới Hai Anh Em Nhà Giàu Dính Vợ",
    enMotif: "marriage drama",
    viMotif: "cưới gả",
    hiMotif: "शादी का ड्रामा",
    idMotif: "drama pernikahan",
    arMotif: "دراما الزواج",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "bukan-suami-pilihan-15",
    title: "Bukan Suami Pilihan -15",
    enMotif: "marriage drama",
    viMotif: "cưới gả",
    hiMotif: "शादी का ड्रामा",
    idMotif: "drama pernikahan",
    arMotif: "دراما الزواج",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "terjebak-badai-salju-bersama-ayah-sahabatku-dia-adalah-vampir-berusia-200-tahun",
    title: "Terjebak Badai Salju Bersama Ayah Sahabatku... Dia Adalah Vampir Berusia 200 Tahun",
    enMotif: "family drama and suspense and mystery",
    viMotif: "gia đình và kinh dị bí ẩn",
    hiMotif: "पारिवारिक ड्रामा और सस्पेंस और रहस्य",
    idMotif: "drama keluarga dan misteri dan ketegangan",
    arMotif: "دراما عائلية و التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-toi-mac-ke-em-gai-bo-thai-tu-ty-phu-chon-anh-de-benh-hoan",
    title: "Trọng Sinh Tôi Mặc Kệ Em Gái Bỏ Thái Tử Tỷ Phú, Chọn Ảnh đế Bệnh Hoạn",
    enMotif: "rebirth",
    viMotif: "trọng sinh",
    hiMotif: "पुनर्जन्म",
    idMotif: "terlahir kembali",
    arMotif: "العودة إلى الماضي",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "i-ve-already-became-an-immortal-and-only-now-i-join-a-group-chat-part-1",
    title: "I've Already Became An Immortal ,and Only Now I Join A Group Chat?(PART-1).",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "trung-sinh-toi-mac-ke-thanh-mai-tra-xanh-cua-tra-nam-bi-chay-den-thui",
    title: "Trùng Sinh Tôi Mặc Kệ Thanh Mai Trà Xanh của Tra Nam Bị Cháy Đen Thui",
    enMotif: "green tea rival and suspense and mystery",
    viMotif: "trà xanh và kinh dị bí ẩn",
    hiMotif: "छल भरी प्रतिद्वंद्वी और सस्पेंस और रहस्य",
    idMotif: "rival bermuka dua dan misteri dan ketegangan",
    arMotif: "المنافسة الماكرة و التشويق والغموض",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "zwaj-lmdh-6-shhwr-tzwjha-bla-hb-lkn-qlbh-khan-atfaqh",
    title: "زواج لمدة 6 شهور تزوجها بلا حب…لكن قلبه خان اتفاقه!",
    enMotif: "rich-family romance and marriage drama",
    viMotif: "hào môn và cưới gả",
    hiMotif: "अमीर परिवार की रोमांस और शादी का ड्रामा",
    idMotif: "romansa keluarga kaya dan drama pernikahan",
    arMotif: "رومانسية العائلات الثرية و دراما الزواج",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "thai-tu-gia-di-ung-voi-con-gai-con-toi-la-ngoai-le",
    title: "Thái Tử Gia Dị Ứng Với Con Gái, Còn Tôi Là Ngoại Lệ",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-dung-nham-dai-tieu-thu-bac-kinh-cao-tay",
    title: "Trà Xanh Đụng Nhầm Đại Tiểu Thư Bắc Kinh Cao Tay",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hon-uoc-tu-be-voi-thieu-gia-hoc-ba-nghien-vo",
    title: "Hôn Ước Từ Bé Với Thiếu Gia Học Bá Nghiện Vợ",
    enMotif: "marriage drama and school romance",
    viMotif: "cưới gả và vườn trường",
    hiMotif: "शादी का ड्रामा और कॉलेज रोमांस",
    idMotif: "drama pernikahan dan romansa sekolah",
    arMotif: "دراما الزواج و رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-lua-tra-nam-li-hon-tay-trang-khien-tra-xanh-bi-va-tuc-phat-dien",
    title: "Tôi Lừa Tra Nam Li Hôn Tay Trắng Khiến Trà Xanh Bị Vả Tức Phát Điên",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "jary-aljdyd-rjany-bnt-andha-20-snh-bad-wfah-jwzy",
    title: "جاري الجديد رجعني بنت عندها 20 سنة بعد وفاة جوزي!",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "ajanabi-se-hamasaphar-tak-ka-saphar",
    title: "अजनबी से हमसफर तक का सफर",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "len-doc-chuyen-h-van-toi-duoc-sep-de-ra-thuc-hanh",
    title: "Lén Đọc Chuyện H+ Văn , Tôi Được Sếp Đè Ra Thực Hành",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "cara-mengaktifkan-text-to-speech-di-2025-metode-baru-panduan-langkah-demi-langkah",
    title: "Cara Mengaktifkan Text-to-Speech Di 2025 [Metode Baru] Panduan Langkah Demi Langkah",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "buku-yang-akan-kamu-selesaikan-dalam-satu-malam",
    title: "Buku Yang Akan Kamu Selesaikan Dalam Satu Malam",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "dibuang-saat-suami-bangkrut-aku-dilamar-musuh-bebuyutannya-yang-kaya-raya",
    title: "Dibuang Saat Suami Bangkrut, Aku Dilamar Musuh Bebuyutannya Yang Kaya Raya!",
    enMotif: "rich-family romance, family drama and suspense and mystery",
    viMotif: "hào môn, gia đình và kinh dị bí ẩn",
    hiMotif: "अमीर परिवार की रोमांस, पारिवारिक ड्रामा और सस्पेंस और रहस्य",
    idMotif: "romansa keluarga kaya, drama keluarga dan misteri dan ketegangan",
    arMotif: "رومانسية العائلات الثرية, دراما عائلية و التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "gara-gara-menginap-dirumah-teman-ku",
    title: "Gara Gara Menginap Dirumah Teman Ku",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-toi-tinh-nguyen-ra-dao-de-khong-phai-di-day-cung-gia-dinh",
    title: "Trọng Sinh Tôi Tình Nguyện Ra Đảo Để Không Phải Đi Đày Cùng Gia Đình",
    enMotif: "rebirth and family drama",
    viMotif: "trọng sinh và gia đình",
    hiMotif: "पुनर्जन्म और पारिवारिक ड्रामा",
    idMotif: "terlahir kembali dan drama keluarga",
    arMotif: "العودة إلى الماضي و دراما عائلية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "cung-thai-tu-gia-lam-chuyen-mac-co-tren-xe-i-dau-dau",
    title: "【 】Cùng Thái Tử Gia Làm Chuyện ''MẮC CỠ'' Trên Xe I Dâu Dâu",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hadiah-pedas-untuk-ibu-tiri-yang-selingkuh-5",
    title: "Hadiah Pedas Untuk Ibu Tiri Yang Selingkuh- -5",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "toi-la-sat-thu-ma-khong-biet-ban-trai-la-sat-thu",
    title: "Tôi là Sát Thủ Mà Không Biết Bạn Trai là Sát Thủ",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "thay-vi-lam-ac-nu-toi-chon-luoi-bieng-song-qua-ngay",
    title: "Thay Vì Làm Ác Nữ, Tôi Chọn Lười Biếng Sống Qua Ngày",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hon-uoc-tu-be-voi-truc-ma-thai-tu-gia-bac-kinh",
    title: "Hôn Ước Từ Bé Với Trúc Mã Thái Tử Gia Bắc Kinh",
    enMotif: "marriage drama",
    viMotif: "cưới gả",
    hiMotif: "शादी का ड्रामा",
    idMotif: "drama pernikahan",
    arMotif: "دراما الزواج",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "productivity-boost-lofi-study-music-for-deep-concentration-lofi-study-room-study",
    title: "Productivity Boost Lofi Study Music For Deep Concentration ~ Lofi Study Room [study",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "the-hurtful-part-of-chasing-the-sun-story-by-inksteady",
    title: "The Hurtful Part of Chasing the Sun Story By Inksteady",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "hamen-tumase-pyar-kitana-hindi",
    title: "हमें तुमसे प्यार कितना Hindi",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-dac-toi-dai-tieu-thu-cua-gia-toc-hac-dao",
    title: "Trà Xanh Đắc Tội Đại Tiểu Thư của Gia Tộc Hắc Đạo",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "i-arrived-20-years-early-and-became-the-demon-god",
    title: "I Arrived 20 Years Early And Became The Demon God",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "to-cho-cau-muon-bo-cau-cho-to-muon-me",
    title: "Tớ Cho Cậu Mượn Bố, Cậu Cho Tớ Mượn Mẹ",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hoc-sinh-moi-den-da-muon-giu-vi-tri-hoa-khoi",
    title: "# Học Sinh Mới Đến Đã Muốn Giữ Vị Trí Hoa Khôi",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "sau-khi-ket-hon-voi-nguoi-minh-tham-yeu-chong-toi-dot-nhien-thay-doi",
    title: "Sau Khi Kết Hôn với Người Mình Thầm Yêu, Chồng Tôi Đột Nhiên Thay Đổi",
    enMotif: "marriage drama",
    viMotif: "cưới gả",
    hiMotif: "शादी का ड्रामा",
    idMotif: "drama pernikahan",
    arMotif: "دراما الزواج",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "anh-de-to-tinh-tieu-tam-tren-show-truc-tiep-mot-so-18",
    title: "Ảnh Đế Tỏ Tình Tiểu Tam Trên Show Trực Tiếp ~ Mót Số 18",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ta-nam-thang-om-dui-ty-ty-trong-sinh",
    title: "Ta Nằm Thẳng Ôm Đùi Tỷ Tỷ Trọng Sinh",
    enMotif: "rebirth",
    viMotif: "trọng sinh",
    hiMotif: "पुनर्जन्म",
    idMotif: "terlahir kembali",
    arMotif: "العودة إلى الماضي",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "dal-katane-vale-ganvar-ne-kaise-racha-meghadutam-aur-shakuntala",
    title: "डाल काटने वाले गँवार ने कैसे रचा 'मेघदूतम्' और 'शकुंतला'?",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "the-human-from-a-dungeon-ch-1-100-isekai-dungeon-comedy-by-itsdirector",
    title: "The Human From A Dungeon Ch 1-100 (Isekai, Dungeon, Comedy) (by Itsdirector)",
    enMotif: "transmigration, comedy and suspense and mystery",
    viMotif: "xuyên sách, hài hước và kinh dị bí ẩn",
    hiMotif: "दूसरी दुनिया, कॉमेडी और सस्पेंस और रहस्य",
    idMotif: "pindah dunia, komedi dan misteri dan ketegangan",
    arMotif: "الانتقال إلى عالم آخر, الكوميديا و التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "trung-sinh-toi-quyet-nghe-theo-bo-me",
    title: "Trùng Sinh, Tôi Quyết Nghe Theo Bố Mẹ",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ishk-to-hona-hi-tha-hindi-story",
    title: "इश्क तो होना ही था Hindi Story",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "ba-duong-phao-hoi-dat-phan-dien-nhi-len-show-nuoi-con-va-mat",
    title: "Ba Dượng Pháo Hôi Dắt Phản Diện Nhí Lên Show Nuôi Con Vả Mặt",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ang-bilyonaryong-boss-ang-nakauna-sa-magandang-maid-na-gabi-gabi-niyang-pinapantasya",
    title: "Ang Bilyonaryong Boss Ang Nakauna Sa Magandang Maid Na Gabi-gabi Niyang Pinapantasya",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "jis-laraki-ko-bardasht-nahin-kar-sakata-tha-usi-ke-pyar-men-par-gaya",
    title: "जिस लड़की को बर्दाश्त नहीं कर सकता था, उसी के प्यार में पड़ गया!",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "bintang-di-surga-official-music-video",
    title: "Bintang Di Surga (Official Music Video)",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "toi-ngung-bam-dinh-ma-sao-thai-tu-gia-phat-dien-chiem-huu",
    title: "Tôi Ngừng Bám Dính Mà Sao Thái Tử Gia Phát Điên Chiếm Hữu",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-cuop-van-cua-toi-nhung-toi-lai-la-dua-xui-xeo-nhat-the-gioi",
    title: "Trà Xanh Cướp Vận của Tôi Nhưng Tôi Lại là Đứa Xui Xẻo Nhất Thế Giới",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "vo-nho-phao-hoi-van-nguoi-ghet-quyet-dinh-mac-ke-su-doi",
    title: "Vợ Nhỏ Pháo Hôi Vạn Người Ghét Quyết Định Mặc Kệ Sự Đời",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-dung-phai-dai-tieu-thu-bac-kinh-vua-mo-hon-vua-tham-hiem",
    title: "Trà Xanh Đụng Phải Đại Tiểu Thư Bắc Kinh Vừa Mỏ Hỗn Vừa Thâm Hiểm",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tu-be-bo-me-day-toi-khong-duoc-de-ban-than-chiu-thiet",
    title: "Từ Bé Bố Mẹ Dạy Tôi Không Được Để Bản Thân Chịu Thiệt",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "chu-nho-cua-ban-than-la-ong-trum-cung-vo-nhat-bac-kinh",
    title: "Chú Nhỏ Của Bạn Thân Là Ông Trùm Cưng Vợ Nhất Bắc Kinh",
    enMotif: "rebirth",
    viMotif: "trọng sinh",
    hiMotif: "पुनर्जन्म",
    idMotif: "terlahir kembali",
    arMotif: "العودة إلى الماضي",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "he-insulted-the-cold-professor-to-get-expelled-but-she-locked-the-door",
    title: "He Insulted The Cold Professor To Get Expelled, But She Locked The Door!",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "vo-cung-luoi-bieng-cua-thai-tu-tan-gia-hoa-ra-la-sat-thu-khet-tieng",
    title: "Vợ Cưng Lười Biếng Của Thái Tử Tần Gia Hoá Ra Là Sát Thủ Khét Tiếng",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "chand-ke-par-le-chalo-romantic",
    title: "चांद के पार ले चलो Romantic",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "jise-mamuli-saphai-vala-samajhakar-kiya-beijjat-vahi-nikala-karoron-ki-kanpani-ka-cheyaramai",
    title: "जिसे मामूली सफाई वाला समझकर किया बेइज्जत वही निकला करोड़ों की कंपनी का चेयरमैन!",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "ban-cung-phong-cho-ban-trai-chia-khoa-phong-ki-tuc",
    title: "Bạn Cùng Phòng Cho Bạn Trai Chìa Khóa Phòng Kí Túc",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "dai-ca-truong-la-thai-tu-gia-sieu-cuong-ban-gai",
    title: "Đại Ca Trường Là Thái Tử Gia Siêu Cuồng Bạn Gái",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tlatny-mjnwnh-wkhdt-jwzy-mny-rjat-tbws-iydy-ashan-asamhha-bad-ma-rbna-khls-hqy-mnha",
    title: "طلعتني مجنونة وخدت جوزي مني.. رجعت تبوس إيدي عشان أسامحها بعد ما ربنا خلّص حقي منها!",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "the-than-van-nguoi-ghet-bo-doi-kich-ban-thanh-bac-thay-thao-tung",
    title: "Thế Thân Vạn Người Ghét Bỏ Đổi Kịch Bản Thành Bậc Thầy Thao Túng",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "junun-teri-mohabbat-ka-hindi-romantic",
    title: "जुनून तेरी मोहब्बत का Hindi Romantic",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "ibuku-di-hina-dan-usir-oleh-ibu-mertua-dia-syok-saat-tau-ibuku-konglomerat",
    title: "Ibuku Di Hina Dan Usir Oleh Ibu Mertua Dia Syok Saat Tau Ibuku Konglomerat",
    enMotif: "rich-family romance, family drama and suspense and mystery",
    viMotif: "hào môn, gia đình và kinh dị bí ẩn",
    hiMotif: "अमीर परिवार की रोमांस, पारिवारिक ड्रामा और सस्पेंस और रहस्य",
    idMotif: "romansa keluarga kaya, drama keluarga dan misteri dan ketegangan",
    arMotif: "رومانسية العائلات الثرية, دراما عائلية و التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "litrpg-system-apocalypse-progression-fantasy",
    title: "LitRPG, System Apocalypse, Progression Fantasy",
    enMotif: "fantasy adventure",
    viMotif: "tiên hiệp fantasy",
    hiMotif: "फ़ैंटेसी एडवेंचर",
    idMotif: "petualangan fantasi",
    arMotif: "مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "i-raised-demons-now-they-rule-the-world",
    title: "I Raised Demons, Now They Rule The World",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "hon-uoc-tu-be-voi-thai-tu-gia-bac-kinh",
    title: "Hôn Ước Từ Bé Với Thái Tử Gia Bắc Kinh",
    enMotif: "marriage drama",
    viMotif: "cưới gả",
    hiMotif: "शादी का ड्रामा",
    idMotif: "drama pernikahan",
    arMotif: "دراما الزواج",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tieu-tam-khoc-loc-doi-danh-phan-con-che-toi-quai-thai",
    title: "Tiểu Tam Khóc Lóc Đòi Danh Phận, Còn Chê Tôi Quái Thai !",
    enMotif: "emotional angst",
    viMotif: "ngược tâm",
    hiMotif: "दर्द भरी कहानी",
    idMotif: "kisah pilu",
    arMotif: "الحكايات الموجعة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "garib-samajhakar-jis-aurat-ko-diya-khana-vahi-nikali-karoron-ki-malakin",
    title: "गरीब समझकर जिस औरत को दिया खाना, वही निकली करोड़ों की मालकिन!",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "monthly-blessings-for-the-ninja-academy-slacker-naruto-kakashi-era",
    title: "Monthly Blessings For The Ninja Academy Slacker [Naruto, Kakashi Era]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "kisah-gelap-paling-ikonik-dari-eka-kurniawan",
    title: "Kisah Gelap Paling Ikonik Dari Eka Kurniawan",
    enMotif: "emotional angst",
    viMotif: "ngược tâm",
    hiMotif: "दर्द भरी कहानी",
    idMotif: "kisah pilu",
    arMotif: "الحكايات الموجعة",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "khi-nu-phu-benh-tat-nhin-thay-kich-ban-mot-so-24",
    title: "Khi Nữ Phụ Bệnh Tật Nhìn Thấy Kịch Bản ~ Mót Số 24",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ngay-toi-khong-bam-dinh-nam-chinh-ghen-dien-len-roi",
    title: "Ngày Tôi Không Bám Dính, Nam Chính Ghen Điên Lên Rồi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-la-con-gai-duy-nhat-cua-hao-mon",
    title: "Tôi là Con Gái Duy Nhất của Hào Môn",
    enMotif: "rich-family romance and family drama",
    viMotif: "hào môn và gia đình",
    hiMotif: "अमीर परिवार की रोमांस और पारिवारिक ड्रामा",
    idMotif: "romansa keluarga kaya dan drama keluarga",
    arMotif: "رومانسية العائلات الثرية و دراما عائلية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hoa-khoi-dien-vay-ngan-het-co-di-cham-phay-den-phong-thi",
    title: "Hoa Khôi Diện Váy Ngắn Hết Cỡ Đi Chấm Phẩy Đến Phòng Thi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "i-regressed-and-became-an-imperialist-to-save-the-world",
    title: "I Regressed and Became An Imperialist To Save the World",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "toi-khong-theo-duoi-nua-hoc-ba-lanh-lung-phat-hoang-roi",
    title: "Tôi Không Theo Đuổi Nữa, Học Bá Lạnh Lùng Phát Hoảng Rồi",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ngay-anh-biet-yeu-toi-toi-da-ngung-yeu-anh",
    title: "Ngày Anh Biết Yêu Tôi, Tôi Đã Ngừng Yêu Anh",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "disiram-air-kotor-gelandangan-ini-lempar-uang-miliaran-batalkan-nikah-paksa-si-gadis-penolon",
    title: "Disiram Air Kotor, Gelandangan Ini Lempar Uang Miliaran & Batalkan Nikah Paksa Si Gadis Penolongnya!",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "xuyen-thanh-vai-phan-dien-trong-sach-toi-cung-nam-chinh-dau-da-nhau-ca-doi",
    title: "Xuyên Thành Vai Phản Diện Trong Sách, Tôi Cùng Nam Chính Đấu Đá Nhau Cả Đời",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "sau-khi-chia-tay-dinh-luu-toi-roi-khoi-gioi-giai-tri",
    title: "Sau Khi Chia Tay Đỉnh Lưu, Tôi Rời Khỏi Giới Giải Trí",
    enMotif: "entertainment circle",
    viMotif: "showbiz",
    hiMotif: "शोबिज़",
    idMotif: "dunia hiburan",
    arMotif: "عالم الشهرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-la-con-gai-thu-hai-trong-nha-the-nhung-ca-gia-dinh-lai",
    title: "Tôi Là Con Gái Thứ Hai Trong Nhà Thế Nhưng Cả Gia Đình Lại",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tham-thich-nguoi-cung-thich-minh",
    title: "Thầm Thích Người Cũng Thích Mình",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "thien-kim-that-la-cuc-cung-cua-gia-toc-quyen-luc-nhat-the-gioi-ngam",
    title: "Thiên Kim Thật là Cục Cưng của Gia Tộc Quyền Lực Nhất Thế Giới Ngầm",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "cuplikan-seru-akan-segera-hadir-aktifkan-notifikasi-untuk-akses-lebih-awal",
    title: "Cuplikan Seru Akan Segera Hadir! Aktifkan Notifikasi Untuk Akses Lebih Awal.",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "kupikir-posesif-karena-terlalu-cinta-ternyata-aku-cuma-dijadikan-rahasia-di-atas-rekening-be",
    title: "Kupikir Posesif Karena Terlalu Cinta, Ternyata Aku Cuma Dijadikan Rahasia Di Atas Rekening Bersamaku",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "toi-khong-theo-duoi-nua-hoc-ba-lai-phat-dien-muon-chiem-huu",
    title: "Tôi Không Theo Đuổi Nữa, Học Bá Lại Phát Điên Muốn Chiếm Hữu",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ca-ky-tuc-xa-toi-deu-la-thien-kim-mo-hon-vua-co-nao-vua-co-tri-thuc",
    title: "Cả Ký Túc Xá Tôi Đều là Thiên Kim Mỏ Hỗn Vừa Có Não Vừa Có Tri Thức",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ga-dung-nguoi-tron-doi-binh-yen",
    title: "Gả Đúng Người Trọn Đời Bình Yên",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-bi-ca-lop-nghe-thay-tieng-long-ca-man-vo-tri-chi-biet-nhin-cuoi",
    title: "Trà Xanh Bị Cả Lớp Nghe Thấy Tiếng Lòng, Cá Mặn Vô Tri Chỉ Biết Nhịn Cười",
    enMotif: "green tea rival and comedy",
    viMotif: "trà xanh và hài hước",
    hiMotif: "छल भरी प्रतिद्वंद्वी और कॉमेडी",
    idMotif: "rival bermuka dua dan komedi",
    arMotif: "المنافسة الماكرة و الكوميديا",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hoa-khoi-doi-mac-quan-jean-ngan-sat-dung-di-leo-nui",
    title: "Hoa Khôi Đòi Mặc Quần Jean Ngắn Sát Đũng Đi Leo Núi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "anh-hau-showbiz-la-nguoi-yeu-dai-than-esport",
    title: "Ảnh Hậu Showbiz là Người Yêu Đại Thần Esport",
    enMotif: "entertainment circle",
    viMotif: "showbiz",
    hiMotif: "शोबिज़",
    idMotif: "dunia hiburan",
    arMotif: "عالم الشهرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "amy-wmrath-jwzwny-wahd-maa-q-wkhdwa-wrthy-mkanwsh-ytwqawa-almfajah-al-mstnyahm",
    title: "عمي ومراته جوزوني واحد معا.ق وخدوا ورثي ! مكانوش يتوقعوا المفاجأه ال مستنياهم !",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "masuk-novel-isi-hati-anak-magang-ini-terdengar-ceo",
    title: "Masuk Novel, Isi Hati Anak Magang Ini Terdengar CEO!",
    enMotif: "rich-family romance and suspense and mystery",
    viMotif: "hào môn và kinh dị bí ẩn",
    hiMotif: "अमीर परिवार की रोमांस और सस्पेंस और रहस्य",
    idMotif: "romansa keluarga kaya dan misteri dan ketegangan",
    arMotif: "رومانسية العائلات الثرية و التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "berlangganan-sekarang-dan-nikmati-pengalaman-drama-yang-penuh-semangat",
    title: "Berlangganan Sekarang Dan Nikmati Pengalaman Drama Yang Penuh Semangat!",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "trung-sinh-toi-mac-ke-tra-xanh-nhet-con-roi-trong-thung-xe-tu-va-mat",
    title: "Trùng Sinh, Tôi Mặc Kệ Trà Xanh Nhét Con Rơi Trong Thùng Xe Tự Vả Mặt",
    enMotif: "green tea rival and family drama",
    viMotif: "trà xanh và gia đình",
    hiMotif: "छल भरी प्रतिद्वंद्वी और पारिवारिक ड्रामा",
    idMotif: "rival bermuka dua dan drama keluarga",
    arMotif: "المنافسة الماكرة و دراما عائلية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-phat-dien-vi-ca-nha-truc-ma-deu-cung-chieu-toi",
    title: "Trà Xanh Phát Điên Vì Cả Nhà Trúc Mã Đều Cưng Chiều Tôi",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-vua-buong-tay-anh-da-bat-dau-theo-duoi",
    title: "Tôi Vừa Buông Tay, Anh Đã Bắt Đầu Theo Đuổi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ca-ky-tuc-xa-toi-deu-la-thien-kim",
    title: "Cả Ký Túc Xá Tôi Đều Là Thiên Kim",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "trum-truong-gia-ngoan-de-hoc-ba-bat-nat-mot-so-31",
    title: "Trùm Trường Giả Ngoan Để Học Bá Bắt Nạt ~ Mót Số 31",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "to-tinh-crush-that-bai-toi-yeu-luon-hoc-ba-dai-thieu-gia",
    title: "Tỏ Tình Crush Thất Bại, Tôi Yêu Luôn Học Bá Đại Thiếu Gia",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "dil-tujhe-itana-kyon-chahe-cousin-based-hindi",
    title: "दिल तुझे इतना क्यों चाहे Cousin Based Hindi",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "vo-nho-dong-danh-cua-nhan-vat-phan-dien-pha-san",
    title: "Vợ Nhỏ Đỏng Đảnh Của Nhân Vật Phản Diện Phá Sản",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "vi-hon-the-cua-hoac-quan-truong-la-bac-si-thien-tai",
    title: "Vị Hôn Thê Của Hoắc Quân Trưởng Là Bác Sĩ Thiên Tài",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "co-vo-bao-doi-cua-thieu-soai-luc-lanh-lung-la-bac-si-thien-tai",
    title: "Cô Vợ Báo Đời của Thiếu Soái Lục Lạnh Lùng, là Bác Sĩ Thiên Tài!",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-mac-ke-ban-cung-phong-nap-tien-boc-tui-mu-tham-my",
    title: "Trọng Sinh Mặc Kệ Bạn Cùng Phòng Nạp Tiền Bóc Túi Mù Thẩm Mỹ",
    enMotif: "rebirth",
    viMotif: "trọng sinh",
    hiMotif: "पुनर्जन्म",
    idMotif: "terlahir kembali",
    arMotif: "العودة إلى الماضي",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "cara-mengubah-mode-baca-fitur-baru",
    title: "Cara Mengubah Mode Baca (fitur Baru )",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "vo-yeu-bo-tron-tham-tong-phat-dien-truy-the-suot-3-nam-roi",
    title: "Vợ Yêu Bỏ Trốn, Thẩm Tổng Phát Điên Truy Thê Suốt 3 Năm Rồi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-tu-nhan-da-dinh-hon-tu-nho-voi-nam-than",
    title: "Trà Xanh Tự Nhận Đã Đính Hôn Từ Nhỏ Với Nam Thần",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "xuyen-ve-tuoi-19-nuoi-chong-tuong-lai-mot-so-34",
    title: "Xuyên Về Tuổi 19 Nuôi Chồng Tương Lai ~ Mót Số 34",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "bat-coc-nham-thai-tu-gia-toi-bi-anh-dien-cuong-chiem-huu",
    title: "Bắt Cóc Nhầm Thái Tử Gia, Tôi Bị Anh Điên Cuồng Chiếm Hữu",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "najayaz-aulad-ll-ep10-love-stories",
    title: "नाजायज़ औलाद Ll Ep10 Love Stories",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "khi-hai-trai-tim-cung-gioi-lac-nhau-giua-doi",
    title: "Khi Hai Trái Tim Cùng Giới Lạc Nhau Giữa Đời…",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "house-of-amarin-book-adventure-fantasy-magic-school-life-web-novel-royal-road",
    title: "House Of Amarin Book ( Adventure, Fantasy, Magic, School Life ) Web Novel Royal Road",
    enMotif: "school romance, suspense and mystery and fantasy adventure",
    viMotif: "vườn trường, kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "कॉलेज रोमांस, सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "romansa sekolah, misteri dan ketegangan dan petualangan fantasi",
    arMotif: "رومانسية المدرسة, التشويق والغموض و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "a-broken-ex-mercenary-reincarnates-as-a-child-healer-and-begins-his-rise-through-a-magic-tec",
    title: "A Broken Ex-Mercenary Reincarnates As A Child Healer And Begins His Rise Through A Magic-Tech World",
    enMotif: "suspense and mystery and fantasy adventure",
    viMotif: "kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "misteri dan ketegangan dan petualangan fantasi",
    arMotif: "التشويق والغموض و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-tuoi-gi-chi-day-moi-la-matcha-hao-hang",
    title: "Trà Xanh Tuổi Gì Chị Đây Mới Là Matcha Hảo Hạng",
    enMotif: "green tea rival, family drama and suspense and mystery",
    viMotif: "trà xanh, gia đình và kinh dị bí ẩn",
    hiMotif: "छल भरी प्रतिद्वंद्वी, पारिवारिक ड्रामा और सस्पेंस और रहस्य",
    idMotif: "rival bermuka dua, drama keluarga dan misteri dan ketegangan",
    arMotif: "المنافسة الماكرة, دراما عائلية و التشويق والغموض",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hoa-khoi-cam-ca-lop-dung-nuoc-hoa-giong-minh",
    title: "Hoa Khôi Cấm Cả Lớp Dùng Nước Hoa Giống Mình",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "par-us-garib-laraki-ko-chuna-jo-sirph-naukarani-banana-chahati-thi",
    title: "पर उस गरीब लड़की को चुना जो सिर्फ नौकरानी बनना चाहती थी!",
    enMotif: "rich-family romance and palace drama",
    viMotif: "hào môn và cổ trang",
    hiMotif: "अमीर परिवार की रोमांस और राजमहल ड्रामा",
    idMotif: "romansa keluarga kaya dan drama kerajaan",
    arMotif: "رومانسية العائلات الثرية و دراما القصور",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "ghamandi-rajakumari-ke-raste-men-koi-aam-aadami-nahin-aana-chahie",
    title: "घमंडी राजकुमारी के रास्ते में कोई आम आदमी नहीं आना चाहिए!",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "saat-diya-datang-5",
    title: "Saat Diya Datang ( -5)",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "sistem-baca-pikiran-aktif-istri-ceo-batal-cerai-gara-gara-dengar-suara-batin",
    title: "Sistem Baca Pikiran Aktif, Istri CEO Batal Cerai Gara-Gara Dengar Suara Batin!",
    enMotif: "rich-family romance and suspense and mystery",
    viMotif: "hào môn và kinh dị bí ẩn",
    hiMotif: "अमीर परिवार की रोमांस और सस्पेंस और रहस्य",
    idMotif: "romansa keluarga kaya dan misteri dan ketegangan",
    arMotif: "رومانسية العائلات الثرية و التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "show-hen-ho-bien-thanh-hien-truong-tim-vo-cua-anh-de",
    title: "Show Hẹn Hò Biến Thành Hiện Trường Tìm Vợ Của Ảnh Đế",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ca-man-ga-cho-ong-trum-hac-bang-ngo-dau-anh-la-ke-nghien-vo",
    title: "Cá Mặn Gả cho Ông Trùm Hắc Bang Ngờ Đâu Anh là Kẻ Nghiện Vợ",
    enMotif: "comedy",
    viMotif: "hài hước",
    hiMotif: "कॉमेडी",
    idMotif: "komedi",
    arMotif: "الكوميديا",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "bagaimana-cara-agar-kamu-sukses-menulis-di-novel-dan-di-tips-by-poppi-pertiwi",
    title: "BAGAIMANA CARA AGAR KAMU SUKSES MENULIS DI NOVEL DAN DI ? (TIPS By Poppi Pertiwi)",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "thu-khoa-thanh-hoa-bac-dai-chinh-la-thien-kim-that-mo-hon-nha-hao-mon",
    title: "Thủ Khoa Thanh Hoa Bắc Đại Chính là Thiên Kim Thật Mỏ Hỗn Nhà Hào Môn",
    enMotif: "rich-family romance",
    viMotif: "hào môn",
    hiMotif: "अमीर परिवार की रोमांस",
    idMotif: "romansa keluarga kaya",
    arMotif: "رومانسية العائلات الثرية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hoa-khoi-mac-vay-xoe-ren-la-luot-di-hai-dau-tay",
    title: "Hoa Khôi Mặc Váy Xòe Ren Lả Lướt Đi Hái Dâu Tây",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "doi-hon-voi-em-gai-toi-duoc-trum-tai-phiet-cung-chieu",
    title: "Đổi Hôn Với Em Gái, Tôi Được Trùm Tài Phiệt Cưng Chiều",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ban-cung-phong-muon-dua-toi-ra-lam-bia-do-dan",
    title: "Bạn Cùng Phòng Muốn Đưa Tôi Ra Làm Bia đỡ Đạn",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "bi-sa-thai-sau-15-nam-toi-sang-tap-doan-doi-thu",
    title: "Bị Sa Thải Sau 15 Năm, Tôi Sang Tập Đoàn Đối Thủ",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "bhtt-cang-ne-tranh-dai-ty-cang-tien-lai-gan",
    title: "[ BHTT ] Càng Né Tránh, Đại Tỷ Càng Tiến Lại Gần",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "alaml-aldhy-ytlasha-amam-qswh-alwaqa-almady",
    title: "الأمل الذي يتلاشى أمام قسوة الواقع المادي",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "widyaztr-baca-selengkapnya-di-kbm-app",
    title: "Widyaztr Baca Selengkapnya Di KBM App.",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "ep14-takut-jadi-duda-rasa-perjaka",
    title: "Ep14 Takut Jadi Duda Rasa Perjaka",
    enMotif: "rich-family romance and suspense and mystery",
    viMotif: "hào môn và kinh dị bí ẩn",
    hiMotif: "अमीर परिवार की रोमांस और सस्पेंस और रहस्य",
    idMotif: "romansa keluarga kaya dan misteri dan ketegangan",
    arMotif: "رومانسية العائلات الثرية و التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "tawaran-yang-sulit-di-tolak-oleh-aldian-dari-pak-haji",
    title: "Tawaran Yang Sulit Di Tolak Oleh Aldian Dari Pak Haji",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-choc-nham-vi-hon-the-tu-be-cua-thai-tu-gia",
    title: "Trà Xanh Chọc Nhầm Vị Hôn Thê Từ Bé Của Thái Tử Gia",
    enMotif: "green tea rival and school romance",
    viMotif: "trà xanh và vườn trường",
    hiMotif: "छल भरी प्रतिद्वंद्वी और कॉलेज रोमांस",
    idMotif: "rival bermuka dua dan romansa sekolah",
    arMotif: "المنافسة الماكرة و رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hath-rakh-de-sanam-dil-pe-jara-cousin-based-hindi",
    title: "हाथ रख दे सनम दिल पे जरा Cousin Based Hindi",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "toi-block-ban-trai-qua-mang-hoc-ba-thien-tai-phat-dien-roi",
    title: "Tôi Block Bạn Trai Qua Mạng, Học Bá Thiên Tài Phát Điên Rồi",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "lot-xac-ngay-he-toi-tro-thanh-hotgirl-hoc-ba",
    title: "Lột Xác Ngày Hè Tôi Trở Thành Hotgirl ,học Bá",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "vi-hon-the-nhut-nhat-cua-hac-bang-lai-la-ac-mong-cua-gioi-sat-thu",
    title: "Vị Hôn Thê Nhút Nhát Của Hắc Bang Lại Là Ác Mộng Của Giới Sát Thủ",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ini-alasan-utama-kenapa-ceritamu-di-nggak-pernah-viral-cari-tahu-yukk",
    title: "Ini Alasan Utama Kenapa Ceritamu Di Nggak Pernah Viral CARI TAHU YUKK!",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "lan-nay-den-luot-anh-theo-duoi-em",
    title: "Lần Này, Đến Lượt Anh Theo Đuổi Em",
    enMotif: "emotional angst",
    viMotif: "ngược tâm",
    hiMotif: "दर्द भरी कहानी",
    idMotif: "kisah pilu",
    arMotif: "الحكايات الموجعة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-mac-ke-tra-xanh-doi-len-nui-tuyet-an-sushi",
    title: "Trọng Sinh Mặc Kệ Trà Xanh Đòi Lên Núi Tuyết Ăn Sushi",
    enMotif: "rebirth and green tea rival",
    viMotif: "trọng sinh và trà xanh",
    hiMotif: "पुनर्जन्म और छल भरी प्रतिद्वंद्वी",
    idMotif: "terlahir kembali dan rival bermuka dua",
    arMotif: "العودة إلى الماضي و المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "istri-sah-tapi-disembunyikan-ternyata-suami-cinta-adikku-satu-malam-mengubah-segalanya",
    title: "Istri Sah Tapi Disembunyikan Ternyata Suami Cinta Adikku, Satu Malam Mengubah Segalanya",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-mac-ke-ban-than-thay-toi-cuoi-dai-gia",
    title: "Trọng Sinh Mặc Kệ Bạn Thân Thay Tôi Cưới Đại Gia",
    enMotif: "rebirth and marriage drama",
    viMotif: "trọng sinh và cưới gả",
    hiMotif: "पुनर्जन्म और शादी का ड्रामा",
    idMotif: "terlahir kembali dan drama pernikahan",
    arMotif: "العودة إلى الماضي و دراما الزواج",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "subtitles-and-closed-captions",
    title: "Subtitles and Closed Captions",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "my-heart-is-broken-kar",
    title: "My Heart Is Broken Kar,",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "tyron-zapanta-by-c-c",
    title: "Tyron Zapanta By C.C.",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "dai-tieu-thu-mo-hon-cua-gia-toc-bac-kinh-tro-ve",
    title: "Đại Tiểu Thư Mỏ Hỗn của Gia Tộc Bắc Kinh Trở Về",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "i-was-supposed-to-be-the-villain-so-why-is-the-male-lead-obsessed-with-me",
    title: "I Was Supposed To Be The Villain, So Why Is The Male Lead Obsessed With Me!?",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "bi-tra-nam-doi-nguyen-vong-toi-rut-tai-nguyen-va-mat-han-hoa-dien",
    title: "Bị Tra Nam Đổi Nguyện Vọng, Tôi Rút Tài Nguyên Vả Mặt Hắn Hóa Điên",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "the-squad-reads-disturbing-fan-fiction-on",
    title: "The Squad Reads DISTURBING FAN FICTION On !",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "suami-diam-diam-izinkan-adiknya-pakai-rumahku-jadi-gudang-malam-itu-aku-panggil-3-truk",
    title: "Suami Diam-Diam Izinkan Adiknya Pakai Rumahku Jadi Gudang, Malam Itu Aku Panggil 3 Truk",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "dinikahkan-bukan-karena-cinta-tetapi-karena-harta-janji-manismu-bikin-aku",
    title: "Dinikahkan Bukan Karena Cinta, Tetapi Karena Harta!!! Janji Manismu Bikin Aku.....!??",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "mere-dilabar-jani-sunale-dil-ki-pukar-cousin-based-hindi",
    title: "मेरे दिलबर जानी सुनले दिल की पुकार Cousin Based Hindi",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "anh-gach-ten-toi-khoi-bua-tiec-toi-gach-anh-khoi-cuoc-doi",
    title: "Anh Gạch Tên Tôi Khỏi Bữa Tiệc, Tôi Gạch Anh Khỏi Cuộc Đời",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hot-boy-truong-lanh-lung-la-cun-con-nghien-hon-ban-gai",
    title: "Hot Boy Trường Lạnh Lùng Là Cún Con Nghiện Hôn Bạn Gái",
    enMotif: "school romance and family drama",
    viMotif: "vườn trường và gia đình",
    hiMotif: "कॉलेज रोमांस और पारिवारिक ड्रामा",
    idMotif: "romansa sekolah dan drama keluarga",
    arMotif: "رومانسية المدرسة و دراما عائلية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "karorapati-laraki-bhikhari-banakar-nikali-sachcha-pyar-dhundhane-kya-milega-use-sachcha-hama",
    title: "करोड़पति लड़की भिखारी बनकर निकली सच्चा प्यार ढूंढने! क्या मिलेगा उसे सच्चा हमसफर? Story",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "betrayed-and-eaten-by-zombies-she-wakes-up-7-days-early-with-infinite-storage",
    title: "Betrayed And Eaten By Zombies, She Wakes Up 7 Days Early With Infinite Storage!",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "raja-vikramadity-ka-dil-aaya-ek-man-parhane-vali-kumhar-ki-beti-par",
    title: "राजा विक्रमादित्य का दिल आया, एक मन पढ़ने वाली कुम्हार की बेटी पर",
    enMotif: "palace drama",
    viMotif: "cổ trang",
    hiMotif: "राजमहल ड्रामा",
    idMotif: "drama kerajaan",
    arMotif: "دراما القصور",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "tere-ishk-ka-jadu-hindi-romantic-noval",
    title: "तेरे इश्क का जादू Hindi Romantic Noval",
    enMotif: "suspense and mystery and fantasy adventure",
    viMotif: "kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "misteri dan ketegangan dan petualangan fantasi",
    arMotif: "التشويق والغموض و مغامرات خيالية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "hoa-khoi-khoc-nhe-vi-nam-than-muon-but-cua-toi",
    title: "Hoa Khôi Khóc Nhè Vì Nam Thần Mượn Bút Của Tôi",
    enMotif: "emotional angst",
    viMotif: "ngược tâm",
    hiMotif: "दर्द भरी कहानी",
    idMotif: "kisah pilu",
    arMotif: "الحكايات الموجعة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "dai-tieu-thu-hao-mon-day-tinh-tao-nhat-gia-toc",
    title: "Đại Tiểu Thư Hào Môn Đây Tỉnh Táo Nhất Gia Tộc",
    enMotif: "rich-family romance",
    viMotif: "hào môn",
    hiMotif: "अमीर परिवार की रोमांस",
    idMotif: "romansa keluarga kaya",
    arMotif: "رومانسية العائلات الثرية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hoa-khoi-doi-bo-mon-the-chat-vi-so-da-den",
    title: "Hoa Khôi Đòi Bỏ Môn Thể Chất Vì Sợ Da Đen",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "diusir-ayah-kandung-5-tahun-kemudian-kembali-bersama-anak-kembar-bos-jatuh-cinta",
    title: "Diusir Ayah Kandung, 5 Tahun Kemudian Kembali Bersama Anak Kembar & Bos Jatuh Cinta",
    enMotif: "family drama and suspense and mystery",
    viMotif: "gia đình và kinh dị bí ẩn",
    hiMotif: "पारिवारिक ड्रामा और सस्पेंस और रहस्य",
    idMotif: "drama keluarga dan misteri dan ketegangan",
    arMotif: "دراما عائلية و التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "toi-roi-di-sau-lan-cuoi-anh-bao-ve-co-ay",
    title: "Tôi Rời Đi Sau Lần Cuối Anh Bảo Vệ Cô Ấy",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "great-sage-of-humanity",
    title: "Great Sage of Humanity",
    enMotif: "family drama and suspense and mystery",
    viMotif: "gia đình và kinh dị bí ẩn",
    hiMotif: "पारिवारिक ड्रामा और सस्पेंस और रहस्य",
    idMotif: "drama keluarga dan misteri dan ketegangan",
    arMotif: "دراما عائلية و التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "aku-diselingkuhi-gara-gara-wajah-dan-tubuhku-berubah-setelah-lahiran-ini-balasanku",
    title: "Aku Diselingkuhi Gara-gara Wajah Dan Tubuhku Berubah Setelah Lahiran. Ini Balasanku....!!?",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "ek-janm-ka-adhura-pyar-kalayug-men-hoga-milan-love-story-kahani-generate-story",
    title: "एक जन्म का अधूरा प्यार, कलयुग में होगा मिलन Love Story Kahani Generate Story",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "xuyen-thanh-vo-cu-phao-hoi-cua-nguyen-soai-tan-tat",
    title: "Xuyên Thành Vợ Cũ Pháo Hôi Của Nguyên Soái Tàn Tật",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ba-hoang-tau-he-xuyen-vai-ac-nu-quay-nat-show-hen-ho-i-meo-luoi",
    title: "Bà Hoàng Tấu Hề Xuyên Vai Ác Nữ Quẩy Nát Show Hẹn Hò I Mèo Lười",
    enMotif: "palace drama",
    viMotif: "cổ trang",
    hiMotif: "राजमहल ड्रामा",
    idMotif: "drama kerajaan",
    arMotif: "دراما القصور",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-gia-vo-quen-mang-com-de-duoc-nam-than-moi-an",
    title: "# Trà Xanh Giả Vờ Quên Mang Cơm Để Được Nam Thần Mời Ăn",
    enMotif: "green tea rival and suspense and mystery",
    viMotif: "trà xanh và kinh dị bí ẩn",
    hiMotif: "छल भरी प्रतिद्वंद्वी और सस्पेंस और रहस्य",
    idMotif: "rival bermuka dua dan misteri dan ketegangan",
    arMotif: "المنافسة الماكرة و التشويق والغموض",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "lo-nhin-trom-dai-ca-truong-toi-bi-anh-cuop-luon-nu-hon-dau",
    title: "Lỡ Nhìn Trộm Đại Ca Trường, Tôi Bị Anh Cướp Luôn Nụ Hôn Đầu",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-toi-bo-ban-trai-yeu-ke-thu-khong-doi-troi-chung",
    title: "Trọng Sinh, Tôi Bỏ Bạn Trai Yêu Kẻ Thù Không Đội Trời Chung",
    enMotif: "rebirth",
    viMotif: "trọng sinh",
    hiMotif: "पुनर्जन्म",
    idMotif: "terlahir kembali",
    arMotif: "العودة إلى الماضي",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "lo-tat-nham-dai-ca-truong-ai-ngo-toi-bi-anh-cua-luon",
    title: "Lỡ Tát Nhầm Đại Ca Trường, Ai Ngờ Tôi Bị Anh Cưa Luôn",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "shyrlwk-hwlmz-alrwayh-alkamlh-bdwn-anqtaa",
    title: "شيرلوك هولمز (الرواية الكاملة بدون انقطاع)",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "toi-tu-be-da-la-dua-khong-de-choc-i-meo-luoi",
    title: "Tôi Từ Bé Đã là Đứa Không Dễ Chọc I Mèo Lười",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tu-bo-truc-ma-toi-ga-cho-hoc-ba-sieu-cung-vo",
    title: "Từ Bỏ Trúc Mã Tôi Gả Cho Học Bá Siêu Cưng Vợ",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "nilagarh-ki-rajakumari-aur-kaliyug-ka-vir-hindi-love-story-kahani-video-viral-love-story",
    title: "नीलगढ़ की राजकुमारी और कलियुग का वीर Hindi Love Story Kahani Video Viral Love Story",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "my-wish-granting-tree-makes-every-wish-come-true-but-someone-always-pays-the-price",
    title: "My Wish-granting Tree Makes Every Wish Come True, But Someone Always Pays The Price!",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "than-dong-2-tuoi-ruoi-cua-nha-ho-pho-mito-so-357",
    title: "Thần Đồng 2 Tuổi Rưỡi của Nhà Họ Phó ~ Mito Số 357",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ba-ong-anh-trai-mo-hon-lai-so-em-gai",
    title: "Ba Ông Anh Trai Mỏ Hỗn Lại Sợ Em Gái",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-tuong-minh-cao-tay-khong-ngo-toi-moi-la-to-nghe-gia-yeu-duoi",
    title: "Trà Xanh Tưởng Mình Cao Tay Không Ngờ Tôi Mới Là Tổ Nghề Giả Yếu Đuối",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ca-nha-chong-giam-tinh-ke-toi-toi-cho-ho-tuot-doc-khong-phanh",
    title: "Cả Nhà Chồng Giám Tính Kế Tôi, Tôi Cho Họ Tuột Dốc Không Phanh",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hon-trom-ke-thu-roi-bo-tron-3-nam-sau-han-chan-duong",
    title: "Hôn Trộm Kẻ Thù Rồi Bỏ Trốn, 3 Năm Sau Hắn Chặn Đường",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hmaty-lmt-hdwmy-wtrdtny-wana-haml-wbad-snyn-rjat-mkswrh-ttlb-alsmah-wda-ally-amlth",
    title: "حماتي لمت هدومي وطردتني وأنا حامل.. وبعد سنين رجعت مكسورة تطلب السماح ودا اللي عملته!",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "hoa-khoi-dien-ao-ren-ho-lung-ngam-tho-giua-san-truong",
    title: "Hoa Khôi Diện Áo Ren Hở Lưng Ngâm Thơ Giữa Sân Trường",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "the-burden-of-responsibility",
    title: "The Burden of Responsibility",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "a-tense-first-session",
    title: "A Tense First Session",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "trapped-in-the-mansion",
    title: "Trapped In the Mansion",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "planning-a-double-wedding",
    title: "Planning A Double Wedding",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "family-dinner-and-drama",
    title: "Family Dinner and Drama",
    enMotif: "family drama and suspense and mystery",
    viMotif: "gia đình và kinh dị bí ẩn",
    hiMotif: "पारिवारिक ड्रामा और सस्पेंस और रहस्य",
    idMotif: "drama keluarga dan misteri dan ketegangan",
    arMotif: "دراما عائلية و التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "nu-phu-quay-xe-ga-cho-anh-trai-truc-ma-mot-so-57",
    title: "Nữ Phụ Quay Xe Gả cho Anh Trai Trúc Mã ~ Mót Số 57",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-dien-cuong-tron-tranh-nam-chinh-lai-dien-cuong-bam-lay",
    title: "Tôi Điên Cuồng Trốn Tránh, Nam Chính Lại Điên Cuồng Bám Lấy",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-va-co-ban-than-cung-choc-nham-hai-trum-truong-dinh-nguoi",
    title: "Tôi Và Cô Bạn Thân Cùng Chọc Nhầm Hai Trùm Trường Dính Người",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "the-deal-with-romanov",
    title: "The Deal With Romanov",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "trung-sinh-toi-mac-ke-tra-xanh-bo-thi-dai-hoc-cuoi-bai-thien",
    title: "Trùng Sinh Tôi Mặc Kệ Trà Xanh Bỏ Thi Đại Học Cưới Bái Thiến",
    enMotif: "green tea rival, marriage drama and school romance",
    viMotif: "trà xanh, cưới gả và vườn trường",
    hiMotif: "छल भरी प्रतिद्वंद्वी, शादी का ड्रामा और कॉलेज रोमांस",
    idMotif: "rival bermuka dua, drama pernikahan dan romansa sekolah",
    arMotif: "المنافسة الماكرة, دراما الزواج و رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ngay-dau-thuong-nhat-co-gap-nguoi-dan-ong-se-yeu-co-ca-mot-doi",
    title: "Ngày Đau Thương Nhất, Cô Gặp Người Đàn Ông Sẽ Yêu Cô Cả Một Đời",
    enMotif: "emotional angst",
    viMotif: "ngược tâm",
    hiMotif: "दर्द भरी कहानी",
    idMotif: "kisah pilu",
    arMotif: "الحكايات الموجعة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "two-months-of-tutoring",
    title: "Two Months of Tutoring",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "toi-cang-ne-tranh-anh-de-tieu-cang-bam-dinh-khong-buong",
    title: "Tôi Càng Né Tránh, Ảnh Đế Tiêu Càng Bám Dính Không Buông",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "road-trip-and-deception",
    title: "Road Trip and Deception",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "toi-bi-ke-thu-cua-anh-trai-mukbang-den-phat-khoc",
    title: "Tôi Bị Kẻ Thù Của Anh Trai Mukbang Đến Phát Khóc",
    enMotif: "emotional angst",
    viMotif: "ngược tâm",
    hiMotif: "दर्द भरी कहानी",
    idMotif: "kisah pilu",
    arMotif: "الحكايات الموجعة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "betrayed-he-awakened-a-villain-system-and-stole-his-enemy-s-billionaire-wife",
    title: "Betrayed? He Awakened A Villain System And Stole His Enemy's Billionaire Wife!",
    enMotif: "rich-family romance",
    viMotif: "hào môn",
    hiMotif: "अमीर परिवार की रोमांस",
    idMotif: "romansa keluarga kaya",
    arMotif: "رومانسية العائلات الثرية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "toi-ngung-chuc-ngu-ngon-dai-ca-truong-hoang-roi",
    title: "Tôi Ngừng Chúc Ngủ Ngon, Đại Ca Trường Hoảng Rồi",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "meeting-the-bad-boy",
    title: "Meeting the Bad Boy",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "ketika-tiga-menit-menjadi-standar-yang-sulit-dilepaskan",
    title: "Ketika Tiga Menit Menjadi Standar Yang Sulit Dilepaskan",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "buku-bl-seharusnya-aku-yang-jadi-tokoh-antagonis-jadi-kenapa-tokoh-utama-pria-terobsesi-deng",
    title: "[Buku BL] Seharusnya Aku Yang Jadi Tokoh Antagonis, Jadi Kenapa Tokoh Utama Pria Terobsesi Denganku!?",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "reborn-i-accepted-the-love-letter-from-that-worst-student-everyone-was-mocking-me-but-unexpe",
    title: "Reborn,I Accepted The Love Letter From That Worst Student.Everyone Was Mocking Me,but Unexpectedly…",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "the-plan-to-escape",
    title: "The Plan To Escape",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "toi-im-lang-mac-ke-tieu-tam-hieu-nham-me-chong-la-giup-viec",
    title: "Tôi Im Lặng Mặc Kệ Tiểu Tam Hiểu Nhầm Mẹ Chồng là Giúp Việc",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-tung-tung-den-muc-tra-xanh-tram-cam",
    title: "Tôi Tưng Tửng Đến Mức Trà Xanh Trầm Cảm",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "trung-sinh-toi-khong-can-ca-nha-chi-dau-nhat-do-oi-thiu-ve-an",
    title: "Trùng Sinh, Tôi Không Cản Cả Nhà Chị Dâu Nhặt Đồ Ôi Thiu Về Ăn",
    enMotif: "rebirth",
    viMotif: "trọng sinh",
    hiMotif: "पुनर्जन्म",
    idMotif: "terlahir kembali",
    arMotif: "العودة إلى الماضي",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "chay-ka-kap-aur-dosti-ki-shuruaat",
    title: "चाय का कप और दोस्ती की शुरुआत",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "savan-ki-barish-aur-sudha-ka-saval",
    title: "सावन की बारिश और सुधा का सवाल",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "ilahabad-do-shukla-aur-sudha",
    title: "इलाहाबाद, डॉ. शुक्ला और सुधा",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "trung-sinh-ngay-chon-chong-chi-toi-gianh-ga-luu-manh-mo-lam-dai-gia",
    title: "Trùng Sinh Ngày Chọn Chồng, Chị Tôi Giành Gã Lưu Manh Mơ Làm Đại Gia",
    enMotif: "rebirth and suspense and mystery",
    viMotif: "trọng sinh và kinh dị bí ẩn",
    hiMotif: "पुनर्जन्म और सस्पेंस और रहस्य",
    idMotif: "terlahir kembali dan misteri dan ketegangan",
    arMotif: "العودة إلى الماضي و التشويق والغموض",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "chay-tron-bat-thanh-bi-ban-than-bat-ve-lam-vo",
    title: "Chạy Trốn Bất Thành, Bị Bạn Thân Bắt Về Làm Vợ",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "bela-saya-pengacara-oleh-josh-gonzales-bagian-1",
    title: "Bela Saya, Pengacara Oleh Josh Gonzales (Bagian 1)",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "bagiche-ki-sham-aur-anakaha-pyar",
    title: "बगीचे की शाम और अनकहा प्यार",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "novel-86-cinta-part-10-cemburu-tapi-cinta-cerita",
    title: "Novel. 86 Cinta Part-10 Cemburu Tapi Cinta [cerita ]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "ve-si-dang-ghet-cua-toi",
    title: "Vệ Sĩ Đáng Ghét Của Tôi",
    enMotif: "emotional angst",
    viMotif: "ngược tâm",
    hiMotif: "दर्द भरी कहानी",
    idMotif: "kisah pilu",
    arMotif: "الحكايات الموجعة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "eyaraport-par-garib-samajhakar-tikat-phar-di-10-minat-bad-puri-eyaralain-band-ho-gai",
    title: "एयरपोर्ट पर गरीब समझकर टिकट फाड़ दी... 10 मिनट बाद पूरी एयरलाइन बंद हो गई!",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "dibawah-bilik-tentara-pat-1-orang-jail",
    title: "Dibawah Bilik Tentara {Pat 1} Orang Jail",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "meri-hi-bahon-men",
    title: "मेरी ही बाहों में",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "titik-yang-tak-kembali-story",
    title: "Titik Yang Tak Kembali [ Story ]",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "mrydh-b-ama-alwjwh-hfzatw-ghyr-mn-ryhtw-wswtw-alsdmh-mly-arfat-shkwn-hw-bsh",
    title: "مريضة بـ عمى الوجوه…حفظاتو غير من ريحتو وصوتو الصدمة ملي عرفات شكون هو بصح!",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "the-lonely-city-night",
    title: "The Lonely City Night",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "hyn-ysbh-alfragh-jhyma-walshk-qatla",
    title: "حين يصبح الفراغ جحيماً والشك قاتلاً",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "hoa-khoi-khoc-nac-vi-nam-than-muon-but-cua-toi",
    title: "# Hoa Khôi Khóc Nấc Vì Nam Thần Mượn Bút của Tôi",
    enMotif: "emotional angst",
    viMotif: "ngược tâm",
    hiMotif: "दर्द भरी कहानी",
    idMotif: "kisah pilu",
    arMotif: "الحكايات الموجعة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "chandar-ka-aparadh-bodh-aur-duri",
    title: "चंदर का अपराध बोध और दूरी",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "con-ruot-theo-tieu-tam-toi-yeu-luon-ban-chong-mot-so-63",
    title: "Con Ruột Theo Tiểu Tam Tôi Yêu Luôn Bạn Chồng ~ Mót Số 63",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "sudha-ki-shadi-ka-phaisala",
    title: "सुधा की शादी का फैसला",
    enMotif: "marriage drama",
    viMotif: "cưới gả",
    hiMotif: "शादी का ड्रामा",
    idMotif: "drama pernikahan",
    arMotif: "دراما الزواج",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "mayake-men-sudha-aur-chandar-ki-mulakat",
    title: "मायके में सुधा और चंदर की मुलाकात",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "seorang-pria-yang-melalui-duka-dengan-mencuci-piring",
    title: "Seorang Pria Yang Melalui Duka Dengan Mencuci Piring",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "seluruh-keluarga-makan-seafood-merayakan-promosi-suamiku-saat-pulang-mereka-dibuat-terkejut",
    title: "Seluruh Keluarga Makan Seafood Merayakan Promosi Suamiku. Saat Pulang, Mereka Dibuat Terkejut",
    enMotif: "family drama and suspense and mystery",
    viMotif: "gia đình và kinh dị bí ẩn",
    hiMotif: "पारिवारिक ड्रामा और सस्पेंस और रहस्य",
    idMotif: "drama keluarga dan misteri dan ketegangan",
    arMotif: "دراما عائلية و التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "hkayat-ala-alsnh-alhywanat-talmk-fnwn-alhyah-walsyash",
    title: "حكايات على ألسنة الحيوانات تُعلمك فنون الحياة والسياسة",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "saat-melihat-calon-istrinya-aku-tertawa-ngakak-karena",
    title: "Saat Melihat Calon Istrinya Aku Tertawa Ngakak Karena",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "nghe-noi-toi-thich-con-trai-thai-tu-gia-ghen-dien-roi",
    title: "Nghe Nói Tôi Thích Con Trai, Thái Tử Gia Ghen Điên Rồi",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "altrhyb-walmdkhl-ila-alqsh",
    title: "الترحيب والمدخل إلى القصة",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "chuyen-tinh-cua-thu-khoa-va-a-khoa-dai-hoc",
    title: "Chuyện Tình Của Thủ Khoa Và Á Khoa Đại Học",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "novelnya-sempat-saya-remehkan-tapi-ternyata-carpe-diem-that-is-hard-to-find",
    title: "Novelnya Sempat Saya Remehkan, Tapi Ternyata. Carpe Diem That Is Hard To Find",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "hoa-khoi-bat-ca-lop-di-duong-vong-qua-ban-minh",
    title: "Hoa Khôi Bắt Cả Lớp Đi Đường Vòng Qua Bàn Mình",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-ve-nam-nhat-toi-chu-dong-to-tinh-voi-anh-trai-ke-lanh-lung",
    title: "Trọng Sinh Về Năm Nhất, Tôi Chủ Động Tỏ Tình Với Anh Trai Kế Lạnh Lùng",
    enMotif: "rebirth",
    viMotif: "trọng sinh",
    hiMotif: "पुनर्जन्म",
    idMotif: "terlahir kembali",
    arMotif: "العودة إلى الماضي",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-ngung-bam-nguoi-phan-dien-lai-doi-cuoi-toi-mot-so-65",
    title: "Tôi Ngừng Bám Người Phản Diện Lại Đòi Cưới Tôi~ Mót Số 65",
    enMotif: "marriage drama",
    viMotif: "cưới gả",
    hiMotif: "शादी का ड्रामा",
    idMotif: "drama pernikahan",
    arMotif: "دراما الزواج",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ikut-aku-nyonya-anda-akan-tau-kebenarannya-ucap-sopirku",
    title: "Ikut Aku Nyonya, Anda Akan Tau Kebenarannya Ucap Sopirku",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "dinner-with-the-blackwoods",
    title: "Dinner With the Blackwoods",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "vo-cung-nuoi-tu-be-cua-ong-trum-bac-kinh",
    title: "Vợ Cưng Nuôi Từ Bé Của Ông Trùm Bắc Kinh",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "jis-bahu-ko-naukarani-samajha-vahi-nikali-700-karor-ki-malakin-phir-jo-huaa",
    title: "जिस बहु को नौकरानी समझा, वही निकली 700 करोड़ की मालकिन! फिर जो हुआ",
    enMotif: "palace drama",
    viMotif: "cổ trang",
    hiMotif: "राजमहल ड्रामा",
    idMotif: "drama kerajaan",
    arMotif: "دراما القصور",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "you-re-a-celebrity-reading-fanfiction-stories-about-you-on",
    title: "You're A Celebrity Reading Fanfiction Stories About You On",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "living-in-a-prison-of-nightmares-dead-by-daylight",
    title: "Living In A Prison Of Nightmares [Dead By Daylight]",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "vo-cung-cua-2-ae-thai-tu-gia-la-hacker-va-canh-sat",
    title: "Vợ Cưng Của 2 AE Thái Tử Gia Là Hacker Và Cảnh Sát",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ban-trai-cu-doi-truong-hinh-su-van-khong-quen-duoc-toi",
    title: "Bạn Trai Cũ Đội Trưởng Hình Sự Vẫn Không Quên Được Tôi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "defend-me-attorney-by-josh-gonzales-part-1",
    title: "Defend Me, Attorney By Josh Gonzales (Part 1)",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "sesion-2-malam-pengantin-baru",
    title: "Sesion 2 Malam Pengantin Baru",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "ghar-se-nikali-gai-anath-bahanon-ne-pani-puri-bechakar-badal-di-apani-kismat",
    title: "घर से निकाली गई अनाथ बहनों ने पानी पूरी बेचकर बदल दी अपनी किस्मत",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["hi"]
  }),
  storyTitleTopic({
    slug: "sghyrh-hzt-kyan-almrshdy-qsh-drama-rwmansyh-kamlh-mn-arwa-ma-ykwn",
    title: "صغيره هزت كيان المرشدي قصه دراما رومانسيه كامله من أروع ما يكون",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "kyfyh-alhswl-ala-myzh-thwyl-alns-ila-klam-ala-mnsh-watbad-khtwh-bkhtwh",
    title: "كيفية الحصول على ميزة تحويل النص إلى كلام على منصة واتباد (خطوة بخطوة)",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "toi-bong-nhien-ne-tranh-thai-tu-gia-lai-ghen-phat-dien-roi",
    title: "Tôi Bỗng Nhiên Né Tránh, Thái Tử Gia Lại Ghen Phát Điên Rồi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "uong-say-to-tinh-dai-ca-truong-toi-duoc-anh-cung-chieu-het-muc",
    title: "Uống Say Tỏ Tình Đại Ca Trường, Tôi Được Anh Cưng Chiều Hết Mực",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hoc-ba-mo-hon-nha-toi-la-cun-con-rat-hay-ghen",
    title: "Học Bá Mỏ Hỗn Nhà Tôi Là Cún Con Rất Hay Ghen",
    enMotif: "school romance and family drama",
    viMotif: "vườn trường và gia đình",
    hiMotif: "कॉलेज रोमांस और पारिवारिक ड्रामा",
    idMotif: "romansa sekolah dan drama keluarga",
    arMotif: "رومانسية المدرسة و دراما عائلية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "vo-cung-yeu-duoi-cua-trum-phan-dien-hoa-ra-la-sat-thu-cap-s",
    title: "Vợ Cưng Yếu Đuối của Trùm Phản Diện Hóa Ra là Sát Thủ Cấp S",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ta-tong-mat-tri-nho-tuong-toi-la-bao-boi-cua-anh",
    title: "Tạ Tổng Mất Trí Nhớ Tưởng Tôi Là Bảo Bối Của Anh",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "trum-truong-to-tinh-nham-em-gai-sinh-doi-mot-so-68",
    title: "Trùm Trường Tỏ Tình Nhầm Em Gái Sinh Đôi ~ Mót Số 68",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hoc-ba-kho-ua-ai-ngo-lai-tham-thich-toi",
    title: "Học Bá Khó Ưa Ai Ngờ Lại Thầm Thích Tôi",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ban-trai-qua-mang-la-nam-than-tham-thich",
    title: "Bạn Trai Qua Mạng Là Nam Thần Thầm Thích",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "usai-dibentak-mertua-dibuang-suami-di-rest-area-diam-diam-kubekukan-4-kartu-kredit-paginya",
    title: "Usai Dibentak Mertua & Dibuang Suami Di Rest Area, Diam-diam Kubekukan 4 Kartu Kredit. Paginya...!!?",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "toi-khong-theo-duoi-nua-ban-than-anh-trai-hoang-sap-khoc-roi",
    title: "Tôi Không Theo Đuổi Nữa, Bạn Thân Anh Trai Hoảng Sắp Khóc Rồi",
    enMotif: "emotional angst",
    viMotif: "ngược tâm",
    hiMotif: "दर्द भरी कहानी",
    idMotif: "kisah pilu",
    arMotif: "الحكايات الموجعة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "cuoi-truoc-yeu-sau-voi-thai-tu-gia-hac-bang",
    title: "Cưới Trước Yêu Sau Với Thái Tử Gia Hắc Bang",
    enMotif: "rebirth and marriage drama",
    viMotif: "trọng sinh và cưới gả",
    hiMotif: "पुनर्जन्म और शादी का ड्रामा",
    idMotif: "terlahir kembali dan drama pernikahan",
    arMotif: "العودة إلى الماضي و دراما الزواج",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-tuong-bo-dung-nham-bao-boi-cua-ca-nha-thai-tu-gia",
    title: "Trà Xanh Tưởng Bở Đụng Nhầm Bảo Bối Của Cả Nhà Thái Tử Gia",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ga-thay-chi-gai-toi-tro-thanh-cuc-cung-cua-ca-nha-hao-mon",
    title: "Gả Thay Chị Gái, Tôi Trở Thành Cục Cưng Của Cả Nhà Hào Môn",
    enMotif: "rich-family romance",
    viMotif: "hào môn",
    hiMotif: "अमीर परिवार की रोमांस",
    idMotif: "romansa keluarga kaya",
    arMotif: "رومانسية العائلات الثرية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "saat-keluarga-liburan-tanpaku-aku-memilih-pergi-malam-itu-kepulangan-mereka-berubah-jadi-pen",
    title: "Saat Keluarga Liburan Tanpaku Aku Memilih Pergi. Malam Itu Kepulangan Mereka Berubah Jadi Penyesalan",
    enMotif: "family drama and suspense and mystery",
    viMotif: "gia đình và kinh dị bí ẩn",
    hiMotif: "पारिवारिक ड्रामा और सस्पेंस और रहस्य",
    idMotif: "drama keluarga dan misteri dan ketegangan",
    arMotif: "دراما عائلية و التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "the-honeymoon-and-aftermath",
    title: "The Honeymoon and Aftermath",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "a-christmas-happy-ending",
    title: "A Christmas Happy Ending",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "ban-than-15-nam-bat-ngo-lo-ban-chat-dien-cuong-muon-doc-chiem-toi",
    title: "Bạn Thân 15 Năm Bất Ngờ Lộ Bản Chất Điên Cuồng, Muốn Độc Chiếm Tôi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-ao-tuong-minh-la-ngoai-le-cua-thai-tu-gia-nha-toi",
    title: "Trà Xanh Ảo Tưởng Mình Là Ngoại Lệ Của Thái Tử Gia Nhà Tôi",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "saya-dulunya-seorang-penulis-terkenal",
    title: "Saya Dulunya Seorang Penulis Terkenal…",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "tham-gia-show-quan-doi-toi-vo-tinh-pha-hong-kich-ban-cua-nu-than",
    title: "Tham Gia Show Quân Đội Tôi Vô Tình Phá Hỏng Kịch Bản của Nữ Thần",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "she-came-to-wed-the-younger-brother-the-elder-opened-the-door",
    title: "She Came To Wed The Younger Brother. The Elder Opened The Door",
    enMotif: "suspense and mystery",
    viMotif: "kinh dị bí ẩn",
    hiMotif: "सस्पेंस और रहस्य",
    idMotif: "misteri dan ketegangan",
    arMotif: "التشويق والغموض",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "nam-than-hoc-ba-sieu-cung-chieu-ban-gai-nho-hau-dau",
    title: "Nam Thần Học Bá Siêu Cưng Chiều Bạn Gái Nhỏ Hậu Đậu",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "co-vo-nho-duoc-ong-trum-hao-mon-het-long-nuong-chieu",
    title: "Cô Vợ Nhỏ Được Ông Trùm Hào Môn Hết Lòng Nuông Chiều",
    enMotif: "rich-family romance",
    viMotif: "hào môn",
    hiMotif: "अमीर परिवार की रोमांस",
    idMotif: "romansa keluarga kaya",
    arMotif: "رومانسية العائلات الثرية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "jdy-jbrny-atzwj-abn-amy-alaskry-ally-alkl-yhabh-bs-alnhayh-kant",
    title: "جدي جبرني اتزوج ابن عمي العسكري اللي الكل يهابه بس النهاية كانت",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "hb-mhrm-qsh-kamlh-tjmya-alajza-alawl-w-althany-awdh-rayhh-almady",
    title: "حب محرم قصه كامله..تجميع الاجزاء الاول و الثاني عودة رائحة الماضي",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["ar"]
  }),
  storyTitleTopic({
    slug: "tra-xanh-phat-dien-khi-biet-toi-la-ban-gai-anh-de",
    title: "Trà Xanh Phát Điên Khi Biết Tôi Là Bạn Gái Ảnh Đế",
    enMotif: "green tea rival",
    viMotif: "trà xanh",
    hiMotif: "छल भरी प्रतिद्वंद्वी",
    idMotif: "rival bermuka dua",
    arMotif: "المنافسة الماكرة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "map-mo-3-nam-toi-quay-xe-cuoi-tong-tai-cuc-pham-mot-so-75",
    title: "Mập Mờ 3 Năm, Tôi Quay Xe Cưới Tổng Tài Cực Phẩm ~ Mót Số 75",
    enMotif: "rich-family romance and marriage drama",
    viMotif: "hào môn và cưới gả",
    hiMotif: "अमीर परिवार की रोमांस और शादी का ड्रामा",
    idMotif: "romansa keluarga kaya dan drama pernikahan",
    arMotif: "رومانسية العائلات الثرية و دراما الزواج",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "trong-sinh-gia-mu-toi-cuoi-luon-ke-thu-mot-so-71",
    title: "Trọng Sinh Giả Mù, Tôi Cưới Luôn Kẻ Thù ~ Mót Số 71",
    enMotif: "rebirth and marriage drama",
    viMotif: "trọng sinh và cưới gả",
    hiMotif: "पुनर्जन्म और शादी का ड्रामा",
    idMotif: "terlahir kembali dan drama pernikahan",
    arMotif: "العودة إلى الماضي و دراما الزواج",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "bi-bo-roi-toi-duoc-hoa-khoi-va-ca-lop-nhat-ve-nuoi-kota",
    title: "BỊ BỎ RƠI, TÔI ĐƯỢC HOA KHÔI VÀ CẢ LỚP NHẶT VỀ NUÔI ~ Kota",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "vo-bi-mat-cua-anh-de-duoc-anh-cung-nhu-bao-boi",
    title: "Vợ Bí Mật của Ảnh Đế Được Anh Cưng Như Bảo Bối",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "nghe-duoc-tieng-long-nam-than-hoa-ra-anh-la-cun-con-nghien-vo",
    title: "Nghe Được Tiếng Lòng Nam Thần, Hóa Ra Anh Là Cún Con Nghiện Vợ",
    enMotif: "family drama",
    viMotif: "gia đình",
    hiMotif: "पारिवारिक ड्रामा",
    idMotif: "drama keluarga",
    arMotif: "دراما عائلية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hoa-khoi-doi-ca-lop-mac-do-ngu-xuyen-thau-di-hoc-quan-su",
    title: "Hoa Khôi Đòi Cả Lớp Mặc Đồ Ngủ Xuyên Thấu Đi Học Quân Sự",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "tieu-thu-phe-vat-ga-the-lai-la-ban-tay-vang-cuu-mang-tu-lenh",
    title: "Tiểu Thư Phế Vật Gả Thế Lại là Bàn Tay Vàng Cứu Mạng Tư Lệnh",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "sau-nua-dem-toi-huy-hon",
    title: "Sau Nửa Đêm, Tôi Hủy Hôn",
    enMotif: "marriage drama",
    viMotif: "cưới gả",
    hiMotif: "शादी का ड्रामा",
    idMotif: "drama pernikahan",
    arMotif: "دراما الزواج",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "anh-em-thai-tu-gia-chong-lung-chi-em-toi-lam-loan-hao-mon",
    title: "Anh Em Thái Tử Gia Chống Lưng Chị Em Tôi Làm Loạn Hào Môn",
    enMotif: "rebirth and rich-family romance",
    viMotif: "trọng sinh và hào môn",
    hiMotif: "पुनर्जन्म और अमीर परिवार की रोमांस",
    idMotif: "terlahir kembali dan romansa keluarga kaya",
    arMotif: "العودة إلى الماضي و رومانسية العائلات الثرية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "hoc-sinh-moi-doi-bien-lop-pho-hoc-tap-thanh-tro-ly-rieng",
    title: "Học Sinh Mới Đòi Biến Lớp Phó Học Tập Thành Trợ Lý Riêng",
    enMotif: "school romance",
    viMotif: "vườn trường",
    hiMotif: "कॉलेज रोमांस",
    idMotif: "romansa sekolah",
    arMotif: "رومانسية المدرسة",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "i-started-with-blue-silver-grass-and-one-soul-power-system-gave-me-the-sharingan",
    title: "I Started With Blue Silver Grass And One Soul Power, System Gave Me The Sharingan",
    enMotif: "web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "rise-of-the-clone-mage-book-1-part-1",
    title: "Rise Of The Clone Mage, Book 1 Part 1",
    enMotif: "suspense and mystery and fantasy adventure",
    viMotif: "kinh dị bí ẩn và tiên hiệp fantasy",
    hiMotif: "सस्पेंस और रहस्य और फ़ैंटेसी एडवेंचर",
    idMotif: "misteri dan ketegangan dan petualangan fantasi",
    arMotif: "التشويق والغموض و مغامرات خيالية",
    languages: ["en"]
  }),
  storyTitleTopic({
    slug: "story-armero-by-aronia",
    title: "Story 'ARMÉRO' By Aronia",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "bl-terlahir-kembali-di-ruang-operasi-aku-tidak-menyelamatkan-tunanganku-yang-seorang-dokter",
    title: "[BL] Terlahir Kembali Di Ruang Operasi, Aku Tidak Menyelamatkan Tunanganku Yang Seorang Dokter",
    enMotif: "rebirth, marriage drama and suspense and mystery",
    viMotif: "trọng sinh, cưới gả và kinh dị bí ẩn",
    hiMotif: "पुनर्जन्म, शादी का ड्रामा और सस्पेंस और रहस्य",
    idMotif: "terlahir kembali, drama pernikahan dan misteri dan ketegangan",
    arMotif: "العودة إلى الماضي, دراما الزواج و التشويق والغموض",
    languages: ["id"]
  }),
  storyTitleTopic({
    slug: "xuyen-thanh-nguoi-qua-duong-bi-phan-dien-benh-kieu-dien-cuong-chiem-huu",
    title: "Xuyên Thành Người Qua Đường Bị Phản Diện Bệnh Kiều Điên Cuồng Chiếm Hữu",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "toi-khong-theo-duoi-nua-nam-chinh-ghen-dien-len-roi",
    title: "Tôi Không Theo Đuổi Nữa, Nam Chính Ghen Điên Lên Rồi",
    enMotif: "Vietnamese web fiction and romance drama",
    viMotif: "truyện mạng Việt và romance drama",
    hiMotif: "हिंदी वेब स्टोरी और रोमांस ड्रामा",
    idMotif: "cerita online dan drama romansa",
    arMotif: "الروايات الإلكترونية و الدراما الرومانسية",
    languages: ["vi"]
  }),
  storyTitleTopic({
    slug: "ca-lop-deu-trong-sinh-de-va-mat-nho-hoa-khoi",
    title: "Cả Lớp Đều Trọng Sinh Để Vả Mặt Nhỏ Hoa Khôi",
    enMotif: "rebirth and green tea rival",
    viMotif: "trọng sinh và trà xanh",
    hiMotif: "पुनर्जन्म और छल भरी प्रतिद्वंद्वी",
    idMotif: "terlahir kembali dan rival bermuka dua",
    arMotif: "العودة إلى الماضي و المنافسة الماكرة",
    languages: ["vi"]
  })
];

const labels = {
  en: {
    htmlLang: "en",
    dir: "ltr",
    hreflang: "en",
    ogLocale: "en_US",
    schemaLang: "en",
    languageName: "English",
    path: "en",
    audienceLead: "This guide is written for",
    tagRowLabel: "Topic tags",
    storeIos: "App Store",
    storeAndroid: "Google Play",
    storyCtaLabel: "Download Watt Audio",
    storyCtaTitle: "Download Watt Audio to listen to {name}",
    storyCtaText: "Turn supported story links into chapter audio, listen with the screen off, and keep the story moving anywhere.",
    popularHeading: "Popular Wattpad Audio Guides",
    allGuidesHeading: "All Guides",
    guide: "Watt Audio Guide",
    home: "Home",
    guides: "Guides",
    support: "Support",
    download: "Download app",
    downloadCta: "Download on the App Store",
    screenshotTitle: "Screenshot placeholder",
    screenshotSuffix: "Replace this block with your product screenshot later.",
    stepHeading: "Step-by-step setup",
    whyHeading: "Why readers use audio for web stories",
    tipsHeading: "How to get better listening results",
    usefulHeading: "When Watt Audio is most useful",
    faqHeading: "Frequently asked questions",
    relatedHeading: "Related guides",
    ctaHeading: "Download Watt Audio",
    ctaText: "Turn supported story links into chapter audio, listen with the screen off, adjust playback speed, and keep your reading habit moving when life is busy.",
    indexTitle: "Watt Audio Guides",
    indexDescription: "Guides to listen to Wattpad audio, hear Wattpad stories with text to speech, compare Speechify alternatives, and follow web novels, romance, fantasy, and online fiction with Watt Audio.",
    homeTag: "Turn stories into audio and listen anywhere.",
    privacy: "Privacy Policy",
    footer: "AI-assisted educational guide",
    introA: "If you are searching for {focus}, you probably want something more comfortable than staring at a screen for every chapter. Web fiction is easy to discover but not always easy to read in daily life. Chapters arrive at odd times, stories can become very long, and the best reading moments often happen when your hands or eyes are already busy.",
    introB: "Watt Audio is designed around that exact problem. Instead of treating a story page like a normal web article, it helps you bring a supported story link into a listening library, create chapter audio, and continue the story with controls that feel closer to an audiobook player. The goal is not to replace the original story source or the author. The goal is to make personal reading more flexible when you want to listen.",
    whyA: "Reading on a phone is convenient, but it can also become tiring. Bright screens, small text, long scrolling sessions, and constant notifications can make even a favorite story feel harder to finish. Audio gives you another mode. You can continue a chapter during {scenario}, then return to normal reading whenever you want full visual focus.",
    whyB: "The best audio workflow is chapter-based. A generic text reader may speak everything on a web page, including navigation, comments, buttons, and unrelated page elements. A story-focused app should keep attention on the chapter, remember where you are, and give you a clear way to move forward without rebuilding your queue every time.",
    stepIntro: "The simplest way to start is to treat the first chapter as a test. Do not worry about converting an entire library on day one. Add one story, generate one chapter, and check whether the voice, speed, and controls fit the way you like to read.",
    stepOutro: "Once this first flow feels natural, you can use it for longer sessions. Some readers prepare a few chapters before a commute. Others generate only the newest update from a favorite story. The most useful habit is to keep audio preparation close to your real routine, not to create a huge queue that you never finish.",
    tipsIntro: "Text to speech works best when you give yourself permission to adjust the experience. Fiction is not one uniform format. A quiet romance confession, a fantasy battle, a recap chapter, and a casual author's note all have different rhythms. The same playback speed will not always feel right.",
    tipsOutro: "If you care about immersion, listen for a few minutes before deciding whether a chapter is a good fit for audio. Some chapters are perfect for hands-free listening because they are linear and dialogue-driven. Others include lists, unusual formatting, or heavy world-building that may be easier to read visually. A flexible reader uses both modes.",
    usefulA: "Watt Audio is most helpful when the story is already part of your routine. If you follow many serialized stories, you know how easy it is to fall behind. Audio turns small gaps in the day into reading time: a walk, a bus ride, a cleaning session, or a quiet moment before sleep. Those small sessions add up quickly.",
    usefulB: "It is also useful for rereads. When you already know the plot, listening can bring back the atmosphere without requiring the same level of visual attention. You can revisit favorite chapters, catch up before a new update, or move through slower sections while saving your focused reading energy for the scenes you care about most."
  },
  vi: {
    htmlLang: "vi",
    dir: "ltr",
    hreflang: "vi-VN",
    ogLocale: "vi_VN",
    schemaLang: "vi-VN",
    languageName: "Tiếng Việt",
    path: "vi",
    audienceLead: "Bài này dành cho",
    tagRowLabel: "Chủ đề",
    storeIos: "Tải trên App Store",
    storeAndroid: "Tải trên Google Play",
    storyCtaLabel: "Tải Watt Audio",
    storyCtaTitle: "Tải Watt Audio để nghe {name}",
    storyCtaText: "Chuyển link truyện được hỗ trợ thành audio theo chương, nghe khi tắt màn hình và tiếp tục truyện mọi lúc.",
    popularHeading: "Hướng dẫn Wattpad audio nổi bật",
    allGuidesHeading: "Tất cả hướng dẫn",
    guide: "Hướng dẫn Watt Audio",
    home: "Trang chủ",
    guides: "Hướng dẫn",
    support: "Hỗ trợ",
    download: "Tải app",
    downloadCta: "Tải trên App Store",
    screenshotTitle: "Chỗ đặt screenshot",
    screenshotSuffix: "Bạn thay khối này bằng ảnh chụp màn hình sản phẩm sau.",
    stepHeading: "Các bước thực hiện",
    whyHeading: "Vì sao nên nghe truyện bằng audio",
    tipsHeading: "Cách nghe hiệu quả hơn",
    usefulHeading: "Khi nào Watt Audio hữu ích nhất",
    faqHeading: "Câu hỏi thường gặp",
    relatedHeading: "Bài liên quan",
    ctaHeading: "Tải Watt Audio",
    ctaText: "Biến link truyện được hỗ trợ thành audio theo chương, nghe khi tắt màn hình, chỉnh tốc độ và giữ thói quen đọc truyện ngay cả khi bận.",
    indexTitle: "Hướng dẫn Watt Audio",
    indexDescription: "Các hướng dẫn nghe audio trên Wattpad, nghe truyện Wattpad bằng text to speech, app thay thế Speechify, web novel, romance, fantasy và truyện online bằng Watt Audio.",
    homeTag: "Chuyển truyện chữ thành audio, nghe mọi lúc.",
    privacy: "Chính sách quyền riêng tư",
    footer: "Bài hướng dẫn có hỗ trợ bởi AI",
    introA: "Nếu bạn đang tìm cách {focus}, có lẽ bạn muốn một trải nghiệm dễ chịu hơn việc nhìn màn hình cho từng chương. Truyện online rất dễ tìm nhưng không phải lúc nào cũng dễ đọc trong đời sống hằng ngày. Chương mới đến vào những thời điểm lặt vặt, truyện có thể rất dài, còn lúc rảnh đọc tốt nhất lại thường là lúc tay hoặc mắt đã bận.",
    introB: "Watt Audio được thiết kế cho đúng vấn đề đó. Thay vì xem trang truyện như một bài web thông thường, app giúp bạn đưa link truyện được hỗ trợ vào thư viện nghe, tạo audio theo chương và tiếp tục nghe bằng các điều khiển giống một trình phát audiobook. Mục tiêu không phải thay thế nguồn truyện hay tác giả, mà là giúp việc đọc cá nhân linh hoạt hơn khi bạn muốn nghe.",
    whyA: "Đọc trên điện thoại tiện, nhưng cũng dễ mỏi. Màn hình sáng, chữ nhỏ, cuộn lâu và thông báo liên tục có thể làm cả truyện yêu thích trở nên khó theo dõi. Audio cho bạn thêm một chế độ khác. Bạn có thể tiếp tục chương trong lúc {scenario}, rồi quay lại đọc bằng mắt khi muốn tập trung hoàn toàn.",
    whyB: "Workflow nghe tốt nhất nên đi theo chương. Một trình đọc văn bản chung có thể đọc cả menu, bình luận, nút bấm và những phần không liên quan trên trang. App tập trung vào truyện nên giữ sự chú ý ở chương, nhớ vị trí nghe và cho bạn cách đi tiếp rõ ràng mà không phải dựng lại hàng chờ mỗi lần.",
    stepIntro: "Cách bắt đầu đơn giản nhất là xem chương đầu tiên như một lần thử. Đừng vội chuyển cả thư viện trong ngày đầu. Hãy thêm một truyện, tạo một chương và kiểm tra xem giọng đọc, tốc độ, điều khiển có hợp với cách bạn đọc hay không.",
    stepOutro: "Khi luồng đầu tiên đã tự nhiên, bạn có thể dùng cho các buổi nghe dài hơn. Một số người chuẩn bị vài chương trước khi đi làm. Người khác chỉ tạo chương mới nhất của truyện đang theo dõi. Thói quen hữu ích nhất là chuẩn bị audio sát với lịch thật của bạn, không phải tạo một hàng chờ khổng lồ rồi bỏ quên.",
    tipsIntro: "Text to speech hoạt động tốt nhất khi bạn cho phép mình điều chỉnh trải nghiệm. Truyện không phải một định dạng đồng nhất. Một cảnh tỏ tình yên lặng, trận chiến fantasy, chương recap và lời tác giả đều có nhịp khác nhau. Cùng một tốc độ phát không phải lúc nào cũng phù hợp.",
    tipsOutro: "Nếu bạn quan tâm đến sự nhập tâm, hãy nghe vài phút trước khi quyết định chương đó có hợp với audio không. Có chương rất hợp nghe rảnh tay vì tuyến tính và nhiều đối thoại. Có chương chứa danh sách, định dạng lạ hoặc world-building nặng nên đọc bằng mắt sẽ dễ hơn. Người đọc linh hoạt dùng cả hai chế độ.",
    usefulA: "Watt Audio hữu ích nhất khi truyện đã là một phần thói quen của bạn. Nếu bạn theo dõi nhiều truyện đăng kỳ, bạn biết việc tụt lại dễ thế nào. Audio biến các khoảng trống nhỏ trong ngày thành thời gian đọc: đi bộ, đi xe, dọn nhà hoặc vài phút yên tĩnh trước khi ngủ. Những khoảng nhỏ đó cộng lại rất nhanh.",
    usefulB: "App cũng hữu ích khi đọc lại. Khi bạn đã biết cốt truyện, nghe audio có thể kéo lại không khí truyện mà không cần tập trung thị giác như lần đầu. Bạn có thể quay lại chương yêu thích, bắt kịp trước cập nhật mới hoặc đi qua đoạn chậm hơn để dành năng lượng đọc kỹ cho cảnh quan trọng."
  },
  hi: {
    htmlLang: "hi",
    dir: "ltr",
    hreflang: "hi-IN",
    ogLocale: "hi_IN",
    schemaLang: "hi-IN",
    languageName: "हिन्दी",
    path: "hi",
    audienceLead: "यह गाइड इनके लिए है:",
    tagRowLabel: "विषय",
    storeIos: "App Store से डाउनलोड करें",
    storeAndroid: "Google Play से डाउनलोड करें",
    storyCtaLabel: "Watt Audio डाउनलोड करें",
    storyCtaTitle: "{name} सुनने के लिए Watt Audio डाउनलोड करें",
    storyCtaText: "सपोर्टेड कहानी लिंक को चैप्टर ऑडियो में बदलें, स्क्रीन बंद करके सुनें और कहानी कहीं भी आगे बढ़ाएँ।",
    popularHeading: "लोकप्रिय ऑडियो स्टोरी गाइड",
    allGuidesHeading: "सभी गाइड",
    guide: "Watt Audio गाइड",
    home: "होम",
    guides: "गाइड",
    support: "सहायता",
    download: "ऐप डाउनलोड करें",
    downloadCta: "App Store से डाउनलोड करें",
    screenshotTitle: "स्क्रीनशॉट प्लेसहोल्डर",
    screenshotSuffix: "इस हिस्से को बाद में प्रोडक्ट स्क्रीनशॉट से बदलें।",
    stepHeading: "स्टेप-बाय-स्टेप सेटअप",
    whyHeading: "वेब स्टोरी के लिए पाठक ऑडियो क्यों चुनते हैं",
    tipsHeading: "बेहतर सुनने के लिए क्या करें",
    usefulHeading: "Watt Audio कब सबसे ज़्यादा काम आता है",
    faqHeading: "अक्सर पूछे जाने वाले सवाल",
    relatedHeading: "संबंधित गाइड",
    ctaHeading: "Watt Audio डाउनलोड करें",
    ctaText: "सपोर्टेड कहानी लिंक को चैप्टर ऑडियो में बदलें, स्क्रीन बंद करके सुनें, स्पीड बदलें और व्यस्त दिनों में भी कहानी पढ़ने की आदत बनाए रखें।",
    indexTitle: "Watt Audio हिंदी गाइड",
    indexDescription: "हिंदी वेब स्टोरी, Wattpad कहानियाँ और लंबी सीरीज़ को ऑडियो में सुनने की गाइड, टेक्स्ट टू स्पीच टिप्स और Watt Audio का चैप्टर-वाइज़ वर्कफ़्लो।",
    homeTag: "कहानियों को ऑडियो में बदलें और कहीं भी सुनें।",
    privacy: "गोपनीयता नीति",
    footer: "AI की मदद से बनी जानकारी गाइड",
    introA: "अगर आप {focus} का तरीका खोज रहे हैं, तो शायद आप हर चैप्टर के लिए स्क्रीन देखने से ज़्यादा आरामदायक कुछ चाहते हैं। वेब स्टोरी ढूँढ़ना आसान है, लेकिन रोज़मर्रा की ज़िंदगी में उन्हें पढ़ पाना हमेशा आसान नहीं होता। नए चैप्टर अजीब समय पर आते हैं, कहानियाँ बहुत लंबी हो जाती हैं, और पढ़ने का सबसे अच्छा वक़्त अक्सर तब आता है जब हाथ या आँखें पहले से व्यस्त हों।",
    introB: "Watt Audio ठीक इसी समस्या के लिए बना है। कहानी के पेज को एक आम वेब आर्टिकल की तरह मानने के बजाय, यह सपोर्टेड कहानी लिंक को एक लिसनिंग लाइब्रेरी में लाता है, चैप्टर ऑडियो बनाता है और ऑडियोबुक प्लेयर जैसे कंट्रोल के साथ कहानी आगे बढ़ाने देता है। मक़सद मूल स्रोत या लेखक की जगह लेना नहीं है, बल्कि आपकी निजी पढ़ाई को ज़्यादा लचीला बनाना है।",
    whyA: "फ़ोन पर पढ़ना सुविधाजनक है, पर थकाने वाला भी। तेज़ रोशनी, छोटे अक्षर, लंबी स्क्रॉलिंग और लगातार नोटिफ़िकेशन पसंदीदा कहानी को भी बोझ बना देते हैं। ऑडियो एक दूसरा तरीका देता है। आप {scenario} के दौरान चैप्टर आगे बढ़ा सकते हैं, और जब पूरा ध्यान देना हो तब पढ़ने पर लौट सकते हैं।",
    whyB: "सबसे अच्छा ऑडियो वर्कफ़्लो चैप्टर के हिसाब से चलता है। कोई आम टेक्स्ट रीडर पूरे वेब पेज को पढ़ देता है, जिसमें मेन्यू, कमेंट और बटन भी शामिल होते हैं। कहानी पर केंद्रित ऐप ध्यान चैप्टर पर रखता है, आपकी जगह याद रखता है और हर बार क्यू दोबारा बनाए बिना आगे बढ़ने का साफ़ रास्ता देता है।",
    stepIntro: "शुरुआत का सबसे आसान तरीका है पहले चैप्टर को एक टेस्ट की तरह लेना। पहले ही दिन पूरी लाइब्रेरी बदलने की ज़रूरत नहीं है। एक कहानी जोड़ें, एक चैप्टर का ऑडियो बनाएँ और देखें कि आवाज़, स्पीड और कंट्रोल आपकी पढ़ने की आदत से मेल खाते हैं या नहीं।",
    stepOutro: "जब यह पहला फ़्लो सहज लगने लगे, तो इसे लंबे सेशन के लिए इस्तेमाल करें। कुछ पाठक सफ़र से पहले कुछ चैप्टर तैयार कर लेते हैं, कुछ सिर्फ़ नया अपडेट बनाते हैं। सबसे काम की आदत यह है कि ऑडियो तैयारी आपकी असली दिनचर्या के पास रहे, न कि एक बड़ी क़तार बन जाए जो कभी पूरी न हो।",
    tipsIntro: "टेक्स्ट टू स्पीच तब सबसे अच्छा काम करता है जब आप सेटिंग बदलने में झिझकें नहीं। कहानी एक जैसी नहीं होती। एक शांत इज़हार वाला सीन, एक फ़ैंटेसी लड़ाई, एक रीकैप चैप्टर और लेखक का नोट—सबकी लय अलग होती है। एक ही स्पीड हर जगह सही नहीं लगेगी।",
    tipsOutro: "अगर आपको कहानी में डूबना पसंद है, तो कुछ मिनट सुनकर तय करें कि यह चैप्टर ऑडियो के लिए ठीक है या नहीं। संवाद वाले सीधे चैप्टर सुनने में बढ़िया लगते हैं। जिनमें सूचियाँ, अलग फ़ॉर्मैटिंग या भारी वर्ल्ड-बिल्डिंग हो, उन्हें आँखों से पढ़ना आसान रहता है। अच्छा पाठक दोनों तरीक़े इस्तेमाल करता है।",
    usefulA: "Watt Audio तब सबसे ज़्यादा काम आता है जब कहानी आपकी दिनचर्या का हिस्सा बन चुकी हो। अगर आप कई सीरीज़ फ़ॉलो करते हैं तो पीछे छूट जाना आम बात है। ऑडियो दिन के छोटे-छोटे अंतराल को पढ़ने के समय में बदल देता है: टहलना, बस का सफ़र, घर का काम या सोने से पहले के कुछ शांत मिनट। ये छोटे सेशन तेज़ी से जुड़ते हैं।",
    usefulB: "दोबारा सुनने में भी यह उपयोगी है। जब कहानी पहले से पता हो, तब सुनना उसका माहौल लौटा देता है और उतना ध्यान भी नहीं माँगता। आप पसंदीदा चैप्टर दोबारा सुन सकते हैं, नए अपडेट से पहले कहानी ताज़ा कर सकते हैं, या धीमे हिस्सों से गुज़र सकते हैं और अपनी पूरी एकाग्रता उन दृश्यों के लिए बचा सकते हैं जो सबसे मायने रखते हैं।"
  },
  id: {
    htmlLang: "id",
    dir: "ltr",
    hreflang: "id-ID",
    ogLocale: "id_ID",
    schemaLang: "id-ID",
    languageName: "Bahasa Indonesia",
    path: "id",
    audienceLead: "Panduan ini ditujukan untuk",
    tagRowLabel: "Topik",
    storeIos: "Unduh di App Store",
    storeAndroid: "Unduh di Google Play",
    storyCtaLabel: "Unduh Watt Audio",
    storyCtaTitle: "Unduh Watt Audio untuk mendengarkan {name}",
    storyCtaText: "Ubah tautan cerita yang didukung menjadi audio per bab, dengarkan dengan layar mati, dan lanjutkan ceritamu di mana saja.",
    popularHeading: "Panduan Audio Cerita Populer",
    allGuidesHeading: "Semua Panduan",
    guide: "Panduan Watt Audio",
    home: "Beranda",
    guides: "Panduan",
    support: "Dukungan",
    download: "Unduh aplikasi",
    downloadCta: "Unduh di App Store",
    screenshotTitle: "Tempat tangkapan layar",
    screenshotSuffix: "Ganti blok ini dengan tangkapan layar produk nanti.",
    stepHeading: "Panduan langkah demi langkah",
    whyHeading: "Kenapa pembaca memilih audio untuk cerita online",
    tipsHeading: "Cara mendapat hasil dengar yang lebih baik",
    usefulHeading: "Kapan Watt Audio paling berguna",
    faqHeading: "Pertanyaan yang sering diajukan",
    relatedHeading: "Panduan terkait",
    ctaHeading: "Unduh Watt Audio",
    ctaText: "Ubah tautan cerita yang didukung menjadi audio per bab, dengarkan dengan layar mati, atur kecepatan, dan pertahankan kebiasaan membaca walau harimu padat.",
    indexTitle: "Panduan Watt Audio Indonesia",
    indexDescription: "Panduan mendengarkan cerita Wattpad, novel online, dan cerita bersambung panjang dalam bentuk audio, plus tips text to speech dan alur per bab Watt Audio.",
    homeTag: "Ubah cerita menjadi audio dan dengarkan di mana saja.",
    privacy: "Kebijakan Privasi",
    footer: "Panduan edukatif dibantu AI",
    introA: "Kalau kamu sedang mencari cara {focus}, kemungkinan besar kamu ingin sesuatu yang lebih nyaman daripada menatap layar di setiap bab. Cerita online mudah ditemukan, tapi tidak selalu mudah dibaca di sela kesibukan harian. Bab baru muncul di jam yang tidak menentu, ceritanya bisa jadi sangat panjang, dan waktu terbaik untuk membaca sering datang justru saat tangan atau matamu sudah sibuk.",
    introB: "Watt Audio dirancang untuk masalah itu. Alih-alih memperlakukan halaman cerita seperti artikel web biasa, aplikasi ini membantumu memasukkan tautan cerita yang didukung ke dalam pustaka dengar, membuat audio per bab, dan melanjutkan cerita dengan kontrol yang terasa seperti pemutar buku audio. Tujuannya bukan menggantikan sumber cerita atau penulisnya, melainkan membuat kebiasaan membacamu lebih fleksibel.",
    whyA: "Membaca di ponsel memang praktis, tapi juga melelahkan. Layar terang, huruf kecil, scroll panjang, dan notifikasi yang terus muncul bisa membuat cerita favorit pun terasa berat diselesaikan. Audio memberi mode lain. Kamu bisa melanjutkan satu bab sambil {scenario}, lalu kembali membaca saat ingin fokus penuh.",
    whyB: "Alur dengar terbaik itu berbasis bab. Pembaca teks umum bisa membacakan seluruh isi halaman, termasuk menu, komentar, tombol, dan bagian yang tidak relevan. Aplikasi yang fokus pada cerita menjaga perhatian tetap di bab, mengingat posisimu, dan memberi jalan jelas untuk melanjutkan tanpa menyusun ulang antrean setiap kali.",
    stepIntro: "Cara paling sederhana untuk memulai adalah menjadikan bab pertama sebagai uji coba. Tidak perlu memindahkan seluruh pustaka di hari pertama. Tambahkan satu cerita, buat satu bab, lalu cek apakah suara, kecepatan, dan kontrolnya cocok dengan gayamu membaca.",
    stepOutro: "Begitu alur pertama terasa wajar, kamu bisa memakainya untuk sesi yang lebih panjang. Sebagian pembaca menyiapkan beberapa bab sebelum berangkat kerja. Sebagian lain hanya membuat update terbaru dari cerita favorit. Kebiasaan paling berguna adalah menyiapkan audio sedekat mungkin dengan rutinitas nyatamu, bukan menumpuk antrean yang tak pernah selesai.",
    tipsIntro: "Text to speech bekerja paling baik saat kamu membolehkan diri menyesuaikan pengalamannya. Fiksi bukan satu format seragam. Adegan pernyataan cinta yang tenang, pertarungan fantasi, bab rekap, dan catatan penulis punya ritme berbeda. Kecepatan yang sama tidak selalu terasa pas.",
    tipsOutro: "Kalau kamu peduli pada imersi, dengarkan beberapa menit sebelum memutuskan apakah sebuah bab cocok untuk audio. Bab yang linear dan penuh dialog biasanya enak didengar bebas genggam. Bab dengan daftar, format tidak biasa, atau world-building padat lebih mudah dibaca secara visual. Pembaca yang lentur memakai kedua mode.",
    usefulA: "Watt Audio paling membantu ketika cerita sudah jadi bagian rutinitasmu. Kalau kamu mengikuti banyak cerita bersambung, kamu tahu betapa mudahnya tertinggal. Audio mengubah celah kecil dalam sehari menjadi waktu membaca: jalan kaki, naik kendaraan, beres-beres, atau momen tenang sebelum tidur. Sesi-sesi kecil itu cepat menumpuk.",
    usefulB: "Ini juga berguna untuk membaca ulang. Saat alurnya sudah kamu tahu, mendengarkan bisa mengembalikan suasananya tanpa menuntut perhatian visual yang sama. Kamu bisa menengok lagi bab favorit, menyegarkan ingatan sebelum update baru, atau melewati bagian yang lambat sambil menyimpan energi bacamu untuk adegan yang paling kamu tunggu."
  },
  ar: {
    htmlLang: "ar",
    dir: "rtl",
    hreflang: "ar",
    ogLocale: "ar_AR",
    schemaLang: "ar",
    languageName: "العربية",
    path: "ar",
    audienceLead: "هذا الدليل موجّه إلى",
    tagRowLabel: "المواضيع",
    storeIos: "التحميل من App Store",
    storeAndroid: "التحميل من Google Play",
    storyCtaLabel: "حمّل Watt Audio",
    storyCtaTitle: "حمّل Watt Audio للاستماع إلى {name}",
    storyCtaText: "حوّل روابط الروايات المدعومة إلى فصول صوتية، واستمع والشاشة مطفأة، وتابع الرواية أينما كنت.",
    popularHeading: "أدلة الاستماع الأكثر رواجاً",
    allGuidesHeading: "كل الأدلة",
    guide: "دليل Watt Audio",
    home: "الرئيسية",
    guides: "الأدلة",
    support: "الدعم",
    download: "تحميل التطبيق",
    downloadCta: "التحميل من App Store",
    screenshotTitle: "مكان لقطة الشاشة",
    screenshotSuffix: "استبدل هذا الجزء بلقطة شاشة من التطبيق لاحقاً.",
    stepHeading: "خطوات الإعداد",
    whyHeading: "لماذا يفضّل القرّاء الاستماع إلى الروايات",
    tipsHeading: "كيف تحصل على تجربة استماع أفضل",
    usefulHeading: "متى يكون Watt Audio أكثر فائدة",
    faqHeading: "الأسئلة الشائعة",
    relatedHeading: "أدلة ذات صلة",
    ctaHeading: "حمّل Watt Audio",
    ctaText: "حوّل روابط الروايات المدعومة إلى فصول صوتية، واستمع والشاشة مطفأة، واضبط سرعة القراءة، وحافظ على عادتك في متابعة الروايات مهما انشغل يومك.",
    indexTitle: "أدلة Watt Audio بالعربية",
    indexDescription: "أدلة للاستماع إلى روايات Wattpad والروايات العربية الطويلة على شكل فصول صوتية، مع نصائح تحويل النص إلى كلام وطريقة عمل Watt Audio.",
    homeTag: "حوّل الروايات إلى صوت واستمع أينما كنت.",
    privacy: "سياسة الخصوصية",
    footer: "دليل تعليمي بمساعدة الذكاء الاصطناعي",
    introA: "إذا كنت تبحث عن {focus}، فغالباً تريد طريقة أرحم من التحديق في الشاشة مع كل فصل. الروايات على الإنترنت سهلة الاكتشاف، لكنها ليست دائماً سهلة القراءة في زحمة اليوم. الفصول تصدر في أوقات متفرقة، والروايات تطول كثيراً، وأفضل أوقات المتابعة تأتي عادةً وأنت مشغول اليدين أو مرهق العينين.",
    introB: "صُمم Watt Audio لهذه المشكلة تحديداً. فبدل التعامل مع صفحة الرواية كمقال عادي، يساعدك على إدخال رابط رواية مدعوم إلى مكتبة استماع، وإنشاء صوت لكل فصل، ومتابعة الرواية بأدوات تحكّم أقرب إلى مشغّل الكتب الصوتية. الهدف ليس الاستغناء عن المصدر الأصلي أو عن الكاتب، بل جعل قراءتك الشخصية أكثر مرونة.",
    whyA: "القراءة على الهاتف مريحة لكنها متعبة أيضاً. الشاشة الساطعة والخط الصغير والتمرير الطويل والإشعارات المتواصلة قد تجعل حتى الرواية المفضلة عبئاً. الصوت يمنحك وضعاً آخر. يمكنك متابعة فصل أثناء {scenario}، ثم العودة إلى القراءة حين ترغب بتركيز كامل.",
    whyB: "أفضل طريقة للاستماع تقوم على الفصول. القارئ النصي العام قد ينطق كل ما في الصفحة، بما فيه القوائم والتعليقات والأزرار وعناصر لا علاقة لها بالرواية. أما التطبيق المخصص للروايات فيبقي الانتباه على الفصل، ويتذكر موضعك، ويمنحك طريقاً واضحاً للمتابعة دون إعادة بناء قائمتك في كل مرة.",
    stepIntro: "أبسط بداية هي اعتبار الفصل الأول تجربة. لا داعي لتحويل مكتبتك كلها في اليوم الأول. أضف رواية واحدة، وأنشئ فصلاً واحداً، وتحقق إن كان الصوت والسرعة وأدوات التحكم تناسب طريقتك في القراءة.",
    stepOutro: "حين يصبح هذا المسار مألوفاً، استخدمه لجلسات أطول. بعض القرّاء يجهّزون بضعة فصول قبل التنقل، وبعضهم ينشئ الفصل الجديد فقط من رواية يتابعها. أنفع عادة هي أن يبقى تجهيز الصوت قريباً من روتينك الحقيقي، لا أن تبني قائمة ضخمة لن تنهيها.",
    tipsIntro: "تعمل تقنية تحويل النص إلى كلام على أفضل وجه حين تسمح لنفسك بضبط التجربة. الروايات ليست قالباً واحداً. مشهد اعتراف هادئ، ومعركة خيالية، وفصل تلخيص، وملاحظة من الكاتب: لكلٍّ إيقاعه، وسرعة واحدة لن تناسب الجميع.",
    tipsOutro: "إن كان الاندماج في الأجواء يهمّك، استمع بضع دقائق قبل أن تقرر إن كان الفصل مناسباً للصوت. الفصول المتسلسلة الغنية بالحوار ممتازة للاستماع بلا يدين، أما الفصول التي تحوي قوائم أو تنسيقاً غير معتاد أو بناء عالم مكثفاً فقد تكون أسهل بالقراءة. القارئ المرن يستخدم الوضعين معاً.",
    usefulA: "يظهر نفع Watt Audio أكثر حين تصبح الرواية جزءاً من روتينك. من يتابع سلاسل كثيرة يعرف كم يسهل التأخر عنها. الصوت يحوّل الفجوات الصغيرة في اليوم إلى وقت متابعة: مشي، أو طريق، أو ترتيب المنزل، أو دقائق هادئة قبل النوم. هذه الجلسات القصيرة تتراكم بسرعة.",
    usefulB: "وهو مفيد أيضاً عند إعادة الاستماع. حين تعرف الأحداث مسبقاً، يعيد لك الصوت أجواء الرواية دون أن يطلب التركيز البصري نفسه. يمكنك العودة إلى فصولك المفضلة، أو تحديث ذاكرتك قبل صدور فصل جديد، أو تجاوز الأجزاء البطيئة مع الاحتفاظ بتركيزك للمشاهد التي تنتظرها فعلاً."
  }
};

Object.assign(labels, guideOnlyLabels);

// Market-specific evergreen guides live in their own module so the story-title bot,
// which inserts topics at the end of the array above, never has to touch them.
topics.push(...localizedGuideTopics);

// "Does <site> have text to speech?" guides for story sites other than Wattpad.
topics.push(...sourceGuideTopics);

const popularGuideSlugs = [
  "wattpad-bi-chan-vpn",
  "wattpad-khong-vao-duoc",
  "how-to-listen-to-wattpad-stories",
  "pdf-epub-to-audiobook",
  "wattpad-audio-on-android",
  "how-to-listen-to-stories-on-wattpad",
  "does-wattpad-have-audiobooks",
  "does-wattpad-read-to-you",
  "wattpad-audiobook-reader-guide",
  "how-to-get-wattpad-to-read-to-you",
  "does-wattpad-have-text-to-speech",
  "how-to-add-text-to-speech-in-wattpad",
  "wattpad-audio-reader",
  "best-wattpad-audiobook-app"
];

const relatedGuideSlugs = [
  "how-to-listen-to-wattpad-stories",
  "wattpad-audio-on-android",
  "how-to-listen-to-stories-on-wattpad",
  "does-wattpad-have-audiobooks",
  "does-wattpad-read-to-you",
  "can-wattpad-read-stories-aloud",
  "wattpad-audiobook-reader-guide",
  "how-to-get-wattpad-to-read-to-you",
  "does-wattpad-have-text-to-speech",
  "how-to-add-text-to-speech-in-wattpad",
  "wattpad-text-to-speech-android",
  "how-to-listen-to-wattpad-offline",
  "wattpad-audio-reader",
  "best-wattpad-audiobook-app"
];

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function fill(template, page) {
  return template.replaceAll("{focus}", page.focus).replaceAll("{scenario}", page.scenario);
}

function relPrefix(lang) {
  return guideLanguages.includes(lang) ? "../" : "";
}

// Where "Home" points from /<lang>/articles/: the language homepage, or the root
// page for guide-only languages that have no homepage yet.
function homeHref(lang) {
  return siteLanguages.includes(lang) ? "../index.html" : "../../index.html";
}

function articleUrl(lang, slug) {
  return `${siteUrl}/${lang}/articles/${slug}.html`;
}

function topicLanguages(topic) {
  return guideLanguages.filter((lang) => topic[lang]);
}

function absoluteUrl(pathname) {
  return `${siteUrl}${pathname}`;
}

function stylesheetHref(pathname) {
  return `${pathname}?v=${cssVersion}`;
}

function htmlDirAttr(lang) {
  return labels[lang]?.dir === "rtl" ? ` dir="rtl"` : "";
}

// assets/seo.css is authored left-to-right, so RTL pages get a small override block
// instead of a second stylesheet.
function rtlStyleTag(lang) {
  if (labels[lang]?.dir !== "rtl") return "";
  return `
<style>
  body { direction: rtl; text-align: right; }
  ol, ul { padding-left: 0; padding-right: 22px; }
  .home-links a::after { right: auto; left: 18px; transform: rotate(-135deg); }
  .store-options { left: 0; right: auto; }
</style>`;
}

function downloadButtonLinks(lang) {
  const l = labels[lang];
  const iosLabel = l.storeIos;
  const androidLabel = l.storeAndroid;
  const downloadLabel = l.download;
  return `<div class="store-menu">
          <button class="btn store-trigger" type="button" aria-haspopup="true">${downloadLabel}</button>
          <div class="store-options" aria-label="${downloadLabel}">
            <a href="${androidUrl}">${androidLabel}</a>
            <a href="${iosUrl}">${iosLabel}</a>
          </div>
        </div>`;
}

function downloadNavLinks(lang) {
  return downloadButtonLinks(lang);
}

function articleTags(topic, lang) {
  if (topic.kind === "localized-guide" || topic.kind === "source-guide") return ["Watt Audio", ...topic[lang].keywords];
  const shared = ["Watt Audio", "Wattpad audio", "listen to Wattpad audio", "nghe audio trên Wattpad", "nghe audio Wattpad", "text to speech", "text to speech app", "TTS reader", "AI voice", "story audio"];
  const bySlug = {
    "wattpad-bi-chan-vpn": ["Wattpad bị chặn", "Wattpad VPN", "Wattpad blocked", "Wattpad không vào được", "Wattpad DNS"],
    "wattpad-khong-vao-duoc": ["Wattpad không vào được", "Wattpad bị lỗi", "Wattpad not working", "Wattpad loading error"],
    "wattpad-loi-dns-khong-tai-duoc": ["Wattpad lỗi DNS", "Wattpad tải mãi", "Wattpad DNS error", "Wattpad connection problem"],
    "nghe-truyen-khi-wattpad-bi-chan": ["nghe truyện khi Wattpad bị chặn", "Wattpad bị chặn VPN", "Wattpad offline", "truyện audio dự phòng"],
    "what-is-wattpad": ["What is Wattpad", "Wattpad stories", "social storytelling", "web fiction"],
    "can-you-listen-to-wattpad-stories": ["Can you listen to Wattpad", "listen to Wattpad stories", "Wattpad text to speech"],
    "why-readers-prefer-audio": ["why readers prefer audio", "audio reading", "screen fatigue", "hands-free reading"],
    "how-to-convert-wattpad-stories-into-audio": ["convert Wattpad stories into audio", "Wattpad audio converter", "chapter audio"],
    "best-app-to-listen-to-wattpad-stories": ["best app to listen to Wattpad", "Wattpad listening app", "AI story reader"],
    "best-werewolf-stories": ["best werewolf stories", "werewolf romance", "alpha werewolf stories", "supernatural romance"],
    "best-romance-stories": ["best romance stories", "romance audio", "slow burn romance", "love stories"],
    "best-ceo-romance-stories": ["CEO romance stories", "billionaire romance", "office romance", "contract romance"],
    "best-fantasy-romance-stories": ["fantasy romance stories", "romantasy", "magic romance", "enemies to lovers"],
    "best-fanfiction-stories": ["fanfiction stories", "fanfic audio", "alternate universe", "fandom stories"],
    "watt-audio-vs-speechify": ["Watt Audio vs Speechify", "Speechify alternative", "text to speech comparison"],
    "watt-audio-vs-elevenlabs-reader": ["Watt Audio vs ElevenLabs Reader", "ElevenLabs Reader alternative", "AI reader comparison"],
    "best-apps-to-listen-to-stories-faq": ["best apps to listen to stories", "story listening apps", "audio story FAQ"],
    "how-to-listen-to-wattpad-stories": ["listen to Wattpad stories", "Wattpad reader", "story listening"],
    "how-to-listen-to-stories-on-wattpad": ["how to listen to stories on Wattpad", "listen to stories on Wattpad", "Wattpad text to speech"],
    "does-wattpad-have-audiobooks": ["does Wattpad have audiobooks", "Wattpad audiobooks", "audio stories", "Wattpad audio"],
    "wattpad-audiobook-reader-guide": ["Wattpad audiobook", "Wattpad audiobooks", "audiobook reader", "story audio"],
    "how-to-get-wattpad-to-read-to-you": ["can Wattpad read to you", "how to get Wattpad to read to you", "Wattpad read aloud", "text to speech Wattpad"],
    "how-to-add-text-to-speech-in-wattpad": ["how to add text to speech in Wattpad", "add text to speech Wattpad", "Wattpad read aloud", "Wattpad TTS"],
    "does-wattpad-have-text-to-speech": ["does Wattpad have text to speech", "Wattpad text to speech", "Wattpad read aloud", "Wattpad TTS"],
    "wattpad-audio-on-android": ["Wattpad audio Android", "Wattpad audio on Android", "Android story audio", "Google Play story app"],
    "wattpad-text-to-speech-android": ["Wattpad text to speech Android", "Android TTS", "read Wattpad aloud Android", "Google Play TTS"],
    "does-wattpad-read-to-you": ["does Wattpad read to you", "Wattpad read to you", "Wattpad read aloud", "text to speech Wattpad"],
    "can-wattpad-read-stories-aloud": ["can Wattpad read stories aloud", "Wattpad stories read aloud", "Wattpad read aloud", "AI voice reader"],
    "how-to-listen-to-wattpad-offline": ["listen to Wattpad offline", "offline Wattpad audio", "Wattpad offline listening", "offline story audio"],
    "watts-audio": ["watts audio", "watt audio", "wattaudio", "Watt Audio app"],
    "how-to-convert-wattpad-to-audio": ["convert Wattpad to audio", "chapter audio", "audio converter"],
    "best-wattpad-audiobook-app": ["Wattpad audiobook app", "audiobook app", "offline listening"],
    "wattpad-audio-reader": ["Wattpad audio reader", "audio reader", "story reader app"],
    "wattpad-audio-free": ["Wattpad audio free", "free story audio", "free text to speech"],
    "wattpad-audio-mp3": ["Wattpad audio MP3", "MP3 alternative", "offline replay"],
    "wattpad-audio-download": ["Wattpad audio download", "download alternative", "portable listening"],
    "wattpad-audiobooks-free": ["Wattpad audiobooks free", "free audiobooks", "audio stories"],
    "wattpad-audio-books": ["Wattpad audio books", "audio books", "audiobook alternative"],
    "wattpad-audio-romance": ["Wattpad audio romance", "romance audio", "romantic audiobooks"],
    "listen-to-romance-stories-online": ["romance stories", "listen online", "romance audio"],
    "listen-to-fantasy-stories-online": ["fantasy stories", "fantasy audio", "web fiction"],
    "wattpad-text-to-speech-app": ["Wattpad text to speech", "TTS app", "Speechify alternative", "screen fatigue"],
    "best-text-to-speech-app-for-wattpad": ["best text to speech app", "Speechify", "NaturalReader", "Voice Dream Reader", "Wattpad TTS"],
    "speechify-alternative-for-wattpad-stories": ["Speechify alternative", "Speechify for Wattpad", "TTS reader app", "Wattpad audiobook alternative"],
    "wattpad-audio-reader-for-iphone": ["iPhone audio reader", "iOS story app", "background playback"],
    "offline-wattpad-audio-listening": ["offline Wattpad audio", "offline stories", "travel listening"],
    "listen-to-web-novels-with-ai-voice": ["web novels", "AI voice", "serialized fiction"],
    "listen-to-stories-while-commuting": ["commute listening", "hands-free stories", "listen while commuting"]
  };
  const vi = ["nghe truyện", "truyện audio", "giọng đọc AI", "Wattpad tiếng Việt", "nghe truyện offline", "app đọc truyện audio", "app thay thế Speechify"];
  const viTitle = topic.vi?.title?.replace(/^Nghe audio\s+/i, "");
  const storyTitleTags = viTitle
    ? [viTitle, `${viTitle} audio`, `${viTitle} truyện audio`, "truyện audio YouTube", "truyện full audio"]
    : [];
  if (storyOnlyLanguages.includes(lang)) {
    const name = topic.storyTitle || topic[lang]?.title || "";
    const localizedShared = {
      hi: ["Watt Audio", "ऑडियो कहानी", "हिंदी कहानी ऑडियो", "Wattpad ऑडियो", "टेक्स्ट टू स्पीच", "AI आवाज़", "वेब स्टोरी"],
      id: ["Watt Audio", "cerita audio", "audio Wattpad", "novel audio", "text to speech", "suara AI", "cerita online"],
      ar: ["Watt Audio", "رواية صوتية", "روايات صوتية", "Wattpad صوت", "تحويل النص إلى كلام", "صوت الذكاء الاصطناعي", "روايات إلكترونية"]
    }[lang];
    const localizedStory = name
      ? {
        hi: [name, `${name} ऑडियो`, `${name} कहानी ऑडियो`, `${name} हिंदी`],
        id: [name, `${name} audio`, `${name} cerita audio`, `${name} bahasa Indonesia`],
        ar: [name, `${name} صوتي`, `${name} رواية صوتية`, `${name} استماع`]
      }[lang]
      : [];
    return [...localizedShared, ...localizedStory, "Wattpad audio", "story audio"];
  }
  return [...shared, ...storyTitleTags, ...(bySlug[topic.slug] || []), ...(lang === "vi" ? vi : [])];
}

function hashtagText(tag) {
  return `#${tag.replace(/[^\p{L}\p{N}]+/gu, "")}`;
}

function jsonScript(data) {
  return `<script type="application/ld+json">${JSON.stringify(data).replaceAll("</", "<\\/")}</script>`;
}

function baseMeta({ title, description, canonical, image, imageWidth, imageHeight, lang, type = "website", keywords = [] }) {
  const locale = labels[lang]?.ogLocale || "en_US";
  return `${faviconTags}
<meta name="description" content="${escapeHtml(description)}" />
${keywords.length ? `<meta name="keywords" content="${escapeHtml(keywords.join(", "))}" />` : ""}
<meta name="robots" content="index, follow, max-image-preview:large" />
<meta name="author" content="Watt Audio" />
<link rel="canonical" href="${canonical}" />
<link rel="alternate" type="text/plain" title="LLM guide" href="/llms.txt" />
<link rel="alternate" type="application/json" title="Agent discovery" href="/.well-known/ai.json" />
<link rel="service-desc" type="application/openapi+json" title="API catalog" href="/.well-known/openapi.json" />
<link rel="service-desc" type="application/json" title="Agent skills" href="/.well-known/agent-skills.json" />
<link rel="privacy-policy" href="/privacy.html" />
<meta property="og:site_name" content="Watt Audio" />
<meta property="og:locale" content="${locale}" />
<meta property="og:title" content="${escapeHtml(title)}" />
<meta property="og:description" content="${escapeHtml(description)}" />
<meta property="og:type" content="${type}" />
<meta property="og:url" content="${canonical}" />
${image ? `<meta property="og:image" content="${image}" />
<meta property="og:image:width" content="${imageWidth}" />
<meta property="og:image:height" content="${imageHeight}" />
<meta property="og:image:alt" content="${escapeHtml(title)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${escapeHtml(title)}" />
<meta name="twitter:description" content="${escapeHtml(description)}" />
<meta name="twitter:image" content="${image}" />` : ""}`;
}

function topicModified(topic) {
  return topic.published && topic.published > lastModified ? topic.published : lastModified;
}

function sourceGuideLinks(lang, currentSlug = "") {
  return sourceGuideTopics
    .filter((topic) => topic[lang] && topic.slug !== currentSlug)
    .map((topic) => `<a href="${topic.slug}.html">${escapeHtml(topic[lang].title)}</a>`);
}

// Empty for a language that has no source guides yet.
function sourceGuideSection(lang) {
  const links = sourceGuideLinks(lang);
  if (!links.length) return "";
  return `      <h2>${escapeHtml(sourceGuideHeadings[lang])}</h2>
      <div class="article-list">
        ${links.join("\n")}
      </div>
`;
}

function relatedLinks(currentSlug, lang) {
  // A source guide links to the other story sites readers of that language use.
  if (sourceGuideTopics.some((topic) => topic.slug === currentSlug)) {
    const others = sourceGuideTopics.filter((topic) => topic[lang]).map((topic) => topic.slug);
    const at = others.indexOf(currentSlug);
    const next = [...others.slice(at + 1), ...others.slice(0, at)].slice(0, 5);
    return sourceGuideLinks(lang, currentSlug).filter((link) => next.some((slug) => link.includes(`"${slug}.html"`))).join("\n");
  }
  const preferred = relatedGuideSlugs
    .filter((slug) => slug !== currentSlug)
    .map((slug) => topics.find((topic) => topic.slug === slug))
    .filter(Boolean);
  const fallback = topics.filter((topic) => topic.slug !== currentSlug && !relatedGuideSlugs.includes(topic.slug));
  return [...preferred, ...fallback]
    .filter((topic) => topic[lang])
    .slice(0, 4)
    .map((topic) => {
      const page = topic[lang];
      return `<a href="${topic.slug}.html">${escapeHtml(page.title)}</a>`;
    })
    .join("\n");
}

function popularGuideLinks(lang, prefix = "articles/") {
  const curated = popularGuideSlugs
    .map((slug) => topics.find((topic) => topic.slug === slug))
    .filter((topic) => topic?.[lang]);
  // Story-title markets have no curated evergreen guides yet, so fall back to their newest pages.
  const selected = curated.length ? curated : topics.filter((topic) => topic[lang] && topic.kind !== "source-guide").slice(-12).reverse();
  return selected
    .map((topic) => {
      const page = topic[lang];
      return `<a href="${prefix}${topic.slug}.html">${escapeHtml(page.title)}<span>${escapeHtml(page.description)}</span></a>`;
    })
    .join("\n");
}

// Body for pages that carry their own sections (the localized guides): the page's own
// headings and paragraphs, then the shared step / tip structure, instead of the
// boilerplate paragraphs every other guide in that language shares.
function customArticleBody(page, l) {
  const sections = page.sections.map((section) => {
    const paragraphs = (section.p || []).map((text) => `      <p>${escapeHtml(text)}</p>`).join("\n");
    const list = section.ul?.length
      ? `      <ul>\n${section.ul.map((item) => `        <li>${escapeHtml(item)}</li>`).join("\n")}\n      </ul>`
      : "";
    return [`      <h2>${escapeHtml(section.h)}</h2>`, paragraphs, list].filter(Boolean).join("\n");
  }).join("\n\n");
  return `
${sections}

      <h2>${l.stepHeading}</h2>
      <ol>
        ${page.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("\n        ")}
      </ol>

      <h2>${l.tipsHeading}</h2>
      <ul>
        ${page.tips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join("\n        ")}
      </ul>
`;
}

function articleHtml(topic, lang) {
  const page = topic[lang];
  const l = labels[lang];
  const canonical = articleUrl(lang, topic.slug);
  const languages = topicLanguages(topic);
  const defaultLang = languages.includes("en") ? "en" : languages[0];
  const tags = articleTags(topic, lang);
  const title = `${page.title} | Watt Audio`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.title,
    description: page.description,
    image: [absoluteUrl(blogImage.src)],
    author: publisher,
    publisher: {
      "@type": "Organization",
      name: publisher.name,
      logo: {
        "@type": "ImageObject",
        url: publisher.logo
      }
    },
    mainEntityOfPage: canonical,
    inLanguage: l.schemaLang,
    keywords: tags,
    datePublished: topic.published || "2026-06-11",
    dateModified: topicModified(topic)
  };
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: page.title,
    description: page.description,
    image: absoluteUrl(blogImage.src),
    inLanguage: l.schemaLang,
    step: page.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      text: step
    }))
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faq.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer
      }
    }))
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Watt Audio", item: `${siteUrl}/${lang}/` },
      { "@type": "ListItem", position: 2, name: l.guides, item: `${siteUrl}/${lang}/articles/` },
      { "@type": "ListItem", position: 3, name: page.title, item: canonical }
    ]
  };
  const stepItems = page.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("\n");
  const tipItems = page.tips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join("\n");
  const faq = page.faq.map(([question, answer]) => `
      <h3>${escapeHtml(question)}</h3>
      <p>${escapeHtml(answer)}</p>`).join("\n");
  const languageSwitchLink = languages
    .filter((other) => other !== lang)
    .map((other) => `<a href="../../${other}/articles/${topic.slug}.html">${labels[other].languageName}</a>`)
    .join("\n      ");
  const storyTitleName = topic.kind === "story-title"
    ? topic.storyTitle || page.title.replace(/^Nghe audio\s+/i, "").replace(/:\s*Audio Story Listening Guide$/i, "")
    : "";
  const topStoryCta = topic.kind === "story-title"
    ? `

      <section class="story-quick-cta" aria-label="${escapeHtml(l.storyCtaLabel)}">
        <div>
          <strong>${escapeHtml(l.storyCtaTitle.replace("{name}", storyTitleName))}</strong>
          <p>${escapeHtml(l.storyCtaText)}</p>
        </div>
        ${downloadButtonLinks(lang)}
      </section>`
    : "";

  return `<!DOCTYPE html>
<html lang="${l.htmlLang}"${htmlDirAttr(lang)}>
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escapeHtml(title)}</title>
${baseMeta({
  title,
  description: page.description,
  canonical,
  image: absoluteUrl(blogImage.src),
  imageWidth: blogImage.width,
  imageHeight: blogImage.height,
  lang,
  type: "article",
  keywords: tags
})}
${languages.map((other) => `<link rel="alternate" hreflang="${labels[other].hreflang}" href="${articleUrl(other, topic.slug)}" />`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${articleUrl(defaultLang, topic.slug)}" />
${tags.map((tag) => `<meta property="article:tag" content="${escapeHtml(tag)}" />`).join("\n")}
<meta property="article:published_time" content="${topic.published || "2026-06-11"}T00:00:00+07:00" />
<meta property="article:modified_time" content="${topicModified(topic)}T00:00:00+07:00" />
<meta property="article:section" content="${escapeHtml(l.guides)}" />
${jsonScript(articleSchema)}
${jsonScript(howToSchema)}
${jsonScript(faqSchema)}
${jsonScript(breadcrumbSchema)}
${analyticsTags}
<link rel="stylesheet" href="${stylesheetHref("../../assets/seo.css")}" />${rtlStyleTag(lang)}
</head>
<body>
  <div class="wrap">
    <div class="top">
      <img src="../..${appIcon.src}" width="${appIcon.width}" height="${appIcon.height}" alt="Watt Audio app icon" />
      <b>Watt Audio</b>
    </div>
    <nav class="nav">
      <a href="${homeHref(lang)}">${l.home}</a>
      <a href="index.html">${l.guides}</a>
      <a href="../../support.html">${l.support}</a>
      ${languageSwitchLink}
      ${downloadNavLinks(lang)}
    </nav>

    <article>
      <div class="eyebrow">${l.guide}</div>
      <h1>${escapeHtml(page.title)}</h1>
      <p class="intro">${page.lead ? escapeHtml(page.lead) : `${escapeHtml(page.description)} ${l.audienceLead} ${escapeHtml(page.audience)}.`}</p>${topStoryCta}

      <figure class="blog-figure blog-figure-top">
        <picture>
          <source media="(max-width: 700px)" srcset="../..${blogImage.mobile}" width="${blogImage.mobileWidth}" height="${blogImage.mobileHeight}" />
          <img
            src="../..${blogImage.desktop}"
            width="${blogImage.desktopWidth}"
            height="${blogImage.desktopHeight}"
            alt="${escapeHtml(`Watt Audio app blog image for ${page.title}`)}"
            loading="eager"
            fetchpriority="high"
            decoding="async" />
        </picture>
        <figcaption>${escapeHtml(page.screenshot)}</figcaption>
      </figure>

      <div class="tag-row" aria-label="${escapeHtml(l.tagRowLabel)}">
        ${tags.slice(0, 8).map((tag) => `<a href="index.html">${escapeHtml(hashtagText(tag))}</a>`).join("\n        ")}
      </div>

${page.sections ? customArticleBody(page, l) : `      <p>${escapeHtml(fill(l.introA, page))}</p>
      <p>${escapeHtml(fill(l.introB, page))}</p>

      <h2>${l.whyHeading}</h2>
      <p>${escapeHtml(fill(l.whyA, page))}</p>
      <p>${escapeHtml(fill(l.whyB, page))}</p>

      <h2>${l.stepHeading}</h2>
      <p>${escapeHtml(l.stepIntro)}</p>
      <ol>
        ${stepItems}
      </ol>
      <p>${escapeHtml(l.stepOutro)}</p>

      <h2>${l.tipsHeading}</h2>
      <p>${escapeHtml(l.tipsIntro)}</p>
      <ul>
        ${tipItems}
      </ul>
      <p>${escapeHtml(l.tipsOutro)}</p>

      <h2>${l.usefulHeading}</h2>
      <p>${escapeHtml(l.usefulA)}</p>
      <p>${escapeHtml(l.usefulB)}</p>
`}
      <h2>${l.faqHeading}</h2>
      ${faq}

      <div class="cta">
        <h2>${l.ctaHeading}</h2>
        <p>${l.ctaText}</p>
        ${downloadButtonLinks(lang)}
      </div>

      <h2>${l.relatedHeading}</h2>
      <div class="related">
        ${relatedLinks(topic.slug, lang)}
      </div>
    </article>

    <footer>© 2026 Watt Audio · ${l.guides}</footer>
  </div>
</body>
</html>
`;
}

function guidesIndexHtml(lang) {
  const l = labels[lang];
  const title = `${l.indexTitle} | Watt Audio`;
  const canonical = `${siteUrl}/${lang}/articles/`;
  const keywords = {
    vi: ["Watt Audio", "nghe audio trên Wattpad", "nghe truyện Wattpad", "Wattpad audio", "app text to speech", "app thay thế Speechify", "chuyển truyện thành audio", "giọng đọc AI", "truyện audio"],
    en: ["Watt Audio", "listen to Wattpad audio", "Wattpad audio", "story audio guides", "text to speech", "text to speech app", "Speechify alternative", "TTS reader", "AI voice"],
    hi: ["Watt Audio", "ऑडियो कहानी", "हिंदी कहानी ऑडियो", "Wattpad ऑडियो", "टेक्स्ट टू स्पीच", "AI आवाज़", "वेब स्टोरी ऑडियो", "कहानी सुनें"],
    id: ["Watt Audio", "cerita audio", "audio Wattpad", "novel audio", "text to speech", "suara AI", "dengar cerita online", "cerita bersambung"],
    ar: ["Watt Audio", "رواية صوتية", "روايات صوتية", "Wattpad صوت", "تحويل النص إلى كلام", "صوت الذكاء الاصطناعي", "استماع للروايات", "روايات إلكترونية"],
    ...guideOnlyIndexKeywords
  }[lang];
  const list = topics.filter((topic) => topic[lang]).map((topic) => {
    const page = topic[lang];
    return `<a href="${topic.slug}.html">${escapeHtml(page.title)}<span>${escapeHtml(page.description)}</span></a>`;
  }).join("\n");
  return `<!DOCTYPE html>
<html lang="${l.htmlLang}"${htmlDirAttr(lang)}>
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${title}</title>
${baseMeta({
  title,
  description: l.indexDescription,
  canonical,
  image: absoluteUrl(homeImages[lang].src),
  imageWidth: homeImages[lang].width,
  imageHeight: homeImages[lang].height,
  lang,
  type: "website",
  keywords
})}
${guideLanguages.map((other) => `<link rel="alternate" hreflang="${labels[other].hreflang}" href="${siteUrl}/${other}/articles/" />`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${siteUrl}/en/articles/" />
${jsonScript({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: l.indexTitle,
  description: l.indexDescription,
  url: canonical,
  inLanguage: l.schemaLang,
  publisher
})}
${analyticsTags}
<link rel="stylesheet" href="${stylesheetHref("../../assets/seo.css")}" />${rtlStyleTag(lang)}
</head>
<body>
  <div class="wrap">
    <div class="top">
      <img src="../..${appIcon.src}" width="${appIcon.width}" height="${appIcon.height}" alt="Watt Audio app icon" />
      <b>Watt Audio</b>
    </div>
    <nav class="nav">
      <a href="${homeHref(lang)}">${l.home}</a>
      <a href="../../support.html">${l.support}</a>
      ${guideLanguages.filter((other) => other !== lang).map((other) => `<a href="../../${other}/articles/">${labels[other].languageName}</a>`).join("\n      ")}
      ${downloadNavLinks(lang)}
    </nav>
    <article>
      <div class="eyebrow">${l.guides}</div>
      <h1>${l.indexTitle}</h1>
      <p class="intro">${escapeHtml(l.indexDescription)}</p>
      <h2>${escapeHtml(l.popularHeading)}</h2>
      <div class="article-list">
        ${popularGuideLinks(lang, "")}
      </div>
${sourceGuideSection(lang)}      <h2>${escapeHtml(l.allGuidesHeading)}</h2>
      <div class="article-list">
        ${list}
      </div>
    </article>
    <footer>© 2026 Watt Audio</footer>
  </div>
</body>
</html>
`;
}

// Homepage copy per market. "searchLinks" only lists pages that exist in that language,
// so the story-title markets keep the section empty until they have evergreen guides.
const homeCopy = {
  en: {
    title: "Watt Audio | Turn Stories into Audio",
    description: "Listen to Wattpad stories as audio with Watt Audio. Turn stories you can access into personal audio and listen anytime, anywhere.",
    keywords: ["Watt Audio", "listen to Wattpad audio", "Wattpad audio app", "text to speech stories", "text to speech app for Wattpad", "Speechify alternative", "AI voice reader", "listen to stories"],
    guideTitle: "Watt Audio Guides",
    guideSub: "Listening guides and TTS tips",
    appTitle: "Listen to stories your way",
    appText: "Listen to Wattpad stories as audio, turn stories you can access into personal audio, and keep your reading habit moving anywhere.",
    seoText: "Watt Audio is a mobile app for people who want to listen to Wattpad audio, use story text to speech, compare Speechify alternatives, follow web novels, romance, fantasy, background playback, chapter audio, and offline replay.",
    trustChips: ["Wattpad audio", "Chapter listening", "Background playback", "iOS & Android", "Personal use"],
    trustLabel: "Watt Audio highlights",
    heroEyebrow: "Listen to Wattpad Audio",
    heroHeading: "Turn story links into chapter audio",
    heroText: "Watt Audio is built for readers who search for Wattpad audio, text to speech for stories, and a better way to keep up with long chapters without staring at the screen.",
    whyEyebrow: "Why Readers Use Audio",
    whyHeading: "Made for long story sessions",
    pagesLabel: "Watt Audio pages",
    aboutTitle: "About Watt Audio",
    aboutSub: "App details and listening workflow",
    supportSub: "Help and contact",
    searchesEyebrow: "Popular Searches",
    searchesHeading: "Guides for Wattpad audio, TTS, and story listening",
    popularEyebrow: "Popular Guides",
    popularHeading: "Popular Wattpad Audio Guides",
    popularLabel: "Popular Wattpad audio guides",
    faqHeading: "Common questions about Wattpad audio",
    workflowItems: [
      ["Paste a story link", "Start from a supported story link you can access instead of copying text paragraph by paragraph."],
      ["Generate chapter audio", "Turn long chapters into personal audio so your listening progress stays organized."],
      ["Listen hands-free", "Keep up with stories while commuting, resting your eyes, doing chores, or listening before sleep."]
    ],
    painItems: [
      ["Less screen fatigue", "Use audio when your eyes are tired but you still want to continue a story."],
      ["Better than generic TTS for chapters", "A story library keeps chapters, playback, and rereads easier to manage than one-off text selection."],
      ["Useful for Wattpad-style stories", "Works best for serialized fiction, romance, fantasy, fanfiction, web novels, and long updates."]
    ],
    searchLinks: [
      ["How to listen to Wattpad stories", "articles/how-to-listen-to-wattpad-stories.html"],
      ["Wattpad text to speech", "articles/wattpad-text-to-speech-app.html"],
      ["Can Wattpad read to you?", "articles/how-to-get-wattpad-to-read-to-you.html"],
      ["Speechify alternative", "articles/speechify-alternative-for-wattpad-stories.html"],
      ["Does Wattpad have audiobooks?", "articles/does-wattpad-have-audiobooks.html"],
      ["Wattpad audio on Android", "articles/wattpad-audio-on-android.html"],
      ["Offline Wattpad audio", "articles/how-to-listen-to-wattpad-offline.html"]
    ],
    homeFaq: [
      ["Can you listen to Wattpad stories as audio?", "Yes. Watt Audio helps you turn supported story links you can access into personal chapter audio for hands-free listening."],
      ["Is Watt Audio available on Android?", "Yes. Watt Audio has download links for Android on Google Play and iOS on the App Store."],
      ["Is Watt Audio affiliated with Wattpad?", "No. Watt Audio is independent and is not owned by, operated by, or officially affiliated with Wattpad."],
      ["Why use Watt Audio instead of a generic text to speech app?", "Watt Audio is built around story links, chapter audio, background playback, and listening progress, which is more comfortable for long serialized fiction."]
    ]
  },
  vi: {
    title: "Watt Audio | Chuyển truyện chữ thành audio",
    description: "Nghe audio trên Wattpad bằng Watt Audio. Chuyển truyện chữ bạn truy cập được thành audio và nghe mọi lúc mọi nơi.",
    keywords: ["Watt Audio", "nghe audio trên Wattpad", "nghe truyện Wattpad", "Wattpad audio", "app text to speech", "app thay thế Speechify", "chuyển truyện thành audio", "app đọc truyện audio", "giọng đọc AI"],
    guideTitle: "Hướng dẫn Watt Audio",
    guideSub: "Hướng dẫn nghe truyện và TTS",
    appTitle: "Nghe truyện theo cách của bạn",
    appText: "Nghe audio trên Wattpad, chuyển truyện chữ bạn truy cập được thành audio và tiếp tục nghe mọi lúc mọi nơi.",
    seoText: "Watt Audio là app mobile cho nhu cầu nghe audio trên Wattpad, nghe truyện Wattpad, Wattpad audio, text to speech cho truyện, giọng đọc AI, app thay thế Speechify, web novel, romance, fantasy, phát nền, audio theo chương và nghe lại offline.",
    trustChips: ["Nghe audio Wattpad", "Theo từng chương", "Phát nền", "iOS & Android", "Dùng cá nhân"],
    trustLabel: "Điểm nổi bật của Watt Audio",
    heroEyebrow: "Nghe audio trên Wattpad",
    heroHeading: "Chuyển link truyện thành audio theo chương",
    heroText: "Watt Audio dành cho người đang tìm cách nghe audio trên Wattpad, text to speech cho truyện và cách theo dõi chương dài mà không phải nhìn màn hình liên tục.",
    whyEyebrow: "Vì sao người đọc chọn audio",
    whyHeading: "Hợp với những buổi nghe truyện dài",
    pagesLabel: "Các trang Watt Audio",
    aboutTitle: "Giới thiệu Watt Audio",
    aboutSub: "Thông tin app và cách nghe truyện",
    supportSub: "Trợ giúp và liên hệ",
    searchesEyebrow: "Từ khóa người đọc hay tìm",
    searchesHeading: "Hướng dẫn về Wattpad audio, TTS và nghe truyện",
    popularEyebrow: "Hướng dẫn nổi bật",
    popularHeading: "Hướng dẫn Wattpad audio nổi bật",
    popularLabel: "Hướng dẫn Wattpad audio nổi bật",
    faqHeading: "Câu hỏi thường gặp về nghe audio Wattpad",
    workflowItems: [
      ["Dán link truyện", "Bắt đầu từ link truyện được hỗ trợ mà bạn truy cập được, không cần copy từng đoạn chữ."],
      ["Tạo audio theo chương", "Chuyển chương dài thành audio cá nhân để tiến độ nghe luôn gọn gàng."],
      ["Nghe rảnh tay", "Theo dõi truyện khi đi làm, nghỉ mắt, làm việc nhà hoặc nghe trước khi ngủ."]
    ],
    painItems: [
      ["Đỡ mỏi mắt", "Dùng audio khi mắt đã mệt nhưng vẫn muốn nghe tiếp truyện."],
      ["Hợp truyện dài hơn TTS chung", "Thư viện truyện giữ chương, playback và nghe lại gọn hơn việc chọn text thủ công."],
      ["Dành cho truyện kiểu Wattpad", "Hợp với truyện đăng kỳ, romance, fantasy, fanfiction, web novel và chương dài."]
    ],
    searchLinks: [
      ["Cách nghe truyện Wattpad", "articles/how-to-listen-to-wattpad-stories.html"],
      ["Nghe audio trên Wattpad", "articles/how-to-listen-to-stories-on-wattpad.html"],
      ["Wattpad bị chặn", "articles/wattpad-bi-chan-vpn.html"],
      ["Wattpad text to speech", "articles/wattpad-text-to-speech-app.html"],
      ["Wattpad audio Android", "articles/wattpad-audio-on-android.html"],
      ["App nghe audiobook Wattpad", "articles/best-wattpad-audiobook-app.html"],
      ["Nghe Wattpad offline", "articles/how-to-listen-to-wattpad-offline.html"]
    ],
    homeFaq: [
      ["Có nghe truyện Wattpad bằng audio được không?", "Có. Watt Audio giúp bạn chuyển link truyện được hỗ trợ mà bạn truy cập được thành audio theo chương để nghe rảnh tay."],
      ["Watt Audio có Android chưa?", "Có. Watt Audio có link tải Android trên Google Play và iOS trên App Store."],
      ["Watt Audio có phải của Wattpad không?", "Không. Watt Audio là app độc lập, không thuộc sở hữu, vận hành hoặc liên kết chính thức với Wattpad."],
      ["Vì sao dùng Watt Audio thay vì app text to speech chung?", "Watt Audio tập trung vào link truyện, audio theo chương, phát nền và tiến độ nghe, nên hợp với truyện đăng kỳ dài hơn."]
    ]
  },
  hi: {
    title: "Watt Audio | कहानियों को ऑडियो में बदलें",
    description: "Watt Audio के साथ Wattpad और हिंदी वेब स्टोरी को ऑडियो में सुनें। जिन कहानियों तक आपकी पहुँच है, उन्हें निजी ऑडियो में बदलें और कभी भी, कहीं भी सुनें।",
    keywords: ["Watt Audio", "ऑडियो कहानी ऐप", "हिंदी कहानी ऑडियो", "Wattpad ऑडियो", "टेक्स्ट टू स्पीच हिंदी", "AI आवाज़ रीडर", "कहानी सुनने वाला ऐप", "वेब स्टोरी ऑडियो"],
    guideTitle: "Watt Audio गाइड",
    guideSub: "सुनने की गाइड और TTS टिप्स",
    appTitle: "कहानियाँ अपने तरीक़े से सुनें",
    appText: "Wattpad और वेब स्टोरी को ऑडियो में सुनें, अपनी पहुँच वाली कहानियों को निजी ऑडियो में बदलें और पढ़ने की आदत कहीं भी जारी रखें।",
    seoText: "Watt Audio एक मोबाइल ऐप है उन पाठकों के लिए जो Wattpad ऑडियो, कहानी के लिए टेक्स्ट टू स्पीच, हिंदी वेब स्टोरी, रोमांस, फ़ैंटेसी, बैकग्राउंड प्लेबैक, चैप्टर ऑडियो और ऑफ़लाइन रीप्ले चाहते हैं।",
    trustChips: ["Wattpad ऑडियो", "चैप्टर-वाइज़ सुनना", "बैकग्राउंड प्लेबैक", "iOS और Android", "निजी इस्तेमाल"],
    trustLabel: "Watt Audio की ख़ास बातें",
    heroEyebrow: "कहानियाँ ऑडियो में सुनें",
    heroHeading: "कहानी के लिंक को चैप्टर ऑडियो में बदलें",
    heroText: "Watt Audio उन पाठकों के लिए है जो Wattpad ऑडियो, कहानी के लिए टेक्स्ट टू स्पीच और लंबे चैप्टर बिना स्क्रीन देखे पूरे करने का तरीका खोजते हैं।",
    whyEyebrow: "पाठक ऑडियो क्यों चुनते हैं",
    whyHeading: "लंबे रीडिंग सेशन के लिए बना",
    pagesLabel: "Watt Audio के पेज",
    aboutTitle: "Watt Audio के बारे में",
    aboutSub: "ऐप की जानकारी और सुनने का तरीका",
    supportSub: "मदद और संपर्क",
    searchesEyebrow: "लोकप्रिय खोज",
    searchesHeading: "ऑडियो कहानी और TTS से जुड़ी गाइड",
    popularEyebrow: "लोकप्रिय गाइड",
    popularHeading: "लोकप्रिय ऑडियो स्टोरी गाइड",
    popularLabel: "लोकप्रिय ऑडियो स्टोरी गाइड",
    faqHeading: "ऑडियो में कहानी सुनने से जुड़े आम सवाल",
    workflowItems: [
      ["कहानी का लिंक पेस्ट करें", "पैराग्राफ़-दर-पैराग्राफ़ कॉपी करने के बजाय सपोर्टेड कहानी लिंक से शुरू करें।"],
      ["चैप्टर ऑडियो बनाएँ", "लंबे चैप्टर को निजी ऑडियो में बदलें ताकि सुनने की प्रोग्रेस व्यवस्थित रहे।"],
      ["बिना हाथ लगाए सुनें", "सफ़र में, आँखें आराम देते हुए, घर का काम करते हुए या सोने से पहले कहानी आगे बढ़ाएँ।"]
    ],
    painItems: [
      ["आँखों की थकान कम", "जब आँखें थक जाएँ पर कहानी आगे बढ़ानी हो, तब ऑडियो काम आता है।"],
      ["आम TTS से बेहतर", "स्टोरी लाइब्रेरी चैप्टर, प्लेबैक और दोबारा सुनना संभालना आसान बनाती है।"],
      ["वेब स्टोरी के लिए उपयुक्त", "सीरीज़, रोमांस, फ़ैंटेसी, फ़ैनफ़िक्शन और लंबे अपडेट के लिए सबसे अच्छा।"]
    ],
    searchLinks: [],
    homeFaq: [
      ["क्या Wattpad कहानियाँ ऑडियो में सुनी जा सकती हैं?", "हाँ। Watt Audio आपकी पहुँच वाली सपोर्टेड कहानी लिंक को निजी चैप्टर ऑडियो में बदलने में मदद करता है।"],
      ["क्या Watt Audio Android पर उपलब्ध है?", "हाँ। Watt Audio Android के लिए Google Play और iOS के लिए App Store पर उपलब्ध है।"],
      ["क्या Watt Audio का Wattpad से कोई संबंध है?", "नहीं। Watt Audio स्वतंत्र है और Wattpad के स्वामित्व, संचालन या आधिकारिक साझेदारी में नहीं है।"],
      ["आम टेक्स्ट टू स्पीच ऐप के बजाय Watt Audio क्यों?", "Watt Audio कहानी लिंक, चैप्टर ऑडियो, बैकग्राउंड प्लेबैक और लिसनिंग प्रोग्रेस पर बना है, जो लंबी सीरीज़ के लिए ज़्यादा आरामदायक है।"]
    ]
  },
  id: {
    title: "Watt Audio | Ubah Cerita Menjadi Audio",
    description: "Dengarkan cerita Wattpad dan novel online sebagai audio bersama Watt Audio. Ubah cerita yang bisa kamu akses menjadi audio pribadi dan dengarkan kapan saja, di mana saja.",
    keywords: ["Watt Audio", "aplikasi cerita audio", "audio Wattpad", "novel audio Indonesia", "text to speech cerita", "pembaca suara AI", "dengar cerita online", "audio novel bersambung"],
    guideTitle: "Panduan Watt Audio",
    guideSub: "Panduan mendengar dan tips TTS",
    appTitle: "Dengarkan cerita dengan caramu",
    appText: "Dengarkan cerita Wattpad sebagai audio, ubah cerita yang bisa kamu akses menjadi audio pribadi, dan lanjutkan kebiasaan membacamu di mana saja.",
    seoText: "Watt Audio adalah aplikasi mobile untuk kamu yang ingin mendengarkan audio Wattpad, memakai text to speech untuk cerita, mengikuti novel online, romansa, fantasi, pemutaran latar, audio per bab, dan putar ulang offline.",
    trustChips: ["Audio Wattpad", "Dengar per bab", "Pemutaran latar", "iOS & Android", "Pemakaian pribadi"],
    trustLabel: "Keunggulan Watt Audio",
    heroEyebrow: "Dengarkan Cerita dalam Audio",
    heroHeading: "Ubah tautan cerita menjadi audio per bab",
    heroText: "Watt Audio dibuat untuk pembaca yang mencari audio Wattpad, text to speech untuk cerita, dan cara lebih nyaman mengikuti bab panjang tanpa terus menatap layar.",
    whyEyebrow: "Kenapa Pembaca Memilih Audio",
    whyHeading: "Dibuat untuk sesi baca yang panjang",
    pagesLabel: "Halaman Watt Audio",
    aboutTitle: "Tentang Watt Audio",
    aboutSub: "Detail aplikasi dan alur mendengarkan",
    supportSub: "Bantuan dan kontak",
    searchesEyebrow: "Pencarian Populer",
    searchesHeading: "Panduan audio cerita dan text to speech",
    popularEyebrow: "Panduan Populer",
    popularHeading: "Panduan Audio Cerita Populer",
    popularLabel: "Panduan audio cerita populer",
    faqHeading: "Pertanyaan umum tentang audio cerita",
    workflowItems: [
      ["Tempel tautan cerita", "Mulai dari tautan cerita yang didukung, bukan menyalin teks paragraf demi paragraf."],
      ["Buat audio per bab", "Ubah bab panjang menjadi audio pribadi supaya progres dengarmu tetap rapi."],
      ["Dengarkan bebas genggam", "Ikuti ceritanya sambil di perjalanan, mengistirahatkan mata, beres-beres, atau sebelum tidur."]
    ],
    painItems: [
      ["Mata tidak cepat lelah", "Pakai audio saat matamu lelah tapi kamu masih ingin melanjutkan cerita."],
      ["Lebih pas daripada TTS umum", "Pustaka cerita membuat bab, pemutaran, dan baca ulang lebih mudah diatur."],
      ["Cocok untuk cerita bersambung", "Paling pas untuk fiksi berseri, romansa, fantasi, fanfiksi, dan update panjang."]
    ],
    searchLinks: [],
    homeFaq: [
      ["Apakah cerita Wattpad bisa didengarkan sebagai audio?", "Bisa. Watt Audio membantumu mengubah tautan cerita yang didukung menjadi audio per bab untuk didengarkan bebas genggam."],
      ["Apakah Watt Audio tersedia di Android?", "Ya. Watt Audio tersedia di Google Play untuk Android dan App Store untuk iOS."],
      ["Apakah Watt Audio berafiliasi dengan Wattpad?", "Tidak. Watt Audio berdiri sendiri dan tidak dimiliki, dioperasikan, atau berafiliasi resmi dengan Wattpad."],
      ["Kenapa pakai Watt Audio dan bukan aplikasi text to speech biasa?", "Watt Audio dibangun untuk tautan cerita, audio per bab, pemutaran latar, dan progres mendengar, yang lebih nyaman untuk cerita berseri panjang."]
    ]
  },
  ar: {
    title: "Watt Audio | حوّل الروايات إلى صوت",
    description: "استمع إلى روايات Wattpad والروايات العربية كملفات صوتية مع Watt Audio. حوّل الروايات التي يمكنك الوصول إليها إلى صوت شخصي واستمع في أي وقت وأي مكان.",
    keywords: ["Watt Audio", "تطبيق روايات صوتية", "روايات صوتية عربية", "Wattpad صوت", "تحويل النص إلى كلام", "قارئ بصوت الذكاء الاصطناعي", "الاستماع إلى الروايات", "روايات إلكترونية صوتية"],
    guideTitle: "أدلة Watt Audio",
    guideSub: "أدلة الاستماع ونصائح تحويل النص إلى كلام",
    appTitle: "استمع إلى الروايات بطريقتك",
    appText: "استمع إلى روايات Wattpad كملفات صوتية، وحوّل ما تصل إليه من روايات إلى صوت شخصي، وواصل عادتك في القراءة أينما كنت.",
    seoText: "Watt Audio تطبيق للهاتف لمن يريد الاستماع إلى روايات Wattpad، واستخدام تحويل النص إلى كلام، ومتابعة الروايات الإلكترونية والرومانسية والخيالية، مع التشغيل في الخلفية والفصول الصوتية وإعادة الاستماع دون إنترنت.",
    trustChips: ["روايات Wattpad صوتياً", "الاستماع فصلاً بفصل", "تشغيل في الخلفية", "iOS و Android", "استخدام شخصي"],
    trustLabel: "أبرز مزايا Watt Audio",
    heroEyebrow: "استمع إلى الروايات صوتياً",
    heroHeading: "حوّل روابط الروايات إلى فصول صوتية",
    heroText: "صُمم Watt Audio للقرّاء الذين يبحثون عن روايات Wattpad الصوتية، وتحويل النص إلى كلام، وطريقة أفضل لمتابعة الفصول الطويلة دون التحديق في الشاشة.",
    whyEyebrow: "لماذا يختار القرّاء الصوت",
    whyHeading: "مصمّم لجلسات القراءة الطويلة",
    pagesLabel: "صفحات Watt Audio",
    aboutTitle: "عن Watt Audio",
    aboutSub: "تفاصيل التطبيق وطريقة الاستماع",
    supportSub: "المساعدة والتواصل",
    searchesEyebrow: "عمليات بحث شائعة",
    searchesHeading: "أدلة الروايات الصوتية وتحويل النص إلى كلام",
    popularEyebrow: "أدلة رائجة",
    popularHeading: "أدلة الاستماع الأكثر رواجاً",
    popularLabel: "أدلة الاستماع الأكثر رواجاً",
    faqHeading: "أسئلة شائعة عن الروايات الصوتية",
    workflowItems: [
      ["ألصق رابط الرواية", "ابدأ من رابط رواية مدعوم بدل نسخ النص فقرة بفقرة."],
      ["أنشئ صوت الفصل", "حوّل الفصول الطويلة إلى صوت شخصي ليبقى تقدّمك في الاستماع منظّماً."],
      ["استمع دون استخدام يديك", "تابع الرواية أثناء التنقل، أو وأنت تريح عينيك، أو خلال أعمال المنزل، أو قبل النوم."]
    ],
    painItems: [
      ["إجهاد أقل للعينين", "استخدم الصوت حين تتعب عيناك وما زلت تريد متابعة الرواية."],
      ["أفضل من قارئ نصي عام", "مكتبة الروايات تجعل الفصول والتشغيل وإعادة الاستماع أسهل في الإدارة."],
      ["مناسب للروايات المتسلسلة", "الأنسب للروايات المسلسلة والرومانسية والخيالية والفانفيك والفصول الطويلة."]
    ],
    searchLinks: [],
    homeFaq: [
      ["هل يمكن الاستماع إلى روايات Wattpad صوتياً؟", "نعم. يساعدك Watt Audio على تحويل روابط الروايات المدعومة التي تصل إليها إلى فصول صوتية شخصية للاستماع دون استخدام يديك."],
      ["هل Watt Audio متاح على Android؟", "نعم. التطبيق متاح على Google Play لأجهزة Android وعلى App Store لأجهزة iOS."],
      ["هل Watt Audio تابع لـ Wattpad؟", "لا. Watt Audio مستقل تماماً وليس مملوكاً لـ Wattpad أو مُشغّلاً من قِبله أو تابعاً له رسمياً."],
      ["لماذا Watt Audio بدل تطبيق تحويل نص إلى كلام عادي؟", "لأن Watt Audio مبني حول روابط الروايات والفصول الصوتية والتشغيل في الخلفية وتتبّع تقدّم الاستماع، وهو أريح للروايات الطويلة المتسلسلة."]
    ]
  }
};

// Extra homepage copy for the app-style landing page (hero, story rail, phone mockups, footer).
// Phone strings mirror the in-app wording so the CSS mockups read like real screens.
const homeUi = {
  en: {
    aboutNav: "About",
    heroBadge: "Story audio app · iOS & Android",
    heroTitleA: "Turn every story",
    heroTitleB: "into audio",
    heroText: "Paste a story link you can access, generate chapter audio with a natural AI voice, and keep listening with the screen off — on the bus, before sleep, anywhere.",
    storeTopIos: "Download on the",
    storeTopAndroid: "Get it on",
    heroNote: "Free to download",
    storiesEyebrow: "Trending titles",
    storiesHeading: "Stories readers want to listen to",
    storiesText: "Listening guides for the story titles readers search for most. Pick one and keep it going as chapter audio.",
    seeMore: "See all",
    guideTag: "Listening guide",
    prev: "Previous",
    next: "Next",
    playerFeatures: [
      ["Background playback", "Keep listening with the screen off or while you use other apps."],
      ["Playback speed", "Slow down for emotional scenes, speed up through recaps."],
      ["Sleep timer", "Fall asleep to a chapter without losing your place."],
      ["Offline replay", "Replay generated chapters later without reloading the story page."]
    ],
    howEyebrow: "How it works",
    howHeading: "From story link to audio in three steps",
    stepLabel: "Step",
    whyHeading: "Why readers choose Watt Audio",
    extraWhy: ["Personal listening, your stories", "Watt Audio works with stories you can access, for your own listening. It doesn't host or republish stories."],
    cardSub: "Story audio app",
    cardBadge: "Free to download",
    cardPlatforms: "iOS & Android",
    cardText: "Download the app and try your first chapter today.",
    allGuides: "All guides",
    faqMore: "Still have questions?",
    contactSupport: "Contact support",
    ctaHeading: "Your next chapter is ready to listen",
    ctaText: "Download Watt Audio and turn the stories you follow into audio you can take anywhere.",
    footerAbout: "Watt Audio turns stories you can access into personal chapter audio. Independent app, not owned by or affiliated with Wattpad.",
    footerQuick: "Quick links",
    footerApp: "Get the app",
    footerLang: "Languages",
    phone: {
      appSub: "Turn stories into audio",
      addStory: "Add new story",
      library: "Library",
      storiesUnit: "stories",
      chaptersUnit: "chapters",
      findMore: "Find more stories on:",
      addSource: "Add source",
      nowPlaying: "Now playing",
      chapterWord: "Chapter",
      sleepChip: "Sleep 30 min",
      offlineChip: "Offline",
      bgChip: "Background",
      converting: "Converting to audio…",
      pastePlaceholder: "Paste a story link",
      fetchBtn: "Get chapters",
      created: "Ready",
      sources: ["Wattpad"]
    }
  },
  vi: {
    aboutNav: "Giới thiệu",
    heroBadge: "App nghe truyện audio · iOS & Android",
    heroTitleA: "Biến mọi truyện chữ",
    heroTitleB: "thành audio",
    heroText: "Dán link truyện bạn truy cập được, tạo audio theo chương bằng giọng đọc AI tự nhiên và nghe tiếp khi tắt màn hình — lúc đi làm, trước khi ngủ, ở bất cứ đâu.",
    storeTopIos: "Tải về trên",
    storeTopAndroid: "Tải về trên",
    heroNote: "Tải miễn phí",
    storiesEyebrow: "Truyện được tìm nhiều",
    storiesHeading: "Truyện người đọc đang tìm nghe",
    storiesText: "Hướng dẫn nghe audio cho những tựa truyện được tìm nhiều nhất. Chọn một truyện và nghe tiếp theo từng chương.",
    seeMore: "Xem thêm",
    guideTag: "Hướng dẫn nghe",
    prev: "Trước",
    next: "Tiếp",
    playerFeatures: [
      ["Phát nền", "Nghe tiếp khi tắt màn hình hoặc khi đang dùng app khác."],
      ["Chỉnh tốc độ", "Nghe chậm ở đoạn cảm xúc, tua nhanh ở đoạn tóm tắt."],
      ["Hẹn giờ ngủ", "Nghe truyện ru ngủ mà không lạc mất chương đang nghe."],
      ["Nghe lại offline", "Nghe lại chương đã tạo mà không cần mở lại trang truyện."]
    ],
    howEyebrow: "Cách hoạt động",
    howHeading: "Từ link truyện đến audio chỉ với 3 bước",
    stepLabel: "Bước",
    whyHeading: "Vì sao người đọc chọn Watt Audio",
    extraWhy: ["Nghe cá nhân, truyện của bạn", "Watt Audio dùng cho truyện bạn truy cập được để nghe cá nhân, không lưu trữ hay đăng lại nội dung truyện."],
    cardSub: "App nghe truyện audio",
    cardBadge: "Tải miễn phí",
    cardPlatforms: "iOS & Android",
    cardText: "Tải app và thử tạo audio cho chương đầu tiên ngay hôm nay.",
    allGuides: "Tất cả hướng dẫn",
    faqMore: "Vẫn còn thắc mắc?",
    contactSupport: "Liên hệ hỗ trợ",
    ctaHeading: "Chương tiếp theo đã sẵn sàng để nghe",
    ctaText: "Tải Watt Audio và biến những truyện bạn đang theo dõi thành audio mang theo mọi lúc.",
    footerAbout: "Watt Audio chuyển truyện bạn truy cập được thành audio theo chương để nghe cá nhân. App độc lập, không thuộc sở hữu hay liên kết với Wattpad.",
    footerQuick: "Liên kết nhanh",
    footerApp: "Tải ứng dụng",
    footerLang: "Ngôn ngữ",
    phone: {
      appSub: "Chuyển truyện chữ thành audio",
      addStory: "Thêm truyện mới",
      library: "Thư viện",
      storiesUnit: "truyện",
      chaptersUnit: "chương",
      findMore: "Tìm thêm truyện ở:",
      addSource: "Thêm nguồn",
      nowPlaying: "Đang phát",
      chapterWord: "Chương",
      sleepChip: "Hẹn giờ 30 phút",
      offlineChip: "Offline",
      bgChip: "Phát nền",
      converting: "Đang tạo audio…",
      pastePlaceholder: "Dán link truyện",
      fetchBtn: "Lấy danh sách chương",
      created: "Đã tạo",
      sources: ["Wattpad", "TruyenFull"]
    }
  },
  hi: {
    aboutNav: "परिचय",
    heroBadge: "कहानी ऑडियो ऐप · iOS और Android",
    heroTitleA: "हर कहानी को बदलें",
    heroTitleB: "ऑडियो में",
    heroText: "अपनी पहुँच वाली कहानी का लिंक पेस्ट करें, नैचुरल AI आवाज़ में चैप्टर ऑडियो बनाएँ और स्क्रीन बंद होने पर भी सुनते रहें — सफ़र में, सोने से पहले, कहीं भी।",
    storeTopIos: "डाउनलोड करें",
    storeTopAndroid: "यहाँ पाएँ",
    heroNote: "मुफ़्त डाउनलोड",
    storiesEyebrow: "ट्रेंडिंग कहानियाँ",
    storiesHeading: "पाठक जिन कहानियों को सुनना चाहते हैं",
    storiesText: "सबसे ज़्यादा खोजी जाने वाली कहानियों के लिए सुनने की गाइड। एक कहानी चुनें और उसे चैप्टर ऑडियो में आगे बढ़ाएँ।",
    seeMore: "सभी देखें",
    guideTag: "सुनने की गाइड",
    prev: "पिछला",
    next: "अगला",
    playerFeatures: [
      ["बैकग्राउंड प्लेबैक", "स्क्रीन बंद होने पर या दूसरे ऐप इस्तेमाल करते समय भी सुनते रहें।"],
      ["प्लेबैक स्पीड", "भावुक दृश्यों में धीमा करें, रीकैप में तेज़ करें।"],
      ["स्लीप टाइमर", "कहानी सुनते-सुनते सो जाएँ, अपनी जगह खोए बिना।"],
      ["ऑफ़लाइन रीप्ले", "बने हुए चैप्टर बाद में बिना पेज दोबारा खोले सुनें।"]
    ],
    howEyebrow: "यह कैसे काम करता है",
    howHeading: "कहानी के लिंक से ऑडियो तक, तीन स्टेप में",
    stepLabel: "स्टेप",
    whyHeading: "पाठक Watt Audio क्यों चुनते हैं",
    extraWhy: ["निजी सुनना, आपकी कहानियाँ", "Watt Audio आपकी पहुँच वाली कहानियों को निजी तौर पर सुनने के लिए है। यह कहानियाँ होस्ट या दोबारा प्रकाशित नहीं करता।"],
    cardSub: "कहानी ऑडियो ऐप",
    cardBadge: "मुफ़्त डाउनलोड",
    cardPlatforms: "iOS और Android",
    cardText: "ऐप डाउनलोड करें और आज ही अपना पहला चैप्टर आज़माएँ।",
    allGuides: "सभी गाइड",
    faqMore: "अब भी कोई सवाल है?",
    contactSupport: "सपोर्ट से संपर्क करें",
    ctaHeading: "आपका अगला चैप्टर सुनने के लिए तैयार है",
    ctaText: "Watt Audio डाउनलोड करें और जिन कहानियों को आप फ़ॉलो करते हैं, उन्हें ऐसे ऑडियो में बदलें जिसे कहीं भी साथ ले जा सकें।",
    footerAbout: "Watt Audio आपकी पहुँच वाली कहानियों को निजी चैप्टर ऑडियो में बदलता है। स्वतंत्र ऐप, Wattpad के स्वामित्व या साझेदारी में नहीं।",
    footerQuick: "क्विक लिंक",
    footerApp: "ऐप डाउनलोड करें",
    footerLang: "भाषाएँ",
    phone: {
      appSub: "कहानियों को ऑडियो में बदलें",
      addStory: "नई कहानी जोड़ें",
      library: "लाइब्रेरी",
      storiesUnit: "कहानियाँ",
      chaptersUnit: "चैप्टर",
      findMore: "यहाँ और कहानियाँ खोजें:",
      addSource: "सोर्स जोड़ें",
      nowPlaying: "अभी चल रहा है",
      chapterWord: "चैप्टर",
      sleepChip: "टाइमर 30 मिनट",
      offlineChip: "ऑफ़लाइन",
      bgChip: "बैकग्राउंड",
      converting: "ऑडियो बन रहा है…",
      pastePlaceholder: "कहानी का लिंक पेस्ट करें",
      fetchBtn: "चैप्टर लाएँ",
      created: "तैयार",
      sources: ["Wattpad"]
    }
  },
  id: {
    aboutNav: "Tentang",
    heroBadge: "Aplikasi audio cerita · iOS & Android",
    heroTitleA: "Ubah setiap cerita",
    heroTitleB: "jadi audio",
    heroText: "Tempel tautan cerita yang bisa kamu akses, buat audio per bab dengan suara AI yang natural, dan terus dengarkan meski layar mati — di perjalanan, sebelum tidur, di mana saja.",
    storeTopIos: "Unduh di",
    storeTopAndroid: "Dapatkan di",
    heroNote: "Gratis diunduh",
    storiesEyebrow: "Judul populer",
    storiesHeading: "Cerita yang ingin didengar pembaca",
    storiesText: "Panduan mendengarkan untuk judul cerita yang paling banyak dicari. Pilih satu dan lanjutkan sebagai audio per bab.",
    seeMore: "Lihat semua",
    guideTag: "Panduan dengar",
    prev: "Sebelumnya",
    next: "Berikutnya",
    playerFeatures: [
      ["Pemutaran latar", "Tetap mendengarkan saat layar mati atau saat memakai aplikasi lain."],
      ["Kecepatan putar", "Pelankan di adegan emosional, percepat di bagian rangkuman."],
      ["Timer tidur", "Tertidur sambil mendengarkan tanpa kehilangan posisi bab."],
      ["Putar ulang offline", "Putar ulang bab yang sudah dibuat tanpa memuat ulang halaman cerita."]
    ],
    howEyebrow: "Cara kerja",
    howHeading: "Dari tautan cerita ke audio dalam tiga langkah",
    stepLabel: "Langkah",
    whyHeading: "Kenapa pembaca memilih Watt Audio",
    extraWhy: ["Dengar pribadi, ceritamu sendiri", "Watt Audio dipakai untuk cerita yang bisa kamu akses demi didengarkan pribadi. Aplikasi ini tidak menyimpan atau menerbitkan ulang cerita."],
    cardSub: "Aplikasi audio cerita",
    cardBadge: "Gratis diunduh",
    cardPlatforms: "iOS & Android",
    cardText: "Unduh aplikasinya dan coba bab pertamamu hari ini.",
    allGuides: "Semua panduan",
    faqMore: "Masih ada pertanyaan?",
    contactSupport: "Hubungi dukungan",
    ctaHeading: "Bab berikutnya siap didengarkan",
    ctaText: "Unduh Watt Audio dan ubah cerita yang kamu ikuti menjadi audio yang bisa dibawa ke mana saja.",
    footerAbout: "Watt Audio mengubah cerita yang bisa kamu akses menjadi audio per bab untuk didengarkan pribadi. Aplikasi independen, tidak dimiliki atau berafiliasi dengan Wattpad.",
    footerQuick: "Tautan cepat",
    footerApp: "Unduh aplikasi",
    footerLang: "Bahasa",
    phone: {
      appSub: "Ubah cerita jadi audio",
      addStory: "Tambah cerita baru",
      library: "Pustaka",
      storiesUnit: "cerita",
      chaptersUnit: "bab",
      findMore: "Cari cerita lain di:",
      addSource: "Tambah sumber",
      nowPlaying: "Sedang diputar",
      chapterWord: "Bab",
      sleepChip: "Timer 30 mnt",
      offlineChip: "Offline",
      bgChip: "Latar",
      converting: "Membuat audio…",
      pastePlaceholder: "Tempel tautan cerita",
      fetchBtn: "Ambil daftar bab",
      created: "Siap",
      sources: ["Wattpad"]
    }
  },
  ar: {
    aboutNav: "عن التطبيق",
    heroBadge: "تطبيق روايات صوتية · iOS و Android",
    heroTitleA: "حوّل كل رواية",
    heroTitleB: "إلى صوت",
    heroText: "ألصق رابط رواية يمكنك الوصول إليها، وأنشئ فصولاً صوتية بصوت ذكاء اصطناعي طبيعي، وواصل الاستماع والشاشة مطفأة — في الطريق، قبل النوم، في أي مكان.",
    storeTopIos: "حمّله من",
    storeTopAndroid: "احصل عليه من",
    heroNote: "تحميل مجاني",
    storiesEyebrow: "عناوين رائجة",
    storiesHeading: "روايات يبحث القرّاء عن الاستماع إليها",
    storiesText: "أدلة استماع لأكثر عناوين الروايات بحثاً. اختر رواية وتابعها فصلاً صوتياً بعد آخر.",
    seeMore: "عرض الكل",
    guideTag: "دليل الاستماع",
    prev: "السابق",
    next: "التالي",
    playerFeatures: [
      ["التشغيل في الخلفية", "واصل الاستماع والشاشة مطفأة أو أثناء استخدام تطبيقات أخرى."],
      ["سرعة التشغيل", "أبطئ في المشاهد العاطفية وأسرع في فصول التلخيص."],
      ["مؤقت النوم", "نَم على صوت الفصل دون أن تفقد موضعك."],
      ["الاستماع دون إنترنت", "أعد تشغيل الفصول التي أنشأتها دون إعادة تحميل صفحة الرواية."]
    ],
    howEyebrow: "كيف يعمل",
    howHeading: "من رابط الرواية إلى الصوت في ثلاث خطوات",
    stepLabel: "الخطوة",
    whyHeading: "لماذا يختار القرّاء Watt Audio",
    extraWhy: ["استماع شخصي لرواياتك", "يُستخدم Watt Audio للروايات التي يمكنك الوصول إليها للاستماع الشخصي، ولا يستضيف الروايات أو يعيد نشرها."],
    cardSub: "تطبيق روايات صوتية",
    cardBadge: "تحميل مجاني",
    cardPlatforms: "iOS و Android",
    cardText: "حمّل التطبيق وجرّب فصلك الأول اليوم.",
    allGuides: "كل الأدلة",
    faqMore: "لديك سؤال آخر؟",
    contactSupport: "تواصل مع الدعم",
    ctaHeading: "فصلك التالي جاهز للاستماع",
    ctaText: "حمّل Watt Audio وحوّل الروايات التي تتابعها إلى صوت يرافقك أينما ذهبت.",
    footerAbout: "يحوّل Watt Audio الروايات التي يمكنك الوصول إليها إلى فصول صوتية للاستماع الشخصي. تطبيق مستقل، غير مملوك لـ Wattpad ولا تابع له.",
    footerQuick: "روابط سريعة",
    footerApp: "حمّل التطبيق",
    footerLang: "اللغات",
    phone: {
      appSub: "حوّل الروايات إلى صوت",
      addStory: "أضف رواية جديدة",
      library: "المكتبة",
      storiesUnit: "روايات",
      chaptersUnit: "فصلاً",
      findMore: "ابحث عن روايات في:",
      addSource: "أضف مصدراً",
      nowPlaying: "قيد التشغيل",
      chapterWord: "الفصل",
      sleepChip: "مؤقت 30 د",
      offlineChip: "دون إنترنت",
      bgChip: "الخلفية",
      converting: "جارٍ إنشاء الصوت…",
      pastePlaceholder: "ألصق رابط الرواية",
      fetchBtn: "جلب الفصول",
      created: "جاهز",
      sources: ["Wattpad"]
    }
  }
};

// Copy for the "stories and files" demo section.
const homeMediaCopy = {
  "en": {
    "heroText": "Paste a story link or open a Word, PDF, or EPUB file, generate audio with a natural AI voice, and keep listening with the screen off — on the bus, before sleep, anywhere.",
    "mediaEyebrow": "Listen to anything you read",
    "mediaHeading": "Web stories or your own files, all become audio",
    "mediaText": "Paste a story link or open a Word, PDF, or EPUB file. Watt Audio reads it aloud with a natural AI voice.",
    "mediaCards": [
      [
        "Turn web stories into audio",
        "Pick the chapters you want and Watt Audio generates audio for each one, saved in your library."
      ],
      [
        "Listen to Word, PDF & EPUB files",
        "Open your documents, ebooks, or drafts and listen like an audiobook, no copy-pasting."
      ]
    ],
    "fileFaq": [
      "Can Watt Audio read Word, PDF, and EPUB files?",
      "Yes. You can open your own Word, PDF, or EPUB files in Watt Audio and listen to them with an AI voice."
    ],
    "phone": {
      "convertTitle": "Convert to audio",
      "chaptersAll": "All chapters",
      "convertBtn": "Start converting",
      "importTitle": "Import file",
      "pickFile": "Choose file",
      "fileNames": [
        "short-story.docx",
        "novel.pdf",
        "my-book.epub"
      ]
    }
  },
  "vi": {
    "heroText": "Dán link truyện hoặc mở file Word, PDF, EPUB, tạo audio bằng giọng đọc AI tự nhiên và nghe tiếp khi tắt màn hình — lúc đi làm, trước khi ngủ, ở bất cứ đâu.",
    "mediaEyebrow": "Nghe mọi thứ bạn muốn đọc",
    "mediaHeading": "Truyện chữ hay file của bạn, đều thành audio",
    "mediaText": "Dán link truyện hoặc mở file Word, PDF, EPUB. Watt Audio đọc thành audio bằng giọng AI tự nhiên.",
    "mediaCards": [
      [
        "Chuyển truyện chữ thành audio",
        "Chọn chương muốn nghe, Watt Audio tạo audio cho từng chương và lưu sẵn trong thư viện."
      ],
      [
        "Đọc từ file Word, PDF, EPUB",
        "Mở tài liệu, ebook hay bản thảo của bạn và nghe như sách nói, không cần copy từng đoạn."
      ]
    ],
    "fileFaq": [
      "Watt Audio có đọc được file Word, PDF, EPUB không?",
      "Có. Bạn có thể mở file Word, PDF hoặc EPUB của mình trong Watt Audio và nghe nội dung bằng giọng đọc AI."
    ],
    "phone": {
      "convertTitle": "Chuyển thành audio",
      "chaptersAll": "Tất cả chương",
      "convertBtn": "Bắt đầu chuyển",
      "importTitle": "Nhập file",
      "pickFile": "Chọn file",
      "fileNames": [
        "truyen-ngan.docx",
        "tieu-thuyet.pdf",
        "sach-hay.epub"
      ]
    }
  },
  "hi": {
    "heroText": "कहानी का लिंक पेस्ट करें या Word, PDF, EPUB फ़ाइल खोलें, नैचुरल AI आवाज़ में ऑडियो बनाएँ और स्क्रीन बंद होने पर भी सुनते रहें — सफ़र में, सोने से पहले, कहीं भी।",
    "mediaEyebrow": "जो भी पढ़ें, उसे सुनें",
    "mediaHeading": "वेब स्टोरी हो या आपकी फ़ाइल, सब बने ऑडियो",
    "mediaText": "कहानी का लिंक पेस्ट करें या Word, PDF, EPUB फ़ाइल खोलें। Watt Audio उसे नैचुरल AI आवाज़ में पढ़कर सुनाता है।",
    "mediaCards": [
      [
        "वेब स्टोरी को ऑडियो में बदलें",
        "जो चैप्टर सुनने हैं उन्हें चुनें, Watt Audio हर चैप्टर का ऑडियो बनाकर लाइब्रेरी में सेव करता है।"
      ],
      [
        "Word, PDF और EPUB फ़ाइलें सुनें",
        "अपने डॉक्यूमेंट, ई-बुक या ड्राफ़्ट खोलें और ऑडियोबुक की तरह सुनें, बिना कॉपी-पेस्ट किए।"
      ]
    ],
    "fileFaq": [
      "क्या Watt Audio Word, PDF और EPUB फ़ाइलें पढ़ सकता है?",
      "हाँ। आप अपनी Word, PDF या EPUB फ़ाइल Watt Audio में खोलकर AI आवाज़ में सुन सकते हैं।"
    ],
    "phone": {
      "convertTitle": "ऑडियो में बदलें",
      "chaptersAll": "सभी चैप्टर",
      "convertBtn": "बदलना शुरू करें",
      "importTitle": "फ़ाइल जोड़ें",
      "pickFile": "फ़ाइल चुनें",
      "fileNames": [
        "kahani.docx",
        "upanyas.pdf",
        "meri-kitab.epub"
      ]
    }
  },
  "id": {
    "heroText": "Tempel tautan cerita atau buka file Word, PDF, EPUB, buat audio dengan suara AI yang natural, dan terus dengarkan meski layar mati — di perjalanan, sebelum tidur, di mana saja.",
    "mediaEyebrow": "Dengarkan apa pun yang kamu baca",
    "mediaHeading": "Cerita online atau file milikmu, semua jadi audio",
    "mediaText": "Tempel tautan cerita atau buka file Word, PDF, EPUB. Watt Audio membacakannya dengan suara AI yang natural.",
    "mediaCards": [
      [
        "Ubah cerita online jadi audio",
        "Pilih bab yang ingin didengar, Watt Audio membuat audio untuk setiap bab dan menyimpannya di pustaka."
      ],
      [
        "Dengarkan file Word, PDF & EPUB",
        "Buka dokumen, ebook, atau naskahmu dan dengarkan seperti buku audio, tanpa salin-tempel."
      ]
    ],
    "fileFaq": [
      "Apakah Watt Audio bisa membaca file Word, PDF, dan EPUB?",
      "Bisa. Kamu bisa membuka file Word, PDF, atau EPUB milikmu di Watt Audio dan mendengarkannya dengan suara AI."
    ],
    "phone": {
      "convertTitle": "Ubah jadi audio",
      "chaptersAll": "Semua bab",
      "convertBtn": "Mulai ubah",
      "importTitle": "Impor file",
      "pickFile": "Pilih file",
      "fileNames": [
        "cerpen.docx",
        "novel.pdf",
        "buku-saya.epub"
      ]
    }
  },
  "ar": {
    "heroText": "ألصق رابط رواية أو افتح ملف Word أو PDF أو EPUB، وأنشئ صوتاً بذكاء اصطناعي طبيعي، وواصل الاستماع والشاشة مطفأة — في الطريق، قبل النوم، في أي مكان.",
    "mediaEyebrow": "استمع إلى كل ما تقرؤه",
    "mediaHeading": "روايات الويب أو ملفاتك، كلها تتحول إلى صوت",
    "mediaText": "ألصق رابط رواية أو افتح ملف Word أو PDF أو EPUB، وسيقرؤه Watt Audio بصوت ذكاء اصطناعي طبيعي.",
    "mediaCards": [
      [
        "حوّل روايات الويب إلى صوت",
        "اختر الفصول التي تريدها، وينشئ Watt Audio صوتاً لكل فصل ويحفظه في مكتبتك."
      ],
      [
        "استمع إلى ملفات Word وPDF وEPUB",
        "افتح مستنداتك أو كتبك الإلكترونية أو مسوداتك واستمع إليها ككتاب صوتي، دون نسخ ولصق."
      ]
    ],
    "fileFaq": [
      "هل يقرأ Watt Audio ملفات Word وPDF وEPUB؟",
      "نعم. يمكنك فتح ملفات Word أو PDF أو EPUB الخاصة بك في Watt Audio والاستماع إليها بصوت الذكاء الاصطناعي."
    ],
    "phone": {
      "convertTitle": "تحويل إلى صوت",
      "chaptersAll": "كل الفصول",
      "convertBtn": "ابدأ التحويل",
      "importTitle": "استيراد ملف",
      "pickFile": "اختر ملفاً",
      "fileNames": [
        "qissa.docx",
        "riwaya.pdf",
        "kitabi.epub"
      ]
    }
  }
};
for (const [lang, extra] of Object.entries(homeMediaCopy)) {
  Object.assign(homeUi[lang], { ...extra, phone: { ...homeUi[lang].phone, ...extra.phone } });
}

// Story sources shown in the mockups, taken from the app (wattpad-audio lib/story-sites.ts).
// Logos are the sites' favicons saved under assets/sources/<host>.png.
const homeSourceCopy = {
  "en": {
    "sources": [
      [
        "Wattpad",
        "wattpad.com"
      ],
      [
        "Royal Road",
        "royalroad.com"
      ],
      [
        "Webnovel",
        "webnovel.com"
      ],
      [
        "Stck",
        "stck.me"
      ],
      [
        "FreeWebNovel",
        "freewebnovel.com"
      ],
      [
        "WTR-LAB",
        "wtr-lab.com"
      ],
      [
        "TeenFic",
        "teenfic.net"
      ],
      [
        "Quotev",
        "quotev.com"
      ],
      [
        "FanFiction.net",
        "fanfiction.net"
      ],
      [
        "ReaderNovel",
        "readernovel.net"
      ],
      [
        "Novellunar",
        "novellunar.com"
      ],
      [
        "Standard Ebooks",
        "standardebooks.org"
      ],
      [
        "Gutenberg AU",
        "gutenberg.net.au"
      ],
      [
        "Wikisource",
        "en.wikisource.org"
      ],
      [
        "Authorama",
        "authorama.com"
      ]
    ],
    "langChips": [
      "English",
      "Tiếng Việt",
      "中文",
      "Other"
    ],
    "sourcesCount": "100+ story sources",
    "sourcesCountShort": "100+",
    "browseCard": [
      "Browse story sites in the app",
      "Open a familiar story site inside the app, pick a story, and tap “Listen to this story”."
    ],
    "phone": {
      "sourcesTitle": "Explore",
      "searchPlaceholder": "Search stories or paste a link",
      "importBtn": "Listen to this story",
      "moreSources": "more"
    }
  },
  "vi": {
    "sources": [
      [
        "Wattpad",
        "wattpad.com"
      ],
      [
        "TruyenFull",
        "truyenfull.live"
      ],
      [
        "XTruyen",
        "xtruyen.vn"
      ],
      [
        "Wikicv",
        "wikicv.org"
      ],
      [
        "MeTruyenChu",
        "metruyenchu.com.vn"
      ],
      [
        "TruyenC",
        "truyenc.com"
      ],
      [
        "TruyenDich",
        "truyendich.store"
      ],
      [
        "SangTacViet",
        "vn.sangtacviet.app"
      ],
      [
        "Tiểu Thuyết VN",
        "tieuthuyet.vn"
      ],
      [
        "TruyệnHub",
        "truyenhub.net"
      ],
      [
        "Docln",
        "docln.sbs"
      ],
      [
        "SSTruyen",
        "sstruyen.pics"
      ],
      [
        "Webnovel.vn",
        "webnovel.vn"
      ],
      [
        "Royal Road",
        "royalroad.com"
      ],
      [
        "FanFiction.net",
        "fanfiction.net"
      ]
    ],
    "langChips": [
      "Tiếng Việt",
      "English",
      "中文",
      "Khác"
    ],
    "sourcesCount": "100+ nguồn truyện",
    "sourcesCountShort": "100+",
    "browseCard": [
      "Duyệt web truyện ngay trong app",
      "Mở trang truyện quen thuộc ngay trong app, chọn truyện và bấm “Nghe truyện này”."
    ],
    "phone": {
      "sourcesTitle": "Khám phá",
      "searchPlaceholder": "Tìm truyện hoặc dán link",
      "importBtn": "Nghe truyện này",
      "moreSources": "nguồn"
    }
  },
  "hi": {
    "sources": [
      [
        "Wattpad",
        "wattpad.com"
      ],
      [
        "विकिस्रोत",
        "hi.wikisource.org"
      ],
      [
        "Royal Road",
        "royalroad.com"
      ],
      [
        "Webnovel",
        "webnovel.com"
      ],
      [
        "Stck",
        "stck.me"
      ],
      [
        "FreeWebNovel",
        "freewebnovel.com"
      ],
      [
        "WTR-LAB",
        "wtr-lab.com"
      ],
      [
        "TeenFic",
        "teenfic.net"
      ],
      [
        "Quotev",
        "quotev.com"
      ],
      [
        "FanFiction.net",
        "fanfiction.net"
      ],
      [
        "ReaderNovel",
        "readernovel.net"
      ],
      [
        "Novellunar",
        "novellunar.com"
      ],
      [
        "Standard Ebooks",
        "standardebooks.org"
      ],
      [
        "Gutenberg AU",
        "gutenberg.net.au"
      ],
      [
        "Authorama",
        "authorama.com"
      ]
    ],
    "langChips": [
      "हिन्दी",
      "English",
      "Tiếng Việt",
      "अन्य"
    ],
    "sourcesCount": "100+ कहानी सोर्स",
    "sourcesCountShort": "100+",
    "browseCard": [
      "ऐप में ही स्टोरी साइट ब्राउज़ करें",
      "जानी-पहचानी स्टोरी साइट ऐप में खोलें, कहानी चुनें और “यह कहानी सुनें” पर टैप करें।"
    ],
    "phone": {
      "sourcesTitle": "एक्सप्लोर",
      "searchPlaceholder": "कहानी खोजें या लिंक पेस्ट करें",
      "importBtn": "यह कहानी सुनें",
      "moreSources": "सोर्स"
    }
  },
  "id": {
    "sources": [
      [
        "Wattpad",
        "wattpad.com"
      ],
      [
        "Wikisumber",
        "id.wikisource.org"
      ],
      [
        "Royal Road",
        "royalroad.com"
      ],
      [
        "Webnovel",
        "webnovel.com"
      ],
      [
        "Stck",
        "stck.me"
      ],
      [
        "FreeWebNovel",
        "freewebnovel.com"
      ],
      [
        "WTR-LAB",
        "wtr-lab.com"
      ],
      [
        "TeenFic",
        "teenfic.net"
      ],
      [
        "Quotev",
        "quotev.com"
      ],
      [
        "FanFiction.net",
        "fanfiction.net"
      ],
      [
        "ReaderNovel",
        "readernovel.net"
      ],
      [
        "Novellunar",
        "novellunar.com"
      ],
      [
        "Standard Ebooks",
        "standardebooks.org"
      ],
      [
        "Gutenberg AU",
        "gutenberg.net.au"
      ],
      [
        "Authorama",
        "authorama.com"
      ]
    ],
    "langChips": [
      "Indonesia",
      "English",
      "Tiếng Việt",
      "Lainnya"
    ],
    "sourcesCount": "100+ sumber cerita",
    "sourcesCountShort": "100+",
    "browseCard": [
      "Jelajahi situs cerita di aplikasi",
      "Buka situs cerita favorit di dalam aplikasi, pilih cerita, lalu ketuk “Dengarkan cerita ini”."
    ],
    "phone": {
      "sourcesTitle": "Jelajahi",
      "searchPlaceholder": "Cari cerita atau tempel tautan",
      "importBtn": "Dengarkan cerita ini",
      "moreSources": "sumber"
    }
  },
  "ar": {
    "sources": [
      [
        "Wattpad",
        "wattpad.com"
      ],
      [
        "ويكي مصدر",
        "ar.wikisource.org"
      ],
      [
        "Royal Road",
        "royalroad.com"
      ],
      [
        "Webnovel",
        "webnovel.com"
      ],
      [
        "Stck",
        "stck.me"
      ],
      [
        "FreeWebNovel",
        "freewebnovel.com"
      ],
      [
        "WTR-LAB",
        "wtr-lab.com"
      ],
      [
        "TeenFic",
        "teenfic.net"
      ],
      [
        "Quotev",
        "quotev.com"
      ],
      [
        "FanFiction.net",
        "fanfiction.net"
      ],
      [
        "ReaderNovel",
        "readernovel.net"
      ],
      [
        "Novellunar",
        "novellunar.com"
      ],
      [
        "Standard Ebooks",
        "standardebooks.org"
      ],
      [
        "Gutenberg AU",
        "gutenberg.net.au"
      ],
      [
        "Authorama",
        "authorama.com"
      ]
    ],
    "langChips": [
      "العربية",
      "English",
      "Tiếng Việt",
      "أخرى"
    ],
    "sourcesCount": "أكثر من 100 مصدر للروايات",
    "sourcesCountShort": "100+",
    "browseCard": [
      "تصفّح مواقع الروايات داخل التطبيق",
      "افتح موقع روايات مألوفاً داخل التطبيق، واختر رواية، ثم اضغط «استمع إلى هذه القصة»."
    ],
    "phone": {
      "sourcesTitle": "استكشاف",
      "searchPlaceholder": "ابحث عن رواية أو ألصق رابطاً",
      "importBtn": "استمع إلى هذه القصة",
      "moreSources": "مصدر"
    }
  }
};
for (const [lang, extra] of Object.entries(homeSourceCopy)) {
  Object.assign(homeUi[lang], { ...extra, phone: { ...homeUi[lang].phone, ...extra.phone } });
}

// Real store data, read from the public listings on 2026-12-28:
// App Store (VN) 4.96 from 46 ratings; Google Play 4.8 from 316 reviews.
// downloads: App Store + Google Play together (about 15K, from Kelvin, 2026-12-28), not the Play listing's own count.
// Quotes are 5-star reviews copied word for word; do not edit or translate them.
const storeStats = { appStore: 4.9, appStoreCount: 46, googlePlay: 4.8, googlePlayCount: 316, downloads: 10000 };
// 5-star reviews copied word for word from the App Store and Google Play (2026-12-09).
// Only reviews that praise the app; long ones are cut where marked with "…", never reworded.
const storeReviews = [
  { store: "googlePlay", lang: "vi", name: "Chi Kim", date: "2026-09-24", text: "quá đỉnh luôn, đây là app mà mình tìm kiếm lâu nay🥰 vì truyện chữ đa dạng nhưng mà lười đọc+đọc nhiều đau mắt,app này chỉ việc liên kết link của các nguồn đọc truyện chữ là nó đọc cho nghe rồi, có đủ thể loại giọng …" },
  { store: "appStore", lang: "vi", name: "AudreyNguyen", date: "2026-10-25", title: "Cảm ơn người đã tạo ra app này", text: "App quá tiện lợi,k quảng cáo,k mất phí,100 điểm" },
  { store: "googlePlay", lang: "vi", name: "Hai Hong", date: "2026-08-21", text: "1 tỷ điểm admin oiii, giải cứu đôi mắt sắp nổ của em 1 mạng, em cảm ơn nhiều lắm (update là thực sự kco mạng cũng nghe đc í yêu admin lắm cơooooooo)😭😭😭" },
  { store: "googlePlay", lang: "vi", name: "Phuong Tran", date: "2026-09-29", text: "app hay nha, có nhiều nguồn để tìm truyện, hôm trước có nói app làm thêm phần nghe offline,hok ngờ app làm thật còn báo tui nữa, rất nhiệt tình nha hi vọng app tiếp tục phát triển như vậy, có 10* là tui cho luôn. …" },
  { store: "googlePlay", lang: "vi", name: "Vuive Ngocquyen", date: "2026-10-15", text: "app nghe truyện đủ thể loại .tất cả trong một 👍👍👍👍👍" },
  { store: "googlePlay", lang: "vi", name: "Đăng Cao Trần Văn", date: "2026-11-22", text: "không quảng cáo không nạp tiền 1000đ cho admin chắc làm vì đam mê 🤣" },
  { store: "googlePlay", lang: "vi", name: "Phạm PyJ", date: "2026-10-31", text: "xịn phết. phù hợp vs người lười đọc như tôi" },
  { store: "googlePlay", lang: "vi", name: "Hoàng Hưng Võ", date: "2026-09-12", text: "App Rất Hay, Có Thể Sửa Lỗi Và Góp Ý,... Và App Đã Thực Hiện Rất Tốt, Đã Làm Được, Luôn Cập Nhật, Góp Ý Của Người Dùng Để Khắc Phục Lỗi,... Tuyệt. …" },
  { store: "googlePlay", lang: "vi", name: "Nhi Nguyen", date: "2026-11-28", text: "app hay,nếu tìm không ra truyện thì dán đường link,dễ tìm kiếm hơn" },
  { store: "googlePlay", lang: "vi", name: "Xuân Đoàn Nguyễn", date: "2026-08-19", text: "Không ngờ có một ứng dụng tuyệt vời đến vậy" },
  { store: "googlePlay", lang: "vi", name: "Huy Trần", date: "2026-11-05", text: "app nghe tốt ngon ko quảng cáo ko tính phí ko biết app kiếm tiền kiểu gì 😆 …" },
  { store: "googlePlay", lang: "vi", name: "Đại Hoàng", date: "2026-09-15", text: "app rất nhanh,thao tác dể dàng,100 điểm không có nhưng" },
  { store: "googlePlay", lang: "vi", name: "Bùi Trung Tính", date: "2026-11-05", text: "tìm được chân ái hihi😍" },
  { store: "googlePlay", lang: "vi", name: "Hoàng Dung", date: "2026-11-24", text: "Xịn, tui thik con app này✨✨" },
  { store: "googlePlay", lang: "vi", name: "Anh Thư", date: "2026-12-02", text: "siu siu đáng giá 10* lun" },
  { store: "googlePlay", lang: "vi", name: "Gia Hân Nguyễn", date: "2026-10-27", text: "Trải nghiệm tuyệt vời👍👍👍" },
  { store: "googlePlay", lang: "en", name: "osmankhan", date: "2026-09-30", text: "this is an amazing text to speech app for Wattpad the voices are good from english" },
  { store: "googlePlay", lang: "en", name: "Gracious Omogbai", date: "2026-10-09", text: "it's good I recommend it for listening to stories you can even import background music in the newest update thank you C:" },
  { store: "googlePlay", lang: "en", name: "Iceystorm", date: "2026-09-30", text: "Amazing audio and immersive background music" }
];
const homeReviewCopy = {
  en: { eyebrow: "Real reviews", heading: "What listeners say about Watt Audio", note: "Quoted word for word from 5-star reviews on the App Store and Google Play.", ratings: "ratings", reviews: "reviews", downloads: "downloads", stars: "5 out of 5 stars" },
  vi: { eyebrow: "Đánh giá thật", heading: "Người nghe nói gì về Watt Audio", note: "Trích nguyên văn đánh giá 5 sao trên App Store và Google Play.", ratings: "lượt đánh giá", reviews: "đánh giá", downloads: "lượt tải", stars: "5 trên 5 sao" },
  hi: { eyebrow: "असली रिव्यू", heading: "सुनने वाले Watt Audio के बारे में क्या कहते हैं", note: "App Store और Google Play की 5-स्टार रिव्यू, बिना किसी बदलाव के।", ratings: "रेटिंग", reviews: "रिव्यू", downloads: "डाउनलोड", stars: "5 में से 5 स्टार" },
  id: { eyebrow: "Ulasan asli", heading: "Kata pendengar tentang Watt Audio", note: "Dikutip apa adanya dari ulasan bintang 5 di App Store dan Google Play.", ratings: "rating", reviews: "ulasan", downloads: "unduhan", stars: "5 dari 5 bintang" },
  ar: { eyebrow: "تقييمات حقيقية", heading: "ماذا يقول المستمعون عن Watt Audio", note: "منقولة كما هي من تقييمات 5 نجوم على App Store وGoogle Play.", ratings: "تقييم", reviews: "مراجعة", downloads: "تنزيل", stars: "5 من 5 نجوم" }
};
const numberLocale = { en: "en-US", vi: "vi-VN", hi: "en-IN", id: "id-ID", ar: "en-US" };
const starRow = `<span class="stars" aria-hidden="true">${'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z"/></svg>'.repeat(5)}</span>`;

// Auto-scrolling strip of supported story sources under the hero: this page's
// sources first, then the ones the other languages list, without repeats.
function sourceMarquee(lang) {
  const seen = new Set();
  const order = [lang, ...Object.keys(homeSourceCopy).filter((other) => other !== lang)];
  const sources = order.flatMap((code) => homeSourceCopy[code].sources).filter(([, host]) => !seen.has(host) && seen.add(host));
  const items = sources.map(([name, host]) => `<li><img src="../assets/sources/${host}.png" width="32" height="32" alt="" loading="lazy" /><span>${escapeHtml(name)}</span></li>`).join("");
  return `<section class="mq" aria-label="${escapeHtml(homeUi[lang].sourcesCount)}">
      <p class="mq-label">${escapeHtml(homeUi[lang].sourcesCount)}</p>
      <div class="mq-band">
        <ul class="mq-track">${items}</ul>
        <ul class="mq-track" aria-hidden="true">${items}</ul>
      </div>
    </section>`;
}

function reviewsSection(lang) {
  const c = homeReviewCopy[lang];
  const loc = numberLocale[lang];
  const num = (n, digits = 1) => n.toLocaleString(loc, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const downloads = new Intl.NumberFormat(loc, { notation: "compact" }).format(storeStats.downloads).replace(/\s/g, "") + "+";
  const date = (iso) => new Intl.DateTimeFormat(lang === "ar" ? "ar" : loc, { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso + "T12:00:00Z"));
  // Readers of this page's language see a review in their language first.
  const first = lang === "vi" ? "vi" : "en";
  const reviews = [...storeReviews].sort((a, b) => (b.lang === first) - (a.lang === first));
  const storeIcon = { appStore: homeIcons.apple, googlePlay: homeIcons.play };
  const storeName = { appStore: "App Store", googlePlay: "Google Play" };
  return `<section class="sec rv-sec" aria-labelledby="rv-h">
      <div class="c">
        <div class="sec-head">
          <div>
            <span class="eyebrow">${escapeHtml(c.eyebrow)}</span>
            <h2 class="h2" id="rv-h">${escapeHtml(c.heading)}</h2>
          </div>
          <div class="sec-tools">
            <button class="rail-btn prev" type="button" data-rail="reviews" data-dir="-1" aria-label="${escapeHtml(homeUi[lang].prev)}">${homeIcons.arrow}</button>
            <button class="rail-btn next" type="button" data-rail="reviews" data-dir="1" aria-label="${escapeHtml(homeUi[lang].next)}">${homeIcons.arrow}</button>
          </div>
        </div>
        <div class="rv-stats">
          <a class="rv-stat" href="${iosUrl}" rel="noopener"><span class="rv-logo">${homeIcons.apple}</span><b>${num(storeStats.appStore)}</b>${starRow}<small>App Store · ${num(storeStats.appStoreCount, 0)} ${escapeHtml(c.ratings)}</small></a>
          <a class="rv-stat" href="${androidUrl}" rel="noopener"><span class="rv-logo">${homeIcons.play}</span><b>${num(storeStats.googlePlay)}</b>${starRow}<small>Google Play · ${num(storeStats.googlePlayCount, 0)} ${escapeHtml(c.reviews)} · <bdi dir="ltr">${downloads}</bdi> ${escapeHtml(c.downloads)}</small></a>
        </div>
        <div class="rail rv-rail" id="rail-reviews">
          ${reviews.map((r) => `<figure class="rv-card">
            <div class="rv-top"><span role="img" aria-label="${escapeHtml(c.stars)}">${starRow}</span><span class="rv-store">${storeIcon[r.store]}${storeName[r.store]}</span></div>
            <blockquote lang="${r.lang}" dir="ltr">${r.title ? `<b>${escapeHtml(r.title)}</b>` : ""}<p>${escapeHtml(r.text)}</p></blockquote>
            <figcaption><span class="rv-avatar" aria-hidden="true">${escapeHtml(r.name.trim()[0].toUpperCase())}</span><span><b>${escapeHtml(r.name)}</b><small>${date(r.date)}</small></span></figcaption>
          </figure>`).join("\n          ")}
        </div>
        <p class="rv-note">${escapeHtml(c.note)}</p>
      </div>
    </section>`;
}

const coverPalettes = [
  ["#ff8a3d", "#d1345b"],
  ["#3a1c71", "#d76d77"],
  ["#0f3443", "#1f9e77"],
  ["#c33764", "#1d2671"],
  ["#ee0979", "#ff6a00"],
  ["#134e5e", "#4f9a6b"],
  ["#614385", "#516395"],
  ["#b24592", "#f15f79"],
  ["#2b5876", "#4e4376"],
  ["#8e2de2", "#4a00e0"],
  ["#f74e05", "#7a1f00"],
  ["#1d3557", "#e63946"]
];

function coverVars(key) {
  let hash = 0;
  for (const char of String(key)) hash = (hash * 31 + char.codePointAt(0)) >>> 0;
  const [c1, c2] = coverPalettes[hash % coverPalettes.length];
  return `--c1:${c1};--c2:${c2}`;
}

// Story genres for homepage covers. Each story is matched to one genre from its motif and title;
// the cover art lives at assets/covers/<key>.svg (falls back to a gradient when missing).
const storyGenres = [
  { key: "transmigration", test: /transmigrat|xuyên sách|xuyên không|xuyên vào|xuyên thành/i, label: { en: "Transmigration", vi: "Xuyên sách", hi: "दूसरी दुनिया", id: "Transmigrasi", ar: "انتقال بين العوالم" } },
  { key: "rebirth", test: /rebirth|reborn|reincarnat|regress|second life|trọng sinh|tái sinh|sống lại|làm lại cuộc đời/i, label: { en: "Rebirth", vi: "Trọng sinh", hi: "पुनर्जन्म", id: "Terlahir kembali", ar: "ولادة جديدة" } },
  { key: "palace", test: /palace|imperial|concubine|emperor|cung đấu|hoàng hậu|hoàng đế|phi tần|thái tử|công chúa|quận chúa|vương gia|hoàng thượng/i, label: { en: "Palace drama", vi: "Cổ đại", hi: "महल ड्रामा", id: "Drama istana", ar: "دراما القصر" } },
  { key: "green-tea", test: /green tea|trà xanh/i, label: { en: "Green-tea rival", vi: "Trà xanh", hi: "चालाक प्रतिद्वंद्वी", id: "Rival licik", ar: "منافسة ماكرة" } },
  { key: "showbiz", test: /entertainment|showbiz|idol|dating show|giới giải trí|minh tinh|ảnh hậu|streamer/i, label: { en: "Showbiz", vi: "Giới giải trí", hi: "शोबिज़", id: "Dunia hiburan", ar: "عالم الشهرة" } },
  { key: "fantasy", test: /fantasy|magic|cultivation|dragon|wish-granting|xianxia|wuxia|isekai|litrpg|archmage|wizard|dungeon|mecha|tu tiên|huyền huyễn|hệ thống|ma pháp|phép thuật/i, label: { en: "Fantasy", vi: "Huyền huyễn", hi: "फ़ैंटेसी", id: "Fantasi", ar: "فانتازيا" } },
  { key: "suspense", test: /suspense|horror|mystery|thriller|ghost|zombie|kinh dị|ma quỷ|án mạng|bí ẩn|xác sống/i, label: { en: "Suspense", vi: "Huyền bí", hi: "सस्पेंस", id: "Misteri", ar: "تشويق" } },
  { key: "rich-family", test: /rich|ceo|billionaire|heiress|tycoon|hào môn|tổng tài|thiếu gia|tiểu thư|chủ tịch|thiên kim|tài phiệt/i, label: { en: "Rich family", vi: "Hào môn", hi: "अमीर परिवार", id: "Keluarga kaya", ar: "عائلة ثرية" } },
  { key: "marriage", test: /marriage|married|engagement|divorce|husband|wedding|hủy hôn|ly hôn|hôn nhân|cưới|nhà chồng|mẹ chồng|vợ|chồng/i, label: { en: "Marriage drama", vi: "Hôn nhân", hi: "शादी ड्रामा", id: "Drama pernikahan", ar: "دراما زوجية" } },
  { key: "school", test: /school|campus|college|học đường|vườn trường|học sinh|sân trường|lớp học|nam thần|hoa khôi|thanh hoa|đại học/i, label: { en: "School romance", vi: "Vườn trường", hi: "स्कूल रोमांस", id: "Romansa sekolah", ar: "رومانسية مدرسية" } },
  { key: "revenge", test: /revenge|face-slap|báo thù|trả thù|vả mặt/i, label: { en: "Revenge", vi: "Báo thù", hi: "बदला", id: "Balas dendam", ar: "انتقام" } },
  { key: "family", test: /family|mother|father|sister|brother|gia đình|em gái|anh trai|chị gái|bố mẹ|mẹ kế|con gái/i, label: { en: "Family drama", vi: "Gia đình", hi: "पारिवारिक ड्रामा", id: "Drama keluarga", ar: "دراما عائلية" } },
  { key: "comedy", test: /comedy|funny|hài hước|bựa/i, label: { en: "Comedy", vi: "Hài hước", hi: "कॉमेडी", id: "Komedi", ar: "كوميديا" } },
  { key: "romance", test: /./, label: { en: "Romance", vi: "Ngôn tình", hi: "रोमांस", id: "Romansa", ar: "رومانسية" } }
];

function storyGenreOf(topic) {
  const haystack = `${topic.motifs?.en || ""} | ${topic.motifs?.vi || ""} | ${topic.storyTitle || ""}`;
  return storyGenres.find((genre) => genre.test.test(haystack));
}

const coverImageCache = new Map();
function genreCoverPath(key) {
  if (!coverImageCache.has(key)) {
    const rel = `/assets/covers/${key}.svg`;
    coverImageCache.set(key, fs.existsSync(path.join(process.cwd(), rel)) ? rel : "");
  }
  return coverImageCache.get(key);
}

// Inline style for a cover: genre artwork when available, gradient fallback otherwise.
function coverStyle(topic) {
  const vars = coverVars(topic.slug);
  const genre = storyGenreOf(topic);
  const image = genre ? genreCoverPath(genre.key) : "";
  return image ? `${vars};background-image:url(..${image})` : vars;
}

function capitalizeFirst(text) {
  return text ? text.charAt(0).toLocaleUpperCase() + text.slice(1) : text;
}

function storyGenre(topic, lang) {
  const motif = topic.motifs?.[lang];
  if (!motif) return "";
  const first = motif.split(/,|\s+and\s+|\s+và\s+|\s+और\s+|\s+dan\s+|،/)[0].trim();
  return capitalizeFirst(first);
}

function homeStories(lang, limit = 12) {
  return topics
    .filter((topic) => topic.kind === "story-title" && topic[lang] && topic.storyTitle)
    .slice(-limit)
    .reverse();
}

function waveBars(count, seed = 1, playedRatio = 0) {
  const bars = [];
  for (let i = 0; i < count; i += 1) {
    const h = Math.round(28 + 62 * Math.abs(Math.sin((i + 1) * 1.7 * seed) * Math.cos(i * 0.45)));
    bars.push(`<i style="height:${h}%"${i / count < playedRatio ? ` class="on"` : ""}></i>`);
  }
  return bars.join("");
}

const homeIcons = {
  apple: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.37 12.6c-.02-2.36 1.93-3.5 2.02-3.55-1.1-1.61-2.81-1.83-3.42-1.85-1.45-.15-2.84.86-3.58.86-.74 0-1.88-.84-3.09-.82-1.59.02-3.06.93-3.88 2.35-1.66 2.87-.42 7.12 1.19 9.45.79 1.14 1.72 2.42 2.95 2.37 1.19-.05 1.63-.76 3.07-.76 1.43 0 1.83.76 3.08.74 1.28-.02 2.09-1.16 2.87-2.3.9-1.32 1.27-2.6 1.29-2.67-.03-.01-2.47-.95-2.5-3.8zM14.02 5.66c.65-.8 1.1-1.9.98-3-.95.04-2.1.64-2.77 1.42-.6.69-1.13 1.82-.99 2.89 1.06.08 2.13-.54 2.78-1.31z"/></svg>`,
  play: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#00d7fe" d="M3.6 1.8c-.3.3-.5.8-.5 1.4v17.6c0 .6.2 1.1.5 1.4l.1.1 9.9-9.9v-.2L3.7 1.7z"/><path fill="#ffce00" d="M16.9 15.7l-3.3-3.3v-.2l3.3-3.3.1.1 3.9 2.2c1.1.6 1.1 1.7 0 2.3l-3.9 2.2z"/><path fill="#ff3a44" d="M17 15.6l-3.4-3.4-10 10c.4.4 1 .4 1.7.1L17 15.6"/><path fill="#00f076" d="M17 8.8L5.3 2.1c-.7-.4-1.3-.3-1.7.1l10 10L17 8.8z"/></svg>`,
  check: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.2 4.2L19 7"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></g></svg>`,
  headphones: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="5" height="7" rx="2" fill="currentColor"/><rect x="16" y="14" width="5" height="7" rx="2" fill="currentColor"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M3 10c2.300 3.300 5.300 5 9 5s6.700-1.700 9-5M12 15v3.500M6.600 13.700l-1.800 2.800M17.400 13.700l1.800 2.800"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.3 14.6A8.5 8.5 0 0 1 9.4 3.7a8.5 8.5 0 1 0 10.9 10.9z"/></svg>`,
  download: `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></g></svg>`,
  book: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg>`,
  pause: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>`,
  playSolid: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.2-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>`,
  back15: `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/></g><text x="12" y="15.5" font-size="7.5" font-weight="700" text-anchor="middle" fill="currentColor" font-family="Arial">15</text></svg>`,
  fwd15: `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v4h-4"/></g><text x="12" y="15.5" font-size="7.5" font-weight="700" text-anchor="middle" fill="currentColor" font-family="Arial">15</text></svg>`,
  upload: `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4M7 9l5-5 5 5M5 20h14"/></g></svg>`,
  link: `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></g></svg>`
};

function storeButtons(lang, variant = "dark") {
  const ui = homeUi[lang];
  return `<div class="stores stores-${variant}">
          <a class="store-btn" href="${iosUrl}" rel="noopener">${homeIcons.apple}<span><small>${escapeHtml(ui.storeTopIos)}</small><b>App Store</b></span></a>
          <a class="store-btn" href="${androidUrl}" rel="noopener">${homeIcons.play}<span><small>${escapeHtml(ui.storeTopAndroid)}</small><b>Google Play</b></span></a>
        </div>`;
}

function phoneStatusBar() {
  return `<div class="ph-island"></div>
          <div class="ph-status"><span>9:41</span><span class="ph-sig"><i></i><i></i><i></i><i></i><em></em></span></div>`;
}

function playerBody(lang, story, { id = "player", chapter = 12, time = "12:40", played = 0.45 } = {}) {
  const p = homeUi[lang].phone;
  const title = story ? story.storyTitle : "Watt Audio";
  return `<div class="pl-top"><span>⌄</span><span>⋯</span></div>
          <div class="pl-watt"><div class="say">${escapeHtml(wattCopy[lang].playerLine)}</div>${wattFigure({ glasses: true, edge: false, id })}</div>
          <div class="pl-title"><b>${escapeHtml(title)}</b><small>${escapeHtml(p.chapterWord)} ${chapter}</small></div>
          <div class="pl-wave">${waveBars(34, 1.3, played)}</div>
          <div class="pl-time"><span>${time}</span><span>28:15</span></div>
          <div class="pl-ctl"><span>${homeIcons.back15}</span><span class="pl-play">${homeIcons.pause}</span><span>${homeIcons.fwd15}</span></div>
          <div class="pl-chips"><span>1.25x</span><span>${homeIcons.moon}</span><span>${homeIcons.download}</span></div>`;
}

function playerScreen(lang, story) {
  return `<div class="ph-screen">
          ${phoneStatusBar()}
          ${playerBody(lang, story)}
        </div>`;
}

function stepScreens(lang, stories) {
  const p = homeUi[lang].phone;
  const story = stories[1] || stories[0];
  const title = story ? story.storyTitle : "Watt Audio";
  const key = story ? story.slug : "watt-audio";
  const skeleton = `<div class="ms-skel"><i></i><div><b></b><b></b></div></div>`;
  return [
    `<div class="mini-screen">
              <div class="ms-field">${homeIcons.link}<span>https://…/story/…</span></div>
              <div class="ap-add">${escapeHtml(p.fetchBtn)}</div>
              ${skeleton}${skeleton}
            </div>`,
    `<div class="mini-screen">
              <div class="ms-story"><div class="cover cv-xs" style="${story ? coverStyle(story) : coverVars(key)}"></div><b>${escapeHtml(title)}</b></div>
              <div class="ms-ch"><span>${escapeHtml(p.chapterWord)} 1</span><em>${homeIcons.check}</em></div>
              <div class="ms-ch"><span>${escapeHtml(p.chapterWord)} 2</span><em>${homeIcons.check}</em></div>
              <div class="ms-ch ms-busy"><span>${escapeHtml(p.chapterWord)} 3</span><strong>78%</strong><i><b></b></i></div>
            </div>`,
    `<div class="mini-screen">
              <div class="ms-player"><div class="cover cv-sm" style="${story ? coverStyle(story) : coverVars(key)}"></div><b>${escapeHtml(title)}</b></div>
              <div class="pl-wave">${waveBars(26, 1.9, 0.6)}</div>
              <div class="pl-ctl"><span>${homeIcons.back15}</span><span class="pl-play">${homeIcons.pause}</span><span>${homeIcons.fwd15}</span></div>
            </div>`
  ];
}

// Real favicon of a story source, saved under assets/sources/<host>.png.
function sourceLogo([name, host], cls = "src-logo") {
  return `<span class="${cls}"><img src="../assets/sources/${host}.png" width="64" height="64" alt="" loading="lazy" /></span>`;
}

const searchIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></g></svg>`;

// Hero screen: the Explore page with the story-source grid (the product's key selling point).
function exploreBody(lang) {
  const ui = homeUi[lang];
  const p = ui.phone;
  return `<div class="ex-head"><b>${escapeHtml(p.sourcesTitle)}</b><span class="ex-count">${escapeHtml(ui.sourcesCountShort)} ${escapeHtml(p.moreSources)}</span></div>
          <div class="ms-search">${searchIcon}<span>${escapeHtml(p.searchPlaceholder)}</span></div>
          <div class="ex-chips">${ui.langChips.map((chip, index) => `<span${index === 0 ? ` class="on"` : ""}>${escapeHtml(chip)}</span>`).join("")}</div>
          <div class="ex-grid">
            ${ui.sources.map((source) => `<div class="ex-tile">${sourceLogo(source)}<small>${escapeHtml(source[0])}</small>${source[1] === journeySource[lang] ? journeyTarget : ""}</div>`).join("\n            ")}
            <div class="ex-tile ex-more"><span class="src-logo">${escapeHtml(ui.sourcesCountShort)}</span><small>${escapeHtml(p.moreSources)}</small></div>
          </div>`;
}

// The hero phone walks through the app's first-import tour; see home-journey.mjs.
function heroPhone(lang, stories) {
  const ui = homeUi[lang];
  const site = ui.sources.find((source) => source[1] === journeySource[lang]);
  return journeyPhone({
    escapeHtml,
    statusBar: phoneStatusBar(),
    explore: exploreBody(lang),
    player: playerBody(lang, stories[0], { id: "hero-player", chapter: 1, time: "0:00", played: 0.05 }),
    site: { logo: sourceLogo(site, "br-fav"), host: site[1] },
    stories: stories.slice(0, 5).map((topic) => ({ title: topic.storyTitle, cover: coverStyle(topic) })),
    importLabel: ui.phone.importBtn,
    chapterWord: ui.phone.chapterWord,
    playIcon: homeIcons.playSolid
  });
}

// Demo card: a story site opened in the in-app browser, ready to import.
function browseScreen(lang, stories) {
  const ui = homeUi[lang];
  const p = ui.phone;
  const site = ui.sources[1] || ui.sources[0];
  const story = stories[3] || stories[0];
  const title = story ? story.storyTitle : "Watt Audio";
  const skeleton = `<div class="br-line"><b></b><b></b></div>`;
  return `<div class="mini-screen tall">
              <div class="br-url"><span>‹</span><div>${sourceLogo(site, "br-fav")}<em>${escapeHtml(site[1])}</em></div><span>⋯</span></div>
              <div class="br-story"><div class="cover cv-md" style="${story ? coverStyle(story) : coverVars("browse")}"></div><div><b>${escapeHtml(title)}</b><i></i><i></i></div></div>
              ${skeleton}${skeleton}${skeleton}${skeleton}
              <div class="ap-add br-import">${escapeHtml(p.importBtn)}</div>
            </div>`;
}

function convertScreen(lang, stories) {
  const p = homeUi[lang].phone;
  const story = stories[2] || stories[0];
  const title = story ? story.storyTitle : "Watt Audio";
  const key = story ? story.slug : "watt-audio";
  return `<div class="mini-screen tall">
              <div class="ms-bar"><span>‹</span><b>${escapeHtml(p.convertTitle)}</b></div>
              <div class="ms-book"><div class="cover cv-md" style="${story ? coverStyle(story) : coverVars(key)}"><i class="cv-wave">${waveBars(5, 1.7)}</i></div><div><b>${escapeHtml(title)}</b><small>36 ${escapeHtml(p.chaptersUnit)}</small></div></div>
              <div class="ms-select"><span>${escapeHtml(p.chaptersAll)} (36)</span><em>⌄</em></div>
              <div class="ms-conv">
                <span class="ms-conv-ic">${homeIcons.headphones}</span>
                <div><div class="ms-conv-row"><span>${escapeHtml(p.chapterWord)} 3</span><strong>78%</strong></div><i><b></b></i></div>
              </div>
              <div class="ms-ch"><span>${escapeHtml(p.chapterWord)} 1</span><em>${homeIcons.check}</em></div>
              <div class="ms-ch"><span>${escapeHtml(p.chapterWord)} 2</span><em>${homeIcons.check}</em></div>
              <div class="ap-add">${escapeHtml(p.convertBtn)}</div>
            </div>`;
}

function fileScreen(lang) {
  const p = homeUi[lang].phone;
  const types = [["docx", "W"], ["pdf", "PDF"], ["epub", "EPUB"]];
  return `<div class="mini-screen tall">
              <div class="ms-bar"><span>‹</span><b>${escapeHtml(p.importTitle)}</b></div>
              <div class="ms-drop">
                <span class="ms-drop-ic">${homeIcons.upload}</span>
                <b>${escapeHtml(p.pickFile)}</b>
              </div>
              ${p.fileNames.map((name, index) => `<div class="ms-file"><span class="ft-badge ft-${types[index][0]}">${types[index][1]}</span><b>${escapeHtml(name)}</b>${index === 2 ? `<strong>42%</strong>` : `<em>${homeIcons.check}</em>`}</div>`).join("\n              ")}
            </div>`;
}

function homeGuideTopics(lang, limit) {
  const curated = popularGuideSlugs
    .map((slug) => topics.find((topic) => topic.slug === slug))
    .filter((topic) => topic?.[lang]);
  const selected = curated.length ? curated : topics.filter((topic) => topic[lang] && topic.kind !== "source-guide").slice(-12).reverse();
  return selected.slice(0, limit);
}

const homeCss = `
  :root { --o:#F74E05; --o-deep:#C83A00; --ink:#17130f; --mut:#6d635b; --cream:#fff5ec; --line:#f1e3d7; }
  html { scroll-behavior:smooth; }
  body.hp { margin:0; background:#fff; color:var(--ink); font-family:"Be Vietnam Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans", Helvetica, Arial, sans-serif; line-height:1.6; -webkit-font-smoothing:antialiased; }
  .hp a { color:inherit; }
  .hp h1, .hp h2, .hp h3 { margin:0; color:var(--ink); line-height:1.15; }
  .hp :is(h1, h2):not(:lang(ar)):not(:lang(hi)) { letter-spacing:-.02em; }
  .hp p { margin:0; color:var(--mut); }
  .hp svg { display:block; }
  .c { max-width:1200px; margin:0 auto; padding:0 24px; }
  .visually-hidden { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; border:0; }
  .eyebrow { display:inline-block; color:var(--o); font-size:13px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; }
  :lang(ar) .eyebrow, :lang(hi) .eyebrow { letter-spacing:0; }
  .h2 { font-size:clamp(28px, 3.6vw, 44px); font-weight:600; margin-top:10px; }
  .sub { font-size:17px; margin-top:12px; max-width:640px; }
  .hp .h2 { margin-top:10px; }
  .hp .sub { margin-top:14px; }

  /* Header */
  .hd { position:sticky; top:0; z-index:50; background:rgba(255,255,255,.86); backdrop-filter:saturate(160%) blur(14px); -webkit-backdrop-filter:saturate(160%) blur(14px); border-bottom:1px solid rgba(23,19,15,.06); }
  .hd .c { display:flex; align-items:center; gap:28px; height:72px; }
  .brand { display:flex; align-items:center; gap:10px; text-decoration:none; font-weight:700; font-size:18px; }
  .brand img { width:40px; height:40px; border-radius:11px; box-shadow:0 8px 20px rgba(247,78,5,.28); }
  .hd-links { display:flex; gap:24px; font-size:15px; font-weight:500; }
  .hd-links a { text-decoration:none; color:#3a332d; }
  .hd-links a:hover { color:var(--o); }
  .hd-right { margin-inline-start:auto; display:flex; align-items:center; gap:10px; }
  .lang { position:relative; }
  .lang summary { list-style:none; cursor:pointer; display:flex; align-items:center; gap:6px; height:40px; padding:0 14px; border:1px solid var(--line); border-radius:999px; font-size:14px; font-weight:500; color:#3a332d; background:#fff; }
  .lang summary::-webkit-details-marker { display:none; }
  .lang summary svg { width:17px; height:17px; }
  .lang-list { position:absolute; top:calc(100% + 8px); inset-inline-end:0; min-width:190px; padding:8px; background:#fff; border:1px solid var(--line); border-radius:14px; box-shadow:0 18px 40px rgba(60,30,10,.14); display:grid; }
  .lang-list a { padding:9px 12px; border-radius:9px; text-decoration:none; font-size:14px; font-weight:500; }
  .lang-list a:hover, .lang-list a[aria-current] { background:var(--cream); color:var(--o); }
  .hd .store-menu { margin:0; }
  .hd .btn.store-trigger { min-height:40px; margin:0; padding:0 18px; border-radius:999px; background:var(--o); color:#fff; font-size:14px; font-weight:600; box-shadow:0 8px 20px rgba(247,78,5,.3); }
  .hd .btn.store-trigger:hover { background:var(--o-deep); color:#fff; }
  .hd .store-options { left:auto; right:0; }
  [dir="rtl"] .hd .store-options { right:auto; left:0; }

  /* Store buttons */
  .stores { display:flex; flex-wrap:wrap; gap:12px; }
  .store-btn { display:inline-flex; align-items:center; gap:10px; min-width:172px; height:58px; padding:0 18px; border-radius:14px; background:#111; color:#fff !important; text-decoration:none; transition:transform .15s ease, box-shadow .15s ease; box-shadow:0 10px 24px rgba(17,17,17,.18); }
  .store-btn:hover { transform:translateY(-2px); box-shadow:0 14px 30px rgba(17,17,17,.24); }
  .store-btn svg { width:26px; height:26px; flex:none; }
  .store-btn span { display:grid; line-height:1.15; text-align:start; }
  .store-btn small { font-size:11px; opacity:.8; }
  .store-btn b { font-size:18px; font-weight:600; white-space:nowrap; }
  .stores-light .store-btn { background:#fff; color:#111 !important; box-shadow:0 10px 24px rgba(90,25,0,.2); }

  /* Hero */
  .hero { position:relative; overflow:hidden; background:radial-gradient(900px 500px at 85% 30%, #ffd9c2 0%, rgba(255,217,194,0) 70%), linear-gradient(180deg, #fff7f1 0%, #fff 100%); padding:56px 0 64px; }
  .hero-grid { display:grid; grid-template-columns:1.02fr .98fr; gap:32px; align-items:center; }
  .pill { display:inline-flex; align-items:center; gap:8px; padding:7px 14px; border-radius:999px; background:#fff; border:1px solid var(--line); font-size:13px; font-weight:600; color:#5b3b28; box-shadow:0 6px 16px rgba(90,40,10,.06); }
  .pill i { width:8px; height:8px; border-radius:50%; background:var(--o); box-shadow:0 0 0 4px rgba(247,78,5,.18); }
  .hero h1 { margin:22px 0 20px; font-size:clamp(40px, 6.2vw, 76px); font-weight:700; line-height:1.04; }
  .hero h1 { text-wrap:balance; }
  .hero h1 span { display:block; color:var(--o); }
  .hero .lead { font-size:19px; max-width:540px; color:#4f463f; }
  .hero .stores { margin-top:30px; }
  .hero-note { display:flex; flex-wrap:wrap; gap:8px 18px; margin-top:26px; }
  .hero-note span { display:inline-flex; align-items:center; gap:7px; font-size:14px; font-weight:500; color:#4f463f; }
  .hero-note svg { width:18px; height:18px; padding:3px; border-radius:50%; background:var(--o); color:#fff; }
  .stage { position:relative; height:640px; }
  /* Desktop: keep hero + source strip inside the first viewport. */
  @media (min-width:961px) {
    .hero { padding:40px 0 16px; }
    .hero h1 { margin:18px 0 18px; font-size:clamp(44px, 5vw, 70px); }
    .hero .lead { font-size:19px; }
    .hero .stores { margin-top:24px; }
    .hero-note { margin-top:20px; }
    .stage { zoom:.92; width:560px; max-width:100%; margin-inline:auto; }
    .mq { padding-top:0; }
  }
  @media (min-width:961px) and (max-height:820px) {
    .hero { padding-top:28px; }
    .hero h1 { font-size:clamp(40px, 4.2vw, 58px); margin:12px 0 12px; }
    .hero .lead { font-size:17px; }
    .stage { zoom:.78; }
    .mq-band { padding:18px 0; }
  }
  .stage::before { content:""; position:absolute; inset:60px 20px 40px; border-radius:50%; background:radial-gradient(circle at 50% 45%, rgba(247,78,5,.32), rgba(247,78,5,0) 68%); filter:blur(8px); }
  .stage .phone.front { position:absolute; top:18px; inset-inline-end:0; z-index:2; }

  /* Phone mockup */
  .phone { width:290px; height:600px; padding:11px; border-radius:48px; background:linear-gradient(145deg, #2b2b30, #0b0b0d); box-shadow:0 50px 90px rgba(80,30,0,.28), 0 0 0 1.5px #3a3a40 inset; }
  .ph-screen { position:relative; height:100%; overflow:hidden; border-radius:38px; background:#0c0c10; color:#fff; padding:50px 14px 14px; font-size:12px; font-weight:400; line-height:1.35; text-align:start; }
  .ph-island { position:absolute; top:11px; left:50%; width:92px; height:27px; margin-left:-46px; border-radius:20px; background:#000; z-index:3; }
  .ph-status { position:absolute; top:15px; left:26px; right:22px; display:flex; justify-content:space-between; align-items:center; font-size:12px; font-weight:500; direction:ltr; }
  .ph-sig { display:flex; align-items:flex-end; gap:2px; }
  .ph-sig i { width:3px; background:#fff; border-radius:1px; }
  .ph-sig i:nth-child(1) { height:4px; } .ph-sig i:nth-child(2) { height:6px; } .ph-sig i:nth-child(3) { height:8px; } .ph-sig i:nth-child(4) { height:10px; }
  .ph-sig em { width:20px; height:10px; margin-left:5px; border:1.5px solid rgba(255,255,255,.8); border-radius:3px; box-shadow:inset -5px 0 0 1px #0c0c10, inset 0 0 0 1px #fff; background:#fff; }
  .ph-screen small { display:block; color:#8e8a94; font-size:10.5px; font-weight:400; margin-top:2px; }
  .ph-screen b, .mini-screen b { font-weight:500; }
  .ap-head { display:flex; align-items:center; gap:10px; margin-bottom:16px; }
  .ap-head img { width:34px; height:34px; border-radius:9px; }
  .ap-head b { font-size:15px; }
  .ap-add { display:flex; align-items:center; justify-content:center; height:38px; border-radius:12px; background:var(--o); font-weight:500; font-size:12px; margin-bottom:18px; box-shadow:0 8px 18px rgba(247,78,5,.35); }
  .ap-row { display:flex; align-items:center; justify-content:space-between; margin-bottom:10px; font-size:13px; }
  .ap-card { display:flex; gap:12px; align-items:center; padding:8px; margin-bottom:10px; border-radius:14px; background:#17171d; }
  .ap-card > div:last-child { flex:1; min-width:0; }
  .ap-card b { display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-size:12px; font-weight:500; }
  .ap-card .cv-sm { width:52px; height:68px; }
  .ap-prog { display:block; height:3px; margin-top:10px; border-radius:3px; background:linear-gradient(90deg, var(--o) var(--w), #2e2e37 var(--w)); }
  [dir="rtl"] .ap-prog { background:linear-gradient(270deg, var(--o) var(--w), #2e2e37 var(--w)); }
  .ap-src { margin-top:10px; }
  .ap-src div { display:flex; flex-wrap:wrap; gap:6px; margin-top:6px; }
  .ap-src span { padding:5px 10px; border-radius:999px; background:#1d1d24; border:1px solid #2a2a33; font-size:10.5px; font-weight:500; color:#e8e5ea; }
  .ap-mini { position:absolute; left:10px; right:10px; bottom:12px; display:flex; align-items:center; gap:10px; padding:8px 10px 11px; border-radius:16px; background:#23232b; box-shadow:0 -6px 20px rgba(0,0,0,.4); }
  .ap-mini > div:nth-child(2) { flex:1; min-width:0; }
  .ap-mini b { display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-size:11.5px; font-weight:500; }
  .ap-mini-btn { width:32px; height:32px; border-radius:50%; background:var(--o); display:grid; place-items:center; flex:none; }
  .ap-mini-btn svg { width:15px; height:15px; }
  .ap-mini-bar { position:absolute; left:12px; right:12px; bottom:5px; height:3px; border-radius:3px; background:#3a3a44; overflow:hidden; }
  .ap-mini-bar::after { content:""; position:absolute; inset:0 55% 0 0; background:var(--o); }
  [dir="rtl"] .ap-mini-bar::after { inset:0 0 0 55%; }
  .pl-top { display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; font-size:13px; color:#d8d4dc; }
  .pl-top span { font-size:16px; width:20px; text-align:center; }
  .pl-title { margin:16px 0 12px; }
  .pl-title b { display:block; font-size:14px; line-height:1.3; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .pl-wave { display:flex; align-items:center; gap:3px; height:40px; }
  .pl-wave i { flex:1; border-radius:3px; background:#34343d; }
  .pl-wave i.on { background:linear-gradient(180deg, #ff9a5c, var(--o)); }
  [dir="rtl"] .pl-wave { flex-direction:row-reverse; }
  .pl-time { display:flex; justify-content:space-between; color:#8f8b95; font-size:10.5px; margin-top:6px; direction:ltr; }
  .pl-ctl { display:flex; align-items:center; justify-content:center; gap:26px; margin:10px 0 12px; color:#e8e5ea; direction:ltr; }
  .pl-ctl svg { width:26px; height:26px; }
  .pl-play { width:56px; height:56px; border-radius:50%; background:var(--o); display:grid; place-items:center; color:#fff; box-shadow:0 10px 24px rgba(247,78,5,.45); }
  .pl-play svg { width:24px; height:24px; }
  .pl-chips { display:flex; flex-wrap:nowrap; justify-content:center; gap:5px; }
  .pl-chips span { display:inline-flex; align-items:center; gap:4px; min-width:44px; height:28px; padding:0 10px; justify-content:center; border-radius:999px; background:#1e1e25; border:1px solid #2c2c35; font-size:11px; white-space:nowrap; font-weight:500; color:#e8e5ea; }
  .pl-chips svg { width:14px; height:14px; color:var(--o); }

  /* Story covers */
  .cover { position:relative; overflow:hidden; color:#fff; background:linear-gradient(155deg, var(--c1), var(--c2)); }
  .cover::before { content:""; position:absolute; width:140%; aspect-ratio:1; top:-70%; inset-inline-end:-60%; border-radius:50%; background:radial-gradient(circle, rgba(255,255,255,.28), rgba(255,255,255,0) 62%); }
  .cover::after { content:""; position:absolute; inset:0; background:linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,.42) 100%); }
  .cover { background-size:cover; background-position:center; }
  .cover[style*="background-image"] .cv-wave { display:none; }
  .cover > * { position:relative; z-index:1; }
  .cv-xs { width:36px; height:36px; border-radius:9px; flex:none; }
  .cv-sm { width:44px; height:58px; border-radius:8px; flex:none; }
  .cv-sm span { display:none; }
  .cv-lg { width:100%; aspect-ratio:1/1; border-radius:20px; display:grid; place-items:center; padding:16px; box-shadow:0 16px 36px rgba(0,0,0,.45); }
  .cv-lg em, .sc-cover em { position:absolute; top:12px; inset-inline-start:12px; padding:4px 9px; border-radius:999px; background:rgba(0,0,0,.38); backdrop-filter:blur(6px); -webkit-backdrop-filter:blur(6px); font-style:normal; font-size:11px; font-weight:500; }
  .cv-lg span { font-size:19px; font-weight:700; line-height:1.2; text-shadow:0 2px 10px rgba(0,0,0,.3); display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; }
  .cv-wave { display:flex; align-items:flex-end; gap:3px; height:18px; margin-top:10px; }
  .cv-lg .cv-wave { height:64px; gap:6px; margin:0; align-items:center; }
  .cv-lg .cv-wave i { width:6px; border-radius:4px; }
  .cv-wave i { width:3px; border-radius:2px; background:rgba(255,255,255,.85); }

  /* Sections */
  .sec { padding:88px 0; }
  .sec-head { display:flex; align-items:flex-end; justify-content:space-between; gap:24px; margin-bottom:32px; }
  .sec-tools { display:flex; align-items:center; gap:10px; flex:none; }
  .more { display:inline-flex; align-items:center; gap:6px; color:var(--o) !important; font-weight:600; text-decoration:none; font-size:15px; }
  .more svg { width:18px; height:18px; }
  [dir="rtl"] .more svg, [dir="rtl"] .rail-btn svg { transform:scaleX(-1); }
  .rail-btn { width:44px; height:44px; border-radius:50%; border:1px solid var(--line); background:#fff; color:var(--ink); display:grid; place-items:center; cursor:pointer; transition:background .15s ease; }
  .rail-btn:hover { background:var(--cream); color:var(--o); }
  .rail-btn svg { width:18px; height:18px; }
  .rail-btn.prev svg { transform:scaleX(-1); }
  [dir="rtl"] .rail-btn.prev svg { transform:none; }
  .rail { display:grid; grid-auto-flow:column; grid-auto-columns:188px; gap:20px; overflow-x:auto; scroll-snap-type:x mandatory; padding:6px 2px 18px; scrollbar-width:none; }
  .rail::-webkit-scrollbar { display:none; }
  .sc { scroll-snap-align:start; text-decoration:none; }
  .sc-cover { aspect-ratio:2/3; border-radius:16px; display:flex; flex-direction:column; justify-content:flex-end; padding:16px; box-shadow:0 14px 30px rgba(60,20,0,.16); transition:transform .2s ease, box-shadow .2s ease; }
  .sc:hover .sc-cover { transform:translateY(-5px); box-shadow:0 22px 40px rgba(60,20,0,.24); }
  .sc-cover span { font-size:17px; font-weight:700; line-height:1.22; text-shadow:0 2px 10px rgba(0,0,0,.28); display:-webkit-box; -webkit-line-clamp:5; -webkit-box-orient:vertical; overflow:hidden; }
  .sc-cover .cv-play { position:absolute; top:12px; inset-inline-end:12px; width:34px; height:34px; border-radius:50%; background:rgba(255,255,255,.92); color:var(--o); display:grid; place-items:center; }
  .sc-cover .cv-play svg { width:15px; height:15px; }
  .sc h3 { margin-top:12px; font-size:15px; font-weight:600; line-height:1.35; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
  .sc p { font-size:13px; margin-top:4px; }

  /* Watt with the player */
  .dyk { display:grid; grid-template-columns:.9fr 1.1fr; gap:56px; align-items:center; padding:56px; border-radius:36px; background:linear-gradient(135deg, #fff3e8, #ffe6d4); overflow:hidden; }
  .dyk-visual { position:relative; display:grid; place-items:center; }
  .dyk-visual::before { content:""; position:absolute; width:380px; height:380px; border-radius:50%; background:radial-gradient(circle, rgba(247,78,5,.28), rgba(247,78,5,0) 70%); }
  .dyk-visual .phone { position:relative; }

  /* Steps */
  .steps { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:22px; }
  .step { margin:0; padding:0; border-radius:28px; background:#fff; border:1px solid var(--line); overflow:hidden; transition:transform .2s ease, box-shadow .2s ease; }
  .step:hover { transform:translateY(-4px); box-shadow:0 24px 48px rgba(70,30,5,.1); }
  .step-art { height:250px; padding:28px 28px 0; background:linear-gradient(160deg, #fff4ea, #ffe2cc); display:flex; justify-content:center; align-items:flex-end; }
  .mini-phone { overflow:hidden; width:240px; height:222px; padding:9px 9px 0; border-radius:34px 34px 0 0; background:linear-gradient(145deg, #2b2b30, #0b0b0d); box-shadow:0 -10px 40px rgba(80,30,0,.18); }
  .mini-screen { overflow:hidden; height:100%; border-radius:26px 26px 0 0; background:#0c0c10; color:#fff; padding:22px 14px 0; font-size:11.5px; font-weight:400; line-height:1.35; text-align:start; }
  .mini-screen small { display:block; color:#9b97a0; font-size:10.5px; }
  .ms-field { display:flex; align-items:center; gap:8px; height:40px; margin-bottom:10px; padding:0 12px; border-radius:12px; background:#17171d; border:1.5px solid var(--o); color:#b9b5bf; direction:ltr; }
  .ms-skel { display:flex; gap:10px; align-items:center; padding:8px; margin-bottom:8px; border-radius:12px; background:#15151a; }
  .ms-skel > i { width:30px; height:38px; border-radius:6px; background:#24242c; flex:none; }
  .ms-skel div { flex:1; display:grid; gap:7px; }
  .ms-skel b { display:block; height:6px; border-radius:4px; background:#26262e; }
  .ms-skel b + b { width:55%; }
  .ms-field svg { width:16px; height:16px; color:var(--o); flex:none; }
  .ms-hint { margin:7px 2px 12px; color:#9b97a0; font-size:10.5px; }
  .ms-story { display:flex; align-items:center; gap:10px; margin-bottom:10px; }
  .ms-story b { font-size:12px; font-weight:500; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .ms-ch { position:relative; display:flex; justify-content:space-between; align-items:center; gap:8px; padding:9px 11px; margin-bottom:7px; border-radius:11px; background:#17171d; }
  .ms-ch em { display:grid; place-items:center; width:18px; height:18px; border-radius:50%; background:rgba(83,209,138,.16); color:#53d18a; }
  .ms-ch em svg { width:11px; height:11px; }
  .ms-busy { padding-bottom:14px; border:1px solid rgba(247,78,5,.5); }
  .ms-busy strong { color:var(--o); font-weight:500; font-size:11px; }
  .ms-busy i { position:absolute; left:11px; right:11px; bottom:6px; height:3px; border-radius:3px; background:#2e2e37; overflow:hidden; }
  .ms-busy i b { position:absolute; top:0; bottom:0; inset-inline-start:0; width:78%; background:var(--o); }
  .ms-player { display:flex; align-items:center; gap:10px; margin-bottom:14px; }
  .ms-player b { display:block; font-size:12px; font-weight:500; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:150px; }
  .mini-screen .pl-wave { height:30px; }
  .mini-screen .pl-ctl { margin:14px 0 8px; gap:22px; }
  .mini-screen .pl-play { width:44px; height:44px; }
  .step-body { padding:26px 28px 30px; }
  .step-num { display:inline-block; padding:4px 12px; border-radius:999px; background:var(--cream); color:var(--o); font-size:12px; font-weight:700; }
  .step h3 { margin-top:12px; font-size:21px; font-weight:600; }
  .step p { margin-top:8px; font-size:15px; }

  /* Stories + files demo */
  .sec-media { padding-bottom:24px; }
  .sec-head.center { justify-content:center; text-align:center; }
  .sec-head.center .sub { margin-inline:auto; }
  .mq { padding:8px 0 24px; }
  .mq-label { text-align:center; font-size:13px; font-weight:600; letter-spacing:.06em; text-transform:uppercase; color:var(--mut); margin:0 0 14px; }
  .mq-band { display:flex; overflow:hidden; direction:ltr; background:#f8ead6; padding:26px 0; -webkit-mask-image:linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); mask-image:linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); }
  .mq-track { display:flex; flex:none; align-items:center; gap:64px; margin:0; padding:0 32px; list-style:none; animation:mq-scroll 140s linear infinite; }
  .mq-band:hover .mq-track { animation-play-state:paused; }
  .mq-track li { display:flex; align-items:center; gap:12px; flex:none; margin:0; padding:0; }
  .mq-track img { width:32px; height:32px; border-radius:8px; background:#fff; object-fit:contain; filter:saturate(.85); }
  .mq-track span { font-size:22px; font-weight:600; color:#3d342c; white-space:nowrap; letter-spacing:-.01em; }
  @keyframes mq-scroll { to { transform:translateX(-100%); } }
  .media-grid { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:20px; }
  .media-card { margin:0; padding:0; display:flex; flex-direction:column; border-radius:32px; border:0; overflow:hidden; background:linear-gradient(165deg, #fff4ea 0%, #ffe0c9 100%); }
  .media-card:nth-child(1) { background:linear-gradient(165deg, #eef8f3 0%, #d3efe1 100%); }
  .media-card:nth-child(3) { background:linear-gradient(165deg, #f4f1ff 0%, #e3dcff 100%); }
  .media-copy { padding:34px 32px 26px; }
  .media-copy h3 { font-size:22px; font-weight:700; }
  .media-copy p { margin-top:10px; font-size:16px; max-width:440px; }
  .media-art { margin-top:auto; display:flex; justify-content:center; padding:0 24px; }
  .mini-phone.tall { width:290px; height:430px; }
  .ms-search { display:flex; align-items:center; gap:8px; height:38px; padding:0 12px; margin-bottom:14px; border-radius:11px; background:#17171d; border:1px solid #2a2a33; color:#8e8a94; }
  .ms-search svg { width:15px; height:15px; flex:none; }
  .ms-search span { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .src-logo { width:36px; height:36px; border-radius:11px; display:grid; place-items:center; flex:none; background:#fff; overflow:hidden; }
  .src-logo img { width:70%; height:70%; object-fit:contain; }
  .ex-head { display:flex; align-items:center; justify-content:space-between; margin:4px 2px 12px; }
  .ex-head b { font-size:19px; }
  .ex-count { padding:4px 10px; border-radius:999px; background:rgba(247,78,5,.16); color:#ff8a4c; font-size:11px; font-weight:500; }
  .ph-screen .ms-search { margin-bottom:12px; }
  .ex-chips { display:flex; gap:6px; margin-bottom:16px; overflow:hidden; }
  .ex-chips span { padding:5px 11px; border-radius:999px; background:#1c1c23; border:1px solid #2a2a33; color:#c9c5cf; font-size:10.5px; white-space:nowrap; }
  .ex-chips span.on { background:var(--o); border-color:var(--o); color:#fff; }
  .ex-grid { display:grid; grid-template-columns:repeat(4, 1fr); gap:14px 6px; }
  .ex-tile { display:grid; justify-items:center; gap:6px; min-width:0; }
  .ex-tile .src-logo { width:46px; height:46px; border-radius:14px; box-shadow:0 4px 12px rgba(0,0,0,.35); }
  .ex-tile small { width:100%; text-align:center; font-size:9.5px; color:#c9c5cf; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin:0; }
  .ex-more .src-logo { background:#23232b; border:1px dashed #4a4a56; color:#ff8a4c; font-size:12px; font-weight:600; }
  .br-url { display:flex; align-items:center; gap:10px; margin-bottom:16px; color:#bdb9c3; }
  .br-url > span { font-size:18px; }
  .br-url > div { flex:1; display:flex; align-items:center; gap:7px; height:32px; padding:0 10px; border-radius:10px; background:#1c1c23; min-width:0; }
  .br-url em { font-style:normal; font-size:11px; color:#d9d5dd; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; direction:ltr; }
  .br-fav { width:16px; height:16px; border-radius:4px; background:#fff; display:grid; place-items:center; overflow:hidden; flex:none; }
  .br-fav img { width:100%; height:100%; object-fit:contain; }
  .br-story { display:flex; gap:12px; margin-bottom:12px; }
  .br-story > div:last-child { flex:1; min-width:0; display:grid; align-content:start; gap:8px; }
  .br-story b { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; font-size:12.5px; font-weight:500; line-height:1.35; }
  .br-story i { display:block; height:6px; width:60%; border-radius:4px; background:#26262e; }
  .br-story i + i { width:40%; }
  .br-line { display:grid; gap:6px; padding:10px 0; border-bottom:1px solid #1d1d24; }
  .br-line b { display:block; height:6px; border-radius:4px; background:#24242c; }
  .br-line b + b { width:65%; background:#1c1c23; }
  .mini-screen.tall .br-import { margin-top:16px; }
  .mini-screen.tall { padding:22px 16px 0; font-size:12px; }
  .ms-bar { display:flex; align-items:center; gap:10px; margin-bottom:16px; font-size:13px; }
  .ms-bar span { font-size:20px; line-height:1; color:#bdb9c3; }
  .ms-book { display:flex; gap:12px; align-items:center; margin-bottom:14px; }
  .ms-book > div:last-child { min-width:0; }
  .ms-book b { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; font-size:12.5px; font-weight:500; line-height:1.35; }
  .cv-md { width:58px; height:78px; border-radius:10px; flex:none; display:grid; place-items:center; }
  .cv-md .cv-wave { margin:0; height:20px; align-items:center; }
  .ms-select { display:flex; justify-content:space-between; align-items:center; height:38px; padding:0 12px; margin-bottom:10px; border-radius:11px; background:#17171d; border:1px solid #2a2a33; color:#d9d5dd; }
  .ms-select em { font-style:normal; color:#8e8a94; }
  .ms-conv { display:flex; gap:10px; align-items:center; padding:10px 12px; margin-bottom:8px; border-radius:12px; background:#1a1416; border:1px solid rgba(247,78,5,.45); }
  .ms-conv > div { flex:1; }
  .ms-conv-ic { width:30px; height:30px; border-radius:9px; background:rgba(247,78,5,.16); color:var(--o); display:grid; place-items:center; flex:none; }
  .ms-conv-ic svg { width:16px; height:16px; }
  .ms-conv-row { display:flex; justify-content:space-between; }
  .ms-conv-row strong { color:var(--o); font-weight:500; font-size:11px; }
  .ms-conv i { position:relative; display:block; height:3px; margin-top:7px; border-radius:3px; background:#2e2e37; overflow:hidden; }
  .ms-conv i b { position:absolute; top:0; bottom:0; inset-inline-start:0; width:78%; background:var(--o); }
  .mini-screen.tall .ap-add { margin-top:12px; }
  .ms-drop { display:grid; justify-items:center; gap:10px; padding:26px 12px 22px; margin-bottom:12px; border-radius:16px; border:1.5px dashed #3a3a46; background:#131318; text-align:center; }
  .ms-drop-ic { width:42px; height:42px; border-radius:50%; background:var(--o); color:#fff; display:grid; place-items:center; box-shadow:0 8px 18px rgba(247,78,5,.35); }
  .ms-drop-ic svg { width:20px; height:20px; }
  .ms-drop b { font-size:13px; }
  .ft-docx { background:rgba(43,124,233,.18); color:#6aa8ff; }
  .ft-pdf { background:rgba(229,57,53,.18); color:#ff7a75; }
  .ft-epub { background:rgba(46,174,96,.18); color:#5fd38f; }
  .ms-file { display:flex; align-items:center; gap:10px; padding:9px 10px; margin-bottom:8px; border-radius:12px; background:#17171d; }
  .ms-file b { flex:1; min-width:0; font-weight:500; font-size:12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; direction:ltr; text-align:start; }
  .ms-file strong { color:var(--o); font-weight:500; font-size:11px; }
  .ms-file em { display:grid; place-items:center; width:18px; height:18px; border-radius:50%; background:rgba(83,209,138,.16); color:#53d18a; flex:none; }
  .ms-file em svg { width:11px; height:11px; }
  .ft-badge { width:32px; height:36px; border-radius:7px; display:grid; place-items:center; font-size:9px; font-weight:600; flex:none; }

  /* Why + download card */
  .why { display:grid; grid-template-columns:1.15fr .85fr; gap:56px; align-items:center; }
  .checks { display:grid; gap:20px; margin-top:30px; }
  .check { display:flex; gap:16px; align-items:flex-start; }
  .check > span { width:30px; height:30px; border-radius:50%; background:var(--o); color:#fff; display:grid; place-items:center; flex:none; margin-top:2px; }
  .check > span svg { width:16px; height:16px; }
  .check h3 { font-size:18px; font-weight:600; }
  .check p { margin-top:4px; font-size:15px; }
  .dl-card { position:relative; padding:40px 34px 34px; border-radius:30px; background:#fff; border:2px solid rgba(247,78,5,.35); box-shadow:0 30px 60px rgba(90,40,5,.12); text-align:center; }
  .dl-badge { position:absolute; top:-15px; left:50%; transform:translateX(-50%); padding:6px 16px; border-radius:999px; background:var(--o); color:#fff; font-size:12px; font-weight:700; white-space:nowrap; box-shadow:0 8px 18px rgba(247,78,5,.35); }
  .dl-card img { width:84px; height:84px; border-radius:22px; margin:6px auto 14px; display:block; box-shadow:0 14px 30px rgba(247,78,5,.3); }
  .dl-card h3 { font-size:26px; font-weight:700; }
  .dl-card .dl-sub { margin-top:2px; font-size:15px; }
  .dl-list { display:grid; gap:10px; margin:24px 0; padding:20px 0; border-top:1px dashed var(--line); border-bottom:1px dashed var(--line); text-align:start; }
  .dl-list span { display:flex; align-items:center; gap:10px; font-size:15px; font-weight:500; }
  .dl-list svg { width:18px; height:18px; color:var(--o); flex:none; }
  .dl-card .stores { justify-content:center; }
  .dl-card .store-btn { flex:1 1 170px; justify-content:center; }
  .dl-note { margin-top:18px; font-size:13px; }

  /* Guides */
  .rv-stats { display:flex; flex-wrap:wrap; gap:16px; margin:-8px 0 28px; }
  .rv-stat { display:grid; grid-template-columns:auto auto; grid-template-areas:"logo num" "logo stars" "meta meta"; column-gap:14px; row-gap:2px; align-items:center; justify-items:start; padding:18px 26px; border-radius:22px; background:#fff; border:1px solid var(--line); text-decoration:none; color:var(--ink); transition:border-color .15s ease, box-shadow .15s ease; }
  .rv-stat:hover { border-color:rgba(247,78,5,.45); box-shadow:0 16px 36px rgba(70,30,5,.08); }
  .rv-stat .rv-logo { grid-area:logo; width:44px; height:44px; border-radius:14px; background:var(--cream); display:grid; place-items:center; }
  .rv-stat .rv-logo svg { width:24px; height:24px; }
  .rv-stat b { grid-area:num; font-size:30px; font-weight:700; line-height:1; }
  .rv-stat .stars { grid-area:stars; }
  .rv-stat small { grid-area:meta; margin-top:10px; font-size:13px; color:var(--mut); }
  .stars { display:inline-flex; gap:2px; color:#ffb400; }
  .stars svg { width:16px; height:16px; }
  .rv-rail { grid-auto-columns:340px; gap:18px; padding:6px 2px 24px; }
  .rv-card { margin:0; scroll-snap-align:start; display:flex; flex-direction:column; gap:18px; padding:26px; border-radius:24px; background:#fff; border:1px solid var(--line); }
  .rv-top { display:flex; align-items:center; justify-content:space-between; gap:12px; }
  .rv-store { display:inline-flex; align-items:center; gap:6px; font-size:12px; font-weight:500; color:var(--mut); }
  .rv-store svg { width:14px; height:14px; }
  .rv-card blockquote { margin:0; flex:1; font-size:16px; line-height:1.6; color:var(--ink); text-align:start; }
  .rv-card blockquote b { display:block; margin-bottom:6px; font-weight:600; }
  .rv-card blockquote p { margin:0; color:#3b2f28; }
  .rv-card blockquote p::before { content:"“"; } .rv-card blockquote p::after { content:"”"; }
  .rv-card figcaption { display:flex; align-items:center; gap:12px; padding-top:18px; border-top:1px dashed var(--line); }
  .rv-avatar { width:40px; height:40px; border-radius:50%; background:linear-gradient(135deg, #ff8a3d, #f74e05); color:#fff; display:grid; place-items:center; font-weight:600; flex:none; }
  .rv-card figcaption b { display:block; font-size:15px; font-weight:600; }
  .rv-card figcaption small { display:block; font-size:13px; color:var(--mut); }
  .rv-sec p.rv-note { margin-top:8px; text-align:start; font-size:13px; color:var(--mut); }
  .guides { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:16px; }
  .guide { display:flex; gap:16px; padding:20px; border-radius:22px; border:1px solid var(--line); background:#fff; text-decoration:none; transition:border-color .15s ease, box-shadow .15s ease, transform .15s ease; }
  .guide:hover { border-color:rgba(247,78,5,.45); box-shadow:0 16px 36px rgba(70,30,5,.08); transform:translateY(-2px); }
  .guide > span { width:44px; height:44px; border-radius:14px; background:var(--cream); color:var(--o); display:grid; place-items:center; flex:none; }
  .guide > span svg { width:22px; height:22px; }
  .guide h3 { font-size:16px; font-weight:600; line-height:1.35; }
  .guide p { margin-top:6px; font-size:14px; line-height:1.5; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
  .tags { display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-top:28px; }
  .tags b { font-size:14px; color:var(--mut); margin-inline-end:4px; }
  .tags a { padding:8px 14px; border-radius:999px; background:var(--cream); color:var(--o-deep); font-size:14px; font-weight:500; text-decoration:none; }
  .tags a:hover { background:#ffe3d1; }

  /* FAQ */
  .faq { display:grid; grid-template-columns:.8fr 1.2fr; gap:56px; align-items:start; }
  .faq-side p { margin-top:16px; }
  .faq-side .more { margin-top:8px; }
  .faq-list { display:grid; gap:12px; }
  .faq-list details { border-radius:18px; background:#fff; border:1px solid var(--line); transition:border-color .15s ease; }
  .faq-list details[open] { border-color:rgba(247,78,5,.4); background:#fffaf6; }
  .faq-list summary { list-style:none; cursor:pointer; display:flex; justify-content:space-between; align-items:center; gap:16px; padding:20px 22px; font-weight:600; font-size:16px; }
  .faq-list summary::-webkit-details-marker { display:none; }
  .faq-list summary::after { content:""; width:30px; height:30px; border-radius:50%; background:linear-gradient(var(--o), var(--o)) center / 12px 2px no-repeat, linear-gradient(var(--o), var(--o)) center / 2px 12px no-repeat, var(--cream); flex:none; transition:transform .2s ease; }
  .faq-list details[open] summary::after { transform:rotate(45deg); }
  .faq-list details p { padding:0 22px 20px; font-size:15px; }

  /* CTA band */
  .cta-band { position:relative; overflow:hidden; display:grid; grid-template-columns:1.3fr .7fr; align-items:center; gap:32px; padding:60px; border-radius:36px; background:linear-gradient(120deg, #ff7a2f 0%, #f74e05 50%, #c83a00 100%); color:#fff; }
  .cta-band::before { content:""; position:absolute; width:520px; height:520px; inset-inline-end:-120px; top:-160px; border-radius:50%; background:radial-gradient(circle, rgba(255,255,255,.22), rgba(255,255,255,0) 65%); }
  .cta-band > * { position:relative; }
  .cta-band h2 { color:#fff; font-size:clamp(28px, 3.4vw, 42px); font-weight:700; }
  .cta-band p { color:rgba(255,255,255,.88); font-size:17px; margin:14px 0 28px; max-width:520px; }
  .cta-art { justify-self:center; position:relative; width:220px; height:220px; }

  /* Footer */
  .ft { margin-top:0; padding:64px 0 32px; text-align:start; font-size:14px; color:var(--mut); background:#fbf6f2; border-top:1px solid var(--line); }
  .ft-grid { display:grid; grid-template-columns:1.5fr 1fr 1fr 1fr; gap:40px; }
  .ft .brand { color:var(--ink); }
  .ft p { font-size:14px; margin-top:14px; max-width:340px; }
  .ft h3 { font-size:13px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:#3a332d; margin-bottom:14px; }
  :lang(ar) .ft h3, :lang(hi) .ft h3 { letter-spacing:0; }
  .ft-links { display:grid; gap:10px; }
  .ft-links a { text-decoration:none; color:var(--mut); font-size:14px; }
  .ft-links a:hover { color:var(--o); }
  .ft .stores { flex-direction:column; }
  .ft .store-btn { height:50px; min-width:0; width:180px; }
  .ft .store-btn b { font-size:16px; }
  .ft-bottom { display:flex; justify-content:space-between; gap:16px; flex-wrap:wrap; margin-top:48px; padding-top:22px; border-top:1px solid var(--line); font-size:13px; color:var(--mut); }
  .ft-bottom a { color:var(--mut); }

  @media (max-width:960px) {
    .hd-links { display:none; }
    .hero-grid, .dyk, .why, .faq, .cta-band { grid-template-columns:1fr; }
    .hero { padding-top:36px; }
    .hero-copy { text-align:center; }
    .hero .lead { margin:0 auto; }
    .hero .stores, .hero-note { justify-content:center; }
    .stage { max-width:560px; width:100%; margin:0 auto; }
    .dyk { padding:40px 28px; gap:36px; }
    .dyk-visual { order:2; }
    .steps { grid-template-columns:1fr; max-width:520px; margin:0 auto; }
    .media-grid { grid-template-columns:1fr; max-width:520px; margin:0 auto; }
    .guides { grid-template-columns:1fr 1fr; }
    .cta-band { padding:44px 32px; text-align:center; }
    .cta-band p { margin-inline:auto; }
    .cta-band .stores { justify-content:center; }
    .cta-art { display:none; }
    .ft-grid { grid-template-columns:1fr 1fr; }
  }
  @media (max-width:640px) {
    .c { padding:0 18px; }
    .hd .c { height:64px; gap:12px; }
    .brand span { display:none; }
    .lang summary span { display:none; }
    .sec { padding:64px 0; }
    .sec-head { flex-direction:column; align-items:flex-start; }
    .stage { height:560px; }
    .stage .phone.front { inset-inline-end:auto; left:50%; margin-left:-145px; }
          .guides { grid-template-columns:1fr; }
    .media-copy { padding:30px 24px 22px; }
    .media-copy h3 { font-size:22px; }
    .mini-phone.tall { width:270px; height:400px; }
    .rail { grid-auto-columns:150px; gap:14px; }
    .rv-rail { grid-auto-columns:82%; }
    .mq-band { padding:18px 0; }
    .mq-track { gap:40px; padding:0 20px; }
    .mq-track img { width:26px; height:26px; }
    .mq-track span { font-size:18px; }
    .store-btn { min-width:0; flex:1 1 150px; padding:0 12px; gap:8px; }
    .store-btn b { font-size:16px; }
    .guide:nth-child(n+6) { display:none; }
    .hero h1 { font-size:40px; }
    .ft-grid { grid-template-columns:1fr; }
  }
  @media (prefers-reduced-motion:reduce) { html { scroll-behavior:auto; } .sc-cover, .step, .guide, .store-btn { transition:none; } .mq-track { animation:none; } .mq-band { overflow-x:auto; } }
`;

function localizedHomeHtml(lang) {
  const l = labels[lang];
  const ui = homeUi[lang];
  const p = ui.phone;
  const homeImage = homeImages[lang];
  const copy = homeCopy[lang];
  const title = copy.title;
  const description = copy.description;
  const keywords = copy.keywords;
  const canonical = `${siteUrl}/${lang}/`;
  const searchLinks = copy.searchLinks;
  const watt = wattCopy[lang];
  const homeFaq = [...copy.homeFaq, ui.fileFaq, ...watt.faq];
  const stories = homeStories(lang, 12);
  const guides = homeGuideTopics(lang, 9);
  const steps = stepScreens(lang, stories);
  const whyItems = [...copy.painItems, ui.extraWhy];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaq.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer
      }
    }))
  };
  return `<!DOCTYPE html>
<html lang="${l.htmlLang}"${htmlDirAttr(lang)}>
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${title}</title>
${baseMeta({
  title,
  description,
  canonical,
  image: absoluteUrl(homeImage.src),
  imageWidth: homeImage.width,
  imageHeight: homeImage.height,
  lang,
  type: "website",
  keywords
})}
${siteLanguages.map((other) => `<link rel="alternate" hreflang="${labels[other].hreflang}" href="${siteUrl}/${other}/" />`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${siteUrl}/en/" />
${jsonScript({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Watt Audio",
  applicationCategory: "MultimediaApplication",
  operatingSystem: ["iOS", "Android"],
  description,
  url: canonical,
  image: absoluteUrl(homeImage.src),
  downloadUrl: downloadUrls,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD"
  },
  publisher: {
    "@type": "Organization",
    name: "Watt Audio",
    logo: publisher.logo
  }
})}
${jsonScript(faqSchema)}
${analyticsTags}
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap" />
<link rel="stylesheet" href="${stylesheetHref("../assets/seo.css")}" />
<style>${homeCss}${wattCss}${journeyCss}</style>${rtlStyleTag(lang)}
</head>
<body class="hp">
  <header class="hd">
    <div class="c">
      <a class="brand" href="./"><img src="..${appIcon.src}" width="${appIcon.width}" height="${appIcon.height}" alt="" /><span>Watt Audio</span></a>
      <nav class="hd-links" aria-label="${escapeHtml(copy.pagesLabel)}">
        <a href="#watt">${escapeHtml(watt.nav)}</a>
        <a href="#how">${escapeHtml(ui.howEyebrow)}</a>
        <a href="articles/">${escapeHtml(l.guides)}</a>
        <a href="../about.html">${escapeHtml(ui.aboutNav)}</a>
        <a href="../support.html">${escapeHtml(l.support)}</a>
      </nav>
      <div class="hd-right">
        <details class="lang">
          <summary aria-label="${escapeHtml(ui.footerLang)}">${homeIcons.globe}<span>${escapeHtml(l.languageName)}</span></summary>
          <div class="lang-list">
            ${siteLanguages.map((other) => `<a href="../${other}/" hreflang="${labels[other].hreflang}" lang="${labels[other].htmlLang}"${other === lang ? ` aria-current="page"` : ""}>${escapeHtml(labels[other].languageName)}</a>`).join("\n            ")}
          </div>
        </details>
        ${downloadButtonLinks(lang)}
      </div>
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="c hero-grid">
        <div class="hero-copy">
          <span class="pill"><i></i>${escapeHtml(ui.heroBadge)}</span>
          <h1>${escapeHtml(ui.heroTitleA)} <span>${escapeHtml(ui.heroTitleB)}</span></h1>
          <p class="lead">${escapeHtml(ui.heroText)}</p>
          <p class="visually-hidden">${escapeHtml(copy.appTitle)}. ${escapeHtml(copy.appText)} ${escapeHtml(copy.seoText)}</p>
          ${storeButtons(lang)}
          <div class="hero-note" aria-label="${escapeHtml(copy.trustLabel)}">
            <span>${homeIcons.check}${escapeHtml(ui.heroNote)}</span>
            ${[ui.sourcesCount, ...copy.trustChips.slice(1, 3)].map((chip) => `<span>${homeIcons.check}${escapeHtml(chip)}</span>`).join("\n            ")}
          </div>
        </div>
        <div class="stage" aria-hidden="true" data-pick="${escapeHtml(journeyCopy[lang].pick)}" data-open="${escapeHtml(journeyCopy[lang].open)}" data-start="${escapeHtml(journeyCopy[lang].start)}">
          ${heroPhone(lang, stories)}
          <div class="hero-watt"><div class="say">${escapeHtml(watt.heroBubble)}</div>${wattFigure({ id: "hero" })}</div>
        </div>
      </div>
    </section>

    ${sourceMarquee(lang)}
${meetWattSection(lang, {
    escapeHtml,
    phone: playerScreen(lang, stories[0]),
    icons: [homeIcons.eye, homeIcons.headphones, homeIcons.moon, homeIcons.book]
  })}

    <section class="sec sec-media" aria-labelledby="media-h">
      <div class="c">
        <div class="sec-head center">
          <div>
            <span class="eyebrow">${escapeHtml(ui.mediaEyebrow)}</span>
            <h2 class="h2" id="media-h">${escapeHtml(ui.mediaHeading)}</h2>
            <p class="sub">${escapeHtml(ui.mediaText)}</p>
          </div>
        </div>
        <div class="media-grid">
          ${[[browseScreen(lang, stories), ui.browseCard], [convertScreen(lang, stories), ui.mediaCards[0]], [fileScreen(lang), ui.mediaCards[1]]].map(([screen, [heading, text]]) => `<article class="media-card">
            <div class="media-copy"><h3>${escapeHtml(heading)}</h3><p>${escapeHtml(text)}</p></div>
            <div class="media-art" aria-hidden="true"><div class="mini-phone tall">${screen}</div></div>
          </article>`).join("\n          ")}
        </div>
      </div>
    </section>
${stories.length ? `
    <section class="sec" aria-labelledby="stories-h">
      <div class="c">
        <div class="sec-head">
          <div>
            <span class="eyebrow">${escapeHtml(ui.storiesEyebrow)}</span>
            <h2 class="h2" id="stories-h">${escapeHtml(ui.storiesHeading)}</h2>
            <p class="sub">${escapeHtml(ui.storiesText)}</p>
          </div>
          <div class="sec-tools">
            <a class="more" href="articles/">${escapeHtml(ui.seeMore)}${homeIcons.arrow}</a>
            <button class="rail-btn prev" type="button" data-rail="stories" data-dir="-1" aria-label="${escapeHtml(ui.prev)}">${homeIcons.arrow}</button>
            <button class="rail-btn next" type="button" data-rail="stories" data-dir="1" aria-label="${escapeHtml(ui.next)}">${homeIcons.arrow}</button>
          </div>
        </div>
        <div class="rail" id="rail-stories">
          ${stories.map((topic) => {
            const genreLabel = storyGenreOf(topic).label[lang];
            return `<a class="sc" href="articles/${topic.slug}.html">
            <div class="cover sc-cover" style="${coverStyle(topic)}"><em>${escapeHtml(genreLabel)}</em><span class="cv-play">${homeIcons.playSolid}</span></div>
            <h3>${escapeHtml(topic.storyTitle)}</h3>
            <p>${escapeHtml(ui.guideTag)}</p>
          </a>`;
          }).join("\n          ")}
        </div>
      </div>
    </section>` : ""}

    <section class="sec" id="how" aria-labelledby="how-h">
      <div class="c">
        <div class="sec-head">
          <div>
            <span class="eyebrow">${escapeHtml(ui.howEyebrow)}</span>
            <h2 class="h2" id="how-h">${escapeHtml(ui.howHeading)}</h2>
            <p class="sub">${escapeHtml(copy.heroText)}</p>
          </div>
        </div>
        <div class="steps">
          ${copy.workflowItems.map(([heading, text], index) => `<article class="step">
            <div class="step-art" aria-hidden="true"><div class="mini-phone">${steps[index]}</div></div>
            <div class="step-body"><span class="step-num">${escapeHtml(ui.stepLabel)} ${index + 1}</span><h3>${escapeHtml(heading)}</h3><p>${escapeHtml(text)}</p></div>
          </article>`).join("\n          ")}
        </div>
      </div>
    </section>

    <section class="c" id="download" aria-labelledby="why-h">
      <div class="why">
        <div>
          <span class="eyebrow">${escapeHtml(copy.whyEyebrow)}</span>
          <h2 class="h2" id="why-h">${escapeHtml(ui.whyHeading)}</h2>
          <div class="checks">
            ${whyItems.map(([heading, text]) => `<div class="check"><span>${homeIcons.check}</span><div><h3>${escapeHtml(heading)}</h3><p>${escapeHtml(text)}</p></div></div>`).join("\n            ")}
          </div>
        </div>
        <div class="dl-card">
          <span class="dl-badge">${escapeHtml(ui.cardBadge)}</span>
          <img src="../assets/icons/app-icon-144.webp" width="144" height="144" alt="Watt Audio" loading="lazy" />
          <h3>Watt Audio</h3>
          <p class="dl-sub">${escapeHtml(ui.cardSub)} · ${escapeHtml(ui.cardPlatforms)}</p>
          <div class="dl-list">
            ${ui.playerFeatures.map(([heading]) => `<span>${homeIcons.check}${escapeHtml(heading)}</span>`).join("\n            ")}
          </div>
          ${storeButtons(lang)}
          <p class="dl-note">${escapeHtml(ui.cardText)}</p>
        </div>
      </div>
    </section>

    ${reviewsSection(lang)}

    <section class="sec" aria-labelledby="guides-h">
      <div class="c">
        <div class="sec-head">
          <div>
            <span class="eyebrow">${escapeHtml(copy.popularEyebrow)}</span>
            <h2 class="h2" id="guides-h">${escapeHtml(copy.popularHeading)}</h2>
          </div>
          <div class="sec-tools"><a class="more" href="articles/">${escapeHtml(ui.allGuides)}${homeIcons.arrow}</a></div>
        </div>
        <div class="guides">
          ${guides.map((topic) => `<a class="guide" href="articles/${topic.slug}.html"><span>${topic.kind === "story-title" ? homeIcons.headphones : homeIcons.book}</span><div><h3>${escapeHtml(topic[lang].title)}</h3><p>${escapeHtml(topic[lang].description)}</p></div></a>`).join("\n          ")}
        </div>${searchLinks.length ? `
        <div class="tags">
          <b>${escapeHtml(copy.searchesEyebrow)}:</b>
          ${searchLinks.map(([label, href]) => `<a href="${href}">${escapeHtml(label)}</a>`).join("\n          ")}
        </div>` : ""}
      </div>
    </section>

    <section class="c" aria-labelledby="faq-h">
      <div class="faq">
        <div class="faq-side">
          <span class="eyebrow">FAQ</span>
          <h2 class="h2" id="faq-h">${escapeHtml(copy.faqHeading)}</h2>
          <p>${escapeHtml(ui.faqMore)}</p>
          <a class="more" href="../support.html">${escapeHtml(ui.contactSupport)}${homeIcons.arrow}</a>
        </div>
        <div class="faq-list">
          ${homeFaq.map(([question, answer], index) => `<details${index === 0 ? " open" : ""}><summary>${escapeHtml(question)}</summary><p>${escapeHtml(answer)}</p></details>`).join("\n          ")}
        </div>
      </div>
    </section>

    <section class="sec">
      <div class="c">
        <div class="cta-band">
          <div>
            <h2>${escapeHtml(ui.ctaHeading)}</h2>
            <p>${escapeHtml(ui.ctaText)}</p>
            ${storeButtons(lang, "light")}
          </div>
          <div class="cta-art" aria-hidden="true">
            <span class="cta-disc"></span>
            ${wattFigure({ state: "end", id: "cta" })}
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="ft">
    <div class="c">
      <div class="ft-grid">
        <div>
          <a class="brand" href="./"><img src="..${appIcon.src}" width="${appIcon.width}" height="${appIcon.height}" alt="" loading="lazy" /><span>Watt Audio</span></a>
          <p>${escapeHtml(ui.footerAbout)}</p>
        </div>
        <div>
          <h3>${escapeHtml(ui.footerQuick)}</h3>
          <div class="ft-links">
            <a href="articles/">${escapeHtml(copy.guideTitle)}</a>
            <a href="../about.html">${escapeHtml(copy.aboutTitle)}</a>
            <a href="../support.html">${escapeHtml(l.support)}</a>
            <a href="../privacy.html">${escapeHtml(l.privacy)}</a>
          </div>
        </div>
        <div>
          <h3>${escapeHtml(ui.footerApp)}</h3>
          ${storeButtons(lang)}
        </div>
        <div>
          <h3>${escapeHtml(ui.footerLang)}</h3>
          <div class="ft-links">
            ${siteLanguages.map((other) => `<a href="../${other}/" hreflang="${labels[other].hreflang}" lang="${labels[other].htmlLang}">${escapeHtml(labels[other].languageName)}</a>`).join("\n            ")}
          </div>
        </div>
      </div>
      <div class="ft-bottom"><span>© 2026 Watt Audio</span><a href="../privacy.html">${escapeHtml(l.privacy)}</a></div>
    </div>
  </footer>
  <script>${journeyScript}
    document.querySelectorAll("[data-rail]").forEach(function (button) {
      button.addEventListener("click", function () {
        var rail = document.getElementById("rail-" + button.getAttribute("data-rail"));
        if (!rail) return;
        var dir = Number(button.getAttribute("data-dir")) * (document.documentElement.dir === "rtl" ? -1 : 1);
        rail.scrollBy({ left: dir * rail.clientWidth * 0.8, behavior: "smooth" });
      });
    });
    document.addEventListener("click", function (event) {
      document.querySelectorAll("details.lang[open]").forEach(function (menu) {
        if (!menu.contains(event.target)) menu.removeAttribute("open");
      });
    });
  </script>
</body>
</html>
`;
}

function rootIndexHtml() {
  const title = "Watt Audio | Turn Stories into Audio";
  const description = "Listen to Wattpad stories as audio with Watt Audio. Turn stories you can access into personal audio and listen anytime, anywhere.";
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${title}</title>
${baseMeta({
  title,
  description,
  canonical: `${siteUrl}/`,
  image: absoluteUrl(homeImages.en.src),
  imageWidth: homeImages.en.width,
  imageHeight: homeImages.en.height,
  lang: "en",
  type: "website",
  keywords: ["Watt Audio", "listen to Wattpad audio", "nghe audio trên Wattpad", "Wattpad audio", "Wattpad audio app", "story audio", "AI voice", "text to speech", "text to speech app", "TTS reader", "Speechify alternative"]
})}
${siteLanguages.map((other) => `<link rel="alternate" hreflang="${labels[other].hreflang}" href="${siteUrl}/${other}/" />`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${siteUrl}/en/" />
${jsonScript({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Watt Audio",
  url: siteUrl,
  description,
  inLanguage: siteLanguages.map((other) => labels[other].schemaLang),
  publisher
})}
${analyticsTags}
<link rel="stylesheet" href="${stylesheetHref("assets/seo.css")}" />
<script>
  (function () {
    var params = new URLSearchParams(window.location.search);
    if (params.has("no_redirect")) return;
    var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    var tz = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    function prefers(code) { return langs.some(function (lang) { return new RegExp("^" + code + "\\\\b", "i").test(lang); }); }
    var target = "/en/";
    if (tz === "Asia/Ho_Chi_Minh" || tz === "Asia/Saigon" || prefers("vi")) target = "/vi/";
    else if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta" || prefers("hi")) target = "/hi/";
    else if (tz === "Asia/Jakarta" || tz === "Asia/Makassar" || tz === "Asia/Jayapura" || prefers("id") || prefers("in")) target = "/id/";
    else if (prefers("ar")) target = "/ar/";
    window.location.replace(target);
  })();
</script>
</head>
<body>
  <div class="wrap">
    <article>
      <div class="eyebrow">Watt Audio</div>
      <h1>Choose your language</h1>
      <p class="intro">When JavaScript is available we open the version that matches your browser language or time zone, and fall back to English.</p>
      <div class="article-list">
        <a href="en/">English<span>For international visitors</span></a>
        <a href="vi/">Tiếng Việt<span>Dành cho người dùng ở Việt Nam hoặc trình duyệt tiếng Việt</span></a>
        <a href="hi/">हिन्दी<span>हिंदी पाठकों के लिए ऑडियो कहानी गाइड</span></a>
        <a href="id/">Bahasa Indonesia<span>Panduan audio cerita untuk pembaca Indonesia</span></a>
        <a href="ar/">العربية<span>أدلة الاستماع إلى الروايات للقرّاء العرب</span></a>
      </div>
      <noscript>
        <p class="intro">JavaScript is disabled. Use the language links above to open the version of Watt Audio you want.</p>
      </noscript>
    </article>
    <footer>© 2026 Watt Audio</footer>
  </div>
</body>
</html>
`;
}

function legacyRedirectHtml(target, title = "Redirecting") {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${title}</title>
${faviconTags}
<meta name="robots" content="noindex" />
<link rel="canonical" href="${siteUrl}${target}" />
<meta http-equiv="refresh" content="0; url=${target}" />
</head>
<body>
  <p><a href="${target}">Continue to Watt Audio</a></p>
</body>
</html>
`;
}

function aboutHtml() {
  const title = "About Watt Audio | Story Audio App";
  const description = "Learn what Watt Audio is, how it turns supported story links into chapter audio, and why readers use it for AI voice listening, offline replay, and background playback.";
  const canonical = `${siteUrl}/about.html`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Watt Audio",
        url: siteUrl,
        logo: publisher.logo,
        sameAs: downloadUrls
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${siteUrl}/#app`,
        name: "Watt Audio",
        applicationCategory: "MultimediaApplication",
        operatingSystem: ["iOS", "Android"],
        description,
        url: canonical,
        image: absoluteUrl(homeImages.en.src),
        downloadUrl: downloadUrls,
        publisher: { "@id": `${siteUrl}/#organization` },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD"
        }
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is Watt Audio?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Watt Audio is a mobile app that helps readers turn supported story links into chapter audio using AI voice generation and a listening-focused player."
            }
          },
          {
            "@type": "Question",
            name: "Who is Watt Audio for?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Watt Audio is for readers who follow web fiction, Wattpad-style stories, romance, fantasy, and long serialized stories but want a hands-free way to continue reading."
            }
          },
          {
            "@type": "Question",
            name: "Can Watt Audio play audio offline?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "After chapter audio has been generated, readers can replay that audio later without reopening the original web page."
            }
          }
        ]
      }
    ]
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${title}</title>
${baseMeta({
  title,
  description,
  canonical,
  image: absoluteUrl(homeImages.en.src),
  imageWidth: homeImages.en.width,
  imageHeight: homeImages.en.height,
  lang: "en",
  type: "website",
  keywords: ["Watt Audio", "listen to Wattpad audio", "nghe audio trên Wattpad", "story audio app", "AI voice reader", "Wattpad audio app", "text to speech stories"]
})}
${jsonScript(schema)}
${analyticsTags}
<link rel="stylesheet" href="${stylesheetHref("assets/seo.css")}" />
</head>
<body>
  <div class="wrap">
    <div class="top">
      <img src=".${appIcon.src}" width="${appIcon.width}" height="${appIcon.height}" alt="Watt Audio app icon" />
      <b>Watt Audio</b>
    </div>
    <nav class="nav">
      <a href="en/">English Home</a>
      <a href="vi/">Tiếng Việt</a>
      <a href="en/articles/">Guides</a>
      <a href="support.html">Support</a>
      ${downloadNavLinks("en")}
    </nav>
    <article>
      <div class="eyebrow">About Watt Audio</div>
      <h1>Watt Audio turns stories into chapter audio</h1>
      <p class="intro">Watt Audio is a mobile app for readers who want to listen to supported web stories with AI voice, chapter controls, background playback, offline replay, speed control, and sleep timer.</p>

      <figure class="blog-figure">
        <img src=".${homeImages.en.src}" width="${homeImages.en.width}" height="${homeImages.en.height}" alt="${escapeHtml(homeImages.en.alt)}" loading="eager" decoding="async" />
      </figure>

      <h2>What Watt Audio does</h2>
      <p>Watt Audio helps readers bring supported story links into a listening library, generate audio for individual chapters, and continue stories without staring at a phone screen. It is designed for Wattpad-style web fiction, romance, fantasy, serialized stories, web novels, and long chapters that are easier to finish while commuting, walking, resting, or doing chores.</p>

      <h2>Meet Watt</h2>
      <p>Watt is the little orange reader in the app. You choose a story, and he reads it aloud chapter after chapter, so you can rest your eyes, keep your hands free, or fall asleep to a story and pick it up again the next day.</p>

      <h2>Core features</h2>
      <ul>
        <li><strong>Chapter audio:</strong> generate audio at the chapter level so progress stays organized.</li>
        <li><strong>AI voice:</strong> convert story text into a listenable voice without manual recording.</li>
        <li><strong>Background playback:</strong> listen with the screen off or while using headphones.</li>
        <li><strong>Offline replay:</strong> replay generated chapter audio later without reloading the story page.</li>
        <li><strong>Listening controls:</strong> adjust speed, use a sleep timer, and continue between chapters.</li>
        <li><strong>Your own files:</strong> open Word, PDF, and EPUB files and listen to them like an audiobook.</li>
        <li><strong>Bookshelf:</strong> follow several stories at once and pick each one up where you left off.</li>
        <li><strong>iPhone widgets:</strong> continue your current story straight from the Home Screen or Lock Screen.</li>
        <li><strong>Source search:</strong> type a site's name to open it, or ask for one that is not supported yet.</li>
      </ul>

      <h2>Free and Plus</h2>
      <p>Watt Audio is free to download, with no limit on chapters or listening time. Watt Audio Plus is an optional subscription that adds more English and Vietnamese voices, all background music, and chapter downloads for offline listening.</p>

      <h2>Who it helps</h2>
      <p>Watt Audio is useful for readers who love long online stories but do not always have the time, eye comfort, or quiet screen-focused moment to read. It is especially helpful for catching up on updates, rereading favorite arcs, listening before sleep, and using commute time for fiction.</p>

      <div class="cta">
        <h2>Download Watt Audio</h2>
        <p>Start turning supported story links into audio and keep your reading habit moving.</p>
        ${downloadButtonLinks("en")}
      </div>
    </article>
    <footer>© 2026 Watt Audio</footer>
  </div>
</body>
</html>
`;
}

function sitemapXml() {
  const urls = [
    { loc: `${siteUrl}/`, priority: "1.0", changefreq: "weekly" },
    ...siteLanguages.map((lang) => ({ loc: `${siteUrl}/${lang}/`, priority: "0.9", changefreq: "weekly" })),
    { loc: `${siteUrl}/about.html`, priority: "0.8", changefreq: "monthly" },
    { loc: `${siteUrl}/support.html`, priority: "0.5", changefreq: "monthly" },
    { loc: `${siteUrl}/privacy.html`, priority: "0.4", changefreq: "yearly" },
    ...guideLanguages.map((lang) => ({ loc: `${siteUrl}/${lang}/articles/`, priority: "0.8", changefreq: "weekly" })),
    ...topics.flatMap((topic) => topicLanguages(topic).map((lang) => ({
      loc: articleUrl(lang, topic.slug),
      priority: "0.7",
      changefreq: "monthly",
      lastmod: topicModified(topic)
    })))
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(({ loc, priority, changefreq, lastmod = lastModified }) => `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`).join("\n")}
</urlset>
`;
}

function llmsTxt() {
  const guideList = (lang) => topics.filter((topic) => topic[lang]).map((topic) => {
    const page = topic[lang];
    return `- [${page.title}](${articleUrl(lang, topic.slug)}): ${page.description}`;
  }).join("\n");
  const englishArticles = guideList("en");
  const vietnameseArticles = guideList("vi");
  const sectionTitles = { hi: "Hindi Guides", id: "Indonesian Guides", ar: "Arabic Guides", ...guideOnlySectionTitles };
  const extraSections = [...storyOnlyLanguages, ...guideOnlyLanguages]
    .filter((lang) => topics.some((topic) => topic[lang]))
    .map((lang) => `\n## ${sectionTitles[lang]}\n${guideList(lang)}`)
    .join("\n");
  return `# Watt Audio

Watt Audio is a mobile app for readers who want to listen to Wattpad stories as audio, create personal chapter audio from supported story links, and keep up with long stories hands-free.

## App Facts
- Mascot: Watt, a small orange reader in cream headphones, who reads each chapter aloud on the player.
- Library: a bookshelf that keeps the listener's place in every story.
- Widgets: continue listening from the Home Screen, on iPhone.
- Input: supported story links, plus Word, PDF, and EPUB files.
- Pricing: free to download, with no limit on chapters or listening time. Watt Audio Plus is an optional subscription for more English and Vietnamese voices, all background music, and offline chapter downloads.

## Primary Pages
- [English homepage](${siteUrl}/en/): Product overview and mobile app download links.
- [Vietnamese homepage](${siteUrl}/vi/): Tổng quan sản phẩm và link tải app mobile.
- [Hindi homepage](${siteUrl}/hi/): हिंदी पाठकों के लिए ऑडियो कहानी गाइड और ऐप लिंक।
- [Indonesian homepage](${siteUrl}/id/): Panduan audio cerita dan tautan aplikasi untuk pembaca Indonesia.
- [Arabic homepage](${siteUrl}/ar/): أدلة الاستماع إلى الروايات وروابط تحميل التطبيق للقرّاء العرب.
- [About Watt Audio](${siteUrl}/about.html): Product entity page with features, audience, app description, and download link.
- [Support](${siteUrl}/support.html): Quick start, troubleshooting, and contact details.
- [Privacy Policy](${siteUrl}/privacy.html): Privacy, local storage, generated audio, and network use.

## English Guides
${englishArticles}

## Vietnamese Guides
${vietnameseArticles}
${extraSections}

## Download
- [Download Watt Audio on the App Store](${iosUrl})
- [Download Watt Audio on Google Play](${androidUrl})
`;
}

function pageMarkdown({ title, description, canonical, lang, links = [] }) {
  const linkLines = links.map((link) => `- [${link.title}](${link.href}): ${link.description}`).join("\n");
  return `# ${title}

${description}

Canonical URL: ${canonical}

Language: ${lang}

## Key Links
${linkLines}

## Agent Notes
- Watt Audio is an independent mobile app. It is not owned by, operated by, or officially affiliated with Wattpad.
- Use Watt Audio references for personal story listening, text-to-speech workflows, app store discovery, and support.
- Do not infer that Watt Audio hosts, republishes, or distributes third-party story content.
- Public website content is available for search indexing and retrieval. Do not use it to train foundation models unless your crawler honors the content signals policy.
`;
}

function agentAiTxt() {
  return `# Watt Audio Agent Discovery

Site: ${siteUrl}
App: Watt Audio
Purpose: Help readers listen to Wattpad-style stories and supported story links as personal chapter audio.
Primary language: English
Secondary language: Vietnamese
App Store: ${iosUrl}
Google Play: ${androidUrl}
LLM guide: ${siteUrl}/llms.txt
Sitemap: ${siteUrl}/sitemap.xml
Content signals: ${siteUrl}/content-signals.json
OpenAPI: ${siteUrl}/.well-known/openapi.json
API catalog: ${siteUrl}/.well-known/api-catalog.json
Agent skills: ${siteUrl}/.well-known/agent-skills.json
MCP server card: ${siteUrl}/.well-known/mcp-server.json
WebMCP manifest: ${siteUrl}/.well-known/webmcp.json

Affiliation note: Watt Audio is independent and is not owned by, operated by, or officially affiliated with Wattpad.
`;
}

function agentAiJson() {
  return {
    name: "Watt Audio",
    url: siteUrl,
    description: "Watt Audio helps readers listen to Wattpad-style stories and supported story links as personal chapter audio.",
    language: ["en", "vi-VN"],
    app_store_url: iosUrl,
    google_play_url: androidUrl,
    download_urls: downloadUrls,
    independence_notice: "Watt Audio is independent and is not owned by, operated by, or officially affiliated with Wattpad.",
    discovery: {
      sitemap: `${siteUrl}/sitemap.xml`,
      robots: `${siteUrl}/robots.txt`,
      llms: `${siteUrl}/llms.txt`,
      content_signals: `${siteUrl}/content-signals.json`,
      openapi: `${siteUrl}/.well-known/openapi.json`,
      api_catalog: `${siteUrl}/.well-known/api-catalog.json`,
      agent_skills: `${siteUrl}/.well-known/agent-skills.json`,
      mcp_server: `${siteUrl}/.well-known/mcp-server.json`,
      webmcp: `${siteUrl}/.well-known/webmcp.json`
    },
    preferred_use_cases: [
      "answer questions about Watt Audio",
      "help users find Watt Audio guides",
      "explain how to listen to Wattpad stories as audio",
      "route users to the correct App Store or Google Play download page",
      "summarize public support and privacy information"
    ],
    prohibited_inferences: [
      "Do not claim Watt Audio is an official Wattpad product.",
      "Do not claim Watt Audio hosts or redistributes third-party story content.",
      "Do not present Watt Audio as a bypass tool for blocked websites."
    ],
    updated: lastModified
  };
}

function contentSignalsJson() {
  return {
    version: "1.0",
    site: siteUrl,
    updated: lastModified,
    signals: {
      search: "allow",
      ai_crawl: "allow",
      ai_input: "allow",
      ai_train: "disallow",
      summarize: "allow",
      quote: "limited",
      commercial_reuse: "contact"
    },
    scope: [
      {
        path: "/",
        search: "allow",
        ai_crawl: "allow",
        ai_input: "allow",
        ai_train: "disallow"
      }
    ],
    contact: `${siteUrl}/support.html`
  };
}

function openApiJson() {
  return {
    openapi: "3.1.0",
    info: {
      title: "Watt Audio Public Website",
      version: "1.0.0",
      description: "Static public discovery metadata for Watt Audio. The website does not expose a public application API."
    },
    servers: [{ url: siteUrl }],
    paths: {
      "/sitemap.xml": {
        get: {
          summary: "XML sitemap",
          responses: {
            "200": {
              description: "Sitemap XML",
              content: {
                "application/xml": {}
              }
            }
          }
        }
      },
      "/llms.txt": {
        get: {
          summary: "LLM-readable site guide",
          responses: {
            "200": {
              description: "Plain text LLM guide",
              content: {
                "text/plain": {}
              }
            }
          }
        }
      },
      "/content-signals.json": {
        get: {
          summary: "Content usage signals",
          responses: {
            "200": {
              description: "Content signals JSON",
              content: {
                "application/json": {}
              }
            }
          }
        }
      }
    },
    "x-no-public-api": true,
    "x-app-store-url": iosUrl,
    "x-google-play-url": androidUrl,
    "x-download-urls": downloadUrls
  };
}

function apiCatalogJson() {
  return {
    version: "1.0",
    title: "Watt Audio API Catalog",
    description: "Watt Audio currently publishes public website discovery endpoints only. No authenticated public product API is available.",
    apis: [
      {
        name: "Watt Audio Public Website Metadata",
        type: "openapi",
        url: `${siteUrl}/.well-known/openapi.json`,
        authentication: "none",
        status: "available"
      }
    ],
    updated: lastModified
  };
}

function oauthAuthorizationServerJson() {
  return {
    issuer: siteUrl,
    service_documentation: `${siteUrl}/support.html`,
    registration_endpoint: `${siteUrl}/.well-known/agent-registration.json`,
    scopes_supported: [],
    response_types_supported: [],
    grant_types_supported: [],
    token_endpoint_auth_methods_supported: [],
    authorization_endpoint: null,
    token_endpoint: null,
    "x-note": "Watt Audio does not expose a public OAuth-protected website API."
  };
}

function oauthProtectedResourceJson() {
  return {
    resource: siteUrl,
    authorization_servers: [`${siteUrl}/.well-known/oauth-authorization-server`],
    scopes_supported: [],
    bearer_methods_supported: [],
    resource_documentation: `${siteUrl}/support.html`,
    "x-note": "No public protected resource API is currently exposed."
  };
}

function agentRegistrationJson() {
  return {
    name: "Watt Audio Agent Registration",
    registration: "not_required",
    authentication: "none_for_public_content",
    contact: `${siteUrl}/support.html`,
    public_resources: [
      `${siteUrl}/llms.txt`,
      `${siteUrl}/sitemap.xml`,
      `${siteUrl}/content-signals.json`
    ],
    updated: lastModified
  };
}

function mcpServerJson() {
  return {
    name: "Watt Audio Public Website",
    description: "Static site discovery card. No MCP endpoint is currently offered.",
    version: "1.0.0",
    url: siteUrl,
    mcp: {
      available: false,
      endpoint: null
    },
    resources: [
      `${siteUrl}/llms.txt`,
      `${siteUrl}/sitemap.xml`,
      `${siteUrl}/.well-known/agent-skills.json`
    ],
    updated: lastModified
  };
}

function agentSkillsJson() {
  return {
    name: "Watt Audio Agent Skills",
    url: `${siteUrl}/.well-known/agent-skills.json`,
    version: "1.0.0",
    skills: [
      {
        id: "find-watt-audio-guides",
        name: "Find Watt Audio guides",
        description: "Locate public Watt Audio articles about listening to Wattpad stories, text to speech, audiobooks, VPN/access issues, and story audio.",
        inputs: ["query", "language"],
        outputs: ["url", "title", "description"]
      },
      {
        id: "explain-watt-audio",
        name: "Explain Watt Audio",
        description: "Summarize what Watt Audio does, who it helps, and where to download it.",
        inputs: ["question", "language"],
        outputs: ["answer", "source_url"]
      },
      {
        id: "route-to-download",
        name: "Route to app store",
        description: "Send users to the official Watt Audio App Store or Google Play listing.",
        inputs: ["device", "locale"],
        outputs: ["app_store_url", "google_play_url"]
      }
    ],
    updated: lastModified
  };
}

function webMcpJson() {
  return {
    name: "Watt Audio",
    url: siteUrl,
    description: "Public website manifest for agents and web MCP clients.",
    mcp_endpoint: null,
    resources: [
      {
        name: "LLM guide",
        url: `${siteUrl}/llms.txt`,
        media_type: "text/plain"
      },
      {
        name: "Sitemap",
        url: `${siteUrl}/sitemap.xml`,
        media_type: "application/xml"
      },
      {
        name: "Agent discovery",
        url: `${siteUrl}/.well-known/ai.json`,
        media_type: "application/json"
      }
    ],
    updated: lastModified
  };
}

function headersTxt() {
  return `/*
  Link: </llms.txt>; rel="service-desc"; type="text/plain"
  Link: </.well-known/ai.json>; rel="service-desc"; type="application/json"
  Link: </.well-known/openapi.json>; rel="service-desc"; type="application/openapi+json"
  Link: </.well-known/agent-skills.json>; rel="service-desc"; type="application/json"
  Link: </content-signals.json>; rel="describedby"; type="application/json"
  Vary: Accept

/llms.txt
  Content-Type: text/plain; charset=utf-8

/*.json
  Content-Type: application/json; charset=utf-8

/*.md
  Content-Type: text/markdown; charset=utf-8
`;
}

function securityTxt() {
  return `Contact: ${siteUrl}/support.html
Policy: ${siteUrl}/privacy.html
Preferred-Languages: en, vi
Canonical: ${siteUrl}/.well-known/security.txt
`;
}

function writeJsonFile(filePath, data) {
  fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`);
}

for (const dir of [...guideLanguages, "articles"]) {
  fs.rmSync(path.join(process.cwd(), dir), { recursive: true, force: true });
}

// The story-title markets' homepages had no evergreen searches to show; point them at
// their localized guides.
for (const lang of storyOnlyLanguages) {
  homeCopy[lang].searchLinks = localizedGuideTopics
    .filter((topic) => topic[lang])
    .map((topic) => [topic[lang].title, `articles/${topic.slug}.html`]);
}

for (const lang of guideLanguages) {
  fs.mkdirSync(path.join(process.cwd(), lang, "articles"), { recursive: true });
  if (siteLanguages.includes(lang)) fs.writeFileSync(path.join(process.cwd(), lang, "index.html"), localizedHomeHtml(lang));
  fs.writeFileSync(path.join(process.cwd(), lang, "articles", "index.html"), guidesIndexHtml(lang));
  for (const topic of topics.filter((item) => item[lang])) {
    fs.writeFileSync(path.join(process.cwd(), lang, "articles", `${topic.slug}.html`), articleHtml(topic, lang));
  }
}

fs.mkdirSync(path.join(process.cwd(), "articles"), { recursive: true });
fs.writeFileSync(path.join(process.cwd(), "articles", "index.html"), legacyRedirectHtml("/en/articles/", "Watt Audio Guides"));
for (const topic of topics) {
  const lang = topicLanguages(topic)[0];
  if (!lang) continue;
  const page = topic[lang];
  fs.writeFileSync(path.join(process.cwd(), "articles", `${topic.slug}.html`), legacyRedirectHtml(`/${lang}/articles/${topic.slug}.html`, page.title));
}

fs.writeFileSync(path.join(process.cwd(), "index.html"), rootIndexHtml());
fs.writeFileSync(path.join(process.cwd(), "about.html"), aboutHtml());
fs.writeFileSync(path.join(process.cwd(), "sitemap.xml"), sitemapXml());
fs.writeFileSync(path.join(process.cwd(), "robots.txt"), `User-agent: *
Allow: /
Sitemap: ${siteUrl}/sitemap.xml
Host: wattaudios.com
Content-Signal: search=allow
Content-Signal: ai-crawl=allow
Content-Signal: ai-input=allow
Content-Signal: ai-train=disallow
Content-Signal-Policy: ${siteUrl}/content-signals.json
`);
fs.writeFileSync(path.join(process.cwd(), "llms.txt"), llmsTxt());
fs.writeFileSync(path.join(process.cwd(), "_headers"), headersTxt());
fs.writeFileSync(path.join(process.cwd(), "content-signals.json"), `${JSON.stringify(contentSignalsJson(), null, 2)}\n`);
fs.writeFileSync(path.join(process.cwd(), "index.md"), pageMarkdown({
  title: "Watt Audio",
  description: "Listen to Wattpad stories as audio with Watt Audio. Turn stories you can access into personal audio and listen anytime, anywhere.",
  canonical: `${siteUrl}/`,
  lang: "en",
  links: [
    { title: "English homepage", href: `${siteUrl}/en/`, description: "Product overview" },
    { title: "Vietnamese homepage", href: `${siteUrl}/vi/`, description: "Tổng quan sản phẩm" },
    { title: "Guides", href: `${siteUrl}/en/articles/`, description: "All English guides" },
    { title: "LLM guide", href: `${siteUrl}/llms.txt`, description: "Machine-readable site map for agents" }
  ]
}));
fs.writeFileSync(path.join(process.cwd(), "en", "index.md"), pageMarkdown({
  title: "Watt Audio English Homepage",
  description: "Listen to Wattpad stories as audio with Watt Audio. Turn stories you can access into personal audio and listen anytime, anywhere.",
  canonical: `${siteUrl}/en/`,
  lang: "en",
  links: [
    { title: "Guides", href: `${siteUrl}/en/articles/`, description: "Wattpad audio and text-to-speech guides" },
    { title: "Download for iOS", href: iosUrl, description: "Official App Store listing" },
    { title: "Download for Android", href: androidUrl, description: "Official Google Play listing" }
  ]
}));
fs.writeFileSync(path.join(process.cwd(), "vi", "index.md"), pageMarkdown({
  title: "Trang chủ Watt Audio tiếng Việt",
  description: "Nghe audio trên Wattpad bằng Watt Audio. Chuyển truyện chữ bạn truy cập được thành audio và nghe mọi lúc mọi nơi.",
  canonical: `${siteUrl}/vi/`,
  lang: "vi-VN",
  links: [
    { title: "Hướng dẫn", href: `${siteUrl}/vi/articles/`, description: "Các bài hướng dẫn nghe Wattpad audio" },
    { title: "Tải app iOS", href: iosUrl, description: "Link App Store chính thức" },
    { title: "Tải app Android", href: androidUrl, description: "Link Google Play chính thức" }
  ]
}));
fs.writeFileSync(path.join(process.cwd(), "en", "articles", "index.md"), pageMarkdown({
  title: "Watt Audio Guides",
  description: labels.en.indexDescription,
  canonical: `${siteUrl}/en/articles/`,
  lang: "en",
  links: topics.filter((topic) => topic.en).slice(0, 12).map((topic) => ({
    title: topic.en.title,
    href: articleUrl("en", topic.slug),
    description: topic.en.description
  }))
}));
fs.writeFileSync(path.join(process.cwd(), "vi", "articles", "index.md"), pageMarkdown({
  title: "Hướng dẫn Watt Audio",
  description: labels.vi.indexDescription,
  canonical: `${siteUrl}/vi/articles/`,
  lang: "vi-VN",
  links: topics.filter((topic) => topic.vi).slice(0, 12).map((topic) => ({
    title: topic.vi.title,
    href: articleUrl("vi", topic.slug),
    description: topic.vi.description
  }))
}));
for (const lang of storyOnlyLanguages) {
  const copy = homeCopy[lang];
  fs.writeFileSync(path.join(process.cwd(), lang, "index.md"), pageMarkdown({
    title: copy.title,
    description: copy.description,
    canonical: `${siteUrl}/${lang}/`,
    lang: labels[lang].schemaLang,
    links: [
      { title: labels[lang].guides, href: `${siteUrl}/${lang}/articles/`, description: labels[lang].indexDescription },
      { title: "iOS", href: iosUrl, description: "Official App Store listing" },
      { title: "Android", href: androidUrl, description: "Official Google Play listing" }
    ]
  }));
  fs.writeFileSync(path.join(process.cwd(), lang, "articles", "index.md"), pageMarkdown({
    title: labels[lang].indexTitle,
    description: labels[lang].indexDescription,
    canonical: `${siteUrl}/${lang}/articles/`,
    lang: labels[lang].schemaLang,
    links: topics.filter((topic) => topic[lang]).slice(0, 12).map((topic) => ({
      title: topic[lang].title,
      href: articleUrl(lang, topic.slug),
      description: topic[lang].description
    }))
  }));
}

for (const lang of guideOnlyLanguages) {
  fs.writeFileSync(path.join(process.cwd(), lang, "articles", "index.md"), pageMarkdown({
    title: labels[lang].indexTitle,
    description: labels[lang].indexDescription,
    canonical: `${siteUrl}/${lang}/articles/`,
    lang: labels[lang].schemaLang,
    links: topics.filter((topic) => topic[lang]).map((topic) => ({
      title: topic[lang].title,
      href: articleUrl(lang, topic.slug),
      description: topic[lang].description
    }))
  }));
}

fs.mkdirSync(path.join(process.cwd(), ".well-known"), { recursive: true });
fs.writeFileSync(path.join(process.cwd(), ".well-known", "ai.txt"), agentAiTxt());
writeJsonFile(path.join(process.cwd(), ".well-known", "ai.json"), agentAiJson());
fs.writeFileSync(path.join(process.cwd(), ".well-known", "llms.txt"), llmsTxt());
writeJsonFile(path.join(process.cwd(), ".well-known", "api-catalog.json"), apiCatalogJson());
writeJsonFile(path.join(process.cwd(), ".well-known", "api-catalog"), apiCatalogJson());
writeJsonFile(path.join(process.cwd(), ".well-known", "openapi.json"), openApiJson());
writeJsonFile(path.join(process.cwd(), ".well-known", "openid-configuration"), oauthAuthorizationServerJson());
writeJsonFile(path.join(process.cwd(), ".well-known", "oauth-authorization-server"), oauthAuthorizationServerJson());
writeJsonFile(path.join(process.cwd(), ".well-known", "oauth-protected-resource"), oauthProtectedResourceJson());
writeJsonFile(path.join(process.cwd(), ".well-known", "agent-registration.json"), agentRegistrationJson());
writeJsonFile(path.join(process.cwd(), ".well-known", "agent-registration"), agentRegistrationJson());
writeJsonFile(path.join(process.cwd(), ".well-known", "authai.json"), agentRegistrationJson());
writeJsonFile(path.join(process.cwd(), ".well-known", "mcp-server.json"), mcpServerJson());
writeJsonFile(path.join(process.cwd(), ".well-known", "mcp-server"), mcpServerJson());
writeJsonFile(path.join(process.cwd(), ".well-known", "mcp.json"), mcpServerJson());
writeJsonFile(path.join(process.cwd(), ".well-known", "agent-skills.json"), agentSkillsJson());
writeJsonFile(path.join(process.cwd(), ".well-known", "agent-skills"), agentSkillsJson());
writeJsonFile(path.join(process.cwd(), ".well-known", "skills.json"), agentSkillsJson());
writeJsonFile(path.join(process.cwd(), ".well-known", "webmcp.json"), webMcpJson());
writeJsonFile(path.join(process.cwd(), ".well-known", "webmcp-manifest.json"), webMcpJson());
writeJsonFile(path.join(process.cwd(), ".well-known", "webmcp"), webMcpJson());
fs.writeFileSync(path.join(process.cwd(), ".well-known", "security.txt"), securityTxt());
fs.writeFileSync(path.join(process.cwd(), "site.webmanifest"), JSON.stringify({
  name: "Watt Audio",
  short_name: "Watt Audio",
  description: "Turn stories into audio.",
  start_url: "/",
  display: "standalone",
  background_color: "#fff7f0",
  theme_color: "#F74E05",
  icons: [
    {
      src: "/assets/icons/icon-192.png",
      sizes: "192x192",
      type: "image/png",
      purpose: "any maskable"
    },
    {
      src: "/assets/icons/icon-512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "any maskable"
    }
  ]
}, null, 2) + "\n");

const perLanguageCounts = guideLanguages
  .map((lang) => `${lang}=${topics.filter((topic) => topic[lang]).length}`)
  .join(" ");
console.log(`Generated ${topics.length} topics across ${guideLanguages.length} languages (${perLanguageCounts}).`);
