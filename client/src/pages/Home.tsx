/*
 * GST Dashboard Recreation — screenshot-grounded institutional editorial UI.
 * Preserve the deep-blue portal chrome, pale-blue content bands, compact card rhythm,
 * and the localized table treatment for Upcoming Due Dates.
 */
import { useState } from "react";
import { useLocation } from "wouter";
import {
  ArrowRight,
  Bell, BellRing,
  BookOpenCheck,
  CalendarDays,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  CircleHelp,
  ExternalLink,
  FileWarning,
  FileCheck2,
  Globe2,
  Headphones,
  Link2,
  LockKeyhole,
  Menu,
  MessageCircleMore,
  Play,
  Search,
  ShieldCheck,
  UserRound,
  Video,
  X,
  Youtube,
  Linkedin,
  Instagram,
} from "lucide-react";
import { Link } from "wouter";
import { useTheme } from "../contexts/ThemeContext";
import GstChatbot from "../components/GstChatbot";
import PortalNav from "../components/PortalNav";

const heroImages = [
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=500&q=80",
];

const news = [
  { month: "AUG", day: "11", title: "Gross and Net GST revenue collections for the month of July, 2026", tag: "OTHERS" },
  { month: "JUL", day: "29", title: "Advisory on Keeping on Hold the Proposed e-Way Bill Enhancements", tag: "E-WAY BILL" },
  { month: "JUL", day: "1", title: "Advisory on Revision of Timeline for Amendment of Aggregate Annual Turnover (AATO), 2026", tag: "RETURNS" },
];

const dueRows = [
  [
    ["GSTR-3B (Jul, 2026)", "Aug 20th, 2026"],
    ["GSTR-3B (Jul-Sep, 2026)", "Oct 22nd, 24th, 2026"],
    ["GSTR-5 (Jul, 2026)", "Aug 13th, 2026"],
    ["GSTR-5A (Jul, 2026)", "Aug 20th, 2026"],
  ],
  [
    ["GSTR-1 (Jul, 2026)", "Aug 11th, 2026"],
    ["GSTR-1 (Jul-Sep, 2026)", "Oct 13th, 2026"],
    ["GSTR-6 (Jul, 2026)", "Aug 13th, 2026"],
    ["GSTR-7 (Jul, 2026)", "Aug 10th, 2026"],
  ],
  [
    ["IFF (Optional) (Jul, 2026)", "Aug 13th, 2026"],
    ["CMP-08 (Jul-Sep, 2026)", "Oct 18th, 2026"],
    ["GSTR-8 (Jul, 2026)", "Aug 10th, 2026"],
    ["RFD-10", "2 years from the last day of the quarter in which supply was received"],
  ],
];

function SmartDashboard({ setLocation }: { setLocation: (path: string) => void }) {
  const [gstin, setGstin] = useState(() => localStorage.getItem("gstin") || "");

  const saveGstin = () => {
    const value = gstin.trim().toUpperCase();
    setGstin(value);
    if (value) localStorage.setItem("gstin", value);
  };

  return (
    <section className="smart-dashboard" aria-labelledby="smart-dashboard-title">
      <div className="smart-dashboard-heading">
        <div>
          <span className="eyebrow">MY GST WORKSPACE</span>
          <h2 id="smart-dashboard-title">Your GST snapshot</h2>
          <p>{gstin ? `Showing a demo view for ${gstin}.` : "Add your GSTIN to personalize this quick view."}</p>
        </div>
        <div className="dashboard-profile">
          <label htmlFor="dashboard-gstin">GSTIN</label>
          <div><input id="dashboard-gstin" value={gstin} onChange={(event) => setGstin(event.target.value.toUpperCase())} placeholder="Enter GSTIN" maxLength={15} /><button type="button" onClick={saveGstin}>Save</button></div>
        </div>
      </div>
      <div className="dashboard-grid">
        <button className="dashboard-card dashboard-card-warning" type="button" onClick={() => setLocation("/services/downloads") }>
          <span className="dashboard-card-icon"><CalendarClock size={20} /></span><span className="dashboard-card-label">Next deadline</span><strong>GSTR-3B</strong><small>20 Aug 2026 · 21 days left</small><span className="dashboard-card-action">View deadlines <ArrowRight size={13} /></span>
        </button>
        <button className="dashboard-card dashboard-card-blue" type="button" onClick={() => setLocation("/services/quicklinks/services")}>
          <span className="dashboard-card-icon"><FileCheck2 size={20} /></span><span className="dashboard-card-label">Pending returns</span><strong>2 returns</strong><small>GSTR-1 and GSTR-3B need attention</small><span className="dashboard-card-action">Open returns <ArrowRight size={13} /></span>
        </button>
        <button className="dashboard-card dashboard-card-red" type="button" onClick={() => setLocation("/services/help/grievance")}>
          <span className="dashboard-card-icon"><FileWarning size={20} /></span><span className="dashboard-card-label">Notices</span><strong>1 notice</strong><small>Review your latest taxpayer communication</small><span className="dashboard-card-action">Review notices <ArrowRight size={13} /></span>
        </button>
        <button className="dashboard-card dashboard-card-green" type="button" onClick={() => setLocation("/services/quicklinks/payments")}>
          <span className="dashboard-card-icon"><ShieldCheck size={20} /></span><span className="dashboard-card-label">Payments</span><strong>1 challan draft</strong><small>Continue your saved payment journey</small><span className="dashboard-card-action">Open payments <ArrowRight size={13} /></span>
        </button>
      </div>
      <div className="dashboard-note"><span>Demo workspace</span><span>Connect after sign-in to view live taxpayer data.</span></div>
    </section>
  );
}

