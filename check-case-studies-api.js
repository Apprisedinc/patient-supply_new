const {MongoClient} = require('mongodb');

MongoClient.connect('mongodb://127.0.0.1:27017/apprised-dashboard', {useUnifiedTopology: true}, async (err, client) => {
    if(err) {
        console.log('MongoDB Error:', err.message);
        process.exit(1);
    }

    const db = client.db('apprised-dashboard');
    
    // Check if collection exists
    const collections = await db.listCollections().toArray();
    console.log('Collections:', collections.map(c => c.name));
    
    // Get case studies
    const cases = await db.collection('casestudies').find({archived: {$ne: true}}).toArray();
    
    console.log(`\nFound ${cases.length} case studies (not archived):`);
    cases.forEach((c, i) => {
        console.log(`${i+1}. ${c.title || 'Untitled'} - URL: ${c.url || 'N/A'}`);
    });
    
    if(cases.length === 0) {
        console.log('\n⚠️  No case studies found!');
        console.log('You need to add case studies via the admin dashboard.');
    }
    
    client.close();
});
