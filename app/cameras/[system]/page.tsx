import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { cameras, getCamera } from "@/lib/curriculum";
import { cameraSource } from "@/lib/content";
import { Mdx } from "@/components/mdx";

export function generateStaticParams() {
  return cameras.map((c) => ({ system: c.slug }));
}

interface Props {
  params: Promise<{ system: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { system } = await params;
  const cam = getCamera(system);
  if (!cam) return {};
  return { title: `${cam.name} setup guide`, description: cam.summary };
}

export default async function CameraPage({ params }: Props) {
  const { system } = await params;
  const cam = getCamera(system);
  if (!cam) notFound();
  const source = cameraSource(system);

  return (
    <article>
      <header className="border-b border-line">
        <div className="mx-auto max-w-3xl px-5 py-14">
          <p className="timecode text-paper-faint">
            Setup guide · {cam.models}
          </p>
          <h1 className="display mt-4 text-5xl text-paper sm:text-6xl">
            {cam.name}
          </h1>
          <p className="mt-4 max-w-xl text-paper-dim">{cam.summary}</p>
        </div>
      </header>
      <div className="script-page">
        <div className="prose-film mx-auto max-w-3xl px-5 py-14">
          {source ? <Mdx source={source} /> : <p>Guide coming soon.</p>}
        </div>
      </div>
    </article>
  );
}
