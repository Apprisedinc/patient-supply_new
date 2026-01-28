# Fix Case Studies Loading Issues

## Problem
- Homepage slider not showing case studies
- Case studies page loading very slow

## Solution

Run these commands on your Lightsail server:

```bash
cd /home/admin/apprised-marketing && \
pm2 stop apprised-marketing && \
git pull origin main && \
npm run build && \
pm2 start ecosystem.config.cjs && \
pm2 save && \
echo "Fixed! Homepage slider should now show case studies."
```

## What Was Fixed

1. **Homepage now loads case studies** - Was returning empty array, now fetches from MongoDB
2. **MongoDB connection timeout** - Added 5 second timeout to prevent hanging
3. **Better error handling** - Won't crash if MongoDB is slow

## Verify MongoDB is Running

```bash
sudo systemctl status mongod
```

If not running:
```bash
sudo systemctl start mongod
```

## Check Logs

```bash
pm2 logs apprised-marketing --lines 30
```

Look for MongoDB connection errors or case study loading issues.
