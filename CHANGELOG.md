# Changelog

## 2026-12-31 · Right in the preview too

- Enquire: the closing band stays away also when a visitor comes from another page, and it stays on all other pages. The page hides it by itself now (Form Prefill, control "Closing band"). The page control "Closing Band" is gone.
- Packages: "Calculate your estimate" scrolls to the calculator by itself, also in the Framer preview.
- Stories, Index: the columns have fixed widths, so every row lines up. On tablet the gaps are smaller, so names stay on one line.
- Stories, Index: the hover photo is always whole. It follows the mouse just under or above the row and does not cover the text of that row.
- Skills "new-page" and "calm-check" and the spec are updated.

## 2026-12-31 · Small fixes on phone, tablet and Enquire

- Enquire on tablet and phone: the form comes right after the title. "What happens next" and "Prefer email?" are under it. Desktop is the same. The closing band is gone on this page, because the form is already there.
- Stories: the small label on a card and in the Index shows the real type: "Wedding story", "Elopement story" or "Destination story" ("Story and film" with a Film URL).
- Packages: a link "Calculate your estimate" under the cards goes to the calculator. On an upright tablet the rows of the three cards start at the same height.
- Home and About on a tablet held sideways: photo and text side by side. It uses the layer names around the portraits, so keep them.
- No dot at the end of a line: story rows on phone, package rows, add-ons and story credits.
- Headings: a comma after an italic word stays with that word.
- How to edit, Design System and Components: nothing runs off the screen on phone, down to 320px. The big wordmark in the footer stays on one line below 350px.
- Form error on the button: "Not sent. Try again.", so it fits small phones.
- Journal: one line in the Sintra post now matches the story page.
- Skills "packages", "add-story", "calm-check" and "new-page", How to edit and the spec are updated. Photos are unchanged.

## 2026-12-31 · The enquiry page opens at the top

- "Ask about your date" on a package card, the calculator and the open months now always open Enquire at the top, with the package, month or estimate filled in. Before, a package button opened the page partway down.
- Smooth scroll: a click while the page is still gliding no longer moves the next page.
- On Enquire, a button that links to the same page scrolls to the form on the published site too.
- Links to "Recent stories" on Home and to the FAQ on Packages land with the title clear of the header.
- Package Calculator: one or two columns is now set in CSS. Same look.
- Skill "packages": what a new package needs on the Enquire page.

## 2026-12-31 · Tablets held sideways, and guides that match

- Home on a tablet held sideways (1000 to 1199px wide): all four main photos side by side, with the buttons beside the text, so the text sits under the faces and the hair is clear of the header. Photo Strip has a new control for it, "All sideways" (on by default). It uses the layer names in the hero, so keep them. Upright tablets, phones and desktop look the same as before.
- Skills: ten texts updated to match the template (one photo per hero panel, how photos load, real photo sizes, the two layers that are hidden on purpose, Pause motion for screen readers, 44px touch areas, "Little moments"). The files in `skills/` are the same as in Framer again.
- How to edit, step 12: the sideways tablet.
- Colour style "Rec" is now called "Status Dot". Same colour, and everything that uses it is still linked.
- README and spec describe the template as it is today: the hero, the comparison table, the FAQ, the photo sizes, what was checked, and the folders in this repo.
- Photos and page texts are unchanged, apart from How to edit.

## 2026-12-31 · Calmer code, better keyboard use

- Pause motion: screen readers now hear if it is on or off. Photos simply show while motion is paused, a panel with 2 or 3 photos never goes blank, and "Back to top" jumps at once.
- Story Wall: a clear focus ring for keyboard users (new control "Focus ring"). It only works while it is on screen and moving, so it costs nothing on tablet and phone.
- Smooth scroll: less work in the background, off while the phone menu is open, and it stops fully with reduced motion.
- "Skip to content" now lands after the header.
- Stories / Index switch: a touch area of 44px, same look.
- Package Calculator: "Enquire with this" uses the same arrow icon as the other buttons, and a new add-on starts at €700.
- Photo Strip: the old "Panel videos" choice and its clip controls are gone. Hero media is now Photos or Video. The optional film on a story (Film URL) works as before.
- Pages, photos and page texts are unchanged.

## 2026-12-31 · Clearer texts and easier taps

- Header buttons, footer social icons, legal links, "Back to top" and the small links on Home now have a touch area of at least 44px.
- Home on tablet: the dark shade over the main photos starts lower, so the faces stay clear.
- Footer: the big studio name stays on one line on tablet (80px). "Travels worldwide" is now "Travels across Europe".
- Packages: the comparison table no longer lists "Engagement session" and "Second-day session". The Weekend album says "Two included".
- Stories: the same intro on all sizes. Sofia & Rui are now under Wedding.
- Journal: no dot hangs at the end of a date line. "More stories." under a post is now "More from the journal." The post about the vows is also true for one photographer.
- Enquire: the send button uses the same arrow icon as the other buttons.
- Privacy names every field of the enquiry form. The legal pages have a new date.
- Design System and Components: no section numbers, and the samples match the site.
- Photos are unchanged.

## 2026-12-30 · Photo skills up to date

- Skill `/swap-photos`: the right size for the main photos on Home (vertical, about 1500 x 2700, at least 1200 wide), one photo per panel, panels 1 and 3 on tablet and the slider on phone. Story photos on Home are described as they move now: they slide in from the right.
- Skill `/speed-check`: the same size for the main photos.
- Skill `/add-journal`: the last check now looks at the Journal page and the new post (it named the story pages by mistake).
- Pages, photos and page texts are unchanged.

## 2026-12-30 · Main photos clear of the header

- Home on phone: the main photos start lower, so the hair is whole with clear space under the header in all four photos. The soft fade above the label is shorter, so the faces stay bright.
- Home on phone: the main area is at least 700 px high, so faces and text both fit on short screens.
- Home on tablets held sideways and on very wide, low windows: the top of the photos is no longer cut behind the header. Other desktop and tablet sizes look the same.
- Photo Strip: two new controls, **Focus Y** (0% keeps the top of every photo) and **Space above** (where the phone photo starts under a fixed header).

## 2026-12-30 · Shorter words on the package cards

- Package cards: "optional add-on" is now "optional" and "where the venue allows" is now "if the venue allows", so these rows stay on one line on desktop and phone. Icons, prices and the comparison table are unchanged.
- Package Calculator: the Sunset portraits condition says "if the venue allows" too (also the default in the code).
- Words with a hyphen no longer break in the middle in five places: "fine-art albums" (Weekend card), "in-house" (About), "in-between" (a Journal post) and "sign-ups" and "no-cookie" (How to edit). "01–07" on How to edit stays together too.
- Skill `/packages` explains the shorter words.
- Packages, "A little extra": the Sunset portraits card says "if the venue allows" too.
- How to edit, step 13 on tablet and phone: the footer networks are now right (Instagram, Pinterest and TikTok), same text as on desktop.

## 2026-12-30 · Joined letters in couple names

