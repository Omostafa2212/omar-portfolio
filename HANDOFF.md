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
| Projects: order, text, role, opening frame, order of the pictures and films | `content/projects.ts` |
| Name, title, bio, portrait, skills, Instagram / Behance / LinkedIn | `content/site.ts` |
| Opening (full name → O M A R) | `components/Opening.tsx`, timings in `T` at the top and in `app/globals.css` (“Opening”) |
| The O M A R mark (hero + header use the same component) | `components/Mark.tsx`, spacing in `app/globals.css` (`.mark-*`) |
| Skills pile (drop, order, tilt, shades, picking a card) | `components/Skills.tsx` (`PILE`, `SHADOW`, `drop`), sizes in `app/globals.css` (`.surface`, `.tool`) |
| Homepage project card, with the hover clip | `components/WorkCard.tsx` |
| Project page | `app/work/[slug]/page.tsx`, `components/MediaBlock.tsx`, `components/Film.tsx` |
| Contact links (homepage and every project page) | `components/ContactLinks.tsx` |
| Favicon | `app/icon.svg` |
| Paths to films | always through `asset()` from `lib/asset.ts`, so they work under `/omar-portfolio/` |

### Pictures

Originals are in `media/`. `npm run media` makes the web versions in `public/media/` (WebP, five widths,
same framing and color) and the picture shown when the link is shared (`public/media/share.jpg`).
`content/projects.ts` names the original, e.g. `/media/concrete/atrium.jpg`; the site picks the right width
by itself. After adding or replacing an original, run `npm run media` and commit both folders.

### Films

MP4 (H.264) in `public/media/<project>/`: `film-1080.mp4`, `film-720.mp4` (phones) and `preview.mp4`, the short
silent clip on the homepage card. A film is downloaded only when it is played, and starts muted. The still shown
before it plays is `media/<project>/film-poster.png`.

### Adding a project

Put the originals in `media/<slug>/`, run `npm run media`, add an entry to `content/projects.ts` with the real
pixel sizes. Only add facts that are confirmed; leave a field out rather than guess.

## Media: where every file came from

Everything needed to build is in the repository.

**Portrait** — `media/portrait.jpg`
Cropped from the About page of `002 Visual Narratives _ Interior & ArchViz.pdf` (Drive › `Omar Mostafa   PORTFOLIO`).

**Concrete** — https://www.behance.net/gallery/259631625/Concrete
Stills: the original wide frames from the Behance project (1920×1080 and 2048×1143). They replace the frames that
were joined from split Instagram halves. Film: the one in the same project, with its own sound. The text and the
role on the page are the ones on Behance; it states no client, location or year, so neither does the site.
Opening frame: the atrium. The film starts on the same view, so the card starts to move on hover.
Film poster: frame at 2.5 s. Homepage clip: 0–6 s.

**Linen House** — https://www.behance.net/gallery/259546833/Linen-House-Architectural-Visualization
`dining.png`, `living.png`, `bedroom.png`: the originals (same files on Behance and in `Downloads/Telegram Desktop`).
`terrace.jpg`: `05_Terrace.jpg` in `Downloads/Telegram Desktop`. Text and role: the Behance project.
Film: the one in the same project, **ending at 14.5 s**, as the picture fades out. The closing card after that spells
the Instagram handle `omarcraetez`; the account is `omarcreatez`. When the film is exported again with the right
handle, replace `film-1080.mp4` and `film-720.mp4` and update `seconds` in `content/projects.ts`.
Film poster: frame at 10 s. Homepage clip: 9–14 s.

**Serene Courtyard** — https://www.behance.net/gallery/259247947/Serene-Courtyard-Resort-Visualization
Stills, film, text, role, tools and year from the Behance project. Film poster: frame at 9 s. Homepage clip: 0–6 s.

**Links** — Instagram `@omarcreatez`, Behance `omarmostafa52`, LinkedIn `omar-mostafa-7062741a9` (in `content/site.ts`).

## Not found, or left out on purpose

- **“Bakry card” reference** — no file with that name was found on the PC or in Drive. The mark was designed from the
  description only: a distinctive first letter. The cut in the red O echoes the earlier `OM_Logo_v01.png` monogram.
- **Other films in Drive (`04 Animation`)** — role and clearance for a public site are not confirmed, so they are not used.
- **CV phone number and email** — not on the site.

## Behaviour worth knowing

- The opening plays once per browser tab (`sessionStorage` key `om-intro`): 2.9 s on desktop, 2.35 s on mobile.
  Skip, Esc or scrolling ends it at once. With “reduce motion” it is static.
- Skills: the cards drop once, the first time the section comes into view. Hover (desktop) or tap (touch) brings a
  card forward. With “reduce motion” the same cards are laid out flat, each with its name and what it is for.
- Search engines may index only the `build:pages` build (`NEXT_PUBLIC_SITE_PUBLIC=1`); `npm run build` stays `noindex`.
