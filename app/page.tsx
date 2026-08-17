import Link from "next/link";
import { acts, cameras, totalLessons, writtenLessons } from "@/lib/curriculum";
import { FilmStrip } from "@/components/filmstrip";

export default function Home() {
  return (
    <>
      {/* ————— Hero: the thesis ————— */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:py-32">
          <p className="label mb-7 text-paper-faint">
            A free curriculum in seven acts
          </p>
          <h1 className="display display-xl text-[clamp(3rem,9.5vw,7rem)] text-paper">
            Anyone can
            <br />
            learn to film.
          </h1>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-paper-dim">
            No film school, no expensive gear, no talent you were supposed to
            be born with. Learn what every dial does to the picture — from
            your first manual exposure to a graded, finished piece — on the
            camera you already own.
          </p>
          <div className="mt-11 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/learn/seeing-light/how-a-camera-sees"
              className="pill pill-lg pill-solid halation-box"
            >
              Start the first lesson
            </Link>
            <Link href="/roadmap" className="pill pill-lg pill-ghost">
              See the full path
            </Link>
          </div>
          <p className="label mt-10 text-paper-faint">
            {totalLessons} lessons · {writtenLessons} written so far · free
            forever, no signup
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
        <div className="mx-auto max-w-6xl px-5 pt-14">
          <p className="label text-paper-faint">
            Every lesson works the same way
          </p>
        </div>
        <div className="mx-auto grid max-w-6xl gap-px px-5 pb-14 pt-8 sm:grid-cols-3">
          {[
            {
              label: "Learn the idea",
              copy: "Short, serious lessons built from the books the professionals learned from — Understanding Exposure, The Filmmaker's Eye, the Color Correction Handbook — not recycled listicles.",
            },
            {
              label: "Find it on your camera",
              copy: "Every lesson turns the idea into exact settings and menus for your camera. Pick iPhone, Sony, or Fujifilm once — the whole site speaks your camera from then on.",
            },
            {
              label: "Go shoot the drill",
              copy: "Every lesson ends with something to go film. The proof isn't a certificate — it's the footage you made. Your camera roll is the progress bar.",
            },
          ].map((step, i) => (
            <div key={step.label} className="border-l border-line py-2 pl-6 pr-4">
              <p className="label mb-3 text-signal">{i + 1}</p>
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
          <p className="label mb-10 text-paper-faint">
            The path, start to finish
          </p>
          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {acts.map((act) => (
              <Link
                key={act.slug}
                href={`/roadmap#${act.slug}`}
                className="group block"
              >
                <p className="label text-paper-faint">
                  Act {act.numeral} · {act.lessons.length} lessons
                  {act.lessons.every((l) => l.status === "outline") && (
                    <span> · being written</span>
                  )}
                </p>
                <h3 className="display mt-2 text-3xl text-paper transition-colors group-hover:text-signal">
                  {act.title}
                </h3>
                <p className="mt-2 text-sm text-paper-dim">{act.tagline}</p>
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
          <p className="label mb-4 text-paper-faint">Your camera</p>
          <h2 className="display max-w-2xl text-4xl text-paper sm:text-5xl">
            The ideas are universal. The buttons aren&apos;t.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper-dim">
            Knowing what a setting is for means nothing if you can&apos;t find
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
                <p className="label mt-1 text-paper-faint">{cam.models}</p>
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
              <p className="label mb-4 text-paper-faint">Practice darkroom</p>
              <h2 className="display text-4xl text-paper sm:text-5xl">
                The Grade Lab
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-paper-dim">
                You can&apos;t learn color by watching someone else do it. The
                Lab hands you broken pictures — a wrong white balance, a flat
                gray log clip, a sunset with no sunset left in it — with real
                controls and a reference to match. Score 90 and it&apos;s a
                print. Get stuck, and the course&apos;s AI tutor will coach you
                through it.
              </p>
            </div>
            <Link
              href="/lab"
              className="pill pill-lg pill-signal"
            >
              Open the Lab
            </Link>
          </div>
        </div>
      </section>

      {/* ————— The close ————— */}
      <section>
        <div className="mx-auto max-w-6xl px-5 py-24 text-center">
          <p className="prose-film mx-auto max-w-2xl text-xl text-paper-dim">
            The people whose photos you envy weren&apos;t born seeing better
            than you. They know what their camera is doing, and they have shot
            far more frames than you have.{" "}
            <span className="text-paper">Both of those are fixable.</span>
          </p>
          <Link
            href="/learn/seeing-light/how-a-camera-sees"
            className="pill pill-lg pill-solid halation-box mt-10"
          >
            Start the first lesson
          </Link>
        </div>
      </section>
    </>
  );
}
