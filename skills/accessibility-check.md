---
name: accessibility-check
description: Audit the site for accessibility: skip link, focus, labels, alt text, headings, contrast in light and dark, motion settings and keyboard use. Use when the user asks about accessibility, a11y, WCAG, screen readers, contrast or keyboard use.
trigger: on-demand
---

# Accessibility check
Check, then reply with a short list, one line each: OK, Fix (page, layer, what to change) or Ask. Change things only when the user asks. This is a check against good practice, not a legal compliance statement.

- **Skip link:** the first Tab on every page shows "Skip to content" and moves focus to the main content (site custom code; don't remove it).
- **Focus:** every link, button, form field, menu, lightbox control and FAQ item shows a visible focus ring; nothing is reachable while hidden (the closed phone menu is not rendered).
- **Labels:** every form field has a visible label (optional fields say "(optional)"); icon-only buttons have a label (theme switch, Pause motion, menu, social icons, carousel arrows, lightbox Previous/Next/Close).
- **Alt text:** every meaningful image says what is in it; decorative images are empty. CMS items included (Stories, Journal).
- **Headings:** one H1 per page; headings go in order (H2 then H3); decorative or duplicate text is never a heading.
- **Contrast (light and dark):** Text and Muted on Background and Surface at least 4.5:1; On Band and On Band Muted on Band at least 4.5:1; Control Border and focus rings at least 3:1; text on photos sits on the hero shade. If the user changed colour tokens, measure the new values on the Design System page.
- **Motion:** with "reduce motion" on in the system, the site is still (first hero photos, no zooms, no drift, no smooth scroll). **Pause motion** in the header (phone: menu) freezes loops, and screen readers hear if it is on or off (aria-pressed).
- **Keyboard:** phone menu opens and closes with Enter and Esc and returns focus to the menu button; the story lightbox traps focus, closes with Esc, and arrows move between photos; FAQ items open with Enter and Space; the Story Wall shows a focus ring and stops drifting while focused; the calculator and the forms work without a mouse.
- **Touch:** buttons and small links have a touch area of at least 44px.
- **Text size:** body text 16px or larger, small labels 13px; at 200% zoom nothing overlaps or scrolls sideways.
- **Language:** site locale matches the text (en-GB in the demo).

Finish with the three most important fixes first. Suggest a free automatic check (for example Lighthouse accessibility in Chrome) on the published site after fixing.
