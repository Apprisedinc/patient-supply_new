"use strict";

import { MongoClient, ObjectID } from "mongodb";

const dbName = "apprised-dashboard";
const colName = "casestudies";

export default async (req, res) => {

  if (!("authorization" in req.headers)) {
    return res.status(401).send("Authorization header missing");
  }
  
  let addData = req.body;
  const pid = req.query.pid;

  // Parse body if it's a string
  if (typeof addData === 'string') {
    try {
      addData = JSON.parse(addData);
    } catch (e) {
      console.error("Error parsing request body:", e);
      return res.status(400).json({ message: "Invalid request body" });
    }
  }

  if (!pid) {
    return res.status(400).json({ message: "Case study ID is required" });
  }

  // Remove _id from update data
  delete addData._id;

  // Connect to database
  const dbUrl = process.env.DB || "mongodb://localhost:27017/apprised-dashboard";
  const client = new MongoClient(dbUrl, {
    useUnifiedTopology: true
  });

  try {
    await client.connect();
    const col = client.db(dbName).collection(colName);

    console.log("Updating case study:", pid);
    console.log("Update data keys:", Object.keys(addData));

    // Update case study in database
      const result = await col.updateOne(
        { _id: new ObjectID(pid) },
        { $set: addData }
      );

    console.log("Update result:", result.modifiedCount, "modified,", result.matchedCount, "matched");

    if (result.matchedCount === 0) {
      // No case study found with that ID
      res.status(404).json({ message: "No Case Study found" });
      } else {
      // Success - even if nothing was modified (matchedCount > 0)
      res.status(200).json({ message: "Case Study update complete!", modified: result.modifiedCount });
      }
  } catch (err) {
    console.error("Edit case study error:", err);
    console.error("Error stack:", err.stack);
    res.status(500).json({ message: err.message || "Internal Server Error" });
  } finally {
  // Disconnect from database
    if (client) {
      await client.close().catch(() => {});
    }
  }
};
