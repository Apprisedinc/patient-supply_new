# Nginx + SSL Setup for Apprised Marketing

Run these steps **after** your app is built and running with PM2.

## 1. Add DNS Records First

In your domain registrar (GoDaddy, Namecheap, Cloudflare, etc.), add:

| Type | Name | Value           | TTL  |
|------|------|-----------------|------|
| A    | @    | 18.216.124.183  | 300  |
| A    | www  | 18.216.124.183  | 300  |

Wait 5–15 minutes for DNS to propagate before running certbot.

---

## 2. SSH into Your Server

```bash
ssh -i "c:\Users\Hudson\Downloads\apprised_new_site.pem" admin@18.216.124.183
```

---

## 3. Run the Setup Script

If you've pulled the latest code:

```bash
cd ~/apprised-marketing
bash setup-nginx-ssl.sh
```

If the script isn't there yet, run these commands manually:

```bash
# Install nginx
sudo apt-get update && sudo apt-get install -y nginx certbot python3-certbot-nginx

# Create nginx config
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

# Enable site
sudo ln -sf /etc/nginx/sites-available/apprised /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default 2>/dev/null || true
sudo nginx -t && sudo systemctl reload nginx

# Get SSL (will prompt for your email)
sudo certbot --nginx -d apprisedmarketing.com -d www.apprisedmarketing.com
```

---

## 4. Done

Your site will be live at **https://apprisedmarketing.com** and **https://www.apprisedmarketing.com**.

Certbot configures automatic certificate renewal. Test it with:

```bash
sudo certbot renew --dry-run
```
