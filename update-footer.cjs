const fs = require('fs');
const path = require('path');

const dir = 'client/src/pages';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  content = content.replace(/'Privacy Policy'/g, "'Disclaimer'");
  content = content.replace(
    /\['Help and Taxpayer Facilities'[^\]]*\]/g,
    "['Help and Taxpayer Facilities', 'System Requirements', 'GST Knowledge Portal', 'GST Media', 'Site Map', 'Grievance Nodal Officers', 'Free Accounting and Billing Services', 'GST Suvidha Providers']"
  );

  fs.writeFileSync(filePath, content);
}
