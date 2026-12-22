/**
 * ─────────────────────────────────────────────────────────────
 *  PROJECTS — the single source of truth for all portfolio work.
 *
 *  • Order in this array = order on the homepage.
 *  • `published: false` keeps a project off the homepage and out
 *    of the build until its approved media is in.
 *  • Image `src` can be a local path ("/media/concrete/atrium.jpg")
 *    or an allowed remote URL. Always give the real width/height
 *    so proportions are preserved.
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

export type VideoMedia = {
  type: "video";
  /** Self-hosted MP4/WebM (preferred). Plays muted, with controls. */
  src: string;
  poster: string;
  width: number;
  height: number;
  title: string;
};

export type EmbedMedia = {
  type: "embed";
  /** Interim player embed (e.g. Behance/Adobe) until the MP4 is exported. */
  src: string;
  width: number;
  height: number;
  title: string;
};

export type Media = ImageMedia | VideoMedia | EmbedMedia;

export type Project = {
  slug: string;
  title: string;
  category?: string;
  published: boolean;
  summary: string;
  /** Omar's role, as stated in the source. */
  role?: string;
  credits?: { label: string; value: string }[];
  tools?: string[];
  year?: string;
  cover: ImageMedia;
  /** Deliberate viewing sequence for the case study. */
  sequence: Media[];
  /** Where each fact came from, for your own checking. Not rendered. */
  sources?: string[];
  /**
   * Approved short, silent preview clip for the homepage card (MP4, H.264).
   * Desktop: plays muted on hover / keyboard focus. Mobile: poster + play button.
   * Leave out until an approved export exists.
   */
  preview?: { src: string; width: number; height: number };
  /** Planned frames still awaiting files. Shown only in development. */
  pending?: string[];
};

const img = (src: string, width: number, height: number, alt: string): ImageMedia => ({ type: "image", src, width, height, alt });

// Concrete
const C = {
  exterior: img("/media/concrete/exterior.jpg", 2160, 1350, "Curved concrete volume lifted over a full-height glazed front"),
  atrium: img("/media/concrete/atrium.jpg", 2160, 1350, "Concrete atrium ringed by a glass balustrade under an oval skylight, a figure in black at its edge"),
  oculus: img("/media/concrete/oculus.jpg", 2160, 1350, "Looking up into the oval skylight and its deep concrete grid"),
  stair: img("/media/concrete/stair.jpg", 2160, 1350, "Folded concrete stair with a glass balustrade against a board-marked wall"),
  gallery: img("/media/concrete/gallery.jpg", 2160, 1350, "Glazed corridor beside a rough stone wall, a figure walking through low sunlight"),
  street: img("/media/concrete/street.jpg", 2160, 1350, "Street elevation of the curved concrete building in warm light"),
  streetFigure: img("/media/concrete/street-figure.jpg", 2160, 1350, "A figure facing the glazed arch of the street front"),
};

// Serene Courtyard
const S = {
  courtyard: img("/media/serene-courtyard/courtyard.jpg", 1400, 2476, "Curved white resort wings framing a central pool courtyard with palms and planting"),
  path: img("/media/serene-courtyard/garden-path.jpg", 1400, 2476, "Garden path beside the terraced resort block under mature trees"),
  room: img("/media/serene-courtyard/room-view.jpg", 1400, 2476, "View from a guest room across the courtyard pool through full-height glazing"),
};

// Linen House
const L = {
  dining: img("/media/linen-house/dining.jpg", 1672, 941, "Open kitchen and oak dining table in daylight, a figure walking past the island"),
  living: img("/media/linen-house/living.jpg", 1670, 941, "Living room with two grey sofas facing louvred windows over landscaped grounds"),
  bedroom: img("/media/linen-house/bedroom.jpg", 1672, 941, "Bedroom open to the kitchen, with a balcony door looking toward neighbouring blocks"),
  terrace: img("/media/linen-house/terrace.jpg", 1672, 941, "Terrace with lounge chairs behind a glass balustrade, trees and apartment blocks beyond"),
};

export const projects: Project[] = [
  {
    slug: "concrete",
    title: "Concrete",
    published: true,
    summary: "A concrete building read through its atrium, oval skylight, stair, glazed corridor and street elevation.",
    cover: C.exterior,
    // Opening frame: the atrium. Then up to the skylight, down the stair, along the glazed
    // corridor, and out to the street elevation — the route through the building.
    sequence: [C.atrium, C.oculus, C.stair, C.gallery, C.street, C.streetFigure],
    sources: [
      // Wide frames rebuilt by joining each Left/Right pair of the Instagram export (Telegram Desktop 01–16, 1080×1350 each → 2160×1350).
      // Replace with the original renders when available. No description, credits or role were found; none are shown.
    ],
  },
  {
    slug: "linen-house",
    title: "Linen House",
    category: "Interior visualization",
    published: true,
    summary:
      "An imagined Copenhagen residence exploring the relationship between natural daylight, understated Scandinavian interiors and landscaped communal spaces.",
    role: "Architectural visualization, interior stills, floor-plan presentation and cinematic walkthrough",
    cover: L.dining,
    // Opening frame: the dining room in daylight; the walkthrough film follows.
    sequence: [
      L.dining,
      {
        type: "embed",
        src: "https://www-ccv.adobe.io/v1/player/ccv/6jpzD2CQcEw/embed?api_key=behance1&bgcolor=%23191919",
        width: 16,
        height: 9,
        title: "Linen House — apartment walkthrough",
      },
      L.living,
      L.bedroom,
      L.terrace,
    ],
    sources: [
      "https://www.behance.net/gallery/259546833/Linen-House-Architectural-Visualization",
      // Stills: full-size originals of the Behance frames + 05_Terrace.jpg (Telegram Desktop).
    ],
  },
  {
    slug: "serene-courtyard",
    title: "Serene Courtyard",
    category: "Resort visualization",
    published: true,
    summary:
      "A conceptual resort visualization exploring contemporary architecture, refined materials, soft landscaping, and tranquil outdoor spaces.",
    role: "Architectural visualization",
    tools: ["3ds Max", "V-Ray", "Photoshop"],
    year: "2026",
    cover: S.courtyard,
    sequence: [
      S.courtyard,
      {
        type: "embed",
        src: "https://www-ccv.adobe.io/v1/player/ccv/Kxj3xGh9BeC/embed?api_key=behance1&bgcolor=%23191919",
        width: 9,
        height: 16,
        title: "Serene Courtyard — film",
      },
      S.path,
      S.room,
    ],
    sources: ["https://www.behance.net/gallery/259247947/Serene-Courtyard-Resort-Visualization"],
  },
];

export const publishedProjects = projects.filter((p) => p.published);

export function getProject(slug: string) {
  return publishedProjects.find((p) => p.slug === slug);
}
