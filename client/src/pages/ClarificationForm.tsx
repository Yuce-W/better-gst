import { useState } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight, FileCheck2, Home as HomeIcon, LockKeyhole, ShieldCheck, UploadCloud, UserRound } from "lucide-react";
import { useLocation } from "wouter";
import ThemeToggle from "../components/ThemeToggle";
import PortalNav from "../components/PortalNav";

export default function ClarificationForm() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<"search" | "respond" | "success">("search");
  const [refNumber, setRefNumber] = useState("");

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
          <button onClick={() => setLocation("/services/quicklinks/registration")}>Registration</button><ChevronRight size={13}/>
          <span>Application for Filing Clarifications</span>
        </div>

        <section className="portal-content" style={{ marginTop: "20px", maxWidth: "800px", marginLeft: "auto", marginRight: "auto", padding: "40px" }}>
          
          {step === "search" && (
            <>
              <div className="section-intro" style={{ marginBottom: "30px", borderBottom: "1px solid #edf2f8", paddingBottom: "20px" }}>
                <div>
                  <span className="eyebrow" style={{ color: "#1b6dc3", fontWeight: 800, fontSize: "14px", letterSpacing: "1px", display: "block", marginBottom: "8px" }}>CLARIFICATION</span>
                  <h2 style={{ fontSize: "28px", color: "#0b2e68", margin: 0, fontWeight: 700, letterSpacing: "-0.5px" }}>Application for Filing Clarifications</h2>
                  <p style={{ color: "#4e6581", marginTop: "8px", fontSize: "15px" }}>Search your application to respond to a notice (GST REG-03) issued by the Tax Officer.</p>
                </div>
              </div>

              <form className="gst-form" style={{ display: "flex", flexDirection: "column", gap: "24px" }} onSubmit={(e) => { e.preventDefault(); setStep("respond"); }}>
                
                <div style={{ display: "flex", gap: "30px", marginBottom: "10px" }}>
                  <label style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 600, color: "#153965", cursor: "pointer" }}>
                    <input type="radio" name="searchType" defaultChecked style={{ accentColor: "#0864d8", width: "18px", height: "18px" }} /> Reference Number of Notice
                  </label>
                  <label style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 600, color: "#6b7e96", cursor: "pointer" }}>
                    <input type="radio" name="searchType" style={{ accentColor: "#0864d8", width: "18px", height: "18px" }} /> Application Reference Number (ARN)
                  </label>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Enter Reference Number <span style={{ color: "#d93025" }}>*</span></label>
                  <input type="text" placeholder="e.g. ZA1234567890123" value={refNumber} onChange={(e) => setRefNumber(e.target.value.toUpperCase())} style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", textTransform: "uppercase" }} required />
                </div>

                <div style={{ background: "#f4f7fb", padding: "16px", borderRadius: "8px", border: "1px solid #dce8f5", display: "flex", alignItems: "center", gap: "16px", marginTop: "10px" }}>
                  <div className="captcha-display" style={{ background: "#fff", padding: "10px 20px", border: "1px solid #aec8e4", borderRadius: "4px", fontSize: "20px", fontWeight: 800, letterSpacing: "4px", color: "#0645c2", userSelect: "none" }}>4 8 2 1 9</div>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label style={{ fontSize: "13px", fontWeight: 600, color: "#153965" }}>Type the characters you see <span style={{ color: "#d93025" }}>*</span></label>
                    <input type="text" placeholder="Type here" style={{ width: "100%", padding: "10px 14px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", outline: "none" }} required />
                  </div>
                </div>

                <div style={{ borderTop: "1px solid #edf2f8", margin: "10px 0", paddingTop: "24px", display: "flex", justifyContent: "flex-end" }}>
                  <button type="submit" style={{ background: "#0864d8", color: "#fff", padding: "12px 32px", borderRadius: "6px", fontWeight: 700, fontSize: "15px", display: "flex", alignItems: "center", gap: "10px", border: "none", cursor: "pointer", boxShadow: "0 3px 8px rgba(8, 100, 216, 0.25)" }}>
                    Search <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            </>
          )}

          {step === "respond" && (
            <>
              <div className="section-intro" style={{ marginBottom: "30px", borderBottom: "1px solid #edf2f8", paddingBottom: "20px" }}>
                <div>
                  <span className="eyebrow" style={{ color: "#1b6dc3", fontWeight: 800, fontSize: "14px", letterSpacing: "1px", display: "block", marginBottom: "8px" }}>NOTICE GST REG-03</span>
                  <h2 style={{ fontSize: "28px", color: "#0b2e68", margin: 0, fontWeight: 700, letterSpacing: "-0.5px" }}>Provide Clarification</h2>
                  <p style={{ color: "#4e6581", marginTop: "8px", fontSize: "15px" }}>Ref No: {refNumber || "ZA1234567890123"}</p>
                </div>
              </div>

              <div style={{ background: "#fff", border: "1px solid #dce8f5", borderRadius: "8px", padding: "24px", marginBottom: "30px" }}>
                <h3 style={{ fontSize: "16px", color: "#153965", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}><FileCheck2 size={18} color="#0864d8" /> Queries by Tax Officer</h3>
                <div style={{ padding: "16px", background: "#fbf2ed", borderLeft: "4px solid #d96f25", color: "#6a350e", fontSize: "14px", lineHeight: "1.5" }}>
                  <strong>Query 1:</strong> The uploaded rent agreement is illegible. Please provide a clear, color-scanned copy of the valid rent agreement.<br /><br />
                  <strong>Query 2:</strong> Name of the proprietor in PAN does not perfectly match the Aadhaar details. Kindly clarify.
                </div>
              </div>

              <form className="gst-form" style={{ display: "flex", flexDirection: "column", gap: "24px" }} onSubmit={(e) => { e.preventDefault(); setStep("success"); }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Your Response <span style={{ color: "#d93025" }}>*</span></label>
                  <textarea placeholder="Enter your detailed clarification addressing the above queries..." style={{ width: "100%", padding: "16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", minHeight: "120px", resize: "vertical", fontFamily: "inherit" }} required></textarea>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Upload Supporting Documents <span style={{ color: "#d93025" }}>*</span></label>
                  <div style={{ border: "2px dashed #c5d0e0", borderRadius: "8px", padding: "40px 20px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "10px", background: "#f8fbff", cursor: "pointer" }}>
                    <UploadCloud size={32} color="#0864d8" />
                    <strong style={{ color: "#153965", fontSize: "15px" }}>Click or drag file to this area to upload</strong>
                    <span style={{ color: "#6b7e96", fontSize: "13px" }}>Format: PDF, JPEG. Maximum size: 1 MB</span>
                  </div>
                </div>

                <div style={{ borderTop: "1px solid #edf2f8", margin: "10px 0", paddingTop: "24px", display: "flex", justifyContent: "space-between" }}>
                  <button type="button" onClick={() => setStep("search")} style={{ background: "#fff", color: "#4e6581", padding: "12px 24px", borderRadius: "6px", fontWeight: 700, fontSize: "15px", border: "1px solid #c5d0e0", cursor: "pointer" }}>Back</button>
                  <button type="submit" style={{ background: "#1c8d61", color: "#fff", padding: "12px 32px", borderRadius: "6px", fontWeight: 700, fontSize: "15px", display: "flex", alignItems: "center", gap: "10px", border: "none", cursor: "pointer", boxShadow: "0 3px 8px rgba(28, 141, 97, 0.25)" }}>
                    Submit Clarification <ArrowUpRight size={16} />
                  </button>
                </div>
              </form>
            </>
          )}

          {step === "success" && (
            <div style={{ textAlign: "center", padding: "40px 20px" }}>
              <div style={{ width: "80px", height: "80px", background: "#e8f8ef", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
                <CheckCircle2 size={40} color="#1c8d61" />
              </div>
              <h2 style={{ fontSize: "28px", color: "#0b2e68", margin: "0 0 12px", fontWeight: 700, letterSpacing: "-0.5px" }}>Clarification Filed Successfully</h2>
              <p style={{ color: "#4e6581", fontSize: "16px", maxWidth: "500px", margin: "0 auto 30px", lineHeight: "1.5" }}>
                Your clarification and supporting documents for reference <strong>{refNumber || "ZA1234567890123"}</strong> have been successfully submitted to the jurisdictional tax officer.
              </p>
              <div style={{ padding: "20px", background: "#f4f7fb", border: "1px solid #dce8f5", borderRadius: "8px", maxWidth: "450px", margin: "0 auto 40px", textAlign: "left" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}><span style={{ color: "#6b7e96", fontSize: "14px" }}>Status:</span><strong style={{ color: "#1c8d61" }}>Pending for Processing</strong></div>
                <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#6b7e96", fontSize: "14px" }}>Date of Filing:</span><strong style={{ color: "#153965" }}>{new Date().toLocaleDateString('en-GB')}</strong></div>
              </div>
              <button onClick={() => setLocation("/services/quicklinks/registration")} style={{ background: "#0864d8", color: "#fff", padding: "12px 32px", borderRadius: "6px", fontWeight: 700, fontSize: "15px", display: "inline-flex", alignItems: "center", gap: "10px", border: "none", cursor: "pointer", boxShadow: "0 3px 8px rgba(8, 100, 216, 0.25)" }}>
                Return to Registration <HomeIcon size={16} />
              </button>
            </div>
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
