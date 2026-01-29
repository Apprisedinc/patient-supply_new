"use strict";

import { MongoClient, ObjectId } from "mongodb";

const dbName = "apprised-dashboard";
const colName = "casestudies";

export default async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  let body = req.body;
  if (typeof body === 'string') {
    body = JSON.parse(body);
  }
  
  const { cid, featured } = body;

  if (!cid) {
    return res.status(400).json({ message: "Case study ID required" });
  }
  
  console.log("Featured API called:", { cid, featured, body });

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

    // Handle both string and ObjectId
    let caseId;
    try {
      caseId = typeof cid === 'string' ? new ObjectId(cid) : cid;
    } catch (e) {
      return res.status(400).json({ message: "Invalid case study ID format" });
    }

    // If setting to featured, check if we already have 3 featured case studies
    if (featured === true) {
      const featuredCount = await col.countDocuments({ 
        featured: true,
        archived: { $ne: true },
        _id: { $ne: caseId }
      });

      if (featuredCount >= 3) {
        return res.status(400).json({ 
          message: "You can only have 3 featured case studies. Please unfeature another one first." 
        });
      }
    }

    // Update the case study
    await col.updateOne(
      { _id: caseId },
      { $set: { featured: featured === true } }
    );

    res.status(200).json({ 
      message: "Featured status updated successfully",
      featured: featured === true
    });
  } catch (err) {
    console.error("Error updating featured status:", err);
    console.error("Error stack:", err.stack);
    res.status(500).json({ message: err.message || "Internal Server Error", error: err.toString() });
  } finally {
    if (client) {
      await client.close().catch(() => {});
    }
  }
};
