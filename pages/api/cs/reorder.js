"use strict";

import { MongoClient, ObjectId } from "mongodb";

const dbName = "apprised-dashboard";
const colName = "casestudies";

export default async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  // Handle body parsing - Next.js should parse it, but handle both cases
  let body = req.body;
  
  // If body is a string, parse it
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch (e) {
      console.error("Failed to parse body as JSON:", e);
      return res.status(400).json({ message: "Invalid JSON in request body" });
    }
  }
  
  // If body is undefined or empty, try to read from stream (shouldn't happen in Next.js but just in case)
  if (!body || Object.keys(body).length === 0) {
    console.error("Empty or undefined body received");
    return res.status(400).json({ message: "Request body is required" });
  }
  
  let { cid, direction } = body; // direction: "up" or "down"
  
  console.log("Reorder API called:", { 
    method: req.method,
    cid, 
    direction, 
    body,
    bodyType: typeof body,
    bodyKeys: body ? Object.keys(body) : 'none'
  });
  
  if (!cid) {
    return res.status(400).json({ message: "Case study ID (cid) is required" });
  }
  
  if (!direction || (direction !== "up" && direction !== "down")) {
    return res.status(400).json({ message: "Direction must be 'up' or 'down'" });
  }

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

    // Get current case study - handle both string and ObjectId
    let caseId;
    try {
      caseId = typeof cid === 'string' ? new ObjectId(cid) : cid;
    } catch (e) {
      return res.status(400).json({ message: "Invalid case study ID format" });
    }
    
    const currentCaseDoc = await col.findOne({ _id: caseId });
    if (!currentCaseDoc) {
      return res.status(404).json({ message: "Case study not found" });
    }

    // Get all non-archived case studies sorted by order (matching what's displayed)
    // Note: We only reorder within visible (non-archived) cases
    const allCases = await col.find({ archived: { $ne: true } }).toArray();
    
    // Initialize order for any case studies that don't have it
    // Assign sequential orders starting from 0 for items without order
    let maxOrder = -1;
    const casesWithoutOrder = [];
    
    for (let cs of allCases) {
      if (cs.order !== undefined && cs.order !== null) {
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

    // Re-fetch to get updated orders (only non-archived, matching what's displayed)
    const updatedCases = await col.find({ archived: { $ne: true } }).toArray();
    
    // Sort by order
    updatedCases.sort((a, b) => {
      const orderA = a.order !== undefined && a.order !== null ? a.order : 999999;
      const orderB = b.order !== undefined && b.order !== null ? b.order : 999999;
      return orderA - orderB;
    });
    
    const allCasesSorted = updatedCases;

    // Find current index
    const currentIndex = allCasesSorted.findIndex(cs => cs._id.toString() === caseId.toString());

    if (currentIndex === -1) {
      return res.status(404).json({ message: "Case study not found in list" });
    }

    let targetIndex;
    if (direction === "up" && currentIndex > 0) {
      targetIndex = currentIndex - 1;
    } else if (direction === "down" && currentIndex < allCasesSorted.length - 1) {
      targetIndex = currentIndex + 1;
    } else {
      return res.status(400).json({ message: "Cannot move in that direction" });
    }

    // Instead of swapping, we'll reassign orders sequentially
    // This ensures the order always changes visibly
    // Create a new array with the item moved
    const reorderedCases = [...allCasesSorted];
    const [movedCase] = reorderedCases.splice(currentIndex, 1);
    reorderedCases.splice(targetIndex, 0, movedCase);
    
    // Now reassign orders sequentially starting from 0
    const updatePromises = [];
    for (let i = 0; i < reorderedCases.length; i++) {
      const newOrder = i;
      const caseToUpdate = reorderedCases[i];
      const currentOrder = caseToUpdate.order !== undefined && caseToUpdate.order !== null ? caseToUpdate.order : 999999;
      
      // Only update if order changed
      if (currentOrder !== newOrder) {
        updatePromises.push(
          col.updateOne(
            { _id: caseToUpdate._id },
            { $set: { order: newOrder } }
          ).then(result => ({
            caseId: caseToUpdate._id.toString(),
            oldOrder: currentOrder,
            newOrder: newOrder,
            modified: result.modifiedCount
          }))
        );
      }
    }
    
    const updateResults = await Promise.all(updatePromises);
    
    console.log("Reordered cases:", {
      totalCases: reorderedCases.length,
      updates: updateResults.length,
      updateResults
    });

    res.status(200).json({ 
      message: "Case study reordered successfully",
      movedFromIndex: currentIndex,
      movedToIndex: targetIndex,
      updates: updateResults.length,
      updateDetails: updateResults
    });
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

