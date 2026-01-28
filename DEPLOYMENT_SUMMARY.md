# 📋 AWS Lightsail Deployment - Quick Reference

## Files Created for Deployment

1. **`AWS_LIGHTSAIL_DEPLOYMENT_GUIDE.md`** - Complete detailed guide
2. **`QUICK_DEPLOY.md`** - Fast deployment steps
3. **`lightsail-setup.sh`** - Automated setup script
4. **`ecosystem.config.js`** - PM2 configuration file

---

## Quick Start Checklist

- [ ] Create Lightsail instance ($10/month recommended)
- [ ] Connect via SSH
- [ ] Upload code (Git or SCP)
- [ ] Run `./lightsail-setup.sh`
- [ ] Open port 3000 in Lightsail Networking
- [ ] Access site at `http://YOUR_IP:3000`
- [ ] Test admin login (`admin` / `admin123`)

---

## Key Commands

```bash
# Start application
pm2 start ecosystem.config.js

# Check status
pm2 status
pm2 logs apprised-marketing

# Restart
pm2 restart apprised-marketing

# Stop
pm2 stop apprised-marketing

# MongoDB
sudo systemctl status mongod
sudo systemctl restart mongod
```

---

## Important URLs

- **Main Site:** http://YOUR_IP:3000
- **Admin Dashboard:** http://YOUR_IP:3000/dashboard/login
- **Portfolio:** http://YOUR_IP:3000/portfolio

---

## Environment Variables (.env)

```env
DB=mongodb://localhost:27017/apprised-dashboard
HOST=http://YOUR_IP:3000
emailpassword=
```

**Update HOST** when you set up a domain!

---

## Next Steps After Deployment

1. ✅ Test all pages and functionality
2. ✅ Set up domain name (optional)
3. ✅ Configure SSL/HTTPS (optional but recommended)
4. ✅ Set up automated backups
5. ✅ Change admin password
6. ✅ Monitor logs regularly

---

## Need Help?

- See `AWS_LIGHTSAIL_DEPLOYMENT_GUIDE.md` for detailed instructions
- See `QUICK_DEPLOY.md` for fast setup
- Check PM2 logs: `pm2 logs apprised-marketing`

---

**Estimated Setup Time:** 15-30 minutes  
**Monthly Cost:** $5-20 (depending on instance size)
