import { useLocation } from "wouter";
import {
  ArrowUpRight,
  BookOpen,
  CircleHelp,
  FileArchive,
  FileText,
  Info,
  Landmark,
  Newspaper,
  UsersRound,
  Wrench,
} from "lucide-react";
import PortalNav from "../components/PortalNav";
import ThemeToggle from "../components/ThemeToggle";

const portalContent = {
  services: {
    crumb: "Services",
    eyebrow: "SERVICES / PORTAL",
    title: "Services",
    description:
      "Access GST registration, payment, tracking, and taxpayer services from one clear workspace.",
    mark: <Wrench size={34} />,
    note: "Choose a service to continue",
    cards: [
      [
        "Registration",
        "Apply for and manage GST registration services.",
        "/services/quicklinks/registration",
        <FileText size={22} />,
      ],
      [
        "Payments",
        "Create challans, track payments, and report issues.",
        "/services/quicklinks/payments",
        <Landmark size={22} />,
      ],
      [
        "User Services",
        "Access account and taxpayer-facing GST utilities.",
        "/services/quicklinks/userservices",
        <UsersRound size={22} />,
      ],
      [
        "Track Application Status",
        "Follow the progress of submitted applications.",
        "/services/arnstatus",
        <CircleHelp size={22} />,
      ],
    ],
  },
  gstlaw: {
    crumb: "GST Law",
    eyebrow: "KNOWLEDGE / GST LAW",
    title: "GST Law",
    description:
      "Browse acts, rules, notifications, and circulars in a structured format.",
    mark: <BookOpen size={34} />,
    note: "Explore legal resources",
    cards: [
      [
        "GST Acts",
        "Read the principal GST acts and related legislation.",
        "/services/gstlaw/acts",
        <BookOpen size={22} />,
      ],
      [
        "GST Rules",
        "Review rules and procedural guidance for compliance.",
        "/services/gstlaw/rules",
        <FileText size={22} />,
      ],
      [
        "Notifications",
        "Browse statutory notifications and amendments.",
        "/services/gstlaw/notifications",
        <Newspaper size={22} />,
      ],
      [
        "Circulars",
        "Find circulars and clarifications for taxpayers.",
        "/services/gstlaw/circulars",
        <FileArchive size={22} />,
      ],
    ],
  },
  downloads: {
    crumb: "Downloads",
    eyebrow: "RESOURCES / DOWNLOADS",
    title: "Downloads",
    description:
      "Find GST utilities, forms, offline tools, and reference documents.",
    mark: <FileArchive size={34} />,
    note: "Download official resources",
    cards: [
      [
        "Forms",
        "Access GST forms and printable application documents.",
        "/services/downloads/forms",
        <FileText size={22} />,
      ],
      [
        "Offline Utilities",
        "Download tools for preparing returns and filings.",
        "/services/downloads/offline_utilities",
        <Wrench size={22} />,
      ],
      [
        "User Manuals",
        "Read step-by-step guides for GST services.",
        "/services/downloads/user_manuals",
        <BookOpen size={22} />,
      ],
      [
        "System Requirements",
        "Review supported browsers and technical requirements.",
        "/services/downloads/system_requirements",
        <Info size={22} />,
      ],
    ],
  },
  help: {
    crumb: "Help and Taxpayer Facilities",
    eyebrow: "SUPPORT / TAXPAYER FACILITIES",
    title: "Help and Taxpayer Facilities",
    description:
      "Get guidance, system information, and support for GST services.",
    mark: <CircleHelp size={34} />,
    note: "Find the right support resource",
    cards: [
      [
        "GST Knowledge Portal",
        "Learn GST concepts, processes, and obligations.",
        "/services/help/knowledge",
        <BookOpen size={22} />,
      ],
      [
        "System Requirements",
        "Check device, browser, and technical requirements.",
        "/services/downloads/system_requirements",
        <Wrench size={22} />,
      ],
      [
        "GST Media",
        "Watch explainers and service guidance from GSTN.",
        "/services/help/media",
        <Newspaper size={22} />,
      ],
      [
        "Grievance Nodal Officers",
        "Find escalation contacts for taxpayer grievances.",
        "/services/help/grievance",
        <UsersRound size={22} />,
      ],
    ],
  },
  news: {
    crumb: "News and Updates",
    eyebrow: "UPDATES / GST NETWORK",
    title: "News and Updates",
    description:
      "Stay informed with advisories, releases, announcements, and important GST changes.",
    mark: <Newspaper size={34} />,
    note: "Browse the latest updates",
    cards: [
      [
        "Advisories",
        "Read current guidance and operational advisories.",
        "/services/news/advisories",
        <Info size={22} />,
      ],
      [
        "News Releases",
        "Review announcements and GST network updates.",
        "/services/news/news",
        <Newspaper size={22} />,
      ],
      [
        "Due Date Updates",
        "Keep track of filing dates and compliance changes.",
        "/services/news/duedates",
        <FileText size={22} />,
      ],
    ],
  },
  policies: {
    crumb: "Website Policies",
    eyebrow: "INFORMATION / WEBSITE POLICIES",
    title: "Website Policies",
    description:
      "Review the policies that guide access, use, and linking across the GST website.",
    mark: <FileText size={34} />,
    note: "Read website policies",
    cards: [
      [
        "Website Policy",
        "Understand the principles governing this website.",
        "/policies/website",
        <FileText size={22} />,
      ],
      [
        "Terms and Conditions",
        "Review the terms for using GST online services.",
        "/policies/termsandconditions",
        <BookOpen size={22} />,
      ],
      [
        "Hyperlink Policy",
        "Learn how GST website links may be used.",
        "/policies/hyperlink",
        <ArrowUpRight size={22} />,
      ],
      [
        "Disclaimer",
        "Read important notices about information and links.",
        "/policies/disclaimer",
        <Info size={22} />,
      ],
    ],
  },
  contact: {
    crumb: "Contact Us",
    eyebrow: "SUPPORT / CONTACT",
    title: "Contact Us",
    description:
      "Find help desk details, grievance support, and official GST assistance channels.",
    mark: <UsersRound size={34} />,
    note: "Get in touch with GST support",
    cards: [
      [
        "Help Desk",
        "Call 1800-103-4786 for GST assistance.",
        "/contact",
        <CircleHelp size={22} />,
      ],
      [
        "Grievance Redressal",
        "Log or track an issue through the grievance portal.",
        "/contact",
        <Info size={22} />,
      ],
      [
        "GSTN Offices",
        "Find official organisational information.",
        "/contact",
        <Landmark size={22} />,
      ],
    ],
  },
} as const;

