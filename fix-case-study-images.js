const {MongoClient} = require('mongodb');
const fs = require('fs');
const path = require('path');

MongoClient.connect('mongodb://localhost:27017/apprised-dashboard', {useUnifiedTopology: true}, async (err, client) => {
    if(err) {
        console.log('Error:', err.message);
        process.exit(1);
    }
    
    const db = client.db('apprised-dashboard');
    const cases = await db.collection('casestudies').find({}).toArray();
    
    console.log(`\n=== Checking ${cases.length} case studies for image issues ===\n`);
    
    const issues = [];
    
    for (const c of cases) {
        const caseIssues = [];
        
        // Check logo
        if (c.logo) {
            const logoPath = path.join(process.cwd(), c.logo);
            const publicLogoPath = path.join(process.cwd(), 'public', c.logo);
            if (!fs.existsSync(logoPath) && !fs.existsSync(publicLogoPath)) {
                caseIssues.push(`Logo not found: ${c.logo}`);
            }
        }
        
        // Check bg image
        if (c.bgimg) {
            const bgPath = path.join(process.cwd(), c.bgimg);
            const publicBgPath = path.join(process.cwd(), 'public', c.bgimg);
            if (!fs.existsSync(bgPath) && !fs.existsSync(publicBgPath)) {
                caseIssues.push(`BG image not found: ${c.bgimg}`);
            }
        }
        
        // Check fullpagedesktop
        if (c.fullpagedesktop) {
            const desktopPath = path.join(process.cwd(), c.fullpagedesktop);
            const publicDesktopPath = path.join(process.cwd(), 'public', c.fullpagedesktop);
            if (!fs.existsSync(desktopPath) && !fs.existsSync(publicDesktopPath)) {
                caseIssues.push(`Desktop image not found: ${c.fullpagedesktop}`);
            }
        }
        
        // Check for wrong image assignments (case studies using NZ Labs images when they shouldn't)
        const titleLower = (c.title || '').toLowerCase();
        const isNZLabs = titleLower.includes('nz labs') || titleLower.includes('nzlabs');
        
        if (!isNZLabs) {
            if (c.logo && c.logo.includes('nzlabs')) {
                caseIssues.push(`WRONG: ${c.title} is using NZ Labs logo: ${c.logo}`);
            }
            if (c.bgimg && c.bgimg.includes('nzlabs')) {
                caseIssues.push(`WRONG: ${c.title} is using NZ Labs BG image: ${c.bgimg}`);
            }
        }
        
        // Check if case study has no images at all
        if (!c.logo && !c.bgimg && !c.fullpagedesktop && !c.screen1) {
            caseIssues.push(`MISSING: No images found for this case study`);
        }
        
        if (caseIssues.length > 0) {
            issues.push({
                title: c.title || 'Untitled',
                url: c.url || 'N/A',
                issues: caseIssues
            });
        }
    }
    
    if (issues.length > 0) {
        console.log(`\n=== Found ${issues.length} case studies with issues ===\n`);
        issues.forEach(issue => {
            console.log(`\n${issue.title} (${issue.url}):`);
            issue.issues.forEach(i => console.log(`  - ${i}`));
        });
    } else {
        console.log('\n✓ No image issues found!');
    }
    
    client.close();
});

