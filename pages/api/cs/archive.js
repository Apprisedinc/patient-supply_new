"use strict";

import { MongoClient, ObjectId } from "mongodb";

const dbName = "apprised-dashboard";
const colName = "casestudies";

export default async (req, res) => {
  let { cid, archived } = req.body;

  // Connect to database
  const dbUrl = process.env.DB || "mongodb://localhost:27017/apprised-dashboard";
  const client = new MongoClient(dbUrl, {
    useUnifiedTopology: true
  });
  
  try {
    await client.connect();
    const col = client.db(dbName).collection(colName);

    // Update archived status
    const result = await col.updateOne(
      { _id: new ObjectId(cid) },
      { $set: { archived: archived === true || archived === "true" } }
    );

    if (result.modifiedCount === 1 || result.matchedCount === 1) {
      res.status(200).json({ message: "Case study archive status updated" });
    } else {
      res.status(404).json({ message: "No case study found" });
    }
  } catch (err) {
    console.error("Archive API error:", err);
    const { response } = err;
    response
      ? res.status(response.status).json({ message: response.statusText })
      : res.status(500).json({ message: err.message || "Internal Server Error" });
  } finally {
    if (client) {
      await client.close().catch(() => {});
    }
  }
};

