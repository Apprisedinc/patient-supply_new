#!/bin/bash
# ============================================================
# Apprised Marketing - Lightsail Deployment Script
# Run this on your Ubuntu Lightsail instance (SSH in, then run)
# ============================================================
#
# BEFORE RUNNING: Edit these two variables:
#
REPO_URL="https://github.com/YOUR_USERNAME/apprised_marketing-main.git"   # <-- Your repo URL
DOMAIN="apprisedmarketing.com"   # <-- Your domain (no www)
#
# ============================================================

set -e
echo "=== Apprised Marketing - Lightsail Deploy ==="

# 1. Install Node.js 18
if ! command -v node &> /dev/null; then
    echo "Installing Node.js 18..."
    curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
    sudo apt-get install -y nodejs
fi
echo "Node $(node -v) installed"

# 2. Install PM2
if ! command -v pm2 &> /dev/null; then
    echo "Installing PM2..."
    sudo npm install -g pm2
fi

# 3. Install nginx
if ! command -v nginx &> /dev/null; then
    echo "Installing nginx..."
    sudo apt-get update
    sudo apt-get install -y nginx
fi

# 4. Create app directory
APP_DIR="/var/www/apprised"
sudo mkdir -p $APP_DIR
sudo chown $USER:$USER $APP_DIR
cd $APP_DIR

# 5. Clone or pull
if [ -d ".git" ]; then
    echo "Pulling latest..."
    git pull
else
    echo "Cloning repo..."
    git clone $REPO_URL .
fi

# 6. Install dependencies & build
echo "Installing dependencies..."
npm install
echo "Building..."
npm run build

# 7. Create .env if missing
if [ ! -f ".env" ]; then
    echo "Creating .env template - EDIT THIS with your real values!"
    cat > .env << 'ENVFILE'
DB=mongodb+srv://your-user:your-pass@cluster.mongodb.net/apprised-dashboard
emailpassword=your-google-app-password
GHL_WEBHOOK_URL=https://services.leadconnectorhq.com/hooks/YOUR_WEBHOOK
NODE_ENV=production
ENVFILE
    echo ""
    echo "*** IMPORTANT: Edit $APP_DIR/.env with your real values, then run: pm2 restart apprised ***"
else
    echo ".env already exists, skipping"
fi

# 8. Create uploads/images dirs if missing
mkdir -p uploads images

# 9. PM2 - restart app
echo "Starting app with PM2..."
pm2 delete apprised 2>/dev/null || true
cd $APP_DIR
pm2 start npm --name "apprised" -- run start:prod
pm2 save
pm2 startup 2>/dev/null || true

# 10. Nginx config
echo "Configuring nginx..."
sudo tee /etc/nginx/sites-available/apprised > /dev/null << NGINX
server {
    listen 80;
    server_name $DOMAIN www.$DOMAIN;
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_read_timeout 90;
    }
}
NGINX

sudo ln -sf /etc/nginx/sites-available/apprised /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default 2>/dev/null || true
sudo nginx -t && sudo systemctl reload nginx

echo ""
echo "=== Done! ==="
echo ""
echo "Next steps:"
echo "1. Edit $APP_DIR/.env with your real DB, email, and webhook values"
echo "2. Run: pm2 restart apprised"
echo "3. Add DNS A record: $DOMAIN and www.$DOMAIN -> your Lightsail static IP"
echo "4. Get SSL: sudo certbot --nginx -d $DOMAIN -d www.$DOMAIN"
echo ""
echo "Site should be live at http://$DOMAIN (HTTPS after certbot)"
echo ""
