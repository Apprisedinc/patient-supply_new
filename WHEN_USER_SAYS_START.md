# 🚀 WHEN USER SAYS "START" - AI Quick Reference

**User will say:** "start" or "start my website" or "start my dashboard and website"

## What to Do (In Order)

**RECOMMENDED: Use the automated script**

```powershell
cd "C:\Users\User\Downloads\apprised_marketing-main\apprised_marketing-main"
.\start-server.ps1
```

This does everything automatically!

**OR manually:**

1. **Navigate to correct directory:**

   ```powershell
   cd "C:\Users\User\Downloads\apprised_marketing-main\apprised_marketing-main"
   ```

2. **Start MongoDB (if using local MongoDB):**

   ```powershell
   $mongoService = Get-Service -Name "MongoDB" -ErrorAction SilentlyContinue
   if ($mongoService -and $mongoService.Status -ne "Running") {
       Start-Service -Name "MongoDB"
       Start-Sleep -Seconds 3
   }
   ```
   **Note:** Skip if using MongoDB Atlas (cloud)

3. **Free port 3000 (kill existing Node processes):**

   ```powershell
   Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force
   Start-Sleep -Seconds 2
   ```

4. **Check database (ALWAYS):**

   ```powershell
   node check-admin-user.js
   ```
   - If 0 users found → Run `node create-admin-user.js`
   - If admin user missing → Run `node create-admin-user.js`

5. **Start server:**

   ```powershell
   npm run dev
   ```

6. **Wait 15-20 seconds, then verify:**

   ```powershell
   # Server should be running on port 3000
   ```

## Key Information

- **Directory:** `apprised_marketing-main/apprised_marketing-main/` (nested!)
- **Command:** `npm run dev` (NOT `dev-2`)
- **Admin:** `admin` / `admin123`
- **Port:** 3000
- **Database:** `mongodb://localhost:27017/apprised-dashboard`

## Features Available

✅ Archive case studies  
✅ Reorder case studies (up/down arrows)  
✅ Hide "Read More" button  
✅ Custom order on portfolio page  
✅ Individual case study pages with full content  
✅ All images served correctly  

## URLs

- Main: http://localhost:3000
- Portfolio: http://localhost:3000/portfolio
- Admin: http://localhost:3000/dashboard/login

## What's Been Fixed

- ✅ Server startup (Node.js v24+ compatible)
- ✅ Login (fixed typo)
- ✅ Case study pages (error handling)
- ✅ Read More button (no duplicates)
- ✅ Images (background and main images)
- ✅ Database scripts (check/create users)
- ✅ Fresh Wall Paint (all data restored)

---

**OR use the automated script (does everything):**

```powershell
.\start-server.ps1
```

**For complete details, see:** `AI_STARTUP_GUIDE.md`
