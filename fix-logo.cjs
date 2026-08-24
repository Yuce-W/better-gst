const fs = require('fs');
const file = 'client/src/pages/Home.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  '<div className="brand-lockup">',
  '<div className="brand-lockup" onClick={() => setLocation("/")} style={{ cursor: "pointer" }}>'
);
fs.writeFileSync(file, content);
