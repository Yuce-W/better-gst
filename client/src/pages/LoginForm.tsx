import { useState } from "react";
import { ArrowRight, LockKeyhole, UserRound, Home as HomeIcon, ChevronRight } from "lucide-react";
import { useLocation } from "wouter";

export default function LoginForm() {
  const [, setLocation] = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const captchaCode = "10983";

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "22AAAAA0000A1Z5" && password === "Demo@123") {
      setLocation("/dashboard");
    } else {
      setError("Invalid Username or Password. Please try again.");
    }
  };

  return (
    <div className="gst-app portal-page" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      

      <main className="portal-shell" style={{ flex: 1 }}>
        <div className="crumbs">
          <button onClick={() => setLocation("/")}><HomeIcon size={13}/> Home</button><ChevronRight size={13}/>
          <span>Login</span>
        </div>

        <section className="portal-content" style={{ marginTop: "40px", maxWidth: "500px", marginLeft: "auto", marginRight: "auto", padding: "40px", background: "var(--bg-card)", border: "1px solid #dce8f5", borderRadius: "12px", boxShadow: "0 8px 30px rgba(50, 87, 123, 0.08)" }}>
          
          <h2 style={{ fontSize: "24px", color: "var(--heading-dark)", margin: "0 0 24px", fontWeight: 700, textAlign: "center" }}>Login</h2>

          <div style={{ padding: "12px 16px", background: "var(--bg-highlight)", borderLeft: "4px solid #0864d8", color: "var(--text-primary)", fontSize: "13px", marginBottom: "24px" }}>
            <strong>Demo Access:</strong><br/>
            Username: <code>22AAAAA0000A1Z5</code><br/>
            Password: <code>Demo@123</code>
          </div>

          {error && (
            <div style={{ padding: "12px 16px", background: "var(--bg-red-tint)", borderLeft: "4px solid #d93025", color: "#d93025", fontSize: "14px", marginBottom: "24px" }}>
              {error}
            </div>
          )}

          <form className="gst-form" style={{ display: "flex", flexDirection: "column", gap: "20px" }} onSubmit={handleLogin}>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>Username <span style={{ color: "#d93025" }}>*</span></label>
              <input type="text" placeholder="Enter Username" value={username} onChange={(e) => { setUsername(e.target.value); setError(""); }} style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", outline: "none" }} required />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>Password <span style={{ color: "#d93025" }}>*</span></label>
              <input type="password" placeholder="Enter Password" value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }} style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", outline: "none" }} required />
            </div>

            <div style={{ background: "var(--bg-subtle)", padding: "12px", borderRadius: "8px", border: "1px solid #dce8f5", display: "flex", alignItems: "center", gap: "12px" }}>
              <div className="captcha-display" style={{ background: "var(--bg-card)", padding: "8px 16px", border: "1px solid #c5d0e0", borderRadius: "4px", fontSize: "20px", fontWeight: 800, letterSpacing: "6px", color: "var(--text-primary)" }}>{captchaCode}</div>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "4px" }}>
                <input type="text" placeholder="Type here" style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "14px", outline: "none" }} required />
              </div>
            </div>

            <button type="submit" style={{ background: "var(--accent-blue)", color: "#fff", padding: "14px", borderRadius: "6px", fontWeight: 700, fontSize: "16px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", border: "none", cursor: "pointer", boxShadow: "0 3px 8px rgba(8, 100, 216, 0.25)", marginTop: "10px" }}>
              Login <ArrowRight size={18} />
            </button>
            
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginTop: "8px" }}>
              <button type="button" style={{ background: "none", border: "none", color: "var(--accent-blue)", cursor: "pointer", fontWeight: 600 }}>Forgot Username?</button>
              <button type="button" style={{ background: "none", border: "none", color: "var(--accent-blue)", cursor: "pointer", fontWeight: 600 }}>Forgot Password?</button>
            </div>
          </form>

        </section>
      </main>
    </div>
  );
}
