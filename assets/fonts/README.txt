FONT FILES — drop your font files here.

The site uses different fonts for English vs. Simplified Chinese.
Each of the 3 font modes maps to one English face and one Chinese face:

  Mode        English (Latin)   Chinese (简体中文)
  ----------  ----------------  ------------------
  Default     Helvetica         方正楷体  (FZ KaiTi)
  Chonburi    Chonburi          方正黑体  (FZ HeiTi)
  P22 Mucha   P22 Mucha         杨任东竹石体 (YRDZST)

English fonts:
  - Helvetica  -> system font, nothing to add.
  - Chonburi   -> loaded automatically from Google Fonts.
  - P22 Mucha  -> commercial; add a file (see below).

Add font files here (any extension; .woff2 is best for the web).
Name them EXACTLY as shown:

  assets/fonts/P22Mucha.woff2     (or .woff / .otf / .ttf)   -> P22 Mucha
  assets/fonts/FZKaiti.woff2      (or .otf / .ttf)           -> 方正楷体
  assets/fonts/FZHeiti.woff2      (or .otf / .ttf)           -> 方正黑体
  assets/fonts/YRDZST.woff2       (or .otf / .ttf)           -> 杨任东竹石体

Notes:
  - The Chinese fonts also try to use a copy already installed on the
    viewer's system first (via CSS local()), so if 方正楷体 / 方正黑体 are
    installed they work even without a file here.
  - 杨任东竹石体 has no common system install, so add the file you have.
  - If any file is missing, that font gracefully falls back to a similar
    system font — nothing breaks.
  - Different file name? Either rename it to the above, or edit the
    @font-face src paths in  assets/css/site-controls.css
