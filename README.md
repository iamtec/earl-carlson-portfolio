# Earl Carlson — portfolio

A static, single-page portfolio in the "lab report" print direction. No build step, no dependencies.

## Structure

- `index.html` — the main site: name, project accordion and pinned About/Career column. Styles and scripts are inline.
  Since 2026-12-10 this is the former `revised.html` (content changes from the Dec 2026 portfolio review, gray lead-ins,
  a fade-and-rise open, a lightbox for row pictures). The change list and open questions are in `revisions.md`.
  `layouts/01c.html` redirects here, and so does `revised.html`.
- `index-previous.html` — the main page as it stood on 2026-12-10 before the switch. Frozen, noindex, for reference.
- `revised-docker-alt.html` — the 2026-12-10 `index.html` with an alternative open Docker row (notes left, pictures right,
  a short gray rule above, more room around it). Frozen for comparison; see the CSS block marked #230.
- `todo.js` — TEMP launch to-do panel (slide-out tab on the right). Remove it with the TEMP-SHOW-ALL block before launch.
- `lab-report.html` — the previous "lab report" site: homepage plus four case studies, shown by URL hash
  (`#docker`, `#digitalocean`, `#facebook`, `#nokia-rebel`). The layout trials link to it for case studies.
- `one-page.html`, `layouts/` — other versions and layout trials, still live.
- `assets/` — portrait and case-study images (JPEG).
- `resume.html` — the resume in the site's style. Prints to a plain, single-column page.
- `resume.pdf` — that page printed to PDF (2 pages, real text, no images) for ATS uploads.
- `brief.html` — the design brief and changelog.
- `tools/build_preview.py` — builds the single-file claude.ai preview pages (see below).

Fonts load from Google Fonts (Archivo, Courier Prime).

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Before making it public

- Facebook case: research participants' faces are shown. Confirm consent.
- Docker case: names a colleague (Sean Brady) and internal personas.
- DigitalOcean case: hero image is still a stand-in.
- Docker case: draft copy is marked `class="guess"` (dashed pink underline). Confirm or rewrite each, then remove the class. Nine image stand-ins still need real images.

## Regenerating the resume PDF

Open `resume.html` in Chrome, Print, Destination "Save as PDF", Margins "Default", and turn Headers and footers off.
The print styles handle the rest (white page, no effects, flags hidden).

## Updating the claude.ai previews

`index.html` and `resume.html` are the source. Edit them directly, then:

```sh
python3 tools/build_preview.py      # writes preview/site.html and preview/resume.html (gitignored)
```

That inlines the images, strips the page wrapper and points the site/resume links at the preview URLs.
Publish `preview/site.html` to https://claude.ai/artifact/X2g3E3G8hun9Q9xPR8913J and
`preview/resume.html` to https://claude.ai/artifact/WrSSytJAjf86BDZnV5FzjN.
