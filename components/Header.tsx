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
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.5) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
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
