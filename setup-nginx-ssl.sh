#!/bin/bash
# ============================================================
# Apprised Marketing - Nginx + SSL Setup
# Run this on your Lightsail instance (SSH in as admin, then run)
# ============================================================
#
# PREREQUISITES:
# 1. App is built and running: pm2 start npm --name "apprised" -- run start:prod
# 2. DNS A records: apprisedmarketing.com and www.apprisedmarketing.com -> 18.216.124.183
#
# ============================================================

DOMAIN="apprisedmarketing.com"
APP_DIR="$HOME/apprised-marketing"

set -e
echo "=== Nginx + SSL Setup for $DOMAIN ==="

# 1. Install nginx
if ! command -v nginx &> /dev/null; then
    echo "Installing nginx..."
    sudo apt-get update -qq
    sudo apt-get install -y nginx
fi
echo "Nginx installed"

# 2. Create nginx site config (HTTP first - certbot will add HTTPS)
echo "Creating nginx config..."
sudo tee /etc/nginx/sites-available/apprised > /dev/null << 'NGINX'
server {
    listen 80;
    server_name apprisedmarketing.com www.apprisedmarketing.com;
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

# 3. Enable site, disable default
sudo ln -sf /etc/nginx/sites-available/apprised /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default 2>/dev/null || true
sudo nginx -t && sudo systemctl reload nginx
echo "Nginx configured and reloaded"

# 4. Install certbot
if ! command -v certbot &> /dev/null; then
    echo "Installing certbot..."
    sudo apt-get install -y certbot python3-certbot-nginx
fi
echo "Certbot installed"

# 5. Get SSL certificate (will prompt for email)
echo ""
echo "=== Requesting SSL certificate ==="
echo "Certbot will ask for your email (for renewal notices)."
echo ""
sudo certbot --nginx -d apprisedmarketing.com -d www.apprisedmarketing.com

echo ""
echo "=== Done! ==="
echo "Your site should now be live at https://$DOMAIN"
echo "Certbot will auto-renew certificates. Test renewal: sudo certbot renew --dry-run"
echo ""
