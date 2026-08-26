const fs = require('fs');
let content = fs.readFileSync('client/src/pages/NewRegistrationForm.tsx', 'utf8');

// Import useState and states data
content = content.replace(
  'import { useLocation } from "wouter";',
  'import { useLocation } from "wouter";\nimport { useState } from "react";\nimport statesData from "../data/indiaStates.json";'
);

// Add states
content = content.replace(
  'export default function NewRegistrationForm() {\n  const [, setLocation] = useLocation();',
  `export default function NewRegistrationForm() {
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
    setLocation("/404");
  };
`
);

// Replace state select
content = content.replace(
  /<select style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none" }} required>\s*<option value="">Select State<\/option>\s*<option>Maharashtra<\/option>\s*<option>Delhi<\/option>\s*<option>Karnataka<\/option>\s*<option>Gujarat<\/option>\s*<\/select>/s,
  `<select value={selectedState} onChange={(e) => setSelectedState(e.target.value)} style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", cursor: "pointer", appearance: "auto" }} required>
                  <option value="">Select State</option>
                  {Object.keys(statesData).map(state => <option key={state} value={state}>{state}</option>)}
                </select>`
);

// Replace district select
content = content.replace(
  /<select style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none" }} required>\s*<option value="">Select District<\/option>\s*<option>Mumbai<\/option>\s*<option>Pune<\/option>\s*<option>Bangalore Urban<\/option>\s*<option>New Delhi<\/option>\s*<\/select>/s,
  `<select disabled={!selectedState} style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", cursor: selectedState ? "pointer" : "not-allowed", appearance: "auto" }} required>
                  <option value="">Select District</option>
                  {districts.map(dist => <option key={dist} value={dist}>{dist}</option>)}
                </select>`
);

// Better Captcha
content = content.replace(
  /<div style={{ background: "#fff", padding: "10px 20px", border: "1px solid #aec8e4", borderRadius: "4px", fontSize: "20px", fontWeight: 800, letterSpacing: "4px", color: "#0645c2", userSelect: "none" }}>6 8 4 9 2<\/div>/s,
  `<div style={{ background: "#fff url('data:image/svg+xml;utf8,<svg width=\"120\" height=\"40\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M0,10 Q30,30 60,10 T120,20 M0,25 Q40,5 80,35 T120,15 M10,0 L10,40 M30,0 L40,40 M60,0 L50,40 M80,0 L90,40\" stroke=\"%23aec8e4\" fill=\"none\" stroke-width=\"1.5\"/></svg>')", backgroundSize: "cover", padding: "10px 20px", border: "1px solid #c5d0e0", borderRadius: "4px", fontSize: "22px", fontWeight: 800, letterSpacing: "6px", color: "#153965", userSelect: "none", fontStyle: "italic", textDecoration: "line-through", textDecorationColor: "rgba(0,0,0,0.3)" }}>{captchaCode}</div>`
);

// Replace Form Body with Step 1 and Step 2
content = content.replace(
  /<form className="gst-form" style={{ display: "flex", flexDirection: "column", gap: "24px" }} onSubmit={\(e\) => \{ e.preventDefault\(\); setLocation\("\/404"\); \}}>.*?<\/form>/s,
  `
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
              <div style={{ background: "#fff url('data:image/svg+xml;utf8,<svg width=\\"120\\" height=\\"40\\" xmlns=\\"http://www.w3.org/2000/svg\\"><path d=\\"M0,10 Q30,30 60,10 T120,20 M0,25 Q40,5 80,35 T120,15 M10,0 L10,40 M30,0 L40,40 M60,0 L50,40 M80,0 L90,40\\" stroke=\\"%23aec8e4\\" fill=\\"none\\" stroke-width=\\"1.5\\"/></svg>')", backgroundSize: "cover", padding: "10px 20px", border: "1px solid #c5d0e0", borderRadius: "4px", fontSize: "22px", fontWeight: 800, letterSpacing: "6px", color: "#153965", userSelect: "none", fontStyle: "italic", textDecoration: "line-through", textDecorationColor: "rgba(0,0,0,0.3)" }}>{captchaCode}</div>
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
  ) : (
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
  )}
`
);

fs.writeFileSync('client/src/pages/NewRegistrationForm.tsx', content);
