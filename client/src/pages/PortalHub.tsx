/* GST public route template — reusable shell for the wider website redesign. */
import { useLocation } from "wouter";
import { ArrowUpRight, BookOpen, ChevronDown, ChevronRight, CircleHelp, FileArchive, FileText, Home as HomeIcon, Info, Landmark, LockKeyhole, Newspaper, Search, ShieldCheck, UserRound, UsersRound, Wrench } from "lucide-react";
import { Link } from "wouter";
import { useEffect } from "react";

function PortalNavigationClicks() {
  useEffect(() => {
    const routes: Record<string, string> = {
      Home: "/",
      Services: "/services/quicklinks/services",
      "GST Law": "/services/gstlaw/gstlawlist",
      Downloads: "/services/downloads",
      "Search Taxpayer": "/services/searchIRN",
      "▧  Help and Taxpayer Facilities": "/services/HelpandTaxpayer/HelpandTaxpayerfacilities",
      "e-Invoice": "/services/searchIRN",
      "News and Updates": "/services/advisory/advisoryandreleases",
    };
    const handleClick = (event: MouseEvent) => {
      const button = (event.target as HTMLElement).closest(".main-nav button");
      const label = button?.textContent?.trim();
      if (label && routes[label]) {
        document.querySelectorAll(".main-nav button").forEach((item) => item.classList.remove("active"));
        button?.classList.add("active");
        window.history.pushState({}, "", routes[label]);
        window.dispatchEvent(new PopStateEvent("popstate"));
      }
    };
    const currentPath = window.location.pathname;
    const activeLabel = Object.entries(routes).find(([, route]) => route === currentPath)?.[0];
    document.querySelectorAll(".main-nav button").forEach((item) => {
      item.classList.toggle("active", item.textContent?.trim() === activeLabel);
    });
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);
  return null;
}

const routeConfig: Record<string, { crumb: string; eyebrow: string; title: string; description: string; mark: React.ReactNode; note: string; cards: { title: string; description: string; icon: React.ReactNode; tone: string }[] }> = {
  services: { crumb: "Services", eyebrow: "SERVICES / PORTAL", title: "Services", description: "Access GST registration, payment, taxpayer, tracking, and e-invoice services from one clear workspace.", mark: <Wrench size={34}/>, note: "Choose a service to continue", cards: [{title:"Registration",description:"Apply for and manage GST registration services.",icon:<FileText size={22}/>,tone:"payment-icon-blue"},{title:"Payments",description:"Create challans, track payments, and report issues.",icon:<Landmark size={22}/>,tone:"payment-icon-teal"},{title:"User Services",description:"Access account and taxpayer-facing GST utilities.",icon:<UsersRound size={22}/>,tone:"payment-icon-purple"},{title:"Track Application Status",description:"Follow the progress of your submitted applications.",icon:<CircleHelp size={22}/>,tone:"payment-icon-green"},{title:"Search e-invoice / IRN",description:"Find and verify e-invoice and IRN details.",icon:<Search size={22}/>,tone:"payment-icon-blue"}] },
  gstlaw: { crumb: "GST Law", eyebrow: "KNOWLEDGE / GST LAW", title: "GST Law", description: "Browse acts, rules, notifications, circulars, and other legal resources in a structured format.", mark:<BookOpen size={34}/>, note:"Explore legal resources", cards:[{title:"GST Acts",description:"Read the principal GST acts and related legislation.",icon:<BookOpen size={22}/>,tone:"payment-icon-blue"},{title:"GST Rules",description:"Review rules and procedural guidance for GST compliance.",icon:<FileText size={22}/>,tone:"payment-icon-teal"},{title:"Notifications",description:"Browse the latest statutory notifications and amendments.",icon:<Newspaper size={22}/>,tone:"payment-icon-purple"},{title:"Circulars",description:"Find circulars and clarifications issued for taxpayers.",icon:<FileArchive size={22}/>,tone:"payment-icon-green"}] },
  downloads: { crumb:"Downloads", eyebrow:"RESOURCES / DOWNLOADS", title:"Downloads", description:"Find the latest GST utilities, forms, offline tools, and reference documents.", mark:<FileArchive size={34}/>, note:"Download official resources", cards:[{title:"Forms",description:"Access GST forms and printable application documents.",icon:<FileText size={22}/>,tone:"payment-icon-blue"},{title:"Offline Utilities",description:"Download tools for preparing returns and other filings.",icon:<Wrench size={22}/>,tone:"payment-icon-teal"},{title:"User Manuals",description:"Step-by-step guides for GST services and workflows.",icon:<BookOpen size={22}/>,tone:"payment-icon-purple"},{title:"System Requirements",description:"Review supported browsers and technical requirements.",icon:<Info size={22}/>,tone:"payment-icon-green"}] },
  help: { crumb:"Help and Taxpayer Facilities", eyebrow:"SUPPORT / TAXPAYER FACILITIES", title:"Help and Taxpayer Facilities", description:"Get guidance, system information, knowledge resources, and support for GST services.", mark:<CircleHelp size={34}/>, note:"Find the right support resource", cards:[{title:"GST Knowledge Portal",description:"Learn GST concepts, processes, and taxpayer obligations.",icon:<BookOpen size={22}/>,tone:"payment-icon-blue"},{title:"System Requirements",description:"Check device, browser, and technical requirements.",icon:<Wrench size={22}/>,tone:"payment-icon-teal"},{title:"GST Media",description:"Watch explainers and service guidance from GSTN.",icon:<Newspaper size={22}/>,tone:"payment-icon-purple"},{title:"Grievance Nodal Officers",description:"Find escalation contacts for taxpayer grievances.",icon:<UsersRound size={22}/>,tone:"payment-icon-green"}] },
  news: { crumb:"News and Updates", eyebrow:"UPDATES / GST NETWORK", title:"News and Updates", description:"Stay informed with advisories, releases, announcements, and important GST changes.", mark:<Newspaper size={34}/>, note:"Browse the latest updates", cards:[{title:"Advisories",description:"Read current guidance and operational advisories.",icon:<Info size={22}/>,tone:"payment-icon-blue"},{title:"News Releases",description:"Review announcements and GST network updates.",icon:<Newspaper size={22}/>,tone:"payment-icon-teal"},{title:"Due Date Updates",description:"Keep track of filing dates and compliance changes.",icon:<FileText size={22}/>,tone:"payment-icon-purple"},{title:"GST Media",description:"Watch the latest videos and explainers.",icon:<BookOpen size={22}/>,tone:"payment-icon-green"}] },
  policies: { crumb:"Website Policies", eyebrow:"INFORMATION / WEBSITE POLICIES", title:"Website Policies", description:"Review the policies that guide access, use, and linking across the GST website.", mark:<ShieldCheck size={34}/>, note:"Read website policies", cards:[{title:"Website Policy",description:"Understand the principles governing this website.",icon:<ShieldCheck size={22}/>,tone:"payment-icon-blue"},{title:"Terms and Conditions",description:"Review the terms for using GST online services.",icon:<FileText size={22}/>,tone:"payment-icon-teal"},{title:"Hyperlink Policy",description:"Learn how GST website links may be used and referenced.",icon:<ArrowUpRight size={22}/>,tone:"payment-icon-purple"},{title:"Disclaimer",description:"Read important notices about information and external links.",icon:<Info size={22}/>,tone:"payment-icon-green"}] },
  contact: { crumb:"Contact Us", eyebrow:"SUPPORT / CONTACT", title:"Contact Us", description:"Find help desk details, grievance support, and official channels for GST assistance.", mark:<UsersRound size={34}/>, note:"Get in touch with GST support", cards:[{title:"Help Desk",description:"Call 1800-103-4786 for GST assistance.",icon:<CircleHelp size={22}/>,tone:"payment-icon-blue"},{title:"Grievance Redressal",description:"Log or track an issue through the grievance portal.",icon:<Info size={22}/>,tone:"payment-icon-teal"},{title:"GSTN Offices",description:"Find official organisational and support information.",icon:<Landmark size={22}/>,tone:"payment-icon-purple"},{title:"Social Channels",description:"Follow official GSTN updates across social platforms.",icon:<Newspaper size={22}/>,tone:"payment-icon-green"}] },
};

Object.values(routeConfig).forEach((config) => {
  config.mark = <><PortalNavigationClicks />{config.mark}</>;
});

function getKey(){const path=window.location.pathname; if(path.includes('/gstlaw'))return 'gstlaw'; if(path.includes('/downloads'))return 'downloads'; if(path.includes('/HelpandTaxpayer'))return 'help'; if(path.includes('/advisory'))return 'news'; if(path.includes('/policies'))return 'policies'; if(path.includes('/contact'))return 'contact'; return 'services';}

export default function PortalHub(){const config=routeConfig[getKey()]; const [_, setLocation] = useLocation();

const handleCardClick = (title) => {
  if (title === "Registration") setLocation("/services/quicklinks/registration");
  else if (title === "Payments") setLocation("/services/quicklinks/payments");
  else if (title === "Track Application Status") setLocation("/services/arnstatus");
  else if (title === "Search e-invoice / IRN") setLocation("/services/searchIRN");
  else if (title === "User Services") setLocation("/services/quicklinks/userservices");
  else if (title === "GST Acts") setLocation("/services/gstlaw/acts");
  else if (title === "GST Rules") setLocation("/services/gstlaw/rules");
  else if (title === "Notifications") setLocation("/services/gstlaw/notifications");
  else if (title === "Circulars") setLocation("/services/gstlaw/circulars");
  else if (title === "Forms") setLocation("/services/downloads/forms");
  else if (title === "Offline Utilities") setLocation("/services/downloads/offline_utilities");
  else if (title === "User Manuals") setLocation("/services/downloads/user_manuals");
  else if (title === "System Requirements") setLocation("/services/downloads/system_requirements");
  else if (title === "GST Knowledge Portal") setLocation("/services/help/knowledge");
  else if (title === "GST Media") setLocation("/services/help/media");
  else if (title === "Grievance Nodal Officers") setLocation("/services/help/grievance");
  else if (title === "Advisories") setLocation("/services/news/advisories");
  else if (title === "News Releases") setLocation("/services/news/news");
  else if (title === "Due Date Updates") setLocation("/services/news/duedates");
  else setLocation("/404");
};
 return <div className="gst-app portal-page"><header className="site-header"><div className="utility-bar"><div className="brand-lockup" onClick={() => setLocation("/")} style={{ cursor: "pointer" }}><div className="civic-mark"><ShieldCheck size={22} strokeWidth={2.5}/></div><div><div className="brand-name">Goods and Services Tax</div><div className="brand-subtitle">Government of India, States and Union Territories</div></div></div><div className="utility-actions"><span>Skip to Main Content</span><span>|</span><span>A+</span><span>A</span><span>A-</span><span>|</span><span className="contrast">◐</span><button className="register" onClick={() => setLocation("/services/quicklinks/registration")}><UserRound size={14}/> Register</button><button className="login" onClick={() => setLocation("/services/quicklinks/registration")}><LockKeyhole size={13}/> Login</button></div></div><nav className="main-nav"><button className="home-tab" onClick={() => setLocation("/")}><HomeIcon size={15}/> Home</button>{[
    ['Services', '/services/quicklinks/services'], 
    ['GST Law', '/services/gstlaw/gstlawlist'], 
    ['Downloads', '/services/downloads'], 
    ['Search Taxpayer', '/services/searchIRN']
  ].map(([item, path]) => (
    <button className="nav-item" key={item} onClick={() => setLocation(path)}>
      {item}
      <ChevronDown size={13} />
    </button>
  ))}<button className="nav-item" onClick={() => setLocation("/services/HelpandTaxpayer/HelpandTaxpayerfacilities")}>▧&nbsp; Help and Taxpayer Facilities</button><button className="nav-item" onClick={() => setLocation("/services/quicklinks/services")}>e-Invoice</button><button className="nav-item" onClick={() => setLocation("/services/advisory/advisoryandreleases")}>News and Updates</button><div className="nav-search"><span>Search...</span><Search size={16}/></div></nav></header><main className="portal-shell"><div className="crumbs"><button onClick={() => setLocation("/")}><HomeIcon size={13}/> Home</button><ChevronRight size={13}/><span>{config.crumb}</span></div><section className="portal-hero"><div><span className="eyebrow">{config.eyebrow}</span><h1>{config.title}</h1><p>{config.description}</p></div><div className="portal-hero-mark">{config.mark}<span>Trusted<br/>Digital Services</span></div></section><section className="portal-content"><div className="section-intro"><div><span className="eyebrow">GST NETWORK</span><h2>{config.title} Quick Links</h2><p>{config.note} through the GST portal.</p></div><div className="help-note"><Info size={17}/><span>Need assistance?<b>Visit Help and Taxpayer Facilities.</b></span></div></div><div className="portal-card-grid">{config.cards.map(card=><button className="payment-card portal-card" key={card.title} onClick={() => handleCardClick(card.title)}><div className={`registration-icon ${card.tone}`}>{card.icon}</div><div className="registration-card-copy"><h3>{card.title}</h3><p>{card.description}</p><span>Open section <ArrowUpRight size={14}/></span></div><ChevronRight className="registration-chevron" size={18}/></button>)}</div></section><section className="portal-note"><div><h3>One portal. Clearer public services.</h3><p>Use the GST navigation above to move between services, resources, help, and updates.</p></div><button onClick={() => setLocation("/")}>Back to GST Home <ArrowUpRight size={15}/></button></section></main><footer className="site-footer"><div className="footer-grid">{[['About GST','GST Council Structure','GST History'],['Website Policies','Website Policy','Terms and Conditions','Hyperlink Policy','Disclaimer'],['Related Sites','Central Board of Indirect Taxes and Customs','State Tax Websites','National Portal'],['Help and Taxpayer Facilities', 'System Requirements', 'GST Knowledge Portal', 'GST Media', 'Site Map', 'Grievance Nodal Officers', 'Free Accounting and Billing Services', 'GST Suvidha Providers'],['Contact Us','Help Desk Number:','1800-103-4786','Log/Track Your Issues','Grievance Redressal Portal for GST'],['Stay Connected','social']].map(([heading,...items])=><div className="footer-col" key={heading}><h3>{heading}</h3>{items.map(item=>item==='social'?<div className="socials" key={item}><span>𝕏</span><span>▶</span><span>in</span><span>◎</span></div>:<span key={item} onClick={() => setLocation(item.includes("Policy") ? "/policies/website" : item.includes("Disclaimer") ? "/policies/disclaimer" : "/services/quicklinks/services")} style={{ cursor: "pointer" }}>{item}</span>)}</div>)}</div><div className="footer-bar"><span>© 2026 Goods and Services Tax Network. All Rights Reserved.</span><span>Site Last Updated on Aug 11, 2026</span></div></footer><button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button></div>}
