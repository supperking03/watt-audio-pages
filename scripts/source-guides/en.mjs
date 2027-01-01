export default {
  common: {
    heading: "Listening guides by story site",
    screenshot: (n) => `Watt Audio playing a story from ${n} chapter by chapter, with speed and sleep timer controls.`,
    phone: () => ({
      h: "The free option already on your phone",
      p: [
        "On iPhone, turn on Settings → Accessibility → Read & Speak (Spoken Content on older versions) → Speak Screen, then swipe down with two fingers on the chapter. On Android, turn on Select to Speak in Accessibility and tap the text.",
        "It costs nothing and is fine for one short chapter. For a long story it gets tiring: it reads menus and comments too, and you have to open each next chapter yourself."
      ]
    }),
    watt: (n) => ({
      h: `Listening to ${n} with Watt Audio`,
      p: [`Paste the story link and Watt Audio reads the chapters to you in order. You can lock the phone, put it in your pocket, and keep listening.`],
      ul: [
        "It moves to the next chapter by itself.",
        "It remembers where you stopped in every story.",
        "You can change the speed and set a sleep timer.",
        "Stories from different sites sit together on one shelf."
      ]
    }),
    steps: (n) => [
      `Open the story on ${n} and copy its link.`,
      "Open Watt Audio on Android or iPhone and paste the link.",
      "Pick a voice in the language of the story and play the first chapter.",
      "Set the speed, lock the screen, and let it continue to the next chapter."
    ],
    tips: ["Listen to one chapter before you settle on a voice. A voice that suits banter may not suit long description."],
    faq: (n) => [
      ["Is Watt Audio free?", "Yes, it is free to download, with no limit on chapters or listening time. Watt Audio Plus is optional and adds more voices, more background music, and offline downloads."],
      [`Is Watt Audio made by ${n}?`, `No. Watt Audio is an independent app and is not affiliated with ${n}. The audio is for your own listening.`]
    ]
  },
  pages: {
    "does-ao3-have-text-to-speech": {
      name: "AO3",
      title: "Does AO3 Have Text to Speech? How to Listen to Fics",
      description: "AO3 has no text to speech button and no official app. Here are three ways to listen to AO3 fics on iPhone and Android, including locked works.",
      lead: "No, AO3 does not have text to speech. Archive of Our Own is a website built for reading, and it has no official app. You can still listen to almost any fic, and AO3 makes it easier than most sites because every work can be downloaded.",
      audience: "fanfiction readers who want to listen to AO3 works",
      keywords: ["does AO3 have text to speech", "AO3 text to speech", "AO3 audio reader", "AO3 audiobook", "how to listen to AO3 fics", "Archive of Our Own text to speech", "listen to fanfiction"],
      answer: {
        h: "Does AO3 have audio or audiobooks?",
        p: [
          "Not as a feature. What AO3 does have is podfic: recordings that fans make of fics, often with the author's permission. Search the Podfic tag together with your fandom or pairing. A good podfic beats any computer voice, but only a small share of works have one.",
          "For everything else you need text to speech, either from your phone or from an app that reads stories."
        ]
      },
      detail: {
        h: "Locked works, EPUB downloads and author notes",
        p: [
          "Some authors limit their works to people with an AO3 account. A link to a locked work may not open in another app. Log in to AO3, tap Download on the work, choose EPUB, and open that file in Watt Audio instead. The chapters stay in order.",
          "When you paste a link, Watt Audio reads the story text only. Tags, the summary and author notes are skipped, so check the tags and warnings on AO3 before you press play."
        ]
      },
      tips: [
        "For a 200k slow burn, try 1.25x. Dialogue stays clear and you save hours.",
        "Following a work in progress? Subscribe on AO3 to get the update email, then listen to the new chapter."
      ],
      faq: [
        ["Does AO3 have an official app?", "No. AO3 is a website only. Any app with AO3 in its name is made by someone else."],
        ["Can I listen to an AO3 series?", "Add each work in the series by its own link and play them in order."]
      ]
    },
    "does-webnovel-have-text-to-speech": {
      name: "Webnovel",
      title: "Does Webnovel Have Text to Speech? What to Do When Audio Is Not Working",
      description: "The Webnovel app can read chapters aloud, but the audio often stops working. Quick fixes to try, and another way to listen to Webnovel chapters.",
      lead: "Yes, the Webnovel app has its own audio reader. Many people who search for it, though, are there because it stopped: no sound, a network error, or a voice that races through the chapter. Try the fixes below first, then see the other ways to listen.",
      audience: "Webnovel readers who want to hear chapters aloud",
      keywords: ["Webnovel text to speech", "Webnovel audio not working", "Webnovel audio reader", "Webnovel audiobook", "Webnovel app text to speech", "listen to Webnovel", "web novel audio"],
      answer: {
        h: "Webnovel audio not working: what to check",
        p: ["Go through these in order. Most audio problems end at one of the first three."],
        ul: [
          "Connection: a network error usually clears when you switch between Wi-Fi and mobile data.",
          "App version: update Webnovel, then close it completely and open it again.",
          "Voice and speed: if it skips or reads too fast, move the speed back to normal and pick another voice.",
          "The chapter itself: a chapter you have not unlocked cannot be read aloud."
        ]
      },
      detail: {
        h: "Locked chapters and coins",
        p: [
          "Many Webnovel stories are free at the start and locked later. Watt Audio reads the chapters that are open to you and shows where the free part ends. It does not unlock paid chapters.",
          "If you read mostly inside Webnovel and its audio works for you, stay with it. A separate app makes more sense when you follow stories on several sites or when Webnovel's audio keeps failing."
        ]
      },
      tips: [
        "Translated novels are full of names and ranks. If a name sounds wrong, try another voice before giving up.",
        "Check where the locked chapters start before a long trip, so the story does not stop halfway."
      ],
      faq: [
        ["Does Webnovel have audiobooks?", "Its app has an audio reader that uses a computer voice. That is different from an audiobook recorded by a narrator."],
        ["Can I listen to Webnovel with the screen off?", "Yes, in Watt Audio the story keeps playing when the phone is locked."]
      ]
    },
    "does-royal-road-have-text-to-speech": {
      name: "Royal Road",
      title: "Does Royal Road Have Text to Speech or Audiobooks?",
      description: "The Royal Road app has an audio reader. See how it works, where official audiobooks come from, and how to listen to LitRPG chapters with fewer interruptions.",
      lead: "Yes, the Royal Road mobile app can read chapters aloud from its Audio menu. Royal Road does not sell audiobooks, but some of its best-known series have been published as audiobooks elsewhere. Here is which option fits what you read.",
      audience: "Royal Road readers who want to listen to web serials",
      keywords: ["does Royal Road have text to speech", "Royal Road text to speech", "Royal Road audiobooks", "Royal Road audio reader", "Royal Road app audio", "LitRPG audio", "listen to Royal Road"],
      answer: {
        h: "What the Royal Road app can do",
        p: [
          "Open a chapter in the app and use the Audio menu. It also has a Pronunciations list, where you can teach it how to say names it gets wrong. That is very handy in fantasy.",
          "Downloading chapters for offline reading is part of Royal Road Premium. If you read in a browser instead of the app, use your phone's or browser's read aloud feature."
        ]
      },
      detail: {
        h: "Stat blocks, stubs and real audiobooks",
        p: [
          "LitRPG is harder to hear than to read. A status table that takes two seconds to skim can take a minute to listen to. Stories with short system messages work much better in audio than stories that print a full character sheet every chapter.",
          "Popular stories are sometimes stubbed: the author removes chapters because the book is moving to Kindle or to an audiobook. If early chapters are gone, look for the title on Audible. A professional narrator will be better than any text to speech."
        ]
      },
      tips: [
        "Skip forward when a stat table starts, and check the numbers on screen later if you need them.",
        "Listening to several serials at once? Keep one or two fast-paced ones for audio and read the complex ones."
      ],
      faq: [
        ["Does Royal Road have audiobooks?", "Not on the site itself. Some Royal Road series have official audiobooks sold on Audible and other stores."],
        ["Why use Watt Audio if the Royal Road app has audio?", "Use the Royal Road app if it covers what you read. Watt Audio helps when you also follow stories on AO3, Wattpad or other sites and want them in one place."]
      ]
    },
    "does-fanfiction-net-have-text-to-speech": {
      name: "FanFiction.net",
      title: "Does FanFiction.net Have Text to Speech? Website vs App",
      description: "The FanFiction.net app has text to speech. The website is less friendly to listeners. How to hear FFN stories, and what to do if the app audio stops working.",
      lead: "Yes, in the app. The official FanFiction.net app lists text to speech as one of its features. Reading on the website is a different experience, and that is where most people get stuck.",
      audience: "FanFiction.net readers who want stories read aloud",
      keywords: ["does FanFiction.net have text to speech", "FanFiction.net text to speech", "FanFiction.net audio reader", "FanFiction.net app audio not working", "FFN audio", "listen to fanfiction", "fanfiction audiobook"],
      answer: {
        h: "App or website?",
        p: [
          "In the official app, open a story and start text to speech from the reading screen. If the audio buffers or stops, update the app, restart it, and check that your phone has a voice installed for the language of the story.",
          "On the website, selecting and copying story text is restricted, so tools that need you to paste text are awkward. A tool that works from the story link is easier."
        ]
      },
      detail: {
        h: "Old fics, long fics",
        p: [
          "FanFiction.net has been around since 1998, and many classics were never posted anywhere else. They are often very long, so the thing that matters most is keeping your place.",
          "Some authors later moved to AO3 and revised their work there. If a story feels unfinished, look for the same title on AO3 before you start a 90-chapter listen."
        ]
      },
      tips: [
        "Older fics often open chapters with replies to reviewers. Skip ahead a little if the chapter starts with chat.",
        "Copy the link of the story itself, not of a fandom list or search page."
      ],
      faq: [
        ["Can I download FanFiction.net stories as MP3?", "Watt Audio is not an MP3 downloader. It reads chapters inside the app for your own listening."],
        ["Does it work for stories in other languages?", "Yes. Choose a voice in the same language as the story."]
      ]
    },
    "listen-to-freewebnovel": {
      name: "FreeWebNovel",
      title: "How to Listen to FreeWebNovel Chapters as Audio",
      description: "Want to hear FreeWebNovel chapters instead of scrolling through them? How to listen on your phone with the screen off, chapter after chapter.",
      lead: "Novels with 1,000 or 2,000 chapters are a lot of scrolling. Listening is a practical way to get through them while you cook, commute or train. Here is how to do that with a story you follow on FreeWebNovel.",
      audience: "readers of very long translated web novels",
      keywords: ["FreeWebNovel audio", "listen to FreeWebNovel", "free web novel audiobooks", "web novel text to speech", "web novel audio reader", "translated novel audio"],
      answer: {
        h: "Are there free web novel audiobooks?",
        p: [
          "Recorded audiobooks exist for a small number of famous web novels. YouTube has many computer-read versions, but they are often missing chapters, cut by ads, or taken down halfway through.",
          "Reading the chapters aloud yourself with text to speech avoids that. You pick the voice, you start from your own chapter, and nothing disappears."
        ]
      },
      detail: {
        h: "What makes long novels hard to listen to",
        p: [
          "Two things: losing your place and pop-ups. Browser read aloud stops when a page changes or an ad opens. An app that takes only the chapter text avoids both.",
          "FreeWebNovel collects novels from many places. When an official English release exists, buying or reading it there supports the author and translator, and the translation is usually cleaner to listen to."
        ]
      },
      tips: [
        "Use 1.5x for training arcs and slow down for the chapters you care about.",
        "Machine-translated chapters can mix up he and she. Reading the first few chapters on screen helps you follow who is who."
      ],
      faq: [
        ["Can I start from chapter 500?", "Yes. Open the story, choose the chapter you are on, and play from there."],
        ["Will it read the ads?", "No. It reads the chapter text, not the page around it."]
      ]
    },
    "does-wtr-lab-have-text-to-speech": {
      name: "WTR-LAB",
      title: "WTR-LAB Text to Speech: How It Works and What to Do When It Stops",
      description: "WTR-LAB has text to speech in its reader. What to check when WTR-LAB TTS is not working, and how to keep listening with the phone locked.",
      lead: "WTR-LAB has text to speech built into its reader and has been adding new voices. If it has gone quiet, the cause is usually the browser and not the novel. Here is what to check, and what to use when you want to listen with the screen off.",
      audience: "WTR-LAB readers who listen to translated Chinese novels",
      keywords: ["WTR-LAB text to speech", "WTR-LAB TTS not working", "WTR-LAB audio", "Chinese web novel audio", "machine translated novel audio", "listen to WTR-LAB"],
      answer: {
        h: "WTR-LAB TTS not working: what to check",
        p: ["The reader runs in your browser, so start there."],
        ul: [
          "Reload the chapter and tap play again. Browsers block sound until you touch the page.",
          "Try another voice or engine in the reader settings.",
          "Try Chrome or Safari if you are using an in-app browser, such as the one inside Discord.",
          "On Android, make sure a text to speech engine with an English voice is installed.",
          "Keep the screen on. Phones often pause a web page once it is in the background."
        ]
      },
      detail: {
        h: "Listening to machine translation",
        p: [
          "WTR-LAB shows English translations made by machine from Chinese novels. The text is quick to read but can be odd to hear: names change spelling, and pronouns switch between he and she.",
          "A steady speed helps more than an expensive voice. Start at 1x until you know the cast, then speed up."
        ]
      },
      tips: [
        "Choose an English voice. The text you hear is English, even though the novel is Chinese.",
        "If a chapter is hard to follow, read that one on screen and go back to audio afterwards."
      ],
      faq: [
        ["Does WTR-LAB TTS work with the screen off?", "It depends on the phone and browser, and many of them pause it. In Watt Audio the story keeps playing when the phone is locked."],
        ["Can I hear the original Chinese?", "Not from WTR-LAB's English pages. For the Chinese text, use the link from the original site and a Chinese voice."]
      ]
    },
    "listen-to-quotev-stories": {
      name: "Quotev",
      title: "How to Listen to Quotev Stories Read Aloud",
      description: "Quotev is made for reading on screen. How to have Quotev stories read aloud on iPhone and Android, chapter by chapter, with the screen locked.",
      lead: "Quotev is known for quizzes, but it also has years of fanfiction and original stories. They are written for the screen, so if you want to listen you need a voice from your phone or from a story app.",
      audience: "Quotev readers who want to listen to stories",
      keywords: ["Quotev text to speech", "listen to Quotev stories", "Quotev read aloud", "Quotev audio", "Quotev fanfiction audio", "x reader audio"],
      answer: {
        h: "Which Quotev pages work in audio",
        p: [
          "Stories with normal chapters work well. Quizzes do not: a quiz needs you to choose answers, so there is nothing to play from start to end.",
          "Interactive stories where you pick a path are better read on screen for the same reason."
        ]
      },
      detail: {
        h: "Listening to x reader stories",
        p: [
          "Many Quotev stories use placeholders such as Y/N or L/N. A voice reads them as letters. Some listeners stop noticing after a chapter, and others find it breaks the mood. Play one chapter and see which you are.",
          "Third-person fanfiction and original stories do not have this problem and make a better first listen."
        ]
      },
      tips: [
        "Copy the link of the story, not of the author's profile.",
        "Short chapters can end quickly. Let the app move on by itself instead of tapping next each time."
      ],
      faq: [
        ["Can I listen to Quotev quizzes?", "No. Quizzes need answers on screen. Only stories work as audio."],
        ["Can I listen offline?", "You can download chapters ahead of time with Watt Audio Plus."]
      ]
    },
    "listen-to-project-gutenberg-books": {
      name: "Project Gutenberg",
      title: "Does Project Gutenberg Have Audiobooks? How to Listen to Its Books",
      description: "Project Gutenberg has some free audiobooks, but most of its books are text only. How to find the recordings, and how to listen to the rest on your phone.",
      lead: "Yes, a part of Project Gutenberg is audio. It keeps an audio book category with human-read and computer-read titles. Most of its books are text only, though, and those are easy to listen to because they are free to read and use.",
      audience: "readers who want to hear classic books for free",
      keywords: ["Project Gutenberg audiobooks", "Project Gutenberg text to speech", "listen to Project Gutenberg", "free classic audiobooks", "public domain audiobooks", "Gutenberg EPUB audio"],
      answer: {
        h: "Look for a recording first",
        p: [
          "Check the audio book category on Project Gutenberg, then LibriVox, where volunteers record public domain books. For a well-known novel such as Pride and Prejudice, you will probably find a full human reading.",
          "For a lesser-known book, a minor short story, or a chapter you need this week, text to speech is the quicker way."
        ]
      },
      detail: {
        h: "Link or EPUB?",
        p: [
          "You can paste the book's page link, or download the EPUB and open it in Watt Audio. Use the EPUB if you want to keep the file.",
          "Old books have long sentences. Choose a calm voice and stay near 1x. Books made mostly of tables, footnotes or poetry are better read on screen."
        ]
      },
      tips: [
        "Studying the book? Listen to a chapter first, then reread it. The second reading goes much faster.",
        "Many editions open with a preface. Skip to chapter one if you only want the story."
      ],
      faq: [
        ["Are Project Gutenberg books really free?", "Yes. Most are in the public domain in the United States. In other countries, check your local copyright rules."],
        ["Is LibriVox better than text to speech?", "When a good LibriVox recording exists, usually yes. Text to speech covers the books nobody has recorded."]
      ]
    }
  }
};
