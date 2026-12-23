"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Mark from "./Mark";

const NAV = [
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export default function Header() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState<string | null>(onHome ? null : "work");

  useEffect(() => {
    if (!onHome) {
      setActive(pathname.startsWith("/work") ? "work" : null);
      return;
    }
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    // The section that has reached the middle of the screen; at the foot of the page, the last one.
    const mark = () => {
      const line = window.innerHeight * 0.45;
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const reached = atEnd ? sections : sections.filter((s) => s.getBoundingClientRect().top <= line);
      setActive(reached.at(-1)?.id ?? null);
    };
    mark();
    window.addEventListener("scroll", mark, { passive: true });
    window.addEventListener("resize", mark);
    return () => {
      window.removeEventListener("scroll", mark);
      window.removeEventListener("resize", mark);
    };
  }, [onHome, pathname]);

  return (
    <header className="site-header">
      <Link href="/" className="wordmark" aria-label="Omar Mostafa — home">
        <Mark />
      </Link>
      <nav aria-label="Primary">
        <ul>
          {NAV.map((n) => (
            <li key={n.id}>
              <Link
                href={`/#${n.id}`}
                aria-current={active === n.id ? (onHome ? "location" : "page") : undefined}
                className={active === n.id ? "is-active" : undefined}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
