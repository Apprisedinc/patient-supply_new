#!/bin/bash

# Fix MongoDB connection and case studies loading

cd /home/admin/apprised-marketing

echo "Step 1: Checking MongoDB..."
sudo systemctl status mongod | head -5

echo ""
echo "Step 2: Starting MongoDB if needed..."
sudo systemctl start mongod
sleep 2

echo ""
echo "Step 3: Testing MongoDB connection..."
mongosh --eval "db.adminCommand('ping')" --quiet 2>/dev/null || mongo --eval "db.adminCommand('ping')" --quiet 2>/dev/null || echo "MongoDB connection test failed"

echo ""
echo "Step 4: Fixing MongoDB connection string (use 127.0.0.1 instead of localhost)..."
sed -i 's|mongodb://localhost:27017|mongodb://127.0.0.1:27017|g' pages/api/cs/*.js
sed -i 's|mongodb://localhost:27017|mongodb://127.0.0.1:27017|g' pages/api/cs/url/*.js

echo ""
echo "Step 5: Updating .env file..."
INSTANCE_IP=$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4 2>/dev/null || echo "localhost")
cat > .env << EOF
DB=mongodb://127.0.0.1:27017/apprised-dashboard
HOST=http://${INSTANCE_IP}:3000
emailpassword=
EOF

echo ""
echo "Step 6: Rebuilding and restarting..."
pm2 stop apprised-marketing 2>/dev/null || true
npm run build
pm2 start ecosystem.config.cjs
pm2 save

echo ""
echo "Done! Check logs: pm2 logs apprised-marketing --lines 20"
