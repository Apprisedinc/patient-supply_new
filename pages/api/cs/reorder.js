"use strict";

import { MongoClient, ObjectId } from "mongodb";

const dbName = "apprised-dashboard";
const colName = "casestudies";

export default async (req, res) => {
  let body = req.body;
  if (typeof body === 'string') {
    body = JSON.parse(body);
  }
  let { cid, direction } = body; // direction: "up" or "down"
  
  console.log("Reorder API called:", { cid, direction });

  // Connect to database
  const dbUrl = process.env.DB || "mongodb://localhost:27017/apprised-dashboard";
  const client = new MongoClient(dbUrl, {
    useUnifiedTopology: true
  });
  
  try {
    await client.connect();
    const col = client.db(dbName).collection(colName);

    // Get current case study - handle both string and ObjectId
    let caseId;
    try {
      caseId = typeof cid === 'string' ? new ObjectId(cid) : cid;
    } catch (e) {
      return res.status(400).json({ message: "Invalid case study ID format" });
    }
    
    const currentCase = await col.findOne({ _id: caseId });
    if (!currentCase) {
      return res.status(404).json({ message: "Case study not found" });
    }

    const currentOrder = currentCase.order !== undefined ? currentCase.order : 999999;

    // Get all case studies sorted by order
    const allCases = await col.find({}).toArray();
    
    // Initialize order for any case studies that don't have it
    for (let cs of allCases) {
      if (cs.order === undefined) {
        await col.updateOne(
          { _id: cs._id },
          { $set: { order: 999999 } }
        );
        cs.order = 999999;
      }
    }

    // Sort by order
    allCases.sort((a, b) => (a.order || 999999) - (b.order || 999999));

    // Find current index
    const currentIndex = allCases.findIndex(cs => cs._id.toString() === caseId.toString());

    if (currentIndex === -1) {
      return res.status(404).json({ message: "Case study not found in list" });
    }

    let targetIndex;
    if (direction === "up" && currentIndex > 0) {
      targetIndex = currentIndex - 1;
    } else if (direction === "down" && currentIndex < allCases.length - 1) {
      targetIndex = currentIndex + 1;
    } else {
      return res.status(400).json({ message: "Cannot move in that direction" });
    }

    // Swap orders
    const targetCase = allCases[targetIndex];
    const tempOrder = currentCase.order;
    
    await col.updateOne(
      { _id: caseId },
      { $set: { order: targetCase.order } }
    );
    
    await col.updateOne(
      { _id: targetCase._id },
      { $set: { order: tempOrder } }
    );

    res.status(200).json({ message: "Case study reordered successfully" });
  } catch (err) {
    console.error("Reorder API error:", err);
    console.error("Error stack:", err.stack);
    res.status(500).json({ message: err.message || "Internal Server Error", error: err.toString() });
  } finally {
    if (client) {
      await client.close().catch(() => {});
    }
  }
};

