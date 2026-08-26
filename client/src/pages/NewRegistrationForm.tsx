import { ArrowRight, Info, ShieldCheck, Home as HomeIcon, ChevronRight, LockKeyhole, UserRound } from "lucide-react";
import { useLocation } from "wouter";
import gstLogo from "../../../better-gst/logo.png";
import { useState } from "react";
import statesData from "../data/indiaStates.json";

export default function NewRegistrationForm() {
  const [, setLocation] = useLocation();
  const [selectedState, setSelectedState] = useState("");
  const [step, setStep] = useState(1);
  const [captchaCode] = useState(Math.floor(100000 + Math.random() * 900000).toString());
  
  const districts = selectedState ? (statesData[selectedState as keyof typeof statesData] || []) : [];

  const handleProceed = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };
  
  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };
  const [generatedTRN] = useState("07" + Math.random().toString(36).substring(2, 11).toUpperCase() + "1ZE");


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
          <span>New Registration</span>
        </div>

        <section className="portal-content" style={{ marginTop: "20px", maxWidth: "800px", marginLeft: "auto", marginRight: "auto", padding: "40px" }}>
          <div className="section-intro" style={{ marginBottom: "30px", borderBottom: "1px solid #edf2f8", paddingBottom: "20px" }}>
            <div>
              <span className="eyebrow" style={{ color: "#1b6dc3", fontWeight: 800, fontSize: "14px", letterSpacing: "1px", display: "block", marginBottom: "8px" }}>PART A</span>
              <h2 style={{ fontSize: "28px", color: "#0b2e68", margin: 0, fontWeight: 700, letterSpacing: "-0.5px" }}>New Registration</h2>
              <p style={{ color: "#4e6581", marginTop: "8px", fontSize: "15px" }}>Fill in the details below to generate your Temporary Reference Number (TRN).</p>
            </div>
          </div>

          <div style={{ display: "flex", gap: "24px", marginBottom: "30px" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 600, color: "#153965", cursor: "pointer" }}>
              <input type="radio" name="regType" defaultChecked style={{ accentColor: "#0864d8", width: "18px", height: "18px" }} /> New Registration
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 600, color: "#6b7e96", cursor: "pointer" }}>
              <input type="radio" name="regType" style={{ accentColor: "#0864d8", width: "18px", height: "18px" }} /> Temporary Reference Number (TRN)
            </label>
          </div>

          
  {step === 1 ? (
          <form className="gst-form" style={{ display: "flex", flexDirection: "column", gap: "24px" }} onSubmit={handleProceed}>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>I am a <span style={{ color: "#d93025" }}>*</span></label>
              <select style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", cursor: "pointer", appearance: "auto" }} required>
                <option value="">Select</option>
                <option value="taxpayer">Taxpayer</option>
                <option value="tax_deductor">Tax Deductor</option>
                <option value="tax_collector">Tax Collector (e-commerce)</option>
                <option value="gst_practitioner">GST Practitioner</option>
                <option value="nrtp">Non Resident Taxable Person</option>
              </select>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>State / UT <span style={{ color: "#d93025" }}>*</span></label>
                <select value={selectedState} onChange={(e) => setSelectedState(e.target.value)} style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", cursor: "pointer", appearance: "auto" }} required>
                  <option value="">Select State</option>
                  {Object.keys(statesData).map(state => <option key={state} value={state}>{state}</option>)}
                </select>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>District <span style={{ color: "#d93025" }}>*</span></label>
                <select disabled={!selectedState} style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", cursor: selectedState ? "pointer" : "not-allowed", appearance: "auto" }} required>
                  <option value="">Select District</option>
                  {districts.map(dist => <option key={dist} value={dist}>{dist}</option>)}
                </select>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Legal Name of the Business (As mentioned in PAN) <span style={{ color: "#d93025" }}>*</span></label>
              <input type="text" placeholder="Enter Legal Name" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none" }} required />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Permanent Account Number (PAN) <span style={{ color: "#d93025" }}>*</span></label>
              <input type="text" placeholder="Enter PAN" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", textTransform: "uppercase" }} required />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Email Address <span style={{ color: "#d93025" }}>*</span></label>
                <input type="email" placeholder="Enter Email" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none" }} required />
                <span style={{ fontSize: "12px", color: "#6b7e96" }}>OTP will be sent to this email</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Mobile Number <span style={{ color: "#d93025" }}>*</span></label>
                <input type="tel" placeholder="Enter Mobile Number" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none" }} required />
                <span style={{ fontSize: "12px", color: "#6b7e96" }}>OTP will be sent to this mobile</span>
              </div>
            </div>

            <div style={{ background: "#f4f7fb", padding: "16px", borderRadius: "8px", border: "1px solid #dce8f5", display: "flex", alignItems: "center", gap: "16px", marginTop: "10px" }}>
              <div style={{ background: "#fff url('data:image/svg+xml;utf8,<svg width=\"120\" height=\"40\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M0,10 Q30,30 60,10 T120,20 M0,25 Q40,5 80,35 T120,15 M10,0 L10,40 M30,0 L40,40 M60,0 L50,40 M80,0 L90,40\" stroke=\"%23aec8e4\" fill=\"none\" stroke-width=\"1.5\"/></svg>')", backgroundSize: "cover", padding: "10px 20px", border: "1px solid #c5d0e0", borderRadius: "4px", fontSize: "22px", fontWeight: 800, letterSpacing: "6px", color: "#153965", userSelect: "none", fontStyle: "italic", textDecoration: "line-through", textDecorationColor: "rgba(0,0,0,0.3)" }}>{captchaCode}</div>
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
  
  ) : step === 2 ? (
          <form className="gst-form" style={{ display: "flex", flexDirection: "column", gap: "24px" }} onSubmit={handleVerify}>
            <div style={{ background: "#eef5fc", padding: "20px", borderRadius: "8px", border: "1px solid #b6d3f0", color: "#153965" }}>
              <p style={{ margin: 0, fontSize: "15px", fontWeight: 500 }}>OTP has been sent to your Email ID and Mobile Number. Please verify to generate TRN.</p>
            </div>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Mobile OTP <span style={{ color: "#d93025" }}>*</span></label>
                <input type="text" placeholder="Enter Mobile OTP" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", letterSpacing: "2px" }} required />
                <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ fontSize: "12px", color: "#6b7e96" }}>Time remaining: 09:59</span><button type="button" style={{ background: "none", border: "none", color: "#0864d8", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>Resend OTP</button></div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Email OTP <span style={{ color: "#d93025" }}>*</span></label>
                <input type="text" placeholder="Enter Email OTP" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", letterSpacing: "2px" }} required />
              </div>
            </div>

            <div style={{ borderTop: "1px solid #edf2f8", margin: "10px 0", paddingTop: "24px", display: "flex", gap: "16px", justifyContent: "flex-end" }}>
              <button type="button" onClick={() => setStep(1)} style={{ background: "#f4f7fb", color: "#183e79", padding: "12px 24px", borderRadius: "6px", fontWeight: 700, fontSize: "15px", border: "1px solid #dce8f5", cursor: "pointer" }}>
                Back
              </button>
              <button type="submit" style={{ background: "#0864d8", color: "#fff", padding: "12px 32px", borderRadius: "6px", fontWeight: 700, fontSize: "15px", display: "flex", alignItems: "center", gap: "10px", border: "none", cursor: "pointer", boxShadow: "0 3px 8px rgba(8, 100, 216, 0.25)" }}>
                Proceed <ArrowRight size={16} />
              </button>
            </div>
          </form>
  ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ background: "#f0fdf4", padding: "30px", borderRadius: "8px", border: "1px solid #bbf7d0", color: "#166534", display: "flex", flexDirection: "column", gap: "16px", textAlign: "center" }}>
              <div style={{ width: "56px", height: "56px", background: "#dcfce7", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto" }}>
                <ShieldCheck size={32} color="#15803d" />
              </div>
              <h3 style={{ margin: 0, fontSize: "20px", fontWeight: 700 }}>You have successfully submitted Part A of the registration process.</h3>
              <p style={{ margin: 0, fontSize: "16px", lineHeight: "1.6" }}>
                Your Temporary Reference Number (TRN) is <strong style={{ fontSize: "18px", background: "#dcfce7", padding: "4px 8px", borderRadius: "4px", letterSpacing: "1px", userSelect: "all" }}>{generatedTRN}</strong>
              </p>
              <p style={{ margin: 0, fontSize: "15px", color: "#15803d" }}>
                An email containing the TRN has been sent to your email id and your mobile number.<br/>
                Using this TRN you can access Part B of the registration application.<br/>
                <b>TRN will be valid for 15 days.</b>
              </p>
            </div>
            <div style={{ display: "flex", justifyContent: "center", marginTop: "10px" }}>
              <button onClick={() => setLocation("/")} style={{ background: "#0864d8", color: "#fff", padding: "12px 40px", borderRadius: "6px", fontWeight: 700, fontSize: "16px", display: "flex", alignItems: "center", gap: "10px", border: "none", cursor: "pointer", boxShadow: "0 3px 8px rgba(8, 100, 216, 0.25)" }}>
                Go to Dashboard
              </button>
            </div>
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
