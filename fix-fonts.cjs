const fs = require('fs');
const file = 'client/src/index.css';
let content = fs.readFileSync(file, 'utf8');

// Fix news-row font
content = content.replace(
  '.news-row p{color:#174783;font-size:14px;line-height:1.25;font-weight:600;margin:0;flex:1}',
  '.news-row p{color:#174783;font-size:15px;line-height:1.4;font-weight:500;margin:0;flex:1}'
);

// Fix help-list and quick-links button font
content = content.replace(
  '.help-list button,.quick-links button{width:100%;display:flex;justify-content:space-between;align-items:center;min-height:24px;color:#21446f;font-size:14px;text-align:left;border-bottom:1px solid #f0f3f8}',
  '.help-list button,.quick-links button{width:100%;display:flex;justify-content:space-between;align-items:center;min-height:24px;color:#21446f;font-size:15px;font-weight:500;text-align:left;border-bottom:1px solid #f0f3f8}'
);

// Fix contact-strip sizes
content = content.replace(
  '.contact-strip span{color:#5b718e;display:flex;flex-direction:column}',
  '.contact-strip span{color:#5b718e;display:flex;flex-direction:column;font-size:13px}'
);
content = content.replace(
  '.contact-strip b{color:#154782;font-size:14px;margin-top:2px}',
  '.contact-strip b{color:#154782;font-size:15px;font-weight:700;margin-top:2px}'
);

fs.writeFileSync(file, content);
