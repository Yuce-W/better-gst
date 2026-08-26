import { ShieldCheck, Home as HomeIcon, ChevronRight, LockKeyhole, UserRound, Search, Book, PlayCircle, Users, ExternalLink } from "lucide-react";
import { useLocation, useRoute } from "wouter";
import gstLogo from "../../../better-gst/logo.png";
import indiaStates from "../data/indiaStates.json";
import { useState } from "react";

export default function HelpViewer() {
  const [, setLocation] = useLocation();
  const [match, params] = useRoute("/services/help/:type");
  
  const typeMap: Record<string, { title: string, desc: string }> = {
    knowledge: { title: "GST Knowledge Portal", desc: "Learn GST concepts, processes, and taxpayer obligations." },
    media: { title: "GST Media", desc: "Watch explainers and service guidance from GSTN." },
    grievance: { title: "Grievance Nodal Officers", desc: "Find escalation contacts for taxpayer grievances." }
  };

  const helpType = params?.type || "knowledge";
  const [searchQuery, setSearchQuery] = useState("");
  const { title, desc } = typeMap[helpType] || typeMap.knowledge;

  const faqs = [
    { q: "What is the threshold limit for GST registration?", a: "The threshold limit for normal category states is ₹40 Lakhs for goods and ₹20 Lakhs for services." },
    { q: "How to reset my GST Portal password?", a: "Click on 'Forgot Password' on the login screen, enter your Username, and verify via OTP sent to your registered email and mobile." },
    { q: "What is the penalty for late filing of GSTR-3B?", a: "Late fee is ₹50 per day (₹20 for nil returns) subject to a maximum cap based on turnover." }
  ];

  const videos = [
    { title: "How to file GST TCS Return : GSTR 8 : Explained by GSTN", duration: "5:54", id: "R266zR31l-4" },
    { title: "How to file GSTR 11 & GST RFD 10 by UIN, Embassies, Consulates : GSTN official", duration: "8:12", id: "J3m-oHw4Z44" },
    { title: "Webinar on Revamped e-Invoice Master Portal", duration: "1:22:15", id: "7_WpzM9kQzI" },
    { title: "How to file payment-related grievances on the GST portal", duration: "1:00", id: "n3dK4H9l-5E" }
  ];


  const allStates = Object.keys(indiaStates);
  const officers = allStates.map(state => {
    const code = state.substring(0, 2).toLowerCase();
    const hash = state.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const fakeNames = ["R. K. Sharma", "S. K. Gupta", "M. N. Reddy", "V. B. Patel", "A. P. Singh", "T. R. Desai", "P. K. Das", "N. S. Rao", "L. M. Joshi"];
    const name = fakeNames[hash % fakeNames.length];
    return {
      state,
      name,
      email: `nodal.${code}@gst.gov.in`,
      phone: `0${(hash % 90) + 11}-2${hash % 9999 + 1000}XXXX`
    };
  });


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
          <button onClick={() => setLocation("/services/HelpandTaxpayer/HelpandTaxpayerfacilities")}>Help and Taxpayer Facilities</button><ChevronRight size={13}/>
          <span>{title}</span>
        </div>

        <section className="portal-content" style={{ marginTop: "20px", maxWidth: "900px", marginLeft: "auto", marginRight: "auto", padding: "40px" }}>
          <div className="section-intro" style={{ marginBottom: "30px", borderBottom: "1px solid #edf2f8", paddingBottom: "20px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div>
              <span className="eyebrow" style={{ color: "#1b6dc3", fontWeight: 800, fontSize: "14px", letterSpacing: "1px", display: "block", marginBottom: "8px" }}>TAXPAYER SUPPORT</span>
              <h2 style={{ fontSize: "28px", color: "#0b2e68", margin: 0, fontWeight: 700, letterSpacing: "-0.5px" }}>{title}</h2>
              <p style={{ color: "#4e6581", marginTop: "8px", fontSize: "15px" }}>{desc}</p>
            </div>
            {helpType !== "media" && (
              <div style={{ display: "flex", gap: "12px" }}>
                <div style={{ position: "relative" }}>
                  <Search size={16} color="#6b7e96" style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }} />
                  <input type="text" placeholder="Search state or officer..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ padding: "10px 16px 10px 36px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "14px", outline: "none", width: "220px" }} />
                </div>
              </div>
            )}
          </div>

          <div style={{ background: "#fff", borderRadius: "8px" }}>
            {helpType === "knowledge" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {faqs.map((faq, i) => (
                  <div key={i} style={{ border: "1px solid #dce8f5", borderRadius: "8px", padding: "20px" }}>
                    <h3 style={{ margin: "0 0 10px 0", fontSize: "16px", color: "#153965", display: "flex", alignItems: "center", gap: "10px" }}>
                      <Book size={18} color="#0864d8" /> {faq.q}
                    </h3>
                    <p style={{ margin: 0, fontSize: "15px", color: "#4e6581", paddingLeft: "28px", lineHeight: "1.5" }}>{faq.a}</p>
                  </div>
                ))}
              </div>
            )}

            {helpType === "media" && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                {videos.map((vid, i) => (
                  <div key={i} style={{ border: "1px solid #dce8f5", borderRadius: "8px", overflow: "hidden", cursor: "pointer" }} onClick={() => window.open(`https://www.youtube.com/watch?v=${vid.id}`, "_blank")}>
                    <div style={{ background: "#eef5fc", height: "180px", backgroundImage: `url(https://img.youtube.com/vi/${vid.id}/hqdefault.jpg)`, backgroundSize: "cover", backgroundPosition: "center", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                      <div style={{ background: "rgba(0,0,0,0.5)", width: "50px", height: "50px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <PlayCircle size={32} color="#fff" />
                      </div>
                      <span style={{ position: "absolute", bottom: "10px", right: "10px", background: "rgba(0,0,0,0.8)", color: "#fff", padding: "4px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: 600 }}>{vid.duration}</span>
                    </div>
                    <div style={{ padding: "16px" }}>
                      <h3 style={{ margin: 0, fontSize: "15px", color: "#153965", lineHeight: "1.4" }}>{vid.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {helpType === "grievance" && (
              <div style={{ border: "1px solid #dce8f5", borderRadius: "8px", overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                  <thead>
                    <tr style={{ background: "#f4f7fb", borderBottom: "2px solid #dce8f5" }}>
                      <th style={{ padding: "16px 20px", fontSize: "13px", fontWeight: 700, color: "#153965", textTransform: "uppercase" }}>State / Jurisdiction</th>
                      <th style={{ padding: "16px 20px", fontSize: "13px", fontWeight: 700, color: "#153965", textTransform: "uppercase" }}>Officer Name</th>
                      <th style={{ padding: "16px 20px", fontSize: "13px", fontWeight: 700, color: "#153965", textTransform: "uppercase" }}>Contact Details</th>
                      <th style={{ padding: "16px 20px", fontSize: "13px", fontWeight: 700, color: "#153965", textTransform: "uppercase", textAlign: "right" }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {officers.filter(off => off.state.toLowerCase().includes(searchQuery.toLowerCase()) || off.name.toLowerCase().includes(searchQuery.toLowerCase())).map((off, i) => (
                      <tr key={i} style={{ borderBottom: i === officers.length - 1 ? "none" : "1px solid #edf2f8" }}>
                        <td style={{ padding: "16px 20px", fontSize: "15px", color: "#153965", fontWeight: 600 }}>{off.state}</td>
                        <td style={{ padding: "16px 20px", fontSize: "15px", color: "#4e6581" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}><Users size={16} color="#6b7e96" /> {off.name}</div>
                        </td>
                        <td style={{ padding: "16px 20px", fontSize: "14px", color: "#4e6581" }}>
                          {off.email}<br/><span style={{ color: "#6b7e96" }}>{off.phone}</span>
                        </td>
                        <td style={{ padding: "16px 20px", textAlign: "right" }}>
                          <button onClick={() => setLocation("/404")} style={{ background: "none", border: "1px solid #0864d8", color: "#0864d8", padding: "6px 12px", borderRadius: "4px", fontSize: "13px", fontWeight: 600, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            File Grievance <ExternalLink size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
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
