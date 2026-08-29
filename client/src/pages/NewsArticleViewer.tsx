import { ChevronRight, Home as HomeIcon, ArrowLeft, Printer, Share2, Download } from "lucide-react";
import { useLocation, useRoute } from "wouter";

export default function NewsArticleViewer() {
  const [, setLocation] = useLocation();
  const [match, params] = useRoute("/services/news/article/:id");
  
  const id = parseInt(params?.id || "0", 10);

  const mockNews = [
    { date: "24 Aug 2026", title: "Advisory on GSTR-1/IFF: Introduction of New Tables", tags: ["GSTR-1", "Filing"] },
    { date: "20 Aug 2026", title: "Update on Biometric-Based Aadhaar Authentication", tags: ["Registration", "Security"] },
    { date: "15 Aug 2026", title: "Advisory for Taxpayers on the New Invoice Management System (IMS)", tags: ["IMS", "E-Invoice"] },
    { date: "10 Aug 2026", title: "Changes in GSTR-3B Auto-Population logic for ITC", tags: ["GSTR-3B", "ITC"] }
  ];

  const article = mockNews[id] || mockNews[0];

  return (
    <div className="gst-app portal-page">
      <main className="portal-shell">
        <div className="crumbs">
          <button onClick={() => setLocation("/")}><HomeIcon size={13}/> Home</button><ChevronRight size={13}/>
          <button onClick={() => setLocation("/services/advisory/advisoryandreleases")}>News and Updates</button><ChevronRight size={13}/>
          <span>Article</span>
        </div>

        <section className="portal-content" style={{ marginTop: "20px", maxWidth: "900px", marginLeft: "auto", marginRight: "auto", padding: "40px" }}>
          
          <button onClick={() => window.history.back()} style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--accent-blue)", fontWeight: 600, background: "none", border: "none", cursor: "pointer", padding: "0", marginBottom: "24px" }}>
            <ArrowLeft size={16} /> Back to News List
          </button>

          <div style={{ borderBottom: "1px solid var(--border-light)", paddingBottom: "24px", marginBottom: "30px" }}>
            <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
              {article.tags?.map(tag => (
                <span key={tag} style={{ background: "var(--bg-blue-tint)", color: "var(--text-primary)", padding: "4px 10px", borderRadius: "4px", fontSize: "12px", fontWeight: 600 }}>{tag}</span>
              ))}
            </div>
            <h1 style={{ fontSize: "28px", color: "var(--heading-dark)", margin: "0 0 16px 0", fontWeight: 700, lineHeight: 1.3, letterSpacing: "-0.5px" }}>
              {article.title}
            </h1>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ color: "var(--text-secondary)", fontSize: "14px", fontWeight: 500 }}>
                Published on: <strong style={{ color: "var(--text-primary)" }}>{article.date}</strong>
              </div>
              <div style={{ display: "flex", gap: "12px" }}>
                <button style={{ background: "var(--bg-subtle)", border: "1px solid var(--border-light)", padding: "8px", borderRadius: "6px", color: "var(--text-primary)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }} title="Print"><Printer size={16} /></button>
                <button style={{ background: "var(--bg-subtle)", border: "1px solid var(--border-light)", padding: "8px", borderRadius: "6px", color: "var(--text-primary)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }} title="Share"><Share2 size={16} /></button>
                <button style={{ background: "var(--bg-subtle)", border: "1px solid var(--border-light)", padding: "8px", borderRadius: "6px", color: "var(--text-primary)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }} title="Download PDF"><Download size={16} /></button>
              </div>
            </div>
          </div>

          <div style={{ color: "var(--text-primary)", fontSize: "16px", lineHeight: 1.6, display: "flex", flexDirection: "column", gap: "20px" }}>
            <p><strong>Dear Taxpayers,</strong></p>
            <p>1. This is to inform you that the Goods and Services Tax Network (GSTN) has implemented necessary updates in accordance with the recent decisions taken by the GST Council. These changes are aimed at enhancing the user experience, streamlining compliance requirements, and reducing manual interventions.</p>
            <p>2. In reference to the subject <strong>{article.title}</strong>, taxpayers are advised to take note of the new functional flows which have been made available on the portal. The new logic is designed to automatically populate relevant fields based on the latest filed returns, thereby mitigating the risk of inadvertent clerical errors.</p>
            
            <div style={{ background: "var(--bg-subtle)", borderLeft: "4px solid var(--accent-blue)", padding: "16px", borderRadius: "0 6px 6px 0" }}>
              <h4 style={{ margin: "0 0 8px 0", color: "var(--heading-dark)", fontSize: "15px" }}>Key Highlights of the Update:</h4>
              <ul style={{ margin: 0, paddingLeft: "20px", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: "6px" }}>
                <li>Integration of real-time validation checks for submitted data.</li>
                <li>Enhanced tracking mechanisms for multi-state transactions.</li>
                <li>Optimized performance for bulk uploads during peak filing periods.</li>
              </ul>
            </div>

            <p>3. Taxpayers facing any technical anomalies or discrepancies while accessing the new features are requested to clear their browser cache, or alternatively, raise a ticket on the Grievance Redressal Portal.</p>
            <p>4. For detailed step-by-step instructions and user manuals, please navigate to the Help and Taxpayer Facilities section under the main navigation menu.</p>
            
            <div style={{ marginTop: "20px" }}>
              <p style={{ margin: 0 }}>Thanking you,</p>
              <p style={{ margin: "4px 0 0 0", fontWeight: 600 }}>Team GSTN</p>
            </div>
          </div>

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
