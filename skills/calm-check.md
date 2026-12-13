---
name: calm-check
description: Audit a page or the whole site against this template's calm rules: fonts, labels, italics, corners, pills, shadows, accent, spacing and alt text. Use when the user asks to check, review or polish a page, or after adding a new section.
trigger: on-demand
---

# Calm check
Check the page (or the whole site) and reply with a short list: OK or Fix, with the layer name. Change things only when the user asks.

- **Fonts:** Instrument Serif (headings) and Instrument Sans (the rest). The only third font is Italiana, and only for the HOLLIS & WREN wordmark (Header, Footer, Design System). Flag Italiana anywhere else. No mono font.
- **Styles:** text uses the text styles, colours use the tokens. Text and lines on video or photos use the fixed On Media tokens (same in light and dark).
- **Allowed literal colours:** the wordmark's foil gradient (built from the Foil tokens), transparent fills, and the dark gradient shades that sit over images. Everything else is a token.
- **Labels:** 12px uppercase, +0.15em tracking, and only a few. No section numbers or "(01)" tags. The nav has no numbers.
- **Italic:** one italic word per page, only in the main heading. The wordmark's swash "&" is Italiana's own glyph, not italic, so do not flag it.
- **Wordmark:** live text in all caps, Italiana, about +0.15em tracking, champagne foil in dark mode and warm ink in light mode. The footer has the CINEMATIC WEDDING FILMS line under it (Instrument Sans 12px caps, +0.4em). Never an image.
- **Headings:** H1 84 / H2 52 / H3 30 on desktop, never bigger.
- **Corners:** buttons 4px, cards 6px, full-bleed images, hero, ticker and CTA band 0. No pill shapes on buttons or chips.
- **Shadows:** only the one overlay shadow, on overlays and menus. Cards are flat.
- **Colour:** one champagne accent, used sparingly. At most one cream band per page.
- **Spacing:** about 240 / 176 / 136px between sections. Sections without a background use 0 top padding and 240 / 176 / 136 bottom; a cream band uses 240 / 176 / 136 on both sides, and the section right after a cream band also gets that top padding.
- **Motion:** soft and slow. With reduced motion on (Site Settings keeps "respect reduced motion" on), loops, tickers, the Rec dot, the scroll cue and the Film Wall drift stop, and the hero video is replaced by its poster.
- **Clean file:** no layers or sections hidden on every breakpoint. Delete what is not used, never just hide it (hiding on one breakpoint for a phone layout is fine).
- **Images:** real-looking photos with the same film grade, and every image has alt text.
- **Calm Home:** about 8 blocks: Hero, short statement, film rows, one cream band (vows + one quote), reels strip, quiet packages teaser (one line per package, link to /packages), closing CTA, footer. No stat counters, tickers or marquees on Home. The process steps and FAQ live on /packages.
- **One ask:** on Home, "Ask about your date" appears only in the nav, the hero and the closing CTA.
- **Quotes:** each couple quote is used in one place only across the site (film rows and film pages show the film's own CMS quote).
- **Accessibility:** buttons use the 1px sliding underline on hover (no rolling label copies). Any decorative duplicate text has aria-hidden on.
- **Easing:** every transition uses cubic-bezier(0.22, 1, 0.36, 1); curtains, the menu and overlays use cubic-bezier(0.76, 0, 0.24, 1). No springs or bounce, except the cursor follow.
- **Studio details:** studio name, email and city come from the Studio Name, Studio Email and Studio City components, never typed again in the header, footer, hero, CTA band or inquire page.
