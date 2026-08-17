import Link from "next/link";
import { acts, cameras, totalLessons, writtenLessons } from "@/lib/curriculum";
import { FilmStrip } from "@/components/filmstrip";

export default function Home() {
  return (
    <>
      {/* ————— Hero: the letterboxed thesis ————— */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <p className="timecode mb-8 text-paper-faint">
            A free curriculum · 00:00:00:00
          </p>
          <h1 className="display text-[clamp(3rem,10vw,8.5rem)] text-paper">
            Cinematography
            <br />
            <span className="halation text-signal">from scratch</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper-dim">
            You learned to code. Now learn to see. A zero-to-cinematic
            curriculum for photography and videography — exposure, composition,
            log, color, light — taught on the camera you already own. Free,
            no signup, forever.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/learn/seeing-light/how-a-camera-sees"
              className="display halation-box border border-signal bg-signal px-7 py-3.5 text-lg text-charcoal transition-transform hover:-translate-y-0.5"
            >
              Roll camera
            </Link>
            <Link
              href="/roadmap"
              className="timecode border border-line px-6 py-4 text-paper-dim transition-colors hover:border-paper hover:text-paper"
            >
              See the full roadmap
            </Link>
          </div>
          <p className="timecode mt-10 text-paper-faint">
            {String(totalLessons).padStart(2, "0")} lessons · 7 acts ·{" "}
            {String(writtenLessons).padStart(2, "0")} live now
          </p>
        </div>
        {/* halation bleed */}
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-signal opacity-[0.07] blur-3xl"
        />
      </section>

      {/* ————— The loop ————— */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-px px-5 py-14 sm:grid-cols-3">
          {[
            {
              label: "Learn the concept",
              copy: "Short, serious lessons built from the classic books — Understanding Exposure, The Filmmaker's Eye, the Color Correction Handbook — not recycled listicles.",
            },
            {
              label: "Set it on your camera",
              copy: "Every lesson translates the concept into exact settings and menus for your camera. Pick iPhone, Sony, or Fujifilm once — the whole site speaks your camera from then on.",
            },
            {
              label: "Go shoot the drill",
              copy: "Every lesson ends with a drill. The artifact isn't a certificate — it's footage you made. Your camera roll becomes the proof of progress.",
            },
          ].map((step, i) => (
            <div key={step.label} className="border-l border-line py-2 pl-6 pr-4">
              <p className="timecode mb-3 text-signal">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="display text-2xl text-paper">{step.label}</h2>
              <p className="mt-3 text-sm leading-relaxed text-paper-dim">
                {step.copy}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ————— The acts ————— */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="timecode mb-10 text-paper-faint">
            The path · seven acts
          </p>
          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {acts.map((act) => (
              <Link
                key={act.slug}
                href={`/roadmap#${act.slug}`}
                className="group block"
              >
                <p className="timecode text-paper-faint">
                  Act {act.numeral} ·{" "}
                  {String(act.lessons.length).padStart(2, "0")} lessons
                  {act.lessons.every((l) => l.status === "outline") && (
                    <span> · in development</span>
                  )}
                </p>
                <h3 className="display mt-2 text-3xl text-paper transition-colors group-hover:text-signal">
                  {act.title}
                </h3>
                <p className="mt-2 text-sm italic text-paper-dim">
                  {act.tagline}
                </p>
                <div className="mt-4">
                  <FilmStrip act={act} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ————— Cameras ————— */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="timecode mb-4 text-paper-faint">Your camera</p>
          <h2 className="display max-w-2xl text-4xl text-paper sm:text-5xl">
            The concepts are universal. The buttons aren&apos;t.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper-dim">
            Knowing what a log profile is means nothing if you can&apos;t find
            it in the menu. Every lesson includes an &ldquo;On your
            camera&rdquo; section, and each system gets a full setup guide.
          </p>
          <div className="mt-10 grid gap-px sm:grid-cols-3">
            {cameras.map((cam) => (
              <Link
                key={cam.slug}
                href={`/cameras/${cam.slug}`}
                className="group border border-line bg-ink p-6 transition-colors hover:bg-ink-2"
              >
                <h3 className="display text-2xl text-paper transition-colors group-hover:text-signal">
                  {cam.name}
                </h3>
                <p className="timecode mt-1 text-paper-faint">{cam.models}</p>
                <p className="mt-4 text-sm leading-relaxed text-paper-dim">
                  {cam.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ————— The Grade Lab ————— */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="timecode mb-4 text-paper-faint">
                Practice darkroom
              </p>
              <h2 className="display text-4xl text-paper sm:text-5xl">
                The Grade Lab
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-paper-dim">
                You can&apos;t learn color grading by watching. The Lab hands
                you broken negatives — a wrong white balance, a flat log image,
                a gray sunset — with real grading controls and a reference to
                match. Score 90+ and it&apos;s a print. Get stuck, and your
                Claude Code tutor will coach you through it.
              </p>
            </div>
            <Link
              href="/lab"
              className="display border border-signal px-7 py-3.5 text-lg text-signal transition-colors hover:bg-signal hover:text-charcoal"
            >
              Enter the lab
            </Link>
          </div>
        </div>
      </section>

      {/* ————— The wink ————— */}
      <section>
        <div className="mx-auto max-w-6xl px-5 py-20 text-center">
          <p className="prose-film mx-auto max-w-2xl text-xl italic text-paper-dim">
            &ldquo;A LUT is literally a lookup table. Log footage is raw data
            before parsing. You already think in systems —{" "}
            <span className="not-italic text-paper">
              this is just a new compiler target.
            </span>
            &rdquo;
          </p>
          <Link
            href="/learn/seeing-light/how-a-camera-sees"
            className="display mt-10 inline-block text-3xl text-signal halation transition-transform hover:-translate-y-0.5"
          >
            Start Act I →
          </Link>
        </div>
      </section>
    </>
  );
}
