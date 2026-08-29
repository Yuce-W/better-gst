import { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronRight, Home as HomeIcon, LockKeyhole, UserRound } from "lucide-react";
import { useLocation } from "wouter";

export default function GrievanceForm() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<"form" | "success">("form");
  const captchaCode = "27419";
  const mockGrievanceNo = "GRV26082600421";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("success");
  };

  return (
    <div className="gst-app portal-page">
      

      <main className="portal-shell">
        <div className="crumbs">
          <button onClick={() => setLocation("/")}><HomeIcon size={13}/> Home</button><ChevronRight size={13}/>
          <button onClick={() => setLocation("/services/quicklinks/payments")}>Payments</button><ChevronRight size={13}/>
          <span>Grievance Against Payment (GST PMT-07)</span>
        </div>

        <section className="portal-content" style={{ marginTop: "20px", maxWidth: "800px", marginLeft: "auto", marginRight: "auto", padding: "40px" }}>
          
          <div className="section-intro" style={{ marginBottom: "30px", borderBottom: "1px solid var(--border-light)", paddingBottom: "20px" }}>
            <div>
              <span className="eyebrow" style={{ color: "var(--accent-light)", fontWeight: 800, fontSize: "14px", letterSpacing: "1px", display: "block", marginBottom: "8px" }}>PMT-07</span>
              <h2 style={{ fontSize: "28px", color: "var(--heading-dark)", margin: 0, fontWeight: 700, letterSpacing: "-0.5px" }}>Grievance Against Payment</h2>
            </div>
          </div>

          <div style={{ padding: "12px 16px", background: "var(--bg-yellow-tint)", borderLeft: "4px solid #fbc02d", color: "#827717", fontSize: "14px", marginBottom: "24px" }}>
            <strong>Demo Mode:</strong> Grievance submission is simulated locally. No real ticket is created.
          </div>

          {step === "form" && (
            <form className="gst-form" style={{ display: "flex", flexDirection: "column", gap: "24px" }} onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>GSTIN / Other Id <span style={{ color: "#d93025" }}>*</span></label>
                  <input type="text" placeholder="Enter GSTIN" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", outline: "none", textTransform: "uppercase" }} required />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>CPIN / CIN / BRN <span style={{ color: "#d93025" }}>*</span></label>
                  <input type="text" placeholder="Enter Reference No" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", outline: "none" }} required />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>Date of Payment <span style={{ color: "#d93025" }}>*</span></label>
                  <input type="date" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", outline: "none" }} required />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>Issue Type <span style={{ color: "#d93025" }}>*</span></label>
                  <select style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", outline: "none", background: "var(--bg-card)" }} required>
                    <option value="">Select Issue</option>
                    <option value="debited">Payment Debited but Status Not Updated</option>
                    <option value="error">Challan Error</option>
                    <option value="duplicate">Duplicate Payment</option>
                    <option value="refund">Refund/Receipt Issue</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>Description of Grievance <span style={{ color: "#d93025" }}>*</span></label>
                <textarea rows={4} placeholder="Describe your issue in detail..." style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", outline: "none", resize: "vertical" }} required></textarea>
              </div>

              <div style={{ background: "var(--bg-subtle)", padding: "16px", borderRadius: "8px", border: "1px solid #dce8f5", display: "flex", alignItems: "center", gap: "16px" }}>
                <div className="captcha-display" style={{ background: "var(--bg-card)", padding: "10px 20px", border: "1px solid #c5d0e0", borderRadius: "4px", fontSize: "20px", fontWeight: 800, letterSpacing: "4px", color: "var(--accent-blue)", userSelect: "none" }}>{captchaCode}</div>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)" }}>Enter Characters you see <span style={{ color: "#d93025" }}>*</span></label>
                  <input type="text" placeholder="Type here" style={{ width: "100%", padding: "10px 14px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", outline: "none" }} required />
                </div>
              </div>

              <div style={{ borderTop: "1px solid var(--border-light)", paddingTop: "24px", display: "flex", justifyContent: "flex-end", gap: "16px" }}>
                <button type="button" style={{ background: "var(--bg-card)", color: "var(--accent-blue)", padding: "12px 24px", borderRadius: "6px", fontWeight: 700, border: "1px solid #0864d8", cursor: "pointer" }}>Save Draft</button>
                <button type="submit" style={{ background: "var(--accent-blue)", color: "#fff", padding: "12px 32px", borderRadius: "6px", fontWeight: 700, display: "flex", alignItems: "center", gap: "10px", border: "none", cursor: "pointer" }}>Submit Grievance <ArrowRight size={16} /></button>
              </div>
            </form>
          )}

          {step === "success" && (
            <div style={{ textAlign: "center", padding: "40px 20px" }}>
              <div style={{ width: "80px", height: "80px", background: "var(--bg-green-tint)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
                <CheckCircle2 size={40} color="#1c8d61" />
              </div>
              <h2 style={{ fontSize: "24px", color: "var(--heading-dark)", marginBottom: "16px" }}>Grievance Submitted Successfully</h2>
              <p style={{ color: "var(--text-secondary)", marginBottom: "24px", lineHeight: "1.6" }}>
                Your PMT-07 grievance has been recorded locally for this demonstration.<br/><br/>
                Mock Grievance Reference Number (GRV):<br/>
                <strong style={{ fontSize: "20px", color: "var(--text-primary)", letterSpacing: "1px" }}>{mockGrievanceNo}</strong>
              </p>
              <button onClick={() => setLocation("/")} style={{ background: "var(--accent-blue)", color: "#fff", padding: "12px 32px", borderRadius: "6px", fontWeight: 700, border: "none", cursor: "pointer" }}>Return to Home</button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
