const {MongoClient} = require('mongodb');

MongoClient.connect('mongodb://localhost:27017/apprised-dashboard', {useUnifiedTopology: true}, async (err, client) => {
    if(err) {
        console.log('Error:', err.message);
        process.exit(1);
    }
    
    const db = client.db('apprised-dashboard');
    
    // Update Fresh Wall Paint to use the screenshots directory
    await db.collection('casestudies').updateOne(
        { url: 'freshwallpaint' },
        { $set: { fullpagedesktop: 'images/screens/freshwallpaint.jpg' } }
    );
    
    console.log('✓ Updated Fresh Wall Paint desktop image to: images/screens/freshwallpaint.jpg');
    
    const fwp = await db.collection('casestudies').findOne({url: 'freshwallpaint'});
    console.log('\nFresh Wall Paint current settings:');
    console.log('Desktop:', fwp.fullpagedesktop);
    console.log('Mobile:', fwp.fullpagemobile || 'NOT SET - need to add mobile image');
    
    if (!fwp.fullpagemobile) {
        console.log('\n⚠ To add mobile image:');
        console.log('  1. Copy/create freshwallpaint-mobile.jpg to images/screens/');
        console.log('  2. Or upload through admin dashboard');
    }
    
    client.close();
});

