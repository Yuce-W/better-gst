const fs = require('fs');
const file = 'client/src/pages/Home.tsx';
let content = fs.readFileSync(file, 'utf8');

// Update Panel signature and usage
content = content.replace(
  'function Panel({ title, icon, action, children, className = "" }: { title: string; icon: React.ReactNode; action?: string; children: React.ReactNode; className?: string }) {',
  'function Panel({ title, icon, action, actionUrl, children, className = "" }: { title: string; icon: React.ReactNode; action?: string; actionUrl?: string; children: React.ReactNode; className?: string }) {\n  const [_, setLocation] = useLocation();'
);
content = content.replace(
  '{action && <button className="text-action">{action}<ArrowRight size={13} /></button>}',
  '{action && <button className="text-action" onClick={() => actionUrl && setLocation(actionUrl)}>{action}<ArrowRight size={13} /></button>}'
);

// Update Panel calls
content = content.replace(
  '<Panel title="News and Updates" icon={<BellRing size={17} />} action="View All">',
  '<Panel title="News and Updates" icon={<BellRing size={17} />} action="View All" actionUrl="/services/advisory/advisoryandreleases">'
);
content = content.replace(
  '<Panel title="Popular Help Topics" icon={<CircleHelp size={17} />} action="View All">',
  '<Panel title="Popular Help Topics" icon={<CircleHelp size={17} />} action="View All" actionUrl="/services/HelpandTaxpayer/HelpandTaxpayerfacilities">'
);
content = content.replace(
  '<Panel title="Upcoming Due Dates" icon={<CalendarDays size={17} />} action="Download PDF" className="due-panel">',
  '<Panel title="Upcoming Due Dates" icon={<CalendarDays size={17} />} action="Download PDF" actionUrl="/services/downloads" className="due-panel">'
);
content = content.replace(
  '<Panel title="GST Media" icon={<Video size={17} />} action="View All">',
  '<Panel title="GST Media" icon={<Video size={17} />} action="View All" actionUrl="/services/advisory/advisoryandreleases">'
);

fs.writeFileSync(file, content);
