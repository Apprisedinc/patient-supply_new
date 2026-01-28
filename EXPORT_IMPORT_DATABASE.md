# Export and Import MongoDB Database to Lightsail

This guide will help you transfer your local MongoDB database (`apprised-dashboard`) to your AWS Lightsail instance.

## Prerequisites

- MongoDB running locally on your Windows machine
- MongoDB running on your Lightsail instance (already set up)
- Access to your Lightsail instance via SSH
- MongoDB tools installed locally (or we'll use a Node.js script)

## Method 1: Using MongoDB Tools (Recommended)

### Step 1: Install MongoDB Database Tools (if not already installed)

1. Download MongoDB Database Tools from: https://www.mongodb.com/try/download/database-tools
2. Extract and add to your PATH, or use the full path to `mongodump.exe`

### Step 2: Export Database from Local Machine

Open PowerShell in your project directory and run:

```powershell
# Navigate to your project directory
cd C:\Users\User\Downloads\apprised_marketing-main\apprised_marketing-main

# Export the database (creates a dump folder)
mongodump --uri="mongodb://localhost:27017/apprised-dashboard" --out=./mongodb-backup

# Or if mongodump is not in PATH, use full path:
# "C:\Program Files\MongoDB\Server\6.0\bin\mongodump.exe" --uri="mongodb://localhost:27017/apprised-dashboard" --out=./mongodb-backup
```

This creates a `mongodb-backup` folder with your database export.

### Step 3: Compress the Backup

```powershell
# Create a zip file of the backup
Compress-Archive -Path ./mongodb-backup -DestinationPath ./mongodb-backup.zip -Force
```

### Step 4: Upload to Lightsail Instance

**Option A: Using SCP (if you have SSH key)**

```powershell
# Replace YOUR_LIGHTSAIL_IP with your actual IP
scp -i "path/to/your/key.pem" ./mongodb-backup.zip admin@YOUR_LIGHTSAIL_IP:/home/admin/
```

**Option B: Using WinSCP (GUI)**

1. Open WinSCP
2. Connect to your Lightsail instance
3. Navigate to `/home/admin/` on the server
4. Upload `mongodb-backup.zip` from your local `apprised_marketing-main` folder

**Option C: Upload via GitHub (if file is small)**

1. Add `mongodb-backup.zip` to your repo (temporarily)
2. Pull it on the server
3. Remove it from GitHub after import

### Step 5: Import on Lightsail Instance

SSH into your Lightsail instance and run:

```bash
# Navigate to home directory
cd ~

# Unzip the backup
unzip mongodb-backup.zip

# Import the database
mongorestore --uri="mongodb://127.0.0.1:27017/apprised-dashboard" --drop mongodb-backup/apprised-dashboard

# Verify the import
mongo mongodb://127.0.0.1:27017/apprised-dashboard --eval "db.getCollectionNames()"

# Clean up
rm -rf mongodb-backup mongodb-backup.zip
```

---

## Method 2: Using Node.js Script (Alternative)

If you don't have MongoDB tools installed, we can use a Node.js script.

### Step 1: Create Export Script Locally

Create a file `export-database.js` in your project root:

```javascript
const { MongoClient } = require('mongodb');
const fs = require('fs');
const path = require('path');

const dbUrl = process.env.DB || "mongodb://localhost:27017/apprised-dashboard";
const dbName = "apprised-dashboard";

async function exportDatabase() {
  const client = new MongoClient(dbUrl, { useUnifiedTopology: true });
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db(dbName);
    const collections = await db.listCollections().toArray();
    
    const exportData = {};
    
    for (const collection of collections) {
      const colName = collection.name;
      const col = db.collection(colName);
      const documents = await col.find({}).toArray();
      exportData[colName] = documents;
      console.log(`Exported ${documents.length} documents from ${colName}`);
    }
    
    // Save to JSON file
    const outputPath = path.join(__dirname, 'mongodb-export.json');
    fs.writeFileSync(outputPath, JSON.stringify(exportData, null, 2));
    console.log(`\nExport saved to: ${outputPath}`);
    console.log(`\nTotal collections: ${collections.length}`);
    
  } catch (err) {
    console.error('Export error:', err);
  } finally {
    await client.close();
  }
}

exportDatabase();
```

### Step 2: Run Export Script Locally

```powershell
# Make sure MongoDB is running locally
node export-database.js
```

This creates `mongodb-export.json` with all your data.

### Step 3: Upload JSON to Lightsail

Upload `mongodb-export.json` to your Lightsail instance (same methods as Step 4 above).

### Step 4: Create Import Script on Lightsail

SSH into Lightsail and create `import-database.js`:

```bash
cd ~/apprised-marketing
cat > import-database.js << 'EOF'
const { MongoClient } = require('mongodb');
const fs = require('fs');

const dbUrl = process.env.DB || "mongodb://127.0.0.1:27017/apprised-dashboard";
const dbName = "apprised-dashboard";

async function importDatabase() {
  const client = new MongoClient(dbUrl, { useUnifiedTopology: true });
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db(dbName);
    const exportData = JSON.parse(fs.readFileSync('./mongodb-export.json', 'utf8'));
    
    for (const [colName, documents] of Object.entries(exportData)) {
      if (documents.length === 0) {
        console.log(`Skipping empty collection: ${colName}`);
        continue;
      }
      
      const col = db.collection(colName);
      await col.deleteMany({}); // Clear existing data
      await col.insertMany(documents);
      console.log(`Imported ${documents.length} documents into ${colName}`);
    }
    
    console.log('\nImport complete!');
    
  } catch (err) {
    console.error('Import error:', err);
  } finally {
    await client.close();
  }
}

importDatabase();
EOF
```

### Step 5: Run Import Script

```bash
cd ~/apprised-marketing
node import-database.js
```

---

## Method 3: Quick PowerShell Script (All-in-One)

Create `export-and-upload.ps1` in your project root:

```powershell
# Export MongoDB database
Write-Host "Exporting MongoDB database..." -ForegroundColor Green

# Check if mongodump exists
$mongodump = Get-Command mongodump -ErrorAction SilentlyContinue
if (-not $mongodump) {
    Write-Host "mongodump not found. Please install MongoDB Database Tools or use Method 2." -ForegroundColor Red
    exit 1
}

# Export database
mongodump --uri="mongodb://localhost:27017/apprised-dashboard" --out=./mongodb-backup

if ($LASTEXITCODE -ne 0) {
    Write-Host "Export failed. Make sure MongoDB is running locally." -ForegroundColor Red
    exit 1
}

# Compress
Write-Host "Compressing backup..." -ForegroundColor Green
Compress-Archive -Path ./mongodb-backup -DestinationPath ./mongodb-backup.zip -Force

Write-Host "`nBackup created: mongodb-backup.zip" -ForegroundColor Green
Write-Host "`nNext steps:" -ForegroundColor Yellow
Write-Host "1. Upload mongodb-backup.zip to your Lightsail instance" -ForegroundColor Yellow
Write-Host "2. SSH into Lightsail and run:" -ForegroundColor Yellow
Write-Host "   unzip mongodb-backup.zip" -ForegroundColor Cyan
Write-Host "   mongorestore --uri='mongodb://127.0.0.1:27017/apprised-dashboard' --drop mongodb-backup/apprised-dashboard" -ForegroundColor Cyan
```

Run it:
```powershell
.\export-and-upload.ps1
```

---

## Verification After Import

After importing, verify the data on Lightsail:

```bash
# Check collections
mongo mongodb://127.0.0.1:27017/apprised-dashboard --eval "db.getCollectionNames()"

# Count case studies
mongo mongodb://127.0.0.1:27017/apprised-dashboard --eval "db.casestudies.countDocuments()"

# List case study URLs
mongo mongodb://127.0.0.1:27017/apprised-dashboard --eval "db.casestudies.find({}, {url: 1, title: 1}).forEach(printjson)"
```

Or use the existing check script:

```bash
cd ~/apprised-marketing
node check-all-databases.js
```

---

## Troubleshooting

### "mongodump: command not found"
- Install MongoDB Database Tools from https://www.mongodb.com/try/download/database-tools
- Or use Method 2 (Node.js script)

### "MongoDB connection refused"
- Make sure MongoDB is running locally: `netstat -an | findstr 27017`
- Start MongoDB if needed

### Import fails on Lightsail
- Make sure MongoDB is running: `sudo systemctl status mongod`
- Check MongoDB connection string matches: `mongodb://127.0.0.1:27017/apprised-dashboard`

### Large database size
- If the backup is very large (>100MB), consider using SCP or WinSCP instead of GitHub
- You can also compress more aggressively: `Compress-Archive -CompressionLevel Maximum ...`

---

## Quick Reference Commands

**Local (PowerShell):**
```powershell
mongodump --uri="mongodb://localhost:27017/apprised-dashboard" --out=./mongodb-backup
Compress-Archive -Path ./mongodb-backup -DestinationPath ./mongodb-backup.zip -Force
```

**Lightsail (Bash):**
```bash
unzip mongodb-backup.zip
mongorestore --uri="mongodb://127.0.0.1:27017/apprised-dashboard" --drop mongodb-backup/apprised-dashboard
mongo mongodb://127.0.0.1:27017/apprised-dashboard --eval "db.casestudies.countDocuments()"
```
