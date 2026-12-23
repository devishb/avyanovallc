import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = { title: "About | AvyaNova", description: "Learn about AvyaNova's practical approach to software, cloud, AI, and IT consulting." };

export default function AboutPage() {
  return <InfoPage eyebrow="About AvyaNova" title="Clear thinking. Careful engineering. Useful outcomes." intro="AvyaNova is a technology consulting practice based in Fairfax, Virginia, helping organizations make progress on software and technology work that matters." >
    <section><h2>Technology work should solve a real business problem.</h2><p>We help teams clarify what needs to change, understand the systems they already rely on, and choose a practical path forward. Depending on the need, that can mean shaping a product, modernizing an application, improving cloud operations, or adding automation where it makes sense.</p><p>Our work is grounded in direct collaboration: define the outcome, make the risks visible, deliver in reviewable steps, and leave the team with a system they can understand and operate.</p></section>
    <section><h2>How we approach a project</h2><ul><li><strong>Start with context.</strong> Learn the users, constraints, current systems, and measures of success before committing to a solution.</li><li><strong>Make decisions visible.</strong> Document trade-offs, dependencies, and assumptions so the team can challenge them early.</li><li><strong>Deliver in increments.</strong> Use working software and regular reviews to validate direction while keeping scope manageable.</li><li><strong>Plan for ownership.</strong> Include documentation, operational readiness, and a clear handoff in the definition of done.</li></ul></section>
    <section><h2>What we do</h2><p>AvyaNova focuses on custom software development, web and mobile applications, cloud and DevOps, applied AI and automation, and technology consulting. Engagement scope, responsibilities, and deliverables are agreed with each client before work begins.</p></section>
  </InfoPage>;
}