- Fixed: in names like "Sofia" the f and the dot of the i touched. Couple names now have letter spacing 0, so Instrument Serif joins "fi" by itself. It works for your own names too.
- Four new text styles: Display Joined, Heading 1 Joined, Heading 2 Joined and Heading 3 Joined. They are the same as Display and Heading 1 to 3, only with letter spacing 0 (and Display Joined is 58px on phone, Display 60px). If you change the size or font of a heading style, change its Joined style too.
- Used on the story page title, the next story, story rows and cards, the index list, small Journal cards, the Stories title, "35mm film" on Packages and two Design System titles. Photos and texts on the site pages are unchanged.
- Story page title on phones: 58px instead of 60px, so all five couple names stay on one line at 320px.
- Design System: a sample row for each of the four Joined styles. The template now has 16 text styles.
- How to edit ("Fonts") and the skills `/design-system`, `/rebrand`, `/new-page` and `/calm-check` say when to use the Joined styles.
- Skills `/design-system` and `/new-page`: label and button sizes now match the real text styles (labels 13px, buttons 16px, weight 400).

## 2026-12-30 · New share image

- The site has a new share image (link previews): the couple from the Home hero beside the wordmark and the headline, in the light look. It is set in Site Settings, so every page without its own picture uses it. Story and Journal pages still use their cover.
- `assets/og-default.jpg` is the same new image at 1200x630.
- Pages, photos and texts are unchanged.

## 2026-12-30 · Journal covers and About photo

- Three Journal posts have a new cover photo ("How to plan your day for better wedding photos", "Why we stay quiet during the vows", "Elopement or small wedding"), with new alt text and focus points. List cards, post pages, "More stories" and the share image of each post follow the cover.
- About: new photo at "Every moment kept", with new alt text.
- Skills `/calm-check` and `/speed-check`: the words now match the sliding story photos. Layout, page heights and all page texts are unchanged.

## 2026-12-30 · Elin & Viktor photo update

- The photos of the demo story Elin & Viktor are replaced by a new set (cover, photos 2 to 4, the gallery and the Story Wall cards on Stories and the Design System), with new alt text and focus points.
- One line of that story ("The edit") describes the new photos. Layout, page heights and all other texts are unchanged.

## 2026-12-30 · Five demo stories

- The demo story Beatriz & Tiago is removed. Five stories stay: Inês & Daniel, Maya & Jonah, Sofia & Rui, Clara & Oliver, Elin & Viktor. The lists and the lightbox counter follow the collection by themselves.
- Fixed: the last story now really shows the first story as its next story (the "First Story" section stayed hidden before).
- Story Wall: still 8 cards on Stories and 6 on the Design System. The free card shows Sofia & Rui (photo 2), and two cards on Stories swapped places so a couple is never next to itself.
- The old link page `/films/hannah-theo` is removed with its story. The other old links still forward.

## 2026-12-30 · Story photos slide

- Photos of one story now slide instead of wiping or fading: the next photo comes in from the right while the old one leaves to the left, side by side (Previous goes the other way; last to first keeps going forward). Calm, 0.85 to 0.9s, soft ease in and out, no bounce.
- Story Lightbox (CinemaLightbox): slide inside a story, new "Slide" control (0.85s). Fast clicks carry on smoothly from where the photos are; the counter always shows the photo coming in. Moving on to another story is still the soft crossfade.
- Story Rows with Story motion Auto or Scroll (FilmPreview): the feathered wipe is replaced by the same slide (0.9s; scrolling back slides the other way).
- A photo only slides in once it is loaded and decoded. Reduced motion: Story Rows stay on photo 1, the lightbox changes photos with a short soft fade. Pause motion, autoplay timing, keys, labels and photo crops are unchanged.
- Design System page: the Pause motion line says "story photo slide".

## 2026-12-29 · Story Wall cards

- Story Wall (Stories and Design System): the Clara & Oliver card has a new tall photo, so the couple sits at the same height as the others.
- Story Wall on Stories: card 6 now shows Inês & Daniel (photo, caption, link and alt text), so no picture is on the wall twice.

## 2026-12-29 · Clara & Oliver photo update

- The photos of the demo story Clara & Oliver are replaced by a new set (cover, photos 2 to 4, the gallery, the Story Wall cards, the samples on the Design System and Components pages and the default photo of the Story Card and Story Row components), with new alt text and focus points.
- Two lines of that story ("What we loved", "The edit") describe the new photos. Layout, page heights and all other texts are unchanged.

## 2026-12-29 · Story lightbox counts only the stories with a card

- Home: "View the story" on the hero now opens the first story of the page. The lightbox there lists the 3 stories with a card ("Story 1 of 3" to "3 of 3"); before it also counted a fourth story that had no card on Home.
- `components/FilmPreview.tsx`: Trigger mode has a new control "Opens" (Its own photos / First story on the page). With "First story on the page" the button follows the story cards by itself, so it stays right when the first story changes.
- A story that is on a button and on a card is counted once and opens from both. Focus returns to what was clicked. Same rule in `CinemaLightbox.tsx` and `StoryGallery.tsx`.

## 2026-12-29 · Sofia & Rui cover photo

- The cover photo of the demo story Sofia & Rui is replaced (cover, Story Wall cards and the sample story card on the Components page), with new alt text and focus point. Photos 2 to 4 are unchanged.
- One line of that story ("The edit") describes the new cover. Layout and all other texts are unchanged.

## 2026-12-29 · Cover photos no longer cut while scrolling

- The cover photo in a story row no longer moves with scroll, so the top of the photo is never cut by the card. It sits exactly like the other photos of the card and keeps its soft settle (1.07 to 1.0, from the top edge) when the row comes into view.
- Changed: `components/Motion.tsx` (override `imageDrift`). No photo, text, size or page height changed.

## 2026-12-29 · Sofia & Rui photo update

- The photos of the demo story Sofia & Rui are replaced by a new set (cover, photos 2 to 4, the gallery, the Story Wall cards and the sample story card on the Components page), with new alt text and focus points.
- Three lines of that story ("The day", "What we loved", "The edit") describe the new photos. Layout and all other texts are unchanged.

## 2026-12-29 · Maya & Jonah photo update

- The photos of the demo story Maya & Jonah are replaced by a new set (cover, photos 2 to 4, the gallery and the Story Wall cards), with new alt text and focus points.
- "The edit" text of that story describes the new photos. Layout and all other texts are unchanged.

## 2026-12-29 · Tablet fixes

- Package cards on tablet (Home and Packages): the button text has real side padding. New variants: Package Cards "Three columns (tablet)", Package Card "Tablet" and "Highlight Tablet".
- Kind words on tablet: the place never breaks inside a word, and the three name rows start at the same height (new Testimonial Card variant "Tablet").
- Home: the label above "Three ways to keep the day." is "Packages".
- Stories on tablet: the filter row sits on two lines, so nothing touches or runs over the edge.
- Design System: the Story Wall label row stacks on tablet, the wordmark note wraps, and the sample package card shows whole.

## 2026-12-29 · Two titles

- 404 page: the word "frame." in the title is italic on every screen size.
- Journal: in the title, "things." is the italic word now ("quiet" is upright), so the second line starts with an upright letter.
- Heading 1 style: the Italic mark on a word now shows Instrument Serif italic. The design-system skill says so.

## 2026-12-29 · Last holes

