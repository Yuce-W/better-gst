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
  
  if (content.includes('logo.png')) {
    content = content.replace(/import gstLogo from "[^"]+logo\.png";\n?/g, '');
    content = content.replace(/<img src=\{gstLogo\} alt="[^"]+" \/>/g, '<ShieldCheck size={22} strokeWidth={2.5} />');
    fs.writeFileSync(file, content);
  }
});

let cssContent = fs.readFileSync('client/src/index.css', 'utf8');
cssContent = cssContent.replace(/background:\s*url\("[^"]+logo\.png"\)[^;]+;/g, '');
fs.writeFileSync('client/src/index.css', cssContent);

