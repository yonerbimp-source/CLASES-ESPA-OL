# ESPAÑOL PASO A PASO · SPANISH STEP BY STEP

A complete **Spanish-language beginner course explained in English**, adapted from the interactive English learning app and prepared to be hosted on GitHub Pages.

## Included

- 40 Spanish lessons in 8 units, teaching grammar in English.
- 40 interactive **animated scenes** with Emma and Daniel, with Spanish dialogue and English subtitles.
- 6 bilingual vocabulary entries per lesson (240 total).
- 400 self-checking written Spanish translations (10 per lesson), progress stored in the learner's browser, and a trophy per completed lesson.
- A 43-page textbook PDF and 53-page workbook PDF with answer key.
- An all-in-one HTML file (`abrir_sin_instalar.html`) to preview locally.

## Open the app

1. For a quick preview, open `abrir_sin_instalar.html` directly in a browser (also provided separately).
2. For GitHub Pages, upload the **contents** of this folder to the root of a GitHub repository (not the folder itself).
3. In the repo select **Settings → Pages → Deploy from a branch**, branch `main`, folder `/(root)`, then save.
4. Navigate to the Pages URL to use the app. It is installable as a PWA on supported browsers.

## Audio facts

Only selected vocabulary (such as *Hola*, *Buenos días*, *Gracias* and *Adiós*) has verified linked human audio from Wikimedia Commons. Other expressions are spoken by the device's Spanish text-to-speech voice if one is installed, or can be read in silence. The 'human recordings only' playback mode skips lines without an exact human audio recording. External audio requires internet. Clips are linked, not included locally, and may fail due to connectivity or browser restrictions.

## What is not included

- **40 exported MP4s:** the scenes are interactive `canvas` animations synchronized to audio events, not prerecorded video files.
- **40 human voice dialogues:** these recordings have not been produced.
- A server-based login or cross-device progress syncing: progress is stored in `localStorage` on each browser/device.
- A semantic grading engine: the checker accepts model translations and a few variants, and may reject valid alternative expressions. It intentionally ignores accents when checking, but correct accents should be taught.

## Learning focus

The teaching language is **English** and the target language is **Latin American oriented Spanish**. The browser favors Latin American Spanish voices, when available; Commons pronunciation clips can come from other Spanish accents. Content includes some Dominican/Caribbean examples but remains broadly understandable.

See `CREDITOS_MULTIMEDIA.md` for individual sound credits and licensing. Review materials with a language teacher before commercial release.

## 🇩🇴 Dominican accent update

- **Authentic listening sample:** a 1:43 audio article about the Dominican flag by **DonovanP**, explicitly labeled **Dominican Spanish** at Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Es-Bandera_de_la_Rep%C3%BAblica_Dominicana-article.ogg . The audio is streamed from Commons and is not a voice-over of course dialogues.
- **Accent pointers:** on-screen explanations, in English, of syllable-final S weakening, reductions in conversational speech, and regional variation. The course keeps standard Spanish spelling and grammar; students should not write slang reductions.
- **Voice selection:** browser speech synthesis chooses `es-DO` if installed. If unavailable, the app explicitly tells the learner it is using another Spanish voice and does not claim it is Dominican. The majority of phrases **do not** have a verified native Dominican recording yet. Do not call the fallback voice or other Commons files authentic Dominican.
- **Videos:** Dominican-first mode prefers an `es-DO` synthetic device voice when available; otherwise it falls back with a transparent label. The animated characters are not yet dubbed with Dominican actors.
- **Textbook/workbook PDFs:** retained from the original edition. The new Dominican listening lab currently appears **in the app**; it has not been integrated into the PDFs.

The course still includes 40 lessons, 40 interactive scenes, and 400 exercises, and uses the same progress storage key so prior progress is not deleted.
