const fs = require('fs');
let content = fs.readFileSync('client/src/pages/GSKSelectionForm.tsx', 'utf8');

content = content.replace(
  /\{indiaStates\.states\.map\(\(s\) => <option key=\{s\} value=\{s\}>\{s\}<\/option>\)\}/g,
  '{Object.keys(indiaStates).map((s) => <option key={s} value={s}>{s}</option>)}'
);

fs.writeFileSync('client/src/pages/GSKSelectionForm.tsx', content);
