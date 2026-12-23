"use client";

import { Search, BriefcaseBusiness } from "lucide-react";
import { useMemo, useState } from "react";

type Opening = { title: string; team: string; location: string; type: string; summary: string };

// Add approved, currently open roles here when hiring begins.
const openings: Opening[] = [];
const teams = ["All teams", "Engineering", "Cloud & DevOps", "AI & Automation", "Consulting"];

export default function CareersBoard() {
  const [query, setQuery] = useState("");
  const [team, setTeam] = useState("All teams");
  const visibleOpenings = useMemo(() => openings.filter((opening) => {
    const matchesTeam = team === "All teams" || opening.team === team;
    const searchable = `${opening.title} ${opening.team} ${opening.location} ${opening.summary}`.toLowerCase();
    return matchesTeam && searchable.includes(query.trim().toLowerCase());
  }), [query, team]);

  return (
    <section className="career-board" aria-labelledby="career-openings-title">
      <div className="career-board-heading"><div><p className="eyebrow">Join the team</p><h2 id="career-openings-title">Open positions</h2></div><span className="career-count">{visibleOpenings.length} roles</span></div>
      <div className="career-controls">
        <label className="career-search"><Search size={18} aria-hidden="true" /><span className="sr-only">Search jobs</span><input type="search" placeholder="Search roles or skills" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
        <label className="career-team"><span className="sr-only">Filter by team</span><select value={team} onChange={(event) => setTeam(event.target.value)}>{teams.map((option) => <option key={option}>{option}</option>)}</select></label>
      </div>
      {visibleOpenings.length > 0 ? <div className="career-list">{visibleOpenings.map((opening) => <article className="career-opening" key={opening.title}><div><p>{opening.team} · {opening.location} · {opening.type}</p><h3>{opening.title}</h3><span>{opening.summary}</span></div><a href={`mailto:hello@avyanova.com?subject=${encodeURIComponent(`Application: ${opening.title}`)}`}>View role <span aria-hidden="true">↗</span></a></article>)}</div> : <div className="career-empty" role="status"><span className="career-empty-icon"><BriefcaseBusiness size={23} /></span><h3>{query || team !== "All teams" ? "No matching roles" : "No open positions right now"}</h3><p>{query || team !== "All teams" ? "Try another search or choose All teams to see every available role." : "We do not have an active job posting at the moment. Check back later for future opportunities."}</p><a href="mailto:hello@avyanova.com?subject=Future%20career%20interest">Share your interest for future roles <span aria-hidden="true">↗</span></a></div>}
    </section>
  );
}
