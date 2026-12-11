# Firstlook — image and video prompt pack

Prompts for every image and clip in the spec's shot list (`docs/spec.md`, section 9.2). Everything is photo-real, documentary and cinematic, and all of it shares one film look.

Last updated: 2026-12-12.

## How to use this

1. **Build each prompt from blocks:**
   - images: `[SHOT] + [COUPLE CARD] + [LOOK BLOCK] + [AVOID BLOCK]`
   - video: `[SHOT] + [MOTION] + [LOOK BLOCK] + [AVOID BLOCK]`
2. **Lock each couple's faces first.**
   - For each couple, generate the **anchor portrait** (section 3) and pick the best one.
   - Pass that anchor as a reference image for every other shot of that couple.
   - Nano Banana 3 takes up to 14 references (4 characters). Add a second "outfit" reference if the clothes drift.
3. **Tools:**
   - Stills: **Nano Banana 3** (Gemini app, Flow or API). Nano Banana Pro is retired on 22 Dec 2026.
   - Video: **Gemini Omni 1.2 Flash** in Flow, 720p, then the free 1080p upscale. Veo 3.1 Lite is the fallback.
   - Turn off the visible watermark in settings. SynthID and C2PA stay in the files, which is fine.
4. **Generate at the native ratio when the tool allows it.**
   - Gemini / AI Studio / Flow give the full ratio list.
   - Some tools only offer 16:9, 9:16 and 1:1. There, generate the nearest ratio and crop.
5. **Make 2–4 variations per shot and keep the best.** Check hands, rings, eyes, teeth, text and background faces at 100%.
6. **Grade and export.**
   - Run every keeper through the same grade (section 7).
   - Then export at the web sizes in section 8.
7. **Name files by ID** (`I13-ines-daniel-ready.jpg`) and log each one in `assets/licenses.md`: tool, model, date and plan used.

## 1. Look block (paste into every prompt)

```
Shot as a still frame from a documentary wedding film. Natural, available light only;
the warmth comes from the light itself (low sun, window, haze), not from an orange tint.
Close, intimate framing, partly blocked by something soft in the foreground.
Real skin texture with pores, fine lines and slight blemishes; flyaway hair; real
fabric with creases and folds. Slightly imperfect framing, a little motion blur where
people move, shallow depth of field with soft out-of-focus foreground elements.
Colour grade like Kodak Portra 400 scanned film: warm creamy highlights, slightly
muted desaturated greens, soft lifted blacks, natural skin tones, gentle halation
around bright highlights, fine visible film grain, subtle vignette.
```

**Night / reception variant** (replace the colour sentence for night shots):
```
Colour grade like Cinestill 800T film: warm tungsten tones, red halation around
practical lights, deep soft blacks, visible grain. Direct on-camera flash mixed
with ambient light, dragged shutter with light trails.
```

## 2. Avoid block (paste at the end)

```
Not posed, not looking at the camera unless stated. Not everyone smiling the
same way: mixed, real expressions (eyes closed, mid-blink, tears, looking away). No symmetrical composition,
no plastic or airbrushed skin, no HDR look, no oversaturated colours, no glowing
edges, no extra fingers, no text, no logos, no watermark, no signage.
```

Tool notes:
- **Google (Nano Banana, Veo):** Google's guides say positive wording works better ("empty stone street", not "no cars"). Keep the avoid block short.
- **Veo** has a separate negative prompt field: list the items without "no", e.g. `posed, plastic skin, HDR, text, logo, watermark`.
- **Midjourney:** use `--no text, logo, watermark` plus raw mode.
- **FLUX:** no negative prompt. Describe what you want instead.
- **Hands:** keep hands small in frame, holding something, or partly hidden.

## 2b. The real-studio feel (rules for the whole set)

Real wedding film studios don't show a set of perfect golden-hour postcards. They mix things up and keep it imperfect. Apply these to the full shot list:

