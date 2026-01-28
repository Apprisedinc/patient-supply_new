# 🚀 Quick Deploy to AWS Lightsail

## Fastest Way to Deploy

### 1. Create Lightsail Instance
- Go to AWS Lightsail → Create instance
- Choose: **Linux/Unix** → **Node.js** (or Ubuntu)
- Plan: **$10/month** (1 GB RAM recommended)
- Name: `apprised-marketing-website`

### 2. Connect via SSH
Click **"Connect using SSH"** in Lightsail dashboard (browser terminal)

### 3. Upload Your Code

**Option A: Using Git (if you have a repo)**
```bash
cd ~
git clone YOUR_REPO_URL apprised-marketing
cd apprised-marketing
```

**Option B: Using SCP from your local machine**
```bash
# From your Windows/Mac/Linux machine
scp -i YOUR_KEY.pem -r apprised_marketing-main/* bitnami@YOUR_IP:~/apprised-marketing/
```

### 4. Run Setup Script
```bash
cd ~/apprised-marketing
chmod +x lightsail-setup.sh
./lightsail-setup.sh
```

### 5. Open Port 3000
- Lightsail Dashboard → Your Instance → **Networking** tab
- Click **"Add rule"**
- Port: **3000**, Protocol: **TCP**, Source: **Anywhere**
- Click **"Create"**

### 6. Access Your Site
- **Website:** http://YOUR_INSTANCE_IP:3000
- **Admin:** http://YOUR_INSTANCE_IP:3000/dashboard/login
  - Username: `admin`
  - Password: `admin123`

---

## Manual Setup (If Script Doesn't Work)

```bash
# 1. Update system
sudo apt-get update && sudo apt-get upgrade -y

# 2. Install Node.js 18.20.4 (LTS - Recommended)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
# Note: Node.js 24.13.0 will also work, but 18.20.4 is more stable

# 3. Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod

# 4. Install PM2
sudo npm install -g pm2

# 5. Install dependencies
cd ~/apprised-marketing
npm install

# 6. Create .env file
nano .env
# Add:
# DB=mongodb://localhost:27017/apprised-dashboard
# HOST=http://YOUR_IP:3000
# emailpassword=

# 7. Create admin user
node create-admin-user.js

# 8. Build and start
npm run build
pm2 start npm --name "apprised-marketing" -- start
pm2 save
pm2 startup  # Follow the instructions it prints
```

---

## Troubleshooting

**Can't access site?**
- Check port 3000 is open in Lightsail Networking
- Check app is running: `pm2 status`
- View logs: `pm2 logs apprised-marketing`

**MongoDB issues?**
- Check status: `sudo systemctl status mongod`
- Start MongoDB: `sudo systemctl start mongod`

**Need to restart?**
```bash
pm2 restart apprised-marketing
```

---

For detailed instructions, see `AWS_LIGHTSAIL_DEPLOYMENT_GUIDE.md`