- About: the camera photo beside the kit list ends with the list on desktop and tablet, and both lenses are whole. On tablet the three "never skip" photos are 4:5, so the whole open album shows.
- Stories (desktop): the space between the Story Wall and the filters is one section gap.
- Enquire: the label "What happens next" has air above its line. The wide Email box under the form is gone (the address is already beside the form and in the closing band); the "Other ways" section stays in the file, hidden, with its two optional contact cards.
- Enquire: the "Ask about your date" buttons in the closing band and the header scroll to the form instead of reloading the page (Form Prefill).
- Footer: the year follows the current year (new override file CurrentYear.tsx). The typed year, now 2027, is the fallback.
- How to edit says the footer year changes by itself.

## 2026-12-28 · One spacing system

- About, Stories, Enquire, the thank-you page, Journal, journal posts, Privacy, Terms and Licences now use the same section spacing as Packages and the story pages: 112 / 88 / 72 px (desktop / tablet / phone) between sections and before the closing band. The big empty gaps are gone.
- Journal post on phone: the line with category, date and reading time wraps instead of running over the edge.
- Licences: the "Last updated" date is the same on every screen size.
- The Design System page, the spec and the skills calm-check, design-system and new-page name the new spacing.

## 2026-12-28 · Inês & Daniel photo update

- The photos of the demo story Inês & Daniel are replaced by an updated set (cover, photos 2 to 4, the gallery, the journal cover and the Story Wall card). Alt text, focus points, texts and layout are unchanged.

## 2026-12-28 · New look for Inês & Daniel

- The demo story Inês & Daniel has a new set of photos (cover, photos 2 to 4, the gallery, the journal cover and the Story Wall card), with new alt text and focus points. The journal cover is the wide photo 3, so nothing is cut on the Journal list or the post page.
- "The edit" on that story now matches the photos (a plain pale wall, no carved stone).

## 2026-12-28 · Journal cover and Story Wall card

- The journal post "Inês & Daniel: a rainy Sintra wedding" has a new tall cover photo with new alt text and focus point.
- The Story Wall card of Inês & Daniel uses the same tall photo, so both heads fit the narrow card.

## 2026-12-28 · New photos for Inês & Daniel

- The demo story Inês & Daniel has four new photos (cover, photos 2 to 4 and the gallery), with new alt text and focus points. They show on Home, Stories, the Story Wall, the story page and the thank-you page.
- "The edit" on that story now matches the photos (the line about a white rose is gone).

## 2026-12-28 · Sticky intros stick again

- Packages: the left intros ("Example availability.", "How it works.", "Working with your planner and videographer.", "Good to know.") were set to sticky but had no sticky top offset, so they scrolled away. They now have a sticky top of 120px on desktop and tablet: they stay beside their list, clear of the header, and stop at the end of their section. Phone is unchanged (no sticky).
- Enquire: the sticky intro on desktop had the same missing offset and got the same fix.

## 2026-12-28 · Packages page: less empty space

- The sections of the Packages page use the same rhythm as the story page: 112 / 88 / 72px above each section (desktop / tablet / phone) instead of 240 / 176 / 136, and 112 / 88 / 72px before the closing band. "Your estimate" sits 72 / 56 / 48px under Add-ons because it continues that section.
- The top of the page, the package cards and every gap inside cards, table, calculator and lists are unchanged. No text, colour, size or order changed. The page is about 1,070px shorter on desktop.

## 2026-12-28 · One font setting for the code components

- The small text inside the code components (package calculator, availability list, Pause motion, lightbox labels, view switch, form notes, cursor label) reads the text font from one CSS variable, `--fl-text-font`, with Lato 400 and sans-serif as the fallback. The look is unchanged. To use another text font there, add one line in Site Settings → Custom code → head: `<style>:root{--fl-text-font:"Your Font",sans-serif}</style>`.
- The code files in this repo are the same as in the Framer project again (Lato 400, 13px labels, 16px text).
- Skills: /calm-check, /voice, /translate, /accessibility-check and /design-system name the real sizes (labels 13px, body 16px).

## 2026-12-28 · Footer bottom bar

- Copyright reads "© 2026 Hollis & Wren" (the extra word "Stories" is gone). The year and the Studio Name component are unchanged.
- Desktop and tablet: one clean row with the copyright left, the legal links in the middle and "Back to top" right. "Fictional studio · Placeholder social links" sits on its own line below, left.
- Phone: the legal links wrap with even gaps and without dots, so nothing runs over the edge from 320 to 430 wide. The copyright, the links, "Back to top" and the note stack in that order.
- The legal links and "Back to top" are 32px high for easier taps.

## 2026-12-28 · One arrow, one gallery line, Lato in the docs

- Home "Good to know": the link "More questions on Packages" had two arrows (one typed, one icon). Only the icon is left. All other links were checked: no other double arrow.
- Package cards: the delivery row now reads "All photos within 6 weeks" on all three cards and on the Design System sample, so "Online gallery" is said once per card. Meaning and prices are unchanged.
- Compare table on Packages: layer names now match the visible row labels.
- Docs and guide pages name the real text font: Lato (headings stay Instrument Serif, the wordmark stays Italiana). README, spec, the Design System page, How to edit, Licences and the /design-system and /calm-check skills are updated, with the real sizes.

## 2026-12-28 · Photo words, first story after the last, link fix

- Journal post "Inês & Daniel: a rainy Sintra wedding": the story link now goes to /stories/ines-daniel. Every other link in pages, components, the menu, the footer and the CMS was checked: no other old or dead address.
- Story page: the last story now shows the first story under "Next story", so the page never just stops. It is a native one-item list that only shows when there is no next story.
- Package Calculator defaults use the photo add-ons of the Packages page: Extra hours €300 / hour, Second photographer €700, Fine-art album €500, Sunset portraits €350 (where the venue allows), 35mm film €600, Rehearsal dinner €900. Totals and deposit are unchanged.
- Labels: the story wall reads "Wedding photos" to screen readers, and the view switch default is "Stories" (control "Stories label"). File and prop names are unchanged, so nothing breaks.
- Layer names: "Reel Card" is now "Moment Card", "Film Card" is now "Story Card", and the add-on layers on Packages carry their visible names.
- Story Card label is the same on every size: "Wedding story", or "Story and film" when a story has a Film URL.
- How to edit: "one colour grade across all photos".

## 2026-12-28 · New 404 page, slider end, Design System photo

- 404 page: the "3 · 2 · 1" countdown is gone. New page: label "404", headline "This page is out of frame.", one short line, two buttons ("Back to home", "See the stories") and one photo (next to the text on desktop and tablet, below it on phone; shown in its own shape with alt text). Page title and noindex are unchanged.
- Home "Little moments": the last card now sits in a "Last Slot" frame and the "End Space" layer is removed, so the scroll ends exactly on the last card and the right arrow shows its end state without an extra tap. The look and the photos are unchanged.
- Design System page: the Moment Card sample shows the current "Petal toss" photo.

## 2026-12-28 · Story page: new order, open gallery, less empty space

