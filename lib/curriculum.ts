// The single source of truth for the curriculum structure.
// Written lessons have a matching MDX file at content/acts/<act>/<lesson>.mdx.
// Outlined lessons render as styled "coming soon" pages from this data alone.

export type LessonStatus = "written" | "outline";

export interface Lesson {
  slug: string;
  title: string;
  summary: string;
  status: LessonStatus;
  minutes: number; // estimated reading time
}

export interface Act {
  slug: string;
  numeral: string; // "I" … "VII"
  title: string;
  tagline: string;
  description: string;
  lessons: Lesson[];
}

export const acts: Act[] = [
  {
    slug: "seeing-light",
    numeral: "I",
    title: "Seeing Light",
    tagline: "Exposure is the whole game.",
    description:
      "Before anything cinematic happens, you have to control how much light hits the sensor and know what the camera is doing with it. This act takes you off auto mode for good.",
    lessons: [
      {
        slug: "how-a-camera-sees",
        title: "How a Camera Sees",
        summary:
          "Sensors, light, and why your camera's idea of a good image isn't yours.",
        status: "written",
        minutes: 8,
      },
      {
        slug: "aperture",
        title: "Aperture",
        summary:
          "The pupil of the lens: f-stops, light gathering, and where blurry backgrounds actually come from.",
        status: "written",
        minutes: 9,
      },
      {
        slug: "shutter",
        title: "Shutter Speed",
        summary:
          "Time as an ingredient: freezing, blurring, and the first hint of the 180° rule.",
        status: "written",
        minutes: 8,
      },
      {
        slug: "iso",
        title: "ISO",
        summary:
          "Gain, noise, and why ISO is the setting you touch last.",
        status: "written",
        minutes: 7,
      },
      {
        slug: "exposure-triangle",
        title: "The Exposure Triangle",
        summary:
          "Trading aperture, shutter, and ISO against each other on purpose — the core skill of manual shooting.",
        status: "written",
        minutes: 10,
      },
      {
        slug: "histogram",
        title: "The Histogram Doesn't Lie",
        summary:
          "Metering, dynamic range, zebras, and protecting your highlights when the screen deceives you.",
        status: "written",
        minutes: 9,
      },
      {
        slug: "white-balance",
        title: "The Color of Light",
        summary:
          "White balance, Kelvin, and why golden hour footage feels the way it does.",
        status: "written",
        minutes: 8,
      },
    ],
  },
  {
    slug: "the-frame",
    numeral: "II",
    title: "The Frame",
    tagline: "Composition is a decision, every time.",
    description:
      "A cinematic image is deliberate. This act covers what goes in the frame, what stays out, and how focal length, depth, and framing shape the feeling of a shot.",
    lessons: [
      {
        slug: "rules-that-arent",
        title: "The Rules That Aren't Rules",
        summary:
          "Thirds, leading lines, symmetry, negative space — and when breaking them is the point.",
        status: "written",
        minutes: 9,
      },
      {
        slug: "focal-length",
        title: "Focal Length Is a Feeling",
        summary:
          "Wide versus long lenses, compression, distortion, and why 35mm and 85mm are different emotions.",
        status: "written",
        minutes: 9,
      },
      {
        slug: "depth-of-field",
        title: "Depth of Field",
        summary:
          "Subject separation as a storytelling tool — and when everything-in-focus is the stronger choice.",
        status: "written",
        minutes: 8,
      },
      {
        slug: "aspect-ratios",
        title: "Aspect Ratios & the 2.39 Look",
        summary:
          "Why letterboxing reads as cinema, and how to think about vertical when your platform demands it.",
        status: "written",
        minutes: 8,
      },
      {
        slug: "framing-people",
        title: "Framing People",
        summary:
          "Headroom, lead room, eyelines, and the shot sizes every filmmaker shares a vocabulary for.",
        status: "written",
        minutes: 9,
      },
      {
        slug: "one-scene-five-frames",
        title: "One Scene, Five Frames",
        summary:
          "Coverage thinking: wide, medium, close, detail, movement. The capstone drill of Act II.",
        status: "written",
        minutes: 7,
      },
    ],
  },
  {
    slug: "motion",
    numeral: "III",
    title: "Motion",
    tagline: "Video is stills, plus time.",
    description:
      "Everything from Acts I and II, now moving. Frame rates, the 180° shutter rule, and the vocabulary of camera movement that separates footage from filmmaking.",
    lessons: [
      {
        slug: "the-180-rule",
        title: "The 180° Shutter Rule",
        summary:
          "Why cinematic motion blur means shutter speed ≈ 2× frame rate, and when to break it.",
        status: "outline",
        minutes: 8,
      },
      {
        slug: "frame-rates",
        title: "Frame Rates",
        summary:
          "24, 30, 60, 120 — what each one is for, and why 24fps feels like film.",
        status: "outline",
        minutes: 8,
      },
      {
        slug: "handheld-vs-stabilized",
        title: "Handheld vs. Stabilized",
        summary:
          "IBIS, gimbals, tripods, and the deliberate energy of handheld — matching stability to intent.",
        status: "outline",
        minutes: 9,
      },
      {
        slug: "movement-vocabulary",
        title: "The Movement Vocabulary",
        summary:
          "Push in, pull out, orbit, reveal, tilt, whip — named moves and the feelings they create.",
        status: "outline",
        minutes: 10,
      },
      {
        slug: "slow-motion",
        title: "Slow Motion Done Right",
        summary:
          "Shooting for the timeline: shutter math, light demands, and when slow-mo earns its place.",
        status: "outline",
        minutes: 8,
      },
    ],
  },
  {
    slug: "log-and-color",
    numeral: "IV",
    title: "Log & Color",
    tagline: "Flat footage, full control.",
    description:
      "The act everyone wants to skip to. Log profiles, LUTs, and color grading — what they actually are, how to expose for them, and how to build a look that's yours.",
    lessons: [
      {
        slug: "what-log-actually-is",
        title: "What Log Actually Is",
        summary:
          "A logarithmic encoding of dynamic range — raw data before parsing, and why it looks flat on purpose.",
        status: "outline",
        minutes: 10,
      },
      {
        slug: "picture-profiles",
        title: "Picture Profiles",
        summary:
          "S-Log3, F-Log, ProRes Log and friends: choosing and configuring your camera's profile.",
        status: "outline",
        minutes: 9,
      },
      {
        slug: "exposing-log",
        title: "Exposing Log",
        summary:
          "ETTR, zebras, false color — log punishes underexposure, so meter like you mean it.",
        status: "outline",
        minutes: 10,
      },
      {
        slug: "luts",
        title: "LUTs",
        summary:
          "A LUT is literally a lookup table. Conversion LUTs vs. creative LUTs, and how not to abuse them.",
        status: "outline",
        minutes: 8,
      },
      {
        slug: "grading-fundamentals",
        title: "Grading Fundamentals",
        summary:
          "Exposure, contrast, balance, then color — the order of operations in DaVinci Resolve.",
        status: "outline",
        minutes: 12,
      },
      {
        slug: "building-a-look",
        title: "Building a Look",
        summary:
          "Teal-and-orange is a choice, not a law. Developing a grade you can repeat across a whole video.",
        status: "outline",
        minutes: 10,
      },
    ],
  },
  {
    slug: "light",
    numeral: "V",
    title: "Light",
    tagline: "Cinematography is painting with light.",
    description:
      "Cameras record light; cinematographers shape it. Natural light, motivated light, and the small setups that make talking-head footage look expensive.",
    lessons: [
      {
        slug: "natural-light",
        title: "Natural Light",
        summary:
          "Golden hour, blue hour, window light, and reading the free light around you all day.",
        status: "outline",
        minutes: 9,
      },
      {
        slug: "motivated-light",
        title: "Motivated Light",
        summary:
          "Every light in the frame should look like it comes from somewhere. The core idea of cinematic lighting.",
        status: "outline",
        minutes: 8,
      },
      {
        slug: "three-point",
        title: "Three-Point Lighting",
        summary:
          "Key, fill, back — the classic setup, and how to get it with one cheap light and a window.",
        status: "outline",
        minutes: 9,
      },
      {
        slug: "practicals",
        title: "Practicals",
        summary:
          "Lamps, screens, neon, fairy lights — visible sources that light the scene and dress the frame.",
        status: "outline",
        minutes: 7,
      },
      {
        slug: "night",
        title: "Shooting at Night",
        summary:
          "Embracing darkness: exposure discipline, sources of contrast, and clean footage after sunset.",
        status: "outline",
        minutes: 9,
      },
    ],
  },
  {
    slug: "the-edit",
    numeral: "VI",
    title: "The Edit & Sound",
    tagline: "The film is made in the cut.",
    description:
      "Shooting is half the craft. Pacing, cutting, music, and sound design — where footage becomes a video people actually finish watching.",
    lessons: [
      {
        slug: "cutting-on-action",
        title: "Cutting on Action",
        summary:
          "Continuity, motion-matched cuts, and why good edits are invisible.",
        status: "outline",
        minutes: 8,
      },
      {
        slug: "pacing-and-rhythm",
        title: "Pacing & Rhythm",
        summary:
          "Shot length as tempo: holding, cutting, breathing — editing to the energy of the moment.",
        status: "outline",
        minutes: 9,
      },
      {
        slug: "music",
        title: "Music",
        summary:
          "Choosing tracks, cutting to beats without being obvious, and where to find music you can legally use.",
        status: "outline",
        minutes: 8,
      },
      {
        slug: "sound-design",
        title: "Sound Design",
        summary:
          "Room tone, foley, risers, silence — the layer nobody notices and everybody feels.",
        status: "outline",
        minutes: 9,
      },
      {
        slug: "rule-of-six",
        title: "Murch's Rule of Six",
        summary:
          "Emotion beats continuity: the legendary editor's priority list for every single cut.",
        status: "outline",
        minutes: 7,
      },
    ],
  },
  {
    slug: "ship-it",
    numeral: "VII",
    title: "Ship It",
    tagline: "Finished beats perfect.",
    description:
      "Export settings, hooks, thumbnails, and a repeatable workflow — because the goal was never beautiful footage on a hard drive. It was putting yourself out there.",
    lessons: [
      {
        slug: "export-settings",
        title: "Export Settings That Don't Betray You",
        summary:
          "Bitrates, codecs, and per-platform settings so your grade survives the upload.",
        status: "outline",
        minutes: 8,
      },
      {
        slug: "hooks-and-thumbnails",
        title: "Hooks & Thumbnails",
        summary:
          "The first three seconds and the first glance — craft applied to getting the click honestly.",
        status: "outline",
        minutes: 8,
      },
      {
        slug: "the-workflow",
        title: "The Repeatable Workflow",
        summary:
          "Ingest, organize, edit, grade, export — a pipeline you can run every week without burning out.",
        status: "outline",
        minutes: 9,
      },
      {
        slug: "putting-yourself-out-there",
        title: "Putting Yourself Out There",
        summary:
          "Publishing consistently, ignoring vanity metrics early, and letting the craft compound.",
        status: "outline",
        minutes: 6,
      },
    ],
  },
];

