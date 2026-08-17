import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { acts, getLesson, adjacentLessons } from "@/lib/curriculum";
import { lessonSource } from "@/lib/content";
import { Mdx } from "@/components/mdx";
import { MarkComplete } from "@/components/mark-complete";

export function generateStaticParams() {
  return acts.flatMap((act) =>
    act.lessons.map((lesson) => ({ act: act.slug, lesson: lesson.slug }))
  );
}

interface Props {
  params: Promise<{ act: string; lesson: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { act, lesson } = await params;
  const entry = getLesson(act, lesson);
  if (!entry) return {};
  return {
    title: entry.lesson.title,
    description: entry.lesson.summary,
  };
}

export default async function LessonPage({ params }: Props) {
  const { act: actSlug, lesson: lessonSlug } = await params;
  const entry = getLesson(actSlug, lessonSlug);
  if (!entry) notFound();

  const { act, lesson } = entry;
  const index = act.lessons.findIndex((l) => l.slug === lesson.slug);
  const source = lesson.status === "written" ? lessonSource(actSlug, lessonSlug) : null;
  const { prev, next } = adjacentLessons(actSlug, lessonSlug);

  return (
    <article>
      {/* Slate: the dark lesson header */}
      <header className="border-b border-line">
        <div className="mx-auto max-w-3xl px-5 py-14">
          <p className="timecode text-paper-faint">
            <Link
              href={`/roadmap#${act.slug}`}
              className="transition-colors hover:text-paper"
            >
              Act {act.numeral} — {act.title}
            </Link>{" "}
            · Lesson {String(index + 1).padStart(2, "0")}
            {lesson.status === "written" && <> · {lesson.minutes} min</>}
          </p>
          <h1 className="display mt-4 text-4xl text-paper sm:text-6xl">
            {lesson.title}
          </h1>
          <p className="mt-4 max-w-xl text-paper-dim">{lesson.summary}</p>
        </div>
      </header>

      {source ? (
        /* Script page: cream reading surface */
        <div className="script-page">
          <div className="prose-film mx-auto max-w-3xl px-5 py-14">
            <Mdx source={source} />
          </div>
        </div>
      ) : (
        <div className="script-page">
          <div className="mx-auto max-w-3xl px-5 py-20">
            <p className="timecode text-[#6e6559]">In development</p>
            <p className="prose-film mt-4 max-w-xl text-lg">
              This lesson is being written. The roadmap shows you exactly
              where it fits — check back soon, or keep working through the
              lessons that are live.
            </p>
            <Link
              href="/roadmap"
              className="timecode mt-8 inline-block border border-line-paper px-5 py-3 text-[#221d17] transition-colors hover:bg-charcoal hover:text-paper"
            >
              Back to the roadmap
            </Link>
          </div>
        </div>
      )}

      {/* Footer nav */}
      <footer className="border-t border-line">
        <div className="mx-auto max-w-3xl px-5 py-10">
          {lesson.status === "written" && (
            <div className="mb-10 text-center">
              <MarkComplete actSlug={actSlug} lessonSlug={lessonSlug} />
            </div>
          )}
          <div className="flex items-stretch justify-between gap-4">
            {prev ? (
              <Link
                href={`/learn/${prev.act.slug}/${prev.lesson.slug}`}
                className="group max-w-[45%]"
              >
                <p className="timecode text-paper-faint">← Previous</p>
                <p className="mt-1 text-sm text-paper-dim transition-colors group-hover:text-paper">
                  {prev.lesson.title}
                </p>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/learn/${next.act.slug}/${next.lesson.slug}`}
                className="group max-w-[45%] text-right"
              >
                <p className="timecode text-paper-faint">Next →</p>
                <p className="mt-1 text-sm text-paper-dim transition-colors group-hover:text-paper">
                  {next.lesson.title}
                </p>
              </Link>
            ) : (
              <span />
            )}
          </div>
        </div>
      </footer>
    </article>
  );
}
