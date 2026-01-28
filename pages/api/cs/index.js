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

    // Filter out archived case studies by default (unless specifically requested)
    const query = req.query.includeArchived === "true" ? {} : { archived: { $ne: true } };
    
    const cases = await col.find(
      query,
      {
      }
    ).toArray();

    // Initialize order for any case studies that don't have it
    for (let cs of cases) {
      if (cs.order === undefined) {
        await col.updateOne(
          { _id: cs._id },
          { $set: { order: 999999 } }
        );
        cs.order = 999999;
      }
    }

    // Sort by order (ascending - lower numbers first)
    cases.sort((a, b) => (a.order || 999999) - (b.order || 999999));

    // Alert if no user found
    if (!cases) {
      res.status(401).json({ message: "No case study found" });
    } else {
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