export interface CameraSystem {
  slug: string;
  name: string;
  short: string; // tab label
  models: string;
  summary: string;
}

export const cameras: CameraSystem[] = [
  {
    slug: "iphone",
    name: "iPhone",
    short: "iPhone",
    models: "iPhone 13 → 17 Pro",
    summary:
      "The camera you already own. ProRes Log, the Blackmagic Camera app, and squeezing cinema out of a phone.",
  },
  {
    slug: "sony",
    name: "Sony α",
    short: "Sony",
    models: "a6700 · ZV-E10 II · a7 IV · a7C II",
    summary:
      "The creator workhorse. Picture profiles, S-Log3, S-Cinetone, and Sony's menu maze decoded.",
  },
  {
    slug: "fujifilm",
    name: "Fujifilm X",
    short: "Fujifilm",
    models: "X-T30 II · X-S20 · X-T5 · X100VI",
    summary:
      "The aesthetic favorite. F-Log2, film simulations, and getting the Fuji look in motion.",
  },
];

// ---- helpers ----

export function getAct(slug: string): Act | undefined {
  return acts.find((a) => a.slug === slug);
}

export function getLesson(
  actSlug: string,
  lessonSlug: string
): { act: Act; lesson: Lesson } | undefined {
  const act = getAct(actSlug);
  const lesson = act?.lessons.find((l) => l.slug === lessonSlug);
  return act && lesson ? { act, lesson } : undefined;
}

export function getCamera(slug: string): CameraSystem | undefined {
  return cameras.find((c) => c.slug === slug);
}

/** Flat ordered list of every lesson, for prev/next navigation. */
export function flatLessons(): { act: Act; lesson: Lesson }[] {
  return acts.flatMap((act) => act.lessons.map((lesson) => ({ act, lesson })));
}

export function adjacentLessons(actSlug: string, lessonSlug: string) {
  const all = flatLessons();
  const i = all.findIndex(
    (e) => e.act.slug === actSlug && e.lesson.slug === lessonSlug
  );
  return {
    prev: i > 0 ? all[i - 1] : undefined,
    next: i >= 0 && i < all.length - 1 ? all[i + 1] : undefined,
  };
}

export const totalLessons = acts.reduce((n, a) => n + a.lessons.length, 0);
export const writtenLessons = acts.reduce(
  (n, a) => n + a.lessons.filter((l) => l.status === "written").length,
  0
);

/** Stable id used for progress tracking in localStorage. */
export function lessonId(actSlug: string, lessonSlug: string) {
  return `${actSlug}/${lessonSlug}`;
}
