import { useState } from "react";
import { CheckCircle2, ChevronRight, Home as HomeIcon, LockKeyhole, Save, ShieldCheck, UserRound } from "lucide-react";
import { useLocation } from "wouter";
import PortalNav from "../components/PortalNav";

export default function SavedApplication() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const mockARN = "AA220826000001A";

  const tabs = [
    "Business Details",
    "Promoter / Partners",
    "Authorized Signatory",
    "Principal Place of Business",
    "Additional Places of Business",
    "Goods and Services",
    "State Specific Information",
    "Aadhaar Authentication",
    "Verification"
  ];

  if (submitted) {
    return (
      <div className="gst-app portal-page">
        
        <main className="portal-shell" style={{ padding: "60px 20px" }}>
          <div style={{ maxWidth: "600px", margin: "0 auto", background: "var(--bg-card)", padding: "40px", borderRadius: "8px", border: "1px solid #dce8f5", textAlign: "center" }}>
            <div style={{ width: "80px", height: "80px", background: "var(--bg-green-tint)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
              <CheckCircle2 size={40} color="#1c8d61" />
            </div>
            <h2 style={{ fontSize: "24px", color: "var(--heading-dark)", marginBottom: "16px" }}>Demonstration Submission Successful</h2>
            <p style={{ color: "var(--text-secondary)", marginBottom: "24px", lineHeight: "1.6" }}>
              This is a local demonstration. No real application has been submitted to the GSTN.<br/><br/>
              Mock Application Reference Number (ARN):<br/>
              <strong style={{ fontSize: "20px", color: "var(--text-primary)", letterSpacing: "1px" }}>{mockARN}</strong>
            </p>
            <button onClick={() => setLocation("/")} style={{ background: "var(--accent-blue)", color: "#fff", padding: "12px 32px", borderRadius: "6px", fontWeight: 700, border: "none", cursor: "pointer" }}>Return to Home</button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="gst-app portal-page">
      <header className="site-header">
        <div className="utility-bar">
          <div className="brand-lockup" onClick={() => setLocation("/")} style={{ cursor: "pointer" }}>
            <div className="civic-mark"><img src="/logo.png" alt="Emblem" /></div>
            <div><div className="brand-name">Goods and Services Tax</div><div className="brand-subtitle">Government of India, States and Union Territories</div></div>
          </div>
          <div className="utility-actions">
            <span>Skip to Main Content</span><span>|</span><span>A+</span><span>A</span><span>A-</span><span>|</span><span className="contrast">◐</span>
            <button className="register" onClick={() => setLocation("/register")}><UserRound size={14}/> Register</button>
            <button className="login" onClick={() => setLocation("/login")}><LockKeyhole size={13}/> Login</button>
          </div>
        </div>
        <PortalNav />
      </header>

      <main className="portal-shell">
        <div className="crumbs">
          <button onClick={() => setLocation("/")}><HomeIcon size={13}/> Home</button><ChevronRight size={13}/>
          <button onClick={() => setLocation("/services/quicklinks/registration")}>Registration</button><ChevronRight size={13}/>
          <span>Saved Application</span>
        </div>

        <section className="portal-content" style={{ marginTop: "20px", maxWidth: "1000px", marginLeft: "auto", marginRight: "auto", padding: "40px" }}>
          
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderBottom: "1px solid var(--border-light)", paddingBottom: "20px", marginBottom: "30px" }}>
            <div>
              <span style={{ color: "var(--accent-light)", fontWeight: 800, fontSize: "14px", letterSpacing: "1px", display: "block", marginBottom: "8px" }}>PART B</span>
              <h2 style={{ fontSize: "28px", color: "var(--heading-dark)", margin: 0, fontWeight: 700, letterSpacing: "-0.5px" }}>New Registration Application</h2>
            </div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)" }}>Profile Completion: <strong style={{ color: "#1c8d61" }}>{Math.round((activeTab / (tabs.length - 1)) * 100)}%</strong></div>
          </div>
          
          <div style={{ display: "flex", gap: "24px" }}>
            {/* Sidebar Tabs */}
            <div style={{ width: "280px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "4px" }}>
              {tabs.map((tab, idx) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(idx)}
                  style={{
                    textAlign: "left", padding: "12px 16px", borderRadius: "6px", border: "none", cursor: "pointer", fontSize: "14px", fontWeight: 600,
                    background: activeTab === idx ? "var(--bg-blue-tint)" : "transparent",
                    color: activeTab === idx ? "var(--accent-blue)" : "var(--text-secondary)",
                    borderLeft: activeTab === idx ? "4px solid #0864d8" : "4px solid transparent",
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Main Content Area */}
            <div style={{ flex: 1, background: "var(--bg-card)", border: "1px solid #dce8f5", borderRadius: "8px", padding: "32px", minHeight: "400px", display: "flex", flexDirection: "column" }}>
              <div style={{ padding: "12px 16px", background: "var(--bg-yellow-tint)", borderLeft: "4px solid #fbc02d", color: "#827717", fontSize: "14px", marginBottom: "24px" }}>
                <strong>Demo Mode:</strong> Forms are mocked for demonstration purposes. Proceed to the Verification tab to submit.
              </div>

              <h3 style={{ fontSize: "20px", color: "var(--text-primary)", marginBottom: "24px" }}>{tabs[activeTab]}</h3>

              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "20px" }}>
                {activeTab !== tabs.length - 1 ? (
                  <>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>Sample Field 1</label>
                      <input type="text" placeholder="Mock input" style={{ padding: "12px", border: "1px solid #c5d0e0", borderRadius: "4px" }} />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>Sample Field 2</label>
                      <input type="text" placeholder="Mock input" style={{ padding: "12px", border: "1px solid #c5d0e0", borderRadius: "4px" }} />
                    </div>
                  </>
                ) : (
                  <>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "12px", background: "var(--bg-subtle)", padding: "16px", borderRadius: "6px" }}>
                      <input type="checkbox" id="verifyCheck" style={{ marginTop: "4px" }} required />
                      <label htmlFor="verifyCheck" style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: "1.5" }}>
                        I hereby solemnly affirm and declare that the information given herein above is true and correct to the best of my knowledge and belief and nothing has been concealed therefrom.
                      </label>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "10px" }}>
                      <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>Name of Authorized Signatory</label>
                      <select style={{ padding: "12px", border: "1px solid #c5d0e0", borderRadius: "4px" }}><option>Demo User</option></select>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>Place</label>
                      <input type="text" defaultValue="New Delhi" style={{ padding: "12px", border: "1px solid #c5d0e0", borderRadius: "4px" }} />
                    </div>
                  </>
                )}
              </div>

              <div style={{ borderTop: "1px solid var(--border-light)", marginTop: "32px", paddingTop: "24px", display: "flex", justifyContent: "flex-end", gap: "16px" }}>
                <button style={{ background: "var(--bg-subtle)", color: "var(--heading-dark)", padding: "10px 24px", borderRadius: "6px", fontWeight: 700, border: "1px solid #dce8f5", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>
                  <Save size={16} /> Save & Continue
                </button>
                {activeTab < tabs.length - 1 ? (
                  <button onClick={() => setActiveTab(t => t + 1)} style={{ background: "var(--accent-blue)", color: "#fff", padding: "10px 24px", borderRadius: "6px", fontWeight: 700, border: "none", cursor: "pointer" }}>
                    Next <ChevronRight size={16} />
                  </button>
                ) : (
                  <button onClick={() => setSubmitted(true)} style={{ background: "#1c8d61", color: "#fff", padding: "10px 24px", borderRadius: "6px", fontWeight: 700, border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>
                    <ShieldCheck size={16} /> Submit with EVC
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
