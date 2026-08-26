import { ShieldCheck, Home as HomeIcon, ChevronRight, LockKeyhole, UserRound, Download, FileText, Search, Wrench, BookOpen, Monitor } from "lucide-react";
import { useLocation, useRoute } from "wouter";
import gstLogo from "../../../better-gst/logo.png";

export default function DownloadViewer() {
  const [, setLocation] = useLocation();
  const [match, params] = useRoute("/services/downloads/:type");
  
  const typeMap: Record<string, { title: string, desc: string }> = {
    forms: { title: "Forms", desc: "Access GST forms and printable application documents." },
    offline_utilities: { title: "Offline Utilities", desc: "Download tools for preparing returns and other filings." },
    user_manuals: { title: "User Manuals", desc: "Step-by-step guides for GST services and workflows." },
    system_requirements: { title: "System Requirements", desc: "Review supported browsers and technical requirements." }
  };

  const dlType = params?.type || "forms";
  const { title, desc } = typeMap[dlType] || typeMap.forms;

  const mockDocuments: Record<string, any[]> = {
    forms: [
      { id: "GST REG-01", date: "15-Aug-2026", title: "Application for Registration", size: "1.2 MB", icon: <FileText size={18} color="#d93025" /> },
      { id: "GST PMT-01", date: "22-Jul-2026", title: "Electronic Liability Register", size: "845 KB", icon: <FileText size={18} color="#d93025" /> },
      { id: "GST PMT-06", date: "10-Jun-2026", title: "Challan for deposit of goods and services tax", size: "2.1 MB", icon: <FileText size={18} color="#d93025" /> },
    ],
    offline_utilities: [
      { id: "V 3.1.8", date: "05-May-2026", title: "Returns Offline Tool (GSTR-1, GSTR-2)", size: "45 MB", icon: <Wrench size={18} color="#0864d8" /> },
      { id: "V 1.0.4", date: "12-Apr-2026", title: "ITC Matching Offline Tool", size: "22 MB", icon: <Wrench size={18} color="#0864d8" /> },
      { id: "V 2.2.0", date: "01-Mar-2026", title: "Transition Form (Tran-1) Offline Tool", size: "18 MB", icon: <Wrench size={18} color="#0864d8" /> },
    ],
    user_manuals: [
      { id: "M-01", date: "18-Feb-2026", title: "User Manual for New Registration", size: "4.5 MB", icon: <BookOpen size={18} color="#15803d" /> },
      { id: "M-02", date: "14-Jan-2026", title: "Step-by-Step Guide for Return Filing (GSTR-3B)", size: "6.2 MB", icon: <BookOpen size={18} color="#15803d" /> },
    ]
  };

  const sysReqs = [
    { component: "Operating System", spec: "Windows 7/8/10, macOS 10.12+, Linux (Ubuntu 16.04+)" },
    { component: "Browser", spec: "Google Chrome 80+, Mozilla Firefox 75+, Safari 13+, Edge 80+" },
    { component: "Java (For Offline Tools)", spec: "JRE 1.6 / JDK 1.6 or above" },
    { component: "Network", spec: "Stable broadband connection recommended (2Mbps+)" },
    { component: "Screen Resolution", spec: "1024 x 768 or higher" }
  ];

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
          <button onClick={() => setLocation("/services/downloads/downloads")}>Downloads</button><ChevronRight size={13}/>
          <span>{title}</span>
        </div>

        <section className="portal-content" style={{ marginTop: "20px", maxWidth: "900px", marginLeft: "auto", marginRight: "auto", padding: "40px" }}>
          <div className="section-intro" style={{ marginBottom: "30px", borderBottom: "1px solid #edf2f8", paddingBottom: "20px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div>
              <span className="eyebrow" style={{ color: "#1b6dc3", fontWeight: 800, fontSize: "14px", letterSpacing: "1px", display: "block", marginBottom: "8px" }}>DOWNLOADS & INFO</span>
              <h2 style={{ fontSize: "28px", color: "#0b2e68", margin: 0, fontWeight: 700, letterSpacing: "-0.5px" }}>{title}</h2>
              <p style={{ color: "#4e6581", marginTop: "8px", fontSize: "15px" }}>{desc}</p>
            </div>
            {dlType !== "system_requirements" && (
              <div style={{ display: "flex", gap: "12px" }}>
                <div style={{ position: "relative" }}>
                  <Search size={16} color="#6b7e96" style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }} />
                  <input type="text" placeholder="Search..." style={{ padding: "10px 16px 10px 36px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "14px", outline: "none", width: "220px" }} />
                </div>
              </div>
            )}
          </div>

          <div style={{ border: "1px solid #dce8f5", borderRadius: "8px", overflow: "hidden", background: "#fff" }}>
            {dlType === "system_requirements" ? (
              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                <thead>
                  <tr style={{ background: "#f4f7fb", borderBottom: "2px solid #dce8f5" }}>
                    <th style={{ padding: "16px 20px", fontSize: "13px", fontWeight: 700, color: "#153965", textTransform: "uppercase", letterSpacing: "0.5px", width: "250px" }}>Component</th>
                    <th style={{ padding: "16px 20px", fontSize: "13px", fontWeight: 700, color: "#153965", textTransform: "uppercase", letterSpacing: "0.5px" }}>Requirement Specification</th>
                  </tr>
                </thead>
                <tbody>
                  {sysReqs.map((req, i) => (
                    <tr key={req.component} style={{ borderBottom: i === sysReqs.length - 1 ? "none" : "1px solid #edf2f8" }}>
                      <td style={{ padding: "16px 20px", fontSize: "15px", color: "#153965", fontWeight: 600, display: "flex", alignItems: "center", gap: "10px" }}>
                        <Monitor size={16} color="#6b7e96" />
                        {req.component}
                      </td>
                      <td style={{ padding: "16px 20px", fontSize: "15px", color: "#4e6581" }}>{req.spec}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                <thead>
                  <tr style={{ background: "#f4f7fb", borderBottom: "2px solid #dce8f5" }}>
                    <th style={{ padding: "16px 20px", fontSize: "13px", fontWeight: 700, color: "#153965", textTransform: "uppercase", letterSpacing: "0.5px" }}>ID / Version</th>
                    <th style={{ padding: "16px 20px", fontSize: "13px", fontWeight: 700, color: "#153965", textTransform: "uppercase", letterSpacing: "0.5px" }}>Date</th>
                    <th style={{ padding: "16px 20px", fontSize: "13px", fontWeight: 700, color: "#153965", textTransform: "uppercase", letterSpacing: "0.5px" }}>Name</th>
                    <th style={{ padding: "16px 20px", fontSize: "13px", fontWeight: 700, color: "#153965", textTransform: "uppercase", letterSpacing: "0.5px", textAlign: "right" }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {(mockDocuments[dlType] || []).map((doc, i) => (
                    <tr key={doc.id} style={{ borderBottom: i === (mockDocuments[dlType] || []).length - 1 ? "none" : "1px solid #edf2f8" }}>
                      <td style={{ padding: "16px 20px", fontSize: "15px", color: "#4e6581" }}>{doc.id}</td>
                      <td style={{ padding: "16px 20px", fontSize: "15px", color: "#153965", fontWeight: 500 }}>{doc.date}</td>
                      <td style={{ padding: "16px 20px", fontSize: "15px", color: "#153965" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          {doc.icon}
                          {doc.title}
                        </div>
                      </td>
                      <td style={{ padding: "16px 20px", textAlign: "right" }}>
                        <button onClick={() => setLocation("/404")} style={{ background: "none", border: "1px solid #0864d8", color: "#0864d8", padding: "6px 12px", borderRadius: "4px", fontSize: "13px", fontWeight: 600, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                          <Download size={14} /> Download ({doc.size})
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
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
