# Felsökaren

Skolapp för teknik åk 7–9: delarna i tekniska system och var felet sitter.
Femton uppgifter i tre nivåer — mobilnät, elnät, vatten, järnväg och internet.

- `public/` – hela appen (statisk, inga beroenden)
- `public/ljud/` – förinspelade mp3 med rösten omni, `lines.js` + `rosten.js`
- `mp3.py` / `run_mp3.py` – genererar röstfilerna ur `public/data.js`
- `gor_ikon.py` – ikoner och favicon
- `verify.cjs` – `node verify.cjs` kontrollerar data, rösttäckning och regler

Publicerad på https://felsokaren.shipholm.dev · Lgr22 TK.7-9.2.1
