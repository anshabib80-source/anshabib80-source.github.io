# Anas Habib portfolio

Static site. No build step, no dependencies. Open `index.html` and it runs.

```
index.html    the page, Arabic by default with every string also stored in English
styles.css    all styling
script.js     language switch, tabs, filters, reveal on scroll, hero canvas, terminal
portrait.jpg  960x1280 photo used in full in the hero panel
README.md     this file
```

## Language

Arabic (RTL) is the default. The header holds a two-state switch (`عربي | EN`); the
active one is filled in lime. Clicking either side swaps every string, the page title,
the meta description, `<html lang>` and `<html dir>`, and the choice is remembered in
the browser (localStorage), so a reload keeps the last language. Every translatable
element carries both strings:

```html
<h2 data-ar="التحقيقات" data-en="Investigations">التحقيقات</h2>
```

To change wording, edit the `data-ar` and `data-en` values together. Keep the Arabic
inside the element as well, so the page is right with JavaScript off.

Two rules keep the Arabic readable:

- Never put letter-spacing or `text-transform: uppercase` on Arabic text: tracking
  pulls the joined letters apart. `styles.css` resets both on `html[lang="ar"] [data-ar]`,
  so new Arabic copy inherits the fix. Latin-only labels (the hero role line, card
  numbers, artefact visuals) keep their tracking.
- Arabic must never fall back to a Latin or monospace face. `--sans`, `--disp` and
  `--mono` all list IBM Plex Sans Arabic, so an Arabic word inside a mono label still
  renders joined.

The hero name carries `data-br`: a `|` in the `data-ar` / `data-en` value marks where
the line breaks, which keeps the full name on two balanced lines at every width.

## Put it online

### GitHub Pages (free, 2 minutes)

1. New public repo, e.g. `portfolio`, upload the files so they sit in the repo root
   (not inside a folder).
2. Settings -> Pages -> Source: "Deploy from a branch" -> Branch: `main`, folder `/ (root)` -> Save.
3. After a minute it is live at `https://anshabib80-source.github.io/portfolio/`.

### Vercel (free, custom domain friendly)

1. vercel.com -> Add New -> Project -> import the same repo.
2. Framework Preset: **Other**. Build command: empty. Output directory: empty.
3. Deploy. Every push to `main` redeploys.

You do not need both.

## Things to update as they happen

- **TryHackMe numbers** live in `section#thm`. Ranking, capability score, league,
  streak, questions answered and the completed paths are copied from the public
  profile. Update them when they move.
- **New project**: there is a ready card block inside the `ADD A PROJECT` comment at
  the top of `<div class="panels">`. Paste it above the `NEW PROJECT CARD GOES HERE`
  marker in whichever panel it belongs to (`#p-endpoint`, `#p-network`, `#p-logs`),
  then fill in both languages. A new category needs a copy of a whole
  `<div class="panel">` block plus its tab button, with new ids.
- **New certificate**: copy one `<article class="cert">` block in `#certGrid`, set
  `data-cat` to `fortinet`, `coursera`, `thm` or `other` so the filter chips work, and
  swap the link. A card with a preview button also needs an entry in `DATA` in
  `script.js`.
- **New repository**: add one `<li><details class="repo">` block to `.repo-list` in
  `#project`. The summary holds the name, the one-line description and the tech; the
  body holds a `<dl class="repo-facts">` with four rows (scenario, what I did, what I
  found, what it proves) and the repo link. `<details>` needs no JavaScript, and every
  field takes `data-ar` / `data-en`. The four there now are every public repo on the
  account. Keep the facts to what the repository's own README and files say.
- **Certifications on the page**: Google Cybersecurity and the EC-Council SOC course
  (both Coursera, both with a verification link), Fortinet NSE 4 (Credly), and the three
  TryHackMe paths as path certificates. The FortiOS 7.6 Administrator badge is the course
  badge and sits with the training. The figures band says `02` professional
  certifications; keep that number in step with the cards.
- **Rooms completed**: TryHackMe does not show a public room count, so the site does
  not claim one. Leave it out unless a number becomes visible on the profile.

## Swapping the photo

The hero panel is a 3:4 rounded rectangle, so `portrait.jpg` should be a 3:4 image
(960x1280 is what is there now). Replace it with the same filename and the panel keeps
its shape; a different aspect ratio needs the `aspect-ratio` on `.portrait` in
styles.css updated to match.

## Notes

- Motion (canvas network, orbit rings, reveal, tilt, terminal) is skipped when the
  visitor's system asks for reduced motion.
- The page is complete with JavaScript off: the reveal effect is only added by JS.
- Colours: ground `#0a0c0d`, ink `#f2f0e8`, accent `#d9fc59`, alert `#ff6b4a`.
  Type: IBM Plex Sans Arabic, Space Grotesk (Latin display), IBM Plex Mono (labels).
