---
name: speed-check
description: Check what slows the site down (image sizes, loading, duplicate images, loops, code components) and how to keep phone Lighthouse performance at 75 or more. Use when the user says the site is slow or asks about speed, performance, Lighthouse or Core Web Vitals.
trigger: on-demand
---

# Speed check
Check, then reply with a short list: OK, Fix (page, layer, what to change) or Ask. Change things only when the user asks. Aim: phone Lighthouse performance 75 or more on Home, a story page and /packages, measured on the published site (3 runs, take the middle score).

- **Image sizes:** story photos about 2400×1350, vertical hero photos about 1500×2700 (at least 1200 wide), social photos about 1080×1920, JPG quality 80–85, each file under about 1 MB. Anything far bigger: resize before uploading. Framer makes AVIF/WebP copies itself.
- **Loading:** only the first photo of each hero panel loads with the page; the other hero photos, the next photos of each story and the lightbox photos load later. Images below the first screen use lazy loading (Framer's default); don't switch them to eager.
- **Hero video (if Hero media = Video):** the poster is set and under about 1 MB; the desktop video is under about 8 MB (1920 wide, 10–20 s, no sound track); phones use a Phone video under about 3 MB or the poster. The video only loads after the page has loaded, and never with reduced motion or Save-Data. The poster is the biggest item on phones (it becomes the largest image on screen): export it about 1600 px on the long side, JPG quality 75–80, ideally under about 150 KB. Recheck the Home phone Lighthouse score (aim for 75 or more); if it drops, use a lighter poster first, then remove the Phone video so phones show the poster.
- **No duplicates:** the same photo is not uploaded twice under different names; a hero photo is not also a story cover; unused images are deleted, not hidden.
- **Loops:** the hero strip, social strip zoom and Story Wall pause off screen and stop with reduced motion and Pause motion. Don't add new always-running animations, video backgrounds or autoplay embeds; the only video background is the Photo Strip's optional Hero media = Video.
- **Film embeds:** a Film URL loads its player only after a click. Never paste a raw Vimeo or YouTube embed onto a page.
- **Code components:** only the ones the template ships. A new one must be small and do one job; no large libraries for small effects.
- **Fonts:** two families plus the wordmark font. Each extra font or weight adds weight; remove unused ones.
- **Third-party scripts:** analytics, chat widgets and pixels in Site Settings → Custom Code cost speed. Keep one analytics tool at most, and load it at the end of the body.
- **Layout shift:** the hero headline waits for its font, images have fixed frames. Nothing should jump while loading.

Finish with the three changes that would help the score most.
