"use client";

import { ArrowRight, Bot, Cloud, Code2, Menu, Play, Smartphone, Users, X, HeartPulse, ChartNoAxesColumnIncreasing, Cpu, Zap, ShoppingCart, Landmark } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import SiteFooter from "@/components/SiteFooter";
import TechnologyStack from "@/components/TechnologyStack";
import InquiryDialog from "@/components/InquiryDialog";

const services = [
  [Code2, "Custom Software Development", "Tailored solutions for your unique goals."],
  [Smartphone, "Web & Mobile Applications", "Engaging digital experiences that drive growth."],
  [Cloud, "Cloud & DevOps", "Scalable, secure, high-performing infrastructure."],
  [Bot, "AI & Automation", "Turn technology into a competitive advantage."],
  [Users, "IT Consulting", "Strategic guidance to modernize and grow."],
] as const;

const industries = [
  [HeartPulse, "Healthcare", "/industry-healthcare.png"],
  [ChartNoAxesColumnIncreasing, "Financial Services", "/industry-finance.png"],
  [Cpu, "Technology", "/industry-technology.png"],
  [Zap, "Energy & Utilities", "/industry-energy.png"],
  [ShoppingCart, "Retail & Consumer", "/industry-retail.png"],
  [Landmark, "Public Sector", "/industry-public.png"],
] as const;

type SeasonalEffect = "winter" | "winter-holiday" | "spring" | "summer" | "autumn" | "halloween" | "new-year" | "july-fourth";

function getSeasonalEffect(date: Date): SeasonalEffect {
  const month = date.getMonth();
  const day = date.getDate();
  if (month === 11 && day >= 15) return "winter-holiday";
  if (month === 0 && day <= 2) return "new-year";
  if (month === 9 && day >= 20) return "halloween";
  if (month === 6 && day >= 1 && day <= 5) return "july-fourth";
  if (month === 11 || month <= 1) return "winter";
  if (month >= 2 && month <= 4) return "spring";
  if (month >= 5 && month <= 7) return "summer";
  return "autumn";
}

