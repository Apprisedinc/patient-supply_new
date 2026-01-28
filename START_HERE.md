# 🚀 QUICK START GUIDE - Apprised Marketing Website

> **🤖 AI Assistants:** Read `AI_STARTUP_GUIDE.md` first for complete startup instructions!

## ⚠️ IMPORTANT: Read This First!

**This is the MAIN MARKETING WEBSITE and PORTFOLIO/CASE STUDIES site.**
- **NOT** the admin dashboard
- **NOT** a different project
- This is the **public-facing marketing website** with portfolio/case studies

## 📁 Project Structure

```
apprised_marketing-main/
└── apprised_marketing-main/    ← WORK IN THIS DIRECTORY
    ├── pages/
    │   ├── index.js            ← Main homepage
    │   ├── portfolio/          ← Portfolio/Case Studies
    │   └── work.js             ← Work page
    ├── package.json
    ├── server-2.js
    └── .env
```

## ✅ Correct Startup Process

### Step 1: Navigate to the correct directory
```powershell
cd "C:\Users\User\Downloads\apprised_marketing-main\apprised_marketing-main"
```

### Step 2: Ensure .env file exists
The `.env` file should contain:
```env
DB=mongodb://localhost:27017/apprised-dashboard
HOST=http://localhost:3000
emailpassword=
```

### Step 3: Start the development server
```powershell
npm run dev
```

**IMPORTANT:** The `dev` script has been fixed to work with Node.js v24+ by including `NODE_OPTIONS=--openssl-legacy-provider`

### Step 4: Access the website
- **Main Website**: http://localhost:3000
- **Portfolio/Case Studies**: http://localhost:3000/portfolio
- **Work Page**: http://localhost:3000/work

## 🔧 What Was Fixed

1. **Node.js v24 Compatibility Issue**: Added `NODE_OPTIONS=--openssl-legacy-provider` to the `dev` script in `package.json`
   - This fixes the "digital envelope routines::unsupported" error
   - The fix is already in place in `package.json`

2. **Correct Directory**: Always work in `apprised_marketing-main/apprised_marketing-main/` (nested directory)

## ❌ Common Mistakes to Avoid

1. **Don't start the wrong dashboard** - This is the marketing website, not an admin panel
2. **Don't use `npm run dev-2`** - Use `npm run dev` (the fixed version)
3. **Don't work in the wrong directory** - Must be in the nested `apprised_marketing-main/apprised_marketing-main/` folder

## 🛠️ Troubleshooting

### Server won't start?
1. Check you're in the correct directory: `apprised_marketing-main/apprised_marketing-main/`
2. Make sure `.env` file exists
3. Check if port 3000 is already in use
4. Verify Node.js version: `node --version` (should work with v17+)

### "Digital envelope routines" error?
- The fix is already in `package.json` - make sure you're using `npm run dev`
- If it still happens, the package.json might have been reverted

### Port already in use?
```powershell
# Kill any Node processes
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force
```

## 📝 For AI Assistants / Future Reference

**Key Information:**
- Project Type: Next.js marketing website with portfolio/case studies
- Correct Command: `npm run dev` (from nested directory)
- Port: 3000
- Main Pages: `/`, `/portfolio`, `/work`
- Database: MongoDB (optional - site works without it)
- Node.js Compatibility: Fixed for v24+ with OpenSSL legacy provider flag

**DO NOT:**
- Start any admin dashboard
- Use `npm run dev-2` (use `npm run dev` instead)
- Work in the wrong directory
- Skip the `.env` file creation

