# Firstlook — template spec

A calm, editorial Framer website template for wedding photographers and small photo studios. Free on the Framer Marketplace.

Status: **built, in final pre-launch checks.** This spec describes the template as it is today: pages, sections, CMS, design system, components, motion, breakpoints, imagery, booking tools, Agent skills, SEO and plan limits. The [CHANGELOG](../CHANGELOG.md) lists every change in order; this file is the current state. Keep both in step.

---

## 1. Overview

| | |
|---|---|
| Who it is for | Wedding photographers and small photo studios (1–3 people) who want a calm, premium site that sells by photos and clear packages |
| Demo studio | **Hollis & Wren**, a fictional two-person team (Ana & Tom) in Lisbon, photographing across Europe. Prices in €. All couples, stories, quotes, press titles, availability and prices are made up. The press titles, testimonials and availability are labelled as examples on the demo. |
| Core idea | **Photo-first.** Every wedding is a story: four photos, a short written story, a gallery and a quote. The demo has no video or audio files. A story can carry an optional Vimeo/YouTube film link, which stays invisible while it is empty. |
| Plan | Fits Framer's **Basic** plan: 16 page layouts (well under 30) and **2 CMS collections** (Stories, Journal). Booking tools are code components with controls, not extra collections. |
| Language | UK English (en-GB): "enquiry", "Enquire", "Licences", long UK dates (19 September 2026) |
| Agent Template | 16 project skills, a Design System page, a Components page and a How to edit guide with a Start here prompt list |

---

## 2. Sitemap

16 page layouts: 14 static pages and 2 CMS pages, plus three tiny forward pages.

| Page | Path | Indexed |
|---|---|---|
| Home | `/` | yes |
| Stories | `/stories` | yes |
| Story (CMS) | `/stories/:slug` | yes |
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
| Forward: old story links | `/films/clara-amir`, `/films/elena-marta` → the couple's new `/stories/…` page | no |

Forward pages exist because the free plan has no redirects. They are noindex and stay out of the sitemap.

---

## 3. Pages, section by section

Every page has one H1 and a main landmark. A "Skip to content" link (site-wide custom code) appears on the first Tab and moves focus to the page content.

### 3.1 Home
1. **Hero:** Photo Strip with four still, tall photos of one couple, one per panel. Desktop shows 4 panels side by side. A tablet held upright shows panels 1 and 3; held sideways (1000 to 1199px wide, wider than high) it shows all 4, with the buttons beside the text so the text block stays under the faces ("All sideways", on by default; it uses the layer names Hero, Hero Content, Headline, Lead + Actions, Shade and Shade Left). Phones show one full-width photo that slides through all four, with swipe and small dots. Headline (Display style, one italic word), "Ask about your date" and "View the story" (opens the Story Lightbox on the first story of the page; it follows the story cards). No hero face repeats a story cover.
   - Optional **Hero media = Video** (Photo Strip control, default Photos): poster image (Focus X / Y) renders first; after page load a muted, looping, inline video fades in over it: an uploaded MP4/WebM (desktop and tablet) or a Vimeo/YouTube background embed (youtube-nocookie / Vimeo dnt, desktop and tablet only). Phones play the optional Phone video or keep the poster. Reduced motion and Save-Data: poster only, nothing loads. Pause motion pauses the file (frame stays) or swaps an embed back to the poster. Pauses off screen. Extra shade 0–0.6 (default 0.15) on top of the hero shade for AA. In Photos mode no video element or request exists.
2. **Meet Ana & Tom:** studio portrait, two short paragraphs.
3. **As featured in:** sample press titles, labelled "Fictional press examples".
4. **Recent stories:** Story Rows for the featured stories.
5. **Packages:** the shared Package Cards component (same as /packages).
6. **Kind words:** example testimonials (initials in a 4px square, no faces), labelled "Fictional testimonials".
7. **How it works:** four steps with timeframes.
8. **Little moments:** 5 vertical photos (Moment Cards) with a slow staggered zoom, in a carousel with 48px previous/next buttons.
9. **FAQ:** four general questions (Accordion: real buttons, aria-expanded).
10. **CTA Band** ("Now booking 2027 & 2028") and Footer (from the layout). The band is part of the layout of every page. Enquire hides it by itself (see 6.3).

