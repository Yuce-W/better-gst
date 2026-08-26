const fs = require('fs');
let content = fs.readFileSync('client/src/pages/PortalHub.tsx', 'utf8');

content = content.replace(
  'else if (title === "System Requirements") setLocation("/services/downloads/system_requirements");\n  else setLocation("/404");',
  'else if (title === "System Requirements") setLocation("/services/downloads/system_requirements");\n  else if (title === "GST Knowledge Portal") setLocation("/services/help/knowledge");\n  else if (title === "GST Media") setLocation("/services/help/media");\n  else if (title === "Grievance Nodal Officers") setLocation("/services/help/grievance");\n  else setLocation("/404");'
);

fs.writeFileSync('client/src/pages/PortalHub.tsx', content);
