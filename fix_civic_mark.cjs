const fs = require('fs');
const path = require('path');

function walkDir(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walkDir(file));
        } else { 
            if (file.endsWith('.tsx')) {
                results.push(file);
            }
        }
    });
    return results;
}

const tsxFiles = walkDir('client/src');

tsxFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  if (content.includes('civic-mark')) {
    // Replace <ShieldCheck size={22} strokeWidth={2.5} /> or <ShieldCheck size={22} strokeWidth={2.5}/> with <img src="/logo.png" alt="Emblem" />
    content = content.replace(/<ShieldCheck size=\{22\} strokeWidth=\{2\.5\}\s*\/>/g, '<img src="/logo.png" alt="Emblem" />');
    fs.writeFileSync(file, content);
  }
});

