export const site = {
  firstName: "Omar",
  lastName: "Mostafa",
  title: "Architectural Visualization & Art Direction",
  city: "Cairo",
  bio: "I’m Omar Mostafa, an architect and architectural visualizer based in Cairo. I work across architectural design, still imagery, and motion, with a focus on how light, material, and human scale shape the experience of a space.",
  /**
   * Real portrait. Drop the approved file in /public/media/portrait.jpg
   * and set its true pixel size. While null, a neutral plate is shown.
   */
  portrait: {
    // Real photograph, cropped from the About page of "002 Visual Narratives _ Interior & ArchViz.pdf" (Drive).
    src: "/media/portrait.jpg",
    width: 1510,
    height: 1576,
    alt: "Omar Mostafa, standing outdoors among palm trees, in black and white",
  } as null | { src: string; width: number; height: number; alt: string },
  /** The toolkit, in the order the tiles drop. `kind` says what each tool is, not a skill level. */
  tools: [
    { name: "3ds Max", kind: "3D modelling" },
    { name: "V-Ray", kind: "Rendering" },
    { name: "Revit", kind: "BIM" },
    { name: "Rhino / Grasshopper", kind: "Parametric design" },
    { name: "Blender", kind: "3D" },
    { name: "Premiere Pro", kind: "Editing" },
    { name: "After Effects", kind: "Motion & compositing" },
  ],
  links: [
    { label: "Instagram", href: "https://www.instagram.com/omarcreatez/", handle: "@omarcreatez" },
    { label: "Behance", href: "https://www.behance.net/omarmostafa52", handle: "omarmostafa52" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/omar-mostafa-7062741a9/", handle: "Omar Mostafa" },
  ] as { label: string; href: string; handle?: string }[],
};