Home uses tighter spacing (72–96px desktop, 40–64px phone between sections). "Ask about your date" appears only in the nav, hero, package buttons and closing CTA.

### 3.2 Stories (`/stories`)
Page header, Story Wall (desktop only: a curved, draggable, slowly drifting wall of tall photos, paused under keyboard focus, with a visible focus ring), then all stories as Story Rows on desktop and tablet and a grid on phone. Stories / Index switch (the columns of the Index have fixed widths, so every row lines up; a still follows the pointer just under or above the row, whole and never over the text of that row).

### 3.3 Story (`/stories/:slug`, CMS)
Reading Line, header (back link, couple names, venue line) with the cover photo right under it in a fixed 16:9 box (it loads with the page). Then "The day" as one row (heading left, text right), the gallery, the rows "What we loved" and "The edit", couple quote, credits (Camera, Vendors; empty rows hide) and the next story. The last story shows the first story there ("First Story" section: a one-item list of the Stories collection that only shows when there is no next story). There is no facts grid: venue, place and date are in the line under the names. Gallery: plain photos with no frame or fill, 6 px corners, gap 24 / 16 / 12 px; on desktop and tablet the first photo is full width and the rest sit two in a row (a last photo alone in its row is full width too), on phone one column. Any number of photos, landscape or portrait, each in its own shape, never cropped, tops aligned. The label row says "Gallery" left and "Frames from the day" right. A click (or Enter / Space) on a photo opens the Story Lightbox with all photos of the story, cover first, on the photo that was chosen. The photos are native layers repeated over the CMS field Gallery; the small StoryGallery override on their grid does the full-width rule and the click. Spacing on this page: 72 / 56 / 48 px from the cover to "The day", then 112 / 88 / 72 px above each section and below the next story. Optional film: with a Film URL in the CMS the cover gets a "Watch film" button (nothing loads before the click, YouTube no-cookie, Vimeo do-not-track), the Runtime shows and the Music credit appears. With no Film URL none of that is visible. Cards are labelled "Wedding story", or "Story and film" with a Film URL.

### 3.4 Packages (`/packages`)
1. Page header (Body Large intro that reads well with prices on or off).
2. **Package Cards:** Highlights (from €2,400), Feature (from €3,600, "Most booked"), Weekend (from €5,200). Same 8 rows on every card, each row one of three states (Included / Optional add-on / Where venue allows; the row text says "optional" and "if the venue allows") with matching icons. "Show card prices" switch (off = "Prices on request"). Each button opens Enquire with that package picked.
3. **Compare:** a table with 7 rows: coverage, photographers, online gallery, fine-art album, sneak peek, sunset portraits and delivery (sideways scroll on phone, row and column header roles). Same three states as the cards; the Weekend album says "Two included". Every row is also on the cards or has a price in Add-ons.
4. **Example availability:** Availability List (see 6.2). Open months link to the form.
5. **How it works:** six steps from enquiry to delivery.
6. **Working with your planner and videographer.**
7. **Add-ons:** Second photographer €700, Fine-art album €500, Sunset portraits €350, 35mm film €600, Rehearsal dinner €900, Extra hours €300 / hour.
8. **Your estimate:** Package Calculator (see 6.1), reached by the link "Calculate your estimate" under the Package Cards, set closer to Add-ons (72 / 56 / 48px) because it continues that section.
9. **Travel note:** Portugal included, flat fee across Europe, flights and two nights at cost outside Europe.
10. **FAQ:** six questions (payments and the 30% deposit, custom packages, travel, VAT, moving the date, prints and an album). Home has four other questions.

Package promises (photographers, delivery weeks, sneak peek, gallery, travel, deposit) read the same on cards, table, add-ons, calculator, FAQ, How it works, Terms and the thank-you page.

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
- Consent checkbox (required) and "Send enquiry" (Sending / Sent / Error states; error reads "Not sent. Try again."). Redirects to `/enquire/thank-you`.

