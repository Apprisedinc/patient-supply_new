/*
 *  Portions of this API have been adapted from the Next.js example app
 *  with-cookie-auth, by ZEIT, Inc.
 *    https://github.com/zeit/next.js/tree/canary/examples/with-cookie-auth
 */
"use strict";

import { MongoClient, ObjectId } from "mongodb";

const dbName = "apprised-dashboard";
const colName = "tickets";

export default async (req, res ) => {
  // Check for authorization and grab _id token

  const {
    query: { pid },
  } = req

/*
  if (!("authorization" in req.headers)) {
    return res.status(401).send("Authorization header missing");
  }
  const auth = req.headers.authorization;
  const { token } = JSON.parse(auth);  */
  // Connect to database
  const client = new MongoClient(process.env.DB, {
    useUnifiedTopology: true
  });
  try {
    await client.connect();
    const col = client.db(dbName).collection(colName);
    const results = await col.aggregate(
              {"$match" : {
                "_id": new ObjectId(pid),
              }},
              {"$lookup" : {
                  "from" : "users",
                  "localField" : "user",
                  "foreignField" : "_id",
                  "as" : "author"
              }},
              {"$unwind" : {
                "path": "$author",
              }}
    ).toArray();

    // Alert if no ticket found
    if (!results || results.length === 0) {
      res.status(404).json({ message: "No ticket found" });
      return;
    }
    
    // Send all-clear with user data
    const messagecol = client.db(dbName).collection("messages");
    var messages = await messagecol.aggregate(
              {"$match" : {
                "pid": new ObjectId(pid),
              }},
              {"$lookup" : {
                  "from" : "users",
                  "localField" : "user",
                  "foreignField" : "_id",
                  "as" : "author"
              }},
              {"$unwind" : {
                "path": "$author",
              }}
    ).toArray();
    var ticketData = results[0];
    ticketData.messages = messages;
    res.status(200).json({
      ticketData: ticketData
    });
  } catch (err) {
    console.error("Get ticket error:", err);
    const { response } = err;
    response
      ? res.status(response.status).json({ message: response.statusText })
      : res.status(500).json({ message: err.message });
  } finally {
    // Disconnect from database
    await client.close();
  }
};
