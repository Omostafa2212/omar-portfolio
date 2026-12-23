/**
 * THE MARK — O M A R.
 *
 * One component, used at the end of the opening and in the header, so the letterforms and the
 * spacing are identical everywhere; only the font-size changes.
 *
 *  O      drawn, not typed: a single red stroke, begun at the upper right and carried round
 *         counter-clockwise, stopping just short of where it started. A true circle, as tall as
 *         the capitals (plus the small overshoot any round letter needs) and exactly as heavy as
 *         the stems of the M, so it stands beside the letters as one of them. (The small opening
 *         is Omar's own: it echoes the cut in his earlier "OM." monogram.)
 *  M A R  Archivo Bold Expanded, clean and geometric, in off-white.
 *
 * The spacing is optical, set per pair in globals.css (.mark-m / .mark-a / .mark-r): the gaps are
 * different in size so that they look the same.
 *
 * `stage` adds what only the opening needs: the O of the full name (the same circle, closed, in
 * off-white) that the red stroke is painted over, and the light.
 */

// viewBox 0 0 100 100 = 0.718em. Stroke 21.2 = 0.152em, the weight of the M's stems. Radius 39.4.
// The stroke: from −55.5° (upper right), counter-clockwise, to −40.5° — 345° of circle, 15° open.
export const RING_PATH = "M72.32 17.53A39.4 39.4 0 1 0 79.96 24.41";
// The same circle, closed, starting at the same point and running the same way.
const CIRCLE_PATH = "M72.32 17.53A39.4 39.4 0 0 0 27.68 82.47A39.4 39.4 0 0 0 72.32 17.53";

export default function Mark({ stage = false }: { stage?: boolean }) {
  const letter = (cls: string) => (stage ? `mark-l ${cls} ini lit` : `mark-l ${cls}`);
  return (
    <span className="mark" aria-hidden="true">
      <span className={stage ? "mark-o ini" : "mark-o"}>
        <svg className="mark-ring" viewBox="0 0 100 100" focusable="false">
          {stage && <path className="ring-name" d={CIRCLE_PATH} pathLength={360} />}
          <path className="ring-red" d={RING_PATH} pathLength={345} />
        </svg>
        {stage && (
          /* the same stroke in a lighter red, shown only where the light is passing */
          <svg className="mark-ring mark-ring-hi lit" viewBox="0 0 100 100" focusable="false">
            <path d={RING_PATH} />
          </svg>
        )}
      </span>
      <span className={letter("mark-m")}>M</span>
      <span className={letter("mark-a")}>A</span>
      <span className={letter("mark-r")}>R</span>
    </span>
  );
}
