const fs = require('fs');
const file = 'client/src/index.css';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  '.hex-cluster{position:absolute;right:8%;top:50%;margin-top:-110px;width:51%;height:220px;transform:scale(1.5);transform-origin:right center;}',
  '.hex-cluster{position:absolute;right:-12%;top:50%;margin-top:-110px;width:51%;height:220px;transform:scale(1.65);transform-origin:center center;}'
);

fs.writeFileSync(file, content);
