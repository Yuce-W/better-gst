import { useState } from "react";
import { ArrowRight, ArrowLeft, Home as HomeIcon, LockKeyhole, UserRound, ShieldCheck, ChevronRight } from "lucide-react";
import { useLocation } from "wouter";
import indiaStates from "../data/indiaStates.json";

export default function RegistrationLanding() {
  const [, setLocation] = useLocation();
  const [regType, setRegType] = useState<"new" | "trn">("new");
  
  // New Registration State
  const [newStep, setNewStep] = useState(1);
  const [generatedTRN, setGeneratedTRN] = useState("");
  
  // TRN State
  const [trnStep, setTrnStep] = useState(1);
  const [trnInput, setTrnInput] = useState("");

  const handleNewProceed = (e: React.FormEvent) => {
    e.preventDefault();
    setNewStep(2);
  };

  const handleNewVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const mockTrn = "07AAACA" + Math.floor(1000 + Math.random() * 9000) + "A1Z5";
    setGeneratedTRN(mockTrn);
    setNewStep(3);
  };

  const handleTrnProceed = (e: React.FormEvent) => {
    e.preventDefault();
    setTrnStep(2);
  };

  const handleTrnVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setLocation("/services/quicklinks/registration/saved-application");
  };

  return (
    <div className="gst-app portal-page">
      

      <main className="portal-shell">
        <div className="crumbs">
          <button onClick={() => setLocation("/")}><HomeIcon size={13}/> Home</button><ChevronRight size={13}/>
          <button onClick={() => setLocation("/services/quicklinks/registration")}>Registration</button><ChevronRight size={13}/>
          <span>New Registration</span>
        </div>

        <section className="portal-content" style={{ marginTop: "20px", maxWidth: "800px", marginLeft: "auto", marginRight: "auto", padding: "40px" }}>
          
          <div className="section-intro" style={{ marginBottom: "30px", borderBottom: "1px solid var(--border-light)", paddingBottom: "20px" }}>
            <div>
              <span className="eyebrow" style={{ color: "var(--accent-light)", fontWeight: 800, fontSize: "14px", letterSpacing: "1px", display: "block", marginBottom: "8px" }}>REGISTRATION</span>
              <h2 style={{ fontSize: "28px", color: "var(--heading-dark)", margin: 0, fontWeight: 700, letterSpacing: "-0.5px" }}>Application for New Registration</h2>
              <p style={{ color: "var(--text-secondary)", marginTop: "8px", fontSize: "15px" }}>Select New Registration to begin, or TRN to continue a saved application.</p>
            </div>
          </div>

          <div style={{ display: "flex", gap: "30px", marginBottom: "30px", background: "var(--bg-highlight)", padding: "16px 20px", borderRadius: "8px", border: "1px solid #c5d0e0" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 600, color: regType === "new" ? "var(--text-primary)" : "var(--text-muted)", cursor: "pointer" }}>
              <input type="radio" name="regType" checked={regType === "new"} onChange={() => setRegType("new")} style={{ accentColor: "var(--accent-blue)", width: "18px", height: "18px" }} /> New Registration
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 600, color: regType === "trn" ? "var(--text-primary)" : "var(--text-muted)", cursor: "pointer" }}>
              <input type="radio" name="regType" checked={regType === "trn"} onChange={() => setRegType("trn")} style={{ accentColor: "var(--accent-blue)", width: "18px", height: "18px" }} /> Temporary Reference Number (TRN)
            </label>
          </div>

          <div style={{ padding: "12px 16px", background: "var(--bg-yellow-tint)", borderLeft: "4px solid #fbc02d", color: "#827717", fontSize: "14px", marginBottom: "24px" }}>
            <strong>Demo Mode:</strong> OTP verification and application processing are simulated locally.
          </div>

          {regType === "new" && (
            <>
              {newStep === 1 && (
                <form className="gst-form" style={{ display: "flex", flexDirection: "column", gap: "24px" }} onSubmit={handleNewProceed}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>I am a <span style={{ color: "#d93025" }}>*</span></label>
                    <select style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", outline: "none", background: "var(--bg-card)" }} required>
                      <option value="">Select</option>
                      <option value="taxpayer">Taxpayer</option>
                      <option value="gst_practitioner">GST Practitioner</option>
                    </select>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>State/UT <span style={{ color: "#d93025" }}>*</span></label>
                      <select style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", outline: "none", background: "var(--bg-card)" }} required>
                        <option value="">Select State</option>
                        {Object.keys(indiaStates).map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>District <span style={{ color: "#d93025" }}>*</span></label>
                      <select style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", outline: "none", background: "var(--bg-card)" }} required>
                        <option value="">Select District</option>
                        <option value="district1">Mock District 1</option>
                      </select>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>Legal Name of the Business (As mentioned in PAN) <span style={{ color: "#d93025" }}>*</span></label>
                    <input type="text" placeholder="Enter Legal Name" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", outline: "none" }} required />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>Permanent Account Number (PAN) <span style={{ color: "#d93025" }}>*</span></label>
                    <input type="text" placeholder="Enter PAN" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", outline: "none", textTransform: "uppercase" }} required />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>Email Address <span style={{ color: "#d93025" }}>*</span></label>
                      <input type="email" placeholder="Enter Email" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", outline: "none" }} required />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>Mobile Number <span style={{ color: "#d93025" }}>*</span></label>
                      <input type="tel" placeholder="Enter Mobile Number" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", outline: "none" }} required />
                    </div>
                  </div>
                  <div style={{ borderTop: "1px solid var(--border-light)", paddingTop: "24px", display: "flex", justifyContent: "flex-end" }}>
                    <button type="submit" style={{ background: "var(--accent-blue)", color: "#fff", padding: "12px 32px", borderRadius: "6px", fontWeight: 700, fontSize: "15px", display: "flex", alignItems: "center", gap: "10px", border: "none", cursor: "pointer" }}>Proceed <ArrowRight size={16} /></button>
                  </div>
                </form>
              )}

              {newStep === 2 && (
                <form className="gst-form" style={{ display: "flex", flexDirection: "column", gap: "24px" }} onSubmit={handleNewVerify}>
                  <div style={{ background: "var(--bg-blue-tint)", padding: "20px", borderRadius: "8px", border: "1px solid #b6d3f0", color: "var(--text-primary)" }}>
                    <p style={{ margin: 0, fontSize: "15px", fontWeight: 500 }}>OTP has been sent to your Email ID and Mobile Number. Please verify to generate TRN.</p>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>Mobile OTP <span style={{ color: "#d93025" }}>*</span></label>
                      <input type="text" placeholder="Enter 123456" defaultValue="123456" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", letterSpacing: "2px", outline: "none" }} required />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>Email OTP <span style={{ color: "#d93025" }}>*</span></label>
                      <input type="text" placeholder="Enter 123456" defaultValue="123456" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", letterSpacing: "2px", outline: "none" }} required />
                    </div>
                  </div>
                  <div style={{ borderTop: "1px solid var(--border-light)", paddingTop: "24px", display: "flex", justifyContent: "space-between" }}>
                    <button type="button" onClick={() => setNewStep(1)} style={{ background: "var(--bg-subtle)", color: "var(--heading-dark)", padding: "12px 24px", borderRadius: "6px", fontWeight: 700, border: "1px solid #dce8f5", cursor: "pointer" }}>Back</button>
                    <button type="submit" style={{ background: "var(--accent-blue)", color: "#fff", padding: "12px 32px", borderRadius: "6px", fontWeight: 700, border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>Verify & Generate TRN <ArrowRight size={16}/></button>
                  </div>
                </form>
              )}

              {newStep === 3 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                  <div style={{ background: "#f0fdf4", padding: "30px", borderRadius: "8px", border: "1px solid #bbf7d0", color: "#166534", display: "flex", flexDirection: "column", gap: "16px", textAlign: "center" }}>
                    <div style={{ width: "56px", height: "56px", background: "#dcfce7", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto" }}>
                      <ShieldCheck size={32} color="#15803d" />
                    </div>
                    <h3 style={{ margin: 0, fontSize: "20px", fontWeight: 700 }}>You have successfully submitted Part A of the registration process.</h3>
                    <p style={{ margin: 0, fontSize: "16px", lineHeight: "1.6" }}>Your Temporary Reference Number (TRN) is <strong style={{ fontSize: "18px", background: "#dcfce7", padding: "4px 8px", borderRadius: "4px", letterSpacing: "1px" }}>{generatedTRN}</strong></p>
                  </div>
                  <div style={{ display: "flex", justifyContent: "center", marginTop: "10px" }}>
                    <button onClick={() => { setRegType("trn"); setTrnInput(generatedTRN); setNewStep(1); }} style={{ background: "var(--accent-blue)", color: "#fff", padding: "12px 40px", borderRadius: "6px", fontWeight: 700, fontSize: "16px", display: "flex", alignItems: "center", gap: "10px", border: "none", cursor: "pointer" }}>Continue Application</button>
                  </div>
                </div>
              )}
            </>
          )}

          {regType === "trn" && (
            <>
              {trnStep === 1 && (
                <form className="gst-form" style={{ display: "flex", flexDirection: "column", gap: "24px" }} onSubmit={handleTrnProceed}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>Temporary Reference Number (TRN) <span style={{ color: "#d93025" }}>*</span></label>
                    <input type="text" placeholder="e.g. 07AAACA1234A1Z5" value={trnInput} onChange={(e) => setTrnInput(e.target.value.toUpperCase())} style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", outline: "none" }} required />
                  </div>
                  <div style={{ background: "var(--bg-subtle)", padding: "16px", borderRadius: "8px", border: "1px solid #dce8f5", display: "flex", alignItems: "center", gap: "16px" }}>
                    <div className="captcha-display" style={{ background: "var(--bg-card)", padding: "10px 20px", border: "1px solid #c5d0e0", borderRadius: "4px", fontSize: "22px", fontWeight: 800, letterSpacing: "6px", color: "var(--text-primary)" }}>89214</div>
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
                      <label style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)" }}>Enter Characters you see <span style={{ color: "#d93025" }}>*</span></label>
                      <input type="text" placeholder="Type here" style={{ width: "100%", padding: "10px 14px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", outline: "none" }} required />
                    </div>
                  </div>
                  <div style={{ borderTop: "1px solid var(--border-light)", paddingTop: "24px", display: "flex", justifyContent: "flex-end" }}>
                    <button type="submit" style={{ background: "var(--accent-blue)", color: "#fff", padding: "12px 32px", borderRadius: "6px", fontWeight: 700, fontSize: "15px", display: "flex", alignItems: "center", gap: "10px", border: "none", cursor: "pointer" }}>Proceed <ArrowRight size={16} /></button>
                  </div>
                </form>
              )}
              {trnStep === 2 && (
                <form className="gst-form" style={{ display: "flex", flexDirection: "column", gap: "24px" }} onSubmit={handleTrnVerify}>
                  <div style={{ background: "var(--bg-blue-tint)", padding: "20px", borderRadius: "8px", border: "1px solid #b6d3f0", color: "var(--text-primary)" }}>
                    <p style={{ margin: 0, fontSize: "15px", fontWeight: 500 }}>OTP has been sent to your Email ID and Mobile Number.</p>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>Mobile / Email OTP <span style={{ color: "#d93025" }}>*</span></label>
                      <input type="text" placeholder="Enter 123456" defaultValue="123456" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", letterSpacing: "2px", outline: "none" }} required />
                    </div>
                  </div>
                  <div style={{ borderTop: "1px solid var(--border-light)", paddingTop: "24px", display: "flex", justifyContent: "space-between" }}>
                    <button type="button" onClick={() => setTrnStep(1)} style={{ background: "var(--bg-subtle)", color: "var(--heading-dark)", padding: "12px 24px", borderRadius: "6px", fontWeight: 700, border: "1px solid #dce8f5", cursor: "pointer" }}>Back</button>
                    <button type="submit" style={{ background: "var(--accent-blue)", color: "#fff", padding: "12px 32px", borderRadius: "6px", fontWeight: 700, border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>Verify <ArrowRight size={16}/></button>
                  </div>
                </form>
              )}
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
