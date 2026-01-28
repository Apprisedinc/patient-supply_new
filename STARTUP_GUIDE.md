# 🚀 Apprised Marketing Website - Complete Startup Guide

**Last Updated:** $(Get-Date -Format "yyyy-MM-dd")

## Quick Start (Easiest Method)

### Option 1: Double-Click Startup (Recommended)
1. Navigate to: `C:\Users\User\Downloads\apprised_marketing-main\apprised_marketing-main`
2. Double-click `START.bat`
3. Wait for server to start (about 15-20 seconds)
4. Open browser to: http://localhost:3000/dashboard/login

### Option 2: PowerShell Script
```powershell
cd "C:\Users\User\Downloads\apprised_marketing-main\apprised_marketing-main"
.\start-server.ps1
```

### Option 3: Manual Commands
```powershell
cd "C:\Users\User\Downloads\apprised_marketing-main\apprised_marketing-main"
npm run dev
```

---

## What Gets Started Automatically

✅ **MongoDB Service** - Automatically started (may require admin prompt)  
✅ **Port 3000** - Cleared if in use  
✅ **Database Connection** - Verified and ready  
✅ **Admin User** - Created if missing  
✅ **Node.js Server** - Started on port 3000  

---

## Access URLs

Once started, access your site at:

- **Main Website:** http://localhost:3000
- **Portfolio Page:** http://localhost:3000/portfolio  
- **Admin Dashboard:** http://localhost:3000/dashboard/login

### Login Credentials
- **Username:** `admin`
- **Password:** `admin123`

---

## Troubleshooting

### MongoDB Won't Start

**Problem:** MongoDB service needs admin privileges to start.

**Solution:** The startup script will prompt you for admin access. Click "Yes" when Windows asks for permission.

**Manual Start:**
```powershell
# Check if MongoDB service exists
sc.exe query MongoDB

# Start MongoDB (requires admin)
Start-Process powershell -Verb RunAs -ArgumentList "-Command", "sc.exe start MongoDB"
```

**Verify MongoDB is Running:**
```powershell
sc.exe query MongoDB
# Should show: STATE: 4 RUNNING
```

### Port 3000 Already in Use

**Problem:** Another process is using port 3000.

**Solution:** The startup script automatically kills Node.js processes. If that doesn't work:

```powershell
# Find what's using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### Database Connection Failed

**Problem:** Can't connect to MongoDB.

**Check MongoDB Status:**
```powershell
sc.exe query MongoDB
Test-NetConnection -ComputerName localhost -Port 27017
```

**Verify .env file exists:**
```powershell
# Should be in: apprised_marketing-main\.env
# Should contain:
# DB=mongodb://localhost:27017/apprised-dashboard
# HOST=http://localhost:3000
```

### Server Won't Start

**Problem:** Node.js errors or server crashes.

**Check Node.js version:**
```powershell
node --version
# Should be v16+ (works with v24+)
```

**Reinstall dependencies:**
```powershell
cd "C:\Users\User\Downloads\apprised_marketing-main\apprised_marketing-main"
rm -r node_modules
npm install
```

---

## Stopping the Server

### Stop Website Server
Press `Ctrl+C` in the terminal where server is running

Or kill all Node processes:
```powershell
Get-Process -Name node | Stop-Process -Force
```

### Stop MongoDB (Usually Not Needed)
```powershell
sc.exe stop MongoDB
```

---

## Project Structure

```
apprised_marketing-main/
├── START.bat                    # Double-click to start (easiest)
├── start-server.ps1             # PowerShell startup script
├── STARTUP_GUIDE.md            # This file
├── package.json                 # Node.js dependencies
├── server-2.js                  # Development server
├── .env                         # Environment variables (database config)
├── pages/                       # Next.js pages
│   └── dashboard/              # Admin dashboard pages
├── components/                  # React components
├── uploads/                     # Uploaded files
└── images/                      # Static images
```

---

## MongoDB Location

**Note:** MongoDB is installed as a Windows service and cannot be moved into the project directory. It's located at:
- **Service:** `C:\Program Files\MongoDB\Server\[version]\bin\mongod.exe`
- **Data:** `C:\ProgramData\MongoDB\data\`
- **Config:** `C:\Program Files\MongoDB\Server\[version]\bin\mongod.cfg`

The startup script automatically starts the MongoDB service, so you don't need to worry about its location.

---

## Environment Variables (.env)

The `.env` file should contain:

```env
DB=mongodb://localhost:27017/apprised-dashboard
HOST=http://localhost:3000
emailpassword=
```

**Important:** Don't commit `.env` to git - it contains sensitive information.

---

## Common Commands Reference

```powershell
# Start everything
npm run dev

# Check MongoDB status
sc.exe query MongoDB

# Check if port 3000 is in use
netstat -ano | findstr :3000

# Check database connection
node check-db.js

# Check admin user exists
node check-admin-user.js

# Create admin user
node create-admin-user.js

# Install dependencies
npm install

# Build for production
npm run build
```

---

## Features Available

✅ Archive case studies  
✅ Reorder case studies (up/down arrows)  
✅ Hide "Read More" button  
✅ Custom order on portfolio page  
✅ Individual case study pages with full content  
✅ All images served correctly  
✅ Admin dashboard with full CRUD operations  

---

## Need Help?

1. Check this guide first
2. Check `TROUBLESHOOTING.md` for more detailed issues
3. Verify MongoDB is running: `sc.exe query MongoDB`
4. Verify port 3000 is free: `netstat -ano | findstr :3000`
5. Check server logs in the terminal

---

**Remember:** Just double-click `START.bat` - it does everything for you! 🎉