function Panel({ title, icon, action, actionUrl, children, className = "" }: { title: string; icon: React.ReactNode; action?: string; actionUrl?: string; children: React.ReactNode; className?: string }) {
  const [_, setLocation] = useLocation();
  return (
    <section className={`panel ${className}`}>
      <div className="panel-heading">
        <div className="panel-title"><span className="heading-icon">{icon}</span><h2>{title}</h2></div>
        {action && <button className="text-action" onClick={() => actionUrl && setLocation(actionUrl)}>{action}<ArrowRight size={13} /></button>}
      </div>
      {children}
    </section>
  );
}

export default function Home() {
  const [_, setLocation] = useLocation();
  const { theme, toggleTheme } = useTheme();
  return (
    <div className="gst-app">
      <header className="site-header">
        <div className="utility-bar">
          <div className="brand-lockup" onClick={() => setLocation("/")} style={{ cursor: "pointer" }}>
            <div className="civic-mark"><img src="/logo.png" alt="Emblem" /></div>
            <div><div className="brand-name">Goods and Services Tax</div><div className="brand-subtitle">Government of India, States and Union Territories</div></div>
          </div>
            <div className="utility-actions"><a className="skip-main-link" href="#main-content">Skip to Main Content</a><span>|</span><button className="contrast" type="button" onClick={toggleTheme} aria-label={`Turn ${theme === "dark" ? "light" : "dark"} mode on`} aria-pressed={theme === "dark"}>◐</button><button className="register" onClick={() => setLocation("/services/quicklinks/registration")}><UserRound size={14} /> Register</button><button className="login" onClick={() => setLocation("/services/quicklinks/registration")}><LockKeyhole size={13} /> Login</button></div>
        </div>
        <PortalNav />
      </header>

        <main id="main-content" className="page-shell">
        <div className="land-alerts">
          <Bell size={14} style={{ color: "#d84b08", flex: "none" }} />
          <div className="marquee-container">
            <div className="alert-marquee">
              Advisory: GSTN has introduced a new facility to verify document reference number (RFN) mentioned on offline communications issued by State GST authorities. &nbsp; | &nbsp; Extension of due date for filing GSTR-3B for the month of July 2026
            </div>
          </div>
        </div>
        <section className="hero">
          <div className="hero-copy"><p className="eyebrow">GST NETWORK</p><h1>One Nation, One Tax<br /><em>Stronger Together</em></h1><p className="hero-text">A transparent, efficient and technology-driven GST ecosystem for a stronger India.</p><button className="primary-button" onClick={() => setLocation("/services/quicklinks/services")}>Explore Services <ArrowRight size={16} /></button></div>
          <div className="hex-cluster">{heroImages.map((src, i) => <div className={`hex-photo hex-${i + 1}`} key={src}><img src={src} alt="" /></div>)}<div className="hex-center"><BarChartIcon /><span>Seamless<br />Tax Experience</span></div></div>
        </section>

        <SmartDashboard setLocation={setLocation} />

        
        <div className="home-content-grid">
          <div className="home-col-left">
            
            {/* News and Updates */}
            <div className="home-section">
              <div className="home-section-header">
                <h2>News and Updates</h2>
                <button onClick={() => setLocation("/services/advisory/advisoryandreleases")}>VIEW ALL</button>
              </div>
              <div className="official-news-list">
                {news.map((item, i) => (
                  <div className="official-news-item" key={i}>
                    <div>
                      <h3 onClick={() => setLocation("/services/advisory/advisoryandreleases")} style={{cursor: "pointer"}}>{item.title}</h3>
                      <p>{item.month} {item.day}st, 2026</p>
                    </div>
                    <span className="official-tag">{item.tag}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Due Dates */}
            <div className="home-section" style={{ marginTop: "40px" }}>
              <div className="home-section-header">
                <h2>Upcoming Due Dates</h2>
                <button onClick={() => setLocation("/services/downloads")}>DOWNLOAD PDF</button>
              </div>
              <div className="due-table-wrap" style={{ padding: 0 }}>
                <table className="due-table">
                  <thead>
                    <tr>
                      <th colSpan={1}>Monthly</th>
                      <th colSpan={1}>Quarterly</th>
                      <th colSpan={2}>Other Due Dates</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dueRows.map((row, ri) => (
                      <tr key={ri}>
                        {row.map(([name, date], ci) => (
                          <td key={name}>
                            <span>{name}</span>
                            <strong>{date}</strong>
                            {((ri === 0 && ci < 2) || (ri === 1 && ci < 2) || (ri === 2 && ci === 0)) && <small>ⓘ</small>}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>

          <div className="home-col-right">
            
            {/* Popular Help Topics */}
            <div className="home-section">
              <div className="home-section-header">
                <h2>Popular Help Topics</h2>
              </div>
              <div className="official-help-panel">
                <div className="official-help-list">
                  {['How do I register with GST?', 'How do I apply for refund?', 'How do I file returns?', 'How can I use Returns Offline Tool?', 'How do I file an appeal?', 'How do I file intimation about voluntary payment?'].map((topic) => (
                    <button key={topic} onClick={() => setLocation('/services/HelpandTaxpayer/HelpandTaxpayerfacilities')}>
                      {topic}
                      <ChevronRight size={16} />
                    </button>
                  ))}
                </div>
                <div className="official-contact-strip">
                  <div>
                    <span>Help Desk Number:</span>
                    <strong>1800-103-4786</strong>
                  </div>
                  <div style={{ borderLeft: "1px solid #dce8f5", paddingLeft: "20px" }}>
                    <span>Log/Track Your Issues here</span>
                    <strong onClick={() => setLocation("/contact")} style={{ cursor: "pointer", color: "#0864d8", display: "flex", alignItems: "center", gap: "4px" }}>
                      Grievance Redressal <ExternalLink size={14} />
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            {/* GST Media */}
            <div className="home-section" style={{ marginTop: "40px" }}>
              <div className="home-section-header">
                <h2>GST Media</h2>
                <button onClick={() => setLocation("/services/help/media")} style={{ display: "flex", alignItems: "center", gap: "4px" }}>VIEW ALL <ExternalLink size={14} /></button>
              </div>
              <div className="official-media-list">
                {[
                  ['Know more about Map-based Geocoding in the Registration process. Watch the video.', 'Mar 1st, 2024'], 
                  ['How to validate Digital Signature affixed to the downloaded document from the GST Portal?', 'Feb 27th, 2024'], 
                  ['How to utilise Cash/ITC for payment of demand? Watch video...', 'Feb 16th, 2024']
                ].map(([title, date], i) => (
                  <div className="official-media-item" key={i} onClick={() => setLocation("/services/help/media")}>
                    <h3>{title}</h3>
                    <p>Uploaded On: {date}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </main>


      <footer className="site-footer"><div className="footer-grid">{[['About GST', 'GST Council Structure', 'GST History'], ['Website Policies', 'Website Policy', 'Terms and Conditions', 'Hyperlink Policy', 'Disclaimer'], ['Related Sites', 'Central Board of Indirect Taxes and Customs', 'State Tax Websites', 'National Portal'], ['Help and Taxpayer Facilities', 'System Requirements', 'GST Knowledge Portal', 'GST Media', 'Site Map', 'Grievance Nodal Officers', 'Free Accounting and Billing Services', 'GST Suvidha Providers'], ['Contact Us', 'Help Desk Number:', '1800-103-4786', 'Log/Track Your Issues', 'Grievance Redressal Portal for GST'], ['Stay Connected', 'social']].map(([heading, ...items]) => <div className="footer-col" key={heading}><h3>{heading}</h3>{items.map((item) => item === 'social' ? <div className="socials" key={item}><X size={17} /><Youtube size={17} /><Linkedin size={17} /><Instagram size={17} /></div> : <span key={item} onClick={() => setLocation(item.includes("Policy") ? "/policies/website" : item.includes("Disclaimer") ? "/policies/disclaimer" : "/services/quicklinks/services")} style={{ cursor: "pointer" }}>{item}</span>)}</div>)}</div><div className="footer-bar"><span>© 2026 Goods and Services Tax Network. All Rights Reserved.</span><span>Site Last Updated on Aug 11, 2026</span></div></footer><button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>
      <GstChatbot />
    </div>
  );
}

function BarChartIcon() { return <svg className="bar-icon" viewBox="0 0 42 42" fill="none" aria-hidden="true"><path d="M9 32V21h6v11M18 32V13h6v19M27 32V7h6v25M6 34h29" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>; }
