"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  labExercises,
  SLIDER_DEFS,
  ZERO_GRADE,
  gradeHints,
  type GradeSettings,
} from "@/lib/lab";
import { withBase } from "@/lib/base";

const BEST_KEY = "cfs-lab";

type Best = Record<string, number>;

/* What the big frame is showing. The whole point of the Lab is flipping
   between these three, so they live above the image as a visible switch,
   not as a hidden hold-to-peek. */
type ViewKey = "graded" | "flat" | "reference";

const VIEWS: { key: ViewKey; label: string; hint: string }[] = [
  {
    key: "graded",
    label: "Your grade",
    hint: "Live — this is what your sliders are doing.",
  },
  {
    key: "flat",
    label: "Before",
    hint: "The untouched negative you started from.",
  },
  {
    key: "reference",
    label: "Reference",
    hint: "The target. Flip between this and your grade to spot what's off.",
  },
];

export function GradeLab() {
  const [exIndex, setExIndex] = useState(0);
  const ex = labExercises[exIndex];

  const [settings, setSettings] = useState<GradeSettings>({ ...ZERO_GRADE });
  const [view, setView] = useState<ViewKey>("graded");
  const [score, setScore] = useState<number | null>(null);
  const [hints, setHints] = useState<string[]>([]);
  const [best, setBest] = useState<Best>({});
  const [copied, setCopied] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flatData = useRef<ImageData | null>(null);
  const refData = useRef<ImageData | null>(null);
  const raf = useRef<number>(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(BEST_KEY);
      if (saved) setBest(JSON.parse(saved) as Best);
    } catch {
      // fresh start
    }
  }, []);

  // Load the exercise images into pixel buffers.
  useEffect(() => {
    setLoaded(false);
    setSettings({ ...ZERO_GRADE });
    setScore(null);
    setHints([]);
    setView("graded");
    let cancelled = false;

    const load = (src: string) =>
      new Promise<ImageData>((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          const c = document.createElement("canvas");
          c.width = img.naturalWidth;
          c.height = img.naturalHeight;
          const ctx = c.getContext("2d")!;
          ctx.drawImage(img, 0, 0);
          resolve(ctx.getImageData(0, 0, c.width, c.height));
        };
        img.onerror = reject;
        img.src = src;
      });

    Promise.all([
      load(withBase(`/lab/${ex.slug}/flat.jpg`)),
      load(withBase(`/lab/${ex.slug}/ref.jpg`)),
    ]).then(([flat, ref]) => {
      if (cancelled) return;
      flatData.current = flat;
      refData.current = ref;
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = flat.width;
        canvas.height = flat.height;
      }
      setLoaded(true);
    });

    return () => {
      cancelled = true;
    };
  }, [ex.slug]);

  // Render the graded image. Pipeline order matches lib/lab.ts applyGrade
  // and scripts/make-lab.py — change one, change all three.
  const render = useCallback(
    (s: GradeSettings, before: boolean) => {
      const canvas = canvasRef.current;
      const flat = flatData.current;
      if (!canvas || !flat) return;
      const ctx = canvas.getContext("2d")!;
      if (before) {
        ctx.putImageData(flat, 0, 0);
        return;
      }
      const src = flat.data;
      const out = ctx.createImageData(flat.width, flat.height);
      const dst = out.data;
      const gain = Math.pow(2, s.ev);
      const rG = 1 + 0.0022 * s.temp;
      const bG = 1 - 0.0022 * s.temp;
      const gG = 1 - 0.0022 * s.tint;
      const k = Math.pow(2, s.contrast / 100);
      const l = Math.abs(s.blacks) * 0.0012;
      const lift = s.blacks > 0;
      const crush = s.blacks < 0;
      const m = 1 + s.sat / 100;
      for (let i = 0; i < src.length; i += 4) {
        let r = (src[i] / 255) * gain * rG;
        let g = (src[i + 1] / 255) * gain * gG;
        let b = (src[i + 2] / 255) * gain * bG;
        r = (r - 0.5) * k + 0.5;
        g = (g - 0.5) * k + 0.5;
        b = (b - 0.5) * k + 0.5;
        if (lift) {
          r = r * (1 - l) + l;
          g = g * (1 - l) + l;
          b = b * (1 - l) + l;
        } else if (crush) {
          r = (r - l) / (1 - l);
          g = (g - l) / (1 - l);
          b = (b - l) / (1 - l);
        }
        const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        r = L + (r - L) * m;
        g = L + (g - L) * m;
        b = L + (b - L) * m;
        dst[i] = r < 0 ? 0 : r > 1 ? 255 : r * 255;
        dst[i + 1] = g < 0 ? 0 : g > 1 ? 255 : g * 255;
        dst[i + 2] = b < 0 ? 0 : b > 1 ? 255 : b * 255;
        dst[i + 3] = 255;
      }
      ctx.putImageData(out, 0, 0);
    },
    []
  );

  // Re-render on any change, throttled to animation frames.
  useEffect(() => {
    if (!loaded) return;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() =>
      render(settings, view === "flat")
    );
    return () => cancelAnimationFrame(raf.current);
  }, [settings, view, loaded, render]);

  const develop = () => {
    const canvas = canvasRef.current;
    const ref = refData.current;
    if (!canvas || !ref) return;
    setView("graded"); // score what they made, and show it
    render(settings, false);
    const ctx = canvas.getContext("2d")!;
    const user = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    const target = ref.data;
    let sum = 0;
    let n = 0;
    for (let i = 0; i < user.length; i += 16) {
      // every 4th pixel
      const dr = (user[i] - target[i]) / 255;
      const dg = (user[i + 1] - target[i + 1]) / 255;
      const db = (user[i + 2] - target[i + 2]) / 255;
      sum += dr * dr + dg * dg + db * db;
      n += 3;
    }
    const rmse = Math.sqrt(sum / n);
    const s = Math.max(0, Math.min(100, Math.round(100 - Math.max(0, rmse - 0.008) * 550)));
    setScore(s);
    setHints(s >= 90 ? [] : gradeHints(settings, ex.target));
    setBest((prev) => {
      if (s <= (prev[ex.slug] ?? 0)) return prev;
      const next = { ...prev, [ex.slug]: s };
      localStorage.setItem(BEST_KEY, JSON.stringify(next));
      return next;
    });
  };

  const copyReport = async () => {
    const report = {
      platform: "cinematography-from-scratch",
      tool: "grade-lab",
      exercise: ex.slug,
      settings,
      score,
      note: "Paste this to the course tutor for a critique — it knows the pipeline and the exercise targets (lib/lab.ts).",
    };
    await navigator.clipboard.writeText(JSON.stringify(report, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      {/* Exercise tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Exercise">
        {labExercises.map((e, i) => (
          <button
            key={e.slug}
            role="tab"
            aria-selected={i === exIndex}
            onClick={() => setExIndex(i)}
            className={`pill pill-sm ${
              i === exIndex ? "pill-solid" : "pill-ghost"
            }`}
          >
            {i + 1} · {e.title}
            {best[e.slug] !== undefined && (
              <span className={i === exIndex ? "" : "text-signal"}>
                {" "}
                · {best[e.slug]}
              </span>
            )}
          </button>
        ))}
      </div>

      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-paper-dim">
        {ex.brief}
      </p>
      <p className="mt-2 max-w-2xl text-sm italic text-paper-faint">
        {ex.lesson}
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_260px]">
        {/* Canvas + reference */}
        <div>
          {/* The before/after switch — the most-used control in the Lab,
              so it sits above the frame in plain sight. */}
          <div
            className="mb-3 flex gap-1.5"
            role="tablist"
            aria-label="What the frame shows"
          >
            {VIEWS.map((v) => (
              <button
                key={v.key}
                role="tab"
                aria-selected={view === v.key}
                onClick={() => setView(v.key)}
                className={`pill pill-sm ${
                  view === v.key ? "pill-solid" : "pill-ghost"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>

          <div className="relative border border-line bg-ink">
            <canvas
              ref={canvasRef}
              className="block h-auto w-full"
              aria-label={
                view === "flat"
                  ? "The flat, ungraded image"
                  : "Your graded image"
              }
            />
            {view === "reference" && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={withBase(`/lab/${ex.slug}/ref.jpg`)}
                alt="The reference grade you are matching"
                className="absolute inset-0 h-full w-full"
              />
            )}
            {!loaded && (
              <p className="label absolute inset-0 flex items-center justify-center text-paper-faint">
                Loading negative…
              </p>
            )}
            <p className="label absolute left-3 top-3 bg-charcoal/80 px-2.5 py-1 text-paper backdrop-blur">
              {VIEWS.find((v) => v.key === view)!.label}
            </p>
          </div>

          <p className="mt-3 text-sm text-paper-dim">
            {VIEWS.find((v) => v.key === view)!.hint}
          </p>

          <div className="mt-5 flex items-start gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={withBase(`/lab/${ex.slug}/ref.jpg`)}
              alt="Reference grade to match"
              className="w-40 border border-line"
            />
            <div>
              <p className="label text-signal">Match this</p>
              <p className="mt-1 text-xs leading-relaxed text-paper-faint">
                The reference grade, kept here while you work. Get your frame
                to feel like it — the score measures how close the pixels
                actually are.
              </p>
              <p className="label mt-2 text-paper-faint">
                Photo: {ex.credit.photo} — {ex.credit.author}
              </p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div>
          {SLIDER_DEFS.map((d) => (
            <label key={d.key} className="mb-4 block">
              <span className="flex items-baseline justify-between">
                <span className="label text-paper-dim">{d.label}</span>
                <span className="label text-paper">
                  {d.key === "ev"
                    ? settings.ev.toFixed(2)
                    : settings[d.key]}
                </span>
              </span>
              <input
                type="range"
                min={d.min}
                max={d.max}
                step={d.step}
                value={settings[d.key]}
                onChange={(e) =>
                  setSettings((s) => ({
                    ...s,
                    [d.key]: Number(e.target.value),
                  }))
                }
                className="mt-1 w-full accent-[#FF6A1A]"
              />
            </label>
          ))}

          <div className="mt-6 flex flex-col gap-2">
            <button
              onClick={develop}
              disabled={!loaded}
              className="pill pill-lg pill-solid halation-box disabled:opacity-50"
            >
              Develop
            </button>
            <button
              onClick={() => {
                setSettings({ ...ZERO_GRADE });
                setScore(null);
                setHints([]);
              }}
              className="pill pill-sm pill-ghost"
            >
              Reset
            </button>
            <button
              onClick={copyReport}
              disabled={score === null}
              className="pill pill-sm pill-ghost disabled:opacity-40"
            >
              {copied ? "Copied — paste it to your tutor" : "Copy grade report"}
            </button>
          </div>

          {score !== null && (
            <div className="mt-6 border border-line bg-ink p-4">
              <p className="label text-paper-faint">Print quality</p>
              <p
                className={`display mt-1 text-5xl ${
                  score >= 90
                    ? "halation text-signal"
                    : score >= 60
                      ? "text-paper"
                      : "text-paper-dim"
                }`}
              >
                {score}
              </p>
              {score >= 90 ? (
                <p className="mt-2 text-xs leading-relaxed text-paper-dim">
                  That&apos;s a print. Frame exposed — try the next negative.
                </p>
              ) : (
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-paper-dim">
                  {hints.map((h) => (
                    <li key={h}>— {h}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