- Story page order: names, line and cover as before, then "The day" as one row, the gallery, "What we loved" and "The edit", the couple quote, credits and the next story.
- The facts grid (couple, venue, location, date) is gone: all of it is in the title and the line under it.
- Gallery: no black box, no fill, no padding. Plain photos with 6 px corners, gap 24 / 16 / 12 px (desktop / tablet / phone).
- Gallery layout on desktop and tablet: the first photo is full width, the rest sit two in a row, and a last photo alone in its row is full width too. Phone: one column. Works with any number of photos, landscape or portrait: a photo is never cropped, tops are aligned.
- Demo galleries show three photos (F3, F2, F4). The cover is not repeated and the two crops are no longer used.
- A click, Enter or Space on a gallery photo opens the Story Lightbox with all photos of the story, cover first, on the photo that was chosen. No "Read the full story" link there.
- New override file components/StoryGallery.tsx (on the gallery grid). The photos stay native layers, so responsive images, lazy loading and alt texts are Framer's own.
- CinemaLightbox: the open event can name the photo to start on. FilmEmbed: the story cover is marked so the gallery can put it first in the big view.
- Gallery label: "Gallery" left, "Frames from the day" right, never stuck together.
- Spacing: 72 / 56 / 48 px from the cover to "The day", 112 / 88 / 72 px above each section and below the next story (was 240 / 176 / 136).
- Skills /add-story and /swap-photos describe the new gallery.

## 2026-12-28 · Phone hero: label, headline, two buttons

- Home on phone: the lead text under the headline is hidden, so the hero shows only the label, the headline, the two buttons and the dots. Tablet and desktop keep the lead text.
- Button variants "On Dark Solid Compact" and "On Dark Compact": no arrow, 16 px side padding. The two buttons sit side by side from 360 px wide.
- Home on phone: the dark layer behind the text is shorter and lighter (0.60 at the label, 0.64 behind the headline and buttons, soft 110 px fade above).
- Home on phone: the photo box starts 44 px higher, behind the header, so the faces sit a little higher and stay clear of the text on short phones.
- Desktop and tablet are unchanged.

## 2026-12-28 · Light first, brighter main photos on phone

- The site now opens in the light look on a first visit. The light/dark button works as before and a visitor's own choice is remembered. The device setting is not read.
- Theme Toggle: "Default" is Light in the header on every size; the code default is Light too.
- Home on phone: the label above the headline is "Wedding photography · Lisbon" on one line; the two buttons sit side by side at 390 px and wider (they wrap on narrower phones); the scroll line is hidden.
- Home on phone: the dark layer now sits only behind the text at the bottom and fades out softly above it, so the upper part of the photo stays bright.
- Button: two new variants with smaller side padding, "On Dark Solid Compact" and "On Dark Compact". Studio City: new variant "Label On Media Bright".
- Desktop and tablet are unchanged.

## 2026-12-28 · Step photos on phone

- /about, "Three things we never skip": on phone the three step photos are now 4:5 (full width, up to 560 px wide, in line with the text), so the whole photo shows on every phone. Desktop and tablet are unchanged.

## 2026-12-28 · New photo in "Three things we never skip"

- /about, step 1: a new photo of Ana and Tom, each holding a camera. New alt text.
- Text and layout are unchanged.

## 2026-12-28 · Home portrait frame on phone

- Home, "Meet Ana & Tom": on phone the photo frame is now 4:5 (full width, up to 560 px wide), the same shape as on desktop and tablet.

## 2026-12-28 · New Ana & Tom photo on Home, whole portrait on About

- Home, "Meet Ana & Tom": a new photo of the two photographers smiling at the camera. New alt text.
- /about, hero: on tablet and phone the portrait frame is now 4:5 (full width, up to 560 px wide, in line with the text), so the whole photo shows on every screen size. Desktop is unchanged.

## 2026-12-28 · New top photo on About

- /about, hero: a new close-up of Ana and Tom laughing at a photo on the back of Ana's camera. New alt text.
- Layout and motion are unchanged.

## 2026-12-28 · "Into the sea" card: phone height

- Home, "Little moments": the last card is now 264 × 469 on phone, the same as the other four (it was 264 × 533). The photo shows whole there and the row is no longer taller than its cards.

## 2026-12-28 · "Little moments" slider: last card clear of the edge fade

- Home, "Little moments": an empty spacer after the last card lets it scroll out of the soft fade on the right, so the last photo shows clean at the end of the row.
- The start of the row, the fade, the cards, the gaps and the photos are unchanged.

## 2026-12-28 · Final "Into the sea" photo

- Home, "Little moments", "Into the sea": a new photo of a laughing bride and groom hugging by the sea. New alt text. Title and place are unchanged.
- All five "Little moments" cards now show the same couple in one look. Layout, shade and motion are unchanged.

## 2026-12-28 · Final "Vows & rings" photo

- Home, "Little moments", "Vows & rings": a new photo with faces. Groom and bride stand face to face and he slides a gold ring onto her finger, in front of a light wall. New alt text. Title and place are unchanged.
- Moment Card component: the default photo is now the "Hand in hand" photo, with its alt text. No card on any page changes.
- Layout, shade and motion are unchanged.

## 2026-12-27 · Final photos for "Hand in hand" and "The big hug"

- Home, "Little moments", "Hand in hand": a new photo of a smiling bride and groom cheek to cheek, holding hands, in front of a light wall. New alt text.
- Home, "Little moments", "The big hug": a wider version of the same photo, so the bride's head has the same size and height as in the cards next to it.
- Titles, places, layout, shade and motion are unchanged.

## 2026-12-27 · "The big hug" replaces "Happy tears"

- Home, "Little moments": the third card is now "The big hug", a smiling bride with closed eyes hugging her mother, who is seen from behind, in front of a light wall. It replaces "Happy tears". The place stays Douro.
- New alt text and focal point. Layout, shade and motion are unchanged.

## 2026-12-27 · New "Vows & rings" photo

- Home, "Little moments", "Vows & rings": a new close-up of a groom sliding a gold ring onto the bride's finger, in front of a light wall. Title and place are unchanged.
- New alt text and a focal point on the hands. Layout, shade and motion are unchanged.

## 2026-12-27 · New "Happy tears" photo

- Home, "Little moments", "Happy tears": a new photo of a bridesmaid with a gentle smile, dabbing a happy tear with a white handkerchief, in front of a light wall. Title and place are unchanged.
- New alt text. The focal point keeps her whole head and the hand with the handkerchief in view. Layout and motion are unchanged.

## 2026-12-27 · Sharper "Petal toss" photo

- Home, "Little moments", "Petal toss": the same moment in a sharper, larger file (2295 × 4080) with a light wall behind the couple.
- Title, place, alt text and focal point are unchanged. Layout and motion are unchanged.

## 2026-12-27 · New "Petal toss" photo

- Home, "Little moments": the second card, "Petal toss", has a new close-up of the bride and groom laughing at each other while cream rose petals fall. Title and place are unchanged.
- The photo is full size (1530 × 2720) with new alt text. Its focal point sits between the two faces, so the slow zoom keeps both faces and their hair in view. Layout and motion are unchanged.

## 2026-12-27 · Three new photos

- Home, "Little moments": the third card is now "Happy tears", the mother of the bride wiping a happy tear. It replaces "On 35mm". The place stays Douro.
- About, "Made to revisit": a new photo of the open wedding album, with a smiling bride and groom on one page and a white bouquet on the other.
- About, kit list: the heading photo is now a camera with a leather strap and two spare lenses on a pale table.
- All three are full size, with new alt text. The focal points are set so faces and the camera stay whole on phone, tablet and desktop. Layout and motion are unchanged.

## 2026-12-27 · New hero photos

