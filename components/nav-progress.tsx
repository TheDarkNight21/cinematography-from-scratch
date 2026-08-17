"use client";

import { useProgress } from "./progress";
import { totalLessons } from "@/lib/curriculum";

export function NavProgress() {
  const { ready, completed } = useProgress();
  if (!ready || completed.size === 0) return null;
  return (
    <span className="timecode text-signal" title="Lessons completed">
      {String(completed.size).padStart(2, "0")}/{totalLessons}
    </span>
  );
}
