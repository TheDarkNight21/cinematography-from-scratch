import type { Metadata } from "next";
import { glossary } from "@/lib/glossary";

export const metadata: Metadata = {
  title: "Glossary",
  description:
    "The cinematography vocabulary, A to Z — from the 180° rule to zebras.",
};

export default function GlossaryPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16">
      <p className="timecode mb-3 text-paper-faint">
        {String(glossary.length).padStart(2, "0")} terms
      </p>
      <h1 className="display text-5xl text-paper sm:text-6xl">Glossary</h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper-dim">
        The vocabulary of the craft. Learn these and film-set YouTube stops
        sounding like a foreign language.
      </p>
      <dl className="mt-12 space-y-8">
        {glossary.map((t) => (
          <div key={t.term} className="border-l-2 border-line pl-5">
            <dt className="font-medium text-paper">
              {t.term}
            </dt>
            <dd className="mt-1 max-w-2xl text-sm leading-relaxed text-paper-dim">
              {t.def}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
