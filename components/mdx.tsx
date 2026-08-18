import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { CameraTabs, Camera } from "./camera-tabs";
import { Drill, KeyIdea, Recap, Books, Figure, FigureRow } from "./lesson-blocks";

const components = {
  /* Internal markdown links ("/lab") need next/link so the GitHub Pages
     basePath is applied; external ones stay plain anchors. */
  a: ({ href = "", ...props }: React.ComponentProps<"a">) =>
    href.startsWith("/") ? (
      <Link href={href} {...props} />
    ) : (
      <a href={href} {...props} />
    ),
  CameraTabs,
  Camera,
  Drill,
  KeyIdea,
  Recap,
  Books,
  Figure,
  FigureRow,
  table: (props: React.ComponentProps<"table">) => (
    <div className="table-scroll">
      <table {...props} />
    </div>
  ),
};

export function Mdx({ source }: { source: string }) {
  return (
    <MDXRemote
      source={source}
      components={components}
      options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
    />
  );
}