Beside the form on desktop (sticky), and under it on tablet and phone, so the form comes right after the title: What happens next 01 / 02 / 03 (the only numbered list on the site) and "Prefer email?" with the studio email from Studio Email. The "Other ways" section below the form is hidden: it holds two optional contact cards (Instagram, WhatsApp) for studios that want them. On this page, a button that links to the page itself (the header, the phone menu) scrolls to the form. There is no closing band here, because the form is already on the page. Links from a package, the calculator or a month open the page at the top: the three layers with a package id have a top scroll margin of 4000px.

### 3.7 Enquiry sent (`/enquire/thank-you`, noindex)
Thank-you message and "While you wait" links (stories, packages, journal).

### 3.8 Journal (`/journal`) and post (`/journal/:slug`, CMS)
List of posts with category, date and read time (on small cards and on phone the category has its own line). Post: Reading Line, header, body and "More from the journal."

### 3.9 Legal, 404 and guide pages
- **Privacy, Terms, Licences:** sample texts. Licences lists the photos and the fonts, with the photo reuse terms.
- **404:** small label "404", headline "This page is out of frame.", one line "The link may be old, or the page has moved." and two buttons: "Back to home" (Primary, to /) and "See the stories" (Secondary, to /stories). One photo sits next to the text on desktop and tablet and below it on phone, in its own shape with alt text, so nothing is cut. No countdown.
- **How to edit:** Start here (all 16 skills with a ready prompt), a 10-minute quick start (01 Brand & name, 02 One story, 03 Enquiry form, 04 Prices & estimate, 05 Film URL (optional), 06 Newsletter & contact links, 07 Remove the demo content) and seven extras (08 Fonts, 09 Story Wall, 10 Journal, 11 About & photos, 12 Hero & moments, 13 SEO & social links, 14 Domain & publish).
- **Design System** and **Components:** see section 9.

---

## 4. CMS (2 collections)

### 4.1 Stories (demo stories)
Title, Slug, Venue, Location, Date, Type (Wedding / Elopement / Destination; the filter, and the label "Wedding story", "Elopement story" or "Destination story" on cards and in the Index, "Story and film" with a Film URL), Runtime, Shot on, Featured, Cover (F1, also the share image), Photo 2–4 (F2–F4), Scope cover, Summary, The day, What we loved, The edit (rich text), Gallery (the other photos of the day, never the cover again; the demo uses F3, F2, F4), Couple quote, SEO description, Music, Camera, Vendors, Film URL. Runtime, Music and Film URL are only for the optional film link and stay empty in the demo.

Every image has alt text and a focal point on the faces; code components crop around it.

Demo couples: Inês & Daniel (Quinta da Regaleira, Sintra), Maya & Jonah (Old Marylebone Town Hall, London), Clara & Oliver (a wooden chapel in Røros, Norway, in winter), Sofia & Rui (a museum courtyard in Porto) and Elin & Viktor (the granite shore at Smögen, Sweden). Add as many as you like: the lists, the lightbox counter and the next story links follow the collection. Old story links /films/clara-amir and /films/elena-marta forward to the new pages.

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
| States | Error Fill, Error Line, Status Dot |

Light is the default; one toggle switches the whole site. A head script applies the saved theme before the first paint.

### 5.2 Fonts and text styles (16)
- **Instrument Serif** for headings, **Lato** for everything else, **Italiana** only for the wordmark. No mono font.
- Display 144 / 104 / 60 (hero only), Heading 1 84 / 68 / 46, Heading 2 52 / 44 / 36, Heading 3 30 / 28 / 24, Heading 4 24.
- Display Joined and Heading 1 to 3 Joined: the same sizes with letter spacing 0, so the font joins "fi". Only Display Joined is 58 on phone (Display 60), so long names stay on one line at 320px. For couple names and a few titles.
- Body Large 19 / 18 / 18, Body 16, Small 14 (Lato 400). Label 13, 400, uppercase, +0.15em, 1.4 line height. Button 16, 400, 1.6. Small text inside the code components uses the same font through one CSS variable, `--fl-text-font` (fallback Lato 400, labels 13px).
- Wordmark (Italiana 112 / 80 / 34, 28 below 350px) and Header Wordmark (phone) 22, 15 below 341px.
- One italic word per page, in the main heading.

