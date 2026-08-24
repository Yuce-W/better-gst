const fs = require('fs');
const file = 'client/src/pages/Home.tsx';
let content = fs.readFileSync(file, 'utf8');

// Replace remaining text-action view all buttons
content = content.replace(
  /<button className="text-action">View All <ArrowRight size=\{14\} \/><\/button>/g,
  '<button className="text-action" onClick={() => setLocation("/services/advisory/advisoryandreleases")}>View All <ArrowRight size={14} /></button>'
);

// Replace due dates View All
content = content.replace(
  '<button className="below-action due-action">View All Due Dates <ArrowRight size={14} /></button>',
  '<button className="below-action due-action" onClick={() => setLocation("/services/advisory/advisoryandreleases")}>View All Due Dates <ArrowRight size={14} /></button>'
);

fs.writeFileSync(file, content);
