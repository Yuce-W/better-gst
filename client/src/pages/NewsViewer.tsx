import { ShieldCheck, Home as HomeIcon, ChevronRight, LockKeyhole, UserRound, Search, Calendar, Bell, Info } from "lucide-react";
import { useLocation, useRoute } from "wouter";
import gstLogo from "../../../better-gst/logo.png";

export default function NewsViewer() {
  const [, setLocation] = useLocation();
  const [match, params] = useRoute("/services/news/:type");
  
  const typeMap: Record<string, { title: string, desc: string }> = {
    advisories: { title: "Advisories", desc: "Read current guidance and operational advisories." },
    news: { title: "News Releases", desc: "Review announcements and GST network updates." },
    duedates: { title: "Due Date Updates", desc: "Keep track of filing dates and compliance changes." }
  };

  const newsType = params?.type || "advisories";
  const { title, desc } = typeMap[newsType] || typeMap.advisories;

  const mockNews = [
    { date: "24 Aug 2026", title: "Advisory on GSTR-1/IFF: Introduction of New Tables", tags: ["GSTR-1", "Filing"] },
    { date: "20 Aug 2026", title: "Update on Biometric-Based Aadhaar Authentication", tags: ["Registration", "Security"] },
    { date: "15 Aug 2026", title: "Advisory for Taxpayers on the New Invoice Management System (IMS)", tags: ["IMS", "E-Invoice"] },
    { date: "10 Aug 2026", title: "Changes in GSTR-3B Auto-Population logic for ITC", tags: ["GSTR-3B", "ITC"] }
  ];
  
  const mockDueDates = [
    { date: "20 Sep 2026", title: "GSTR-3B for August 2026 (Normal Taxpayers)", priority: "High" },
    { date: "11 Sep 2026", title: "GSTR-1 for August 2026", priority: "High" },
    { date: "13 Sep 2026", title: "GSTR-6 for August 2026", priority: "Medium" },
    { date: "18 Sep 2026", title: "CMP-08 for Quarter ending Sep", priority: "Medium" }
  ];

  const items = newsType === "duedates" ? mockDueDates : mockNews;

  return (
    <div className="gst-app portal-page">
      <header className="site-header">
        <div className="utility-bar">
          <div className="brand-lockup" onClick={() => setLocation("/")} style={{ cursor: "pointer" }}>
            <div className="civic-mark"><img src={gstLogo} alt="Goods and Services Tax logo" /></div>
            <div><div className="brand-name">Goods and Services Tax</div><div className="brand-subtitle">Government of India, States and Union Territories</div></div>
          </div>
          <div className="utility-actions">
            <span>Skip to Main Content</span><span>|</span><span>A+</span><span>A</span><span>A-</span><span>|</span><span className="contrast">◐</span>
            <button className="register" onClick={() => setLocation("/services/quicklinks/registration")}><UserRound size={14}/> Register</button>
            <button className="login" onClick={() => setLocation("/services/quicklinks/registration")}><LockKeyhole size={13}/> Login</button>
          </div>
        </div>
      </header>

      <main className="portal-shell">
        <div className="crumbs">
          <button onClick={() => setLocation("/")}><HomeIcon size={13}/> Home</button><ChevronRight size={13}/>
          <button onClick={() => setLocation("/services/advisory/advisoryandreleases")}>News and Updates</button><ChevronRight size={13}/>
          <span>{title}</span>
        </div>

        <section className="portal-content" style={{ marginTop: "20px", maxWidth: "900px", marginLeft: "auto", marginRight: "auto", padding: "40px" }}>
          <div className="section-intro" style={{ marginBottom: "30px", borderBottom: "1px solid #edf2f8", paddingBottom: "20px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div>
              <span className="eyebrow" style={{ color: "#1b6dc3", fontWeight: 800, fontSize: "14px", letterSpacing: "1px", display: "block", marginBottom: "8px" }}>ANNOUNCEMENTS</span>
              <h2 style={{ fontSize: "28px", color: "#0b2e68", margin: 0, fontWeight: 700, letterSpacing: "-0.5px" }}>{title}</h2>
              <p style={{ color: "#4e6581", marginTop: "8px", fontSize: "15px" }}>{desc}</p>
            </div>
            <div style={{ display: "flex", gap: "12px" }}>
              <div style={{ position: "relative" }}>
                <Search size={16} color="#6b7e96" style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }} />
                <input type="text" placeholder="Search..." style={{ padding: "10px 16px 10px 36px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "14px", outline: "none", width: "220px" }} />
              </div>
            </div>
          </div>

          <div style={{ background: "#fff", borderRadius: "8px", border: "1px solid #dce8f5" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {items.map((item, i) => (
                <div key={i} style={{ padding: "20px", borderBottom: i === items.length - 1 ? "none" : "1px solid #edf2f8", display: "flex", gap: "20px", cursor: "pointer", transition: "background 0.2s" }} onMouseEnter={(e) => e.currentTarget.style.background = '#f4f7fb'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'} onClick={() => setLocation("/404")}>
                  <div style={{ minWidth: "120px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontSize: "14px", fontWeight: 700, color: "#153965" }}>{item.date}</span>
                    {newsType === "duedates" ? (
                      <span style={{ fontSize: "12px", fontWeight: 600, color: item.priority === "High" ? "#d93025" : "#d97706", display: "flex", alignItems: "center", gap: "4px" }}>
                        <Calendar size={12} /> Due Date
                      </span>
                    ) : (
                      <span style={{ fontSize: "12px", color: "#6b7e96", display: "flex", alignItems: "center", gap: "4px" }}>
                        <Bell size={12} /> {newsType === "advisories" ? "Advisory" : "News"}
                      </span>
                    )}
                  </div>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
                    <h3 style={{ margin: 0, fontSize: "16px", color: "#0864d8", fontWeight: 600, lineHeight: "1.4" }}>{item.title}</h3>
                    {item.tags && (
                      <div style={{ display: "flex", gap: "8px" }}>
                        {item.tags.map(tag => (
                          <span key={tag} style={{ background: "#eef5fc", color: "#153965", padding: "4px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: 500 }}>{tag}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div>
                    <ChevronRight size={20} color="#c5d0e0" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-bar">
          <span>© 2026 Goods and Services Tax Network. All Rights Reserved.</span>
          <span>Site Last Updated on Aug 11, 2026</span>
        </div>
      </footer>
    </div>
  );
}
