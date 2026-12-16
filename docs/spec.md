# Firstlook — template spec

A calm, cinematic Framer website template for wedding videographers and small wedding film studios. Free on the Framer Marketplace.

Status: **built, in final pre-launch checks.** This spec describes the template as it is today: pages, sections, CMS, design system, components, motion, breakpoints, imagery, booking tools, Agent skills, SEO and plan limits. The [CHANGELOG](../CHANGELOG.md) lists every change in order; this file is the current state. Keep both in step.

---

## 1. Overview

| | |
|---|---|
| Who it is for | Wedding videographers and small film studios (1–3 people) who want a calm, premium site that sells by photos and clear packages |
| Demo studio | **Hollis & Wren Films**, a fictional two-person team (Ana & Tom) in Lisbon, filming across Europe. Prices in €. All couples, venues, quotes, press titles, availability and prices are made up and labelled as examples on the demo. |
| Core idea | **Film-first.** Every wedding is a story film: a short clip (or a Vimeo/YouTube film) that leads the story page, plus four photos from the day. Clips only load when seen, hovered or played, so the site stays light. A real film can be added per story with a Vimeo or YouTube link (click to load). |
| Plan | Fits Framer's **Basic** plan: 16 page layouts (well under 30) and **2 CMS collections** (Films, Journal). Booking tools are code components with controls, not extra collections. |
| Language | UK English (en-GB): "enquiry", "Enquire", "Licences", long UK dates (19 September 2026) |
| Agent Template | 16 project skills, a Design System page, a Components page and a How to edit guide with a Start here prompt list |

---

## 2. Sitemap

16 page layouts: 14 static pages and 2 CMS pages, plus two tiny forward pages.

| Page | Path | Indexed |
|---|---|---|
| Home | `/` | yes |
| Films | `/films` | yes |
| Film story (CMS) | `/films/:slug` | yes |
| Packages | `/packages` | yes |
| About | `/about` | yes |
| Enquire | `/enquire` | yes |
| Enquiry sent | `/enquire/thank-you` | no |
| Journal | `/journal` | yes |
| Journal post (CMS) | `/journal/:slug` | yes |
| Privacy | `/legal/privacy` | yes |
| Terms | `/legal/terms` | yes |
| Licences | `/legal/licenses` | yes |
| 404 | `/404` | no |
| How to edit | `/how-to-edit` | no |
| Design System | `/design-system` | no |
| Components | `/components` | no |
| Forward: old enquiry link | `/inquire` → `/enquire` (keeps the package choice) | no |
| Forward: old story link | `/films/clara-amir` → `/films/clara-oliver` | no |

Forward pages exist because the free plan has no redirects. They are noindex and stay out of the sitemap.

---

## 3. Pages, section by section

Every page has one H1 and a main landmark. A "Skip to content" link (site-wide custom code) appears on the first Tab and moves focus to the page content.

