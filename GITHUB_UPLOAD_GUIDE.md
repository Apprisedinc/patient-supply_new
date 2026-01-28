# 📤 Upload Your Files to GitHub

Step-by-step guide to push your local files to your GitHub repository.

---

## Prerequisites

- ✅ You have created a GitHub repository
- ✅ You have Git installed (or we'll install it)
- ✅ You have your project files locally

---

## Step 1: Check if Git is Installed

**Open PowerShell** (or Command Prompt) and run:

```powershell
git --version
```

**If Git is NOT installed:**
1. Download from: https://git-scm.com/download/win
2. Install with default settings
3. Restart PowerShell

---

## Step 2: Navigate to Your Project Folder

```powershell
cd "C:\Users\User\Downloads\apprised_marketing-main\apprised_marketing-main"
```

---

## Step 3: Initialize Git Repository

```powershell
git init
```

---

## Step 4: Add Your GitHub Repository as Remote

**Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual values:**

```powershell
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

**Example:**
```powershell
git remote add origin https://github.com/johndoe/apprised-marketing.git
```

**To find your repository URL:**
1. Go to your GitHub repository page
2. Click green **"Code"** button
3. Copy the HTTPS URL (looks like: `https://github.com/username/repo.git`)

---

## Step 5: Add All Files

```powershell
git add .
```

This stages all your files for commit.

---

## Step 6: Create Your First Commit

```powershell
git commit -m "Initial commit - Apprised Marketing website"
```

**If you get an error about email/name:**
```powershell
git config --global user.email "your.email@example.com"
git config --global user.name "Your Name"
```

Then try the commit again.

---

## Step 7: Push to GitHub

```powershell
git push -u origin main
```

**If your default branch is `master` instead of `main`:**
```powershell
git push -u origin master
```

**You'll be prompted for credentials:**
- **Username:** Your GitHub username
- **Password:** Use a **Personal Access Token** (not your GitHub password)

---

## Step 8: Create Personal Access Token (If Needed)

If you need a token:

1. GitHub → Click your profile (top right) → **Settings**
2. Scroll down → **Developer settings**
3. **Personal access tokens** → **Tokens (classic)**
4. Click **"Generate new token"** → **"Generate new token (classic)"**
5. Name it: `Lightsail Upload`
6. Select scopes: Check **`repo`** (full control)
7. Click **"Generate token"**
8. **Copy the token** (you won't see it again!)
9. Use this token as your password when pushing

---

## Complete Command Sequence (Copy-Paste)

```powershell
# 1. Navigate to project
cd "C:\Users\User\Downloads\apprised_marketing-main\apprised_marketing-main"

# 2. Initialize Git
git init

# 3. Add remote (REPLACE WITH YOUR REPO URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 4. Configure Git (if first time)
git config --global user.email "your.email@example.com"
git config --global user.name "Your Name"

# 5. Add all files
git add .

# 6. Commit
git commit -m "Initial commit - Apprised Marketing website"

# 7. Push to GitHub
git push -u origin main
# OR if your branch is master:
# git push -u origin master
```

---

## Alternative: Using GitHub Desktop (Easier GUI Method)

If you prefer a visual interface:

1. **Download GitHub Desktop:** https://desktop.github.com/
2. **Install and sign in** with your GitHub account
3. **File** → **Add Local Repository**
4. Browse to: `C:\Users\User\Downloads\apprised_marketing-main\apprised_marketing-main`
5. Click **"Publish repository"**
6. Select your GitHub repository
7. Click **"Publish repository"**

---

## Verify Upload

1. Go to your GitHub repository page
2. Refresh the page
3. You should see all your files!

---

## Troubleshooting

### "fatal: not a git repository"
```powershell
git init
```

### "remote origin already exists"
```powershell
# Remove existing remote
git remote remove origin

# Add correct remote
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

### "Authentication failed"
- Use Personal Access Token instead of password
- See Step 8 above to create token

### "failed to push some refs"
```powershell
# If GitHub created a README, pull it first:
git pull origin main --allow-unrelated-histories

# Then push again:
git push -u origin main
```

### "large files" error
GitHub has a 100MB file limit. If you have large files:
- Remove them from uploads/images if not needed
- Or use Git LFS (Large File Storage)

### Files not showing up
```powershell
# Check what's staged
git status

# Make sure you added files
git add .

# Check remote URL
git remote -v
```

---

## After Upload: Use on Lightsail

Once files are on GitHub, you can clone on Lightsail:

```bash
cd ~
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git apprised-marketing
cd apprised-marketing
./lightsail-setup.sh
```

---

## Quick Reference

```powershell
git init                          # Initialize repository
git remote add origin URL         # Add GitHub remote
git add .                         # Stage all files
git commit -m "message"           # Commit changes
git push -u origin main           # Push to GitHub
git status                        # Check status
git log                           # View commit history
```

---

**Need help?** Share the error message you're seeing!
