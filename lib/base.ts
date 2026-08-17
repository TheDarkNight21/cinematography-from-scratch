/** Prefix a public asset path with the deploy basePath (GitHub Pages
    serves the site under /cinematography-from-scratch). next/link handles
    this automatically; plain <img>/fetch URLs need it explicitly. */
export const withBase = (path: string) =>
  (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path;
