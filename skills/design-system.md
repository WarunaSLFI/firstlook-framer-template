---
name: design-system
description: Explain this template's design system: colour tokens, text styles, spacing, corners and motion rules. Use when the user asks how the design works, which token or style to use, or before restyling anything.
trigger: on-demand
---

# Firstlook design system
Explain in short, plain words. The visual reference is the Design System page.

## Colours
Every colour is a token with a light and a dark value. Never put raw hex on layers.
- Background, Surface, Surface 2: page and card fills.
- Text for headings, Muted for body text.
- Accent: the one champagne accent. Use it sparingly. On Accent for text on it.
- Line and Line Strong for borders. Rec only for the small record dot.
- Foil / Shadow, Foil / Mid, Foil / Light: only the gold wordmark in dark mode.
- On Media, On Media Muted, On Media Faint, On Media Line, Media Scrim, Media Shade: fixed light-on-dark colours for text, lines and scrims over video and photos (hero, showreel, reel cards). They do not change with the theme.
- Error Fill and Error Line: the form button's error state.
- Band: the one cream section per page. Text on it uses On Band, On Band Muted, On Band Accent, On Band Line.

## Type
- Two fonts only: Instrument Serif for headings and the wordmark, Instrument Sans for everything else.
- Styles: Display, Heading 1 (84), Heading 2 (52), Heading 3 (30), Body Large, Body, Small, Label (12px uppercase, +0.15em), Wordmark.
- One italic word per page, in the main heading, as its own text run in Instrument Serif italic. The wordmark's italic "&" is part of the logo and is the one exception.

## Layout
- About 240 / 176 / 136px between sections (desktop / tablet / phone).
- Corners: 4px buttons, 6px cards, 0 for full-bleed images, hero, ticker and CTA band. No pill shapes.
- One shadow only (0 24px 64px rgba(0,0,0,.45)) for overlays and menus. Cards are flat.

## Motion and code
- Soft enters (blur to sharp, small rise), slow easing, something gently moving, and always respect reduced motion.
- Code components: ThemeToggle, FilmWall, VowsPlayer, ReducedMotion override.
