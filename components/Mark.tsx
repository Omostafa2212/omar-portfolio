/**
 * THE MARK — O M A R.
 *
 * One component, used at the end of the opening and in the header, so the letterforms and the
 * spacing are identical everywhere; only the font-size changes.
 *
 *  O      drawn, not typed: a single red stroke — a true circle the height of the capitals and
 *         the weight of their stems — begun at the upper right and carried round counter-clockwise,
 *         stopping just short of where it started. (That small opening is Omar's own: it echoes
 *         the cut in his earlier "OM." monogram.)
 *  M A R  Archivo Bold Expanded, clean and geometric, in off-white.
 *
 * Spacing is optical, set per pair in globals.css (.mark-o / .mark-m / .mark-a / .mark-r):
 * tight enough to read as one mark, open enough that every letter stays distinct.
 *
 * `stage` adds the pieces only the opening needs (the travelling O, the light on the ring).
 */

// viewBox 0 0 100 100 · radius 41 · stroke 18 → outer edge on the box.
// From −58° (upper right), counter-clockwise, to −38°: a 340° stroke, a 20° opening.
export const RING_PATH = "M71.73 15.23A41 41 0 1 0 82.31 24.76";

export default function Mark({ stage = false }: { stage?: boolean }) {
  const letter = (cls: string, i: number) => (stage ? `mark-l ${cls} ini ini-${i} lit` : `mark-l ${cls}`);
  return (
    <span className="mark" aria-hidden="true">
      <span className="mark-o">
        <svg className="mark-ring" viewBox="0 0 100 100" focusable="false">
          <path d={RING_PATH} pathLength={1} />
        </svg>
        {stage && (
          <>
            {/* the same stroke in a lighter red, shown only where the light is passing */}
            <svg className="mark-ring mark-ring-hi lit" viewBox="0 0 100 100" focusable="false">
              <path d={RING_PATH} />
            </svg>
            {/* the typed O that travels in from the full name, then gives way to the drawn one */}
            <span className="mark-ghost">
              <span className="ini ini-0">O</span>
            </span>
          </>
        )}
      </span>
      <span className={letter("mark-m", 1)}>M</span>
      <span className={letter("mark-a", 2)}>A</span>
      <span className={letter("mark-r", 3)}>R</span>
    </span>
  );
}
