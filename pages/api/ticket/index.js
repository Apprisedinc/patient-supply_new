/*
 *  Portions of this API have been adapted from the Next.js example app
 *  with-cookie-auth, by ZEIT, Inc.
 *    https://github.com/zeit/next.js/tree/canary/examples/with-cookie-auth
 */
"use strict";

import { MongoClient, ObjectId } from "mongodb";

const dbName = "apprised-dashboard";
const colName = "tickets";

export default async (req, res) => {
  // Check for authorization and grab _id token
  if (!("authorization" in req.headers)) {
    return res.status(401).send("Authorization header missing");
  }
  const auth = req.headers.authorization;
  const { token } = JSON.parse(auth);

  var filter = {};
  if(req.body) {
    console.log(req.body)
    filter = JSON.parse(req.body);
  }

  // Connect to database
  const client = new MongoClient(process.env.DB, {
    useUnifiedTopology: true
  });
  try {
    await client.connect();

    const usrcol = client.db(dbName).collection("users");

    // Find user
    const user = await usrcol.findOne(
      { _id: new ObjectId(token) },
      {
      }
    );

    if(!user) {
      res.status(403).json({ message: "Unathorised" });
    }


    const col = client.db(dbName).collection(colName);
    var match = { "title":{$exists:true} };


    if(!user.admin) {
      match.user = new ObjectId(token);
    }
    if(filter.category && filter.category!="all") {
      match.category = filter.category;
    }
    if(filter.urgency && filter.urgency!="all") {
      match.urgency = filter.urgency;
    }
    if(filter.user && filter.user!="all") {
      match.user = new ObjectId(filter.user);
    }
    if(filter.status) {
      if(filter.status!="all") {
        match.status = filter.status;
      }
    }
    else {
      match.status = "Open";
    }

    var options = [
      {"$match" : match },
      {"$lookup" : {
          "from" : "users",
          "localField" : "user",
          "foreignField" : "_id",
          "as" : "author"
      }},
      {"$unwind" : {
        "path": "$author",
      }},
      {"$lookup" : {
          "from" : "messages",
          "localField" : "_id",
          "foreignField" : "pid",
          "as" : "messages"
      }},
      {"$addFields" : {
        "messages": { "$size": "$messages" }
      }}
    ];

    var results = await col.aggregate(options).sort( { "dateAdded": -1, "_id": 1 } ).toArray();
  // Alert if no user found
  var users = {};
  if(user.admin && user.admin !="false") {
    users = await client.db(dbName).collection("users").find(
      {},
      {
      }
    ).toArray();
  }
  if (!results) {
    res.status(401).json({ message: "No tickets found" });
  } else {
    // Send all-clear with user data
    res.status(200).json({
      tickets: results,
      users: users,
    });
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
