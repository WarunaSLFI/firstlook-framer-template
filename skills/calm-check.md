---
name: calm-check
description: Audit a page or the whole site against this template's calm rules: fonts, labels, italics, corners, pills, shadows, accent, spacing and alt text. Use when the user asks to check, review or polish a page, or after adding a new section.
trigger: on-demand
---

# Calm check
Check the page (or the whole site) and reply with a short list: OK or Fix, with the layer name. Change things only when the user asks.

- **Fonts:** only Instrument Serif (headings) and Instrument Sans (the rest). No mono font, no third font.
- **Styles:** text uses the text styles, colours use the tokens. Text and lines on video or photos use the fixed On Media tokens (same in light and dark).
- **Allowed literal colours:** the wordmark's gold gradient, transparent fills, and the dark gradient shades that sit over images. Everything else is a token.
- **Labels:** 12px uppercase, +0.15em tracking, and only a few. No section numbers or "(01)" tags. The nav has no numbers.
- **Italic:** one italic word per page, only in the main heading. Exception: the italic "&" in the Header and Footer wordmark is part of the logo. Do not flag it.
- **Headings:** H1 84 / H2 52 / H3 30 on desktop, never bigger.
- **Corners:** buttons 4px, cards 6px, full-bleed images, hero, ticker and CTA band 0. No pill shapes on buttons or chips.
- **Shadows:** only the one overlay shadow, on overlays and menus. Cards are flat.
- **Colour:** one champagne accent, used sparingly. At most one cream band per page.
- **Spacing:** about 240 / 176 / 136px between sections. Sections without a background use 0 top padding and 240 / 176 / 136 bottom; a cream band uses 240 / 176 / 136 on both sides.
- **Motion:** soft and slow. With reduced motion on (Site Settings keeps "respect reduced motion" on), loops, tickers, the Rec dot, the scroll cue and the Film Wall drift stop, and the hero video is replaced by its poster.
- **Labels:** no hidden leftover label layers.
- **Images:** real-looking photos with the same film grade, and every image has alt text.
