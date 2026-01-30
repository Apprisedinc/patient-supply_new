#!/bin/bash
# Run this on Lightsail after SSH: bash run-nginx-ssl-now.sh
set -e
echo "=== Nginx + SSL Setup ==="

sudo apt-get update -qq && sudo apt-get install -y nginx certbot python3-certbot-nginx

sudo tee /etc/nginx/sites-available/apprised > /dev/null << 'EOF'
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
EOF

sudo ln -sf /etc/nginx/sites-available/apprised /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default 2>/dev/null || true
sudo nginx -t && sudo systemctl reload nginx
echo "Nginx configured."

sudo certbot --nginx -d apprisedmarketing.com -d www.apprisedmarketing.com --non-interactive --agree-tos -m no-reply@apprisedemail.com

echo ""
echo "=== Done! https://apprisedmarketing.com ==="
