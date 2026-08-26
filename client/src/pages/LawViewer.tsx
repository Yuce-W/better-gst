import { ArrowRight, ShieldCheck, Home as HomeIcon, ChevronRight, LockKeyhole, UserRound, Download, FileText, Search } from "lucide-react";
import { useLocation, useRoute } from "wouter";
import gstLogo from "../../../better-gst/logo.png";

export default function LawViewer() {
  const [, setLocation] = useLocation();
  const [match, params] = useRoute("/services/gstlaw/:type");
  
  const typeMap: Record<string, { title: string, desc: string }> = {
    acts: { title: "GST Acts", desc: "Read the principal GST acts and related legislation." },
    rules: { title: "GST Rules", desc: "Review rules and procedural guidance for GST compliance." },
    notifications: { title: "Notifications", desc: "Browse the latest statutory notifications and amendments." },
    circulars: { title: "Circulars", desc: "Find circulars and clarifications issued for taxpayers." }
  };

  const lawType = params?.type || "acts";
  const { title, desc } = typeMap[lawType] || typeMap.acts;

  const mockDocuments = [
    { id: "01", date: "15-Aug-2026", title: `Central Goods and Services Tax (${title}) Amendment, 2026`, size: "1.2 MB" },
    { id: "02", date: "22-Jul-2026", title: `Integrated Goods and Services Tax (${title}) Updates`, size: "845 KB" },
    { id: "03", date: "10-Jun-2026", title: `Union Territory Goods and Services Tax (${title}) Revision`, size: "2.1 MB" },
    { id: "04", date: "05-May-2026", title: `Goods and Services Tax (Compensation to States) ${title}`, size: "920 KB" },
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
          <button onClick={() => setLocation("/services/gstlaw/gstlawlist")}>GST Law</button><ChevronRight size={13}/>
          <span>{title}</span>
        </div>

        <section className="portal-content" style={{ marginTop: "20px", maxWidth: "900px", marginLeft: "auto", marginRight: "auto", padding: "40px" }}>
          <div className="section-intro" style={{ marginBottom: "30px", borderBottom: "1px solid #edf2f8", paddingBottom: "20px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div>
              <span className="eyebrow" style={{ color: "#1b6dc3", fontWeight: 800, fontSize: "14px", letterSpacing: "1px", display: "block", marginBottom: "8px" }}>LEGAL RESOURCES</span>
              <h2 style={{ fontSize: "28px", color: "#0b2e68", margin: 0, fontWeight: 700, letterSpacing: "-0.5px" }}>{title}</h2>
              <p style={{ color: "#4e6581", marginTop: "8px", fontSize: "15px" }}>{desc}</p>
            </div>
            <div style={{ display: "flex", gap: "12px" }}>
              <div style={{ position: "relative" }}>
                <Search size={16} color="#6b7e96" style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }} />
                <input type="text" placeholder="Search documents..." style={{ padding: "10px 16px 10px 36px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "14px", outline: "none", width: "220px" }} />
              </div>
              <select style={{ padding: "10px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "14px", outline: "none", background: "#fff", cursor: "pointer" }}>
                <option>2026</option>
                <option>2025</option>
                <option>2024</option>
              </select>
            </div>
          </div>

          <div style={{ border: "1px solid #dce8f5", borderRadius: "8px", overflow: "hidden", background: "#fff" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
              <thead>
                <tr style={{ background: "#f4f7fb", borderBottom: "2px solid #dce8f5" }}>
                  <th style={{ padding: "16px 20px", fontSize: "13px", fontWeight: 700, color: "#153965", textTransform: "uppercase", letterSpacing: "0.5px" }}>S.No.</th>
                  <th style={{ padding: "16px 20px", fontSize: "13px", fontWeight: 700, color: "#153965", textTransform: "uppercase", letterSpacing: "0.5px" }}>Date</th>
                  <th style={{ padding: "16px 20px", fontSize: "13px", fontWeight: 700, color: "#153965", textTransform: "uppercase", letterSpacing: "0.5px" }}>Document Title</th>
                  <th style={{ padding: "16px 20px", fontSize: "13px", fontWeight: 700, color: "#153965", textTransform: "uppercase", letterSpacing: "0.5px", textAlign: "right" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {mockDocuments.map((doc, i) => (
                  <tr key={doc.id} style={{ borderBottom: i === mockDocuments.length - 1 ? "none" : "1px solid #edf2f8" }}>
                    <td style={{ padding: "16px 20px", fontSize: "15px", color: "#4e6581" }}>{doc.id}</td>
                    <td style={{ padding: "16px 20px", fontSize: "15px", color: "#153965", fontWeight: 500 }}>{doc.date}</td>
                    <td style={{ padding: "16px 20px", fontSize: "15px", color: "#153965" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <FileText size={18} color="#d93025" />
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
          </div>
          
          <div style={{ marginTop: "20px", display: "flex", justifyContent: "space-between", alignItems: "center", color: "#6b7e96", fontSize: "14px" }}>
            <span>Showing 1 to 4 of 24 entries</span>
            <div style={{ display: "flex", gap: "4px" }}>
              <button style={{ padding: "6px 12px", border: "1px solid #c5d0e0", background: "#fff", borderRadius: "4px", cursor: "pointer" }}>Previous</button>
              <button style={{ padding: "6px 12px", border: "1px solid #0864d8", background: "#0864d8", color: "#fff", borderRadius: "4px", cursor: "pointer" }}>1</button>
              <button style={{ padding: "6px 12px", border: "1px solid #c5d0e0", background: "#fff", borderRadius: "4px", cursor: "pointer" }}>2</button>
              <button style={{ padding: "6px 12px", border: "1px solid #c5d0e0", background: "#fff", borderRadius: "4px", cursor: "pointer" }}>Next</button>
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
