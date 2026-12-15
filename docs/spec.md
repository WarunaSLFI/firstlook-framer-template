# Firstlook — template spec

A cinematic Framer website template for wedding videographers and wedding film studios. Free on the Framer Marketplace.

Status: **in planning, nothing built yet.** This spec describes what the template contains: pages, sections, CMS, design system, components, motion, breakpoints, imagery, Agent skills, SEO and the listing text.

---

## 1. Overview

| Item | Spec |
|---|---|
| **Name** | Firstlook |
| **Byline** | "A cinematic website template for wedding videographers and film studios" |
| **Who it's for** | Wedding videographers, wedding film studios (1–5 people), elopement and destination filmmakers |
| **Demo brand (fictional)** | **Hollis & Wren Films**, a small husband-and-wife studio. "Based in Lisbon, filming across Europe." Prices in €. The footer includes a "fictional studio" note. |
| **Promise** | "Show your films beautifully, explain your packages clearly and turn visitors into booked dates." |
| **Price** | Free |

"First look" is the wedding moment when the couple first sees each other, and it is also a film word.

**Key features:**
1. A looping, muted film hero (one 16:9 clip, cropped on phone) with a poster image fallback.
2. A full-screen **showreel player** with letterbox bars.
3. Packages, process, FAQ and an **inquiry form with a wedding date and budget choices**.
4. A **light/dark toggle**.
5. A 9:16 **reels** row.
6. An **Agent Template** with skills.

---

## 2. Sitemap

These are within Framer Basic limits: **13 pages and 2 CMS collections**. Basic allows ≤30 pages and ≤2 collections.

| # | Page | URL | Why it's there |
|---|---|---|---|
| 1 | Home | `/` | Hooks the couple: film, proof, packages, inquiry |
| 2 | Films | `/films` | CMS list of all films, with filters |
| 3 | Film detail | `/films/:slug` | CMS page for one wedding film and its story |
| 4 | Packages | `/packages` | Full package details, add-ons, travel, FAQ. Answers "how much?" |
| 5 | About | `/about` | Builds trust: the people, approach, gear, awards |
| 6 | Enquire | `/enquire` | The money page: date check + inquiry form |
| 7 | Enquiry sent | `/enquire/thank-you` | Form success page: what happens next |
| 8 | Journal | `/journal` | CMS list of tips and stories (helps SEO for the buyer) |
| 9 | Journal post | `/journal/:slug` | CMS article page |
| 10 | Privacy | `/legal/privacy` | Legal; buyers need it for the form |
| 11 | Terms | `/legal/terms` | Legal |
| 12 | 404 | `/404` | Required by best practices |
| 13 | How to edit | `/how-to-edit` | Guide for the buyer (noindex, linked from nothing public) |
| 14 | Design system | `/design-system` | Required for an Agent Template (noindex) |

