const fs = require('fs');

const generateForm = (title, formFields, breadcrumbs, eyebrow) => {
  return `import { ArrowRight, ShieldCheck, Home as HomeIcon, ChevronRight, LockKeyhole, UserRound } from "lucide-react";
import { useLocation } from "wouter";

export default function GeneratedForm() {
  const [, setLocation] = useLocation();
  const captchaCode = Math.floor(10000 + Math.random() * 90000).toString();

  return (
    <div className="gst-app portal-page">
      <header className="site-header">
        <div className="utility-bar">
          <div className="brand-lockup" onClick={() => setLocation("/")} style={{ cursor: "pointer" }}>
            <div className="civic-mark"><ShieldCheck size={22} strokeWidth={2.5}/></div>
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
          ${breadcrumbs.map(b => `<button onClick={() => setLocation("${b.path}")}>${b.name}</button><ChevronRight size={13}/>`).join('')}
          <span>${title}</span>
        </div>

        <section className="portal-content" style={{ marginTop: "20px", maxWidth: "700px", marginLeft: "auto", marginRight: "auto", padding: "40px" }}>
          <div className="section-intro" style={{ marginBottom: "30px", borderBottom: "1px solid #edf2f8", paddingBottom: "20px" }}>
            <div>
              <span className="eyebrow" style={{ color: "#1b6dc3", fontWeight: 800, fontSize: "14px", letterSpacing: "1px", display: "block", marginBottom: "8px" }}>${eyebrow}</span>
              <h2 style={{ fontSize: "28px", color: "#0b2e68", margin: 0, fontWeight: 700, letterSpacing: "-0.5px" }}>${title}</h2>
              <p style={{ color: "#4e6581", marginTop: "8px", fontSize: "15px" }}>Fill in the details below to proceed.</p>
            </div>
          </div>

          <form className="gst-form" style={{ display: "flex", flexDirection: "column", gap: "24px" }} onSubmit={(e) => { e.preventDefault(); setLocation("/404"); }}>
            
            ${formFields}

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
}`;
};

// 1. SearchIRNForm
const searchIrnFields = `
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Enter IRN <span style={{ color: "#d93025" }}>*</span></label>
              <input type="text" placeholder="Invoice Reference Number (64 characters)" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", textTransform: "uppercase" }} required />
            </div>`;
fs.writeFileSync('client/src/pages/SearchIRNForm.tsx', generateForm("Search e-Invoice / IRN", searchIrnFields, [], "VERIFICATION"));

// 2. CreateChallanForm
const createChallanFields = `
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>GSTIN / Other Id <span style={{ color: "#d93025" }}>*</span></label>
              <input type="text" placeholder="Enter GSTIN / Other Id" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", textTransform: "uppercase" }} required />
            </div>`;
fs.writeFileSync('client/src/pages/CreateChallanForm.tsx', generateForm("Create Challan", createChallanFields, [{name: 'Payments', path: '/services/quicklinks/payments'}], "PAYMENTS"));

// 3. TrackPaymentForm
const trackPaymentFields = `
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Enter GSTIN <span style={{ color: "#d93025" }}>*</span></label>
              <input type="text" placeholder="Enter GSTIN" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", textTransform: "uppercase" }} required />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label style={{ fontSize: "14px", fontWeight: 600, color: "#153965" }}>Enter CPIN <span style={{ color: "#d93025" }}>*</span></label>
              <input type="text" placeholder="Common Portal Identification Number (14 digit)" style={{ width: "100%", padding: "12px 16px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "15px", color: "#21446f", outline: "none", textTransform: "uppercase" }} required />
            </div>`;
fs.writeFileSync('client/src/pages/TrackPaymentForm.tsx', generateForm("Track Payment Status", trackPaymentFields, [{name: 'Payments', path: '/services/quicklinks/payments'}], "PAYMENTS"));

// Update Routing in App.tsx
let appContent = fs.readFileSync('client/src/App.tsx', 'utf8');
if (!appContent.includes('CreateChallanForm')) {
  appContent = appContent.replace(
    'import TrackStatusForm from "./pages/TrackStatusForm";',
    'import TrackStatusForm from "./pages/TrackStatusForm";\nimport CreateChallanForm from "./pages/CreateChallanForm";\nimport TrackPaymentForm from "./pages/TrackPaymentForm";\nimport SearchIRNForm from "./pages/SearchIRNForm";'
  );
  appContent = appContent.replace(
    '<Route path={"/services/arnstatus"} component={TrackStatusForm} />',
    '<Route path={"/services/arnstatus"} component={TrackStatusForm} />\n      <Route path={"/services/quicklinks/payments/create"} component={CreateChallanForm} />\n      <Route path={"/services/quicklinks/payments/track"} component={TrackPaymentForm} />\n      <Route path={"/services/searchIRN"} component={SearchIRNForm} />'
  );
  fs.writeFileSync('client/src/App.tsx', appContent);
}

// Update PortalHub.tsx to route to Search IRN
let portalContent = fs.readFileSync('client/src/pages/PortalHub.tsx', 'utf8');
portalContent = portalContent.replace(
  'else if (title === "Track Application Status") setLocation("/services/arnstatus");',
  'else if (title === "Track Application Status") setLocation("/services/arnstatus");\n  else if (title === "Search e-invoice / IRN") setLocation("/services/searchIRN");\n  else if (title === "User Services") setLocation("/services/quicklinks/userservices");'
);
fs.writeFileSync('client/src/pages/PortalHub.tsx', portalContent);

// Update Payments.tsx to route to the correct forms
let paymentsContent = fs.readFileSync('client/src/pages/Payments.tsx', 'utf8');
paymentsContent = paymentsContent.replace(
  'onClick={() => setLocation("/404")}',
  'onClick={() => setLocation(link.title === "Create Challan" ? "/services/quicklinks/payments/create" : (link.title === "Track Payment Status" ? "/services/quicklinks/payments/track" : "/404"))}'
);
fs.writeFileSync('client/src/pages/Payments.tsx', paymentsContent);

