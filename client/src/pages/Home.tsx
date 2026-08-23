/*
 * GST Dashboard Recreation — screenshot-grounded institutional editorial UI.
 * Preserve the deep-blue portal chrome, pale-blue content bands, compact card rhythm,
 * and the localized table treatment for Upcoming Due Dates.
 */
import {
  ArrowRight,
  BellRing,
  BookOpenCheck,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  ExternalLink,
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

function Panel({ title, icon, action, children, className = "" }: { title: string; icon: React.ReactNode; action?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`panel ${className}`}>
      <div className="panel-heading">
        <div className="panel-title"><span className="heading-icon">{icon}</span><h2>{title}</h2></div>
        {action && <button className="text-action">{action}<ArrowRight size={13} /></button>}
      </div>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <div className="gst-app">
      <header className="site-header">
        <div className="utility-bar">
          <div className="brand-lockup">
            <div className="civic-mark"><ShieldCheck size={22} strokeWidth={2.5} /></div>
            <div><div className="brand-name">Goods and Services Tax</div><div className="brand-subtitle">Government of India, States and Union Territories</div></div>
          </div>
          <div className="utility-actions"><span>Skip to Main Content</span><span>|</span><span>A+</span><span>A</span><span>A-</span><span>|</span><span className="contrast">◐</span><button className="register"><UserRound size={14} /> Register</button><button className="login"><LockKeyhole size={13} /> Login</button></div>
        </div>
        <nav className="main-nav">
          <Link href="/" className="home-tab active"><Globe2 size={15} /> Home</Link>
          <Link href="/services/quicklinks/services" className="nav-item">Services</Link><Link href="/services/gstlaw/gstlawlist" className="nav-item">GST Law</Link><Link href="/services/downloads" className="nav-item">Downloads</Link><Link href="/services/searchIRN" className="nav-item">Search Taxpayer</Link>
          <Link href="/services/HelpandTaxpayer/HelpandTaxpayerfacilities" className="nav-item">▧&nbsp; Help and Taxpayer Facilities</Link><Link href="/services/searchIRN" className="nav-item">e-Invoice</Link><Link href="/services/advisory/advisoryandreleases" className="nav-item">News and Updates</Link>
          <div className="nav-search"><span>Search...</span><Search size={16} /></div>
        </nav>
      </header>

      <main className="page-shell">
        <section className="hero">
          <button className="carousel-arrow left"><ChevronLeft size={19} /></button>
          <div className="hero-copy"><p className="eyebrow">GST NETWORK</p><h1>One Nation, One Tax<br /><em>Stronger Together</em></h1><p className="hero-text">Building a transparent, efficient and technology-driven GST ecosystem for a stronger India.</p><button className="primary-button">Explore Services <ArrowRight size={16} /></button></div>
          <div className="hex-cluster">{heroImages.map((src, i) => <div className={`hex-photo hex-${i + 1}`} key={src}><img src={src} alt="" /></div>)}<div className="hex-center"><BarChartIcon /><span>Seamless<br />Tax Experience</span></div></div>
          <button className="carousel-arrow right"><ChevronRight size={19} /></button><div className="carousel-dots"><span className="active" /><span /><span /></div>
        </section>

        <div className="top-grid">
          <Panel title="News and Updates" icon={<BellRing size={17} />} action="View All">
            <div className="news-list">{news.map((item) => <div className="news-row" key={item.day + item.title}><div className="date-chip"><strong>{item.month}</strong><b>{item.day}</b></div><p>{item.title}</p><span className={`tag tag-${item.tag.replace(/\W/g, '').toLowerCase()}`}>{item.tag}</span></div>)}</div><button className="below-action">View All Updates <ArrowRight size={14} /></button>
          </Panel>
          <Panel title="Popular Help Topics" icon={<CircleHelp size={18} />} action="View All">
            <div className="help-list">{['How do I register with GST?', 'How do I apply for refund?', 'How do I file returns?', 'How can I use Returns Offline Tool?', 'How do I file an appeal?', 'How do I file intimation about voluntary payment?'].map((x) => <button key={x}>{x}<ChevronRight size={14} /></button>)}</div><div className="contact-strip"><div><Headphones size={18} /><span>Help Desk Number:<b>1800-103-4786</b></span></div><div><MessageCircleMore size={18} /><span>Log/Track Your Issues here<b>Grievance Redressal ↗</b></span></div></div>
          </Panel>
          <Panel title="Quick Links" icon={<Link2 size={17} />}>
            <div className="quick-links">{['New Registration', 'Track Application Status', 'PTC/Non-PTC Transition', 'Know Your GSTIN', 'Verify Taxpayer Details', 'e-Invoice Login'].map((x) => <button key={x}><FileCheck2 size={14} />{x}<ChevronRight size={14} /></button>)}</div><button className="all-links">All Quick Links <ExternalLink size={14} /></button>
          </Panel>
        </div>

        <div className="bottom-grid">
          <Panel title="Upcoming Due Dates" icon={<CalendarDays size={17} />} action="Download PDF" className="due-panel">
            <div className="due-table-wrap"><table className="due-table"><thead><tr><th colSpan={1}>Monthly</th><th colSpan={1}>Quarterly</th><th colSpan={2}>Other Due Dates</th></tr></thead><tbody>{dueRows.map((row, ri) => <tr key={ri}>{row.map(([name, date], ci) => <td key={name}><span>{name}</span><strong>{date}</strong>{((ri === 0 && ci < 2) || (ri === 1 && ci < 2) || (ri === 2 && ci === 0)) && <small>ⓘ</small>}</td>)}</tr>)}</tbody></table></div><button className="below-action due-action">View All Due Dates <ArrowRight size={14} /></button>
          </Panel>
          <Panel title="GST Media" icon={<Video size={17} />} action="View All"><div className="media-list">{[['#0878d1', 'Know more about Map-based Geocoding in the Registration process. Watch the video.', '4:35'], ['#4a9e3f', 'How to validate Digital Signature affixed to the downloaded document from the GST Portal?', '3:12'], ['#8438c2', 'How to utilise Cash/ITC for payment of demand? Watch video.', '2:45']].map(([color, title, time], i) => <div className="media-row" key={title}><div className="media-thumb" style={{ background: color }}><Play size={13} fill="white" /><b>{time}</b></div><div><strong>{title}</strong><small>Uploaded on {i === 0 ? 'Mar 14, 2024' : i === 1 ? 'Feb 27, 2024' : 'Feb 16, 2024'}</small></div></div>)}</div></Panel>
        </div>
      </main>

      <footer className="site-footer"><div className="footer-grid">{[['About GST', 'GST Council Structure', 'GST History'], ['Website Policies', 'Website Policy', 'Terms and Conditions', 'Hyperlink Policy', 'Privacy Policy'], ['Related Sites', 'Central Board of Indirect Taxes and Customs', 'State Tax Websites', 'National Portal'], ['Help and Taxpayer Facilities', 'System Requirements', 'GST Knowledge Portal', 'GST Media'], ['Contact Us', 'Help Desk Number:', '1800-103-4786', 'Log/Track Your Issues', 'Grievance Redressal Portal for GST'], ['Stay Connected', 'social']].map(([heading, ...items]) => <div className="footer-col" key={heading}><h3>{heading}</h3>{items.map((item) => item === 'social' ? <div className="socials" key={item}><X size={17} /><Youtube size={17} /><Linkedin size={17} /><Instagram size={17} /></div> : <span key={item}>{item}</span>)}</div>)}</div><div className="footer-bar"><span>© 2026 Goods and Services Tax Network. All Rights Reserved.</span><span>Site Last Updated on Aug 11, 2026</span></div></footer><button className="back-top">↑</button>
    </div>
  );
}

function BarChartIcon() { return <svg className="bar-icon" viewBox="0 0 42 42" fill="none" aria-hidden="true"><path d="M9 32V21h6v11M18 32V13h6v19M27 32V7h6v25M6 34h29" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>; }
