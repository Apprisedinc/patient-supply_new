const {MongoClient} = require('mongodb');

MongoClient.connect('mongodb://127.0.0.1:27017', {useUnifiedTopology: true}, async (err, client) => {
    if(err) {
        console.log('MongoDB Error:', err.message);
        process.exit(1);
    }

    // List all databases
    const adminDb = client.db().admin();
    const dbs = await adminDb.listDatabases();
    
    console.log('\n=== All Databases ===\n');
    dbs.databases.forEach(db => {
        console.log(`- ${db.name} (${(db.sizeOnDisk / 1024 / 1024).toFixed(2)} MB)`);
    });
    
    // Check apprised-dashboard specifically
    const db = client.db('apprised-dashboard');
    const collections = await db.listCollections().toArray();
    
    console.log(`\n=== Collections in 'apprised-dashboard' ===\n`);
    if(collections.length === 0) {
        console.log('No collections found. Database is empty.');
    } else {
        collections.forEach(col => {
            console.log(`- ${col.name}`);
        });
        
        // Check casestudies collection
        if(collections.find(c => c.name === 'casestudies')) {
            const count = await db.collection('casestudies').countDocuments();
            console.log(`\nCase studies count: ${count}`);
        }
    }
    
    client.close();
});
