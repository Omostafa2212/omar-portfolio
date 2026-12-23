import { BASE_PATH } from "./asset";

/**
 * Gives next/image the right file for each screen. The stills are made in advance by
 * scripts/media.mjs: /media/concrete/atrium.jpg → /media/concrete/atrium-960.webp, one per width in
 * lib/image-widths.json. Nothing is resized on a server, so the plain static site gets them too.
 */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return `${BASE_PATH}${src.replace(/\.\w+$/, "")}-${width}.webp`;
}
