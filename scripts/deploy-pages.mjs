// Publishes ./out to the `gh-pages` branch of this repository's `origin` (what GitHub Pages serves).
//   npm run deploy:pages        -> build:pages, then push out/ to origin gh-pages
// The branch holds only the built site; it is replaced on every deploy (one commit, force-pushed).
import { execSync, spawnSync } from "node:child_process";
import { existsSync, rmSync } from "node:fs";

const sh = (cmd, cwd) => execSync(cmd, { cwd, stdio: ["ignore", "pipe", "inherit"] }).toString().trim();
const run = (cmd, cwd) => {
  const r = spawnSync(cmd, { cwd, stdio: "inherit", shell: true });
  if (r.status !== 0) process.exit(r.status ?? 1);
};

const origin = sh("git remote get-url origin");
const source = sh("git rev-parse --short HEAD");
const name = sh("git config user.name");
const email = sh("git config user.email");

run("node scripts/build-pages.mjs");
if (!existsSync("out/index.html")) throw new Error("out/index.html is missing: the build did not produce a site");

rmSync("out/.git", { recursive: true, force: true });
run("git init -q -b gh-pages", "out");
// Publish the built files byte for byte, and allow the long paths Next produces (Windows).
run("git config core.autocrlf false", "out");
run("git config core.longpaths true", "out");
run(`git -c user.name="${name}" -c user.email="${email}" add -A`, "out");
run(`git -c user.name="${name}" -c user.email="${email}" commit -q -m "Deploy ${source}"`, "out");
run(`git push -f "${origin}" gh-pages`, "out");
rmSync("out/.git", { recursive: true, force: true });
console.log(`Deployed ${source} to gh-pages.`);
