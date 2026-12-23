"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { site } from "@/content/site";

/**
 * SKILLS — the tools drop from the top of the section and settle as one pile.
 *
 * The finished pile is plain CSS (globals.css, ".surface" / ".tool"): every card rests a step
 * above the one before it, turned a little and nudged sideways, so each covers part of the card
 * beneath while that card's name and edges stay in view. It is what you get after the drop, and
 * without JavaScript.
 *
 * The first time the section comes into view the cards fall in one after another, bottom card
 * first. Each one accelerates like a thing with weight; its shadow closes in on the pile below and
 * snaps tight and dark the moment it touches; it bounces once and presses the cards under it down
 * a hair. The last card, the top of
 * the list, lands a beat later and closes the pile. Then nothing moves until a card is picked.
 *
 * Picking: on desktop the card under the pointer comes forward so all of it can be read; on a
 * touch screen a tap does the same and a second tap (or a tap elsewhere) puts it back. The card
 * is found from the resting pile, not from the raised card, so moving up or down the pile
 * always reaches the next card.
 *
 * With reduced motion there is no pile and nothing to pick: globals.css lays the same cards out
 * flat, each with its name and what it is for.
 */

// One entry per place in the pile, bottom first: sideways nudge (rem), turn (deg), charcoal.
const PILE = [
  { dx: -0.9, r: -1.7, shade: "#282522" },
  { dx: 1.1, r: 1.5, shade: "#312d2a" },
  { dx: -0.5, r: -1.1, shade: "#2b2825" },
  { dx: 1.5, r: 2.0, shade: "#35312d" },
  { dx: -1.2, r: -1.6, shade: "#2d2a27" },
  { dx: 0.7, r: 1.2, shade: "#332f2b" },
  { dx: -0.2, r: -1.8, shade: "#3a3631" },
];
const place = (level: number) => PILE[level % PILE.length];

// Must match .tool box-shadow in globals.css.
const SETTLED_SHADOW = "0 6px 13px 0 rgba(0, 0, 0, 0.46), 0 1px 3px 0 rgba(0, 0, 0, 0.45)";
const SHADOW = {
  high: "0 90px 50px -14px rgba(0, 0, 0, 0), 0 1px 3px 0 rgba(0, 0, 0, 0)", // still in the air: none
  near: "0 34px 26px -8px rgba(0, 0, 0, 0.5), 0 1px 3px 0 rgba(0, 0, 0, 0)", // on the pile below, rising to meet the card
  touch: "0 8px 12px 4px rgba(0, 0, 0, 0.92), 0 2px 4px 1px rgba(0, 0, 0, 0.8)", // tight and dark
  bounce: "0 20px 24px 0 rgba(0, 0, 0, 0.44), 0 3px 5px 0 rgba(0, 0, 0, 0.3)", // off the pile again, looser
};

