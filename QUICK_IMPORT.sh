#!/bin/bash

# Quick import script - paste this entire script into your Lightsail SSH terminal

cd ~/apprised-marketing

# Create import script if it doesn't exist
cat > import-database.js << 'IMPORTEOF'
const { MongoClient } = require('mongodb');
const fs = require('fs');

const dbUrl = process.env.DB || "mongodb://127.0.0.1:27017/apprised-dashboard";
const dbName = "apprised-dashboard";

async function importDatabase() {
  const client = new MongoClient(dbUrl, { useUnifiedTopology: true });
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    if (!fs.existsSync('./mongodb-export.json')) {
      console.error('Error: mongodb-export.json not found in current directory');
      console.log('Make sure you uploaded the file to ~/apprised-marketing/');
      process.exit(1);
    }
    
    const exportData = JSON.parse(fs.readFileSync('./mongodb-export.json', 'utf8'));
    
    console.log(`Found ${Object.keys(exportData).length} collections to import\n`);
    
    for (const [colName, documents] of Object.entries(exportData)) {
      if (documents.length === 0) {
        console.log(`Skipping empty collection: ${colName}`);
        continue;
      }
      
      const col = client.db(dbName).collection(colName);
      await col.deleteMany({}); // Clear existing data
      await col.insertMany(documents);
      console.log(`✓ Imported ${documents.length} documents into ${colName}`);
    }
    
    console.log('\n✓ Import complete!');
    console.log('\nVerifying import...');
    
    const db = client.db(dbName);
    const collections = await db.listCollections().toArray();
    console.log(`\nCollections in database: ${collections.length}`);
    
    for (const collection of collections) {
      const count = await db.collection(collection.name).countDocuments();
      console.log(`  - ${collection.name}: ${count} documents`);
    }
    
  } catch (err) {
    console.error('Import error:', err);
    process.exit(1);
  } finally {
    await client.close();
  }
}

importDatabase();
IMPORTEOF

echo "Import script created. Now upload mongodb-export.json using one of these methods:"
echo ""
echo "Method 1 - SCP from your local machine:"
echo "  scp -i your-key.pem C:/Users/User/Downloads/apprised_marketing-main/apprised_marketing-main/mongodb-export.json admin@YOUR_IP:/home/admin/apprised-marketing/"
echo ""
echo "Method 2 - WinSCP: Upload mongodb-export.json to /home/admin/apprised-marketing/"
echo ""
echo "Method 3 - If file is already there, just run:"
echo "  node import-database.js"
