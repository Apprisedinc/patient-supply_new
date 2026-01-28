const fs = require('fs');
const path = require('path');

function findVideos(dir, depth = 0) {
    if (depth > 3) return []; // Limit depth
    const results = [];
    
    if (!fs.existsSync(dir)) return results;
    
    const items = fs.readdirSync(dir, { withFileTypes: true });
    
    for (const item of items) {
        const fullPath = path.join(dir, item.name);
        
        if (item.isDirectory() && !item.name.startsWith('.') && item.name !== 'node_modules') {
            results.push(...findVideos(fullPath, depth + 1));
        } else if (item.isFile() && (item.name.endsWith('.mp4') || item.name.endsWith('.webm'))) {
            results.push(fullPath);
        }
    }
    
    return results;
}

console.log('Searching for all video files...\n');

const rootDir = process.cwd();
const allVideos = findVideos(rootDir);

console.log(`Found ${allVideos.length} video files:\n`);

allVideos.forEach(video => {
    const relative = path.relative(rootDir, video);
    console.log(relative);
});

// Check specifically for NZ Labs and Fresh Wall Paint
console.log('\n\nLooking for NZ Labs or Fresh Wall Paint videos...');
const relevant = allVideos.filter(v => {
    const name = path.basename(v).toLowerCase();
    return name.includes('nz') || name.includes('fresh') || name.includes('wall') || name.includes('paint');
});

if (relevant.length > 0) {
    console.log('\nFound relevant videos:');
    relevant.forEach(v => {
        const relative = path.relative(rootDir, v);
        console.log('  -', relative);
    });
} else {
    console.log('\nNo videos found for NZ Labs or Fresh Wall Paint.');
    console.log('Available videos are for: kistner, salon-sorella, mrdugan, militaryholidaycardchallenge, switala');
}

