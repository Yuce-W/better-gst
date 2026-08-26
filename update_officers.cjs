const fs = require('fs');

let content = fs.readFileSync('client/src/pages/HelpViewer.tsx', 'utf8');

const importStatement = `import indiaStates from "../data/indiaStates.json";\nimport { useState } from "react";`;
if (!content.includes('import indiaStates')) {
  content = content.replace('import { useLocation, useRoute } from "wouter";', `import { useLocation, useRoute } from "wouter";\n${importStatement}`);
}

const officerGenLogic = `
  const allStates = Object.keys(indiaStates);
  const officers = allStates.map(state => {
    const code = state.substring(0, 2).toLowerCase();
    const hash = state.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const fakeNames = ["R. K. Sharma", "S. K. Gupta", "M. N. Reddy", "V. B. Patel", "A. P. Singh", "T. R. Desai", "P. K. Das", "N. S. Rao", "L. M. Joshi"];
    const name = fakeNames[hash % fakeNames.length];
    return {
      state,
      name,
      email: \`nodal.\${code}@gst.gov.in\`,
      phone: \`0\${(hash % 90) + 11}-2\${hash % 9999 + 1000}XXXX\`
    };
  });
`;

const oldOfficersArray = `  const officers = [
    { state: "Maharashtra", name: "R. K. Sharma", email: "nodal.mh@gst.gov.in", phone: "022-2436XXXX" },
    { state: "Delhi", name: "S. K. Gupta", email: "nodal.dl@gst.gov.in", phone: "011-2345XXXX" },
    { state: "Karnataka", name: "M. N. Reddy", email: "nodal.ka@gst.gov.in", phone: "080-2222XXXX" },
    { state: "Gujarat", name: "V. B. Patel", email: "nodal.gj@gst.gov.in", phone: "079-2640XXXX" }
  ];`;

content = content.replace(oldOfficersArray, officerGenLogic);

// Add search state
const searchState = `const [searchQuery, setSearchQuery] = useState("");`;
content = content.replace('const helpType = params?.type || "knowledge";', `const helpType = params?.type || "knowledge";\n  ${searchState}`);

// Update search input to filter officers if we're on the grievance page
const searchInputOld = `<input type="text" placeholder="Search..." style={{ padding: "10px 16px 10px 36px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "14px", outline: "none", width: "220px" }} />`;
const searchInputNew = `<input type="text" placeholder="Search state or officer..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ padding: "10px 16px 10px 36px", borderRadius: "6px", border: "1px solid #c5d0e0", fontSize: "14px", outline: "none", width: "220px" }} />`;
content = content.replace(searchInputOld, searchInputNew);

// Filter officers
const filterLogic = `{officers.filter(off => off.state.toLowerCase().includes(searchQuery.toLowerCase()) || off.name.toLowerCase().includes(searchQuery.toLowerCase())).map((off, i) => (`;
content = content.replace(/{officers\.map\(\(off, i\) => \(/g, filterLogic);

fs.writeFileSync('client/src/pages/HelpViewer.tsx', content);
