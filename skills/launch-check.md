---
name: launch-check
description: Check the site before going live: placeholders, form recipient, story film links, SEO titles and descriptions, share image, prices, 320px phones and guide pages. Use when the user is about to publish or connect a domain.
trigger: on-demand
---

# Launch check
Check the site before the user publishes it on their own domain. Change nothing; reply with a short list, one line each: OK, Fix (with page and layer) or Ask (needs the user).

- **Placeholders:** no "Hollis & Wren", "hollisandwren", "Ana & Tom", "Rua do Exemplo", "+351 210 000 000" or "hello@" demo addresses left in any page, component variant, page title or description, unless the user is Hollis & Wren. Demo labels ("Fictional demo", "Fictional testimonials", "Fictional press examples", "Example availability", "Demo sound for this player", "Demo form") are gone once their content is real.
- **Form:** the Enquire form has a Send To destination (Email or Webhook) and redirects to /enquire/thank-you. The **Demo Form Lock** at the top of the form has "Sending" turned on (or is deleted), so the "Demo only" note is gone and the Send button works. Flag it if Sending is still off. The form's Package options match the package names, and Guest count and Budget ranges suit the studio. The **Availability List** shows real months (or is deleted together with "Example availability"). If "Signup enabled" is on in the Footer, its form also has a destination and Privacy mentions the newsletter.
- **Stories:** every Films item has F1–F4 with alt text. If Film URL is set, Runtime is set and the link opens; if it is empty, Runtime is empty too (music credits stay hidden). No item says "Watch" or "Play" without a Film URL.
- **SEO:** site title and description set; every page has its own title and description (under 60 and 155 characters); Films and Journal items have SEO descriptions, and every Journal item has an SEO title (with " · studio name" it stays under 60 characters; an empty one leaves the page title blank).
- **Share image and favicon:** set in Site Settings, showing the user's brand, not H&W.
- **Prices:** "Show card prices" on Package Cards matches what the user wants (Home and Packages). If off, the cards say "Prices on request" and the Packages intro, comparison table and add-on cards do not still list prices. The **Package Calculator** (Packages) has the same prices, add-on names and deposit % as the cards and FAQ, and its Show prices matches Show card prices.
- **Small phones:** at 320px the header wordmark and menu button fit, nothing scrolls sideways, and buttons do not wrap.
- **Contact:** Phone link and Email link are on only with real details; every Footer **Social Link** points to the studio's own profile. Flag any Link that is still a placeholder (instagram.com, vimeo.com, tiktok.com or any bare network home page with no handle), an empty Link, a Label that does not match the icon's variant or still says "(placeholder link)", and a footer note that still says "placeholder social links".
- **Guide pages:** How to edit, Design System and Components are deleted or hidden from search before launch.
- **Legal:** Privacy, Terms and Licences name the user's studio; Licences lists their own photo and music sources.
- **Finally:** publish to the free framer.app address and send one test enquiry before connecting the domain (run /connect-form if the form isn't connected yet).
- **Last three checks:** run /seo-check, then /accessibility-check, then /speed-check, and add their top fixes to this list. Launch when nothing is left marked Fix.
