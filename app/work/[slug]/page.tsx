import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactLinks from "@/components/ContactLinks";
import MediaBlock from "@/components/MediaBlock";
import { getProject, publishedProjects } from "@/content/projects";

type Params = { slug: string };

export function generateStaticParams() {
  return publishedProjects.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { cover } = project;
  const tall = cover.height > cover.width;
  const next = publishedProjects[(publishedProjects.indexOf(project) + 1) % publishedProjects.length];
  const facts = [
    ...(project.credits ?? []),
    ...(project.tools ? [{ label: "Tools", value: project.tools.join(", ") }] : []),
    ...(project.year ? [{ label: "Year", value: project.year }] : []),
  ];

  return (
    <article className="project">
      {/* The title and what Omar did, then the opening frame: all of it on the first screen, on a phone too. */}
      <header className={`project-top ${tall ? "is-tall" : "is-wide"}`}>
        <Link href="/#work" className="back-link">
          All work
        </Link>
        <h1 className="project-title">{project.title}</h1>
        <p className="project-role">
          <span>Role</span> {project.role}
        </p>
        <figure className="project-cover">
          <Image src={cover.src} width={cover.width} height={cover.height} alt={cover.alt} sizes={tall ? "(max-width: 767px) 100vw, 40vw" : "100vw"} preload />
        </figure>
        <p className="project-summary">{project.summary}</p>
        <dl className="project-facts">
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
          {project.behance && (
            <div>
              <dt>Also on</dt>
              <dd>
                <a href={project.behance} target="_blank" rel="noopener noreferrer">
                  Behance<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </div>
          )}
        </dl>
      </header>

      <div className="sequence">
        {project.sequence.map((row, i) => (
          <div key={i} className={`seq-row${row[0].height > row[0].width ? " is-tall" : ""}`} data-items={row.length}>
            {row.map((m) => (
              <MediaBlock key={m.src} item={m} sizes={`(max-width: 767px) 100vw, ${Math.round(100 / row.length)}vw`} />
            ))}
          </div>
        ))}
      </div>

      <section className="project-contact" aria-labelledby="project-contact-heading">
        <h2 id="project-contact-heading" className="section-heading">
          Contact
        </h2>
        <ContactLinks />
      </section>

      {next !== project && (
        <Link href={`/work/${next.slug}`} className="next-link" aria-labelledby="next-label next-title">
          <span className="next-text">
            <span id="next-label">Next project</span>
            <strong id="next-title">{next.title}</strong>
          </span>
          <span className={`next-image${next.cover.height > next.cover.width ? " is-tall" : ""}`}>
            <Image src={next.cover.src} width={next.cover.width} height={next.cover.height} alt="" sizes="(max-width: 767px) 100vw, 34vw" />
          </span>
        </Link>
      )}
    </article>
  );
}
