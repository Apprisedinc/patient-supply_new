#!/bin/bash
# Run on server: bash deploy-now.sh
# Takes 5-10 min. Do not interrupt.
set -e
cd ~/apprised-marketing
echo "=== Step 1: Clean install (2-4 min) ==="
rm -rf node_modules .next
npm ci --legacy-peer-deps 2>/dev/null || npm install --legacy-peer-deps
echo "=== Step 2: Build (1-3 min) ==="
NODE_OPTIONS=--openssl-legacy-provider ./node_modules/.bin/next build
echo "=== Step 3: Start app ==="
pm2 delete apprised 2>/dev/null || true
NODE_ENV=production pm2 start node --name apprised -- server-2.js
pm2 save
echo "=== Step 4: Nginx ==="
sudo apt-get install -y nginx 2>/dev/null || true
sudo tee /etc/nginx/sites-available/apprised > /dev/null << 'NGX'
server {
    listen 80 default_server;
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 90;
    }
}
NGX
sudo ln -sf /etc/nginx/sites-available/apprised /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default 2>/dev/null || true
sudo nginx -t && sudo systemctl reload nginx
echo ""
echo "=== DONE! Site at http://$(curl -s ifconfig.me 2>/dev/null || echo 'YOUR_IP') ==="
