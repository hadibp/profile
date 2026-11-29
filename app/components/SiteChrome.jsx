import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/constants";

export default function SiteChrome({ children }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header shell">
        <Link className="wordmark" href="/"><span className="monogram" aria-hidden="true">AH.</span> <span>Abdul Hadi</span></Link>
        <nav aria-label="Main navigation">
          <Link href="/#work">Work</Link>
          <Link href="/about">About</Link>
          <Link href="/#contact">Contact <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </nav>
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer id="contact">
        <div className="shell footer-inner">
          <div>
            <h2>Let’s talk.</h2>
            <a className="text-link email-link" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          <nav aria-label="Social links">
            <a className="text-link" href={profile.github}>GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
            <a className="text-link" href={profile.linkedin}>LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
          </nav>
        </div>
      </footer>
    </>
  );
}
