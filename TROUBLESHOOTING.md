# Troubleshooting Guide

## Issues Fixed

### 1. ✅ Login Not Working - FIXED
**Problem:** Typo in login form (`headhers` instead of `headers`)
**Fix Applied:** Corrected the typo in `pages/dashboard/login.jsx` line 50
**Status:** Fixed - login should work now

### 2. ⚠️ Case Studies Not Loading Properly
**Problem:** Individual case study pages may be missing data like `longdesc`, `bgimg`, etc.
**Current Status:** 
- API is returning 13 case studies from MongoDB
- Some case studies are missing `longdesc` and `bgimg` fields
- The portfolio listing page shows case studies, but individual pages may be incomplete

**Solution:**
- Check if your edits from yesterday are in the database
- You may need to edit case studies through the admin dashboard to add missing fields
- Or update the database directly with the missing information

### 3. ⚠️ Edits from Yesterday Not Showing
**Possible Causes:**
1. **Different Database Connection**: Your edits might be in a different MongoDB instance
   - Check if you're using MongoDB Atlas (cloud) vs local MongoDB
   - The `.env` file should have the correct connection string
   
2. **Database Not Connected**: MongoDB might not be running locally
   - If using local MongoDB: Make sure MongoDB service is running
   - If using MongoDB Atlas: Check your connection string in `.env`

3. **Wrong Database/Collection**: Edits might be in a different database
   - Current database: `apprised-dashboard`
   - Current collection: `casestudies`

## How to Check Your Database Connection

### Check Current MongoDB Connection String
The `.env` file in `apprised_marketing-main/apprised_marketing-main/` should contain:
```env
DB=mongodb://localhost:27017/apprised-dashboard
```

If you're using MongoDB Atlas (cloud), it should look like:
```env
DB=mongodb+srv://username:password@cluster.mongodb.net/apprised-dashboard
```

### Test Database Connection
1. Open http://localhost:3000/api/cs in your browser
2. You should see JSON with case studies
3. If you see an empty array `{"cases":[]}`, MongoDB is not connected or the database is empty

### Access Admin Dashboard
1. Go to http://localhost:3000/dashboard/login
2. Login with your credentials
3. Navigate to Case Studies section
4. Edit case studies to add missing fields like:
   - `longdesc` - Long description for the hero section
   - `bgimg` - Background image path
   - `problem` - Problem statement
   - `solution` - Solution description
   - Other fields as needed

## Quick Fixes

### If Case Studies Are Missing Data:
1. Login to admin dashboard: http://localhost:3000/dashboard/login
2. Go to Case Studies
3. Edit each case study and add:
   - Long description (`longdesc`)
   - Background image (`bgimg`)
   - Problem and Solution sections
   - Any other missing fields

### If You Can't Login:
1. Make sure the server is running: `npm run dev`
2. Try the login page: http://localhost:3000/dashboard/login
3. Check browser console for errors (F12)
4. Verify MongoDB is connected (check if case studies API works)

### If Edits from Yesterday Are Missing:
1. Check your `.env` file - make sure it points to the correct database
2. If you were editing on a different machine/server, you need to connect to that database
3. Check if you have a backup of your database
4. Verify which MongoDB instance you were using yesterday

## Database Connection Options

### Option 1: Local MongoDB
```env
DB=mongodb://localhost:27017/apprised-dashboard
```
- Requires MongoDB installed locally
- Data is stored on your computer

### Option 2: MongoDB Atlas (Cloud)
```env
DB=mongodb+srv://username:password@cluster.mongodb.net/apprised-dashboard
```
- Free tier available
- Data stored in the cloud
- Accessible from anywhere

### Option 3: Remote Server
```env
DB=mongodb://your-server-ip:27017/apprised-dashboard
```
- Connect to a remote MongoDB instance

## Next Steps

1. **Verify Database Connection**: Check your `.env` file has the correct MongoDB connection
2. **Test Login**: Try logging in at http://localhost:3000/dashboard/login
3. **Check Case Studies**: Visit http://localhost:3000/portfolio to see if case studies load
4. **Edit Missing Data**: Use admin dashboard to add missing fields to case studies
5. **Verify Your Edits**: Check if your edits from yesterday are in the current database

