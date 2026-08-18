# Cinematography from Scratch

**Anyone can learn to film. This is the order to learn it in.**
A free curriculum for photography and videography — one opinionated path from "what is exposure" to publishing graded, deliberate, cinematic work. No signup, no paywall, forever.

**▶ Learn here: https://thedarknight21.github.io/cinematography-from-scratch/**

For anyone who has ever looked at their own photos and known they should have come out better. No film degree, no cinema camera, no eye you were born with — just knowing what the controls do, in the right order, on the camera you already own.

## How to use the platform

**1 · Follow the path.** Seven acts, 38 lessons: *Seeing Light → The Frame → Motion → Log & Color → Light → The Edit & Sound → Ship It*. Acts I–II and IV (19 lessons) are fully written; the rest are outlined and in development. Every lesson runs the same loop:

> **Learn the concept → set it on YOUR camera → go shoot the drill.**

Pick your camera once (iPhone / Sony α / Fujifilm X) and every lesson's "On your camera" section speaks it — exact menus, exact settings. Progress is tracked in your browser; each act is a film strip whose frames expose orange as you complete lessons.

**2 · Practice in the Grade Lab.** Color grading is learned by grading. The [Lab](https://thedarknight21.github.io/cinematography-from-scratch/lab/) hands you broken negatives — a wrong white balance, a flat log image, a gray sunset — with real grading controls (exposure, temp/tint, contrast, blacks, saturation) and a reference to match. The flat images are exact mathematical inverses of a hidden grade, so a perfect grade genuinely reconstructs the reference. Score 90+ and it's a print.

**3 · Shoot the drills.** Every lesson ends with a shooting exercise. The artifact of this course isn't a certificate — it's footage you made.

## Use it with Claude Code (the tutor)

Optional, and free. This whole course is also a folder of plain files you can download. Open it with [Claude Code](https://claude.com/claude-code) and `CLAUDE.md` turns Claude into the course tutor — it has read every lesson:

```bash
git clone https://github.com/TheDarkNight21/cinematography-from-scratch.git
cd cinematography-from-scratch
claude
```

Then just talk to it:

| Say | What happens |
|-----|--------------|
| `quiz me` / `where should I start?` | Placement quiz — a few questions, one at a time, then it routes you to your starting lesson |
| `quiz me on act one` | Mastery quiz for an act (Acts I–II and IV live now) |
| `review my drill` | Describe or share your drill shots; get coached against that drill's rubric — what works, the one biggest fix, a re-shoot challenge |
| `critique my grade` + paste | In the Grade Lab, hit **Copy grade report** and paste it — the tutor knows the pipeline and coaches you without spoiling the answer |
| any concept question | Answered from the actual lessons, with the lesson cited |

The tutor won't dump answer keys, and it won't reveal Grade Lab targets unless you ask to be spoiled.

## The current assignments (drills)

| Drill | Lesson |
|-------|--------|
| **Auto-mode autopsy** — same scene 3×: auto, exposed for window, exposed for shadows | I.01 How a Camera Sees |
| **Aperture sweep** — identical frame at every full stop | I.02 Aperture |
| **Two shutters, one street** — motion at 4 speeds + 1/50 vs 1/500 at 24fps | I.03 Shutter Speed |
| **Find your ceiling** — night ISO ladder, then beat it with one lamp | I.04 ISO |
| **Manual mode day** — a full day in M, 20+ deliberate frames | I.05 The Exposure Triangle |
| **Fly instruments only** — expose by histogram/zebras alone; clip & crush on purpose, attempt rescue | I.06 The Histogram Doesn't Lie |
| **The color of your day** — one object, five lights, locked WB | I.07 The Color of Light |
| **Ten frames, one subject** — ten different compositions of one thing | II.01 The Rules That Aren't Rules |
| **The Hitchcock walk** — same framing at three focal lengths; one length for an hour | II.02 Focal Length Is a Feeling |
| **Three depths, one story** — assigned vs offered attention + a rack focus | II.03 Depth of Field |
| **One location, three frames** — recompose (not crop) 16:9 / 2.39 / 9:16 | II.04 Aspect Ratios |
| **Build the ladder** — WS→ECU on a face + lens-height power test | II.05 Framing People |
| **One scene, five frames** — wide/medium/close/detail/movement, cut to 60s | II.06 One Scene, Five Frames |
| **Meet the negative** — same scene standard vs log; grade both, watch the window return | IV.01 What Log Actually Is |
| **Profile triptych** — cooked / cinematic middle / log with the full setup checklist | IV.02 Picture Profiles |
| **Find the floor** — log exposure ladder −2..+2, grade all five, find where your camera breaks | IV.03 Exposing Log |
| **Translate, then abuse the translator** — conversion LUT on good, starved, and unbalanced clips | IV.04 LUTs |
| **Earn a print** — 90+ on all three Grade Lab exercises, then grade your own log clip | IV.05 Grading Fundamentals |
| **One look, five frames** — one graded look enforced across an Act II coverage set | IV.06 Building a Look |
| **The Grade Lab** — three grading negatives: WB rescue, log-to-life, golden hour | [/lab](https://thedarknight21.github.io/cinematography-from-scratch/lab/) |

## The canon

The curriculum is original writing grounded in the books professionals actually learned from — *Understanding Exposure* (Peterson), *The Filmmaker's Eye* (Mercado), *The Five C's of Cinematography* (Mascelli), *Cinematography: Theory and Practice* (Brown), *Color Correction Handbook* (Van Hurkman), *Painting with Light* (Alton), *In the Blink of an Eye* (Murch). Buy them; they're the best money-to-skill ratio in this craft.

## Repo layout

```
lib/curriculum.ts               # single source of truth: acts, lessons, cameras
content/acts/<act>/<lesson>.mdx # written lessons
content/cameras/<system>.mdx    # camera setup guides
quizzes/                        # tutor question banks + drill rubrics
lib/lab.ts + scripts/make-lab.py# Grade Lab exercises (pipeline + image generation)
scripts/make-focal-diagrams.py  # lesson figures -> public/diagrams/*.svg (real projection maths)
app/                            # Next.js App Router pages (fully static)
```

Lesson MDX components: `<CameraTabs>`/`<Camera system="...">`, `<Drill>`, `<KeyIdea>`, `<Recap>`, `<Books>`, `<Figure>`/`<FigureRow>`.

Figures are generated, not drawn: `python3 scripts/make-focal-diagrams.py` rewrites `public/diagrams/`. Change the scene constants at the top of the script rather than editing the SVG, so the numbers in the captions stay true.

## Develop

```bash
npm install
npm run dev
```

Deploys to GitHub Pages automatically on push to `main` (`.github/workflows/deploy.yml`).

## Contribute

- **Lessons:** anything marked `outline` in `lib/curriculum.ts` needs writing. Match the lesson anatomy (concept → camera tabs → drill → recap → books), keep the voice serious-but-warm, cite the canon.
- **Cameras:** adding a system = one guide in `content/cameras/` + `<Camera>` blocks in lessons + one entry in `lib/curriculum.ts` (Canon and Lumix are next).
- **Lab negatives:** new exercises = a CC0 photo + a target grade in `scripts/make-lab.py` and `lib/lab.ts`.
- **Quizzes:** banks live in `quizzes/`; keep answers in brackets, tutor-only.

Grade Lab photos: "Cafe in Paris" & "Cafe Tingis, Tanger" by Nicolas Vigier, "Sunset over Trommekilen" by W.carter — all CC0 via Wikimedia Commons.