### 5.3 Spacing
112 / 88 / 72px between sections (desktop / tablet / phone) and before the closing band on every page except Home (Enquire has no band), with no double paddings. Home uses 72–96 / 40–64. Phone cards have 24px side padding. Tap targets at least 44px.

### 5.4 Corners, borders, shadows
4px buttons, inputs and controls; 6px cards; 0 for full-bleed images and the CTA band. No pill shapes. Cards are flat; one overlay shadow (`0 24px 64px rgba(0,0,0,.45)`) for overlays and menus only.

### 5.5 Wordmark
HOLLIS & WREN in Italiana caps, +0.15em, with Italiana's swash ampersand. Live text, never an image. Champagne foil in dark mode, warm ink in light mode. The footer adds WEDDING PHOTOGRAPHY (Label, +0.4em).

---

## 6. Booking tools

### 6.1 Package Calculator (`PackageCalculator.tsx`)
- The link "Calculate your estimate" on the same page scrolls to the section of the calculator. The component does the scroll by itself, so it also works in the Framer preview.
- Package radio cards, add-on checkboxes, Extra hours stepper, and a summary card with the estimate and the deposit.
- Add-ons a package already includes show "Included in …" (set per package in "Includes"). An add-on's optional Condition shows after its price or "Included in …" (Sunset portraits: "if the venue allows").
- Extra hours stepper buttons are announced as "Add one extra hour" and "Remove one extra hour".
- Controls: Packages (name, From €, Includes), Add-ons (name, price, per hour, condition), Deposit % (30), Show prices, Form page, Button label, Note, No-price note and colours.
- "Enquire with this" opens `/enquire#package=<name>&addons=…&total=…&deposit=…&pct=…` (each value encoded, so names with "&" survive).
- "Show prices" off hides all prices and shows "Prices on request. We send a tailored quote after a short call." Keep it matched with "Show card prices".

### 6.2 Availability List (`AvailabilityList.tsx`)
- Rows: Month (or a season, such as Spring 2028), Status, Open, Exact date (optional, full date only).
- Open rows link to `/enquire#month=…`; booked rows are plain text. The month travels as a note; the couple picks the exact day.
- The "Example availability" heading stays until the dates are real.

### 6.3 Form Prefill (`PackagePrefill.tsx`) and Demo Form Lock (`DemoFormLock.tsx`)
- **Form Prefill** also hides the closing band (layer "CTA Band") on its page, control "Closing band". The rule comes and goes with the page, so it is right after every page change.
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

**Canvas components (19):** Header, Footer, Button, Submit Button, Cursor, Story Card, Story Row, Moment Card, Package Card, Package Cards, Testimonial Card, FAQ Item, CTA Band, Booking Line, Filter Chip, Social Link (11 network variants), Studio Name, Studio Email, Studio City.

**Code files (22):**
- **15 code components with controls:** ThemeToggle, PhotoStrip, FilmWall, FilmPreview, CinemaLightbox (Story Lightbox), FilmsView, FilmEmbed, SmoothScroll, MenuHelper, MotionPause, ReadingLine, DemoFormLock, PackagePrefill (Form Prefill), AvailabilityList, PackageCalculator.
- **7 override files:** Motion, ReducedMotion, AmbientLoops, Accordion, BackToTop, StoryGallery, CurrentYear (the footer year follows the current year; the typed year is the fallback).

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
- Pages crossfade in 0.4s. Smooth scroll (off for reduced motion, paused in overlays, lets go of its target when a new page opens).
- Photos of one story slide: the next photo comes in from the right while the old one leaves to the left, side by side, with a soft ease in and out and no bounce (Previous goes the other way; last to first keeps going forward). Story Rows with Story motion Auto: 0.9s, about every 4s. Story Lightbox: 0.85s (control "Slide"); moving on to another story is a 1.2s crossfade (control "Fade"). A photo only slides in once it is loaded and decoded. Reduced motion: Story Rows stay on photo 1, the lightbox uses a short fade (0.25s); Pause motion: photos change at once.
- Gently moving: the phone hero slider (about every 4s, 0.7s slide), the story photo slides on Home, a slow zoom on Little moments and the Story Wall drift (only while the wall is on screen). The hero photos on desktop and tablet are still. No tickers or counters.
- Reduced motion: everything still (the phone hero shows photo 1; swipe still works). **Pause motion** (header, phone menu) freezes the same loops for the visit.
- Transform and opacity only; never fade media from opacity 0.

