# ✅ Steps 3 & 4 Checklist - Upload Code & Run Setup

## Step 3: Upload Code

### Method 1: Browser Terminal (Easiest - No Downloads Needed)

- [ ] Go to Lightsail dashboard → Click your instance
- [ ] Click **"Connect using SSH"** button
- [ ] In browser terminal, type:
  ```bash
  mkdir -p ~/apprised-marketing
  cd ~/apprised-marketing
  ```

**If you have Git:**
- [ ] Run: `git clone YOUR_REPO_URL .`

**If you DON'T have Git:**
- [ ] Use Method 2 below (PowerShell)

---

### Method 2: PowerShell (Windows)

- [ ] Download SSH key from Lightsail:
  - Lightsail → Account → SSH keys → Download default key
  - Save to: `C:\Users\User\Downloads\LightsailDefaultKey.pem`

- [ ] Open PowerShell (as Administrator)
- [ ] Navigate to your project:
  ```powershell
  cd "C:\Users\User\Downloads\apprised_marketing-main\apprised_marketing-main"
  ```

- [ ] Upload files (replace YOUR_IP):
  ```powershell
  $key = "C:\Users\User\Downloads\LightsailDefaultKey-*.pem"
  $ip = "YOUR_LIGHTSAIL_IP"
  scp -i $key -r * bitnami@${ip}:~/apprised-marketing/
  ```

- [ ] Wait for upload to complete (may take a few minutes)

---

### Method 3: WinSCP (Visual/GUI Method)

- [ ] Download WinSCP: https://winscp.net/eng/download.php
- [ ] Install and open WinSCP
- [ ] Click "New Site":
  - Protocol: SFTP
  - Host: Your Lightsail IP
  - Port: 22
  - User: bitnami
  - Advanced → SSH → Authentication → Private key: Browse to your .pem file
- [ ] Click Login
- [ ] Left side: Your local `apprised_marketing-main` folder
- [ ] Right side: `/home/bitnami/apprised-marketing` (create folder if needed)
- [ ] Select all files on left, drag to right
- [ ] Wait for upload

---

## Step 4: Run Setup Script

### Connect to Instance

**Option A: Browser Terminal**
- [ ] Lightsail dashboard → Your instance → "Connect using SSH"

**Option B: PowerShell SSH**
```powershell
ssh -i "C:\Users\User\Downloads\LightsailDefaultKey-*.pem" bitnami@YOUR_IP
```

### Run Setup

- [ ] Navigate to project:
  ```bash
  cd ~/apprised-marketing
  ```

- [ ] Verify files are there:
  ```bash
  ls -la
  # Should see: package.json, lightsail-setup.sh, etc.
  ```

- [ ] Make script executable:
  ```bash
  chmod +x lightsail-setup.sh
  ```

- [ ] Run setup script:
  ```bash
  ./lightsail-setup.sh
  ```

- [ ] Wait 5-10 minutes (watch for progress messages)

- [ ] When complete, you'll see:
  ```
  Setup Complete!
  Application Status: [online]
  ```

### Verify Setup

- [ ] Check PM2 status:
  ```bash
  pm2 status
  # Should show: apprised-marketing | online
  ```

- [ ] Check logs:
  ```bash
  pm2 logs apprised-marketing
  # Press Ctrl+C to exit
  ```

---

## Step 5: Open Port & Test

- [ ] Lightsail dashboard → Your instance → **Networking** tab
- [ ] Click **"Add rule"**
- [ ] Port: **3000**, Protocol: **TCP**, Source: **Anywhere**
- [ ] Click **"Create"**

- [ ] Test your site:
  - Main: http://YOUR_IP:3000
  - Admin: http://YOUR_IP:3000/dashboard/login
    - Username: `admin`
    - Password: `admin123`

---

## Troubleshooting

### "Permission denied" on script
```bash
chmod +x lightsail-setup.sh
```

### Files not uploaded
- Check: `ls -la ~/apprised-marketing`
- Re-upload if files are missing

### Script fails
- Check error message
- Run commands manually (see UPLOAD_AND_SETUP_GUIDE.md)

### Can't access site
- Verify port 3000 is open in Lightsail Networking
- Check: `pm2 status` (should be online)
- Check logs: `pm2 logs apprised-marketing`

---

## Quick Commands Reference

```bash
# Connect
cd ~/apprised-marketing

# Run setup
chmod +x lightsail-setup.sh
./lightsail-setup.sh

# Check status
pm2 status
pm2 logs apprised-marketing

# Restart if needed
pm2 restart apprised-marketing
```

---

**Done!** Your site should now be live! 🎉
