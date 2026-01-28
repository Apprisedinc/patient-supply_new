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
  const dbUrl = process.env.DB || "mongodb://localhost:27017/apprised-dashboard";
  const client = new MongoClient(dbUrl, {
    useUnifiedTopology: true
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
      // Set order for new case study (put it at the end)
      // Get the highest order value and add 1, or default to 0
      const allCases = await col.find({}).toArray();
      let maxOrder = 0;
      for (let cs of allCases) {
        if (cs.order !== undefined && cs.order > maxOrder) {
          maxOrder = cs.order;
        }
      }
      addData.order = maxOrder + 1;

      // Insert user into database
      const result = await col.insertOne(addData);

      // Send all-clear with _id as token
      res.status(200).json({ new_id: result.insertedId.toString() });
    }
  } catch (err) {
    console.error("Add case study error:", err);
    const { response } = err;
    response
      ? res.status(response.status).json({ message: response.statusText })
      : res.status(500).json({ message: err.message || "Internal Server Error" });
  } finally {
    // Disconnect from database
    if (client) {
      await client.close().catch(() => {});
    }
  }
};
