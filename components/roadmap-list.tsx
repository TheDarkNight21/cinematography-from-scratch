"use client";

import Link from "next/link";
import { acts, lessonId, totalLessons } from "@/lib/curriculum";
import { useProgress } from "./progress";
import { FilmStrip } from "./filmstrip";

export function RoadmapList() {
  const { ready, completed, reset } = useProgress();

  return (
    <div>
      <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="timecode mb-3 text-paper-faint">The full path</p>
          <h1 className="display text-5xl text-paper sm:text-6xl">Roadmap</h1>
        </div>
        {ready && completed.size > 0 && (
          <div className="text-right">
            <p className="timecode text-signal">
              {String(completed.size).padStart(2, "0")}/{totalLessons} frames
              exposed
            </p>
            <button
              onClick={() => {
                if (window.confirm("Reset all progress?")) reset();
              }}
              className="timecode mt-2 text-paper-faint underline underline-offset-4 hover:text-paper"
            >
              Reset progress
            </button>
          </div>
        )}
      </div>

      <div className="space-y-16">
        {acts.map((act) => (
          <section key={act.slug} id={act.slug} className="scroll-mt-20">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="display text-3xl text-paper sm:text-4xl">
                <span className="text-signal">Act {act.numeral}</span> —{" "}
                {act.title}
              </h2>
              <p className="timecode text-paper-faint">
                {String(act.lessons.length).padStart(2, "0")} lessons
              </p>
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-paper-dim">
              {act.description}
            </p>
            <div className="mt-5 max-w-md">
              <FilmStrip act={act} />
            </div>

            <ol className="mt-6 border-t border-line">
              {act.lessons.map((lesson, i) => {
                const id = lessonId(act.slug, lesson.slug);
                const done = ready && completed.has(id);
                return (
                  <li key={lesson.slug} className="border-b border-line">
                    <Link
                      href={`/learn/${act.slug}/${lesson.slug}`}
                      className="group flex items-baseline gap-4 py-4 transition-colors hover:bg-ink max-sm:flex-wrap sm:gap-6 sm:px-3"
                    >
                      <span
                        className={`timecode ${
                          done ? "text-signal" : "text-paper-faint"
                        }`}
                      >
                        {act.numeral}.{String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block font-medium transition-colors group-hover:text-signal ${
                            done ? "text-paper-dim line-through" : "text-paper"
                          }`}
                        >
                          {lesson.title}
                        </span>
                        <span className="mt-0.5 block text-sm text-paper-dim">
                          {lesson.summary}
                        </span>
                      </span>
                      <span className="timecode shrink-0 text-paper-faint">
                        {lesson.status === "outline"
                          ? "In development"
                          : done
                            ? "Exposed ●"
                            : `${lesson.minutes} min`}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
