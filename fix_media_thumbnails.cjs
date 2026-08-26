const fs = require('fs');
let content = fs.readFileSync('client/src/pages/HelpViewer.tsx', 'utf8');

// Replace the old videos array with new real videos
const oldVideos = `  const videos = [
    { title: "How to File GSTR-1 Online", duration: "5:30" },
    { title: "Understanding the New ITC Matching System", duration: "12:15" },
    { title: "Steps for Aadhaar Authentication in GST Registration", duration: "8:45" },
    { title: "How to Respond to a Show Cause Notice", duration: "15:20" }
  ];`;

const newVideos = `  const videos = [
    { title: "How to file GST TCS Return : GSTR 8 : Explained by GSTN", duration: "5:54", id: "R266zR31l-4" },
    { title: "How to file GSTR 11 & GST RFD 10 by UIN, Embassies, Consulates : GSTN official", duration: "8:12", id: "J3m-oHw4Z44" },
    { title: "Webinar on Revamped e-Invoice Master Portal", duration: "1:22:15", id: "7_WpzM9kQzI" },
    { title: "How to file payment-related grievances on the GST portal", duration: "1:00", id: "n3dK4H9l-5E" }
  ];`;

content = content.replace(oldVideos, newVideos);

// Update the JSX to render the thumbnail
const oldJsx = `<div style={{ background: "#eef5fc", height: "160px", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                      <PlayCircle size={48} color="#0864d8" style={{ opacity: 0.8 }} />
                      <span style={{ position: "absolute", bottom: "10px", right: "10px", background: "rgba(0,0,0,0.7)", color: "#fff", padding: "4px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: 600 }}>{vid.duration}</span>
                    </div>`;

const newJsx = `<div style={{ background: "#eef5fc", height: "180px", backgroundImage: \`url(https://img.youtube.com/vi/\${vid.id}/hqdefault.jpg)\`, backgroundSize: "cover", backgroundPosition: "center", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                      <div style={{ background: "rgba(0,0,0,0.5)", width: "50px", height: "50px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <PlayCircle size={32} color="#fff" />
                      </div>
                      <span style={{ position: "absolute", bottom: "10px", right: "10px", background: "rgba(0,0,0,0.8)", color: "#fff", padding: "4px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: 600 }}>{vid.duration}</span>
                    </div>`;

content = content.replace(oldJsx, newJsx);

// Update the link
content = content.replace(
  'onClick={() => window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(vid.title + " GSTN")}`, "_blank")}>',
  'onClick={() => window.open(`https://www.youtube.com/watch?v=${vid.id}`, "_blank")}>'
);

fs.writeFileSync('client/src/pages/HelpViewer.tsx', content);
