const fs = require('fs');
let content = fs.readFileSync('client/src/App.tsx', 'utf8');

if (!content.includes('DownloadViewer')) {
  content = content.replace(
    'import LawViewer from "./pages/LawViewer";',
    'import LawViewer from "./pages/LawViewer";\nimport DownloadViewer from "./pages/DownloadViewer";'
  );
  
  content = content.replace(
    '<Route path={"/services/gstlaw/:type"} component={LawViewer} />',
    '<Route path={"/services/gstlaw/:type"} component={LawViewer} />\n      <Route path={"/services/downloads/:type"} component={DownloadViewer} />'
  );
  
  fs.writeFileSync('client/src/App.tsx', content);
}
