"use strict";

import bcrypt from "bcryptjs";
import { MongoClient } from "mongodb";

const saltRounds = 12;
const dbName = "apprised-dashboard";
const colName = "pages";

export default async (req, res) => {

  if (!("authorization" in req.headers)) {
    return res.status(401).send("Authorization header missing");
  }

  const addData = req.body;
  const pid = req.query.pid;

  var url = addData.url;
  // Connect to dabatase
  const client = new MongoClient(process.env.DB, {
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

      // Update user in database
      const result = await col.updateOne(
        { _id: new ObjectId(pid) },
        { $set: addData }
      );

      if (result.modifiedCount === 1) {
        // Mission accomplished
        res.status(200).json({ message: "Page update complete!" });
      } else {
        // Alert if no user found
        res.status(401).json({ message: "No Case Study found" });
      }
    }
  } catch (err) {
    const { response } = err;
    response
      ? res.status(response.status).json({ message: response.statusText })
      : res.status(500).json({ message: err.message });
  }

  // Disconnect from database
  client.close();
};
