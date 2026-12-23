"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { site } from "@/content/site";
import Mark from "./Mark";

/**
 * THE SIGNATURE — the full name becomes the mark (2.9 s on desktop, 2.35 s on mobile).
 *
 *  1. NAME      "Omar Mostafa Abdelhamed Radwan", large and bright, held long enough to read.
 *               Desktop: one line. Mobile: one name per line, so it can be just as large; the
 *               initials then stand in a column that already spells O M A R.
 *  2. THE O     The four initials lift out of the name together; the O is home first. It is the
 *               mark's own circle from the start, in off-white; as it reaches its place a red
 *               stroke is painted round it, and the off-white is gone when the stroke ends.
 *               Nothing is swapped, so nothing jumps.
 *  3. M · A · R settle beside it one after the other. The rest of each name recedes as its
 *               initial leaves.
 *  4. LIGHT     Once everything is at rest: one band of light crosses, left to right, over the
 *               portrait and the whole mark together. Once.
 *  5. HANDOFF   Name, role, links, the header (same mark), then the first project.
 *
 * Every letter that travels starts at the exact size and place of its initial in the full name
 * (measured on this screen) and moves home, so the last frame is simply the page.
 * The light is one moving value (--lp) that the portrait, the ring and the letters all read, so
 * they are lit by the same source at the same moment.
 *
 * Modes (set before first paint by the script in app/layout.tsx):
 *  play   – the full version (desktop, first visit in this tab)
 *  short  – a shorter version (mobile)
 *  static – no motion (prefers-reduced-motion)
 *  done   – already seen in this tab, or skipped: Skip button, Escape, or simply scrolling on
 *
 * Timings here and in globals.css ("Desktop timeline" / "Mobile timeline") describe the same clock.
 */
const FULL_NAME = ["Omar", "Mostafa", "Abdelhamed", "Radwan"];

type Mode = "play" | "short";
// Milliseconds. All four initials leave together (`at`); each one after the O takes `step` longer to
// arrive. `across` is the sideways movement, `down` the vertical one, which on mobile starts
// `later`: the column first opens into a stair, then closes into a line. That is also what keeps
// the letters from ever touching on the way, on any screen.
const T = {
  play: { end: 2900, appear: 260, at: 1100, across: 580, later: 0, down: 580, step: 60, recede: 320 },
  short: { end: 2350, appear: 200, at: 950, across: 400, later: 150, down: 360, step: 30, recede: 220 },
} as const;

let running: Animation[] = [];

export default function Opening() {
  const nameRef = useRef<HTMLHeadingElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const mode = root.dataset.intro as Mode | "static" | "done" | undefined;

    if (mode !== "play" && mode !== "short") {
      root.dataset.ready = "1";
      return finish;
    }

    let timer = 0;
    let cancelled = false;
    const start = () => {
      if (cancelled || root.dataset.intro === "done" || !nameRef.current) return;
      choreograph(mode, nameRef.current);
      root.dataset.ready = "1";
      timer = window.setTimeout(finish, T[mode].end);
    };
    // Measure only once the type is in its real font and the portrait is decoded.
    const img = portraitRef.current?.querySelector("img");
    const family = nameRef.current ? getComputedStyle(nameRef.current).fontFamily : "";
    const waits = [
      document.fonts.load(`700 100px ${family}`, "OMAR"),
      document.fonts.load(`400 100px ${family}`, "mostafa"),
      img?.decode?.().catch(() => undefined),
    ].map((w) => Promise.resolve(w).catch(() => undefined));
    const settle = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    Promise.race([Promise.all(waits).then(() => document.fonts.ready).then(settle), new Promise((r) => setTimeout(r, 1200))]).then(start);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    // Someone who scrolls (or arrives on a link to a section) wants the work, not the opening.
    const onScroll = () => {
      if (window.scrollY > 24) finish();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      finish(); // never replay after navigating away and back
    };
  }, []);

  return (
    <section className="opening" aria-label="Introduction">
      <button type="button" className="opening-skip" onClick={finish}>
        Skip intro
      </button>

      <div className="opening-portrait" ref={portraitRef}>
        <Image
          src={site.portrait.src}
          width={site.portrait.width}
          height={site.portrait.height}
          alt={site.portrait.alt}
          preload
          sizes="(max-width: 767px) 72vw, 24rem"
        />
        <span className="light-band lit" aria-hidden="true" />
      </div>

      <h1 className="opening-name" ref={nameRef}>
        <span className="sr-only">Omar Mostafa</span>

        {/* The full name, shown only while the opening plays. Its initials are placeholders:
            the letters you see there are the mark's own, drawn in place. */}
        <span className="fullname" aria-hidden="true">
          {FULL_NAME.map((w, i) => (
            <span key={w} className="fn-word">
              {i === 0 ? <span className="fn-initial fn-o" /> : <span className="fn-initial">{w[0]}</span>}
              <span className="fn-rest">{w.slice(1)}</span>
            </span>
          ))}
        </span>

        <Mark stage />
      </h1>

      <p className="opening-nameline">
        {site.firstName} {site.lastName}
      </p>
      <p className="opening-title">{site.title}</p>
      <p className="opening-links">
        <a className="opening-cta" href="#work" onClick={finish}>
          View Selected Work
        </a>
        <a className="opening-contact" href="#contact" onClick={finish}>
          Contact
        </a>
      </p>
    </section>
  );
}

