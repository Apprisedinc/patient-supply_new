const next = require('next');
const express = require('express');
const http = require('http');
const https = require('https');
const fs = require('fs');

const ports = {
  http: 3000,
  https: 443
}
const dev = process.env.NODE_ENV === 'development';
const app = next({ dev });
const handle = app.getRequestHandler();
const server = express();
/*
const privateKey = fs.readFileSync('/etc/letsencrypt/live/apprised.tk/privkey.pem', 'utf8');
const certificate = fs.readFileSync('/etc/letsencrypt/live/apprised.tk/cert.pem', 'utf8');
const ca = fs.readFileSync('/etc/letsencrypt/live/apprised.tk/chain.pem', 'utf8');

const credentials = {
	key: privateKey,
	cert: certificate,
	ca: ca
};

*/
app.prepare().then(() => {
  // Serve uploaded files - use absolute path to ensure it works
  const path = require('path');
  server.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));
  // Serve images folder (for existing case study images)
  server.use('/images', express.static(path.join(process.cwd(), 'images')));
  
  console.log('Serving uploads from:', path.join(process.cwd(), 'uploads'));
  console.log('Serving images from:', path.join(process.cwd(), 'images'));
  
  server.all('*', (req, res) => {
    return handle(req, res)
  });
  http.createServer(server).listen(ports.http);
//  https.createServer(credentials, server).listen(ports.https);
});
