import Image from "next/image";
import Opening from "@/components/Opening";
import WorkCard from "@/components/WorkCard";
import Skills from "@/components/Skills";
import { publishedProjects } from "@/content/projects";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";

export default function Home() {
  return (
    <>
      <Opening />

      <section id="work" className="section work" aria-labelledby="work-heading">
        <h2 id="work-heading" className="section-heading">
          Selected Work
        </h2>
        <ul className="work-grid">
          {publishedProjects.map((p, i) => (
            <WorkCard key={p.slug} project={p} index={i} />
          ))}
        </ul>
      </section>

      <Skills />

      <section id="about" className="section about" aria-labelledby="about-heading">
        <h2 id="about-heading" className="section-heading">
          About
        </h2>
        <div className="about-body">
          {site.portrait && (
            <Image
              className="about-portrait"
              src={asset(site.portrait.src)}
              width={site.portrait.width}
              height={site.portrait.height}
              alt={site.portrait.alt}
              sizes="(max-width: 767px) 100vw, 30vw"
            />
          )}
          <p className="about-text">{site.bio}</p>
        </div>
      </section>

      <section id="contact" className="section contact" aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="section-heading">
          Contact
        </h2>
        <ul className="contact-links">
          {site.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              {l.handle && <span className="contact-handle">{l.handle}</span>}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
