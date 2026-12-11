# Firstlook — Framer template for wedding videographers

A cinematic website template for wedding videographers and wedding film studios, built in [Framer](https://www.framer.com/). It will be published as a **free** template on the Framer Marketplace.

The demo studio is **Hollis & Wren Films**, a fictional two-person team in Lisbon that films weddings across Europe. All names, couples, venues, quotes and prices in the demo are made up.

> Status: **Planning.** Nothing is built in Framer yet. The live preview link and Marketplace link will go here once it ships.

## What's in the template (planned)

- **14 pages:** Home, Films, Film detail (CMS), Packages, About, Inquire, Thank-you, Journal, Journal post (CMS), Privacy, Terms, 404, How to edit, Design system
- **2 CMS collections:** Films and Journal, so it fits Framer's Basic plan
- **Looping film hero:** a 16:9 video on desktop and its own 9:16 file on phones
- **Letterbox showreel player:** black bars slide in, then the reel plays full screen
- **Light and dark mode:** one toggle, every color has both modes
- **Inquiry form:** date, venue, guest count and package, ready for real leads
- **Agent Template:** Framer Agent skills (`/rebrand`, `/add-film`, `/packages`, `/design-system`, `/launch-check`) and a design system page

## Design

| | |
|---|---|
| Look | Dark, warm, filmic. One champagne accent. Real-looking wedding imagery with film grain. |
| Type | Bodoni Moda (display), Geist (body), Geist Mono (labels) |
| Corners | 4px on buttons, inputs and chips, 6px on cards. No pill shapes. |
| Motion | Framer's built-in effects first: appear, scroll, hover, overlay, ticker, carousel |
| Breakpoints | Desktop 1200+, tablet 810–1199, phone up to 809 |

Full details: [`docs/spec.md`](docs/spec.md).

## Tech and how it's built

- **Framer** is where the design, CMS and pages live. Framer canvas designs can't be stored in git, so this repo holds everything around them.
- **Framer MCP** is used to build and edit the project from the terminal, with visual checks in the Framer editor.
- **Code components** (React + TypeScript) only where Framer has no native option, such as the light/dark toggle.
- **CMS content** is kept as JSON so it can be reviewed and re-imported.
- **Images and video** are photo-real, cinematic and generated for this template, so they can be shared inside a free remixable template. Prompts are in [`docs/firstlook-image-prompts.md`](docs/firstlook-image-prompts.md).

## Repo layout

```
docs/
  spec.md                      Template spec: pages, sections, CMS, design system, motion, SEO, listing
  firstlook-image-prompts.md   Prompt pack for every image and video
assets/
  tests/                       Test images for the film look
copy/                          Page copy (added during the build)
cms/                           CMS seed data as JSON (added during the build)
skills/                        Framer Agent skill texts (added during the build)
components/                    Code components (.tsx) (added during the build)
listing/                       Marketplace cover, previews and description (added at launch)
CHANGELOG.md
```

## License

© Waruna Bandara Rathnamalala. All rights reserved. The template itself will be free to use through the Framer Marketplace under Framer's terms. The files in this repo are shared to show the work and are not licensed for reuse.
