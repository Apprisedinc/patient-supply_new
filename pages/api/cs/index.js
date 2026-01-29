/*
 *  Portions of this API have been adapted from the Next.js example app
 *  with-cookie-auth, by ZEIT, Inc.
 *    https://github.com/zeit/next.js/tree/canary/examples/with-cookie-auth
 */
"use strict";

import { MongoClient, ObjectID } from "mongodb";

const dbName = "apprised-dashboard";
const colName = "casestudies";

export default async (req, res) => {
  // Check for authorization and grab _id token
  /* if (!("authorization" in req.headers)) {
    return res.status(401).send("Authorization header missing");
  } */
 // const auth = req.headers.authorization;
 // const { token } = JSON.parse(auth);

  // Connect to database
  const dbUrl = process.env.DB || "mongodb://127.0.0.1:27017/apprised-dashboard";
  const client = new MongoClient(dbUrl, {
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000, // 5 second timeout
    connectTimeoutMS: 5000
  });
  try {
    await client.connect();
    const col = client.db(dbName).collection(colName);

    // Check if we want featured case studies only (for homepage)
    const featuredOnly = req.query.featured === "true";
    
    // Build query - for homepage, get ALL non-archived cases (don't filter by featured)
    let query = {};
    if (!req.query.includeArchived || req.query.includeArchived !== "true") {
      query.archived = { $ne: true };
    }
    
    // Fetch all cases matching the query - don't filter by featured status
    let cases = await col.find(query).toArray();

    // Initialize order for any case studies that don't have it
    let maxOrder = -1;
    const casesWithoutOrder = [];
    
    for (let cs of cases) {
      if (cs.order !== undefined && cs.order !== null && typeof cs.order === 'number') {
        maxOrder = Math.max(maxOrder, cs.order);
      } else {
        casesWithoutOrder.push(cs);
      }
    }
    
    // Assign sequential orders to cases without order
    for (let i = 0; i < casesWithoutOrder.length; i++) {
      const newOrder = maxOrder + 1 + i;
      await col.updateOne(
        { _id: casesWithoutOrder[i]._id },
        { $set: { order: newOrder } }
      );
      casesWithoutOrder[i].order = newOrder;
    }

    // Re-fetch to get all cases with updated orders, then sort by order
    cases = await col.find(query).toArray();
    
    // Sort by order field (ascending - lower numbers first)
    cases.sort((a, b) => {
      const orderA = (a.order !== undefined && a.order !== null && typeof a.order === 'number') ? a.order : 999999;
      const orderB = (b.order !== undefined && b.order !== null && typeof b.order === 'number') ? b.order : 999999;
      return orderA - orderB;
    });
    
    // If featured only, limit to 10 total for the logo slider
    if (featuredOnly) {
      cases = cases.slice(0, 10);
    }

    // Alert if no user found
    if (!cases) {
      res.status(401).json({ message: "No case study found" });
    } else {
      // Disable caching to ensure fresh data
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');
      
      // Send all-clear with user data
      res.status(200).json({
        cases: cases
      });
    }
  } catch (err) {
    // If MongoDB is not available, return empty array instead of error
    console.error("MongoDB connection error:", err.message);
    res.status(200).json({
      cases: []
    });
  } finally {
    // Disconnect from database
    try {
      await client.close();
    } catch (closeErr) {
      // Ignore close errors
    }
  }
};
