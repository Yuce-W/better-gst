const fs = require('fs');
let portalContent = fs.readFileSync('client/src/pages/PortalHub.tsx', 'utf8');

// Insert userservices configuration
const userServicesConfig = `
  userservices: {
    title: "User Services",
    crumb: "User Services",
    eyebrow: "Account Management",
    description: "Access various account utilities and locate certified GST practitioners.",
    note: "Manage your tax utilities",
    mark: <UserRound size={60} strokeWidth={1} />,
    cards: [
      { title: "Holiday List", description: "View the official holiday list for GST offices and systems.", icon: <Calendar size={22} />, tone: "registration-icon-green" },
      { title: "Locate GST Practitioner", description: "Find and verify certified GST practitioners in your area.", icon: <Search size={22} />, tone: "registration-icon-blue" },
      { title: "Generate User ID for Advance Ruling", description: "Create credentials to apply for advance rulings.", icon: <UserRound size={22} />, tone: "registration-icon-purple" }
    ]
  },`;

portalContent = portalContent.replace('const contentMap = {', 'const contentMap = {\n' + userServicesConfig);
fs.writeFileSync('client/src/pages/PortalHub.tsx', portalContent);
