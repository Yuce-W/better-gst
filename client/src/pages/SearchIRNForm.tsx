import { useState } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight, FileCheck2, Home as HomeIcon, LockKeyhole, Search, ShieldCheck, UserRound } from "lucide-react";
import { useLocation } from "wouter";
import ThemeToggle from "../components/ThemeToggle";
import PortalNav from "../components/PortalNav";

export default function SearchIRNForm() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<"search" | "result">("search");
  const [irnNumber, setIrnNumber] = useState("");
  const captchaCode = "57842"; // Static for UI consistency

  return (
    <div className="gst-app portal-page">
      <header className="site-header">
        <div className="utility-bar">
          <div className="brand-lockup" onClick={() => setLocation("/")} style={{ cursor: "pointer" }}>
            <div className="civic-mark"><img src="/logo.png" alt="Emblem" /></div>
            <div><div className="brand-name">Goods and Services Tax</div><div className="brand-subtitle">Government of India, States and Union Territories</div></div>
          </div>
          <div className="utility-actions">
            <ThemeToggle />
            <button className="register" onClick={() => setLocation("/services/quicklinks/registration")}><UserRound size={14}/> Register</button>
            <button className="login" onClick={() => setLocation("/services/quicklinks/registration")}><LockKeyhole size={13}/> Login</button>
          </div>
        </div>
        <PortalNav />
      </header>

      <main className="portal-shell">
        <div className="crumbs">
          <button onClick={() => setLocation("/")}><HomeIcon size={13}/> Home</button><ChevronRight size={13}/>
          <button onClick={() => setLocation("/services/quicklinks/services")}>Services</button><ChevronRight size={13}/>
          <span>Search e-Invoice / IRN</span>
        </div>

        <section className="portal-content" style={{ marginTop: "20px", maxWidth: "700px", marginLeft: "auto", marginRight: "auto", padding: "40px" }}>
          
          {step === "search" && (
            <>
              <div className="section-intro" style={{ marginBottom: "30px", borderBottom: "1px solid #edf2f8", paddingBottom: "20px" }}>
                <div>
                  <span className="eyebrow" style={{ color: "#1b6dc3", fontWeight: 800, fontSize: "14px", letterSpacing: "1px", display: "block", marginBottom: "8px" }}>VERIFICATION</span>
                  <h2 style={{ fontSize: "28px", color: "#0b2e68", margin: 0, fontWeight: 700, letterSpacing: "-0.5px" }}>Search e-Invoice / IRN</h2>
                  <p style={{ color: "#4e6581", marginTop: "8px", fontSize: "15px" }}>Fill in the details below to proceed.</p>
                </div>
              </div>

              <form className="gst-form" style={{ display: "flex", flexDirection: "column", gap: "24px" }} onSubmit={(e) => { e.preventDefault(); setStep("result"); }}>
                
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Enter IRN <span style={{ color: "#d93025" }}>*</span></label>
                  <input type="text" placeholder="INVOICE REFERENCE NUMBER (64 CHARACTERS)" value={irnNumber} onChange={(e) => setIrnNumber(e.target.value.toUpperCase())} style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", textTransform: "uppercase" }} required />
                </div>

                <div style={{ background: "#f4f7fb", padding: "16px", borderRadius: "8px", border: "1px solid #dce8f5", display: "flex", alignItems: "center", gap: "16px", marginTop: "10px" }}>
                  <div className="captcha-display" style={{ background: "#fff url('data:image/svg+xml;utf8,<svg width=\"120\" height=\"40\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M0,10 Q30,30 60,10 T120,20 M0,25 Q40,5 80,35 T120,15 M10,0 L10,40 M30,0 L40,40 M60,0 L50,40 M80,0 L90,40\" stroke=\"%23aec8e4\" fill=\"none\" stroke-width=\"1.5\"/></svg>')", backgroundSize: "cover", padding: "10px 20px", border: "1px solid #c5d0e0", borderRadius: "4px", fontSize: "22px", fontWeight: 800, letterSpacing: "6px", color: "#153965", userSelect: "none", fontStyle: "italic", textDecoration: "line-through", textDecorationColor: "rgba(0,0,0,0.3)" }}>{captchaCode}</div>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label style={{ fontSize: "13px", fontWeight: 600, color: "#153965" }}>Enter Characters you see <span style={{ color: "#d93025" }}>*</span></label>
                    <input type="text" placeholder="Type here" style={{ width: "100%", padding: "10px 14px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", outline: "none" }} required />
                  </div>
                </div>

                <div style={{ borderTop: "1px solid #edf2f8", margin: "10px 0", paddingTop: "24px", display: "flex", justifyContent: "flex-end" }}>
                  <button type="submit" style={{ background: "#0864d8", color: "#fff", padding: "12px 32px", borderRadius: "6px", fontWeight: 700, fontSize: "15px", display: "flex", alignItems: "center", gap: "10px", border: "none", cursor: "pointer", boxShadow: "0 3px 8px rgba(8, 100, 216, 0.25)" }}>
                    Proceed <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            </>
          )}

          {step === "result" && (
            <>
              <div className="section-intro" style={{ marginBottom: "30px", borderBottom: "1px solid #edf2f8", paddingBottom: "20px" }}>
                <div>
                  <span className="eyebrow" style={{ color: "#1b6dc3", fontWeight: 800, fontSize: "14px", letterSpacing: "1px", display: "block", marginBottom: "8px" }}>E-INVOICE DETAILS</span>
                  <h2 style={{ fontSize: "28px", color: "#0b2e68", margin: 0, fontWeight: 700, letterSpacing: "-0.5px" }}>Verification Successful</h2>
                  <p style={{ color: "#4e6581", marginTop: "8px", fontSize: "15px", wordBreak: "break-all" }}>IRN: {irnNumber || "7616A65D65A48F6C8A69E83A92A84E3A9369C95A7490A5F9E9B3D6B5A79529F0"}</p>
                </div>
              </div>

              <div style={{ background: "#fff", border: "1px solid #dce8f5", borderRadius: "8px", overflow: "hidden", marginBottom: "30px", boxShadow: "0 2px 8px rgba(50, 87, 123, 0.05)" }}>
                <div style={{ background: "#e8f8ef", padding: "16px 24px", display: "flex", alignItems: "center", gap: "10px", borderBottom: "1px solid #dce8f5" }}>
                  <CheckCircle2 size={24} color="#1c8d61" />
                  <strong style={{ color: "#1c8d61", fontSize: "16px" }}>Valid and Active e-Invoice</strong>
                </div>
                
                <div style={{ padding: "0" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px" }}>
                    <tbody>
                      <tr>
                        <td style={{ padding: "16px 24px", color: "#6b7e96", width: "40%", borderBottom: "1px solid #edf2f8", borderRight: "1px solid #edf2f8" }}>Supplier GSTIN</td>
                        <td style={{ padding: "16px 24px", color: "#153965", fontWeight: 600, borderBottom: "1px solid #edf2f8" }}>27AAAAA0000A1Z5</td>
                      </tr>
                      <tr>
                        <td style={{ padding: "16px 24px", color: "#6b7e96", borderBottom: "1px solid #edf2f8", borderRight: "1px solid #edf2f8" }}>Buyer GSTIN</td>
                        <td style={{ padding: "16px 24px", color: "#153965", fontWeight: 600, borderBottom: "1px solid #edf2f8" }}>29BBBBB0000B1Z5</td>
                      </tr>
                      <tr>
                        <td style={{ padding: "16px 24px", color: "#6b7e96", borderBottom: "1px solid #edf2f8", borderRight: "1px solid #edf2f8" }}>Document Type</td>
                        <td style={{ padding: "16px 24px", color: "#153965", fontWeight: 600, borderBottom: "1px solid #edf2f8" }}>Tax Invoice</td>
                      </tr>
                      <tr>
                        <td style={{ padding: "16px 24px", color: "#6b7e96", borderBottom: "1px solid #edf2f8", borderRight: "1px solid #edf2f8" }}>Document Number</td>
                        <td style={{ padding: "16px 24px", color: "#153965", fontWeight: 600, borderBottom: "1px solid #edf2f8" }}>INV/2026/08-112</td>
                      </tr>
                      <tr>
                        <td style={{ padding: "16px 24px", color: "#6b7e96", borderBottom: "1px solid #edf2f8", borderRight: "1px solid #edf2f8" }}>Document Date</td>
                        <td style={{ padding: "16px 24px", color: "#153965", fontWeight: 600, borderBottom: "1px solid #edf2f8" }}>{new Date().toLocaleDateString('en-GB')}</td>
                      </tr>
                      <tr>
                        <td style={{ padding: "16px 24px", color: "#6b7e96", borderRight: "1px solid #edf2f8" }}>Total Invoice Value</td>
                        <td style={{ padding: "16px 24px", color: "#153965", fontWeight: 600 }}>₹ 45,200.00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "center", gap: "16px", marginTop: "10px" }}>
                <button type="button" onClick={() => setStep("search")} style={{ background: "#fff", color: "#4e6581", padding: "12px 24px", borderRadius: "6px", fontWeight: 700, fontSize: "15px", border: "1px solid #c5d0e0", cursor: "pointer" }}>Search Another IRN</button>
                <button onClick={() => setLocation("/services/quicklinks/services")} style={{ background: "#0864d8", color: "#fff", padding: "12px 32px", borderRadius: "6px", fontWeight: 700, fontSize: "15px", display: "inline-flex", alignItems: "center", gap: "10px", border: "none", cursor: "pointer", boxShadow: "0 3px 8px rgba(8, 100, 216, 0.25)" }}>
                  Back to Services <HomeIcon size={16} />
                </button>
              </div>
            </>
          )}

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
