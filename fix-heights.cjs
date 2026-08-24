const fs = require('fs');
const file = 'client/src/index.css';
let content = fs.readFileSync(file, 'utf8');

// Replace all height: Xpx with min-height: Xpx except for specific ones
content = content.replace(/(?<!min-)height:\s*([\d.]+)px/g, (match, size) => {
  let s = parseFloat(size);
  if (s < 50) return `min-height:${s}px`;
  return match;
});

fs.writeFileSync(file, content);
