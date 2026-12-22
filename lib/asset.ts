/**
 * Prefixes a local file path with the site's base path.
 * Empty when the site is served from the root of a domain; "/omar-portfolio" on GitHub Pages
 * (set through NEXT_PUBLIC_BASE_PATH, see next.config.ts). Remote URLs are returned untouched.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => (path.startsWith("/") ? `${BASE_PATH}${path}` : path);
