import type { Metadata } from "next";
import { RoadmapList } from "@/components/roadmap-list";

export const metadata: Metadata = {
  title: "Roadmap",
  description:
    "The full zero-to-cinematic path: seven acts, from exposure fundamentals to color grading, light, editing, and shipping.",
};

export default function RoadmapPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16">
      <RoadmapList />
    </div>
  );
}
