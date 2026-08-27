const fs = require('fs');
const content = fs.readFileSync('client/src/index.css', 'utf8');
const match = content.match(/\.civic-mark img \{[^}]+\}/);
console.log(match ? match[0] : 'not found');