1. **Go closer.** Most frames should be medium-close or close: faces, hands, a veil over half a face. At most **one wide scenic shot per film**, with the couple small in the lower third.
2. **Put something in front.** A door frame, a guest's shoulder, vine leaves, a veil, a glass. It should be soft and out of focus.
3. **Real, mixed expressions.** Not everyone grinning. Ask for eyes closed, mid-blink, crying and laughing at once, looking away, a parent's face. In crowd shots, guests react differently (some cheering, one filming on a phone, one talking, one looking the other way).
4. **About 1 in 4 images in black and white.** Generate in colour, then convert with `tools/film_grade.py --mode bw` so all B&W shots match. Best for vows, speeches, the dance floor and quiet moments.
5. **Party = direct flash + dragged shutter.** Harsh on-camera flash, light trails, motion blur on arms, sweat, loosened ties, a tilted frame. Use the night look block.
6. **1–2 "analogue" frames per film.** A soft Super 8 frame made in post with `tools/film_grade.py --mode super8` (4:3, soft, warm light leak, black film gate). Use small, never as the hero.
7. **Not every frame is golden hour.** Each film gets one other light: overcast mist, hard window light, tungsten interior or blue hour.
8. **Same couple across the whole film.** Each film's 6 gallery images, its cover and its loop are one couple on one day:
   - Make the anchor portrait first.
   - Pass it as a reference for every other shot.
   - Repeat the couple card word for word.
   - The 2026-12-12 test kept Clara & Amir's faces the same across all 5 reference shots.
9. **Real places, a bit of clutter.** Tiles, chairs, glasses on a table, a phone on a windowsill. Not a tidy set.

**Intro collage set (Home, after the hero).** 5 stills from different films, laid out as an edited collage on a deep warm brown/near-black ground:
- offset frames that bleed off the page edges
- tiny 5–30px corner overlaps
- no rotation, no borders, no shadows
- the headline set over the frames

| Slot | Ratio | Shot |
|---|---|---|
| A | 16:9 (loop) | V6, Clara's veil across the frame (C4) |
| B | 9:16 | Close: Inês laughing under the umbrella, rain on her face (C1) |
| C | 4:5, B&W | Hands: Lukas and Jonas holding hands on the bike handlebar (C3) |
| D | 3:2 | Party flash: Elena and Marta on the dance floor, motion blur (C5) |
| E | 4:5 | Getting ready: Hannah lacing her boots by the fire, the cape on a chair (C6) |

## 3. Couple cards (the cast)

Every person is fictional. Each card is pasted into every shot of that couple. Generate the **anchor portrait** first and reuse it as a reference.

> Two of the six demo couples are same-sex: **Lukas & Jonas** (Copenhagen) and **Elena & Marta** (Mallorca).

| # | Couple | Card (paste as written) | Place and light |
|---|---|---|---|
| C1 | **Inês & Daniel** (Sintra, rain) | `Inês: Portuguese woman, 29, olive skin, dark wavy shoulder-length hair half pinned up, small gold hoop earrings, long-sleeve ivory lace dress. Daniel: Portuguese man, 32, short dark hair, short trimmed beard, navy wool suit, no tie, white shirt open at the collar.` | Romantic forest garden with moss-covered stone walls, ferns and old stone stairs, light rain, soft grey diffused light, clear umbrellas |
| C2 | **Maya & Jonah** (Lake Como) | `Maya: Black British woman, 31, dark brown skin, natural coily hair in a low bun, small pearl earrings, simple ivory silk slip dress. Jonah: white American man, 33, tall, light brown tousled hair, clean-shaven, cream dinner jacket with black trousers.` | Italian lakeside villa terrace with stone balustrade, cypress trees, mountains across the lake, sunset into blue hour, wooden boat |
| C3 | **Lukas & Jonas** (Copenhagen, elopement) | `Lukas: German man, 34, round tortoiseshell glasses, short ash-blond hair, light grey suit. Jonas: Danish man, 31, red-brown hair, freckles, short beard, dark green suit. Matching small white flower buttonholes.` | Nordic city streets and red-brick civic building steps, bicycles, overcast soft daylight, wet cobblestones |
| C4 | **Clara & Amir** (Douro vineyard) **= hero couple** | `Clara: woman, 30, fair freckled skin, long auburn hair in a loose low bun with strands falling, long sheer cathedral veil, simple crepe dress with open back. Amir: British-Iranian man, 32, dark curly hair, light stubble, warm brown skin, sand-coloured linen suit, white shirt.` | Terraced vineyard on steep river valley hills, golden hour, haze, dust |
| C5 | **Elena & Marta** (Mallorca finca) | `Elena: Spanish woman, 35, tanned skin, short black pixie cut, ivory jumpsuit with wide legs. Marta: Spanish woman, 33, long dark brown hair, loose, flowing ivory linen dress, gold sandals.` | Stone finca with olive trees, dry grass, pale stone walls, bright warm afternoon sun, long tables outdoors |
| C6 | **Hannah & Theo** (Isle of Skye, elopement) | `Hannah: Scottish woman, 28, pale skin with pink cheeks, long strawberry-blonde hair blowing loose, ivory dress with a heavy cream wool cape. Theo: English man, 30, black, short cropped hair, beard, brown tweed three-piece suit, walking boots.` | Wild green highland cliffs and sea, dramatic moving clouds, mist, wind, soft cold light with breaks of sun |
| F | **Ana & Tom** (the studio founders) | `Ana: Portuguese woman, 38, dark hair tied back, no makeup look, black t-shirt and black trousers, small tattoo on her forearm. Tom: British man, 40, short greying beard, dark navy overshirt, cap worn backwards. Both look like working filmmakers.` | Lisbon streets, studio with editing desk, on location with cinema camera and gimbal |

