const fs = require('fs');

// 1. Update App.tsx
let appContent = fs.readFileSync('client/src/App.tsx', 'utf8');
if (!appContent.includes('GSKSelectionForm')) {
  appContent = appContent.replace('import TrackStatusForm', 'import GSKSelectionForm from "./pages/GSKSelectionForm";\nimport TrackStatusForm');
  appContent = appContent.replace('<Route path={"/services/clarification"} component={ClarificationForm} />', '<Route path={"/services/clarification"} component={ClarificationForm} />\n      <Route path={"/services/gsk-selection"} component={GSKSelectionForm} />');
  fs.writeFileSync('client/src/App.tsx', appContent);
}

// 2. Update Registration.tsx
let regContent = fs.readFileSync('client/src/pages/Registration.tsx', 'utf8');
regContent = regContent.replace(
  /\(link\.title === "Application for Filing Clarifications" \? "\/services\/clarification" : "\/404"\)/,
  '(link.title === "Application for Filing Clarifications" ? "/services/clarification" : (link.title === "Home State GSK selection for Promoter/Director of specific COBs" ? "/services/gsk-selection" : "/404"))'
);
fs.writeFileSync('client/src/pages/Registration.tsx', regContent);

