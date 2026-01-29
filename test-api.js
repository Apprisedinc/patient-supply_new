const {MongoClient} = require('mongodb');

MongoClient.connect('mongodb://127.0.0.1:27017/apprised-dashboard', {useUnifiedTopology: true}, async (err, client) => {
    if(err) {
        console.log('MongoDB Error:', err.message);
        process.exit(1);
    }

    const db = client.db('apprised-dashboard');
    const col = db.collection('casestudies');
    
    // Get all case studies
    const allCases = await col.find({}).toArray();
    console.log(`\n=== Total Case Studies: ${allCases.length} ===\n`);
    
    // Get non-archived case studies
    const nonArchived = await col.find({ archived: { $ne: true } }).toArray();
    console.log(`Non-archived: ${nonArchived.length}\n`);
    
    // Get case studies with URLs
    const withUrls = await col.find({ url: { $exists: true, $ne: null, $ne: "" } }).toArray();
    console.log(`With URLs: ${withUrls.length}\n`);
    
    // Get case studies that should show (not archived + has URL)
    const shouldShow = await col.find({ 
        archived: { $ne: true },
        url: { $exists: true, $ne: null, $ne: "" }
    }).toArray();
    console.log(`Should show on homepage: ${shouldShow.length}\n`);
    
    if(shouldShow.length > 0) {
        console.log('Case studies that should display:');
        shouldShow.forEach((cs, i) => {
            console.log(`${i + 1}. ${cs.title || 'Untitled'} - URL: ${cs.url}`);
            console.log(`   - Has logo: ${!!cs.logo}`);
            console.log(`   - Has logowhite: ${!!cs.logowhite}`);
            console.log(`   - Archived: ${cs.archived || false}`);
            console.log('');
        });
    } else {
        console.log('No case studies match the display criteria!');
        console.log('\nAll case studies:');
        allCases.forEach((cs, i) => {
            console.log(`${i + 1}. ${cs.title || 'Untitled'}`);
            console.log(`   - URL: ${cs.url || 'MISSING'}`);
            console.log(`   - Archived: ${cs.archived || false}`);
            console.log('');
        });
    }
    
    client.close();
});
