# Cinematography from Scratch

A free, zero-to-cinematic curriculum for photography and videography — the "AI Engineering from Scratch" idea, applied to the craft of making cinematic images. No signup, no paywall, forever.

**The path:** seven acts, 38 lessons — Seeing Light → The Frame → Motion → Log & Color → Light → The Edit & Sound → Ship It. Acts I–II (13 lessons) are fully written; the rest are outlined and in development.

**The loop:** every lesson = concept → *On your camera* (exact settings for iPhone / Sony α / Fujifilm X, and your choice persists site-wide) → a drill you go shoot. The artifact is footage you made.

**The canon:** the curriculum is original writing grounded in the classics — *Understanding Exposure* (Peterson), *The Filmmaker's Eye* (Mercado), *The Five C's of Cinematography* (Mascelli), *Cinematography: Theory and Practice* (Brown), *Color Correction Handbook* (Van Hurkman), *Painting with Light* (Alton), *In the Blink of an Eye* (Murch).

## Structure

```
lib/curriculum.ts        # single source of truth: acts, lessons, cameras
content/acts/<act>/<lesson>.mdx   # written lessons
content/cameras/<system>.mdx      # camera setup guides
app/                     # Next.js App Router pages (fully static)
```

Lesson MDX uses a few components: `<CameraTabs>`/`<Camera system="...">`, `<Drill>`, `<KeyIdea>`, `<Recap>`, `<Books>`.

Progress tracking is localStorage only — no accounts, no backend.

## Develop

```bash
npm install
npm run dev
```

## Contribute

Lessons marked `outline` in `lib/curriculum.ts` need writing. Match the lesson anatomy (concept → camera tabs → drill → recap → books), keep the voice serious-but-warm, and cite the canon rather than recycling listicles. Adding a camera system = one guide in `content/cameras/` + `<Camera>` blocks in lessons + one entry in `lib/curriculum.ts`.
