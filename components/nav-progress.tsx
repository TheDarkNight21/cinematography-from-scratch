"use client";

import { useProgress } from "./progress";
import { totalLessons } from "@/lib/curriculum";

export function NavProgress() {
  const { ready, completed } = useProgress();
  if (!ready || completed.size === 0) return null;
  return (
    <span className="label text-signal" title="Lessons completed">
      {completed.size}/{totalLessons}
    </span>
  );
}
