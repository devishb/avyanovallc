import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = { title: "Cookie Management | AvyaNova", description: "Information about cookies and browser storage on the AvyaNova website." };

export default function CookiesPage() {
  return <InfoPage eyebrow="Cookie management" title="A simple site, with no optional tracking enabled." intro="Here is what the AvyaNova website currently uses and how to manage browser storage." >
    <section><h2>Current use</h2><p>The current public website does not intentionally set analytics, advertising, or personalization cookies. It has no cookie-based sign-in or preference feature. Technology logos are loaded as image files from the Devicon project through jsDelivr, which may receive standard technical request information when your browser loads them. Your browser and the hosting or security infrastructure may also use technical storage or process request data needed to deliver and protect a website; those details can depend on the service provider and browser.</p></section>
    <section><h2>Manage cookies in your browser</h2><p>You can review, block, or delete cookies and site data in your browser’s privacy settings. Blocking all site data can affect how some websites work. Because this site does not currently provide optional cookie categories, there is no optional-cookie toggle to save here.</p></section>
    <section><h2>If our use changes</h2><p>If AvyaNova adds optional analytics or similar technologies, this page will be updated to describe their purpose and provide a choice before they are used where required. For questions, email <a href="mailto:hello@avyanova.com?subject=Cookie%20question">hello@avyanova.com</a>.</p></section>
  </InfoPage>;
}
