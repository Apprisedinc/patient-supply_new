const next = require('next');
const express = require('express');
const http = require('http');
const https = require('https');
const fs = require('fs');

const ports = {
  http: 80,
  https: 443
}
const dev = process.env.NODE_ENV === 'development';
const app = next({ dev });
const handle = app.getRequestHandler();
const server = express();

const privateKey = fs.readFileSync('/opt/bitnami/letsencrypt/certificates/apprisedmarketing.com.key', 'utf8');
const certificate = fs.readFileSync('/opt/bitnami/letsencrypt/certificates/apprisedmarketing.com.crt', 'utf8');

const credentials = {
	key: privateKey,
	cert: certificate 
};

function redirectWwwTraffic(req, res, next) {
  if (req.headers.host.slice(0, 4) === "www.") {
    var newHost = req.headers.host.slice(4);
    return res.redirect(301, req.protocol + "://" + newHost + req.originalUrl);
  }
  next();
}



app.prepare().then(() => {
  server.set("trust proxy", true);
  server.use(redirectWwwTraffic);
  server.use('/uploads', express.static('uploads'))
  server.all('*', (req, res) => {
    return handle(req, res)
  });
    http.createServer(function (req, res) {
      res.writeHead(301, { "Location": "https://" + req.headers['host'] + req.url });
      res.end();
  }).listen(ports.http);
  https.createServer(credentials, server).listen(ports.https);
});
 