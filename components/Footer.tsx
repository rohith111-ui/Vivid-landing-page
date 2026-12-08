import { Mic, VideoOff, Phone,Copyright } from "lucide-react";
import { FaInstagram, FaFacebook,FaTwitter,FaLinkedin} from "react-icons/fa";
const columns = [
  {
    title: "Product",
    links: ["AI assistant", "Smart transcription", "Meeting summaries", "AI insights", "Integrations", "Pricing"],
  },
  {
    title: "Resources",
    links: ["Documentation", "Blog", "Guides & tutorials", "Webinars", "Community"],
  },
  {
    title: "Company",
    links: ["About Vivid", "Our story", "Careers", "Partners", "Contact us"],
  },
  {
    title: "Legal",
    links: ["Privacy policy", "Data processing agreement", "Terms of service", "Cookie policy"],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer" id="resources">
      <div className="footer-inner">
        <div className="footer-links">
          {columns.map((column) => (
            <nav className="footer-column" key={column.title} aria-label={column.title}>
              <h3>{column.title}</h3>
              {column.links.map((link) => (
                <a href="#" key={link}>
                  {link}
                </a>
              ))}
            </nav>
          ))}

          <div className="footer-social">
            <a href="#" aria-label="Instagram"><FaInstagram size={15} /></a>
            <a href="#" aria-label="Facebook"><FaFacebook size ={15}/></a>
            <a href="#" aria-label="X"><FaTwitter size = {15}/></a>
            <a href="#" aria-label="LinkedIn"><FaLinkedin size = {15}/></a>
          </div>
        </div>

        <div className="footer-about">
          <p className="footer-brand"><Copyright size={20}/>2026 Vivid Technologies Inc.</p>
          <p>
            Vivid provides AI-powered video conferencing and intelligent meeting
            solutions for teams worldwide.
          </p>
          <small>
            Built for modern teams and businesses, Vivid transforms everyday
            meetings with AI-powered transcription, automated summaries,
            real-time insights, and seamless collaboration tools.platform features and service availability may vary by region and subscription plan.AI-generated content may require review for accuracy.Data protection, privacy Standards, and service commitments are subject to our applicable polocies and terms.
          </small>
        </div>

        <div className="footer-bottom">
          <span>AI-powered meeting intelligence</span>
          <span>Real-time transcription</span>
          <span>Built for teams worldwide</span>
          <span className = "copyRight"><Copyright size = {20}/>  2026 Vivid. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}