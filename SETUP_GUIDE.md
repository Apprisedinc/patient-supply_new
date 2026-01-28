# 🛠️ Complete Setup Guide - Apprised Marketing Website

This guide will help you install all required components and set up the project on your Windows PC.

## ✅ What You Already Have

- ✅ **Node.js v22.14.0** - Installed
- ✅ **npm 6.14.4** - Installed

## ❌ What You Need to Install

- ❌ **MongoDB** - Database (not installed)
- ❌ **npm packages** - Project dependencies (not installed)

---

## 📦 Step 1: Install MongoDB

### Option A: Install MongoDB Community Server (Recommended for Local Development)

1. **Download MongoDB:**
   - Go to: https://www.mongodb.com/try/download/community
   - Select:
     - Version: Latest (7.0 or 6.0)
     - Platform: Windows
     - Package: MSI
   - Click "Download"

2. **Run the Installer:**
   - Run the downloaded `.msi` file
   - Choose "Complete" installation
   - **IMPORTANT:** Check "Install MongoDB as a Service"
   - Check "Run service as Network Service user"
   - Check "Install MongoDB Compass" (optional GUI tool)
   - Click "Install"

3. **Verify Installation:**
   ```powershell
   Get-Service -Name "MongoDB"
   ```
   Should show MongoDB service running.

### Option B: Use MongoDB Atlas (Cloud - No Installation Needed)

If you prefer not to install MongoDB locally, you can use MongoDB Atlas (free cloud database):

1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Create a free account
3. Create a free cluster
4. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)
5. Use this connection string in your `.env` file (see Step 4)

---

## 📝 Step 2: Set Up Project Files

### 2.1 Create package.json

The project has `package-2.json` but needs `package.json`. We'll copy it:

```powershell
Copy-Item "package-2.json" "package.json"
```

### 2.2 Update package.json for Node.js v22

We need to add the OpenSSL legacy provider flag to the dev script:

```powershell
# This will be done automatically
```

---

## 📦 Step 3: Install npm Dependencies

```powershell
npm install
```

This will install all required packages (may take a few minutes).

---

## ⚙️ Step 4: Create .env File

Create a `.env` file in the project root with:

**For Local MongoDB:**
```env
DB=mongodb://localhost:27017/apprised-dashboard
HOST=http://localhost:3000
emailpassword=
```

**For MongoDB Atlas (Cloud):**
```env
DB=mongodb+srv://username:password@cluster.mongodb.net/apprised-dashboard?retryWrites=true&w=majority
HOST=http://localhost:3000
emailpassword=
```

---

## 🚀 Step 5: Start MongoDB Service

**If using Local MongoDB:**

```powershell
# Check if MongoDB service exists
$mongoService = Get-Service -Name "MongoDB" -ErrorAction SilentlyContinue

if ($mongoService) {
    if ($mongoService.Status -ne "Running") {
        Start-Service -Name "MongoDB"
        Write-Host "MongoDB service started!"
    } else {
        Write-Host "MongoDB service is already running!"
    }
} else {
    Write-Host "MongoDB service not found. Please install MongoDB first."
}
```

**If using MongoDB Atlas:** Skip this step - MongoDB is already running in the cloud.

---

## 👤 Step 6: Create Admin User

After MongoDB is running, create the admin user:

```powershell
node create-admin-user.js
```

This will create:
- Username: `admin`
- Password: `admin123`

---

## 🎯 Step 7: Start the Development Server

```powershell
npm run dev
```

The server will start on **http://localhost:3000**

---

## 🔍 Quick Verification Checklist

After setup, verify everything works:

- [ ] MongoDB service is running (or Atlas connection works)
- [ ] `node_modules` folder exists
- [ ] `.env` file exists with correct database URL
- [ ] Admin user created successfully
- [ ] Server starts without errors
- [ ] Website loads at http://localhost:3000
- [ ] Admin login works at http://localhost:3000/dashboard/login

---

## 🆘 Troubleshooting

### MongoDB Won't Start
- Check if MongoDB service exists: `Get-Service -Name "MongoDB"`
- Try starting manually: `Start-Service -Name "MongoDB"`
- Check MongoDB logs in: `C:\Program Files\MongoDB\Server\[version]\log\`

### npm install Fails
- Make sure you're in the correct directory
- Try deleting `node_modules` and `package-lock.json`, then run `npm install` again
- Check Node.js version: `node --version` (should be v17+)

### Port 3000 Already in Use
```powershell
# Kill any Node processes
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force
```

### Database Connection Errors
- Verify MongoDB is running
- Check `.env` file has correct connection string
- For Atlas: Make sure your IP is whitelisted in MongoDB Atlas dashboard

---

## 📚 Useful Commands

```powershell
# Check MongoDB status
Get-Service -Name "MongoDB"

# Start MongoDB
Start-Service -Name "MongoDB"

# Stop MongoDB
Stop-Service -Name "MongoDB"

# Check database connection
node check-admin-user.js

# Create admin user
node create-admin-user.js

# Start development server
npm run dev
```

---

## 🎉 You're All Set!

Once everything is installed and running:
- **Main Website:** http://localhost:3000
- **Portfolio:** http://localhost:3000/portfolio
- **Admin Login:** http://localhost:3000/dashboard/login (admin/admin123)

