import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-main">
        <div className="footer-brand"><img src="/avyanova-logo.png" alt="AvyaNova" /><p>Ideas to Impact.</p><span>Software engineering, cloud, AI, and IT consulting for modern businesses.</span><small className="footer-copyright">© 2026 AvyaNova LLC</small></div>
        <div className="footer-column"><h3>Company</h3><a href="/about/">About</a><a href="/careers/">Careers</a><a href="/locations/">Locations</a></div>
        <div className="footer-column"><h3>Support</h3><a href="mailto:support@avyanova.com?subject=Support">Support</a><a href="/legal/">Legal</a><a href="/privacy/">Privacy</a><a href="/cookies/">Cookie Management</a></div>
        <div className="footer-column footer-contact"><h3>Contact</h3><a className="footer-email" href="mailto:hello@avyanova.com">hello@avyanova.com</a><div className="social-icons" aria-label="Social media"><span role="img" aria-label="Facebook"><Facebook size={18} /></span><span role="img" aria-label="Instagram"><Instagram size={18} /></span><span role="img" aria-label="LinkedIn"><Linkedin size={18} /></span><span role="img" aria-label="YouTube"><Youtube size={18} /></span></div></div>
      </div>
    </footer>
  );
}
