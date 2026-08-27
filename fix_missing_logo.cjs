const fs = require('fs');
const glob = require('glob'); // Need to glob over all .tsx files

const tsxFiles = glob.sync('client/src/**/*.tsx');

tsxFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  if (content.includes('logo.png')) {
    content = content.replace(/import gstLogo from "[^"]+logo\.png";\n?/g, '');
    content = content.replace(/<img src=\{gstLogo\} alt="[^"]+" \/>/g, '<ShieldCheck size={22} strokeWidth={2.5} />');
    
    // Make sure ShieldCheck is imported
    if (content.includes('<ShieldCheck') && !content.includes('ShieldCheck')) {
      // It's probably imported, but let's check
      if (!content.includes('ShieldCheck')) {
         content = content.replace('import {', 'import { ShieldCheck,');
      }
    }
    fs.writeFileSync(file, content);
  }
});

let cssContent = fs.readFileSync('client/src/index.css', 'utf8');
cssContent = cssContent.replace(/background:\s*url\("[^"]+logo\.png"\)[^;]+;/g, '');
fs.writeFileSync('client/src/index.css', cssContent);

