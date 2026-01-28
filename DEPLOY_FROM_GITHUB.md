# 🚀 Deploy from GitHub to AWS Lightsail

Now that your code is on GitHub, here's how to deploy it to Lightsail.

---

## Step 1: Connect to Your Lightsail Instance

### Option A: Browser Terminal (Easiest)
1. Go to AWS Lightsail dashboard
2. Click on your instance
3. Click **"Connect using SSH"** button

### Option B: SSH from PowerShell
```powershell
ssh -i "C:\Users\User\Downloads\LightsailDefaultKey-*.pem" bitnami@YOUR_INSTANCE_IP
```

---

## Step 2: Clone Your GitHub Repository

**In the Lightsail terminal, run:**

```bash
# Navigate to home directory
cd ~

# Clone your repository (REPLACE WITH YOUR REPO URL)
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git apprised-marketing

# Navigate into the project
cd apprised-marketing
```

**Example:**
```bash
git clone https://github.com/johndoe/apprised-marketing.git apprised-marketing
cd apprised-marketing
```

**If your repo is private**, GitHub will ask for credentials:
- **Username:** Your GitHub username
- **Password:** Use your Personal Access Token (not your password)

---

## Step 3: Run the Setup Script

```bash
# Make script executable
chmod +x lightsail-setup.sh

# Run the setup script
./lightsail-setup.sh
```

**This will take 5-10 minutes** and will:
- ✅ Install Node.js 18.20.4
- ✅ Install MongoDB
- ✅ Install PM2
- ✅ Install npm dependencies
- ✅ Create .env file
- ✅ Create admin user
- ✅ Build your application
- ✅ Start with PM2

---

## Step 4: Open Port 3000

1. Go to Lightsail dashboard → Your instance
2. Click **"Networking"** tab
3. Click **"Add rule"**
4. Fill in:
   - **Application:** Custom
   - **Protocol:** TCP
   - **Port:** 3000
   - **Source:** Anywhere (0.0.0.0/0)
5. Click **"Create"**

---

## Step 5: Test Your Site

Open in browser:
- **Main site:** http://YOUR_INSTANCE_IP:3000
- **Admin dashboard:** http://YOUR_INSTANCE_IP:3000/dashboard/login
  - Username: `admin`
  - Password: `admin123`

---

## Complete Command Sequence (Copy-Paste)

```bash
# 1. Clone repository
cd ~
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git apprised-marketing
cd apprised-marketing

# 2. Run setup script
chmod +x lightsail-setup.sh
./lightsail-setup.sh

# 3. Wait for setup to complete (5-10 minutes)

# 4. Check status
pm2 status

# 5. View logs (optional)
pm2 logs apprised-marketing
```

---

## Troubleshooting

### "Permission denied" when cloning
```bash
# Make sure you're using HTTPS URL, not SSH
git clone https://github.com/username/repo.git apprised-marketing
```

### "Repository not found"
- Check your repository URL is correct
- If private repo, make sure you're using Personal Access Token

### Setup script fails
```bash
# Check what went wrong
pm2 logs apprised-marketing

# Or run commands manually (see UPLOAD_AND_SETUP_GUIDE.md)
```

### Can't access site
- Verify port 3000 is open in Lightsail Networking
- Check app is running: `pm2 status`
- Check logs: `pm2 logs apprised-marketing`

---

## Updating Your Site Later

When you make changes and push to GitHub:

```bash
# On Lightsail instance
cd ~/apprised-marketing

# Pull latest changes
git pull origin main

# Rebuild and restart
npm run build
pm2 restart apprised-marketing
```

---

## Quick Reference

```bash
# Clone repo
git clone https://github.com/USERNAME/REPO.git apprised-marketing

# Run setup
cd apprised-marketing
chmod +x lightsail-setup.sh
./lightsail-setup.sh

# Check status
pm2 status
pm2 logs apprised-marketing

# Restart
pm2 restart apprised-marketing
```

---

**That's it!** Your site should be live in about 10 minutes! 🎉
