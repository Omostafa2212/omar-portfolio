"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import Mark from "./Mark";

/**
 * THE SIGNATURE — the full name becomes the mark (~3.7 s on desktop).
 *
 *  1. NAME      0.0–1.0   "Omar Mostafa Abdelhamed Radwan" settles in, centred. The initials
 *                         O, M, A, R are set heavier and brighter than the rest; held for a beat.
 *  2. THE O     1.0–2.1   The O leaves "Omar" first, turning red as it travels to its place.
 *                         As it lands (1.7 s), the typed O gives way to the drawn one: a single
 *                         red stroke carried round the circle.
 *  3. M · A · R 1.03–1.82 M, A and R follow a step behind, each from its own word, and settle
 *                         beside it one after the other. They leave close enough together that
 *                         no letter crosses another: the order O-M-A-R holds all the way.
 *                         The rest of each word recedes as its initial lifts out.
 *  4. LIGHT     2.35–3.35 The portrait is in. One soft band of light crosses it and passes over
 *                         the whole mark, once, after every letter is at rest.
 *  5. HANDOFF   2.85–3.7  Name, role, "View Selected Work", the header (same mark), first project.
 *
 * The letters that travel are the mark's own: each starts drawn at the exact size and place of its
 * initial in the full name (measured on this screen) and moves home.
 * The light is one moving value (--lp, along a fixed diagonal) that the portrait, the ring and the
 * letters all read, so they are lit by the same source at the same moment.
 *
 * Modes (set before first paint by the script in app/layout.tsx):
 *  play   – the full version (desktop, first visit in this tab)
 *  short  – a shorter, simpler version (mobile)
 *  static – no motion (prefers-reduced-motion)
 *  done   – already seen in this tab, or skipped (Skip button / Escape)
 *
 * Timings here and in globals.css ("Desktop timeline" / "Mobile") describe the same clock.
 */
const FULL_NAME = ["Omar", "Mostafa", "Abdelhamed", "Radwan"];

type Mode = "play" | "short";
const T = {
  play: { end: 3700, appear: 380, o: { at: 1000, travel: 700 }, rest: { at: 1030, stagger: 45, travel: 700 }, recede: 450 },
  short: { end: 2200, appear: 220, o: { at: 500, travel: 450 }, rest: { at: 520, stagger: 30, travel: 450 }, recede: 300 },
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
      document.fonts.load(`300 100px ${family}`, "mostafa"),
      img?.decode?.().catch(() => undefined),
    ].map((w) => Promise.resolve(w).catch(() => undefined));
    const settle = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    Promise.race([Promise.all(waits).then(() => document.fonts.ready).then(settle), new Promise((r) => setTimeout(r, 1200))]).then(start);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
      finish(); // never replay after navigating away and back
    };
  }, []);

  return (
    <section className="opening" aria-label="Introduction">
      <button type="button" className="opening-skip" onClick={finish}>
        Skip intro
      </button>

      <div className="opening-portrait" ref={portraitRef}>
        {site.portrait ? (
          <Image
            src={asset(site.portrait.src)}
            width={site.portrait.width}
            height={site.portrait.height}
            alt={site.portrait.alt}
            priority
            sizes="(max-width: 767px) 70vw, 30vw"
          />
        ) : (
          <div className="portrait-plate" role="img" aria-label="Portrait of Omar Mostafa (file pending)">
            <span>Portrait</span>
          </div>
        )}
        <span className="light-band lit" aria-hidden="true" />
      </div>

      <h1 className="opening-name" ref={nameRef}>
        <span className="sr-only">Omar Mostafa</span>

        {/* The full name, shown only while the opening plays. Its initials are placeholders:
            the letters you see there are the mark's own, drawn in place. */}
        <span className="fullname" aria-hidden="true">
          {FULL_NAME.map((w, i) => (
            <span key={w} className={`fn-word fn-word-${i}`}>
              <span className="fn-initial">{w[0]}</span>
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
      <a className="opening-cta" href="#work" onClick={finish}>
        View Selected Work
      </a>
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
  const root = document.documentElement;
  const px = (v: number) => `${v.toFixed(1)}px`;
  const letters = [...h1.querySelectorAll<HTMLElement>(".ini")]; // O (typed), M, A, R
  const holders = [...h1.querySelectorAll<HTMLElement>(".fn-initial")];
  const rests = [...h1.querySelectorAll<HTMLElement>(".fn-rest")];

  // One light source: a band travelling along a fixed diagonal. Each lit element is told where it
  // sits along that diagonal (--op); the CSS draws the band at --lp minus that.
  const SIN = 0.5; // 150deg gradient direction: x·sin + y·(−cos)
  const COS = 0.866;
  const lit = [...document.querySelectorAll<HTMLElement | SVGElement>(".opening .lit")];
  let min = Infinity;
  let max = -Infinity;
  lit.forEach((el) => {
    const r = el.getBoundingClientRect();
    const op = r.left * SIN + r.top * COS;
    el.style.setProperty("--op", px(op));
    min = Math.min(min, op);
    max = Math.max(max, op + r.width * SIN + r.height * COS);
  });
  const bw = Math.max(60, window.innerWidth * 0.045);
  root.style.setProperty("--bw", px(bw));
  root.style.setProperty("--lp-from", px(min - 2 * bw));
  root.style.setProperty("--lp-to", px(max + 2 * bw));

  // Measure every letter before anything moves.
  const rects = letters.map((el, i) => ({ to: el.getBoundingClientRect(), from: holders[i].getBoundingClientRect() }));
  const add = (a: Animation) => running.push(a);
  const travelEase = "cubic-bezier(0.65, 0, 0.25, 1)";

  letters.forEach((el, i) => {
    const { to, from } = rects[i];
    const k = from.height / to.height;
    const start = `translate(${px(from.left - to.left)}, ${px(from.top - to.top)}) scale(${k})`;
    const isO = i === 0;
    const at = isO ? t.o.at : t.rest.at + (i - 1) * t.rest.stagger;
    const travel = isO ? t.o.travel : t.rest.travel;

    if (isO) {
      // The typed O turns red on the way, lands, and fades as the drawn stroke takes over.
      const fade = 260;
      const total = at + travel + fade;
      const red = getComputedStyle(root).getPropertyValue("--red").trim() || "#a3161c";
      add(
        el.animate(
          [
            { offset: 0, transform: start, opacity: 0, color: "#cfc8bd" },
            { offset: t.appear / total, transform: start, opacity: 1, color: "#cfc8bd" },
            { offset: at / total, transform: start, opacity: 1, color: "#cfc8bd", easing: travelEase },
            { offset: (at + travel) / total, transform: "none", opacity: 1, color: red },
            { offset: 1, transform: "none", opacity: 0, color: red },
          ],
          { duration: total, fill: "both" },
        ),
      );
    } else {
      const total = at + travel;
      add(
        el.animate(
          [
            { offset: 0, transform: start, opacity: 0 },
            { offset: t.appear / total, transform: start, opacity: 1 },
            { offset: at / total, transform: start, opacity: 1, easing: travelEase },
            { offset: 1, transform: "none", opacity: 1 },
          ],
          { duration: total, fill: "both" },
        ),
      );
    }
    // The rest of that word recedes as its initial lifts out of it.
    add(
      rests[i].animate(
        [
          { opacity: 1, transform: "none", filter: "blur(0)" },
          { opacity: 0, transform: "translateY(0.12em) scale(0.97)", filter: "blur(3px)" },
        ],
        { delay: at - 40, duration: t.recede, easing: "cubic-bezier(0.4, 0, 0.6, 1)", fill: "both" },
      ),
    );
  });
}
