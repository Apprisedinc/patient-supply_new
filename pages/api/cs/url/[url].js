/*
 *  Portions of this API have been adapted from the Next.js example app
 *  with-cookie-auth, by ZEIT, Inc.
 *    https://github.com/zeit/next.js/tree/canary/examples/with-cookie-auth
 */
"use strict";

import { MongoClient, ObjectID } from "mongodb";

const dbName = "apprised-dashboard";
const colName = "casestudies";

export default async (req, res ) => {
  // Check for authorization and grab _id token

  const {
    query: { url },
  } = req

/*
  if (!("authorization" in req.headers)) {
    return res.status(401).send("Authorization header missing");
  }
  const auth = req.headers.authorization;
  const { token } = JSON.parse(auth);  */
  // Connect to database
  const dbUrl = process.env.DB || "mongodb://localhost:27017/apprised-dashboard";
  const client = new MongoClient(dbUrl, {
    useUnifiedTopology: true
  });
  try {
    await client.connect();
    const col = client.db(dbName).collection(colName);

    // Find case study
    const caseStudy = await col.findOne(
      { url: url },
      {
      }
    );

    // Alert if no case study found
    if (!caseStudy) {
      res.status(404).json({ message: "No case study found" });
    } else {
      // Send all-clear with case study data
      res.status(200).json({
        caseData: caseStudy
      });
    }
  } catch (err) {
    // If MongoDB is not available, return error
    console.error("MongoDB connection error:", err.message);
    res.status(500).json({ message: "Database connection error" });
  } finally {
    // Disconnect from database
    try {
      await client.close();
    } catch (closeErr) {
      // Ignore close errors
    }
  }
};