function finish() {
  running.forEach((a) => a.cancel());
  running = [];
  document.documentElement.dataset.intro = "done";
}

/**
 * Measures this screen and builds the letter choreography (Web Animations, so each letter can
 * travel from its own measured place). Everything else is plain CSS keyed to the same clock.
 */
function choreograph(mode: Mode, h1: HTMLElement) {
  const t = T[mode];
  const stage = h1.closest<HTMLElement>(".opening")!;
  const px = (v: number) => `${v.toFixed(2)}px`;
  const letters = [...h1.querySelectorAll<HTMLElement>(".ini")]; // O, M, A, R
  const holders = [...h1.querySelectorAll<HTMLElement>(".fn-initial")];
  const rests = [...h1.querySelectorAll<HTMLElement>(".fn-rest")];

  // One light source: a band travelling along a fixed direction, almost straight across. Each lit
  // element is told where it sits along that direction (--op); the CSS draws the band at --lp
  // minus that.
  const SIN = 0.9703; // 104deg gradient direction: x·sin + y·(−cos)
  const COS = 0.2419;
  let min = Infinity;
  let max = -Infinity;
  stage.querySelectorAll<HTMLElement | SVGElement>(".lit").forEach((el) => {
    const r = el.getBoundingClientRect();
    const op = r.left * SIN + r.top * COS;
    el.style.setProperty("--op", px(op));
    min = Math.min(min, op);
    max = Math.max(max, op + r.width * SIN + r.height * COS);
  });
  const bw = Math.max(56, window.innerWidth * 0.05);
  stage.style.setProperty("--bw", px(bw));
  stage.style.setProperty("--lp-from", px(min - bw));
  stage.style.setProperty("--lp-to", px(max + bw));

  // Measure every letter before anything moves.
  const rects = letters.map((el, i) => ({ to: el.getBoundingClientRect(), from: holders[i].getBoundingClientRect() }));

  letters.forEach((el, i) => {
    const { to, from } = rects[i];
    const dx = from.left - to.left;
    const dy = from.top - to.top;
    const k = from.height / to.height;
    const slower = i * t.step;
    const total = t.at + Math.max(t.across, t.later + t.down) + slower;
    const place = (ms: number) => {
      const x = 1 - ease((ms - t.at) / (t.across + slower));
      const y = 1 - ease((ms - t.at - t.later) / (t.down + slower));
      return `translate(${px(dx * x)}, ${px(dy * y)}) scale(${(1 + (k - 1) * y).toFixed(4)})`;
    };
    const STEPS = 30;
    const path = Array.from({ length: STEPS + 1 }, (_, n) => t.at + ((total - t.at) * n) / STEPS);
    running.push(
      el.animate(
        [{ offset: 0, transform: place(0) }, ...path.map((ms) => ({ offset: ms / total, transform: place(ms) }))],
        { duration: total, fill: "both" },
      ),
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: t.appear, easing: "ease-out", fill: "both" }),
      // The rest of that name recedes as its initial lifts out of it.
      rests[i].animate(
        [
          { opacity: 1, filter: "blur(0)" },
          { opacity: 0, filter: "blur(3px)" },
        ],
        { delay: t.at - 30, duration: t.recede, easing: "cubic-bezier(0.3, 0, 0.6, 1)", fill: "both" },
      ),
    );
  });
}

/** cubic-bezier(0.6, 0, 0.18, 1): leaves gently, arrives gently. */
function ease(x: number) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const curve = (t: number, a: number, b: number) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * b + t ** 3;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (curve(mid, 0.6, 0.18) < x) lo = mid;
    else hi = mid;
  }
  return curve(lo, 0, 1);
}
