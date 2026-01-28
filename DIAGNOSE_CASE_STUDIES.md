# Diagnose Case Studies Issue

## Step 1: Check if case studies exist in database

```bash
cd /home/admin/apprised-marketing && node check-case-studies-api.js
```

## Step 2: Test the API directly

```bash
curl http://localhost:3000/api/cs
```

## Step 3: Check server logs

```bash
pm2 logs apprised-marketing --lines 50 --nostream | grep -i "mongo\|case\|error"
```

## Step 4: Fix everything

```bash
cd /home/admin/apprised-marketing && \
pm2 stop apprised-marketing && \
sudo systemctl start mongod && \
sleep 2 && \
find pages/api -name "*.js" -exec sed -i 's|mongodb://localhost:27017|mongodb://127.0.0.1:27017|g' {} \; && \
INSTANCE_IP=$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4 2>/dev/null || echo "localhost") && \
cat > .env << EOF
DB=mongodb://127.0.0.1:27017/apprised-dashboard
HOST=http://${INSTANCE_IP}:3000
emailpassword=
EOF
npm run build && \
pm2 start ecosystem.config.cjs && \
pm2 save && \
echo "Fixed!"
```
