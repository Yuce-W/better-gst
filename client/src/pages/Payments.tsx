/* GST Payments route — same institutional GST shell, with a clear payment-service hierarchy. */
import {
  ChevronRight,
  FileText,
  Home as HomeIcon,
  Info,
  LockKeyhole,
  Search,
  ShieldCheck,
  UserRound,
  ArrowUpRight,
  ClipboardCheck,
  AlertCircle,
  CreditCard,
} from "lucide-react";
import { Link, useLocation } from "wouter";
import PortalNav from "../components/PortalNav";
import ThemeToggle from "../components/ThemeToggle";

const paymentLinks = [
  {
    title: "Create Challan",
    description:
      "Generate a payment challan for your GST tax liability and other dues.",
    icon: <FileText size={22} />,
    tone: "payment-icon-blue",
  },
  {
    title: "Track Payment Status",
    description:
      "Check the status of a GST payment using your reference details.",
    icon: <ClipboardCheck size={22} />,
    tone: "payment-icon-teal",
  },
  {
    title: "Grievance against Payment(GST PMT-07)",
    description:
      "Raise a grievance when a payment issue needs to be reported or resolved.",
    icon: <AlertCircle size={22} />,
    tone: "payment-icon-purple",
  },
];

export default function Payments() {
  const [_, setLocation] = useLocation();
  return (
    <div className="gst-app payments-page">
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
      <main className="payments-shell">
        <div className="crumbs">
          <button onClick={() => setLocation("/")}>
            <HomeIcon size={13} /> Home
          </button>
          <ChevronRight size={13} />
          <button onClick={() => setLocation("/services/quicklinks/services")}>
            Services
          </button>
          <ChevronRight size={13} />
          <span>Payments</span>
        </div>
        <section className="payments-hero">
          <div>
            <span className="eyebrow">SERVICES / PAYMENTS</span>
            <h1>Payments</h1>
            <p>
              Manage your GST payments with secure, clear, and dependable
              digital services.
            </p>
          </div>
          <div className="payments-hero-mark">
            <CreditCard size={35} />
            <span>
              Simple
              <br />
              Secure Payments
            </span>
          </div>
        </section>
        <section className="payments-content">
          <div className="section-intro">
            <div>
              <span className="eyebrow">PAYMENT SERVICES</span>
              <h2>Payments Quick Links</h2>
              <p>Select an option to create, track, or report a GST payment.</p>
            </div>
            <div className="help-note">
              <Info size={17} />
              <span>
                Before you begin
                <b>Keep your GSTIN and payment details ready.</b>
              </span>
            </div>
          </div>
          <div className="payments-grid">
            {paymentLinks.map(link => (
              <button
                className="payment-card"
                key={link.title}
                onClick={() =>
                  setLocation(
                    link.title === "Create Challan"
                      ? "/services/quicklinks/payments/create"
                      : link.title === "Track Payment Status"
                        ? "/services/quicklinks/payments/track"
                        : "/404"
                  )
                }
              >
                <div className={`registration-icon ${link.tone}`}>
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
        <section className="payment-note">
          <div className="payment-note-icon">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h3>Keep your payment journey on track</h3>
            <p>
              Use Track Payment Status after completing a challan to follow your
              transaction reference.
            </p>
          </div>
          <button>
            View payment guidance <ArrowUpRight size={15} />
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
