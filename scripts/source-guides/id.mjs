export default {
  common: {
    heading: "Panduan mendengarkan per situs cerita",
    screenshot: (n) => `Watt Audio membacakan cerita dari ${n} bab demi bab, lengkap dengan kecepatan dan sleep timer.`,
    phone: () => ({
      h: "Cara gratis yang sudah ada di HP kamu",
      p: [
        "Di iPhone, buka Pengaturan → Aksesibilitas → Konten Lisan → aktifkan Ucapkan Layar, lalu geser dua jari dari atas saat bab terbuka. Di Android, aktifkan Klik untuk Diucapkan di menu Aksesibilitas, lalu ketuk teksnya.",
        "Cukup untuk satu bab pendek. Untuk cerita panjang agak merepotkan: menu dan komentar ikut dibaca, dan kamu harus membuka bab berikutnya sendiri."
      ]
    }),
    watt: (n) => ({
      h: `Mendengarkan cerita ${n} dengan Watt Audio`,
      p: ["Tempel tautan ceritanya, lalu Watt Audio membacakan babnya berurutan. Kunci layar, masukkan HP ke saku, dan cerita tetap jalan."],
      ul: [
        "Pindah ke bab berikutnya secara otomatis.",
        "Ingat posisi terakhir kamu di setiap cerita.",
        "Kecepatan bisa diatur, ada juga sleep timer.",
        "Cerita dari berbagai situs terkumpul di satu rak."
      ]
    }),
    steps: (n) => [
      `Buka cerita di ${n} dan salin tautannya.`,
      "Buka Watt Audio di Android atau iPhone, lalu tempel tautannya.",
      "Pilih suara yang sesuai dengan bahasa ceritanya dan putar bab pertama.",
      "Atur kecepatan, kunci layar, dan biarkan lanjut ke bab berikutnya."
    ],
    tips: ["Coba satu bab dulu sebelum memilih suara. Suara yang cocok untuk komedi belum tentu cocok untuk cerita sedih."],
    faq: (n) => [
      ["Apakah Watt Audio gratis?", "Ya. Gratis diunduh, tanpa batas bab atau waktu mendengarkan, dan suara bahasa Indonesia gratis. Watt Audio Plus bersifat opsional, misalnya untuk unduhan offline dan musik latar tambahan."],
      [`Apakah Watt Audio aplikasi resmi ${n}?`, `Bukan. Watt Audio aplikasi independen dan tidak berafiliasi dengan ${n}. Audionya untuk kamu dengarkan sendiri.`]
    ]
  },
  pages: {
    "does-ao3-have-text-to-speech": {
      name: "AO3",
      title: "Apakah AO3 Bisa Dibacakan? Cara Mendengarkan Fanfic AO3",
      description: "AO3 tidak punya tombol baca suara dan tidak punya aplikasi resmi. Ini cara mendengarkan fanfic AO3 di HP, termasuk karya yang dikunci.",
      lead: "AO3 tidak punya fitur baca suara. Situs ini dibuat untuk membaca dan tidak punya aplikasi resmi. Kabar baiknya, hampir semua fanfic di AO3 tetap bisa didengarkan karena setiap karya bisa diunduh sebagai EPUB.",
      audience: "pembaca fanfic yang ingin mendengarkan karya di AO3",
      keywords: ["AO3 text to speech", "AO3 audio", "cara mendengarkan AO3", "fanfic audio", "AO3 bisa dibacakan", "AO3 bahasa Indonesia", "podfic"],
      answer: {
        h: "Apakah ada fanfic versi audio di AO3?",
        p: [
          "Ada, namanya podfic: rekaman yang dibuat penggemar. Cari tag Podfic bersama fandom kamu. Kebanyakan berbahasa Inggris dan jumlahnya sedikit dibanding semua karya di AO3.",
          "Untuk fanfic lain, termasuk yang berbahasa Indonesia, kamu perlu suara dari HP atau aplikasi pembaca cerita."
        ]
      },
      detail: {
        h: "Karya terkunci, EPUB, dan catatan penulis",
        p: [
          "Sebagian penulis hanya membuka karyanya untuk pengguna yang login. Tautan seperti itu mungkin tidak terbuka di aplikasi lain. Login ke AO3, ketuk Download, pilih EPUB, lalu buka filenya di Watt Audio.",
          "Kalau kamu menempel tautan, yang dibacakan hanya isi ceritanya. Tag, ringkasan, dan catatan penulis dilewati, jadi cek tag dan peringatannya dulu di AO3."
        ]
      },
      tips: ["Fanfic bahasa Inggris pakai suara bahasa Inggris. Suara Indonesia akan salah mengucapkannya.", "Tekan Subscribe di AO3 supaya dapat email saat ada bab baru."],
      faq: [
        ["Apakah AO3 punya aplikasi resmi?", "Tidak. Aplikasi yang memakai nama AO3 dibuat oleh pihak lain."],
        ["Bisa mendengarkan satu seri?", "Bisa. Tambahkan setiap karya dengan tautannya masing-masing, lalu putar berurutan."]
      ]
    },
    "does-webnovel-have-text-to-speech": {
      name: "Webnovel",
      title: "Webnovel Bisa Didengarkan? Solusi Kalau Audio Webnovel Tidak Berfungsi",
      description: "Aplikasi Webnovel punya pembaca audio, tapi kadang tidak bersuara. Langkah memperbaikinya dan cara lain mendengarkan novel di HP.",
      lead: "Bisa. Aplikasi Webnovel punya pembaca audio sendiri. Masalahnya, audionya kadang tidak bersuara, muncul pesan jaringan, atau membaca terlalu cepat. Coba langkah di bawah ini dulu.",
      audience: "pembaca Webnovel yang ingin mendengarkan novelnya",
      keywords: ["Webnovel audio", "Webnovel audio tidak berfungsi", "cara mendengarkan Webnovel", "Webnovel text to speech", "novel audio", "Webnovel bahasa Indonesia"],
      answer: {
        h: "Audio Webnovel tidak berfungsi: cek ini dulu",
        p: ["Coba satu per satu sesuai urutan."],
        ul: [
          "Koneksi: pindah dari Wi-Fi ke data seluler atau sebaliknya.",
          "Versi aplikasi: perbarui Webnovel, tutup sepenuhnya, lalu buka lagi.",
          "Suara dan kecepatan: kembalikan kecepatan ke normal dan coba suara lain.",
          "Babnya: bab yang belum dibuka tidak bisa dibacakan."
        ]
      },
      detail: {
        h: "Bab berbayar dan koin",
        p: [
          "Banyak novel di Webnovel gratis di awal lalu terkunci. Watt Audio membacakan bab yang terbuka untukmu dan menunjukkan sampai mana bagian gratisnya. Bab berbayar tidak bisa dibuka lewat Watt Audio.",
          "Kalau kamu hanya membaca di Webnovel dan audionya lancar, pakai saja itu. Aplikasi lain berguna kalau kamu juga mengikuti cerita di situs lain."
        ]
      },
      tips: ["Banyak judul di Webnovel berbahasa Inggris. Cek bahasa novelnya sebelum memilih suara.", "Lihat dulu bab berapa yang mulai terkunci sebelum perjalanan jauh."],
      faq: [
        ["Apakah Webnovel punya audiobook?", "Aplikasinya memakai suara komputer. Itu berbeda dengan audiobook yang direkam narator."],
        ["Bisa didengarkan saat layar mati?", "Bisa di Watt Audio. Cerita tetap jalan saat HP terkunci."]
      ]
    },
    "does-royal-road-have-text-to-speech": {
      name: "Royal Road",
      title: "Cara Mendengarkan Novel Royal Road (Apakah Ada Text to Speech?)",
      description: "Aplikasi Royal Road punya menu Audio. Cara memakainya, di mana mencari audiobook resminya, dan tips mendengarkan LitRPG berbahasa Inggris.",
      lead: "Ada. Aplikasi Royal Road bisa membacakan bab lewat menu Audio. Semua ceritanya berbahasa Inggris, jadi ini juga cara enak untuk melatih listening sambil mengikuti cerita fantasi.",
      audience: "pembaca novel fantasi dan LitRPG berbahasa Inggris",
      keywords: ["Royal Road text to speech", "Royal Road audio", "cara mendengarkan Royal Road", "novel LitRPG audio", "novel bahasa Inggris audio", "belajar listening dari novel"],
      answer: {
        h: "Yang bisa dilakukan aplikasi Royal Road",
        p: [
          "Buka bab di aplikasinya, lalu masuk ke menu Audio. Ada daftar Pronunciations untuk memperbaiki cara membaca nama tokoh.",
          "Mengunduh bab untuk dibaca offline termasuk Royal Road Premium. Kalau membaca lewat browser, pakai fitur baca suara dari HP atau browser."
        ]
      },
      detail: {
        h: "Tabel status dan bab yang dihapus",
        p: [
          "LitRPG penuh tabel status. Dilihat cuma dua detik, didengarkan bisa satu menit. Cerita dengan pesan sistem yang pendek lebih enak didengar.",
          "Kalau bab awal hilang, biasanya penulisnya menjual buku itu di Kindle atau sebagai audiobook. Cari judulnya di Audible."
        ]
      },
      tips: ["Untuk latihan listening, baca babnya dulu, lalu dengarkan di kecepatan 0.9x.", "Lewati tabel status dan cek angkanya nanti di layar."],
      faq: [
        ["Apakah ada cerita bahasa Indonesia di Royal Road?", "Royal Road adalah situs berbahasa Inggris. Untuk cerita Indonesia, Wattpad lebih cocok."],
        ["Apakah Royal Road menjual audiobook?", "Tidak di situsnya. Beberapa serial populer punya audiobook resmi di toko seperti Audible."]
      ]
    },
    "does-fanfiction-net-have-text-to-speech": {
      name: "FanFiction.net",
      title: "Cara Mendengarkan Cerita FanFiction.net (FFN) di HP",
      description: "Aplikasi FanFiction.net punya text to speech, tapi situsnya lebih sulit didengarkan. Cara mendengarkan fanfic FFN berbahasa Indonesia dan Inggris.",
      lead: "Aplikasi resmi FanFiction.net punya fitur text to speech. Di situsnya lain cerita. Banyak fanfic Indonesia lama hanya ada di FFN, jadi sayang kalau tidak dibaca lagi cuma karena mata sudah capek.",
      audience: "pembaca fanfic lama dan baru di FFN",
      keywords: ["FanFiction.net text to speech", "FFN audio", "fanfic Indonesia audio", "cara mendengarkan fanfic", "FanFiction.net bahasa Indonesia", "fanfiction audio"],
      answer: {
        h: "Lewat aplikasi atau situs?",
        p: [
          "Di aplikasi resminya, buka cerita lalu nyalakan text to speech. Kalau suaranya putus, perbarui aplikasinya dan pastikan HP punya suara untuk bahasa cerita itu.",
          "Di situsnya, memilih dan menyalin teks dibatasi. Alat yang meminta kamu menempel teks jadi merepotkan. Lebih mudah memakai tautan ceritanya."
        ]
      },
      detail: {
        h: "Mencari fanfic Indonesia di FFN",
        p: [
          "Pakai filter bahasa dan pilih Indonesian di halaman fandom. Fandom anime seperti Naruto punya banyak cerita berbahasa Indonesia.",
          "Cerita lama kadang berhenti di tengah. Cek tulisan Complete di keterangannya sebelum mulai mendengarkan."
        ]
      },
      tips: ["Bab fanfic lama sering dibuka dengan balasan review. Lewati sedikit untuk langsung ke cerita.", "Salin tautan ceritanya, bukan halaman daftar fandom."],
      faq: [
        ["Bisa diunduh jadi MP3?", "Watt Audio bukan pengunduh MP3. Bab dibacakan di dalam aplikasi untuk kamu dengarkan sendiri."],
        ["Fanfic bahasa campuran bisa?", "Bisa, tetapi kata dalam bahasa lain mungkin terdengar aneh. Pilih suara sesuai bahasa yang paling banyak dipakai."]
      ]
    }
  }
};
