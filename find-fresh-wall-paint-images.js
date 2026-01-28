const fs = require('fs');
const path = require('path');

console.log('Searching for Fresh Wall Paint screenshot images...\n');

// Check images/screens
const screensDir = path.join(process.cwd(), 'images', 'screens');
if (fs.existsSync(screensDir)) {
    const files = fs.readdirSync(screensDir);
    const relevant = files.filter(f => {
        const lower = f.toLowerCase();
        return lower.includes('fresh') || lower.includes('wall') || lower.includes('paint');
    });
    if (relevant.length > 0) {
        console.log('Found in images/screens:');
        relevant.forEach(f => console.log('  -', f));
    }
}

// Check uploads
const uploadsDir = path.join(process.cwd(), 'uploads');
if (fs.existsSync(uploadsDir)) {
    const files = fs.readdirSync(uploadsDir);
    const relevant = files.filter(f => {
        const lower = f.toLowerCase();
        return (lower.includes('fresh') || lower.includes('wall') || lower.includes('paint')) &&
               (f.endsWith('.jpg') || f.endsWith('.png') || f.endsWith('.JPG') || f.endsWith('.PNG'));
    });
    if (relevant.length > 0) {
        console.log('\nFound in uploads:');
        relevant.forEach(f => console.log('  -', f));
    }
}

// Check images/work
const workDir = path.join(process.cwd(), 'images', 'work');
if (fs.existsSync(workDir)) {
    const files = fs.readdirSync(workDir);
    const relevant = files.filter(f => {
        const lower = f.toLowerCase();
        return (lower.includes('fresh') || lower.includes('wall') || lower.includes('paint')) &&
               (f.endsWith('.jpg') || f.endsWith('.png') || f.endsWith('.JPG') || f.endsWith('.PNG'));
    });
    if (relevant.length > 0) {
        console.log('\nFound in images/work:');
        relevant.forEach(f => console.log('  -', f));
    }
}

// Check public/images/screens
const publicScreensDir = path.join(process.cwd(), 'public', 'images', 'screens');
if (fs.existsSync(publicScreensDir)) {
    const files = fs.readdirSync(publicScreensDir);
    const relevant = files.filter(f => {
        const lower = f.toLowerCase();
        return lower.includes('fresh') || lower.includes('wall') || lower.includes('paint');
    });
    if (relevant.length > 0) {
        console.log('\nFound in public/images/screens:');
        relevant.forEach(f => console.log('  -', f));
    }
}

// List all files in screens directory for reference
console.log('\n\nAll files in images/screens:');
if (fs.existsSync(screensDir)) {
    const allFiles = fs.readdirSync(screensDir);
    allFiles.forEach(f => console.log('  -', f));
}

