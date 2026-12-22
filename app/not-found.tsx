import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section" style={{ paddingTop: "10rem", minHeight: "70svh" }}>
      <h1 className="section-heading">Page not found</h1>
      <Link href="/#work" className="back-link">
        Back to work
      </Link>
    </section>
  );
}
