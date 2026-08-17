import type { Metadata } from "next";
import { Archivo, Source_Serif_4 } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { ProgressProvider } from "@/components/progress";
import { NavProgress } from "@/components/nav-progress";

/* One grotesque for everything on screen — headlines, interface, labels. */
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

/* A serif only where you actually read: the lesson script pages. */
const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Cinematography from Scratch",
    template: "%s · Cinematography from Scratch",
  },
  description:
    "A free curriculum that takes anyone from auto mode to cinematic. Exposure, composition, light, color grading — taught on the camera you already own.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${sourceSerif.variable} h-full antialiased`}
    >
      <body className="grain min-h-full flex flex-col">
        <ProgressProvider>
          <header className="sticky top-0 z-50 border-b border-line bg-charcoal/90 backdrop-blur">
            <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
              <Link
                href="/"
                className="display text-[0.9375rem] text-paper transition-colors hover:text-signal"
              >
                Cinematography<span className="text-signal">.</span>
              </Link>
              <nav className="flex items-center gap-5 sm:gap-7">
                <Link
                  href="/roadmap"
                  className="label text-paper-dim hover:text-paper transition-colors"
                >
                  Roadmap
                </Link>
                <Link
                  href="/cameras"
                  className="label text-paper-dim hover:text-paper transition-colors"
                >
                  Cameras
                </Link>
                <Link
                  href="/lab"
                  className="label text-paper-dim hover:text-paper transition-colors"
                >
                  Lab
                </Link>
                <Link
                  href="/glossary"
                  className="label text-paper-dim hover:text-paper transition-colors max-sm:hidden"
                >
                  Glossary
                </Link>
                <Link
                  href="/about"
                  className="label text-paper-dim hover:text-paper transition-colors max-sm:hidden"
                >
                  About
                </Link>
                <NavProgress />
              </nav>
            </div>
          </header>

          <main className="flex-1">{children}</main>

          <footer className="border-t border-line">
            <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="label text-paper-faint">
                Cinematography from Scratch — free, forever ·{" "}
                <a
                  href="https://github.com/TheDarkNight21/cinematography-from-scratch"
                  className="text-paper-dim underline underline-offset-4 hover:text-paper"
                >
                  GitHub
                </a>
              </p>
              <p className="label text-paper-faint">
                Shot on whatever you have<span className="text-signal"> ●</span>
              </p>
            </div>
          </footer>
        </ProgressProvider>
      </body>
    </html>
  );
}
