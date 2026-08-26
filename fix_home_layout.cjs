const fs = require('fs');

// 1. Update Home.tsx
let homeContent = fs.readFileSync('client/src/pages/Home.tsx', 'utf8');

// Replace everything from <div className="top-grid"> to the end of <div className="bottom-grid">
const layoutStart = '<div className="top-grid">';
const layoutEnd = '</main>';

const newLayout = `
        <div className="home-content-grid">
          <div className="home-col-left">
            
            {/* News and Updates */}
            <div className="home-section">
              <div className="home-section-header">
                <h2>News and Updates</h2>
                <button onClick={() => setLocation("/services/advisory/advisoryandreleases")}>VIEW ALL</button>
              </div>
              <div className="official-news-list">
                {news.map((item, i) => (
                  <div className="official-news-item" key={i}>
                    <div>
                      <h3 onClick={() => setLocation("/services/advisory/advisoryandreleases")} style={{cursor: "pointer"}}>{item.title}</h3>
                      <p>{item.month} {item.day}st, 2026</p>
                    </div>
                    <span className="official-tag">{item.tag}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Due Dates */}
            <div className="home-section" style={{ marginTop: "40px" }}>
              <div className="home-section-header">
                <h2>Upcoming Due Dates</h2>
                <button onClick={() => setLocation("/services/downloads")}>DOWNLOAD PDF</button>
              </div>
              <div className="due-table-wrap" style={{ padding: 0 }}>
                <table className="due-table">
                  <thead>
                    <tr>
                      <th colSpan={1}>Monthly</th>
                      <th colSpan={1}>Quarterly</th>
                      <th colSpan={2}>Other Due Dates</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dueRows.map((row, ri) => (
                      <tr key={ri}>
                        {row.map(([name, date], ci) => (
                          <td key={name}>
                            <span>{name}</span>
                            <strong>{date}</strong>
                            {((ri === 0 && ci < 2) || (ri === 1 && ci < 2) || (ri === 2 && ci === 0)) && <small>ⓘ</small>}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>

          <div className="home-col-right">
            
            {/* Popular Help Topics */}
            <div className="home-section">
              <div className="home-section-header">
                <h2>Popular Help Topics</h2>
              </div>
              <div className="official-help-panel">
                <div className="official-help-list">
                  {['How do I register with GST?', 'How do I apply for refund?', 'How do I file returns?', 'How can I use Returns Offline Tool?', 'How do I file an appeal?', 'How do I file intimation about voluntary payment?'].map((topic) => (
                    <button key={topic} onClick={() => setLocation('/services/HelpandTaxpayer/HelpandTaxpayerfacilities')}>
                      {topic}
                      <ChevronRight size={16} />
                    </button>
                  ))}
                </div>
                <div className="official-contact-strip">
                  <div>
                    <span>Help Desk Number:</span>
                    <strong>1800-103-4786</strong>
                  </div>
                  <div style={{ borderLeft: "1px solid #dce8f5", paddingLeft: "20px" }}>
                    <span>Log/Track Your Issues here</span>
                    <strong onClick={() => setLocation("/contact")} style={{ cursor: "pointer", color: "#0864d8", display: "flex", alignItems: "center", gap: "4px" }}>
                      Grievance Redressal <ExternalLink size={14} />
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            {/* GST Media */}
            <div className="home-section" style={{ marginTop: "40px" }}>
              <div className="home-section-header">
                <h2>GST Media</h2>
                <button onClick={() => setLocation("/services/help/media")} style={{ display: "flex", alignItems: "center", gap: "4px" }}>VIEW ALL <ExternalLink size={14} /></button>
              </div>
              <div className="official-media-list">
                {[
                  ['Know more about Map-based Geocoding in the Registration process. Watch the video.', 'Mar 1st, 2024'], 
                  ['How to validate Digital Signature affixed to the downloaded document from the GST Portal?', 'Feb 27th, 2024'], 
                  ['How to utilise Cash/ITC for payment of demand? Watch video...', 'Feb 16th, 2024']
                ].map(([title, date], i) => (
                  <div className="official-media-item" key={i} onClick={() => setLocation("/services/help/media")}>
                    <h3>{title}</h3>
                    <p>Uploaded On: {date}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </main>
`;

const splitContent = homeContent.split(layoutStart);
const splitEnd = splitContent[1].split(layoutEnd);

fs.writeFileSync('client/src/pages/Home.tsx', splitContent[0] + newLayout + splitEnd[1]);

// 2. Update index.css
let cssContent = fs.readFileSync('client/src/index.css', 'utf8');

const newCSS = `
/* New Official Homepage Layout */
.home-content-grid {
  display: grid;
  grid-template-columns: 1.7fr 1fr;
  gap: 32px;
  margin-top: 35px;
}

.home-section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.home-section-header h2 {
  font-size: 16px;
  font-weight: 700;
  color: #172436;
  margin: 0;
}
.home-section-header button {
  color: #0864d8;
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
  background: none;
  border: none;
  cursor: pointer;
  letter-spacing: 0.5px;
}
.home-section-header button:hover {
  text-decoration: underline;
}

.official-news-list {
  border: 1px solid #dbe6f0;
  border-radius: 6px;
  overflow: hidden;
}
.official-news-item {
  padding: 24px;
  border-bottom: 1px solid #dbe6f0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  background: #fff;
}
.official-news-item:nth-child(even) {
  background: #ebf3fa;
}
.official-news-item:last-child {
  border-bottom: none;
}
.official-news-item h3 {
  font-size: 17px;
  color: #173f76;
  font-weight: 700;
  margin: 0 0 10px 0;
  line-height: 1.4;
}
.official-news-item p {
  font-size: 13px;
  color: #64748b;
  margin: 0;
}
.official-tag {
  background: #f1f5f9;
  color: #475569;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  white-space: nowrap;
  letter-spacing: 0.5px;
}

.official-help-panel {
  border: 1px solid #dbe6f0;
  border-radius: 6px;
  background: #fff;
  overflow: hidden;
}
.official-help-list button {
  width: 100%;
  text-align: left;
  padding: 18px 20px;
  background: #fff;
  border: none;
  border-bottom: 1px solid #f1f5f9;
  font-size: 15px;
  color: #1e293b;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
}
.official-help-list button:hover {
  background: #f8fafc;
}
.official-help-list button svg {
  color: #94a3b8;
}
.official-contact-strip {
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: 16px 20px;
  background: #fafcfd;
}
.official-contact-strip span {
  display: block;
  font-size: 12px;
  color: #64748b;
  margin-bottom: 4px;
}
.official-contact-strip strong {
  display: block;
  font-size: 14px;
  color: #0f172a;
}

.official-media-list {
  border: 1px solid #dbe6f0;
  border-radius: 6px;
  overflow: hidden;
}
.official-media-item {
  padding: 24px 30px;
  border-bottom: 1px solid #dbe6f0;
  background: #fff;
  cursor: pointer;
}
.official-media-item:nth-child(even) {
  background: #ebf3fa;
}
.official-media-item:last-child {
  border-bottom: none;
}
.official-media-item h3 {
  font-size: 15px;
  color: #173f76;
  font-weight: 700;
  margin: 0 0 12px 0;
  line-height: 1.5;
}
.official-media-item p {
  font-size: 11px;
  color: #64748b;
  margin: 0;
}

@media(max-width: 900px) {
  .home-content-grid {
    grid-template-columns: 1fr;
  }
}
`;

cssContent = cssContent + newCSS;
fs.writeFileSync('client/src/index.css', cssContent);

