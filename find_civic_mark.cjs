const fs = require('fs');
const content = fs.readFileSync('client/src/index.css', 'utf8');

const regex = /\.civic-mark[^}]*\}/g;
let match;
while ((match = regex.exec(content)) !== null) {
  console.log(match[0]);
}
