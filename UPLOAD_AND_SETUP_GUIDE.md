# 📤 Step-by-Step: Upload Code & Run Setup Script

Detailed guide for Steps 3 and 4 of AWS Lightsail deployment.

---

## Push to GitHub (edit on another PC)

Use this to upload your project to GitHub so you can clone and edit it on another computer.

### 1. Install Git (if needed)

- **Windows:** Download and install [Git for Windows](https://git-scm.com/download/win). Restart your terminal/IDE after installing.
- **Mac:** `xcode-select --install` or install from [git-scm.com](https://git-scm.com/download/mac).

### 2. Create a new repository on GitHub

1. Go to [github.com](https://github.com) and sign in.
2. Click **"+"** → **"New repository"**.
3. Name it (e.g. `apprised-marketing`), leave it **empty** (no README, no .gitignore).
4. Click **Create repository**.
5. Copy the repository URL (e.g. `https://github.com/yourusername/apprised-marketing.git`).

### 3. Push your code from this PC

Open **PowerShell** or **Command Prompt** and run (replace the path and repo URL with yours):

```powershell
cd "C:\Users\User\Downloads\apprised_marketing-main\apprised_marketing-main"

# If this folder is not yet a Git repo:
git init
git add .
git commit -m "Initial commit - all project files"

# Add your GitHub repo (use YOUR repo URL from step 2)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push (use "main" or "master" depending on your GitHub default)
git branch -M main
git push -u origin main
```

If Git asks for credentials, use your GitHub username and a **Personal Access Token** (not your password):  
GitHub → **Settings** → **Developer settings** → **Personal access tokens** → **Generate new token**.

### 4. On your other PC

```powershell
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
npm install
```

Then run the app with `npm run dev` (and start MongoDB if you use it locally).

---

## Prerequisites

✅ You have created a Lightsail instance  
✅ You have the instance's public IP address  
✅ You can see the instance is "Running" in Lightsail dashboard

---

## Step 3: Upload Your Code

You have **3 options**. Choose the one that works best for you:

---

### Option A: Using Lightsail Browser Terminal (Easiest - No SSH Keys Needed)

#### 3A.1 Connect to Instancehjnfgvct using SSH"** button (opens browser terminal)

#### 3A.2 Create Project Directory
In the browser terminal, type:
```bash
mkdir -p ~/apprised-marketing
cd ~/apprised-marketing
```

#### 3A.3 Upload Files Using Git (If you have a Git repository)
```bash
# If your code is on GitHub/GitLab/etc.
git clone YOUR_REPOSITORY_URL .

# Example:
# git clone https://github.com/yourusername/apprised-marketing.git .
```

#### 3A.4 Upload Files Manually (If no Git repo)
**From your local machine:**
1. Zip your project folder:
   - Windows: Right-click `apprised_marketing-main` → Send to → Compressed folder
   - Mac: Right-click → Compress
   - Name it: `apprised-marketing.zip`

2. In Lightsail browser terminal, run:
```bash
# This will show you a URL to upload files
curl -X POST https://transfer.sh --data-binary @- <<< "ready"
```

**OR use this simpler method:**
1. In Lightsail dashboard, go to **"Snapshots"** tab
2. Create a snapshot (backup) - this is just for reference
3. Use **FileZilla** or **WinSCP** (see Option B below)

---

### Option B: Using SCP (Secure Copy) - Recommended for Windows/Mac

#### 3B.1 Download SSH Key (If you haven't already)
1. In Lightsail dashboard → **Account** → **SSH keys**
2. Download the default key (`.pem` file)
3. Save it somewhere safe (e.g., `C:\Users\YourName\Downloads\LightsailDefaultKey.pem`)

#### 3B.2 Windows: Upload Using PowerShell

**Open PowerShell** (not Command Prompt) and run:

```powershell
# Navigate to your project folder
cd "C:\Users\User\Downloads\apprised_marketing-main\apprised_marketing-main"

# Set variables (REPLACE WITH YOUR VALUES)
$keyPath = "C:\Users\User\Downloads\LightsailDefaultKey-*.pem"
$instanceIP = "YOUR_INSTANCE_IP"  # Get from Lightsail dashboard
$username = "bitnami"  # or "ubuntu" depending on your blueprint

# Upload all files
scp -i $keyPath -r * ${username}@${instanceIP}:~/apprised-marketing/
```

**If you get permission errors:**
```powershell
# Fix key permissions (run in PowerShell as Administrator)
icacls "C:\Users\User\Downloads\LightsailDefaultKey-*.pem" /inheritance:r
icacls "C:\Users\User\Downloads\LightsailDefaultKey-*.pem" /grant:r "$env:USERNAME:R"
```

#### 3B.3 Mac/Linux: Upload Using Terminal

```bash
# Navigate to your project folder
cd ~/Downloads/apprised_marketing-main/apprised_marketing-main

# Set permissions on key
chmod 400 ~/Downloads/LightsailDefaultKey-*.pem

# Upload files (REPLACE WITH YOUR VALUES)
scp -i ~/Downloads/LightsailDefaultKey-*.pem -r * bitnami@YOUR_INSTANCE_IP:~/apprised-marketing/
```

**Replace:**
- `YOUR_INSTANCE_IP` with your actual IP (from Lightsail dashboard)
- `bitnami` with `ubuntu` if you used Ubuntu blueprint

#### 3B.4 Verify Upload
After upload completes, connect via SSH and check:
```bash
ssh -i ~/Downloads/LightsailDefaultKey-*.pem bitnami@YOUR_INSTANCE_IP
cd ~/apprised-marketing
ls -la
# You should see: package.json, server-2.js, pages/, etc.
```

---

### Option C: Using WinSCP (Windows GUI - Easiest Visual Method)

#### 3C.1 Download WinSCP
1. Download from: https://winscp.net/eng/download.php
2. Install and open WinSCP

#### 3C.2 Connect to Lightsail
1. Click **"New Site"**
2. Fill in:
   - **File protocol:** SFTP
   - **Host name:** Your instance IP
   - **Port number:** 22
   - **User name:** `bitnami` (or `ubuntu`)
   - **Password:** Leave blank
   - Click **"Advanced"** → **"SSH"** → **"Authentication"**
   - **Private key file:** Browse to your `.pem` file
   - Click **"OK"** → **"Login"**

#### 3C.3 Upload Files
1. Left side: Navigate to your local `apprised_marketing-main` folder
2. Right side: Navigate to `/home/bitnami/` (create `apprised-marketing` folder if needed)
3. Select all files/folders on left
4. Drag and drop to right side
5. Wait for upload to complete

---

## Step 4: Run the Setup Script

### 4.1 Connect to Your Instance

**Via Browser (Easiest):**
- Lightsail dashboard → Your instance → **"Connect using SSH"**

**Via SSH:**
```bash
# Windows PowerShell
ssh -i "C:\Users\User\Downloads\LightsailDefaultKey-*.pem" bitnami@YOUR_INSTANCE_IP

# Mac/Linux
ssh -i ~/Downloads/LightsailDefaultKey-*.pem bitnami@YOUR_INSTANCE_IP
```

### 4.2 Navigate to Project Directory
```bash
cd ~/apprised-marketing
ls -la
# Verify you see: package.json, lightsail-setup.sh, etc.
```

### 4.3 Make Script Executable
```bash
chmod +x lightsail-setup.sh
```

### 4.4 Run the Setup Script
```bash
./lightsail-setup.sh
```

**What the script does:**
- ✅ Updates system packages
- ✅ Installs Node.js 18.20.4 (if needed)
- ✅ Installs MongoDB (if needed)
- ✅ Installs PM2 process manager
- ✅ Installs npm dependencies
- ✅ Creates `.env` file
- ✅ Creates admin user
- ✅ Builds the application
- ✅ Starts app with PM2

**This will take 5-10 minutes.** You'll see progress messages.

### 4.5 If Script Fails or You Need Manual Setup

If the script encounters errors, you can run commands manually:

```bash
# 1. Update system
sudo apt-get update
sudo apt-get upgrade -y

# 2. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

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
# Add these lines:
# DB=mongodb://localhost:27017/apprised-dashboard
# HOST=http://YOUR_IP:3000
# emailpassword=
# Save: Ctrl+X, Y, Enter

# 7. Create admin user
node create-admin-user.js

# 8. Build application
npm run build

# 9. Start with PM2
pm2 start npm --name "apprised-marketing" -- start
pm2 save

# 10. Setup PM2 to start on reboot
pm2 startup
# Copy and run the command it outputs
```

---

## Step 5: Verify Everything Works

### 5.1 Check Application Status
```bash
pm2 status
# Should show: apprised-marketing | online
```

### 5.2 Check Logs
```bash
pm2 logs apprised-marketing
# Look for: "Server running on port 3000" or similar
# Press Ctrl+C to exit logs
```

### 5.3 Check MongoDB
```bash
sudo systemctl status mongod
# Should show: active (running)
```

### 5.4 Open Port 3000 in Lightsail
1. Lightsail dashboard → Your instance
2. **"Networking"** tab
3. Click **"Add rule"**
4. **Application:** Custom
5. **Protocol:** TCP
6. **Port:** 3000
7. **Source:** Anywhere (0.0.0.0/0)
8. Click **"Create"**

### 5.5 Test Your Site
Open browser:
- **Main site:** http://YOUR_INSTANCE_IP:3000
- **Admin:** http://YOUR_INSTANCE_IP:3000/dashboard/login
  - Username: `admin`
  - Password: `admin123`

---

## Troubleshooting

### "Permission denied" when running script
```bash
chmod +x lightsail-setup.sh
./lightsail-setup.sh
```

### "Command not found" errors
```bash
# Make sure you're in the right directory
cd ~/apprised-marketing
pwd  # Should show: /home/bitnami/apprised-marketing
ls   # Should show your files
```

### Upload failed / Files missing
```bash
# Check what's in the directory
cd ~/apprised-marketing
ls -la

# If files are missing, re-upload using one of the methods above
```

### Script stops / Errors during npm install
```bash
# Clear npm cache and try again
npm cache clean --force
npm install
```

### Can't connect via SSH
- Check instance is "Running" in Lightsail
- Verify you're using correct IP address
- Make sure port 22 is open (should be by default)
- Try browser SSH instead: Lightsail → Connect using SSH

### Port 3000 not accessible
- Make sure you opened port 3000 in Lightsail Networking tab
- Check app is running: `pm2 status`
- Check logs: `pm2 logs apprised-marketing`

---

## Quick Reference Commands

```bash
# Connect via SSH
ssh -i YOUR_KEY.pem bitnami@YOUR_IP

# Navigate to project
cd ~/apprised-marketing

# Run setup script
chmod +x lightsail-setup.sh
./lightsail-setup.sh

# Check status
pm2 status
pm2 logs apprised-marketing

# Restart if needed
pm2 restart apprised-marketing
```

---

## Need Help?

If you get stuck:
1. Check the error message carefully
2. Run `pm2 logs apprised-marketing` to see what's wrong
3. Verify all files uploaded correctly: `ls -la ~/apprised-marketing`
4. Make sure MongoDB is running: `sudo systemctl status mongod`

---

**Next:** After setup completes, open port 3000 and test your site! 🚀
