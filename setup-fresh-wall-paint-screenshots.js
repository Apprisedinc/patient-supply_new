const {MongoClient} = require('mongodb');
const fs = require('fs');
const path = require('path');

MongoClient.connect('mongodb://localhost:27017/apprised-dashboard', {useUnifiedTopology: true}, async (err, client) => {
    if(err) {
        console.log('Error:', err.message);
        process.exit(1);
    }
    
    const db = client.db('apprised-dashboard');
    
    console.log('Setting up Fresh Wall Paint screenshot images...\n');
    
    // Check what other case studies use
    const sany = await db.collection('casestudies').findOne({url: 'sany-new-york'});
    console.log('SANY New York uses:');
    console.log('  Desktop:', sany.fullpagedesktop);
    console.log('  Mobile:', sany.fullpagemobile);
    
    // Look for Fresh Wall Paint images
    const possiblePaths = [
        // Check images/screens (like other case studies)
        { desktop: 'images/screens/freshwallpaint.jpg', mobile: 'images/screens/freshwallpaint-mobile.jpg' },
        { desktop: 'images/screens/fresh-wall-paint.jpg', mobile: 'images/screens/fresh-wall-paint-mobile.jpg' },
        { desktop: 'images/screens/Fresh-Wall-Paint.jpg', mobile: 'images/screens/Fresh-Wall-Paint-mobile.jpg' },
        // Check uploads (like SANY uses)
        { desktop: 'uploads/freshwallpaint-desktop.jpg', mobile: 'uploads/freshwallpaint-mobile.jpg' },
        { desktop: 'uploads/fresh-wall-paint-desktop.jpg', mobile: 'uploads/fresh-wall-paint-mobile.jpg' },
        // Check if we can use the work image temporarily
        { desktop: 'images/work/Fresh-Wall-Paint.jpg', mobile: null }
    ];
    
    let foundDesktop = null;
    let foundMobile = null;
    
    for (const paths of possiblePaths) {
        const desktopPath = paths.desktop ? path.join(process.cwd(), paths.desktop) : null;
        const mobilePath = paths.mobile ? path.join(process.cwd(), paths.mobile) : null;
        
        if (desktopPath && fs.existsSync(desktopPath)) {
            foundDesktop = paths.desktop;
            console.log(`✓ Found desktop image: ${paths.desktop}`);
        }
        
        if (mobilePath && fs.existsSync(mobilePath)) {
            foundMobile = paths.mobile;
            console.log(`✓ Found mobile image: ${paths.mobile}`);
        }
        
        if (foundDesktop && foundMobile) break;
    }
    
    // Update database
    const updateData = {};
    if (foundDesktop) {
        updateData.fullpagedesktop = foundDesktop;
    }
    if (foundMobile) {
        updateData.fullpagemobile = foundMobile;
    }
    
    if (Object.keys(updateData).length > 0) {
        console.log('\nUpdating Fresh Wall Paint with:');
        console.log(JSON.stringify(updateData, null, 2));
        
        await db.collection('casestudies').updateOne(
            { url: 'freshwallpaint' },
            { $set: updateData }
        );
        
        console.log('\n✓ Fresh Wall Paint updated!');
        
        const updated = await db.collection('casestudies').findOne({url: 'freshwallpaint'});
        console.log('\nCurrent settings:');
        console.log('Desktop:', updated.fullpagedesktop || 'NOT SET');
        console.log('Mobile:', updated.fullpagemobile || 'NOT SET');
        
        if (!updated.fullpagemobile) {
            console.log('\n⚠ WARNING: Mobile image not found. You may need to:');
            console.log('  1. Create/upload freshwallpaint-mobile.jpg to images/screens/');
            console.log('  2. Or upload through admin dashboard');
        }
    } else {
        console.log('\n✗ No Fresh Wall Paint screenshot images found.');
        console.log('\nYou need to:');
        console.log('  1. Add freshwallpaint.jpg and freshwallpaint-mobile.jpg to images/screens/');
        console.log('  2. Or upload them through the admin dashboard');
        console.log('\nCurrent image being used:', 'images/work/Fresh-Wall-Paint.jpg');
    }
    
    client.close();
});

