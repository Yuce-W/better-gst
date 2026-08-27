const fs = require('fs');
let content = fs.readFileSync('client/src/pages/Registration.tsx', 'utf8');

// The line is:
// onClick={() => setLocation(link.title === "New Registration" ? "/services/quicklinks/registration/new" : (link.title === "Track Application Status" ? "/services/arnstatus" : "/404"))}

content = content.replace(
  /\(link\.title === "Track Application Status" \? "\/services\/arnstatus" : "\/404"\)/,
  '(link.title === "Track Application Status" ? "/services/arnstatus" : (link.title === "Application for Filing Clarifications" ? "/services/clarification" : "/404"))'
);

fs.writeFileSync('client/src/pages/Registration.tsx', content);
