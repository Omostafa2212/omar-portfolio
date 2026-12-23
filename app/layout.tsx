import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import { site } from "@/content/site";
import Header from "@/components/Header";
import { asset } from "@/lib/asset";
import "./globals.css";

const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display" });
const text = Inter({ subsets: ["latin"], variable: "--font-text" });

const fullName = `${site.firstName} ${site.lastName}`;

// Set by the public build (scripts/build-pages.mjs). A local build stays out of search engines.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const isPublic = process.env.NEXT_PUBLIC_SITE_PUBLIC === "1";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: `${fullName} — ${site.title}`, template: `%s — ${fullName}` },
  description: site.bio,
  robots: isPublic ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: fullName,
    title: `${fullName} — ${site.title}`,
    description: site.bio,
    images: [{ url: asset("/media/share.jpg"), width: 1200, height: 675, alt: "Concrete: the atrium under its oval skylight" }],
  },
};

export const viewport: Viewport = { themeColor: "#121110" };

/**
 * Decides, before first paint, how the opening runs (see components/Opening.tsx):
 *  play   – the full opening (first visit in this tab, desktop, motion allowed)
 *  short  – a shorter, simpler version (mobile)
 *  static – no motion (prefers-reduced-motion)
 *  done   – already seen in this tab, e.g. back from a project
 * If the page never becomes ready (script error, slow load), it falls back to done.
 */
const introScript = `(function(){try{var d=document.documentElement;var s=sessionStorage.getItem('om-intro');
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;var sm=matchMedia('(max-width: 767px)').matches;
d.dataset.intro=s?'done':rm?'static':sm?'short':'play';sessionStorage.setItem('om-intro','1');
setTimeout(function(){if(!d.dataset.ready)d.dataset.intro='done'},2600);}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-scroll-behavior: links within a page glide, a new page simply opens at its top.
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <footer className="site-footer">
          <span>
            © {new Date().getFullYear()} {fullName}
          </span>
          <span>{site.city}</span>
        </footer>
      </body>
    </html>
  );
}
