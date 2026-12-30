---
name: rebrand
description: Turn the template into the user’s own studio: name, wordmark, colours, fonts, photos, contact details and demo labels. Use when the user wants to make the template their own business or change brand basics.
trigger: on-demand
---

# Rebrand
Turn Hollis & Wren into the user's own studio without breaking the structure. Ask for the studio name, email, city, accent colour and any fonts first. Work in this order and report each step as Done or Skipped.

1. **Name, email, city:** edit the three small components **Studio Name**, **Studio Email** and **Studio City**, in every variant of each (styled text keeps its own copy per variant). Header, footer, hero, CTA band and Enquire follow.
2. **Wordmark:** type the new name in the **Header** wordmark in all four variants (Desktop, Desktop Solid, Phone Closed, Phone Open) and in the **Footer** wordmark (live text, all caps, Italiana, +0.15em). Keep its text style; never turn it into an image. Check the phone header at 320px: the menu button must fit.
3. **Colours:** change token values only (light and dark) on the Design System page. One accent. Keep text contrast at least 4.5:1 (Text and Muted on Background, On Band on Band). Change the three Foil tokens together.
4. **Fonts:** change the text styles, not single layers. Change the four Joined styles (couple names) together with Display and Heading 1 to 3. Two fonts at most plus the wordmark font. Re-check heading line breaks on phone.
5. **Titles:** site title and description (Site Settings), page titles and descriptions, the Story and Journal Post templates, and each Journal post's **SEO title** (the Journal Post page title is "SEO title · studio name", keep it under 60 characters). Replace "Hollis & Wren" on Privacy, Terms and Licences, in the consent line and the Instagram handle on Enquire, and "Ana & Tom" and "Lisbon" on Home and About.
6. **Photos:** the **Photo Strip** in the Home hero (up to 4 panels, one vertical photo in Photo 1 of each and a Focus X per photo, or Hero media = Video with a poster, see /swap-photos), About portrait, the five Little moments photos, favicon and share image. Light daytime photos, one colour grade.
7. **Contact and links:** footer phone and address, then turn on "Phone link" (Footer) and "Email link" (Studio Email). Footer socials live in the "Social (replace links)" stack: three **Social Link** icons (Instagram, Pinterest, TikTok) with placeholder links (instagram.com, pinterest.com, tiktok.com) and Labels ending in "(placeholder link)". For each icon: set **Link** to the studio's own profile and **Label** to the plain network name, e.g. "Instagram" (screen readers read it). When all links are real, remove "· placeholder social links" from the footer note. To change a network, pick another variant (Instagram, Vimeo, TikTok, YouTube, Pinterest, Facebook, LinkedIn, X, Threads, WhatsApp, Email) and update Label to match; for Email use a mailto: link, for WhatsApp a https://wa.me/ link. To add one, duplicate an icon in the stack and pick its variant; to remove one, delete it (don't just hide it).
8. **Leave for the user:** the Enquire form's Send To destination, the **Demo Form Lock** "Sending" switch on that form (turn it on, or delete the lock, only after Send To is set) and the footer newsletter. Say so in the summary.
9. **Demo labels:** keep "Fictional testimonials", "Fictional press examples" and "Example availability" until that content is replaced, then delete them. Availability lives in the **Availability List** on Packages: one row per month or season with Status and Open (Exact date only if you offer one day); Open rows link to the form and carry the month over as a note. Prices, add-ons and the deposit: run /packages. Copy: run /voice.
10. **Finish:** run /seo-check, then /launch-check.

Never delete the Design System page, the colour tokens or the code components.
