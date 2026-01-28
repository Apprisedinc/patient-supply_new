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
    
    console.log(`Found ${collections.length} collections`);
    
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
    console.log(`\nNext steps:`);
    console.log(`1. Upload mongodb-export.json to your Lightsail instance`);
    console.log(`2. SSH into Lightsail and run the import script`);
    
  } catch (err) {
    console.error('Export error:', err);
    process.exit(1);
  } finally {
    await client.close();
  }
}

exportDatabase();
