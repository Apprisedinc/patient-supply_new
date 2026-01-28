// Script to verify all changes are saved
const { MongoClient } = require('mongodb');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const dbUrl = process.env.DB || "mongodb://localhost:27017/apprised-dashboard";
const dbName = "apprised-dashboard";
const colName = "casestudies";

async function verifyEverything() {
  console.log('=== Verifying All Changes Are Saved ===\n');
  
  let allGood = true;
  
  // Check key files
  console.log('📁 Checking Files:');
  const filesToCheck = [
    'pages/portfolio/[url].js',
    'pages/api/cs/archive.js',
    'pages/api/cs/reorder.js',
    'pages/dashboard/case-studies.jsx',
    'pages/dashboard/case-studies/edit/[pid].jsx',
    'pagefiles/case-studies/Work.js',
    'pages/api/cs/index.js',
    'pages/api/cs/url/[url].js',
    'check-admin-user.js',
    'create-admin-user.js',
    'initialize-case-study-orders.js',
    'AI_STARTUP_GUIDE.md',
    'WHEN_USER_SAYS_START.md',
    'package.json'
  ];
  
  filesToCheck.forEach(file => {
    if (fs.existsSync(file)) {
      console.log(`  ✓ ${file}`);
    } else {
      console.log(`  ✗ ${file} - MISSING!`);
      allGood = false;
    }
  });
  
  // Check database
  console.log('\n🗄️  Checking Database:');
  const client = new MongoClient(dbUrl, {
    useUnifiedTopology: true
  });
  
  try {
    await client.connect();
    const col = client.db(dbName).collection(colName);
    const usersCol = client.db(dbName).collection('users');
    
    // Check admin user
    const adminUser = await usersCol.findOne({ username: 'admin' });
    if (adminUser) {
      console.log('  ✓ Admin user exists (admin/admin123)');
    } else {
      console.log('  ✗ Admin user MISSING - run create-admin-user.js');
      allGood = false;
    }
    
    // Check case studies
    const caseCount = await col.countDocuments();
    console.log(`  ✓ Case studies in database: ${caseCount}`);
    
    if (caseCount === 0) {
      console.log('  ⚠️  No case studies - run seed-case-studies.js');
      allGood = false;
    }
    
    // Check Fresh Wall Paint
    const freshWall = await col.findOne({ url: 'fresh-wall-paint' });
    if (freshWall) {
      console.log('  ✓ Fresh Wall Paint exists');
      if (freshWall.bgimg && freshWall.fullpagedesktop) {
        console.log('  ✓ Fresh Wall Paint has images');
      } else {
        console.log('  ⚠️  Fresh Wall Paint missing images');
      }
    } else {
      console.log('  ⚠️  Fresh Wall Paint not found');
    }
    
    // Check order fields
    const casesWithoutOrder = await col.countDocuments({ order: { $exists: false } });
    if (casesWithoutOrder === 0) {
      console.log('  ✓ All case studies have order values');
    } else {
      console.log(`  ⚠️  ${casesWithoutOrder} case studies missing order - run initialize-case-study-orders.js`);
    }
    
    await client.close();
  } catch (err) {
    console.log(`  ✗ Database connection error: ${err.message}`);
    allGood = false;
  }
  
  // Check package.json has the fix
  console.log('\n📦 Checking package.json:');
  try {
    const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    if (packageJson.scripts.dev && packageJson.scripts.dev.includes('openssl-legacy-provider')) {
      console.log('  ✓ Node.js v24+ fix is in dev script');
    } else {
      console.log('  ✗ Node.js v24+ fix MISSING in dev script');
      allGood = false;
    }
  } catch (err) {
    console.log('  ✗ Could not read package.json');
    allGood = false;
  }
  
  console.log('\n' + '='.repeat(50));
  if (allGood) {
    console.log('✅ Everything looks good! All changes are saved.');
    console.log('\nNext time you start, just say: "start"');
    console.log('The AI will follow AI_STARTUP_GUIDE.md');
  } else {
    console.log('⚠️  Some issues found. Check the list above.');
  }
  console.log('='.repeat(50));
}

verifyEverything();

