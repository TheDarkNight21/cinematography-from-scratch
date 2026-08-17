// Grade Lab exercises. Targets must stay in sync with scripts/make-lab.py,
// which generates public/lab/<slug>/{flat,ref}.jpg from the source photos.

export interface GradeSettings {
  ev: number; // exposure, stops
  temp: number; // -100..100, + warms
  tint: number; // -100..100, + magenta
  contrast: number; // -100..100
  blacks: number; // -100..100, + lifts, - crushes
  sat: number; // -100..100
}

export interface LabExercise {
  slug: string;
  title: string;
  brief: string;
  lesson: string; // what it teaches
  target: GradeSettings; // the hidden "true grade" — flat + target = ref
  credit: { photo: string; author: string; url: string };
}

export const ZERO_GRADE: GradeSettings = {
  ev: 0,
  temp: 0,
  tint: 0,
  contrast: 0,
  blacks: 0,
  sat: 0,
};

export const labExercises: LabExercise[] = [
  {
    slug: "white-balance",
    title: "The White Balance Rescue",
    brief:
      "The camera guessed the white balance and guessed wrong: this café reads cold and slightly green, and the whole scene has lost its warmth. Bring back the evening.",
    lesson:
      "Temperature and tint are the levers here — get the whites believable first, then season exposure and saturation to taste.",
    target: { ev: 0.3, temp: 45, tint: 10, contrast: 10, blacks: 0, sat: 15 },
    credit: {
      photo: "Cafe Tingis, Tanger",
      author: "Nicolas Vigier (CC0)",
      url: "https://commons.wikimedia.org/wiki/File:Cafe_Tingis,_Tanger.jpg",
    },
  },
  {
    slug: "log-to-life",
    title: "Log to Life",
    brief:
      "This is what log footage looks like: lifted blacks, compressed contrast, drained color. All the information is in there — flat on purpose. Develop it back into a moody Paris night.",
    lesson:
      "Order of operations: set exposure, put the blacks back down, rebuild contrast, then — only then — bring saturation up. Chasing color first is the classic mistake.",
    target: { ev: 0.25, temp: 0, tint: 0, contrast: 45, blacks: -35, sat: 40 },
    credit: {
      photo: "Cafe in Paris",
      author: "Nicolas Vigier (CC0)",
      url: "https://commons.wikimedia.org/wiki/File:Cafe_in_Paris_-_001.jpg",
    },
  },
  {
    slug: "golden-hour",
    title: "Build the Golden Hour",
    brief:
      "A sunset that came out of the camera gray and lifeless. The reference is the sky the photographer actually saw — warm, magenta-leaning, deep. Build the grade that gets there.",
    lesson:
      "A look is temperature + tint pushed together with intent, held up by contrast. Notice how much magenta a 'golden' sky really carries.",
    target: { ev: 0.15, temp: 35, tint: 18, contrast: 25, blacks: -15, sat: 45 },
    credit: {
      photo: "Sunset over Trommekilen",
      author: "W.carter (CC0)",
      url: "https://commons.wikimedia.org/wiki/File:Sunset_over_Trommekilen_from_Norrkila_6.jpg",
    },
  },
];

export const SLIDER_DEFS: {
  key: keyof GradeSettings;
  label: string;
  min: number;
  max: number;
  step: number;
}[] = [
  { key: "ev", label: "Exposure", min: -1.5, max: 1.5, step: 0.05 },
  { key: "temp", label: "Temperature", min: -100, max: 100, step: 1 },
  { key: "tint", label: "Tint", min: -100, max: 100, step: 1 },
  { key: "contrast", label: "Contrast", min: -100, max: 100, step: 1 },
  { key: "blacks", label: "Blacks", min: -100, max: 100, step: 1 },
  { key: "sat", label: "Saturation", min: -100, max: 100, step: 1 },
];

/** Apply the grading pipeline to one RGB pixel (0..1 floats), in place.
    Order matters and must match scripts/make-lab.py. */
export function applyGrade(
  px: Float32Array, // [r,g,b]
  s: GradeSettings
): void {
  let [r, g, b] = px;
  // 1. exposure
  const gain = Math.pow(2, s.ev);
  r *= gain;
  g *= gain;
  b *= gain;
  // 2. temp / tint
  r *= 1 + 0.0022 * s.temp;
  b *= 1 - 0.0022 * s.temp;
  g *= 1 - 0.0022 * s.tint;
  // 3. contrast
  const k = Math.pow(2, s.contrast / 100);
  r = (r - 0.5) * k + 0.5;
  g = (g - 0.5) * k + 0.5;
  b = (b - 0.5) * k + 0.5;
  // 4. blacks
  const l = Math.abs(s.blacks) * 0.0012;
  if (s.blacks > 0) {
    r = r * (1 - l) + l;
    g = g * (1 - l) + l;
    b = b * (1 - l) + l;
  } else if (s.blacks < 0) {
    r = (r - l) / (1 - l);
    g = (g - l) / (1 - l);
    b = (b - l) / (1 - l);
  }
  // 5. saturation
  const m = 1 + s.sat / 100;
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  r = L + (r - L) * m;
  g = L + (g - L) * m;
  b = L + (b - L) * m;
  px[0] = r;
  px[1] = g;
  px[2] = b;
}

/** Coarse coaching hints from the gap between user settings and target —
    direction only, never numbers. */
export function gradeHints(s: GradeSettings, target: GradeSettings): string[] {
  const gaps: { size: number; text: string }[] = [
    {
      size: Math.abs(s.ev - target.ev) / 3,
      text: s.ev < target.ev ? "It's still sitting dark — exposure has room." : "You've pushed exposure past the scene — bring it down.",
    },
    {
      size: Math.abs(s.temp - target.temp) / 200,
      text: s.temp < target.temp ? "The image is running cooler than the reference — think temperature." : "You've overcooked the warmth — pull temperature back.",
    },
    {
      size: Math.abs(s.tint - target.tint) / 200,
      text: s.tint < target.tint ? "There's a green bias left in there — tint wants to move toward magenta." : "Too much magenta — ease the tint back toward green.",
    },
    {
      size: Math.abs(s.contrast - target.contrast) / 200,
      text: s.contrast < target.contrast ? "Still flat — the frame wants more contrast." : "Contrast has gone crunchy — soften it.",
    },
    {
      size: Math.abs(s.blacks - target.blacks) / 200,
      text: s.blacks > target.blacks ? "The blacks are floating — push them down." : "You're crushing the blacks past the reference — lift slightly.",
    },
    {
      size: Math.abs(s.sat - target.sat) / 200,
      text: s.sat < target.sat ? "Color is still drained — saturation has room." : "Saturation is past believable — back it off.",
    },
  ];
  return gaps
    .filter((g) => g.size > 0.06)
    .sort((a, b) => b.size - a.size)
    .slice(0, 2)
    .map((g) => g.text);
}
