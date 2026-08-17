import Link from "next/link";
import type { Metadata } from "next";
import { cameras } from "@/lib/curriculum";

export const metadata: Metadata = {
  title: "Camera guides",
  description:
    "Full cinematic setup guides for iPhone, Sony α, and Fujifilm X — profiles, settings, and the menus decoded.",
};

export default function CamerasPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16">
      <p className="timecode mb-3 text-paper-faint">Setup guides</p>
      <h1 className="display text-5xl text-paper sm:text-6xl">Cameras</h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper-dim">
        Pick your system once and every lesson&apos;s &ldquo;On your
        camera&rdquo; section speaks it. These guides go deeper: the one-time
        setup that turns your camera into a cinema camera.
      </p>
      <div className="mt-12 space-y-px">
        {cameras.map((cam) => (
          <Link
            key={cam.slug}
            href={`/cameras/${cam.slug}`}
            className="group flex flex-wrap items-baseline justify-between gap-2 border border-line bg-ink px-6 py-6 transition-colors hover:bg-ink-2"
          >
            <div>
              <h2 className="display text-3xl text-paper transition-colors group-hover:text-signal">
                {cam.name}
              </h2>
              <p className="mt-2 max-w-md text-sm text-paper-dim">
                {cam.summary}
              </p>
            </div>
            <p className="timecode text-paper-faint">{cam.models}</p>
          </Link>
        ))}
      </div>
      <p className="timecode mt-10 text-paper-faint">
        Canon and Lumix guides are on the roadmap.
      </p>
    </div>
  );
}
