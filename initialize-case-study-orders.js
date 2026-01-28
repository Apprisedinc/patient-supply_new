// Script to initialize order values for all case studies
const { MongoClient } = require('mongodb');

const dbUrl = process.env.DB || "mongodb://localhost:27017/apprised-dashboard";
const dbName = "apprised-dashboard";
const colName = "casestudies";

async function initializeOrders() {
  const client = new MongoClient(dbUrl, {
    useUnifiedTopology: true
  });
  
  try {
    await client.connect();
    console.log('✓ Connected to MongoDB');
    
    const db = client.db(dbName);
    const col = db.collection(colName);
    
    // Get all case studies
    const allCases = await col.find({}).toArray();
    console.log(`Found ${allCases.length} case studies`);
    
    // Initialize order for each (use sequential numbers starting from 1)
    // If they already have order values, keep them, otherwise assign sequential
    let maxOrder = 0;
    for (let cs of allCases) {
      if (cs.order !== undefined && cs.order < 999999 && cs.order > maxOrder) {
        maxOrder = cs.order;
      }
    }
    
    for (let i = 0; i < allCases.length; i++) {
      const caseStudy = allCases[i];
      // If order is 999999 or undefined, assign a new sequential order
      const order = (caseStudy.order !== undefined && caseStudy.order < 999999) 
        ? caseStudy.order 
        : maxOrder + i + 1;
      
      await col.updateOne(
        { _id: caseStudy._id },
        { $set: { order: order } }
      );
      
      console.log(`  ${i + 1}. ${caseStudy.title || caseStudy.url} - Order: ${order}`);
    }
    
    console.log('\n✓ All case studies now have order values!');
    
  } catch (err) {
    console.error('✗ Error:', err.message);
  } finally {
    await client.close();
  }
}

// Load environment variables
require('dotenv').config();
initializeOrders();

