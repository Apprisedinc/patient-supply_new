const {MongoClient} = require('mongodb');
const fs = require('fs');
const path = require('path');

MongoClient.connect('mongodb://localhost:27017/apprised-dashboard', {useUnifiedTopology: true}, async (err, client) => {
    if(err) {
        console.log('Error:', err.message);
        process.exit(1);
    }
    
    const db = client.db('apprised-dashboard');
    
    // Check what working case studies use
    const sany = await db.collection('casestudies').findOne({url: 'sany-new-york'});
    const upstate = await db.collection('casestudies').findOne({url: 'upstate-steel'});
    
    console.log('Working case studies use:');
    console.log('SANY - fullpagedesktop:', sany.fullpagedesktop);
    console.log('SANY - fullpagemobile:', sany.fullpagemobile);
    console.log('Upstate - fullpagedesktop:', upstate.fullpagedesktop);
    console.log('Upstate - fullpagemobile:', upstate.fullpagemobile);
    
    // Check NZ Labs
    const nz = await db.collection('casestudies').findOne({url: 'nzlabs'});
    console.log('\n=== NZ Labs ===');
    console.log('Current: fullpagedesktop:', nz.fullpagedesktop, 'fullpagemobile:', nz.fullpagemobile);
    
    // Look for NZ Labs images
    const nzDesktopPaths = [
        'images/screens/nzlabs.jpg',
        'images/screens/nz-labs.jpg',
        'uploads/nzlabs-desktop.jpg',
        'uploads/nz-labs-desktop.jpg'
    ];
    
    const nzMobilePaths = [
        'images/screens/nzlabs-mobile.jpg',
        'images/screens/nz-labs-mobile.jpg',
        'uploads/nzlabs-mobile.jpg',
        'uploads/nz-labs-mobile.jpg'
    ];
    
    let nzDesktop = null;
    let nzMobile = null;
    
    for (const imgPath of nzDesktopPaths) {
        const fullPath = path.join(process.cwd(), imgPath);
        if (fs.existsSync(fullPath)) {
            nzDesktop = imgPath;
            console.log('Found NZ Labs desktop:', imgPath);
            break;
        }
    }
    
    for (const imgPath of nzMobilePaths) {
        const fullPath = path.join(process.cwd(), imgPath);
        if (fs.existsSync(fullPath)) {
            nzMobile = imgPath;
            console.log('Found NZ Labs mobile:', imgPath);
            break;
        }
    }
    
    // Check Fresh Wall Paint
    const fwp = await db.collection('casestudies').findOne({url: 'freshwallpaint'});
    console.log('\n=== Fresh Wall Paint ===');
    console.log('Current: fullpagedesktop:', fwp.fullpagedesktop, 'fullpagemobile:', fwp.fullpagemobile);
    
    const fwpDesktopPaths = [
        'images/screens/freshwallpaint.jpg',
        'images/screens/fresh-wall-paint.jpg',
        'uploads/freshwallpaint-desktop.jpg',
        'uploads/fresh-wall-paint-desktop.jpg'
    ];
    
    const fwpMobilePaths = [
        'images/screens/freshwallpaint-mobile.jpg',
        'images/screens/fresh-wall-paint-mobile.jpg',
        'uploads/freshwallpaint-mobile.jpg',
        'uploads/fresh-wall-paint-mobile.jpg'
    ];
    
    let fwpDesktop = null;
    let fwpMobile = null;
    
    for (const imgPath of fwpDesktopPaths) {
        const fullPath = path.join(process.cwd(), imgPath);
        if (fs.existsSync(fullPath)) {
            fwpDesktop = imgPath;
            console.log('Found Fresh Wall Paint desktop:', imgPath);
            break;
        }
    }
    
    for (const imgPath of fwpMobilePaths) {
        const fullPath = path.join(process.cwd(), imgPath);
        if (fs.existsSync(fullPath)) {
            fwpMobile = imgPath;
            console.log('Found Fresh Wall Paint mobile:', imgPath);
            break;
        }
    }
    
    // Check uploads folder for any images that might be for these
    console.log('\n=== Checking uploads folder ===');
    const uploadsDir = path.join(process.cwd(), 'uploads');
    if (fs.existsSync(uploadsDir)) {
        const uploadFiles = fs.readdirSync(uploadsDir);
        console.log('Upload files that might be relevant:');
        uploadFiles.filter(f => 
            f.toLowerCase().includes('nz') || 
            f.toLowerCase().includes('fresh') || 
            f.toLowerCase().includes('wall') ||
            f.toLowerCase().includes('paint')
        ).forEach(f => console.log('  -', f));
    }
    
    // Update NZ Labs if images found
    if (nzDesktop || nzMobile) {
        const nzUpdate = {};
        if (nzDesktop) nzUpdate.fullpagedesktop = nzDesktop;
        if (nzMobile) nzUpdate.fullpagemobile = nzMobile;
        
        console.log('\nUpdating NZ Labs with:', nzUpdate);
        await db.collection('casestudies').updateOne(
            { url: 'nzlabs' },
            { $set: nzUpdate }
        );
        console.log('✓ NZ Labs updated!');
    } else {
        console.log('\n⚠ NZ Labs images not found. Need to upload through admin dashboard.');
    }
    
    // Update Fresh Wall Paint if better images found
    if (fwpDesktop || fwpMobile) {
        const fwpUpdate = {};
        if (fwpDesktop) fwpUpdate.fullpagedesktop = fwpDesktop;
        if (fwpMobile) fwpUpdate.fullpagemobile = fwpMobile;
        
        console.log('\nUpdating Fresh Wall Paint with:', fwpUpdate);
        await db.collection('casestudies').updateOne(
            { url: 'freshwallpaint' },
            { $set: fwpUpdate }
        );
        console.log('✓ Fresh Wall Paint updated!');
    } else {
        console.log('\n⚠ Fresh Wall Paint better images not found. Current image:', fwp.fullpagedesktop);
    }
    
    client.close();
});

