const fs = require('fs');
const file = 'client/src/index.css';
let content = fs.readFileSync(file, 'utf8');

// Increase hero height
content = content.replace('.hero{height:235px;', '.hero{height:360px;');

// Move hero-copy to center vertically
content = content.replace('.hero-copy{position:absolute;z-index:1;left:12%;top:27px}', '.hero-copy{position:absolute;z-index:1;left:9%;top:50%;transform:translateY(-50%);}');

// Increase font sizes in hero to fill space elegantly
content = content.replace('.hero h1{margin:0;color:#0b2e68;font-size:27px;', '.hero h1{margin:0;color:#0b2e68;font-size:42px;');
content = content.replace('.hero-text{width:240px;color:#4b6381;font-size:16px;', '.hero-text{width:340px;color:#4b6381;font-size:18px;');

// Scale up the hex cluster
content = content.replace('.hex-cluster{position:absolute;right:13%;top:7px;width:51%;height:220px}', '.hex-cluster{position:absolute;right:8%;top:50%;margin-top:-110px;width:51%;height:220px;transform:scale(1.5);transform-origin:right center;}');

// Fix carousel arrows for taller hero
content = content.replace('.carousel-arrow.left{left:18px}', '.carousel-arrow.left{left:24px;width:42px;height:42px;}');
content = content.replace('.carousel-arrow.right{right:18px}', '.carousel-arrow.right{right:24px;width:42px;height:42px;}');

fs.writeFileSync(file, content);
