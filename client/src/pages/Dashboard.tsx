import { LogOut, Home as HomeIcon, ChevronRight, User, FileText, IndianRupee, FileWarning, Search, Download } from "lucide-react";
import { useLocation } from "wouter";

export default function Dashboard() {
  const [, setLocation] = useLocation();

  return (
    <div className="gst-app portal-page" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      

      <main className="portal-shell" style={{ flex: 1 }}>
        <div className="crumbs">
          <button onClick={() => setLocation("/")}><HomeIcon size={13}/> Home</button><ChevronRight size={13}/>
          <span>Dashboard</span>
        </div>

        <section className="portal-content" style={{ marginTop: "20px", padding: "0 20px" }}>
          
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "24px" }}>
            <div>
              <span className="eyebrow" style={{ color: "var(--accent-light)", fontWeight: 800, fontSize: "14px", letterSpacing: "1px", display: "block", marginBottom: "8px" }}>TAXPAYER PORTAL</span>
              <h2 style={{ fontSize: "28px", color: "var(--heading-dark)", margin: 0, fontWeight: 700, letterSpacing: "-0.5px" }}>Dashboard</h2>
            </div>
            <div style={{ background: "var(--bg-blue-tint)", padding: "12px 16px", borderRadius: "8px", border: "1px solid #c5d0e0", fontSize: "14px", color: "var(--text-primary)" }}>
              GSTIN: <strong>22AAAAA0000A1Z5</strong> | Status: <strong style={{ color: "#1c8d61" }}>Active</strong>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", marginBottom: "30px" }}>
            <div style={{ background: "var(--bg-card)", border: "1px solid #dce8f5", borderRadius: "12px", padding: "24px", boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}><IndianRupee size={24} color="var(--accent-blue)" /><h3 style={{ margin: 0, fontSize: "18px", color: "var(--text-primary)" }}>Electronic Cash Ledger</h3></div>
              <div style={{ fontSize: "28px", fontWeight: 800, color: "var(--heading-dark)", marginBottom: "8px" }}>₹ 1,45,200</div>
              <div style={{ fontSize: "13px", color: "var(--text-muted)" }}>Last updated: Today, 09:30 AM</div>
            </div>
            <div style={{ background: "var(--bg-card)", border: "1px solid #dce8f5", borderRadius: "12px", padding: "24px", boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}><IndianRupee size={24} color="#1c8d61" /><h3 style={{ margin: 0, fontSize: "18px", color: "var(--text-primary)" }}>Electronic Credit Ledger</h3></div>
              <div style={{ fontSize: "28px", fontWeight: 800, color: "var(--heading-dark)", marginBottom: "8px" }}>₹ 42,050</div>
              <div style={{ fontSize: "13px", color: "var(--text-muted)" }}>Last updated: Today, 09:30 AM</div>
            </div>
            <div style={{ background: "var(--bg-card)", border: "1px solid #dce8f5", borderRadius: "12px", padding: "24px", boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}><IndianRupee size={24} color="#d93025" /><h3 style={{ margin: 0, fontSize: "18px", color: "var(--text-primary)" }}>Electronic Liability Register</h3></div>
              <div style={{ fontSize: "28px", fontWeight: 800, color: "var(--heading-dark)", marginBottom: "8px" }}>₹ 12,000</div>
              <div style={{ fontSize: "13px", color: "var(--text-muted)" }}>Pending liabilities</div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "24px" }}>
            <div style={{ background: "var(--bg-card)", border: "1px solid #dce8f5", borderRadius: "12px", padding: "24px", boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}>
              <h3 style={{ margin: "0 0 20px", fontSize: "18px", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "10px" }}><FileText size={20} color="var(--accent-blue)" /> Return Filing Reminders</h3>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
                <thead>
                  <tr style={{ background: "var(--bg-subtle)", color: "var(--text-muted)", textAlign: "left" }}>
                    <th style={{ padding: "12px", borderBottom: "1px solid #c5d0e0" }}>Return Type</th>
                    <th style={{ padding: "12px", borderBottom: "1px solid #c5d0e0" }}>Period</th>
                    <th style={{ padding: "12px", borderBottom: "1px solid #c5d0e0" }}>Due Date</th>
                    <th style={{ padding: "12px", borderBottom: "1px solid #c5d0e0" }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: "16px 12px", borderBottom: "1px solid var(--border-light)", color: "var(--text-primary)", fontWeight: 600 }}>GSTR-1</td>
                    <td style={{ padding: "16px 12px", borderBottom: "1px solid var(--border-light)", color: "var(--text-secondary)" }}>July 2026</td>
                    <td style={{ padding: "16px 12px", borderBottom: "1px solid var(--border-light)", color: "var(--text-secondary)" }}>11th Aug 2026</td>
                    <td style={{ padding: "16px 12px", borderBottom: "1px solid var(--border-light)" }}><span style={{ background: "var(--bg-green-tint)", color: "#1c8d61", padding: "4px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: 700 }}>FILED</span></td>
                  </tr>
                  <tr>
                    <td style={{ padding: "16px 12px", borderBottom: "1px solid var(--border-light)", color: "var(--text-primary)", fontWeight: 600 }}>GSTR-3B</td>
                    <td style={{ padding: "16px 12px", borderBottom: "1px solid var(--border-light)", color: "var(--text-secondary)" }}>July 2026</td>
                    <td style={{ padding: "16px 12px", borderBottom: "1px solid var(--border-light)", color: "#d93025", fontWeight: 600 }}>20th Aug 2026</td>
                    <td style={{ padding: "16px 12px", borderBottom: "1px solid var(--border-light)" }}><span style={{ background: "var(--bg-red-tint)", color: "#d93025", padding: "4px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: 700 }}>PENDING</span></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div style={{ background: "var(--bg-card)", border: "1px solid #dce8f5", borderRadius: "12px", padding: "24px", boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}>
                <h3 style={{ margin: "0 0 16px", fontSize: "18px", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "10px" }}><FileWarning size={20} color="#d93025" /> Notices</h3>
                <div style={{ padding: "12px", background: "var(--bg-red-tint)", borderLeft: "4px solid #d93025", borderRadius: "4px" }}>
                  <div style={{ color: "#a5160d", fontSize: "14px", fontWeight: 600, marginBottom: "4px" }}>Notice for Late Filing</div>
                  <div style={{ color: "var(--text-secondary)", fontSize: "13px" }}>Please file GSTR-3B immediately to avoid further penalty.</div>
                </div>
              </div>
              
              <div style={{ background: "var(--bg-card)", border: "1px solid #dce8f5", borderRadius: "12px", padding: "24px", boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}>
                <h3 style={{ margin: "0 0 16px", fontSize: "18px", color: "var(--text-primary)" }}>Quick Actions</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <button onClick={() => setLocation("/services/quicklinks/payments/create")} style={{ background: "var(--bg-subtle)", border: "1px solid #c5d0e0", padding: "12px", borderRadius: "6px", color: "var(--text-primary)", fontWeight: 600, textAlign: "left", cursor: "pointer", display: "flex", justifyContent: "space-between" }}>Create Challan <ChevronRight size={16}/></button>
                  <button onClick={() => setLocation("/services/quicklinks/search-irn")} style={{ background: "var(--bg-subtle)", border: "1px solid #c5d0e0", padding: "12px", borderRadius: "6px", color: "var(--text-primary)", fontWeight: 600, textAlign: "left", cursor: "pointer", display: "flex", justifyContent: "space-between" }}>Search IRN <Search size={16}/></button>
                  <button onClick={() => setLocation("/services/quicklinks/user")} style={{ background: "var(--bg-subtle)", border: "1px solid #c5d0e0", padding: "12px", borderRadius: "6px", color: "var(--text-primary)", fontWeight: 600, textAlign: "left", cursor: "pointer", display: "flex", justifyContent: "space-between" }}>Download Certificates <Download size={16}/></button>
                </div>
              </div>
            </div>
          </div>

        </section>
      </main>
    </div>
  );
}
