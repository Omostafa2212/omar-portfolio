// Makes the web versions of the stills.
//   npm run media
// Every still in ./media (the originals: jpg or png) becomes public/media/<same path>-<width>.webp, one per
// width in lib/image-widths.json, never larger than the original. The site picks the right one for each
// screen (lib/image-loader.ts). Films are not touched: they are in public/media as published.
import { mkdirSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import sharp from "sharp";

const WIDTHS = JSON.parse(readFileSync("lib/image-widths.json", "utf8"));
const FROM = "media";
const TO = join("public", "media");

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });

const stills = walk(FROM).filter((f) => /\.(jpe?g|png)$/i.test(f));
await Promise.all(
  stills.map(async (file) => {
    const out = join(TO, relative(FROM, file)).replace(/\.\w+$/, "");
    mkdirSync(dirname(out), { recursive: true });
    const { width, height } = await sharp(file).metadata();
    const sizes = await Promise.all(
      WIDTHS.map(async (w) => {
        const r = await sharp(file)
          .resize({ width: w, withoutEnlargement: true })
          .webp({ quality: w >= 1920 ? 90 : w >= 1280 ? 88 : 84, smartSubsample: true, effort: 5 })
          .toFile(`${out}-${w}.webp`);
        return `${w}: ${Math.round(r.size / 1024)} KB`;
      }),
    );
    console.log(`${relative(FROM, file)}  ${width}×${height}  ${sizes.join("  ")}`);
  }),
);

// The picture shown when a link to the site is shared: the first project's opening frame, uncropped.
const og = await sharp(join(FROM, "concrete", "atrium.jpg")).resize({ width: 1200 }).jpeg({ quality: 86, mozjpeg: true }).toFile(join(TO, "share.jpg"));
console.log(`share.jpg  ${og.width}×${og.height}  ${Math.round(og.size / 1024)} KB`);
