---
name: translate
description: Add a second language to the site with Framer Localization: what to translate, what to keep, spelling and SEO per language. Use when the user wants another language, a translation, a localised or bilingual site.
trigger: on-demand
---

# Translate the site
Framer Localization adds a second language as a version of the same pages, with its own URL prefix (for example /pt/). Before starting, ask the user to check that their Framer plan includes the locales they need (see framer.com/pricing); don't start if it doesn't.

1. **Plan the language:** ask which language and region (pt-PT, not just "Portuguese"; en-US if the user wants US spelling instead of UK). Keep the main site in en-GB unless the user says otherwise.
2. **Add the locale** in Site Settings → Localization. Translate with Framer's tools or the user's own text, then have a native speaker read it. Never publish a machine translation without a human check.
3. **Translate:** all page text, buttons, form labels and options, the Demo Form Lock note (if still on), alt text, CMS fields (Stories: Summary, The day, What we loved, The edit, Couple quote, SEO description; Journal: all text fields), page titles and descriptions, legal pages and the 404 page.
4. **Keep as they are:** couple names, venue names, the studio name and wordmark, prices and the € sign (only the number format changes: €3.600 in Portuguese), dates of real weddings, email addresses and social links.
5. **Style:** keep sentences short and calm in the new language too; one italic word in the main heading; labels stay short enough for 13px caps (check that nothing wraps badly at 320 px). Use the new language's own quotation marks and date format.
6. **SEO per language:** every page needs its own translated title (under 60 characters, with the studio name) and description (under 155). Translate the CMS SEO fields. Keep slugs readable in the new language if Framer allows it.
7. **Switcher:** add Framer's locale switcher to the header or footer with a text label (for example "English · Português"), not flags.
8. **Check:** both languages at 320, 390, 834 and 1440 px in light and dark: no clipped labels, buttons stay on one line, the form still sends (run /connect-form if needed). Then run /seo-check for each language.
Reply with what was translated, what still needs a human check and anything the plan doesn't allow.
