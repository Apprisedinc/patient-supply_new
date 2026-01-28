# ✅ Verify Everything is Saved - Checklist

**Run this checklist to make sure all changes are saved before you close:**

## 📁 Files That Should Exist

- [ ] `pages/portfolio/[url].js` - Individual case study page (fixed error handling)
- [ ] `pages/api/cs/archive.js` - Archive/unarchive API
- [ ] `pages/api/cs/reorder.js` - Reorder API  
- [ ] `pages/dashboard/case-studies.jsx` - Admin page with archive & reorder buttons
- [ ] `pages/dashboard/case-studies/edit/[pid].jsx` - Edit form with "Hide Read More" checkbox
- [ ] `pagefiles/case-studies/Work.js` - Portfolio listing (fixed Read More button logic)
- [ ] `pages/api/cs/index.js` - Case studies API (filters archived, sorts by order)
- [ ] `pages/api/cs/url/[url].js` - Individual case study API
- [ ] `check-admin-user.js` - Database checker script
- [ ] `create-admin-user.js` - Admin user creator script
- [ ] `initialize-case-study-orders.js` - Order initialization script
- [ ] `AI_STARTUP_GUIDE.md` - Complete startup guide
- [ ] `package.json` - Has Node.js v24+ fix in dev script

## 🗄️ Database Should Have

- [ ] Admin user: `admin` / `admin123`
- [ ] All case studies (13 total including NZ Labs)
- [ ] All case studies have `order` field (1-13)
- [ ] Fresh Wall Paint has:
  - [ ] `bgimg`: images/work/Fresh-Wall-Paint.jpg
  - [ ] `fullpagedesktop`: images/work/Fresh-Wall-Paint.jpg
  - [ ] `logo`: images/client/freshwallpaint.png
  - [ ] `longdesc`, `problem`, `solution`
  - [ ] All 5 services
  - [ ] Stats (3 stats configured)

## 🚀 Next Time You Start

**Just say: "start" or "start my website"**

The AI will:
1. Check database connection
2. Verify admin user exists
3. Start the server
4. Confirm everything works

**Or manually:**
```powershell
cd "C:\Users\User\Downloads\apprised_marketing-main\apprised_marketing-main"
npm run dev
```

## 📝 What's Been Fixed/Added

✅ **Server Startup** - Fixed for Node.js v24+  
✅ **Login** - Fixed typo (`headhers` → `headers`)  
✅ **Archive Feature** - Archive/unarchive case studies  
✅ **Reorder Feature** - Up/down arrows to reorder  
✅ **Hide Read More** - Checkbox to hide button per case study  
✅ **Case Study Pages** - Fixed error handling, won't crash  
✅ **Read More Button** - Fixed duplicate button issue  
✅ **Fresh Wall Paint** - Restored all data and images  
✅ **Database Scripts** - Helper scripts for checking/creating users  
✅ **Startup Guides** - Complete documentation for AI and users

## ⚠️ Important Notes

- **Database**: All your data is in `mongodb://localhost:27017/apprised-dashboard`
- **Admin Login**: `admin` / `admin123`
- **Images**: Served from `/images` folder (configured in `server-2.js`)
- **Case Studies**: Sorted by `order` field (1 = first, 13 = last)

## 🔄 If Something Goes Wrong

1. Run `node check-admin-user.js` to verify database
2. Run `node create-admin-user.js` if admin user is missing
3. Run `node initialize-case-study-orders.js` if reorder breaks
4. Check `AI_STARTUP_GUIDE.md` for troubleshooting

---

**Everything should be saved and ready for next time!**

