import { useState } from "react";
import { ArrowUpRight, ChevronRight, Home as HomeIcon, LockKeyhole, UserRound, Info, X } from "lucide-react";
import { useLocation } from "wouter";

export default function UserServices() {
  const [, setLocation] = useLocation();
  const [modalOpen, setModalOpen] = useState<string | null>(null);

  const services = [
    { title: "My Profile", desc: "View and update your registration profile.", tone: "blue" },
    { title: "Returns", desc: "Access your return dashboard and transition forms.", tone: "teal" },
    { title: "Ledgers", desc: "View Electronic Liability, Cash, and Credit Ledgers.", tone: "indigo" },
    { title: "Notices and Orders", desc: "View notices and orders issued by Tax Authorities.", tone: "red" },
    { title: "Refunds", desc: "Track and manage refund applications.", tone: "amber" },
    { title: "User Administration", desc: "Manage authorized signatories and users.", tone: "purple" },
    { title: "Download Certificates", desc: "Download Registration and other certificates.", tone: "gray" },
  ];

  return (
    <div className="gst-app portal-page">
      

      <main className="portal-shell">
        <div className="crumbs">
          <button onClick={() => setLocation("/")}><HomeIcon size={13}/> Home</button><ChevronRight size={13}/>
          <span>User Services</span>
        </div>

        <section className="portal-content" style={{ marginTop: "20px", maxWidth: "1000px", marginLeft: "auto", marginRight: "auto", padding: "20px" }}>
          
          <div className="section-intro" style={{ marginBottom: "30px", borderBottom: "1px solid var(--border-light)", paddingBottom: "20px" }}>
            <div>
              <span className="eyebrow" style={{ color: "var(--accent-light)", fontWeight: 800, fontSize: "14px", letterSpacing: "1px", display: "block", marginBottom: "8px" }}>SERVICES</span>
              <h2 style={{ fontSize: "28px", color: "var(--heading-dark)", margin: 0, fontWeight: 700, letterSpacing: "-0.5px" }}>User Services</h2>
              <p style={{ color: "var(--text-secondary)", marginTop: "8px", fontSize: "15px" }}>Access all your taxpayer utilities and tools below.</p>
            </div>
            <div className="help-note">
              <Info size={17}/>
              <span>Some services require login.<b>Please login to access all features.</b></span>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
            {services.map((svc) => (
              <button 
                key={svc.title}
                onClick={() => setModalOpen(svc.title)}
                style={{ background: "var(--bg-card)", border: "1px solid #c5d0e0", borderRadius: "8px", padding: "24px", textAlign: "left", cursor: "pointer", display: "flex", flexDirection: "column", gap: "12px", transition: "transform 0.2s", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'none'}
              >
                <h3 style={{ fontSize: "18px", color: "var(--text-primary)", margin: 0 }}>{svc.title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "14px", margin: 0, lineHeight: "1.5" }}>{svc.desc}</p>
                <div style={{ marginTop: "auto", color: "var(--accent-blue)", fontSize: "14px", fontWeight: 600, display: "flex", alignItems: "center", gap: "4px" }}>Open <ArrowUpRight size={14}/></div>
              </button>
            ))}
          </div>
        </section>
      </main>

      {modalOpen && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(11, 46, 104, 0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "20px" }}>
          <div style={{ background: "var(--bg-card)", width: "100%", maxWidth: "500px", borderRadius: "12px", overflow: "hidden", boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}>
            <div style={{ padding: "20px", borderBottom: "1px solid var(--border-light)", display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--bg-highlight)" }}>
              <h3 style={{ margin: 0, fontSize: "18px", color: "var(--heading-dark)" }}>{modalOpen}</h3>
              <button onClick={() => setModalOpen(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><X size={20}/></button>
            </div>
            <div style={{ padding: "30px 20px", textAlign: "center" }}>
              <div style={{ padding: "16px", background: "var(--bg-yellow-tint)", borderLeft: "4px solid #fbc02d", color: "#827717", fontSize: "14px", marginBottom: "20px", textAlign: "left" }}>
                <strong>Demo Mode:</strong> The '{modalOpen}' module is simulated.
              </div>
              <p style={{ color: "var(--text-secondary)", lineHeight: "1.6", marginBottom: "24px" }}>
                This is a local demonstration clone. In the real portal, this would display the detailed view for {modalOpen}.
              </p>
              <button onClick={() => setModalOpen(null)} style={{ background: "var(--accent-blue)", color: "#fff", padding: "10px 24px", borderRadius: "6px", fontWeight: 700, border: "none", cursor: "pointer" }}>Close Window</button>
            </div>
          </div>
        </div>
      )}

      <footer className="site-footer">
        <div className="footer-bar">
          <span>© 2026 Goods and Services Tax Network. All Rights Reserved.</span>
          <span>Site Last Updated on Aug 11, 2026</span>
        </div>
      </footer>
    </div>
  );
}
