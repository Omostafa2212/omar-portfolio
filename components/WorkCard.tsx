"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/content/projects";
import { asset } from "@/lib/asset";

/**
 * A project on the homepage. The whole card is the link to it; the cover is always the poster.
 * With a `preview` clip:
 *  – desktop (mouse, motion allowed): the poster gives way to the muted clip on hover or keyboard
 *    focus, and returns when the pointer / focus leaves;
 *  – touch screens and reduced motion: the poster stays, with a visible play button.
 */
const CAN_HOVER = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"; // same as in globals.css

export default function WorkCard({ project, first = false }: { project: Project; first?: boolean }) {
  const { cover, beside = [], preview, slug } = project;
  const tall = cover.height > cover.width;
  const cardRef = useRef<HTMLLIElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  // Desktop: fetch the clip when the card comes into view, so it is there when the pointer arrives.
  useEffect(() => {
    const card = cardRef.current;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!preview || !card || saveData || !matchMedia(CAN_HOVER).matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (videoRef.current) videoRef.current.preload = "auto";
      },
      { threshold: 0.3 },
    );
    io.observe(card);
    return () => io.disconnect();
  }, [preview]);

  const play = () => {
    videoRef.current
      ?.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  };
  const stop = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
    setPlaying(false);
  };
  const canHover = () => !!preview && matchMedia(CAN_HOVER).matches;

  return (
    <li ref={cardRef} className={`work-card ${tall ? "is-tall" : "is-wide"}${first ? " is-first" : ""}${playing ? " is-playing" : ""}`}>
      <Link
        href={`/work/${slug}`}
        className="work-link"
        aria-labelledby={`${slug}-title ${slug}-line ${slug}-more`}
        onPointerEnter={(e) => e.pointerType === "mouse" && canHover() && play()}
        onPointerLeave={(e) => e.pointerType === "mouse" && canHover() && stop()}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && canHover() && play()}
        onBlur={() => canHover() && stop()}
      >
        <span className="work-frames">
          <span className="work-image">
            <Image
              src={cover.src}
              width={cover.width}
              height={cover.height}
              alt={cover.alt}
              sizes={tall ? "(max-width: 767px) 46vw, 24vw" : "100vw"}
              preload={first}
            />
            {preview && (
              <video ref={videoRef} className="work-preview" src={asset(preview.src)} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
            )}
          </span>
          {beside.map((m) => (
            <span key={m.src} className="work-image">
              <Image src={m.src} width={m.width} height={m.height} alt={m.alt} sizes="(max-width: 767px) 46vw, 24vw" />
            </span>
          ))}
        </span>
        <span className="work-meta">
          <span className="work-title" id={`${slug}-title`}>
            {project.title}
          </span>
          <span className="work-line" id={`${slug}-line`}>
            {project.line}
          </span>
          <span className="work-more" id={`${slug}-more`}>
            View project
          </span>
        </span>
      </Link>
      {preview && (
        <button type="button" className="work-play" aria-label={`${playing ? "Stop" : "Play"} the ${project.title} clip`} onClick={() => (playing ? stop() : play())}>
          <span className={playing ? "icon-stop" : "icon-play"} aria-hidden="true" />
          {playing ? "Stop" : "Play"}
        </button>
      )}
    </li>
  );
}
