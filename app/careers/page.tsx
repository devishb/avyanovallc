import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import CareersBoard from "@/components/CareersBoard";

export const metadata: Metadata = { title: "Careers | AvyaNova", description: "Connect with AvyaNova about future technology roles and collaboration." };

export default function CareersPage() {
  return <InfoPage eyebrow="Careers" title="Do thoughtful work with people who care how it is built." intro="Good technology work takes curiosity, sound judgment, and respect for the people who will use and maintain it." >
    <section><h2>Work that rewards clear thinking</h2><p>AvyaNova works across software engineering, cloud delivery, AI and automation, and technology consulting. We value people who can explain their reasoning, ask useful questions, and make complex work easier for a team to move forward.</p></section>
    <CareersBoard />
    <section><h2>Future opportunities</h2><p>If the kind of work we do sounds relevant to you, send a brief introduction and the type of role you would consider. A portfolio or professional profile is welcome. Please leave out confidential or sensitive personal information. An interest note is not an application to a posted role, and we will reply if a suitable opportunity comes up.</p></section>
    <section><h2>What to expect when a role is posted</h2><p>Each listing will include the role’s responsibilities, required experience, location or work arrangement, and application instructions. We will use the listing to keep the process clear and relevant to the actual opening.</p></section>
  </InfoPage>;
}
