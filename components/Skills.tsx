"use client";

import { useLayoutEffect, useRef } from "react";
import { site } from "@/content/site";

/**
 * SKILLS — an overhead shot of the tools dropping onto a dark work surface.
 *
 * The settled, scattered arrangement is plain CSS (positions and the small rotations live in
 * globals.css, per tile), so it is what you get with reduced motion, without JavaScript, and
 * after the drop. The first time the surface comes into view, each tile falls onto it once:
 * seen from above, falling means starting larger, offset and turned, with a loose high shadow
 * that tightens as it lands; on impact it slides a few pixels and gives one small bounce.
 * Then nothing moves again. Silent.
 *
 * The drop is added on top of each tile's resting transform (composite: "add"), so the tiles
 * always land exactly where the layout puts them.
 */

// Art-directed per tile: where it comes from (px), how it is turned (deg), and when (ms).
const DROP = [
  { x: -70, y: -120, r: -14, at: 0 },
  { x: 40, y: -160, r: 11, at: 150 },
  { x: -30, y: -140, r: -9, at: 60 },
  { x: 90, y: -110, r: 13, at: 240 },
  { x: -60, y: -90, r: 10, at: 330 },
  { x: 30, y: -150, r: -12, at: 190 },
  { x: 80, y: -100, r: 9, at: 410 },
];

// Must match .tool box-shadow in globals.css.
const SETTLED_SHADOW = "0 10px 22px rgba(0, 0, 0, 0.5), 0 2px 4px rgba(0, 0, 0, 0.35)";

export default function Skills() {
  const surfaceRef = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const surface = surfaceRef.current;
    if (!surface) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; // finished arrangement, at once

    surface.classList.add("is-waiting");
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        drop(surface);
      },
      { threshold: 0.3 },
    );
    io.observe(surface);
    return () => io.disconnect();
  }, []);

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-heading">
      <h2 id="skills-heading" className="section-heading">
        Skills
      </h2>
      <ul className="surface" ref={surfaceRef}>
        {site.tools.map((t, i) => (
          <li key={t.name} className={`tool tool-${i + 1}`}>
            <span className="tool-name">{t.name}</span>
            <span className="tool-kind">{t.kind}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function drop(surface: HTMLElement) {
  const small = matchMedia("(max-width: 767px)").matches; // lighter motion on phones
  const tiles = [...surface.querySelectorAll<HTMLElement>(".tool")];
  surface.classList.remove("is-waiting");

  tiles.forEach((tile, i) => {
    const d = DROP[i % DROP.length];
    const k = small ? 0.45 : 1;
    const x = d.x * k;
    const y = d.y * k;
    const r = d.r * (small ? 0.5 : 1);
    const s0 = small ? 1.22 : 1.5;
    const slide = small ? 0 : Math.sign(x) * -7; // after impact it carries on a little the way it was going
    const delay = small ? i * 55 : d.at;
    const duration = small ? 620 : 880;

    tile.animate(
      [
        { offset: 0, transform: `translate(${x}px, ${y}px) rotate(${r}deg) scale(${s0})`, easing: "cubic-bezier(0.5, 0, 0.75, 0)" },
        { offset: 0.62, transform: `translate(${slide}px, 0) rotate(${r * 0.08}deg) scale(1)`, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)" },
        { offset: 0.78, transform: `translate(${slide * 0.15}px, 0) rotate(0deg) scale(${small ? 1.006 : 1.014})`, easing: "cubic-bezier(0.4, 0, 0.4, 1)" },
        { offset: 1, transform: "translate(0, 0) rotate(0deg) scale(1)" },
      ],
      { duration, delay, fill: "backwards", composite: "add" },
    );
    // Fade in as it enters the shot; the shadow is soft and far while it is in the air,
    // tight at the moment it lands.
    tile.animate(
      [
        { offset: 0, opacity: 0, boxShadow: "0 60px 70px rgba(0, 0, 0, 0)", easing: "cubic-bezier(0.5, 0, 0.75, 0)" },
        { offset: 0.14, opacity: 1 },
        { offset: 0.62, opacity: 1, boxShadow: "0 4px 8px rgba(0, 0, 0, 0.7)" },
        { offset: 1, opacity: 1, boxShadow: SETTLED_SHADOW },
      ],
      { duration, delay, fill: "backwards" },
    );
  });
}
