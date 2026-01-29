const {MongoClient} = require('mongodb');

MongoClient.connect('mongodb://127.0.0.1:27017/apprised-dashboard', {useUnifiedTopology: true}, async (err, client) => {
    if(err) {
        console.log('MongoDB Error:', err.message);
        process.exit(1);
    }

    const db = client.db('apprised-dashboard');
    const col = db.collection('casestudies');
    
    const count = await col.countDocuments();
    console.log(`\n=== Total Case Studies: ${count} ===\n`);
    
    if(count === 0) {
        console.log('No case studies found. Database is empty.\n');
    } else {
        const cases = await col.find({}).toArray();
        
        cases.forEach((cs, index) => {
            console.log(`${index + 1}. ${cs.title || 'Untitled'}`);
            console.log(`   URL: ${cs.url || 'N/A'}`);
            console.log(`   Archived: ${cs.archived ? 'Yes' : 'No'}`);
            console.log(`   Order: ${cs.order || 'N/A'}`);
            console.log('');
        });
    }
    
    client.close();
});