- Home hero: the four panels now show one couple in four moments: a look, a whisper, a quiet moment with foreheads together, and a laugh.
- Heads sit at the same height in every panel, so the row reads as one calm line. Each photo keeps its own Focus X.
- Photos are full size (1530 × 2720), so the panels stay sharp on large and Retina screens. New alt text on all four.
- Tablet shows panels 1 and 3 (the look and the quiet moment). The phone slider goes through all four as before.

## 2026-12-27 · New album photo

- About, "Made to revisit": the photo is now an open wedding album, with the couple on one page and a white bouquet on the other.
- Its focal point keeps both faces whole at every width. New alt text. The old editing desk photo is no longer used.

## 2026-12-27 · New vows photos

- About, "Every moment kept": the photo is now a close-up of a bride during the vows.
- Journal post "Why we stay quiet during the vows": new wide cover of the same moment, with its focal point set on her face so list cards, the post cover and the share image keep her whole face in frame.
- New alt text on both. The old microphone photo is no longer used.

## 2026-12-24 · Story lightbox: closes after the link, and works with Pause motion

- After "Read the full story" the lightbox now always closes, also in the Framer preview. It closes on a plain click or Enter on the link, and whenever the page it was opened from is gone (for example the browser Back button). It no longer reads the browser address, which does not change in the preview.
- cmd/ctrl/shift-click and middle click still open the story in a new tab and leave the lightbox open.
- The link is hidden on the story's own page without reading the address.
- Pause motion: lightbox photos show at once, with no fade and no zoom, the same as reduced motion. This also holds when Pause motion was on before the page loaded or is pressed while a photo is fading in. Before, the photo could stay invisible.

## 2026-12-24 · Links inside code components

- "Read the full story" in the story lightbox now moves to the story page inside the site, with no full page load. It also works in the Framer preview, where it used to show "404 page not found".
- The link keeps a real address, so cmd/ctrl-click, middle click, "open in new tab" and the Enter key work as before.
- The lightbox closes itself when the page changes (that link or the browser Back button): the page is shown again, scrolling is unlocked and focus moves to the new page.
- The same change for the other links inside code components: Story Wall stills, Availability List rows and the Package Calculator button. A drag on the Story Wall never opens a link.

## 2026-12-24 · Photos only, and Stories URLs

- No video or audio in the demo. Story clips, the Little moments clips, the "Preview" tag and the clip controls are gone, and the Stories CMS no longer has Clip fields. "View gallery" opens the photo gallery on desktop, tablet and phone.
- The "Every word, kept." audio section on Home and the VowsPlayer component are removed. Licences no longer has a Sound section.
- Optional film link kept for studios that also offer film: Film URL, Runtime and Music stay in the CMS and nothing about film shows while Film URL is empty.
- URLs: /films is now /stories and story pages are /stories/[couple]. The Home anchor is #stories. Old demo story links forward to the new pages.
- Journal slugs: how-to-plan-your-day-for-better-wedding-photos, why-we-stay-quiet-during-the-vows, elopement-vs-small-wedding-photos.
- Names: the CMS collection is Stories; components are Story Card, Story Row and Moment Card; the guide says Story Wall.
- Wording: Packages has "Working with your planner and videographer.", the Home FAQ asks "Do you work alongside videographers?", About describes a two-person team, and the 404 line, guide pages and skills use photography words.
- Footer and phone menu socials: Instagram, Pinterest, TikTok (placeholder links).
- Story gallery on phones: plain photos without the black frame; the label reads "Gallery".
- Light/dark switch: fixed a case where the icon changed but the colours did not (when the page styles load after the switch first runs). The switch now reads the colour rules on every change.
- How to edit: step 12 is now "Hero & moments". All 16 skills updated to match.

## 2026-12-19 · Sharper hero and a phone slider

- Hero shows 4 still couple close-ups, one per panel, in full resolution. Photo Strip now asks the browser for a large enough image, so the panels stay sharp on Retina screens and phones. Zoom 1 = fully still.
- On phones the hero is one full-width photo that slides through all 4 couples (every 4 s, 0.7 s slide). Swipe left or right to move by hand. Small square dots sit above the bottom line. With reduced motion or Pause motion it does not move by itself; swipe still works.
- Photo Strip has a new Arrange setting: Side by side (default) or Slider, with Every, Slide, Dots bottom, Dots left, Dots layer and Canvas slide.

## 2026-12-18 · Wedding photographer wording

- Firstlook is now a template for wedding photographers. All visible text uses photography wording: hero, about, packages, FAQ, process, terms, privacy, footer, page titles and descriptions, story pages and journal posts.
- Studio name is Hollis & Wren (no "Films"); the footer line reads WEDDING PHOTOGRAPHY and the demo email is hello@hollisandwren.photo.
- Packages now list hours of coverage, photographers, edited photos, a sneak peek within a week, an online gallery within six weeks, a fine-art album and sunset portraits. Add-ons: second photographer, fine-art album, sunset portraits, 35mm film, extra hours and rehearsal dinner. The package calculator matches.
- Nav and buttons: "Stories", "All stories", "View gallery". The /films URL stays the same.
- The clip players and their labels stay for now and will be replaced with photos in the next update.

## 2026-12-17 · Pre-launch polish

- Story pages open with the film: the Film Player sits right under the title (poster + “Play sample clip · 0:08”), replacing the photo crossfade header. With no clip or film link it shows the cover photo as a still (Film Player → No film).
- Film Player clip mode now uses its own clean player: play/pause, thin progress bar (seekable, keyboard arrows), time, mute and full screen, 4px corners, controls fade while playing.
- Film rows on hover-capable screens show a small “Preview” tag when a story has a clip; the preview fades in faster (0.4 s).
- Little moments: each card's poster photo now loads right after the page loads, so the card never shows empty before its clip.
- Story title and venue line show at first paint (no fade-in wait); the poster loads with high priority.
- Film wording throughout (“View the film”, “Recent films”, “Highlight film”, page titles “…, a wedding film”).
- One plain line about demo media on the Licences page; other demo-media notes removed from the pages.
- Footer legal row: Privacy · Terms · Licences · How to edit.
- Journal demo posts are longer (2–3 min reads).

## 2026-12-17 · Sample clip button and all story clips

- Film Player: with a Clip, the button reads “Play sample clip” plus the clip's length (e.g. “· 0:08”), read from the first few KB of the file once the player is near the screen, or typed in Clip length. A Film URL keeps “Watch film”. The poster photo loads with the page.
- The player always plays when clicked, also with reduced motion or Pause motion; those only stop the automatic previews (hero, moment loops, hover previews).
- The demo now has a clip for all six stories (preview only). Adding one is just a Clip and Clip (phone) in the story's CMS item.

## 2026-12-16 · Moment and story clips

- Reel Card (Little moments) has an optional Clip and Phone clip. The clip plays muted while the card is on screen, with the Still as its poster, and is only loaded once the card is near the screen.
- Films CMS has optional Clip and Clip (phone) fields. Desktop film rows play the clip muted on hover (loaded on the first hover), and the story page shows a “Play film” button that opens a plain player with normal controls, sound off to start. A Film URL still works and is used instead.
- The demo adds four moment clips and clips for Inês & Daniel and Maya & Jonah, colour-matched to the site's soft film look. They are for preview only. Replace them with your own footage before you publish.
- Reduced motion, Save-Data and Pause motion keep the photos.

