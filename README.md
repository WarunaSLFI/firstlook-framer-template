# Firstlook — Framer template for wedding videographers

A cinematic website template for wedding videographers and wedding film studios, built in [Framer](https://www.framer.com/). It will be published as a **free** template on the Framer Marketplace.

The demo studio is **Hollis & Wren Films**, a fictional two-person team in Lisbon that films weddings across Europe. All names, couples, venues, quotes and prices in the demo are made up.

> Status: **Planning.** Nothing is built in Framer yet. The live preview link and Marketplace link will go here once it ships.

## What's in the template (planned)

- **14 pages:** Home, Films, Film detail (CMS), Packages, About, Inquire, Thank-you, Journal, Journal post (CMS), Privacy, Terms, 404, How to edit, Design system
- **2 CMS collections:** Films and Journal, so it fits Framer's Basic plan
- **Film strip hero:** vertical films side by side (4 on desktop, 3 on tablet, 2 on phone), each with an instant first-frame poster, staggered starts and lazy loading; posters only for reduced motion. Watch the film opens the cinema lightbox
- **Letterbox showreel player:** black bars slide in, then the reel plays full screen
- **Light and dark mode:** one toggle, every color has both modes
- **Wordmark:** HOLLIS & WREN in Italiana caps with its swash ampersand, soft champagne foil in dark mode and warm ink in light mode, with a CINEMATIC WEDDING FILMS line in the footer. It stays live text, so you just type your own studio name.
- **Film rows:** big full-width stills with the couple's names, venue, a short quote and "Watch the film". The Films page switches to a grid on phones.
- **Hear the vows:** a small audio player with a bar waveform for a clip of the vows, plus one soft cream section on the dark Home page.
- **Inquiry form:** date, venue, guest count and package, ready for real leads
- **Agent Template:** Framer Agent skills (`/rebrand`, `/add-film`, `/packages`, `/design-system`, `/launch-check`) and a design system page

## Design

| | |
|---|---|
| Look | Dark, warm, filmic. One champagne accent. Real-looking wedding imagery with film grain. |
| Type | Instrument Serif (headings), Instrument Sans (everything else) |
| Corners | 4px on buttons, inputs and chips, 6px on cards. No pill shapes. |
| Motion | Framer's built-in effects first (appear with stagger, page transition, scroll, hover, overlay, carousel), plus small code pieces for smooth scroll, image reveal and parallax, masked heading lines and the hero film strip. All of it switches off for visitors who prefer reduced motion. |
| Breakpoints | Desktop 1200+, tablet 810–1199, phone up to 809 |

Full details: [`docs/spec.md`](docs/spec.md).

## Tech and how it's built

- **Framer** is where the design, CMS and pages live. Framer canvas designs can't be stored in git, so this repo holds everything around them.
- **Framer MCP** is used to build and edit the project from the terminal, with visual checks in the Framer editor.
- **Code components** (React + TypeScript) only where Framer has no native option, such as the light/dark toggle, a small audio player with a waveform and tracks (VowsPlayer), hover film previews (FilmPreview), a cinema lightbox (CinemaLightbox), the hero photo strip (PhotoStrip), a Films / Index switch (FilmsView). A tiny script in Site Settings → Custom Code applies the saved light/dark theme before the page paints, so it never flashes.
- **CMS content** is kept as JSON so it can be reviewed and re-imported.
- **Images** are demo content made for this template, with one shared film grade. Buyers replace them with their own films and photos.
- **Demo photos and films:** the six demo couples, their stills, film clips and social clips are made for this template. Replace them with your own work (Films collection: Cover, Gallery, Preview Video, Film URL).
- **Vows audio:** the demo Vows, Toast and Ambience clips are short placeholders made for this template (no voices). Replace them with your own couple's audio.
- **Video tips:** H.264 MP4 with fast start. Keep hover previews (5 second muted loops) and 9:16 social clips under 5 MB; lightbox films can be larger (about 10–12 MB) since they only load when opened. Use each clip's first frame as its poster.
- **Hero strip tips:** select Photo Strip in the hero and edit its Panels: up to 4 panels with 3 photos each, plus a Focus X per photo so faces and hands stay in frame. Use vertical 9:16 photos about 1080 × 1920. Fade, Hold, Zoom and Stagger set the pace; Show picks which panels appear per breakpoint (e.g. 1,3 on Phone).
- **Licenses:** the demo uses free Pexels clips, listed on Legal → Licenses with the fonts. Update that page when you swap in your own media.

## Edit once: studio details

Your studio name, email and city live in three tiny components: **Studio Name**, **Studio Email** and **Studio City**. Change each one once and the header, footer, hero, contact band, showreel label and inquire page all update. The booking year sits in the CTA Band component.

## SEO and sharing

- Every page has its own title and description. Film and Journal pages build theirs from the CMS (Title + SEO description) and use the Cover as the share image.
- Default share image: `assets/og-default.jpg`. Favicon: an H&W monogram that reads on light and dark browser tabs.
- Design System, Components, How to edit, thank-you and 404 pages are set to noindex and stay out of the sitemap.

## Agent skills

Ask Framer AI with these project skills (texts in `skills/`):
- `/design-system`: explains the tokens, text styles and calm rules.
- `/add-film`: adds a film to the CMS with every field, alt text and SEO line.
- `/rebrand`: swaps name, colours, fonts and contact details safely.
- `/calm-check`: checks a page for the 2 fonts (plus Italiana for the wordmark only), few labels, 4/6px corners and no pills.

## Repo layout

```
docs/
  spec.md                      Template spec: pages, sections, CMS, design system, motion, SEO, listing
copy/                          Page copy (added during the build)
cms/                           CMS seed data as JSON (added during the build)
skills/                        Framer project skills: /design-system, /add-film, /rebrand, /calm-check
assets/                        Default share image (1200x630), favicon and Apple touch icon
components/                    Code components (.tsx) (added during the build)
listing/                       Marketplace cover, previews and description (added at launch)
CHANGELOG.md
```

## License

© Waruna Bandara Rathnamalala. All rights reserved. The template itself will be free to use through the Framer Marketplace under Framer's terms. The files in this repo are shared to show the work and are not licensed for reuse.
