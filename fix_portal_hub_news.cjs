const fs = require('fs');
let content = fs.readFileSync('client/src/pages/PortalHub.tsx', 'utf8');

content = content.replace(
  'else if (title === "Grievance Nodal Officers") setLocation("/services/help/grievance");\n  else setLocation("/404");',
  'else if (title === "Grievance Nodal Officers") setLocation("/services/help/grievance");\n  else if (title === "Advisories") setLocation("/services/news/advisories");\n  else if (title === "News Releases") setLocation("/services/news/news");\n  else if (title === "Due Date Updates") setLocation("/services/news/duedates");\n  else setLocation("/404");'
);

fs.writeFileSync('client/src/pages/PortalHub.tsx', content);
