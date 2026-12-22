// Builds the public, static version of the site into ./out (what GitHub Pages serves).
//   node scripts/build-pages.mjs            -> for https://<user>.github.io/omar-portfolio/
//   PAGES_BASE="" SITE_URL=https://example.com node scripts/build-pages.mjs   -> for a domain root
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const base = process.env.PAGES_BASE ?? "/omar-portfolio";
const siteUrl = process.env.SITE_URL ?? "https://omostafa2212.github.io";
const env = {
  ...process.env,
  STATIC_EXPORT: "1",
  NEXT_PUBLIC_BASE_PATH: base,
  NEXT_PUBLIC_SITE_URL: siteUrl,
  NEXT_PUBLIC_SITE_PUBLIC: "1",
};
const r = spawnSync("npx next build", { stdio: "inherit", env, shell: true });
if (r.status !== 0) process.exit(r.status ?? 1);

// Next writes the per-segment data of nested routes as folders (work/concrete/__next.work/$d$slug/__PAGE__.txt)
// but the browser asks for them with dots (work/concrete/__next.work.$d$slug.__PAGE__.txt). A plain static
// host cannot translate one into the other, so add the dotted copies next to the folders.
const walk = (dir, out = []) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
};
let copies = 0;
const flatten = (dir) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      for (const file of walk(full)) {
        const dotted = join(dir, [name, ...relative(full, file).split(sep)].join("."));
        if (!existsSync(dotted)) { copyFileSync(file, dotted); copies++; }
      }
    } else flatten(full);
  }
};
flatten("out");
console.log(`out/ ready for ${siteUrl}${base}/ (${copies} segment files flattened)`);
