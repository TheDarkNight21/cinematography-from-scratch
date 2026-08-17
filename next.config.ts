import type { NextConfig } from "next";

// On GitHub Pages the site lives under /cinematography-from-scratch;
// CI sets NEXT_PUBLIC_BASE_PATH. Local dev serves from the root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true, // GitHub Pages serves folders, not extensionless files
  images: { unoptimized: true },
};

export default nextConfig;
