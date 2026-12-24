import type { ReactNode } from "react";
import { ArrowRight, Menu } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";

type InfoPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
};

export default function InfoPage({ eyebrow, title, intro, children }: InfoPageProps) {
  return (
    <main className="info-page">
      <header className="nav info-nav">
        <a className="logo-link" href="/" aria-label="AvyaNova home"><img src="/logo.webp" alt="AvyaNova — Ideas to Impact" /></a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="/#services">Services</a><a href="/#work">Our Work</a><a href="/#contact">Contact</a>
          <a className="pill" href="/?inquiry=project">Start a Project <ArrowRight size={17} /></a>
        </nav>
        <details className="info-mobile-menu"><summary aria-label="Open navigation"><Menu size={22} /></summary><nav aria-label="Mobile navigation"><a href="/#services">Services</a><a href="/#work">Our Work</a><a href="/#contact">Contact</a><a className="pill" href="/?inquiry=project">Start a Project</a></nav></details>
      </header>
      <div className="info-hero">
        <div className="info-container">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="info-intro">{intro}</p>
        </div>
      </div>
      <article className="info-container info-content">{children}</article>
      <SiteFooter />
    </main>
  );
}
