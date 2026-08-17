import fs from "fs";
import path from "path";
import matter from "gray-matter";

const contentDir = path.join(process.cwd(), "content");

export function lessonSource(actSlug: string, lessonSlug: string): string | null {
  const file = path.join(contentDir, "acts", actSlug, `${lessonSlug}.mdx`);
  if (!fs.existsSync(file)) return null;
  return matter(fs.readFileSync(file, "utf8")).content;
}

export function cameraSource(cameraSlug: string): string | null {
  const file = path.join(contentDir, "cameras", `${cameraSlug}.mdx`);
  if (!fs.existsSync(file)) return null;
  return matter(fs.readFileSync(file, "utf8")).content;
}