**Anchor portrait prompt (one per couple, 4:5):**
```
Medium portrait of [COUPLE CARD], standing close together outdoors in [PLACE AND LIGHT],
looking at each other and laughing, both faces clearly visible, waist-up, 85mm lens at f/2.
[LOOK BLOCK] [AVOID BLOCK]
```

## 4. Video clips

**Video tool settings:**
- 8 s, 16:9 or 9:16, 720p then upscale to 1080p. Audio is removed on export.
- Start from the graded still of the same shot (image-to-video) so the clip matches the gallery.

**Seamless loops:**
- Use first + last frame with the **same image for both** (Omni supports this for 3–10 s clips).
- Describe motion that keeps going ("keeps drifting", "sways"), not an action that finishes.
- If it still jumps, crossfade the last 0.5 s into the start in Resolve.
- Ask for one gentle camera move only.

**Motion line to add to every clip:**
```
Slow, steady cinematic camera move, handheld-gimbal feel, 24fps film motion blur,
natural movement of wind in hair and fabric. No cuts, no zoom, no sudden motion,
no text. The scene ends close to how it began so it can loop.
```

| ID | Ratio, length | Start still | Shot prompt |
|---|---|---|---|
| **V1** | 16:9, 8 s, ≤4 MB | `HERO-STILL` (C4) | `Clara and Amir walk slowly away from the camera between rows of grapevines at golden hour, her long veil lifting and floating sideways in the wind, Amir looks back at her and laughs. The camera follows behind them at walking pace, low sun flaring through the veil.` |
| **V1-P** | 9:16, 8 s | `HERO-STILL-P` (C4, vertical crop/regen) | Same as V1, framed vertically: `the veil fills the upper half of the frame, the couple in the lower third.` |
| **V3** | 16:9, 6 s | I1 | `Inês and Daniel share a clear umbrella on mossy stone stairs in the rain, Daniel tilts the umbrella and rain drips from its edge, Inês laughs and leans into him. Slow push-in.` |
| **V4** | 16:9, 6 s | I2 | `Maya and Jonah sit at the end of a wooden boat on the lake at sunset, Maya rests her head on his shoulder, the water reflects warm light. Slow lateral drift.` |
| **V5** | 16:9, 6 s | I3 | `Lukas and Jonas ride two bicycles side by side down a wet cobbled street, laughing, one reaching for the other's hand. Camera tracks alongside.` |
| **V6** | 16:9, 6 s | I4 | `Clara's veil billows across the frame in the vineyard, Amir's hand reaches in to catch the edge. Slow motion feel.` |
| **V7** | 16:9, 6 s | I5 | `Elena and Marta walk hand in hand under olive trees, dappled sunlight moving across them, Marta's linen dress moving in the breeze. Slow dolly back.` |
| **V8** | 16:9, 6 s | I6 | `Hannah and Theo stand on a windy cliff edge above the sea, Hannah's cape and hair whip in the wind, Theo wraps his arms around her from behind, clouds racing. Slow orbit.` |
| **V9** | 9:16, 6 s | gallery still C1 | `Vows in the rain: close-up of Inês reading her vows from a folded paper, rain on the umbrella above her, her voice catching, Daniel's out-of-focus shoulder in the foreground.` |
| **V10** | 9:16, 6 s | gallery still C2 | `Last dance: Maya and Jonah slow dancing alone on the terrace under string lights, late night, warm tungsten light, Cinestill night look.` |
| **V11** | 9:16, 6 s | gallery still C5 | `Confetti: Elena and Marta walk out through guests throwing dried flower petals, petals floating in the sunlight, both laughing.` |
| **V12** | 9:16, 6 s | gallery still C6 | `Sunset kiss: Hannah and Theo kiss on the highland cliff as the sun breaks under the clouds, wind in the cape, silhouette with warm rim light.` |
| **V2** | 16:9, 45–60 s | — | **Not generated as one clip.** Cut from V1, V3–V12 (16:9 versions) plus 4–6 extra 8 s clips in an editor (DaVinci Resolve free). Add licensed music. |

