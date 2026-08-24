const fs = require('fs');
const file = 'client/src/pages/Home.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  '<div><MessageCircleMore size={18} /><span>Log/Track Your Issues here<b>Grievance Redressal ↗</b></span></div>',
  '<div onClick={() => setLocation("/contact")} style={{ cursor: "pointer" }}><MessageCircleMore size={18} /><span>Log/Track Your Issues here<b>Grievance Redressal ↗</b></span></div>'
);
fs.writeFileSync(file, content);
