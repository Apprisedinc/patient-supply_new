                                                                                                                                                                                                  /*
 *  Portions of this API have been adapted from the Next.js example app
 *  with-cookie-auth, by ZEIT, Inc.
 *    https://github.com/zeit/next.js/tree/canary/examples/with-cookie-auth
 */
"use strict";

import bcrypt from "bcryptjs";
import { MongoClient } from "mongodb";
const { parseCookies, setCookie, destroyCookie } = require('nookies');

const dbName = "apprised-dashboard";
const colName = "users";

export default async (req, res) => {
  let body = req.body;
  if (typeof body === 'string') {
    body = JSON.parse(body);
  }
  const { username, password } = body;

  // Connect to database
  const dbUrl = process.env.DB || "mongodb://localhost:27017/apprised-dashboard";
  const client = new MongoClient(dbUrl, {
    useUnifiedTopology: true
  });
  try {
    await client.connect();
    const col = client.db(dbName).collection(colName);

    // Try to find username
    let user = await col.findOne({ username: username });

    // If no username, user doesn't exist
    if (!user) {
      res.status(404).json({ message: "No user found" });
    } else {
      // Compare user-entered password to stored hash
      const passwordMatch = await bcrypt.compare(password, user.password_hash);

      if (passwordMatch) {
        // Send all-clear with _id as token
        var admin = false;
        if(user.admin) {
          admin = user.admin
        }
        var date = new Date();
        date.setTime(date.getTime()+(14*24*60*60*1000));
        var expires = date.toGMTString();

        setCookie({req, res}, "token", user._id.toString(), {
          secure: false,
          maxAge: 30 * 24 * 60 * 60,
          path: '/',
        });
        setCookie({req, res}, "reactive", admin, {
          secure: false,
          maxAge: 30 * 24 * 60 * 60,
          path: '/',
        });
        res.status(200).json({ token: user._id.toString(), admin: admin });
      } else {
        res.status(401).json({ message: "Incorrect password" });
      }
    }
  } catch (err) {
    console.error("Login API error:", err);
    console.error("Error stack:", err.stack);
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
