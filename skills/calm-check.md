---
name: calm-check
description: Audit a page or the whole site against this template’s calm rules: fonts, labels, italics, corners, pills, shadows, accent, spacing and alt text. Use when the user asks to check, review or polish a page, or after adding a new section.
trigger: on-demand
---

# Calm check
Check the page (or the whole site) and reply with a short list: OK or Fix, with the layer name. Change things only when the user asks.

- **Fonts:** Instrument Serif (headings) and Lato (the rest). The only third font is Italiana, and only for the HOLLIS & WREN wordmark (Header, Footer, Design System). Flag Italiana anywhere else. No mono font.
- **Styles:** text uses the text styles, colours use the tokens. Text and lines on photos use the fixed On Media tokens (same in light and dark).
- **Allowed literal colours:** the wordmark's foil gradient (built from the Foil tokens), transparent fills, and the dark gradient shades that sit over images. Everything else is a token.
- **Labels:** 13px uppercase, +0.15em tracking, and only a few. No section numbers or "(01)" tags. The nav has no numbers.
- **Italic:** one italic word per page, only in the main heading. The wordmark's swash "&" is Italiana's own glyph, not italic, so do not flag it.
- **Wordmark:** live text in all caps, Italiana, about +0.15em tracking, champagne foil in dark mode and warm ink in light mode. The footer has the WEDDING PHOTOGRAPHY line under it (Label style). Never an image.
- **Headings:** H1 84 / H2 52 / H3 30 / H4 24 on desktop (Display 144 only for the big hero words), always through the text styles. Couple names use the Joined styles: same sizes, letter spacing 0 (Display Joined is 58 on phone, Display 60). Flag any other serif size.
- **Corners:** buttons 4px, cards 6px, full-bleed images and CTA band 0. No pill shapes on buttons or chips.
- **Shadows:** only the one overlay shadow, on overlays and menus. Cards are flat.
- **Colour:** one champagne accent, used sparingly. At most one cream band per page.
- **Spacing:** 112 / 88 / 72px between sections (desktop / tablet / phone) on every page except Home, and 112 / 88 / 72px before the closing band (Enquire shows no closing band, because the form is already there: Form Prefill hides it). Each section carries its top padding and 0 bottom; only the last section before the band has a bottom padding. No double paddings.
- **Motion:** soft and slow. With reduced motion on (Site Settings keeps "respect reduced motion" on), the phone hero slider stops, and the story photo slides, the Little moments zoom, the scroll cue and the Story Wall drift stop. "Pause motion" stops the same loops. No video or audio files anywhere; stories are photos unless a Film URL is set.
- **Clean file:** no layers or sections hidden on every breakpoint. Delete what is not used, never just hide it (hiding on one breakpoint for a phone layout is fine). Two layers are hidden on purpose, for studios that want them, so do not flag them: "Instagram Link" in Little moments on Home and "Other ways" on Enquire.
- **Images:** real-looking photos with the same film grade, and every image has alt text.
- **Calm Home:** Hero, Meet the studio, sample press titles, Recent stories, Package Cards (full card details), Kind words, How it works, Little moments, short FAQ, closing CTA. No stat counters or marquees on Home.
- **One ask:** on Home, "Ask about your date" appears only in the nav, the hero, the package card buttons and the closing CTA.
- **Quotes:** each couple quote is used in one place only across the site (story rows and story pages show the story's own CMS quote).
- **Buttons and links:** hover never moves or resizes the box or pushes neighbours: 1px sliding underline plus an arrow nudge inside the fixed Arrow Slot; text links fade. No rolling label copies. Decorative duplicate text has aria-hidden on.
- **Easing:** cubic-bezier(0.22, 1, 0.36, 1) everywhere; cubic-bezier(0.76, 0, 0.24, 1) for curtains, the menu and overlays. No bounce.
- **Studio details:** studio name, email and city come from the Studio Name, Studio Email and Studio City components, never typed again in the header, footer, hero, CTA band or Enquire page.
- **Honest demo:** fictional press, testimonials, availability and stories carry their demo labels until replaced. Rows say "View gallery"; nothing says "Watch" or "Play" unless a story has a Film URL.
- Allowances: the 01/02/03 numbers in "What happens next" on /enquire are the only numbered list. One quiet Booking Line per page at most. Hover previews dim other cards gently, never bounce.
