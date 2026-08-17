"use client";

import { createContext, useContext } from "react";
import { useProgress } from "./progress";
import { cameras } from "@/lib/curriculum";

const ActiveCameraContext = createContext<string>("iphone");

/** "On your camera" — tabbed, and the chosen camera persists across
    every lesson via localStorage, so the site always speaks YOUR camera. */
export function CameraTabs({ children }: { children: React.ReactNode }) {
  const { ready, camera, setCamera } = useProgress();

  return (
    <section className="my-10 border border-line-paper bg-[rgba(20,18,16,0.04)]">
      <div className="flex items-center justify-between border-b border-line-paper px-4 py-2.5 max-sm:flex-col max-sm:items-start max-sm:gap-2">
        <span className="label text-[#6e6559]">On your camera</span>
        <div className="flex gap-1" role="tablist" aria-label="Camera system">
          {cameras.map((c) => (
            <button
              key={c.slug}
              role="tab"
              aria-selected={camera === c.slug}
              onClick={() => setCamera(c.slug)}
              className={`label rounded-full px-3 py-1 transition-colors ${
                camera === c.slug
                  ? "bg-charcoal text-signal"
                  : "text-[#6e6559] hover:text-charcoal"
              }`}
            >
              {c.short}
            </button>
          ))}
        </div>
      </div>
      <div className="px-5 py-4">
        {ready ? (
          <ActiveCameraContext.Provider value={camera}>
            {children}
          </ActiveCameraContext.Provider>
        ) : (
          <p className="label text-[#6e6559]">Loading your camera…</p>
        )}
      </div>
    </section>
  );
}

export function Camera({
  system,
  children,
}: {
  system: string;
  children: React.ReactNode;
}) {
  const active = useContext(ActiveCameraContext);
  if (active !== system) return null;
  return <div className="prose-film text-[0.9375rem]">{children}</div>;
}
