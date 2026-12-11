# Film-look test images

First tests of the Firstlook film look, made on 2026-12-12 with Nano Banana Pro. Output: 2048×1152 JPEG, 16:9. No grading or edits yet; these are raw outputs.

| File | Scene | Film stock in prompt | Verdict |
|---|---|---|---|
| `01-vineyard-golden-hour.jpg` | Couple walking through a Douro vineyard, veil in the wind | Portra 400 | Very real. Good skin, wrinkled linen, flare, grain. Hero-still candidate. |
| `02-lisbon-getting-ready.jpg` | Mother buttoning the dress by a Lisbon window | Portra 400 | Very real. Door frame in the foreground feels like a real documentary shot. Hands are clean. |
| `03-courtyard-first-dance.jpg` | Two grooms dancing under string lights, flash + drag shutter | Cinestill 800T | Real "dance floor flash" feel. Background faces are a bit soft and samey; fine as a gallery shot, check before using big. |

What worked:
- Naming a real camera, lens and aperture, plus a film stock.
- Asking for flaws: pores, flyaway hair, wrinkled fabric, motion blur, foreground blur.
- Saying "not posed, no HDR look, no plastic skin" at the end.

Next:
- Add the shared grade (see `docs/firstlook-image-prompts.md`) so all images match.
- Test a couple reference image, to keep the same faces across one film's gallery.

The full prompts are in `docs/firstlook-image-prompts.md`, under "Test prompts".