## 2026-12-16 · Hero clips load only when seen

- Photo Strip clips (Panel videos and Video) are only created once their panel is on screen or within 200px of it, so a hero that is off screen downloads no video. Posters show until then.

## 2026-12-16 · Hero clips on phones

- Photo Strip panels get an optional Phone poster and Phone focus X, so a phone clip can be framed on its own.
- Panel 3 of the demo hero has a phone clip that follows the face, so it stays in view on narrow phones.
- The hero clips are for preview only. Replace them with your own footage before you publish.

## 2026-12-16 · Hero video panels

- Photo Strip has a new Hero media option, Panel videos: each panel plays a short muted loop, with Photo 1 as its poster. Clips load after the page, play only while on screen, and phones get lighter clips.
- The demo hero now uses it: four short vertical clips, colour-matched to the site's soft film look.
- Reduced motion, Save-Data and Pause motion keep the posters only.
- Text sizes: body and label text are 1px larger.

## 2026-12-16 · Story motion: Auto, Scroll or Still

- Film Row has a "Story motion" option. Auto (now the Home default): no pinning; while a story photo is on screen it steps through photos 1–4 by itself (about 3 s each, soft wipe, gentle zoom settle) and pauses when off screen. The photo frame opens softly the first time it scrolls into view.
- Scroll keeps the pinned scroll story as an option. Still shows photo 1 only (used on /films).
- Reduced motion, Pause motion and Data Saver: photo 1 only, no reveal.

## 2026-12-16 · Scroll story on Home

- Home "Recent stories": on desktop and tablet each story row pins for a short scroll and steps through its four photos with a soft left-to-right wipe and a gentle zoom settle. The scroll is smoothed and each photo stays at least about a second, so fast scrolling never flickers. A small four-line progress hint shows where you are.
- Phones never pin: the photo changes slowly on its own while it is on screen.
- Reduced motion, Pause motion and Save-Data keep the first photo, still. Photos 2–4 load after the page.
- One switch: Film Row → Scroll story (on for Home, off on /films).

## 2026-12-16 · New story photos

- All six stories have a new, more natural photo set: soft overcast light, close framing and a different look and place for each couple. Covers, hover photos, story headers, galleries, the lightbox, the Film Wall, Film Row and Film Card defaults, the hero "View the story" button and the Design System and Components pages all use the new photos.
- Gallery crops were remade from the new first and second photos, and every photo has a new focal point on the faces and new alt text.
- Story details now match the photos: Maya & Jonah marry in London, Clara & Oliver in a snowy wooden chapel in Røros, Sofia & Rui in a museum courtyard in Porto. Two couples are new: Elin & Viktor (Smögen, Sweden) and Beatriz & Tiago (Alfama, Lisbon). Their old links forward to the new pages and are hidden from search.
- Testimonial places and design-system samples were updated to match.

## 2026-12-15 · Optional hero video

- Photo Strip: new **Hero media** switch, Photos (default) or Video. Video mode plays one muted, looping, inline background video from an uploaded MP4/WebM or a Vimeo/YouTube link, over a poster that shows first.
- Loads after the page has loaded; phones use an optional lighter Phone video or keep the poster; reduced motion and Save-Data keep the poster and load nothing; Pause motion pauses it; it pauses off screen. Extra shade keeps the hero text readable.
- New poster Focus X / Focus Y so faces stay in frame. The demo still uses photos, so it loads no video.
- /swap-photos, /rebrand, /speed-check and the Start here page explain the switch.

## 2026-12-15 · Eight more skills and Start here

- New skills: /swap-photos, /add-journal, /add-testimonial, /connect-form, /new-page, /translate, /accessibility-check and /speed-check (16 in all). Each was tried in a fresh copy of the project.
- How to edit: a new Start here section lists all 16 skills, each with a ready-to-copy Agent prompt, the five most useful first.
- /launch-check now ends by running /seo-check, /accessibility-check and /speed-check.

## 2026-12-15 · Booking tools fixes

- Enquire: the demo Send button is off from the first paint (a style rule and a tiny inline script ship in the page HTML), not only after the site's scripts load.
- Form Prefill: choosing a different package clears the estimate note and the hidden Estimate field. Link fields are split before they are decoded, so add-on names with "&" arrive intact. Impossible dates (31 February) are ignored, and a note only shows when the date field really took the date.
- Availability List: open months and seasons no longer put the 1st of the month into the required date field. The month travels as a note and a hidden "Preferred month" field; couples pick the exact day. Rows have an optional Exact date instead of Date.
- Package Calculator: add-ons have an optional Condition (Drone: "where the venue allows"), and the Extra hours buttons read "Add one extra hour" and "Remove one extra hour".
- Guest count and Budget ranges no longer overlap (20 to 49 guests, €2,500 to €3,999 …).
- /packages: the calculator sits closer to Add-ons.
- Skills: /packages now covers the deposit on Enquire, the thank-you page and Terms; /seo-check applies the title rule to indexed pages and lists the helper-page exceptions; /voice allows buttons of up to five words.

## 2026-12-15 · Spec refresh

- docs/spec.md now describes the template as built: photo-first, 16 page layouts, 2 CMS collections, booking tools, 8 skills and the Basic plan limits.

## 2026-12-15 · Booking tools and three new skills

- Packages: new "Your estimate" section with the Package Calculator. Pick a package and add-ons to see an estimate and the deposit (Deposit % control, 30% by default); "Enquire with this" opens the form with the package picked and the estimate noted. Its "Show prices" switch matches "Show card prices".
- Packages: the example availability rows are now one Availability List. Open months link to the form and fill in the date; booked months stay plain text. The "Example availability" label stays.
- Enquire: optional Guest count and Budget (EUR) selects with labels. Package Prefill is now Form Prefill: it also fills the date from availability links and sends the calculator estimate as a hidden "Estimate" field, with a short note above the fields.
- New skills: /packages (keeps every package promise in sync), /seo-check (search and sharing audit) and /voice (calm UK English house style). /rebrand and /launch-check mention the calculator, availability and form fields; How to edit steps 03, 04, 07, 11 and 12 point to them.
- Copy: vows section says "recorded with dedicated audio".

## 2026-12-15 · Final pre-launch fixes

- Enquire: a Demo Form Lock at the top of the form shows "Demo only. Sending is off in this preview." and turns off the Send button. Switch Sending on after connecting Send To (/rebrand, /launch-check and How to edit explain it).
- Skip to content link on every page (shows on keyboard focus).
- Hero strip: panel 3 now shows a first look and a cufflink detail, so no hero face repeats a story cover.
- About: the Ana & Tom heading sits centred next to the portrait.
- Design System: motion guide matches the site (14px line rise, 1.04 card zoom, 0.4s page crossfade, reading line), all 27 colour styles noted including Control Border, Button text style added. Submit error reads "Something went wrong. Try again."
- Footer socials are labelled as placeholder links until you add your own; How to edit step 12 explains the Social Link component.
- Licences: one set of photo reuse terms, matching the listing.
- Components page: story card examples use matching photos and alt text (Sofia & Rui for Bussaco Palace).
- Film Wall asks for images at its panel width, not the full screen width.
- Journal: new optional SEO title field; post page titles stay under 60 characters.
- 404: the decorative countdown is no longer a heading.
- Inês & Daniel: "The edit" describes the carved stone close-ups.
- /packages: removed an editor note from the live page.

