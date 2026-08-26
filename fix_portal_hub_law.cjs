const fs = require('fs');
let content = fs.readFileSync('client/src/pages/PortalHub.tsx', 'utf8');

content = content.replace(
  'else if (title === "User Services") setLocation("/services/quicklinks/userservices");\n  else setLocation("/404");',
  'else if (title === "User Services") setLocation("/services/quicklinks/userservices");\n  else if (title === "GST Acts") setLocation("/services/gstlaw/acts");\n  else if (title === "GST Rules") setLocation("/services/gstlaw/rules");\n  else if (title === "Notifications") setLocation("/services/gstlaw/notifications");\n  else if (title === "Circulars") setLocation("/services/gstlaw/circulars");\n  else setLocation("/404");'
);

fs.writeFileSync('client/src/pages/PortalHub.tsx', content);
