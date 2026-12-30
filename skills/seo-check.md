---
name: seo-check
description: Audit search and sharing basics: page titles and descriptions, Stories and Journal SEO fields, alt text, share image, favicon and the noindex helper pages. Use when the user asks about SEO, Google, search results, link previews or social share cards.
trigger: on-demand
---

# SEO check
Check, then reply with a short list, one line each: OK, Fix (page or CMS item, field, what to change) or Ask (needs the user). Change things only when the user asks. Count characters, do not guess.

- **Site:** title and description set in Site Settings, written for the user's studio and city (for example "Name · Wedding photographer in Lisbon"). Locale en-GB unless the user writes in another language.
- **Static pages (indexed ones):** every page that search engines can see has its own title under 60 characters and its own description under 155 characters. No two share a title. Titles end with " · studio name".
- **Exceptions (skip the title rule):** the forward pages (/inquire and any old story slug kept as a forward page) have no title on purpose; they are noindex and only send visitors on. The guide pages (How to edit, Design System, Components) are noindex and may keep " · Firstlook" until you delete them. The thank-you and 404 pages are noindex too: give them a title with the studio name, but no description is needed.
- **Stories:** every item has an SEO description under 155 characters (one sentence about the couple, venue and place). The Story page title uses the item title plus the studio name; flag any that pass 60 characters.
- **Journal:** every item has an **SEO title** (with " · studio name" the page title must stay under 60 characters; empty leaves the title blank) and an SEO description under 155 characters.
- **Alt text:** every image on every page and in every CMS item says what is in the photo ("Clara and Oliver laughing under the olive trees"). No file names, no "image of", no keyword lists. Purely decorative images only may be empty.
- **Headings:** one H1 per page. Decorative or duplicate text is never a heading.
- **Share image:** Site Settings share image is 1200×630 or the same shape twice as big (2400×1260), shows the user's own work and brand. Stories items use their Cover as the share image.
- **Favicon:** set, readable at 16px, the user's own mark (not the H&W monogram).
- **Noindex helpers:** forward pages (/inquire, and any old story slug kept as a forward page) are hidden from search and not in the sitemap. Guide pages (How to edit, Design System, Components) are deleted or hidden from search before launch.
- **Links:** no links to pages that no longer exist; social links point to the studio's own profiles.
- **Honest text:** no "Watch" or "Play" in titles or descriptions unless the story has a Film URL.

Finish with the three most useful fixes first.
