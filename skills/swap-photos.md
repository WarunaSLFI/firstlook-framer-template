---
name: swap-photos
description: Replace any photo on the site (hero panels, story photos, studio portrait, social strip, journal covers, share image) with the user's own, keeping crops, focal points and alt text right. Use when the user wants to change, swap, upload or replace images or photos.
trigger: on-demand
---

# Swap photos
Ask which photos to replace and get the user's own files. Only use photos the user owns or has a licence for. Keep the look: light, daytime photos with a soft, similar colour grade. If a photo is dark or very busy, say so and ask for another.

Where photos live:
- **Hero:** the **Photo Strip** on Home. Edit its **Panels**: up to 4 panels with 3 photos each. Use vertical photos about 1080×1920. Each photo has a **Focus X** (0–100) so faces stay in frame; **Show** picks which panels appear per breakpoint (for example 1,3 on Phone). Never use a hero photo that is also a story cover.
- **Hero video (optional):** on the Photo Strip set **Hero media** to **Video**. Add a **Poster** first (it shows while the video loads, on phones without a phone video, and when motion is paused or reduced) and set **Focus X / Focus Y** so faces stay in frame. Then either upload a **Video** (MP4 or WebM, muted loop, 10–20 s, 1920 wide, under 8 MB) or paste a Vimeo or YouTube link in **Or link** (desktop and tablet only). **Phone video** is optional: a lighter 720-wide file under 3 MB; leave it empty and phones show the poster. **Extra shade** (default 0.15) keeps the hero text readable over bright footage. Focus X / Y place the video too. After publishing, open the site in a normal browser and check the Vimeo or YouTube link really plays (the video must allow embedding; on Vimeo, allow embeds on your domain); if it shows an error, upload the file instead. Switch back to **Photos** at any time; the panels are kept.
- **Stories:** Stories items: **Cover** (F1), **Photo 2–4**, **Scope cover** and **Gallery** (the other photos of the day, never the cover again; any number, landscape or portrait, no photo is cropped). Landscape about 2400×1350, all four from the same couple and day. To add a whole new story, run /add-story.
- **Studio portrait:** the photo in "Meet Ana & Tom" on Home and the portrait on About.
- **Social strip:** the five **Moment Card** instances in "Little moments" on Home (**Still** property, vertical about 1080×1920).
- **Journal covers:** Journal items, **Cover**.
- **Share image and favicon:** Site Settings (share image 1200×630).

For every photo:
1. Upload JPG (quality 80–85) at the size above. Framer serves smaller AVIF/WebP copies by itself.
2. Set the **focal point** on the faces (click the image, then the point). Code components (Story Wall, story header, lightbox, story cards) crop around it.
3. Write **alt text** that says what is in the picture ("Inês fixing Daniel’s collar on the steps"). No file names, no "image of".
4. Delete the old photo from the item or property; don't leave unused images behind.

Check after swapping, at 320, 390, 834, 1024 and 1440 px, in light and dark mode:
- No face is cut at any width (hero panels, story rows and cards, Story Wall, lightbox).
- Text on photos stays readable: the hero headline and "View the story" sit on a soft shade; if a new photo is much brighter behind the text, pick another photo or move the focal point instead of making the shade darker.
- In dark mode no photo looks much brighter than the others next to it.
Reply with a list of every photo you changed and any photo you would still swap.