**Hero stills for V1:**

- **HERO-STILL** (16:9): `Clara and Amir walk away from camera between rows of grapevines on steep terraced hills at golden hour, her long sheer veil lifted sideways by the wind, Amir glancing back at her mid-laugh, low sun behind them with warm rim light, haze in the air, shot on an ARRI Alexa Mini with a vintage 50mm lens at T2.` + C4 card + look + avoid. *(Test 01 used almost this prompt.)*
- **HERO-STILL-P** (9:16): the same prompt, framed vertically with the veil filling the upper half.

**Posters (P1):**
- Export the first frame of each final clip as JPEG at the clip's size.
- That way the poster matches the loop's first frame exactly, with no jump.

## 5. Film covers, scope covers and galleries

**I1–I6, film covers:**
- 16:9, export 2400×1350.
- Each cover is the "hero" moment of that film. Generate it at 16:9 (or 21:9 and crop to 16:9).

**I7–I12, scope covers:**
- 2.39:1, export 2400×1004.
- Crop them from the same image as I1–I6, centered on faces. If the tool has 21:9, generate the cover at 21:9 first, then take both crops from it.

| ID | Film | Cover shot |
|---|---|---|
| I1 / I7 | C1 Inês & Daniel | `Inês and Daniel kiss under a clear umbrella on moss-covered stone stairs in a forest garden, light rain falling, raindrops lit by soft grey light, 35mm lens at f/2, wide enough to show the stairs and ferns.` |
| I2 / I8 | C2 Maya & Jonah | `Maya and Jonah lean on a stone balustrade on a lakeside villa terrace at sunset, mountains across the lake, Maya laughs with her head thrown back, Jonah watches her, 50mm lens.` |
| I3 / I9 | C3 Lukas & Jonas | `Lukas and Jonas run down wide red-brick civic building steps holding hands, a few friends throwing rice, overcast soft light, wet ground, 35mm lens, slight motion blur.` |
| I4 / I10 | C4 Clara & Amir | Use **HERO-STILL** variation 2 (a different moment from the same set). |
| I5 / I11 | C5 Elena & Marta | `Elena and Marta sit at the head of a long outdoor table under olive trees, raising glasses, guests blurred on both sides, bright warm afternoon sun with dappled shade, 35mm lens.` |
| I6 / I12 | C6 Hannah & Theo | `Hannah and Theo stand small in a wide landscape on green highland cliffs above a grey sea, cape blowing, dramatic clouds with a break of sun, 24mm lens, the couple in the lower third.` |

**I13–I48, galleries:**
- 6 per film. Use the film's couple card plus the anchor as reference.
- Use the night variant of the look block for shot 6.
- Ratios: shots 1, 3 and 5 at **4:5** (export 1600×2000); shots 2, 4 and 6 at **3:2** (export 2000×1333).
- If time is short, drop shots 2 and 4 (24 images total).

