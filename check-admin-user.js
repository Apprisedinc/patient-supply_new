// Script to check if admin user exists in database
const { MongoClient } = require('mongodb');

const dbUrl = process.env.DB || "mongodb://localhost:27017/apprised-dashboard";
const dbName = "apprised-dashboard";
const colName = "users";

async function checkAdminUser() {
  const client = new MongoClient(dbUrl, {
    useUnifiedTopology: true
  });
  
  try {
    await client.connect();
    console.log('✓ Connected to MongoDB');
    
    const db = client.db(dbName);
    const col = db.collection(colName);
    
    // Check all users
    const allUsers = await col.find({}).toArray();
    console.log(`\nFound ${allUsers.length} user(s) in database:`);
    
    if (allUsers.length === 0) {
      console.log('⚠️  No users found in database!');
      console.log('   The admin user you created yesterday is not in this database.');
      console.log('   This means you might be connected to a different MongoDB instance.');
    } else {
      allUsers.forEach((user, index) => {
        console.log(`\n${index + 1}. Username: ${user.username}`);
        console.log(`   Name: ${user.name || 'N/A'}`);
        console.log(`   Admin: ${user.admin ? 'Yes' : 'No'}`);
        console.log(`   ID: ${user._id}`);
      });
      
      // Check specifically for admin user
      const adminUser = await col.findOne({ username: "admin" });
      if (adminUser) {
        console.log('\n✓ Admin user found!');
        console.log(`   Username: ${adminUser.username}`);
        console.log(`   Admin status: ${adminUser.admin ? 'Yes' : 'No'}`);
      } else {
        console.log('\n✗ Admin user NOT found!');
        console.log('   Username "admin" does not exist in this database.');
      }
    }
    
    console.log(`\nDatabase: ${dbName}`);
    console.log(`Collection: ${colName}`);
    console.log(`Connection: ${dbUrl}`);
    
  } catch (err) {
    console.error('✗ Error connecting to MongoDB:', err.message);
    console.error('\nThis could mean:');
    console.error('1. MongoDB is not running locally');
    console.error('2. The connection string in .env is incorrect');
    console.error('3. You need to connect to a different MongoDB (like MongoDB Atlas)');
  } finally {
    await client.close();
  }
}

// Load environment variables
require('dotenv').config();
checkAdminUser();

