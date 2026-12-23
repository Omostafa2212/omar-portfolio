"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { FilmMedia } from "@/content/projects";
import { asset } from "@/lib/asset";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/**
 * A film on a project page. Until it is asked for, it is a still with a clear play button and
 * nothing of the film is downloaded. It starts muted; a film with its own sound has a sound button
 * under it. While it plays, the browser's own controls are there; at the end the still comes back.
 */
export default function Film({ film, sizes }: { film: FilmMedia; sizes: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<"still" | "loading" | "on">("still");
  const [muted, setMuted] = useState(true);
  const fromButton = useRef(false);

  const start = () => {
    const v = videoRef.current;
    if (!v) return;
    setState("loading");
    // If it cannot start, hand over to the player, which shows what went wrong and lets you retry.
    v.play().catch(() => setState("on"));
  };

  // The play button is gone once the film is on: keep the keyboard where the film is.
  useEffect(() => {
    if (state === "on" && fromButton.current) {
      fromButton.current = false;
      videoRef.current?.focus({ preventScroll: true });
    }
  }, [state]);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) start();
  };

  return (
    <figure className="media film">
      <div className="film-frame" style={{ aspectRatio: `${film.width} / ${film.height}` }}>
        <video
          ref={videoRef}
          width={film.width}
          height={film.height}
          muted
          playsInline
          preload="none"
          controls={state === "on"}
          aria-label={film.title}
          onPlaying={() => setState("on")}
          onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
          onEnded={(e) => {
            e.currentTarget.currentTime = 0;
            setState("still");
          }}
        >
          {film.small && <source src={asset(film.small)} type="video/mp4" media="(max-width: 767px)" />}
          <source src={asset(film.src)} type="video/mp4" />
        </video>
        {state !== "on" && (
          <button
            type="button"
            className="film-still"
            aria-label={`Play ${film.title}, ${film.seconds} seconds`}
            onClick={() => {
              fromButton.current = true;
              start();
            }}
          >
            <Image src={film.poster.src} width={film.poster.width} height={film.poster.height} alt="" sizes={sizes} />
            <span className="film-play" aria-hidden="true">
              <span className="icon-play" />
              {state === "loading" ? "Loading" : "Play film"}
              <span className="film-time">{clock(film.seconds)}</span>
            </span>
          </button>
        )}
      </div>
      {(film.caption || film.sound) && (
        <figcaption>
          {film.caption ?? "Film"}
          {film.sound && (
            <button type="button" className="film-sound" aria-pressed={!muted} onClick={toggleSound}>
              {muted ? "Turn sound on" : "Turn sound off"}
            </button>
          )}
        </figcaption>
      )}
    </figure>
  );
}
