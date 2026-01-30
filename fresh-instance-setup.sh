#!/bin/bash
# ============================================================
# Apprised Marketing - Fresh Lightsail Instance Setup
# Run this ONCE after SSH into a new Ubuntu instance
# Username: admin (Lightsail default)
# ============================================================

set -e
REPO="https://github.com/Apprisedinc/apprised_marketing-main.git"
APP_DIR="$HOME/apprised-marketing"

echo "=== Apprised Marketing - Fresh Setup ==="

# 1. Install basics
sudo apt-get update -qq
sudo apt-get install -y git python3 python-is-python3 build-essential

# 2. Node.js 18 (if not present)
if ! command -v node &>/dev/null; then
    curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
    sudo apt-get install -y nodejs
fi
echo "Node $(node -v)"

# 3. PM2
sudo npm install -g pm2 2>/dev/null || true

# 4. Clone repo
if [ -d "$APP_DIR" ]; then
    cd "$APP_DIR" && git pull
else
    git clone "$REPO" "$APP_DIR" && cd "$APP_DIR"
fi

# 5. Install deps (fresh - no broken lockfile)
rm -f package-lock.json
npm install --legacy-peer-deps

# 6. Build (skip cross-env)
NODE_OPTIONS=--openssl-legacy-provider npx next build

# 7. Create .env if missing
if [ ! -f .env ]; then
    echo "DB=YOUR_MONGODB_CONNECTION_STRING" > .env
    echo "emailpassword=mwydjlrmegfbzrrv" >> .env
    echo "GHL_WEBHOOK_URL=https://services.leadconnectorhq.com/hooks/8O4NJZWTKjYmtRHIUWai/webhook-trigger/1c09723b-9879-47e7-b350-ff8b0d27b8a6" >> .env
    echo "NODE_ENV=production" >> .env
    echo ">>> EDIT .env WITH YOUR REAL DB STRING <<<"
fi

# 8. Start app
pm2 delete apprised 2>/dev/null || true
cd "$APP_DIR"
pm2 start npm --name "apprised" -- run start:prod
pm2 save
pm2 startup 2>/dev/null || true

# 9. Nginx
sudo apt-get install -y nginx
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

# 10. SSL (after DNS points here)
echo ""
echo "=== Setup complete ==="
echo "Test: curl -I http://localhost"
echo ""
echo "When DNS points to this instance, run:"
echo "  sudo apt-get install -y certbot python3-certbot-nginx"
echo "  sudo certbot --nginx -d apprisedmarketing.com -d www.apprisedmarketing.com -m no-reply@apprisedemail.com --non-interactive --agree-tos"
echo ""
echo "Get your instance IP: curl -s ifconfig.me"
echo "Add A records: apprisedmarketing.com and www -> that IP"
echo ""
