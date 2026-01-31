/**
 * Production server for Node instance (Lightsail, VPS, etc.)
 * Runs on PORT (default 3000). Put nginx or a load balancer in front for SSL.
 */
const next = require('next');
const express = require('express');
const path = require('path');

const PORT = parseInt(process.env.PORT || '3000', 10);
const dev = process.env.NODE_ENV === 'development';
const app = next({ dev });
const handle = app.getRequestHandler();
const server = express();

app.prepare().then(() => {
  server.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));
  server.use('/images', express.static(path.join(process.cwd(), 'images')));

  server.all('*', (req, res) => handle(req, res));

  server.listen(PORT, () => {
    console.log(`App running at http://localhost:${PORT} (NODE_ENV=${process.env.NODE_ENV || 'production'})`);
  });
}).catch((err) => {
  console.error(err);
  process.exit(1);
});
