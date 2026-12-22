import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import MediaBlock from "@/components/MediaBlock";
import { getProject, publishedProjects, type Media } from "@/content/projects";

type Params = { slug: string };

export function generateStaticParams() {
  return publishedProjects.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.summary } : {};
}

const isTall = (m?: Media) => !!m && m.height > m.width;
const isTallImage = (m?: Media) => isTall(m) && m!.type === "image";

/**
 * The first frame always stands alone. After it, consecutive tall images
 * sit side by side; wide frames and film run full width.
 */
function arrange(seq: Media[]) {
  const rows: Media[][] = [];
  let i = 0;
  while (i < seq.length) {
    if (i > 0 && isTallImage(seq[i]) && isTallImage(seq[i + 1])) {
      rows.push([seq[i], seq[i + 1]]);
      i += 2;
    } else {
      rows.push([seq[i]]);
      i += 1;
    }
  }
  return rows;
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = publishedProjects.findIndex((p) => p.slug === slug);
  const next = publishedProjects[(idx + 1) % publishedProjects.length];
  const rows = arrange(project.sequence);
  const behance = project.sources?.find((s) => s.includes("behance.net"));

  return (
    <article className="project">
      <header className="project-head">
        <Link href="/#work" className="back-link">
          All work
        </Link>
        <h1 className="project-title">{project.title}</h1>
        <div className="project-intro">
          <p className="project-summary">{project.summary}</p>
          <dl className="project-facts">
            {project.category && (
              <div>
                <dt>Category</dt>
                <dd>{project.category}</dd>
              </div>
            )}
            {project.role && (
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
            )}
            {project.tools && (
              <div>
                <dt>Tools</dt>
                <dd>{project.tools.join(", ")}</dd>
              </div>
            )}
            {project.year && (
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
            )}
            {project.credits?.map((c) => (
              <div key={c.label}>
                <dt>{c.label}</dt>
                <dd>{c.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="sequence">
        {rows.map((row, i) => {
          const single = row.length === 1;
          const tall = single && isTall(row[0]);
          return (
            <div key={i} className={`seq-row ${single ? (tall ? "is-tall" : "is-full") : "is-pair"}`}>
              {row.map((m, j) => (
                <MediaBlock
                  key={j}
                  item={m}
                  priority={i === 0}
                  sizes={single ? (tall ? "(max-width: 767px) 100vw, 56vw" : "100vw") : "(max-width: 767px) 100vw, 50vw"}
                />
              ))}
            </div>
          );
        })}
      </div>

      <footer className="project-foot">
        {behance && (
          <a href={behance} target="_blank" rel="noopener noreferrer" className="small-link">
            Also on Behance<span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        {next && next.slug !== project.slug && (
          <Link href={`/work/${next.slug}`} className="next-link">
            <span>Next project</span>
            <strong>{next.title}</strong>
          </Link>
        )}
      </footer>
    </article>
  );
}