---

## 9. Agent Template parts

### 9.1 Design System page (`/design-system`, noindex)
- Colour styles (all 27, with light/dark values), text styles (including Button and the four Joined styles), spacing and grid, corners and elevation.
- Components, form fields and states, and the motion rules.
- Tips for editing with the Framer Agent.

### 9.2 Components page (`/components`, noindex)
Header, buttons, Story Card, Package Card, Testimonial Card, FAQ Item, Cursor, CTA Band and Footer, with real example content and alt text.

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
| `/swap-photos` | Replaces any photo (hero panels, stories, portrait, Little moments, journal covers, share image) with crops, focal points and alt text |
| `/add-journal` | Adds or edits a Journal post: title, SEO title under 60 characters, excerpt, cover, body and category |
| `/add-testimonial` | Adds, edits or removes a kind-words quote with names, venue and initials |
| `/connect-form` | Sets the form destination (email or webhook), turns the Demo Form Lock off and tests one real send |
| `/new-page` | Builds a new page or section using only the template's components, colour tokens and text styles |
| `/translate` | Adds a second language with Framer Localization: what to translate, what to keep, SEO per language |
| `/accessibility-check` | Audits skip link, focus, labels, alt text, headings, contrast in both themes, motion and keyboard use |
| `/speed-check` | Checks image sizes, loading, loops and code components to keep phone Lighthouse at 75 or more |

The files in `skills/` hold the same text as the skills in Framer, only without the links to layers and styles, which work inside the project only. How to edit opens with Start here: all 16 skills, each with a ready-to-copy Agent prompt, the five most useful first (/design-system, /rebrand, /add-story, /swap-photos, /launch-check).

### 9.4 Walkthrough video
Planned: a short walkthrough of the template and its skills. Not recorded yet.

---

## 10. Breakpoints

| Name | Range | Notes |
|---|---|---|
| Desktop | 1200px and up | Hero 4 panels, Story Wall, story rows |
| Tablet | 810–1199px | Hero 2 panels upright, 4 panels sideways (from 1000px wide), story rows, two-column How it works |
| Phone | up to 809px | Hero slider (one photo at a time), Stories grid, phone menu (closed menu not rendered), Pause motion in the menu |

Made to work from 320px up, in light and dark. The latest version was looked at in Framer at 1200, 810 and 390px in the light look. The main photos on Home were also measured on phone, tablet and desktop screen sizes, tablets upright and sideways.

---

## 11. Imagery

- **Light, daytime photos only,** with one soft colour grade.
- **Story photos:** close-ups, 3840 × 2160 JPG in the demo (at least 2400 × 1350 for your own). **Hero photos:** vertical, about 1500 × 2700 (at least 1200 wide). **Little moments:** vertical, 1530 × 2720 or larger in the demo (at least 1080 × 1920). Framer serves AVIF/WebP.
- Every image has alt text. Story photos have a focal point set on the faces.
- **Loading:** the hero panels on screen load with the page. On phones that is one photo; the other three follow after the page has loaded. A tablet loads the two extra photos only when it is held sideways.
- **Demo photos:** made for this template, showing fictional couples. They are placeholders: replace them with your own work before you publish.

---

## 12. SEO

- Every indexed page has its own title (under 60 characters, ending in " · studio name") and description (under 155).
- Stories and Journal pages build theirs from the CMS (Title or SEO title, plus SEO description) and use the Cover as the share image.
- Default share image (2400 × 1260 in the project, a 1200 × 630 copy in `assets/`) and an H&W monogram favicon for light and dark tabs.
- noindex and out of the sitemap: How to edit, Design System, Components, thank-you, 404 and the three forward pages.
- One H1 per page; decorative text is never a heading.

---

## 13. Plan and limits

- **Basic plan is enough** for a custom domain: 16 page layouts (19 pages counting the three forward pages, limit 30) and 2 CMS collections (limit 2).
- The free plan works for trying it on a framer.app address.
- **Not included** (possible later paid edition): venues CMS, booked-dates calendar, local SEO pages and demo film playback.
- **Not planned:** RSVP features.
