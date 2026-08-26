import { ArrowRight, ShieldCheck, Home as HomeIcon, ChevronRight, LockKeyhole, UserRound } from "lucide-react";
import { useLocation } from "wouter";
import gstLogo from "../../../better-gst/logo.png";

export default function TrackStatusForm() {
  const [, setLocation] = useLocation();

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
          <button onClick={() => setLocation("/services/quicklinks/services")}>Services</button><ChevronRight size={13}/>
          <button onClick={() => setLocation("/services/quicklinks/registration")}>Registration</button><ChevronRight size={13}/>
          <span>Track Application Status</span>
        </div>

        <section className="portal-content" style={{ marginTop: "20px", maxWidth: "700px", marginLeft: "auto", marginRight: "auto", padding: "40px" }}>
          <div className="section-intro" style={{ marginBottom: "30px", borderBottom: "1px solid #edf2f8", paddingBottom: "20px" }}>
            <div>
              <span className="eyebrow" style={{ color: "#1b6dc3", fontWeight: 800, fontSize: "14px", letterSpacing: "1px", display: "block", marginBottom: "8px" }}>TRACKING</span>
              <h2 style={{ fontSize: "28px", color: "#0b2e68", margin: 0, fontWeight: 700, letterSpacing: "-0.5px" }}>Track Application Status</h2>
              <p style={{ color: "#4e6581", marginTop: "8px", fontSize: "15px" }}>Track the status of your registration application by ARN or SRN.</p>
            </div>
          </div>

          <form className="gst-form" style={{ display: "flex", flexDirection: "column", gap: "24px" }} onSubmit={(e) => { e.preventDefault(); setLocation("/404"); }}>
            
            <div style={{ display: "flex", gap: "24px", marginBottom: "10px" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 600, color: "#153965", cursor: "pointer" }}>
                <input type="radio" name="trackType" defaultChecked style={{ accentColor: "#0864d8", width: "18px", height: "18px" }} /> ARN
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 600, color: "#6b7e96", cursor: "pointer" }}>
                <input type="radio" name="trackType" style={{ accentColor: "#0864d8", width: "18px", height: "18px" }} /> SRN
              </label>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Enter ARN <span style={{ color: "#d93025" }}>*</span></label>
              <input type="text" placeholder="Application Reference Number" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", textTransform: "uppercase" }} required />
            </div>

            <div style={{ background: "#f4f7fb", padding: "16px", borderRadius: "8px", border: "1px solid #dce8f5", display: "flex", alignItems: "center", gap: "16px", marginTop: "10px" }}>
              <div style={{ background: "#fff", padding: "10px 20px", border: "1px solid #aec8e4", borderRadius: "4px", fontSize: "20px", fontWeight: 800, letterSpacing: "4px", color: "#0645c2", userSelect: "none" }}>1 0 7 2 5</div>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "13px", fontWeight: 600, color: "#153965" }}>Enter Characters you see <span style={{ color: "#d93025" }}>*</span></label>
                <input type="text" placeholder="Type here" style={{ width: "100%", padding: "10px 14px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", outline: "none" }} required />
              </div>
            </div>

            <div style={{ borderTop: "1px solid #edf2f8", margin: "10px 0", paddingTop: "24px", display: "flex", justifyContent: "flex-end" }}>
              <button type="submit" style={{ background: "#0864d8", color: "#fff", padding: "12px 32px", borderRadius: "6px", fontWeight: 700, fontSize: "15px", display: "flex", alignItems: "center", gap: "10px", border: "none", cursor: "pointer", boxShadow: "0 3px 8px rgba(8, 100, 216, 0.25)" }}>
                Search <ArrowRight size={16} />
              </button>
            </div>
          </form>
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