| Shot | Moment | Prompt pattern |
|---|---|---|
| 1 (4:5) | Getting ready | `[Partner] getting ready by a window in the morning, a friend or parent helping with buttons or a tie, window light, shot through a half-open door.` |
| 2 (3:2) | Details | `Close-up detail of [couple's rings / shoes / bouquet / handwritten vows] on [a wooden table / a stone sill], soft window light, 100mm macro lens, shallow focus.` |
| 3 (4:5) | First look | `[Partner A] turns around and sees [Partner B] for the first time that day, hand over mouth, emotional, the other partner's back soft in the foreground.` |
| 4 (3:2) | Ceremony | `During the ceremony at [place], [Partner A] reads vows while [Partner B] wipes a tear, a few guests blurred in the foreground, 85mm lens.` |
| 5 (4:5) | Portrait walk | `[Couple] walking and talking in [place and light], candid, not looking at the camera, one leaning on the other, 50mm lens.` |
| 6 (3:2) | Party / night | `[Couple] on the dance floor at night, guests around them cheering, direct flash and dragged shutter.` (night look) |

**Per-film specifics** (drop into the pattern):
- **C1 Sintra:**
  - Ready: an old stone house in Sintra.
  - Details: vows written on paper that has been rained on a little.
  - Ceremony: in a stone chapel.
  - Night: a stone hall with candles.
- **C2 Como:**
  - Ready: a villa room with frescoes.
  - Details: pearl earrings on a marble sink.
  - Ceremony: on the terrace with the lake behind.
  - Night: dancing on the terrace with string lights.
- **C3 Copenhagen:**
  - Ready: a small Scandinavian flat with white walls.
  - Details: two matching gold bands on a bike saddle.
  - Ceremony: a small wood-panelled civic room, only 6 guests.
  - Night: dinner in a candlelit bistro, not a dance floor.
- **C4 Douro:**
  - Ready: a farmhouse with tiled floors.
  - Details: a wine glass and rings on a barrel.
  - Ceremony: between the vines.
  - Night: a long-table dinner, then dancing.
- **C5 Mallorca:**
  - Ready: a whitewashed room with wooden shutters.
  - Details: gold sandals and an olive sprig.
  - Ceremony: under an olive tree.
  - Night: a courtyard with paper lanterns.
- **C6 Skye:**
  - Ready: a cottage with a wood fire, boots by the door.
  - Details: a wool cape and a thistle buttonhole.
  - Ceremony: on the cliff with only 2 witnesses and wind.
  - Night: a pub-style room with warm light. No flash; use the tungsten look.

## 6. People, studio and journal

| ID | Ratio, export | Prompt |
|---|---|---|
| **I49** | 4:5, 1600×2000 | `Ana and Tom, two working wedding filmmakers, standing in a narrow Lisbon street with tiled facades, Tom holds a compact cinema camera on a shoulder rig, Ana holds a gimbal, both laughing at something off-camera, late afternoon light bouncing off pale walls.` + F card + look + avoid |
| **I50** | 4:5, 1600×2000 | `Ana filming a couple out of focus in the background at golden hour, seen from behind her shoulder, the camera monitor glowing, Tom nearby holding a reflector.` + F card |
| **I51** | 4:5 | `Close-up of hands clipping a small lavalier microphone onto a groom's lapel, a wireless audio transmitter in the other hand, window light, 85mm lens.` (no faces) |
| **I52** | 4:5 | `A compact cinema camera on a motorised gimbal resting on a stone wall at golden hour, a vineyard soft in the background, dust in the light.` |
| **I53** | 4:5 | `A dim editing room at night: a desk with two monitors showing a color grading timeline of a wedding film, a mug of tea, notes and a hard drive, warm desk lamp light, Ana seen from behind.` (screens show blurred images, no readable text) |
| **I54** | 16:9, 2400×1350 | Journal "How to plan your day for a better wedding film": `A handwritten wedding day timeline on paper, pinned on a corkboard with a few printed film stills and a pencil, soft daylight.` (keep handwriting illegible) |
| **I55** | 16:9 | Journal "Why we always mic the vows": `Close-up of a small wireless microphone pinned to a wedding dress strap, the ceremony blurred behind.` |
| **I56** | 16:9 | Journal "Inês & Daniel: a rainy Sintra wedding": use a C1 gallery image (shot 5, crop to 16:9). |
| **I57** | 16:9 | Journal "Elopement vs. small wedding": `Two people in wedding clothes sitting alone on a highland hillside, wind, a tiny ceremony setup with two chairs in the distance.` (C6) |
| **I58–I60** | 1:1, 800×800 | Testimonial thumbs: crops from the galleries of C1 and C2, plus one planner shot (`a wedding planner in a linen blazer holding a clipboard, mid-laugh, a venue blurred behind`). |

