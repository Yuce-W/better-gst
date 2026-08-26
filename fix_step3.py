import re

with open('client/src/pages/NewRegistrationForm.tsx', 'r') as f:
    content = f.read()

# Add step 3 and generatedTRN state
content = content.replace(
    'const handleVerify = (e: React.FormEvent) => {\n    e.preventDefault();\n    setLocation("/404");\n  };',
    'const handleVerify = (e: React.FormEvent) => {\n    e.preventDefault();\n    setStep(3);\n  };\n  const [generatedTRN] = useState("07" + Math.random().toString(36).substring(2, 11).toUpperCase() + "1ZE");'
)

# Replace the part after step === 1
# Original: `) : (\n          <form className="gst-form"... </form>\n  )}`
# Replace with `) : step === 2 ? (\n          <form className="gst-form"... </form>\n  ) : (\n          <div>...</div>\n  )}`

step3_jsx = """  ) : step === 2 ? (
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
  )}"""

# Replace the specific block
# It currently matches: `) : (\n          <form className="gst-form" style={{ display: "flex", flexDirection: "column", gap: "24px" }} onSubmit={handleVerify}>\n            <div style={{ background: "#eef5fc", padding: "20px", borderRadius: "8px", border: "1px solid #b6d3f0", color: "#153965" }}>\n              <p style={{ margin: 0, fontSize: "15px", fontWeight: 500 }}>OTP has been sent to your Email ID and Mobile Number. Please verify to generate TRN.</p>\n            </div>\n            \n            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>\n              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>\n                <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Mobile OTP <span style={{ color: "#d93025" }}>*</span></label>\n                <input type="text" placeholder="Enter Mobile OTP" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", letterSpacing: "2px" }} required />\n                <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ fontSize: "12px", color: "#6b7e96" }}>Time remaining: 09:59</span><button type="button" style={{ background: "none", border: "none", color: "#0864d8", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>Resend OTP</button></div>\n              </div>\n              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>\n                <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Email OTP <span style={{ color: "#d93025" }}>*</span></label>\n                <input type="text" placeholder="Enter Email OTP" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", letterSpacing: "2px" }} required />\n              </div>\n            </div>\n\n            <div style={{ borderTop: "1px solid #edf2f8", margin: "10px 0", paddingTop: "24px", display: "flex", gap: "16px", justifyContent: "flex-end" }}>\n              <button type="button" onClick={() => setStep(1)} style={{ background: "#f4f7fb", color: "#183e79", padding: "12px 24px", borderRadius: "6px", fontWeight: 700, fontSize: "15px", border: "1px solid #dce8f5", cursor: "pointer" }}>\n                Back\n              </button>\n              <button type="submit" style={{ background: "#0864d8", color: "#fff", padding: "12px 32px", borderRadius: "6px", fontWeight: 700, fontSize: "15px", display: "flex", alignItems: "center", gap: "10px", border: "none", cursor: "pointer", boxShadow: "0 3px 8px rgba(8, 100, 216, 0.25)" }}>\n                Proceed <ArrowRight size={16} />\n              </button>\n            </div>\n          </form>\n  )}`
old_part = content.split(') : (')[1].split('</form>\n  )}')[0] + '</form>\n  )}'
content = content.replace(') : (\n' + old_part, step3_jsx)

with open('client/src/pages/NewRegistrationForm.tsx', 'w') as f:
    f.write(content)
