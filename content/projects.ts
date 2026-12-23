/**
 * ─────────────────────────────────────────────────────────────
 *  PROJECTS — the single source of truth for all portfolio work.
 *
 *  • Order in this array = order on the homepage.
 *  • `published: false` keeps a project off the homepage and out
 *    of the build until its approved media is in.
 *  • Stills: put the original (jpg or png) in /media/<project>/ and
 *    run `npm run media`; refer to it here as "/media/<project>/<name>.jpg".
 *    Always give the real width and height so proportions are kept.
 *  • Films: put the MP4 in /public/media/<project>/.
 *  • Only add text that is verified. Leave fields out rather than
 *    guessing clients, locations, status or responsibilities.
 * ─────────────────────────────────────────────────────────────
 */

export type ImageMedia = {
  type: "image";
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

export type FilmMedia = {
  type: "film";
  /** MP4 (H.264). Loads only when played; starts muted. */
  src: string;
  /** The same film, lighter, for phones. */
  small?: string;
  width: number;
  height: number;
  title: string;
  /** Length in whole seconds, shown on the play button. */
  seconds: number;
  /** True when the film has its own sound: adds a sound button under it. */
  sound?: boolean;
  poster: ImageMedia;
  caption?: string;
};

export type Media = ImageMedia | FilmMedia;

export type Project = {
  slug: string;
  title: string;
  published: boolean;
  /** One line under the title: what was made. */
  line: string;
  summary: string;
  /** Omar's role, as stated in the source. */
  role: string;
  credits?: { label: string; value: string }[];
  tools?: string[];
  year?: string;
  /** The opening frame: homepage card and top of the project page. */
  cover: ImageMedia;
  /** Tall projects only: frames that stand beside the cover on the homepage. */
  beside?: ImageMedia[];
  /** After the cover, in viewing order. Each inner list is one row (one to three items side by side). */
  sequence: Media[][];
  /** The project on Behance. */
  behance?: string;
  /**
   * Short, silent clip for the homepage card (MP4, H.264).
   * Desktop: plays on hover / keyboard focus. Touch: poster + play button.
   */
  preview?: { src: string; width: number; height: number };
};

const img = (src: string, width: number, height: number, alt: string, caption?: string): ImageMedia => ({ type: "image", src, width, height, alt, caption });

// Concrete — stills and film as published on Behance (see HANDOFF.md)
const C = {
  atrium: img("/media/concrete/atrium.jpg", 1920, 1080, "Concrete atrium under an oval skylight: a figure in a long black coat stands at the curved glass balustrade", "Atrium"),
  oculus: img("/media/concrete/oculus.jpg", 1920, 1080, "Looking up into the oval skylight and its deep concrete grid", "Oval skylight"),
  stair: img("/media/concrete/stair.jpg", 1920, 1080, "Folded concrete stair with a glass balustrade against a board-marked wall", "Stair"),
  corridor: img("/media/concrete/corridor.jpg", 1920, 1080, "Glazed corridor beside a rough stone wall, the figure walking through low sunlight", "Glazed corridor"),
  street: img("/media/concrete/street.jpg", 2048, 1143, "Street elevation: a curved concrete volume lifted over a glazed arch", "Street elevation"),
  streetFigure: img("/media/concrete/street-figure.jpg", 2048, 1143, "The figure seen from behind, facing the glazed arch of the street front", "At the glazed arch"),
  exterior: img("/media/concrete/exterior.jpg", 1920, 1080, "The whole building from the front, its curved concrete volume rising over a full-height glazed arch", "The building, from the street"),
  film: img("/media/concrete/film-poster.png", 1920, 1080, ""),
};

// Linen House
const L = {
  dining: img("/media/linen-house/dining.png", 1672, 941, "Open kitchen and oak dining table in daylight, a woman in linen walking past the island", "Dining and kitchen"),
  living: img("/media/linen-house/living.png", 1670, 941, "Living room with two grey sofas facing louvred windows over landscaped grounds", "Living room"),
  bedroom: img("/media/linen-house/bedroom.png", 1672, 941, "Bedroom open to the kitchen, with a balcony door looking toward neighbouring blocks", "Bedroom"),
  terrace: img("/media/linen-house/terrace.jpg", 1672, 941, "Terrace with lounge chairs behind a glass balustrade, trees and apartment blocks beyond", "Terrace"),
  film: img("/media/linen-house/film-poster.png", 1920, 1080, ""),
};

// Serene Courtyard
const S = {
  courtyard: img("/media/serene-courtyard/courtyard.jpg", 1400, 2476, "Curved white resort wings framing a central pool courtyard with palms and planting"),
  path: img("/media/serene-courtyard/garden-path.jpg", 1400, 2476, "Garden path beside the terraced resort block under mature trees"),
  room: img("/media/serene-courtyard/room-view.jpg", 1400, 2476, "View from a guest room across the courtyard pool through full-height glazing"),
  film: img("/media/serene-courtyard/film-poster.png", 1080, 1920, ""),
};

export const projects: Project[] = [
  {
    slug: "concrete",
    title: "Concrete",
    published: true,
    line: "Architectural visualization, stills and film",
    // Text and role: Omar's own, from the Behance project.
    summary:
      "Daylight traces the curve of a cast-concrete atrium, breaks across the stair and stretches along a glazed corridor. A lone figure gives the spaces a sense of scale before the building is revealed from the street.",
    role: "Architectural visualization through motion and stills",
    // The atrium opens the film too, so on the homepage the still itself starts to move.
    cover: C.atrium,
    // The route the text describes: in through the light, down the corridor, out to the street.
    sequence: [
      [
        {
          type: "film",
          src: "/media/concrete/film-1080.mp4",
          small: "/media/concrete/film-720.mp4",
          width: 1920,
          height: 1080,
          title: "Concrete, the film",
          seconds: 15,
          sound: true,
          poster: C.film,
        },
      ],
      [C.oculus, C.stair],
      [C.corridor],
      [C.street, C.streetFigure],
      [C.exterior],
    ],
    behance: "https://www.behance.net/gallery/259631625/Concrete",
    preview: { src: "/media/concrete/preview.mp4", width: 1280, height: 720 },
  },
  {
    slug: "linen-house",
    title: "Linen House",
    published: true,
    line: "Interior visualization, stills and walkthrough film",
    summary:
      "An imagined Copenhagen residence exploring the relationship between natural daylight, understated Scandinavian interiors and landscaped communal spaces.",
    role: "Architectural visualization, interior stills, floor-plan presentation and a cinematic apartment walkthrough",
    cover: L.dining,
    sequence: [
      [
        {
          type: "film",
          // Ends as the picture fades out, before the closing card (see HANDOFF.md).
          src: "/media/linen-house/film-1080.mp4",
          small: "/media/linen-house/film-720.mp4",
          width: 1920,
          height: 1080,
          title: "Linen House, the apartment walkthrough",
          seconds: 14,
          poster: L.film,
          caption: "Walkthrough: the grounds, the floor plan, then the apartment from the front door to the terrace",
        },
      ],
      [L.living],
      [L.bedroom, L.terrace],
    ],
    behance: "https://www.behance.net/gallery/259546833/Linen-House-Architectural-Visualization",
    preview: { src: "/media/linen-house/preview.mp4", width: 1280, height: 720 },
  },
  {
    slug: "serene-courtyard",
    title: "Serene Courtyard",
    published: true,
    line: "Resort visualization, stills and film",
    summary:
      "A conceptual resort visualization exploring contemporary architecture, refined materials, soft landscaping, and tranquil outdoor spaces.",
    role: "Architectural visualization",
    tools: ["3ds Max", "V-Ray", "Photoshop"],
    year: "2026",
    cover: S.courtyard,
    beside: [S.path, S.room],
    sequence: [
      [
        {
          type: "film",
          src: "/media/serene-courtyard/film-1080.mp4",
          small: "/media/serene-courtyard/film-720.mp4",
          width: 1080,
          height: 1920,
          title: "Serene Courtyard, the film",
          seconds: 12,
          poster: S.film,
        },
        S.path,
        S.room,
      ],
    ],
    behance: "https://www.behance.net/gallery/259247947/Serene-Courtyard-Resort-Visualization",
    preview: { src: "/media/serene-courtyard/preview.mp4", width: 720, height: 1280 },
  },
];

export const publishedProjects = projects.filter((p) => p.published);

export function getProject(slug: string) {
  return publishedProjects.find((p) => p.slug === slug);
}
