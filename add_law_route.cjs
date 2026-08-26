const fs = require('fs');
let content = fs.readFileSync('client/src/App.tsx', 'utf8');

if (!content.includes('LawViewer')) {
  content = content.replace(
    'import SearchIRNForm from "./pages/SearchIRNForm";',
    'import SearchIRNForm from "./pages/SearchIRNForm";\nimport LawViewer from "./pages/LawViewer";'
  );
  
  content = content.replace(
    '<Route path={"/services/searchIRN"} component={SearchIRNForm} />',
    '<Route path={"/services/searchIRN"} component={SearchIRNForm} />\n      <Route path={"/services/gstlaw/:type"} component={LawViewer} />'
  );
  
  fs.writeFileSync('client/src/App.tsx', content);
}
