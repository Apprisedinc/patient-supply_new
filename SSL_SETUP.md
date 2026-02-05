# Secure Your Domain (HTTPS) on Lightsail

Once your domain points to your Lightsail IP, run these steps **on the server** (Lightsail browser SSH). **Domain:** apprisedmarketing.com

---

## 1. Point your domain to the server

In your domain registrar (GoDaddy, Namecheap, Cloudflare, etc.):

- Add an **A record**: `apprisedmarketing.com` → your Lightsail **public IP**
- Optionally: `www.apprisedmarketing.com` → same IP

Wait a few minutes for DNS to propagate. Check: `ping apprisedmarketing.com` should show your Lightsail IP.

---

## 2. Open ports 80 and 443 in Lightsail

- Lightsail console → your instance → **Networking** tab
- **IPv4 Firewall**: Add rules for **HTTP (80)** and **HTTPS (443)** (or Custom TCP 80 and 443)

---

## 3. On the server: install Nginx and Certbot (Debian/Ubuntu)

```bash
sudo apt-get update
sudo apt-get install -y nginx certbot python3-certbot-nginx
```

---

## 4. Get a free SSL certificate

Use your email for Let's Encrypt (replace `your@email.com`):

```bash
sudo certbot --nginx -d apprisedmarketing.com -d www.apprisedmarketing.com --non-interactive --agree-tos -m your@email.com
```

Certbot will configure Nginx and get a Let's Encrypt certificate.

---

## 5. Configure Nginx to proxy to your app

```bash
sudo nano /etc/nginx/sites-available/apprised
```

Paste this:

```nginx
server {
    listen 80;
    server_name apprisedmarketing.com www.apprisedmarketing.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    server_name apprisedmarketing.com www.apprisedmarketing.com;

    ssl_certificate /etc/letsencrypt/live/apprisedmarketing.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/apprisedmarketing.com/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Save (Ctrl+O, Enter, Ctrl+X).

Enable and test:

```bash
sudo ln -sf /etc/nginx/sites-available/apprised /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

## 6. Auto-renew certificate

Certbot sets up a cron job. Test renewal:

```bash
sudo certbot renew --dry-run
```

---

## Summary

- **http://apprisedmarketing.com** → redirects to **https://apprisedmarketing.com**
- **https://apprisedmarketing.com** → Nginx (SSL) → your app on port 3000
- Your app keeps running on 3000; Nginx handles HTTPS and forwards traffic.

Your **HOST** in `.env` should use HTTPS for links/emails:

```bash
# On server, edit .env
nano ~/apprised-marketing/.env
# Set: HOST=https://apprisedmarketing.com
# Then: pm2 restart apprised-marketing
```
