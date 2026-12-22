"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/content/projects";
import { asset } from "@/lib/asset";

/**
 * A homepage project card. The cover is always the poster.
 * When the project has an approved `preview` clip:
 *  – desktop (fine pointer, motion allowed): the poster gives way to the muted clip
 *    on hover or keyboard focus, and returns when the pointer / focus leaves;
 *  – touch screens and reduced motion: the poster stays, with a visible play button.
 */
export default function WorkCard({ project, index }: { project: Project; index: number }) {
  const { cover, preview } = project;
  const tall = cover.height > cover.width;
  const lead = index === 0 && !tall;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [hoverPlay, setHoverPlay] = useState(false);

  useEffect(() => {
    if (!preview) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const update = () => setHoverPlay(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [preview]);

  const play = () => {
    const v = videoRef.current;
    if (!v) return;
    v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };
  const stop = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
    setPlaying(false);
  };

  const hoverHandlers =
    preview && hoverPlay
      ? { onPointerEnter: play, onPointerLeave: stop, onFocus: play, onBlur: stop }
      : {};

  return (
    <li
      className={`work-card ${tall ? "is-tall" : "is-wide"}${lead ? " is-lead" : ""}${playing ? " is-playing" : ""}`}
    >
      <Link href={`/work/${project.slug}`} className="work-link" {...hoverHandlers}>
        <span className="work-image">
          <Image
            src={asset(cover.src)}
            width={cover.width}
            height={cover.height}
            alt={cover.alt}
            sizes={tall ? "(max-width: 767px) 100vw, 40vw" : lead ? "100vw" : "(max-width: 767px) 100vw, 58vw"}
            priority={index === 0}
          />
          {preview && (
            <video
              ref={videoRef}
              className="work-preview"
              src={asset(preview.src)}
              poster={asset(cover.src)}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              tabIndex={-1}
              onEnded={() => setPlaying(false)}
            />
          )}
        </span>
        <span className="work-meta">
          <span className="work-title">{project.title}</span>
          {project.category && <span className="work-category">{project.category}</span>}
        </span>
      </Link>
      {preview && !hoverPlay && (
        <button
          type="button"
          className="work-play"
          aria-label={`${playing ? "Pause" : "Play"} ${project.title} preview`}
          aria-pressed={playing}
          onClick={() => (playing ? stop() : play())}
        >
          <span className={playing ? "icon-pause" : "icon-play"} aria-hidden="true" />
          {playing ? "Pause" : "Play"}
        </button>
      )}
    </li>
  );
}
