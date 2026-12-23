import type { NextConfig } from "next";
import widths from "./lib/image-widths.json";

/**
 * Two ways to build:
 *  - `npm run build` + `npm start`     a Node server on port 3100 (local review)
 *  - `npm run build:pages`             a plain static site in ./out for GitHub Pages
 *      STATIC_EXPORT=1                 -> output: "export"
 *      NEXT_PUBLIC_BASE_PATH=/<repo>   -> the folder the site lives in on <user>.github.io
 * Both serve the same images: made in advance by `npm run media`, picked by lib/image-loader.ts.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;
const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isExport ? { output: "export" as const, trailingSlash: true } : {}),
  basePath,
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    imageSizes: widths.filter((w) => w < 640),
    deviceSizes: widths.filter((w) => w >= 640),
  },
};

export default nextConfig;
