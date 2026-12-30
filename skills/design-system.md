---
name: design-system
description: Use this template’s design system to explain or build: colour tokens, text styles, spacing, corners, motion and components. Use when the user asks how the design works, which style to use, before restyling, or to build a new page or section that matches the site.
trigger: on-demand
---

# Firstlook design system
Explain in short, plain words. The visual reference is the Design System page.

## Colours
Every colour is a token with a light and a dark value. Never put raw hex on layers.
- Background, Surface, Surface 2: page and card fills.
- Text for headings, Muted for body text.
- Accent: the one champagne accent. Use it sparingly. On Accent for text on it.
- Line and Line Strong for borders. Status Dot only for the small status dot.
- Foil / Shadow, Foil / Mid, Foil / Light: only the wordmark: champagne foil in dark mode, warm ink (#3C2E1E to #765C3E) in light mode.
- On Media, On Media Muted, On Media Faint, On Media Line, Media Scrim, Media Shade: fixed light-on-dark colours for text, lines and scrims over photos (hero, story headers, Little moments). They do not change with the theme.
- Error Fill and Error Line: the form button's error state.
- Band: the one cream section per page. Text on it uses On Band, On Band Muted, On Band Accent, On Band Line.

## Type
- Instrument Serif for headings, Lato for everything else. Italiana is the one extra font, only for the wordmark: HOLLIS & WREN, all caps, +0.15em, live text so buyers can type their own studio name. The footer adds WEDDING PHOTOGRAPHY in the Label style.
- Styles: Display, Heading 1 (84), Heading 2 (52), Heading 3 (30), Heading 4 (24, press names and card quotes), Body Large, Body, Small, Label (13px uppercase, +0.15em), Button (16px, 400, every button label), Wordmark, Header Wordmark (phone) (22px, 15px below 341px).
- Joined styles: Display Joined, Heading 1 Joined, Heading 2 Joined and Heading 3 Joined are copies of Display and Heading 1 to 3 with letter spacing 0, so the font joins "fi" (Sofia, Josefine) and the f never hits the dot of the i. Use them for every couple name set in Instrument Serif, and for a title where "fi", "fl" or "ff" bumps. All other headings keep the normal style. Sizes are the same as the pair, only Display Joined is 58 on phone (Display 60), so long names stay on one line at 320px. When the size or font of a heading style changes, change its Joined copy too. After switching a layer to a Joined style, set its heading tag again and check the tablet, phone and hover versions and the line breaks.
- Lato body text and labels use weight 400, for clear small text in both themes. Form fields and checkboxes use the Control Border colour (3:1 or more in both themes). Every small uppercase label, including the code components, is 13px / 400 / +0.15em / 1.4 line height. Serif sizes stay on the scale 144 (Display) / 84 / 52 / 30 / 24; use the presets, never a loose size.
- Small text inside the code components (calculator, availability list, Pause motion, lightbox labels, view switch) follows the text font too: it reads the CSS variable --fl-text-font and falls back to Lato. A studio with another text font adds one line in Site Settings, Custom code, head: <style>:root{--fl-text-font:"Your Font",sans-serif}</style>.
- One italic word per page, in the main heading, set with the Italic mark on that word (the Heading 1 style then shows Instrument Serif italic). The wordmark's swash "&" is Italiana's own glyph, not an italic.

## Layout
- 112 / 88 / 72px between sections (desktop / tablet / phone); Home uses 72–96 / 40–64.
- Corners: 4px buttons, 6px cards, 0 for full-bleed images and the CTA band. No pill shapes.
- Hover never moves or resizes a button or link: buttons show the 1px underline and nudge the arrow inside its fixed Arrow Slot; text links fade. Photos may zoom only inside a clipped frame.
- One shadow only (0 24px 64px rgba(0,0,0,.45)) for overlays and menus. Cards are flat.
- Footer socials: one **Social Link** component with a variant per network (Instagram, Vimeo, TikTok, YouTube, Pinterest, Facebook, LinkedIn, X, Threads, WhatsApp, Email), 20px line icons in the Text colour that turn Accent on hover, with Link and Label props. Duplicate one in the footer stack to add a network.

## Motion and code
- Soft enters, Lenis smooth scroll, clip-path image reveals with a 1.07 to 1.0 settle from the top edge (a photo never moves with scroll, so its top is never cut), serif headings rise 14px line by line (0.7s, 80ms per line, once; not the hero headline), photos zoom 1.00 to 1.04 only inside their card frame, 0.1s card stagger, 0.4s page crossfade, a 1px reading line on story and journal pages. Easing cubic-bezier(0.22, 1, 0.36, 1), and (0.76, 0, 0.24, 1) for curtains and overlays. Always respect reduced motion; "Pause motion" stops loops, heading rise and card zoom.
- Photo-first: every story is four photos (F1–F4) with a short written story. The hero is a Photo Strip of four still couple photos (four side by side on desktop, two on a tablet held upright, all four again when it is held sideways, and a slider on phones). No video or audio files in the demo. A film player appears only when a story has a Film URL, an optional extra for studios that also offer film.
- Code components: ThemeToggle (light/dark), PhotoStrip (hero), FilmPreview (story card cursor label, optional hover photo crossfade, opens the story lightbox), CinemaLightbox (one on the layout), FilmWall (curved, draggable wall on /stories, with a Focus ring colour for keyboard users), FilmsView (Stories / Index toggle), FilmEmbed (optional click-to-load Vimeo/YouTube film), PackagePrefill (package buttons prefill the Enquire form), MotionPause and AmbientLoops ("Pause motion"), MenuHelper (phone menu), Accordion (FAQ), ReadingLine (1px reading progress line on story and journal pages), SmoothScroll, Motion and ReducedMotion overrides (heading line rise, photo-only card zoom, hero fonts-first), BackToTop. Change them through their property controls, not their code.

## Build a new page or section
When asked for a new page or section (for example "a Destination weddings section"), reuse what exists: the page layout, a section from Home or Packages as the starting structure, the text styles and colour tokens above, the Button component, Story Card or Story Row for stories, Package Cards for prices and the CTA Band to close. Keep the section spacing and one italic word per page. Check desktop, tablet and phone in light and dark mode, then run /calm-check.
