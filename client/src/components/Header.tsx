import { ChevronDown, Globe2, Home as HomeIcon, LockKeyhole, Search, UserRound } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useTheme } from "../contexts/ThemeContext";

export default function Header() {
  const [location, setLocation] = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="brand-lockup" onClick={() => setLocation("/")} style={{ cursor: "pointer" }}>
          <div className="civic-mark"><img src="/logo.png" alt="Emblem" /></div>
          <div><div className="brand-name">Goods and Services Tax</div><div className="brand-subtitle">Government of India, States and Union Territories</div></div>
        </div>
        <div className="utility-actions">
          <span>Skip to Main Content</span><span>|</span><span>A+</span><span>A</span><span>A-</span><span>|</span>
          <button className="contrast" type="button" onClick={toggleTheme} aria-label="Toggle dark mode">◐</button>
          <button className="register" onClick={() => setLocation("/register")}><UserRound size={14} /> Register</button>
          <button className="login" onClick={() => setLocation("/login")}><LockKeyhole size={13} /> Login</button>
        </div>
      </div>
      <nav className="main-nav">
        <button className={`home-tab ${location === "/" ? "active" : ""}`} onClick={() => setLocation("/")}><Globe2 size={15} /> Home</button>
        {[
          ['Services', '/services/quicklinks/services'], 
          ['GST Law', '/services/gstlaw/gstlawlist'], 
          ['Downloads', '/services/downloads'], 
          ['Search Taxpayer', '/services/searchIRN']
        ].map(([item, path]) => (
          <button className={`nav-item ${location.includes(path) ? "active" : ""}`} key={item} onClick={() => setLocation(path)}>
            {item}
            
          </button>
        ))}
        <button className="nav-item" onClick={() => setLocation("/services/HelpandTaxpayer/HelpandTaxpayerfacilities")}>▧&nbsp; Help and Taxpayer Facilities</button>
        <button className="nav-item" onClick={() => setLocation("/services/searchIRN")}>e-Invoice</button>
        <button className="nav-item" onClick={() => setLocation("/services/advisory/advisoryandreleases")}>News and Updates</button>
        <div className="nav-search">
          <input type="search" placeholder="Search..." aria-label="Search" />
          <Search size={16} aria-hidden="true" />
        </div>
      </nav>
    </header>
  );
}
