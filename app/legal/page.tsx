import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = { title: "Website Terms | AvyaNova", description: "Terms for using the AvyaNova website." };

export default function LegalPage() {
  return <InfoPage eyebrow="Legal" title="Website terms" intro="These terms describe the basic conditions for using the AvyaNova website. Last updated December 22, 2026." >
    <section><h2>Using this website</h2><p>You may use this site for lawful, personal or business information purposes. Please do not interfere with the site, attempt unauthorized access, or use its content in a way that violates another person’s rights or applicable law.</p></section>
    <section><h2>Information and services</h2><p>Website content is general information. It is not a technical assessment, security review, legal opinion, or guarantee of a particular result. A project relationship begins only when the parties agree to its scope and terms in a separate written agreement. That agreement governs the services and takes priority over general website descriptions.</p></section>
    <section><h2>Content and third-party links</h2><p>Unless identified otherwise, the website’s text, layout, and visual materials are provided by AvyaNova. You may link to public pages in a fair and accurate way, but should not present AvyaNova’s material as your own or imply an endorsement that has not been given. Links to outside sites are provided for convenience; AvyaNova does not control their content or practices.</p></section>
    <section><h2>Availability and liability</h2><p>The site is provided as available. We work to keep information useful and current, but do not promise uninterrupted access or that every page will always be error-free. To the extent permitted by law, AvyaNova disclaims implied warranties relating to this informational website and is not responsible for losses arising solely from reliance on its general website content.</p></section>
    <section><h2>Changes and contact</h2><p>We may revise these terms when the site or its use changes. The date above indicates the latest revision. Questions can be sent to <a href="mailto:hello@avyanova.com?subject=Website%20terms">hello@avyanova.com</a>.</p><p>This page is a plain-language website notice, not a substitute for legal advice or a negotiated client agreement.</p></section>
  </InfoPage>;
}
