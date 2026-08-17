import type { Metadata } from "next";
import Link from "next/link";
import { GradeLab } from "@/components/grade-lab";

export const metadata: Metadata = {
  title: "The Grade Lab",
  description:
    "Hands-on color grading practice in the browser: rescue a white balance, develop log footage, build a golden-hour look — and get scored against the reference.",
};

export default function LabPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <p className="label mb-3 text-paper-faint">
        Practice darkroom · 3 negatives
      </p>
      <h1 className="display text-5xl text-paper sm:text-6xl">
        The Grade Lab
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-paper-dim">
        Color grading is learned by grading, not by watching. Each exercise
        gives you a broken or flat image and a reference to match. The controls
        are the real ones — exposure, temperature, tint, contrast, blacks,
        saturation — and a perfect grade genuinely reconstructs the reference.
        Score 90+ and it&apos;s a print.
      </p>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-paper-faint">
        Stuck? Copy your grade report and paste it to the course&apos;s AI
        tutor (
        <a
          href="https://github.com/TheDarkNight21/cinematography-from-scratch#use-it-with-claude-code-the-tutor"
          className="text-signal underline underline-offset-4"
        >
          how to set that up
        </a>
        ) — it knows what each control did and will coach you without spoiling
        the answer. The ideas behind these controls live in{" "}
        <Link
          href="/roadmap#log-and-color"
          className="text-signal underline underline-offset-4"
        >
          Act IV — Log &amp; Color
        </Link>
        .
      </p>
      <div className="mt-10">
        <GradeLab />
      </div>
    </div>
  );
}