type PortalKey = keyof typeof portalContent;

function getKey(): PortalKey {
  const path = window.location.pathname;
  if (path.includes("/gstlaw")) return "gstlaw";
  if (path.includes("/downloads")) return "downloads";
  if (path.includes("/HelpandTaxpayer")) return "help";
  if (path.includes("/advisory") || path.includes("/news/")) return "news";
  if (path.includes("/policies")) return "policies";
  if (path.includes("/contact")) return "contact";
  return "services";
}

export default function PortalHub() {
  const [, setLocation] = useLocation();
  const config = portalContent[getKey()];

  return (
    <div className="gst-app portal-page">
      <header className="site-header">
        <div className="utility-bar">
          <div
            className="brand-lockup"
            onClick={() => setLocation("/")}
            style={{ cursor: "pointer" }}
          >
            <div className="civic-mark">
              <img src="/logo.png" alt="Emblem" />
            </div>
            <div>
              <div className="brand-name">Goods and Services Tax</div>
              <div className="brand-subtitle">
                Government of India, States and Union Territories
              </div>
            </div>
          </div>
          <div className="utility-actions">
            <ThemeToggle />
            <button
              className="register"
              onClick={() => setLocation("/services/quicklinks/registration")}
            >
              Register
            </button>
            <button
              className="login"
              onClick={() => setLocation("/services/quicklinks/registration")}
            >
              Login
            </button>
          </div>
        </div>
        <PortalNav />
      </header>
      <main className="portal-shell">
        <div className="crumbs">
          <button onClick={() => setLocation("/")}>Home</button>
          <span>/</span>
          <span>{config.crumb}</span>
        </div>
        <section className="portal-hero">
          <div>
            <span className="eyebrow">{config.eyebrow}</span>
            <h1>{config.title}</h1>
            <p>{config.description}</p>
          </div>
          <div className="portal-hero-mark">
            {config.mark}
            <span>
              Trusted
              <br />
              Digital Services
            </span>
          </div>
        </section>
        <section className="portal-content">
          <div className="section-intro">
            <div>
              <span className="eyebrow">GST NETWORK</span>
              <h2>{config.title} Quick Links</h2>
              <p>{config.note} through the GST portal.</p>
            </div>
          </div>
          <div className="portal-card-grid">
            {config.cards.map(([title, description, href, icon]) => (
              <button
                className="payment-card portal-card"
                key={title}
                onClick={() => setLocation(href)}
              >
                <div className="registration-icon payment-icon-blue">
                  {icon}
                </div>
                <div className="registration-card-copy">
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span>
                    Open section <ArrowUpRight size={14} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-bar">
          <span>
            © 2026 Goods and Services Tax Network. All Rights Reserved.
          </span>
          <span>Site Last Updated on Aug 11, 2026</span>
        </div>
      </footer>
    </div>
  );
}
