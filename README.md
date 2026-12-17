# Firstlook — Framer template for wedding photographers

A calm, editorial website template for wedding photographers and small photo studios, built in [Framer](https://www.framer.com/). It will be published as a **free** template on the Framer Marketplace.

The demo studio is **Hollis & Wren**, a fictional two-person team in Lisbon that photographs weddings across Europe. All names, couples, venues, quotes and prices in the demo are made up.

> Status: **Built, in final pre-launch checks.** The Marketplace link will go here once it ships.

**Setup guide:** after you remix, open the **How to edit** page (linked in the footer next to Privacy, Terms and Licences). It walks you through brand, stories, clips, the form and launch, with a ready prompt for each Agent skill.

## What's in the template

- **16 page layouts:** 14 static pages (Home, Films, Packages, About, Enquire, Thank-you, Journal, Privacy, Terms, Licences, 404, How to edit, Design system, Components) and 2 CMS pages (Film story, Journal post), plus two tiny forward pages for old links
- **2 CMS collections:** Films and Journal, so it fits Framer's Basic plan
- **Hero video panels (demo):** four tall panels side by side (2 on tablet and phone), each playing a short muted loop. Photo 1 of each panel is the poster and shows first; the clip loads after the page, plays only while on screen, and lighter phone clips are used on phones. Reduced motion, Save-Data and Pause motion keep the posters only. Set with Hero media = Panel videos (a Clip and Phone clip per panel).
- **Photo strip hero:** tall photo panels side by side (4 on desktop, 2 on tablet and phone), each slowly crossfading through 3 photos with a gentle zoom, staggered so they never change together; the first photo only for reduced motion. View the story opens the story lightbox. Optional **Hero media = Video**: one muted background loop (MP4/WebM upload or a Vimeo/YouTube link) with a poster first, a lighter phone file or the poster on phones, and the poster only for reduced motion, Save-Data and Pause motion.
- **Film-first, still light:** short muted clips (hero, Little moments and every story) only load when they are seen, hovered or played, so pages stay fast.
- **Moment and story clips (demo):** the Little moments cards play a short muted loop while on screen, with the card photo as the poster. Stories with a clip play it on hover on desktop film rows, and the story page shows a “Play sample clip · 0:08” button (the length is read from the file) that opens a plain player (normal controls, sound off to start). It always plays when clicked; reduced motion and Pause motion only stop the automatic previews. Clips only load when seen, hovered or clicked, phones get lighter clips, and reduced motion, Save-Data and Pause motion keep the photos.
- **Story films:** each story page opens with its film: a poster and a “Play sample clip · 0:08” button that opens a clean player (play/pause, thin progress bar, time, sound, full screen). Add a Vimeo or YouTube link for a full film instead. Four photos from the day follow in a contact sheet
- **Light and dark mode:** one toggle, every colour has both modes
- **Wordmark:** HOLLIS & WREN in Italiana caps with its swash ampersand, soft champagne foil in dark mode and warm ink in light mode, with a WEDDING PHOTOGRAPHY line in the footer. It stays live text, so you just type your own studio name.
- **Film rows:** big full-width stills with the couple's names, venue, a short quote and "View gallery"; on desktop, hovering a still plays a muted preview (a small "Preview" tag shows which ones have one). The Stories page (/films) switches to a grid on phones.
- **Hear the vows:** a small audio player with a bar waveform for a clip of the vows, plus one soft cream section on the dark Home page.
- **Enquiry form:** names, email, date, venue, package, optional guest count and budget, and a short note. Every package button opens it with that package picked, open months in the example availability list carry the month over (couples pick the exact day), and the package calculator sends its estimate along. A small Demo Form Lock keeps sending off in the demo until you connect your inbox and switch Sending on.
- **Package calculator:** pick a package and add-ons to see an estimate and the deposit (30% by default), then "Enquire with this". Prices live in its controls and hide with one switch, like the package cards.
- **Agent Template:** sixteen Framer Agent skills (`/rebrand`, `/add-story`, `/swap-photos`, `/packages`, `/connect-form`, `/add-testimonial`, `/add-journal`, `/new-page`, `/translate`, `/voice`, `/design-system`, `/calm-check`, `/seo-check`, `/accessibility-check`, `/speed-check`, `/launch-check`), a Start here list on How to edit with a ready-to-copy prompt for every skill (the five most useful first), and a design system page

## Design

| | |
|---|---|
| Look | Dark, warm, filmic. One champagne accent. Real-looking wedding imagery with film grain. |
| Type | Instrument Serif (headings), Instrument Sans (everything else) |
| Corners | 4px on buttons, inputs and chips, 6px on cards. No pill shapes. |
| Motion | Framer's built-in effects first (appear with stagger, page transition, scroll, hover, overlay, carousel), plus small code pieces for smooth scroll, image reveal and parallax, masked heading lines, a photo-only card zoom, a reading line on story and journal pages and the hero photo strip. All of it switches off for visitors who prefer reduced motion. |
| Breakpoints | Desktop 1200+, tablet 810–1199, phone up to 809 |

Full details: [`docs/spec.md`](docs/spec.md).

## Tech and how it's built

- **Framer** is where the design, CMS and pages live. Framer canvas designs can't be stored in git, so this repo holds everything around them.
- **21 code files** (React + TypeScript) only where Framer has no native option: 16 components with editable controls (light/dark toggle, VowsPlayer, FilmPreview, CinemaLightbox, PhotoStrip, FilmWall, FilmsView, FilmEmbed, Form Prefill, MenuHelper, MotionPause, SmoothScroll, ReadingLine, DemoFormLock, AvailabilityList, PackageCalculator) and 5 override files for motion and accessibility. A tiny script in Site Settings → Custom Code applies the saved light/dark theme before the page paints, so it never flashes, and a site-wide Skip to content link appears on keyboard focus.
- **CMS content** is kept as JSON so it can be reviewed and re-imported.
- **Demo media:** Demo photos and clips are placeholders made for this template. Replace them with your own work before you publish. (Films collection: Cover, Photo 2–4, Gallery, Clip, Clip (phone); Reel Card: Still and Clip; hero: Photo Strip panels.) Set a focal point on the faces of every story photo.
- **Clip tips:** Moment cards (Reel Card): add a Clip (vertical, about 540 × 960, a few seconds, muted, under 0.5 MB) and a Phone clip (about 360 × 640); the Still stays as the poster. Stories (CMS › Films): add a Clip (16:9, about 1280 × 720, 6–10 s, under 1.5 MB) and a Clip (phone) (about 854 × 480). Leave them empty and the story page shows the cover photo as a still. A Film URL (Vimeo or YouTube) still works and is used instead of the Clip on the story page. Use H.264 MP4 with no audio track.
- **Vows audio:** the demo Vows, Toast and Ambience clips are short placeholders made for this template (no voices). Replace them with your own couple's audio.
- **Photo tips:** 16:9 photos about 2400 px wide (social photos 1080 × 1920), JPG around 80–85 quality. Framer serves smaller AVIF/WebP copies automatically. Give every photo real alt text.
- **Hero strip tips:** select Photo Strip in the hero and edit its Panels: up to 4 panels with 3 photos each, plus a Focus X per photo so faces and hands stay in frame. Use vertical 9:16 photos about 1080 × 1920. Fade, Hold, Zoom and Stagger set the pace; Show picks which panels appear per breakpoint (e.g. 1,3 on Phone). For a video hero, set Hero media to Video, add a Poster (Focus X / Y), then a Video file (under 8 MB) or a Vimeo/YouTube link, and optionally a Phone video (under 3 MB). For video panels, set Hero media to Panel videos and give each panel a Photo 1 (the clip's first frame, used as the poster), a Clip (vertical, about 720 × 1280, 1–2 MB, 6–10 s loop) and a Phone clip (about 540 × 960, under 1 MB). Phone panels are narrow, so if a face moves, cut the phone clip around it and add its first frame as Phone poster, with Phone focus X to set the crop on phones (default 50, the centre).
- **Licences:** Legal → Licences covers the photos, the sample sound and the fonts. Update it if you add stock photos or music.

## Edit once: studio details

Your studio name, email and city live in three tiny components: **Studio Name**, **Studio Email** and **Studio City**. Change each one once and the header, footer, hero, contact band and Enquire page all update. The booking year sits in the CTA Band component.

## SEO and sharing

- Every page has its own title and description. Film and Journal pages build theirs from the CMS (Title + SEO description) and use the Cover as the share image.
- Default share image: `assets/og-default.jpg`. Favicon: an H&W monogram that reads on light and dark browser tabs.
- Design System, Components, How to edit, thank-you and 404 pages are set to noindex and stay out of the sitemap.

## Agent skills

Ask Framer AI with these project skills (texts in `skills/`):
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
  spec.md                      Template spec: pages, sections, CMS, design system, motion, SEO, listing
copy/                          Page copy (added during the build)
cms/                           CMS seed data as JSON (added during the build)
skills/                        Framer project skills (16), one .md file each
assets/                        Default share image (1200x630), favicon and Apple touch icon
components/                    Code components (.tsx) (added during the build)
listing/                       Marketplace cover, previews and description (added at launch)
CHANGELOG.md
```

## License

© Waruna Bandara Rathnamalala. All rights reserved. The template itself will be free to use through the Framer Marketplace under Framer's terms. The files in this repo are shared to show the work and are not licensed for reuse.
