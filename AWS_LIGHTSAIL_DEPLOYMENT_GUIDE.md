# 🚀 AWS Lightsail Deployment Guide

Complete step-by-step guide to deploy your Apprised Marketing website to AWS Lightsail.

---

## Prerequisites

- AWS account
- Domain name (optional, but recommended)
- SSH client (PuTTY for Windows, Terminal for Mac/Linux)
- Basic command line knowledge

---

## Step 1: Create Lightsail Instance

### 1.1 Log into AWS Console
1. Go to https://aws.amazon.com/lightsail/
2. Sign in to your AWS account

### 1.2 Create Instance
1. Click **"Create instance"**
2. Choose your options:
   - **Platform:** Linux/Unix
   - **Blueprint:** Node.js (or Ubuntu if Node.js isn't available)
   - **Instance plan:** Choose based on your needs:
     - **$5/month:** 512 MB RAM, 1 vCPU (minimum for testing)
     - **$10/month:** 1 GB RAM, 1 vCPU (recommended for production)
     - **$20/month:** 2 GB RAM, 1 vCPU (better performance)
3. **Instance name:** `apprised-marketing-website`
4. Click **"Create instance"**

### 1.3 Wait for Instance to Start
- Wait 2-3 minutes for the instance to be ready
- Status will change from "Pending" to "Running"

---

## Step 2: Connect to Your Instance

### 2.1 Get SSH Access
1. In Lightsail dashboard, click on your instance
2. Click **"Connect using SSH"** (opens browser-based terminal)
   OR
3. Click **"Account"** → **"SSH keys"** → Download your default key

### 2.2 Connect via SSH (if using downloaded key)
**Windows (PuTTY):**
```bash
# Convert .pem to .ppk using PuTTYgen, then connect
# Host: Your instance's public IP
# Port: 22
# Username: bitnami (for Node.js blueprint) or ubuntu (for Ubuntu)
```

**Mac/Linux:**
```bash
chmod 400 ~/Downloads/LightsailDefaultKey-*.pem
ssh -i ~/Downloads/LightsailDefaultKey-*.pem bitnami@YOUR_INSTANCE_IP
```

---

## Step 3: Install Required Software

### 3.1 Update System
```bash
sudo apt-get update
sudo apt-get upgrade -y
```

### 3.2 Install Node.js (if not pre-installed)
```bash
# Install Node.js 18.20.4 (LTS - Recommended for this project)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify installation
node --version  # Should show v18.20.4 or similar
npm --version

# Note: Node.js 24.13.0 will also work, but 18.20.4 is more stable
# with older dependencies like Next.js 9.5.3
```

### 3.3 Install MongoDB
```bash
# Import MongoDB public GPG key
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Add MongoDB repository
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Update and install MongoDB
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Verify MongoDB is running
sudo systemctl status mongod
```

### 3.4 Install PM2 (Process Manager)
```bash
sudo npm install -g pm2
```

### 3.5 Install Git (if not installed)
```bash
sudo apt-get install -y git
```

---

## Step 4: Upload Your Code

### Option A: Using Git (Recommended)
```bash
# Clone your repository (if you have one)
cd ~
git clone YOUR_REPOSITORY_URL apprised-marketing
cd apprised-marketing
```

### Option B: Using SCP (Secure Copy)
**From your local machine:**
```bash
# Windows (PowerShell)
scp -i ~/Downloads/LightsailDefaultKey-*.pem -r apprised_marketing-main/* bitnami@YOUR_INSTANCE_IP:~/apprised-marketing/

# Mac/Linux
scp -i ~/Downloads/LightsailDefaultKey-*.pem -r apprised_marketing-main/* bitnami@YOUR_INSTANCE_IP:~/apprised-marketing/
```

### Option C: Using Lightsail Browser-Based Terminal
1. Connect via browser SSH
2. Create directory: `mkdir -p ~/apprised-marketing`
3. Use `nano` or `vi` to create files manually (not recommended for large projects)

---

## Step 5: Configure Your Application

### 5.1 Navigate to Project Directory
```bash
cd ~/apprised-marketing
```

### 5.2 Install Dependencies
```bash
npm install
```

### 5.3 Create Environment File
```bash
nano .env
```

**Add the following content:**
```env
DB=mongodb://localhost:27017/apprised-dashboard
HOST=http://YOUR_INSTANCE_IP:3000
emailpassword=YOUR_EMAIL_PASSWORD_IF_NEEDED
```

**Save:** Press `Ctrl+X`, then `Y`, then `Enter`

### 5.4 Create Admin User
```bash
node create-admin-user.js
```

---

## Step 6: Build and Start Application

### 6.1 Build the Application
```bash
npm run build
```

### 6.2 Start with PM2
```bash
# Start the application
pm2 start npm --name "apprised-marketing" -- start

# OR if you want to use the dev script:
pm2 start npm --name "apprised-marketing" -- run dev

# Save PM2 configuration
pm2 save

# Setup PM2 to start on system reboot
pm2 startup
# Copy and run the command it outputs (starts with sudo)
```

### 6.3 Check Status
```bash
pm2 status
pm2 logs apprised-marketing
```

---

## Step 7: Configure Firewall

### 7.1 Open Ports in Lightsail
1. Go to Lightsail dashboard
2. Click on your instance
3. Go to **"Networking"** tab
4. Click **"Add rule"**
5. Add these rules:
   - **Application:** Custom
   - **Protocol:** TCP
   - **Port:** 3000
   - **Source:** Anywhere (0.0.0.0/0)
   - Click **"Create"**

### 7.2 Configure Ubuntu Firewall (if needed)
```bash
sudo ufw allow 22/tcp   # SSH
sudo ufw allow 3000/tcp # Your app
sudo ufw enable
sudo ufw status
```

---

## Step 8: Test Your Application

1. Get your instance's public IP from Lightsail dashboard
2. Open browser: `http://YOUR_INSTANCE_IP:3000`
3. Test admin login: `http://YOUR_INSTANCE_IP:3000/dashboard/login`
   - Username: `admin`
   - Password: `admin123`

---

## Step 9: Set Up Domain (Optional)

### 9.1 Point Domain to Lightsail
1. In Lightsail dashboard → **Networking** → **DNS zones**
2. Create DNS zone for your domain
3. Add A record pointing to your instance IP
4. Update nameservers at your domain registrar

### 9.2 Update Environment Variable
```bash
nano .env
# Change HOST to:
HOST=http://yourdomain.com
# Save and restart
pm2 restart apprised-marketing
```

---

## Step 10: Set Up SSL/HTTPS (Optional but Recommended)

### 10.1 Install Certbot
```bash
sudo apt-get install -y certbot
```

### 10.2 Get SSL Certificate
```bash
sudo certbot certonly --standalone -d yourdomain.com -d www.yourdomain.com
```

### 10.3 Update server-2.js
Uncomment the HTTPS section and update paths:
```javascript
const privateKey = fs.readFileSync('/etc/letsencrypt/live/yourdomain.com/privkey.pem', 'utf8');
const certificate = fs.readFileSync('/etc/letsencrypt/live/yourdomain.com/cert.pem', 'utf8');
const ca = fs.readFileSync('/etc/letsencrypt/live/yourdomain.com/chain.pem', 'utf8');
```

### 10.4 Open Port 443
- In Lightsail → Networking → Add rule for port 443

### 10.5 Restart Application
```bash
pm2 restart apprised-marketing
```

---

## Step 11: Set Up Auto-Renewal for SSL
```bash
# Test renewal
sudo certbot renew --dry-run

# Certbot auto-renewal is usually set up automatically
# Verify with:
sudo systemctl status certbot.timer
```

---

## Useful Commands

### PM2 Commands
```bash
pm2 status                    # Check status
pm2 logs apprised-marketing   # View logs
pm2 restart apprised-marketing # Restart app
pm2 stop apprised-marketing    # Stop app
pm2 delete apprised-marketing  # Remove from PM2
```

### MongoDB Commands
```bash
sudo systemctl status mongod   # Check MongoDB status
sudo systemctl start mongod    # Start MongoDB
sudo systemctl stop mongod     # Stop MongoDB
sudo systemctl restart mongod  # Restart MongoDB
```

### Application Commands
```bash
cd ~/apprised-marketing
npm run build                  # Rebuild application
npm run dev                    # Run in development mode
```

### View Logs
```bash
# Application logs
pm2 logs apprised-marketing

# MongoDB logs
sudo tail -f /var/log/mongodb/mongod.log

# System logs
sudo journalctl -u mongod
```

---

## Troubleshooting

### Application Won't Start
```bash
# Check PM2 logs
pm2 logs apprised-marketing --lines 100

# Check if port is in use
sudo netstat -tulpn | grep 3000

# Check MongoDB connection
mongo mongodb://localhost:27017/apprised-dashboard
```

### MongoDB Connection Issues
```bash
# Check MongoDB is running
sudo systemctl status mongod

# Check MongoDB logs
sudo tail -f /var/log/mongodb/mongod.log

# Restart MongoDB
sudo systemctl restart mongod
```

### Port Already in Use
```bash
# Find process using port 3000
sudo lsof -i :3000

# Kill the process
sudo kill -9 PID
```

### Can't Access from Browser
1. Check Lightsail firewall rules (port 3000 open?)
2. Check Ubuntu firewall: `sudo ufw status`
3. Verify app is running: `pm2 status`
4. Check application logs: `pm2 logs`

### Out of Memory
```bash
# Check memory usage
free -h

# If low on memory, upgrade Lightsail instance plan
# Or optimize your application
```

---

## Security Best Practices

1. **Change default SSH key** - Use your own SSH key pair
2. **Update regularly:** `sudo apt-get update && sudo apt-get upgrade`
3. **Use strong passwords** - Change admin password in MongoDB
4. **Enable firewall:** `sudo ufw enable`
5. **Use HTTPS** - Set up SSL certificate
6. **Regular backups** - Backup MongoDB database regularly
7. **Monitor logs** - Check PM2 and system logs regularly

---

## Backup Strategy

### Backup MongoDB
```bash
# Create backup
mongodump --db apprised-dashboard --out ~/backups/$(date +%Y%m%d)

# Restore backup
mongorestore --db apprised-dashboard ~/backups/20240126/apprised-dashboard
```

### Automated Backup Script
Create `~/backup.sh`:
```bash
#!/bin/bash
BACKUP_DIR=~/backups
DATE=$(date +%Y%m%d_%H%M%S)
mkdir -p $BACKUP_DIR
mongodump --db apprised-dashboard --out $BACKUP_DIR/$DATE
# Keep only last 7 days
find $BACKUP_DIR -type d -mtime +7 -exec rm -rf {} +
```

Make executable:
```bash
chmod +x ~/backup.sh
```

Add to crontab (daily at 2 AM):
```bash
crontab -e
# Add: 0 2 * * * ~/backup.sh
```

---

## Cost Estimation

- **Lightsail Instance:** $5-20/month (depending on plan)
- **Domain:** $10-15/year (if you buy one)
- **SSL Certificate:** Free (Let's Encrypt)
- **Total:** ~$5-25/month

---

## Next Steps

1. ✅ Test all functionality on production
2. ✅ Set up monitoring (optional: CloudWatch)
3. ✅ Configure email notifications
4. ✅ Set up automated backups
5. ✅ Document any custom configurations

---

## Need Help?

- **AWS Lightsail Documentation:** https://lightsail.aws.amazon.com/ls/docs/
- **PM2 Documentation:** https://pm2.keymetrics.io/
- **MongoDB Documentation:** https://docs.mongodb.com/

---

**Your site should now be live at:** `http://YOUR_INSTANCE_IP:3000` 🎉
