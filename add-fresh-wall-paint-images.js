// Script to add image paths to Fresh Wall Paint case study
const { MongoClient, ObjectId } = require('mongodb');
require('dotenv').config();

const dbUrl = process.env.DB || "mongodb://localhost:27017/apprised-dashboard";
const dbName = "apprised-dashboard";
const colName = "casestudies";

async function addImages() {
  const client = new MongoClient(dbUrl, {
    useUnifiedTopology: true
  });
  
  try {
    await client.connect();
    console.log('✓ Connected to MongoDB');
    
    const db = client.db(dbName);
    const col = db.collection(colName);
    
    // Find Fresh Wall Paint
    const existing = await col.findOne({ url: "fresh-wall-paint" });
    
    if (!existing) {
      console.log('✗ Fresh Wall Paint case study not found!');
      return;
    }
    
    console.log('Found Fresh Wall Paint. Adding image paths...\n');
    
    // Update with image paths based on files found in the project
    const imageUpdates = {
      // Main portfolio image (for the main content area)
      fullpagedesktop: "images/work/Fresh-Wall-Paint.jpg",
      
      // Logo (regular logo)
      logo: "images/client/freshwallpaint.png",
      
      // Background image for hero section (you may need to create/upload this)
      // bgimg: "images/work/Fresh-Wall-Paint.jpg", // Using same image for now, you can upload a specific bg image later
      
      // White logo for testimonial section (you may need to create this)
      // logowhite: "images/client/logos/freshwallpaint.png", // If this exists
      
      // Client photo (if available)
      // clientphoto: "images/clients/freshwallpaint.jpg", // If this exists
    };
    
    // Update the case study
    const result = await col.updateOne(
      { _id: existing._id },
      { $set: imageUpdates }
    );
    
    if (result.modifiedCount === 1) {
      console.log('✓ Image paths added successfully!\n');
      console.log('Added:');
      console.log('  - fullpagedesktop: images/work/Fresh-Wall-Paint.jpg');
      console.log('  - logo: images/client/freshwallpaint.png\n');
      console.log('⚠️  Still need to add (if you have these images):');
      console.log('  - bgimg: Background image for hero section');
      console.log('  - logowhite: White logo for testimonial section');
      console.log('  - clientphoto: Client photo for testimonial');
      console.log('  - screen1-4: Screenshot images\n');
      console.log('You can add these through the admin dashboard:');
      console.log('  http://localhost:3000/dashboard/case-studies');
      console.log('  Edit "Fresh Wall Paint" and upload the remaining images.');
    } else {
      console.log('✗ Update failed');
    }
    
  } catch (err) {
    console.error('✗ Error:', err.message);
  } finally {
    await client.close();
  }
}

addImages();

