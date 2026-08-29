import { ShieldCheck, Info, ArrowLeft, Home as HomeIcon } from "lucide-react";
import { useLocation } from "wouter";
import PortalNav from "../components/PortalNav";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div className="gst-app portal-page" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header className="site-header">
        <div className="utility-bar">
          <div className="brand-lockup" onClick={() => setLocation("/")} style={{ cursor: "pointer" }}>
            <div className="civic-mark"><img src="/logo.png" alt="Emblem" /></div>
            <div>
              <div className="brand-name">Goods and Services Tax</div>
              <div className="brand-subtitle">Government of India, States and Union Territories</div>
            </div>
          </div>
        </div>
        <PortalNav />
      </header>

      <main className="portal-shell" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "60px 20px" }}>
        <div style={{ maxWidth: "600px", width: "100%", background: "#fff", border: "1px solid #e5edf7", borderRadius: "12px", padding: "40px", boxShadow: "0 8px 30px rgba(50, 87, 123, 0.08)", textAlign: "center" }}>
          <div style={{ width: "64px", height: "64px", background: "#f0f7ff", borderRadius: "50%", color: "#0864d8", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
            <Info size={32} />
          </div>
          <h1 style={{ fontSize: "24px", color: "#0b2e68", marginBottom: "12px", fontWeight: 800 }}>Prototype Simulation</h1>
          <p style={{ fontSize: "16px", color: "#4b6381", lineHeight: 1.6, marginBottom: "32px" }}>
            This action is part of a complex backend flow (e.g. Identity Verification, Payment Gateway, or Application Processing) which has been mocked for this hackathon demonstration. 
            <br /><br />
            In the full production environment, this would securely connect to the GST Network infrastructure.
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
            <button 
              onClick={() => window.history.back()}
              style={{ background: "#f4f7fb", color: "#183e79", padding: "12px 24px", borderRadius: "6px", fontWeight: 700, display: "flex", alignItems: "center", gap: "8px", border: "1px solid #dce8f5" }}
            >
              <ArrowLeft size={16} /> Go Back
            </button>
            <button 
              onClick={() => setLocation("/")}
              style={{ background: "#0864d8", color: "#fff", padding: "12px 24px", borderRadius: "6px", fontWeight: 700, display: "flex", alignItems: "center", gap: "8px", border: "none", boxShadow: "0 3px 8px rgba(8, 100, 216, 0.25)" }}
            >
              <HomeIcon size={16} /> Return to Home
            </button>
          </div>
        </div>
      </main>

      <footer className="site-footer">
        <div className="footer-bar" style={{ padding: "16px 10.5%" }}>
          <span>© 2026 Goods and Services Tax Network. All Rights Reserved.</span>
          <span>Prototype Mode</span>
        </div>
      </footer>
    </div>
  );
}
