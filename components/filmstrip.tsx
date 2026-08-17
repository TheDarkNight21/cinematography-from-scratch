"use client";

import { useProgress } from "./progress";
import { lessonId, type Act } from "@/lib/curriculum";

/** The signature element: an act's lessons as film frames that
    "expose" orange when completed. */
export function FilmStrip({ act }: { act: Act }) {
  const { ready, completed } = useProgress();
  return (
    <div className="filmstrip" aria-hidden="true">
      {act.lessons.map((lesson) => (
        <span
          key={lesson.slug}
          className={`frame ${
            ready && completed.has(lessonId(act.slug, lesson.slug))
              ? "exposed"
              : ""
          }`}
        />
      ))}
    </div>
  );
}
