const fs = require('fs');
const file = 'client/src/index.css';
let content = fs.readFileSync(file, 'utf8');

// Fix due table
content = content.replace(
  '.due-table{border-collapse:separate;border-spacing:0;width:100%;font-size:14px;color:#24456c;border:1px solid #aec8e4;border-radius:4px;overflow:hidden}',
  '.due-table{border-collapse:separate;border-spacing:0;width:100%;font-size:15px;color:#24456c;border:1px solid #aec8e4;border-radius:4px;overflow:hidden}'
);
content = content.replace(
  '.due-table td strong{font-size:14px;color:#173f76;margin-top:3px}',
  '.due-table td strong{font-size:15px;font-weight:600;color:#173f76;margin-top:3px}'
);

// Fix media row
content = content.replace(
  '.media-row strong{display:block;font-size:14px;line-height:1.2;color:#1660a8}',
  '.media-row strong{display:block;font-size:15px;font-weight:500;line-height:1.2;color:#1660a8}'
);
content = content.replace(
  '.media-row small{display:block;font-size:14px;color:#73859d;margin-top:2px}',
  '.media-row small{display:block;font-size:14px;color:#73859d;margin-top:2px}'
);

fs.writeFileSync(file, content);
