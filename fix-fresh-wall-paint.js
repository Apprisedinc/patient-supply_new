const {MongoClient} = require('mongodb');
const fs = require('fs');
const path = require('path');

MongoClient.connect('mongodb://localhost:27017/apprised-dashboard', {useUnifiedTopology: true}, async (err, client) => {
    if(err) {
        console.log('Error:', err.message);
        process.exit(1);
    }
    
    const db = client.db('apprised-dashboard');
    
    // Check Fresh Wall Paint
    const fwp = await db.collection('casestudies').findOne({url: 'freshwallpaint'});
    
    if (!fwp) {
        console.log('Fresh Wall Paint not found!');
        client.close();
        return;
    }
    
    console.log('Current Fresh Wall Paint settings:');
    console.log('Logo:', fwp.logo);
    console.log('BG Image:', fwp.bgimg);
    console.log('Full Page Desktop:', fwp.fullpagedesktop);
    
    // Check what files actually exist
    const logoPaths = [
        'public/images/clients/freshwallpaint.png',
        'images/client/freshwallpaint.png',
        'images/clients/freshwallpaint.png'
    ];
    
    const bgPaths = [
        'public/images/clients/freshwallpaint.jpg',
        'images/clients/freshwallpaint.jpg'
    ];
    
    let foundLogo = null;
    let foundBg = null;
    
    for (const logoPath of logoPaths) {
        const fullPath = path.join(process.cwd(), logoPath);
        if (fs.existsSync(fullPath)) {
            foundLogo = logoPath.replace('public/', '');
            console.log(`\nFound logo at: ${logoPath}`);
            break;
        }
    }
    
    for (const bgPath of bgPaths) {
        const fullPath = path.join(process.cwd(), bgPath);
        if (fs.existsSync(fullPath)) {
            foundBg = bgPath.replace('public/', '');
            console.log(`Found BG image at: ${bgPath}`);
            break;
        }
    }
    
    // Check what other case studies use for logo paths
    const workingCase = await db.collection('casestudies').findOne({url: 'kistner'});
    console.log(`\nKistner uses logo path: ${workingCase.logo}`);
    
    // Update Fresh Wall Paint
    const updateData = {};
    
    if (foundLogo) {
        // Use the same path format as other case studies
        // If Kistner uses images/client/..., use that format
        if (workingCase.logo && workingCase.logo.startsWith('images/client/')) {
            // Check if file exists in images/client
            const altLogoPath = foundLogo.replace('images/clients/', 'images/client/');
            const altFullPath = path.join(process.cwd(), altLogoPath);
            if (fs.existsSync(altFullPath)) {
                updateData.logo = altLogoPath;
            } else {
                updateData.logo = foundLogo;
            }
        } else {
            updateData.logo = foundLogo;
        }
        console.log(`\nWill update logo to: ${updateData.logo}`);
    }
    
    if (foundBg) {
        updateData.bgimg = foundBg;
        console.log(`Will update BG image to: ${updateData.bgimg}`);
    }
    
    // Check for better fullpagedesktop image
    const desktopPaths = [
        'images/screens/freshwallpaint.jpg',
        'images/screens/fresh-wall-paint.jpg',
        'uploads/freshwallpaint.jpg'
    ];
    
    for (const desktopPath of desktopPaths) {
        const fullPath = path.join(process.cwd(), desktopPath);
        if (fs.existsSync(fullPath)) {
            updateData.fullpagedesktop = desktopPath;
            console.log(`Found better desktop image: ${desktopPath}`);
            break;
        }
    }
    
    if (Object.keys(updateData).length > 0) {
        console.log('\nUpdating Fresh Wall Paint...');
        await db.collection('casestudies').updateOne(
            { url: 'freshwallpaint' },
            { $set: updateData }
        );
        console.log('✓ Updated successfully!');
        console.log('\nNew settings:');
        const updated = await db.collection('casestudies').findOne({url: 'freshwallpaint'});
        console.log('Logo:', updated.logo);
        console.log('BG Image:', updated.bgimg);
        console.log('Full Page Desktop:', updated.fullpagedesktop);
    } else {
        console.log('\nNo updates needed or files not found.');
    }
    
    client.close();
});

