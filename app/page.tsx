"use client";

import { ArrowRight, Bot, Cloud, Code2, Menu, Play, Search, Smartphone, Users, X } from "lucide-react";
import { useState } from "react";

const services = [
  [Code2, "Custom Software Development", "Tailored solutions for your unique goals."],
  [Smartphone, "Web & Mobile Applications", "Engaging digital experiences that drive growth."],
  [Cloud, "Cloud & DevOps", "Scalable, secure, high-performing infrastructure."],
  [Bot, "AI & Automation", "Turn technology into a competitive advantage."],
  [Users, "IT Consulting", "Strategic guidance to modernize and grow."],
] as const;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);

  return (
    <main>
      <section className="hero-shell">
        <div className="hero-photo" aria-hidden="true" />
        <div className="hero-wash" aria-hidden="true" />

        <header className="container nav">
          <a className="logo-link" href="#top" aria-label="AvyaNova home">
            <img src="/avyanova-logo.png" alt="AvyaNova — Ideas to Impact" />
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <a href="#services">Services</a><a href="#industries">Industries</a><a href="#work">Our Work</a>
            <a href="#about">About</a><a href="#insights">Insights</a><a href="#contact">Contact</a>
            <button className="icon-button" aria-label="Search"><Search size={21}/></button>
            <a className="pill" href="#start">Start a Project <ArrowRight size={17}/></a>
          </nav>
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        </header>
        {menuOpen && <nav className="mobile-panel"><a href="#services">Services</a><a href="#industries">Industries</a><a href="#work">Our Work</a><a href="#about">About</a><a href="#contact">Contact</a><a className="pill" href="#start">Start a Project</a></nav>}

        <div id="top" className="container hero-content">
          <div className="hero-copy">
            <p className="eyebrow">Strategy meets technology</p>
            <h1><span>Ideas to</span><strong>Impact.</strong></h1>
            <p className="hero-lead">AvyaNova partners with forward-thinking organizations to design, build, and scale digital solutions that create real business impact.</p>
            <div className="hero-actions">
              <a className="pill large" href="#start">Start a Project <ArrowRight size={18}/></a>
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

        <div id="services" className="container service-row">
          {services.map(([Icon, title, description]) => <a className="service-card" href="#start" key={title}>
            <Icon className="service-icon" size={38}/><div><h3>{title}</h3><p>{description}</p></div><ArrowRight className="card-arrow" size={18}/>
          </a>)}
        </div>
      </section>

      <section className="values"><div className="container value-line"><span>People</span><i/> <span>Technology</span><i/> <span>Purpose</span><i/> <span>Progress</span><em>From bold ideas to real impact</em></div></section>

      <section id="industries" className="content-section container"><p className="eyebrow">What we solve</p><div className="split"><h2>Engineering that turns business ambition into dependable software.</h2><p>From modern web platforms and cloud modernization to AI-enabled workflows, AvyaNova combines product thinking with disciplined engineering. The public site stays focused on outcomes; the client portal and Spring Boot API will handle project intake, proposals, delivery, and collaboration.</p></div></section>

      <section id="work" className="content-section soft"><div className="container"><p className="eyebrow">How we work</p><div className="process"><article><b>01</b><h3>Discover</h3><p>Align on goals, users, constraints, scope and measurable outcomes.</p></article><article><b>02</b><h3>Design & Build</h3><p>Move from architecture to working software in transparent increments.</p></article><article><b>03</b><h3>Launch & Scale</h3><p>Deploy, observe, secure and improve the product as adoption grows.</p></article></div></div></section>

      <section id="about" className="content-section container"><p className="eyebrow">AvyaNova</p><div className="split"><h2>A focused technology partner for meaningful digital work.</h2><p>Our visual identity pairs royal navy with nova orange: stability and engineering discipline balanced with energy, movement and new ideas. The mountain and star reinforce progress, ambition and the Nova identity.</p></div></section>

      <section id="start" className="container cta"><div><p className="eyebrow light">Have a project in mind?</p><h2>Let’s turn the idea into impact.</h2><p>Share the problem, timeline and goals. The next application phase adds the structured project intake and proposal workflow backed by Spring Boot.</p></div><a className="pill inverse" href="mailto:hello@avyanova.com">Start a Project <ArrowRight size={18}/></a></section>

      <footer id="contact" className="footer container"><img src="/avyanova-logo.png" alt="AvyaNova"/><div><strong>Ideas to Impact.</strong><span>Software Engineering · Cloud · AI · IT Consulting</span></div><small>© 2026 AvyaNova LLC</small></footer>

      {storyOpen && <div className="modal" role="dialog" aria-modal="true" aria-label="AvyaNova story"><button onClick={() => setStoryOpen(false)} aria-label="Close"><X/></button><div><p className="eyebrow">Our story</p><h2>From bold ideas to real impact.</h2><p>This preview reserves the story experience for a future brand video. The production page can embed a hosted video without changing the hero layout.</p></div></div>}
    </main>
  );
}
