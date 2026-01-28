// Script to create admin user
const { MongoClient } = require('mongodb');
const bcrypt = require('bcryptjs');

const dbUrl = process.env.DB || "mongodb://localhost:27017/apprised-dashboard";
const dbName = "apprised-dashboard";
const colName = "users";

async function createAdminUser() {
  const client = new MongoClient(dbUrl, {
    useUnifiedTopology: true
  });
  
  try {
    await client.connect();
    console.log('✓ Connected to MongoDB');
    
    const db = client.db(dbName);
    const col = db.collection(colName);
    
    // Check if admin user already exists
    const existingAdmin = await col.findOne({ username: "admin" });
    if (existingAdmin) {
      console.log('⚠️  Admin user already exists!');
      console.log(`   Username: ${existingAdmin.username}`);
      console.log(`   Admin status: ${existingAdmin.admin ? 'Yes' : 'No'}`);
      console.log('\nTo reset the password, delete the user first or use a different username.');
      return;
    }
    
    // Hash password
    const saltRounds = 12;
    const passwordHash = await bcrypt.hash("admin123", saltRounds);
    
    // Check if this will be the first user (makes them admin)
    const allUsers = await col.find({}).toArray();
    const isAdmin = allUsers.length === 0;
    
    // Create admin user
    const result = await col.insertOne({
      username: "admin",
      name: "Admin User",
      password_hash: passwordHash,
      admin: isAdmin
    });
    
    console.log('\n✓ Admin user created successfully!');
    console.log(`   Username: admin`);
    console.log(`   Password: admin123`);
    console.log(`   Admin status: ${isAdmin ? 'Yes (first user)' : 'No'}`);
    console.log(`   User ID: ${result.insertedId}`);
    console.log('\nYou can now login at: http://localhost:3000/dashboard/login');
    
  } catch (err) {
    console.error('✗ Error:', err.message);
    if (err.message.includes('E11000')) {
      console.error('   Username already exists in database');
    }
  } finally {
    await client.close();
  }
}

// Load environment variables
require('dotenv').config();
createAdminUser();

