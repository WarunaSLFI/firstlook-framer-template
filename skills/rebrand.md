---
name: rebrand
description: Safely rebrand the template: studio name, wordmark, colours, fonts, contact details and demo content. Use when the user wants to make the template their own business or change brand basics.
trigger: on-demand
---

# Rebrand safely
Change brand basics without breaking the structure. Work in this order:

1. **Name:** replace "Hollis & Wren" and "Hollis & Wren Films" everywhere: wordmark, nav, footer, site and page titles and descriptions (including the Film and Journal Post page templates), legal pages. If the new name has an ampersand, keep it as its own italic run.
2. **Colours:** change token values only (light and dark), never raw colours on layers. Keep one accent. Keep text contrast at least 4.5:1 (Text on Background, On Band on Band). Change the three Foil tokens together for the wordmark.
3. **Fonts:** change the text styles, not single layers. Keep two fonts at most: one serif or display font for headings, one sans for the rest. Re-check heading line breaks on phone.
4. **Contact:** email, WhatsApp, Instagram and other links, footer city. Set the Inquire form's email destination in the form settings; the template ships without one.
5. **Content:** replace the Films and Journal CMS items, the hero video and poster, the vows audio, the About portrait, the share image and the favicon (Site Settings).
6. **Finish:** run /calm-check, then check light mode, dark mode and phone.

Never delete the Design System page, the colour tokens or the code components.
