"use strict";

import { MongoClient } from "mongodb";

const dbName = "apprised-dashboard";
const colName = "casestudies";

export default async (req, res) => {

  if (!("authorization" in req.headers)) {
    return res.status(401).send("Authorization header missing");
  }

  let addData = req.body;
  if (typeof addData === 'string') {
    addData = JSON.parse(addData);
  }
  var url = addData.url;
  // Connect to database
  const dbUrl = process.env.DB || "mongodb://127.0.0.1:27017/apprised-dashboard";
  const client = new MongoClient(dbUrl, {
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000,
    connectTimeoutMS: 5000
  });

  try {
    await client.connect();
    const col = client.db(dbName).collection(colName);

    // Check for username conflict
    const urlConflict = await col.findOne({
      url: { $regex: "^" + url + "$", $options: "i" }
    });
    if (urlConflict) {
      res.status(409).json({ message: "url already taken" });
    } else {
      // Set order for new case study (put it at the top - order 0)
      // Shift all existing case studies down by 1
      const allCases = await col.find({}).toArray();
      
      // Increment all existing orders by 1 to make room at the top
      for (let cs of allCases) {
        const currentOrder = cs.order !== undefined && cs.order !== null ? cs.order : 999999;
        await col.updateOne(
          { _id: cs._id },
          { $set: { order: currentOrder + 1 } }
        );
      }
      
      // New case study gets order 0 (top of the list)
      addData.order = 0;

      // Insert user into database
      const result = await col.insertOne(addData);

      // Send all-clear with _id as token
      res.status(200).json({ new_id: result.insertedId.toString() });
    }
  } catch (err) {
    console.error("Add case study error:", err);
    console.error("Error stack:", err.stack);
    console.error("Request body:", addData);
    const { response } = err;
    response
      ? res.status(response.status).json({ message: response.statusText, error: err.toString() })
      : res.status(500).json({ message: err.message || "Internal Server Error", error: err.toString() });
  } finally {
    // Disconnect from database
    if (client) {
      await client.close().catch(() => {});
    }
  }
};
