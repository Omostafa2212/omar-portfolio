import { site } from "@/content/site";

/** Instagram, Behance, LinkedIn: one row each, the whole row is the link. Home and every project page. */
export default function ContactLinks() {
  return (
    <ul className="contact-links">
      {site.links.map((l) => (
        <li key={l.href}>
          <a href={l.href} target="_blank" rel="noopener noreferrer">
            <span className="contact-name">{l.label}</span>
            <span className="contact-handle">{l.handle}</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
