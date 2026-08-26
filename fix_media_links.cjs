const fs = require('fs');
let content = fs.readFileSync('client/src/pages/HelpViewer.tsx', 'utf8');

// Replace the mock video onClick
content = content.replace(
  'onClick={() => setLocation("/404")}>',
  'onClick={() => window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(vid.title + " GSTN")}`, "_blank")}>'
);

fs.writeFileSync('client/src/pages/HelpViewer.tsx', content);
