const fs = require('fs');
let appContent = fs.readFileSync('client/src/App.tsx', 'utf8');

// Add import
if (!appContent.includes('TrackStatusForm')) {
  appContent = appContent.replace('import Registration from "./pages/Registration";', 'import Registration from "./pages/Registration";\nimport TrackStatusForm from "./pages/TrackStatusForm";');
}
// Add Route
if (!appContent.includes('/services/arnstatus')) {
  appContent = appContent.replace('<Route path={"/services/quicklinks/registration"} component={Registration} />', '<Route path={"/services/quicklinks/registration"} component={Registration} />\n      <Route path={"/services/arnstatus"} component={TrackStatusForm} />');
}
fs.writeFileSync('client/src/App.tsx', appContent);

let regContent = fs.readFileSync('client/src/pages/Registration.tsx', 'utf8');
regContent = regContent.replace(
  'link.title === "New Registration" ? "/services/quicklinks/registration/new" : "/404"',
  'link.title === "New Registration" ? "/services/quicklinks/registration/new" : (link.title === "Track Application Status" ? "/services/arnstatus" : "/404")'
);
fs.writeFileSync('client/src/pages/Registration.tsx', regContent);

// And PortalHub has a Track Application Status button!
let portalContent = fs.readFileSync('client/src/pages/PortalHub.tsx', 'utf8');
portalContent = portalContent.replace(
  'else setLocation("/404");',
  'else if (title === "Track Application Status") setLocation("/services/arnstatus");\n  else setLocation("/404");'
);
fs.writeFileSync('client/src/pages/PortalHub.tsx', portalContent);

// Home.tsx Quick Links has Track Application Status
let homeContent = fs.readFileSync('client/src/pages/Home.tsx', 'utf8');
homeContent = homeContent.replace(
  "['Track Application Status', '/services/trackstatus']",
  "['Track Application Status', '/services/arnstatus']"
);
fs.writeFileSync('client/src/pages/Home.tsx', homeContent);

