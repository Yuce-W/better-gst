const fs = require('fs');
let content = fs.readFileSync('client/src/pages/PortalHub.tsx', 'utf8');

content = content.replace(
  'else if (title === "Circulars") setLocation("/services/gstlaw/circulars");\n  else setLocation("/404");',
  'else if (title === "Circulars") setLocation("/services/gstlaw/circulars");\n  else if (title === "Forms") setLocation("/services/downloads/forms");\n  else if (title === "Offline Utilities") setLocation("/services/downloads/offline_utilities");\n  else if (title === "User Manuals") setLocation("/services/downloads/user_manuals");\n  else if (title === "System Requirements") setLocation("/services/downloads/system_requirements");\n  else setLocation("/404");'
);

fs.writeFileSync('client/src/pages/PortalHub.tsx', content);
