/*
 *  Portions of this API have been adapted from the Next.js example app
 *  with-cookie-auth, by ZEIT, Inc.
 *    https://github.com/zeit/next.js/tree/canary/examples/with-cookie-auth
 */
"use strict";

import { MongoClient, ObjectID } from "mongodb";

const dbName = "apprised-dashboard";
const colName = "pages";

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

    // Find user
    const caseStudy = await col.findOne(
      { _id: new ObjectID(pid) },
      {
      }
    );

    // Alert if no user found
    if (!caseStudy) {
      res.status(401).json({ message: "No page found" });
    } else {
      // Send all-clear with user data
      res.status(200).json({
        caseData: caseStudy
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
