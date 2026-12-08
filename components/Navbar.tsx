import { ArrowUpRightIcon, LucideInfinity} from "lucide-react";
const links = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Integrations", href: "#integrations" },
  { label: "Pricing", href: "#pricing" },
  { label: "Resources", href: "#resources" },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <a className="brand">
        <span className="brand-mark"><LucideInfinity size = {40}/></span>
        <span>Vivid</span>
      </a>

      <nav className="nav-links">
        {links.map((link) => (
          <a href={link.href} key={link.label}>
            {link.label}
          </a>
        ))}
      </nav>

      <a className="nav-cta">
        Create account <ArrowUpRightIcon size = {20}/>
      </a>
    </header>
  );
}