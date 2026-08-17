import type { Metadata } from "next";
import { Anton, Source_Serif_4, IBM_Plex_Mono, Geist } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { ProgressProvider } from "@/components/progress";
import { NavProgress } from "@/components/nav-progress";

const anton = Anton({
  weight: "400",
  variable: "--font-anton",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  subsets: ["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Cinematography from Scratch",
    template: "%s · Cinematography from Scratch",
  },
  description:
    "A free, zero-to-cinematic curriculum for photography and videography. Learn exposure, composition, log, color grading, and light — on the camera you already own.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${sourceSerif.variable} ${plexMono.variable} ${geistSans.variable} h-full antialiased`}
    >
      <body className="grain min-h-full flex flex-col">
        <ProgressProvider>
          <header className="sticky top-0 z-50 border-b border-line bg-charcoal/90 backdrop-blur">
            <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
              <Link
                href="/"
                className="display text-lg text-paper hover:text-signal transition-colors"
              >
                CFS<span className="text-signal">.</span>
              </Link>
              <nav className="flex items-center gap-5 sm:gap-7">
                <Link
                  href="/roadmap"
                  className="timecode text-paper-dim hover:text-paper transition-colors"
                >
                  Roadmap
                </Link>
                <Link
                  href="/cameras"
                  className="timecode text-paper-dim hover:text-paper transition-colors"
                >
                  Cameras
                </Link>
                <Link
                  href="/lab"
                  className="timecode text-paper-dim hover:text-paper transition-colors"
                >
                  Lab
                </Link>
                <Link
                  href="/glossary"
                  className="timecode text-paper-dim hover:text-paper transition-colors max-sm:hidden"
                >
                  Glossary
                </Link>
                <Link
                  href="/about"
                  className="timecode text-paper-dim hover:text-paper transition-colors max-sm:hidden"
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
              <p className="timecode text-paper-faint">
                Cinematography from Scratch — free, forever ·{" "}
                <a
                  href="https://github.com/TheDarkNight21/cinematography-from-scratch"
                  className="text-paper-dim underline underline-offset-4 hover:text-paper"
                >
                  GitHub
                </a>
              </p>
              <p className="timecode text-paper-faint">
                Shot on whatever you have<span className="text-signal"> ●</span>
              </p>
            </div>
          </footer>
        </ProgressProvider>
      </body>
    </html>
  );
}
