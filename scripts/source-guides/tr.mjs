export default {
  common: {
    heading: "Siteye göre dinleme rehberleri",
    screenshot: (n) => `Watt Audio, ${n} sitesindeki bir hikayeyi bölüm bölüm okuyor; hız ayarı ve uyku zamanlayıcısı var.`,
    phone: () => ({
      h: "Telefonunda zaten olan ücretsiz yol",
      p: [
        "iPhone'da Ayarlar → Erişilebilirlik → Seslendirilen İçerik → Ekranı Seslendir'i aç, sonra bölüm açıkken iki parmağınla yukarıdan aşağı kaydır. Android'de Erişilebilirlik menüsünden \"Seç ve Dinle\" özelliğini aç ve metne dokun.",
        "Kısa bir bölüm için yeterli. Uzun hikayede yoruyor: menüleri ve yorumları da okuyor, her yeni bölümü senin açman gerekiyor."
      ]
    }),
    watt: (n) => ({
      h: `${n} hikayelerini Watt Audio ile dinlemek`,
      p: ["Hikayenin linkini yapıştır, Watt Audio bölümleri sırayla okusun. Telefonu kilitleyip cebine koysan da okuma devam eder."],
      ul: [
        "Sonraki bölüme kendisi geçer.",
        "Her hikayede nerede kaldığını hatırlar.",
        "Hızı değiştirebilir, uyku zamanlayıcısı kurabilirsin.",
        "Farklı sitelerdeki hikayeler tek rafta durur."
      ]
    }),
    steps: (n) => [
      `${n} üzerinde hikayeyi aç ve linkini kopyala.`,
      "Android veya iPhone'da Watt Audio'yu aç, linki yapıştır.",
      "Hikayenin dilinde bir ses seç ve ilk bölümü başlat.",
      "Hızı ayarla, ekranı kilitle, sonraki bölüme kendisi geçsin."
    ],
    tips: ["Sese karar vermeden önce bir bölüm dinle. Komediye yakışan ses drama için uygun olmayabilir."],
    faq: (n) => [
      ["Watt Audio ücretsiz mi?", "Evet. İndirmesi ücretsiz, bölüm ve süre sınırı yok, Türkçe sesler de ücretsiz. Watt Audio Plus isteğe bağlı; çevrimdışı indirme ve daha fazla arka plan müziği gibi özellikler ekler."],
      [`Watt Audio, ${n} uygulaması mı?`, `Hayır. Watt Audio bağımsız bir uygulamadır, ${n} ile bağlantısı yoktur. Ses yalnızca kendi dinlemen içindir.`]
    ]
  },
  pages: {
    "does-ao3-have-text-to-speech": {
      name: "AO3",
      title: "AO3 sesli okuyor mu? AO3 fanfic dinleme yolları",
      description: "AO3'te dinleme düğmesi ve resmi uygulama yok. AO3 fanfic'lerini telefonda dinlemenin yolları, üyelere özel hikayeler dahil.",
      lead: "Hayır, AO3 sesli okumuyor. Okumak için yapılmış bir web sitesi ve resmi uygulaması yok. Yine de neredeyse her fanfic'i dinleyebilirsin, çünkü AO3 her eseri EPUB olarak indirmene izin veriyor.",
      audience: "AO3'teki hikayeleri dinlemek isteyen fanfic okurları",
      keywords: ["AO3 sesli okuma", "AO3 sesli dinle", "AO3 Türkçe", "fanfic sesli dinle", "AO3 text to speech", "AO3 EPUB", "podfic"],
      answer: {
        h: "AO3'te sesli hikaye var mı?",
        p: [
          "Az da olsa var. Podfic denen bu kayıtları hayranlar kendi sesiyle yapıyor. Podfic etiketini fandom'unla birlikte ara. Çoğu İngilizce.",
          "Türkçe fanfic'ler dahil diğerleri için telefonun sesi ya da hikaye okuyan bir uygulama gerekiyor."
        ]
      },
      detail: {
        h: "Kilitli hikayeler, EPUB ve yazar notları",
        p: [
          "Bazı yazarlar hikayesini yalnızca üyelere açıyor. Böyle bir link başka uygulamada açılmayabilir. AO3'e giriş yap, Download'a dokun, EPUB'ı seç ve dosyayı Watt Audio'da aç.",
          "Link yapıştırdığında yalnızca hikaye okunur. Etiketler, özet ve notlar atlanır. Bu yüzden başlamadan önce AO3'teki uyarılara bak."
        ]
      },
      tips: ["Türkçe hikaye bulmak için AO3 aramasında Language filtresini kullan.", "Yeni bölümde e-posta almak için AO3'te Subscribe'a dokun."],
      faq: [
        ["AO3'ün resmi uygulaması var mı?", "Hayır. Adında AO3 geçen uygulamaları başkaları yapıyor."],
        ["Bir seriyi baştan sona dinleyebilir miyim?", "Evet. Her eseri kendi linkiyle ekle ve sırayla dinle."]
      ]
    },
    "does-webnovel-have-text-to-speech": {
      name: "Webnovel",
      title: "Webnovel sesli dinleme: ses çalışmıyorsa ne yapmalı?",
      description: "Webnovel uygulaması bölümleri sesli okuyabiliyor ama bazen ses kesiliyor. Kontrol edilecekler ve web novel dinlemenin başka bir yolu.",
      lead: "Webnovel uygulamasının kendi sesli okuyucusu var. Sorun, sesin kesilmesi, ağ hatası vermesi ya da çok hızlı okuması. Önce aşağıdakileri dene.",
      audience: "web novel dinlemek isteyen okurlar",
      keywords: ["Webnovel sesli dinle", "Webnovel ses çalışmıyor", "web novel sesli", "Webnovel text to speech", "light novel sesli dinle", "roman dinleme uygulaması"],
      answer: {
        h: "Webnovel'de ses yok: neye bakmalı?",
        p: ["Bu sırayla ilerle."],
        ul: [
          "Bağlantı: Wi-Fi ile mobil veri arasında geçiş yap.",
          "Uygulama: güncelle, tamamen kapat ve yeniden aç.",
          "Ses ve hız: hızı normale getir, başka bir ses dene.",
          "Bölüm: kilidi açılmamış bölüm sesli okunmaz."
        ]
      },
      detail: {
        h: "Ücretli bölümler",
        p: [
          "Birçok roman ücretsiz başlar, sonra jeton ister. Watt Audio sana açık olan bölümleri okur ve ücretsiz kısmın nerede bittiğini gösterir. Ücretli bölümlerin kilidini açmaz.",
          "Yalnızca Webnovel'de okuyorsan ve sesi düzgün çalışıyorsa onunla devam et. Wattpad, AO3 veya EPUB dosyalarından da okuyorsan hepsini tek yerde dinlemek daha rahat."
        ]
      },
      tips: ["Sesi seçmeden önce romanın diline bak. Çoğu İngilizce.", "Uzun yola çıkmadan ücretsiz bölümlerin nerede bittiğini kontrol et."],
      faq: [
        ["Webnovel'de sesli kitap var mı?", "Uygulama bilgisayar sesiyle okur. Bu, bir seslendirmenin kaydettiği sesli kitaptan farklıdır."],
        ["Ekran kapalıyken dinlenir mi?", "Evet, Watt Audio'da telefon kilitliyken de okuma sürer."]
      ]
    },
    "does-royal-road-have-text-to-speech": {
      name: "Royal Road",
      title: "Royal Road'da sesli okuma var mı? LitRPG dinleme rehberi",
      description: "Royal Road uygulaması bölümleri Audio menüsünden okuyor. Nasıl kullanılır, resmi sesli kitaplar nerede, LitRPG dinlerken nelere dikkat etmeli?",
      lead: "Evet, Royal Road uygulaması bölümleri Audio menüsünden sesli okuyor. Sitedeki hikayeler İngilizce. Yani fantastik bir hikayeyi takip ederken İngilizce dinleme pratiği de yapmış olursun.",
      audience: "İngilizce fantastik ve LitRPG okurları",
      keywords: ["Royal Road sesli okuma", "Royal Road audio", "Royal Road dinle", "LitRPG sesli", "İngilizce hikaye dinle", "İngilizce dinleme pratiği"],
      answer: {
        h: "Royal Road uygulaması neler sunuyor?",
        p: [
          "Uygulamada bir bölüm aç ve Audio menüsüne gir. Pronunciations listesiyle yanlış okunan isimleri düzeltebilirsin.",
          "Bölümleri çevrimdışı okumak için indirmek Royal Road Premium'a dahil. Tarayıcıda okuyorsan telefonun seslendirme özelliğini kullan."
        ]
      },
      detail: {
        h: "İstatistik tabloları ve kaldırılan bölümler",
        p: [
          "LitRPG'de karakter tabloları çok olur. Gözle iki saniye süren tabloyu dinlemek bir dakika alabilir. Kısa sistem mesajları olan hikayeler dinlemek için daha uygun.",
          "İlk bölümler yoksa yazar onları Kindle ya da sesli kitap için kaldırmış olabilir. Hikayenin adını Audible'da ara."
        ]
      },
      tips: ["Dinleme pratiği için önce bölümü oku, sonra 0.9x hızda dinle.", "Uzun bir tablo başlayınca ileri sar."],
      faq: [
        ["Royal Road'da Türkçe hikaye var mı?", "Site İngilizce. Türkçe hikayeler için Wattpad'e bak."],
        ["Royal Road sesli kitap satıyor mu?", "Sitede satmıyor. Bazı ünlü serilerin resmi sesli kitabı Audible gibi mağazalarda var."]
      ]
    },
    "does-fanfiction-net-have-text-to-speech": {
      name: "FanFiction.net",
      title: "FanFiction.net hikayeleri telefonda nasıl dinlenir?",
      description: "FanFiction.net uygulamasında metin okuma var, sitede ise dinlemek daha zor. Uzun fanfic'leri ekran kapalıyken dinlemenin yolu.",
      lead: "FanFiction.net'in resmi uygulaması metni sesli okuyabiliyor. Sitede ise iş o kadar kolay değil. Yıllar önce okuduğun bir fanfic'e dönmek istiyorsan, dinlemek iyi bir yol.",
      audience: "eski ve uzun fanfic'leri dinlemek isteyen okurlar",
      keywords: ["FanFiction.net sesli", "FanFiction.net dinle", "fanfic sesli dinle", "FanFiction.net text to speech", "Harry Potter fanfic sesli", "FFN audio"],
      answer: {
        h: "Uygulama mı, site mi?",
        p: [
          "Resmi uygulamada hikayeyi aç ve metin okumayı başlat. Ses kesiliyorsa uygulamayı güncelle ve telefonda hikayenin dilinde bir ses yüklü mü diye bak.",
          "Sitede metni seçmek ve kopyalamak kısıtlı. Bu yüzden metin yapıştırılan araçlar zahmetli. Hikayenin linkini kullanmak daha kolay."
        ]
      },
      detail: {
        h: "Çok bölümlü eski hikayeler",
        p: [
          "FanFiction.net 1998'den beri açık. Harry Potter ve Naruto gibi fandom'larda yüz bölümü geçen hikayeler var. Böyle bir hikayede nerede kaldığının kaydedilmesi çok işe yarıyor.",
          "Hikaye yarım kalmışsa adını AO3'te ara. Bazı yazarlar oraya taşındı."
        ]
      },
      tips: ["Başlamadan önce açıklamada Complete yazıyor mu diye bak.", "Fandom listesinin değil, hikayenin kendi linkini kopyala."],
      faq: [
        ["Hikayeyi MP3 olarak indirebilir miyim?", "Watt Audio bir MP3 indirici değil. Bölümler uygulamanın içinde dinlenir."],
        ["Türkçe hikayeler okunur mu?", "Evet. Türkçe hikaye için Türkçe ses seç."]
      ]
    }
  }
};
