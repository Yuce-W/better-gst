const fs = require('fs');
const file = 'client/src/pages/Home.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  '<button className="home-tab">',
  '<button className="home-tab" onClick={() => setLocation("/")}>'
);
fs.writeFileSync(file, content);
