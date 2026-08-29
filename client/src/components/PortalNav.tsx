import { ChevronDown, Globe2, Search } from "lucide-react";
import { Link, useLocation } from "wouter";

const menuGroups = [
  {
    label: "Services",
    heading: "Common services",
    links: [
      ["Registration", "/services/quicklinks/registration"],
      ["Payments and challans", "/services/quicklinks/payments"],
      ["Track application status", "/services/trackstatus"],
      ["User services", "/services/quicklinks/userservices"],
    ],
  },
  {
    label: "GST Law",
    heading: "Legal resources",
    links: [
      ["GST law library", "/services/gstlaw/gstlawlist"],
      ["Acts and rules", "/services/gstlaw/acts"],
      ["Circulars and notifications", "/services/gstlaw/circulars"],
    ],
  },
  {
    label: "Downloads",
    heading: "Portal resources",
    links: [
      ["All downloads", "/services/downloads"],
      ["Forms and utilities", "/services/downloads/forms"],
      ["User guides", "/services/downloads/guides"],
    ],
  },
  {
    label: "Help",
    heading: "Help and support",
    links: [
      ["Help centre", "/services/HelpandTaxpayer/HelpandTaxpayerfacilities"],
      ["FAQs", "/services/help/faqs"],
      ["Contact and grievance", "/contact"],
    ],
  },
  {
    label: "News",
    heading: "Latest updates",
    links: [
      ["News and updates", "/services/advisory/advisoryandreleases"],
      ["News releases", "/services/news/news"],
      ["Due date updates", "/services/news/duedates"],
    ],
  },
] as const;

export default function PortalNav() {
  const [, setLocation] = useLocation();

  return (
    <nav className="main-nav" aria-label="Main navigation">
      <Link href="/" className="home-tab"><Globe2 size={15} /> Home</Link>
      {menuGroups.map((group) => (
        <div className="nav-menu" key={group.label}>
          <button className="nav-item nav-menu-trigger" type="button" aria-haspopup="true">
            {group.label} <ChevronDown size={14} />
          </button>
          <div className="nav-dropdown">
            <span className="nav-dropdown-label">{group.heading}</span>
            {group.links.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
          </div>
        </div>
      ))}
      <Link href="/services/searchIRN" className="nav-item">Search Taxpayer</Link>
      <Link href="/services/searchIRN" className="nav-item">e-Invoice</Link>
      <label className="nav-search">
        <input type="search" placeholder="Search the portal" aria-label="Search the portal" onKeyDown={(event) => { if (event.key === "Enter") setLocation(`/services/searchIRN?query=${encodeURIComponent(event.currentTarget.value)}`); }} />
        <Search size={16} aria-hidden="true" />
      </label>
    </nav>
  );
}
