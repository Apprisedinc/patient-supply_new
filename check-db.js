const { MongoClient } = require('mongodb');

const dbUrl = process.env.DB || "mongodb://localhost:27017/apprised-dashboard";

async function checkDatabase() {
  const client = new MongoClient(dbUrl, {
    useUnifiedTopology: true
  });
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    // List all databases
    const adminDb = client.db().admin();
    const dbs = await adminDb.listDatabases();
    console.log('\n=== All Databases ===');
    dbs.databases.forEach(db => {
      console.log(`- ${db.name} (${(db.sizeOnDisk / 1024 / 1024).toFixed(2)} MB)`);
    });
    
    // Check apprised-dashboard database
    const db = client.db('apprised-dashboard');
    const collections = await db.listCollections().toArray();
    console.log('\n=== Collections in apprised-dashboard ===');
    collections.forEach(col => {
      console.log(`- ${col.name}`);
    });
    
    // Count documents in casestudies
    const casestudies = db.collection('casestudies');
    const count = await casestudies.countDocuments();
    console.log(`\n=== Case Studies Count: ${count} ===`);
    
    if (count > 0) {
      const samples = await casestudies.find().limit(3).toArray();
      console.log('\nSample case studies:');
      samples.forEach((cs, i) => {
        console.log(`${i + 1}. ${cs.title || 'No title'} (URL: ${cs.url || 'No URL'})`);
      });
    }
    
    // Check users collection
    const users = db.collection('users');
    const userCount = await users.countDocuments();
    console.log(`\n=== Users Count: ${userCount} ===`);
    
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

checkDatabase();



