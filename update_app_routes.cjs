const fs = require('fs');
let content = fs.readFileSync('client/src/App.tsx', 'utf8');

if (!content.includes('ClarificationForm')) {
  content = content.replace('import TrackStatusForm', 'import ClarificationForm from "./pages/ClarificationForm";\nimport TrackStatusForm');
  content = content.replace('<Route path={"/services/arnstatus"} component={TrackStatusForm} />', '<Route path={"/services/arnstatus"} component={TrackStatusForm} />\n      <Route path={"/services/clarification"} component={ClarificationForm} />');
  fs.writeFileSync('client/src/App.tsx', content);
}
