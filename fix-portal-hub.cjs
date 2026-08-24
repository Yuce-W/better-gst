const fs = require('fs');
const file = 'client/src/pages/PortalHub.tsx';
let content = fs.readFileSync(file, 'utf8');

if (!content.includes('useLocation')) {
  content = content.replace('import {', 'import { useLocation } from "wouter";\nimport {');
}

// Add setLocation to PortalHub
content = content.replace(
  'export default function PortalHub(){const config=routeConfig[getKey()];',
  'export default function PortalHub(){const config=routeConfig[getKey()]; const [_, setLocation] = useLocation();\n\nconst handleCardClick = (title) => {\n  if (title === "Registration") setLocation("/services/quicklinks/registration");\n  else if (title === "Payments") setLocation("/services/quicklinks/payments");\n  else setLocation("/404");\n};\n'
);

// Map the card clicks
content = content.replace(
  '<button className="payment-card portal-card" key={card.title}>',
  '<button className="payment-card portal-card" key={card.title} onClick={() => handleCardClick(card.title)}>'
);

// Also add click to "Back to GST Home"
content = content.replace(
  '<button>Back to GST Home <ArrowUpRight size={15}/></button>',
  '<button onClick={() => setLocation("/")}>Back to GST Home <ArrowUpRight size={15}/></button>'
);

// Add click to Logo
content = content.replace(
  '<div className="brand-lockup">',
  '<div className="brand-lockup" onClick={() => setLocation("/")} style={{ cursor: "pointer" }}>'
);

// Add click to home crumb
content = content.replace(
  '<button><HomeIcon size={13}/> Home</button>',
  '<button onClick={() => setLocation("/")}><HomeIcon size={13}/> Home</button>'
);

// Navigation clicks in header
content = content.replace(
  '<button className="home-tab"><HomeIcon size={15}/> Home</button>',
  '<button className="home-tab" onClick={() => setLocation("/")}><HomeIcon size={15}/> Home</button>'
);
content = content.replace(
  "{['Services','GST Law','Downloads','Search Taxpayer'].map(item=><button className=\"nav-item\" key={item}>{item}<ChevronDown size={13}/></button>)}",
  "{[\n    ['Services', '/services/quicklinks/services'], \n    ['GST Law', '/services/gstlaw/gstlawlist'], \n    ['Downloads', '/services/downloads'], \n    ['Search Taxpayer', '/services/searchIRN']\n  ].map(([item, path]) => (\n    <button className=\"nav-item\" key={item} onClick={() => setLocation(path)}>\n      {item}\n      <ChevronDown size={13} />\n    </button>\n  ))}"
);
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

// Register and Login
content = content.replace(
  '<button className="register"><UserRound size={14}/> Register</button>',
  '<button className="register" onClick={() => setLocation("/services/quicklinks/registration")}><UserRound size={14}/> Register</button>'
);
content = content.replace(
  '<button className="login"><LockKeyhole size={13}/> Login</button>',
  '<button className="login" onClick={() => setLocation("/services/quicklinks/registration")}><LockKeyhole size={13}/> Login</button>'
);

// Footer links
content = content.replace(
  '<span key={item}>{item}</span>',
  '<span key={item} onClick={() => setLocation(item.includes("Policy") ? "/policies/website" : item.includes("Disclaimer") ? "/policies/disclaimer" : "/services/quicklinks/services")} style={{ cursor: "pointer" }}>{item}</span>'
);

// Back top
content = content.replace(
  '<button className="back-top">↑</button>',
  '<button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>'
);

fs.writeFileSync(file, content);
