import Image from "next/image";
import type { Media } from "@/content/projects";
import { asset } from "@/lib/asset";

/** Renders one item of a case-study sequence at its true proportions. */
export default function MediaBlock({ item, sizes, priority = false }: { item: Media; sizes: string; priority?: boolean }) {
  if (item.type === "image") {
    return (
      <figure className="media">
        <Image
          src={asset(item.src)}
          width={item.width}
          height={item.height}
          alt={item.alt}
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : "lazy"}
        />
        {item.caption && <figcaption>{item.caption}</figcaption>}
      </figure>
    );
  }

  if (item.type === "video") {
    return (
      <figure className="media">
        <video
          src={asset(item.src)}
          poster={asset(item.poster)}
          width={item.width}
          height={item.height}
          controls
          muted
          playsInline
          preload="none"
          aria-label={item.title}
        />
      </figure>
    );
  }

  return (
    <figure className="media media-embed" style={{ aspectRatio: `${item.width} / ${item.height}` }}>
      <iframe
        src={item.src}
        title={item.title}
        loading="lazy"
        allow="fullscreen; picture-in-picture"
        allowFullScreen
      />
    </figure>
  );
}
