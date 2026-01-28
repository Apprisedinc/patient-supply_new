const fs = require('fs');
const path = require('path');

console.log('Searching for video files...\n');

// Check images/work directory
const workDir = path.join(process.cwd(), 'images', 'work');
if (fs.existsSync(workDir)) {
    const files = fs.readdirSync(workDir);
    const videos = files.filter(f => f.endsWith('.mp4') || f.endsWith('.webm'));
    console.log('Videos in images/work:');
    videos.forEach(f => console.log('  -', f));
}

// Check uploads directory
const uploadsDir = path.join(process.cwd(), 'uploads');
if (fs.existsSync(uploadsDir)) {
    const files = fs.readdirSync(uploadsDir);
    const videos = files.filter(f => f.endsWith('.mp4') || f.endsWith('.webm'));
    if (videos.length > 0) {
        console.log('\nVideos in uploads:');
        videos.forEach(f => console.log('  -', f));
    }
}

// Check public/images/work
const publicWorkDir = path.join(process.cwd(), 'public', 'images', 'work');
if (fs.existsSync(publicWorkDir)) {
    const files = fs.readdirSync(publicWorkDir);
    const videos = files.filter(f => f.endsWith('.mp4') || f.endsWith('.webm'));
    if (videos.length > 0) {
        console.log('\nVideos in public/images/work:');
        videos.forEach(f => console.log('  -', f));
    }
}

console.log('\nLooking for files that might be for NZ Labs or Fresh Wall Paint...');
const allDirs = [
    path.join(process.cwd(), 'images', 'work'),
    path.join(process.cwd(), 'uploads'),
    path.join(process.cwd(), 'public', 'images', 'work')
];

allDirs.forEach(dir => {
    if (fs.existsSync(dir)) {
        const files = fs.readdirSync(dir);
        const relevant = files.filter(f => {
            const lower = f.toLowerCase();
            return (lower.includes('nz') || lower.includes('fresh') || lower.includes('wall') || lower.includes('paint')) &&
                   (f.endsWith('.mp4') || f.endsWith('.webm') || f.endsWith('.jpg') || f.endsWith('.png'));
        });
        if (relevant.length > 0) {
            console.log(`\nRelevant files in ${dir}:`);
            relevant.forEach(f => console.log('  -', f));
        }
    }
});

