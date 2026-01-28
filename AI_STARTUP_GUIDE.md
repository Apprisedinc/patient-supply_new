# 🤖 AI STARTUP GUIDE - Read This First!

**This file is for AI assistants to read at the start of every session.**

## ⚠️ CRITICAL: Read This Before Starting Anything

**WHEN USER SAYS "START":** See `WHEN_USER_SAYS_START.md` for quick reference, then follow steps below.

This is the **Apprised Marketing Website** - a Next.js marketing website with portfolio/case studies.
- **NOT** an admin dashboard (though it has one)
- **NOT** a different project
- This is the **public-facing marketing website** with portfolio/case studies

## 📁 Project Structure

```
apprised_marketing-main/
└── apprised_marketing-main/    ← ALWAYS WORK IN THIS NESTED DIRECTORY
    ├── pages/
    │   ├── index.js            ← Main homepage
    │   ├── portfolio/          ← Portfolio/Case Studies
    │   │   ├── index.js        ← Portfolio listing
    │   │   └── [url].js        ← Individual case study pages
    │   └── dashboard/          ← Admin dashboard
    │       └── login.jsx        ← Admin login
    ├── pages/api/
    │   ├── login.js            ← Login API
    │   ├── register.js         ← Register API
    │   └── cs/                 ← Case studies API
    ├── package.json
    ├── server-2.js             ← Express server
    ├── .env                    ← Environment variables
    └── node_modules/
```

## ✅ CORRECT STARTUP PROCESS (Follow This Exactly)

### ⚡ RECOMMENDED: Use Automated Script

**The easiest way - just run:**

```powershell
cd "C:\Users\User\Downloads\apprised_marketing-main\apprised_marketing-main"
.\start-server.ps1
```

This script automatically:
- ✅ Starts MongoDB (if local MongoDB is installed)
- ✅ Frees port 3000 (kills existing Node processes)
- ✅ Checks database connection
- ✅ Creates admin user if needed
- ✅ Starts the development server

**OR follow manual steps below:**

### Step 1: Navigate to Correct Directory
```powershell
cd "C:\Users\User\Downloads\apprised_marketing-main\apprised_marketing-main"
```
**CRITICAL:** Must be in the nested `apprised_marketing-main/apprised_marketing-main/` directory!

### Step 2: Start MongoDB (If Using Local MongoDB)
```powershell
$mongoService = Get-Service -Name "MongoDB" -ErrorAction SilentlyContinue
if ($mongoService -and $mongoService.Status -ne "Running") {
    Start-Service -Name "MongoDB"
    Start-Sleep -Seconds 3
}
```
**Note:** Skip this step if using MongoDB Atlas (cloud database)

### Step 3: Free Port 3000
```powershell
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Seconds 2
```

### Step 4: Check Database Connection First
**ALWAYS check the database before assuming anything works!**

Run:
```powershell
node check-admin-user.js
```

This will tell you:
- If MongoDB is connected
- How many users exist
- If admin user exists
- What connection string is being used

### Step 5: Verify .env File Exists
Check for `.env` file in `apprised_marketing-main/apprised_marketing-main/`

Should contain:
```env
DB=mongodb://localhost:27017/apprised-dashboard
HOST=http://localhost:3000
emailpassword=
```

**IMPORTANT:** The user may have been using MongoDB Atlas yesterday. Check if they mention a different database connection.

### Step 6: Check if Dependencies Are Installed
```powershell
if (Test-Path "node_modules") { Write-Host "Dependencies installed" } else { npm install }
```

### Step 5: Check and Start MongoDB (If Using Local MongoDB)
```powershell
# Check if MongoDB service exists and is running
$mongoService = Get-Service -Name "MongoDB" -ErrorAction SilentlyContinue
if ($mongoService -and $mongoService.Status -ne "Running") {
    Start-Service -Name "MongoDB"
    Start-Sleep -Seconds 3
}
```

**Note:** If using MongoDB Atlas (cloud), skip this step - MongoDB is already running in the cloud.

### Step 6: Kill Any Existing Node Processes (Free Port 3000)
```powershell
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Seconds 2
```

### Step 7: Start the Development Server
```powershell
npm run dev
```

**IMPORTANT:** The `dev` script has been fixed for Node.js v24+ compatibility:
- Includes `NODE_OPTIONS=--openssl-legacy-provider`
- Uses custom Express server (server-2.js)
- Runs on port 3000

### Step 8: Verify Server Started
Wait 15-20 seconds, then check:
```powershell
try { $response = Invoke-WebRequest -Uri "http://localhost:3000" -TimeoutSec 10; Write-Host "Server running! Status:" $response.StatusCode } catch { Write-Host "Server not ready yet" }
```

## 🔍 What to Check FIRST (Before Making Assumptions)

### 1. Database Connection Status
**ALWAYS run this first:**
```powershell
node check-admin-user.js
```

This reveals:
- If database is connected
- If admin user exists
- If you're connected to the right database
- How many users/case studies exist

### 2. Check for Admin User
The user has an admin user:
- Username: `admin`
- Password: `admin123`
- Created via `create-admin-user.js` script

If `check-admin-user.js` shows 0 users, you're in the wrong database!

### 3. Initialize Case Study Orders (If Needed)
If case studies don't have order values, run:
```powershell
node initialize-case-study-orders.js
```

This assigns sequential order numbers (1, 2, 3...) to all case studies.

### 3. Verify Case Studies
Check if case studies exist:
```powershell
try { $response = Invoke-WebRequest -Uri "http://localhost:3000/api/cs" -TimeoutSec 5; $data = $response.Content | ConvertFrom-Json; Write-Host "Case studies:" $data.cases.Count } catch { Write-Host "API not accessible" }
```

## 🛠️ Common Issues & Fixes

