# Deploy to a Node instance (Lightsail, VPS, etc.)

## Quick flow: build locally → upload → run on server

### 1. Build locally (Windows)

```powershell
.\build-for-deploy.ps1
```

This runs `npm run build` and creates the `.next` folder. Do this before every deploy.

### 2. Upload and start on server

**Option A – Use the script (after first-time server setup)**

1. Edit `deploy-to-node.ps1`: set `$KEY` (path to your .pem), `$SERVER` (e.g. `ubuntu@YOUR_IP`), `$REMOTE_DIR` (e.g. `~/apprised-marketing`).
2. Run:
   ```powershell
   .\deploy-to-node.ps1
   ```
   This builds, uploads the needed files, then SSHs in and runs `npm install --production` and `pm2 start`.

**Option B – Upload with FileZilla**

1. **Build first:** Run `.\build-for-deploy.ps1` so the `.next` folder exists.
2. **FileZilla:** Site Manager → New Site:
   - **Protocol:** SFTP – SSH File Transfer Protocol  
   - **Host:** `18.216.124.183`  
   - **Port:** `22`  
   - **Logon Type:** Key file  
   - **User:** `ubuntu` (or your server username)  
   - **Key file:** `C:\Users\Hudson\Downloads\apprised_new_site.pem`  
   Connect, then on the **remote** side go to `/home/ubuntu/apprised-marketing` (create the folder if it doesn’t exist).
3. **Upload these** from your project folder into that remote folder:
   - `.next` (entire folder)
   - `server-production.js`
   - `package.json`, `package-lock.json`
   - `next.config.js`
   - `uploads`, `images`, `public`, `vendor` (entire folders)
   - `ecosystem.config.js`
   - `.env` (if you have one; create on server with `DB`, `HOST`, etc. if not)
4. **On the server** (SSH or FileZilla terminal): run the “On the server” commands below.

**Option C – Manual upload (SCP/rsync)**

Upload the same list as in Option B (`.next`, `server-production.js`, `package.json`, etc.).

On the server:

```bash
cd ~/apprised-marketing   # or your REMOTE_DIR
npm install --production --legacy-peer-deps
mkdir -p logs
NODE_ENV=production PORT=3000 pm2 start ecosystem.config.js
pm2 save
```

### 3. First-time server setup (Node + PM2 + nginx)

On a fresh Ubuntu/Debian Node instance:

1. **Node.js 18+**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

2. **PM2**
   ```bash
   sudo npm install -g pm2
   ```

3. **App directory**
   ```bash
   mkdir -p ~/apprised-marketing
   # Upload your files here (or clone repo and build on server)
   ```

4. **.env on server**  
   Create `~/apprised-marketing/.env` with at least:
   ```env
   DB=mongodb://localhost:27017/apprised-dashboard
   HOST=https://yourdomain.com
   NODE_ENV=production
   ```

5. **Nginx (optional, for port 80 + SSL later)**
   ```bash
   sudo apt-get install -y nginx
   sudo tee /etc/nginx/sites-available/apprised << 'EOF'
   server {
       listen 80;
       server_name yourdomain.com www.yourdomain.com;
       location / {
           proxy_pass http://127.0.0.1:3000;
           proxy_http_version 1.1;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
           proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
           proxy_set_header X-Forwarded-Proto $scheme;
           proxy_read_timeout 90;
       }
   }
   EOF
   sudo ln -sf /etc/nginx/sites-available/apprised /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   ```

6. **SSL (optional)**  
   After DNS points to this server:  
   `sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com`

### 4. Useful commands on server

- Restart app: `pm2 restart apprised-marketing`
- Logs: `pm2 logs apprised-marketing`
- Status: `pm2 status`

The app listens on **port 3000**; nginx (or another reverse proxy) can serve port 80/443 and handle SSL.
