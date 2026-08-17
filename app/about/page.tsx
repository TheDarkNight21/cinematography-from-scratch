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
      <p className="label mb-3 text-paper-faint">Why this exists</p>
      <h1 className="display text-5xl text-paper sm:text-6xl">About</h1>

      <div className="mt-8 space-y-5 text-[0.9375rem] leading-relaxed text-paper-dim">
        <p>
          Making beautiful images stopped being gatekept by money a long time
          ago — the camera in your pocket is extraordinary. What still gates
          it is knowing what to learn, and in what order. What&apos;s online
          instead is a sea of disconnected tutorials, gear reviews, and
          &ldquo;5 TIPS for CINEMATIC footage&rdquo; thumbnails that never add
          up to being able to do it.
        </p>
        <p>
          This site is one path instead. A single opinionated sequence from
          &ldquo;what is exposure&rdquo; to publishing graded, deliberate,
          cinematic work — built on the books professionals actually learned
          from, and translated into the exact menus of the camera you already
          own. &ldquo;From scratch&rdquo; means what it says: it assumes you
          know nothing, and there is nothing to buy.
        </p>
        <p className="text-paper">
          It&apos;s for anyone who has ever looked at their own photos and
          known they should have come out better. You don&apos;t need a film
          degree, a cinema camera, or an eye you were born with. You need to
          know what the controls do and then go use them — and that is a
          thing people learn, in an order, like this one.
        </p>
      </div>

      <h2 className="display mt-16 text-3xl text-paper">
        A tutor, if you want one
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-paper-dim">
        Optional and free. Every word of this course is also a folder of plain
        files you can download, and if you open that folder with an AI
        assistant like Claude Code, it becomes a tutor that has read the whole
        curriculum. Say{" "}
        <span className="text-paper">&ldquo;quiz me&rdquo;</span> and a
        placement quiz finds your starting lesson. It also quizzes you act by
        act, reviews your drill footage against that drill&apos;s rubric, and
        critiques your Grade Lab attempts without spoiling the answers.{" "}
        <a
          href="https://github.com/TheDarkNight21/cinematography-from-scratch"
          className="text-signal underline underline-offset-4"
        >
          Download it here →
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
              <span className="label text-paper-faint">— {b.author}</span>
            </p>
            <p className="mt-1 text-sm text-paper-dim">{b.note}</p>
          </li>
        ))}
      </ul>

      <div className="mt-16 border-t border-line pt-10">
        <Link
          href="/learn/seeing-light/how-a-camera-sees"
          className="pill pill-lg pill-solid halation-box"
        >
          Enough reading about it — start Act I
        </Link>
      </div>
    </div>
  );
}
