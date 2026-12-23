import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = { title: "Locations | AvyaNova", description: "AvyaNova is based in Fairfax, Virginia. Contact us to arrange a conversation." };

export default function LocationsPage() {
  return <InfoPage eyebrow="Locations" title="Based in Fairfax. Ready to work across boundaries." intro="AvyaNova is currently based in Fairfax, Virginia, in the Washington, D.C. metropolitan area." >
    <section><h2>Fairfax, Virginia</h2><p>We meet with clients by appointment. Since no public office address is listed here, please contact us before planning an in-person visit. We can discuss a suitable meeting format and location when we connect.</p><a className="info-action" href="mailto:hello@avyanova.com?subject=Meeting%20in%20Fairfax">Arrange a conversation <span aria-hidden="true">↗</span></a></section>
    <section><h2>Working together</h2><p>Project location, travel expectations, and remote collaboration arrangements are agreed for each engagement. Contact us with your location and project context, and we can discuss what is practical.</p></section>
  </InfoPage>;
}
