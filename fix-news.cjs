const fs = require('fs');
const file = 'client/src/pages/Home.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  '<div className="news-row" key={t}>',
  '<div className="news-row" key={t} onClick={() => setLocation("/services/advisory/advisoryandreleases")} style={{ cursor: "pointer" }}>'
);
fs.writeFileSync(file, content);
