// English file guide. Google Trends (12 months to 2027-01-02) put "pdf to audiobook" at
// about ten times "wattpad audio" worldwide, and no English page covered files.
// File facts checked against the app's lib/import-file.ts and lib/book-chapters.ts.
export default [
  {
    slug: "pdf-epub-to-audiobook",
    en: {
      title: "How to Turn a PDF or EPUB into an Audiobook on Your Phone",
      description: "Listen to your own PDF, EPUB, Word or TXT file as an audiobook on iPhone or Android. Which file works best, free options, scanned pages, and Kindle books.",
      lead: "You have the book, but there is no audiobook of it, or the audiobook costs more than you want to pay. If the book is a file on your phone, a text to speech app can read it to you. Here is which file to use, what you can do for free, and what to expect from scans and Kindle books.",
      audience: "readers and students who want to listen to their own files",
      keywords: ["PDF to audiobook", "EPUB to audiobook", "PDF to audiobook free", "EPUB to audio app", "listen to PDF", "read PDF aloud", "read EPUB aloud", "turn a book into an audiobook"],
      screenshot: "Watt Audio reading a book chapter by chapter, with speed and sleep timer controls.",
      sections: [
        {
          h: "PDF or EPUB: which one sounds better?",
          p: [
            "If you can get both, choose the EPUB. It stores the book as text in chapter order, so it plays like an audiobook with chapters. A PDF stores pages, which means page numbers and headers can end up in the audio."
          ],
          ul: [
            "EPUB: best for novels and any long book.",
            "PDF with text you can select: works well. Chapters are found from headings such as \"Chapter 12\".",
            "Scanned PDF: the words have to be recognized from the page images first, so expect some mistakes.",
            "Word, TXT and Markdown: good for notes, drafts and your own writing."
          ]
        },
        {
          h: "Free ways to hear a file read aloud",
          p: [
            "On iPhone, turn on Settings → Accessibility → Read & Speak (Spoken Content on older versions) → Speak Screen, open the file, and swipe down with two fingers. On Android, turn on Select to Speak in Accessibility and tap the text.",
            "Google Play Books also lets you upload your own PDF and EPUB files. Its Read Aloud option works in flowing text mode, and not every book has it.",
            "These are fine for a few pages. For a 300-page book you will want something that keeps your place and moves from chapter to chapter."
          ]
        },
        {
          h: "Listening to your files with Watt Audio",
          p: [
            "Add the file and Watt Audio reads it to you in order. Lock the phone, put it in your pocket, and carry on with your day."
          ],
          ul: [
            "It goes to the next chapter by itself.",
            "It remembers where you stopped, so you can switch between books.",
            "You can slow it down for a hard chapter or speed it up for a review.",
            "The sleep timer stops the book after you fall asleep."
          ]
        },
        {
          h: "Kindle and other protected books",
          p: [
            "Books bought from Kindle and many other stores are locked to that store's own app. Watt Audio cannot open them, and neither can most other readers. Use the read aloud option in the store's app if the book has one.",
            "Files without protection work: public domain books, books sold without DRM, your own documents, and course notes you were given."
          ]
        }
      ],
      steps: [
        "Save the file to your phone, for example in Files, Downloads or iCloud Drive.",
        "In Watt Audio, choose \"Listen to your own text\", then \"Add a book file\", and pick the PDF, EPUB, Word or TXT file.",
        "Check the preview, then choose a voice in the language of the book.",
        "Play the first chapter, set the speed, and lock the screen."
      ],
      tips: [
        "Studying? Try 1.25x in short blocks. Pages full of tables and formulas are easier to read than to hear.",
        "If a PDF sounds messy, look for an EPUB of the same book before you give up on it.",
        "Check one page of a scan before a long session, so you know how clean the text is."
      ],
      faq: [
        ["Can I turn a PDF into an audiobook for free?", "Yes. Your phone can read a page aloud for free, and Watt Audio is free to download with no limit on chapters or listening time. Watt Audio Plus is optional and adds more voices, more background music, and offline downloads."],
        ["Can I export the audiobook as an MP3?", "No. Watt Audio plays the book inside the app for your own listening. It does not export MP3 files."],
        ["Does it work with scanned PDFs?", "Yes, for English and other languages written in the Latin alphabet. The text is recognized on your phone, and blurry or handwritten pages will have errors."],
        ["Can I listen to books in other languages?", "Yes. Pick a voice that matches the language of the book. An English voice reading Spanish text will be hard to follow."],
        ["Can I listen without internet?", "Yes, if you download the chapters first. Offline downloads are part of Watt Audio Plus."]
      ]
    }
  }
];