A CMS detail page counts as one page, not one per item. We should still verify this in Framer when building (it's in the open-questions list).

**Navigation**
- **Header:** 01 Films · 02 Packages · 03 About · 04 Journal, plus the CTA "Ask about your date".
- **Footer:** everything in the header, plus Inquire, Privacy, Terms and the social links.

---

## 3. Pages, section by section

**Shared rules for every page:**
- Every page uses one **layout template**: the header at the top, and the CTA band plus footer at the bottom.
- The copy below is demo copy that buyers will replace.

### 3.1 Home (12 sections)

| # | Section | Layout & build | Content / copy idea | Visuals | Components |
|---|---|---|---|---|---|
| 1 | **Hero** | 100vh full-bleed video. Dark gradient at the bottom (0→60%). Content sits bottom-left in a 12-col grid, 7 cols wide. HUD at the top-right. | Label: `● REC  00:04:12:08` (mono). H1: "Films of your *day*, made to be rewatched." (italic serif accent on "day"). Lead: "Documentary wedding films for couples who'd rather live the day than pose for it." Buttons: **Ask about your date** (primary) and **▶ Watch the film** (secondary, opens the reel). Bottom row: "Lisbon · Europe-wide · Since 2016" in mono. | Loop V1 (16:9). On phone: V1-P (9:16). Poster image for both. | Header (transparent variant), Button/Primary, Button/Secondary, Label/Rec |
| 2 | **Intro + stats** | 2 cols: the statement on the left (8 cols), 3 stats stacked on the right with hairline dividers. | Mono label "(01) The studio". H2-size statement: "We're Ana and Tom. We film weddings the way they actually feel: unscripted, a little messy, and full of the sound of your people." Stats: **140+** weddings filmed · **11** countries · **9** years. | none | Stat (count-up) |
| 3 | **Featured films** | Header row: label "(02) Films", H2 "Recent films", link "All films →". Then 1 featured **scope card** (2.39:1, full width), then a 2-col grid of 4 film cards (16:9). | CMS: 5 films (featured=true first) | Film covers + hover loops | Card/Film (Scope + Standard variants) |
| 4 | **Approach** | 3 equal columns, each with a number, an H3 and body text. Hairline on top. | "(03) Our approach". 01 **Documentary, not staged**: "We guide you only when the light asks for it." 02 **Every word recorded**: "Vows, speeches and letters, recorded with dedicated audio." 03 **Delivered in 8 weeks**: "A film you'll want to watch every anniversary." | 1 BTS still per column (4:5), optional | Feature/Numbered |
| 5 | **Packages** | Header, then 3 cards in a row. The middle card is highlighted. Line below: "Need something different? Build your own →". | **Highlights**, from €2,400: 6–8 hrs, 4–5 min film, 60s teaser. **Feature** (most booked), from €3,600: 10 hrs, 12–15 min film, full ceremony and speeches edits, 2 filmmakers. **Weekend**, from €5,200: 2 days, feature film, documentary edit, raw audio, drone. | none (clean) | Card/Package (Default + Highlight) |
| 6 | **Process** | 2 cols. Left (sticky): H2 "How it works" plus a counter "01 / 06". Right: 6 steps, each a mono number + H4 + text. | 1 Inquire · 2 Call (30 min video call) · 3 Plan (timeline, audio, venue) · 4 The day · 5 The edit (8 weeks) · 6 Delivery (online gallery + USB box) | none | Step (Active/Inactive variants via scroll) |
| 7 | **Kind words** | 3 testimonial cards in a row. On phone: native Carousel. | 3 different quotes, from 2 couples and 1 wedding planner, each with names, venue and year. Example: "We've watched it eleven times. My grandmother's laugh is in there forever." (Inês & Daniel, Sintra, 2026) | Small 1:1 still per card (optional) | Card/Testimonial |
| 8 | **Venues ticker** | Full-width ticker, display serif at 40px, separated by "·". | "Quinta da Regaleira · Lake Como · Comporta · Mallorca · Provence · Douro Valley · Copenhagen City Hall". Label "(05) Where we've filmed". | none | Ticker (native) |
| 9 | **Reels** | Header "(06) Short cuts" + Instagram link. Then a row of 4 vertical cards (9:16), using a native Carousel on tablet and phone. | 4 short social cuts, e.g. "Vows in the rain", "Last dance". | 4 loops (9:16) | Card/Reel |
| 10 | **FAQ** | 2 cols: H2 + intro + "Still curious? Ask us →" on the left, a 6-item accordion on the right. | Travel? · How far ahead do we book? · Do you work with photographers? · When do we get the film? · Can we choose the music? · Deposit & payment? | none | FAQ Item (Open/Closed) |
| 11 | **Inquiry CTA band** | Full-width dark band. Big centered H1-size line, email, button. Faint grain overlay + letterbox bars. | "Tell us about your *day*." · "hello@hollisandwren.film" · **Ask about your date**. Mono: "We reply within 2 working days." | optional still bg at 20% | CTA Band (in layout) |
| 12 | **Footer** | 4 columns + giant wordmark + bottom bar | See Components | none | Footer (in layout) |

### 3.2 Films (`/films`)
1. **Page header.**
   - Label "(Films) 06".
   - H1 "Films".
   - Lead: "Every film is cut from the real day, no re-shoots."
2. **Filter chips:** All · Wedding · Elopement · Destination. Use native CMS filtering (verify this is available on Basic).
3. **Index/Grid toggle:** two component variants. The default is **Grid**.
   - **Grid:** 2 columns of 16:9 Film cards. Hover plays the loop.
   - **Index:** rows showing number · couple · venue · country · year · runtime. Hovering a row shows a preview still.
4. CTA band + footer (from the layout).

### 3.3 Film detail (`/films/:slug`, CMS)
1. **Hero:** loop video at 2.39:1, full width. H1 with the couple's names ("Inês & Daniel"). Mono meta line: "Quinta da Regaleira · Sintra · 14.06.2026".
2. **Meta grid**, 6 cells with hairline borders: Couple · Venue · Location · Date · Runtime · Shot on.
3. **Watch the film:** a 16:9 video, either the CMS `Film URL` (Vimeo/YouTube embed) or an uploaded video. Play overlay.
4. **The story:** 3 blocks of H3 + text — "The day" → "What we loved" → "The edit".
5. **Stills gallery:** 6 images, 2-col on desktop with one full-width image. Mono captions "Fr. 01".
6. **Credits:** a list of planner, venue, florist, photographer and music. This is good for the wedding SEO network.
7. **Quote** from the couple (optional field).
8. **Next film:** a large card at H1 size, with the cover and "Next film →".

### 3.4 Packages (`/packages`)
1. **Header:**
   - H1 "Packages".
   - Lead: "Three ways to book us. Every package includes 2-camera coverage, ceremony audio and an online delivery gallery."
2. **3 Package cards**, full detail with every included item.
3. **Compare table:** a simple table (rows = features, columns = packages) with ✓ marks. It turns into a stack on phone.
4. **Add-ons**, 2×3 grid of small cards: Drone · Extra hour · Rehearsal dinner · Raw ceremony · Same-day edit · Super 8 film.
5. **Travel note:** "We travel everywhere. Outside Portugal we add travel at cost; no surprise fees."
6. **FAQ:** 6 items, packages-focused.
7. CTA band.

### 3.5 About (`/about`)
1. **Hero:** 2 cols. Left: H1 "Ana & Tom". Right: a portrait at 4:5.
2. **Story:** a word-reveal statement, then 2 paragraphs.
3. **Stats row**, 3 items.
4. **Approach:** reuse the Home section (as a component).
5. **Kit list:** a mono table of gear, e.g. "Cameras: 2× Sony FX3 · Audio: Tentacle + lav mics · Drone: DJI Mini". Couples like this and videographers love editing it.
6. **Recognition:** 4 text "laurel" badges, e.g. "Junebug Best of 2025", all fictional with a disclaimer.
7. **Kind words:** 1 big quote.
8. CTA band.

### 3.6 Enquire (`/enquire`)
1. **2 cols.** Left (sticky): H1 "Ask about your date" + lead + a "What happens next" timeline of 3 steps:
   1. "We reply in 2 working days"
   2. "30 min video call"
   3. "Proposal + contract"
2. **Right: a native Framer Form.**
   - Your names*
   - Email*
   - Phone
   - **Wedding date*** (date input)
   - Venue / location*
   - Guest count (select: <50 / 50–100 / 100–150 / 150+)
   - **Package interest** (radio chips, 4px radius: Highlights / Feature / Weekend / Not sure)
   - **Budget** (radio chips: under €2.5k / €2.5–4k / €4–6k / €6k+)
   - How did you find us (select)
   - Tell us about your day*
   - Consent checkbox
   - Button: "Send inquiry"
   - Success redirects to `/enquire/thank-you`. Error state: a message line.
3. **Below:** contact cards for email, Instagram and WhatsApp.

### 3.7 Enquiry sent (`/enquire/thank-you`)
- H1 "Thank you. We'll be in touch."
- The 3-step timeline again.
- "While you wait, watch a film →" with 2 Film cards.

### 3.8 Journal (`/journal`) and post (`/journal/:slug`)
- **List:** a featured post (large, 16:9) + a 3-col grid. Each card shows category · date · read time.
- **Post:** H1 + meta, cover (16:9), rich text at a max width of 680px, and a "More stories" section with 2 cards.

### 3.9 Legal, 404, How to edit, Design system
- **Legal:** a simple rich-text page with a max width of 720px and the text marked "Template text, replace with your own".
- **404:** a big film-leader countdown "3 · 2 · 1", then "This reel is missing." and a "Back home" button.
- **How to edit:** see §11.
- **Design system:** see §10.

---

## 4. CMS (2 collections)

### 4.1 Films

| Field | Type | Notes |
|---|---|---|
| Title | Plain text | Couple's names, "Inês & Daniel" |
| Slug | Slug | auto |
| Venue | Plain text | |
| Location | Plain text | "Sintra, Portugal" |
| Date | Date | |
| Type | Option | Wedding / Elopement / Destination |
| Runtime | Plain text | "12:48" |
| Shot on | Plain text | |
| Featured | Toggle | Home order |
| Cover | Image | 16:9, 2400×1350 |
| Scope cover | Image | 2.39:1, 2400×1004 (for the featured card and hero) |
| Loop | File (mp4) | 6–8 s, muted, ≤4MB |
| Film URL | Link | Vimeo/YouTube embed of the full film |
| Summary | Plain text | 1–2 lines for cards and SEO |
| The day | Formatted text | |
| What we loved | Formatted text | |
| The edit | Formatted text | |
| Gallery 1–6 | Image ×6 | Uses a gallery field if Basic has one, otherwise 6 image fields |
| Credits | Formatted text | Planner, venue, florist, music… |
| Couple quote | Plain text | optional |
| SEO description | Plain text | |

**6 demo items** (fictional couples and real public venues; we use venue names only, with no logos or photos of the real places):
1. **Inês & Daniel**: Quinta da Regaleira, Sintra, PT. Wedding. 12:48. Featured.
2. **Maya & Jonah**: Lake Como (villa), IT. Destination. 14:05. Featured.
3. **Sofia & Rui**: Bussaco Forest, PT. Elopement. 05:32.
4. **Clara & Oliver**: Douro Valley vineyard, PT. Wedding. 11:20.
5. **Elena & Marta**: Mallorca finca, ES. Destination. 09:47.
6. **Hannah & Theo**: Isle of Skye, UK. Elopement. 04:58.

**List layout:** see §3.2. **Detail layout:** see §3.3.

### 4.2 Journal

| Field | Type |
|---|---|
| Title | Plain text |
| Slug | Slug |
| Category | Option (Planning / Stories / Behind the scenes) |
| Date | Date |
| Read time | Plain text |
| Cover | Image (16:9) |
| Excerpt | Plain text |
| Body | Formatted text |
| SEO description | Plain text |

**4 demo items.** All are real, useful advice, which helps SEO and stops it reading as filler:
1. "How to plan your day for a better wedding film" (Planning)
2. "Why we always mic the vows" (Behind the scenes)
3. "Inês & Daniel: a rainy Sintra wedding" (Stories)
4. "Elopement vs. small wedding: what changes on film" (Planning)

**Not in the CMS (to stay within 2 collections):** packages, testimonials, FAQ and reels. These are **components with variants**, and the `/rebrand` skill and the How-to-edit page explain how to change them.

---

## 5. Design system

### 5.1 Colors (named color styles with Light + Dark modes)
**Dark is the default**, and the toggle switches to light.

| Style | Dark | Light | Use |
|---|---|---|---|
| Color/Background | #0E0E0D | #F6F1E9 | Page |
| Color/Surface | #141210 | #EFE8DC | Cards, inputs |
| Color/Surface-2 | #1C1A17 | #E6DDCF | Hover, table header |
| Color/Text | #F3EEE6 | #161412 | Headings + body |
| Color/Text-muted | #9A938A | #6B645B | Meta, labels |
| Color/Line | #F3EEE6 @ 14% | #161412 @ 14% | Hairlines, card borders |
| Color/Line-strong | #F3EEE6 @ 32% | #161412 @ 32% | Inputs, active borders |
| Color/Accent | #C6B299 | #9C7A43 | Primary button, highlights, ticks |
| Color/On-accent | #0E0E0D | #FFFFFF | Text on accent |
| Color/Rec | #E5412D | #D23A27 | REC dot only |
| Color/Overlay | #0B0A09 @ 60% | #0B0A09 @ 45% | Video shade, scroll header |

- Check AA contrast on Text-muted (dark: #9A938A on #0B0A09 ≈ 7:1 ✓; light: #6B645B on #F6F1E9 ≈ 5.6:1 ✓, my estimate, to verify).
- The accent is **only** used on buttons, ticks and small highlights, never on body text.

### 5.2 Fonts and text styles
**Fonts:**
- Display: **Instrument Serif** (Google, roman + italic, built into Framer). Picked from a 6-font test, Dec 2026.
- Body, UI and labels: **Instrument Sans** (labels 12px caps, +0.15em). Only one italic word per page.
- Backup display font: Gambetta Light (Fontshare).

| Text style | Font | Desktop | Tablet | Phone | Weight | Letter-spacing | Line-height |
|---|---|---|---|---|---|---|---|
| Text/Display | Instrument Serif | 216 | 140 | 76 | 400 | −0.035em | 0.9 |
| Text/H1 | Instrument Serif | 128 | 92 | 56 | 400 | −0.03em | 0.94 |
| Text/H2 | Instrument Serif | 80 | 60 | 44 | 400 | −0.02em | 1.0 |
| Text/H3 | Instrument Serif | 44 | 36 | 30 | 400 | −0.01em | 1.08 |
| Text/Wordmark | Instrument Serif | 260 | 170 | 76 | 400 | −0.04em | 0.86 |
| Text/H4 | Geist | 22 | 20 | 18 | 500 | −0.01em | 1.25 |
| Text/Lead | Geist | 20 | 19 | 18 | 400 | −0.01em | 1.45 |
| Text/Body | Geist | 16 | 16 | 16 | 400 | 0 | 1.6 |
| Text/Small | Geist | 14 | 14 | 14 | 400 | 0 | 1.5 |
| Text/Label | Geist Mono | 12 | 12 | 11 | 500, UPPERCASE | +0.06em | 1.3 |
| Text/Button | Geist | 14 | 14 | 14 | 500 | 0 | 1 |
| Text/Quote | Instrument Serif Italic | 30 | 28 | 24 | 400 | −0.01em | 1.2 |

- Accent words in headings use **Instrument Serif Italic** (an inline style).
- Instrument Serif is narrow, so headings run a step bigger than a wide serif would, with tight tracking.
- Phone body text never goes below 16px.

### 5.3 Spacing, grid and sizes
- **Spacing scale:** 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128.
- **Container:** max width 1440px, centered.
- **Gutters:** 48px desktop, 32px tablet, 20px phone.
- **Grid:** 12 cols with a 24px gap on desktop, 8 cols with a 20px gap on tablet, 4 cols with a 16px gap on phone.
- **Section padding:** 128px desktop, 96px tablet, 64px phone. Use "Tight" (96 / 72 / 48) for FAQ and ticker.
- **Text measure:** lead text max 640px, articles max 680px.

### 5.4 Corners, borders, shadows
- **Radius 4px:** buttons, inputs, chips, tags, small badges.
- **Radius 6px:** cards, media in cards, modals, menu panel, reel player frame.
- **Radius 0:** full-bleed hero, CTA band, ticker.
- **No pill shapes.** Only status dots are round.
- **Borders:** 1px Color/Line. Active or focus states use 1px Color/Line-strong, plus a focus ring of 2px Accent at 2px offset.
- **Shadow (one only):** `Shadow/Overlay` = 0 24px 64px rgba(0,0,0,.45), used for the mobile menu and the reel player only. Cards are flat.

---

## 6. Components

All components are named by purpose, and each has variants for hover, active and the desktop/tablet/phone breakpoints.

| Component | Variants / notes |
|---|---|
| **Header** | Desktop-Transparent (over the hero) · Desktop-Solid (on scroll: Overlay bg + 16px blur + bottom hairline) · Tablet · Phone-Closed · Phone-Open. Left: wordmark. Center: 4 numbered links. Right: theme toggle + "Ask about your date". |
| **Mobile menu** | A full-screen overlay. Links at 40px Instrument Serif with mono numbers, then email, socials and CTA at the bottom. Slides down in 0.4s. Closes with ✕. |
| **Footer** | CTA band + 4 cols (**Studio**: city, "Travels worldwide" · **Explore**: page links · **Social**: Instagram, Vimeo, YouTube, TikTok · **Newsletter**: email input + button, native form) + a giant "Hollis & Wren" wordmark (Display, fits the width) + bottom bar (© 2026 · Privacy · Terms · "Fictional studio, demo content" · Back to top ↑). |
| **Button** | Primary (accent fill) · Secondary (1px line) · Ghost (text + arrow) · each with Default / Hover / Pressed / Disabled. 4px radius. Padding 14×22. Hover: a 1px underline slides in under the label (250ms). |
| **Link/Arrow** | Text + "→". Hover underlines and moves the arrow. |
| **Label/Rec** | Red dot (blinks via a loop effect) + mono timecode. |
| **Chip** | Filter + form chips: Default / Selected / Hover. 4px radius, 1px border. |
| **Card/Film** | Scope (2.39:1) · Standard (16:9) · Index-row. Media 6px radius, mono meta row, H3 title. Hover: the loop fades in over 0.4s and the image scales to 1.02. |
| **Card/Package** | Default · Highlight (accent top border + label "Most booked"). Number, name, "from €", list of ✓ items, button. 6px radius, 1px border, 32px padding. |
| **Card/Testimonial** | Quote (Text/Quote), names + venue (Label), optional 1:1 still. |
| **Card/Reel** | 9:16 media, 6px radius, mono caption, play icon. Hover plays it. |
| **Card/Journal** | 16:9 cover, category · date · read time, H4 title. |
| **Stat** | Big number (H2) + label. Counts up on appear. |
| **Step** | Number + H4 + text. Active / Inactive. |
| **FAQ Item** | Closed / Open. "+" turns into "−" (rotation), height animates. |
| **CTA Band** | Dark band with letterbox bars, a big line and a button (in the layout). |
| **Ticker** | Native Ticker effect with text items. |
| **Theme Toggle** | Sun/moon icon button (4px radius). ⚠️ A manual toggle **needs a small code component**: native light/dark color styles follow the device setting, and a click-to-switch override isn't native. This is the one planned exception to "no code" (open question #3). |
| **Film Wall** | Code component (components/FilmWall.tsx). A truly curved 3D wall of film stills: drag or swipe to look around, slow drift, soft edge fades. You can edit the stills (image, caption, link), size, gap, curve, tilt, drift speed and corner radius. Holds still for reduce-motion and works in light/dark and on phone. Used on /films. |
| **Showreel Player** | Opens as a native **Overlay**. Variants: Closed → Opening (letterbox bars slide in from top and bottom) → Playing (native Video with controls, sound on, 16:9 centered, 6px radius) → Closing. ✕ button top-right. |
| **Form fields** | Input, Select, Textarea, Date, Radio chips, Checkbox: Default / Focus / Error. |
| **Meta Grid** | A cell grid with hairlines for film details. |

---

## 7. Motion (built-in Framer effects first)

| What | Effect | Settings |
|---|---|---|
| Section content | Native **Appear** | Opacity 0→1, Y 16→0, 0.6s ease-out, stagger 0.08s, once |
| H1 / H2 | Native **text effect** (word by word) | 0.5s per line, used only on H1/H2 |
| Stats | Count-up (native, if available; otherwise a plain fade) | 1.2s |
| Header | **Scroll variant**: Transparent → Solid after 80px | 0.3s |
| Process | **Scroll** trigger switches the Step active variant + counter | |
| Film cards | **Hover variant**: video opacity 0→1, scale 1.02 | 0.4s |
| Buttons | Hover variant: 1px sliding underline | 0.25s |
| Venues | Native **Ticker** | Slow, pauses on hover |
| Reels row (tablet/phone) | Native **Carousel** (Dec 3, 2026 feature) | Snap, swipe |
| Page change | Native page **transition**: fade 0.3s | |
| REC dot | Loop: opacity 1→0.3 | 1.2s |

**The "wow" moment: the showreel.**
- Clicking "▶ Watch the film" opens the Overlay.
- **Two black letterbox bars slide in** from the top and bottom (0.5s).
- The page behind darkens, and the 16:9 player **fades up** with a mono timecode label.
- The reel plays with sound and the native controls. ✕ or a click outside closes it, and the bars slide out.
- All of it is native: Overlay + variants + Video. Esc should close it (checked during the build).

**Reduced motion:** effects stay short. We'll check the "reduce motion" setting where Framer supports it, and the hero video has a poster image fallback.

---

## 8. Breakpoints

| Section | Desktop (≥1200) | Tablet (810–1199) | Phone (≤809) |
|---|---|---|---|
| Header | Full links + toggle + CTA | Links shrink to 3 + CTA. Journal moves to the menu. | Wordmark + "Menu" + CTA hidden (it's in the menu) |
| Hero | 16:9 video, H1 120 at bottom-left, 2 buttons in a row | H1 88. Video still 16:9 (object-cover at 100vh) | **9:16 video file**, H1 52, buttons stacked full-width, HUD smaller |
| Intro + stats | 2 cols (8/4) | Stacked, with the stats in a 3-col row | Stacked, stats in a 3-col row of small numbers |
| Featured films | Scope card + 2-col grid | Scope card + 2-col grid | Scope card becomes 16:9, grid becomes 1 col |
| Approach | 3 cols | 3 cols (tighter) | 1 col |
| Packages | 3 cards in a row | Horizontal Carousel, 1.2 cards visible | Stacked, with Highlight first |
| Process | Sticky left + list | Same, narrower | No sticky; simple numbered list |
| Kind words | 3 cards | Carousel | Carousel |
| Reels | 4 in a row | Carousel | Carousel (1.3 visible) |
| FAQ | 2 cols | 2 cols | 1 col |
| Footer | 4 cols + wordmark | 2×2 cols | 1 col, wordmark scales to fit |
| Film detail meta grid | 6 in a row | 3×2 | 2×3 |

- We'll also **drag-resize** between breakpoints to find in-between layout bugs.

---

## 9. Images & video

### 9.1 Style
- **Look:**
  - warm, natural light and golden hour
  - documentary candids: couples not posing, hands, laughter, wind, rain
  - light film grain and lifted blacks
  - warm highlights with slightly muted greens
- **People:** mixed couples (different ages, backgrounds, including a same-sex couple), all fictional names. Demo footage is free-licensed (Pexels) or original; no faces we have no rights to.
- **Places:** generic European scenes (vineyard, coast, old town, garden, mountain, city hall steps). Real venue names appear in text only, never as "real" photos of them.
- **Grade:** one consistent film look for every asset, stills and video.

### 9.2 Shot list

| ID | Asset | Ratio / size | Count | Used in |
|---|---|---|---|---|
| V1 | Hero loop: couple walking through a vineyard at golden hour, veil in the wind | 16:9, 1920×1080, 8s, ≤4MB | 1 | Home hero |
| V1-P | Same scene, vertical | 9:16, 1080×1920, 8s | 1 | Phone hero |
| V2 | Showreel: 6–8 clips cut to ~45–60s with music | 16:9, 1920×1080 | 1 | Reel player |
| V3–V8 | Film loops (one per Film item) | 16:9, 6s, ≤3MB | 6 | Card hover + film hero |
| V9–V12 | Reels: vows in rain, last dance, confetti, sunset kiss | 9:16, 6s | 4 | Reels row (can reuse V3–V8 crops) |
| I1–I6 | Film covers | 16:9, 2400×1350 | 6 | Cards |
| I7–I12 | Scope covers (crops of I1–I6) | 2.39:1, 2400×1004 | 6 | Featured + film hero poster |
| I13–I48 | Film galleries (6 per film; same couple, same light) | Mix of 3:2 and 4:5, 2000px long side | 36 | Film detail |
| I49–I50 | Founders portrait (Ana & Tom with camera) | 4:5, 1600×2000 | 2 | About, Home |
| I51–I53 | Behind the scenes: audio kit, gimbal, editing desk | 4:5 | 3 | Approach, About |
| I54–I57 | Journal covers | 16:9 | 4 | Journal |
| I58–I60 | Testimonial thumbs (crops) | 1:1 | 3 | Kind words |
| P1 | Poster frames for every video | same as video | ~12 | Video fallback |
| OG | OG image | 1200×630 | 1 | SEO |
| F | Favicon (H&W monogram) | 512×512 SVG/PNG | 1 | Site |

That's about **60 images and 12–18 short clips**. To keep effort down, the galleries can drop to 4 per film (24 images total).

### 9.3 Notes
- All people, couples and studios in the demo are fictional. No real faces, and no photos of real venues.
- Every image goes through one shared film grade, so the whole site feels like one film.
- Buyers are told to replace the demo films and images with their own work.

---

## 10. Agent Template parts

### 10.1 Design system page (`/design-system`, noindex)
1. **Intro:** how to use this page, and a reminder to try `/design-system` in the Agent chat.
2. **Colors:** swatches for every style in Dark and Light, with name, hex and when to use it.
3. **Typography:** every text style as a live sample, with size, weight and use.
4. **Spacing & grid:** a scale ruler, the container and gutters.
5. **Corners & borders:** 4px / 6px / 0 samples with the rule "no pills".
6. **Components:** every component with all its variants (Buttons, Chips, Cards, FAQ, Step, Stat, Header states, Form fields, Reel player).
7. **Example sections:** Hero, Packages and CTA band, each with a note on when to use it.
8. **Motion rules:** a short list.

### 10.2 Skills (made in Settings → Skills; text kept in git under `skills/`)

| Skill | Command | What it does |
|---|---|---|
| Design system | `/design-system` | The rules: colors, text styles, spacing, 4/6px corners, no pills, native effects only, layout template use. Points at `@Design System` page. |
| Rebrand | `/rebrand` | Asks for studio name, logo, city, currency, accent color, fonts (optional), email, socials. Then updates the wordmark, color styles, footer, SEO and form email text. |
| Add film | `/add-film` | Creates a new Films item: asks for couple, venue, date, type and runtime. Reminds the user of the image ratios (16:9 + 2.39:1) and the loop limit (≤4MB), and writes a draft story in the studio's voice. |
| Edit packages | `/packages` | Updates the 3 package cards, the compare table and the add-ons together, so prices and features stay matched. |
| Launch check | `/launch-check` | Checks for leftover demo text ("Hollis & Wren", "fictional"), empty alt text, SEO titles, the form email, the 404 and links. Reminds the user to connect a domain (which needs a paid plan). |

### 10.3 Walkthrough video (about 2–3 min)
Rough outline:
1. **0:00** What Firstlook is, plus a quick scroll of the home page.
2. **0:20** The design system page tour.
3. **0:50** `/rebrand` live: change the name and accent color.
4. **1:30** `/add-film`: add a film to the CMS.
5. **2:00** The Packages edit and the form check.
6. **2:20** Publish + connect a domain, and which plan that needs.
7. **2:40** Outro.

---

## 11. How-to-edit page (`/how-to-edit`)
1. **Start here (5 min):**
   1. Run `/rebrand` or edit the color styles yourself.
   2. Replace the wordmark.
   3. Set the form email in Form settings.
   4. Change the SEO title and description in Site settings.
2. **Your films:** CMS → Films. Image sizes (16:9 2400×1350, scope 2400×1004), loops (6–8s mp4, muted, ≤4MB, poster image), and the Film URL (Vimeo/YouTube).
3. **Your hero video:** upload the 16:9 file plus the 9:16 phone file, and set the poster images.
4. **Packages, FAQ, testimonials:** edit the component's variants (they are not CMS), or use `/packages`.
5. **Light/dark:** how the color styles work and how to turn off the toggle.
6. **Fonts:** how to swap the display font (one text-style change updates all headings).
7. **Before you go live:**
   - Run `/launch-check`.
   - Delete the "fictional studio" footer line.
   - Replace all demo images.
   - Connect your domain. This needs a paid site plan; **Basic is enough** for this template.
8. **Need help?** Our support email and the Framer help center links.

---

## 12. SEO

| Page | Title | Description |
|---|---|---|
| Home | Hollis & Wren Films — Wedding Videographer in Lisbon & Europe | Documentary wedding films for couples in Portugal and across Europe. Watch our films, see packages and ask about your date. |
| Films | Wedding Films — Hollis & Wren Films | Real wedding and elopement films from Sintra to Lake Como. |
| Film detail | {Title} at {Venue} — Wedding Film by Hollis & Wren | {Summary} |
| Packages | Wedding Video Packages & Prices — Hollis & Wren Films | Three wedding film packages from €2,400. 2 filmmakers, ceremony audio, delivered in 8 weeks. |
| About | About Ana & Tom — Hollis & Wren Films | The husband-and-wife team behind Hollis & Wren. Our approach, kit and story. |
| Inquire | Check Your Wedding Date — Hollis & Wren Films | Tell us about your wedding and we'll reply within 2 working days. |
| Journal | Journal — Wedding Film Tips & Stories | Planning tips and stories from real weddings we've filmed. |

- **Headings:** one H1 per page, and the heading order is checked.
- **Images:** every image gets alt text.
- **Not indexed:** How-to-edit, Design system and Thank-you are set to noindex.
- **OG image (1200×630):**
  - dark scope-ratio film still with letterbox bars
  - "Hollis & Wren Films" in Instrument Serif
  - mono line "Wedding films · Lisbon & Europe"
  - a small REC dot
- Each Film item uses its own Scope cover as its OG image (CMS binding).

---

## 13. Marketplace listing

**Description (draft):**
> **Firstlook is a free website template for wedding videographers and film studios.** Show your films beautifully, explain your packages clearly and turn visitors into booked dates.
>
> **Pages (13):** Home, Films (CMS), Film detail (CMS), Packages, About, Inquire (with wedding date + budget form), Thank-you, Journal (CMS), Journal post, Privacy, Terms, 404, How to edit, plus a Design System page.
>
> **Features:**
> - Looping film hero with a separate phone video
> - Full-screen showreel player with a letterbox reveal
> - Light & dark mode toggle
> - Films CMS (venue, runtime, credits, gallery, hover previews)
> - Packages, compare table and add-ons
> - 6-step process, FAQ, testimonials, venues ticker and a 9:16 reels row
> - Fully responsive (desktop, tablet, phone)
>
> **Agent-ready:** 5 skills (`/design-system`, `/rebrand`, `/add-film`, `/packages`, `/launch-check`) and a design system page.
>
> **Fonts:** Instrument Serif, Geist, Geist Mono (free).
>
> **Plan:** Works on the Free plan for testing. To use your own domain you'll need a paid site plan. **Basic is enough** (13 pages, 2 CMS collections).