## 2026-12-15 · New story photos

- All six stories have new close-up photos (F1–F4 and the gallery), and Home and About have a new studio portrait.
- Every story photo has a focal point on the faces. Story Preview, Film Wall and Story Lightbox now follow each photo's focal point (Focus X is only a fallback).
- The Film Wall uses single-face photos so its tall panels never cut a face.
- Couple three is now Clara & Oliver (/films/clara-oliver). The old link forwards there.
- /add-story explains how to set focal points.
- Sofia & Rui's venue is now Bussaco Palace, to match the new photos.

## 2026-12-14 · Footer socials

- TikTok joins Instagram and Vimeo in the footer.
- Social Link now has 11 network variants (Instagram, Vimeo, TikTok, YouTube, Pinterest, Facebook, LinkedIn, X, Threads, WhatsApp, Email) with Link and Label props: duplicate an icon to add a network, pick its variant, or delete it.
- /rebrand explains how to change social links; /launch-check flags placeholder social links.

## 2026-12-14 · Calm motion

- Section headings rise 14px line by line (0.7s, 80ms per line, once). The hero headline shows at once.
- Story and journal cards: only the photo zooms gently (1.00 to 1.04) inside its frame on hover; the card, title and buttons stay put. Story cards show a cream "View story" label instead of the cursor on desktop, and a "View story →" link on touch screens.
- Story rows no longer crossfade extra photos on hover (Story Preview has a new "Hover photos" switch if you want it back).
- Pages crossfade in 0.4s.
- New Reading Line component: a 1px line at the top of story and journal pages that fills as you read.
- The hero headline waits for its own font (1.2s at most) so the hero never jumps when the font loads.
- Story row names are now level-2 headings on /films and Home (same look).
- Reduced motion keeps everything still; Pause motion stops the heading rise and the photo zoom.

## 2026-12-14 · Pre-launch, part 2

