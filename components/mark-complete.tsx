"use client";

import { useProgress } from "./progress";
import { lessonId } from "@/lib/curriculum";

export function MarkComplete({
  actSlug,
  lessonSlug,
}: {
  actSlug: string;
  lessonSlug: string;
}) {
  const { ready, completed, toggle } = useProgress();
  const id = lessonId(actSlug, lessonSlug);
  const done = ready && completed.has(id);

  return (
    <button
      onClick={() => toggle(id)}
      className={`pill pill-lg ${done ? "pill-solid halation-box" : "pill-ghost"}`}
    >
      {done ? "Frame exposed — done" : "Mark lesson complete"}
    </button>
  );
}
