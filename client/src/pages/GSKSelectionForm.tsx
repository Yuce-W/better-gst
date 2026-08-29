import { useState } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight, Landmark, Home as HomeIcon, LockKeyhole, UserRound } from "lucide-react";
import { useLocation } from "wouter";
import ThemeToggle from "../components/ThemeToggle";
import PortalNav from "../components/PortalNav";
import indiaStates from "../data/indiaStates.json";

export default function GSKSelectionForm() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<"search" | "select" | "success">("search");
  const [trnNumber, setTrnNumber] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedGSK, setSelectedGSK] = useState("");

  const mockPromoters = ["Rahul Sharma (Director)", "Priya Patel (Promoter)"];
  
  // Mock centers per state
  const getCenters = (stateName: string) => {
    if (!stateName) return [];
    return [
      `GSK Center 1, Main Branch, ${stateName}`,
      `GSK Center 2, City Square, ${stateName}`,
      `GSK Center 3, Commercial Hub, ${stateName}`
    ];
  };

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
          <span>Home State GSK Selection</span>
        </div>

        <section className="portal-content" style={{ marginTop: "20px", maxWidth: "800px", marginLeft: "auto", marginRight: "auto", padding: "40px" }}>
          
          {step === "search" && (
            <>
              <div className="section-intro" style={{ marginBottom: "30px", borderBottom: "1px solid #edf2f8", paddingBottom: "20px" }}>
                <div>
                  <span className="eyebrow" style={{ color: "#1b6dc3", fontWeight: 800, fontSize: "14px", letterSpacing: "1px", display: "block", marginBottom: "8px" }}>BIOMETRIC AUTHENTICATION</span>
                  <h2 style={{ fontSize: "28px", color: "#0b2e68", margin: 0, fontWeight: 700, letterSpacing: "-0.5px" }}>Home State GSK Selection</h2>
                  <p style={{ color: "#4e6581", marginTop: "8px", fontSize: "15px" }}>Select a GST Suvidha Kendra (GSK) in your home state for biometric Aadhaar authentication of Promoter/Director.</p>
                </div>
              </div>

              <form className="gst-form" style={{ display: "flex", flexDirection: "column", gap: "24px" }} onSubmit={(e) => { e.preventDefault(); setStep("select"); }}>
                
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Enter Temporary Reference Number (TRN) <span style={{ color: "#d93025" }}>*</span></label>
                  <input type="text" placeholder="e.g. 07AAACA1234A1Z5" value={trnNumber} onChange={(e) => setTrnNumber(e.target.value.toUpperCase())} style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", textTransform: "uppercase" }} required />
                  <span style={{ fontSize: "12px", color: "#6b7e96" }}>The 15-digit TRN received on your email/mobile.</span>
                </div>

                <div style={{ background: "#f4f7fb", padding: "16px", borderRadius: "8px", border: "1px solid #dce8f5", display: "flex", alignItems: "center", gap: "16px", marginTop: "10px" }}>
                  <div className="captcha-display" style={{ background: "#fff", padding: "10px 20px", border: "1px solid #aec8e4", borderRadius: "4px", fontSize: "20px", fontWeight: 800, letterSpacing: "4px", color: "#0645c2", userSelect: "none" }}>9 3 0 1 2</div>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label style={{ fontSize: "13px", fontWeight: 600, color: "#153965" }}>Type the characters you see <span style={{ color: "#d93025" }}>*</span></label>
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

          {step === "select" && (
            <>
              <div className="section-intro" style={{ marginBottom: "30px", borderBottom: "1px solid #edf2f8", paddingBottom: "20px" }}>
                <div>
                  <span className="eyebrow" style={{ color: "#1b6dc3", fontWeight: 800, fontSize: "14px", letterSpacing: "1px", display: "block", marginBottom: "8px" }}>BOOK APPOINTMENT</span>
                  <h2 style={{ fontSize: "28px", color: "#0b2e68", margin: 0, fontWeight: 700, letterSpacing: "-0.5px" }}>Select GSK Center & Slot</h2>
                  <p style={{ color: "#4e6581", marginTop: "8px", fontSize: "15px" }}>TRN: {trnNumber || "07AAACA1234A1Z5"}</p>
                </div>
              </div>

              <div style={{ padding: "16px", background: "#fbf2ed", borderLeft: "4px solid #d96f25", color: "#6a350e", fontSize: "14px", lineHeight: "1.5", marginBottom: "24px" }}>
                <strong>Important:</strong> The Home State GSK selection is a one-time option. Once submitted, you cannot change the selected State or GSK center.
              </div>

              <form className="gst-form" style={{ display: "flex", flexDirection: "column", gap: "24px" }} onSubmit={(e) => { e.preventDefault(); setStep("success"); }}>
                
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Select Promoter/Director <span style={{ color: "#d93025" }}>*</span></label>
                    <select style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", background: "#fff" }} required>
                      <option value="">-- Select Person --</option>
                      {mockPromoters.map((p) => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Home State / UT <span style={{ color: "#d93025" }}>*</span></label>
                    <select value={selectedState} onChange={(e) => { setSelectedState(e.target.value); setSelectedGSK(""); }} style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", background: "#fff" }} required>
                      <option value="">-- Select State --</option>
                      {Object.keys(indiaStates).map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Select GST Suvidha Kendra (GSK) <span style={{ color: "#d93025" }}>*</span></label>
                  <select value={selectedGSK} onChange={(e) => setSelectedGSK(e.target.value)} disabled={!selectedState} style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", background: selectedState ? "#fff" : "#f4f7fb" }} required>
                    <option value="">-- Select GSK Center --</option>
                    {getCenters(selectedState).map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Appointment Date <span style={{ color: "#d93025" }}>*</span></label>
                    <input type="date" style={{ width: "100%", padding: "11px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none" }} required />
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Appointment Time Slot <span style={{ color: "#d93025" }}>*</span></label>
                    <select style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", background: "#fff" }} required>
                      <option value="">-- Select Time --</option>
                      <option value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</option>
                      <option value="11:30 AM - 12:30 PM">11:30 AM - 12:30 PM</option>
                      <option value="02:00 PM - 03:00 PM">02:00 PM - 03:00 PM</option>
                      <option value="03:30 PM - 04:30 PM">03:30 PM - 04:30 PM</option>
                    </select>
                  </div>
                </div>

                <div style={{ borderTop: "1px solid #edf2f8", margin: "10px 0", paddingTop: "24px", display: "flex", justifyContent: "space-between" }}>
                  <button type="button" onClick={() => setStep("search")} style={{ background: "#fff", color: "#4e6581", padding: "12px 24px", borderRadius: "6px", fontWeight: 700, fontSize: "15px", border: "1px solid #c5d0e0", cursor: "pointer" }}>Back</button>
                  <button type="submit" style={{ background: "#1c8d61", color: "#fff", padding: "12px 32px", borderRadius: "6px", fontWeight: 700, fontSize: "15px", display: "flex", alignItems: "center", gap: "10px", border: "none", cursor: "pointer", boxShadow: "0 3px 8px rgba(28, 141, 97, 0.25)" }}>
                    Confirm Appointment <ArrowUpRight size={16} />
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
              <h2 style={{ fontSize: "28px", color: "#0b2e68", margin: "0 0 12px", fontWeight: 700, letterSpacing: "-0.5px" }}>Appointment Confirmed</h2>
              <p style={{ color: "#4e6581", fontSize: "16px", maxWidth: "550px", margin: "0 auto 30px", lineHeight: "1.5" }}>
                Biometric authentication appointment successfully booked for TRN <strong>{trnNumber || "07AAACA1234A1Z5"}</strong>. A confirmation email has been sent to the registered email address.
              </p>
              
              <div style={{ padding: "20px", background: "#f4f7fb", border: "1px solid #dce8f5", borderRadius: "8px", maxWidth: "450px", margin: "0 auto 40px", textAlign: "left" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px", borderBottom: "1px dashed #c5d0e0", paddingBottom: "12px" }}>
                  <span style={{ color: "#6b7e96", fontSize: "14px" }}>Selected Center:</span>
                  <strong style={{ color: "#153965", textAlign: "right", maxWidth: "60%" }}>{selectedGSK}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "#6b7e96", fontSize: "14px" }}>Please Carry:</span>
                  <strong style={{ color: "#d93025", fontSize: "13px" }}>Original Aadhaar & PAN Card</strong>
                </div>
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
