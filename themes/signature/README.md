# Signature

The theme for pranp.dev: a calm, warm editorial layout, serif headings, and a small AI agent drawn in dots on the home page.

- **Use it:** `theme: signature` in `hugo.yaml`.
- **Home page:** all of it comes from `content/_index.md`.
  - Body: the text before the first `##` is the intro, and each `##` heading becomes a section.
  - `production`: the left side of Featured work (`title`, `url`, `text`, `link`, and optional `points`).
  - `featured`: the projects on the right side, by file name. Without it, the first three by weight are shown.
- **The dotted agent:** `layouts/_partials/dot-agent.html`. Its colours are `--dot-a`, `--dot-b` and `--dot-off`.
- **Colours:** `assets/css/tokens.css`, each with a light and a dark value. Diagrams have their own copy in `assets/js/diagrams.js`.
- **Fonts:** Newsreader for everything you read, DM Sans for navigation and small details and JetBrains Mono for code, all served from `static/fonts`.
- **Pictures:** `assets/art/*.txt`. Each is 40 characters wide and 25 lines tall: `#` is a full dot, `o` is a small dot, `.` is empty.
  - A page uses the picture with the same name as its file, for example `mail-recon.txt` for `mail-recon.md`. Without one it uses `default.txt`.
  - To choose another, add `image: "cloud"` to the page. To use a photo, put it in the site's `assets/images` and add `image: "/images/photo.jpg"` (and `image_alt`).
  - Share previews: `assets/share/<file name>.png` (1200 by 630), or the page's photo, or `og.png`. These PNGs are exports, so they need re-exporting if the picture or title changes.
- **Tag names:** `computer-vision` is shown as "Computer vision". Names that need special capitals, such as OSINT, are listed in `layouts/_partials/tag-name.html`.
- **Share icons:** on projects, posts and notes. Add `share: false` to a page to hide them.
- **Brand files:** `static/brand`. The PNG icons and `og.png` are exports and need re-exporting if `mark.svg` changes.