## 7. One grade for everything (post-processing)

Even with the look block, images from different runs drift. To fix that:

1. **First pass: `tools/film_grade.py`** (free, Python + Pillow + numpy). One command per image gives every still the same look:
   - warm highlights, lifted milky blacks, muted olive greens, soft halation
   - the digital edge taken off, fine grain mostly in the mid-tones, a light vignette
   - `--mode bw` for black-and-white, `--mode super8` for analogue frames
   ```
   python tools/film_grade.py raw/I13.png graded/I13.jpg
   python tools/film_grade.py raw/I16.png graded/I16-bw.jpg --mode bw
   ```
2. **Final pass (heroes and covers): darktable or Lightroom,** with one saved preset based on the graded test images:
   - warm white balance (+5–10 temp), highlights −20, black point lifted (+10, matte curve)
   - greens toward yellow, −15 saturation; skin kept natural
3. **Grain goes on last, the same amount on everything.** Grain added before upscaling turns into "plastic", so upscale first.
4. **Resolution:** some routes give only 1280×720. Generate finals at 2K in Gemini / AI Studio / Flow, then grade.
5. **For video,** use the same look in DaVinci Resolve (free):
   - Build the grade once with nodes in Resolve and export it as a `.cube` LUT.
   - Use that LUT on the clips in Resolve, and on the stills with darktable's LUT 3D module, so both match.
   - Film Look Creator and the Halation effect are Studio-only (the free version adds a watermark). Use normal nodes plus a grain overlay instead.
   - Keep grain finer on video than on stills, because grain makes video files much bigger.
5. **Check for AI tells at 100% zoom:** fingers, rings, teeth, ears, earrings that don't match, background faces, any letters. Fix with inpainting (Nano Banana edit or Photoshop generative fill) or drop the image.

## 8. Export sizes for Framer

| Asset | Export | Format | Target size |
|---|---|---|---|
| Full-bleed stills (hero poster, CTA bg) | 3200–3840 px wide | JPEG q85 | ≤ 1.5 MB |
| Covers (16:9) | 2400×1350 | JPEG q85 | ≤ 600 KB |
| Scope covers (2.39:1) | 2400×1004 | JPEG q85 | ≤ 500 KB |
| Gallery 4:5 / 3:2 | 2400 px long edge | JPEG q85 | ≤ 600 KB |
| Thumbs 1:1 | 800×800 | JPEG q85 | ≤ 150 KB |
| Hero loop V1 | 1920×1080, 24fps, 8 s | MP4 H.264, no audio | ≤ 4 MB |
| Phone loop V1-P | 1080×1920, 8 s | MP4 H.264, no audio | ≤ 3 MB |
| Film loops V3–V12 | 1920×1080 or 1080×1920, 6 s | MP4 H.264, no audio | ≤ 3 MB |
| OG | 1200×630 | JPEG | ≤ 200 KB |

Framer notes (official help pages, checked 2026-12-12):
- **Images:**
  - Framer converts uploads to AVIF, with WebP as a fallback, and serves resized versions. So upload a good JPEG, not a tiny one, and leave resolution on **Auto**. Framer never upscales.
  - Source: https://www.framer.com/help/articles/how-are-images-optimized-in-framer/ and https://www.framer.com/help/articles/image-resolution-options/ (updated Sep 15, 2026).
