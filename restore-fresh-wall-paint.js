// Script to restore Fresh Wall Paint case study data
const { MongoClient, ObjectId } = require('mongodb');
require('dotenv').config();

const dbUrl = process.env.DB || "mongodb://localhost:27017/apprised-dashboard";
const dbName = "apprised-dashboard";
const colName = "casestudies";

async function restoreFreshWallPaint() {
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
    
    console.log('Found Fresh Wall Paint. Updating with complete data...\n');
    
    // Update with all the fields based on what the page should display
    const updateData = {
      // Basic info
      title: "Fresh Wall Paint",
      url: "fresh-wall-paint",
      shortdesc: "Fresh Wall Paint is a client of Apprised Marketing. We've worked together to improve their online presence and digital marketing efforts.",
      
      // Long description for hero section
      longdesc: "From concept to completion, making your vision a reality. We are a team of experienced and professional painting contractors in the area. With our help, you can rest assured that your project will be completed on time and within budget. We are looking for a responsible and reliable painting contractor.",
      
      // Background image (you'll need to upload this)
      // bgimg: "images/case-studies/fresh-wall-paint-bg.jpg",
      
      // Problem and Solution
      problem: "When we took on this project, we knew we had our work cut out for us. The client had a very specific vision for their website, and they wanted to make sure that it was perfect. We worked closely with them to ensure that every detail was just right.",
      solution: "Our solution was to create a custom website that was both visually appealing and highly functional. We used a modern design that was clean and easy to navigate, and we incorporated a number of features that made it easy for the client to manage their content. We also made sure that the website was fully responsive, so that it looked great on all devices.",
      
      // Services (from screenshot: Presence Package, Custom Website, SEO Services, Google PPC Ads, Facebook and Instagram Ads)
      service1: "Presence Package",
      service2: "Custom Website",
      service3: "SEO Services",
      service4: "Google PPC Ads",
      service5: "Facebook and Instagram Ads",
      service6: "",
      service7: "",
      service8: "",
      
      // Stats (from screenshot: 143% Growth, $ Revenue Generated, 953+ Leads Generated)
      bluetext1: "143%",
      text1: "Growth",
      number1: 143,
      symbol1: "%",
      icon1: "mdi mdi-trending-up",
      
      bluetext2: "",
      text2: "Revenue Generated",
      number2: 0, // You'll need to add the actual revenue number
      symbol2: "$",
      icon2: "mdi mdi-cash-usd-outline",
      
      bluetext3: "953+",
      text3: "Leads Generated",
      number3: 953,
      symbol3: "+",
      icon3: "mdi mdi-trending-up",
      
      // Project Info (you'll need to fill these in)
      category: "Website Development, Digital Marketing",
      website: "https://www.freshwallpaint.com/",
      location: "Clarence, NY",
      
      // Client Testimonial (you'll need to fill these in with actual client info)
      client: "Client Name", // Replace with actual client name
      clientposition: "Client Position", // Replace with actual position
      feedback: "If you want to hire the best, call Apprised and their team. We were recommended by a friend and we are so glad we chose them. They are the best!",
      // clientphoto: "images/clients/fresh-wall-paint-client.jpg", // Upload client photo
      
      // Images (you'll need to upload these)
      // fullpagedesktop: "images/case-studies/fresh-wall-paint-desktop.jpg",
      // screen1: "images/case-studies/fresh-wall-paint-screen1.jpg",
      // screen2: "images/case-studies/fresh-wall-paint-screen2.jpg",
      // screen3: "images/case-studies/fresh-wall-paint-screen3.jpg",
      // screen4: "images/case-studies/fresh-wall-paint-screen4.jpg",
      // logowhite: "images/clients/fresh-wall-paint-logo-white.png",
      
      // Keep existing order
      order: existing.order || 12
    };
    
    // Update the case study
    const result = await col.updateOne(
      { _id: existing._id },
      { $set: updateData }
    );
    
    if (result.modifiedCount === 1) {
      console.log('✓ Fresh Wall Paint case study updated successfully!\n');
      console.log('Updated fields:');
      console.log('  - longdesc (hero description)');
      console.log('  - problem & solution');
      console.log('  - services (5 services)');
      console.log('  - stats (3 stats with numbers)');
      console.log('  - project info (category, website, location)');
      console.log('  - client testimonial structure\n');
      console.log('⚠️  You still need to:');
      console.log('  1. Upload images (bgimg, fullpagedesktop, screen1-4, logowhite, clientphoto)');
      console.log('  2. Add actual client name and position');
      console.log('  3. Add actual revenue number in stats');
      console.log('  4. Edit through admin dashboard to upload images and finalize details');
      console.log('\nGo to: http://localhost:3000/dashboard/case-studies');
      console.log('Then edit "Fresh Wall Paint" to upload images and add final details.');
    } else {
      console.log('✗ Update failed');
    }
    
  } catch (err) {
    console.error('✗ Error:', err.message);
  } finally {
    await client.close();
  }
}

restoreFreshWallPaint();