### 3.1 Home
1. **Hero:** Photo Strip (4 tall photo panels on desktop, 2 on tablet and phone), each crossfading 3 photos with a slow zoom, staggered. Headline (Display style, one italic word), "Ask about your date" and "View the story" (opens the Story Lightbox). A small "Fictional demo" line by the story button. No hero face repeats a story cover.
   - Demo setting **Hero media = Panel videos**: each of the 4 panels plays a short muted loop (Clip, and a lighter Phone clip on phones). Photo 1 is the poster (the loop's first frame), shown first; clips load after the page load event and only once their panel is on screen or within 200px of it (no video element before that), fade in over the poster, start a little staggered, play only while on screen and pause when the tab is hidden. Reduced motion, Save-Data and Pause motion: posters only (with reduced motion no clip is requested). Tablet and phone show panels 1 and 3. Optional per panel: Phone poster and Phone focus X, so a phone clip cut around a moving face gets a matching poster and crop. The hero clips are for preview only. Replace them with your own footage before you publish.
   - Optional **Hero media = Video** (Photo Strip control, default Photos): poster image (Focus X / Y) renders first; after page load a muted, looping, inline video fades in over it: an uploaded MP4/WebM (desktop and tablet) or a Vimeo/YouTube background embed (youtube-nocookie / Vimeo dnt, desktop and tablet only). Phones play the optional Phone video or keep the poster. Reduced motion and Save-Data: poster only, nothing loads. Pause motion pauses the file (frame stays) or swaps an embed back to the poster. Pauses off screen. Extra shade 0–0.6 (default 0.15) on top of the hero shade for AA. In Photos mode no video element or request exists.
2. **Meet Ana & Tom:** studio portrait, two short paragraphs.
3. **As featured in:** sample press titles, labelled "Fictional press examples".
4. **Recent stories:** Film Rows for the featured stories.
5. **Packages:** the shared Package Cards component (same as /packages).
6. **Vows:** the one cream band per page, with the Vows Player (Vows, Toast and Ambience sample tracks, labelled "Sample audio").
7. **Kind words:** example testimonials (initials in a 4px square, no faces), labelled "Fictional testimonials".
8. **How it works:** four steps with timeframes.
9. **Little moments:** social strip of 5 vertical photos (Reel Cards) with a slow staggered zoom, in a carousel with 48px previous/next buttons. Reel Card has an optional Clip and Phone clip: the clip is created only once the card is on screen or within 200px of it (after page load), fades in over the Still (the poster), plays while on screen and pauses off screen. The demo gives 4 of the 5 cards a clip; Into the sea stays a photo.
10. **FAQ:** four general questions (Accordion: real buttons, aria-expanded).
11. **CTA Band** ("Now booking 2027 & 2028") and Footer (from the layout).

Home uses tighter spacing (72–96px desktop, 40–64px phone between sections). "Ask about your date" appears only in the nav, hero, package buttons and closing CTA.

### 3.2 Films (`/films`)
Page header, Film Wall (desktop only: a curved, draggable, slowly drifting wall of single-face stills, paused under keyboard focus), then all stories as Film Rows on desktop and tablet and a grid on phone. Films / Index switch (Index rows float a still beside the pointer).

### 3.3 Film story (`/films/:slug`, CMS)
Reading Line, header (back link, couple names, venue line) with the film player right under it (poster loads with the page in a fixed 16:9 box; with a Film URL: "Watch film", nothing loads before the click, YouTube no-cookie, Vimeo do-not-track; with a CMS Clip: "Play sample clip · 0:08" (length read from the file, or typed in Clip length) opens our own player: play/pause, thin progress bar, time, mute, full screen, keyboard Space/K, M, F and arrows, 4px corners, muted to start, only an 8 KB header read before the click, Clip (phone) on phones, always plays on click even with reduced motion; neither: the cover as a still), meta grid (venue, place, date, type; "Full film 12:48" only with a Film URL), story text (The day, What we loved, The edit), gallery (F1–F4), couple quote, credits (Camera, Vendors; Music only with a Film URL; empty rows hide) and the next story. Cards are labelled "Highlight film" without a Film URL, "Film" with one.

### 3.4 Packages (`/packages`)
1. Page header (Body Large intro that reads well with prices on or off).
2. **Package Cards:** Highlights (from €2,400), Feature (from €3,600, "Most booked"), Weekend (from €5,200). Same 8 rows on every card, each row one of three states (Included / Optional add-on / Where venue allows) with matching icons. "Show card prices" switch (off = "Prices on request"). Each button opens Enquire with that package picked.
3. **Compare:** the same rows and states as a table (sideways scroll on phone, row and column header roles).
4. **Example availability:** Availability List (see 6.2). Open months link to the form.
5. **How it works:** six steps from enquiry to delivery.
6. **Working with your photographer.**
7. **Add-ons:** Super 8 film €600, Second filmmaker €700, Rehearsal dinner €900, Drone €350, Ceremony and speech films €500, Extra hours €300 / hour.
8. **Your estimate:** Package Calculator (see 6.1), set closer to Add-ons (120 / 96 / 72px) because it continues that section.
9. **Travel note:** Portugal included, flat fee across Europe, flights and two nights at cost outside Europe.
10. **FAQ:** six questions (payments and the 30% deposit, custom packages, travel, VAT, moving the date, music). None repeat Home's.

Package promises (filmmakers, delivery weeks, teaser, gallery, travel, deposit) read the same on cards, table, add-ons, calculator, FAQ, How it works, Terms and the thank-you page.

### 3.5 About (`/about`)
Hero (heading centred beside the portrait), story, stats, approach, kit list, recognition and kind words.

### 3.6 Enquire (`/enquire`)
Heading "Ask about your date." and the form:
- Demo Form Lock at the top (demo only, see 6.3).
- Form Prefill note (only shows when a link filled something).
- Your names *, Email *, Wedding date * (date input), Venue or region *.
- Package (Not sure yet, Highlights, Feature, Weekend).
- Guest count (optional: Fewer than 20, 20 to 49, 50 to 99, 100 to 149, 150 or more) and Budget in EUR (optional: Under €2,500, €2,500 to €3,999, €4,000 to €5,999, €6,000 or more), side by side, stacked on phone. Ranges never overlap.
- One true thing about you two (optional).
- Consent checkbox (required) and "Send enquiry" (Sending / Sent / Error states; error reads "Something went wrong. Try again."). Redirects to `/enquire/thank-you`.

"Other ways" section: What happens next 01 / 02 / 03 (the only numbered list on the site) and the studio email from Studio Email.

### 3.7 Enquiry sent (`/enquire/thank-you`, noindex)
Thank-you message and "While you wait" links (stories, packages, journal).

### 3.8 Journal (`/journal`) and post (`/journal/:slug`, CMS)
List of posts (category · date · read time on one line). Post: Reading Line, header, body, more stories, "Fictional demo" label.

### 3.9 Legal, 404 and guide pages
- **Privacy, Terms, Licences:** sample texts. Licences lists the photos, the sample sound and the fonts, with the photo reuse terms.
- **404:** "Missing reel" with a decorative film-leader countdown (plain aria-hidden text, not a heading).
- **How to edit:** a 10-minute quick start (01 Brand & name, 02 One story, 03 Enquiry form, 04 Prices & estimate, 05 Film URL, 06 Newsletter & contact links, 07 Remove the demo content) and six optional extras (08 Fonts, 09 Film Wall, 10 Journal, 11 About & photos, 12 SEO & social links, 13 Domain & publish).
- **Design System** and **Components:** see section 9.

---

## 4. CMS (2 collections)

### 4.1 Films (6 demo stories)
Title, Slug, Venue, Location, Date, Type (Wedding / Elopement / Destination), Runtime, Shot on, Featured, Cover (F1, also the share image), Photo 2–4 (F2–F4), Scope cover, Summary, The day, What we loved, The edit (rich text), Gallery (F1–F4 plus two close crops of F1 and F2), Couple quote, SEO description, Music, Camera, Vendors, Film URL, Clip, Clip (phone). Clip is an optional short MP4: it plays muted on hover on desktop film rows (loaded on the first hover) and in the story page player.

Every image has alt text and a focal point on the faces; code components crop around it.

Demo couples: Inês & Daniel (Quinta da Regaleira, Sintra), Maya & Jonah (Old Marylebone Town Hall, London), Clara & Oliver (a wooden chapel in Røros, Norway, in winter), Sofia & Rui (a museum courtyard in Porto), Elin & Viktor (the granite shore at Smögen, Sweden) and Beatriz & Tiago (Alfama, Lisbon). Old story links /films/elena-marta and /films/hannah-theo forward to the new pages.

### 4.2 Journal (4 demo posts)
Title, Slug, Category, Date, Read time, Cover, Excerpt, Body (rich text), SEO title, SEO description. The page title is "SEO title · studio name" and stays under 60 characters.

---

## 5. Design system

### 5.1 Colour styles (27, light and dark)
| Group | Tokens |
|---|---|
| Base | Background (#F6F1E9 / #0E0E0D), Surface, Surface 2, Text (#24201C / #F2EEE7), Muted (#625B52 / #9C968C), Accent (#76592C / #C6B299), On Accent |
| Lines | Line, Line Strong, Control Border (#857D72 / #6F6A62, at least 3:1 for form fields) |
| Wordmark | Foil / Shadow, Foil / Mid, Foil / Light |
| Cream band | Band, On Band, On Band Muted, On Band Accent, On Band Line |
| On photos (same in both modes) | On Media, On Media Muted, On Media Faint, On Media Line, Media Scrim, Media Shade |
| States | Error Fill, Error Line, Rec |

Dark is the default; one toggle switches the whole site. A head script applies the saved theme before the first paint.

### 5.2 Fonts and text styles (12)
- **Instrument Serif** for headings, **Instrument Sans** for everything else, **Italiana** only for the wordmark. No mono font.
- Display 144 / 104 / 60 (hero only), Heading 1 84 / 68 / 46, Heading 2 52 / 44 / 36, Heading 3 30 / 28 / 24, Heading 4 24.
- Body Large 18 / 17, Body 15, Small 13 (Instrument Sans 450). Label 12, 500, uppercase, +0.15em, 1.4 line height (the one label style everywhere, code components included). Button 15, 500, 1.7.
- Wordmark (Italiana 112 / 84 / 34) and Header Wordmark (phone) 22, 15 below 341px.
- One italic word per page, in the main heading.

### 5.3 Spacing
About 240 / 176 / 136px between sections (desktop / tablet / phone) on every page except Home (72–96 / 40–64). Phone cards have 24px side padding. Tap targets at least 44px.

### 5.4 Corners, borders, shadows
4px buttons, inputs and controls; 6px cards; 0 for full-bleed images and the CTA band. No pill shapes. Cards are flat; one overlay shadow (`0 24px 64px rgba(0,0,0,.45)`) for overlays and menus only.

### 5.5 Wordmark
HOLLIS & WREN in Italiana caps, +0.15em, with Italiana's swash ampersand. Live text, never an image. Champagne foil in dark mode, warm ink in light mode. The footer adds CINEMATIC WEDDING FILMS (Label, +0.4em).

---

## 6. Booking tools

### 6.1 Package Calculator (`PackageCalculator.tsx`)
- Package radio cards, add-on checkboxes, Extra hours stepper, and a summary card with the estimate and the deposit.
- Add-ons a package already includes show "Included in …" (set per package in "Includes"). An add-on's optional Condition shows after its price or "Included in …" (Drone: "where the venue allows").
- Extra hours stepper buttons are announced as "Add one extra hour" and "Remove one extra hour".
- Controls: Packages (name, From €, Includes), Add-ons (name, price, per hour, condition), Deposit % (30), Show prices, Form page, Button label, Note, No-price note and colours.
- "Enquire with this" opens `/enquire#package=<name>&addons=…&total=…&deposit=…&pct=…` (each value encoded, so names with "&" survive).
- "Show prices" off hides all prices and shows "Prices on request. We send a tailored quote after a short call." Keep it matched with "Show card prices".

### 6.2 Availability List (`AvailabilityList.tsx`)
- Rows: Month (or a season, such as Spring 2028), Status, Open, Exact date (optional, full date only).
- Open rows link to `/enquire#month=…`; booked rows are plain text. The month travels as a note; the couple picks the exact day.
- The "Example availability" heading stays until the dates are real.

### 6.3 Form Prefill (`PackagePrefill.tsx`) and Demo Form Lock (`DemoFormLock.tsx`)
- **Form Prefill** reads the link the visitor arrived from:
  - picks the Package option;
  - notes the chosen month or season and sends it as a hidden "Preferred month" field (the required date stays empty for the couple to pick);
  - sets a full date only when it is a real date (31 February is ignored) and the field accepted it;
  - adds the calculator estimate as a hidden "Estimate" field, and clears it when the couple picks a different package.
  - A short note above the fields says what was filled. Nothing shows otherwise.
- **Demo Form Lock** keeps the demo form from sending:
  - shows "Demo only. Sending is off in this preview." above the fields;
  - turns the Send button off from the first paint (a style rule and a tiny inline script in the page HTML, before the site's scripts load).
  - Buyers set Send To, then switch "Sending" on (or delete the lock).

---

## 7. Components

**Canvas components (19):** Header, Footer, Button, Submit Button, Cursor, Film Card, Film Row, Reel Card, Package Card, Package Cards, Testimonial Card, FAQ Item, CTA Band, Booking Line, Filter Chip, Social Link (11 network variants), Studio Name, Studio Email, Studio City.

**Code files (21):**
- **16 code components with controls:** ThemeToggle, PhotoStrip, FilmWall, FilmPreview, CinemaLightbox (Story Lightbox), FilmsView, FilmEmbed, VowsPlayer, SmoothScroll, MenuHelper, MotionPause, ReadingLine, DemoFormLock, PackagePrefill (Form Prefill), AvailabilityList, PackageCalculator.
- **5 override files:** Motion, ReducedMotion, AmbientLoops, Accordion, BackToTop.

Code is used only where Framer has no native option. Every component:
- respects reduced motion;
- works in light and dark and on phone;
- never has a prop named width or height.

Hover never moves or resizes a box:
- buttons get a 1px sliding underline and an arrow nudge inside a fixed Arrow Slot;
- text links fade to 0.6.

---

## 8. Motion

- Easing cubic-bezier(0.22, 1, 0.36, 1); cubic-bezier(0.76, 0, 0.24, 1) for curtains, the menu and overlays. No bounce.
- Section headings rise 14px line by line (0.7s, 80ms per line, once), not the hero H1. The hero H1 waits for its font (1.2s at most) so nothing shifts.
- Images: clip-path reveal settling from 1.07 to 1. Story and journal cards: photo-only zoom 1.00 → 1.04 (0.8s) inside the frame, a cream "View story" label on desktop and a "View story →" link on touch.
- Pages crossfade in 0.4s. Smooth scroll (off for reduced motion, paused in overlays).
- Always moving, gently: hero strip crossfade (fade 1.2s, hold 5s, stagger 1.3s, zoom 1.00 → 1.06), social strip zoom, Film Wall drift. No tickers or counters.
- Reduced motion: everything still (first hero photos only). **Pause motion** (header, phone menu) freezes the same loops for the visit.
- Transform and opacity only; never fade media from opacity 0.

---

## 9. Agent Template parts

### 9.1 Design System page (`/design-system`, noindex)
- Colour styles (all 27, with light/dark values), text styles (including Button), spacing and grid, corners and elevation.
- Components, form fields and states, and the motion rules.
- Tips for editing with the Framer Agent.

### 9.2 Components page (`/components`, noindex)
Header, buttons, Film Card, Package Card, Testimonial Card, FAQ Item, Cursor, CTA Band and Footer, with real example content and alt text.

### 9.3 Skills (16, made in Framer, text kept in `skills/`)
| Skill | What it does |
|---|---|
| `/rebrand` | Studio name, wordmark, colours, fonts, photos, contact details, socials and demo labels |
| `/add-story` | Adds a story with four photos, focal points, alt text, SEO line and an optional film link |
| `/packages` | Changes prices, rows, add-ons or the deposit and keeps cards, table, add-ons, calculator, FAQ, How it works and the form in sync |
| `/voice` | Writes or rewrites copy in the calm UK English house style |
| `/seo-check` | Checks titles, descriptions, CMS SEO fields, alt text, share image, favicon and noindex helper pages |
| `/launch-check` | Checks placeholders, the form (Send To, Demo Form Lock), story links, SEO, prices, small phones and guide pages before going live, then runs /seo-check, /accessibility-check and /speed-check |
| `/design-system` | Explains the tokens, styles and components, and builds new sections that match |
| `/calm-check` | Checks a page against the calm design rules |
| `/swap-photos` | Replaces any photo (hero panels, stories, portrait, social strip, journal covers, share image) with crops, focal points and alt text |
| `/add-journal` | Adds or edits a Journal post: title, SEO title under 60 characters, excerpt, cover, body and category |
| `/add-testimonial` | Adds, edits or removes a kind-words quote with names, venue and initials |
| `/connect-form` | Sets the form destination (email or webhook), turns the Demo Form Lock off and tests one real send |
| `/new-page` | Builds a new page or section using only the template's components, colour tokens and text styles |
| `/translate` | Adds a second language with Framer Localization: what to translate, what to keep, SEO per language |
| `/accessibility-check` | Audits skip link, focus, labels, alt text, headings, contrast in both themes, motion and keyboard use |
| `/speed-check` | Checks image sizes, loading, loops and code components to keep phone Lighthouse at 75 or more |

Each skill is tested in a fresh copy of the project before release. How to edit opens with Start here: all 16 skills, each with a ready-to-copy Agent prompt, the five most useful first (/design-system, /rebrand, /add-story, /swap-photos, /launch-check).

### 9.4 Walkthrough video
A short walkthrough of the template and its skills, recorded last, once everything else is final.

---

## 10. Breakpoints

| Name | Range | Notes |
|---|---|---|
| Desktop | 1200px and up | Hero 4 panels, Film Wall, film rows |
| Tablet | 810–1199px | Hero 2 panels, film rows, two-column How it works |
| Phone | up to 809px | Hero 2 panels, Films grid, phone menu (closed menu not rendered), Pause motion in the menu |

Checked at 320, 360, 390, 834, 1024 and 1440px in light and dark.

---

## 11. Imagery and sound

- **Light, daytime photos only,** real-looking with one film grade (about 1 in 4 black-and-white).
- **Story photos:** close-ups, 2400 × 1350 JPG. **Hero and social photos:** 1080 × 1920. Framer serves AVIF/WebP.
- Every image has alt text. Story photos have a focal point on the faces; faces stay whole from 320 to 1440px.
- **Loading:** the first photo of each hero panel loads with the page; the rest load after it. With Hero media = Panel videos, only the posters load with the page and the clips (desktop ~0.7–1.5 MB each, phone ~0.3–0.7 MB) load after it. With Hero media = Video, only the poster loads with the page; the video starts loading after the page load event.
- **Demo photos:** made for this template, showing fictional couples. Buyers may keep them in sites built with Firstlook, but never as their own clients' weddings.
- **Sample sound:** short placeholder clips made for this template, with no voices.
- **Video files:** the four hero clips, four Little moments clips (desktop 150–480 KB, phone 80–210 KB) and six story clips (desktop 0.9–1.4 MB, phone 0.3–0.7 MB). None load with the page: moment clips when their card is near the screen, story clips on hover or on "Play sample clip · 0:08" (length read from the file, or typed in Clip length). Full films come from a buyer's own Vimeo or YouTube link or their own Clip.

---

## 12. SEO

- Every indexed page has its own title (under 60 characters, ending in " · studio name") and description (under 155).
- Films and Journal pages build theirs from the CMS (Title or SEO title, plus SEO description) and use the Cover as the share image.
- Default share image 1200 × 630 and an H&W monogram favicon for light and dark tabs.
- noindex and out of the sitemap: How to edit, Design System, Components, thank-you, 404 and the two forward pages.
- One H1 per page; decorative text is never a heading.

---

## 13. Plan and limits

- **Basic plan is enough** for a custom domain: 16 page layouts (18 pages counting the two forward pages, limit 30) and 2 CMS collections (limit 2).
- The free plan works for trying it on a framer.app address.
- **Not included** (possible later paid edition): venues CMS, booked-dates calendar, local SEO pages and demo film playback.
- **Not planned:** RSVP features.
