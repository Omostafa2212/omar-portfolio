# HANDOFF — Omar Mostafa portfolio

Everything needed to pick this project up on another machine.

## Links

- Live site: https://omostafa2212.github.io/omar-portfolio/
- Repository: https://github.com/Omostafa2212/omar-portfolio (public)
- `main` — the source. `gh-pages` — the built site only, written by `npm run deploy:pages`; do not edit it by hand.
- Hosting: GitHub Pages, serving the `gh-pages` branch.

To continue on another device: `git clone https://github.com/Omostafa2212/omar-portfolio.git`, then the commands below.

## Run it

Needs Node.js 20 or newer.

```
npm install
npm run dev                  # development, http://localhost:3100
npm run build && npm start   # production build, http://localhost:3100
```

The public site is a static build:

```
npm run build:pages          # writes ./out for https://omostafa2212.github.io/omar-portfolio/
npm run preview:pages        # serves ./out at http://localhost:3200/omar-portfolio/ (same paths as the live site)
npm run deploy:pages         # build:pages, then pushes ./out to the gh-pages branch of origin
```

`npm run build:pages` overwrites `.next`, so run `npm run build` again before `npm start`.
For another address: `PAGES_BASE="" SITE_URL=https://your-domain npm run build:pages` (domain root),
or `PAGES_BASE=/other-name` for a different repository name.

## Where things are

| What | File |
| --- | --- |
| Projects, their order, text, images | `content/projects.ts` |
| Name, title, bio, portrait, skills tiles, Instagram / Behance / LinkedIn | `content/site.ts` |
| Opening (full name → O M A R) | `components/Opening.tsx`, timings in `T` at the top and in `app/globals.css` (“Opening”) |
| The O M A R mark (hero + header use the same component) | `components/Mark.tsx`, spacing in `app/globals.css` (`.mark-*`) |
| Skills drop | `components/Skills.tsx` (`DROP`), layout in `app/globals.css` (`.surface`, `.tool-*`) |
| Project page | `app/work/[slug]/page.tsx`, `components/MediaBlock.tsx` |
| Favicon | `app/icon.svg` |
| Local image/video paths | always through `asset()` from `lib/asset.ts`, so they work under `/omar-portfolio/` |

Adding a project: put the files in `public/media/<slug>/`, add an entry to `content/projects.ts`
with the real pixel sizes. A self-hosted film is `{ type: "video", src, poster, width, height, title }`
(MP4, H.264, plus a poster JPG). Only add facts that are confirmed; leave a field out rather than guess.

## Media: where every file came from

All media in the repository is in `public/media/` (6.8 MB). Nothing else is needed to build.

**Portrait** — `public/media/portrait.jpg`
Cropped from the About page of `002 Visual Narratives _ Interior & ArchViz.pdf`
(Google Drive › `Omar Mostafa   PORTFOLIO`).

**Concrete** — `public/media/concrete/*.jpg`, each 2160×1350
Each frame is two 1080×1350 Instagram halves joined side by side. The halves are in
`Downloads/Telegram Desktop`:

| Site file | Left half | Right half |
| --- | --- | --- |
| `exterior.jpg` | `01_Exterior_Original_Left.jpg` | `02_Exterior_Original_Right.jpg` |
| `oculus.jpg` | `03_Oculus_Left.jpg` | `04_Oculus_Right.jpg` |
| `stair.jpg` | `05_Staircase_Clean_Left.jpg` | `06_Staircase_Clean_Right.jpg` |
| `atrium.jpg` | `09_Atrium_Original_Left.jpg` | `10_Atrium_Original_Right.jpg` |
| `street.jpg` | `11_Street_Warm_Concrete_Left.jpg` | `12_Street_Warm_Concrete_Right.jpg` |
| `street-figure.jpg` | `13_Street_Closeup_With_Figure_Left.jpg` | `14_Street_Closeup_With_Figure_Right.jpg` |
| `gallery.jpg` | `15_Gallery_Original_Left.jpg` | `16_Gallery_Original_Right.jpg` |

`07_/08_Gallery_Wall_Matched_*` was not used. No role, credits, client, location or year were
found for Concrete, so the page states none.

**Linen House** — `public/media/linen-house/*.jpg`
`dining.jpg` = `03_Dining.jpg`, `bedroom.jpg` = `04_Bedroom.jpg`, `terrace.jpg` = `05_Terrace.jpg`
(all `Downloads/Telegram Desktop`); `living.jpg` is the full-size frame from the Behance gallery.
Text, category and role are from the Behance project:
https://www.behance.net/gallery/259546833/Linen-House-Architectural-Visualization
The film is the Behance (Adobe) player embedded from that gallery, not a file in this repository.

**Serene Courtyard** — `public/media/serene-courtyard/*.jpg`
Images, text, role, tools and year from the Behance project:
https://www.behance.net/gallery/259247947/Serene-Courtyard-Resort-Visualization
The film is the Behance (Adobe) player embedded from that gallery.

**Links** — Instagram `@omarcreatez`, Behance `omarmostafa52`, LinkedIn `omar-mostafa-7062741a9` (in `content/site.ts`).

## Not found, or left out on purpose

- **“Bakry card” reference** — no file with that name was found on this PC or in Drive. The mark was
  designed from the description only: a distinctive first letter. The cut in the red O echoes the
  earlier `OM_Logo_v01.png` monogram (Drive › `Portfolio_Campaign_2026-11-30`).
- **Original Concrete renders** (full resolution, unsplit) — not found. Replace the joined frames when they are available.
- **Concrete film, Linen House MP4** — not found. Linen House uses the Behance player until an MP4 is exported.
- **Drive › `Omar Mostafa   PORTFOLIO` › `04 Animation`** (`00 Animation Selected Work2025.mp4`,
  `01 SAHET AL SULTAN -May2026- .mp4`, `02 CALMA -Jun2026-.mp4`, `03 tower reel .mp4`,
  `04 Carmine Animation -July2026-.mp4`) and `WEST.mp4` — other projects; role and clearance for a
  public site are not confirmed, so they are not on the site.
- **CV phone number and email** — not on the site.

## Behaviour worth knowing

- The opening plays once per browser tab (`sessionStorage` key `om-intro`). Desktop 3.7 s, mobile 2.2 s;
  Skip button or Esc jumps to the end; with “reduce motion” it is static.
- Search engines may index only the `build:pages` build (`NEXT_PUBLIC_SITE_PUBLIC=1`); `npm run build` stays `noindex`.
