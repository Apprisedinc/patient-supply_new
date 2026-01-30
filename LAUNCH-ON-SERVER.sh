#!/bin/bash
# ============================================================
# Apprised Marketing - Complete Server Launch Script
# Run this ONCE after SSH into your Lightsail instance
# Usage: bash LAUNCH-ON-SERVER.sh
# ============================================================

set -e
APP_DIR="$HOME/apprised-marketing"

echo "=== Apprised Marketing - Full Launch ==="

# 1. Go to app
cd "$APP_DIR" || { echo "Run from server - app not found"; exit 1; }

# 2. Build (skip cross-env - run next directly)
echo "Building..."
export NODE_OPTIONS=--openssl-legacy-provider
npx next build

# 3. Create .env if missing
if [ ! -f .env ]; then
    cat > .env << 'ENV'
DB=YOUR_MONGODB_URI_HERE
emailpassword=mwydjlrmegfbzrrv
GHL_WEBHOOK_URL=https://services.leadconnectorhq.com/hooks/8O4NJZWTKjYmtRHIUWai/webhook-trigger/1c09723b-9879-47e7-b350-ff8b0d27b8a6
NODE_ENV=production
ENV
    echo ">>> Created .env - EDIT IT with your real MongoDB connection string <<<"
fi

# 4. Start app with PM2
pm2 delete apprised 2>/dev/null || true
NODE_ENV=production pm2 start node --name "apprised" -- server-2.js
pm2 save
(sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u admin --hp /home/admin) 2>/dev/null || true

# 5. Nginx
echo "Configuring nginx..."
sudo apt-get update -qq 2>/dev/null
sudo apt-get install -y nginx 2>/dev/null || true
sudo tee /etc/nginx/sites-available/apprised > /dev/null << 'NGINX'
server {
    listen 80 default_server;
    server_name _;
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 90;
    }
}
NGINX
sudo ln -sf /etc/nginx/sites-available/apprised /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default 2>/dev/null || true
sudo nginx -t && sudo systemctl reload nginx

echo ""
echo "=== DONE ==="
echo "Site should be live at http://$(curl -s ifconfig.me 2>/dev/null || echo 'YOUR_IP')"
echo ""
echo "If DNS points here, add SSL:"
echo "  sudo apt-get install -y certbot python3-certbot-nginx"
echo "  sudo certbot --nginx -d apprisedmarketing.com -d www.apprisedmarketing.com -m no-reply@apprisedemail.com --non-interactive --agree-tos"
echo ""
