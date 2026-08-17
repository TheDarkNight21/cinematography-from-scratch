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
      className={`timecode border px-5 py-3 transition-all ${
        done
          ? "border-signal bg-signal text-charcoal halation-box"
          : "border-line text-paper-dim hover:border-paper hover:text-paper"
      }`}
    >
      {done ? "Frame exposed — done" : "Mark lesson complete"}
    </button>
  );
}
