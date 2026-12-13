# Changelog

## Unreleased

- 2026-12-11: Template spec written (pages, CMS, design system, motion, SEO, listing).
- 2026-12-12: Decisions locked in: light/dark toggle as a small code component, demo brand Hollis & Wren Films in Lisbon with € prices, photo-real cinematic imagery only (no flat or illustrated look).
- 2026-12-12: Own public repo created.
- 2026-12-12: Core components built in Framer: header with phone menu, footer, buttons, film card, package card, testimonial card, FAQ item, CTA band, custom cursor. Theme toggle code component added (components/ThemeToggle.tsx), dark by default.
- 2026-12-12: Home page finished: hero, films, process, packages, kind words carousel, venues ticker, reels, FAQ, CTA and footer. The showreel overlay now covers the header.
- 2026-12-12: Films page (draggable film-still wall, type filters, film grid), film detail page (meta, story, stills, quote, credits, next film) and Packages page (cards, compare table, add-ons, travel, FAQ).
- 2026-12-13: Film Wall code component added (components/FilmWall.tsx): a curved, draggable, slowly drifting wall of film stills on the Films page.
- 2026-12-13: About, Inquire (native form with sending / sent / error button states), Inquiry sent, Journal list and post (CMS, category · date · read time, more stories), Privacy, Terms, 404 (film-leader countdown) and How to edit pages. Every "Ask about your date" button and the header and footer links now point to the right pages.
- 2026-12-13: Design system page now shows components with their states, form fields, motion rules and Agent prompt tips.
- 2026-12-13: Calmer typography: two fonts only (Instrument Serif headings, Instrument Sans for everything else), smaller headings, more space between sections, softer bone text colours, fewer small labels and one italic word per page. Film Wall captions use Instrument Sans.
- 2026-12-13: Video hero on Home: a muted, looping, film-graded clip (Mixkit free license, 3.8 MB, 1080p) behind the headline, with a still poster. A small code override (components/ReducedMotion.tsx) hides the video for visitors who prefer reduced motion.
- 2026-12-13: Gold-foil wordmark in the header and footer (three Foil colour tokens; plain ink in light mode).
- 2026-12-13: Same calm spacing on every page: about 240px between sections on desktop, 176 on tablet, 136 on phone.
- 2026-12-13: Film rows on Home and the Films page: a big still, couple names, venue, a short quote and "Watch the film". The Films grid stays on phone.
- 2026-12-13: "Hear the vows" block with a small audio player and bar waveform (components/VowsPlayer.tsx). Bars stay still for visitors who prefer reduced motion.
- 2026-12-13: One cream band on the dark Home page (five Band colour tokens, works in light mode too).
- 2026-12-13: Live QA fixes: showreel overlay now sits fully above the header with its close button showing, the vows player shows the full duration, the inquiry form redirects to the thank-you page, and the site has a real title and description.
- 2026-12-13: SEO and sharing: a unique title and description on every page and CMS page, alt text on every image, a calm 1200x630 share image, per-film and per-post share images from the cover, and an H&W favicon for light and dark tabs.
- 2026-12-13: Four project skills for Framer AI: /design-system, /add-film, /rebrand and /calm-check.
- 2026-12-13: Calm check fixes: removed leftover numbered section labels, moved every colour on video and photos to new fixed "On Media" tokens (plus Error tokens for the form button), aligned the Vows and Venues spacing to the 240 / 176 / 136 rhythm.
- 2026-12-13: Reduced motion: the site respects the visitor setting; tickers, the Rec dot and the scroll cue swap to still copies (ReducedMotion.tsx: hideOnReducedMotion / showOnReducedMotion), the hero shows its poster and the Film Wall stops drifting. Heading spaces now survive the reduced-motion text rendering.
- 2026-12-13: /calm-check knows the wordmark's italic "&" is part of the logo.
- 2026-12-13: Calm Home: Home is now Hero, statement, film rows, cream band (vows + one planner quote), reels, a quiet packages teaser and the closing CTA. Removed the stat counters, both tickers, the approach cards and the testimonial carousel from Home. The 6-step process and 4 general FAQs moved to /packages (merged into one "Good to know." list, duplicate travel and deposit questions dropped).
- 2026-12-13: "Ask about your date" on Home only in the nav, hero and closing CTA. Each couple quote is used once across the site.
- 2026-12-13: New Studio Name, Studio Email and Studio City components: edit once, used in the header, footer, hero, CTA band, showreel label and inquire page. The rolling button label copy is aria-hidden. Hidden leftover layers (menu numbers, step numbers, unused slider) deleted.
- 2026-12-13: Round B motion. Smooth scrolling (components/SmoothScroll.tsx, off with reduced motion, paused while an overlay is open). Film stills open with a soft clip-path curtain, settle from 1.07 to 1.0 and drift gently inside their frame on scroll; serif headings rise line by line out of a mask (components/Motion.tsx overrides: clipReveal, imageDrift, maskedLines). Cards stagger in 0.1s apart, pages fade in with a 12px rise (0.45s). Film rows get a small "Watch" cursor in a 4px frame. Buttons now show a 1px underline that slides in over 250ms instead of the rolling label. The hero has a softer bottom gradient and a quiet "Pause film" control (components/PauseFilm.tsx).
- 2026-12-13: Warmer palette in dark mode: canvas #0E0E0D, text #F2EEE7, muted #9C968C, accent #C6B299, cream band #F3EFE8. One easing everywhere, cubic-bezier(0.22, 1, 0.36, 1), and cubic-bezier(0.76, 0, 0.24, 1) for curtains, the menu and overlays.
- 2026-12-13: New wordmark: HOLLIS & WREN in Italiana caps (+0.15em, Italiana's swash ampersand), live text, champagne foil in dark mode and warm ink in light mode. The footer adds CINEMATIC WEDDING FILMS (Instrument Sans 12px caps, +0.4em). New matching H&W favicon and default share image. /calm-check and /design-system know Italiana is for the wordmark only.
