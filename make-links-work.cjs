const fs = require('fs');
const file = 'client/src/pages/Home.tsx';
let content = fs.readFileSync(file, 'utf8');

// Import useLocation
if (!content.includes('useLocation')) {
  content = content.replace('import {', 'import { useLocation } from "wouter";\nimport {');
}

// Add setLocation to Home component
content = content.replace('export default function Home() {', 'export default function Home() {\n  const [_, setLocation] = useLocation();');

// 1. Navigation items
content = content.replace(
  "{['Services', 'GST Law', 'Downloads', 'Search Taxpayer'].map((item) => (",
  `{[
      ['Services', '/services/quicklinks/services'], 
      ['GST Law', '/services/gstlaw/gstlawlist'], 
      ['Downloads', '/services/downloads'], 
      ['Search Taxpayer', '/services/searchIRN']
    ].map(([item, path]) => (`
);
content = content.replace(
  '<button className="nav-item" key={item}>',
  '<button className="nav-item" key={item} onClick={() => setLocation(path)}>'
);

// 2. Other nav items
content = content.replace(
  '<button className="nav-item">▧&nbsp; Help and Taxpayer Facilities</button>',
  '<button className="nav-item" onClick={() => setLocation("/services/HelpandTaxpayer/HelpandTaxpayerfacilities")}>▧&nbsp; Help and Taxpayer Facilities</button>'
);
content = content.replace(
  '<button className="nav-item">e-Invoice</button>',
  '<button className="nav-item" onClick={() => setLocation("/services/quicklinks/services")}>e-Invoice</button>'
);
content = content.replace(
  '<button className="nav-item">News and Updates</button>',
  '<button className="nav-item" onClick={() => setLocation("/services/advisory/advisoryandreleases")}>News and Updates</button>'
);

// 3. Header actions
content = content.replace(
  '<button className="register"><UserRound size={14} /> Register</button>',
  '<button className="register" onClick={() => setLocation("/services/quicklinks/registration")}><UserRound size={14} /> Register</button>'
);
content = content.replace(
  '<button className="login"><LockKeyhole size={13} /> Login</button>',
  '<button className="login" onClick={() => setLocation("/services/quicklinks/registration")}><LockKeyhole size={13} /> Login</button>'
);

// 4. Hero button
content = content.replace(
  '<button className="primary-button">Explore Services <ArrowRight size={16} /></button>',
  '<button className="primary-button" onClick={() => setLocation("/services/quicklinks/services")}>Explore Services <ArrowRight size={16} /></button>'
);

// 5. Quick Links panel
content = content.replace(
  "{['New Registration', 'Track Application Status', 'PTC/Non-PTC Transition', 'Know Your GSTIN', 'Verify Taxpayer Details', 'e-Invoice Login'].map((x) => <button key={x}><FileCheck2 size={14} />{x}<ChevronRight size={14} /></button>)}",
  `{[
      ['New Registration', '/services/quicklinks/registration'], 
      ['Track Application Status', '/services/trackstatus'], 
      ['PTC/Non-PTC Transition', '/services/quicklinks/services'], 
      ['Know Your GSTIN', '/services/quicklinks/services'], 
      ['Verify Taxpayer Details', '/services/searchIRN'], 
      ['e-Invoice Login', '/services/quicklinks/services']
    ].map(([x, path]) => <button key={x} onClick={() => setLocation(path)}><FileCheck2 size={14} />{x}<ChevronRight size={14} /></button>)}`
);
content = content.replace(
  '<button className="all-links">All Quick Links <ExternalLink size={14} /></button>',
  '<button className="all-links" onClick={() => setLocation("/services/quicklinks/services")}>All Quick Links <ExternalLink size={14} /></button>'
);

// 6. View All / News links
content = content.replace(
  '<button className="text-action">View All <ArrowRight size={14} /></button>',
  '<button className="text-action" onClick={() => setLocation("/services/advisory/advisoryandreleases")}>View All <ArrowRight size={14} /></button>'
);
content = content.replace(
  '<button className="below-action">View All Updates <ArrowRight size={14} /></button>',
  '<button className="below-action" onClick={() => setLocation("/services/advisory/advisoryandreleases")}>View All Updates <ArrowRight size={14} /></button>'
);

// 7. Help topics panel
content = content.replace(
  "{['How do I register with GST?', 'How do I apply for refund?', 'How do I file returns?', 'How can I use Returns Offline Tool?', 'How do I file an appeal?', 'How do I file intimation about voluntary payment?'].map((x) => <button key={x}>{x}<ChevronRight size={14} /></button>)}",
  "{['How do I register with GST?', 'How do I apply for refund?', 'How do I file returns?', 'How can I use Returns Offline Tool?', 'How do I file an appeal?', 'How do I file intimation about voluntary payment?'].map((x) => <button key={x} onClick={() => setLocation('/services/HelpandTaxpayer/HelpandTaxpayerfacilities')}>{x}<ChevronRight size={14} /></button>)}"
);

// 8. Footer links
// I'll make the footer titles match some routes or just leave them. The prompt says "make all the clickable links and buttonson home apge work". I'll add setLocation to the spans in the footer.
content = content.replace(
  '<span key={item}>{item}</span>',
  '<span key={item} onClick={() => setLocation(item.includes("Policy") ? "/policies/website" : item.includes("Disclaimer") ? "/policies/disclaimer" : "/services/quicklinks/services")} style={{ cursor: "pointer" }}>{item}</span>'
);

fs.writeFileSync(file, content);