export default function Skills() {
  const surfaceRef = useRef<HTMLUListElement>(null);
  const settled = useRef(false);
  const [up, setUp] = useState<number | null>(null);
  const [flat, setFlat] = useState(false);
  const count = site.tools.length;

  useLayoutEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setFlat(calm.matches);
      if (calm.matches) setUp(null);
    };
    update();
    calm.addEventListener("change", update);
    return () => calm.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => {
    const surface = surfaceRef.current;
    if (!surface) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      settled.current = true; // nothing to play: if motion is allowed later, the pile is simply there
      return;
    }
    surface.dataset.waiting = "";
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        drop(surface).then(() => (settled.current = true));
      },
      { threshold: 0.35 },
    );
    io.observe(surface);
    return () => io.disconnect();
  }, []);

  // A raised card goes back when the tap lands anywhere outside the pile.
  useEffect(() => {
    if (up === null) return;
    const away = (e: Event) => {
      if (!surfaceRef.current?.contains(e.target as Node)) setUp(null);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [up]);

  const cardAt = (e: PointerEvent) => (surfaceRef.current ? hit(surfaceRef.current, e.clientX, e.clientY) : null);

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-heading">
      <h2 id="skills-heading" className="section-heading">
        Skills
      </h2>
      <ul
        className={up === null ? "surface" : "surface has-up"}
        ref={surfaceRef}
        style={{ "--levels": count - 1 } as CSSProperties}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || !settled.current || flat) return;
          const i = cardAt(e);
          setUp((was) => (was === i ? was : i));
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setUp(null);
        }}
        onPointerUp={(e) => {
          if (e.pointerType === "mouse" || !settled.current || flat) return;
          const i = cardAt(e);
          setUp((was) => (was === i ? null : i));
        }}
      >
        {site.tools.map((t, i) => {
          const level = count - 1 - i; // the first tool in the list is the top of the pile
          const p = place(level);
          return (
            <li
              key={t.name}
              className={`tool${level === count - 1 ? " tool-top" : ""}${up === i ? " is-up" : ""}`}
              style={{ "--lvl": level, "--dx": p.dx, "--r": p.r, "--shade": p.shade } as CSSProperties}
              tabIndex={flat ? undefined : 0}
              onFocus={(e) => {
                if (!flat && e.currentTarget.matches(":focus-visible")) setUp(i);
              }}
              onBlur={() => setUp((was) => (was === i ? null : was))}
            >
              <span className="tool-name">{t.name}</span>
              <span className="tool-kind">{t.kind}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Which card of the resting pile is at this point: top card first, each tested in its own turned box. */
function hit(surface: HTMLElement, clientX: number, clientY: number): number | null {
  const box = surface.getBoundingClientRect();
  const x = clientX - box.left - surface.clientLeft;
  const y = clientY - box.top - surface.clientTop;
  const cards = [...surface.querySelectorAll<HTMLElement>(".tool")]; // list order = top of the pile first
  for (let i = 0; i < cards.length; i++) {
    const el = cards[i];
    const a = (-place(cards.length - 1 - i).r * Math.PI) / 180;
    const dx = x - (el.offsetLeft + el.offsetWidth / 2);
    const dy = y - (el.offsetTop + el.offsetHeight / 2);
    const lx = dx * Math.cos(a) - dy * Math.sin(a);
    const ly = dx * Math.sin(a) + dy * Math.cos(a);
    if (Math.abs(lx) <= el.offsetWidth / 2 && Math.abs(ly) <= el.offsetHeight / 2) return i;
  }
  return null;
}

const GRAVITY = "cubic-bezier(0.33, 0, 0.67, 0.33)"; // distance grows with time squared
const RISE = "cubic-bezier(0.33, 0.67, 0.67, 1)"; // the same curve, thrown back up

function drop(surface: HTMLElement): Promise<unknown> {
  const small = matchMedia("(max-width: 767px)").matches;
  const cards = [...surface.querySelectorAll<HTMLElement>(".tool")];
  const count = cards.length;
  const cardOf = (level: number) => cards[count - 1 - level];
  const gap = small ? 150 : 175; // one after the other
  delete surface.dataset.waiting;

  let firstTouch = 0;
  let lastAnimation: Animation | undefined;

  for (let level = 0; level < count; level++) {
    const el = cardOf(level);
    const { r } = place(level);
    const last = level === count - 1;
    const side = level % 2 ? 1 : -1;

    // Start fully above the top edge of the surface; a longer fall takes longer (t ∝ √distance).
    const distance = el.offsetTop + el.offsetHeight + 56;
    const fall = (small ? 400 : 440) * Math.sqrt(distance / 360);
    const rebound = last ? 400 : 320;
    const duration = fall + rebound;
    const delay = level * gap + (last ? 170 : 0); // the last card waits a beat, then closes the pile
    const touch = fall / duration;
    const peak = touch + (1 - touch) * 0.45;
    const tilt = side * (small ? 5 : 7);
    const drift = side * (small ? 8 : 20);
    const bounce = (small ? 5 : 7) + (last ? 2 : 0);

    el.animate(
      [
        { offset: 0, transform: `translate(${drift}px, ${-distance}px) rotate(${r + tilt}deg)`, easing: GRAVITY },
        { offset: touch, transform: `translate(0px, 0px) rotate(${r + tilt * 0.14}deg)`, easing: RISE },
        { offset: peak, transform: `translate(0px, ${-bounce}px) rotate(${r - tilt * 0.05}deg)`, easing: GRAVITY },
        { offset: 1, transform: `translate(0px, 0px) rotate(${r}deg)` },
      ],
      { duration, delay, fill: "backwards" },
    );
    lastAnimation = el.animate(
      [
        { offset: 0, boxShadow: SHADOW.high },
        { offset: touch * 0.72, boxShadow: SHADOW.high },
        { offset: touch * 0.93, boxShadow: SHADOW.near },
        { offset: touch, boxShadow: SHADOW.touch },
        { offset: touch + 45 / duration, boxShadow: SHADOW.touch }, // held for a moment, long enough to be seen
        { offset: peak, boxShadow: SHADOW.bounce },
        { offset: 1, boxShadow: SETTLED_SHADOW },
      ],
      { duration, delay, fill: "backwards" },
    );

    // Weight: the cards already in the pile give a little under each landing, the nearest most.
    const at = delay + fall;
    if (level === 0) firstTouch = at;
    for (let under = level - 1; under >= 0 && level - under <= 4; under--) {
      const press = ((last ? 4 : 3) * (small ? 0.75 : 1)) / (level - under);
      cardOf(under).animate(
        [
          { transform: "translateY(0px)", easing: "cubic-bezier(0.2, 0.8, 0.3, 1)" },
          { offset: 0.28, transform: `translateY(${press}px)`, easing: "cubic-bezier(0.4, 0, 0.3, 1)" },
          { transform: "translateY(0px)" },
        ],
        { duration: last ? 360 : 280, delay: at, composite: "add" },
      );
    }
  }

  // The pile's own shadow on the surface arrives with the first card.
  surface.animate([{ opacity: 0 }, { opacity: 1 }], { pseudoElement: "::after", duration: 240, delay: firstTouch - 30, fill: "backwards" });

  return lastAnimation ? lastAnimation.finished.catch(() => undefined) : Promise.resolve();
}
