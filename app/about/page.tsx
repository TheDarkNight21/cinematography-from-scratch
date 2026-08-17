import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why Cinematography from Scratch exists, and the books the curriculum is built on.",
};

const books = [
  {
    title: "Understanding Exposure",
    author: "Bryan Peterson",
    note: "The exposure triangle, taught with more patience than any manual. The backbone of Act I.",
  },
  {
    title: "The Filmmaker's Eye",
    author: "Gustavo Mercado",
    note: "Shot-by-shot composition: what each frame type does and why. The backbone of Act II.",
  },
  {
    title: "The Five C's of Cinematography",
    author: "Joseph V. Mascelli",
    note: "Camera angles, continuity, cutting, close-ups, composition — the 1965 classic that still runs Hollywood.",
  },
  {
    title: "Cinematography: Theory and Practice",
    author: "Blain Brown",
    note: "The comprehensive reference — light, lenses, log, and the whole visual language. Threaded through Acts III–V.",
  },
  {
    title: "Color Correction Handbook",
    author: "Alexis Van Hurkman",
    note: "The grading bible. Act IV's order of operations comes straight from here.",
  },
  {
    title: "Painting with Light",
    author: "John Alton",
    note: "A noir cinematographer on shaping light, written in 1949 and still unmatched. The spirit of Act V.",
  },
  {
    title: "In the Blink of an Eye",
    author: "Walter Murch",
    note: "The legendary editor on why we cut, and the Rule of Six. The soul of Act VI.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <p className="timecode mb-3 text-paper-faint">The mission</p>
      <h1 className="display text-5xl text-paper sm:text-6xl">About</h1>

      <div className="mt-8 space-y-5 text-[0.9375rem] leading-relaxed text-paper-dim">
        <p>
          Engineering has &ldquo;from scratch&rdquo; curricula for everything —
          AI, databases, compilers. Free, opinionated, zero-to-competent paths
          where you always know what to learn next. Cinematography never got
          one. What it has instead is a sea of disconnected tutorials, gear
          reviews, and &ldquo;5 TIPS for CINEMATIC footage&rdquo; thumbnails.
        </p>
        <p>
          This site is that missing path. One opinionated sequence from
          &ldquo;what is exposure&rdquo; to publishing graded, deliberate,
          cinematic work — built on the books professionals actually learned
          from, and translated into the exact menus of the camera you already
          own.
        </p>
        <p className="text-paper">
          It&apos;s aimed especially at people in technical fields who want to
          make content but hesitate because they don&apos;t know how to make it
          look good. You debugged worse. This is learnable.
        </p>
      </div>

      <h2 className="display mt-16 text-3xl text-paper">
        The tutor in the repo
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-paper-dim">
        This whole site lives in a public GitHub repo — and the repo doubles
        as an AI tutor. Clone it, open Claude Code inside, and say{" "}
        <code className="timecode text-paper">quiz me</code>: a placement quiz
        finds your starting lesson. It can also quiz you per act, review your
        drill footage against each drill&apos;s rubric, and critique your
        Grade Lab reports without spoiling the answers.{" "}
        <a
          href="https://github.com/TheDarkNight21/cinematography-from-scratch"
          className="text-signal underline underline-offset-4"
        >
          Get it on GitHub →
        </a>
      </p>

      <h2 className="display mt-16 text-3xl text-paper">The canon</h2>
      <p className="mt-3 text-sm text-paper-dim">
        The curriculum is an original work, but it stands on these books.
        Buy them — they&apos;re the best money-to-skill ratio in this craft.
      </p>
      <ul className="mt-8 space-y-6">
        {books.map((b) => (
          <li key={b.title} className="border-l-2 border-signal pl-5">
            <p className="font-medium text-paper">
              {b.title}{" "}
              <span className="timecode text-paper-faint">— {b.author}</span>
            </p>
            <p className="mt-1 text-sm text-paper-dim">{b.note}</p>
          </li>
        ))}
      </ul>

      <div className="mt-16 border-t border-line pt-10">
        <Link
          href="/learn/seeing-light/how-a-camera-sees"
          className="display text-2xl text-signal halation"
        >
          Enough reading about it. Start Act I →
        </Link>
      </div>
    </div>
  );
}