- **Video:**
  - Framer does **not** compress or resize video at all, so the file you upload is what every visitor downloads.
  - Keep loops under 5 MB, because browsers re-download larger media on each loop.
  - Use H.264 MP4, not AV1 (older iPhones and Macs can't play it).
  - Always set a poster image: it enables lazy loading.
  - Source: https://www.framer.com/help/articles/how-are-videos-optimized-in-framer/ (updated Oct 5, 2026).
- **Full showreel V2:** host on Vimeo or YouTube and embed it, not as an uploaded file.

Example ffmpeg command for a loop (no audio, web-friendly):
```
ffmpeg -i in.mov -an -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 26 -preset slow -movflags +faststart -vf "scale=1920:-2" V1.mp4
```
Raise `-crf` (27–30) until the file is under the target size.

## 9. Not AI

- **Favicon / monogram (F):** set in Bodoni Moda as "H&W" in Framer. Not generated.
- **OG image:** made in Framer from the hero still and the wordmark.
- **Logos and venue photos:** none. Real venue names appear in text only.

## Test prompts (used for `assets/tests/`)

Model: Nano Banana Pro, 16:9, 2026-12-12.

1. `01-vineyard-golden-hour.jpg`: "Candid documentary wedding photo, a still frame from a wedding film. A bride and groom in their early thirties walk away from camera between rows of grapevines in the Douro valley at golden hour, the bride's long sheer veil lifted sideways by the wind, the groom glancing back at her mid-laugh. Shot on an ARRI Alexa Mini with a vintage Cooke 50mm lens at T2, shallow depth of field, slight motion blur on the veil. Low sun behind them, warm rim light on hair, soft lens flare, haze in the air. Real skin texture with pores and freckles, natural imperfections, flyaway hair, a wrinkled linen suit, dust on the dress hem. Colour grade like Kodak Portra 400 film: warm highlights, slightly muted greens, lifted soft blacks, gentle halation around highlights, fine visible film grain. Not posed, not symmetrical, no text, no watermark, no HDR look, no plastic skin."
2. `02-lisbon-getting-ready.jpg`: "Candid documentary wedding photo, a still frame from a wedding film. Close moment in a sunlit old Lisbon apartment on the morning of the wedding: a bride in her late twenties with natural curly dark hair sits by a tall open window while her mother fastens the small buttons at the back of her dress. Morning window light, sheer curtain moving, dust in the light beam, terracotta rooftops soft out of focus outside. Shot on a Sony FX3 with a 35mm lens at f/1.8, handheld, slightly off-center framing, part of a door frame blurred in the foreground. Real skin texture, fine lines, visible pores, imperfect manicure, real fabric folds and creases. Colour grade like Kodak Portra 400 film: warm highlights, muted greens, soft lifted blacks, gentle halation, fine film grain. Not posed, no text, no watermark, no HDR look, no plastic skin."
3. `03-courtyard-first-dance.jpg`: "Candid documentary wedding photo, a still frame from a wedding film. Night reception in a stone courtyard of a Portuguese quinta, string lights overhead: a groom in his forties spins his husband on the dance floor, both laughing with eyes half closed, guests blurred around them clapping. Direct on-camera flash mixed with warm tungsten ambient light, slight motion blur and light trails from dragging the shutter, a bit of sweat on the forehead, loosened ties. Shot on a Canon R5 with a 28mm lens. Colour grade like Cinestill 800T film: warm tungsten tones, red halation around the lights, deep but soft blacks, visible film grain. Not posed, no text, no watermark, no HDR look, no plastic skin."

**Round 2 (2026-12-12): same couple, Nano Banana 3 at 1280×720, then `tools/film_grade.py`.**

1. `04-clara-amir-anchor`: the anchor portrait prompt from section 3 with the C4 card, 9:16.
2. `05`–`09`: the anchor image was passed as a reference. Each prompt starts with "Same woman/man as the reference image (Clara… / Amir…)", followed by:
   - `05` getting ready through a half-open door
   - `06` first look between the vines
   - `07` vows over a guest's shoulder (graded to B&W)
   - `08` golden hour walk (plus a Super 8 version)
   - `09` night party with direct flash and string lights
