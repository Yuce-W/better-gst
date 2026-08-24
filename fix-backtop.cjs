const fs = require('fs');
const file = 'client/src/pages/Home.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  '<button className="back-top">',
  '<button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>'
);
fs.writeFileSync(file, content);
