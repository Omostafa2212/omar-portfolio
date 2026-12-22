import type { NextConfig } from "next";

/**
 * Two ways to build:
 *  - `npm run build` + `npm start`     a Node server on port 3100 (local review; images optimised on the fly)
 *  - `npm run build:pages`             a plain static site in ./out for GitHub Pages
 *      STATIC_EXPORT=1                 -> output: "export", images served as they are
 *      NEXT_PUBLIC_BASE_PATH=/<repo>   -> the folder the site lives in on <user>.github.io
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;
const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isExport ? { output: "export" as const, trailingSlash: true } : {}),
  basePath,
  images: {
    unoptimized: isExport,
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
