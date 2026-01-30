# Server .env Setup

Your `.env` is gitignored so it never gets pushed. Use this on the server:

```bash
cd ~/apprised-marketing
cat > .env << 'EOF'
DB=mongodb://127.0.0.1:27017/apprised-dashboard
emailpassword=mwydjlrmegfbzrrv
GHL_WEBHOOK_URL=https://services.leadconnectorhq.com/hooks/8O4NJZWTKjYmtRHIUWai/webhook-trigger/1c09723b-9879-47e7-b350-ff8b0d27b8a6
NODE_ENV=production
EOF
```

**Then install MongoDB and import your data:**

```bash
# Install MongoDB
sudo apt-get update
sudo apt-get install -y mongodb

# Start MongoDB
sudo systemctl start mongodb
sudo systemctl enable mongodb

# Import your data (mongodb-export.json is in the repo)
node import-database.js
```

Dashboard login: **admin** / **admin123** (from your export)

---

**If you use MongoDB Atlas instead:** Replace the DB= line with your Atlas connection string from cloud.mongodb.com
