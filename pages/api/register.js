"use strict";

import bcrypt from "bcryptjs";
import { MongoClient } from "mongodb";
const { parseCookies, setCookie, destroyCookie } = require('nookies');

const saltRounds = 12;
const dbName = "apprised-dashboard";
const colName = "users";

export default async (req, res) => {
  let body = req.body;
  if (typeof body === 'string') {
    body = JSON.parse(body);
  }
  const { username, password, name } = body;

  // Connect to database
  const dbUrl = process.env.DB || "mongodb://localhost:27017/apprised-dashboard";
  const client = new MongoClient(dbUrl, {
    useUnifiedTopology: true
  });

  try {
    await client.connect();
    const col = client.db(dbName).collection(colName);

    // Check for username conflict
    const usernameConflict = await col.findOne({
      username: { $regex: "^" + username + "$", $options: "i" }
    });
    if (usernameConflict) {
      res.status(409).json({ message: "Username already taken" });
    } else {
      // Hash password
      var allusers = await col.find(
        {},
        {
        }
      ).toArray();

      var isadmin = false;
      if(allusers.length == 0) {
        isadmin = true;
      }
      const passwordHash = await bcrypt.hash(password, saltRounds);

      // Insert user into database
      const result = await col.insertOne({
        username: username,
        name: name,
        password_hash: passwordHash,
        admin: isadmin
      });

      setCookie({req, res}, "token", result.insertedId.toString(), {
        secure: false,
        maxAge: 30 * 24 * 60 * 60,
        path: '/',
      });
      setCookie({req, res}, "reactive", isadmin, {
        secure: false,
        maxAge: 30 * 24 * 60 * 60,
        path: '/',
      });

      // Send all-clear with _id as token
      res.status(200).json({ token: result.insertedId.toString(), admin: isadmin });
    }
  } catch (err) {
    console.error("Register API error:", err);
    const { response } = err;
    response
      ? res.status(response.status).json({ message: response.statusText })
      : res.status(500).json({ message: err.message });
  } finally {
    // Disconnect from database
    if (client) {
      await client.close().catch(() => {});
    }
  }
};
