import Image from "next/image";
import type { Media } from "@/content/projects";
import Film from "./Film";

/** One item of a project page, at its true proportions. */
export default function MediaBlock({ item, sizes }: { item: Media; sizes: string }) {
  if (item.type === "film") return <Film film={item} sizes={sizes} />;
  return (
    <figure className="media">
      <Image src={item.src} width={item.width} height={item.height} alt={item.alt} sizes={sizes} />
      {item.caption && <figcaption>{item.caption}</figcaption>}
    </figure>
  );
}
