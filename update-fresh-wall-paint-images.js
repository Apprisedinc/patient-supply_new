const {MongoClient} = require('mongodb');

MongoClient.connect('mongodb://localhost:27017/apprised-dashboard', {useUnifiedTopology: true}, async (err, client) => {
    if(err) {
        console.log('Error:', err.message);
        process.exit(1);
    }
    
    const db = client.db('apprised-dashboard');
    
    // Check if Fresh Wall Paint exists
    const fwp = await db.collection('casestudies').findOne({url: 'freshwallpaint'});
    
    if (!fwp) {
        console.log('Fresh Wall Paint case study not found!');
        client.close();
        return;
    }
    
    console.log('Current Fresh Wall Paint data:');
    console.log('video1:', fwp.video1);
    console.log('video2:', fwp.video2);
    console.log('videoimg:', fwp.videoimg);
    console.log('fullpagedesktop:', fwp.fullpagedesktop);
    console.log('screen1:', fwp.screen1);
    console.log('screen2:', fwp.screen2);
    console.log('screen3:', fwp.screen3);
    console.log('screen4:', fwp.screen4);
    
    // Check if Fresh-Wall-Paint.jpg exists
    const fs = require('fs');
    const path = require('path');
    const imagePath = path.join(process.cwd(), 'images', 'work', 'Fresh-Wall-Paint.jpg');
    const publicImagePath = path.join(process.cwd(), 'public', 'images', 'work', 'Fresh-Wall-Paint.jpg');
    
    let hasImage = false;
    if (fs.existsSync(imagePath)) {
        console.log('\nFound image at:', imagePath);
        hasImage = true;
    } else if (fs.existsSync(publicImagePath)) {
        console.log('\nFound image at:', publicImagePath);
        hasImage = true;
    }
    
    if (!hasImage) {
        console.log('\nNo Fresh-Wall-Paint.jpg found. You need to add images/videos for Fresh Wall Paint.');
        console.log('Options:');
        console.log('1. Add video files (Fresh-Wall-Paint.webm and Fresh-Wall-Paint.mp4) to images/work/');
        console.log('2. Add screen images (fresh-wall-paint-1.jpg through fresh-wall-paint-4.jpg) to images/work/');
        console.log('3. Add fullpagedesktop image to uploads/ or images/screens/');
        client.close();
        return;
    }
    
    // Update with available image as fullpagedesktop
    const updateData = {
        fullpagedesktop: 'images/work/Fresh-Wall-Paint.jpg'
    };
    
    // If screen images exist, add them
    const screen1Path = path.join(process.cwd(), 'images', 'work', 'fresh-wall-paint-1.jpg');
    if (fs.existsSync(screen1Path)) {
        updateData.screen1 = 'images/work/fresh-wall-paint-1.jpg';
    }
    const screen2Path = path.join(process.cwd(), 'images', 'work', 'fresh-wall-paint-2.jpg');
    if (fs.existsSync(screen2Path)) {
        updateData.screen2 = 'images/work/fresh-wall-paint-2.jpg';
    }
    const screen3Path = path.join(process.cwd(), 'images', 'work', 'fresh-wall-paint-3.jpg');
    if (fs.existsSync(screen3Path)) {
        updateData.screen3 = 'images/work/fresh-wall-paint-3.jpg';
    }
    const screen4Path = path.join(process.cwd(), 'images', 'work', 'fresh-wall-paint-4.jpg');
    if (fs.existsSync(screen4Path)) {
        updateData.screen4 = 'images/work/fresh-wall-paint-4.jpg';
    }
    
    // Check for video files
    const video1Path = path.join(process.cwd(), 'images', 'work', 'fresh-wall-paint.webm');
    const video2Path = path.join(process.cwd(), 'images', 'work', 'fresh-wall-paint.mp4');
    const videoImgPath = path.join(process.cwd(), 'images', 'work', 'fresh-wall-paint.jpg');
    
    if (fs.existsSync(video1Path)) {
        updateData.video1 = 'images/work/fresh-wall-paint.webm';
    }
    if (fs.existsSync(video2Path)) {
        updateData.video2 = 'images/work/fresh-wall-paint.mp4';
    }
    if (fs.existsSync(videoImgPath)) {
        updateData.videoimg = 'images/work/fresh-wall-paint.jpg';
    }
    
    console.log('\nUpdating Fresh Wall Paint with:');
    console.log(JSON.stringify(updateData, null, 2));
    
    await db.collection('casestudies').updateOne(
        { url: 'freshwallpaint' },
        { $set: updateData }
    );
    
    console.log('\n✓ Fresh Wall Paint updated successfully!');
    
    client.close();
});

