import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { CameraTabs, Camera } from "./camera-tabs";
import { Drill, KeyIdea, Recap, Books, Figure, FigureRow } from "./lesson-blocks";

const components = {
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
