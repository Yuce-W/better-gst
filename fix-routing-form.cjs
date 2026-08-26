const fs = require('fs');
let appContent = fs.readFileSync('client/src/App.tsx', 'utf8');

// Add import
if (!appContent.includes('NewRegistrationForm')) {
  appContent = appContent.replace('import Registration from "./pages/Registration";', 'import Registration from "./pages/Registration";\nimport NewRegistrationForm from "./pages/NewRegistrationForm";');
}
// Add Route
if (!appContent.includes('/services/quicklinks/registration/new')) {
  appContent = appContent.replace('<Route path={"/services/quicklinks/registration"} component={Registration} />', '<Route path={"/services/quicklinks/registration"} component={Registration} />\n      <Route path={"/services/quicklinks/registration/new"} component={NewRegistrationForm} />');
}
fs.writeFileSync('client/src/App.tsx', appContent);

let regContent = fs.readFileSync('client/src/pages/Registration.tsx', 'utf8');
regContent = regContent.replace(
  '<button className="registration-card" key={link.title} onClick={() => setLocation("/404")}>',
  '<button className="registration-card" key={link.title} onClick={() => setLocation(link.title === "New Registration" ? "/services/quicklinks/registration/new" : "/404")}>'
);
fs.writeFileSync('client/src/pages/Registration.tsx', regContent);
