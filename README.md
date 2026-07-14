# Prompt Engineering & Income Bundle — Landing Page

A single-page marketing site for Taiwo Ajayi's five-book bundle, built as
plain HTML/CSS/JS with no build step or framework required.

## File structure

```
├── index.html              Main page (all content lives here)
├── css/
│   └── style.css           All site styles
├── js/
│   └── script.js           Terminal typing animation, accordion, scroll reveal
├── images/
│   ├── PROMPT_ENGINEERING_FOR_BEGINNERS.jpg
│   ├── PROMPT_ENGINEERING_FOR_DEVELOPERS_Cover_Page.jpg
│   ├── PROMPT_ENGINEERING_FOR_DATA___BUSINESS_ANALYTICS.jpg
│   ├── PROMPT_ENGINEERING_FOR_TEACHERS.jpeg
│   ├── HOW_TO_BUILD_MULTIPLE_STREAMS_OF_INCOME_COVER_PAGE.jpg   (5 book covers)
│   ├── logo.svg             Header/footer logo (scalable)
│   ├── logo-mark.png        Master 512×512 monogram (used in the Author section)
│   ├── favicon.ico          Multi-size .ico (16/32/48/64/256)
│   ├── favicon-16.png / favicon-32.png / favicon-48.png
│   ├── apple-touch-icon.png (180×180, for iOS home screen)
│   └── icon-192.png / icon-512.png (Android / PWA manifest icons)
├── site.webmanifest         PWA manifest referencing the icons above
├── robots.txt               Allows all crawlers, points to sitemap.xml
├── sitemap.xml              Single-URL sitemap for the page
└── README.md                This file
```

Everything is relative-pathed, so the folder can be opened locally
(`index.html` directly in a browser) or deployed as-is to any static host.

## Before you go live

1. **Domain** — `robots.txt`, `sitemap.xml`, and the `<meta property="og:url">`
   / `<link rel="canonical">` tags in `index.html` currently use the
   placeholder `https://www.taiwoajayibooks.com/`. Replace this with your
   real domain everywhere it appears (3 files).

2. **Checkout links** — Every purchase button is a placeholder right now:
   - The 5 individual "Buy this book" buttons in `index.html` (inside
     `#shelf`) each have a `data-book="…"` attribute (`beginners`,
     `developers`, `analytics`, `teachers`, `income`) so you can identify
     which button is which. Replace each `href="#"` with that book's
     Gumroad (or other) checkout URL.
   - The bundle CTA button has `id="checkout-link"` inside `#bundle` —
     replace its `href="#"` with the bundle's checkout URL.

3. **Prices** — Individual book prices ($15 / $27 / $25 / $18 / $10) and the
   bundle price ($30, "$95 if bought separately") are plain text in
   `index.html` — search for `price` or `$` to find and edit them.

4. **Gumroad product ID** — if you're linking to Gumroad, double check the
   product ID for the bundle matches the one currently live (a mismatch was
   flagged in earlier work on this bundle).

## Editing content

- All copy (headlines, book descriptions, author bio) lives directly in
  `index.html` — no templating, just edit the text between tags.
- Colors, type, and spacing are controlled by CSS custom properties at the
  top of `css/style.css` (`:root { --bg, --gold, --ink, … }`) — change a
  variable once and it updates everywhere it's used.
- The hero's typing animation and the list of book covers used in the
  "Inside Each One" accordion are both driven by `js/script.js` if you need
  to add or reorder books later.

## Assets & credits

- **Book covers**: supplied source images, compressed to web-friendly JPEGs.
- **Logo / favicon**: generated in-house as a simple gold-on-navy "TA"
  monogram to match the book covers' brand palette — feel free to replace
  `images/logo.svg` and the favicon files with a professionally designed
  mark later; every reference to them lives in `index.html`'s `<head>` and
  the header/footer `<a class="brand">` blocks.
- **Fonts**: Fraunces (display), Inter (body), and IBM Plex Mono (labels/UI),
  all loaded from Google Fonts — no local font files are bundled.

## Browser support

Modern evergreen browsers (Chrome, Safari, Firefox, Edge). The page
respects `prefers-reduced-motion` and remains usable with JavaScript
disabled (styling and images still render; the typing animation and
accordion open/close simply won't run).
