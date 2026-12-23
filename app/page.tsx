import Image from "next/image";
import ContactLinks from "@/components/ContactLinks";
import Opening from "@/components/Opening";
import Skills from "@/components/Skills";
import WorkCard from "@/components/WorkCard";
import { publishedProjects } from "@/content/projects";
import { site } from "@/content/site";

export default function Home() {
  return (
    <>
      <Opening />

      <section id="work" className="section work" aria-labelledby="work-heading">
        <h2 id="work-heading" className="section-heading">
          Selected Work
        </h2>
        <ul className="work-list">
          {publishedProjects.map((p, i) => (
            <WorkCard key={p.slug} project={p} first={i === 0} />
          ))}
        </ul>
      </section>

      <Skills />

      <section id="about" className="section about" aria-labelledby="about-heading">
        <h2 id="about-heading" className="section-heading">
          About
        </h2>
        <div className="about-body">
          <Image
            className="about-portrait"
            src={site.portrait.src}
            width={site.portrait.width}
            height={site.portrait.height}
            alt={site.portrait.alt}
            sizes="30vw"
          />
          <p className="about-text">{site.bio}</p>
        </div>
      </section>

      <section id="contact" className="section contact" aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="section-heading">
          Contact
        </h2>
        <ContactLinks />
      </section>
    </>
  );
}
