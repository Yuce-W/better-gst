const fs = require('fs');
const file = 'client/src/pages/Registration.tsx';
let content = fs.readFileSync(file, 'utf8');

if (!content.includes('useLocation')) {
  content = content.replace('import { Link } from "wouter";', 'import { Link, useLocation } from "wouter";');
}

content = content.replace(
  'export default function Registration() {',
  'export default function Registration() {\n  const [_, setLocation] = useLocation();'
);

// Map the card clicks to 404 (leaf node)
content = content.replace(
  '<button className="registration-card" key={link.title}>',
  '<button className="registration-card" key={link.title} onClick={() => setLocation("/404")}>'
);

// Add click to Logo
content = content.replace(
  '<div className="brand-lockup">',
  '<div className="brand-lockup" onClick={() => setLocation("/")} style={{ cursor: "pointer" }}>'
);

// Utility actions
content = content.replace(
  '<button className="register"><UserRound size={14}/> Register</button>',
  '<button className="register" onClick={() => setLocation("/services/quicklinks/registration")}><UserRound size={14}/> Register</button>'
);
content = content.replace(
  '<button className="login"><LockKeyhole size={13}/> Login</button>',
  '<button className="login" onClick={() => setLocation("/services/quicklinks/registration")}><LockKeyhole size={13}/> Login</button>'
);

// Crumbs
content = content.replace(
  '<button><HomeIcon size={13}/> Home</button>',
  '<button onClick={() => setLocation("/")}><HomeIcon size={13}/> Home</button>'
);
content = content.replace(
  '<button>Services</button>',
  '<button onClick={() => setLocation("/services/quicklinks/services")}>Services</button>'
);

// Footer note button
content = content.replace(
  '<button>Explore Help Facilities <ArrowUpRight size={15}/></button>',
  '<button onClick={() => setLocation("/services/HelpandTaxpayer/HelpandTaxpayerfacilities")}>Explore Help Facilities <ArrowUpRight size={15}/></button>'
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
