"use client";

import "./HowWeWork.css";
import { useState, type ReactNode } from "react";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  Check,
  CircleAlert,
  Clock3,
  Code2,
  Database,
  GitPullRequest,
  KeyRound,
  Laptop,
  Network,
  Rocket,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

type ArtifactKind = "audit" | "architecture" | "delivery" | "health";

type WorkStage = {
  code: string;
  label: string;
  title: string;
  period: string;
  summary: string;
  outputs: string[];
  artifact: ArtifactKind;
  icon: LucideIcon;
};

const stages: WorkStage[] = [
  {
    code: "01",
    label: "DISCOVER",
    title: "Scope & Technical Audit",
    period: "Week 1",
    summary:
      "Interview stakeholders and review the repository, APIs, and infrastructure. Surface bottlenecks, dependencies, and compliance needs before production code begins.",
    outputs: [
      "Signed-off scope and exclusions",
      "Technical risk and dependency log",
      "Target KPIs and acceptance criteria",
    ],
    artifact: "audit",
    icon: CircleAlert,
  },
  {
    code: "02",
    label: "ARCHITECT",
    title: "Design & Sprint Plan",
    period: "Week 2",
    summary:
      "Map data flows and user journeys, make build-versus-buy decisions, define API contracts, and sequence prioritized milestones.",
    outputs: [
      "System architecture diagram and ADRs",
      "API contracts and data schema",
      "Prioritized sprint roadmap",
    ],
    artifact: "architecture",
    icon: Network,
  },
  {
    code: "03",
    label: "BUILD",
    title: "Iterative Delivery & QA",
    period: "1–2 week sprints",
    summary:
      "Ship short iterations to a live staging URL with reviewed pull requests, automated CI checks, and stakeholder demos each sprint.",
    outputs: [
      "Version-controlled code and PR reviews",
      "Automated test suite and CI checks",
      "Live staging demos every sprint",
    ],
    artifact: "delivery",
    icon: Code2,
  },
  {
    code: "04",
    label: "SHIP & SUPPORT",
    title: "Production Release & Handoff",
    period: "Go-live + ongoing",
    summary:
      "Plan CI/CD, monitoring, alerts, and rollback steps. Hand off runbooks and a prioritized backlog for ongoing support and improvement.",
    outputs: [
      "Release and rollback plan",
      "CI/CD pipelines and operations runbooks",
      "Monitoring alerts and next-step backlog",
    ],
    artifact: "health",
    icon: Rocket,
  },
];

function StatusPill({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "risk" | "healthy" }) {
  return <span className={`how-status how-status-${tone}`}>{children}</span>;
}

function ArtifactPreview({ kind }: { kind: ArtifactKind }) {
  return (
    <div className="how-artifact">
      <div className="how-artifact-heading">
        <div>
          <span className="how-artifact-kicker">Artifact preview</span>
          <h3>{kind === "audit" ? "Audit Snapshot" : kind === "architecture" ? "System Flow" : kind === "delivery" ? "Delivery Pipeline" : "Production Health"}</h3>
        </div>
        <StatusPill>Illustrative</StatusPill>
      </div>

      {kind === "audit" && (
        <div className="how-audit-list">
          <div><span><ShieldCheck size={17}/> Auth &amp; SSO Integration</span><StatusPill tone="risk">Medium Risk</StatusPill></div>
          <div><span><Database size={17}/> Legacy DB Migration</span><StatusPill tone="risk">Needs Plan</StatusPill></div>
          <div><span><Activity size={17}/> Core API Latency</span><StatusPill tone="healthy">Healthy &lt;120ms</StatusPill></div>
        </div>
      )}

      {kind === "architecture" && (
        <div className="how-flow" aria-label="Web and mobile connect through an API gateway to the primary database and authentication services">
          <div className="how-flow-client"><Laptop size={19}/><span>Web / Mobile</span></div>
          <ArrowRight className="how-flow-arrow" size={19}/>
          <div className="how-flow-gateway"><Network size={19}/><span>API Gateway</span></div>
          <ArrowDown className="how-flow-down" size={18}/>
          <div className="how-flow-backends"><span><Database size={17}/> Primary DB</span><span><KeyRound size={17}/> Auth &amp; Secrets</span></div>
        </div>
      )}

      {kind === "delivery" && (
        <div className="how-delivery">
          <div className="how-pr-merged"><GitPullRequest size={19}/><span><strong>PR #42</strong><small>Merged to main</small></span><StatusPill tone="healthy">Merged</StatusPill></div>
          <div className="how-checks"><StatusPill tone="healthy"><Check size={13}/> Lint</StatusPill><StatusPill tone="healthy"><Check size={13}/> Tests</StatusPill><StatusPill tone="healthy"><Check size={13}/> Staging Live</StatusPill></div>
        </div>
      )}

      {kind === "health" && (
        <div className="how-health">
          <div className="how-health-metric"><Activity size={20}/><span>Uptime</span><strong>99.98%</strong></div>
          <div className="how-health-metric"><Clock3 size={20}/><span>Rollback Ready</span><strong>&lt; 2 min</strong></div>
          <p>Example dashboard values for illustration.</p>
        </div>
      )}
    </div>
  );
}

export default function HowWeWork() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = stages[activeIndex];
  const ActiveIcon = activeStage.icon;

  return (
    <section id="work" className="content-section soft how-work-section px-4 sm:px-6 lg:px-0">
      <div className="container">
        <p className="eyebrow">How we work</p>
        <div className="process-heading">
          <h2>From first audit to production handoff.</h2>
          <p>A clear sequence of decisions, deliverables, and review points for your team.</p>
        </div>

        <div className="how-pipeline grid grid-cols-4 gap-2" role="tablist" aria-label="How we work stages">
          {stages.map((stage, index) => {
            const Icon = stage.icon;
            const selected = activeIndex === index;
            return (
              <button
                key={stage.code}
                id={`how-stage-tab-${stage.code}`}
                className={`how-stage-node${selected ? " is-active" : ""}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="how-stage-panel"
                onClick={() => setActiveIndex(index)}
              >
                <span className="how-stage-marker"><Icon size={19}/></span>
                <span className="how-stage-label">{stage.code} / {stage.label}</span>
                <span className="how-stage-period">{stage.period}</span>
              </button>
            );
          })}
        </div>

        <div id="how-stage-panel" className="how-work-panel grid gap-6 lg:grid-cols-2" role="tabpanel" aria-labelledby={`how-stage-tab-${activeStage.code}`}>
          <div className="how-stage-detail rounded-2xl bg-white p-6 shadow-sm">
            <div className="how-stage-titleline"><span className="how-stage-active-icon"><ActiveIcon size={20}/></span><span>{activeStage.code} / {activeStage.label}</span></div>
            <h3>{activeStage.title}</h3>
            <span className="how-stage-timing">{activeStage.period}</span>
            <p>{activeStage.summary}</p>
            <h4>What you receive</h4>
            <ul className="how-output-list mt-5 grid gap-3">
              {activeStage.outputs.map((output) => <li key={output}><Check size={16}/><span>{output}</span></li>)}
            </ul>
          </div>
          <div className="how-artifact-side flex flex-col gap-4">
            <ArtifactPreview kind={activeStage.artifact}/>
            {activeIndex < stages.length - 1 ? (
              <button className="how-next-button" type="button" onClick={() => setActiveIndex((index) => Math.min(index + 1, stages.length - 1))}>
                Next: {stages[activeIndex + 1].label} <ArrowRight size={17}/>
              </button>
            ) : (
              <a className="how-next-button" href="#contact">Start Phase 01 <ArrowRight size={17}/></a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
