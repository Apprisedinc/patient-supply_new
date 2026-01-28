const {MongoClient} = require('mongodb');
const fs = require('fs');
const path = require('path');

MongoClient.connect('mongodb://localhost:27017/apprised-dashboard', {useUnifiedTopology: true}, async (err, client) => {
    if(err) {
        console.log('Error:', err.message);
        process.exit(1);
    }
    
    const db = client.db('apprised-dashboard');
    
    console.log('Setting up videos for NZ Labs and Fresh Wall Paint...\n');
    
    // Common video file name patterns to check
    const nzPatterns = [
        { video1: 'images/work/nzlabs.webm', video2: 'images/work/nzlabs.mp4', videoimg: 'images/work/nzlabs.jpg' },
        { video1: 'images/work/nz-labs.webm', video2: 'images/work/nz-labs.mp4', videoimg: 'images/work/nz-labs.jpg' },
        { video1: 'images/work/nzlabs.webm', video2: 'images/work/nzlabs.mp4', videoimg: 'images/work/nzlabs.thumb.jpg' },
    ];
    
    const fwpPatterns = [
        { video1: 'images/work/freshwallpaint.webm', video2: 'images/work/freshwallpaint.mp4', videoimg: 'images/work/freshwallpaint.jpg' },
        { video1: 'images/work/fresh-wall-paint.webm', video2: 'images/work/fresh-wall-paint.mp4', videoimg: 'images/work/fresh-wall-paint.jpg' },
        { video1: 'images/work/Fresh-Wall-Paint.webm', video2: 'images/work/Fresh-Wall-Paint.mp4', videoimg: 'images/work/Fresh-Wall-Paint.jpg' },
    ];
    
    // Check NZ Labs
    console.log('Checking NZ Labs videos...');
    let nzFound = null;
    for (const pattern of nzPatterns) {
        const v1 = path.join(process.cwd(), pattern.video1);
        const v2 = path.join(process.cwd(), pattern.video2);
        const img = path.join(process.cwd(), pattern.videoimg);
        
        if (fs.existsSync(v1) && fs.existsSync(v2)) {
            nzFound = pattern;
            console.log('  ✓ Found:', pattern.video1, pattern.video2);
            if (fs.existsSync(img)) {
                console.log('  ✓ Found thumbnail:', pattern.videoimg);
            }
            break;
        }
    }
    
    if (nzFound) {
        await db.collection('casestudies').updateOne(
            { url: 'nzlabs' },
            { $set: { 
                video1: nzFound.video1,
                video2: nzFound.video2,
                videoimg: fs.existsSync(path.join(process.cwd(), nzFound.videoimg)) ? nzFound.videoimg : null
            }}
        );
        console.log('  ✓ Updated NZ Labs with videos!\n');
    } else {
        console.log('  ✗ No NZ Labs videos found\n');
    }
    
    // Check Fresh Wall Paint
    console.log('Checking Fresh Wall Paint videos...');
    let fwpFound = null;
    for (const pattern of fwpPatterns) {
        const v1 = path.join(process.cwd(), pattern.video1);
        const v2 = path.join(process.cwd(), pattern.video2);
        const img = path.join(process.cwd(), pattern.videoimg);
        
        if (fs.existsSync(v1) && fs.existsSync(v2)) {
            fwpFound = pattern;
            console.log('  ✓ Found:', pattern.video1, pattern.video2);
            if (fs.existsSync(img)) {
                console.log('  ✓ Found thumbnail:', pattern.videoimg);
            }
            break;
        }
    }
    
    if (fwpFound) {
        await db.collection('casestudies').updateOne(
            { url: 'freshwallpaint' },
            { $set: { 
                video1: fwpFound.video1,
                video2: fwpFound.video2,
                videoimg: fs.existsSync(path.join(process.cwd(), fwpFound.videoimg)) ? fwpFound.videoimg : null
            }}
        );
        console.log('  ✓ Updated Fresh Wall Paint with videos!\n');
    } else {
        console.log('  ✗ No Fresh Wall Paint videos found\n');
    }
    
    if (!nzFound && !fwpFound) {
        console.log('No videos found. Please provide the exact file names or paths to the video files.');
        console.log('They should be in images/work/ directory.');
        console.log('Format: [name].webm and [name].mp4');
    }
    
    client.close();
});

