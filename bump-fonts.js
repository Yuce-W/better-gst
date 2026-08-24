const fs = require('fs');
const file = 'client/src/index.css';
let content = fs.readFileSync(file, 'utf8');

// Replace font-size: Xpx with a larger value
content = content.replace(/font-size:\s*([\d.]+)px/g, (match, size) => {
  let newSize = Math.round(parseFloat(size) * 1.4); // 40% bigger
  return `font-size:${newSize}px`;
});

// Also replace some heights/min-heights if they are too small? No, let's just do fonts.
fs.writeFileSync(file, content);