const seasonalParticles = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  left: (index * 47 + 9) % 100,
  delay: (index % 11) * -0.83,
  duration: 9 + (index % 7) * 1.4,
  size: 4 + (index % 4) * 2,
}));

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryKind, setInquiryKind] = useState<"contact" | "project">("project");
  const [activeSection, setActiveSection] = useState("top");
  const [seasonalEffect, setSeasonalEffect] = useState<SeasonalEffect | null>(null);
  const pendingNavSection = useRef<string | null>(null);
  const selectNavSection = (section: string) => {
    pendingNavSection.current = section;
    setActiveSection(section);
  };
  const currentNavSection = activeSection === "industries" ? "services" : activeSection === "about" ? "work" : activeSection;

  useEffect(() => {
    setSeasonalEffect(getSeasonalEffect(new Date()));
  }, []);

  useEffect(() => {
    const sectionLinks = [
      ["top", "top"], ["services", "services"], ["industries", "services"],
      ["work", "work"], ["about", "work"], ["contact", "contact"],
    ] as const;
    let frame = 0;
    const updateActiveSection = () => {
      const atPageBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8;
      const pending = pendingNavSection.current;
      if (pending) {
        const target = document.getElementById(pending);
        const reachedTarget = pending === "contact"
          ? atPageBottom
          : target !== null && Math.abs(target.getBoundingClientRect().top - 74) <= 24;
        if (!reachedTarget) {
          setActiveSection(pending);
          frame = 0;
          return;
        }
        pendingNavSection.current = null;
      }
      let current = atPageBottom ? "contact" : "top";
      if (!atPageBottom) {
        const activationLine = window.scrollY + 110;
        for (const [id, navSection] of sectionLinks) {
          const element = document.getElementById(id);
          if (element && element.getBoundingClientRect().top + window.scrollY <= activationLine) current = navSection;
        }
      }
      setActiveSection(current);
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection);
    };
    const onScrollEnd = () => {
      pendingNavSection.current = null;
      updateActiveSection();
    };
    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("scrollend", onScrollEnd);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const requestedInquiry = new URLSearchParams(window.location.search).get("inquiry");
    if (requestedInquiry === "contact" || requestedInquiry === "project") {
      setInquiryKind(requestedInquiry);
      setInquiryOpen(true);
      window.history.replaceState(null, "", window.location.pathname + window.location.hash);
    }
  }, []);

  return (
    <main>
      <section className="hero-shell">
        <div className="hero-photo" aria-hidden="true" />
        <div className="hero-wash" aria-hidden="true" />
        {seasonalEffect && <div className={`seasonal-overlay season-${seasonalEffect}`} aria-hidden="true">
          {seasonalParticles.map((particle) => <span className="seasonal-particle" key={particle.id} style={{ left: `${particle.left}%`, animationDelay: `${particle.delay}s`, animationDuration: `${particle.duration}s`, width: `${particle.size}px`, height: `${particle.size}px` }} />)}
          {(seasonalEffect === "winter-holiday" || seasonalEffect === "new-year" || seasonalEffect === "halloween" || seasonalEffect === "july-fourth") && seasonalParticles.slice(0, 10).map((particle) => <span className="seasonal-glow" key={`glow-${particle.id}`} style={{ left: `${particle.left}%`, top: `${12 + (particle.id * 29) % 66}%`, animationDelay: `${(particle.id % 5) * -0.7}s` }} />)}
        </div>}

        <header className="container nav">
          <a className="logo-link" href="#top" onClick={() => selectNavSection("top")} aria-label="AvyaNova home">
            <img src="/logo.webp" alt="AvyaNova — Ideas to Impact" />
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <a className={currentNavSection === "services" ? "active" : ""} href="#services" onClick={() => selectNavSection("services")}>Services</a><a className={currentNavSection === "work" ? "active" : ""} href="#work" onClick={() => selectNavSection("work")}>Our Work</a>
            <a className={currentNavSection === "contact" ? "active" : ""} href="#contact" onClick={() => selectNavSection("contact")}>Contact</a>
            <button className="pill" onClick={() => { setInquiryKind("project"); setInquiryOpen(true); }}>Start a Project <ArrowRight size={17}/></button>
          </nav>
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        </header>
        {menuOpen && <nav className="mobile-panel open"><a className={currentNavSection === "services" ? "active" : ""} href="#services" onClick={() => selectNavSection("services")}>Services</a><a className={currentNavSection === "work" ? "active" : ""} href="#work" onClick={() => selectNavSection("work")}>Our Work</a><a className={currentNavSection === "contact" ? "active" : ""} href="#contact" onClick={() => selectNavSection("contact")}>Contact</a><button className="pill" onClick={() => { setMenuOpen(false); setInquiryKind("project"); setInquiryOpen(true); }}>Start a Project</button></nav>}

        <div id="top" className="container hero-content">
          <div className="hero-copy">
            <p className="eyebrow">Strategy meets technology</p>
            <h1><span>Ideas to</span><strong>Impact.</strong></h1>
            <p className="hero-lead">AvyaNova partners with forward-thinking organizations to design, build, and scale digital solutions that create real business impact.</p>
            <div className="hero-actions">
              <button className="pill large" onClick={() => { setInquiryKind("project"); setInquiryOpen(true); }}>Start a Project <ArrowRight size={18}/></button>
              <button className="story-button" onClick={() => setStoryOpen(true)}><span className="play"><Play size={18} fill="currentColor"/></span> Watch Our Story</button>
            </div>
          </div>

          <div className="hero-side">
            <div className="script">A More Innovative<br/><span>Tomorrow</span><i/></div>
            <div className="metrics">
              <div><strong>100+</strong><span>Projects Delivered</span></div>
              <div><strong>50+</strong><span>Happy Clients</span></div>
              <div><strong>5 <b>★</b></strong><span>Client Satisfaction</span></div>
            </div>
          </div>
        </div>

      </section>

      <section id="services" className="service-section"><div className="container service-row">
          {services.map(([Icon, title, description]) => <a className="service-card" href="/?inquiry=project" key={title}>
            <Icon className="service-icon" size={38}/><div><h3>{title}</h3><p>{description}</p></div><ArrowRight className="card-arrow" size={18}/>
          </a>)}
      </div></section>

      <section className="values"><div className="container value-line"><span>People</span><i/> <span>Technology</span><i/> <span>Purpose</span><i/> <span>Progress</span><em>From bold ideas to real impact</em></div></section>

      <section id="industries" className="industries-section"><div className="container industries-layout"><div className="industries-intro"><p className="eyebrow">Industries we serve</p><h2>Solving Real Challenges Across Industries</h2><p>We bring deep domain knowledge and technology expertise to help organizations in every industry innovate, transform, and achieve measurable results.</p><a className="pill" href="#work">Explore Industries <ArrowRight size={17}/></a></div><div className="industry-grid">{industries.map(([Icon, name, photo]) => <a className="industry-card" href="/?inquiry=project" key={name}><img src={photo} alt=""/><span className="industry-icon"><Icon size={20}/></span><span className="industry-name">{name}</span><ArrowRight className="industry-arrow" size={15}/></a>)}</div></div></section>

      {/* Future section swap: HowWeWork remains in components/HowWeWork.tsx for when this section is ready to return. */}
      <TechnologyStack />

      <section id="about" className="content-section container"><p className="eyebrow">AvyaNova</p><div className="split"><h2>A focused technology partner for meaningful digital work.</h2><p>Our visual identity pairs royal navy with nova orange: stability and engineering discipline balanced with energy, movement and new ideas. The mountain and star reinforce progress, ambition and the Nova identity.</p></div></section>

      <section id="start" className="cta-band"><div className="container cta-inner"><div><p className="eyebrow light">Have a project in mind?</p><h2>Let’s turn the idea into impact.</h2></div><button className="pill inverse" onClick={() => { setInquiryKind("contact"); setInquiryOpen(true); }}>Contact <ArrowRight size={18}/></button></div></section>

      <SiteFooter />

      {storyOpen && <div className="modal" role="dialog" aria-modal="true" aria-label="AvyaNova story"><button onClick={() => setStoryOpen(false)} aria-label="Close"><X/></button><div><p className="eyebrow">Our story</p><h2>From bold ideas to real impact.</h2><p>This preview reserves the story experience for a future brand video. The production page can embed a hosted video without changing the hero layout.</p></div></div>}
      <InquiryDialog open={inquiryOpen} kind={inquiryKind} onClose={() => setInquiryOpen(false)} />
    </main>
  );
}
