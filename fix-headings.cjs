const fs = require('fs');
const file = 'client/src/index.css';
let content = fs.readFileSync(file, 'utf8');

// Fix panel headings
content = content.replace(
  '.panel h2{font-size:14px;margin:0;color:#153965}',
  '.panel h2{font-size:17px;font-weight:700;margin:0;color:#153965;letter-spacing:-0.2px}'
);

fs.writeFileSync(file, content);
