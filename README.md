# avv-va.github.io

Ava Abderezaei's research website, built with [Eleventy (11ty)](https://www.11ty.dev/).
The design is adapted from the [Newsprint](https://github.com/brennanbrown/newsprint) theme; the Gallery page follows [The Interesting Times](https://github.com/ohduran/the-interesting-times).

## Preview locally

You need [Node.js](https://nodejs.org/) 18 or newer.

```bash
npm install   # first time only
npm start     # builds the site and serves it with live reload
```

Open <http://localhost:8080>. Pages reload automatically when you save a file. Press `Ctrl+C` to stop.

`npm run build` writes the finished site to `_site/` without starting a server.

## Deploying

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Where things live

```
src/
  _data/site.json        site title, email, Google Scholar / GitHub / LinkedIn links
  _data/navigation.json  the three nav links
  index.md               About page (the homepage)
  publications/          one Markdown file per paper
  gallery/               one Markdown file per gallery entry
  gallery/images/        gallery photos
  images/                other images (e.g. your portrait)
  css/                   styles
  _includes/             page templates
```

## How to…

### Edit the About page

1. Open `src/index.md`.
2. Edit the text below the second `---` line. It's ordinary Markdown.
3. To set your portrait:
   1. Put the photo in `src/images/`, e.g. `src/images/portrait.jpg`.
   2. Set `portrait: /images/portrait.jpg`.
4. The site title and the URLs behind the links on the About page (Google Scholar, GitHub, LinkedIn, email) are in `src/_data/site.json`.

### Add a publication

1. Copy an existing file in `src/publications/`. Name it `YYYY-MM-DD-short-name.md`.
2. Edit the front matter:
   ```yaml
   ---
   title: "Paper title"
   date: 2026-05-01            # decides the order (newest first)
   authors: "First Author, Ava Abderezaei, ..."
   venue: "ICRA 2026"
   status: "Under review"      # optional: small label next to the title; delete once accepted
   links:                      # shown under the entry; add or delete any
     - label: "Paper"
       url: "https://arxiv.org/abs/..."
     - label: "Code"
       url: "https://github.com/..."
     - label: "Data"
       url: "https://..."
     - label: "Video"
       url: "https://www.youtube.com/watch?v=..."
   ---
   ```
3. Save. The paper appears on the Publications page automatically. By default papers don't get their own page; anything below the front matter (e.g. the abstract) is just kept for reference.

**To give a paper its own website page** (like `src/publications/2024-07-11-sfrrt.md`), add these lines to its front matter and a `Website` link pointing to the same address:
```yaml
layout: layouts/publication.njk
permalink: /short-name/
navSection: /publications/
links:
  - label: "Website"
    url: "/short-name/"
```
Everything below the front matter (abstract, embedded videos, images) is then shown on that page.

### Add a gallery entry

1. Shrink the photo. Put the new photos in a folder, then run:
   ```bash
   python3 scripts/prepare_photos.py ~/Desktop/new-photos src/gallery/images
   ```
   This converts HEIC to JPEG, resizes to 1200px, strips all metadata, and prints the date each photo was taken.
   Rename the output file if you like, e.g. `lab-visit.jpg`. (Needs macOS and Pillow: `pip3 install pillow`.)
2. Create `src/gallery/YYYY-MM-DD-some-title.md`, using the date the script printed:
   ```yaml
   ---
   title: "Lab visit"          # not shown on the page; just a label for you
   date: 2026-12-01
   image: /gallery/images/lab-visit.jpg
   summary: "One sentence, shown as a quote under the photo."
   ---

   A few sentences about the photo.
   ```
3. Save. Entries are sorted by `date`, newest first. Photos show in black and white and turn to color on hover.

To add a summary or text to an existing entry, open its file in `src/gallery/`, remove the `#` in front of `summary:`, and write below the closing `---`.

## License

The site's code is adapted from Newsprint (© 2025 Brennan Brown) and is licensed under the **GNU AGPL-3.0**; see `LICENSE`.
The gallery styles are adapted from The Interesting Times (© 2019 Alvaro Duran, MIT); its notice is kept in `src/css/layouts/gallery.css`.
The site's content (text, publications, photos) is © Ava Abderezaei, all rights reserved.
