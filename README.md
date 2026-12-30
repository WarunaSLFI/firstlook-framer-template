# Firstlook — Framer template for wedding photographers

A calm, editorial website template for wedding photographers and small photo studios, built in [Framer](https://www.framer.com/). It will be published as a **free** template on the Framer Marketplace.

The demo studio is **Hollis & Wren**, a fictional two-person team in Lisbon that photographs weddings across Europe. All names, couples, venues, quotes and prices in the demo are made up.

> Status: **Built, in final pre-launch checks.** The Marketplace link will go here once it ships.

**Setup guide:** after you remix, open the **How to edit** page (linked in the footer next to Privacy, Terms and Licences). It walks you through brand, stories, photos, the form and launch, with a ready prompt for each Agent skill.

## What's in the template

- **16 page layouts:** 14 static pages (Home, Stories, Packages, About, Enquire, Thank-you, Journal, Privacy, Terms, Licences, 404, How to edit, Design system, Components) and 2 CMS pages (Story, Journal post), plus three tiny forward pages for old links
- **2 CMS collections:** Stories and Journal, so it fits Framer's Basic plan
- **Photo hero:** four tall couple photos side by side on desktop. A tablet shows 2 of them upright and all four when it is held sideways. On phones it is one full-width photo that slides through all four (swipe works; it stays still for reduced motion and Pause motion). Each photo has its own Focus X, so faces stay whole.
- **Photos only:** the demo has no video or audio files, so pages stay light and fast. View the story opens the story lightbox.
- **Stories:** each wedding is a story with four photos (F1–F4), a short written story, a gallery and a quote. The gallery shows the other photos of the day (never the cover again): the first one full width, the rest two in a row, no photo cropped; a click opens the big view. Story pages live at /stories/your-couple.
- **Little moments:** five vertical photo cards (Moment Card) with a slow, staggered zoom.
- **Optional film link:** if you also offer film, paste a Vimeo or YouTube link in a story's Film URL. The story page then shows a “Watch film” button that loads the player only after a click. Leave it empty and nothing about film shows anywhere.
- **Light and dark mode:** one toggle, every colour has both modes
- **Wordmark:** HOLLIS & WREN in Italiana caps with its swash ampersand, soft champagne foil in dark mode and warm ink in light mode, with a WEDDING PHOTOGRAPHY line in the footer. It stays live text, so you just type your own studio name.
- **Story rows:** big full-width photos with the couple's names, venue, a short quote and "View gallery", which opens the photo gallery on every screen size. The Stories page (/stories) switches to a grid on phones.
- **Working with other suppliers:** Packages explains how you work with the couple's planner and videographer, and the Home FAQ answers "Do you work alongside videographers?".
- **Enquiry form:** names, email, date, venue, package, optional guest count and budget, and a short note. Every package button opens it with that package picked, open months in the example availability list carry the month over (couples pick the exact day), and the package calculator sends its estimate along. A small Demo Form Lock keeps sending off in the demo until you connect your inbox and switch Sending on.
- **Package calculator:** pick a package and add-ons to see an estimate and the deposit (30% by default), then "Enquire with this". Prices live in its controls and hide with one switch, like the package cards.
- **Agent Template:** sixteen Framer Agent skills (`/rebrand`, `/add-story`, `/swap-photos`, `/packages`, `/connect-form`, `/add-testimonial`, `/add-journal`, `/new-page`, `/translate`, `/voice`, `/design-system`, `/calm-check`, `/seo-check`, `/accessibility-check`, `/speed-check`, `/launch-check`), a Start here list on How to edit with a ready-to-copy prompt for every skill (the five most useful first), and a design system page

## Design

| | |
|---|---|
| Look | Light first, warm, calm. One champagne accent. A dark look is one tap away. |
| Type | Instrument Serif (headings), Lato (everything else), Italiana (wordmark only). Code components read the text font from one CSS variable, `--fl-text-font` (fallback Lato). |
| Corners | 4px on buttons, inputs and chips, 6px on cards. No pill shapes. |
| Motion | Framer's built-in effects first (appear with stagger, page transition, scroll, hover, overlay, carousel), plus small code pieces for smooth scroll, image reveal and settle, masked heading lines, a photo-only card zoom, a reading line on story and journal pages and the hero photo strip. All of it switches off for visitors who prefer reduced motion. |
| Breakpoints | Desktop 1200+, tablet 810–1199, phone up to 809 |

Full details: [`docs/spec.md`](docs/spec.md).

## Tech and how it's built

- **Framer** is where the design, CMS and pages live. Framer canvas designs can't be stored in git, so this repo holds everything around them.
- **22 code files** (React + TypeScript) only where Framer has no native option: 15 components with editable controls (light/dark toggle, FilmPreview, CinemaLightbox, PhotoStrip, FilmWall, FilmsView, FilmEmbed, Form Prefill, MenuHelper, MotionPause, SmoothScroll, ReadingLine, DemoFormLock, AvailabilityList, PackageCalculator) and 7 override files for motion, accessibility, the story gallery and the footer year. A tiny script in Site Settings → Custom Code applies the saved light/dark theme before the page paints, so it never flashes, and a site-wide Skip to content link appears on keyboard focus.
- **CMS content** (stories and journal posts) lives in Framer. It is not in this repo.
- **Demo media:** Demo photos are placeholders made for this template. Replace them with your own work before you publish. (Stories collection: Cover, Photo 2–4, Gallery; Moment Card: Still; Photo Strip: Panels; About and Journal images.)
- **Social links:** the footer shows Instagram, Pinterest and TikTok as placeholder links. Each is a Social Link with a Link, a Label and a variant per network (Vimeo, YouTube, Facebook, LinkedIn, X, Threads, WhatsApp and Email are ready too).
- **Light and dark:** the header switch changes the whole site and remembers the visitor's choice. It also works when the page styles load after the switch (for example in the Framer preview).
- **Photo tips:** 16:9 photos at least 2400 px wide (Little moments photos at least 1080 × 1920), JPG around 80–85 quality. Framer serves smaller AVIF/WebP copies automatically. Give every photo real alt text.
- **Hero strip tips:** select Photo Strip in the hero and edit its Panels: one vertical photo per panel (at least 1200px wide, about 1500 × 2700) and a Focus X so faces stay in frame. Show picks which panels appear per breakpoint (e.g. 1,3 on Tablet), and All sideways brings all of them back on a tablet held sideways; keep the layer names in the hero, that layout uses them. Arrange = Slider turns the phone hero into a swipeable slider. Focus Y at 0% keeps the top of every photo, so hair is never cut; on phone, Space above sets where the photo starts under the header.
- **Licences:** Legal → Licences covers the photos and the fonts. Update it if you add stock photos.

## Edit once: studio details

Your studio name, email and city live in three tiny components: **Studio Name**, **Studio Email** and **Studio City**. Change each one once and the header, footer, hero, contact band and Enquire page all update. The booking year sits in the CTA Band component.

## SEO and sharing

- Every page has its own title and description. Story and Journal pages build theirs from the CMS (Title + SEO description) and use the Cover as the share image.
- Default share image: set in Site Settings, with a copy in `assets/og-default.jpg`. Favicon: an H&W monogram that reads on light and dark browser tabs.
- Design System, Components, How to edit, thank-you and 404 pages are set to noindex and stay out of the sitemap.

## Agent skills

Ask Framer AI with these project skills. The texts in `skills/` are the same as in Framer, only without the links to layers and styles:
- `/rebrand`: turns the template into your studio: name, wordmark, colours, fonts, photos, contact details and demo labels.
- `/add-story`: adds a wedding story (four photos, optional film link) with every field, alt text and SEO line.
- `/packages`: changes package names, prices, rows, add-ons or the deposit and keeps cards, comparison table, add-ons, calculator, FAQ, How it works and the form in sync.
- `/voice`: writes or rewrites copy in the calm UK English house style.
- `/seo-check`: checks titles, descriptions, CMS SEO fields, alt text, share image, favicon and hidden helper pages.
- `/launch-check`: checks placeholders, form recipient, film links, SEO, share image, prices and small phones before you go live, then runs `/seo-check`, `/accessibility-check` and `/speed-check`.
- `/design-system`: explains the tokens, text styles and components, and builds new sections that match.
- `/calm-check`: checks a page for the 2 fonts (plus Italiana for the wordmark only), few labels, 4/6px corners, no pills and steady hovers.
- `/swap-photos`: swaps any photo for your own and keeps crops, focal points and alt text right.
- `/add-journal`: adds a journal post with an SEO title under 60 characters, excerpt, cover and body.
- `/add-testimonial`: adds or edits a kind-words quote with names, venue and initials.
- `/connect-form`: connects the enquiry form to your inbox or a webhook and turns the demo lock off.
- `/new-page`: builds a new page or section from the template's own components and styles.
- `/translate`: adds a second language with Framer Localization.
- `/accessibility-check`: checks skip link, focus, labels, alt text, headings, contrast and motion settings.
- `/speed-check`: checks image sizes, loading and loops to keep phone Lighthouse at 75 or more.

New to the Framer Agent? Open How to edit → Start here: all 16 skills with a ready-to-copy prompt each, starting with /design-system, /rebrand, /add-story, /swap-photos and /launch-check.

## Repo layout

```
docs/
  spec.md                      Template spec: pages, sections, CMS, design system, motion, SEO, limits
skills/                        Framer project skills (16), one .md file each
assets/                        Default share image (1200x630), favicon and Apple touch icon
components/                    The 22 code files (.tsx), the same as in Framer
CHANGELOG.md
```

## License

© Waruna Bandara Rathnamalala. All rights reserved. The template itself will be free to use through the Framer Marketplace under Framer's terms. The files in this repo are shared to show the work and are not licensed for reuse.
