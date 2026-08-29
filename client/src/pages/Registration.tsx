/* GST Registration route — shared GST portal chrome with a calm, task-first quick-link workspace. */
import {
  ChevronRight,
  FileCheck2,
  FilePlus2,
  Home as HomeIcon,
  Info,
  LockKeyhole,
  Search,
  ShieldCheck,
  UserRound,
  ArrowUpRight,
  ClipboardCheck,
  Landmark,
} from "lucide-react";
import { Link, useLocation } from "wouter";
import PortalNav from "../components/PortalNav";
import ThemeToggle from "../components/ThemeToggle";

const links = [
  {
    title: "New Registration",
    description: "Apply for a new GST registration and get your GSTIN.",
    icon: <FilePlus2 size={22} />,
  },
  {
    title: "Track Application Status",
    description: "Check the progress of an existing registration application.",
    icon: <ClipboardCheck size={22} />,
  },
  {
    title: "Application for Filing Clarifications",
    description:
      "Respond to notices and file clarifications related to your application.",
    icon: <FileCheck2 size={22} />,
  },
  {
    title: "Home State GSK selection for Promoter/Director of specific COBs",
    description:
      "Select a home state GSK for the relevant promoter or director.",
    icon: <Landmark size={22} />,
  },
];

export default function Registration() {
  const [_, setLocation] = useLocation();
  return (
    <div className="gst-app registration-page">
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
              <UserRound size={14} /> Register
            </button>
            <button
              className="login"
              onClick={() => setLocation("/services/quicklinks/registration")}
            >
              <LockKeyhole size={13} /> Login
            </button>
          </div>
        </div>
        <PortalNav />
      </header>

      <main className="registration-shell">
        <div className="crumbs">
          <button onClick={() => setLocation("/")}>
            <HomeIcon size={13} /> Home
          </button>
          <ChevronRight size={13} />
          <button onClick={() => setLocation("/services/quicklinks/services")}>
            Services
          </button>
          <ChevronRight size={13} />
          <span>Registration</span>
        </div>
        <section className="registration-hero">
          <div>
            <span className="eyebrow">SERVICES / REGISTRATION</span>
            <h1>Registration</h1>
            <p>
              Access the GST registration services you need, with clear next
              steps for every stage of your application.
            </p>
          </div>
          <div className="registration-hero-mark">
            <Landmark size={34} />
            <span>
              Trusted
              <br />
              Digital Services
            </span>
          </div>
        </section>
        <section className="registration-content">
          <div className="section-intro">
            <div>
              <span className="eyebrow">GET STARTED</span>
              <h2>Registration Quick Links</h2>
              <p>
                Choose a service below to begin or continue your GST
                registration journey.
              </p>
            </div>
            <div className="help-note">
              <Info size={17} />
              <span>
                Have an application reference number?
                <b>Keep it ready to track your status.</b>
              </span>
            </div>
          </div>
          <div className="registration-grid">
            {links.map((link, index) => (
              <button
                className="registration-card"
                key={link.title}
                onClick={() =>
                  setLocation(
                    link.title === "New Registration"
                      ? "/services/quicklinks/registration/new"
                      : link.title === "Track Application Status"
                        ? "/services/arnstatus"
                        : link.title === "Application for Filing Clarifications"
                          ? "/services/clarification"
                          : link.title ===
                              "Home State GSK selection for Promoter/Director of specific COBs"
                            ? "/services/gsk-selection"
                            : "/404"
                  )
                }
              >
                <div className={`registration-icon icon-${index}`}>
                  {link.icon}
                </div>
                <div className="registration-card-copy">
                  <h3>{link.title}</h3>
                  <p>{link.description}</p>
                  <span>
                    Open service <ArrowUpRight size={14} />
                  </span>
                </div>
                <ChevronRight className="registration-chevron" size={18} />
              </button>
            ))}
          </div>
        </section>
        <section className="registration-footer-note">
          <div>
            <h3>Need more help?</h3>
            <p>
              Visit Help and Taxpayer Facilities for guidance, contact details,
              and additional GST resources.
            </p>
          </div>
          <button
            onClick={() =>
              setLocation("/services/HelpandTaxpayer/HelpandTaxpayerfacilities")
            }
          >
            Explore Help Facilities <ArrowUpRight size={15} />
          </button>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-grid">
          {[
            ["About GST", "GST Council Structure", "GST History"],
            [
              "Website Policies",
              "Website Policy",
              "Terms and Conditions",
              "Hyperlink Policy",
              "Disclaimer",
            ],
            [
              "Related Sites",
              "Central Board of Indirect Taxes and Customs",
              "State Tax Websites",
              "National Portal",
            ],
            [
              "Help and Taxpayer Facilities",
              "System Requirements",
              "GST Knowledge Portal",
              "GST Media",
              "Site Map",
              "Grievance Nodal Officers",
              "Free Accounting and Billing Services",
              "GST Suvidha Providers",
            ],
            [
              "Contact Us",
              "Help Desk Number:",
              "1800-103-4786",
              "Log/Track Your Issues",
              "Grievance Redressal Portal for GST",
            ],
            ["Stay Connected", "social"],
          ].map(([heading, ...items]) => (
            <div className="footer-col" key={heading}>
              <h3>{heading}</h3>
              {items.map(item =>
                item === "social" ? (
                  <div className="socials" key={item}>
                    <span>𝕏</span>
                    <span>▶</span>
                    <span>in</span>
                    <span>◎</span>
                  </div>
                ) : (
                  <span
                    key={item}
                    onClick={() =>
                      setLocation(
                        item.includes("Policy")
                          ? "/policies/website"
                          : item.includes("Disclaimer")
                            ? "/policies/disclaimer"
                            : "/services/quicklinks/services"
                      )
                    }
                    style={{ cursor: "pointer" }}
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          ))}
        </div>
        <div className="footer-bar">
          <span>
            © 2026 Goods and Services Tax Network. All Rights Reserved.
          </span>
          <span>Site Last Updated on Aug 11, 2026</span>
        </div>
      </footer>
      <button
        className="back-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>
    </div>
  );
}