- Footer: Instagram and Vimeo icons (new Social Link component, 20px line icons, accent on hover). They link to placeholders until you add your own; /rebrand and /launch-check remind you.
- One label style everywhere: 12px, 500, +0.15em, 1.4 line height, also inside the photo wall, audio player, lightbox, story preview tag, Films/Index switch and Pause motion. Photo wall captions use the On Media colour.
- One muted text colour (#625B52 in light mode), readable on the cream band too.
- Clear heading scale: 84 / 52 / 30 / 24 (new Heading 4 for press names and card quotes). Story names in lists use Heading 3.
- Page intros on Packages, Films and Journal use Body Large, like About and Enquire.
- New Button text style shared by every button, including "Send enquiry" (still 52px tall) and "View the story" on story pages.
- Form fields and checkboxes use a new Control Border colour with at least 3:1 contrast in both themes.
- The Feature package card uses the same muted description colour as the other cards.
- Phone: testimonial and package cards have 24px side padding.
- Audio player track tabs have a 44px tap area.
- Journal cards all show category, date and reading time.
- The enquiry page now lives at /enquire. /inquire forwards there and keeps the package choice.

## 2026-12-14 · Pre-launch

- Skills: /add-film is now /add-story (four photos, optional film link); new /launch-check; /rebrand, /design-system and /calm-check updated. Rebrand names every component variant.
- Type: Instrument Sans body text at weight 450, labels 500 (same sizes). Vows player track labels 500.
- Enquiry button states (Sending / Sent / Error) use Instrument Sans.
- Story pages hide empty Camera and Vendors rows.
- Small labels wrap at 320px (hero line, About awards, story demo note).
- README: skills list, photo stories, no showreel wording.

## 2026-12-14 · Steady hover

- Buttons keep the same size on hover: the arrow nudges inside a fixed slot and the underline slides in. Nothing around a button moves.
- "All stories", "More questions on packages" and "See packages" links fade on hover instead of sliding.

## 2026-12-14 · Polish

- Package row icons line up with the first line of text, also when a row wraps.
- Stronger shade behind the hero text and a soft fill behind "View the story".
- Site language set to English (United Kingdom).
- On very small phones (under 341px) the header wordmark is a little smaller, so the menu button always fits.
- Small copy fixes on Enquire, Home, Privacy and the Maya & Jonah story.

## 2026-12-14 · Final fixes

- Pause motion shows a pause icon while motion runs and a play icon when paused, with matching "Pause motion" / "Play motion" labels.
- The story lightbox has a "Read the full story" link when opened from Home or a film card.
- Film Wall images no longer repeat their caption as alt text.
- Copy pass: package wording ("4–5 min highlight film", "Ceremony and speech films"), deposit, travel and delivery lines match across cards, FAQ, terms and thank-you page.
- Story pages: no generic gear row; music credits only show when a film link is set. Story texts now describe the photos shown.
- The Sintra journal post is a photo story with a link to its story page; journal posts show a "Fictional demo" label and new read times.
- Demo enquiry form shows a small "Demo form" note; the privacy sample lists the fields the form asks for.
- One date style everywhere (19 September 2026).
- Phone header has more room between the wordmark and the theme switch; the hero scroll line has stronger contrast.
- Navigation and footer say "Enquire"; Components page has a proper H1.

## 2026-12-14 · Final sweep

- Copy proofread in UK English: "enquiry" and "Licences" throughout, hyphenated "60-second teaser" and "30-minute call", curly apostrophes everywhere, small numbers written as words in sentences.
- Dates on story pages, film cards and the journal now use the UK format (19 September 2026).
- The About quote now matches on phone and tablet, and the Sofia & Rui story has its own quote.
- Heading order fixed on the phone Films grid and the thank-you page.
- How to edit is now a 10-minute quick start (7 steps), followed by 6 optional extras.

## 2026-12-14 · Last polish

- Phone menu: when closed, the menu panel is removed from the page, so Tab and screen readers never reach hidden links. Esc and Close still return focus to the menu button.
- Phone hero: the headline and both buttons fit on a 390×700 screen, with better crops for the couple photos and a slightly stronger shade behind the text.
- Testimonial cards show the couple's initials in a small 4px square instead of a photo.
- Packages FAQ trimmed to six questions (payments, custom packages, travel, VAT, moving the date, music). Home keeps four different ones.
- "Now booking 2027 & 2028" now appears only in the closing call-to-action. Other section openers have their own short lines.
- "Little moments" carousel: a soft fade on the right edge shows there is more to scroll. The 48px previous/next buttons have labels.
- Packages intro reads well with prices on or off. How to edit mentions it beside the price switch, and tells you to update the Runtime when you change a Film URL.
- Licenses page rewritten: fonts, photos and sample sound listed separately.

## 2026-12-14 · Final round

- New "Pause motion" button (components/MotionPause.tsx) in the header, and in the phone menu. It stops the hero crossfade, the gentle zooms, the Film Wall drift and the small looping hints across the site, and remembers the choice for the visit. Visitors who prefer reduced motion get a still site as before.
- Small looping hints (scroll cue, 404 sweep) are now light CSS loops that the pause can freeze (components/AmbientLoops.tsx).
- The Film Wall holds still while keyboard focus is inside it.
- FAQ items are real buttons with aria-expanded and aria-controls; Enter and Space both open and close them (components/Accordion.tsx).
- Footer: new "Signup enabled" switch (off in the demo, with a short note) and "Phone link" switch, so placeholder numbers are not clickable. Studio Email has an "Email link" switch.
- Packages, How it works and the FAQs now promise the same things (filmmakers, delivery times, gallery, travel). "Show prices" on Package Cards is now called "Show card prices".
- How to edit explains the new switches and how to connect a newsletter tool.

## 2026-12-14 · Polish

- Package rows now show one of three states, with matching icons and words: Included, Optional add-on or Where venue allows. Cards, the comparison table and the add-ons use the same wording.
- New "Show prices" switch on Package Cards: turn it off to show "Prices on request" with the same button.
- Comparison table: sideways scroll on phones, with row and column header roles.
- Photo-only stories are labelled "Photo story"; when a Film URL is set, the label reads "Film".
- Footer newsletter is a real form with an email field. The personal-story field on Inquire is optional.
- Phone menu: Esc now closes the menu reliably and puts focus back on the menu button.
- Tablet "How it works" steps lay out in two readable columns.

## 2026-12-14 · No video

- Every video is gone: film covers, hover previews, film pages, the lightbox and the social strip now use photos.
- Film cards crossfade through 4 photos while hovered (still cover on touch screens); the film page header photo crossfades through all 4 with a slow zoom and opens the story.
- The lightbox is a calm photo slideshow (Previous / Next, Esc, arrow keys, focus kept inside). Labels say "View the story".
- Social strip: 5 vertical photos with a slow, staggered zoom (still with reduced motion).
- Films collection: new Photo 2–4 fields; Preview Video and Film URL removed. Licenses page simplified.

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
- 2026-12-13: Round C features. Film stills play a short muted preview on hover while the other films dim, with a small "Watch · runtime" tag (components/FilmPreview.tsx). "Watch the film" opens a cinema lightbox with Previous / Film 1 of N / Next, Esc and arrow keys and a focus trap (components/CinemaLightbox.tsx). The vows player now has Vows, Toast and Ambience tracks and a 1px scrub bar. Social clips strip of 9:16 cards with hover preview. Quiet "Now booking 2027 & 2028" line (Booking Line component) and an Open dates list on Packages (Availability Row component). New "Working with your photographer" section. Simpler inquiry form (names, email, date, venue, one true thing) with What happens next 01 / 02 / 03 and the direct email. Film pages get a contact sheet of 2.39:1 stills and Music / Camera / Vendors credits from new Films fields (Preview Video, Music, Camera, Vendors). The Films page has a Films / Index switch; Index rows float a still next to the pointer (components/FilmsView.tsx). Placeholder preview and social clips are cut from the free Mixkit hero clip; the toast and ambience audio is self-made with no voices.
- 2026-12-13: Real demo media. Six film covers, 36 contact-sheet stills (portraits on one row, landscapes on the next), film clips for the lightbox, 5 second hover previews, a new Home hero film, six 9:16 social clips, About photos (portrait, the three approach points, kit) and Journal covers, all with written alt text. Old placeholder media removed. The cinema lightbox now hides the page behind it, so the header no longer shows through, and keeps Previous / Next clear of the Framer badge (new Bottom space control). Home planner quote gets a small portrait.
- 2026-12-13: Clearer film lengths. The lightbox and the hover tag now show the real length of the linked clip ("Film preview · 0:08", label editable in the lightbox). The CMS Runtime field is shown only where it means the whole film, as "Full film 12:48" (Films index, film page). The film page player opens the lightbox. Journal card meta stays on one line (date and category; read time stays on the featured post and the article). Films index stacks on phone. Calmer crop of the planning cover.
- 2026-12-13: Sharper films. The Home hero and the lightbox films are re-encoded near source quality (fine grain kept), the hero poster is now the film's first frame at full retina width, and the planning post has a new cover photo.
- 2026-12-13: Smoother loading. Photos and videos no longer fade in from transparent (no washed-out cards in light mode), the saved theme applies before the first paint (no light/dark flash), every clip's poster is its first frame, and the serif heading reveal no longer clips accents.
- 2026-12-13: Photo hero. The Home hero is now a full-screen photo with a slow Ken Burns drift and its own tablet and phone crops. The hero video and Pause film control are gone; Watch the film opens the cinema lightbox. New share image.
- 2026-12-13: Hero tidy-up. Removed the red recording dot, and the scroll hint now reads "Scroll to see the films" and jumps to Recent films (also shown on phone).
- 2026-12-13: Film strip hero. The Home hero is now a row of vertical films (4 / 3 / 2 by screen size) with first-frame posters, staggered starts, lazy loading and pause off screen (new VideoStrip component). Two social clips replaced with real footage. New Licenses page in the footer.
- 2026-12-13: Real films. All six wedding films now use real footage: hover previews, lightbox films, covers and contact sheets come from the same clip, with alt text that describes each frame. Lukas & Jonas became Sofia & Rui (Bussaco Forest). Social clips are all real, light daytime footage (five clips). The hero strip is all light, daytime clips (getting ready, rings, lace, ring on a white dress), with a softer text shade. The vows audio now loads only when you scroll near the player. The Licenses page lists every clip.
- 2026-12-13: Light fixes. Hero panel 4 is now a bride with a tulip bouquet by a sunny window. Hannah & Theo's film is set on the Algarve cliffs (Ponta da Piedade). Elena & Marta's film and photos are a little lighter.
- 2026-12-13: Back to top works. The footer button now scrolls smoothly to the top (instantly for reduced motion), works with Enter and Space, and moves keyboard focus to the page content (new BackToTop override). The footer has more room at the bottom.
- 2026-12-14: Photo hero. The Home hero is now four vertical photo panels that slowly crossfade through three photos each with a gentle zoom, staggered so they never change together (new PhotoStrip component, easy photo swaps in Panels). No video in the hero any more; VideoStrip removed. Tablet and phone show two full-height panels, gaps follow the light/dark background; reduced motion shows the first photos, still.
- 2026-12-14: Honest demo and fix round. Demo labels now describe photo stories (no runtimes, no "watch" promises); the vows player is labelled "Sample audio"; Home and the footer say the studio and imagery are demo content. Optional film player: add a Vimeo or YouTube link in the new Film URL field (plus Runtime) and the film page shows a click-to-load player (components/FilmEmbed.tsx; no requests before the click, YouTube no-cookie, Vimeo do-not-track); empty = photo story only. Home gets Meet Ana & Tom, an "As featured in" row of sample titles, Recent stories, the full package cards, example testimonials, How it works (4 steps with timeframes), a short FAQ, and a demo phone number and address in the footer. One shared Package Cards component (Home and Packages, equal heights, buttons aligned, same 8 rows on every card, add-ons row with example prices); each button opens the inquiry form with that package chosen (components/PackagePrefill.tsx). Phone menu closes on link tap and Esc, locks page scroll and keeps focus inside (components/MenuHelper.tsx). Lightbox is manual by default with Previous / count / Next under the photo on phone. Hero photo strip loads only the next photo of each panel, after the page has settled. One H1 per page, a main landmark, a visible focus ring on form fields, required consent, light-mode accent at AA contrast, noindex on helper pages, social placeholders hidden until set, and a simpler Films page on phone and tablet.