### Issue: "Digital envelope routines::unsupported" Error
**Fix:** Already fixed in `package.json` - the `dev` script includes `NODE_OPTIONS=--openssl-legacy-provider`
**Status:** ✅ Fixed

### Issue: Login Not Working
**Check:**
1. Fixed typo in `pages/dashboard/login.jsx` line 50: `headhers` → `headers` ✅
2. Verify admin user exists: `node check-admin-user.js`
3. If no admin user, create it: `node create-admin-user.js`

### Issue: Case Studies Not Loading
**Check:**
1. Is MongoDB connected? Run `node check-admin-user.js`
2. Do case studies exist? Check `/api/cs` endpoint
3. Some case studies may be missing `longdesc` or `bgimg` fields - this is normal, they need to be edited in admin dashboard

### Issue: Edits from Yesterday Missing
**Cause:** Connected to different MongoDB database
**Solution:**
1. Ask user for yesterday's MongoDB connection string
2. Update `.env` file with correct connection
3. Restart server

### Issue: Port 3000 Already in Use
**Fix:**
```powershell
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force
```

## 📝 Database Information

### Current Setup
- **Database Name:** `apprised-dashboard`
- **Collections:**
  - `users` - User accounts (including admin)
  - `casestudies` - Case studies/portfolio items
- **Default Connection:** `mongodb://localhost:27017/apprised-dashboard`

### Admin User
- **Username:** `admin`
- **Password:** `admin123`
- **Created:** Via `create-admin-user.js` script

### If User Mentions Different Database
The user may have been using:
- MongoDB Atlas (cloud) - connection string looks like `mongodb+srv://...`
- Different server - connection string with different IP/hostname
- Different database name

**Always ask and update `.env` accordingly!**

## 🚀 Quick Start Commands

### Full Startup Sequence
```powershell
# 1. Navigate to correct directory
cd "C:\Users\User\Downloads\apprised_marketing-main\apprised_marketing-main"

# 2. Check database status
node check-admin-user.js

# 3. Kill existing processes
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force

# 4. Start server
npm run dev
```

### Create Admin User (if needed)
```powershell
node create-admin-user.js
```

### Check Database Status
```powershell
node check-admin-user.js
```

## 📍 Important URLs

- **Main Website:** http://localhost:3000
- **Portfolio/Case Studies:** http://localhost:3000/portfolio
- **Work Page:** http://localhost:3000/work
- **Admin Login:** http://localhost:3000/dashboard/login
- **Case Studies API:** http://localhost:3000/api/cs

## ⚠️ Things NOT to Do

1. **DON'T** work in the wrong directory (must be nested `apprised_marketing-main/apprised_marketing-main/`)
2. **DON'T** assume database is connected - always check first
3. **DON'T** assume admin user exists - verify with `check-admin-user.js`
4. **DON'T** use `npm run dev-2` - use `npm run dev` (the fixed version)
5. **DON'T** skip checking the database - it causes confusion later

## 🎯 Startup Checklist

Before telling the user everything is ready, verify:

- [ ] Correct directory (`apprised_marketing-main/apprised_marketing-main/`)
- [ ] Database connection verified (`node check-admin-user.js`)
- [ ] Admin user exists (or created if needed - use `create-admin-user.js`)
- [ ] Case studies have order values (run `initialize-case-study-orders.js` if needed)
- [ ] `.env` file exists with correct connection string
- [ ] Dependencies installed (`node_modules` exists)
- [ ] Server started successfully (`npm run dev`)
- [ ] Server responds on port 3000
- [ ] Case studies API accessible (`/api/cs`)
- [ ] Login works at `/dashboard/login`

## ✨ Features Available

### Case Studies Management
1. **Archive Button** - Archive/unarchive case studies (hides from public portfolio)
2. **Order System** - Up/Down arrows to reorder case studies (appears on portfolio page)
3. **Hide Read More Button** - Checkbox in edit form to hide "Read More" button on listing
4. **Custom Read More URL** - Option to use custom URL instead of portfolio detail page
5. **Individual Case Study Pages** - Full detail pages with:
   - Hero section with background image (`bgimg`)
   - Long description (`longdesc`)
   - Problem & Solution sections
   - Services list (service1-8)
   - Stats/counters (3 stats with icons, numbers, symbols)
   - Project info (category, website, location)
   - Client testimonials (client, clientposition, feedback, clientphoto)
   - Screenshots (screen1-4)
   - Main image (fullpagedesktop)
   - All images served from `/images` folder

### Admin Features
- Login: `/dashboard/login` (admin/admin123)
- Case Studies: `/dashboard/case-studies`
- Archive toggle to show/hide archived items
- Reorder with up/down arrows

## 📚 Related Files

- `START_HERE.md` - User-facing quick start guide
- `TROUBLESHOOTING.md` - Troubleshooting guide
- `IMPORTANT_DATABASE_INFO.md` - Database connection info
- `check-admin-user.js` - Script to check database/users
- `create-admin-user.js` - Script to create admin user
- `start-server.ps1` - PowerShell startup script

## 🔄 When User Says "Things Don't Work"

1. **First:** Run `node check-admin-user.js` to verify database
2. **Second:** Check if server is actually running on port 3000
3. **Third:** Verify you're in the correct directory
4. **Fourth:** Check browser console for errors
5. **Fifth:** Verify API endpoints are accessible

## 💡 Pro Tips

- Always check the database FIRST before making assumptions
- The user's edits from yesterday might be in a different database
- Case studies may exist but be missing fields (normal, needs admin editing)
- Login typo has been fixed, but verify admin user exists
- Server takes 15-20 seconds to fully start

---

**Remember:** When in doubt, run `node check-admin-user.js` first! It tells you everything about the database connection and user status.

