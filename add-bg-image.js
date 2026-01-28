// Script to add background image to Fresh Wall Paint
const { MongoClient } = require('mongodb');
require('dotenv').config();

const dbUrl = process.env.DB || "mongodb://localhost:27017/apprised-dashboard";
const dbName = "apprised-dashboard";
const colName = "casestudies";

async function addBgImage() {
  const client = new MongoClient(dbUrl, {
    useUnifiedTopology: true
  });
  
  try {
    await client.connect();
    const col = client.db(dbName).collection(colName);
    
    // Add background image path
    await col.updateOne(
      { url: 'fresh-wall-paint' },
      { $set: { bgimg: 'images/work/Fresh-Wall-Paint.jpg' } }
    );
    
    console.log('✓ Background image path added: images/work/Fresh-Wall-Paint.jpg');
    
    await client.close();
  } catch (err) {
    console.error('✗ Error:', err.message);
  }
}

addBgImage();

