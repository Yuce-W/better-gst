const fs = require('fs');
let content = fs.readFileSync('client/src/App.tsx', 'utf8');

if (!content.includes('NewsViewer')) {
  content = content.replace(
    'import HelpViewer from "./pages/HelpViewer";',
    'import HelpViewer from "./pages/HelpViewer";\nimport NewsViewer from "./pages/NewsViewer";'
  );
  
  content = content.replace(
    '<Route path={"/services/help/:type"} component={HelpViewer} />',
    '<Route path={"/services/help/:type"} component={HelpViewer} />\n      <Route path={"/services/news/:type"} component={NewsViewer} />'
  );
  
  fs.writeFileSync('client/src/App.tsx', content);
}
