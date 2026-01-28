const {MongoClient} = require('mongodb');
const fs = require('fs');
const path = require('path');

MongoClient.connect('mongodb://localhost:27017/apprised-dashboard', {useUnifiedTopology: true}, async (err, client) => {
    if(err) {
        console.log('Error:', err.message);
        process.exit(1);
    }
    
    const db = client.db('apprised-dashboard');
    
    // Copy logo to correct location if needed
    const publicLogo = path.join(process.cwd(), 'public', 'images', 'clients', 'nzlabs.png');
    const targetLogo = path.join(process.cwd(), 'images', 'client', 'nzlabs.png');
    
    if (fs.existsSync(publicLogo) && !fs.existsSync(targetLogo)) {
        // Ensure directory exists
        const targetDir = path.dirname(targetLogo);
        if (!fs.existsSync(targetDir)) {
            fs.mkdirSync(targetDir, { recursive: true });
        }
        fs.copyFileSync(publicLogo, targetLogo);
        console.log('Copied NZ Labs logo to images/client/');
    }
    
    // Update database
    await db.collection('casestudies').updateOne(
        { url: 'nzlabs' },
        { $set: { logo: 'images/client/nzlabs.png' } }
    );
    
    console.log('✓ Fixed NZ Labs logo path to: images/client/nzlabs.png');
    
    const nz = await db.collection('casestudies').findOne({url: 'nzlabs'});
    console.log('\nNZ Labs current settings:');
    console.log('Logo:', nz.logo);
    console.log('Desktop:', nz.fullpagedesktop || 'MISSING - need to upload');
    console.log('Mobile:', nz.fullpagemobile || 'MISSING - need to upload');
    
    client.close();
});

