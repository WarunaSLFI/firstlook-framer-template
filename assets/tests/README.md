# Film-look test images

Tests for the Firstlook film look. All people are fictional and AI-generated.

## Round 1: three different scenes (Nano Banana Pro, 2048×1152)

| File | Scene | Verdict |
|---|---|---|
| `01-vineyard-golden-hour.jpg` | Couple walking through a vineyard, veil in the wind | Very real. Hero-still candidate. |
| `02-lisbon-getting-ready.jpg` | Mother buttoning the dress by a Lisbon window | The most real of all tests: backlit, door frame in front, candid. |
| `03-courtyard-first-dance.jpg` | Two grooms dancing under string lights, flash | Real party feel. Background faces are a bit samey. |

## Round 2: one couple across a whole day (Nano Banana 3, 1280×720)

`raw-nb3/` holds the untouched outputs and `graded/` the same images after `tools/film_grade.py`. See `contact-raw-vs-graded.jpg` for raw vs graded side by side.

| File | Shot | Real? | Notes |
|---|---|---|---|
| `04-clara-amir-anchor` | Anchor portrait (reference for the rest) | Mostly | Real skin and freckles, but a posed "both laughing" smile |
| `05-clara-getting-ready` | Friend pins the veil, shot through a door | Mostly | Good framing. Light too even, smile a bit posed. |
| `06-first-look` | First look in the vines | Not yet | Postcard-wide, and it ignored "foreground leaves" and "turning" |
| `07-vows` → `graded/07-vows-bw.jpg` | Vows over a guest's shoulder, B&W | **Yes** | B&W + grain hides the AI smoothness. Best of round 2. |
| `08-golden-hour-walk` | Walk away down the vineyard path | Not yet | Too wide and scenic. Works better as the small Super 8 version. |
| `09-party-flash` | Night party, flash, string lights | Half | Great energy, but every guest laughs the same way. Flash not harsh enough. |

**What we learned:**
- Same faces across all 5 reference shots ✅. The anchor-reference method works.
- The grade makes everything feel more like film. B&W is the easiest win.
- Biggest remaining gap: framing that is too wide and clean, and expressions that are too uniform. The prompt pack now asks for closer frames, foreground blur and mixed expressions.
- 1280×720 is too small for finals. Final images will be made at 2K.
