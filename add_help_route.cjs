const fs = require('fs');
let content = fs.readFileSync('client/src/App.tsx', 'utf8');

if (!content.includes('HelpViewer')) {
  content = content.replace(
    'import DownloadViewer from "./pages/DownloadViewer";',
    'import DownloadViewer from "./pages/DownloadViewer";\nimport HelpViewer from "./pages/HelpViewer";'
  );
  
  content = content.replace(
    '<Route path={"/services/downloads/:type"} component={DownloadViewer} />',
    '<Route path={"/services/downloads/:type"} component={DownloadViewer} />\n      <Route path={"/services/help/:type"} component={HelpViewer} />'
  );
  
  fs.writeFileSync('client/src/App.tsx', content);
}
