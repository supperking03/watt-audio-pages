# Listening guides for story sites other than Wattpad

"Does <site> have text to speech?" pages, one per site per language. Content is in
`scripts/source-guides/<lang>.mjs`; `index.mjs` joins the site-specific parts with the
blocks a language shares (phone read aloud, Watt Audio, steps). Every language's guides
index lists them under their own heading.

Only sites the app can import from a link get a page (`lib/source-detect.ts` in the app repo).

| Site | Languages | Has its own listen feature? (checked 2027-01-02) |
|---|---|---|
| AO3 | all 12 | No, and no official app. EPUB download on every work |
| Webnovel | all but zh | Yes, in the app; "audio not working" is the common search |
| Royal Road | all but zh | Yes, Audio menu in the app (App Store release notes) |
| FanFiction.net | all but zh | Yes, in the app (App Store listing) |
| FreeWebNovel | en | Not checked: the site is behind a human check |
| WTR-LAB | en | Yes, TTS in the web reader (site changelog) |
| Quotev | en | Not checked: the site returned errors |
| Project Gutenberg | en | Some audiobooks, in its own category |
| TruyenFull, MeTruyenChu | vi | No button found on the chapter page |
| SangTacViet | vi | Yes, "Nghe sách" button |
| Wikidich (wikicv) | vi | None found on the pages checked |
| XTruyen | vi | Yes, AI voice reader and MP3s |
| Docln | vi | Yes, Text-to-Speech panel on the chapter page |
| TruyenC | vi | Has recorded audio stories; text stories have none |
| Qidian, Faloo, SF轻小说 | zh | Qidian and SF read aloud in the app; Faloo has recorded audiobooks |
| 17K, 69书吧 | zh | None found in the 17K listing; 69书吧 not checked |

Google autocomplete on 2027-01-02 had real suggestions for AO3, Webnovel, Royal Road,
FanFiction.net and WTR-LAB in English, and very few in other languages.
