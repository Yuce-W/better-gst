const fs = require('fs');
const file = 'client/src/pages/Home.tsx';
let content = fs.readFileSync(file, 'utf8');

if (!content.includes('className="land-alerts"')) {
  content = content.replace('<section className="hero">', 
    '<div className="land-alerts"><Bell size={14} style={{ color: "#d84b08" }} /> <marquee className="alert-marquee">Advisory: GSTN has introduced a new facility to verify document reference number (RFN) mentioned on offline communications issued by State GST authorities. | Extension of due date for filing GSTR-3B for the month of July 2026</marquee></div>\n        <section className="hero">'
  );
  fs.writeFileSync(file, content);
}
