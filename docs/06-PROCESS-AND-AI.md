# 06 — Delivery Process and Future AI Integration

## Delivery process

This is the proposed consulting playbook documented for future reuse. The interactive version is currently retained in `components/HowWeWork.tsx`, but it is not mounted on the public homepage. The stages below describe the intended approach; they are not a claim that AvyaNova has completed a specific client engagement.

### 01 — Discover: scope and technical audit · typically week 1
- Meet stakeholders and understand users, workflows, goals, constraints, and existing commitments.
- Review relevant repositories, APIs, data flows, cloud/hosting, deployment, and operational practices.
- Surface bottlenecks, dependencies, security and compliance needs, and unknowns before production implementation.
- Agree scope, exclusions, target measures, and acceptance criteria.

**Expected outputs:** signed-off scope and exclusions; technical risk/dependency log; target KPIs and acceptance criteria.

### 02 — Architect: design and sprint plan · typically week 2
- Map user journeys, system boundaries, data flows, and integration points.
- Compare build, buy, and reuse options; record material decisions and trade-offs.
- Define API contracts, data schemas, milestones, and a prioritized delivery plan.

**Expected outputs:** architecture diagrams and decision records; API contracts and data schema; prioritized roadmap.

### 03 — Build: iterative delivery and QA · typically 1–2 week sprints
- Deliver small, reviewable increments to a staging environment.
- Use pull-request review, automated tests and CI checks, and regular working demos.
- Track scope and risks as evidence changes; keep acceptance criteria visible.

**Expected outputs:** version-controlled changes and reviews; automated checks; staging demos and updated delivery notes.

### 04 — Ship and support: release and handoff · go-live plus agreed support
- Plan release, rollback, access, monitoring, and communications before go-live.
- Verify production health and make the operational owner clear.
- Hand over runbooks, architecture notes, known issues, and a prioritized next-step backlog.

**Expected outputs:** release and rollback plan; CI/CD and operations runbooks; monitoring/alerting plan; handoff and follow-up backlog.

Timing and deliverables should be adjusted to the scope and confirmed with the client. Do not advertise sample dashboard metrics from the preserved component as real client results.

## Future AI integration

AI is a possible service and product capability, not a feature currently running on the public website. No model provider, vector database, or production AI architecture has been selected. Selection must follow the use case, data sensitivity, client requirements, and evaluation results.

### Candidate use cases to validate
- Search an approved internal knowledge base and return source-linked answers for human review.
- Extract or summarize structured information from permitted documents, with a person verifying consequential outputs.
- Triage incoming requests or draft routine responses while keeping final decisions with an authorized person.
- Automate bounded repetitive steps where inputs, outputs, and failure behavior can be tested.

These are discovery candidates, not promised features or current customer offerings. Start with a workflow and its measurable problem; do not add AI simply because a model is available.

### Integration path
1. **Discover and qualify:** identify users, workflow, data owners, current baseline, failure cost, and a non-AI alternative.
2. **Set acceptance criteria:** define task success, unacceptable errors, latency/cost targets, review requirements, and a representative evaluation set.
3. **Prototype safely:** use synthetic, public, or explicitly approved data in an isolated environment; compare candidate models and retrieval methods.
4. **Review risks:** assess data exposure, prompt injection, access control, bias, hallucination, IP/licensing, retention, and regulatory or contractual constraints with the relevant owners.
5. **Pilot with human oversight:** limit users and actions; show sources or uncertainty where useful; require approval for consequential outputs.
6. **Operate and improve:** monitor quality, safety, cost, latency, and failures; preserve rollback and a non-AI fallback; re-evaluate after data, model, or prompt changes.

### Architecture and safeguards
- Keep provider credentials and model orchestration on the backend; never embed secrets in the static Next.js bundle.
- Authorize data access before retrieval and enforce tenant boundaries at the service layer.
- Minimize prompt data, redact sensitive values from logs, and define retention and deletion with the data owner.
- Treat model output as untrusted input. Validate it before it can trigger tools, write records, or reach another system.
- Restrict tool permissions, rate-limit calls, set cost budgets, and log actions without unnecessarily retaining prompt contents.
- Provide a human review path and deterministic fallback for high-impact or unavailable AI operations.
- Evaluate prompt injection and data leakage, not only answer quality. Keep an auditable release and rollback path.
- Use Python workers or separate services only when throughput, model tooling, or isolation requirements justify them; begin with the simplest secure architecture that meets the need.

## Other integrations

Identity, email, file storage, payments, analytics, observability, and messaging are possible future integrations. Each should have an owner, purpose, data-flow review, failure behavior, access controls, and operating cost defined before it is introduced. The current public site does not connect to these systems beyond its contact email links and remote technology-logo image requests.
